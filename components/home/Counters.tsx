"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { ensureGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const fmt = new Intl.NumberFormat("en-PK");

/** Animated stat counters that tick up once when scrolled into view. */
export function Counters() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const obj = { v: 0 };
        node.textContent = "0";
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
          onUpdate: () => {
            node.textContent = fmt.format(Math.round(obj.v));
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden border-y border-gold/15 py-16 lg:py-20" aria-label="Yaswa in numbers">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,162,124,0.12),transparent_65%)]" />
      <dl className="container-x relative grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        {siteConfig.counters.map((c, i) => (
          <div
            key={c.label}
            className={`flex flex-col-reverse items-center text-center ${i > 0 ? "lg:border-l lg:border-white/10" : ""}`}
            data-reveal
          >
            <dt className="mt-2 text-xs uppercase tracking-[0.25em] text-mute">{c.label}</dt>
            <dd className="font-display text-5xl text-gold-gradient sm:text-6xl">
              <span data-count={c.value}>{fmt.format(c.value)}</span>
              {c.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
