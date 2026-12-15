"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ensureGsap } from "@/lib/gsap";

/**
 * Global scroll-reveal system. Mark elements in any (server) component with:
 *
 *   data-reveal              fade + rise (default)
 *   data-reveal="left|right" slide in from the side
 *   data-reveal="scale"      gentle zoom
 *   data-reveal="clip"       image wipe from bottom
 *   data-reveal-delay="0.2"  extra delay in seconds
 *
 * The hidden and shown states live in globals.css and animate with CSS
 * transitions, so reveals never force style reads on the main thread.
 * Elements entering together are staggered. Elements added later (filters,
 * client lists) are picked up by a MutationObserver. With reduced motion the
 * html element has no `js-motion` class and everything is simply visible.
 */
const SELECTOR = "[data-reveal]:not([data-revealed])";
const STAGGER = 0.08;
const DURATION = 1100;

export function RevealManager() {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const timers = new Set<number>();

    const reveal = (el: HTMLElement, delay: number) => {
      el.style.transitionDelay = `${delay}s`;
      el.setAttribute("data-revealed", "in");
      const t = window.setTimeout(() => {
        timers.delete(t);
        el.style.transitionDelay = "";
        el.setAttribute("data-revealed", "done");
      }, DURATION + delay * 1000 + 50);
      timers.add(t);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          );
        entering.forEach((e, i) => {
          const el = e.target as HTMLElement;
          io.unobserve(el);
          reveal(el, i * STAGGER + Number(el.dataset.revealDelay || 0));
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const scan = () => {
      const motion = html.classList.contains("js-motion");
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (!motion) {
          el.setAttribute("data-revealed", "done");
          return;
        }
        el.setAttribute("data-revealed", "");
        io.observe(el);
      });
    };
    scan();

    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // ScrollTriggers (parallax, timeline) need fresh positions when lazily
    // rendered sections change the page height. ScrollTrigger already
    // refreshes itself on load and on window resize.
    const { ScrollTrigger } = ensureGsap();
    const refresh = () => {
      if (ScrollTrigger.getAll().length) ScrollTrigger.refresh();
    };
    let rt = 0;
    let lastH = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      window.clearTimeout(rt);
      rt = window.setTimeout(refresh, 250);
    });
    ro.observe(document.body);

    return () => {
      io.disconnect();
      mo.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(rt);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pathname]);

  return null;
}
