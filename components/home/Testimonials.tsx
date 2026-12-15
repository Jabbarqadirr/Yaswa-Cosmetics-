import { testimonials } from "@/data/testimonials";
import { Stars } from "@/components/product/Stars";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Two counter-scrolling rows of review cards (CSS marquee, pauses on hover). */
export function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const rows = [testimonials.slice(0, half + 1), testimonials.slice(half - 1)];

  const Card = ({ t }: { t: (typeof testimonials)[number] }) => (
    <figure className="w-[300px] shrink-0 rounded-2xl border border-white/10 bg-charcoal/70 p-6 sm:w-[380px]">
      <Stars rating={t.rating} />
      <blockquote className="mt-4 font-display text-lg leading-snug text-ivory/90">&ldquo;{t.text}&rdquo;</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 font-display text-gold">{t.name[0]}</span>
        <span>
          <span className="block text-sm text-ivory">{t.name}</span>
          <span className="block text-xs text-mute">
            {t.city} · {t.product}
          </span>
        </span>
      </figcaption>
    </figure>
  );

  return (
    <section className="overflow-hidden py-20 lg:py-28" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHeading
          id="reviews-title"
          eyebrow="Loved across Pakistan"
          title={
            <>
              Words from our <em className="text-gold-gradient">Yaswa women</em>
            </>
          }
          align="center"
        />
      </div>
      {/* Accessible static list for screen readers */}
      <ul className="sr-only">
        {testimonials.map((t) => (
          <li key={t.name}>
            {t.name}, {t.city}: {t.text}
          </li>
        ))}
      </ul>
      <div className="relative space-y-6" aria-hidden>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[8%] bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[8%] bg-gradient-to-l from-ink to-transparent" />
        {rows.map((row, r) => (
          <div
            key={r}
            className="animate-marquee flex w-max"
            style={{ ["--marquee-duration" as string]: r ? "70s" : "60s", animationDirection: r ? "reverse" : "normal" }}
          >
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-6 pr-6">
                {row.map((t) => (
                  <Card key={`${t.name}-${copy}`} t={t} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
