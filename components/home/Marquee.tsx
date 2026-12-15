import { Icon } from "@/components/ui/Icon";

const ITEMS = [
  "10% off orders over Rs. 5,000",
  "Free shipping nationwide",
  "Cash on delivery",
  "New: Noir Velvet palette",
  "Courses now enrolling",
  "Visit us in DHA Karachi",
];

/** Infinite offers marquee (pure CSS; pauses on hover; stops for reduced motion). */
export function Marquee({ reverse = false }: { reverse?: boolean }) {
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden>
      {ITEMS.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-2xl italic text-ink sm:text-3xl">{t}</span>
          <Icon name="sparkle" size={18} className="text-ink/60" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Current offers" className="overflow-hidden bg-gold py-5">
      <p className="sr-only">{ITEMS.join(". ")}</p>
      <div
        className="animate-marquee flex w-max"
        style={{ ["--marquee-duration" as string]: "45s", animationDirection: reverse ? "reverse" : "normal" }}
      >
        {row}
        {row}
      </div>
    </section>
  );
}
