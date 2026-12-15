import { cn, discountPercent, formatPrice } from "@/lib/utils";

export function Price({
  price,
  compareAtPrice,
  className,
  size = "md",
}: {
  price: number;
  compareAtPrice?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const off = discountPercent(price, compareAtPrice);
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2.5", className)}>
      <span
        className={cn(
          "text-gold",
          size === "lg" ? "font-display text-3xl" : size === "sm" ? "text-sm" : "text-[0.95rem]",
        )}
      >
        {formatPrice(price)}
      </span>
      {off && (
        <>
          <s className={cn("text-mute", size === "lg" ? "text-lg" : "text-xs")}>
            <span className="sr-only">Was </span>
            {formatPrice(compareAtPrice!)}
          </s>
          {size === "lg" && <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs text-gold">Save {off}%</span>}
        </>
      )}
    </span>
  );
}
