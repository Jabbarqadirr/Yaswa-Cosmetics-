import "server-only";
import type { Product } from "@/data/types";
import { getCategories } from "@/lib/catalog";
import { toCard } from "@/components/product/types";
import type { ShopItem } from "@/components/shop/ShopView";

export async function toShopItems(products: Product[]): Promise<{ items: ShopItem[]; categoryNames: Record<string, string> }> {
  const cats = await getCategories();
  const categoryNames = Object.fromEntries(cats.map((c) => [c.slug, c.name]));
  const items = products.map((p) => ({
    ...toCard(p, categoryNames[p.category] ?? ""),
    category: p.category,
    finish: p.finish,
    skinTypes: p.skinTypes,
    createdAt: p.createdAt,
    tags: p.tags,
  }));
  return { items, categoryNames };
}
