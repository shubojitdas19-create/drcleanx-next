import {
  FALLBACK_CATEGORIES,
  FALLBACK_PRODUCTS,
  FALLBACK_REVIEWS,
  type Product,
  type ProductCategory,
  type ProductMedia,
  type ProductSpecification,
  type ProductVariant,
  type StoreCategory,
  type StoreReview,
} from "./fallback-data";

export type {
  Product,
  ProductCategory,
  ProductMedia,
  ProductSpecification,
  ProductVariant,
  StoreCategory,
  StoreReview,
};

export type StoreSettings = {
  storeName?: string;
  currency?: string;
  themeColor?: string;
  isCodEnabled: boolean;
  paymentProvider: string;
  flatShippingRate?: string | number;
  gatewayKeyId?: string | null;
};

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
const STORE_ID = process.env.STORE_ID || process.env.NEXT_PUBLIC_STORE_ID || "d2243b44-4841-4b26-9506-f58f4840ea30";
const STORE_SLUG = process.env.NEXT_PUBLIC_STORE_SLUG || "drcleanx";

export async function fetchStorefront(endpoint: string, options?: RequestInit) {
  if (!STORE_ID) {
    console.warn("STORE_ID is missing from environment variables.");
    return null;
  }

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
  const separator = cleanEndpoint.includes("?") ? "&" : "?";
  const url = `${BACKEND_URL}/api/storefront/${cleanEndpoint}${separator}storeId=${STORE_ID}`;

  try {
    const fetchOptions: RequestInit = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    };

    if (typeof window === "undefined" && !options?.cache) {
      Object.assign(fetchOptions, { next: { revalidate: 15 } });
    }

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      console.warn(`[Storefront API] ${cleanEndpoint} returned status ${response.status}`);
      return null;
    }

    const json = await response.json();
    return json.success ? json.data : null;
  } catch (error) {
    console.warn(`[Storefront API] Notice for ${cleanEndpoint}:`, (error as Error)?.message || error);
    return null;
  }
}

// 1. Fetch Products
export async function getStoreProducts(
  categorySlug?: string,
  limit: number = 30,
  search?: string,
  sortBy?: string,
): Promise<Product[]> {
  try {
    const query = new URLSearchParams();
    if (categorySlug && categorySlug !== "all" && categorySlug !== "All" && categorySlug !== "All products") {
      query.append("category", categorySlug);
    }
    if (search) query.append("q", search);
    if (sortBy) query.append("sortBy", sortBy);
    query.append("limit", limit.toString());

    const data = await fetchStorefront(`products?${query.toString()}`);
    if (Array.isArray(data)) {
      return data.map((p) => normalizeProduct(p));
    }
  } catch {
    // Handled below with fallback
  }

  // Fallback
  let filtered = [...FALLBACK_PRODUCTS];
  if (categorySlug && categorySlug !== "all" && categorySlug !== "All" && categorySlug !== "All products") {
    filtered = filtered.filter(
      (p) =>
        p.category?.slug === categorySlug ||
        p.category?.name.toLowerCase() === categorySlug.toLowerCase() ||
        p.category?.name.toLowerCase().includes(categorySlug.toLowerCase()),
    );
  }
  if (search) {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        (p.description && p.description.toLowerCase().includes(term)),
    );
  }
  if (sortBy === "price_asc") {
    filtered.sort((a, b) => a.basePrice - b.basePrice);
  } else if (sortBy === "price_desc") {
    filtered.sort((a, b) => b.basePrice - a.basePrice);
  } else if (sortBy === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  return filtered.map((p) => normalizeProduct(p));
}

// 2. Fetch Single Product
export async function getStoreProductBySlug(slug: string): Promise<Product | null> {
  try {
    const data = await fetchStorefront(`products?slug=${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (Array.isArray(data) && data.length > 0) return normalizeProduct(data[0]);
    if (Array.isArray(data) && data.length === 0) return null;
    if (data && typeof data === "object" && !Array.isArray(data)) return normalizeProduct(data);
  } catch {
    // Handled below with fallback
  }

  const fallback = FALLBACK_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
  return fallback ? normalizeProduct(fallback) : null;
}

// 3. Fetch Categories
export async function getStoreCategories(): Promise<StoreCategory[]> {
  try {
    const data = await fetchStorefront("filters");
    if (data && Array.isArray(data.categories) && data.categories.length > 0) {
      return data.categories;
    }
  } catch {
    // Handled below with fallback
  }

  return FALLBACK_CATEGORIES;
}

// 4. Fetch Store Settings
export async function getStoreSettings(): Promise<StoreSettings> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/settings`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return json.data;
      }
    }
  } catch {
    // Default fallback
  }

  return {
    storeName: "DrCleanX",
    currency: "INR",
    isCodEnabled: true,
    paymentProvider: "none",
    flatShippingRate: 49,
  };
}

// 5. Fetch Reviews (Optionally filtered by productId)
export async function getStoreReviews(productId?: string): Promise<StoreReview[]> {
  try {
    const endpoint = productId
      ? `${BACKEND_URL}/api/storefront/${STORE_SLUG}/reviews?productId=${productId}`
      : `${BACKEND_URL}/api/storefront/${STORE_SLUG}/reviews`;

    const res = await fetch(endpoint, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data;
      }
    }
  } catch {
    // Handled below with fallback
  }

  return FALLBACK_REVIEWS;
}

// 6. Submit Review
export async function submitStoreReview(payload: {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  rating: number;
  text: string;
  productId?: string;
}) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { success: false, error: json?.error || json?.message || `Review submission failed (${res.status})` };
    }
    return json;
  } catch (e) {
    console.error("Failed to submit review:", e);
    return { success: false, error: "Network error submitting review" };
  }
}

// 7. Submit Checkout Order
export async function submitStoreOrder(payload: {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  paymentMethod: "COD" | "ONLINE";
  items: { productId: string; variantId?: string; quantity: number; price: number }[];
}) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { success: false, error: json?.error || json?.message || `Checkout failed (${res.status})` };
    }
    return json;
  } catch (e) {
    console.error("Failed to submit order:", e);
    return { success: false, error: "Failed to connect to checkout service." };
  }
}

// 8. Submit Lead / Inquiry
export async function submitStoreLead(payload: {
  name: string;
  phone: string;
  address?: string;
  message?: string;
}) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        address: payload.address?.trim() || "Tarakeswar, Hooghly, West Bengal",
        message: payload.message?.trim() || "",
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { success: false, error: json?.error || json?.message || `Request failed (${res.status})` };
    }
    return json;
  } catch (e) {
    console.error("Failed to submit lead:", e);
    return { success: false, error: "Network error submitting lead inquiry." };
  }
}

// Helper to normalize product format
export function normalizeProduct(raw: unknown): Product {
  const p = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;

  let specs: ProductSpecification[] = [];
  if (typeof p.specifications === "string") {
    try {
      specs = JSON.parse(p.specifications);
    } catch {
      specs = [];
    }
  } else if (Array.isArray(p.specifications)) {
    specs = p.specifications as ProductSpecification[];
  }

  const variants = Array.isArray(p.variants) ? (p.variants as ProductVariant[]) : [];
  const firstVariant = variants.length > 0 ? variants[0] : null;
  const sku = firstVariant?.sku || (typeof p.sku === "string" ? p.sku : `DCX-${String(p.slug || "").toUpperCase()}`);
  const inStock = firstVariant ? firstVariant.stockQuantity > 0 : Boolean(p.inStock ?? true);

  let media: ProductMedia[] = [];
  if (Array.isArray(p.media) && p.media.length > 0) {
    media = p.media as ProductMedia[];
  } else if (typeof p.image === "string") {
    media = [{ id: "m-def", url: p.image, mediaType: "image", sortOrder: 0 }];
  } else {
    media = [{ id: "m-def", url: "/products/glass-cleaner-single.jpg", mediaType: "image", sortOrder: 0 }];
  }

  const basePrice = Number(p.basePrice || 0);
  const discountPrice = p.discountPrice ? Number(p.discountPrice) : undefined;

  return {
    id: String(p.id || p.slug || ""),
    name: String(p.name || ""),
    slug: String(p.slug || p.id || ""),
    sku,
    description: typeof p.description === "string" ? p.description : null,
    basePrice,
    discountPrice,
    isFeatured: Boolean(p.isFeatured),
    categoryId: typeof p.categoryId === "string" ? p.categoryId : null,
    category: (p.category && typeof p.category === "object" ? p.category : null) as ProductCategory | null,
    brand: typeof p.brand === "string" ? p.brand : "DrCleanX",
    media,
    variants,
    specifications: specs,
    inStock,
  };
}
