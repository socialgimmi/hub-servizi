import type { ContactData } from "./contact-schema";
import { siteConfig } from "@/config/site";

const profileLabel: Record<ContactData["profile"], string> = {
  sportivo: "Sportivo professionista",
  societa: "Società sportiva",
  privato: "Privato o azienda",
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function formatMessage(d: ContactData) {
  const rows: [string, string][] = [
    ["Profilo", profileLabel[d.profile]],
    ["Aree", d.areas.join(", ")],
    ["Città", d.city || "—"],
    ["Tempistiche", d.timing || "—"],
    ["Nome", d.name],
    ["Email", d.email],
    ["Telefono", d.phone || "—"],
    ["Organizzazione", d.organization || "—"],
    ["Lingua", d.locale],
    ["Modulo", d.variant === "full" ? "Richiesta guidata" : "Richiesta rapida"],
  ];
  const subject = `Nuova richiesta dal sito — ${profileLabel[d.profile]} — ${d.name}`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessaggio:\n${d.message}\n`;
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><th align="left" style="color:#72634F">${k}</th><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(d.message)}</p>`;
  return { subject, text, html };
}

export class MailerNotConfiguredError extends Error {}

/**
 * Sends the contact request. Provider chosen with MAIL_PROVIDER:
 *  - "resend": Resend HTTP API (RESEND_API_KEY)
 *  - "smtp":   any SMTP server via nodemailer (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS)
 *  - unset / "console": logs the message (development fallback)
 */
export async function sendContactEmail(d: ContactData) {
  const provider = (process.env.MAIL_PROVIDER ?? "console").toLowerCase();
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email;
  const from = process.env.CONTACT_FROM_EMAIL || `Hub Servizi <no-reply@${new URL(siteConfig.url).hostname}>`;
  const { subject, text, html } = formatMessage(d);

  if (provider === "resend") {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new MailerNotConfiguredError("RESEND_API_KEY missing");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: d.email, subject, text, html }),
    });
    if (!res.ok) throw new Error(`Resend error ${res.status}`);
    return { provider };
  }

  if (provider === "smtp") {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
    if (!SMTP_HOST) throw new MailerNotConfiguredError("SMTP_HOST missing");
    const nodemailer = await import("nodemailer");
    const port = Number(SMTP_PORT || 587);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await transport.sendMail({ from, to, replyTo: d.email, subject, text, html });
    return { provider };
  }

  if (process.env.NODE_ENV === "production" && process.env.ALLOW_CONSOLE_MAILER !== "true") {
    throw new MailerNotConfiguredError("No mail provider configured in production");
  }
  console.info(`[contact] (console mailer) to=${to}\n${subject}\n${text}`);
  return { provider: "console" };
}
