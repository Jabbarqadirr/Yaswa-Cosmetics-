"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ensureGsap } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/hooks";
import { discountPercent, isFinePointer, prefersReducedMotion } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { Icon } from "@/components/ui/Icon";
import { AddToCartButton } from "./AddToCartButton";
import { Price } from "./Price";
import { Stars } from "./Stars";
import type { CardProduct } from "./types";

const BADGE: Record<string, string> = { new: "New", bestseller: "Bestseller", limited: "Limited" };

/**
 * Product card: hover image swap, 3D tilt (desktop), quick view, and
 * animated add-to-bag. Products with options open quick view instead.
 */
export function ProductCard({ product, priority = false, sizes }: { product: CardProduct; priority?: boolean; sizes?: string }) {
  const media = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const setQuickView = useUI((s) => s.setQuickView);
  const off = discountPercent(product.price, product.compareAtPrice);
  const isCourse = Boolean(product.course);
  const needsOptions = Boolean(product.options?.length);
  const href = `/product/${product.slug}`;
  // One action set per device type keeps the DOM (and hydration) light. The
  // server renders the touch version; hover devices swap after hydration.
  const canHover = useMediaQuery("(hover: hover)");

  useEffect(() => {
    const el = tilt.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    const { gsap } = ensureGsap();
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
    gsap.set(el, { transformPerspective: 900 });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * 9);
      rx(-py * 9);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <article className="group/card relative flex h-full flex-col" data-reveal>
      <div ref={tilt} className="relative">
        <div
          ref={media}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/5 bg-charcoal transition-colors duration-500 group-hover/card:border-gold/40"
        >
          <Link href={href} className="absolute inset-0 z-0" data-cursor="View" aria-label={product.name}>
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              priority={priority}
              sizes={sizes ?? "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"}
              className="object-cover transition-[opacity,transform] duration-[900ms] ease-[var(--ease-luxe)] group-hover/card:scale-105 [@media(hover:hover)]:group-hover/card:opacity-0"
            />
            {canHover && product.images[1] && (
              <Image
                src={product.images[1]}
                alt=""
                fill
                sizes={sizes ?? "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"}
                className="scale-110 object-cover opacity-0 transition-[opacity,transform] duration-[900ms] ease-[var(--ease-luxe)] [@media(hover:hover)]:group-hover/card:scale-100 [@media(hover:hover)]:group-hover/card:opacity-100"
              />
            )}
          </Link>

          {/* Badges */}
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5">
            {off && (
              <span className="rounded-full bg-gold px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-ink">
                -{off}%
              </span>
            )}
            {product.badges?.map((b) => (
              <span
                key={b}
                className="rounded-full border border-gold/50 bg-ink/85 px-2.5 py-1 text-[0.62rem] uppercase tracking-wider text-gold-soft"
              >
                {BADGE[b]}
              </span>
            ))}
          </div>

          {/* Quick view */}
          <button
            type="button"
            onClick={() => setQuickView(product.slug)}
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/85 text-ivory transition-all duration-500 hover:bg-gold hover:text-ink focus-visible:translate-x-0 focus-visible:opacity-100 [@media(hover:hover)]:translate-x-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:translate-x-0 [@media(hover:hover)]:group-hover/card:opacity-100"
            aria-label={`Quick view ${product.name}`}
          >
            <Icon name="eye" size={18} />
          </button>

          {/* Desktop: action slides up from the bottom */}
          {canHover && (
          <div className="absolute inset-x-3 bottom-3 z-10 hidden translate-y-4 opacity-0 transition-all duration-500 ease-[var(--ease-luxe)] group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100 [@media(hover:hover)]:block">
            {needsOptions || isCourse ? (
              <button
                type="button"
                onClick={() => setQuickView(product.slug)}
                className="btn btn-gold w-full px-4 py-3 text-[0.7rem]"
              >
                {isCourse ? "View course" : "Choose options"}
              </button>
            ) : (
              <AddToCartButton
                compact
                className="w-full"
                imageRef={media}
                item={{
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  image: product.images[0],
                  price: product.price,
                  compareAtPrice: product.compareAtPrice,
                  maxQuantity: product.stock,
                }}
              />
            )}
          </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.66rem] uppercase tracking-[0.22em] text-mute">{product.categoryName}</p>
        <h3 className="mt-1.5 font-sans text-[0.95rem] font-normal leading-snug text-ivory">
          <Link href={href} className="link-underline transition-colors hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <Stars rating={product.rating} size={12} />
          <span className="text-xs text-mute">({product.reviewCount})</span>
        </div>
        <Price price={product.price} compareAtPrice={product.compareAtPrice} className="mt-2" />

        {/* Touch devices: always-visible action */}
        {!canHover && (
        <div className="mt-4 [@media(hover:hover)]:hidden">
          {needsOptions || isCourse ? (
            <button
              type="button"
              onClick={() => setQuickView(product.slug)}
              className="btn btn-outline w-full px-3 py-2.5 text-[0.65rem]"
            >
              {isCourse ? "View course" : "Choose options"}
            </button>
          ) : (
            <AddToCartButton
              compact
              variant="outline"
              className="w-full px-3 py-2.5 text-[0.65rem]"
              imageRef={media}
              item={{
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.images[0],
                price: product.price,
                compareAtPrice: product.compareAtPrice,
                maxQuantity: product.stock,
              }}
            />
          )}
        </div>
        )}
      </div>
    </article>
  );
}
