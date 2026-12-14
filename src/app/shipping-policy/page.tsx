import type { Metadata } from "next";
import Link from "next/link";
import { Clock, HelpCircle, PackageCheck, Truck } from "lucide-react";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description:
    "Learn about drcleanx shipping rates, free delivery above ₹499, delivery timelines, leak-proof packaging, and order tracking across West Bengal and India.",
  alternates: {
    canonical: "https://drcleanx.com/shipping-policy",
  },
};

const shippingHighlights = [
  {
    icon: Truck,
    title: "Free Delivery Above ₹499",
    desc: "All orders of ₹499 or more qualify for free delivery across West Bengal.",
  },
  {
    icon: Clock,
    title: "2–4 Days Transit",
    desc: "Orders within Kolkata, Hooghly, and South Bengal are typically delivered within 2 to 4 working days.",
  },
  {
    icon: PackageCheck,
    title: "Leak-Proof Packaging",
    desc: "Every liquid detergent, floor cleaner, and spray bottle is sealed with protective transit wrapping.",
  },
];

export default function ShippingPolicyPage() {
  return (
    <>
      <StorefrontHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 md:py-16">
        <header className="mb-10 text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0c8e98]">Delivery &amp; Logistics</p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#102b43] sm:text-4xl">
            Shipping &amp; Delivery Policy
          </h1>
          <p className="mt-3 text-sm text-[#536d7d]">
            Clear, dependable delivery for household care essentials dispatched from our Tarakeswar hub.
          </p>
        </header>

        <div className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {shippingHighlights.map(({ icon: Icon, title, desc }) => (
            <div
              className="flex flex-col items-start rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-5 shadow-xs"
              key={title}
            >
              <span className="mb-3 grid size-10 place-items-center rounded-xl bg-[#0c8e98]/12 text-[#0c8e98]">
                <Icon aria-hidden="true" size={20} />
              </span>
              <h3 className="text-base font-bold text-[#102b43]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#536d7d]">{desc}</p>
            </div>
          ))}
        </div>

        <article className="space-y-8 text-sm leading-relaxed text-[#536d7d]">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">1. Shipping Rates &amp; Free Delivery Threshold</h2>
            <p>
              We believe in transparent pricing with no surprise charges at checkout.
            </p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>
                <strong>Orders ₹499 and above:</strong> FREE standard shipping to all serviceable PIN codes in West Bengal.
              </li>
              <li>
                <strong>Orders below ₹499:</strong> Flat nominal shipping fee of <strong>₹49</strong> per order.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">2. Dispatch Timelines &amp; Delivery Estimates</h2>
            <p>
              All orders are processed and packed from our fulfillment facility located at{" "}
              <strong>Tarakeswar, Hooghly, West Bengal, 712410</strong>.
            </p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>
                <strong>Order Processing:</strong> Dispatched within 24 to 48 hours of confirmation (excluding Sundays and national holidays).
              </li>
              <li>
                <strong>Kolkata, Howrah, Hooghly &amp; South Bengal:</strong> 2 to 4 business days.
              </li>
              <li>
                <strong>North Bengal &amp; Other Districts:</strong> 3 to 6 business days.
              </li>
              <li>
                <strong>Rest of India:</strong> 4 to 7 business days depending on destination logistics.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">3. Packaging &amp; Leak Protection Guarantee</h2>
            <p>
              Household cleaning products, especially liquids, demand rigorous packaging. Every bottle of Dr Cleanx
              Floor Cleaner, Glass Cleaner, or Descaler is inspected before packing:
            </p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>Tightened safety caps with leak-resistant shrink seals.</li>
              <li>Heavy-duty corrugated outer shipping boxes tested for drop and transit stress.</li>
              <li>Internal protective air cushioning for multi-bottle bundles.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">4. Tracking Your Order</h2>
            <p>
              As soon as your shipment is picked up by our courier partner, you will receive an SMS and WhatsApp
              notification with the direct tracking link and AWB consignment number.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                className="inline-flex items-center gap-2 rounded-xl bg-[#0c8e98] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#09757d]"
                href="https://wa.me/917865913249"
                rel="noopener noreferrer"
                target="_blank"
              >
                Track via WhatsApp (+91 7865913249)
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-xs font-bold text-[#102b43] transition hover:bg-slate-100"
                href="tel:+913212458807"
              >
                Call Support (+91 3212458807)
              </a>
            </div>
          </section>
        </article>

        <div className="mt-12 rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-6 text-center sm:text-left">
          <h3 className="flex items-center justify-center gap-2 text-base font-bold text-[#102b43] sm:justify-start">
            <HelpCircle size={18} className="text-[#0c8e98]" /> Need to modify or cancel an order?
          </h3>
          <p className="mt-1 text-xs text-[#536d7d]">
            Contact us within 2 hours of placing your order at{" "}
            <a className="font-semibold text-[#0759c7]" href="mailto:info@drcleanx.com">
              info@drcleanx.com
            </a>{" "}
            or message on WhatsApp to update your delivery address before dispatch.
          </p>
          <div className="mt-4 border-t border-[#e2eaf2] pt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#0759c7]">
            <Link href="/terms" className="hover:underline">Terms &amp; Conditions &rarr;</Link>
            <Link href="/refund-policy" className="hover:underline">Refund Policy &rarr;</Link>
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy &rarr;</Link>
            <Link href="/contact" className="hover:underline">Contact Customer Care &rarr;</Link>
          </div>
        </div>
      </main>
      <NewsletterFooter />
    </>
  );
}
