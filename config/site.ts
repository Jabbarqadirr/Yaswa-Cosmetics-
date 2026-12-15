/**
 * Editable site settings.
 * Everything a non-developer is likely to change lives here: top bar copy,
 * hero slides, contact details, socials, USPs and counters.
 */

export const siteConfig = {
  name: "Yaswa Cosmetics",
  tagline: "Unveil Your Beauty",
  description:
    "Luxury colour cosmetics, skincare, hair care and professional beauty courses from Karachi. Eyeshadow and highlighter palettes, mousse base, loose powder and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yaswacosmetics.vercel.app",
  locale: "en_PK",
  currency: "PKR",
  freeShippingThreshold: 5000,
  flatShipping: 250,

  topBar: {
    messages: [
      "10% Discount + Free Shipping on orders over Rs. 5,000",
      "Cash on Delivery across Pakistan",
      "Visit our store at Khayaban-e-Bahria, DHA Karachi",
    ],
  },

  contact: {
    phone: "+92 300 0000000",
    phoneHref: "tel:+923000000000",
    email: "hello@yaswacosmetics.com",
    // Digits only, international format. Overridden by the WHATSAPP_NUMBER env variable.
    whatsapp: "923000000000",
    hours: [
      {
        days: "Monday to Saturday",
        time: "12:00 pm to 10:00 pm",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "12:00",
        closes: "22:00",
      },
      { days: "Sunday", time: "3:00 pm to 9:00 pm", dayOfWeek: ["Sunday"], opens: "15:00", closes: "21:00" },
    ],
  },

  store: {
    name: "Yaswa Cosmetics Flagship Store",
    street: "Khayaban-e-Bahria",
    area: "DHA",
    city: "Karachi",
    region: "Sindh",
    postalCode: "75500",
    country: "PK",
    geo: { lat: 24.8045, lng: 67.0466 },
    mapEmbed:
      "https://www.google.com/maps?q=Khayaban-e-Bahria,+DHA,+Karachi&output=embed",
    mapLink: "https://maps.google.com/?q=Khayaban-e-Bahria+DHA+Karachi",
  },

  socials: [
    { name: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { name: "TikTok", href: "https://tiktok.com/", icon: "tiktok" },
    { name: "YouTube", href: "https://youtube.com/", icon: "youtube" },
  ] as const,

  /** Hero slides. Each has a 16:9 desktop crop and a 4:5 mobile crop. */
  heroSlides: [
    {
      title: "Unveil Your Beauty",
      text: "Richly pigmented palettes crafted for skin that glows from within.",
      cta: { label: "Shop Palettes", href: "/shop/eyeshadow-palettes" },
      image: "/images/hero/hero-1.webp",
      imageMobile: "/images/hero/hero-1-m.webp",
    },
    {
      title: "A Flawless Canvas",
      text: "Mousse base, loose powder and wet cake for a finish that lasts all day.",
      cta: { label: "Shop Base", href: "/shop/mousse-base" },
      image: "/images/hero/hero-2.webp",
      imageMobile: "/images/hero/hero-2-m.webp",
    },
    {
      title: "Learn the Art of Beauty",
      text: "Professional makeup and hair courses taught in our Karachi studio.",
      cta: { label: "View Courses", href: "/courses" },
      image: "/images/hero/hero-3.webp",
      imageMobile: "/images/hero/hero-3-m.webp",
    },
  ],

  usps: [
    { title: "Free Shipping", text: "On orders over Rs. 5,000", icon: "truck" },
    { title: "100% Authentic", text: "Quality-checked formulas", icon: "shield" },
    { title: "Cash on Delivery", text: "Pay when it arrives", icon: "cash" },
    { title: "Karachi Store", text: "Try before you buy", icon: "store" },
    { title: "Shade Experts", text: "Advice on WhatsApp", icon: "chat" },
  ] as const,

  counters: [
    { value: 25000, suffix: "+", label: "Happy Clients" },
    { value: 120, suffix: "+", label: "Products" },
    { value: 1500, suffix: "+", label: "Students Trained" },
    { value: 8, suffix: "", label: "Years of Beauty" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Server-side only: env override for the WhatsApp number. */
export function getWhatsAppNumber(): string {
  return (process.env.WHATSAPP_NUMBER || siteConfig.contact.whatsapp).replace(/\D/g, "");
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${getWhatsAppNumber()}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Main navigation. `mega: true` renders the image mega menu for that item. */
export const mainNav = [
  { label: "Shop", href: "/shop", mega: "shop" as const },
  { label: "Color Cosmetics", href: "/shop/color-cosmetics", mega: "color" as const },
  { label: "Skincare", href: "/shop/skincare" },
  { label: "Hair Products", href: "/shop/hair-products" },
  { label: "Courses", href: "/courses" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  shop: [
    { label: "Color Cosmetics", href: "/shop/color-cosmetics" },
    { label: "Eyeshadow Palettes", href: "/shop/eyeshadow-palettes" },
    { label: "Highlighter Palettes", href: "/shop/highlighter-palettes" },
    { label: "Skincare", href: "/shop/skincare" },
    { label: "Hair Products", href: "/shop/hair-products" },
    { label: "Beauty Courses", href: "/courses" },
  ],
  help: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Store Locator", href: "/store-locator" },
    { label: "Beauty Journal", href: "/blog" },
    { label: "Cart", href: "/cart" },
    { label: "Checkout", href: "/checkout" },
  ],
};
