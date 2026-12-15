"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Lightweight canvas of drifting gold dust. Pauses when off-screen or when
 * the tab is hidden; disabled for reduced motion. DPR capped for cheap paints.
 */
export function GoldParticles({ count = 46 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    // Desktop flourish only: on phones the canvas costs more than it adds.
    if (!canvas || prefersReducedMotion() || !window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const n = count;

    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; tw: number; ph: number };
    let ps: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = (initial: boolean): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 2.2,
      vy: 0.15 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.2,
      a: 0.25 + Math.random() * 0.6,
      tw: 0.5 + Math.random() * 1.5,
      ph: Math.random() * Math.PI * 2,
    });

    // Pre-render one glowing dot; drawing a cached sprite is far cheaper than
    // building a radial gradient per particle per frame.
    const sprite = document.createElement("canvas");
    const S = 64;
    sprite.width = sprite.height = S;
    const sctx = sprite.getContext("2d")!;
    const g = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, "rgba(243,226,199,1)");
    g.addColorStop(0.3, "rgba(200,162,124,0.6)");
    g.addColorStop(1, "rgba(200,162,124,0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, S, S);

    resize();
    ps = Array.from({ length: n }, () => spawn(true));

    let raf = 0;
    let running = false;
    let t = 0;
    const frame = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y -= p.vy;
        p.x += p.vx + Math.sin(t + p.ph) * 0.15;
        if (p.y < -10) Object.assign(p, spawn(false));
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(t * p.tw + p.ph));
        const size = p.r * 8;
        ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let visible = false;
    let ready = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && ready) start();
      else stop();
    });
    io.observe(canvas);
    const begin = () => {
      ready = true;
      if (visible) start();
    };
    // Start after the page has settled so particles never compete with loading.
    const idle = window.setTimeout(begin, 2500);
    const onVis = () => (document.hidden ? stop() : visible && ready && start());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);

    return () => {
      stop();
      window.clearTimeout(idle);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
