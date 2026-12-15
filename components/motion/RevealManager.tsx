"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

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
 * transitions (opacity/transform only), so scrolling stays on the compositor.
 * Elements added later are picked up by a MutationObserver that only reacts
 * to newly inserted elements (text updates such as counters are ignored).
 * With reduced motion the html element has no `js-motion` class and
 * everything is simply visible.
 */
const SELECTOR = "[data-reveal]:not([data-revealed])";
const STAGGER = 0.06;
const DURATION = 750;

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
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        entering.forEach((e, i) => {
          const el = e.target as HTMLElement;
          io.unobserve(el);
          reveal(el, Math.min(i, 4) * STAGGER + Number(el.dataset.revealDelay || 0));
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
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
    const mo = new MutationObserver((records) => {
      const added = records.some((r) => Array.from(r.addedNodes).some((n) => n.nodeType === Node.ELEMENT_NODE));
      if (!added || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pathname]);

  return null;
}
