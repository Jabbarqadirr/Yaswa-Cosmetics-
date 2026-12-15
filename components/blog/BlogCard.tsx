import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/blog";
import { Icon } from "@/components/ui/Icon";

export function BlogCard({ post, priority = false }: { post: PostMeta; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col" data-reveal>
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-white/5" data-cursor="Read">
        <Image
          src={post.cover}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-gold">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-xs text-mute">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read
        </p>
        <h3 className="mt-2 font-display text-xl leading-snug sm:text-2xl">
          <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-gold">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm text-ivory/65">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-xs uppercase tracking-[0.25em] text-gold"
          aria-label={`Read: ${post.title}`}
        >
          Read article <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
