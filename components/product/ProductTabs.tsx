"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ensureGsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Accessible tabs with a sliding gold indicator and a fade-rise panel transition. */
export function ProductTabs({ tabs }: { tabs: { id: string; label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ left: 0, width: 0 });

  useIso(() => {
    const b = btns.current[active];
    if (b) setBar({ left: b.offsetLeft, width: b.offsetWidth });
  }, [active]);

  useEffect(() => {
    const onResize = () => {
      const b = btns.current[active];
      if (b) setBar({ left: b.offsetLeft, width: b.offsetWidth });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  const select = (i: number) => {
    if (i === active) return;
    setActive(i);
    if (panel.current && !prefersReducedMotion()) {
      const { gsap } = ensureGsap();
      gsap.fromTo(panel.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" });
    }
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = tabs.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    btns.current[next]?.focus();
  };

  return (
    <div data-reveal>
      <div className="scrollbar-none relative overflow-x-auto border-b border-white/10">
        <div role="tablist" aria-label="Product information" className="relative flex min-w-max gap-8">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                btns.current[i] = el;
              }}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls={`panel-${t.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "py-4 text-xs uppercase tracking-[0.22em] transition-colors",
                active === i ? "text-gold" : "text-ivory/60 hover:text-ivory",
              )}
            >
              {t.label}
            </button>
          ))}
          <span
            className="absolute bottom-0 h-0.5 bg-gold transition-all duration-500 ease-[var(--ease-luxe)]"
            style={{ left: bar.left, width: bar.width }}
            aria-hidden
          />
        </div>
      </div>
      <div
        ref={panel}
        id={`panel-${tabs[active].id}`}
        role="tabpanel"
        aria-labelledby={`tab-${tabs[active].id}`}
        tabIndex={0}
        className="py-10 focus:outline-none"
      >
        {tabs[active].content}
      </div>
    </div>
  );
}
