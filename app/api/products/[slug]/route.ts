import { NextResponse } from "next/server";
import { getCategory, getProduct, getProducts } from "@/lib/catalog";

/** Static JSON per product, used by the quick-view drawer. */
export const dynamic = "force-static";

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const category = await getCategory(product.category);
  return NextResponse.json({ ...product, categoryName: category?.name ?? "" });
}
