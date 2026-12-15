import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Counters } from "@/components/home/Counters";
import { StoryTimeline } from "@/components/home/StoryTimeline";
import { Parallax } from "@/components/motion/Parallax";
import { Magnetic } from "@/components/motion/Magnetic";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "About Us",
  description: "Yaswa Cosmetics is a Karachi beauty house creating pigment-rich colour, skincare and hair care, and training artists at the Yaswa Academy.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: "sparkle" as const, title: "Pigment first", text: "Every shade is tested for real colour payoff on South Asian skin tones." },
  { icon: "shield" as const, title: "Made to last", text: "Formulas proven in Karachi heat, humidity and long wedding nights." },
  { icon: "heart" as const, title: "Kind to skin", text: "Quality-checked ingredients, gentle on everyday and sensitive skin." },
  { icon: "user" as const, title: "Artist-led", text: "Designed with, and for, the makeup artists who use them every day." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Unveil your beauty"
        eyebrow="About Yaswa"
        intro="We believe makeup should celebrate the face you already have: richer, warmer and more confident."
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="container-x grid items-center gap-12 pb-20 lg:grid-cols-2 lg:gap-20 lg:pb-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gold/15" data-reveal="clip">
          <Parallax amount={14} className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/images/banners/about.webp" alt="" fill priority sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
          </Parallax>
        </div>
        <div>
          <p className="eyebrow" data-reveal>
            Our philosophy
          </p>
          <h2 className="h-section mt-4" data-reveal>
            Luxury that feels <em className="text-gold-gradient">like you</em>
          </h2>
          <div className="mt-6 space-y-4 text-ivory/70" data-reveal>
            <p>
              Yaswa began in a small Karachi bridal studio, where our founder mixed custom shades because nothing on the shelf flattered
              the warm, golden undertones of her clients.
            </p>
            <p>
              Today, every palette, base and powder we make is still built around that idea: colour that is rich, wearable and made to
              last through heat, humidity and the longest celebrations.
            </p>
            <p>
              Through the Yaswa Academy we share what we have learned with a new generation of artists, and through our DHA store we
              welcome you to try every shade before you take it home.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4" data-reveal>
            <Magnetic>
              <Link href="/shop" className="btn btn-gold">
                Shop the collection
              </Link>
            </Magnetic>
            <Link href="/store-locator" className="btn btn-outline">
              Visit our store
            </Link>
          </div>
        </div>
      </section>

      <Counters />

      <section className="container-x py-20 lg:py-28" aria-labelledby="values-title">
        <h2 id="values-title" className="h-section text-center" data-reveal>
          What we <em className="text-gold-gradient">stand for</em>
        </h2>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="group rounded-3xl border border-white/10 p-8 transition-colors duration-500 hover:border-gold/40" data-reveal>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                <Icon name={v.icon} size={24} />
              </span>
              <h3 className="mt-6 font-display text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm text-ivory/65">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <StoryTimeline />
    </>
  );
}
