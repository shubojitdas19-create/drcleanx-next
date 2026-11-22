"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { getStoreProducts, type Product } from "@/lib/api/client";
import { FALLBACK_PRODUCTS } from "@/lib/api/fallback-data";

type SearchModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const POPULAR_SEARCHES = [
  "Glass Cleaner",
  "Floor Cleaner",
  "Toilet Cleaner",
  "Dishwash Gel",
  "Kitchen Degreaser",
  "Bathroom Descaler",
  "Fabric Freshener",
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [allProducts, setAllProducts] = useState<Product[]>(FALLBACK_PRODUCTS);

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    // Focus input on open
    setTimeout(() => inputRef.current?.focus(), 50);
    document.body.style.overflow = "hidden";

    // Fetch latest products
    getStoreProducts(undefined, 100).then((data) => {
      if (data && data.length > 0) {
        setAllProducts(data);
      }
    });

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        handleClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return allProducts.filter((p) => {
      const matchName = p.name.toLowerCase().includes(term);
      const matchCat = p.category?.name.toLowerCase().includes(term);
      const matchDesc = p.description?.toLowerCase().includes(term);
      const matchSku = p.sku?.toLowerCase().includes(term);
      return matchName || matchCat || matchDesc || matchSku;
    });
  }, [query, allProducts]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    handleClose();
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  }

  function handleSelectProduct(slug: string) {
    handleClose();
    router.push(`/shop/${slug}`);
  }

  function handleSelectChip(chip: string) {
    setQuery(chip);
    inputRef.current?.focus();
  }

  if (!isOpen) return null;

  return (
    <div
      aria-labelledby="search-modal-title"
      aria-modal="true"
      className="search-modal-overlay"
      onClick={handleClose}
      role="dialog"
    >
      <div
        className="search-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header / input */}
        <form className="search-modal-form" onSubmit={handleSearchSubmit}>
          <Search aria-hidden="true" className="search-modal-icon" size={22} />
          <input
            aria-label="Search all products"
            className="search-modal-input"
            id="search-modal-title"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search glass cleaner, floor cleaner, dishwash..."
            ref={inputRef}
            type="search"
            value={query}
          />
          {query ? (
            <button
              aria-label="Clear search text"
              className="search-modal-clear-btn"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              type="button"
            >
              <X size={18} />
            </button>
          ) : null}
          <button
            aria-label="Close search"
            className="search-modal-close-btn"
            onClick={handleClose}
            type="button"
          >
            <span className="search-modal-esc">ESC</span>
            <X size={20} />
          </button>
        </form>

        {/* Content body */}
        <div className="search-modal-body">
          {/* If typing and results found */}
          {query.trim() && filteredProducts.length > 0 ? (
            <div className="search-results-section">
              <div className="search-results-header">
                <span className="search-results-count">
                  {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
                </span>
                <Link
                  className="search-view-all-link"
                  href={`/shop?q=${encodeURIComponent(query.trim())}`}
                  onClick={handleClose}
                >
                  View in shop <ArrowRight aria-hidden="true" size={14} />
                </Link>
              </div>
              <ul className="search-results-list" role="listbox">
                {filteredProducts.slice(0, 6).map((product) => {
                  const image = product.media?.[0]?.url || "/drcleanx-glass-cleaner.png";
                  const size = product.variants?.[0]?.title || "500 ml";
                  return (
                    <li
                      aria-selected={false}
                      className="search-result-item"
                      key={product.id}
                      onClick={() => handleSelectProduct(product.slug || product.id)}
                      role="option"
                    >
                      <div className="search-result-image">
                        <Image
                          alt={product.name}
                          className="object-contain"
                          fill
                          sizes="60px"
                          src={image}
                        />
                      </div>
                      <div className="search-result-info">
                        <p className="search-result-category">
                          {product.category?.name || "Home Care"}
                        </p>
                        <h4 className="search-result-name">{product.name}</h4>
                        <p className="search-result-size">{size}</p>
                      </div>
                      <div className="search-result-action">
                        <span className="search-result-price">₹{product.basePrice}</span>
                        <span className="search-result-arrow">
                          <ArrowRight aria-hidden="true" size={16} />
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          {/* If typing but no results found */}
          {query.trim() && filteredProducts.length === 0 ? (
            <div className="search-empty-state">
              <p className="search-empty-title">No products found for &ldquo;{query}&rdquo;</p>
              <p className="search-empty-hint">Try checking for typos or search for floor, glass, toilet, or kitchen.</p>
              <Link
                className="search-empty-all-link"
                href="/shop"
                onClick={handleClose}
              >
                Browse all products <ArrowRight aria-hidden="true" size={14} />
              </Link>
            </div>
          ) : null}

          {/* Popular searches suggestions */}
          {!query.trim() ? (
            <div className="search-suggestions-section">
              <div className="search-suggestions-header">
                <Sparkles aria-hidden="true" size={15} />
                <span>Popular searches</span>
              </div>
              <div className="search-chips-grid">
                {POPULAR_SEARCHES.map((chip) => (
                  <button
                    className="search-chip"
                    key={chip}
                    onClick={() => handleSelectChip(chip)}
                    type="button"
                  >
                    <Search aria-hidden="true" size={13} />
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
