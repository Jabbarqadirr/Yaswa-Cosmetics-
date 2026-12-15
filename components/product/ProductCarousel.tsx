"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ProductCard } from "./ProductCard";
import type { CardProduct } from "./types";

/**
 * Horizontal product rail: native scroll-snap (smooth on touch, zero JS
 * for scrolling), arrow buttons, and a "1 / N" counter.
 */
export function ProductCarousel({ products, label }: { products: CardProduct[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const step = first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : 1;
    setIndex(Math.round(el.scrollLeft / step));
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:gap-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {products.map((p) => (
          <li key={p.id} className="w-[72%] shrink-0 snap-start xs:w-[46%] md:w-[31%] xl:w-[calc(25%-1.125rem)]">
            <ProductCard product={p} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 31vw, 72vw" />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center justify-between gap-6">
        <p className="text-xs tracking-[0.25em] text-mute tabular-nums" aria-live="polite">
          <span className="text-gold">{String(Math.min(index + 1, products.length)).padStart(2, "0")}</span> /{" "}
          {String(products.length).padStart(2, "0")}
        </p>
        <div className="h-px flex-1 bg-white/10">
          <div
            className="h-px bg-gold transition-[width] duration-500"
            style={{ width: `${((index + 1) / Math.max(1, products.length)) * 100}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canPrev}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gold"
            aria-label="Previous products"
          >
            <Icon name="arrowLeft" size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canNext}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gold"
            aria-label="Next products"
          >
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
