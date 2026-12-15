import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <PageHero title="Checkout" eyebrow="Cash on delivery" crumbs={[{ name: "Bag", href: "/cart" }, { name: "Checkout", href: "/checkout" }]} />
      <div className="container-x pb-24">
        <CheckoutForm />
      </div>
    </>
  );
}
