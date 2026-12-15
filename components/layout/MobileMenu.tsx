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

export function MobileMenu({ categories }: { categories: Category[] }) {
  const isOpen = useUI((s) => s.panel === "menu");
  const close = useUI((s) => s.close);
  const [expanded, setExpanded] = useState<string | null>("color");
  const color = categories.filter((c) => c.parent === "color-cosmetics");

  return (
    <Drawer open={isOpen} onClose={close} side="left" label="Menu">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <span className="font-display text-xl italic text-gold-gradient">Yaswa</span>
        <button type="button" onClick={close} className="p-2 text-ivory hover:text-gold" aria-label="Close menu">
          <Icon name="close" size={22} />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4" data-lenis-prevent>
        <ul className="divide-y divide-white/5">
          {mainNav.map((item) => {
            const hasSub = item.mega === "color";
            const isExp = hasSub && expanded === "color";
            return (
              <li key={item.href} data-stagger>
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={close} className="block py-3.5 font-display text-xl text-ivory hover:text-gold">
                    {item.label}
                  </Link>
                  {hasSub && (
                    <button
                      type="button"
                      onClick={() => setExpanded(isExp ? null : "color")}
                      className="p-2 text-gold"
                      aria-expanded={isExp}
                      aria-controls="m-color"
                      aria-label="Toggle Color Cosmetics categories"
                    >
                      <Icon name="chevronDown" size={18} className={cn("transition-transform duration-300", isExp && "rotate-180")} />
                    </button>
                  )}
                </div>
                {hasSub && (
                  <div
                    id="m-color"
                    className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-luxe)]"
                    style={{ gridTemplateRows: isExp ? "1fr" : "0fr" }}
                  >
                    <ul className="grid grid-cols-2 gap-3 overflow-hidden" inert={!isExp}>
                      {color.map((c) => (
                        <li key={c.slug} className="first:mt-1 [&:nth-child(2)]:mt-1 last:mb-4">
                          <Link href={`/shop/${c.slug}`} onClick={close} className="group flex items-center gap-2.5">
                            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/25">
                              <Image src={c.image} alt="" fill sizes="40px" className="object-cover" />
                            </span>
                            <span className="text-[0.82rem] leading-tight text-ivory/80 group-hover:text-gold">{c.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
          <li data-stagger>
            <Link href="/store-locator" onClick={close} className="block py-3.5 font-display text-xl text-ivory hover:text-gold">
              Store Locator
            </Link>
          </li>
        </ul>
      </nav>

      <div className="border-t border-white/10 px-5 py-5 text-sm" data-stagger>
        <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 py-1.5 text-ivory/80 hover:text-gold">
          <Icon name="phone" size={16} className="text-gold" /> {siteConfig.contact.phone}
        </a>
        <p className="flex items-center gap-3 py-1.5 text-ivory/80">
          <Icon name="pin" size={16} className="text-gold" /> {siteConfig.store.street}, {siteConfig.store.area} {siteConfig.store.city}
        </p>
        <div className="mt-4 flex gap-3">
          {siteConfig.socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              <Icon name={s.icon} size={18} />
            </a>
          ))}
        </div>
      </div>
    </Drawer>
  );
}
