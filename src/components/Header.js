import React from 'react';

const Icons = {
  Search: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
      <circle cx="11" cy="11" r="7"/>
      <path d="m16.5 16.5 4 4"/>
    </svg>
  ),
  Cart: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  User: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  ),
};

const NAV_ITEMS = ["All", "Men's", "Women's", "Jewelry", "Electronics", "Sale"];

const Header = ({ searchQuery, onSearchChange, activeNav, onNavChange }) => {
  return (
    <header>
      <div className="header-inner">
        <div className="header-top">
          <div className="logo" aria-label="MUSE Store">
            MUSE<span>.</span>
          </div>

          <div className="header-search" role="search">
            <input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              aria-label="Search products"
            />
            <span className="search-icon" aria-hidden="true">
              <Icons.Search />
            </span>
          </div>

          <div className="header-actions">
            <button aria-label="User account">
              <Icons.User />
              <span>Account</span>
            </button>
            <button className="cart-btn" aria-label="Shopping cart, 0 items">
              <Icons.Cart />
              <span>Cart</span>
              <span className="cart-badge" aria-hidden="true">0</span>
            </button>
          </div>
        </div>
      </div>

      <nav className="main-nav" aria-label="Product categories">
        <div className="header-inner">
          <ul className="nav-inner">
            {NAV_ITEMS.map(item => (
              <li
                key={item}
                className={`nav-item ${activeNav === item ? 'active' : ''}`}
                onClick={() => onNavChange(item)}
                role="menuitem"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onNavChange(item)}
                aria-current={activeNav === item ? 'page' : undefined}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
