import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/types";
import { formatDate } from "@/lib/blog";
import { Icon } from "@/components/ui/Icon";
import { Price } from "@/components/product/Price";

export function CourseCard({ course }: { course: Product }) {
  const c = course.course!;
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-charcoal/50 transition-colors duration-500 hover:border-gold/40" data-reveal>
      <Link href={`/product/${course.slug}`} className="relative block aspect-[16/11] overflow-hidden" data-cursor="View">
        <Image
          src={course.images[0]}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-gold">
          {c.mode}
        </span>
        {c.certificate && (
          <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink">
            Certificate
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl leading-snug">
          <Link href={`/product/${course.slug}`} className="hover:text-gold">
            {course.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-ivory/65">{course.shortDescription}</p>
        <ul className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
          <li className="rounded-xl border border-white/10 px-2 py-3">
            <Icon name="clock" size={16} className="mx-auto text-gold" />
            <span className="mt-1 block text-ivory">{c.duration}</span>
          </li>
          <li className="rounded-xl border border-white/10 px-2 py-3">
            <Icon name="star" size={16} className="mx-auto text-gold" />
            <span className="mt-1 block text-ivory">{c.level}</span>
          </li>
          <li className="rounded-xl border border-white/10 px-2 py-3">
            <Icon name="sparkle" size={16} className="mx-auto text-gold" />
            <span className="mt-1 block text-ivory">{c.sessions} session{c.sessions > 1 ? "s" : ""}</span>
          </li>
        </ul>
        <p className="mt-5 text-xs text-mute">
          Next batch: <span className="text-ivory">{formatDate(c.startDate)}</span> · {course.stock} seats left
        </p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <Price price={course.price} compareAtPrice={course.compareAtPrice} />
          <Link href={`/product/${course.slug}`} className="btn btn-gold px-5 py-3 text-[0.7rem]">
            Reserve seat
          </Link>
        </div>
      </div>
    </article>
  );
}
