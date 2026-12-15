"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { flyToCart } from "@/lib/flyToCart";
import { cn } from "@/lib/utils";
import { useCart, type AddInput } from "@/store/cart";
import { useUI } from "@/store/ui";
import { Icon } from "@/components/ui/Icon";

type State = "idle" | "adding" | "added";

/**
 * Add-to-bag button that morphs: label → spinner ring → check mark,
 * while a copy of the product image flies into the header bag.
 */
export function AddToCartButton({
  item,
  imageRef,
  label = "Add to bag",
  className,
  variant = "gold",
  openCartAfter = false,
  disabled,
  compact = false,
}: {
  item: AddInput;
  imageRef?: RefObject<HTMLElement | null>;
  label?: string;
  className?: string;
  variant?: "gold" | "outline" | "dark";
  openCartAfter?: boolean;
  disabled?: boolean;
  compact?: boolean;
}) {
  const add = useCart((s) => s.add);
  const pulseCart = useUI((s) => s.pulseCart);
  const open = useUI((s) => s.open);
  const [state, setState] = useState<State>("idle");
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function onClick() {
    if (state !== "idle") return;
    setState("adding");
    const flight = flyToCart(imageRef?.current ?? null);
    add(item);
    await flight;
    pulseCart();
    setState("added");
    if (openCartAfter) open("cart");
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-live="polite"
      className={cn(
        "btn transition-[width,background-color,color] disabled:cursor-not-allowed disabled:opacity-50",
        variant === "gold" && "btn-gold",
        variant === "outline" && "btn-outline",
        variant === "dark" && "btn-dark",
        compact && "px-5 py-3 text-[0.7rem]",
        state === "added" && "!bg-gold !text-ink",
        className,
      )}
    >
      <span className="relative flex items-center justify-center">
        <span
          className={cn(
            "flex items-center gap-2 transition-all duration-300",
            state === "idle" ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
          )}
        >
          <Icon name="bag" size={compact ? 15 : 17} />
          {label}
        </span>
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-300",
            state === "adding" ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
          aria-hidden
        >
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        </span>
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center gap-2 transition-all duration-500 ease-[var(--ease-luxe)]",
            state === "added" ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
          aria-hidden={state !== "added"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path
              d="m5 12.5 4.5 4.5L19 7"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 22,
                strokeDashoffset: state === "added" ? 0 : 22,
                transition: "stroke-dashoffset .5s .1s cubic-bezier(.22,1,.36,1)",
              }}
            />
          </svg>
          Added
        </span>
      </span>
    </button>
  );
}
