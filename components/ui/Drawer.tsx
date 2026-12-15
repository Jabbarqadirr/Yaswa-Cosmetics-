"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsap } from "@/lib/gsap";
import { useEscape, useScrollLock } from "@/lib/hooks";
import { cn, prefersReducedMotion } from "@/lib/utils";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible animated drawer.
 * - Slides from left, right or top; children marked [data-stagger] cascade in.
 * - Focus is trapped while open and restored to the opener on close.
 * - Escape and backdrop click close it; page scroll is locked.
 */
export function Drawer({
  open,
  onClose,
  side = "right",
  label,
  children,
  className,
  wide = false,
}: {
  wide?: boolean;
  open: boolean;
  onClose: () => void;
  side?: "left" | "right" | "top";
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const mounted = useRef(false);

  useScrollLock(open);
  useEscape(open, onClose);

  useEffect(() => {
    const { gsap } = ensureGsap();
    const r = root.current!;
    const p = panel.current!;
    const b = backdrop.current!;
    const reduced = prefersReducedMotion();
    const off = side === "left" ? { xPercent: -100 } : side === "right" ? { xPercent: 100 } : { yPercent: -100 };
    const on = side === "top" ? { yPercent: 0 } : { xPercent: 0 };

    if (!mounted.current) {
      mounted.current = true;
      gsap.set(p, off);
      gsap.set(b, { opacity: 0 });
      if (!open) return;
    }

    if (open) {
      opener.current = document.activeElement as HTMLElement;
      gsap.set(r, { visibility: "visible" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(b, { opacity: 1, duration: reduced ? 0 : 0.5 }, 0).to(p, { ...on, duration: reduced ? 0 : 0.8 }, 0);
      const staggered = p.querySelectorAll("[data-stagger]");
      if (!reduced && staggered.length) {
        tl.fromTo(
          staggered,
          { opacity: 0, x: side === "left" ? -30 : side === "right" ? 30 : 0, y: side === "top" ? -20 : 0 },
          { opacity: 1, x: 0, y: 0, duration: 0.7, stagger: 0.05 },
          0.15,
        );
      }
      // Move focus inside once the panel starts moving.
      window.setTimeout(() => {
        const target = p.querySelector<HTMLElement>("[data-autofocus]") ?? p.querySelector<HTMLElement>(FOCUSABLE);
        target?.focus({ preventScroll: true });
      }, 60);
    } else {
      gsap
        .timeline({
          defaults: { ease: "expo.inOut" },
          onComplete: () => {
            gsap.set(r, { visibility: "hidden" });
          },
        })
        .to(p, { ...off, duration: reduced ? 0 : 0.6 }, 0)
        .to(b, { opacity: 0, duration: reduced ? 0 : 0.5 }, 0.1);
      opener.current?.focus?.({ preventScroll: true });
    }
  }, [open, side]);

  // Focus trap.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panel.current) return;
    const nodes = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (n) => n.offsetParent !== null,
    );
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div ref={root} className="fixed inset-0 z-[80]" style={{ visibility: "hidden" }} aria-hidden={!open}>
      <div ref={backdrop} className="absolute inset-0 bg-ink/80" onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onKeyDown={onKeyDown}
        data-lenis-prevent
        className={cn(
          "absolute flex flex-col bg-charcoal shadow-2xl",
          side === "right" && cn("inset-y-0 right-0 w-full border-l border-gold/15", wide ? "max-w-xl" : "max-w-md"),
          side === "left" && "inset-y-0 left-0 w-[88%] max-w-sm border-r border-gold/15",
          side === "top" && "inset-x-0 top-0 max-h-[100dvh] border-b border-gold/15",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
