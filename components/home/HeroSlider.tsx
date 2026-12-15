"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { ensureGsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { onPreloaderDone } from "@/components/motion/Preloader";
import { Magnetic } from "@/components/motion/Magnetic";
import { Icon } from "@/components/ui/Icon";
import { GoldParticles } from "./GoldParticles";

const slides = siteConfig.heroSlides;
const AUTOPLAY = 7000;

/** Splits a headline into words and characters for the reveal. */
function SplitTitle({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, wi) => (
          <span key={wi} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            {word.split("").map((ch, ci) => (
              <span key={ci} data-char className="inline-block">
                {ch}
              </span>
            ))}
            {wi < text.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </span>
    </>
  );
}

/**
 * Cinematic hero: Ken Burns image with clip-path wipe between slides,
 * split-character headline reveal, scroll parallax, gold particle field and
 * autoplay progress. Waits for the preloader before its first reveal.
 */
export function HeroSlider() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const prev = useRef(0);
  const first = useRef(true);

  const animateIn = useCallback((i: number, from: number | null) => {
    const el = root.current;
    if (!el) return;
    const { gsap } = ensureGsap();
    const reduced = prefersReducedMotion();
    const slide = el.querySelector<HTMLElement>(`[data-slide="${i}"]`);
    const media = el.querySelector<HTMLElement>(`[data-media="${i}"]`);
    if (!slide || !media) return;

    const tl = gsap.timeline();
    if (from !== null && from !== i) {
      const old = el.querySelector<HTMLElement>(`[data-media="${from}"]`);
      gsap.set(media, { zIndex: 2 });
      if (old) gsap.set(old, { zIndex: 1 });
      tl.fromTo(
        media,
        { clipPath: "inset(0% 0% 0% 100%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: reduced ? 0 : 1.4, ease: "expo.inOut" },
        0,
      );
      const oldContent = el.querySelector<HTMLElement>(`[data-slide="${from}"]`);
      if (oldContent) tl.to(oldContent, { opacity: 0, y: -20, duration: reduced ? 0 : 0.5, ease: "power2.in" }, 0);
    }
    tl.fromTo(
      media.querySelector("img"),
      { scale: reduced ? 1 : 1.18 },
      { scale: 1, duration: reduced ? 0 : 7.5, ease: "power2.out" },
      0,
    );
    gsap.set(slide, { opacity: 1, y: 0 });
    if (!reduced) {
      tl.fromTo(slide.querySelectorAll("[data-char]"), { yPercent: 115, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.025, ease: "expo.out" }, from === null ? 0.1 : 0.55)
        .fromTo(slide.querySelectorAll("[data-fade]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "expo.out" }, "<0.35");
    }
  }, []);

  // First reveal after the preloader lifts.
  useEffect(() => {
    return onPreloaderDone(() => {
      setStarted(true);
      animateIn(0, null);
    });
  }, [animateIn]);

  // Slide changes.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    animateIn(active, prev.current);
    prev.current = active;
  }, [active, animateIn]);

  // Autoplay.
  useEffect(() => {
    if (!started || paused || prefersReducedMotion()) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), AUTOPLAY);
    return () => window.clearTimeout(t);
  }, [active, started, paused]);

  // Scroll parallax: media drifts down, content lifts and fades.
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.to("[data-parallax-media]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-parallax-content]", {
        yPercent: -25,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Pause when the tab is hidden.
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const go = (i: number) => setActive((i + slides.length) % slides.length);

  return (
    <section
      ref={root}
      data-hero
      className="relative -mt-[var(--header-h)] h-[100svh] min-h-[620px] overflow-hidden bg-ink"
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      <div data-parallax-media className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={s.image}
            data-media={i}
            className="absolute inset-0 overflow-hidden"
            style={{ zIndex: i === 0 ? 2 : 0 }}
            aria-hidden={i !== active}
          >
            <Image
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-[72%_center] sm:object-center"
            />
          </div>
        ))}
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-ink via-ink/40 to-ink/30 sm:bg-gradient-to-r sm:from-ink sm:via-ink/60 sm:to-transparent" />
      </div>

      <div className="absolute inset-0 z-[4]">
        <GoldParticles />
      </div>

      <div data-parallax-content className="relative z-[5] flex h-full items-end pb-32 sm:items-center sm:pb-0">
        <div className="container-x relative grid w-full pt-[var(--header-h)]">
          {slides.map((s, i) => (
            <div
              key={s.title}
              data-slide={i}
              className={cn("col-start-1 row-start-1 max-w-2xl self-end sm:self-center", i !== active && "pointer-events-none")}
              style={{ opacity: i === 0 ? 1 : 0 }}
              aria-hidden={i !== active}
            >
              <p data-fade className="eyebrow flex items-center gap-3">
                <span className="h-px w-10 bg-gold" aria-hidden />
                {s.eyebrow}
              </p>
              {i === 0 ? (
                <h1 className="mt-5 font-display text-[2.9rem] leading-[1.02] sm:text-7xl lg:text-[5.5rem]">
                  <SplitTitle text={s.title} />
                </h1>
              ) : (
                <p className="mt-5 font-display text-[2.9rem] leading-[1.02] text-ivory sm:text-7xl lg:text-[5.5rem]">
                  <SplitTitle text={s.title} />
                </p>
              )}
              <p data-fade className="mt-6 max-w-md text-base text-ivory/75 sm:text-lg">
                {s.text}
              </p>
              <div data-fade className="mt-9 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <Link href={s.cta.href} className="btn btn-gold" tabIndex={i === active ? 0 : -1}>
                    {s.cta.label} <Icon name="arrowRight" size={16} />
                  </Link>
                </Magnetic>
                <Link
                  href="/shop"
                  className="link-underline text-xs uppercase tracking-[0.25em] text-gold-soft"
                  tabIndex={i === active ? 0 : -1}
                >
                  Explore all
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide controls with autoplay progress */}
      <div className="absolute inset-x-0 bottom-8 z-[6]">
        <div className="container-x flex items-center justify-between gap-6">
          <div className="flex flex-1 gap-3 sm:max-w-md">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => go(i)}
                className="group flex-1 text-left"
                aria-label={`0${i + 1} ${s.eyebrow}`}
                aria-current={i === active}
              >
                <span className={cn("text-[0.65rem] tracking-[0.2em] transition-colors", i === active ? "text-gold" : "text-ivory/40")}>
                  0{i + 1}
                </span>
                <span className="mt-2 block h-px overflow-hidden bg-white/15">
                  <span
                    key={`${active}-${started}-${paused}`}
                    className="block h-full origin-left bg-gold"
                    style={{
                      transform: `scaleX(${i < active ? 1 : 0})`,
                      animation:
                        i === active && started && !paused ? `hero-progress ${AUTOPLAY}ms linear forwards` : undefined,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => go(active - 1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink"
              aria-label="Previous slide"
            >
              <Icon name="arrowLeft" size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink"
              aria-label="Next slide"
            >
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-24 right-6 z-[6] hidden flex-col items-center gap-3 lg:flex" aria-hidden>
        <span className="text-[0.6rem] uppercase tracking-[0.35em] text-ivory/50 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.2s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
    </section>
  );
}
