"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";

export interface SearchItem {
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  keywords: string;
}

const POPULAR = ["Eyeshadow", "Highlighter", "Mousse base", "Loose powder", "Serum", "Hair oil", "Course"];

export function SearchOverlay({ index }: { index: SearchItem[] }) {
  const isOpen = useUI((s) => s.panel === "search");
  const close = useUI((s) => s.close);
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());

  const results = useMemo(() => {
    if (q.length < 2) return [];
    const terms = q.split(/\s+/);
    return index.filter((p) => terms.every((t) => p.keywords.includes(t))).slice(0, 8);
  }, [q, index]);

  return (
    <Drawer open={isOpen} onClose={close} side="top" label="Search products" className="bg-ink/95">
      <div className="container-x py-6 sm:py-10">
        <div className="flex items-center justify-between">
          <p className="eyebrow">Search Yaswa</p>
          <button type="button" onClick={close} className="p-2 text-ivory hover:text-gold" aria-label="Close search">
            <Icon name="close" size={24} />
          </button>
        </div>
        <form
          role="search"
          action="/shop"
          className="mt-4 flex items-center gap-4 border-b border-gold/40 pb-3 focus-within:border-gold"
          data-stagger
        >
          <Icon name="search" size={26} className="shrink-0 text-gold" />
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <input
            id="site-search"
            name="q"
            data-autofocus
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Palettes, powders, serums..."
            className="w-full bg-transparent font-display text-2xl text-ivory placeholder:text-ivory/30 focus:outline-none sm:text-4xl"
          />
        </form>

        {q.length < 2 ? (
          <div className="mt-8" data-stagger>
            <p className="text-xs uppercase tracking-[0.25em] text-mute">Popular searches</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {POPULAR.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setQuery(p)}
                  className="rounded-full border border-gold/30 px-4 py-2 text-sm text-gold-soft transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8 max-h-[60vh] overflow-y-auto" data-lenis-prevent>
            <p className="text-xs uppercase tracking-[0.25em] text-mute" aria-live="polite">
              {results.length ? `${results.length} result${results.length === 1 ? "" : "s"}` : "No products found"}
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={close}
                    className="group flex items-center gap-4 rounded-xl border border-white/5 p-3 transition-colors hover:border-gold/40 hover:bg-white/5"
                  >
                    <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image src={p.image} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.7rem] uppercase tracking-[0.2em] text-mute">{p.categoryName}</span>
                      <span className="line-clamp-2 text-sm text-ivory group-hover:text-gold">{p.name}</span>
                      <span className="mt-1 block text-sm text-gold">{formatPrice(p.price)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {results.length > 0 && (
              <Link
                href={`/shop?q=${encodeURIComponent(query)}`}
                onClick={close}
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold"
              >
                See all results <Icon name="arrowRight" size={14} />
              </Link>
            )}
          </div>
        )}
      </div>
    </Drawer>
  );
}
