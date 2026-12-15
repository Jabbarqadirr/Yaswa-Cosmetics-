import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { siteConfig } from "@/config/site";
import { getCategories, getProducts } from "@/lib/catalog";
import { JsonLd, localBusinessJsonLd, organizationJsonLd } from "@/lib/jsonld";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";
import type { SearchItem } from "@/components/layout/SearchOverlay";
import { Overlays } from "@/components/layout/Overlays";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { RevealManager } from "@/components/motion/RevealManager";
import { Preloader } from "@/components/motion/Preloader";
import { Cursor } from "@/components/motion/Cursor";
import { PageTransition } from "@/components/motion/PageTransition";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  // Variable font: one file per style covers every weight.
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Yaswa Cosmetics",
    "makeup Karachi",
    "eyeshadow palette Pakistan",
    "highlighter palette",
    "mousse base",
    "loose powder",
    "wet cake",
    "beauty courses Karachi",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: "/images/hero/hero-1.webp", width: 1920, height: 1080, alt: siteConfig.name }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint:
 * - `js-motion` enables hidden-until-revealed styles only when JS runs and motion is allowed.
 * - `no-preloader` skips the intro on repeat page loads within the session.
 */
const bootScript = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('js-motion');if(sessionStorage.getItem('yaswa-loaded'))d.classList.add('no-preloader')}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const catName = new Map(categories.map((c) => [c.slug, c.name]));
  const searchIndex: SearchItem[] = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    categoryName: catName.get(p.category) ?? "",
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    image: p.images[0],
    keywords: [p.name, p.category, catName.get(p.category), ...p.tags].join(" ").toLowerCase(),
  }));

  return (
    <html lang="en-PK" className={`${playfair.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <style>{`html.no-preloader #preloader{display:none}`}</style>
        <noscript>
          <style>{`#preloader{display:none}`}</style>
        </noscript>
      </head>
      <body>
        <Preloader />
        <SmoothScroll />
        <RevealManager />
        <PageTransition />
        <Cursor />

        <TopBar />
        <Header categories={categories} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />

        <MobileBottomNav />
        <WhatsAppButton />
        <Overlays categories={categories} searchIndex={searchIndex} />

        <JsonLd data={[organizationJsonLd(), localBusinessJsonLd()]} />
      </body>
    </html>
  );
}
