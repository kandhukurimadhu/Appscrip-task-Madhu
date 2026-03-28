import React from 'react';
import ProductCard from './ProductCard';

const SkeletonCard = () => (
  <div className="skeleton-card" aria-hidden="true">
    <div className="skeleton-img" />
    <div className="skeleton-body">
      <div className="skeleton-line short" />
      <div className="skeleton-line medium" />
      <div className="skeleton-line short" />
    </div>
  </div>
);

const ChevronLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

/**
 * ProductGrid — renders the grid or list of ProductCard components.
 * Handles loading skeleton, empty state, and pagination.
 */
const ProductGrid = ({
  products,
  loading,
  viewMode,
  currentPage,
  totalPages,
  onPageChange,
  onClearFilters,
}) => {
  if (loading) {
    return (
      <section className="product-area" aria-label="Loading products" aria-busy="true">
        <div className={`product-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
          {Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)}
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="product-area">
        <div className="no-results" role="status">
          <h3>No products found</h3>
          <p>Try adjusting your filters or search terms.</p>
          <br />
          <button
            className="card-add"
            style={{ padding: '12px 24px' }}
            onClick={onClearFilters}
          >
            Clear All Filters
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="product-area" aria-label="Products">
      {/* Grid */}
      <div
        className={`product-grid ${viewMode === 'list' ? 'list-view' : ''}`}
        role="list"
      >
        {products.map(product => (
          <div key={product.id} role="listitem">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="pagination" aria-label="Pagination">
          <button
            className="page-btn"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <ChevronLeftIcon />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              className={`page-btn ${currentPage === p ? 'active' : ''}`}
              onClick={() => {
                onPageChange(p);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label={`Page ${p}`}
              aria-current={currentPage === p ? 'page' : undefined}
            >
              {p}
            </button>
          ))}

          <button
            className="page-btn"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <ChevronRightIcon />
          </button>
        </nav>
      )}
    </section>
  );
};

export default ProductGrid;
