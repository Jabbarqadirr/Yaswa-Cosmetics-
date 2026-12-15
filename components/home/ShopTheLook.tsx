"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { flyToCart } from "@/lib/flyToCart";
import { cn, formatPrice } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/product/Price";
import type { CardProduct } from "@/components/product/types";

export interface LookItem {
  product: CardProduct;
  /** Hotspot position on the image, in percent. */
  x: number;
  y: number;
}

/**
 * "Shop the Look": an editorial image with pulsing hotspots. Selecting a
 * hotspot highlights its product; "Add the full look" adds everything.
 */
export function ShopTheLook({ items }: { items: LookItem[] }) {
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);
  const pulse = useUI((s) => s.pulseCart);
  const image = useRef<HTMLDivElement>(null);
  const total = items.reduce((n, i) => n + i.product.price, 0);
  const compare = items.reduce((n, i) => n + (i.product.compareAtPrice ?? i.product.price), 0);

  async function addLook() {
    if (added) return;
    const flight = flyToCart(image.current);
    for (const { product: p } of items) {
      add({
        productId: p.id,
        slug: p.slug,
        name: p.name,
        image: p.images[0],
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        maxQuantity: p.stock,
        options: p.options?.length ? Object.fromEntries(p.options.map((o) => [o.name, o.values[0]])) : undefined,
      });
    }
    await flight;
    pulse();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <section className="container-x py-20 lg:py-28" aria-labelledby="look-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div ref={image} className="relative overflow-hidden rounded-3xl border border-gold/15 lg:col-span-6" data-reveal="clip">
          <div className="relative aspect-[5/6]">
            <Image
              src="/images/banners/shop-the-look.webp"
              alt="Editorial look featuring Yaswa glow products"
              fill
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            {items.map((it, i) => (
              <button
                key={it.product.id}
                type="button"
                onClick={() => setActive(i)}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${it.x}%`, top: `${it.y}%` }}
                aria-label={`Show ${it.product.name}`}
                aria-pressed={active === i}
              >
                <span className={cn("absolute inset-0 rounded-full bg-gold/50", active === i ? "animate-ping" : "")} />
                <span
                  className={cn(
                    "relative flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-medium transition-all duration-500",
                    active === i ? "scale-110 border-gold bg-gold text-ink" : "border-ivory/80 bg-ink/85 text-ivory group-hover:border-gold",
                  )}
                >
                  {i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-3" data-reveal>
            <span className="h-px w-8 bg-gold" aria-hidden />
            Shop the look
          </p>
          <h2 id="look-title" className="h-section mt-4" data-reveal>
            The <em className="text-gold-gradient">Golden Hour</em> glow
          </h2>
          <p className="mt-4 max-w-lg text-ivory/65" data-reveal>
            A luminous, sun-kissed look in three steps. Tap the dots to explore each product, or take the whole look home.
          </p>

          <ol className="mt-8 space-y-3">
            {items.map((it, i) => (
              <li
                key={it.product.id}
                data-reveal
                className={cn(
                  "flex items-center gap-2 rounded-2xl border pr-2 transition-all duration-500",
                  active === i ? "border-gold/60 bg-gold/[0.06]" : "border-white/10 hover:border-gold/30",
                )}
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="flex min-w-0 flex-1 items-center gap-4 p-3 text-left"
                  aria-pressed={active === i}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm transition-colors",
                      active === i ? "border-gold bg-gold text-ink" : "border-white/20 text-ivory/70",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg">
                    <Image src={it.product.images[0]} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-mute">{it.product.categoryName}</span>
                    <span className="block truncate text-sm text-ivory">{it.product.name}</span>
                    <Price price={it.product.price} compareAtPrice={it.product.compareAtPrice} size="sm" />
                  </span>
                </button>
                <Link
                  href={`/product/${it.product.slug}`}
                  className="shrink-0 p-2 text-gold hover:text-gold-soft"
                  aria-label={`View ${it.product.name}`}
                >
                  <Icon name="arrowRight" size={18} />
                </Link>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6" data-reveal>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-mute">The complete look</p>
              <p className="mt-1 flex items-baseline gap-3">
                <span className="font-display text-3xl text-gold">{formatPrice(total)}</span>
                {compare > total && <s className="text-sm text-mute">{formatPrice(compare)}</s>}
              </p>
            </div>
            <button type="button" onClick={addLook} className={cn("btn btn-gold", added && "!bg-ivory")} aria-live="polite">
              {added ? (
                <>
                  <Icon name="check" size={17} /> Look added
                </>
              ) : (
                <>
                  <Icon name="bag" size={17} /> Add the full look
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
