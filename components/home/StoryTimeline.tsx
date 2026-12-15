import Link from "next/link";
import { cn } from "@/lib/utils";

const milestones = [
  {
    year: "2018",
    title: "A kit and a dream",
    text: "Yaswa begins as a bridal makeup studio in Karachi, mixing custom shades for every client.",
    tags: ["Bridal studio", "Custom shades"],
  },
  {
    year: "2020",
    title: "Our first palette",
    text: "Clients ask to take the colours home. The first Yaswa eyeshadow palette sells out in a week.",
    tags: ["Eyeshadow", "Sold out"],
  },
  {
    year: "2022",
    title: "The Yaswa Academy",
    text: "We open our studio classroom to train new artists in professional makeup and hair.",
    tags: ["Courses", "Certification"],
  },
  {
    year: "2024",
    title: "Skin and hair",
    text: "Skincare and hair care join the range, formulated for Pakistan's climate.",
    tags: ["Skincare", "Hair care"],
  },
];

/** Dark editorial band: the Yaswa story as an alternating timeline. */
export function StoryTimeline() {
  return (
    <section className="bg-[linear-gradient(160deg,#241b13,#110d09)] py-16 text-on-dark lg:py-24" aria-labelledby="story-title">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <div className="text-center">
          <p className="eyebrow-dots text-gold-soft">Our story</p>
          <h2 id="story-title" className="mt-4 font-display text-[2rem] font-semibold leading-tight text-white sm:text-[2.6rem]">
            The Yaswa <em className="text-gold-light font-medium">Journey</em>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[0.95rem] text-on-dark/70">
            From one bridal kit to a beauty house and academy in Karachi.
          </p>
        </div>

        <ol className="relative mt-12 lg:mt-16">
          <span className="absolute bottom-0 left-[15px] top-0 w-px bg-white/15 lg:left-1/2" aria-hidden />
          {milestones.map((m, i) => (
            <li
              key={m.year}
              className={cn(
                "relative pb-10 pl-12 last:pb-0 lg:w-1/2 lg:pb-14 lg:pl-0",
                i % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:ml-auto lg:pl-12",
              )}
              data-reveal
            >
              <span
                className={cn(
                  "absolute left-[9px] top-7 h-[13px] w-[13px] rounded-full border-2 border-gold-soft bg-espresso",
                  i % 2 === 0 ? "lg:left-auto lg:right-[-6.5px]" : "lg:left-[-6.5px]",
                )}
                aria-hidden
              />
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">{m.year}</p>
                <h3 className="mt-2 font-display text-[1.35rem] font-semibold text-white">{m.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-on-dark/75">{m.text}</p>
                <ul className={cn("mt-4 flex flex-wrap gap-2", i % 2 === 0 && "lg:justify-end")}>
                  {m.tags.map((t) => (
                    <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.75rem] text-on-dark">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="relative mt-10 rounded-2xl border border-gold/40 bg-white/[0.04] p-6 text-center sm:p-8" data-reveal>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">Today</p>
          <h3 className="mt-2 font-display text-[1.5rem] font-semibold text-white">Our flagship store in DHA Karachi</h3>
          <p className="mx-auto mt-2 max-w-lg text-[0.92rem] leading-relaxed text-on-dark/75">
            Try-on bars, shade experts and the full range under one roof on Khayaban-e-Bahria.
          </p>
          <Link href="/about" className="pill mt-6 bg-gold-soft px-8 text-ivory hover:bg-white">
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
