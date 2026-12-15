/**
 * Catalogue types. Field names deliberately mirror the Shopify Storefront API
 * (handle ~ slug, compareAtPrice ~ price when on sale, variants with options)
 * so a later swap only touches lib/catalog.ts.
 */

export type CategorySlug =
  | "color-cosmetics"
  | "eyeshadow-palettes"
  | "highlighter-palettes"
  | "mousse-base"
  | "loose-powder"
  | "wet-cake"
  | "skin-shiner"
  | "cake-liner-palettes"
  | "skincare"
  | "hair-products"
  | "courses";

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Parent category slug for sub-categories. */
  parent?: CategorySlug;
  description: string;
  image: string;
  /** Short line used on tiles and in the mega menu. */
  blurb: string;
}

export interface ProductOption {
  name: string; // e.g. "Shade", "Size"
  values: string[];
}

export interface CourseInfo {
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  mode: "In studio" | "Online" | "Hybrid";
  sessions: number;
  startDate: string; // ISO date
  certificate: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  /** Price in PKR (the selling price). */
  price: number;
  /** Original price in PKR when on sale. */
  compareAtPrice?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  howToUse: string;
  ingredients: string;
  options?: ProductOption[];
  badges?: ("new" | "bestseller" | "limited")[];
  stock: number;
  tags: string[];
  /** Skin types this product is recommended for (used by shop filters). */
  skinTypes?: ("All" | "Dry" | "Oily" | "Combination" | "Sensitive")[];
  /** Finish (used by shop filters). */
  finish?: "Matte" | "Shimmer" | "Satin" | "Dewy" | "Metallic";
  course?: CourseInfo;
  createdAt: string; // ISO date
}
