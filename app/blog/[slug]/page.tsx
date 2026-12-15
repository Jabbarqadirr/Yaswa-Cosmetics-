import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { siteConfig } from "@/config/site";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { BlogCard } from "@/components/blog/BlogCard";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.date, authors: [post.author], images: [{ url: post.cover }] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const more = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);
  const url = `${siteConfig.url}/blog/${post.slug}`;

  return (
    <>
      <article>
        <header className="relative -mt-[var(--header-h)] overflow-hidden pb-16 pt-[calc(var(--header-h)+4rem)]">
          <Image src={post.cover} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/80 to-ink" />
          <div className="container-x relative max-w-4xl text-center">
            <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.2em] text-ivory/60" data-reveal>
              <Link href="/" className="hover:text-gold">
                Home
              </Link>{" "}
              /{" "}
              <Link href="/blog" className="hover:text-gold">
                Journal
              </Link>
            </nav>
            <p className="eyebrow mt-6" data-reveal>
              {post.category}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl" data-reveal>
              {post.title}
            </h1>
            <p className="mt-6 text-sm text-mute" data-reveal>
              By {post.author} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read
            </p>
          </div>
        </header>

        <div className="container-x">
          <div className="prose-yaswa mx-auto max-w-2xl pb-16" data-reveal>
            <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          </div>
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-white/10 py-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
              <Icon name="arrowLeft" size={14} /> All articles
            </Link>
            <Link href="/shop" className="btn btn-gold">
              Shop the products
            </Link>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="container-x py-20" aria-labelledby="more-title">
          <h2 id="more-title" className="h-section mb-12" data-reveal>
            Keep <em className="text-gold-gradient">reading</em>
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: new URL(post.cover, siteConfig.url).toString(),
            datePublished: post.date,
            author: { "@type": "Organization", name: post.author },
            publisher: { "@id": `${siteConfig.url}/#organization` },
            mainEntityOfPage: url,
          },
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ]),
        ]}
      />
    </>
  );
}
