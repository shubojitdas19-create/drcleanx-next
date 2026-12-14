"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Check, Loader2, ShieldCheck } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { CartOrderSummary } from "@/components/cart-order-summary";
import { CartProgress } from "@/components/cart-progress";
import { NewsletterFooter } from "@/components/newsletter-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { submitOrderAction } from "@/lib/actions";
import { getStoreSettings, type StoreSettings } from "@/lib/api/client";

type PaymentMethod = "delivery" | "online-preview";

type CompletedOrder = {
  orderNumber: string;
  itemCount: number;
  subtotal: number;
};

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function CheckoutPage() {
  const { items, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("delivery");
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);

  useEffect(() => {
    getStoreSettings().then(setStoreSettings).catch(() => {});
  }, []);

  async function handleCheckoutSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const customerName = String(formData.get("name") || "").trim();
    const customerPhone = String(formData.get("phone") || "").trim();
    const customerEmail = String(formData.get("email") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const state = String(formData.get("state") || "").trim();
    const postalCode = String(formData.get("postalCode") || "").trim();
    const landmark = String(formData.get("landmark") || "").trim();
    const deliveryNote = String(formData.get("deliveryNote") || "").trim();

    if (!customerName || !address || !city || !state) {
      setSubmitError("Please fill in your full name and complete delivery address.");
      setIsSubmitting(false);
      return;
    }

    if (!/^[+]?[0-9\s-]{10,15}$/.test(customerPhone)) {
      setSubmitError("Please enter a valid 10-digit mobile number.");
      setIsSubmitting(false);
      return;
    }

    if (!/^[0-9]{6}$/.test(postalCode)) {
      setSubmitError("Please enter a valid 6-digit PIN code.");
      setIsSubmitting(false);
      return;
    }

    const shippingAddress = `${address}, ${landmark ? landmark + ", " : ""}${city}, ${state} - ${postalCode}${
      deliveryNote ? " (Note: " + deliveryNote + ")" : ""
    }`;

    const subtotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
    const shipping = subtotal >= 499 ? 0 : 49;
    const totalAmount = subtotal + shipping;

    const orderItems = items.map((item) => ({
      productId: item.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      price: item.unitPrice,
    }));

    try {
      const res = await submitOrderAction({
        customerName,
        customerEmail: customerEmail || undefined,
        customerPhone,
        shippingAddress,
        totalAmount,
        paymentMethod: paymentMethod === "delivery" ? "COD" : "ONLINE",
        items: orderItems,
      });

      if (!res || res.success === false || res.error || !res.orderNumber) {
        setSubmitError(res?.error || "Could not place order. Please check your details and try again.");
        setIsSubmitting(false);
        return;
      }

      // If online payment with Razorpay
      if (paymentMethod === "online-preview") {
        const razorpayKey = res.gatewayKeyId || storeSettings?.gatewayKeyId;
        if (!res.razorpayOrderId || !razorpayKey) {
          setSubmitError("Online payment gateway is currently unavailable. Please choose Cash on Delivery.");
          setIsSubmitting(false);
          return;
        }
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        script.onload = () => {
          const RazorpayWindow = (
            window as unknown as {
              Razorpay: new (opts: Record<string, unknown>) => { open: () => void };
            }
          ).Razorpay;

          if (RazorpayWindow) {
            const rzp = new RazorpayWindow({
              key: razorpayKey,
              amount: Math.round(totalAmount * 100),
              currency: storeSettings?.currency || "INR",
              name: "drcleanx",
              description: `Order ${res.orderNumber}`,
              order_id: res.razorpayOrderId,
              handler: () => {
                setCompletedOrder({
                  orderNumber: res.orderNumber,
                  itemCount: items.reduce((t, i) => t + i.quantity, 0),
                  subtotal,
                });
                clearCart();
                setIsSubmitting(false);
              },
              prefill: {
                name: customerName,
                email: customerEmail,
                contact: customerPhone,
              },
              theme: { color: "#0c8e98" },
              modal: {
                ondismiss: () => {
                  setSubmitError("Payment was cancelled. Your order has not been completed.");
                  setIsSubmitting(false);
                },
              },
            });
            rzp.open();
          } else {
            setSubmitError("Could not load payment gateway. Please try again or use Cash on Delivery.");
            setIsSubmitting(false);
          }
        };
        script.onerror = () => {
          setSubmitError("Failed to connect to Razorpay. Please check your internet connection or use Cash on Delivery.");
          setIsSubmitting(false);
        };
        document.body.appendChild(script);
        return;
      }

      // COD Success
      setCompletedOrder({
        orderNumber: res.orderNumber,
        itemCount: items.reduce((total, item) => total + item.quantity, 0),
        subtotal,
      });
      clearCart();
    } catch {
      setSubmitError("Failed to connect to checkout service. Please check your network and try again.");
    } finally {
      if (paymentMethod === "delivery") {
        setIsSubmitting(false);
      }
    }
  }

  return (
    <>
      <StorefrontHeader />
      <main className="flow-page">
        <div className="flow-container">
          {completedOrder ? (
            <>
              <CartProgress current="complete" />
              <section aria-labelledby="checkout-complete-title" className="checkout-confirmation">
                <span className="checkout-confirmation-icon"><Check aria-hidden="true" size={29} /></span>
                <p className="flow-eyebrow">Order confirmed</p>
                <h1 id="checkout-complete-title">Thank you for your order!</h1>
                <p>Your order has been placed with DrCleanX. We will prepare your essentials for dispatch shortly.</p>
                <p className="confirmation-order-number">Order reference <strong>{completedOrder.orderNumber}</strong></p>
                <div className="confirmation-summary">
                  <span>{completedOrder.itemCount} {completedOrder.itemCount === 1 ? "item" : "items"}</span>
                  <span>Items subtotal {priceFormatter.format(completedOrder.subtotal)}</span>
                  <span>{paymentMethod === "delivery" ? "Cash on delivery" : "Online payment"}</span>
                </div>
                <Link className="flow-primary-link" href="/shop">Continue shopping</Link>
              </section>
            </>
          ) : items.length === 0 ? (
            <section aria-labelledby="empty-checkout-title" className="empty-cart-card">
              <span className="empty-cart-icon"><ShieldCheck aria-hidden="true" size={26} /></span>
              <h1 id="empty-checkout-title">Your bag is empty</h1>
              <p>Add an item to your bag before starting checkout.</p>
              <Link className="flow-primary-link" href="/shop">Browse products</Link>
            </section>
          ) : (
            <>
              <CartProgress current="checkout" />
              <header className="flow-page-heading">
                <p className="flow-eyebrow">Almost there</p>
                <h1>Delivery &amp; checkout</h1>
                <p>Enter delivery details to complete your order with DrCleanX.</p>
              </header>
              <form className="flow-layout checkout-layout" onSubmit={handleCheckoutSubmit}>
                <div className="checkout-form-panel">
                  <section aria-labelledby="contact-heading" className="checkout-section">
                    <header className="checkout-section-heading">
                      <span className="checkout-section-number">1</span>
                      <h2 id="contact-heading">Contact details</h2>
                    </header>
                    <div className="checkout-form-grid">
                      <div className="checkout-field">
                        <label htmlFor="checkout-name">Full name</label>
                        <input autoComplete="name" id="checkout-name" name="name" placeholder="Your name" required />
                      </div>
                      <div className="checkout-field">
                        <label htmlFor="checkout-phone">Mobile number</label>
                        <input autoComplete="tel" id="checkout-phone" inputMode="tel" name="phone" pattern="[+]?[0-9 -]{10,15}" placeholder="10-digit mobile number" required title="Enter a valid phone number" type="tel" />
                      </div>
                      <div className="checkout-field checkout-field--full">
                        <label htmlFor="checkout-email">Email address</label>
                        <input autoComplete="email" id="checkout-email" name="email" placeholder="you@example.com" required type="email" />
                      </div>
                    </div>
                  </section>

                  <section aria-labelledby="delivery-heading" className="checkout-section">
                    <header className="checkout-section-heading">
                      <span className="checkout-section-number">2</span>
                      <h2 id="delivery-heading">Delivery address</h2>
                    </header>
                    <div className="checkout-form-grid">
                      <div className="checkout-field checkout-field--full">
                        <label htmlFor="checkout-address">Address</label>
                        <input autoComplete="street-address" id="checkout-address" name="address" placeholder="House number and street" required />
                      </div>
                      <div className="checkout-field">
                        <label htmlFor="checkout-city">City</label>
                        <input autoComplete="address-level2" id="checkout-city" name="city" placeholder="City" required />
                      </div>
                      <div className="checkout-field">
                        <label htmlFor="checkout-state">State</label>
                        <input autoComplete="address-level1" id="checkout-state" name="state" placeholder="West Bengal" required />
                      </div>
                      <div className="checkout-field">
                        <label htmlFor="checkout-postal">PIN code</label>
                        <input autoComplete="postal-code" id="checkout-postal" inputMode="numeric" maxLength={6} minLength={6} name="postalCode" pattern="[0-9]{6}" placeholder="6-digit PIN code" required title="Enter a 6-digit PIN code" />
                      </div>
                      <div className="checkout-field">
                        <label htmlFor="checkout-landmark">Landmark <span>(optional)</span></label>
                        <input id="checkout-landmark" name="landmark" placeholder="Nearby landmark" />
                      </div>
                      <div className="checkout-field checkout-field--full">
                        <label htmlFor="checkout-note">Delivery note <span>(optional)</span></label>
                        <textarea id="checkout-note" name="deliveryNote" placeholder="Any useful delivery instructions?" rows={2} />
                      </div>
                    </div>
                  </section>

                  <section aria-labelledby="payment-heading" className="checkout-section">
                    <header className="checkout-section-heading">
                      <span className="checkout-section-number">3</span>
                      <h2 id="payment-heading">Payment preference</h2>
                    </header>
                    <fieldset className="checkout-payment-options">
                      <legend className="sr-only">Choose a payment method</legend>
                      <label className="checkout-payment-option">
                        <input checked={paymentMethod === "delivery"} name="paymentMethod" onChange={() => setPaymentMethod("delivery")} type="radio" value="delivery" />
                        <span>Pay on delivery (Cash on Delivery) <small>Pay cash or UPI upon package arrival at your doorstep.</small></span>
                      </label>
                      <label className="checkout-payment-option">
                        <input checked={paymentMethod === "online-preview"} name="paymentMethod" onChange={() => setPaymentMethod("online-preview")} type="radio" value="online-preview" />
                        <span>Online payment <small>UPI, Credit/Debit cards, NetBanking via secure gateway.</small></span>
                      </label>
                    </fieldset>
                    {submitError ? (
                      <p style={{ color: "#e40046", marginTop: "12px", fontSize: "14px" }}>{submitError}</p>
                    ) : null}
                  </section>

                  <button className="flow-primary-link checkout-submit" disabled={isSubmitting} type="submit">
                    {isSubmitting ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                        <Loader2 className="animate-spin" size={17} /> Processing order...
                      </span>
                    ) : (
                      "Place order"
                    )}
                  </button>
                  <Link className="checkout-back-link" href="/cart">Return to bag</Link>
                </div>
                <CartOrderSummary items={items} mode="checkout" />
              </form>
            </>
          )}
        </div>
      </main>
      <NewsletterFooter />
    </>
  );
}
