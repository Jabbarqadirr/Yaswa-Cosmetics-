import Link from "next/link";
import { getCategories, getProducts, getProductsByCategories } from "@/lib/catalog";
import { toCards } from "@/lib/cards";
import { getPosts } from "@/lib/blog";
import { looks, occasions } from "@/data/looks";
import { HeroSlider } from "@/components/home/HeroSlider";
import { UspStrip } from "@/components/home/UspStrip";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductRail } from "@/components/home/ProductRail";
import { StoryTimeline } from "@/components/home/StoryTimeline";
import { LookGenerator, type LookCard } from "@/components/home/LookGenerator";
import { Counters } from "@/components/home/Counters";
import { CoursesBanner } from "@/components/home/CoursesBanner";
import { WhyYaswa } from "@/components/home/WhyYaswa";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogCard } from "@/components/blog/BlogCard";

export default async function HomePage() {
  const [categories, all, palettes, base, skincare, hair, posts] = await Promise.all([
    getCategories(),
    getProducts(),
    getProductsByCategories(["eyeshadow-palettes", "highlighter-palettes", "cake-liner-palettes"]),
    getProductsByCategories(["mousse-base", "loose-powder", "wet-cake", "skin-shiner"]),
    getProductsByCategories(["skincare"]),
    getProductsByCategories(["hair-products"]),
    getPosts(),
  ]);

  const shoppable = all.filter((p) => p.category !== "courses");
  const bestsellers = [...shoppable].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 10);
  const newest = [...shoppable].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 10);

  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const lookCards: LookCard[] = looks.map((l) => ({
    name: l.name,
    occasion: l.occasion,
    steps: l.steps,
    products: l.products.flatMap((s) => {
      const p = bySlug.get(s);
      return p ? [{ slug: p.slug, name: p.name, price: p.price, image: p.images[0] }] : [];
    }),
  }));

  return (
    <>
      <HeroSlider />
      <UspStrip />
      <CategoryGrid categories={categories} />
      {/* Below-the-fold sections skip layout and paint until they near the viewport. */}
      <div className="home-cv">
        <ProductRail
          id="rail-palettes"
          title="Eyeshadow & Palettes"
          intro="Richly pigmented palettes, highlighters and cake liners, blended for South Asian undertones."
          href="/shop/color-cosmetics"
          products={await toCards(palettes)}
        />
        <StoryTimeline />
        <LookGenerator looks={lookCards} occasions={occasions} />
        <ProductRail
          id="rail-base"
          title="Base & Powders"
          intro="Mousse base, loose powder, wet cake and skin shiners for a finish that survives the Karachi heat."
          href="/shop/mousse-base"
          products={await toCards(base)}
        />
        <ProductRail
          id="rail-skin"
          title="Skincare"
          intro="Serums, cleansers and primers that prep your skin and keep it glowing."
          href="/shop/skincare"
          products={await toCards(skincare)}
        />
        <Counters />
        <ProductRail
          id="rail-hair"
          title="Hair Products"
          intro="Oils, masks and sprays for strength, shine and silk."
          href="/shop/hair-products"
          products={await toCards(hair)}
        />
        <CoursesBanner />
        <ProductRail
          id="rail-best"
          title="Best Sellers"
          intro="The Yaswa favourites our customers reorder again and again."
          href="/shop"
          products={await toCards(bestsellers)}
        />
        <WhyYaswa />
        <ProductRail
          id="rail-new"
          title="New Arrivals"
          intro="Fresh from the studio: the latest shades and formulas."
          href="/shop"
          products={await toCards(newest)}
        />
        <Testimonials />
        <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-[50px] lg:py-20" aria-labelledby="journal-title">
          <h2 id="journal-title" className="h-store">
            Beauty Journal
          </h2>
          <p className="mt-3 text-[0.98rem] italic text-mute">Tips, tutorials and routines from the Yaswa studio.</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {posts.slice(0, 3).map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/blog" className="pill pill-solid">
              View all
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
