import { siteConfig } from "@/config/site";

const abs = (path: string) => new URL(path, siteConfig.url).toString();

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    logo: abs("/logo.png"),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    sameAs: siteConfig.socials.map((s) => s.href),
  };
}

export function localBusinessJsonLd() {
  const { store, contact } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "BeautySupplyStore",
    "@id": abs("/#store"),
    name: store.name,
    parentOrganization: { "@id": abs("/#organization") },
    image: abs("/logo.png"),
    url: siteConfig.url,
    telephone: contact.phone,
    email: contact.email,
    priceRange: "Rs. 1,250 to Rs. 55,000",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash",
    address: {
      "@type": "PostalAddress",
      streetAddress: store.street,
      addressLocality: `${store.area}, ${store.city}`,
      addressRegion: store.region,
      postalCode: store.postalCode,
      addressCountry: store.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: store.geo.lat, longitude: store.geo.lng },
    hasMap: store.mapLink,
    openingHoursSpecification: contact.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.href),
    })),
  };
}

/** Renders JSON-LD safely (escapes "<" to prevent script injection). */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
