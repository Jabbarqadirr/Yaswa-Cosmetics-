"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ensureGsap } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/utils";

/**
 * Gold cursor follower for desktop (fine pointers only).
 * - Grows over links and buttons.
 * - Shows a label for elements with data-cursor="View" (any text).
 * - Hides over inputs and when leaving the window.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  // The element under the pointer changes on navigation without a pointerover event.
  useEffect(() => {
    window.dispatchEvent(new Event("yaswa:cursor-reset"));
  }, [pathname]);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const { gsap } = ensureGsap();
    const d = dot.current!;
    const r = ring.current!;
    const html = document.documentElement;
    html.classList.add("has-cursor");
    gsap.set([d, r], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3" });

    let visible = false;
    let state = "";

    const setState = (next: string, text = "") => {
      if (next === state) return;
      state = next;
      const big = next === "label";
      const hover = next === "hover";
      const hidden = next === "hidden";
      gsap.to(r, {
        width: big ? 92 : hover ? 56 : 34,
        height: big ? 92 : hover ? 56 : 34,
        backgroundColor: big ? "rgba(200,162,124,0.95)" : hover ? "rgba(200,162,124,0.12)" : "rgba(200,162,124,0)",
        opacity: hidden ? 0 : 1,
        duration: 0.45,
        ease: "expo.out",
      });
      gsap.to(d, { scale: big || hover ? 0 : 1, opacity: hidden ? 0 : 1, duration: 0.3 });
      if (label.current) {
        label.current.textContent = text;
        gsap.to(label.current, { opacity: big ? 1 : 0, scale: big ? 1 : 0.6, duration: 0.3 });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const onOver = (e: Event) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      if (labelled) return setState("label", labelled.dataset.cursor);
      if (t.closest("input, textarea, select, [contenteditable]")) return setState("hidden");
      if (t.closest("a, button, [role='button'], label, summary")) return setState("hover");
      setState("default");
    };

    const onLeave = () => {
      visible = false;
      gsap.to([d, r], { opacity: 0, duration: 0.3 });
    };
    const onDown = () => gsap.to(r, { scale: 0.8, duration: 0.2 });
    const onUp = () => gsap.to(r, { scale: 1, duration: 0.3 });

    const onReset = () => setState("default");
    window.addEventListener("yaswa:cursor-reset", onReset);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("yaswa:cursor-reset", onReset);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-[34px] w-[34px] items-center justify-center rounded-full border border-gold/70 opacity-0 mix-blend-normal [@media(hover:hover)_and_(pointer:fine)]:flex"
      >
        <span ref={label} className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ink opacity-0" />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[121] hidden h-1.5 w-1.5 rounded-full bg-gold opacity-0 [@media(hover:hover)_and_(pointer:fine)]:block"
      />
    </>
  );
}
