export interface Testimonial {
  name: string;
  city: string;
  rating: number;
  text: string;
  product: string;
  /** Square portrait, shown as a round avatar. */
  image: string;
}

export const testimonials: Testimonial[] = [
  { name: "Ayesha K.", city: "Karachi", rating: 5, product: "Golden Hour Palette", image: "/images/testimonials/t-1.webp", text: "The pigment is unreal. One swipe and the gold just melts onto the lid. My go-to for every wedding this season." },
  { name: "Mahnoor S.", city: "Lahore", rating: 5, product: "Silk Veil Mousse Base", image: "/images/testimonials/t-2.webp", text: "Finally a base that matches my undertone and survives the heat. Feels like nothing on the skin." },
  { name: "Fatima R.", city: "Islamabad", rating: 5, product: "Makeup Artistry Course", image: "/images/testimonials/t-3.webp", text: "The course changed my career. Small batches, real models and teachers who actually care about technique." },
  { name: "Hira A.", city: "Karachi", rating: 4, product: "Velvet Set Loose Powder", image: "/images/testimonials/t-4.webp", text: "Zero flashback in photos and my makeup stays put all evening. Delivery to DHA was next day." },
  { name: "Sana M.", city: "Hyderabad", rating: 5, product: "Champagne Glow Highlighter", image: "/images/testimonials/t-5.webp", text: "That glow! It looks expensive and it is so finely milled. Packaging feels luxurious too." },
  { name: "Zainab T.", city: "Faisalabad", rating: 5, product: "Argan Gold Hair Elixir", image: "/images/testimonials/t-6.webp", text: "Frizz gone in a week. A couple of drops and my hair looks salon-done. Lovely subtle scent." },
  { name: "Iqra N.", city: "Karachi", rating: 5, product: "Saffron Radiance Serum", image: "/images/testimonials/t-7.webp", text: "My skin looks brighter and more even. Visited the DHA store and the team helped me build a full routine." },
];
