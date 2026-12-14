"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { ProductCard, type StoreProduct } from "@/components/product-card";
import type { Product } from "@/lib/api/fallback-data";

const products: StoreProduct[] = [
  {
    id: "glass-cleaner",
    name: "Glass Cleaner",
    category: "Glass care",
    size: "500 ml · Pack of 1",
    price: "₹99",
    description: "A streak-free finish for glass, windows and mirrors.",
    image: "/drcleanx-glass-cleaner.png",
    imageAlt: "DrCleanX 500 ml glass cleaner spray bottle",
  },
  {
    id: "toilet-cleaner",
    name: "Toilet Cleaner",
    category: "Bathroom care",
    size: "500 ml · Pack of 1",
    price: "₹109",
    description: "Deep-cleaning care for everyday bathroom routines.",
    image: "/drcleanx-toilet-cleaner.png",
    imageAlt: "DrCleanX 500 ml toilet cleaner bottle",
  },
  {
    id: "dishwash-gel",
    name: "Citrus Dishwash Gel",
    category: "Kitchen care",
    size: "250 ml · Pack of 1",
    price: "₹79",
    description: "Citrus-fresh care for dishes and daily kitchen cleanups.",
    image: "/drcleanx-dishwash-gel.png",
    imageAlt: "DrCleanX citrus dishwash gel bottle",
  },
  {
    id: "floor-cleaner",
    name: "Triple Action Floor Cleaner",
    category: "Floor care",
    size: "500 ml",
    price: "₹89",
    description: "For floors and washable surfaces around the home.",
    image: "/drcleanx-floor-cleaner.png",
    imageAlt: "DrCleanX Triple Action floor cleaner bottle",
    photoBackground: true,
  },
  {
    id: "multi-surface-cleaner",
    name: "Multi-Surface Cleaner",
    category: "All-purpose",
    size: "500 ml · Pack of 1",
    price: "₹129",
    description: "Everyday wipe-downs for counters, tables and sealed surfaces.",
    image: "/drcleanx-multi-surface-cleaner.png",
    imageAlt: "DrCleanX multi-surface cleaner spray bottle",
    photoBackground: true,
  },
  {
    id: "kitchen-degreaser",
    name: "Kitchen Degreaser",
    category: "Kitchen care",
    size: "500 ml · Pack of 1",
    price: "₹139",
    description: "A helpful spray for everyday kitchen cleanups.",
    image: "/drcleanx-kitchen-degreaser.png",
    imageAlt: "DrCleanX kitchen degreaser spray bottle",
    photoBackground: true,
  },
  {
    id: "bathroom-descaler",
    name: "Bathroom Descaler",
    category: "Bathroom care",
    size: "500 ml · Pack of 1",
    price: "₹149",
    description: "Routine care for bathroom fittings and washable surfaces.",
    image: "/drcleanx-bathroom-descaler.png",
    imageAlt: "DrCleanX bathroom descaler bottle",
    photoBackground: true,
  },
  {
    id: "fabric-freshener",
    name: "Fabric Freshener",
    category: "Fabric care",
    size: "500 ml · Pack of 1",
    price: "₹159",
    description: "A finishing mist for curtains, cushions and upholstery.",
    image: "/drcleanx-fabric-freshener.png",
    imageAlt: "DrCleanX fabric freshener mist bottle",
    photoBackground: true,
  },
];

type BestSellersProps = {
  initialProducts?: Product[];
};

export function BestSellers({ initialProducts }: BestSellersProps = {}) {
  const { addItem } = useCart();
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const activeProducts = useMemo(() => {
    if (initialProducts && initialProducts.length > 0) {
      const featured = initialProducts.filter((p) => p.isFeatured);
      const combined = [...featured];
      for (const p of initialProducts) {
        if (!combined.some((item) => (item.slug || item.id) === (p.slug || p.id))) {
          combined.push(p);
        }
        if (combined.length >= 8) break;
      }
      const list = combined.slice(0, 8);
      return list.map((p) => {
        const sizeSpec = p.specifications?.find((s) => s.label === "Size")?.value;
        const mediaImages = (p.media || [])
          .filter((m) => m.mediaType !== "video" && Boolean(m.url))
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
          .map((m) => m.url);
        const uniqueImages = Array.from(new Set(mediaImages));
        const primaryImage = uniqueImages[0] || "/drcleanx-glass-cleaner.png";
        return {
          id: p.slug || p.id,
          name: p.name,
          category: p.category?.name || "Everyday Care",
          size: sizeSpec || p.variants?.[0]?.title || "500 ml",
          price: `₹${p.basePrice}`,
          description: p.description || "",
          image: primaryImage,
          images: uniqueImages.length > 0 ? uniqueImages : [primaryImage],
          imageAlt: `${p.name} bottle`,
          photoBackground: false,
        };
      });
    }
    return products.slice(0, 8);
  }, [initialProducts]);

  function handleAdd(product: StoreProduct) {
    addItem(product.id, 1, {
      productId: product.id,
      name: product.name,
      image: product.image,
      imageAlt: product.imageAlt,
      size: product.size,
      unitPrice: Number(product.price.replace(/[^0-9.]/g, "")),
    });
    setAddedProductId(product.id);
    setStatusMessage(`${product.name} added to your bag.`);
  }

  return (
    <section aria-labelledby="best-sellers-title" className="best-sellers" id="best-sellers">
      <div className="best-sellers-inner">
        <header className="best-sellers-heading">
          <p className="best-sellers-eyebrow">
            <span aria-hidden="true" />
            Top picks
          </p>
          <h2 className="best-sellers-title" id="best-sellers-title">
            Everyday Essentials. Extraordinary Clean.
          </h2>
          <p className="best-sellers-description">The little things that make every clean feel good.</p>
        </header>

        <div className="best-sellers-actions">
          <Link className="best-sellers-explore" href="/shop">
            Explore all products
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <ul
          aria-label="DrCleanX everyday essentials"
          className="best-sellers-grid"
          id="all-products"
        >
          {activeProducts.map((product) => (
            <li className="best-sellers-item" key={product.id}>
              <ProductCard
                isAdded={addedProductId === product.id}
                onAdd={handleAdd}
                product={product}
              />
            </li>
          ))}
        </ul>

        <p aria-atomic="true" aria-live="polite" className="sr-only" role="status">
          {statusMessage}
        </p>
      </div>
    </section>
  );
}
