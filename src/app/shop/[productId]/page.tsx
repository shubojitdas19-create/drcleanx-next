import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Loader2 } from "lucide-react";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { ProductDetail } from "@/components/product-detail";
import { StorefrontHeader } from "@/components/storefront-header";
import { toShopProduct } from "@/components/shop-products";
import { getStoreProductBySlug, getStoreProducts } from "@/lib/api/client";
import "@/components/product-detail.css";
import "@/components/product-reviews.css";

type Params = Promise<{ productId: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { productId } = await params;
  const rawProduct = await getStoreProductBySlug(productId);

  if (!rawProduct) {
    return { title: "Product Not Found | Dr Cleanx" };
  }

  const product = toShopProduct(rawProduct);
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `https://drcleanx.com${product.image}`;

  return {
    title: `${product.name} - Buy Online | Dr Cleanx`,
    description: `${product.description} Order ${product.name} (${product.size}) online from Dr Cleanx with quick doorstep delivery.`,
    alternates: {
      canonical: `https://drcleanx.com/shop/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | Dr Cleanx Home Care`,
      description: product.description,
      url: `https://drcleanx.com/shop/${product.id}`,
      siteName: "Dr Cleanx",
      locale: "en_IN",
      type: "website",
      images: [{ url: imageUrl, alt: product.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Dr Cleanx`,
      description: product.description,
      images: [imageUrl],
    },
  };
}

export async function generateStaticParams() {
  const products = await getStoreProducts(undefined, 100);
  return products.map(({ slug, id }) => ({ productId: slug || id }));
}

async function ProductContent({ params }: { params: Params }) {
  const { productId } = await params;
  const rawProduct = await getStoreProductBySlug(productId);

  if (!rawProduct) notFound();

  const product = toShopProduct(rawProduct);
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `https://drcleanx.com${product.image}`;

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: [imageUrl],
    description: product.description,
    sku: rawProduct.sku || `DCX-${product.id.toUpperCase()}`,
    brand: {
      "@type": "Brand",
      name: "Dr Cleanx",
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      url: `https://drcleanx.com/shop/${product.id}`,
      priceCurrency: "INR",
      price: product.price,
      itemCondition: "https://schema.org/NewCondition",
      availability: rawProduct.inStock !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Dr Cleanx",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "24",
    },
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        id={`product-schema-${product.id}`}
        type="application/ld+json"
      />
      <ProductDetail product={product} />
    </>
  );
}

function ProductLoading() {
  return (
    <div className="mx-auto flex min-h-[500px] max-w-7xl items-center justify-center p-12">
      <Loader2 className="size-8 animate-spin text-[#0759c7]" />
    </div>
  );
}

export default function ProductPage({ params }: { params: Params }) {
  return (
    <>
      <StorefrontHeader />
      <main>
        <Suspense fallback={<ProductLoading />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
      <NewsletterFooter />
    </>
  );
}
