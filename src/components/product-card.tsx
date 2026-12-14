import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { AutoSlideImage } from "@/components/auto-slide-image";

export type StoreProduct = {
  id: string;
  name: string;
  category: string;
  size: string;
  price: string;
  description: string;
  image: string;
  images?: string[];
  imageAlt: string;
  photoBackground?: boolean;
};

type ProductCardProps = {
  product: StoreProduct;
  isAdded: boolean;
  onAdd: (product: StoreProduct) => void;
};

export function ProductCard({ product, isAdded, onAdd }: ProductCardProps) {
  const productHref = `/shop/${product.id}`;
  const productImages = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <article className="product-card">
      <Link
        aria-label={`View details for ${product.name}`}
        className="product-card-art-link"
        href={productHref}
      >
        <div
          className={`product-card-art${product.photoBackground ? " product-card-art--photographic" : ""}`}
        >
          <span className="product-category-tag">{product.category}</span>
          <span className="product-size-chip">{product.size}</span>
          <div className="product-image-wrap">
            <AutoSlideImage
              alt={product.imageAlt}
              imageClassName="product-card-image"
              images={productImages}
              sizes="(max-width: 680px) 42vw, (max-width: 1100px) 46vw, 24vw"
            />
          </div>
        </div>
      </Link>
      <div className="product-card-content">
        <p className="product-card-brand">DRCLEANX HOME CARE</p>
        <h3 className="product-card-title">
          <Link className="product-card-title-link" href={productHref}>
            {product.name}
          </Link>
        </h3>
        <p className="product-card-description">{product.description}</p>
        <div className="product-card-price-row">
          <span className="product-card-price">{product.price}</span>
          <span className="product-card-pack">per pack</span>
        </div>
        <button
          aria-label={isAdded ? `${product.name} added to your bag` : `Add ${product.name} to cart`}
          className={`product-add-button${isAdded ? " is-added" : ""}`}
          onClick={() => onAdd(product)}
          type="button"
        >
          {isAdded ? <Check aria-hidden="true" size={17} /> : <ShoppingBag aria-hidden="true" size={17} />}
          {isAdded ? "Added to Bag" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
