"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Category } from "@/data/types";
import { ensureGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export type MegaKey = "shop" | "color";

/**
 * Image mega menu. The panel wipes down with a clip-path reveal and its
 * columns/tiles stagger in. Switching between menus crossfades the content.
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
  const panel = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const { gsap } = ensureGsap();
    const reduced = prefersReducedMotion();

    if (active) {
      const items = el.querySelectorAll(`[data-mega="${active}"] [data-mi]`);
      gsap.set(el, { visibility: "visible" });
      if (!wasOpen.current) {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: reduced ? 0 : 0.7, ease: "expo.out" },
        );
      }
      if (!reduced) {
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.035, ease: "expo.out", delay: wasOpen.current ? 0 : 0.08, overwrite: true },
        );
      }
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      gsap.to(el, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: reduced ? 0 : 0.45,
        ease: "power3.in",
        onComplete: () => gsap.set(el, { visibility: "hidden" }),
      });
    }
  }, [active]);

  const color = categories.filter((c) => c.parent === "color-cosmetics");
  const roots = categories.filter((c) => !c.parent && c.slug !== "color-cosmetics");

  return (
    <div
      ref={panel}
      className="absolute inset-x-0 top-full border-y bg-[#0d0c0b] border-gold/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
      style={{ visibility: "hidden", clipPath: "inset(0% 0% 100% 0%)" }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      {/* Shop: three columns of links/thumbnails + promo card */}
      <div
        id="mega-shop"
        data-mega="shop"
        className={active === "shop" ? "block" : "hidden"}
        role="region"
        aria-label="Shop menu"
      >
        <div className="container-x grid grid-cols-12 gap-10 py-10">
          <div className="col-span-4">
            <p data-mi className="eyebrow mb-5">
              Color Cosmetics
            </p>
            <ul className="grid grid-cols-1 gap-1">
              {color.map((c) => (
                <li key={c.slug} data-mi>
                  <Link
                    href={`/shop/${c.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-white/5"
                  >
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/25">
                      <Image src={c.image} alt="" fill sizes="44px" className="object-cover transition-transform duration-700 group-hover:scale-125" />
                    </span>
                    <span className="flex flex-col">
                      <span className="link-underline text-sm text-ivory group-hover:text-gold">{c.name}</span>
                      <span className="text-xs text-mute">{c.blurb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-5">
            <p data-mi className="eyebrow mb-5">
              Explore
            </p>
            <div className="grid grid-cols-3 gap-4">
              {roots.map((c) => (
                <Link
                  key={c.slug}
                  data-mi
                  href={c.slug === "courses" ? "/courses" : `/shop/${c.slug}`}
                  onClick={onClose}
                  className="group block"
                >
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-xl border border-gold/15">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="200px"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                    <span className="absolute inset-x-3 bottom-3">
                      <span className="block font-display text-lg text-ivory">{c.name}</span>
                      <span className="mt-0.5 block text-[0.62rem] uppercase leading-snug tracking-[0.14em] text-gold">{c.blurb}</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
            <Link
              data-mi
              href="/shop"
              onClick={onClose}
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold hover:text-gold-soft"
            >
              View all products <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <Link
            data-mi
            href="/shop/highlighter-palettes"
            onClick={onClose}
            className="group relative col-span-3 overflow-hidden rounded-2xl border border-gold/25"
          >
            <Image
              src="/images/banners/offer-palettes.webp"
              alt=""
              fill
              sizes="320px"
              className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <span className="absolute inset-x-6 bottom-6">
              <span className="eyebrow">Limited offer</span>
              <span className="mt-2 block font-display text-2xl leading-tight text-ivory">
                Glow palettes <em className="text-gold-gradient">up to 15% off</em>
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-soft">
                Shop now <Icon name="arrowRight" size={14} />
              </span>
            </span>
          </Link>
        </div>
      </div>

      {/* Color cosmetics: image tile grid */}
      <div
        id="mega-color"
        data-mega="color"
        className={active === "color" ? "block" : "hidden"}
        role="region"
        aria-label="Color cosmetics menu"
      >
        <div className="container-x grid grid-cols-4 gap-5 py-10 xl:grid-cols-8">
          {color.map((c) => (
            <Link key={c.slug} data-mi href={`/shop/${c.slug}`} onClick={onClose} className="group block text-center">
              <span className="relative mx-auto block aspect-square overflow-hidden rounded-full border border-gold/20 p-1 transition-colors duration-500 group-hover:border-gold">
                <span className="relative block h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-115"
                  />
                </span>
              </span>
              <span className="link-underline mt-3 inline-block text-sm text-ivory group-hover:text-gold">{c.name}</span>
            </Link>
          ))}
          <Link
            data-mi
            href="/shop/color-cosmetics"
            onClick={onClose}
            className="group flex aspect-square flex-col items-center justify-center rounded-full border border-dashed border-gold/40 text-center transition-colors hover:border-gold hover:bg-gold/5"
          >
            <span className="font-display text-lg italic text-gold">View all</span>
            <Icon name="arrowRight" size={16} className="mt-2 text-gold transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
