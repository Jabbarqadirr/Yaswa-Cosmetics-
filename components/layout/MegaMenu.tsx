"use client";

import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export type MegaKey = "shop" | "color";

const colLabel = "mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-mute";
const link = "block py-1.5 text-[0.92rem] text-ivory transition-colors hover:text-gold-deep";

/**
 * Desktop mega menu: a white panel under the navigation row with link
 * columns and image tiles. It fades in (no transition with reduced motion).
 */
export function MegaMenu({
  active,
  categories,
  onClose,
  onPointerEnter,
  onPointerLeave,
}: {
  active: MegaKey | null;
  categories: Category[];
  onClose: () => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
}) {
  const color = categories.filter((c) => c.parent === "color-cosmetics");
  const roots = categories.filter((c) => !c.parent && c.slug !== "color-cosmetics");
  const href = (c: Category) => (c.slug === "courses" ? "/courses" : `/shop/${c.slug}`);

  return (
    <div
      className={cn(
        "absolute inset-x-0 top-full border-y border-line bg-white shadow-[0_24px_40px_-24px_rgb(31_27_23/0.35)] transition-[opacity,visibility] duration-200",
        active ? "visible opacity-100" : "invisible opacity-0",
      )}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      {/* Shop: link columns + category tiles + promo */}
      <div id="mega-shop" className={active === "shop" ? "block" : "hidden"} role="region" aria-label="Shop menu">
        <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-8 py-9">
          <div className="col-span-2">
            <p className={colLabel}>Color cosmetics</p>
            <ul>
              {color.map((c) => (
                <li key={c.slug}>
                  <Link href={href(c)} onClick={onClose} className={link}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2">
            <p className={colLabel}>More from Yaswa</p>
            <ul>
              {roots.map((c) => (
                <li key={c.slug}>
                  <Link href={href(c)} onClick={onClose} className={link}>
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" onClick={onClose} className={cn(link, "mt-2 font-medium text-gold-deep")}>
                  View all products
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-span-5 grid grid-cols-3 gap-4">
            {roots.map((c) => (
              <Link key={c.slug} href={href(c)} onClick={onClose} className="group block">
                <span className="relative block aspect-square overflow-hidden bg-charcoal">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="180px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="mt-2 block text-center text-sm text-ivory group-hover:text-gold-deep">{c.name}</span>
              </Link>
            ))}
          </div>
          <Link href="/shop/highlighter-palettes" onClick={onClose} className="group relative col-span-3 block overflow-hidden">
            <span className="relative block aspect-[4/5] overflow-hidden">
              <Image
                src="/images/banners/offer-palettes-m.webp"
                alt=""
                fill
                sizes="320px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute inset-x-5 bottom-5 text-white">
                <span className="block font-display text-2xl leading-tight">Glow palettes, up to 15% off</span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm underline underline-offset-4">
                  Shop now <Icon name="arrowRight" size={14} />
                </span>
              </span>
            </span>
          </Link>
        </div>
      </div>

      {/* Color cosmetics: round image tiles */}
      <div id="mega-color" className={active === "color" ? "block" : "hidden"} role="region" aria-label="Color cosmetics menu">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap justify-center gap-x-8 gap-y-6 px-8 py-9">
          {color.map((c) => (
            <li key={c.slug}>
              <Link href={href(c)} onClick={onClose} className="group block w-[120px] text-center">
                <span className="relative mx-auto block h-[104px] w-[104px] overflow-hidden rounded-full border-2 border-espresso">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="104px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="mt-3 block text-sm text-ivory group-hover:text-gold-deep">{c.name}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/shop/color-cosmetics"
              onClick={onClose}
              className="group flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full border-2 border-dashed border-gold text-sm text-gold-deep hover:bg-cream"
            >
              View all
              <Icon name="arrowRight" size={16} className="mt-1" />
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
