/**
 * Sample reviews for the demo. Replace with a reviews provider (e.g. Judge.me,
 * or your own API) via lib/catalog.ts when going live.
 */
export interface Review {
  name: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  text: string;
}

const POOL: Omit<Review, "date">[] = [
  { name: "Ayesha K.", city: "Karachi", rating: 5, title: "Absolutely stunning", text: "Beautiful quality and it lasted through an entire wedding evening. Will be buying again." },
  { name: "Mahnoor S.", city: "Lahore", rating: 5, title: "Worth every rupee", text: "Feels luxurious, the packaging is gorgeous and delivery was quick. My new favourite." },
  { name: "Hira A.", city: "Karachi", rating: 4, title: "Lovely, small learning curve", text: "Took me two tries to get the technique right but now I love the result. Very pigmented." },
  { name: "Sana M.", city: "Hyderabad", rating: 5, title: "Perfect for my skin tone", text: "Finally something made for our undertones. The team helped me choose on WhatsApp." },
  { name: "Rabia F.", city: "Islamabad", rating: 5, title: "Gift-worthy", text: "Bought it as a gift and ended up ordering one for myself. Elegant and long lasting." },
  { name: "Zainab T.", city: "Multan", rating: 4, title: "Great value", text: "Compared to imported brands this is amazing value. Cash on delivery made it easy." },
];

export function sampleReviews(seed: string, count = 3): Review[] {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: count }, (_, i) => {
    const r = POOL[(h + i * 7) % POOL.length];
    const d = new Date(2026, 10, 28);
    d.setDate(d.getDate() - ((h >> (i + 1)) % 40) - i * 9);
    return { ...r, date: d.toISOString().slice(0, 10) };
  });
}
