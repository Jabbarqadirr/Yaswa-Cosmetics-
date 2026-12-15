"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/data/types";
import { cn, formatPrice } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "@/components/cart/QuantityStepper";
import { AddToCartButton } from "./AddToCartButton";
import { OptionPicker, defaultOptions } from "./OptionPicker";

type Purchasable = Pick<Product, "id" | "slug" | "name" | "price" | "compareAtPrice" | "images" | "options" | "stock" | "course">;

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x.toLocaleDateString("en-PK", { weekday: "short", day: "numeric", month: "short" });
}

/**
 * Options, quantity, add-to-bag, WhatsApp order and delivery estimate, plus a
 * sticky add-to-bag bar that slides up once the main button scrolls away.
 */
export function ProductPurchase({ product, whatsappNumber }: { product: Purchasable; whatsappNumber: string }) {
  const [options, setOptions] = useState<Record<string, string>>(() => defaultOptions(product.options));
  const [qty, setQty] = useState(1);
  const [showBar, setShowBar] = useState(false);
  const mainBtn = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const barImg = useRef<HTMLSpanElement>(null);
  const isCourse = Boolean(product.course);
  const soldOut = product.stock <= 0;

  const [eta, setEta] = useState<{ khi: string; pk: string } | null>(null);
  useEffect(() => {
    const now = new Date();
    setEta({ khi: `${addDays(now, 1)} to ${addDays(now, 2)}`, pk: `${addDays(now, 3)} to ${addDays(now, 5)}` });
  }, []);

  useEffect(() => {
    const el = mainBtn.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), {
      threshold: 0,
    });
    io.observe(el);
    return () => {
      io.disconnect();
      document.documentElement.removeAttribute("data-sticky-bar");
    };
  }, []);

  // Lets the floating WhatsApp button move out of the bar's way.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-sticky-bar", showBar);
  }, [showBar]);

  const item = useMemo(
    () => ({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      quantity: qty,
      options: product.options ? options : undefined,
      maxQuantity: product.stock,
    }),
    [product, qty, options],
  );

  const optText = Object.entries(options)
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ");
  const waText = `Hi Yaswa Cosmetics, I'd like to ${isCourse ? "reserve a seat in" : "order"}: ${product.name}${
    optText ? ` (${optText})` : ""
  } x ${qty} = ${formatPrice(product.price * qty)}`;
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;
  const label = isCourse ? "Reserve seat" : "Add to bag";

  return (
    <>
      {product.options && (
        <div className="mt-8">
          <OptionPicker options={product.options} value={options} onChange={setOptions} idPrefix={`pdp-${product.slug}`} />
        </div>
      )}

      <div ref={mainBtn} className="relative mt-8 flex flex-wrap items-center gap-3">
        {/* Invisible launch point for the fly-to-cart animation */}
        <div ref={imgRef} className="pointer-events-none absolute -top-24 right-6 h-28 w-24 opacity-0" aria-hidden>
          <Image src={product.images[0]} alt="" fill sizes="96px" className="object-cover" />
        </div>
        <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, n))} max={product.stock} label={product.name} />
        <AddToCartButton className="min-w-[200px] flex-1" imageRef={imgRef} item={item} label={label} disabled={soldOut} openCartAfter />
      </div>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="btn mt-3 w-full border border-[#25D366]/40 text-[#9fe8b8] hover:text-ink before:bg-[#25D366]"
      >
        <Icon name="whatsapp" size={18} /> {isCourse ? "Ask on WhatsApp" : "Order on WhatsApp"}
      </a>

      <ul className="mt-6 space-y-3 rounded-2xl border border-white/10 p-5 text-sm">
        <li className="flex items-start gap-3">
          <Icon name="truck" size={18} className="mt-0.5 shrink-0 text-gold" />
          <span className="text-ivory/80">
            {isCourse ? (
              <>Seat confirmed on WhatsApp within 24 hours</>
            ) : (
              <>
                Karachi: <span className="text-ivory">{eta?.khi ?? "1 to 2 days"}</span>
                <br />
                Rest of Pakistan: <span className="text-ivory">{eta?.pk ?? "3 to 5 days"}</span>
              </>
            )}
          </span>
        </li>
        <li className="flex items-center gap-3">
          <Icon name="cash" size={18} className="shrink-0 text-gold" />
          <span className="text-ivory/80">Cash on delivery. 10% off + free shipping over Rs. 5,000</span>
        </li>
        <li className="flex items-center gap-3">
          <Icon name="shield" size={18} className="shrink-0 text-gold" />
          <span className="text-ivory/80">
            {soldOut ? "Sold out" : product.stock < 15 ? `Only ${product.stock} left in stock` : "In stock and ready to ship"}
          </span>
        </li>
      </ul>

      {/* Sticky add-to-bag bar */}
      <div
        className={cn(
          "fixed inset-x-0 bg-ink/95 bottom-[calc(3.6rem+env(safe-area-inset-bottom))] z-40 border-t border-gold/20 transition-transform duration-500 ease-[var(--ease-luxe)] lg:bottom-0",
          showBar ? "translate-y-0" : "pointer-events-none translate-y-[150%]",
        )}
        aria-hidden={!showBar}
        inert={!showBar}
      >
        <div className="container-x flex items-center gap-4 py-3">
          <span ref={barImg} className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg sm:h-14 sm:w-12">
            <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-ivory">{product.name}</p>
            <p className="text-sm text-gold">
              {formatPrice(product.price * qty)}
              {optText && <span className="ml-2 hidden text-xs text-mute sm:inline">{optText}</span>}
            </p>
          </div>
          <AddToCartButton compact imageRef={barImg} item={item} label={label} disabled={soldOut} openCartAfter />
        </div>
      </div>
    </>
  );
}
