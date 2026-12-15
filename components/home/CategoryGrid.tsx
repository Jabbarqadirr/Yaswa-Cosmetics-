import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/types";

/**
 * "Main categories": round photo tiles on a tinted band. Phones swipe a
 * single row; desktop wraps into centred rows.
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="bg-cream py-9 lg:py-11" aria-labelledby="cat-title">
      <h2 id="cat-title" className="h-store-center text-center">
        Main categories
      </h2>
      <ul className="scrollbar-none mt-7 flex snap-x gap-3 overflow-x-auto px-4 pb-1 lg:mx-auto lg:mt-12 lg:max-w-[1300px] lg:flex-wrap lg:justify-center lg:gap-x-11 lg:gap-y-6 lg:overflow-visible">
        {categories.map((c) => (
          <li key={c.slug} className="shrink-0 snap-start">
            <Link
              href={c.slug === "courses" ? "/courses" : `/shop/${c.slug}`}
              className="group flex w-[82px] flex-col items-center text-center lg:w-[112px]"
            >
              <span className="relative block h-[72px] w-[72px] overflow-hidden rounded-full border-2 border-espresso bg-white lg:h-[100px] lg:w-[100px]">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 100px, 72px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </span>
              <span className="mt-3 text-[0.8rem] leading-tight text-ivory group-hover:text-gold-deep lg:text-[0.86rem]">
                {c.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
