"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useHydrated } from "@/lib/hooks";
import { formatPrice } from "@/lib/utils";
import { cartTotals, useCart } from "@/store/cart";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "./QuantityStepper";

export function CartView({ whatsappNumber }: { whatsappNumber: string }) {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const list = hydrated ? items : [];
  const t = cartTotals(list);
  const progress = Math.min(100, (t.subtotal / siteConfig.freeShippingThreshold) * 100);

  if (!hydrated) return <div className="min-h-[50vh]" aria-busy="true" />;

  if (!list.length) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/30 text-gold">
          <Icon name="bag" size={38} strokeWidth={1.1} />
        </span>
        <h2 className="mt-8 font-display text-3xl">Your bag is empty</h2>
        <p className="mt-3 max-w-sm text-ivory/65">Explore palettes, bases and glow essentials made for you.</p>
        <Link href="/shop" className="btn btn-gold mt-8">
          Continue shopping
        </Link>
      </div>
    );
  }

  const waText = `Hi ${siteConfig.name}, I'd like to confirm this order:\n${list
    .map((i) => `• ${i.name}${i.options ? ` (${Object.values(i.options).join(", ")})` : ""} x ${i.quantity}`)
    .join("\n")}\nTotal: ${formatPrice(t.total)}`;

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="mb-6 rounded-2xl border border-gold/20 bg-gold/[0.05] p-5">
          <p className="text-sm text-gold-soft">
            {t.qualifies ? (
              <>You&apos;ve unlocked 10% off and free shipping.</>
            ) : (
              <>
                Add <strong className="text-gold">{formatPrice(t.remainingForFree)}</strong> more to unlock 10% off and free shipping.
              </>
            )}
          </p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-gradient-to-r from-gold-deep via-gold to-gold-soft transition-[width] duration-700" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <table className="w-full text-left">
          <caption className="sr-only">Items in your bag</caption>
          <thead className="hidden border-b border-white/10 text-xs uppercase tracking-[0.2em] text-mute sm:table-header-group">
            <tr>
              <th scope="col" className="pb-4 font-normal">Product</th>
              <th scope="col" className="pb-4 text-center font-normal">Quantity</th>
              <th scope="col" className="pb-4 text-right font-normal">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {list.map((item) => (
              <tr key={item.key} className="grid grid-cols-[auto_1fr] gap-x-4 py-6 sm:table-row">
                <td className="row-span-2 sm:py-6">
                  <div className="flex items-center gap-5">
                    <Link href={`/product/${item.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-charcoal">
                      <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                    </Link>
                    <div className="hidden sm:block">
                      <Link href={`/product/${item.slug}`} className="font-display text-lg hover:text-gold">
                        {item.name}
                      </Link>
                      {item.options && (
                        <p className="mt-1 text-xs text-mute">
                          {Object.entries(item.options)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(" · ")}
                        </p>
                      )}
                      <p className="mt-1 text-sm text-gold">{formatPrice(item.price)}</p>
                      <button type="button" onClick={() => remove(item.key)} className="mt-2 inline-flex items-center gap-1 text-xs text-mute hover:text-gold">
                        <Icon name="trash" size={13} /> Remove
                      </button>
                    </div>
                  </div>
                </td>
                <td className="sm:hidden">
                  <Link href={`/product/${item.slug}`} className="font-display text-lg leading-tight hover:text-gold">
                    {item.name}
                  </Link>
                  {item.options && <p className="mt-1 text-xs text-mute">{Object.values(item.options).join(" · ")}</p>}
                </td>
                <td className="flex items-center justify-between gap-3 sm:table-cell sm:py-6 sm:text-center">
                  <QuantityStepper size="sm" min={0} value={item.quantity} max={item.maxQuantity} onChange={(q) => setQuantity(item.key, q)} label={item.name} />
                  <span className="text-gold sm:hidden">{formatPrice(item.price * item.quantity)}</span>
                </td>
                <td className="hidden py-6 text-right text-gold sm:table-cell">{formatPrice(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Link href="/shop" className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
          <Icon name="arrowLeft" size={14} /> Continue shopping
        </Link>
      </div>

      <aside className="lg:col-span-4" aria-label="Order summary">
        <div className="rounded-3xl border border-white/10 bg-charcoal/60 p-7 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl">Order summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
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
              <dt>Estimated total</dt>
              <dd className="text-gold">{formatPrice(t.total)}</dd>
            </div>
          </dl>
          <Link href="/checkout" className="btn btn-gold mt-7 w-full">
            Proceed to checkout
          </Link>
          <p className="mt-3 text-center text-xs text-mute">Cash on Delivery · Prices in PKR</p>
          <div className="mt-7 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/[0.06] p-5">
            <p className="flex items-center gap-2 text-sm text-ivory">
              <Icon name="whatsapp" size={18} className="text-[#25D366]" /> Prefer WhatsApp?
            </p>
            <p className="mt-2 text-xs text-ivory/65">Send your bag to our team and we&apos;ll confirm your order and delivery time in chat.</p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7ee2a3] hover:text-[#25D366]"
            >
              Order on WhatsApp <Icon name="arrowRight" size={14} />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
