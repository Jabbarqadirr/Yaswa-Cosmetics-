import { NextResponse } from "next/server";
import { EMAIL_RE, ORDER_EMAIL_FROM, ORDER_EMAIL_TO, escapeHtml, getResend } from "@/lib/email";

export async function POST(req: Request) {
  let email = "";
  try {
    const body = await req.json();
    email = String(body?.email ?? "").trim().slice(0, 200);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const resend = getResend();
  if (resend) {
    const { error } = await resend.emails.send({
      from: ORDER_EMAIL_FROM(),
      to: ORDER_EMAIL_TO(),
      subject: "New newsletter subscriber",
      html: `<p>New subscriber: <strong>${escapeHtml(email)}</strong></p>`,
    });
    if (error) {
      console.error("Newsletter email failed", error);
      return NextResponse.json({ error: "Could not subscribe right now. Please try again." }, { status: 502 });
    }
  } else {
    console.info("[newsletter] RESEND_API_KEY not set; subscriber:", email);
  }

  return NextResponse.json({ ok: true });
}
