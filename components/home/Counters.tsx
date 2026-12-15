"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { prefersReducedMotion } from "@/lib/utils";
import { Icon, type IconName } from "@/components/ui/Icon";

const fmt = new Intl.NumberFormat("en-PK");

const tiles: { icon: IconName; note: string; className: string }[] = [
  { icon: "heart", note: "Across Pakistan", className: "bg-[linear-gradient(145deg,#2a1f15,#4a3826)]" },
  { icon: "sparkle", note: "Colour, skin and hair", className: "bg-[linear-gradient(145deg,#7a5a36,#b38c5f)]" },
  { icon: "star", note: "From our Karachi studio", className: "bg-[linear-gradient(145deg,#5c3b3b,#8e5a55)]" },
  { icon: "store", note: "Khayaban-e-Bahria, DHA", className: "bg-[linear-gradient(145deg,#17120d,#3a3129)]" },
];

const badges: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Quality-checked", text: "Every batch tested before it ships" },
  { icon: "cash", title: "Cash on delivery", text: "Pay when your order arrives" },
  { icon: "truck", title: "Nationwide delivery", text: "Karachi to Gilgit" },
  { icon: "chat", title: "Shade experts", text: "Advice on WhatsApp" },
];

/** "Real numbers" block: four stat tiles that count up once, plus trust badges. */
export function Counters() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const node = e.target as HTMLElement;
          const target = Number(node.dataset.count);
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / 1400);
            node.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - t, 3))));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.6 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-20" aria-labelledby="numbers-title">
      <div className="text-center">
        <p className="eyebrow-dots text-gold-deep">Real numbers. Real trust.</p>
        <h2 id="numbers-title" className="mt-4 font-display text-[1.9rem] font-semibold leading-tight text-ivory sm:text-[2.4rem]">
          Karachi&rsquo;s <em className="text-gold-gradient">most loved</em> beauty house
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-mute">
          Since 2018 we have been mixing shades, training artists and shipping beauty across the country.
        </p>
      </div>

      <dl className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-5">
        {siteConfig.counters.map((c, i) => (
          <div
            key={c.label}
            className={`relative flex flex-col-reverse items-center overflow-hidden rounded-2xl px-3 py-7 text-center text-white sm:py-9 ${tiles[i].className}`}
            data-reveal
          >
            <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10" aria-hidden />
            <dt className="mt-1">
              <span className="block text-[0.9rem] font-semibold">{c.label}</span>
              <span className="mt-1 block text-[0.72rem] text-white/75">{tiles[i].note}</span>
            </dt>
            <dd className="font-display text-[1.75rem] font-semibold text-white sm:text-[2.1rem]">
              <span data-count={c.value}>{fmt.format(c.value)}</span>
              {c.suffix}
            </dd>
            <Icon name={tiles[i].icon} size={26} className="mb-3 text-gold-soft" aria-hidden />
          </div>
        ))}
      </dl>

      <ul className="mt-6 grid gap-3 rounded-2xl border border-line bg-cream p-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:p-6">
        {badges.map((b) => (
          <li key={b.title} className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gold-deep">
              <Icon name={b.icon} size={19} />
            </span>
            <span>
              <span className="block text-[0.9rem] font-semibold text-ivory">{b.title}</span>
              <span className="block text-[0.78rem] text-mute">{b.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
