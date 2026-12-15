import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Category tiles: round image frames with a rotating gold ring on hover. */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const tiles = categories.filter((c) => c.slug !== "color-cosmetics");
  return (
    <section className="container-x py-20 lg:py-28" aria-labelledby="cat-title">
      <SectionHeading
        id="cat-title"
        eyebrow="Shop by category"
        title={
          <>
            Every shade of <em className="text-gold-gradient">you</em>
          </>
        }
        align="center"
      />
      <ul className="grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 lg:grid-cols-5 lg:gap-x-8">
        {tiles.map((c, i) => (
          <li key={c.slug} data-reveal data-reveal-delay={String((i % 5) * 0.04)}>
            <Link href={c.slug === "courses" ? "/courses" : `/shop/${c.slug}`} className="group block text-center">
              <span className="relative mx-auto block aspect-square w-full max-w-[200px]">
                <span className="absolute inset-0 rounded-full border border-gold/25 transition-transform duration-700 group-hover:scale-105" />
                <span
                  className="absolute -inset-1 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: "conic-gradient(from 0deg, transparent, #C8A27C, transparent 40%)",
                    WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
                    mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
                    animation: "spin 3s linear infinite",
                  }}
                  aria-hidden
                />
                <span className="absolute inset-2 overflow-hidden rounded-full">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 200px, 30vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-115"
                  />
                </span>
              </span>
              <span className="mt-4 block font-display text-base text-ivory transition-colors group-hover:text-gold sm:text-lg">
                {c.name}
              </span>
              <span className="mt-1 hidden text-[0.68rem] uppercase tracking-[0.2em] text-mute sm:block">{c.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
