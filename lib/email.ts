import "server-only";
import { Resend } from "resend";

let client: Resend | null = null;

/** Returns a Resend client, or null when RESEND_API_KEY is not configured. */
export function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client ??= new Resend(key);
  return client;
}

export const ORDER_EMAIL_TO = () => process.env.ORDER_EMAIL_TO || "orders@yaswacosmetics.com";
export const ORDER_EMAIL_FROM = () => process.env.ORDER_EMAIL_FROM || "Yaswa Cosmetics <onboarding@resend.dev>";

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
