import nodemailer, { type Transporter } from "nodemailer";
import { SITE_CONFIG } from "@/lib/siteConfig";

export interface ContactInquiryEmailInput {
  fullName: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  budget: string;
  details: string;
  receivedAt: string;
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromName: string;
  fromEmail: string;
  receiverEmail: string;
}

export class MailerConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailerConfigError";
  }
}

const PLACEHOLDER_VALUES = new Set([
  "your-email@gmail.com",
  "your-app-password",
  "your-16-char-app-password",
  "replace-with-app-password",
]);

let cachedTransporter: Transporter | null = null;
let cachedConfigKey = "";

function isPlaceholder(value: string): boolean {
  return !value || PLACEHOLDER_VALUES.has(value.trim().toLowerCase());
}

function getSmtpConfig(): SmtpConfig {
  const host = (process.env.SMTP_HOST || "").trim();
  const rawPort = Number(process.env.SMTP_PORT || 587);
  const port = Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 587;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").trim();
  const fromName = sanitizeHeaderText(
    (process.env.MAIL_FROM_NAME || SITE_CONFIG.name).trim() || SITE_CONFIG.name
  );
  const fromEmail = (process.env.MAIL_FROM_EMAIL || user).trim();
  const receiverEmail = (
    process.env.CONTACT_RECEIVER_EMAIL ||
    user ||
    SITE_CONFIG.email
  ).trim();

  if (
    !host ||
    isPlaceholder(user) ||
    isPlaceholder(pass) ||
    isPlaceholder(fromEmail) ||
    isPlaceholder(receiverEmail)
  ) {
    throw new MailerConfigError(
      "SMTP credentials are missing or still set to example values in .env."
    );
  }

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromName,
    fromEmail,
    receiverEmail,
  };
}

function getTransporter(config: SmtpConfig): Transporter {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}:${config.pass}`;
  if (cachedTransporter && cachedConfigKey === key) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  cachedConfigKey = key;

  return cachedTransporter;
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n"]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildInquiryEmailContent(inquiry: ContactInquiryEmailInput) {
  const safeName = escapeHtml(inquiry.fullName);
  const safeEmail = escapeHtml(inquiry.email);
  const safePhone = escapeHtml(inquiry.phone);
  const safeCompany = escapeHtml(inquiry.company || "Not provided");
  const safeService = escapeHtml(inquiry.service);
  const safeBudget = escapeHtml(inquiry.budget);
  const safeDetails = escapeHtml(inquiry.details).replace(/\n/g, "<br />");
  const safeReceivedAt = escapeHtml(inquiry.receivedAt);

  const text = [
    "New Project Inquiry — Zenerix",
    "========================================",
    `Full Name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    `Phone Number: ${inquiry.phone}`,
    `Company / Brand: ${inquiry.company || "Not provided"}`,
    `Service: ${inquiry.service}`,
    `Estimated Budget: ${inquiry.budget}`,
    `Received At: ${inquiry.receivedAt}`,
    "",
    "Project Details:",
    inquiry.details,
  ].join("\n");

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#070A09;color:#E6FBF6;font-family:Inter,Segoe UI,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#0E1513;border:1px solid rgba(230,251,246,0.12);border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid rgba(230,251,246,0.1);">
          <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#06D6A0;margin-bottom:6px;">
            Zenerix Project Inquiry
          </div>
          <h1 style="margin:0;font-size:22px;font-weight:500;color:#E6FBF6;">
            New Lead from ${safeName}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:8px 0;color:#8AA49E;width:160px;vertical-align:top;">Full Name</td>
              <td style="padding:8px 0;color:#E6FBF6;font-weight:500;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#8AA49E;vertical-align:top;">Email</td>
              <td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#06D6A0;text-decoration:none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#8AA49E;vertical-align:top;">Phone Number</td>
              <td style="padding:8px 0;color:#E6FBF6;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#8AA49E;vertical-align:top;">Company / Brand</td>
              <td style="padding:8px 0;color:#E6FBF6;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#8AA49E;vertical-align:top;">Service</td>
              <td style="padding:8px 0;color:#E6FBF6;">${safeService}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#8AA49E;vertical-align:top;">Estimated Budget</td>
              <td style="padding:8px 0;color:#06D6A0;font-weight:600;">${safeBudget}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px;background-color:#070A09;border:1px solid rgba(230,251,246,0.08);border-radius:8px;">
            <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#8AA49E;margin-bottom:8px;">
              Project Details
            </div>
            <div style="font-size:14px;line-height:1.6;color:#E6FBF6;">
              ${safeDetails}
            </div>
          </div>

          <p style="margin:20px 0 0;font-size:12px;color:#8AA49E;">
            Submitted at ${safeReceivedAt} · Reply directly to this email to respond to ${safeName}.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  return { text, html };
}

/**
 * Sends a structured contact inquiry email to the configured mailbox via Nodemailer SMTP.
 */
export async function sendContactInquiryEmail(
  inquiry: ContactInquiryEmailInput
): Promise<void> {
  const config = getSmtpConfig();
  const transporter = getTransporter(config);
  const { text, html } = buildInquiryEmailContent(inquiry);

  const safeSenderName = sanitizeHeaderText(inquiry.fullName);
  const safeSubjectService = sanitizeHeaderText(inquiry.service);

  await transporter.sendMail({
    from: `"${config.fromName}" <${config.fromEmail}>`,
    to: config.receiverEmail,
    replyTo: `"${safeSenderName}" <${inquiry.email}>`,
    subject: `[Zenerix Inquiry] ${safeSubjectService} — ${safeSenderName}`,
    text,
    html,
  });
}
