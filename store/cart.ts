"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { computeTotals } from "@/lib/pricing";

export interface CartItem {
  /** Unique line key: product id plus selected options. */
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  options?: Record<string, string>;
  maxQuantity?: number;
}

export type AddInput = Omit<CartItem, "key" | "quantity"> & { quantity?: number };

interface CartState {
  items: CartItem[];
  add: (item: AddInput) => void;
  remove: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clear: () => void;
}

export const lineKey = (productId: string, options?: Record<string, string>) =>
  [productId, ...Object.entries(options ?? {}).sort().map(([k, v]) => `${k}:${v}`)].join("|");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: ({ quantity = 1, ...item }) =>
        set((state) => {
          const key = lineKey(item.productId, item.options);
          const existing = state.items.find((i) => i.key === key);
          const cap = item.maxQuantity ?? 99;
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === key ? { ...i, quantity: Math.min(cap, i.quantity + quantity) } : i,
              ),
            };
          }
          return { items: [...state.items, { ...item, key, quantity: Math.min(cap, quantity) }] };
        }),
      remove: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      setQuantity: (key, quantity) =>
        set((s) => ({
          items:
            quantity <= 0
              ? s.items.filter((i) => i.key !== key)
              : s.items.map((i) =>
                  i.key === key ? { ...i, quantity: Math.min(i.maxQuantity ?? 99, quantity) } : i,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "yaswa-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

/* ---------- Derived values ---------- */

export function cartCount(items: CartItem[]) {
  return items.reduce((n, i) => n + i.quantity, 0);
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

/**
 * Totals for display. The order API recomputes these on the server from the
 * catalogue, so client values are never trusted for the actual order.
 */
export function cartTotals(items: CartItem[]) {
  return computeTotals(cartSubtotal(items), items.length > 0);
}
