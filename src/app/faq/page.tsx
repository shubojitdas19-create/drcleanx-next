import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, MessageCircle, Phone, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";

export const metadata: Metadata = {
  title: "Frequently Asked Questions - Floor, Glass & Home Care Help",
  description:
    "Find clear answers about drcleanx cleaning product orders, free delivery, marble/tile floor cleaner safety, child & pet safety, and discount codes.",
  alternates: {
    canonical: "https://drcleanx.com/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | drcleanx Help Center",
    description:
      "Find clear answers about drcleanx orders, delivery rates, product usage safety, and discount codes.",
    url: "https://drcleanx.com/faq",
    siteName: "drcleanx",
    type: "website",
  },
};

const WHATSAPP_URL = "https://wa.me/917865913249";

const FAQ_SECTIONS = [
  {
    category: "Orders & Shipping",
    icon: Truck,
    items: [
      {
        question: "How much does delivery cost, and how do I get Free Delivery?",
        answer:
          "Delivery is 100% FREE on all orders of ₹499 or more across West Bengal and India. For orders below ₹499, a flat nominal delivery fee of ₹49 is added at checkout.",
      },
      {
        question: "How long will my order take to arrive?",
        answer:
          "Orders are packed and dispatched from our Tarakeswar, Hooghly facility within 24 to 48 hours. Typical transit time is 2 to 4 working days for Kolkata, Hooghly, and South Bengal, and 3 to 6 working days for other regions.",
      },
      {
        question: "How can I track my package?",
        answer:
          "Once dispatched, you will receive a tracking link via SMS or WhatsApp. You can also message us directly on WhatsApp at +91 7865913249 or email info@drcleanx.com with your order number for an immediate live status update.",
      },
      {
        question: "Do you ship across all PIN codes in West Bengal?",
        answer:
          "Yes! We deliver to both urban and rural PIN codes across all districts of West Bengal through our courier and postal logistics network.",
      },
    ],
  },
  {
    category: "Products & Safety",
    icon: Sparkles,
    items: [
      {
        question: "Are Dr Cleanx cleaners safe for families with young children and pets?",
        answer:
          "Yes! Dr Cleanx household essentials (floor cleaners, dishwash liquids, glass cleaners) are formulated to leave no toxic or caustic residue on surfaces once dried. However, as with all household cleaning products, store bottles out of reach of infants and pets.",
      },
      {
        question: "Can I use Dr Cleanx Floor Cleaner on marble and tiles?",
        answer:
          "Yes. Our Dr Cleanx Triple Action Floor Cleaner is pH-balanced and safe for glazed ceramic tiles, vitrified flooring, marble, granite, and mosaic surfaces without stripping their natural shine.",
      },
      {
        question: "What is the best way to clean tough bathroom hard-water stains?",
        answer:
          "For hard water deposits and limescale around taps or bathroom tiles, apply Dr Cleanx Descaler / Bathroom Cleaner, allow it to penetrate for 3–5 minutes, scrub gently with a brush, and rinse thoroughly with clean water.",
      },
    ],
  },
  {
    category: "Discounts & Payments",
    icon: ShieldCheck,
    items: [
      {
        question: "How do I claim 10% off on my first order?",
        answer:
          "Simply enter promo code FIRST10 in the discount code box at checkout. The 10% discount will immediately apply to your order subtotal.",
      },
      {
        question: "What payment methods are supported?",
        answer:
          "We accept all major payment methods: UPI (Google Pay, PhonePe, Paytm, BHIM), RuPay, Visa, Mastercard credit/debit cards, Net Banking, and Cash on Delivery (COD).",
      },
      {
        question: "Is online payment on Dr Cleanx secure?",
        answer:
          "Yes. All online payments are handled via bank-grade 256-bit encrypted SSL checkout and certified payment gateways. We never capture or store your debit/credit card numbers or UPI PINs.",
      },
    ],
  },
  {
    category: "Returns & Replacements",
    icon: HelpCircle,
    items: [
      {
        question: "What if my cleaner bottle arrives damaged or leaking?",
        answer:
          "Don't worry! Every shipment is covered by our transit guarantee. Simply send 2–3 photos of the leaking package to our WhatsApp (+91 7865913249) within 48 hours of delivery, and we will dispatch a free replacement immediately.",
      },
      {
        question: "Can I cancel my order?",
        answer:
          "You can cancel your order free of charge at any time before it has been dispatched from our facility. Just reach out on WhatsApp at +91 7865913249 or call +91 3212458807.",
      },
    ],
  },
];

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_SECTIONS.flatMap((sec) =>
      sec.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        id="faq-schema"
        type="application/ld+json"
      />
      <StorefrontHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 md:py-16">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0759c7]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0759c7]">
            <HelpCircle className="size-3.5" />
            <span>Help &amp; Support Hub</span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#102b43] sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#536d7d]">
            Have questions about ordering, dispatch, dilution guides, or returns? Find quick answers below or connect directly with our support team in Tarakeswar.
          </p>
        </header>

        {/* Live Support Banner */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#0759c7]/20 bg-gradient-to-r from-[#f0f6ff] to-[#eef7ff] p-5 sm:flex-row sm:p-6">
          <div>
            <h3 className="text-base font-bold text-[#102b43]">Need immediate assistance with an order?</h3>
            <p className="mt-0.5 text-xs text-[#536d7d]">
              Our customer care desk is open Mon–Sat, 10:00 AM – 7:00 PM IST.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0c8e98] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#0a7a82]"
              href={WHATSAPP_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle size={15} />
              WhatsApp: 7865913249
            </a>
            <a
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#d6e2ed] bg-white px-4 py-2.5 text-xs font-bold text-[#102b43] shadow-2xs transition hover:border-[#0759c7] hover:text-[#0759c7]"
              href="tel:+913212458807"
            >
              <Phone size={15} />
              Call +91 3212458807
            </a>
          </div>
        </div>

        {/* Grouped Accordions */}
        <div className="space-y-8">
          {FAQ_SECTIONS.map((section) => (
            <section className="space-y-3" key={section.category}>
              <div className="flex items-center gap-2 border-b border-[#e2eaf2] pb-2 text-base font-bold text-[#102b43]">
                <section.icon className="size-5 text-[#0759c7]" />
                <h2>{section.category}</h2>
              </div>
              <div className="divide-y divide-[#e8eef5] rounded-2xl border border-[#e2eaf2] bg-white overflow-hidden shadow-2xs">
                {section.items.map((item) => (
                  <details className="group p-4 sm:p-5 transition hover:bg-[#fbfdfe]" key={item.question}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#102b43]">
                      <span>{item.question}</span>
                      <span aria-hidden="true" className="shrink-0 text-lg font-normal text-[#0759c7] group-open:hidden">
                        +
                      </span>
                      <span aria-hidden="true" className="hidden shrink-0 text-lg font-normal text-[#0759c7] group-open:inline">
                        &minus;
                      </span>
                    </summary>
                    <p className="mt-3 text-xs leading-relaxed text-[#536d7d]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Footer Navigation Help */}
        <div className="mt-12 rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-5 text-center text-xs text-[#536d7d]">
          <p className="font-semibold text-[#102b43]">Looking for specific policy documents?</p>
          <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#0759c7]">
            <Link className="hover:underline" href="/shipping-policy">Shipping &amp; Delivery Policy</Link>
            <span>&bull;</span>
            <Link className="hover:underline" href="/refund-policy">Refund &amp; Cancellation Policy</Link>
            <span>&bull;</span>
            <Link className="hover:underline" href="/terms">Terms &amp; Conditions</Link>
            <span>&bull;</span>
            <Link className="hover:underline" href="/privacy-policy">Privacy Policy</Link>
            <span>&bull;</span>
            <Link className="hover:underline" href="/contact">Contact Page</Link>
          </div>
        </div>
      </main>
      <NewsletterFooter />
    </>
  );
}
