"use client";

import Image from "next/image";
import { Star, CheckCircle, MessageCircle, Send } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { getStoreReviews } from "@/lib/api/client";
import { submitReviewAction } from "@/lib/actions";
import type { StoreReview } from "@/lib/api/fallback-data";

const AVATAR_PLACEHOLDERS = [
  "/review-priya-sample.png",
  "/review-anik-sample.png",
  "/review-moumita-sample.png",
];

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <span
      aria-label={onChange ? "Select rating" : `${value} out of 5 stars`}
      className="cr-star-row"
      role={onChange ? "group" : undefined}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const filled = (hover || value) > i;
        return onChange ? (
          <button
            aria-label={`${i + 1} star`}
            className="cr-star-btn"
            key={i}
            onClick={() => onChange(i + 1)}
            onMouseEnter={() => setHover(i + 1)}
            onMouseLeave={() => setHover(0)}
            type="button"
          >
            <Star aria-hidden fill={filled ? "currentColor" : "none"} size={20} strokeWidth={1.5} />
          </button>
        ) : (
          <Star aria-hidden fill="currentColor" key={i} size={15} strokeWidth={1.5} />
        );
      })}
    </span>
  );
}

function ReviewCard({ review, index }: { review: StoreReview; index: number }) {
  const avatar = AVATAR_PLACEHOLDERS[index % AVATAR_PLACEHOLDERS.length];
  return (
    <article className="customer-review-card">
      <div aria-label={`${review.rating} out of 5 stars`} className="customer-review-rating" role="img">
        <span className="customer-review-stars">
          <StarRating value={review.rating} />
        </span>
        <span className="customer-review-score">{review.rating}.0</span>
      </div>

      <p className="customer-review-quote">&ldquo;{review.text}&rdquo;</p>

      <footer className="customer-review-author">
        <div className="customer-review-avatar">
          <Image alt={review.customerName} fill sizes="56px" src={avatar} />
        </div>
        <div>
          <p className="customer-review-name">
            {review.customerName}
            {review.isVerified && (
              <span className="cr-verified" title="Verified purchase">
                <CheckCircle aria-label="Verified purchase" size={12} />
              </span>
            )}
          </p>
          <p className="customer-review-location">{review.location || "West Bengal"}</p>
        </div>
      </footer>

      {review.adminReply && (
        <div className="cr-admin-reply">
          <p className="cr-admin-reply-label">
            <MessageCircle aria-hidden size={13} />
            Response from Dr Cleanx
          </p>
          <p className="cr-admin-reply-text">{review.adminReply}</p>
        </div>
      )}
    </article>
  );
}

type FormState = "idle" | "submitting" | "success" | "error";

export function CustomerReviews({ initialReviews }: { initialReviews?: StoreReview[] } = {}) {
  const [reviews, setReviews] = useState<StoreReview[]>(initialReviews || []);
  const [loading, setLoading] = useState(!initialReviews || initialReviews.length === 0);
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  const fetchReviews = useCallback(async () => {
    try {
      const data = await getStoreReviews();
      if (data && data.length > 0) {
        setReviews(data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !text.trim() || rating < 1) return;
    setFormState("submitting");
    setErrorMsg("");
    try {
      const res = await submitReviewAction({
        name: name.trim(),
        email: email.trim(),
        location: location.trim(),
        rating,
        text: text.trim(),
      });
      if (res?.success) {
        setFormState("success");
        setName("");
        setEmail("");
        setLocation("");
        setText("");
        setRating(5);
        setTimeout(() => fetchReviews(), 1500);
      } else {
        setFormState("error");
        setErrorMsg(res?.error || "Something went wrong. Please try again.");
      }
    } catch {
      setFormState("error");
      setErrorMsg("Could not connect. Please try again.");
    }
  }

  return (
    <section aria-labelledby="customer-reviews-title" className="customer-reviews" id="customer-reviews">
      <div className="customer-reviews-inner">
        <header className="customer-reviews-heading">
          <p className="customer-reviews-eyebrow">
            <span aria-hidden="true" />
            Notes from the neighborhood
          </p>
          <h2 className="customer-reviews-title" id="customer-reviews-title">
            A little love for a <span>cleaner home.</span>
          </h2>
          <p className="customer-reviews-description">
            Everyday products, thoughtful details, and the difference they make at home.
          </p>
        </header>

        {loading ? (
          <p className="cr-loading">Loading reviews…</p>
        ) : (
          <ul aria-label="Customer reviews" className="customer-reviews-grid">
            {reviews.map((review, i) => (
              <li className="customer-reviews-item" key={review.id}>
                <ReviewCard index={i} review={review} />
              </li>
            ))}
          </ul>
        )}

        <div className="cr-submit-section">
          {!showForm && formState !== "success" && (
            <button className="cr-toggle-btn" onClick={() => setShowForm(true)} type="button">
              Write a review
            </button>
          )}

          {formState === "success" && (
            <div className="cr-success-msg" role="status">
              <CheckCircle aria-hidden size={18} />
              Thank you! Your review has been submitted and will appear after approval.
            </div>
          )}

          {showForm && formState !== "success" && (
            <form className="cr-form" noValidate onSubmit={handleSubmit}>
              <h3 className="cr-form-title">Share your experience</h3>

              <div className="cr-form-row">
                <label className="cr-label" htmlFor="cr-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  className="cr-input"
                  id="cr-name"
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Priya S."
                  required
                  type="text"
                  value={name}
                />
              </div>

              <div className="cr-form-row">
                <label className="cr-label" htmlFor="cr-email">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  className="cr-input"
                  id="cr-email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={email}
                />
              </div>

              <div className="cr-form-row">
                <label className="cr-label" htmlFor="cr-location">
                  City / Location
                </label>
                <input
                  className="cr-input"
                  id="cr-location"
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Kolkata"
                  type="text"
                  value={location}
                />
              </div>

              <div className="cr-form-row">
                <span className="cr-label">
                  Rating <span aria-hidden="true">*</span>
                </span>
                <StarRating onChange={setRating} value={rating} />
              </div>

              <div className="cr-form-row">
                <label className="cr-label" htmlFor="cr-text">
                  Your review <span aria-hidden="true">*</span>
                </label>
                <textarea
                  className="cr-textarea"
                  id="cr-text"
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Tell us what you think about Dr Cleanx products…"
                  required
                  rows={4}
                  value={text}
                />
              </div>

              {formState === "error" && (
                <p className="cr-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <div className="cr-form-actions">
                <button
                  className="cr-cancel-btn"
                  onClick={() => {
                    setShowForm(false);
                    setFormState("idle");
                    setErrorMsg("");
                  }}
                  type="button"
                >
                  Cancel
                </button>
                <button className="cr-submit-btn" disabled={formState === "submitting"} type="submit">
                  <Send aria-hidden size={14} />
                  {formState === "submitting" ? "Submitting…" : "Submit review"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
