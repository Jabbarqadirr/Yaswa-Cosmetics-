"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { AddToCartButton } from "./AddToCartButton";
import { Stars } from "./Stars";
import type { CardProduct } from "./types";

const BADGE: Record<string, string> = { new: "New", bestseller: "Bestseller", limited: "Limited" };

/**
 * Storefront product card: square photo on a light well (second photo on
 * hover), centred title, rating, price and a full-width pill button.
 * Products with options, and courses, open the quick-view drawer instead
 * of adding straight to the bag.
 */
export function ProductCard({ product, priority = false, sizes }: { product: CardProduct; priority?: boolean; sizes?: string }) {
  const media = useRef<HTMLDivElement>(null);
  // The hover photo is only requested once the pointer first enters the card,
  // so scrolling past a row decodes one image per card instead of two.
  const [hoverReady, setHoverReady] = useState(false);
  const setQuickView = useUI((s) => s.setQuickView);
  const onSale = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const isCourse = Boolean(product.course);
  const needsOptions = Boolean(product.options?.length);
  const href = `/product/${product.slug}`;
  const imgSizes = sizes ?? "(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 46vw";
  const badge = onSale ? "Sale" : product.badges?.[0] ? BADGE[product.badges[0]] : null;

  return (
    <article
      className="group/card flex h-full flex-col text-center"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHoverReady(true)}
    >
      <div ref={media} className="relative aspect-square overflow-hidden bg-charcoal">
        <Link href={href} className="absolute inset-0" aria-label={product.name}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes={imgSizes}
            className="object-cover transition-[opacity,transform] duration-500 ease-out [@media(hover:hover)]:group-hover/card:opacity-0"
          />
          {hoverReady && product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes={imgSizes}
              className="hidden object-cover opacity-0 transition-[opacity,transform] duration-500 ease-out [@media(hover:hover)]:block [@media(hover:hover)]:group-hover/card:scale-[1.03] [@media(hover:hover)]:group-hover/card:opacity-100"
            />
          )}
        </Link>
        {badge && (
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-espresso px-3 py-1 text-[0.75rem] text-white">
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center px-1 pt-3.5">
        <h3 className="font-display text-[0.86rem] leading-snug tracking-[0.02em] text-ivory sm:text-[0.92rem]">
          <Link href={href} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-center gap-1.5">
          <Stars rating={product.rating} size={12} />
          <span className="text-[0.72rem] text-ivory/80">({product.reviewCount})</span>
        </div>
        <p className="mt-2.5 flex flex-col items-center text-[0.98rem] leading-snug text-ivory">
          {onSale && (
            <s className="text-[0.85rem] text-mute">
              <span className="sr-only">Regular price </span>
              {formatPrice(product.compareAtPrice!)}
            </s>
          )}
          <span>
            {onSale && <span className="sr-only">Sale price </span>}
            {needsOptions && !isCourse ? "From " : ""}
            {formatPrice(product.price)}
          </span>
        </p>

        <div className="mt-auto w-full pt-4">
          {needsOptions || isCourse ? (
            <button
              type="button"
              onClick={() => setQuickView(product.slug)}
              className="pill pill-outline h-[46px] w-full px-3 text-[0.92rem]"
              aria-label={`${isCourse ? "View course" : "Choose options"}: ${product.name}`}
            >
              {isCourse ? "View course" : "Choose options"}
            </button>
          ) : (
            <AddToCartButton
              variant="pill-outline"
              label="Add to cart"
              className="h-[46px] w-full px-3 text-[0.92rem]"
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
      </div>
    </article>
  );
}
