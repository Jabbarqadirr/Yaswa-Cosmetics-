import type { Metadata } from "next";
import { getWhatsAppNumber } from "@/config/site";
import { PageHero } from "@/components/layout/PageHero";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <PageHero title="Your Bag" crumbs={[{ name: "Bag", href: "/cart" }]} />
      <div className="container-x pb-24">
        <CartView whatsappNumber={getWhatsAppNumber()} />
      </div>
    </>
  );
}
