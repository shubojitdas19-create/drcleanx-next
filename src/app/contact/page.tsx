import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact drcleanx - Customer Support & Bulk Supply Inquiries",
  description:
    "Get in touch with drcleanx customer service, wholesale cleaning supply inquiries, or WhatsApp support (+91 7865913249) based in Tarakeswar, Hooghly, West Bengal.",
  alternates: {
    canonical: "https://drcleanx.com/contact",
  },
  openGraph: {
    title: "Contact drcleanx | Customer Support & Inquiries",
    description:
      "Reach drcleanx by phone (+91 3212458807), WhatsApp (+91 7865913249), or email info@drcleanx.com. Fast assistance for orders and bulk supply.",
    url: "https://drcleanx.com/contact",
    siteName: "drcleanx",
    type: "website",
  },
};

const contactCards = [
  {
    icon: Phone,
    title: "Call customer support",
    value: "+91 3212458807",
    href: "tel:+913212458807",
    note: "Mon–Sat, 10:00 AM – 7:00 PM IST",
    actionLabel: "Call now",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp instant support",
    value: "+91 7865913249",
    href: "https://wa.me/917865913249",
    note: "Fastest response for tracking & orders",
    actionLabel: "Open WhatsApp",
  },
  {
    icon: Mail,
    title: "Email support",
    value: "info@drcleanx.com",
    href: "mailto:info@drcleanx.com",
    note: "Order inquiries & business requests",
    actionLabel: "Send email",
  },
  {
    icon: MapPin,
    title: "Hub & facility",
    value: "Tarakeswar, Hooghly",
    href: "#location",
    note: "West Bengal, 712410",
    actionLabel: "Local dispatch",
  },
];

export default function ContactPage() {
  return (
    <>
      <StorefrontHeader />
      <main className="mx-auto w-full max-w-5xl px-5 py-12 md:py-16">
        <header className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0c8e98]">Always here for you</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#102b43] md:text-4xl">
            Contact Dr Cleanx
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#536d7d]">
            Have a question about a product, bulk order, or your delivery? Reach out to our team in Tarakeswar.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-lg font-bold text-[#102b43]">Direct channels</h2>
            <div className="space-y-3.5">
              {contactCards.map((card) => (
                <div
                  className="flex items-start gap-4 rounded-2xl border border-[#e2eaf2] bg-[#f8fbfe] p-4 shadow-xs transition hover:border-[#0c8e98]/40"
                  key={card.title}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#0c8e98]/12 text-[#0c8e98]">
                    <card.icon size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#8aa0b0]">{card.title}</p>
                    <a
                      className="block truncate text-base font-bold text-[#102b43] transition hover:text-[#0c8e98]"
                      href={card.href}
                    >
                      {card.value}
                    </a>
                    <p className="mt-0.5 text-xs text-[#536d7d]">{card.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#e2eaf2] bg-white p-5 text-xs text-[#536d7d]">
              <p className="font-bold text-[#102b43]">Proprietorship &amp; Brand</p>
              <p className="mt-1">
                Founded &amp; Managed by <strong>Arnab Patra</strong>. Built around dependable, transparent, and approachable home-care essentials.
              </p>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="rounded-3xl border border-[#e2eaf2] bg-[#f8fbfe] p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#102b43]">Send us a message</h2>
            <p className="mt-1 mb-6 text-xs text-[#536d7d]">
              Fill in your details below and our team will get in touch directly.
            </p>
            <ContactForm />
          </div>
        </div>
      </main>
      <NewsletterFooter />
    </>
  );
}
