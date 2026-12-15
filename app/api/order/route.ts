import { NextResponse } from "next/server";
import { getWhatsAppNumber, siteConfig } from "@/config/site";
import { getProducts } from "@/lib/catalog";
import { EMAIL_RE, ORDER_EMAIL_FROM, ORDER_EMAIL_TO, escapeHtml, getResend } from "@/lib/email";
import { PK_CITIES, computeTotals, normalisePkPhone } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";

type Line = { productId: string; quantity: number; options?: Record<string, string> };

interface OrderBody {
  customer?: {
    name?: string;
    phone?: string;
    email?: string;
    city?: string;
    address?: string;
    notes?: string;
  };
  items?: Line[];
  /** Honeypot: real users never fill this. */
  company?: string;
}

// Best-effort, per-instance throttle against accidental double submits and simple abuse.
const recent = new Map<string, number>();

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: OrderBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body.company) return NextResponse.json({ ok: true, orderId: "YSW-0" }); // silently drop bots

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  if ((recent.get(ip) ?? 0) > now - 8000) {
    return NextResponse.json({ error: "Please wait a few seconds before placing another order." }, { status: 429 });
  }

  // ---- Validate customer ----
  const c = body.customer ?? {};
  const name = str(c.name, 80);
  const phone = normalisePkPhone(str(c.phone, 20));
  const email = str(c.email, 120);
  const city = str(c.city, 60);
  const address = str(c.address, 300);
  const notes = str(c.notes, 500);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your full name.";
  if (!phone) errors.phone = "Please enter a valid Pakistani mobile number, e.g. 0300 1234567.";
  if (email && !EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!city || (!PK_CITIES.includes(city as (typeof PK_CITIES)[number]) && city.length < 2)) errors.city = "Please choose your city.";
  if (address.length < 10) errors.address = "Please enter your full delivery address.";
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });

  // ---- Validate items against the catalogue (never trust client prices) ----
  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  if (!rawItems.length) return NextResponse.json({ error: "Your bag is empty." }, { status: 422 });

  const catalogue = new Map((await getProducts()).map((p) => [p.id, p]));
  const lines: { name: string; sku: string; qty: number; price: number; options: string }[] = [];
  for (const it of rawItems) {
    const p = catalogue.get(String(it?.productId));
    const qty = Math.floor(Number(it?.quantity));
    if (!p || !Number.isFinite(qty) || qty < 1 || qty > 99) {
      return NextResponse.json({ error: "Some items in your bag are no longer available. Please review your bag." }, { status: 422 });
    }
    if (qty > p.stock) {
      return NextResponse.json({ error: `Only ${p.stock} of ${p.name} left in stock.` }, { status: 422 });
    }
    const opts: string[] = [];
    for (const o of p.options ?? []) {
      const chosen = it.options?.[o.name];
      if (!chosen || !o.values.includes(chosen)) {
        return NextResponse.json({ error: `Please choose a ${o.name.toLowerCase()} for ${p.name}.` }, { status: 422 });
      }
      opts.push(`${o.name}: ${chosen}`);
    }
    lines.push({ name: p.name, sku: p.sku, qty, price: p.price, options: opts.join(", ") });
  }

  const totals = computeTotals(
    lines.reduce((s, l) => s + l.price * l.qty, 0),
    true,
  );
  const orderId = `YSW-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  recent.set(ip, now);

  // ---- WhatsApp confirmation message ----
  const waText = [
    `Hi ${siteConfig.name}, I just placed order ${orderId}.`,
    ...lines.map((l) => `• ${l.name}${l.options ? ` (${l.options})` : ""} x ${l.qty}`),
    `Total: ${formatPrice(totals.total)} (Cash on Delivery)`,
    `Name: ${name}`,
    `City: ${city}`,
    `Please confirm my order.`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(waText)}`;

  // ---- Email ----
  const rows = lines
    .map(
      (l) =>
        `<tr><td style="padding:8px;border-bottom:1px solid #eee">${escapeHtml(l.name)}${
          l.options ? `<br><small style="color:#777">${escapeHtml(l.options)}</small>` : ""
        }<br><small style="color:#999">${l.sku}</small></td><td style="padding:8px;border-bottom:1px solid #eee;text-align:center">${l.qty}</td><td style="padding:8px;border-bottom:1px solid #eee;text-align:right">${formatPrice(
          l.price * l.qty,
        )}</td></tr>`,
    )
    .join("");
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#1a1a1a">
    <h2 style="font-family:Georgia,serif;color:#9c7a55">New order ${orderId}</h2>
    <p><strong>Payment:</strong> Cash on Delivery</p>
    <h3>Customer</h3>
    <p>${escapeHtml(name)}<br>${escapeHtml(phone!)}${email ? `<br>${escapeHtml(email)}` : ""}<br>${escapeHtml(address)}<br>${escapeHtml(city)}</p>
    ${notes ? `<p><strong>Notes:</strong> ${escapeHtml(notes)}</p>` : ""}
    <table style="width:100%;border-collapse:collapse;margin-top:16px">
      <thead><tr style="background:#f8f3ec"><th style="padding:8px;text-align:left">Item</th><th style="padding:8px">Qty</th><th style="padding:8px;text-align:right">Amount</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p style="text-align:right;margin-top:16px">
      Subtotal: ${formatPrice(totals.subtotal)}<br>
      ${totals.discount ? `Discount (10%): -${formatPrice(totals.discount)}<br>` : ""}
      Shipping: ${totals.shipping ? formatPrice(totals.shipping) : "Free"}<br>
      <strong style="font-size:18px">Total: ${formatPrice(totals.total)}</strong>
    </p>
  </div>`;

  const resend = getResend();
  if (resend) {
    const { error } = await resend.emails.send({
      from: ORDER_EMAIL_FROM(),
      to: ORDER_EMAIL_TO(),
      replyTo: email || undefined,
      subject: `New order ${orderId}: ${formatPrice(totals.total)} (${name}, ${city})`,
      html,
    });
    if (error) {
      console.error("Order email failed", error);
      recent.delete(ip);
      return NextResponse.json(
        { error: "We couldn't place your order right now. Please try again or order on WhatsApp.", whatsappUrl },
        { status: 502 },
      );
    }
    if (email) {
      // Customer copy is best-effort.
      await resend.emails
        .send({
          from: ORDER_EMAIL_FROM(),
          to: email,
          subject: `Your Yaswa order ${orderId} is received`,
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto"><h2 style="font-family:Georgia,serif;color:#9c7a55">Thank you, ${escapeHtml(
            name.split(" ")[0],
          )}!</h2><p>We've received your order and will confirm it on WhatsApp shortly.</p>${html}</div>`,
        })
        .catch((e) => console.error("Customer email failed", e));
    }
  } else {
    console.info(`[order] RESEND_API_KEY not set. Order ${orderId} for ${name} (${phone}), total ${totals.total}`);
  }

  return NextResponse.json({ ok: true, orderId, totals, whatsappUrl });
}
