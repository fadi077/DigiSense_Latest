import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function getEmailConfig() {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.trim();
  const host = process.env.EMAIL_HOST?.trim() || "smtp.hostinger.com";
  const port = Number(process.env.EMAIL_PORT) || 465;
  const to = process.env.EMAIL_TO?.trim() || user;

  return { user, pass, host, port, to };
}

export function getMissingEmailEnvVars(): string[] {
  const missing: string[] = [];
  if (!process.env.EMAIL_USER?.trim()) missing.push("EMAIL_USER");
  if (!process.env.EMAIL_PASS?.trim()) missing.push("EMAIL_PASS");
  return missing;
}

export function createMailTransporter() {
  const { user, pass, host, port } = getEmailConfig();

  if (!user || !pass) {
    throw new Error("EMAIL_NOT_CONFIGURED");
  }

  const options: SMTPTransport.Options = {
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  };

  if (port === 587) {
    options.secure = false;
    options.requireTLS = true;
  }

  return nodemailer.createTransport(options);
}
