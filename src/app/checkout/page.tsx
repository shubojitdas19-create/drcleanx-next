import type { Metadata } from "next";
import { CheckoutPage } from "@/components/checkout-page";
import "@/app/cart-checkout.css";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your drcleanx order checkout.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CheckoutPage />;
}
