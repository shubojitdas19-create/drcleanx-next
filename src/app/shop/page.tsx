import type { Metadata } from "next";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { ShopCatalog } from "@/components/shop-catalog";
import { StorefrontHeader } from "@/components/storefront-header";
import { getStoreCategories, getStoreProducts } from "@/lib/api/client";

type ShopPageProps = {
  searchParams?: Promise<{ category?: string; q?: string }>;
};

const CATEGORY_SEO: Record<string, { title: string; description: string; keywords: string[] }> = {
  "floor-surface-home": {
    title: "Buy Floor Cleaner, Glass Cleaner, Toilet Cleaner & Surface Cleaners Online",
    description:
      "Shop triple-action floor cleaner liquid, streak-free glass cleaner spray, toilet bowl cleaner, bathroom descaler & multi-surface cleaner online in India from drcleanx.",
    keywords: [
      "floor cleaner liquid",
      "glass cleaner spray",
      "toilet cleaner",
      "multi-surface cleaner",
      "bathroom descaler",
      "drcleanx",
    ],
  },
  "dish-kitchen": {
    title: "Buy Citrus Dishwash Gel & Kitchen Degreaser Spray Online",
    description:
      "Shop powerful citrus dishwash gel and heavy-duty kitchen degreaser spray for grease-free utensils, hobs, and chimneys online from drcleanx.",
    keywords: [
      "citrus dishwash gel",
      "dishwashing liquid",
      "kitchen degreaser spray",
      "kitchen chimney cleaner",
      "drcleanx",
    ],
  },
  "laundry-fabric-care": {
    title: "Buy Fabric Freshener Mist & Laundry Care Essentials Online",
    description:
      "Keep curtains, upholstery, cushions, and clothes fresh with drcleanx fabric freshener mist and laundry care products delivered across India.",
    keywords: ["fabric freshener mist", "laundry care", "upholstery freshener", "drcleanx"],
  },
  "cleaning-accessories": {
    title: "Buy Cleaning Accessories, Naphthalene Balls & Toilet Brush Sets Online",
    description:
      "Shop practical household cleaning accessories including naphthalene balls, toilet brush sets, and utility essentials online from drcleanx.",
    keywords: ["cleaning accessories", "naphthalene balls", "toilet brush set", "drcleanx"],
  },
  "baby-cleaners": {
    title: "Buy Baby-Safe Surface & Home Cleaners Online",
    description:
      "Gentle, residue-free baby-safe floor and surface cleaners formulated for homes with infants and toddlers. Order online from drcleanx.",
    keywords: ["baby safe floor cleaner", "baby surface cleaner", "non toxic home cleaner", "drcleanx"],
  },
  "pet-cleaners": {
    title: "Buy Pet-Safe Floor & Surface Cleaners Online",
    description:
      "Pet-friendly floor cleaners and odour-neutralizing home care formulations safe for dogs and cats. Shop online from drcleanx.",
    keywords: ["pet safe floor cleaner", "pet friendly home cleaner", "drcleanx"],
  },
  refills: {
    title: "Buy Value Refill Packs for Floor, Glass & Dishwash Cleaners Online",
    description:
      "Save more with drcleanx eco-friendly refill packs for floor cleaner, glass cleaner, and dishwash gel. Fast delivery across India.",
    keywords: ["floor cleaner refill", "glass cleaner refill", "dishwash gel refill", "drcleanx"],
  },
  "hand-washes": {
    title: "Buy Gentle Moisturizing Liquid Hand Wash Online",
    description:
      "Shop everyday gentle liquid hand washes for clean, soft hands at home and office from drcleanx.",
    keywords: ["liquid hand wash", "hand wash refill", "drcleanx"],
  },
};

export async function generateMetadata({ searchParams }: ShopPageProps): Promise<Metadata> {
  const resolved = searchParams ? await searchParams : {};
  const categorySlug = resolved.category?.trim();
  const catSeo = categorySlug ? CATEGORY_SEO[categorySlug] : undefined;

  const title = catSeo
    ? catSeo.title
    : "Buy Floor, Glass, Toilet, Kitchen & Home Cleaning Products Online";
  const description = catSeo
    ? catSeo.description
    : "Explore the complete range of drcleanx home cleaning products: triple-action floor cleaner, streak-free glass cleaner spray, toilet cleaner, citrus dishwash gel, kitchen degreaser & combo packs.";
  const canonical = categorySlug
    ? `https://drcleanx.com/shop?category=${encodeURIComponent(categorySlug)}`
    : "https://drcleanx.com/shop";

  return {
    title,
    description,
    keywords: catSeo?.keywords ?? [
      "buy cleaning products online",
      "floor cleaner liquid",
      "glass cleaner spray",
      "toilet cleaner",
      "citrus dishwash gel",
      "kitchen degreaser",
      "home care products India",
      "drcleanx",
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | drcleanx`,
      description,
      url: canonical,
      siteName: "drcleanx",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/drcleanx-products-hero.webp",
          width: 1200,
          height: 630,
          alt: "drcleanx Home Cleaning Products Range",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | drcleanx`,
      description,
      images: ["/drcleanx-products-hero.webp"],
    },
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolved = searchParams ? await searchParams : {};
  const [products, categories] = await Promise.all([
    getStoreProducts(undefined, 100),
    getStoreCategories(),
  ]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://drcleanx.com" },
      { "@type": "ListItem", position: 2, name: "Shop Cleaning Products", item: "https://drcleanx.com/shop" },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "drcleanx Cleaning Products Catalog",
    itemListElement: products.slice(0, 20).map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://drcleanx.com/shop/${product.slug || product.id}`,
      name: product.name,
    })),
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        id="shop-breadcrumb-schema"
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        id="shop-itemlist-schema"
        type="application/ld+json"
      />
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
