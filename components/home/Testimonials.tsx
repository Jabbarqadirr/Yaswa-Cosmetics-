import Image from "next/image";
import { testimonials } from "@/data/testimonials";
import { Stars } from "@/components/product/Stars";

/** Customer reviews with portraits: swipe row on phones, 3-up rail on desktop. */
export function Testimonials() {
  return (
    <section className="bg-cream py-14 lg:py-20" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="text-center">
          <p className="eyebrow-dots text-gold-deep">Reviews</p>
          <h2 id="reviews-title" className="mt-4 font-display text-[1.9rem] font-semibold leading-tight text-ivory sm:text-[2.4rem]">
            Loved by <em className="text-gold-gradient">Yaswa women</em>
          </h2>
        </div>
        <ul className="scrollbar-none -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-10 lg:gap-6 lg:px-0">
          {testimonials.map((t) => (
            <li
              key={t.name}
              className="w-[84%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]"
            >
              <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_10px_30px_-24px_rgb(31_27_23/0.6)]">
                <Stars rating={t.rating} size={14} />
                <blockquote className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-ivory">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-charcoal">
                    <Image src={t.image} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-[0.92rem] font-semibold text-ivory">{t.name}</span>
                    <span className="block text-[0.8rem] text-mute">
                      {t.city} · {t.product}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
