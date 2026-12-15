import type { Metadata } from "next";
import { Suspense } from "react";
import { getCategories, getProducts } from "@/lib/catalog";
import { toShopItems } from "@/lib/shop";
import { PageHero } from "@/components/layout/PageHero";
import { CategoryStrip } from "@/components/shop/CategoryStrip";
import { ShopView } from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Shop Yaswa eyeshadow and highlighter palettes, mousse base, loose powder, wet cake, skincare, hair care and beauty courses. Cash on delivery across Pakistan.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const { items, categoryNames } = await toShopItems(products);
  const strip = categories.filter((c) => c.parent === "color-cosmetics" || (!c.parent && c.slug !== "color-cosmetics"));

  return (
    <>
      <PageHero
        title="The Yaswa Collection"
        eyebrow="Shop all"
        intro="Pigment-rich colour, skin and hair essentials, crafted in Karachi for South Asian beauty."
        crumbs={[{ name: "Shop", href: "/shop" }]}
      />
      <div className="container-x pb-24">
        <CategoryStrip categories={strip} />
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <ShopView items={items} categoryNames={categoryNames} showCategoryFacet />
        </Suspense>
      </div>
    </>
  );
}
