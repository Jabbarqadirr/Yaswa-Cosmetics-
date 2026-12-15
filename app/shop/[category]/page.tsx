import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getCategories, getCategory, getProductsByCategory } from "@/lib/catalog";
import { JsonLd } from "@/lib/jsonld";
import { toShopItems } from "@/lib/shop";
import { PageHero } from "@/components/layout/PageHero";
import { CategoryStrip } from "@/components/shop/CategoryStrip";
import { ShopView } from "@/components/shop/ShopView";

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = await getCategory(category);
  if (!c) return {};
  return {
    title: c.name,
    description: `${c.description} Shop ${c.name.toLowerCase()} at Yaswa Cosmetics with cash on delivery across Pakistan.`,
    alternates: { canonical: `/shop/${c.slug}` },
    openGraph: { images: [{ url: c.image }] },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = await getCategory(category);
  if (!cat) notFound();

  const [all, products] = await Promise.all([getCategories(), getProductsByCategory(cat.slug)]);
  const parent = cat.parent ? all.find((c) => c.slug === cat.parent) : undefined;
  const children = all.filter((c) => c.parent === cat.slug);
  const strip = children.length ? children : parent ? all.filter((c) => c.parent === parent.slug) : [];
  const { items, categoryNames } = await toShopItems(products);

  const crumbs = [
    { name: "Shop", href: "/shop" },
    ...(parent ? [{ name: parent.name, href: `/shop/${parent.slug}` }] : []),
    { name: cat.name, href: `/shop/${cat.slug}` },
  ];

  return (
    <>
      <PageHero title={cat.name} eyebrow={cat.blurb} intro={cat.description} crumbs={crumbs} />
      <div className="container-x pb-24">
        {strip.length > 0 && <CategoryStrip categories={strip} active={cat.slug} />}
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <ShopView items={items} categoryNames={categoryNames} showCategoryFacet={children.length > 0} />
        </Suspense>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: cat.name,
          description: cat.description,
          url: `${siteConfig.url}/shop/${cat.slug}`,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: products.length,
            itemListElement: products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${siteConfig.url}/product/${p.slug}`,
              name: p.name,
            })),
          },
        }}
      />
    </>
  );
}
