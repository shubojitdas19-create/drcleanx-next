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
    default: "Dr Cleanx | Premium Home Care & Everyday Cleaning Essentials",
    template: "%s | Dr Cleanx",
  },
  description:
    "Dr Cleanx brings premium, effective cleaning to every home in India. Shop streak-free glass cleaners, triple-action floor cleaners, toilet care, citrus dishwash gel, and degreasers.",
  keywords: [
    "Dr Cleanx",
    "DrCleanX",
    "Dr Clean X",
    "Dr Cleanx cleaning products",
    "floor cleaner",
    "triple action floor cleaner",
    "best floor cleaner liquid India",
    "glass cleaner",
    "streak free glass cleaner spray",
    "toilet cleaner",
    "toilet bowl cleaner liquid",
    "citrus dishwash gel",
    "dishwash gel",
    "kitchen degreaser spray",
    "bathroom descaler",
    "multi-surface cleaner spray",
    "fabric freshener mist",
    "home cleaning essentials",
    "cleaning supplies Tarakeswar",
    "home care brand West Bengal",
    "buy cleaning products online India",
  ],
  authors: [{ name: "Dr Cleanx", url: "https://drcleanx.com" }],
  creator: "Dr Cleanx",
  publisher: "Dr Cleanx",
  applicationName: "Dr Cleanx",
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
    title: "Dr Cleanx | Premium Home Care & Everyday Cleaning Essentials",
    description:
      "Everyday products, thoughtful details, and the difference they make at home. Shop Dr Cleanx cleaners online with fast delivery across West Bengal and India.",
    url: "https://drcleanx.com",
    siteName: "Dr Cleanx",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/drcleanx-hero-blue.png",
        width: 1264,
        height: 848,
        alt: "Dr Cleanx Everyday Home Care & Cleaning Essentials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr Cleanx | Clean Today. Fresh Tomorrow.",
    description:
      "Shop streak-free glass cleaners, floor cleaners, toilet care & citrus dishwash gel directly from Dr Cleanx.",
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
