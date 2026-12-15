import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { Icon } from "@/components/ui/Icon";

/**
 * Inner-page header: sits under the transparent sticky header, with
 * breadcrumbs (plus BreadcrumbList JSON-LD), title and optional intro.
 */
export function PageHero({
  title,
  eyebrow,
  intro,
  crumbs,
  image = "/images/banners/page-header.webp",
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
  crumbs: { name: string; href: string }[];
  image?: string;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative -mt-[var(--header-h)] overflow-hidden pb-14 pt-[calc(var(--header-h)+4rem)] sm:pb-20">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" />
      <div className="container-x relative text-center">
        <nav aria-label="Breadcrumb" data-reveal>
          <ol className="flex flex-wrap items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/60">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <Icon name="chevronRight" size={12} className="text-gold/70" />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="text-gold">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.href} className="link-underline hover:text-gold">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <p className="eyebrow mt-6" data-reveal>
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl" data-reveal>
          {title}
        </h1>
        {intro && (
          <p className="mx-auto mt-5 max-w-2xl text-ivory/70" data-reveal>
            {intro}
          </p>
        )}
      </div>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </section>
  );
}
