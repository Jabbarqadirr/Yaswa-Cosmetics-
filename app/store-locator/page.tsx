import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/PageHero";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { StoreInfo } from "@/components/contact/StoreInfo";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Store Locator",
  description: "Find the Yaswa Cosmetics flagship store on Khayaban-e-Bahria, DHA Karachi. Opening hours, directions and services.",
  alternates: { canonical: "/store-locator" },
};

const services = [
  { icon: "sparkle" as const, title: "Shade matching", text: "Find your perfect base and palette with a Yaswa artist." },
  { icon: "store" as const, title: "Try-on bar", text: "Test every palette, powder and highlighter before you buy." },
  { icon: "user" as const, title: "Makeup appointments", text: "Party and bridal makeup by appointment." },
  { icon: "chat" as const, title: "Academy visits", text: "Tour the studio classroom and meet our trainers." },
];

export default function StoreLocatorPage() {
  const { store } = siteConfig;
  return (
    <>
      <PageHero
        title="Visit our store"
        eyebrow="Store locator"
        intro="Step into the world of Yaswa: try every shade, meet our artists and get expert advice in person."
        crumbs={[{ name: "Store Locator", href: "/store-locator" }]}
      />
      <div className="container-x grid gap-10 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MapEmbed className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]" />
        </div>
        <div className="lg:col-span-5">
          <div className="mb-6" data-reveal>
            <p className="eyebrow">Flagship</p>
            <h2 className="mt-3 font-display text-3xl">{store.name}</h2>
            <p className="mt-2 text-ivory/70">
              {store.street}, {store.area}, {store.city}, {store.region}
            </p>
          </div>
          <StoreInfo />
        </div>
      </div>

      <section className="container-x pb-24" aria-labelledby="services-title">
        <h2 id="services-title" className="h-section mb-12 text-center" data-reveal>
          In-store <em className="text-gold-gradient">experiences</em>
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.title} className="rounded-3xl border border-white/10 p-7 transition-colors hover:border-gold/40" data-reveal>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                <Icon name={s.icon} size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-ivory/65">{s.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 rounded-3xl border border-gold/20 bg-gold/[0.05] p-8 text-center" data-reveal>
          <p className="font-display text-2xl">More cities coming soon</p>
          <p className="mx-auto mt-3 max-w-lg text-ivory/70">
            Outside Karachi? We deliver across Pakistan with cash on delivery, and our team can help you choose shades on WhatsApp.
          </p>
          <Link href="/shop" className="btn btn-gold mt-6">
            Shop online
          </Link>
        </div>
      </section>
    </>
  );
}
