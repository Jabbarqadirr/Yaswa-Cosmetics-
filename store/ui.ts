"use client";

import { create } from "zustand";

type Panel = "cart" | "menu" | "search" | null;

interface UIState {
  panel: Panel;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
  toggle: (panel: Exclude<Panel, null>) => void;
  /** Slug of the product shown in the quick-view drawer. */
  quickView: string | null;
  setQuickView: (slug: string | null) => void;
  /** Bumped whenever an item is added, so the cart icon can pulse. */
  cartPulse: number;
  pulseCart: () => void;
}

export const useUI = create<UIState>((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
  toggle: (panel) => set((s) => ({ panel: s.panel === panel ? null : panel })),
  quickView: null,
  setQuickView: (quickView) => set({ quickView }),
  cartPulse: 0,
  pulseCart: () => set((s) => ({ cartPulse: s.cartPulse + 1 })),
}));
