export type ProductMedia = {
  id: string;
  url: string;
  mediaType: "image" | "video";
  sortOrder: number;
};

export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku?: string | null;
  priceOverride?: string | number | null;
  stockQuantity: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  sku?: string;
  description: string | null;
  basePrice: number;
  discountPrice?: number;
  isFeatured: boolean;
  categoryId: string | null;
  category?: ProductCategory | null;
  media: ProductMedia[];
  variants?: ProductVariant[];
  specifications?: ProductSpecification[] | null;
  brand?: string | null;
  inStock?: boolean;
};

export type StoreCategory = {
  id: string;
  name: string;
  slug: string;
};

export type StoreReview = {
  id: string;
  customerName: string;
  location?: string | null;
  rating: number;
  text: string;
  adminReply?: string | null;
  isVerified: boolean;
  createdAt: string;
};

export const FALLBACK_CATEGORIES: StoreCategory[] = [
  { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
  { id: "cat-cleaning-accessories", name: "Cleaning Accessories", slug: "cleaning-accessories" },
  { id: "cat-baby-cleaners", name: "Baby Cleaners", slug: "baby-cleaners" },
  { id: "cat-pet-cleaners", name: "Pet Cleaners", slug: "pet-cleaners" },
  { id: "cat-laundry-fabric-care", name: "Laundry & Fabric Care", slug: "laundry-fabric-care" },
  { id: "cat-refills", name: "Refills", slug: "refills" },
  { id: "cat-dish-kitchen", name: "Dish & Kitchen", slug: "dish-kitchen" },
  { id: "cat-hand-washes", name: "Hand Washes", slug: "hand-washes" },
];

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "glass-cleaner",
    name: "Glass Cleaner",
    slug: "glass-cleaner",
    sku: "DCX-GLASS-CLEANER",
    description: "A streak-free spray cleaner for glass, windows and mirrors.",
    basePrice: 99,
    isFeatured: true,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m1", url: "/drcleanx-glass-cleaner.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v1", title: "500 ml · Pack of 1", sku: "DCX-GLASS-CLEANER", priceOverride: 99, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "500 ml · Pack of 1" },
      { label: "Badge", value: "500 ml" },
    ],
  },
  {
    id: "toilet-cleaner",
    name: "Toilet Cleaner",
    slug: "toilet-cleaner",
    sku: "DCX-TOILET-CLEANER",
    description: "Deep-cleaning care for everyday bathroom hygiene routines.",
    basePrice: 109,
    isFeatured: true,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m2", url: "/drcleanx-toilet-cleaner.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v2", title: "500 ml · Pack of 1", sku: "DCX-TOILET-CLEANER", priceOverride: 109, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "500 ml · Pack of 1" },
      { label: "Badge", value: "500 ml" },
    ],
  },
  {
    id: "dishwash-gel",
    name: "Citrus Dishwash Gel",
    slug: "dishwash-gel",
    sku: "DCX-DISHWASH-GEL",
    description: "Tough on grease, gentle on hands with a fresh citrus fragrance.",
    basePrice: 79,
    isFeatured: true,
    categoryId: "cat-dish-kitchen",
    category: { id: "cat-dish-kitchen", name: "Dish & Kitchen", slug: "dish-kitchen" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m3", url: "/drcleanx-dishwash-gel.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v3", title: "250 ml · Pack of 1", sku: "DCX-DISHWASH-GEL", priceOverride: 79, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "250 ml · Pack of 1" },
      { label: "Badge", value: "250 ml" },
    ],
  },
  {
    id: "floor-cleaner",
    name: "Triple Action Floor Cleaner",
    slug: "floor-cleaner",
    sku: "DCX-FLOOR-CLEANER",
    description: "Sparkling shine, lasting freshness, and dirt defense for all floors.",
    basePrice: 89,
    isFeatured: true,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m4", url: "/drcleanx-floor-cleaner.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v4", title: "500 ml · Pack of 1", sku: "DCX-FLOOR-CLEANER", priceOverride: 89, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "500 ml · Pack of 1" },
      { label: "Badge", value: "500 ml" },
    ],
  },
  {
    id: "multi-surface-cleaner",
    name: "Multi-Surface Cleaner",
    slug: "multi-surface-cleaner",
    sku: "DCX-MULTI-SURFACE-CLEANER",
    description: "Everyday wipe-downs for counters, tables and sealed surfaces.",
    basePrice: 129,
    isFeatured: true,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m5", url: "/drcleanx-multi-surface-cleaner.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v5", title: "500 ml · Pack of 1", sku: "DCX-MULTI-SURFACE-CLEANER", priceOverride: 129, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "500 ml · Pack of 1" },
      { label: "Badge", value: "500 ml" },
    ],
  },
  {
    id: "kitchen-degreaser",
    name: "Kitchen Degreaser",
    slug: "kitchen-degreaser",
    sku: "DCX-KITCHEN-DEGREASER",
    description: "Fast-acting citrus spray to dissolve stubborn kitchen grease and grime.",
    basePrice: 139,
    isFeatured: true,
    categoryId: "cat-dish-kitchen",
    category: { id: "cat-dish-kitchen", name: "Dish & Kitchen", slug: "dish-kitchen" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m-degreaser", url: "/drcleanx-kitchen-degreaser.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v-degreaser", title: "500 ml · Pack of 1", sku: "DCX-KITCHEN-DEGREASER", priceOverride: 139, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "500 ml · Pack of 1" },
      { label: "Badge", value: "500 ml" },
    ],
  },
  {
    id: "bathroom-descaler",
    name: "Bathroom Descaler",
    slug: "bathroom-descaler",
    sku: "DCX-BATHROOM-DESCALER",
    description: "Routine scale and water-stain removal for tiles, taps and fittings.",
    basePrice: 149,
    isFeatured: true,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m-descaler", url: "/drcleanx-bathroom-descaler.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v-descaler", title: "500 ml · Pack of 1", sku: "DCX-BATHROOM-DESCALER", priceOverride: 149, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "500 ml · Pack of 1" },
      { label: "Badge", value: "500 ml" },
    ],
  },
  {
    id: "fabric-freshener",
    name: "Fabric Freshener",
    slug: "fabric-freshener",
    sku: "DCX-FABRIC-FRESHENER",
    description: "A delicate finishing mist for curtains, cushions and fresh upholstery.",
    basePrice: 159,
    isFeatured: true,
    categoryId: "cat-laundry-fabric-care",
    category: { id: "cat-laundry-fabric-care", name: "Laundry & Fabric Care", slug: "laundry-fabric-care" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m-freshener", url: "/drcleanx-fabric-freshener.png", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v-freshener", title: "500 ml · Pack of 1", sku: "DCX-FABRIC-FRESHENER", priceOverride: 159, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "500 ml · Pack of 1" },
      { label: "Badge", value: "500 ml" },
    ],
  },
  {
    id: "naphthalene-balls",
    name: "Naphthalene Balls",
    slug: "naphthalene-balls",
    sku: "DCX-NAPHTHALENE-BALLS",
    description: "A wardrobe and storage essential. Follow the pack directions and precautions.",
    basePrice: 120,
    isFeatured: false,
    categoryId: "cat-cleaning-accessories",
    category: { id: "cat-cleaning-accessories", name: "Cleaning Accessories", slug: "cleaning-accessories" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m6", url: "/products/naphthalene-balls.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [
      { id: "200g", title: "200 g · Pack of 1", sku: "DCX-NAPHTHALENE-BALLS-200G", priceOverride: 120, stockQuantity: 100 },
      { id: "300g", title: "300 g · Pack of 1", sku: "DCX-NAPHTHALENE-BALLS-300G", priceOverride: 149, stockQuantity: 100 },
      { id: "400g", title: "400 g · Pack of 1", sku: "DCX-NAPHTHALENE-BALLS-400G", priceOverride: 200, stockQuantity: 100 },
      { id: "1kg", title: "1 kg · Pack of 1", sku: "DCX-NAPHTHALENE-BALLS-1KG", priceOverride: 350, stockQuantity: 100 },
    ],
    specifications: [
      { label: "Size", value: "200 g · Pack of 1" },
      { label: "Badge", value: "Size options" },
      { label: "Safety Note", value: "Keep away from children and pets. Avoid direct contact and follow the label directions." },
    ],
  },
  {
    id: "scented-balls",
    name: "Scented Freshener Balls",
    slug: "scented-balls",
    sku: "DCX-SCENTED-BALLS",
    description: "A fragranced ball jar for wardrobe and home freshness.",
    basePrice: 99,
    isFeatured: false,
    categoryId: "cat-cleaning-accessories",
    category: { id: "cat-cleaning-accessories", name: "Cleaning Accessories", slug: "cleaning-accessories" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m7", url: "/products/scented-balls.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v7", title: "Lidded jar · Pack of 1", sku: "DCX-SCENTED-BALLS", priceOverride: 99, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "Lidded jar · Pack of 1" },
      { label: "Badge", value: "Freshness" },
      { label: "Safety Note", value: "Keep sealed and out of reach of children. Use only as directed on the pack." },
    ],
  },
  {
    id: "toilet-cubes",
    name: "Toilet Cubes",
    slug: "toilet-cubes",
    sku: "DCX-TOILET-CUBES",
    description: "Freshening cubes for toilet and urinal care.",
    basePrice: 99,
    isFeatured: false,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m8", url: "/products/toilet-cubes.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v8", title: "300 g · Pack of 1", sku: "DCX-TOILET-CUBES", priceOverride: 99, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "300 g · Pack of 1" },
      { label: "Badge", value: "300 g" },
    ],
  },
  {
    id: "toilet-brush-set",
    name: "Toilet Brush Set",
    slug: "toilet-brush-set",
    sku: "DCX-TOILET-BRUSH-SET",
    description: "Two long-handle brushes for bathroom cleaning tasks.",
    basePrice: 129,
    isFeatured: false,
    categoryId: "cat-cleaning-accessories",
    category: { id: "cat-cleaning-accessories", name: "Cleaning Accessories", slug: "cleaning-accessories" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m9", url: "/products/toilet-brush-set.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v9", title: "Pack of 2 brushes", sku: "DCX-TOILET-BRUSH-SET", priceOverride: 129, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "Pack of 2 brushes" },
      { label: "Badge", value: "Pack of 2" },
    ],
  },
  {
    id: "bleaching-powder",
    name: "Bleaching Powder",
    slug: "bleaching-powder",
    sku: "DCX-BLEACHING-POWDER",
    description: "A 1 kg pack of bleaching powder. Use only as directed on the label.",
    basePrice: 99,
    isFeatured: false,
    categoryId: "cat-cleaning-accessories",
    category: { id: "cat-cleaning-accessories", name: "Cleaning Accessories", slug: "cleaning-accessories" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m10", url: "/products/bleaching-powder.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v10", title: "1 kg · Pack of 1", sku: "DCX-BLEACHING-POWDER", priceOverride: 99, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "1 kg · Pack of 1" },
      { label: "Badge", value: "1 kg" },
      { label: "Safety Note", value: "Use with care, keep away from children, and never mix with acids or other cleaners." },
    ],
  },
  {
    id: "caustic-soda",
    name: "Caustic Soda Flakes",
    slug: "caustic-soda",
    sku: "DCX-CAUSTIC-SODA",
    description: "Sodium hydroxide flakes in a 1 kg pack. Follow the product label.",
    basePrice: 149,
    isFeatured: false,
    categoryId: "cat-cleaning-accessories",
    category: { id: "cat-cleaning-accessories", name: "Cleaning Accessories", slug: "cleaning-accessories" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m11", url: "/products/caustic-soda.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v11", title: "1 kg · Pack of 1", sku: "DCX-CAUSTIC-SODA", priceOverride: 149, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "1 kg · Pack of 1" },
      { label: "Badge", value: "Use with care" },
      { label: "Safety Note", value: "Corrosive material. Avoid skin and eye contact, use appropriate protective gear, and keep away from children." },
    ],
  },
  {
    id: "glass-toilet-duo",
    name: "Glass + Toilet Cleaner Duo",
    slug: "glass-toilet-duo",
    sku: "DCX-GLASS-TOILET-DUO",
    description: "One glass cleaner and one toilet cleaner for two everyday cleaning jobs.",
    basePrice: 189,
    isFeatured: false,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m12", url: "/products/glass-toilet-pair.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v12", title: "2 × 500 ml", sku: "DCX-GLASS-TOILET-DUO", priceOverride: 189, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "2 × 500 ml" },
      { label: "Badge", value: "2-piece set" },
    ],
  },
  {
    id: "home-care-trio",
    name: "Everyday Cleaning Trio",
    slug: "home-care-trio",
    sku: "DCX-HOME-CARE-TRIO",
    description: "A three-product set for glass, bathroom and kitchen care.",
    basePrice: 249,
    isFeatured: false,
    categoryId: "cat-floor-surface-home",
    category: { id: "cat-floor-surface-home", name: "Floor, Surface & Home Cleaners", slug: "floor-surface-home" },
    brand: "DrCleanX",
    inStock: true,
    media: [{ id: "m13", url: "/products/home-care-trio.jpg", mediaType: "image", sortOrder: 0 }],
    variants: [{ id: "v13", title: "2 × 500 ml + 1 × 250 ml", sku: "DCX-HOME-CARE-TRIO", priceOverride: 249, stockQuantity: 100 }],
    specifications: [
      { label: "Size", value: "2 × 500 ml + 1 × 250 ml" },
      { label: "Badge", value: "Pack of 3" },
    ],
  },
];

export const FALLBACK_REVIEWS: StoreReview[] = [
  {
    id: "rev-1",
    customerName: "Priya S.",
    location: "Kolkata",
    rating: 5,
    text: "I tried the kitchen degreaser on my hob and backsplash. The grease came off without much scrubbing, and the citrus scent is fresh but not too strong.",
    adminReply: "Thank you so much Priya! We're thrilled that our citrus formula made kitchen cleanup effortless for you.",
    isVerified: true,
    createdAt: "2026-11-15T10:00:00.000Z",
  },
  {
    id: "rev-2",
    customerName: "Anik D.",
    location: "Howrah",
    rating: 5,
    text: "The floor cleaner leaves our tiles looking bright, and the fragrance does not linger. Ordering was easy, and delivery to Howrah was quick.",
    isVerified: true,
    createdAt: "2026-11-16T12:30:00.000Z",
  },
  {
    id: "rev-3",
    customerName: "Moumita R.",
    location: "Salt Lake",
    rating: 5,
    text: "The glass cleaner has been great for mirrors and windows—no streaks after wiping. I also like that the bottle is easy to handle and store.",
    isVerified: true,
    createdAt: "2026-11-17T09:15:00.000Z",
  },
];
