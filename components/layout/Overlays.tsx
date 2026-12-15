"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Category } from "@/data/types";
import { useUI } from "@/store/ui";
import type { SearchItem } from "./SearchOverlay";

const loadCart = () => import("@/components/cart/MiniCart");
const loadQuickView = () => import("@/components/product/QuickView");
const loadMenu = () => import("./MobileMenu");
const loadSearch = () => import("./SearchOverlay");

const MiniCart = dynamic(() => loadCart().then((m) => m.MiniCart), { ssr: false });
const QuickView = dynamic(() => loadQuickView().then((m) => m.QuickView), { ssr: false });
const MobileMenu = dynamic(() => loadMenu().then((m) => m.MobileMenu), { ssr: false });
const SearchOverlay = dynamic(() => loadSearch().then((m) => m.SearchOverlay), { ssr: false });

type Key = "cart" | "menu" | "search" | "quick";

/**
 * Drawers and overlays are not needed for the first paint, so each one is
 * mounted the first time it is asked for. Their code is fetched in the
 * background once the page is idle, so opening still feels instant.
 */
export function Overlays({ categories, searchIndex }: { categories: Category[]; searchIndex: SearchItem[] }) {
  const panel = useUI((s) => s.panel);
  const quick = useUI((s) => s.quickView);
  const [seen, setSeen] = useState<Record<Key, boolean>>({ cart: false, menu: false, search: false, quick: false });

  const want: Key | null = quick ? "quick" : panel;
  if (want && !seen[want]) setSeen((s) => ({ ...s, [want]: true }));

  useEffect(() => {
    const warm = () => {
      loadCart();
      loadQuickView();
      loadMenu();
      loadSearch();
    };
    const t = window.setTimeout(warm, 4000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      {seen.cart && <MiniCart />}
      {seen.quick && <QuickView />}
      {seen.menu && <MobileMenu categories={categories} />}
      {seen.search && <SearchOverlay index={searchIndex} />}
    </>
  );
}
