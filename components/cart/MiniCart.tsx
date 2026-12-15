"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useHydrated } from "@/lib/hooks";
import { formatPrice } from "@/lib/utils";
import { cartTotals, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "./QuantityStepper";

export function MiniCart() {
  const isOpen = useUI((s) => s.panel === "cart");
  const close = useUI((s) => s.close);
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const setQuantity = useCart((s) => s.setQuantity);
  const list = hydrated ? items : [];
  const t = cartTotals(list);
  const progress = Math.min(100, (t.subtotal / siteConfig.freeShippingThreshold) * 100);

  return (
    <Drawer open={isOpen} onClose={close} side="right" label="Shopping bag">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <h2 className="font-display text-2xl">
          Your Bag <span className="font-sans text-sm text-mute">({list.reduce((n, i) => n + i.quantity, 0)})</span>
        </h2>
        <button type="button" onClick={close} className="p-2 text-ivory hover:text-gold" aria-label="Close bag">
          <Icon name="close" size={22} />
        </button>
      </div>

      {/* Free shipping progress */}
      <div className="border-b border-white/10 px-6 py-4" data-stagger>
        <p className="text-xs text-gold-soft">
          {t.qualifies ? (
            <>
              <Icon name="sparkle" size={12} className="mr-1 inline text-gold" />
              You&apos;ve unlocked <strong className="text-gold">10% off + free shipping</strong>
            </>
          ) : (
            <>
              Add <strong className="text-gold">{formatPrice(t.remainingForFree)}</strong> more for 10% off + free shipping
            </>
          )}
        </p>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-soft transition-[width] duration-700 ease-[var(--ease-luxe)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {list.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center" data-stagger>
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 text-gold">
            <Icon name="bag" size={32} strokeWidth={1.2} />
          </span>
          <p className="font-display text-xl">Your bag is empty</p>
          <p className="text-sm text-mute">Discover palettes, bases and glow essentials.</p>
          <Link href="/shop" onClick={close} className="btn btn-gold mt-2">
            Start shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-white/10 overflow-y-auto px-6" data-lenis-prevent>
            {list.map((item) => (
              <li key={item.key} className="flex gap-4 py-5" data-stagger>
                <Link
                  href={`/product/${item.slug}`}
                  onClick={close}
                  className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-ink"
                >
                  <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={close}
                      className="line-clamp-2 text-sm text-ivory hover:text-gold"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => remove(item.key)}
                      className="shrink-0 p-1 text-mute hover:text-gold"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                  {item.options && (
                    <p className="mt-1 text-xs text-mute">
                      {Object.entries(item.options)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" · ")}
                    </p>
                  )}
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <QuantityStepper
                      size="sm"
                      min={0}
                      value={item.quantity}
                      max={item.maxQuantity}
                      onChange={(q) => setQuantity(item.key, q)}
                      label={item.name}
                    />
                    <span className="text-sm text-gold">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/10 px-6 py-5" data-stagger>
            <dl className="space-y-1.5 text-sm">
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
              <div className="flex justify-between border-t border-white/10 pt-3 font-display text-lg">
                <dt>Total</dt>
                <dd className="text-gold">{formatPrice(t.total)}</dd>
              </div>
            </dl>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link href="/cart" onClick={close} className="btn btn-outline">
                View bag
              </Link>
              <Link href="/checkout" onClick={close} className="btn btn-gold">
                Checkout
              </Link>
            </div>
            <p className="mt-3 text-center text-xs text-mute">Cash on Delivery across Pakistan</p>
          </div>
        </>
      )}
    </Drawer>
  );
}
