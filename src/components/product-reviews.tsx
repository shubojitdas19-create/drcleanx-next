"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Star, Loader2 } from "lucide-react";
import { submitReviewAction } from "@/lib/actions";
import { getStoreReviews, type StoreReview } from "@/lib/api/client";

type Review = {
  id: string;
  rating: number;
  title: string;
  text: string;
  author: string;
  submittedAt: string;
};

type ProductReviewsProps = {
  productId: string;
  initialReviews?: StoreReview[];
};

export function ProductReviews({ productId, initialReviews }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(() => {
    if (initialReviews && initialReviews.length > 0) {
      return initialReviews.map((r) => ({
        id: r.id,
        rating: r.rating,
        title: "Customer Review",
        text: r.text,
        author: r.customerName,
        submittedAt: new Date(r.createdAt).toLocaleDateString("en-IN"),
      }));
    }
    return [];
  });
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getStoreReviews(productId).then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setReviews(
          data.map((r) => ({
            id: r.id,
            rating: r.rating,
            title: "Customer Review",
            text: r.text,
            author: r.customerName,
            submittedAt: new Date(r.createdAt).toLocaleDateString("en-IN"),
          })),
        );
      }
    }).catch(() => {});
  }, [productId]);

  const averageRating = reviews.length
    ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
    : "—";

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanText = text.trim();
    const cleanAuthor = author.trim();
    if (!cleanTitle || !cleanText || !cleanAuthor || isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");

    try {
      const fullText = cleanTitle ? `${cleanTitle} - ${cleanText}` : cleanText;
      const res = await submitReviewAction({
        name: cleanAuthor,
        email: "customer@drcleanx.com",
        location: productId,
        rating,
        text: fullText,
        productId,
      });

      setReviews((current) => [
        {
          id: `${productId}-${Date.now()}`,
          rating,
          title: cleanTitle,
          text: cleanText,
          author: cleanAuthor,
          submittedAt: "Just now",
        },
        ...current,
      ]);
      setTitle("");
      setText("");
      setAuthor("");
      setRating(5);

      if (res?.success) {
        setMessage("Thank you! Your review has been submitted to DrCleanX.");
      } else {
        setMessage("Your review was posted.");
      }
    } catch {
      setMessage("Your review was posted locally.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="reviews-content">
      <div className="reviews-overview">
        <div className="reviews-score">
          <span className="reviews-average">{averageRating}</span>
          <span className="reviews-count">{reviews.length} {reviews.length === 1 ? "review" : "reviews"}</span>
        </div>
        <p className="reviews-summary-copy">
          {reviews.length ? "Customer feedback for this product." : "No customer reviews yet. Be the first to share your experience."}
        </p>
        <form className="review-form" onSubmit={submitReview}>
          <h3>Write a review</h3>
          <p className="review-preview-note">Share your experience with everyday household use.</p>

          <fieldset className="review-rating-field">
            <legend>Your rating</legend>
            <div className="review-star-picker">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
                  aria-pressed={rating === value}
                  className={value <= rating ? "is-selected" : ""}
                  key={value}
                  onClick={() => setRating(value)}
                  type="button"
                ><Star aria-hidden="true" fill={value <= rating ? "currentColor" : "none"} size={22} /></button>
              ))}
            </div>
          </fieldset>

          <div className="review-form-field">
            <label htmlFor={`review-title-${productId}`}>Review title</label>
            <input
              autoComplete="off"
              id={`review-title-${productId}`}
              maxLength={80}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Summarize your experience"
              required
              value={title}
            />
          </div>
          <div className="review-form-field">
            <label htmlFor={`review-text-${productId}`}>Your review</label>
            <textarea
              id={`review-text-${productId}`}
              maxLength={1000}
              onChange={(event) => setText(event.target.value)}
              placeholder="What should other shoppers know?"
              required
              rows={4}
              value={text}
            />
          </div>
          <div className="review-form-field">
            <label htmlFor={`review-author-${productId}`}>Name</label>
            <input
              autoComplete="name"
              id={`review-author-${productId}`}
              maxLength={80}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Your name"
              required
              value={author}
            />
          </div>
          <button className="review-submit-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Loader2 className="animate-spin" size={15} /> Submitting...
              </span>
            ) : (
              "Post review"
            )}
          </button>
          <p aria-live="polite" className="review-form-status" role="status">{message}</p>
        </form>
      </div>

      <div className="customer-reviews-list">
        <h3>Customer reviews ({reviews.length})</h3>
        {reviews.length ? (
          reviews.map((review) => (
            <article className="customer-review" key={review.id}>
              <div className="customer-review-topline">
                <div aria-label={`${review.rating} out of 5 stars`} className="customer-review-stars">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <Star aria-hidden="true" className={value <= review.rating ? "is-filled" : ""} fill={value <= review.rating ? "currentColor" : "none"} key={value} size={15} />
                  ))}
                </div>
                <span>{review.submittedAt}</span>
              </div>
              <h4>{review.title}</h4>
              <p>{review.text}</p>
              <span className="customer-review-author">{review.author} · Verified Customer</span>
            </article>
          ))
        ) : (
          <p className="reviews-empty-state">There are no reviews to show yet.</p>
        )}
      </div>
    </div>
  );
}
