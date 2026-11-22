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
  title: "Dr Cleanx | Premium Floor, Glass & Home Cleaning Essentials",
  description:
    "Buy premium floor cleaners, streak-free glass sprays, toilet cleaners, and citrus dishwash gels from Dr Cleanx. Safe, effective formulations delivered across India.",
  alternates: {
    canonical: "https://drcleanx.com",
  },
  openGraph: {
    title: "Dr Cleanx | Premium Floor, Glass & Home Cleaning Essentials",
    description:
      "Everyday products, thoughtful details, and the difference they make at home. Shop Dr Cleanx cleaners online with fast delivery.",
    url: "https://drcleanx.com",
  },
};

export default async function Home() {
  const [products, reviews, categories] = await Promise.all([
    getStoreProducts(undefined, 24),
    getStoreReviews(),
    getStoreCategories(),
  ]);

  return (
    <>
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
