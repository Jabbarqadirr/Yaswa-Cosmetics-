import { siteConfig } from "@/config/site";

/** Single source of truth for order totals (used by the cart UI and the order API). */
export function computeTotals(subtotal: number, hasItems: boolean) {
  const qualifies = subtotal >= siteConfig.freeShippingThreshold;
  const discount = qualifies ? Math.round(subtotal * 0.1) : 0;
  const shipping = !hasItems || qualifies ? 0 : siteConfig.flatShipping;
  return {
    subtotal,
    discount,
    shipping,
    total: subtotal - discount + shipping,
    qualifies,
    remainingForFree: Math.max(0, siteConfig.freeShippingThreshold - subtotal),
  };
}

export const PK_CITIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Hyderabad",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Sukkur",
  "Other",
] as const;

/** Normalises Pakistani mobile numbers to 03XXXXXXXXX; returns null if invalid. */
export function normalisePkPhone(input: string): string | null {
  const digits = input.replace(/[\s\-()]/g, "");
  const m = digits.match(/^(?:\+?92|0)?(3\d{9})$/);
  return m ? `0${m[1]}` : null;
}
