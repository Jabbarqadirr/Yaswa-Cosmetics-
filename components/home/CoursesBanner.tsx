import Link from "next/link";
import { ArtImage } from "@/components/ui/ArtImage";

const quickLinks = [
  { label: "Makeup artistry", href: "/product/professional-makeup-artistry-course" },
  { label: "Bridal masterclass", href: "/product/bridal-makeup-masterclass" },
  { label: "Hair styling", href: "/product/hair-styling-essentials-course" },
  { label: "Self-makeup online", href: "/product/self-makeup-online-workshop" },
];

/** Full-width photo band promoting the academy, with two CTAs and quick-link pills. */
export function CoursesBanner() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="courses-banner-title">
      <div className="relative min-h-[540px] md:min-h-0 md:aspect-[16/7]">
        <ArtImage desktop="/images/banners/courses.webp" mobile="/images/banners/courses-m.webp" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative flex min-h-[540px] flex-col items-center justify-center px-5 py-14 text-center text-white md:absolute md:inset-0 md:min-h-0">
          <p className="eyebrow-dots text-gold-soft">Yaswa Academy</p>
          <h2 id="courses-banner-title" className="mt-4 max-w-2xl font-display text-[2.1rem] font-semibold leading-tight text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.4)] sm:text-[2.8rem]">
            Turn your passion into a profession
          </h2>
          <p className="mt-3 max-w-lg text-[1rem] leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
            Hands-on makeup and hair courses in our Karachi studio, taught by working artists in small batches.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/courses" className="pill pill-light">
              Explore courses
            </Link>
            <Link href="/contact" className="pill border border-white/80 text-white hover:bg-white/10">
              Ask about batches
            </Link>
          </div>
          <ul className="mt-7 flex max-w-2xl flex-wrap justify-center gap-2">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex h-9 items-center rounded-full bg-white/20 px-4 text-[0.82rem] text-white transition-colors hover:bg-white/30"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
