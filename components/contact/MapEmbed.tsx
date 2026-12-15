"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/**
 * Click-to-load Google Map. Keeps the heavy third-party iframe (and its
 * cookies) off the page until the visitor asks for it: good for Lighthouse
 * and privacy.
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [load, setLoad] = useState(false);
  const { store } = siteConfig;
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-gold/20 bg-charcoal ${className}`}>
      {load ? (
        <iframe
          title={`Map to ${store.name}`}
          src={store.mapEmbed}
          className="absolute inset-0 h-full w-full grayscale-[0.6] invert-[0.92] hue-rotate-180"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[radial-gradient(circle_at_center,rgba(200,162,124,0.15),transparent_60%)] p-6 text-center">
          <span className="relative flex h-16 w-16 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-gold/30 [animation-iteration-count:4]" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink">
              <Icon name="pin" size={26} />
            </span>
          </span>
          <p className="font-display text-2xl">{store.name}</p>
          <p className="text-sm text-ivory/70">
            {store.street}, {store.area}, {store.city}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setLoad(true)} className="btn btn-outline">
              Show map
            </button>
            <a href={store.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Get directions
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
