"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useEscape, useScrollLock } from "@/lib/hooks";
import { cn, isFinePointer } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

/**
 * Product gallery:
 * - Desktop: hover-to-zoom lens (2.2x) following the pointer, vertical thumbs.
 * - Touch: swipeable scroll-snap track with dots.
 * - Click/tap opens a full-screen lightbox with arrows and keyboard support.
 */
export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  useScrollLock(lightbox);
  useEscape(lightbox, () => setLightbox(false));

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length]);

  // Sync dots with swipe position on touch.
  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  const select = (i: number) => {
    setActive(i);
    track.current?.scrollTo({ left: i * (track.current?.clientWidth ?? 0), behavior: "smooth" });
  };

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row" data-reveal>
      {/* Thumbnails */}
      <div className="hidden gap-3 lg:flex lg:flex-col">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => select(i)}
            className={cn(
              "relative h-28 w-24 overflow-hidden rounded-xl border-2 transition-colors",
              active === i ? "border-gold" : "border-transparent opacity-60 hover:opacity-100",
            )}
            aria-label={`Show image ${i + 1}`}
            aria-pressed={active === i}
          >
            <Image src={src} alt="" fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>

      <div className="relative flex-1">
        {/* Desktop main image with zoom lens */}
        <div
          className="relative hidden aspect-[4/5] cursor-zoom-in overflow-hidden rounded-3xl border border-white/5 bg-charcoal lg:block"
          onPointerMove={(e) => {
            if (!isFinePointer()) return;
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onPointerLeave={() => setZoom(null)}
          onClick={() => setLightbox(true)}
          data-cursor="Zoom"
          role="button"
          tabIndex={0}
          aria-label="Open image viewer"
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setLightbox(true)}
        >
          {images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={i === 0 ? alt : `${alt}, view ${i + 1}`}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-luxe)]"
              style={{
                opacity: active === i ? 1 : 0,
                transform: zoom && active === i ? "scale(2.2)" : "scale(1)",
                transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "center",
                transitionDuration: zoom ? "0ms, 300ms" : undefined,
              }}
            />
          ))}
          <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-ink/85 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-gold-soft">
            <Icon name="search" size={12} /> Hover to zoom
          </span>
        </div>

        {/* Touch: swipe track */}
        <div
          ref={track}
          onScroll={onScroll}
          className="scrollbar-none flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto rounded-3xl lg:hidden"
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className="relative h-full w-full shrink-0 snap-center bg-charcoal"
              onClick={() => setLightbox(true)}
              aria-label={`Open image ${i + 1} full screen`}
            >
              <Image src={src} alt={i === 0 ? alt : ""} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </button>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-2 lg:hidden">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => select(i)}
              className="flex h-6 min-w-6 items-center justify-center"
              aria-label={`Show image ${i + 1}`}
            >
              <span className={cn("block h-1.5 rounded-full transition-all duration-500", active === i ? "w-8 bg-gold" : "w-1.5 bg-white/25")} />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/95"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setLightbox(false)}
          data-lenis-prevent
        >
          <button
            type="button"
            autoFocus
            className="absolute right-5 top-5 p-2 text-ivory hover:text-gold"
            onClick={() => setLightbox(false)}
            aria-label="Close image viewer"
          >
            <Icon name="close" size={28} />
          </button>
          <div className="relative h-[82vh] w-[min(92vw,70vh)]" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active]} alt={alt} fill sizes="90vw" className="object-contain" />
          </div>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((a) => (a - 1 + images.length) % images.length);
                }}
                className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink"
                aria-label="Previous image"
              >
                <Icon name="arrowLeft" size={20} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive((a) => (a + 1) % images.length);
                }}
                className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink"
                aria-label="Next image"
              >
                <Icon name="arrowRight" size={20} />
              </button>
            </>
          )}
          <p className="absolute bottom-6 text-xs tracking-[0.3em] text-mute">
            {active + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
}
