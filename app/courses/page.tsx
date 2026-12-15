import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getProductsByCategory } from "@/lib/catalog";
import { JsonLd } from "@/lib/jsonld";
import { PageHero } from "@/components/layout/PageHero";
import { CourseCard } from "@/components/home/CourseCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { Parallax } from "@/components/motion/Parallax";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Beauty and Hair Courses",
  description:
    "Professional makeup artistry, bridal masterclass and hair styling courses at the Yaswa Academy, DHA Karachi. Small batches, live models and certification.",
  alternates: { canonical: "/courses" },
};

const why = [
  { icon: "user" as const, title: "Small batches", text: "A maximum of 12 students so every artist gets one-to-one guidance." },
  { icon: "sparkle" as const, title: "Live models", text: "Practise on real faces and real hair, not just practice heads." },
  { icon: "shield" as const, title: "Certification", text: "Graduate with a Yaswa Academy certificate for your portfolio." },
  { icon: "store" as const, title: "Pro kit discounts", text: "Students get 20% off Yaswa products while they study." },
];

const curriculum = [
  "Skin prep and colour theory for South Asian undertones",
  "Flawless base: mousse, wet cake and long-wear techniques",
  "Eye artistry: blending, cut crease, smoky and glitter",
  "Bridal, walima and party looks that last in the heat",
  "Hair prep, blow-dries, curls and occasion updos",
  "Building your kit, pricing your services and social media",
];

const faqs = [
  { q: "Do I need any experience?", a: "No. Our Professional Makeup Artistry and Hair Styling courses start from the basics. Masterclasses are designed for working artists." },
  { q: "Is a kit included?", a: "Each course includes a starter kit or practice products. You'll receive the full list on WhatsApp when your seat is confirmed." },
  { q: "How do I pay?", a: "Reserve your seat online with cash on delivery, or pay at the studio. We'll confirm your batch on WhatsApp within 24 hours." },
  { q: "Can I pay in instalments?", a: "Yes, the six-week course can be paid in two instalments. Ask our team when you reserve." },
  { q: "Where are classes held?", a: `In our studio at ${siteConfig.store.street}, ${siteConfig.store.area}, ${siteConfig.store.city}. Online workshops are held live on Zoom.` },
];

export default async function CoursesPage() {
  const courses = await getProductsByCategory("courses");
  return (
    <>
      <PageHero
        title="Yaswa Academy"
        eyebrow="Beauty and hair courses"
        intro="Learn professional makeup and hair from working artists in our Karachi studio. Small batches, real models, real results."
        crumbs={[{ name: "Courses", href: "/courses" }]}
        image="/images/banners/courses.webp"
      />

      <section className="container-x pb-20" aria-labelledby="courses-title">
        <SectionHeading
          id="courses-title"
          eyebrow="Now enrolling"
          title={
            <>
              Choose your <em className="text-gold-gradient">course</em>
            </>
          }
        />
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {courses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      <section className="border-y border-gold/15 bg-charcoal/50 py-20" aria-labelledby="why-academy">
        <div className="container-x">
          <SectionHeading
            id="why-academy"
            eyebrow="Why the Yaswa Academy"
            title={
              <>
                Learn like a <em className="text-gold-gradient">professional</em>
              </>
            }
            align="center"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <li key={w.title} className="rounded-3xl border border-white/10 bg-ink/50 p-7 text-center" data-reveal>
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon name={w.icon} size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl">{w.title}</h3>
                <p className="mt-2 text-sm text-ivory/65">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28" aria-labelledby="learn-title">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-gold/15" data-reveal="clip">
          <Parallax amount={14} className="absolute -inset-y-[10%] inset-x-0">
            <Image src="/images/banners/shop-the-look.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
          </Parallax>
        </div>
        <div>
          <p className="eyebrow" data-reveal>
            Curriculum
          </p>
          <h2 id="learn-title" className="h-section mt-4" data-reveal>
            What you&apos;ll <em className="text-gold-gradient">learn</em>
          </h2>
          <ol className="mt-10 space-y-5">
            {curriculum.map((c, i) => (
              <li key={c} className="flex gap-5 border-b border-white/10 pb-5" data-reveal>
                <span className="font-display text-2xl italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="pt-1.5 text-ivory/85">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x grid gap-14 pb-24 lg:grid-cols-2" aria-label="Questions and enquiries">
        <div>
          <h2 className="h-section" data-reveal>
            Frequently <em className="text-gold-gradient">asked</em>
          </h2>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5" data-reveal>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Icon name="plus" size={18} className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-ivory/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-gold/20 bg-charcoal/50 p-8 sm:p-10" data-reveal>
          <h2 className="font-display text-3xl">Enquire about a batch</h2>
          <p className="mt-2 text-sm text-ivory/65">Tell us which course interests you and we&apos;ll share dates, fees and kit details.</p>
          <div className="mt-8">
            <ContactForm
              subjects={["Course enquiry", ...courses.map((c) => c.name)]}
              defaultSubject="Course enquiry"
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: courses.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Course",
                name: c.name,
                description: c.shortDescription,
                url: `${siteConfig.url}/product/${c.slug}`,
                provider: { "@id": `${siteConfig.url}/#organization` },
              },
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
    </>
  );
}
