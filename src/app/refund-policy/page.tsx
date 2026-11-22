import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, RefreshCw } from "lucide-react";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const metadata: Metadata = {
  title: "Refund, Return & Cancellation Policy | Dr Cleanx",
  description:
    "Learn about Dr Cleanx return policies, transit damage protection, order cancellations, and refund processing timelines.",
  alternates: {
    canonical: "https://drcleanx.com/refund-policy",
  },
};

const WHATSAPP_URL = "https://wa.me/917865913249";

const returnHighlights = [
  {
    icon: Clock,
    title: "48-Hour Reporting",
    desc: "Notify us within 48 hours of delivery if a product arrives damaged, leaked, or incorrect.",
  },
  {
    icon: RefreshCw,
    title: "Prompt Replacement",
    desc: "Free replacement bottle or kit dispatched immediately upon photo verification.",
  },
  {
    icon: CheckCircle2,
    title: "5–7 Days Refund",
    desc: "Approved refunds are credited directly to your original payment method or UPI.",
  },
];

export default function RefundPolicyPage() {
  return (
    <>
      <StorefrontHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 md:py-16">
        {/* Header */}
        <header className="mb-8 border-b border-[#e2eaf2] pb-6 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0c8e98]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0c8e98]">
            <RefreshCw className="size-3.5" />
            <span>Customer Guarantee</span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#102b43] sm:text-4xl">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-2 text-sm text-[#536d7d]">
            We want every home in West Bengal and beyond to experience sparkling clean surfaces with zero hassle.
          </p>
        </header>

        {/* Highlight Cards */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {returnHighlights.map(({ icon: Icon, title, desc }) => (
            <div className="rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-4.5" key={title}>
              <span className="grid size-9 place-items-center rounded-xl bg-[#0c8e98]/10 text-[#0c8e98]">
                <Icon className="size-4" />
              </span>
              <h3 className="mt-2.5 text-sm font-bold text-[#102b43]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#536d7d]">{desc}</p>
            </div>
          ))}
        </div>

        {/* Detailed Sections */}
        <article className="space-y-8 text-sm leading-relaxed text-[#536d7d]">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">1. Transit Damage, Leakage &amp; Wrong Shipments</h2>
            <p>
              We seal all liquid detergents, bathroom descalers, floor cleaners, and glass cleaners with leak-resistant
              transit capping. In the rare event that your package is damaged during courier transit:
            </p>
            <div className="rounded-xl border border-[#0759c7]/20 bg-[#f0f6ff] p-4 text-xs text-[#1e3a5f]">
              <p className="font-bold">Simple 3-Step Resolution:</p>
              <ol className="mt-2 list-inside list-decimal space-y-1">
                <li>Take 2–3 clear photos or a short video showing the outer shipping label and the damaged/leaking item.</li>
                <li>Send them via WhatsApp to <strong>+91 7865913249</strong> or email to <strong>info@drcleanx.com</strong> along with your Order ID.</li>
                <li>Our support team will immediately review and dispatch a free replacement or initiate a refund.</li>
              </ol>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">2. Order Cancellation Policy</h2>
            <ul className="list-inside list-disc space-y-2 pl-2">
              <li>
                <strong>Before Dispatch:</strong> You may cancel your order free of charge at any time before it has been handed over to the courier. Call customer care at <strong>+91 3212458807</strong> or message on WhatsApp <strong>+91 7865913249</strong>. If prepaid, a 100% full refund will be processed immediately.
              </li>
              <li>
                <strong>After Dispatch:</strong> Once an order is in transit with our logistics partner, it cannot be canceled mid-transit. You can refuse delivery at your doorstep, and once the parcel returns to our Tarakeswar hub, the refund will be processed minus actual two-way shipping charges.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">3. Non-Returnable Items &amp; Hygiene Standards</h2>
            <p>
              Due to chemical safety, health, and hygiene standards applicable to household cleaning agents:
            </p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>Bottles or containers with broken tamper-evident seals or opened caps cannot be returned or restocked.</li>
              <li>Special bulk chemical containers (Caustic Soda flakes, Bleaching powder) once unsealed cannot be accepted for return.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">4. Refund Timelines &amp; Modes of Payment</h2>
            <p>
              Approved refunds are credited back to the customer through the following channels:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-[#e2eaf2] rounded-xl overflow-hidden">
                <thead className="bg-[#f0f5fa] text-[#102b43] font-bold">
                  <tr>
                    <th className="p-3 border-b border-[#e2eaf2]">Original Payment Mode</th>
                    <th className="p-3 border-b border-[#e2eaf2]">Refund Method</th>
                    <th className="p-3 border-b border-[#e2eaf2]">Expected Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2eaf2]">
                  <tr>
                    <td className="p-3">UPI (PhonePe, GPay, Paytm)</td>
                    <td className="p-3">Direct UPI Reversal</td>
                    <td className="p-3 font-semibold text-[#0c8e98]">24–48 Business Hours</td>
                  </tr>
                  <tr>
                    <td className="p-3">Debit / Credit Cards</td>
                    <td className="p-3">Issuing Bank Account</td>
                    <td className="p-3 font-semibold text-[#0c8e98]">5–7 Working Days</td>
                  </tr>
                  <tr>
                    <td className="p-3">Cash on Delivery (COD)</td>
                    <td className="p-3">UPI or Bank NEFT Transfer</td>
                    <td className="p-3 font-semibold text-[#0c8e98]">2–3 Working Days after bank details shared</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">5. Contact Us for Any Return or Refund Inquiries</h2>
            <div className="rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-5 text-xs text-[#536d7d]">
              <p className="font-bold text-[#102b43]">Dr Cleanx Customer Care</p>
              <p className="mt-1">
                <strong>Proprietor:</strong> Arnab Patra
              </p>
              <p className="mt-1">
                <strong>WhatsApp Direct:</strong>{" "}
                <a className="font-semibold text-[#0759c7]" href={WHATSAPP_URL} rel="noopener noreferrer" target="_blank">
                  +91 7865913249
                </a>
              </p>
              <p className="mt-1">
                <strong>Calling Support:</strong>{" "}
                <a className="font-semibold text-[#0759c7]" href="tel:+913212458807">
                  +91 3212458807
                </a>
              </p>
              <p className="mt-1">
                <strong>Support Email:</strong>{" "}
                <a className="font-semibold text-[#0759c7]" href="mailto:info@drcleanx.com">
                  info@drcleanx.com
                </a>
              </p>
              <p className="mt-1">
                <strong>Dispatch Facility:</strong> Tarakeswar, Hooghly, West Bengal, 712410
              </p>
            </div>
          </section>

          <div className="border-t border-[#e2eaf2] pt-6 flex flex-wrap gap-4 text-xs font-semibold text-[#0759c7]">
            <Link href="/shipping-policy" className="hover:underline">&larr; Shipping Policy</Link>
            <Link href="/terms" className="hover:underline">Terms &amp; Conditions &rarr;</Link>
            <Link href="/contact" className="hover:underline">Contact Customer Care &rarr;</Link>
          </div>
        </article>
      </main>
      <NewsletterFooter />
    </>
  );
}
