import type { Metadata } from "next";
import { AvailableOn } from "@/components/available-on";
import { BestSellers } from "@/components/best-sellers";
import { CategoryShowcase } from "@/components/category-showcase";
import { CustomerReviews } from "@/components/customer-reviews";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { StorefrontHero } from "@/components/storefront-hero";
import { VideoReviews } from "@/components/video-reviews";
import { WelcomeOfferDialog } from "@/components/welcome-offer-dialog";
import { WhyChoose } from "@/components/why-choose";
import { getStoreCategories, getStoreProducts, getStoreReviews } from "@/lib/api/client";

export const metadata: Metadata = {
  title: {
    absolute: "Buy Floor Cleaner, Glass Cleaner, Toilet Cleaner & Dishwash Gel Online | drcleanx",
  },
  description:
    "Buy triple-action floor cleaner, streak-free glass cleaner spray, toilet bowl cleaner, citrus dishwash gel, kitchen degreaser & bathroom descaler online from drcleanx. Fast delivery across India.",
  alternates: {
    canonical: "https://drcleanx.com",
  },
  openGraph: {
    title: "Buy Floor, Glass, Toilet & Kitchen Cleaners Online | drcleanx",
    description:
      "Shop everyday home cleaning essentials online: floor cleaner, glass cleaner spray, toilet cleaner, citrus dishwash gel & degreaser from drcleanx.",
    url: "https://drcleanx.com",
  },
};

export default async function Home() {
  const [products, reviews, categories] = await Promise.all([
    getStoreProducts(undefined, 24),
    getStoreReviews(),
    getStoreCategories(),
  ]);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "drcleanx Home Cleaning Essentials",
    itemListElement: products.slice(0, 8).map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://drcleanx.com/shop/${product.slug || product.id}`,
      name: product.name,
    })),
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        id="home-itemlist-schema"
        type="application/ld+json"
      />
      <StorefrontHeader />
      <main>
        <StorefrontHero />
        <CategoryShowcase initialCategories={categories} />
        <AvailableOn />
        <BestSellers initialProducts={products} />
        <WhyChoose />
        <VideoReviews />
        <CustomerReviews initialReviews={reviews} />
      </main>
      <NewsletterFooter />
      <WelcomeOfferDialog />
    </>
  );
}
