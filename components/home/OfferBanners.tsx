import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { Icon } from "@/components/ui/Icon";

const banners = [
  {
    eyebrow: "Glow edit",
    title: "Highlighters up to",
    accent: "15% off",
    href: "/shop/highlighter-palettes",
    image: "/images/banners/offer-palettes.webp",
    dark: true,
  },
  {
    eyebrow: "Skin first",
    title: "The radiance",
    accent: "ritual",
    href: "/shop/skincare",
    image: "/images/banners/offer-skincare.webp",
    dark: false,
  },
];

export function OfferBanners() {
  return (
    <section className="container-x grid gap-5 py-10 md:grid-cols-2 lg:gap-8" aria-label="Offers">
      {banners.map((b, i) => (
        <Link
          key={b.href}
          href={b.href}
          className="group relative block overflow-hidden rounded-3xl border border-gold/15"
          data-reveal={i === 0 ? "left" : "right"}
          data-cursor="Shop"
        >
          <div className="relative aspect-[12/8] overflow-hidden">
            <Parallax amount={14} className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src={b.image}
                alt=""
                fill
                sizes="(min-width: 768px) 46vw, 92vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105"
              />
            </Parallax>
            <div className={`absolute inset-0 bg-gradient-to-r ${b.dark ? "from-ink/90 via-ink/40" : "from-ivory/90 via-ivory/40"} to-transparent`} />
            <div className="absolute inset-y-0 left-0 flex max-w-[60%] flex-col justify-center p-7 sm:p-10">
              <p className={`eyebrow ${b.dark ? "" : "!text-gold-deep"}`}>{b.eyebrow}</p>
              <p className={`mt-3 font-display text-3xl leading-tight sm:text-4xl ${b.dark ? "text-ivory" : "text-ink"}`}>
                {b.title} <em className={b.dark ? "text-gold-gradient" : "text-gold-deep"}>{b.accent}</em>
              </p>
              <span
                className={`mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] ${b.dark ? "text-gold" : "text-ink"}`}
              >
                Shop now
                <Icon name="arrowRight" size={14} className="transition-transform duration-500 group-hover:translate-x-2" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
