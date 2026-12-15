import { NextResponse } from "next/server";
import { EMAIL_RE, ORDER_EMAIL_FROM, ORDER_EMAIL_TO, escapeHtml, getResend } from "@/lib/email";
import { normalisePkPhone } from "@/lib/pricing";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (body.company) return NextResponse.json({ ok: true });

  const name = str(body.name, 80);
  const email = str(body.email, 120);
  const phoneRaw = str(body.phone, 20);
  const phone = phoneRaw ? normalisePkPhone(phoneRaw) : "";
  const subject = str(body.subject, 120) || "General enquiry";
  const message = str(body.message, 2000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (phoneRaw && !phone) errors.phone = "Please enter a valid mobile number.";
  if (message.length < 10) errors.message = "Please write a slightly longer message.";
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });

  const resend = getResend();
  if (resend) {
    const { error } = await resend.emails.send({
      from: ORDER_EMAIL_FROM(),
      to: ORDER_EMAIL_TO(),
      replyTo: email,
      subject: `${subject}: ${name}`,
      html: `<div style="font-family:Arial,sans-serif"><h2 style="font-family:Georgia,serif;color:#9c7a55">${escapeHtml(subject)}</h2>
        <p><strong>${escapeHtml(name)}</strong><br>${escapeHtml(email)}${phone ? `<br>${escapeHtml(phone)}` : ""}</p>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p></div>`,
    });
    if (error) {
      console.error("Contact email failed", error);
      return NextResponse.json({ error: "Could not send your message right now. Please try WhatsApp." }, { status: 502 });
    }
  } else {
    console.info(`[contact] RESEND_API_KEY not set. ${subject} from ${name} <${email}>`);
  }
  return NextResponse.json({ ok: true });
}
