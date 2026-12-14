import type { Metadata } from "next";
import { CartProvider } from "@/components/cart-provider";
import { WhatsappFab } from "@/components/whatsapp-fab";
import { GlobalJsonLd } from "@/components/seo-schema";
import { Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import "./product-showcase.css";
import "./about/story.css";
import "./shop/shop.css";
import "./home-sections.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drcleanx.com"),
  title: {
    default: "Buy Floor Cleaner, Glass Cleaner, Toilet Cleaner & Dishwash Gel Online | drcleanx",
    template: "%s | drcleanx",
  },
  description:
    "Shop effective home cleaning products online in India from drcleanx. Buy triple-action floor cleaner, streak-free glass cleaner spray, toilet bowl cleaner, citrus dishwash gel, kitchen degreaser & bathroom descaler with fast doorstep delivery.",
  keywords: [
    "floor cleaner",
    "floor cleaner liquid",
    "best floor cleaner in India",
    "triple action floor cleaner",
    "glass cleaner",
    "glass cleaner spray",
    "streak free glass cleaner",
    "window and mirror cleaner",
    "toilet cleaner",
    "toilet bowl cleaner liquid",
    "bathroom cleaner",
    "bathroom descaler",
    "hard water stain remover",
    "dishwash gel",
    "citrus dishwash gel",
    "dishwashing liquid",
    "kitchen degreaser",
    "kitchen grease cleaner spray",
    "multi-surface cleaner spray",
    "fabric freshener mist",
    "home cleaning products online India",
    "household cleaning supplies",
    "baby safe floor cleaner",
    "pet safe home cleaner",
    "cleaning products West Bengal",
    "cleaning supplies Hooghly Kolkata",
    "drcleanx",
    "drcleanx cleaning products",
    "drcleanx.com",
  ],
  authors: [{ name: "drcleanx", url: "https://drcleanx.com" }],
  creator: "drcleanx",
  publisher: "drcleanx",
  applicationName: "drcleanx",
  category: "Home Care & Cleaning",
  alternates: {
    canonical: "https://drcleanx.com",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Buy Floor, Glass, Toilet & Kitchen Cleaners Online | drcleanx",
    description:
      "Shop everyday home cleaning essentials online: floor cleaner, glass cleaner spray, toilet cleaner, citrus dishwash gel & kitchen degreaser from drcleanx.",
    url: "https://drcleanx.com",
    siteName: "drcleanx",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/drcleanx-hero-blue.png",
        width: 1264,
        height: 848,
        alt: "drcleanx Home Care & Everyday Cleaning Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Cleaning Products Online India | drcleanx",
    description:
      "Buy streak-free glass cleaner, triple action floor cleaner, toilet cleaner & citrus dishwash gel online from drcleanx.",
    images: ["/drcleanx-hero-blue.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <GlobalJsonLd />
      </head>
      <body className="min-h-full flex flex-col">
        <CartProvider>
          {children}
          <WhatsappFab />
        </CartProvider>
      </body>
    </html>
  );
}
