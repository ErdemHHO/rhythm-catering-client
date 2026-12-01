import { z } from "zod";
import type { Dictionary } from "@/content";

type Errors = Dictionary["form"]["errors"];

const phonePattern = /^\+?[\d\s()-]{10,20}$/;
const digitCount = (v: string) => v.replace(/\D/g, "").length;
const isPhone = (v: string) => phonePattern.test(v) && digitCount(v) >= 10 && digitCount(v) <= 15;

/** Today's date as YYYY-MM-DD in Turkey's time zone (UTC+3, no DST). */
export function todayIso(): string {
  return new Date(Date.now() + 3 * 3600 * 1000).toISOString().slice(0, 10);
}

export function contactSchema(e: Errors) {
  return z.object({
    name: z.string().trim().min(2, e.name).max(120, e.name),
    email: z.string().trim().email(e.email).max(160, e.email),
    phone: z
      .string()
      .trim()
      .refine((v) => v === "" || isPhone(v), e.phone),
    subject: z.string().trim().min(2, e.subject).max(160, e.subject),
    message: z.string().trim().min(10, e.message).max(4000, e.message),
    consent: z.literal(true, { error: e.consent }),
  });
}

export function quoteSchema(e: Errors, eventTypeCount: number) {
  return z.object({
    name: z.string().trim().min(2, e.name).max(120, e.name),
    company: z.string().trim().max(160),
    email: z.string().trim().email(e.email).max(160, e.email),
    phone: z.string().trim().refine(isPhone, e.phone),
    eventType: z
      .string()
      .refine((v) => /^\d+$/.test(v) && Number(v) < eventTypeCount, e.eventType),
    eventDate: z
      .string()
      .refine((v) => v === "" || (/^\d{4}-\d{2}-\d{2}$/.test(v) && v >= todayIso()), e.eventDate),
    guests: z
      .string()
      .trim()
      .refine((v) => v === "" || (/^\d+$/.test(v) && Number(v) >= 1 && Number(v) <= 100000), e.guests),
    location: z.string().trim().max(200),
    services: z.array(z.string().max(80)).max(20),
    details: z.string().trim().max(4000),
    consent: z.literal(true, { error: e.consent }),
  });
}

export type ContactInput = z.infer<ReturnType<typeof contactSchema>>;
export type QuoteInput = z.infer<ReturnType<typeof quoteSchema>>;

/** Flattens a zod error into `{ field: firstMessage }`. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
