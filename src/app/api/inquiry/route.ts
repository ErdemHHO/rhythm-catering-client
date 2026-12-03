import { NextResponse } from "next/server";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";
import { buildInquiryEmail } from "@/lib/inquiry/email";
import { sendInquiryEmail, smtpConfig } from "@/lib/inquiry/mailer";
import { checkRateLimit, clientIp } from "@/lib/inquiry/rateLimit";
import { contactSchema, fieldErrors, quoteSchema } from "@/lib/validation";

/**
 * Receives contact and quote requests and emails them to the office through
 * the company's own SMTP mailbox (see `.env.example`). Without SMTP settings
 * the request is only logged on the server (development).
 */
const MAX_BODY_BYTES = 16 * 1024;

/** Requests from another site's page (CSRF-style form spam) are rejected. */
function isCrossOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== (headers.get("x-forwarded-host") ?? headers.get("host"));
  } catch {
    return true;
  }
}

export async function POST(request: Request) {
  if (isCrossOrigin(request.headers)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "unsupported_media_type" }, { status: 415 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
    }
    body = JSON.parse(raw);
    if (typeof body !== "object" || body === null || Array.isArray(body)) throw new Error("not an object");
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots that fill the hidden field get a silent success.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const locale = typeof body.locale === "string" && hasLocale(body.locale) ? body.locale : "tr";
  const dict = getDictionary(locale);
  const kind = body.kind === "quote" ? "quote" : "contact";
  const schema =
    kind === "quote" ? quoteSchema(dict.form.errors, dict.form.eventTypes.length) : contactSchema(dict.form.errors);

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const limit = checkRateLimit(clientIp(request.headers));
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const data = parsed.data as Record<string, unknown>;
  if (kind === "quote") {
    data.eventType = dict.form.eventTypes[Number(data.eventType)];
    data.services = (data.services as string[])
      .map((id) => dict.services.items.find((s) => s.id === id)?.title ?? id)
      .join(", ");
  }

  const email = buildInquiryEmail(kind, { ...data, locale });
  const smtp = smtpConfig();

  if (!smtp) {
    console.info(`[inquiry:${kind}] SMTP not configured, not delivered\n${email.text}`);
    // In development the log is enough; in production an undelivered request must not look successful.
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
    }
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    await sendInquiryEmail(smtp, email, String(data.email));
  } catch (error) {
    console.error("[inquiry] SMTP delivery failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}
