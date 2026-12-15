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

const iconBtn =
  "relative flex h-11 w-11 items-center justify-center rounded-full text-on-dark transition-colors hover:bg-white/10";

/**
 * Store header.
 * - A solid espresso bar: menu (and search on desktop) left, logo centred,
 *   actions right. Phones show search beside the cart.
 * - Desktop adds a white navigation row with the mega menu.
 * - Sticky, hiding while scrolling down and returning on scroll up.
 */
export function Header({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState<MegaKey | null>(null);
  const closeTimer = useRef<number>(0);
  const openTimer = useRef<number>(0);

  const { open, close, panel, cartPulse } = useUI();
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;
  const cartIcon = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, reveal on scroll up (rAF-throttled, passive).
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus and drawers on navigation.
  useEffect(() => {
    setMega(null);
    close();
  }, [pathname, close]);

  // Keep the header in view while a menu is open.
  const isHidden = hidden && !mega && !panel;

  // Bounce the bag when something is added.
  useEffect(() => {
    if (!cartPulse || !cartIcon.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cartIcon.current.animate([{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], {
      duration: 400,
      easing: "ease-out",
    });
  }, [cartPulse]);

  const scheduleOpen = useCallback((key: MegaKey) => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => setMega(key), 80);
  }, []);
  const scheduleClose = useCallback(() => {
    window.clearTimeout(openTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), 160);
  }, []);
  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-transform duration-300 ease-out",
        isHidden && "-translate-y-full",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[70] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>

      {/* Brand bar */}
      <div className="bg-espresso">
        <div className="relative mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-3 sm:px-5 lg:h-[5.6rem] lg:px-8">
          <div className="flex items-center gap-1">
            <button
              type="button"
              className={iconBtn}
              aria-label="Open menu"
              aria-expanded={panel === "menu"}
              onClick={() => open("menu")}
            >
              <Icon name="menu" size={24} strokeWidth={1.4} />
            </button>
            <button type="button" className={cn(iconBtn, "hidden lg:flex")} aria-label="Search" onClick={() => open("search")}>
              <Icon name="search" size={22} strokeWidth={1.5} />
            </button>
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Logo wordmark />
          </div>

          <div className="flex items-center gap-1">
            <button type="button" className={cn(iconBtn, "lg:hidden")} aria-label="Search" onClick={() => open("search")}>
              <Icon name="search" size={22} strokeWidth={1.5} />
            </button>
            <Link href="/store-locator" className={cn(iconBtn, "hidden lg:flex")} aria-label="Store locator">
              <Icon name="pin" size={22} strokeWidth={1.5} />
            </Link>
            <button
              ref={cartIcon}
              id="cart-icon"
              type="button"
              className={iconBtn}
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
              onClick={() => open("cart")}
            >
              <Icon name="bag" size={22} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-soft px-1 text-[0.62rem] font-semibold text-ivory">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop navigation row + mega menu */}
      <div className="relative hidden border-b border-line bg-white lg:block" onPointerLeave={scheduleClose}>
        <nav aria-label="Main">
          <ul className="mx-auto flex h-12 max-w-[1440px] items-center justify-center gap-1 px-8 xl:gap-4">
            {mainNav.map((item) => {
              const key = item.mega as MegaKey | undefined;
              const on = isActive(item.href) || mega === key;
              return (
                <li key={item.href} onPointerEnter={() => (key ? scheduleOpen(key) : scheduleClose())}>
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "px-3 py-3 text-[0.92rem] transition-colors",
                        on ? "text-gold-deep underline decoration-1 underline-offset-[6px]" : "text-ivory hover:text-gold-deep",
                      )}
                    >
                      {item.label}
                    </Link>
                    {key && (
                      <button
                        type="button"
                        className="-ml-2 p-1 text-mute hover:text-gold-deep"
                        aria-label={`${item.label} menu`}
                        aria-expanded={mega === key}
                        aria-controls={`mega-${key}`}
                        onClick={() => setMega((m) => (m === key ? null : key))}
                      >
                        <Icon
                          name="chevronDown"
                          size={14}
                          className={cn("transition-transform duration-200", mega === key && "rotate-180")}
                        />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <MegaMenu
          active={mega}
          categories={categories}
          onClose={() => setMega(null)}
          onPointerEnter={cancelClose}
          onPointerLeave={scheduleClose}
        />
      </div>
    </header>
  );
}
