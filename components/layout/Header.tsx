"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav } from "@/config/site";
import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/hooks";
import { cartCount, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { MegaMenu, type MegaKey } from "./MegaMenu";

/**
 * Sticky header. Transparent over the page top, then shrinks and turns into
 * blurred glass once scrolled. Hosts the mega menu and action icons.
 */
export function Header({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<MegaKey | null>(null);
  // The mega menu is mounted on first use, keeping it out of the initial render.
  const megaUsed = useRef(false);
  if (mega) megaUsed.current = true;
  const closeTimer = useRef<number>(0);
  const openTimer = useRef<number>(0);

  const { open, close, panel, cartPulse } = useUI();
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;
  const cartIcon = useRef<HTMLButtonElement>(null);

  // Shrink on scroll (rAF-throttled, passive).
  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 24);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus and drawers on navigation.
  useEffect(() => {
    setMega(null);
    close();
  }, [pathname, close]);

  // Bounce the bag when something is added.
  useEffect(() => {
    if (!cartPulse || !cartIcon.current) return;
    cartIcon.current.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.3) rotate(-8deg)" }, { transform: "scale(1)" }],
      { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [cartPulse]);

  const scheduleOpen = useCallback((key: MegaKey) => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => setMega(key), 90);
  }, []);
  const scheduleClose = useCallback(() => {
    window.clearTimeout(openTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), 180);
  }, []);
  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      data-scrolled={scrolled || mega ? "" : undefined}
      className={cn(
        "group/header sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        scrolled || mega ? "glass shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]" : "bg-transparent",
      )}
      style={{ ["--hh" as string]: scrolled ? "4rem" : "var(--header-h)" }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[70] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <div className="container-x relative">
        <div className="flex h-[var(--hh)] items-center justify-between gap-4 transition-[height] duration-500 ease-[var(--ease-luxe)]">
          {/* Mobile: menu button */}
          <button
            type="button"
            className="-ml-2 p-2 text-ivory lg:hidden"
            aria-label="Open menu"
            aria-expanded={panel === "menu"}
            onClick={() => open("menu")}
          >
            <Icon name="menu" size={24} />
          </button>

          {/* Logo: centred on mobile, left on desktop */}
          <div
            className={cn(
              "absolute left-1/2 -translate-x-1/2 transition-transform duration-500 ease-[var(--ease-luxe)] lg:static lg:translate-x-0",
              scrolled ? "scale-[0.72]" : "scale-100",
            )}
            style={{ transformOrigin: "center" }}
          >
            <Logo size={64} priority withText />
          </div>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden lg:block" onPointerLeave={scheduleClose}>
            <ul className="flex items-center gap-1 xl:gap-3">
              {mainNav.map((item) => {
                const key = item.mega as MegaKey | undefined;
                return (
                  <li key={item.href} className="relative" onPointerEnter={() => (key ? scheduleOpen(key) : scheduleClose())}>
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "link-underline px-2 py-2 text-[0.78rem] uppercase tracking-[0.16em] transition-colors",
                          isActive(item.href) || mega === key ? "text-gold" : "text-ivory/85 hover:text-gold",
                        )}
                      >
                        {item.label}
                      </Link>
                      {key && (
                        <button
                          type="button"
                          className="-ml-1 p-1 text-ivory/60 hover:text-gold"
                          aria-label={`${item.label} submenu`}
                          aria-expanded={mega === key}
                          aria-controls={`mega-${key}`}
                          onClick={() => setMega((m) => (m === key ? null : key))}
                        >
                          <Icon
                            name="chevronDown"
                            size={14}
                            className={cn("transition-transform duration-300", mega === key && "rotate-180")}
                          />
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              className="p-2 text-ivory transition-colors hover:text-gold"
              aria-label="Search"
              onClick={() => open("search")}
            >
              <Icon name="search" size={21} />
            </button>
            <Link
              href="/store-locator"
              className="hidden p-2 text-ivory transition-colors hover:text-gold sm:inline-flex"
              aria-label="Store locator"
            >
              <Icon name="pin" size={21} />
            </Link>
            <button
              ref={cartIcon}
              id="cart-icon"
              type="button"
              className="relative p-2 text-ivory transition-colors hover:text-gold"
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
              onClick={() => open("cart")}
            >
              <Icon name="bag" size={22} />
              <span
                className={cn(
                  "absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[0.62rem] font-semibold text-ink transition-transform duration-300",
                  count ? "scale-100" : "scale-0",
                )}
              >
                {count}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="hidden lg:block">
        {megaUsed.current && (
        <MegaMenu
          active={mega}
          categories={categories}
          onClose={() => setMega(null)}
          onPointerEnter={cancelClose}
          onPointerLeave={scheduleClose}
        />
        )}
      </div>

      {/* Gold hairline that fades in once scrolled */}
      <div className="gold-rule absolute inset-x-0 bottom-0 opacity-0 transition-opacity duration-500 group-data-[scrolled]/header:opacity-60" />
    </header>
  );
}
