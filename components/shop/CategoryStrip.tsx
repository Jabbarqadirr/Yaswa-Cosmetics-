import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";

/** Horizontally scrolling category tiles above the product grid. */
export function CategoryStrip({ categories, active }: { categories: Category[]; active?: string }) {
  return (
    <nav aria-label="Categories" className="mb-10">
      <ul className="scrollbar-none -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:justify-center lg:px-0">
        {categories.map((c) => {
          const isActive = c.slug === active;
          return (
            <li key={c.slug} className="shrink-0" data-reveal>
              <Link
                href={c.slug === "courses" ? "/courses" : `/shop/${c.slug}`}
                aria-current={isActive ? "page" : undefined}
                className="group flex w-24 flex-col items-center text-center"
              >
                <span
                  className={cn(
                    "relative block h-20 w-20 overflow-hidden rounded-full border-2 p-0.5 transition-colors duration-500",
                    isActive ? "border-gold" : "border-white/10 group-hover:border-gold/60",
                  )}
                >
                  <span className="relative block h-full w-full overflow-hidden rounded-full">
                    <Image src={c.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </span>
                </span>
                <span className={cn("mt-2 text-xs leading-tight", isActive ? "text-gold" : "text-ivory/75 group-hover:text-gold")}>
                  {c.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
