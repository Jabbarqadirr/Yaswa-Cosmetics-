"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ensureGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Curtain page transitions.
 * Intercepts same-origin link clicks (capture phase, before next/link handles
 * them), drops an ink curtain with a gold edge, navigates, and lifts the
 * curtain once the new route has rendered.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const revealRef = useRef<() => void>(() => {});

  useEffect(() => {
    const { gsap } = ensureGsap();
    const el = overlay.current!;
    gsap.set(el, { yPercent: 100, visibility: "hidden" });

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || !a.href) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href);
      if (url.origin !== window.location.origin) return;
      // Same page (hash links or identical URL): let the browser handle it.
      if (url.pathname === window.location.pathname) return;
      if (prefersReducedMotion() || busy.current) return;

      e.preventDefault();
      busy.current = true;
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      window.__lenis?.stop();

      gsap
        .timeline()
        .set(el, { visibility: "visible", yPercent: 100 })
        .to(el, { yPercent: 0, duration: 0.65, ease: "expo.inOut" })
        .add(() => router.push(href));

      // Fail-safe: never leave the curtain down.
      window.setTimeout(() => {
        if (busy.current) reveal();
      }, 4000);
    };

    const reveal = () => {
      gsap.to(el, {
        yPercent: -100,
        duration: 0.85,
        ease: "expo.inOut",
        delay: 0.05,
        onComplete: () => {
          gsap.set(el, { visibility: "hidden", yPercent: 100 });
          busy.current = false;
          window.__lenis?.start();
        },
      });
    };
    revealRef.current = reveal;

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // New route committed: lift the curtain.
  useEffect(() => {
    if (busy.current) requestAnimationFrame(() => revealRef.current());
  }, [pathname]);

  return (
    <div
      ref={overlay}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-ink"
      style={{ visibility: "hidden" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <span className="font-display text-3xl italic text-gold-gradient sm:text-4xl">Yaswa</span>
    </div>
  );
}
