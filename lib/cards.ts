import "server-only";
import type { Product } from "@/data/types";
import { getCategories } from "@/lib/catalog";
import { toCard, type CardProduct } from "@/components/product/types";

/** Converts products to lightweight card props with category names resolved. */
export async function toCards(products: Product[]): Promise<CardProduct[]> {
  const cats = await getCategories();
  const names = new Map(cats.map((c) => [c.slug, c.name]));
  return products.map((p) => toCard(p, names.get(p.category) ?? ""));
}
