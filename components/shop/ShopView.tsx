"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { Product } from "@/data/types";
import { cn } from "@/lib/utils";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";
import { ProductCard } from "@/components/product/ProductCard";
import type { CardProduct } from "@/components/product/types";

export type ShopItem = CardProduct & Pick<Product, "category" | "finish" | "skinTypes" | "createdAt" | "tags">;

const PAGE_SIZE = 12;

const PRICE_BANDS = [
  { id: "u2", label: "Under Rs. 2,000", test: (p: number) => p < 2000 },
  { id: "2-3", label: "Rs. 2,000 to 3,000", test: (p: number) => p >= 2000 && p < 3000 },
  { id: "3-5", label: "Rs. 3,000 to 5,000", test: (p: number) => p >= 3000 && p < 5000 },
  { id: "o5", label: "Over Rs. 5,000", test: (p: number) => p >= 5000 },
];

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "best", label: "Best selling" },
  { id: "rating", label: "Top rated" },
  { id: "new", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "az", label: "Name: A to Z" },
] as const;

type Facet = { key: string; label: string; options: { value: string; label: string; count: number }[] };

/**
 * Client-side catalogue browser: filters, sort and pagination live in the URL
 * (?category=&price=&finish=&skin=&sale=1&sort=&page=&q=) so results are shareable
 * and the page itself can be statically generated.
 */
export function ShopView({
  items,
  categoryNames,
  showCategoryFacet,
}: {
  items: ShopItem[];
  categoryNames: Record<string, string>;
  showCategoryFacet: boolean;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);

  const list = (k: string) => params.get(k)?.split(",").filter(Boolean) ?? [];
  const selected = {
    category: list("category"),
    price: list("price"),
    finish: list("finish"),
    skin: list("skin"),
  };
  const sale = params.get("sale") === "1";
  const sort = params.get("sort") ?? "featured";
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const page = Math.max(1, Number(params.get("page")) || 1);

  const update = (mutate: (p: URLSearchParams) => void, resetPage = true) => {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    if (resetPage) next.delete("page");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggle = (key: string, value: string) =>
    update((p) => {
      const cur = new Set(p.get(key)?.split(",").filter(Boolean));
      if (cur.has(value)) cur.delete(value);
      else cur.add(value);
      if (cur.size) p.set(key, [...cur].join(","));
      else p.delete(key);
    });

  const matches = (it: ShopItem, skip?: string) => {
    if (q && ![it.name, it.categoryName, ...it.tags].join(" ").toLowerCase().includes(q)) return false;
    if (skip !== "category" && selected.category.length && !selected.category.includes(it.category)) return false;
    if (skip !== "price" && selected.price.length && !PRICE_BANDS.some((b) => selected.price.includes(b.id) && b.test(it.price)))
      return false;
    if (skip !== "finish" && selected.finish.length && !(it.finish && selected.finish.includes(it.finish))) return false;
    if (skip !== "skin" && selected.skin.length && !it.skinTypes?.some((s) => selected.skin.includes(s) || s === "All"))
      return false;
    if (sale && !(it.compareAtPrice && it.compareAtPrice > it.price)) return false;
    return true;
  };

  const filtered = useMemo(() => {
    const out = items.filter((it) => matches(it));
    const by: Record<string, (a: ShopItem, b: ShopItem) => number> = {
      best: (a, b) => b.reviewCount - a.reviewCount,
      rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
      new: (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      az: (a, b) => a.name.localeCompare(b.name),
    };
    return by[sort] ? [...out].sort(by[sort]) : out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, params]);

  // Facet counts reflect the other active filters (standard faceted search).
  const facets: Facet[] = useMemo(() => {
    const count = (key: string, test: (it: ShopItem) => boolean) => items.filter((it) => matches(it, key) && test(it)).length;
    const fs: Facet[] = [];
    if (showCategoryFacet) {
      const cats = [...new Set(items.map((i) => i.category))];
      fs.push({
        key: "category",
        label: "Category",
        options: cats.map((c) => ({ value: c, label: categoryNames[c] ?? c, count: count("category", (i) => i.category === c) })),
      });
    }
    fs.push({
      key: "price",
      label: "Price",
      options: PRICE_BANDS.map((b) => ({ value: b.id, label: b.label, count: count("price", (i) => b.test(i.price)) })),
    });
    const finishes = [...new Set(items.map((i) => i.finish).filter(Boolean))] as string[];
    if (finishes.length)
      fs.push({
        key: "finish",
        label: "Finish",
        options: finishes.map((f) => ({ value: f, label: f, count: count("finish", (i) => i.finish === f) })),
      });
    const skins = ["Dry", "Oily", "Combination", "Sensitive"];
    if (items.some((i) => i.skinTypes?.length))
      fs.push({
        key: "skin",
        label: "Skin type",
        options: skins.map((s) => ({
          value: s,
          label: s,
          count: count("skin", (i) => Boolean(i.skinTypes?.some((t) => t === s || t === "All"))),
        })),
      });
    return fs;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, params, showCategoryFacet, categoryNames]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const chips = [
    ...selected.category.map((v) => ({ key: "category", value: v, label: categoryNames[v] ?? v })),
    ...selected.price.map((v) => ({ key: "price", value: v, label: PRICE_BANDS.find((b) => b.id === v)?.label ?? v })),
    ...selected.finish.map((v) => ({ key: "finish", value: v, label: v })),
    ...selected.skin.map((v) => ({ key: "skin", value: v, label: `${v} skin` })),
  ];
  const activeCount = chips.length + (sale ? 1 : 0);

  const clearAll = () =>
    update((p) => {
      ["category", "price", "finish", "skin", "sale", "q"].forEach((k) => p.delete(k));
    });

  const goPage = (n: number) => {
    update((p) => (n > 1 ? p.set("page", String(n)) : p.delete("page")), false);
    const top = document.getElementById("shop-results");
    if (top) window.__lenis ? window.__lenis.scrollTo(top, { offset: -120 }) : top.scrollIntoView({ behavior: "smooth" });
  };

  const filterPanel = (
    <div className="space-y-8">
      <label className="flex cursor-pointer items-center justify-between gap-4" data-stagger>
        <span className="text-sm text-ivory">On sale only</span>
        <span className="relative inline-flex">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={sale}
            onChange={() => update((p) => (sale ? p.delete("sale") : p.set("sale", "1")))}
          />
          <span className="h-6 w-11 rounded-full bg-white/15 transition-colors peer-checked:bg-gold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold" />
          <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-ivory transition-transform duration-300 peer-checked:translate-x-5" />
        </span>
      </label>
      {facets.map((f) => (
        <fieldset key={f.key} data-stagger>
          <legend className="eyebrow mb-4">{f.label}</legend>
          <ul className="space-y-2.5">
            {f.options.map((o) => {
              const checked = selected[f.key as keyof typeof selected].includes(o.value);
              const id = `f-${f.key}-${o.value}`;
              return (
                <li key={o.value}>
                  <label
                    htmlFor={id}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 text-sm transition-colors",
                      o.count === 0 && !checked ? "text-ivory/30" : "text-ivory/80 hover:text-gold",
                    )}
                  >
                    <input
                      id={id}
                      type="checkbox"
                      checked={checked}
                      disabled={o.count === 0 && !checked}
                      onChange={() => toggle(f.key, o.value)}
                      className="peer sr-only"
                    />
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border border-white/25 text-ink transition-colors peer-checked:border-gold peer-checked:bg-gold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-gold">
                      {checked && <Icon name="check" size={13} strokeWidth={2.5} />}
                    </span>
                    <span className="flex-1">{o.label}</span>
                    <span className="text-xs text-mute">{o.count}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );

  return (
    <div id="shop-results">
      {/* Toolbar */}
      <div className="sticky top-16 z-30 -mx-4 mb-8 flex items-center justify-between gap-3 border-y border-white/5 bg-ink/95 px-4 py-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-full lg:border lg:px-5">
        <button
          type="button"
          onClick={() => setDrawer(true)}
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs uppercase tracking-[0.18em] text-gold-soft transition-colors hover:bg-gold hover:text-ink"
          aria-expanded={drawer}
        >
          <Icon name="filter" size={16} />
          Filter{activeCount ? ` (${activeCount})` : ""}
        </button>
        <p className="hidden text-sm text-mute sm:block" aria-live="polite">
          {filtered.length} product{filtered.length === 1 ? "" : "s"}
          {q && (
            <>
              {" "}
              for <span className="text-ivory">&ldquo;{params.get("q")}&rdquo;</span>
            </>
          )}
        </p>
        <label className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-mute">
          <span className="hidden sm:inline">Sort</span>
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => update((p) => (e.target.value === "featured" ? p.delete("sort") : p.set("sort", e.target.value)))}
            className="rounded-full border border-white/15 bg-ink px-3 py-2 text-xs normal-case tracking-normal text-ivory focus:border-gold focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Active filter chips */}
      {(activeCount > 0 || q) && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {q && (
            <button
              type="button"
              onClick={() => update((p) => p.delete("q"))}
              className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1.5 text-xs text-gold-soft hover:bg-gold hover:text-ink"
            >
              Search: {params.get("q")} <Icon name="close" size={12} />
            </button>
          )}
          {sale && (
            <button
              type="button"
              onClick={() => update((p) => p.delete("sale"))}
              className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1.5 text-xs text-gold-soft hover:bg-gold hover:text-ink"
            >
              On sale <Icon name="close" size={12} />
            </button>
          )}
          {chips.map((c) => (
            <button
              key={`${c.key}-${c.value}`}
              type="button"
              onClick={() => toggle(c.key, c.value)}
              className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1.5 text-xs text-gold-soft hover:bg-gold hover:text-ink"
              aria-label={`Remove filter ${c.label}`}
            >
              {c.label} <Icon name="close" size={12} />
            </button>
          ))}
          <button type="button" onClick={clearAll} className="link-underline ml-2 text-xs uppercase tracking-[0.15em] text-mute hover:text-gold">
            Clear all
          </button>
        </div>
      )}

      <h2 className="sr-only">Products</h2>
      {visible.length ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-6 xl:grid-cols-4">
          {visible.map((p, i) => (
            <li key={p.id}>
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center py-24 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 text-gold">
            <Icon name="search" size={26} />
          </span>
          <p className="mt-6 font-display text-2xl">No products match these filters</p>
          <button type="button" onClick={clearAll} className="btn btn-outline mt-6">
            Clear filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => goPage(current - 1)}
            disabled={current === 1}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ivory hover:border-gold hover:text-gold disabled:opacity-30"
            aria-label="Previous page"
          >
            <Icon name="arrowLeft" size={16} />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goPage(n)}
              aria-current={n === current ? "page" : undefined}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full text-sm transition-colors",
                n === current ? "bg-gold text-ink" : "border border-white/15 text-ivory hover:border-gold hover:text-gold",
              )}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goPage(current + 1)}
            disabled={current === pages}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ivory hover:border-gold hover:text-gold disabled:opacity-30"
            aria-label="Next page"
          >
            <Icon name="arrowRight" size={16} />
          </button>
        </nav>
      )}

      <Drawer open={drawer} onClose={() => setDrawer(false)} side="left" label="Filters">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 className="font-display text-2xl">Filter</h2>
          <button type="button" onClick={() => setDrawer(false)} className="p-2 text-ivory hover:text-gold" aria-label="Close filters">
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
          {filterPanel}
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-white/10 px-6 py-5">
          <button type="button" onClick={clearAll} className="btn btn-outline">
            Clear
          </button>
          <button type="button" onClick={() => setDrawer(false)} className="btn btn-gold">
            Show {filtered.length}
          </button>
        </div>
      </Drawer>
    </div>
  );
}
