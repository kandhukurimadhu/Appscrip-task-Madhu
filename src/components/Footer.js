import React from 'react';

/**
 * Footer — site-wide footer with links and branding.
 */
const Footer = () => {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">
            MUSE<span style={{ color: '#c8956c' }}>.</span>
          </div>
          <p>
            A curated marketplace for those who appreciate quality, design,
            and conscious living.
          </p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li>New Arrivals</li>
            <li>Best Sellers</li>
            <li>Sale</li>
            <li>Collections</li>
            <li>Gift Cards</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li>FAQ</li>
            <li>Shipping Info</li>
            <li>Returns</li>
            <li>Track Order</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About MUSE</li>
            <li>Sustainability</li>
            <li>Press</li>
            <li>Careers</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MUSE. All rights reserved.</span>
        <span>Made with care · Appscrip Assignment</span>
      </div>
    </footer>
  );
};

export default Footer;
