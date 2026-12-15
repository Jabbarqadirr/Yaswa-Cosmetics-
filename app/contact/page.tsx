import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { StoreInfo } from "@/components/contact/StoreInfo";
import { UspStrip } from "@/components/home/UspStrip";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Yaswa Cosmetics. Visit our store on Khayaban-e-Bahria, DHA Karachi, call, email or chat on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's talk beauty"
        eyebrow="Contact us"
        intro="Shade advice, order help or course enquiries: our team usually replies within a few hours."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <div className="container-x grid gap-14 pb-20 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="form-title">
          <h2 id="form-title" className="h-section" data-reveal>
            Send us a <em className="text-gold-gradient">message</em>
          </h2>
          <div className="mt-10" data-reveal>
            <ContactForm subjects={["General enquiry", "Order support", "Shade advice", "Course enquiry", "Wholesale and collaborations"]} />
          </div>
        </section>
        <aside className="lg:col-span-5" aria-label="Contact details">
          <StoreInfo />
        </aside>
      </div>
      <div className="container-x pb-20">
        <MapEmbed className="aspect-[16/9] sm:aspect-[21/9]" />
      </div>
      <UspStrip />
    </>
  );
}
