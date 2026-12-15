import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import type { CardProduct } from "@/components/product/types";

export function ProductRail({
  id,
  eyebrow,
  title,
  href,
  products,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  href: string;
  products: CardProduct[];
  className?: string;
}) {
  return (
    <section className={`container-x py-16 lg:py-24 ${className}`} aria-labelledby={id}>
      <SectionHeading id={id} eyebrow={eyebrow} title={title} href={href} />
      <ProductCarousel products={products} label={typeof title === "string" ? title : eyebrow} />
    </section>
  );
}
