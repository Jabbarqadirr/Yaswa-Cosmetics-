import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { Magnetic } from "@/components/motion/Magnetic";

const pills = ["Makeup artistry", "Bridal masterclass", "Hair styling", "Self-makeup online", "Certificates"];

export function CoursesBanner() {
  return (
    <section className="relative my-10 overflow-hidden" aria-labelledby="courses-banner-title">
      <div className="relative min-h-[560px] lg:min-h-[640px]">
        <Parallax amount={20} className="absolute -inset-y-[15%] inset-x-0">
          <Image src="/images/banners/courses.webp" alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        <div className="container-x relative flex min-h-[560px] flex-col justify-center py-20 lg:min-h-[640px]">
          <p className="eyebrow flex items-center gap-3" data-reveal>
            <span className="h-px w-8 bg-gold" aria-hidden />
            Yaswa Academy
          </p>
          <h2 id="courses-banner-title" className="mt-5 max-w-2xl font-display text-4xl sm:text-5xl lg:text-6xl" data-reveal>
            Turn your passion into a <em className="text-gold-gradient">profession</em>
          </h2>
          <p className="mt-5 max-w-lg text-ivory/70" data-reveal>
            Hands-on beauty and hair courses in our Karachi studio, taught by working artists in small batches.
          </p>
          <ul className="mt-8 flex max-w-2xl flex-wrap gap-2" data-reveal>
            {pills.map((p) => (
              <li key={p} className="rounded-full border border-gold/30 bg-ink/85 px-4 py-2 text-xs uppercase tracking-[0.15em] text-gold-soft">
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4" data-reveal>
            <Magnetic>
              <Link href="/courses" className="btn btn-gold">
                Explore courses
              </Link>
            </Magnetic>
            <Link href="/contact" className="btn btn-outline">
              Ask about batches
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
