"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "@/components/cart/QuantityStepper";
import { AddToCartButton } from "./AddToCartButton";
import { OptionPicker, defaultOptions } from "./OptionPicker";
import { Price } from "./Price";
import { Stars } from "./Stars";

type QVProduct = Product & { categoryName: string };

const cache = new Map<string, QVProduct>();

/** Global quick-view drawer; slides in from the right with staggered content. */
export function QuickView() {
  const slug = useUI((s) => s.quickView);
  const setQuickView = useUI((s) => s.setQuickView);
  const [product, setProduct] = useState<QVProduct | null>(null);
  const [error, setError] = useState(false);
  const [options, setOptions] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const media = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!slug) return;
    setError(false);
    setQty(1);
    setImg(0);
    const hit = cache.get(slug);
    if (hit) {
      setProduct(hit);
      setOptions(defaultOptions(hit.options));
      return;
    }
    setProduct(null);
    const ctrl = new AbortController();
    fetch(`/api/products/${slug}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((p: QVProduct) => {
        cache.set(slug, p);
        setProduct(p);
        setOptions(defaultOptions(p.options));
      })
      .catch((e) => e?.name !== "AbortError" && setError(true));
    return () => ctrl.abort();
  }, [slug]);

  const close = () => setQuickView(null);
  const p = product && product.slug === slug ? product : null;

  return (
    <Drawer open={Boolean(slug)} onClose={close} side="right" label={p ? `Quick view: ${p.name}` : "Quick view"} wide>
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <p className="eyebrow">Quick view</p>
        <button type="button" onClick={close} className="p-2 text-ivory hover:text-gold" aria-label="Close quick view">
          <Icon name="close" size={22} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto" data-lenis-prevent>
        {!p && !error && (
          <div className="space-y-4 p-6" aria-busy="true">
            <div className="aspect-[4/5] animate-pulse rounded-2xl bg-white/5" />
            <div className="h-6 w-2/3 animate-pulse rounded bg-white/5" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-white/5" />
          </div>
        )}
        {error && <p className="p-6 text-mute">Sorry, this product could not be loaded.</p>}

        {p && (
          <div className="p-6">
            <div className="grid grid-cols-[1fr_auto] gap-3" data-stagger>
              <div ref={media} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-charcoal">
                {p.images.map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt={i === 0 ? p.name : ""}
                    fill
                    sizes="(min-width: 640px) 480px, 80vw"
                    className="object-cover transition-opacity duration-500"
                    style={{ opacity: img === i ? 1 : 0 }}
                  />
                ))}
              </div>
              <div className="flex flex-col gap-3">
                {p.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImg(i)}
                    className={`relative h-20 w-16 overflow-hidden rounded-lg border transition-colors ${img === i ? "border-gold" : "border-white/10"}`}
                    aria-label={`Show image ${i + 1}`}
                    aria-pressed={img === i}
                  >
                    <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-6 text-[0.68rem] uppercase tracking-[0.22em] text-mute" data-stagger>
              {p.categoryName}
            </p>
            <h2 className="mt-2 font-display text-3xl" data-stagger>
              {p.name}
            </h2>
            <div className="mt-3 flex items-center gap-2" data-stagger>
              <Stars rating={p.rating} />
              <span className="text-xs text-mute">
                {p.rating.toFixed(1)} · {p.reviewCount} reviews
              </span>
            </div>
            <Price price={p.price} compareAtPrice={p.compareAtPrice} size="lg" className="mt-4" />
            <p className="mt-4 text-sm leading-relaxed text-ivory/70" data-stagger>
              {p.shortDescription}
            </p>

            {p.course && (
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm" data-stagger>
                {[
                  ["Duration", p.course.duration],
                  ["Level", p.course.level],
                  ["Format", p.course.mode],
                  ["Starts", new Date(p.course.startDate).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-white/10 p-3">
                    <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-mute">{k}</dt>
                    <dd className="mt-1 text-ivory">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {p.options && (
              <div className="mt-6" data-stagger>
                <OptionPicker options={p.options} value={options} onChange={setOptions} idPrefix={`qv-${p.slug}`} />
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3" data-stagger>
              <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, n))} max={p.stock} label={p.name} />
              <AddToCartButton
                className="flex-1"
                imageRef={media}
                label={p.course ? "Reserve seat" : "Add to bag"}
                disabled={p.stock <= 0}
                item={{
                  productId: p.id,
                  slug: p.slug,
                  name: p.name,
                  image: p.images[0],
                  price: p.price,
                  compareAtPrice: p.compareAtPrice,
                  quantity: qty,
                  options: p.options ? options : undefined,
                  maxQuantity: p.stock,
                }}
              />
            </div>
            <p className="mt-3 text-xs text-mute" data-stagger>
              {p.stock > 0 ? (p.stock < 15 ? `Only ${p.stock} left` : "In stock") : "Sold out"} · Subtotal{" "}
              {formatPrice(p.price * qty)}
            </p>

            <Link
              href={`/product/${p.slug}`}
              onClick={close}
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold hover:text-gold-soft"
              data-stagger
            >
              View full details <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        )}
      </div>
    </Drawer>
  );
}
