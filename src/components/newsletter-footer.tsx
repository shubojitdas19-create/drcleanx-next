"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { NewsletterForm } from "@/components/newsletter-form";

const WHATSAPP_URL = "https://wa.me/917865913249";
const PHONE_NUMBER = "+91 3212458807";
const PHONE_TEL = "tel:+913212458807";
const SUPPORT_EMAIL = "info@drcleanx.com";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function FacebookIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg fill="currentColor" height={size} viewBox="0 0 24 24" width={size} {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
    </svg>
  );
}

function InstagramIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg fill="none" height={size} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" width={size} {...props}>
      <rect height="18" rx="5" width="18" x="3" y="3" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" fill="currentColor" r="1" stroke="none" />
    </svg>
  );
}

const TRUST_MARKERS = [
  {
    icon: Truck,
    short: "Free Delivery Above ₹499",
    long: "Prompt delivery across West Bengal & India",
  },
  {
    icon: ShieldCheck,
    short: "100% Safe Formulations",
    long: "Family & pet-safe non-toxic home cleaning",
  },
  {
    icon: Phone,
    short: "Direct Support & WhatsApp",
    long: "Call +91 3212458807 or WhatsApp 7865913249",
  },
];

const FOOTER_GROUPS = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Best Sellers", href: "/#best-sellers" },
      { label: "Combo Packs", href: "/shop" },
      { label: "Shopping Bag", href: "/cart" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs & Help", href: "/faq" },
      { label: "Track Your Order", href: "/faq#tracking" },
      { label: "WhatsApp Chat", href: WHATSAPP_URL, isExternal: true },
    ],
  },
  {
    title: "Policies & Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Refund & Cancellation", href: "/refund-policy" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Our Story", href: "/about" },
    ],
  },
];

const SOCIALS: { label: string; href: string; icon: ComponentType<IconProps> }[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61593675178062",
    icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/drcleanx_official/?hl=en",
    icon: InstagramIcon,
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
    icon: MessageCircle,
  },
];

const PAYMENT_LOGOS = [
  { name: "UPI", src: "/payment/upi.png" },
  { name: "RuPay", src: "/payment/rupay.png" },
  { name: "Visa", src: "/payment/visa.png" },
  { name: "Mastercard", src: "/payment/master.png" },
];

export function NewsletterFooter() {
  return (
    <div className="w-full bg-[#f8fbfe] border-t border-[#e2eaf2]">
      {/* Compact Newsletter Strip */}
      <section
        aria-labelledby="newsletter-heading"
        className="w-full px-4 pt-8 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20"
        id="newsletter"
      >
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0759c7] via-[#0b7ea2] to-[#0c988e] p-6 sm:p-8 lg:p-9 shadow-sm text-white">
          <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10 xl:grid-cols-[1.35fr_1fr] xl:gap-14">
            <div>
              <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Special Offer
              </span>
              <h2
                className="mt-1.5 text-xl font-extrabold tracking-tight sm:text-2xl text-white"
                id="newsletter-heading"
              >
                Join the Dr Cleanx Family
              </h2>
              <p className="mt-1 text-xs text-white/90 sm:text-sm">
                Subscribe for cleaning guides and get <strong>10% off</strong> your first order with code{" "}
                <span className="rounded bg-white/20 px-1.5 py-0.5 font-bold tracking-wide">FIRST10</span>.
              </p>
            </div>
            <div className="min-w-0 w-full lg:max-w-xl lg:justify-self-end">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer Container */}
      <footer
        aria-labelledby="footer-heading"
        className="w-full px-4 py-8 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20"
      >
        <h2 className="sr-only" id="footer-heading">
          Site footer
        </h2>

        {/* Trust Strip - Boihut Inspired */}
        <ul className="grid grid-cols-1 gap-4 border-b border-[#e2eaf2] pb-6 sm:grid-cols-3 sm:gap-6 sm:pb-8 lg:gap-10 xl:gap-12">
          {TRUST_MARKERS.map((marker) => (
            <li
              className="flex items-center gap-3.5 rounded-xl bg-white/70 p-3 sm:bg-transparent sm:p-0"
              key={marker.short}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#0759c7]/10 text-[#0759c7]">
                <marker.icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <span className="block text-[13px] font-bold leading-tight text-[#102b43] sm:text-sm">
                  {marker.short}
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-[#536d7d]">
                  {marker.long}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Brand + Columns - Boihut Inspired 4-Column Layout */}
        <div className="grid gap-8 py-8 sm:py-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10 xl:gap-16 2xl:gap-24">
          {/* Brand Info Column */}
          <div className="flex flex-col items-start">
            <Link aria-label="Dr Cleanx — Home" className="inline-flex items-center" href="/">
              <Image
                alt="Dr Cleanx"
                className="h-11 w-auto object-contain"
                height={48}
                priority
                src="/drcleanx-logo.png"
                width={150}
              />
            </Link>

            <p className="mt-3 text-xs leading-relaxed text-[#536d7d] max-w-sm">
              Thoughtful everyday care for every corner of your home. Developed by Arnab Patra, Tarakeswar, Hooghly.
            </p>

            {/* Compact Contact Row */}
            <div className="mt-4 flex flex-col gap-2 text-xs text-[#536d7d]">
              <span className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-[#0c8e98] mt-0.5" />
                <span>Tarakeswar, Hooghly, West Bengal, 712410</span>
              </span>
              <a
                className="flex items-center gap-2 transition hover:text-[#0759c7]"
                href={PHONE_TEL}
              >
                <Phone aria-hidden="true" className="size-3.5 shrink-0 text-[#0c8e98]" />
                <span>Support: <strong>{PHONE_NUMBER}</strong></span>
              </a>
              <a
                className="flex items-center gap-2 transition hover:text-[#0759c7]"
                href={WHATSAPP_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" className="size-3.5 shrink-0 text-[#0c8e98]" />
                <span>WhatsApp: <strong>+91 7865913249</strong></span>
              </a>
              <a
                className="flex items-center gap-2 transition hover:text-[#0759c7]"
                href={`mailto:${SUPPORT_EMAIL}`}
              >
                <Mail aria-hidden="true" className="size-3.5 shrink-0 text-[#0c8e98]" />
                <span>{SUPPORT_EMAIL}</span>
              </a>
            </div>

            {/* Social Icons */}
            <ul aria-label="Social media" className="mt-5 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    aria-label={`Dr Cleanx on ${social.label}`}
                    className="grid size-9 place-items-center rounded-full border border-[#d6e2ed] bg-white text-[#536d7d] shadow-2xs transition-colors hover:border-[#0759c7] hover:bg-[#0759c7] hover:text-white"
                    href={social.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <social.icon aria-hidden="true" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Link Columns */}
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#102b43]">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.isExternal ? (
                      <a
                        className="inline-flex items-center text-xs text-[#536d7d] transition-colors hover:text-[#0759c7]"
                        href={link.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        className="inline-flex items-center text-xs text-[#536d7d] transition-colors hover:text-[#0759c7]"
                        href={link.href}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Payment Row */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#e2eaf2] pt-6 text-center sm:flex-row sm:text-left text-xs text-[#6e8494]">
          <div>
            <p>
              &copy; {new Date().getFullYear()} <strong>Dr Cleanx</strong>. All rights reserved.
            </p>
            <p className="mt-0.5 text-[11px]">
              Designed &amp; Developed by{" "}
              <span className="font-semibold text-[#102b43]">SJ Digital Studio</span>
            </p>
          </div>

          <p className="hidden text-[11px] lg:block">
            Dispatched with care from Tarakeswar, Hooghly
          </p>

          <ul aria-label="Accepted payment methods" className="flex flex-wrap items-center justify-center gap-1.5">
            {PAYMENT_LOGOS.map((method) => (
              <li
                className="flex h-[28px] w-[42px] items-center justify-center rounded-[4px] border border-[#d6e2ed] bg-white px-1 shadow-2xs"
                key={method.name}
                title={method.name}
              >
                <Image
                  alt={method.name}
                  className="h-full w-full object-contain"
                  height={24}
                  src={method.src}
                  width={40}
                />
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
