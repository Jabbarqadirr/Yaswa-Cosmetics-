import { getCategories, getProduct, getProductsByCategories } from "@/lib/catalog";
import { toCards } from "@/lib/cards";
import { getPosts } from "@/lib/blog";
import { HeroSlider } from "@/components/home/HeroSlider";
import { UspStrip } from "@/components/home/UspStrip";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductRail } from "@/components/home/ProductRail";
import { StoryTimeline } from "@/components/home/StoryTimeline";
import { ShopTheLook, type LookItem } from "@/components/home/ShopTheLook";
import { Counters } from "@/components/home/Counters";
import { Marquee } from "@/components/home/Marquee";
import { OfferBanners } from "@/components/home/OfferBanners";
import { CoursesBanner } from "@/components/home/CoursesBanner";
import { WhyYaswa } from "@/components/home/WhyYaswa";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogCard } from "@/components/blog/BlogCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default async function HomePage() {
  const [categories, palettes, base, skincare, hair, posts] = await Promise.all([
    getCategories(),
    getProductsByCategories(["eyeshadow-palettes", "highlighter-palettes", "cake-liner-palettes"]),
    getProductsByCategories(["mousse-base", "loose-powder", "wet-cake", "skin-shiner"]),
    getProductsByCategories(["skincare"]),
    getProductsByCategories(["hair-products"]),
    getPosts(),
  ]);

  const lookSlugs: [string, number, number][] = [
    ["champagne-glow-highlighter-palette", 62, 30],
    ["golden-hour-eyeshadow-palette", 38, 52],
    ["liquid-gold-skin-shiner", 55, 74],
  ];
  const lookProducts = (await Promise.all(lookSlugs.map(([s]) => getProduct(s)))).filter((p) => p !== undefined);
  const lookCards = await toCards(lookProducts);
  const look: LookItem[] = lookCards.map((product, i) => ({ product, x: lookSlugs[i][1], y: lookSlugs[i][2] }));

  return (
    <>
      <HeroSlider />
      <UspStrip />
      {/* Below-the-fold sections skip layout and paint until they near the viewport. */}
      <div className="home-cv">
      <CategoryGrid categories={categories} />
      <ProductRail
        id="rail-palettes"
        eyebrow="Pigment-rich palettes"
        title={
          <>
            Eyes that <em className="text-gold-gradient">mesmerise</em>
          </>
        }
        href="/shop/color-cosmetics"
        products={await toCards(palettes)}
      />
      <StoryTimeline />
      <ShopTheLook items={look} />
      <ProductRail
        id="rail-base"
        eyebrow="Base and powders"
        title={
          <>
            A flawless <em className="text-gold-gradient">canvas</em>
          </>
        }
        href="/shop/mousse-base"
        products={await toCards(base)}
      />
      <Counters />
      <Marquee />
      <OfferBanners />
      <ProductRail
        id="rail-skin"
        eyebrow="Skincare"
        title={
          <>
            Glow starts with <em className="text-gold-gradient">skin</em>
          </>
        }
        href="/shop/skincare"
        products={await toCards(skincare)}
      />
      <ProductRail
        id="rail-hair"
        eyebrow="Hair products"
        title={
          <>
            Strength, shine and <em className="text-gold-gradient">silk</em>
          </>
        }
        href="/shop/hair-products"
        products={await toCards(hair)}
        className="!pt-0"
      />
      <CoursesBanner />
      <WhyYaswa />
      <Testimonials />
      <section className="container-x pb-24" aria-labelledby="journal-title">
        <SectionHeading
          id="journal-title"
          eyebrow="Beauty journal"
          title={
            <>
              Tips from the <em className="text-gold-gradient">studio</em>
            </>
          }
          href="/blog"
          linkLabel="All articles"
        />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
      </div>
    </>
  );
}
