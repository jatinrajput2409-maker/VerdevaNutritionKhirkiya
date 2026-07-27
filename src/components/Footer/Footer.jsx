import React from 'react';
import { Link } from 'react-router-dom';
import {
  BiLeaf,
  BiMap,
  BiPhoneCall,
  BiEnvelope,
  BiChevronRight
} from 'react-icons/bi';
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="verdeva-footer">
      <div className="container">
        <div className="row g-4">
          {/* Column 1: Brand & Contact */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="footer-brand-title mb-3">
              <BiLeaf size={32} color="#8BC34A" />
              VERDEVA <span>NUTRITION</span>
            </Link>
            <p className="small text-light-50 mb-4" style={{ opacity: 0.9 }}>
              Verdeva Private Limited is a pioneering plant-based health & nutrition company manufacturing 100% natural cold-germinated sprouted protein mixes for peak vitality and easy digestion.
            </p>
            <div className="d-flex flex-column gap-2 mb-4 small opacity-90">
              <div className="d-flex align-items-start gap-2">
                <BiMap color="#8BC34A" size={18} className="mt-1 flex-shrink-0" />
                <span><strong>Reg. Office:</strong> C/o Sabal Singh Ward No 12, Near Bharat Gas Office, Khirkiyan R.S., Harda, Khirkiya, Madhya Pradesh - 461441</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <BiPhoneCall color="#8BC34A" size={18} />
                <span>+91 99266 07605 (Call & WhatsApp)</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <BiEnvelope color="#8BC34A" size={18} />
                <span>support@verdeva.com | info@verdeva.com</span>
              </div>
            </div>
            {/* Social Links */}
            <div className="d-flex gap-2">
              <a href="https://www.instagram.com/verdeva_private_limited/" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://facebook.com/verdeva" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://linkedin.com/company/verdeva" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="https://youtube.com/verdeva" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-link-list">
              <li><Link to="/"><BiChevronRight /> Home</Link></li>
              <li><Link to="/about"><BiChevronRight /> Company Story</Link></li>
              <li><Link to="/products"><BiChevronRight /> All Products</Link></li>
              <li><Link to="/benefits"><BiChevronRight /> Health Science</Link></li>
              <li><Link to="/recipes"><BiChevronRight /> Sprout Recipes</Link></li>
              <li><Link to="/gallery"><BiChevronRight /> Media Gallery</Link></li>
              <li><Link to="/blog"><BiChevronRight /> Health Blog</Link></li>
              <li><Link to="/contact"><BiChevronRight /> Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Top Categories & Products */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Top Categories</h5>
            <ul className="footer-link-list">
              <li><Link to="/products?category=Protein"><BiChevronRight /> Raw Sprouted Protein</Link></li>
              <li><Link to="/products?category=Sprouts"><BiChevronRight /> Green Moong Elixir</Link></li>
              <li><Link to="/products?category=Healthy Mix"><BiChevronRight /> Multi-Grain Porridge</Link></li>
              <li><Link to="/products?category=Protein"><BiChevronRight /> Black Chana Muscle Fuel</Link></li>
              <li><Link to="/products?category=Protein"><BiChevronRight /> Women's Balance & Glow</Link></li>
              <li><Link to="/products?category=Healthy Mix"><BiChevronRight /> Kids Super Grow</Link></li>
              <li><Link to="/products?category=Superfood"><BiChevronRight /> Superfood Seed Crunch</Link></li>
              <li><Link to="/products?category=Superfood"><BiChevronRight /> Daily Greens & Detox</Link></li>
            </ul>
          </div>

          {/* Column 4: Quality & Trust */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Our Promises</h5>
            <div className="p-3 glass-dark mb-3 rounded-3" style={{ background: 'rgba(255, 255, 255, 0.06)' }}>
              <div className="fw-semibold text-warning mb-1">🌱 100% Cold Germinated</div>
              <p className="small text-light-50 mb-0">Dehydrated strictly below 40°C to preserve living enzymes and vitamins.</p>
            </div>
            <div className="p-3 glass-dark rounded-3" style={{ background: 'rgba(255, 255, 255, 0.06)' }}>
              <div className="fw-semibold text-success mb-1">⚡ Zero Gas & Bloating</div>
              <p className="small text-light-50 mb-0">Up to 95% phytic acid removed for maximum absorption.</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Footer Bottom */}
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 text-center text-md-start">
          <div className="footer-bottom-text">
            © {new Date().getFullYear()} <strong>VERDEVA PRIVATE LIMITED</strong>. All rights reserved. <br className="d-md-none" />
            <span className="opacity-75 ms-md-2">CIN: U47219MP2025PTC080558 | Reg. under ROC Gwalior (Inc. Dec 15, 2025)</span>
          </div>
          <div className="d-flex gap-3 small">
            <Link to="/privacy-policy" className="text-light-50 hover-text-white">Privacy Policy</Link>
            <span className="text-light-50">•</span>
            <Link to="/terms" className="text-light-50 hover-text-white">Terms & Conditions</Link>
            <span className="text-light-50">•</span>
            <Link to="/faq" className="text-light-50 hover-text-white">Help & FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
