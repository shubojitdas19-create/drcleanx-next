"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { submitLeadAction } from "@/lib/actions";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;

    setIsLoading(true);
    setErrorMsg("");

    try {
      const result = await submitLeadAction({
        name: "Newsletter Subscriber",
        phone: "N/A",
        message: `Newsletter subscription request for: ${cleanEmail}`,
        address: "Tarakeswar, Hooghly",
      });

      if (result && result.success !== false) {
        setIsSuccess(true);
        setEmail("");
      } else {
        setErrorMsg("Failed to subscribe. Please try again.");
      }
    } catch {
      setErrorMsg("Failed to connect to server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="newsletter-success-panel" style={{ padding: "16px", borderRadius: "10px", background: "rgba(12, 142, 152, 0.12)", color: "#102b43" }}>
        <p style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, margin: 0 }}>
          <Check size={18} color="#0c8e98" /> You&apos;re subscribed to DrCleanX!
        </p>
        <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#536d7d" }}>
          Use promo code <strong style={{ color: "#0759c7" }}>FIRST10</strong> at checkout for 10% off your order.
        </p>
      </div>
    );
  }

  return (
    <>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <input
          autoComplete="email"
          className="newsletter-input"
          id="newsletter-email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
          type="email"
          value={email}
        />
        <button className="newsletter-submit" disabled={isLoading} type="submit">
          {isLoading ? <Loader2 className="animate-spin" size={16} /> : "Subscribe"}
        </button>
      </form>
      {errorMsg ? (
        <p style={{ color: "#e40046", fontSize: "12px", marginTop: "6px" }}>{errorMsg}</p>
      ) : null}
      <p className="newsletter-guarantee">
        No spam, ever. We only send occasional updates, cleaning tips, and special offers.
      </p>
    </>
  );
}
