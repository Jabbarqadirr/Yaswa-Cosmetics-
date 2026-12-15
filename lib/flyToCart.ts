"use client";

import { ensureGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Flies a copy of `source` (usually the product image) along an arc into the
 * header bag icon, then the icon pulses. Resolves when the flight lands.
 */
export function flyToCart(source: HTMLElement | null): Promise<void> {
  return new Promise((resolve) => {
    const target = document.getElementById("cart-icon");
    if (!source || !target || prefersReducedMotion()) return resolve();
    const { gsap } = ensureGsap();

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width || !to.width) return resolve();

    const img = source.querySelector("img") as HTMLImageElement | null;
    const ghost = document.createElement("div");
    const size = Math.min(from.width, from.height, 220);
    Object.assign(ghost.style, {
      position: "fixed",
      left: `${from.left + from.width / 2 - size / 2}px`,
      top: `${from.top + from.height / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      zIndex: "130",
      pointerEvents: "none",
      borderRadius: "9999px",
      overflow: "hidden",
      boxShadow: "0 0 0 2px #C8A27C, 0 20px 40px -10px rgba(0,0,0,.8)",
      backgroundColor: "#1A1A1A",
      backgroundImage: img ? `url("${img.currentSrc || img.src}")` : "none",
      backgroundSize: "cover",
      backgroundPosition: "center",
    } satisfies Partial<CSSStyleDeclaration>);
    document.body.appendChild(ghost);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);

    gsap
      .timeline({
        onComplete: () => {
          ghost.remove();
          resolve();
        },
      })
      .fromTo(ghost, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2)" })
      .to(ghost, { x: dx, duration: 0.85, ease: "power1.inOut" }, ">")
      .to(ghost, { y: dy, duration: 0.85, ease: "back.in(1.4)" }, "<")
      .to(ghost, { scale: 0.08, duration: 0.85, ease: "power2.in" }, "<")
      .to(ghost, { opacity: 0, duration: 0.15 }, "-=0.12");
  });
}
