import type { Product } from "@/lib/api/fallback-data";

export type ShopVariant = {
  id: string;
  label: string;
  price: number;
};

export type ShopProduct = {
  id: string;
  name: string;
  category: string;
  categorySlug?: string;
  size: string;
  price: number;
  description: string;
  image: string;
  images?: string[];
  imageAlt: string;
  badge?: string;
  variants?: ShopVariant[];
  safetyNote?: string;
};

export function toShopProduct(p: Product): ShopProduct {
  const specs = Array.isArray(p.specifications) ? p.specifications : [];
  const sizeSpec = specs.find((s) => s.label === "Size")?.value;
  const badgeSpec = specs.find((s) => s.label === "Badge")?.value;
  const safetySpec = specs.find((s) => s.label === "Safety Note")?.value;

  const variants: ShopVariant[] = (p.variants || []).map((v) => ({
    id: v.id || v.sku || v.title,
    label: v.title,
    price: Number(v.priceOverride ?? p.basePrice),
  }));

  const mediaImages = (p.media || [])
    .filter((m) => m.mediaType !== "video" && Boolean(m.url))
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((m) => m.url);
  const uniqueImages = Array.from(new Set(mediaImages));
  const primaryImage = uniqueImages[0] || "/products/glass-cleaner-single.jpg";
  const size = sizeSpec || variants[0]?.label || "Pack of 1";

  return {
    id: p.slug || p.id,
    name: p.name,
    category: p.category?.name || "General Care",
    categorySlug: p.category?.slug,
    size,
    price: p.basePrice,
    description: p.description || "",
    image: primaryImage,
    images: uniqueImages.length > 0 ? uniqueImages : [primaryImage],
    imageAlt: `${p.name} - drcleanx`,
    badge: badgeSpec || (variants.length > 1 ? "Size options" : undefined),
    variants: variants.length > 0 ? variants : undefined,
    safetyNote: safetySpec || undefined,
  };
}

export const shopProducts: ShopProduct[] = [
  {
    id: "glass-cleaner",
    name: "Glass Cleaner",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "500 ml · Pack of 1",
    price: 99,
    description: "A spray cleaner for glass, windows and mirrors.",
    image: "/drcleanx-glass-cleaner.png",
    imageAlt: "DrCleanX Glass Cleaner spray bottle, 500 ml",
    badge: "500 ml",
  },
  {
    id: "toilet-cleaner",
    name: "Toilet Cleaner",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "500 ml · Pack of 1",
    price: 109,
    description: "A toilet bowl cleaner for everyday bathroom routines.",
    image: "/drcleanx-toilet-cleaner.png",
    imageAlt: "DrCleanX Toilet Cleaner bottle, 500 ml",
    badge: "500 ml",
  },
  {
    id: "dishwash-gel",
    name: "Citrus Dishwash Gel",
    category: "Dish & Kitchen",
    categorySlug: "dish-kitchen",
    size: "250 ml · Pack of 1",
    price: 79,
    description: "Citrus-scented dishwash gel for everyday dishes.",
    image: "/drcleanx-dishwash-gel.png",
    imageAlt: "DrCleanX Citrus Dishwash Gel bottle, 250 ml",
    badge: "250 ml",
  },
  {
    id: "floor-cleaner",
    name: "Triple Action Floor Cleaner",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "500 ml · Pack of 1",
    price: 89,
    description: "For floors and washable surfaces around the home.",
    image: "/drcleanx-floor-cleaner.png",
    imageAlt: "DrCleanX Triple Action Floor Cleaner bottle",
    badge: "500 ml",
  },
  {
    id: "multi-surface-cleaner",
    name: "Multi-Surface Cleaner",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "500 ml · Pack of 1",
    price: 129,
    description: "Everyday wipe-downs for counters, tables and sealed surfaces.",
    image: "/drcleanx-multi-surface-cleaner.png",
    imageAlt: "DrCleanX Multi-Surface Cleaner bottle",
    badge: "500 ml",
  },
  {
    id: "kitchen-degreaser",
    name: "Kitchen Degreaser",
    category: "Dish & Kitchen",
    categorySlug: "dish-kitchen",
    size: "500 ml · Pack of 1",
    price: 139,
    description: "Fast-acting citrus spray to dissolve stubborn kitchen grease and grime.",
    image: "/drcleanx-kitchen-degreaser.png",
    imageAlt: "DrCleanX Kitchen Degreaser spray bottle, 500 ml",
    badge: "500 ml",
  },
  {
    id: "bathroom-descaler",
    name: "Bathroom Descaler",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "500 ml · Pack of 1",
    price: 149,
    description: "Routine scale and water-stain removal for tiles, taps and fittings.",
    image: "/drcleanx-bathroom-descaler.png",
    imageAlt: "DrCleanX Bathroom Descaler bottle, 500 ml",
    badge: "500 ml",
  },
  {
    id: "fabric-freshener",
    name: "Fabric Freshener",
    category: "Laundry & Fabric Care",
    categorySlug: "laundry-fabric-care",
    size: "500 ml · Pack of 1",
    price: 159,
    description: "A delicate finishing mist for curtains, cushions and fresh upholstery.",
    image: "/drcleanx-fabric-freshener.png",
    imageAlt: "DrCleanX Fabric Freshener mist bottle, 500 ml",
    badge: "500 ml",
  },
  {
    id: "naphthalene-balls",
    name: "Naphthalene Balls",
    category: "Cleaning Accessories",
    categorySlug: "cleaning-accessories",
    size: "200 g · Pack of 1",
    price: 120,
    description: "A wardrobe and storage essential. Follow the pack directions and precautions.",
    image: "/products/naphthalene-balls.jpg",
    imageAlt: "DrCleanX Naphthalene Balls pack",
    badge: "Size options",
    variants: [
      { id: "200g", label: "200 g · Pack of 1", price: 120 },
      { id: "300g", label: "300 g · Pack of 1", price: 149 },
      { id: "400g", label: "400 g · Pack of 1", price: 200 },
      { id: "1kg", label: "1 kg · Pack of 1", price: 350 },
    ],
    safetyNote: "Keep away from children and pets. Avoid direct contact and follow the label directions.",
  },
  {
    id: "scented-balls",
    name: "Scented Freshener Balls",
    category: "Cleaning Accessories",
    categorySlug: "cleaning-accessories",
    size: "Lidded jar · Pack of 1",
    price: 99,
    description: "A fragranced ball jar for wardrobe and home freshness.",
    image: "/products/scented-balls.jpg",
    imageAlt: "Jar of DrCleanX scented freshener balls",
    badge: "Freshness",
    safetyNote: "Keep sealed and out of reach of children. Use only as directed on the pack.",
  },
  {
    id: "toilet-cubes",
    name: "Toilet Cubes",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "300 g · Pack of 1",
    price: 99,
    description: "Freshening cubes for toilet and urinal care.",
    image: "/products/toilet-cubes.jpg",
    imageAlt: "DrCleanX Toilet Cubes box, 300 g",
    badge: "300 g",
  },
  {
    id: "toilet-brush-set",
    name: "Toilet Brush Set",
    category: "Cleaning Accessories",
    categorySlug: "cleaning-accessories",
    size: "Pack of 2 brushes",
    price: 129,
    description: "Two long-handle brushes for bathroom cleaning tasks.",
    image: "/products/toilet-brush-set.jpg",
    imageAlt: "Two blue toilet cleaning brushes",
    badge: "Pack of 2",
  },
  {
    id: "bleaching-powder",
    name: "Bleaching Powder",
    category: "Cleaning Accessories",
    categorySlug: "cleaning-accessories",
    size: "1 kg · Pack of 1",
    price: 99,
    description: "A 1 kg pack of bleaching powder. Use only as directed on the label.",
    image: "/products/bleaching-powder.jpg",
    imageAlt: "DrCleanX Bleaching Powder pack, 1 kg",
    badge: "1 kg",
    safetyNote: "Use with care, keep away from children, and never mix with acids or other cleaners.",
  },
  {
    id: "caustic-soda",
    name: "Caustic Soda Flakes",
    category: "Cleaning Accessories",
    categorySlug: "cleaning-accessories",
    size: "1 kg · Pack of 1",
    price: 149,
    description: "Sodium hydroxide flakes in a 1 kg pack. Follow the product label.",
    image: "/products/caustic-soda.jpg",
    imageAlt: "AP Enterprise Caustic Soda Flakes bag, 1 kg",
    badge: "Use with care",
    safetyNote: "Corrosive material. Avoid skin and eye contact, use appropriate protective gear, and keep away from children.",
  },
  {
    id: "glass-toilet-duo",
    name: "Glass + Toilet Cleaner Duo",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "2 × 500 ml",
    price: 189,
    description: "One glass cleaner and one toilet cleaner for two everyday cleaning jobs.",
    image: "/products/glass-toilet-pair.jpg",
    imageAlt: "DrCleanX Glass Cleaner and Toilet Cleaner two-bottle set",
    badge: "2-piece set",
  },
  {
    id: "home-care-trio",
    name: "Everyday Cleaning Trio",
    category: "Floor, Surface & Home Cleaners",
    categorySlug: "floor-surface-home",
    size: "2 × 500 ml + 1 × 250 ml",
    price: 249,
    description: "A three-product set for glass, bathroom and kitchen care.",
    image: "/products/home-care-trio.jpg",
    imageAlt: "DrCleanX Glass Cleaner, Toilet Cleaner and Dishwash Gel combo",
    badge: "Pack of 3",
  },
];
