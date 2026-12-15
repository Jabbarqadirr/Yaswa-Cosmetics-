import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWhatsAppNumber, siteConfig } from "@/config/site";
import { sampleReviews } from "@/data/reviews";
import { getCategories, getCategory, getProduct, getProducts, getRelatedProducts } from "@/lib/catalog";
import { toCards } from "@/lib/cards";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/blog";
import { discountPercent } from "@/lib/utils";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductTabs } from "@/components/product/ProductTabs";
import { Price } from "@/components/product/Price";
import { Stars } from "@/components/product/Stars";
import { ProductRail } from "@/components/home/ProductRail";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.shortDescription} Rs. ${p.price.toLocaleString("en-PK")}. Cash on delivery across Pakistan.`,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { type: "website", images: [{ url: p.images[0], width: 800, height: 1000, alt: p.name }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [category, categories, related] = await Promise.all([
    getCategory(product.category),
    getCategories(),
    getRelatedProducts(product),
  ]);
  const parent = category?.parent ? categories.find((c) => c.slug === category.parent) : undefined;
  const reviews = sampleReviews(product.slug, 3);
  const off = discountPercent(product.price, product.compareAtPrice);
  const isCourse = Boolean(product.course);
  const url = `${siteConfig.url}/product/${product.slug}`;

  const crumbs = [
    { name: "Home", href: "/" },
    isCourse ? { name: "Courses", href: "/courses" } : { name: "Shop", href: "/shop" },
    ...(parent ? [{ name: parent.name, href: `/shop/${parent.slug}` }] : []),
    ...(category && !isCourse ? [{ name: category.name, href: `/shop/${category.slug}` }] : []),
    { name: product.name, href: `/product/${product.slug}` },
  ];

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: product.images.map((i) => new URL(i, siteConfig.url).toString()),
    brand: { "@type": "Brand", name: siteConfig.name },
    category: category?.name,
    url,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "PKR",
      price: product.price,
      priceValidUntil: "2027-12-31",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${siteConfig.url}/#organization` },
    },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount, bestRating: 5 },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: r.date,
      name: r.title,
      reviewBody: r.text,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
  };
  const courseLd = product.course && {
    "@context": "https://schema.org",
    "@type": "Course",
    name: product.name,
    description: product.description,
    provider: { "@id": `${siteConfig.url}/#organization` },
    offers: { "@type": "Offer", price: product.price, priceCurrency: "PKR", category: "Paid" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: product.course.mode === "Online" ? "online" : "onsite",
      startDate: product.course.startDate,
      location: product.course.mode === "Online" ? undefined : siteConfig.store.name,
    },
  };

  const prose = "max-w-3xl space-y-4 text-ivory/75 leading-relaxed";

  const tabs = [
    {
      id: "description",
      label: isCourse ? "About the course" : "Description",
      content: (
        <div className={prose}>
          <p>{product.description}</p>
          {product.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2 pt-2">
              {product.tags.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs capitalize text-ivory/70">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
    {
      id: "how-to-use",
      label: isCourse ? "How to enrol" : "How to use",
      content: (
        <div className={prose}>
          <p>{product.howToUse}</p>
        </div>
      ),
    },
    {
      id: "ingredients",
      label: isCourse ? "What's included" : "Ingredients",
      content: (
        <div className={prose}>
          <p className="text-sm">{product.ingredients}</p>
        </div>
      ),
    },
    {
      id: "reviews",
      label: `Reviews (${product.reviewCount})`,
      content: (
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <p className="font-display text-6xl text-gold-gradient">{product.rating.toFixed(1)}</p>
            <Stars rating={product.rating} size={18} className="mt-2" />
            <p className="mt-2 text-sm text-mute">Based on {product.reviewCount} reviews</p>
            <ul className="mt-6 space-y-2">
              {[5, 4, 3, 2, 1].map((s) => {
                const pct = s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : s === 2 ? 1 : 1;
                return (
                  <li key={s} className="flex items-center gap-3 text-xs text-mute">
                    <span className="w-3">{s}</span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                      <span className="block h-full bg-gold" style={{ width: `${pct}%` }} />
                    </span>
                    <span className="w-8 text-right">{pct}%</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <ul className="space-y-6 lg:col-span-2">
            {reviews.map((r) => (
              <li key={r.name + r.date} className="rounded-2xl border border-white/10 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Stars rating={r.rating} />
                  <time dateTime={r.date} className="text-xs text-mute">
                    {formatDate(r.date)}
                  </time>
                </div>
                <p className="mt-3 font-display text-lg">{r.title}</p>
                <p className="mt-2 text-sm text-ivory/70">{r.text}</p>
                <p className="mt-3 text-xs text-mute">
                  {r.name}, {r.city} · <span className="text-gold">Verified buyer</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "shipping",
      label: "Shipping",
      content: (
        <div className={prose}>
          <p>
            Cash on delivery across Pakistan. Orders over Rs. 5,000 get 10% off and free shipping; otherwise a flat Rs.{" "}
            {siteConfig.flatShipping} delivery fee applies.
          </p>
          <p>Karachi orders arrive in 1 to 2 working days, and the rest of Pakistan in 3 to 5 working days.</p>
          <p>Unopened products can be exchanged within 7 days. For hygiene reasons, opened cosmetics cannot be returned.</p>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="container-x pb-10 pt-6 lg:pt-10">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-ivory/50">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <Icon name="chevronRight" size={11} className="text-gold/60" />}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="line-clamp-1 text-gold">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.href} className="hover:text-gold">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:col-span-7 lg:self-start">
            <ProductGallery images={product.images} alt={product.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2" data-reveal>
              {off && <span className="rounded-full bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink">Sale -{off}%</span>}
              {product.badges?.map((b) => (
                <span key={b} className="rounded-full border border-gold/40 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-gold-soft">
                  {b}
                </span>
              ))}
            </div>
            <p className="eyebrow mt-5" data-reveal>
              {category?.name}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl" data-reveal>
              {product.name}
            </h1>
            <a href="#tab-reviews" className="mt-4 inline-flex items-center gap-3" data-reveal>
              <Stars rating={product.rating} size={15} />
              <span className="text-sm text-mute">
                {product.rating.toFixed(1)} · {product.reviewCount} reviews
              </span>
            </a>
            <div className="mt-6" data-reveal>
              <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
            </div>
            <p className="mt-6 text-ivory/75" data-reveal>
              {product.shortDescription}
            </p>

            {product.course && (
              <dl className="mt-8 grid grid-cols-2 gap-3" data-reveal>
                {[
                  ["Duration", product.course.duration],
                  ["Level", product.course.level],
                  ["Format", product.course.mode],
                  ["Sessions", String(product.course.sessions)],
                  ["Next batch", formatDate(product.course.startDate)],
                  ["Certificate", product.course.certificate ? "Included" : "Not included"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-white/10 p-4">
                    <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-mute">{k}</dt>
                    <dd className="mt-1 text-ivory">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div data-reveal>
              <ProductPurchase
                whatsappNumber={getWhatsAppNumber()}
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  compareAtPrice: product.compareAtPrice,
                  images: product.images,
                  options: product.options,
                  stock: product.stock,
                  course: product.course,
                }}
              />
            </div>
            <p className="mt-6 text-xs text-mute">SKU: {product.sku}</p>
          </div>
        </div>

        <div className="mt-20 lg:mt-28">
          <ProductTabs tabs={tabs} />
        </div>
      </div>

      {related.length > 0 && (
        <ProductRail
          id="related-title"
          eyebrow="You may also love"
          title={
            <>
              Complete your <em className="text-gold-gradient">ritual</em>
            </>
          }
          href={category ? (isCourse ? "/courses" : `/shop/${parent?.slug ?? category.slug}`) : "/shop"}
          products={await toCards(related)}
        />
      )}

      <JsonLd data={[productLd, breadcrumbJsonLd(crumbs), ...(courseLd ? [courseLd] : [])]} />
    </>
  );
}
