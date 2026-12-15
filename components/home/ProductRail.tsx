import Link from "next/link";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import type { CardProduct } from "@/components/product/types";

/**
 * Product section: uppercase serif heading, an italic intro line, the product
 * grid/rail and a centred "View all" button.
 */
export function ProductRail({
  id,
  title,
  intro,
  href,
  products,
  className = "",
}: {
  id: string;
  title: string;
  intro?: string;
  href: string;
  products: CardProduct[];
  className?: string;
}) {
  if (!products.length) return null;
  return (
    <section
      className={`mx-auto max-w-[1440px] px-[15px] py-12 md:px-[50px] lg:py-16 ${className}`}
      aria-labelledby={id}
    >
      <h2 id={id} className="h-store">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-4xl text-[0.98rem] italic leading-relaxed text-mute lg:mt-4">{intro}</p>}
      <div className="mt-7 lg:mt-9">
        <ProductCarousel products={products} label={title} />
      </div>
      <div className="mt-9 flex justify-center lg:mt-4">
        <Link href={href} className="pill pill-solid px-8">
          View all
        </Link>
      </div>
    </section>
  );
}
