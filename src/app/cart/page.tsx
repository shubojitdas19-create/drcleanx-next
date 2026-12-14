import type { Metadata } from "next";
import { CartPage } from "@/components/cart-page";
import "@/app/cart-checkout.css";

export const metadata: Metadata = {
  title: "Your Shopping Bag",
  description: "Review your drcleanx shopping bag before checkout.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CartPage />;
}
