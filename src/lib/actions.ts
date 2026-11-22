"use server";

import {
  submitStoreLead,
  submitStoreOrder,
  submitStoreReview,
  getStoreProducts,
  type Product,
} from "./api/client";

export async function submitLeadAction(payload: {
  name: string;
  phone: string;
  address?: string;
  message?: string;
}) {
  try {
    return await submitStoreLead(payload);
  } catch (error) {
    console.error("submitLeadAction Error:", error);
    return { success: false, error: "Failed to submit inquiry. Please try again." };
  }
}

export async function submitOrderAction(payload: {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  paymentMethod: "COD" | "ONLINE";
  items: { productId: string; variantId?: string; quantity: number; price: number }[];
}) {
  try {
    return await submitStoreOrder(payload);
  } catch (error) {
    console.error("submitOrderAction Error:", error);
    return { success: false, error: "Failed to connect to checkout service. Please try again." };
  }
}

export async function submitReviewAction(payload: {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  rating: number;
  text: string;
  productId?: string;
}) {
  try {
    return await submitStoreReview(payload);
  } catch (error) {
    console.error("submitReviewAction Error:", error);
    return { success: false, error: "Failed to submit review. Please try again." };
  }
}

export async function filterProductsAction(categorySlug: string): Promise<Product[]> {
  try {
    return await getStoreProducts(categorySlug);
  } catch (error) {
    console.error("filterProductsAction Error:", error);
    return [];
  }
}
