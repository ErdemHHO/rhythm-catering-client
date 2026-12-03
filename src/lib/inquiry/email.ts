export type InquiryKind = "contact" | "quote";

export type InquiryEmail = { subject: string; text: string; html: string };

/** Turkish field labels: the office reads every inquiry in Turkish. */
const labels: Record<string, string> = {
  name: "Ad Soyad",
  company: "Firma",
  email: "E-posta",
  phone: "Telefon",
  subject: "Konu",
  message: "Mesaj",
  eventType: "Etkinlik türü",
  eventDate: "Etkinlik tarihi",
  guests: "Misafir sayısı",
  location: "Etkinlik yeri",
  services: "İstenen hizmetler",
  details: "Detaylar",
  locale: "Site dili",
};

const order = ["name", "company", "email", "phone", "subject", "eventType", "eventDate", "guests", "location", "services", "message", "details", "locale"];

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Builds a readable plain-text and HTML email from a validated inquiry. */
export function buildInquiryEmail(kind: InquiryKind, data: Record<string, unknown>): InquiryEmail {
  const subject =
    kind === "quote"
      ? `Teklif talebi — ${data.name}${data.company ? ` (${data.company})` : ""}`
      : `İletişim formu — ${data.subject}`;

  const rows = order
    .filter((key) => key in data)
    .map((key) => [labels[key] ?? key, data[key] === "" || data[key] == null ? "-" : String(data[key])] as const);

  const text = `${subject}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}`;

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1c1414">
<h2 style="color:#800f20;margin:0 0 16px">${escapeHtml(subject)}</h2>
<table cellpadding="8" style="border-collapse:collapse;max-width:640px">
${rows
  .map(
    ([label, value]) =>
      `<tr><th align="left" valign="top" style="border-bottom:1px solid #eee;white-space:nowrap">${escapeHtml(label)}</th><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:#777;font-size:12px;margin-top:24px">Bu e-posta Rhythm Catering web sitesindeki formdan gönderildi. Yanıtla dediğinizde müşteriye yazarsınız.</p>
</body></html>`;

  return { subject, text, html };
}
