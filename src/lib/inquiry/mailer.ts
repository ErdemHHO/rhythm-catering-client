import nodemailer from "nodemailer";
import type { InquiryEmail } from "./email";

const DEFAULT_TO = "info@rhythmgroup.com.tr";

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
};

/** Reads SMTP settings from the environment; null when delivery is not configured. */
export function smtpConfig(env: NodeJS.ProcessEnv = process.env): SmtpConfig | null {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass } = env;
  if (!host || !user || !pass) return null;
  const port = Number(env.SMTP_PORT || 465);
  const secure = env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465;
  return {
    host,
    port,
    secure,
    user,
    pass,
    from: env.INQUIRY_FROM_EMAIL || `"Rhythm Catering Web" <${user}>`,
    to: env.INQUIRY_TO_EMAIL || DEFAULT_TO,
  };
}

/** Sends an inquiry email through the company's own SMTP mailbox. */
export async function sendInquiryEmail(config: SmtpConfig, email: InquiryEmail, replyTo: string) {
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  await transport.sendMail({
    from: config.from,
    to: config.to,
    replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
}
