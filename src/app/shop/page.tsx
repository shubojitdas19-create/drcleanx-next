import type { Metadata } from "next";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { ShopCatalog } from "@/components/shop-catalog";
import { StorefrontHeader } from "@/components/storefront-header";
import { getStoreCategories, getStoreProducts } from "@/lib/api/client";

export const metadata: Metadata = {
  title: "Shop All Cleaning Essentials & Cleaners Online",
  description:
    "Explore the complete range of Dr Cleanx home care products: triple action floor cleaner, glass spray, toilet cleaner, citrus dishwash gel, surface cleaners & fresheners.",
  alternates: {
    canonical: "https://drcleanx.com/shop",
  },
  openGraph: {
    title: "Shop Home Care & Cleaning Essentials | Dr Cleanx",
    description:
      "Explore the Dr Cleanx range of home-care essentials for everyday cleaning routines. Fast doorstep delivery across India.",
    url: "https://drcleanx.com/shop",
    siteName: "Dr Cleanx",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/drcleanx-products-hero.webp",
        width: 1200,
        height: 630,
        alt: "Dr Cleanx Product Range",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop Dr Cleanx Cleaning Essentials",
    description: "Browse floor cleaners, glass cleaners, toilet cleaners and kitchen degreasers from Dr Cleanx.",
    images: ["/drcleanx-products-hero.webp"],
  },
};

type ShopPageProps = {
  searchParams?: Promise<{ category?: string; q?: string }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolved = searchParams ? await searchParams : {};
  const [products, categories] = await Promise.all([
    getStoreProducts(resolved.category, 50, resolved.q),
    getStoreCategories(),
  ]);

  return (
    <>
      <StorefrontHeader />
      <ShopCatalog
        initialCategories={categories}
        initialCategory={resolved.category}
        initialProducts={products}
        initialSearch={resolved.q}
      />
      <NewsletterFooter />
    </>
  );
}
