import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, CategorySlug, Product } from "@/data/types";

/**
 * Data-access layer. Every page reads the catalogue through these async
 * functions, so swapping local files for the Shopify Storefront API or a
 * headless CMS only means re-implementing this file.
 */

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  return categories.find((c) => c.slug === slug);
}

export async function getSubcategories(parent: CategorySlug): Promise<Category[]> {
  return categories.filter((c) => c.parent === parent);
}

/** Top-level categories (no parent). */
export async function getRootCategories(): Promise<Category[]> {
  return categories.filter((c) => !c.parent);
}

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

/** Products in a category, including all of its sub-categories. */
export async function getProductsByCategory(slug: string): Promise<Product[]> {
  const childSlugs = categories.filter((c) => c.parent === slug).map((c) => c.slug);
  const set = new Set<string>([slug, ...childSlugs]);
  return products.filter((p) => set.has(p.category));
}

export async function getProductsByCategories(slugs: string[]): Promise<Product[]> {
  const set = new Set(slugs);
  return products.filter((p) => set.has(p.category));
}

export async function getRelatedProducts(product: Product, limit = 8): Promise<Product[]> {
  const parent = categories.find((c) => c.slug === product.category)?.parent;
  const siblings = parent
    ? categories.filter((c) => c.parent === parent).map((c) => c.slug)
    : [product.category];
  const pool = products.filter((p) => p.id !== product.id && siblings.includes(p.category));
  // Same category first, then siblings.
  pool.sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category));
  return pool.slice(0, limit);
}

export async function getBestsellers(limit = 8): Promise<Product[]> {
  return products.filter((p) => p.badges?.includes("bestseller")).slice(0, limit);
}

export async function searchProducts(query: string, limit = 8): Promise<Product[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products
    .filter((p) => [p.name, p.shortDescription, p.category, ...p.tags].join(" ").toLowerCase().includes(q))
    .slice(0, limit);
}
