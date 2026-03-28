import React, { useState } from 'react';

const HeartIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" width="14" height="14">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const StarRating = ({ rating }) => (
  <div className="card-stars">
    {Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`card-star ${i < Math.round(rating) ? 'filled' : ''}`}>★</span>
    ))}
  </div>
);

/**
 * ProductCard component — displays a single product with image, title, price, rating, wishlist.
 * Supports both grid and list view modes.
 * Implements schema.org Product markup for SEO.
 */
const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);

  const isNew = product.id <= 5;
  const isOnSale = product.id % 3 === 0;
  const discountPrice = isOnSale ? (product.price * 0.8).toFixed(2) : null;

  return (
    <article
      className="product-card"
      itemScope
      itemType="https://schema.org/Product"
    >
      {/* Product Image */}
      <div className="card-image-wrap">
        <img
          src={product.image}
          alt={`Image of ${product.title}`}
          itemProp="image"
          loading="lazy"
        />

        {/* Badges */}
        {isNew && <span className="card-badge badge-new">New</span>}
        {isOnSale && !isNew && <span className="card-badge badge-sale">Sale</span>}

        {/* Wishlist */}
        <button
          className={`card-wishlist ${liked ? 'liked' : ''}`}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => setLiked(l => !l)}
        >
          <HeartIcon filled={liked} />
        </button>
      </div>

      {/* Card Body */}
      <div className="card-body">
        <p className="card-category">{product.category}</p>

        <h2 className="card-title" itemProp="name">
          {product.title}
        </h2>

        {/* Rating */}
        <div
          className="card-rating"
          itemProp="aggregateRating"
          itemScope
          itemType="https://schema.org/AggregateRating"
        >
          <meta itemProp="ratingValue" content={product.rating?.rate} />
          <meta itemProp="reviewCount" content={product.rating?.count} />
          <StarRating rating={product.rating?.rate || 4} />
          <span className="rating-count">({product.rating?.count || 0})</span>
        </div>

        {/* Price + CTA */}
        <div className="card-footer">
          <div>
            <span
              className="card-price"
              itemProp="price"
              content={isOnSale ? discountPrice : product.price}
            >
              ${isOnSale ? discountPrice : product.price.toFixed(2)}
            </span>
            <meta itemProp="priceCurrency" content="USD" />
            {isOnSale && (
              <div className="card-price-original">${product.price.toFixed(2)}</div>
            )}
          </div>
          <button
            className="card-add"
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
