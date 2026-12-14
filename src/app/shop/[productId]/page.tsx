import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
    return { title: "Product Not Found" };
  }

  const product = toShopProduct(rawProduct);
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `https://drcleanx.com${product.image}`;

  return {
    title: `Buy ${product.name} (${product.size}) Online - ${product.category}`,
    description: `${product.description} Order ${product.name} (${product.size}) at ₹${product.price} online from drcleanx with quick doorstep delivery across West Bengal and India.`,
    keywords: [
      product.name,
      `buy ${product.name.toLowerCase()} online`,
      `${product.name.toLowerCase()} price India`,
      `best ${product.name.toLowerCase()}`,
      `${product.name.toLowerCase()} ${product.size}`,
      product.category,
      "home cleaning products India",
      "drcleanx",
      `drcleanx ${product.name.toLowerCase()}`,
    ],
    alternates: {
      canonical: `https://drcleanx.com/shop/${product.id}`,
    },
    openGraph: {
      title: `Buy ${product.name} (${product.size}) | drcleanx`,
      description: product.description,
      url: `https://drcleanx.com/shop/${product.id}`,
      siteName: "drcleanx",
      locale: "en_IN",
      type: "website",
      images: [{ url: imageUrl, alt: product.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Buy ${product.name} Online | drcleanx`,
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
  const [rawProduct, allRawProducts] = await Promise.all([
    getStoreProductBySlug(productId),
    getStoreProducts(undefined, 24),
  ]);

  if (!rawProduct) notFound();

  const product = toShopProduct(rawProduct);
  const allProducts = allRawProducts.map(toShopProduct);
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
      name: "drcleanx",
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      url: `https://drcleanx.com/shop/${product.id}`,
      priceCurrency: "INR",
      price: product.price,
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: rawProduct.inStock !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "drcleanx",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "24",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://drcleanx.com" },
      { "@type": "ListItem", position: 2, name: "Shop", item: "https://drcleanx.com/shop" },
      { "@type": "ListItem", position: 3, name: product.name, item: `https://drcleanx.com/shop/${product.id}` },
    ],
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        id={`product-schema-${product.id}`}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        id={`product-breadcrumb-${product.id}`}
        type="application/ld+json"
      />
      <ProductDetail allProducts={allProducts} product={product} />
    </>
  );
}

export default async function ProductPage({ params }: { params: Params }) {
  return (
    <>
      <StorefrontHeader />
      <main>
        <ProductContent params={params} />
      </main>
      <NewsletterFooter />
    </>
  );
}
