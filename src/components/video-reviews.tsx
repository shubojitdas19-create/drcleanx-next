"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// Actual video files added by the brand owner
const VIDEO_FILES = [
  "/videos/customer-review-1.mp4",
  "/videos/customer-review-2.mp4",
];

const videoReviews = [
  { id: "review-1", name: "Dr Cleanx Review", location: "Customer", poster: "/products/home-care-trio.jpg", src: VIDEO_FILES[0] },
  { id: "review-2", name: "Dr Cleanx Review", location: "Customer", poster: "/products/floor-cleaner.jpg", src: VIDEO_FILES[1] },
  { id: "review-3", name: "Dr Cleanx Review", location: "Customer", poster: "/products/glass-toilet-pair.jpg", src: VIDEO_FILES[0] },
  { id: "review-4", name: "Dr Cleanx Review", location: "Customer", poster: "/products/dishwash-gel.jpg", src: VIDEO_FILES[1] },
];

type VideoReview = (typeof videoReviews)[number];

function VideoReviewCard({ review, index }: { review: VideoReview; index: number }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const label = `Play Dr Cleanx video review ${index + 1}`;

  return (
    <figure className="video-review-card">
      {isPlaying ? (
        <video
          aria-label={label}
          autoPlay
          className="video-review-player"
          controls
          playsInline
          poster={review.poster}
          src={review.src}
        />
      ) : (
        <button aria-label={label} className="video-review-thumb" onClick={() => setIsPlaying(true)} type="button">
          <Image alt="" className="object-cover" fill sizes="(max-width: 680px) 45vw, 25vw" src={review.poster} />
          <span aria-hidden="true" className="video-review-play">
            <Play fill="currentColor" size={22} />
          </span>
        </button>
      )}
      <figcaption className="video-review-caption">
        <p className="video-review-name">Dr Cleanx Customer Review</p>
        <p className="video-review-location">Video {index + 1}</p>
      </figcaption>
    </figure>
  );
}

export function VideoReviews() {
  return (
    <section aria-labelledby="video-reviews-title" className="video-reviews" id="video-reviews">
      <div className="home-section-inner">
        <header className="section-heading">
          <p className="section-eyebrow">Watch and see</p>
          <h2 className="section-title" id="video-reviews-title">Video reviews from our customers</h2>
          <p className="section-description">Real households, real results. Hear what they think after a few weeks at home.</p>
        </header>

        <ul aria-label="Customer video reviews" className="video-review-grid">
          {videoReviews.map((review, i) => (
            <li key={review.id}>
              <VideoReviewCard index={i} review={review} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
