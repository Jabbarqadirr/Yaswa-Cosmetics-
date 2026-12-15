"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { mainNav, siteConfig } from "@/config/site";
import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";

/** Hamburger drawer (all screen sizes): top-level links with expandable category lists. */
export function MobileMenu({ categories }: { categories: Category[] }) {
  const isOpen = useUI((s) => s.panel === "menu");
  const close = useUI((s) => s.close);
  const [expanded, setExpanded] = useState<string | null>(null);

  const color = categories.filter((c) => c.parent === "color-cosmetics");
  const roots = categories.filter((c) => !c.parent && c.slug !== "color-cosmetics");
  const href = (c: Category) => (c.slug === "courses" ? "/courses" : `/shop/${c.slug}`);
  const subs: Record<string, Category[]> = { shop: roots, color };

  return (
    <Drawer open={isOpen} onClose={close} side="left" label="Menu">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-display text-xl italic text-gold-deep">Yaswa Cosmetics</span>
        <button
          type="button"
          onClick={close}
          className="flex h-11 w-11 items-center justify-center rounded-full text-ivory hover:bg-cream"
          aria-label="Close menu"
        >
          <Icon name="close" size={22} />
        </button>
      </div>

      <nav aria-label="Menu" className="flex-1 overflow-y-auto" data-lenis-prevent>
        <ul className="divide-y divide-line">
          {mainNav.map((item) => {
            const key = item.mega;
            const list = key ? subs[key] : undefined;
            const isExp = Boolean(key && expanded === key);
            return (
              <li key={item.href}>
                <div className="flex items-center">
                  <Link href={item.href} onClick={close} className="flex-1 px-5 py-4 text-[1.05rem] text-ivory hover:text-gold-deep">
                    {item.label}
                  </Link>
                  {key && (
                    <button
                      type="button"
                      onClick={() => setExpanded(isExp ? null : key)}
                      className="flex h-14 w-14 items-center justify-center text-ivory"
                      aria-expanded={isExp}
                      aria-controls={`m-${key}`}
                      aria-label={`${isExp ? "Hide" : "Show"} ${item.label} categories`}
                    >
                      <Icon name="chevronDown" size={18} className={cn("transition-transform duration-200", isExp && "rotate-180")} />
                    </button>
                  )}
                </div>
                {list && (
                  <div
                    id={`m-${key}`}
                    className="grid bg-cream transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isExp ? "1fr" : "0fr" }}
                  >
                    <ul className="overflow-hidden" inert={!isExp}>
                      {list.map((c) => (
                        <li key={c.slug}>
                          <Link href={href(c)} onClick={close} className="flex items-center gap-3 px-5 py-2.5 hover:text-gold-deep">
                            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-espresso/80">
                              <Image src={c.image} alt="" fill sizes="40px" className="object-cover" />
                            </span>
                            <span className="text-[0.95rem] text-ivory">{c.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
          <li>
            <Link href="/store-locator" onClick={close} className="block px-5 py-4 text-[1.05rem] text-ivory hover:text-gold-deep">
              Store Locator
            </Link>
          </li>
        </ul>
      </nav>

      <div className="border-t border-line bg-cream px-5 py-5 text-sm">
        <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 py-1.5 text-ivory hover:text-gold-deep">
          <Icon name="phone" size={16} className="text-gold-deep" /> {siteConfig.contact.phone}
        </a>
        <p className="flex items-center gap-3 py-1.5 text-ivory">
          <Icon name="pin" size={16} className="text-gold-deep" /> {siteConfig.store.street}, {siteConfig.store.area} {siteConfig.store.city}
        </p>
        <div className="mt-3 flex gap-1">
          {siteConfig.socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-white hover:text-gold-deep"
            >
              <Icon name={s.icon} size={20} />
            </a>
          ))}
        </div>
      </div>
    </Drawer>
  );
}
