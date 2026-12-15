"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { ProductCard } from "./ProductCard";
import type { CardProduct } from "./types";

/** Cards shown in the phone/tablet grid. */
const GRID_LIMIT = 8;

/**
 * Product rail.
 * - Below 1024px: a 2-column grid of up to 8 products.
 * - From 1024px: a native scroll-snap rail (about 4.6 cards, the next one
 *   peeking) with a "‹ 1/N ›" pager.
 */
export function ProductCarousel({ products, label }: { products: CardProduct[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState(0);
  const [total, setTotal] = useState(1);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    if (!first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const visible = Math.max(1, Math.floor((el.clientWidth + 1) / step));
    setTotal(Math.max(1, products.length - visible + 1));
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setPos(atEnd ? Math.max(0, products.length - visible) : Math.round(el.scrollLeft / step));
  }, [products.length]);

  useEffect(() => {
    update();
    const el = track.current;
    // At most one measurement per frame while scrolling.
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };
    el?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el?.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        className="grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-5 lg:scrollbar-none lg:-mr-[50px] lg:flex lg:snap-x lg:snap-mandatory lg:scroll-pr-[50px] lg:gap-7 lg:overflow-x-auto lg:pb-1 lg:pr-[50px]"
      >
        {products.map((p, i) => (
          <li
            key={p.id}
            className={cn(
              "lg:w-[calc((100%-50px-4*1.75rem)/4.6)] lg:shrink-0 lg:snap-start",
              i >= GRID_LIMIT && "max-lg:hidden",
            )}
          >
            <ProductCard product={p} sizes="(min-width: 1024px) 20vw, 46vw" />
          </li>
        ))}
      </ul>

      {total > 1 && (
        <div className="mt-6 hidden items-center justify-center gap-3 text-[0.82rem] text-ivory lg:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={pos === 0}
            className="flex h-11 w-11 items-center justify-center text-ivory disabled:text-ivory/30"
            aria-label="Previous products"
          >
            <Icon name="chevronRight" size={15} className="rotate-180" />
          </button>
          <span className="min-w-10 text-center tabular-nums" aria-live="polite">
            {Math.min(pos + 1, total)}
            <span className="mx-0.5 text-mute">/</span>
            {total}
          </span>
          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={pos + 1 >= total}
            className="flex h-11 w-11 items-center justify-center text-ivory disabled:text-ivory/30"
            aria-label="Next products"
          >
            <Icon name="chevronRight" size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
