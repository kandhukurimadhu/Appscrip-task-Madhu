import React, { useState } from 'react';

const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="12" height="12">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="10" height="10">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const StarRating = ({ rating }) => (
  <div className="stars">
    {Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>★</span>
    ))}
  </div>
);

const FilterSection = ({ title, children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="filter-section">
      <div
        className="filter-header"
        onClick={() => setOpen(o => !o)}
        role="button"
        aria-expanded={open}
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setOpen(o => !o)}
      >
        <span className="filter-title">{title}</span>
        <span className={`filter-chevron ${open ? 'open' : ''}`}>
          <ChevronIcon />
        </span>
      </div>
      {open && children}
    </div>
  );
};

const Filters = ({
  categories,
  products,
  selectedCategories,
  onCategoryToggle,
  priceRange,
  maxPrice,
  onPriceChange,
  minRating,
  onRatingChange,
}) => {
  return (
    <aside id="sidebar" className="sidebar" aria-label="Product filters">

      {/* Category Filter */}
      <FilterSection title="Category">
        <div className="filter-options">
          {categories.map(cat => (
            <label key={cat} className="filter-option">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => onCategoryToggle(cat)}
                aria-label={`Filter by ${cat}`}
              />
              <span className="custom-checkbox"><CheckIcon /></span>
              <span className="option-label">
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </span>
              <span className="option-count">
                ({products.filter(p => p.category === cat).length})
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Filter */}
      <FilterSection title="Price Range">
        <div className="price-range">
          <div className="price-inputs">
            <input
              type="number"
              className="price-input"
              value={priceRange[0]}
              min={0}
              max={priceRange[1]}
              onChange={e => onPriceChange([+e.target.value, priceRange[1]])}
              aria-label="Minimum price"
            />
            <span className="price-sep">–</span>
            <input
              type="number"
              className="price-input"
              value={priceRange[1]}
              min={priceRange[0]}
              max={maxPrice}
              onChange={e => onPriceChange([priceRange[0], +e.target.value])}
              aria-label="Maximum price"
            />
          </div>
          <input
            type="range"
            className="price-slider"
            min={0}
            max={maxPrice}
            value={priceRange[1]}
            onChange={e => onPriceChange([priceRange[0], +e.target.value])}
            aria-label="Maximum price slider"
          />
        </div>
      </FilterSection>

      {/* Rating Filter */}
      <FilterSection title="Customer Rating">
        <div className="star-filter">
          {[4, 3, 2, 1].map(r => (
            <div
              key={r}
              className={`star-option ${minRating === r ? 'selected' : ''}`}
              onClick={() => onRatingChange(minRating === r ? 0 : r)}
              role="radio"
              aria-checked={minRating === r}
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onRatingChange(minRating === r ? 0 : r)}
            >
              <StarRating rating={r} />
              <span className="star-label">& Up</span>
            </div>
          ))}
        </div>
      </FilterSection>
    </aside>
  );
};

export default Filters;
