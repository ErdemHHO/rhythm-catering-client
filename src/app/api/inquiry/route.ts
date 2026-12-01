import { NextResponse } from "next/server";
import { getDictionary } from "@/content";
import { hasLocale } from "@/lib/i18n";
import { contactSchema, fieldErrors, quoteSchema } from "@/lib/validation";

/**
 * Receives contact and quote requests.
 * Delivery: when RESEND_API_KEY and INQUIRY_TO_EMAIL are set, the request is
 * emailed through Resend; otherwise it is logged on the server (development).
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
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

  const data = parsed.data as Record<string, unknown>;
  if (kind === "quote") {
    data.eventType = dict.form.eventTypes[Number(data.eventType)];
    data.services = (data.services as string[])
      .map((id) => dict.services.items.find((s) => s.id === id)?.title ?? id)
      .join(", ");
  }

  const subject =
    kind === "quote"
      ? `Teklif talebi — ${data.name}${data.company ? ` (${data.company})` : ""}`
      : `İletişim formu — ${data.subject}`;
  const text = Object.entries(data)
    .filter(([key]) => key !== "consent")
    .map(([key, value]) => `${key}: ${value === "" ? "-" : String(value)}`)
    .join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;

  if (!apiKey || !to) {
    console.info(`[inquiry:${kind}] ${subject}\n${text}`);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM_EMAIL ?? "Rhythm Catering <onboarding@resend.dev>",
      to: [to],
      reply_to: String(data.email),
      subject,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[inquiry] delivery failed", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}
