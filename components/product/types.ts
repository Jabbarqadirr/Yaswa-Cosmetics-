import type { Product } from "@/data/types";

/** The slice of a product that cards and carousels need (keeps client payloads small). */
export type CardProduct = Pick<
  Product,
  "id" | "slug" | "name" | "price" | "compareAtPrice" | "images" | "rating" | "reviewCount" | "badges" | "options" | "stock" | "course"
> & { categoryName: string };

export function toCard(p: Product, categoryName: string): CardProduct {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    images: p.images,
    rating: p.rating,
    reviewCount: p.reviewCount,
    badges: p.badges,
    options: p.options,
    stock: p.stock,
    course: p.course,
    categoryName,
  };
}
