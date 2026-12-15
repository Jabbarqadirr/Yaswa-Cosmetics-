"use client";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  label = "item",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
}) {
  const btn = cn(
    "flex items-center justify-center text-ivory transition-colors hover:text-gold disabled:opacity-30",
    size === "sm" ? "h-8 w-8" : "h-12 w-12",
  );
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-white/15",
        size === "sm" ? "h-8" : "h-12",
      )}
    >
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
      >
        <Icon name="minus" size={size === "sm" ? 14 : 16} />
      </button>
      <span className={cn("text-center tabular-nums", size === "sm" ? "w-6 text-sm" : "w-8")} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase quantity of ${label}`}
      >
        <Icon name="plus" size={size === "sm" ? 14 : 16} />
      </button>
    </div>
  );
}
