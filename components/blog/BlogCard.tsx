import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/blog";
import { Icon } from "@/components/ui/Icon";

export function BlogCard({ post, priority = false }: { post: PostMeta; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col" data-reveal>
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[3/2] overflow-hidden bg-charcoal">
        <Image
          src={post.cover}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[0.75rem] text-ivory">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-xs text-mute">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime} min read
        </p>
        <h3 className="mt-2 font-display text-[1.25rem] font-semibold leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:underline hover:underline-offset-4">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.9rem] leading-relaxed text-mute">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-auto inline-flex items-center gap-2 pt-4 text-[0.9rem] font-medium text-gold-deep"
          aria-label={`Read: ${post.title}`}
        >
          Read article <Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
