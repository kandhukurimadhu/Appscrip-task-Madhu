import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

const FilterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

const GridIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const ListIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
    <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
    <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);

const ITEMS_PER_PAGE = 8;

const NAV_CATEGORY_MAP = {
  "Men's": "men's clothing",
  "Women's": "women's clothing",
  "Jewelry": "jewelery",
  "Electronics": "electronics",
};

/**
 * App — root component.
 * Manages global state: products, filters, pagination, search, view mode.
 * Fetches data from FakeStore API on mount.
 */
const App = () => {
  // Data
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('All');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [maxPrice, setMaxPrice] = useState(1000);

  // View + Sort
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch products from FakeStore API
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(r => r.json())
      .then(data => {
        setProducts(data);
        const max = Math.ceil(Math.max(...data.map(p => p.price)));
        setMaxPrice(max);
        setPriceRange([0, max]);
        setLoading(false);
      })
      .catch(err => {
        console.error('API error:', err);
        setLoading(false);
      });
  }, []);

  // Derived: unique categories
  const categories = [...new Set(products.map(p => p.category))];

  // Handlers
  const handleCategoryToggle = (cat) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  };

  const handleNavChange = (nav) => {
    setActiveNav(nav);
    setCurrentPage(1);
  };

  const handleSearchChange = (q) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  const handleRatingChange = (r) => {
    setMinRating(r);
    setCurrentPage(1);
  };

  const handlePriceChange = (range) => {
    setPriceRange(range);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setMinRating(0);
    setPriceRange([0, maxPrice]);
    setSearchQuery('');
    setActiveNav('All');
    setCurrentPage(1);
  };

  // Filter logic
  const filtered = products.filter(p => {
    const matchSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchCat = selectedCategories.length === 0 ||
      selectedCategories.includes(p.category);

    const matchRating = !minRating || (p.rating?.rate >= minRating);

    const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];

    const matchNav = activeNav === 'All' ||
      activeNav === 'Sale' ? (p.id % 3 === 0) :
      (NAV_CATEGORY_MAP[activeNav] ? p.category === NAV_CATEGORY_MAP[activeNav] : true);

    return matchSearch && matchCat && matchRating && matchPrice && matchNav;
  });

  // Sort logic
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':  return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating':     return (b.rating?.rate || 0) - (a.rating?.rate || 0);
      case 'name':       return a.title.localeCompare(b.title);
      default:           return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paged = sorted.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Active filter tags
  const activeFilters = [
    ...selectedCategories.map(c => ({
      label: c.charAt(0).toUpperCase() + c.slice(1),
      remove: () => handleCategoryToggle(c),
    })),
    ...(minRating ? [{
      label: `${minRating}+ Stars`,
      remove: () => handleRatingChange(0),
    }] : []),
    ...(priceRange[0] > 0 || priceRange[1] < maxPrice ? [{
      label: `$${priceRange[0]} – $${priceRange[1]}`,
      remove: () => handlePriceChange([0, maxPrice]),
    }] : []),
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="top-bar" role="banner">
        ✦ Free shipping on orders over $75 &nbsp;|&nbsp; Use code MUSE10 for 10% off your first order ✦
      </div>

      {/* Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        activeNav={activeNav}
        onNavChange={handleNavChange}
      />

      {/* Main */}
      <main className="page" role="main" id="main-content">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <span role="link" tabIndex={0}>Home</span>
          <span className="sep" aria-hidden="true">/</span>
          <span className="current" aria-current="page">Products</span>
        </nav>

        {/* Page Title */}
        <h1 className="page-title">Discover the Collection</h1>
        <p className="page-subtitle">
          Thoughtfully curated pieces for the discerning shopper
        </p>

        {/* Controls Bar */}
        <div className="controls-bar">
          <div className="controls-left">
            <button
              className={`filter-toggle ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(s => !s)}
              aria-expanded={showFilters}
              aria-controls="sidebar"
            >
              <FilterIcon />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            <span className="result-count">
              <strong>{sorted.length}</strong> products found
            </span>
          </div>

          <div className="controls-right">
            <span className="sort-label">Sort by:</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Name A–Z</option>
            </select>

            <div className="view-toggles" role="group" aria-label="View mode">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <GridIcon />
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <ListIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Tags */}
        {activeFilters.length > 0 && (
          <div className="active-filters" role="list" aria-label="Active filters">
            {activeFilters.map((f, i) => (
              <div key={i} className="filter-tag" role="listitem">
                {f.label}
                <button onClick={f.remove} aria-label={`Remove filter: ${f.label}`}>×</button>
              </div>
            ))}
            <button className="filter-reset" onClick={clearAllFilters}>
              Clear All
            </button>
          </div>
        )}

        {/* Main Layout: Sidebar + Products */}
        <div className="main-layout">
          {showFilters && (
            <Filters
              categories={categories}
              products={products}
              selectedCategories={selectedCategories}
              onCategoryToggle={handleCategoryToggle}
              priceRange={priceRange}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              minRating={minRating}
              onRatingChange={handleRatingChange}
            />
          )}

          <ProductGrid
            products={paged}
            loading={loading}
            viewMode={viewMode}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            onClearFilters={clearAllFilters}
          />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default App;
