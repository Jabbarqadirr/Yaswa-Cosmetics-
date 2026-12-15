"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/** Rotating announcement bar. Pauses on hover and for reduced-motion users. */
export function TopBar() {
  const messages = siteConfig.topBar.messages;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || messages.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % messages.length), 4500);
    return () => window.clearInterval(t);
  }, [paused, messages.length]);

  return (
    <div
      className="relative z-[60] border-b border-gold/15 bg-ink text-[0.62rem] tracking-[0.08em] text-gold-soft sm:text-[0.72rem] sm:tracking-[0.14em]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="container-x flex h-9 items-center justify-center gap-6">
        <div className="relative h-full flex-1 overflow-hidden text-center">
          {messages.map((m, idx) => (
            <p
              key={m}
              className="absolute inset-0 flex items-center justify-center truncate whitespace-nowrap px-2 uppercase transition-all duration-700 ease-[var(--ease-luxe)]"
              style={{
                opacity: idx === i ? 1 : 0,
                transform: `translateY(${idx === i ? 0 : idx < i ? -100 : 100}%)`,
              }}
              aria-hidden={idx !== i}
            >
              <Icon name="sparkle" size={12} className="mr-2 text-gold" />
              {m}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
