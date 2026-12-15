import { cn } from "@/lib/utils";

/** Five-star rating with fractional fill, drawn with one CSS mask (3 nodes, not 20 SVGs). */
export function Stars({ rating, size = 14, className }: { rating: number; size?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span
      className={cn("stars", className)}
      style={{ "--star": `${size}px` } as React.CSSProperties}
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      <span className="stars-fill" style={{ width: `${pct}%` }} />
    </span>
  );
}
