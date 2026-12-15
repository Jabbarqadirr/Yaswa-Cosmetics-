import Link from "next/link";
import { DrawLine } from "@/components/motion/DrawLine";
import { SectionHeading } from "@/components/ui/SectionHeading";

const milestones = [
  { year: "2018", title: "A kit and a dream", text: "Yaswa begins as a bridal makeup studio in Karachi, mixing custom shades for every client." },
  { year: "2020", title: "Our first palette", text: "Clients ask to take the colours home. The first Yaswa eyeshadow palette sells out in a week." },
  { year: "2022", title: "The Yaswa Academy", text: "We open our studio classroom to train new artists in professional makeup and hair." },
  { year: "2024", title: "Skin and hair", text: "Skincare and hair care join the range, formulated for Pakistan's climate." },
  { year: "2026", title: "Khayaban-e-Bahria", text: "Our flagship store opens in DHA Karachi, with try-on bars and shade experts." },
];

export function StoryTimeline() {
  return (
    <section className="relative overflow-hidden bg-charcoal/50 py-20 lg:py-28" aria-labelledby="story-title">
      <div className="pointer-events-none absolute -left-40 top-0 h-[40rem] w-[40rem] bg-[radial-gradient(circle,rgba(200,162,124,0.12),transparent_65%)]" />
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            id="story-title"
            eyebrow="Our story"
            title={
              <>
                Born in Karachi, <em className="text-gold-gradient">made for you</em>
              </>
            }
            intro="From a single bridal kit to a beauty house and academy: every Yaswa formula is tested on real skin, in real heat, by real artists."
            className="!mb-8"
          />
          <Link href="/about" className="btn btn-outline" data-reveal>
            Read our story
          </Link>
        </div>

        <ol className="relative lg:col-span-6 lg:col-start-7">
          <span className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-white/10" aria-hidden />
          <DrawLine className="absolute bottom-0 left-[1.15rem] top-0 w-px" />
          {milestones.map((m) => (
            <li key={m.year} className="relative pb-12 pl-16 last:pb-0" data-reveal>
              <span className="absolute left-0 top-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-gold/50 bg-ink">
                <span className="h-2 w-2 rounded-full bg-gold" />
              </span>
              <p className="font-display text-4xl italic text-gold-gradient">{m.year}</p>
              <h3 className="mt-2 font-display text-2xl">{m.title}</h3>
              <p className="mt-2 max-w-md text-ivory/65">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
