import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const metadata: Metadata = {
  title: "Privacy Policy | Dr Cleanx",
  description:
    "Learn how Dr Cleanx collects, protects, and uses your personal data in accordance with Indian IT and data privacy regulations.",
  alternates: {
    canonical: "https://drcleanx.com/privacy-policy",
  },
};

const WHATSAPP_URL = "https://wa.me/917865913249";

export default function PrivacyPolicyPage() {
  return (
    <>
      <StorefrontHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 md:py-16">
        {/* Header */}
        <header className="mb-8 border-b border-[#e2eaf2] pb-6 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0759c7]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0759c7]">
            <ShieldCheck className="size-3.5" />
            <span>Data Protection &amp; Security</span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#102b43] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#536d7d]">
            Last updated: November 2026 &bull; Compliant with Information Technology Act, 2000
          </p>
        </header>

        {/* Quick Summary Strip */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-4">
            <span className="grid size-9 place-items-center rounded-xl bg-[#0759c7]/10 text-[#0759c7]">
              <Lock className="size-4" />
            </span>
            <h3 className="mt-2.5 text-sm font-bold text-[#102b43]">100% Secure Payments</h3>
            <p className="mt-1 text-xs text-[#536d7d]">
              We never store debit/credit card numbers or UPI PINs on our servers.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-4">
            <span className="grid size-9 place-items-center rounded-xl bg-[#0c8e98]/10 text-[#0c8e98]">
              <ShieldCheck className="size-4" />
            </span>
            <h3 className="mt-2.5 text-sm font-bold text-[#102b43]">No Data Selling</h3>
            <p className="mt-1 text-xs text-[#536d7d]">
              Your phone and email are never rented or sold to third-party telemarketers.
            </p>
          </div>
          <div className="rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-4">
            <span className="grid size-9 place-items-center rounded-xl bg-[#0759c7]/10 text-[#0759c7]">
              <Mail className="size-4" />
            </span>
            <h3 className="mt-2.5 text-sm font-bold text-[#102b43]">Order Tracking Updates</h3>
            <p className="mt-1 text-xs text-[#536d7d]">
              SMS, WhatsApp, and emails are strictly used for your order dispatch alerts.
            </p>
          </div>
        </div>

        {/* Policy Content */}
        <article className="space-y-8 text-sm leading-relaxed text-[#536d7d]">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">1. Introduction &amp; Ownership</h2>
            <p>
              Dr Cleanx (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), represented and managed by{" "}
              <strong>Arnab Patra</strong>, operates the e-commerce website at <strong>drcleanx.com</strong> with fulfillment
              and operational facilities situated in <strong>Tarakeswar, Hooghly, West Bengal, 712410</strong>.
            </p>
            <p>
              This Privacy Policy describes how we collect, store, process, and safeguard your personal information when
              you browse our website, submit inquiries, or make purchases of our cleaning essentials.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">2. Information We Collect</h2>
            <p>We only collect information necessary to fulfill orders and provide dependable customer service:</p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>
                <strong>Contact &amp; Identification Data:</strong> Full name, phone number (calling and WhatsApp), and
                email address.
              </li>
              <li>
                <strong>Delivery &amp; Billing Data:</strong> Shipping address, landmark, town/village, district, state,
                and PIN code.
              </li>
              <li>
                <strong>Order Details:</strong> Items purchased, quantity, invoice records, and shipping consignment IDs.
              </li>
              <li>
                <strong>Technical Information:</strong> Browser type, device characteristics, IP address, and cookie identifiers
                strictly used for cart persistence and session security.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">3. Payment Processing &amp; Financial Security</h2>
            <p>
              All online digital payments (UPI, credit cards, debit cards, net banking) are processed through PCI-DSS
              certified payment gateway partners (such as Razorpay).
            </p>
            <p>
              Dr Cleanx <strong>does not</strong> capture, store, or process full credit card numbers, CVV codes, or bank
              passwords on our servers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">4. Purpose &amp; Use of Collected Data</h2>
            <p>We use your information exclusively for legitimate e-commerce operations, including:</p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>Processing, packaging, and dispatching household cleaner orders from our Tarakeswar hub.</li>
              <li>Sending automated WhatsApp and SMS delivery tracking links and courier status updates.</li>
              <li>Resolving customer support requests, replacement claims, and refund processing.</li>
              <li>Applying introductory coupon codes (such as <strong>FIRST10</strong>) and verifying promotional eligibility.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">5. Third-Party Disclosures</h2>
            <p>
              We do not sell, rent, or trade your personally identifiable information. We disclose data solely to:
            </p>
            <ul className="list-inside list-disc space-y-1.5 pl-2">
              <li>
                <strong>Logistics Partners:</strong> Reliable regional and national courier carriers (e.g. Delhivery,
                Shiprocket, India Post) to ensure timely doorstep delivery.
              </li>
              <li>
                <strong>Statutory Authorities:</strong> When required by applicable Indian law, court summons, or regulatory compliance.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">6. Cookies and Local Storage</h2>
            <p>
              Our website uses lightweight cookies and browser local storage (such as <code>drcleanx_cart_v1</code>) solely to
              remember the items in your shopping cart across sessions and retain your promo code selection.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#102b43]">7. Grievance Officer &amp; Privacy Inquiries</h2>
            <p>
              In accordance with the Information Technology Act, 2000 and rules made thereunder, the contact details of our
              Grievance Officer are provided below:
            </p>
            <div className="rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-5 text-xs text-[#536d7d]">
              <p className="font-bold text-[#102b43]">Dr Cleanx Customer Care &amp; Grievance Redressal</p>
              <p className="mt-1">
                <strong>Officer:</strong> Arnab Patra
              </p>
              <p className="mt-1">
                <strong>Email:</strong>{" "}
                <a className="font-semibold text-[#0759c7]" href="mailto:info@drcleanx.com">
                  info@drcleanx.com
                </a>
              </p>
              <p className="mt-1">
                <strong>Calling Support:</strong>{" "}
                <a className="font-semibold text-[#0759c7]" href="tel:+913212458807">
                  +91 3212458807
                </a>
              </p>
              <p className="mt-1">
                <strong>WhatsApp:</strong>{" "}
                <a className="font-semibold text-[#0759c7]" href={WHATSAPP_URL} rel="noopener noreferrer" target="_blank">
                  +91 7865913249
                </a>
              </p>
              <p className="mt-1">
                <strong>Operating Facility:</strong> Tarakeswar, Hooghly, West Bengal, 712410
              </p>
            </div>
          </section>

          <div className="border-t border-[#e2eaf2] pt-6 flex flex-wrap gap-4 text-xs font-semibold text-[#0759c7]">
            <Link href="/terms" className="hover:underline">&larr; Terms &amp; Conditions</Link>
            <Link href="/refund-policy" className="hover:underline">Refund &amp; Cancellation Policy &rarr;</Link>
            <Link href="/shipping-policy" className="hover:underline">Shipping &amp; Delivery Policy &rarr;</Link>
          </div>
        </article>
      </main>
      <NewsletterFooter />
    </>
  );
}
