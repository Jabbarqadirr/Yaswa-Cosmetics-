"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { ArtImage } from "@/components/ui/ArtImage";
import { Icon } from "@/components/ui/Icon";

const slides = siteConfig.heroSlides;
const AUTOPLAY = 6000;

/**
 * Full-width hero slider: 4:5 on phones, 16:9 from tablets up, slides
 * crossfade. A control bar below holds previous, dots, next and pause.
 * Autoplay is off for reduced-motion users and while the tab is hidden.
 */
export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => setPlaying(!prefersReducedMotion()), []);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!playing || hidden) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), AUTOPLAY);
    return () => window.clearTimeout(t);
  }, [active, playing, hidden]);

  const go = (i: number) => setActive((i + slides.length) % slides.length);

  return (
    <section aria-roledescription="carousel" aria-label="Featured" className="bg-white">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal md:aspect-video">
        {slides.map((s, i) => {
          const on = i === active;
          const Heading = i === 0 ? "h1" : "p";
          return (
            <div
              key={s.image}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-out",
                on ? "z-[1] opacity-100" : "pointer-events-none z-0 opacity-0",
              )}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!on}
            >
              <ArtImage desktop={s.image} mobile={s.imageMobile} priority={i === 0} />
              {/* Light scrim: a soft pool of shade behind the centred copy only, so the photo stays bright at the edges. */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_center,rgba(0,0,0,0.30),rgba(0,0,0,0.06)_75%,transparent)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.35),0_2px_24px_rgba(0,0,0,0.35)]">
                <Heading className="max-w-[16ch] font-display text-[2.55rem] font-semibold uppercase leading-[1.12] text-white sm:text-5xl lg:text-[3.6rem]">
                  {s.title}
                </Heading>
                <p className="mt-4 max-w-[34rem] text-[1rem] leading-relaxed text-white/90 sm:text-[1.05rem]">{s.text}</p>
                <Link href={s.cta.href} className="pill pill-light mt-7 px-9 text-[1rem] [text-shadow:none]" tabIndex={on ? 0 : -1}>
                  {s.cta.label}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex h-12 items-center justify-center gap-2 text-ivory">
        <button
          type="button"
          onClick={() => go(active - 1)}
          className="flex h-11 w-11 items-center justify-center text-ivory/80 hover:text-ivory"
          aria-label="Previous slide"
        >
          <Icon name="chevronRight" size={16} className="rotate-180" />
        </button>
        <div className="flex items-center">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => go(i)}
              className="flex h-11 w-8 items-center justify-center"
              aria-label={`Show slide ${i + 1}: ${s.title}`}
              aria-current={i === active}
            >
              <span
                className={cn(
                  "h-[11px] w-[11px] rounded-full border border-ivory transition-colors",
                  i === active ? "bg-ivory" : "bg-transparent",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(active + 1)}
          className="flex h-11 w-11 items-center justify-center text-ivory/80 hover:text-ivory"
          aria-label="Next slide"
        >
          <Icon name="chevronRight" size={16} />
        </button>
        <span className="mx-1 h-11 w-px bg-line" aria-hidden />
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex h-11 w-11 items-center justify-center text-ivory/80 hover:text-ivory"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
              <rect x="2" y="1" width="2.4" height="10" fill="currentColor" />
              <rect x="7.6" y="1" width="2.4" height="10" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
              <path d="M2.5 1v10l8-5z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
