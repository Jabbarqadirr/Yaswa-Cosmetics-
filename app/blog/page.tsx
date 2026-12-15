import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getPosts } from "@/lib/blog";
import { PageHero } from "@/components/layout/PageHero";
import { BlogCard } from "@/components/blog/BlogCard";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Beauty Journal",
  description: "Makeup tips, skincare routines and hair rituals from the Yaswa Cosmetics studio in Karachi.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        title="The Beauty Journal"
        eyebrow="Tips from the studio"
        intro="Techniques, routines and rituals from our artists, made for Pakistani skin, hair and weather."
        crumbs={[{ name: "Blog", href: "/blog" }]}
      />
      <div className="container-x pb-24">
        {featured && (
          <article className="group mb-20 grid items-center gap-8 lg:grid-cols-2 lg:gap-14" data-reveal>
            <Link href={`/blog/${featured.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-3xl border border-white/5" data-cursor="Read">
              <Image
                src={featured.cover}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 92vw"
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105"
              />
            </Link>
            <div>
              <p className="eyebrow">Featured · {featured.category}</p>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
                <Link href={`/blog/${featured.slug}`} className="hover:text-gold">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-ivory/70">{featured.excerpt}</p>
              <p className="mt-4 text-xs text-mute">
                {formatDate(featured.date)} · {featured.readingTime} min read · {featured.author}
              </p>
              <Link href={`/blog/${featured.slug}`} className="btn btn-outline mt-8">
                Read article <Icon name="arrowRight" size={15} />
              </Link>
            </div>
          </article>
        )}
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </>
  );
}
