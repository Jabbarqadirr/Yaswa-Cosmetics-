"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHydrated } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cartCount, useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { Icon, type IconName } from "@/components/ui/Icon";

/** App-style bottom bar on phones and tablets. */
export function MobileBottomNav() {
  const pathname = usePathname();
  const open = useUI((s) => s.open);
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;

  const tab = (active: boolean) =>
    cn(
      "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 py-2 text-[0.68rem] transition-colors",
      active ? "text-gold-deep" : "text-ivory",
    );

  const links: { href: string; label: string; icon: IconName }[] = [
    { href: "/", label: "Home", icon: "home" },
    { href: "/shop", label: "Shop", icon: "grid" },
  ];

  return (
    <nav
      aria-label="Quick"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_16px_-12px_rgb(31_27_23/0.35)] backdrop-blur lg:hidden"
    >
      <div className="flex">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={tab(l.href === "/" ? pathname === "/" : pathname.startsWith(l.href))}>
            <Icon name={l.icon} size={20} />
            {l.label}
          </Link>
        ))}
        <button type="button" className={tab(false)} onClick={() => open("search")}>
          <Icon name="search" size={20} />
          Search
        </button>
        <button type="button" className={cn(tab(false), "relative")} onClick={() => open("cart")}>
          <span className="relative">
            <Icon name="bag" size={20} />
            {count > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-deep px-1 text-[0.58rem] font-semibold text-white">
                {count}
              </span>
            )}
          </span>
          Bag
        </button>
        <Link href="/store-locator" className={tab(pathname.startsWith("/store-locator"))}>
          <Icon name="pin" size={20} />
          Store
        </Link>
      </div>
    </nav>
  );
}
