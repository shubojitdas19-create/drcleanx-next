import type { Metadata } from "next";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const metadata: Metadata = {
  title: "Terms & Conditions | Dr Cleanx",
  description: "The terms that apply when you use the Dr Cleanx website and place orders.",
  alternates: {
    canonical: "https://drcleanx.com/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <StorefrontHeader />
      <main className="mx-auto w-full max-w-4xl px-5 py-12 md:py-16">
        <header className="mb-10 text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0c8e98]">Legal Information</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#102b43] md:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-base text-[#536d7d]">
            Please read these terms carefully before placing orders or using the Dr Cleanx website.
          </p>
        </header>

        <article className="space-y-8 text-sm leading-relaxed text-[#536d7d]">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">1. Agreement to Terms</h2>
            <p>
              By accessing our website (drcleanx.com) or purchasing products from Dr Cleanx (represented by Arnab Patra,
              based in Tarakeswar, Hooghly, West Bengal), you agree to be bound by these Terms and Conditions and our Privacy Policy.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">2. Products, Orders &amp; Pricing</h2>
            <p>
              All prices are quoted in Indian Rupees (INR) and are inclusive of all applicable taxes unless stated otherwise.
              We reserve the right to correct typographical or pricing errors and update stock availability without prior notice.
            </p>
            <p>
              If an order is canceled due to an inaccurate price or stock depletion, any prepayment will be refunded in full
              to your original payment method.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">3. Promotional Offers &amp; Coupon Codes</h2>
            <p>
              Promotional codes such as <strong>FIRST10</strong> are valid for one first order per household/account.
              Discount codes cannot be exchanged for cash and cannot be combined with conflicting promotional bundles unless specified.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">4. Safe Product Usage &amp; Disclaimers</h2>
            <p>
              Cleaning liquids, degreasers, descalers, and utility chemicals (such as Caustic Soda or Bleaching Powder)
              must be used strictly in accordance with on-pack directions and precautions.
            </p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>Always keep cleaning chemicals out of reach of children and pets.</li>
              <li>Never mix bleach, caustic flakes, or acid-based cleaners together.</li>
              <li>Wear protective gloves or eyewear when dealing with concentrated formulations.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">5. Intellectual Property</h2>
            <p>
              The Dr Cleanx name, logo, trade dress, product packaging imagery, text copy, and website code are the exclusive
              intellectual property of Dr Cleanx and may not be reproduced without written consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">6. Contact &amp; Grievance Redressal</h2>
            <p>
              For any queries, claims, or questions regarding these terms:
            </p>
            <div className="rounded-xl border border-[#e2eaf2] bg-[#f8fbfe] p-4 text-xs leading-relaxed text-[#536d7d]">
              <p><strong>Brand:</strong> Dr Cleanx</p>
              <p><strong>Proprietor:</strong> Arnab Patra</p>
              <p><strong>Customer Care:</strong> +91 3212458807 | WhatsApp: +91 7865913249</p>
              <p><strong>Email:</strong> info@drcleanx.com</p>
              <p><strong>Address:</strong> Tarakeswar, Hooghly, West Bengal, 712410</p>
            </div>
          </section>

          <div className="border-t border-[#e2eaf2] pt-6 flex flex-wrap gap-4 text-xs font-semibold text-[#0759c7]">
            <a href="/privacy-policy" className="hover:underline">Privacy Policy &rarr;</a>
            <a href="/refund-policy" className="hover:underline">Refund &amp; Cancellation Policy &rarr;</a>
            <a href="/shipping-policy" className="hover:underline">Shipping &amp; Delivery Policy &rarr;</a>
            <a href="/contact" className="hover:underline">Contact Customer Care &rarr;</a>
          </div>
        </article>
      </main>
      <NewsletterFooter />
    </>
  );
}
