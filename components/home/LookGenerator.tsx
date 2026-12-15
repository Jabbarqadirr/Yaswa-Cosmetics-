"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Occasion } from "@/data/looks";
import { cn, formatPrice } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export interface LookCard {
  name: string;
  occasion: Occasion;
  steps: string[];
  products: { slug: string; name: string; price: number; image: string }[];
}

/**
 * "Surprise me" look generator: pick an occasion (or all), press the button
 * and get a random look with the three products that make it.
 */
export function LookGenerator({ looks, occasions }: { looks: LookCard[]; occasions: Occasion[] }) {
  const [filter, setFilter] = useState<Occasion | "All">("All");
  const [look, setLook] = useState<LookCard | null>(null);
  const result = useRef<HTMLDivElement>(null);

  const surprise = () => {
    const pool = looks.filter((l) => (filter === "All" || l.occasion === filter) && l.name !== look?.name);
    const list = pool.length ? pool : looks;
    setLook(list[Math.floor(Math.random() * list.length)]);
    // Move focus to the result so screen-reader and keyboard users land on it.
    requestAnimationFrame(() => result.current?.focus({ preventScroll: false }));
  };

  return (
    <section className="py-12 lg:py-20" aria-labelledby="look-title">
      <div className="mx-auto max-w-[780px] bg-cream px-5 py-12 text-center sm:px-10 lg:py-16">
        <p className="eyebrow-dots text-gold-deep">Look generator</p>
        <h2 id="look-title" className="mt-4 font-display text-[2.6rem] font-semibold leading-none text-ivory sm:text-[3.4rem]">
          <em className="text-gold-gradient">Surprise</em> Me!
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-mute">
          One tap, one complete look: three steps and the Yaswa products to create it.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Occasion">
          {(["All", ...occasions] as const).map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setFilter(o)}
              aria-pressed={filter === o}
              className={cn(
                "h-10 rounded-full border px-4 text-[0.85rem] font-medium transition-colors",
                filter === o ? "border-gold-deep bg-gold-deep text-white" : "border-line bg-white text-ivory hover:border-gold",
              )}
            >
              {o}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={surprise}
          className="mt-8 inline-flex h-16 items-center gap-3 rounded-full bg-gold-deep pl-6 pr-9 text-left text-white shadow-[0_14px_30px_-14px_rgb(95_69_41/0.9)] transition-colors hover:bg-gold-dark"
        >
          <Icon name="sparkle" size={24} />
          <span>
            <span className="block text-[1.05rem] font-semibold leading-tight">Surprise me!</span>
            <span className="block text-[0.68rem] uppercase tracking-[0.14em] text-white/75">Random look, real products</span>
          </span>
        </button>

        <div ref={result} tabIndex={-1} aria-live="polite" className="outline-none">
          {look && (
            <div key={look.name} className="mt-9 bg-white p-5 text-left shadow-[0_10px_30px_-20px_rgb(31_27_23/0.5)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-[1.45rem] font-semibold text-ivory">{look.name}</h3>
                <span className="rounded-full bg-cream px-3 py-1 text-[0.75rem] text-gold-deep">{look.occasion}</span>
              </div>
              <ol className="mt-4 space-y-2 text-[0.92rem] text-ivory">
                {look.steps.map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-espresso text-[0.72rem] text-white">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <ul className="mt-5 grid gap-3 border-t border-line pt-5 sm:grid-cols-3">
                {look.products.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} className="group flex items-center gap-3 sm:flex-col sm:items-start">
                      <span className="relative block h-16 w-16 shrink-0 overflow-hidden bg-charcoal sm:h-auto sm:w-full sm:aspect-square">
                        <Image src={p.image} alt="" fill sizes="(min-width: 640px) 200px, 64px" className="object-cover" />
                      </span>
                      <span>
                        <span className="block text-[0.88rem] leading-snug text-ivory group-hover:underline">{p.name}</span>
                        <span className="mt-0.5 block text-[0.85rem] text-mute">{formatPrice(p.price)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
