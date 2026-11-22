"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { getStoreCategories } from "@/lib/api/client";
import type { StoreCategory } from "@/lib/api/fallback-data";

// Local images for well-known category slugs / name keywords
const CATEGORY_IMAGE_MAP: Record<string, string> = {
  "laundry-fabric-care": "/categories/laundry-fabric-care.png",
  "laundry": "/categories/laundry-fabric-care.png",
  "refills": "/categories/refills.png",
  "dish-kitchen": "/categories/dish-kitchen.png",
  "kitchen": "/categories/dish-kitchen.png",
  "hand-washes": "/categories/hand-washes.png",
  "hand": "/categories/hand-washes.png",
  "floor-surface-home": "/categories/floor-surface-home.png",
  "floor": "/categories/floor-surface-home.png",
  "cleaning-accessories": "/categories/cleaning-accessories.png",
  "cleaning-tools": "/categories/cleaning-accessories.png",
  "accessories": "/categories/cleaning-accessories.png",
  "baby-cleaners": "/categories/baby-cleaners.png",
  "baby": "/categories/baby-cleaners.png",
  "pet-cleaners": "/categories/pet-cleaners.png",
  "pet": "/categories/pet-cleaners.png",
  "glass-surfaces": "/categories/floor-surface-home.png",
  "glass": "/categories/floor-surface-home.png",
  "bathroom-care": "/categories/dish-kitchen.png",
  "bathroom": "/categories/dish-kitchen.png",
  "bundles": "/categories/laundry-fabric-care.png",
  "wardrobe-freshness": "/categories/refills.png",
  "household-utility": "/categories/cleaning-accessories.png",
};

function getCategoryImage(cat: StoreCategory): string {
  // Try exact slug match
  if (CATEGORY_IMAGE_MAP[cat.slug]) return CATEGORY_IMAGE_MAP[cat.slug];
  // Try keyword in slug
  for (const key of Object.keys(CATEGORY_IMAGE_MAP)) {
    if (cat.slug.includes(key) || key.includes(cat.slug)) return CATEGORY_IMAGE_MAP[key];
  }
  // Try keyword in name
  const nameLower = cat.name.toLowerCase();
  for (const key of Object.keys(CATEGORY_IMAGE_MAP)) {
    if (nameLower.includes(key)) return CATEGORY_IMAGE_MAP[key];
  }
  // Fallback
  return "/categories/floor-surface-home.png";
}

function dedupeCategories(list: StoreCategory[]): StoreCategory[] {
  const seen = new Set<string>();
  return list.filter((cat) => {
    const key = (cat.slug || cat.name).toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

type CategoryShowcaseProps = {
  initialCategories?: StoreCategory[];
};

export function CategoryShowcase({ initialCategories }: CategoryShowcaseProps = {}) {
  const [categories, setCategories] = useState<StoreCategory[]>(
    initialCategories ? dedupeCategories(initialCategories) : []
  );
  const [loading, setLoading] = useState(!initialCategories || initialCategories.length === 0);

  useEffect(() => {
    getStoreCategories()
      .then((data) => {
        if (data && data.length > 0) {
          setCategories(dedupeCategories(data));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section aria-labelledby="category-showcase-title" className="category-showcase" id="categories">
      <div className="home-section-inner">
        <header className="section-heading">
          <p className="section-eyebrow">Browse by need</p>
          <h2 className="section-title" id="category-showcase-title">Shop by category</h2>
          <p className="section-description">Find the right cleaner for every room, surface and member of the family.</p>
        </header>

        {loading ? (
          <p className="cr-loading" style={{ textAlign: "center", padding: "32px 0" }}>Loading categories…</p>
        ) : (
          <ul aria-label="Product categories" className="category-grid">
            {categories.map((category) => (
              <li key={category.id}>
                <Link className="category-card" href={`/shop?category=${encodeURIComponent(category.slug)}`}>
                  <span className="category-card-image">
                    <Image alt="" fill sizes="(max-width: 680px) 50vw, 25vw" src={getCategoryImage(category)} />
                  </span>
                  <span className="category-card-label">
                    {category.name}
                    <ArrowRight aria-hidden="true" size={16} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
