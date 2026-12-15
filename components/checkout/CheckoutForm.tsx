"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ensureGsap } from "@/lib/gsap";
import { useHydrated } from "@/lib/hooks";
import { PK_CITIES, normalisePkPhone } from "@/lib/pricing";
import { cn, formatPrice, prefersReducedMotion } from "@/lib/utils";
import { cartTotals, useCart } from "@/store/cart";
import { Icon } from "@/components/ui/Icon";

type Errors = Partial<Record<"name" | "phone" | "email" | "city" | "address", string>>;
type Done = { orderId: string; total: number; whatsappUrl: string; name: string };

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.2em] text-mute">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-mute">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutForm() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fallbackWa, setFallbackWa] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const list = hydrated ? items : [];
  const t = cartTotals(list);

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    if (String(fd.get("name")).trim().length < 2) e.name = "Please enter your full name.";
    if (!normalisePkPhone(String(fd.get("phone")))) e.phone = "Enter a valid mobile number, e.g. 0300 1234567.";
    const email = String(fd.get("email")).trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email address.";
    if (!String(fd.get("city"))) e.city = "Please choose your city.";
    if (String(fd.get("address")).trim().length < 10) e.address = "Please enter your full address (house, street, area).";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: fd.get("company"),
          customer: {
            name: fd.get("name"),
            phone: fd.get("phone"),
            email: fd.get("email"),
            city: fd.get("city"),
            address: fd.get("address"),
            notes: fd.get("notes"),
          },
          items: list.map((i) => ({ productId: i.productId, quantity: i.quantity, options: i.options })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setFallbackWa(data.whatsappUrl ?? "");
        throw new Error(data.error || "Something went wrong.");
      }
      setDone({ orderId: data.orderId, total: data.totals.total, whatsappUrl: data.whatsappUrl, name: String(fd.get("name")).split(" ")[0] });
      clear();
      window.__lenis?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        if (successRef.current && !prefersReducedMotion()) {
          const { gsap } = ensureGsap();
          gsap.fromTo(successRef.current.querySelectorAll("[data-s]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: "expo.out" });
          gsap.fromTo(successRef.current.querySelector("[data-check]"), { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.9, delay: 0.3, ease: "power2.out" });
        }
        successRef.current?.focus();
      });
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
      return;
    }
    setStatus("idle");
  }

  if (done) {
    return (
      <div ref={successRef} tabIndex={-1} className="mx-auto max-w-xl py-10 text-center focus:outline-none" role="status">
        <span data-s className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-gold text-gold">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path data-check d="m5 12.5 4.5 4.5L19 7" strokeDasharray="40" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p data-s className="eyebrow mt-8">
          Order {done.orderId}
        </p>
        <h2 data-s className="mt-3 font-display text-4xl">
          Thank you, {done.name}!
        </h2>
        <p data-s className="mt-4 text-ivory/70">
          Your order of <span className="text-gold">{formatPrice(done.total)}</span> has been received. Pay in cash when it arrives. Tap below to
          confirm on WhatsApp for the fastest dispatch.
        </p>
        <div data-s className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a href={done.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-ink before:bg-ivory">
            <Icon name="whatsapp" size={18} /> Confirm on WhatsApp
          </a>
          <Link href="/shop" className="btn btn-outline">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (!hydrated) return <div className="min-h-[50vh]" aria-busy="true" />;

  if (!list.length) {
    return (
      <div className="py-20 text-center">
        <h2 className="font-display text-3xl">Your bag is empty</h2>
        <Link href="/shop" className="btn btn-gold mt-8">
          Start shopping
        </Link>
      </div>
    );
  }

  const input = (name: keyof Errors) =>
    cn("input", errors[name] && "!border-red-300");

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-12 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-7">
        <fieldset className="space-y-7">
          <legend className="mb-6 flex items-center gap-3 font-display text-2xl">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold font-sans text-sm text-ink">1</span>
            Contact
          </legend>
          <Field id="name" label="Full name *" error={errors.name}>
            <input id="name" name="name" autoComplete="name" className={input("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          </Field>
          <div className="grid gap-7 sm:grid-cols-2">
            <Field id="phone" label="Mobile number *" error={errors.phone} hint="We'll confirm your order on this number">
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0300 1234567"
                className={input("phone")}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
            </Field>
            <Field id="email" label="Email (optional)" error={errors.email} hint="For your order receipt">
              <input id="email" name="email" type="email" autoComplete="email" className={input("email")} aria-invalid={!!errors.email} />
            </Field>
          </div>
        </fieldset>

        <fieldset className="space-y-7">
          <legend className="mb-6 flex items-center gap-3 font-display text-2xl">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold font-sans text-sm text-ink">2</span>
            Delivery
          </legend>
          <Field id="city" label="City *" error={errors.city}>
            <select id="city" name="city" defaultValue="" autoComplete="address-level2" className={cn(input("city"), "bg-ink")} aria-invalid={!!errors.city}>
              <option value="" disabled>
                Select your city
              </option>
              {PK_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <Field id="address" label="Full address *" error={errors.address}>
            <textarea
              id="address"
              name="address"
              rows={3}
              autoComplete="street-address"
              placeholder="House / flat, street, area"
              className={cn(input("address"), "resize-none")}
              aria-invalid={!!errors.address}
            />
          </Field>
          <Field id="notes" label="Order notes (optional)">
            <textarea id="notes" name="notes" rows={2} placeholder="Landmark, preferred delivery time..." className="input resize-none" />
          </Field>
          {/* Honeypot */}
          <div className="hidden" aria-hidden>
            <label>
              Company <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-6 flex items-center gap-3 font-display text-2xl">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold font-sans text-sm text-ink">3</span>
            Payment
          </legend>
          <label className="flex items-center gap-4 rounded-2xl border border-gold/50 bg-gold/[0.06] p-5">
            <input type="radio" name="payment" value="cod" defaultChecked className="h-4 w-4 accent-[#C8A27C]" />
            <span className="flex-1">
              <span className="block text-ivory">Cash on Delivery</span>
              <span className="text-xs text-mute">Pay in cash when your order arrives</span>
            </span>
            <Icon name="cash" size={22} className="text-gold" />
          </label>
        </fieldset>
      </div>

      <aside className="lg:col-span-5" aria-label="Order summary">
        <div className="rounded-3xl border border-white/10 bg-charcoal/60 p-7 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl">Your order</h2>
          <ul className="mt-6 max-h-80 space-y-4 overflow-y-auto pr-1" data-lenis-prevent>
            {list.map((i) => (
              <li key={i.key} className="flex items-center gap-4">
                <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg">
                  <Image src={i.image} alt="" fill sizes="56px" className="object-cover" />
                  <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-ink">
                    {i.quantity}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{i.name}</span>
                  {i.options && <span className="block text-xs text-mute">{Object.values(i.options).join(" · ")}</span>}
                </span>
                <span className="text-sm text-gold">{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">Subtotal</dt>
              <dd>{formatPrice(t.subtotal)}</dd>
            </div>
            {t.discount > 0 && (
              <div className="flex justify-between text-gold">
                <dt>10% discount</dt>
                <dd>-{formatPrice(t.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-mute">Shipping</dt>
              <dd>{t.shipping ? formatPrice(t.shipping) : "Free"}</dd>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-4 font-display text-xl">
              <dt>Total</dt>
              <dd className="text-gold">{formatPrice(t.total)}</dd>
            </div>
          </dl>
          {status === "error" && (
            <div className="mt-5 rounded-xl border border-red-300/30 bg-red-300/5 p-4 text-sm text-red-200" role="alert">
              {message}
              {fallbackWa && (
                <a href={fallbackWa} target="_blank" rel="noopener noreferrer" className="mt-2 block text-[#7ee2a3] underline">
                  Order on WhatsApp instead
                </a>
              )}
            </div>
          )}
          <button type="submit" className="btn btn-gold mt-6 w-full" disabled={status === "submitting"}>
            {status === "submitting" ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> Placing order...
              </>
            ) : (
              <>Place order · {formatPrice(t.total)}</>
            )}
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-mute">
            <Icon name="shield" size={14} /> Your details are only used to deliver your order.
          </p>
        </div>
      </aside>
    </form>
  );
}
