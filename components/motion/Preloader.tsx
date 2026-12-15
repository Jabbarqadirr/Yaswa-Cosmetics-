"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ensureGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

export const PRELOADER_DONE = "yaswa:preloader-done";

declare global {
  interface Window {
    __preloaderDone?: boolean;
  }
}

/** Calls `cb` once the preloader has lifted (immediately if it already has or never ran). */
export function onPreloaderDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__preloaderDone || document.documentElement.classList.contains("no-preloader")) {
    cb();
    return () => {};
  }
  window.addEventListener(PRELOADER_DONE, cb, { once: true });
  return () => window.removeEventListener(PRELOADER_DONE, cb);
}

/**
 * Logo reveal with a gold ring and line drawing in, then a two-layer
 * curtain lifts to reveal the page. Shown once per browser session.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    const finish = () => {
      window.__preloaderDone = true;
      window.dispatchEvent(new Event(PRELOADER_DONE));
      try {
        sessionStorage.setItem("yaswa-loaded", "1");
      } catch {}
    };

    if (!el || html.classList.contains("no-preloader")) {
      finish();
      return;
    }

    const { gsap } = ensureGsap();
    window.__lenis?.stop();

    if (prefersReducedMotion()) {
      gsap.to(el, {
        opacity: 0,
        duration: 0.4,
        delay: 0.3,
        onComplete: () => {
          el.style.display = "none";
          finish();
        },
      });
      return;
    }

    // The intro (ring, logo, line, tagline) runs in CSS from the first paint,
    // so it never waits for JavaScript. Here we only decide when to lift.
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
      // Never hold the page hostage on slow networks.
      setTimeout(resolve, 2200);
    });
    const minShown = new Promise((r) => setTimeout(r, Math.max(0, 1700 - performance.now())));

    let cancelled = false;
    Promise.all([loaded, minShown]).then(() => {
      if (cancelled) return;
      gsap
        .timeline({
          onComplete: () => {
            el.style.display = "none";
            window.__lenis?.start();
          },
        })
        .to("[data-pl-content]", { opacity: 0, y: -30, duration: 0.5, ease: "power2.in" })
        .add(finish, "-=0.1")
        .to("[data-curtain='front']", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "<")
        .to("[data-curtain='back']", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "<0.12");
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const tagline = "Unveil Your Beauty";

  return (
    <div
      ref={root}
      id="preloader"
      className="fixed inset-0 z-[100] flex items-center justify-center"
      role="status"
      aria-label="Loading Yaswa Cosmetics"
    >
      <div data-curtain="back" className="absolute inset-0 bg-gold" />
      <div data-curtain="front" className="absolute inset-0 bg-ink" />
      <div data-pl-content className="relative flex flex-col items-center">
        <div className="relative h-40 w-40 sm:h-48 sm:w-48">
          <svg className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] -rotate-90" viewBox="0 0 100 100" aria-hidden>
            <defs>
              <linearGradient id="pl-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F3E2C7" />
                <stop offset=".5" stopColor="#C8A27C" />
                <stop offset="1" stopColor="#8C6A45" />
              </linearGradient>
            </defs>
            <circle data-ring cx="50" cy="50" r="48" fill="none" stroke="url(#pl-gold)" strokeWidth="0.6" pathLength={1} />
          </svg>
          <div data-logo className="absolute inset-0">
            <Image src="/logo.png" alt="" fill priority sizes="192px" className="rounded-full object-contain" />
          </div>
        </div>
        <div data-line className="gold-rule mt-10 w-48 origin-center" />
        <p data-tagline className="mt-5 overflow-hidden font-display text-sm italic tracking-[0.3em] text-gold-soft" aria-hidden>
          {tagline.split("").map((ch, i) => (
            <span key={i} className="inline-block whitespace-pre" style={{ animationDelay: `${0.9 + i * 0.04}s` }}>
              {ch}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
