"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type AutoSlideImageProps = {
  images: string[];
  alt: string;
  imageClassName?: string;
  sizes: string;
  priority?: boolean;
  intervalMs?: number;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
  showDots?: boolean;
};

/**
 * Renders a single product image, or an automatic horizontal slider when
 * multiple images are present (pausing on hover).
 */
export function AutoSlideImage({
  images,
  alt,
  imageClassName = "",
  sizes,
  priority = false,
  intervalMs = 2800,
  activeIndex,
  onIndexChange,
  showDots = true,
}: AutoSlideImageProps) {
  const validImages = images.length > 0 ? images : ["/drcleanx-glass-cleaner.png"];
  const count = validImages.length;
  const [internalIndex, setInternalIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isControlled = typeof activeIndex === "number";
  const currentIndex = (isControlled ? activeIndex : internalIndex) % count;

  useEffect(() => {
    if (count <= 1 || isHovered) return;

    const timer = window.setInterval(() => {
      if (isControlled) {
        onIndexChange?.((currentIndex + 1) % count);
      } else {
        setInternalIndex((prev) => (prev + 1) % count);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [count, isHovered, intervalMs, isControlled, currentIndex, onIndexChange]);

  if (count === 1) {
    return (
      <Image
        alt={alt}
        className={imageClassName}
        fill
        priority={priority}
        sizes={sizes}
        src={validImages[0]}
      />
    );
  }

  return (
    <div
      className="auto-slide-viewport"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="auto-slide-track"
        style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
      >
        {validImages.map((src, idx) => (
          <div className="auto-slide-slide" key={`${src}-${idx}`}>
            <Image
              alt={idx === 0 ? alt : `${alt} - view ${idx + 1}`}
              className={imageClassName}
              fill
              priority={priority && idx === 0}
              sizes={sizes}
              src={src}
            />
          </div>
        ))}
      </div>

      {showDots ? (
        <div aria-hidden="true" className="auto-slide-dots">
          {validImages.map((_, idx) => (
            <span
              className={`auto-slide-dot${idx === currentIndex ? " is-active" : ""}`}
              key={idx}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
