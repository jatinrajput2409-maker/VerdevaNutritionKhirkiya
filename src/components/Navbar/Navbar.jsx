import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { BiLeaf, BiMenu, BiX } from 'react-icons/bi';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Benefits', path: '/benefits' },
  { name: 'Recipes', path: '/recipes' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Blog', path: '/blog' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    document.body.style.overflow = 'unset';
  }, [location]);

  const toggleMobileMenu = () => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      setMobileMenuOpen(true);
    } else {
      document.body.style.overflow = 'unset';
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav className={`verdeva-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container d-flex align-items-center justify-content-between">
          {/* Brand Logo */}
          <Link to="/" className="navbar-brand-logo">
            <BiLeaf className="brand-leaf-icon" />
            VERDEVA <span>NUTRITION</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="d-none d-lg-flex align-items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="d-flex align-items-center gap-3">
            <Link to="/products" className="btn btn-verdeva-primary navbar-action-btn d-none d-sm-inline-flex">
              <BiLeaf size={18} /> Explore Products
            </Link>

            {/* Mobile Menu Toggler */}
            <button
              className="mobile-toggler d-lg-none"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <BiX /> : <BiMenu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Right Side Off-Canvas Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Dark Semi-Transparent Backdrop */}
            <motion.div
              className="mobile-backdrop d-lg-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={toggleMobileMenu}
            />

            {/* Right Slide-In Panel */}
            <motion.div
              className="mobile-sidebar-panel right-side d-lg-none"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: 'easeOut', duration: 0.25 }}
            >
              {/* Header inside Panel */}
              <div className="mobile-drawer-header">
                <Link
                  to="/"
                  className="navbar-brand-logo text-white"
                  onClick={toggleMobileMenu}
                >
                  <BiLeaf className="text-warning fs-3" />
                  <span className="text-white fs-5">VERDEVA</span>
                </Link>
                <button
                  className="mobile-drawer-close-btn"
                  onClick={toggleMobileMenu}
                  aria-label="Close menu"
                >
                  <BiX />
                </button>
              </div>

              {/* Navigation Links List */}
              <div className="mobile-drawer-body mt-2 mb-3 py-1 d-flex flex-column align-items-start gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                    onClick={toggleMobileMenu}
                  >
                    {item.name}
                  </NavLink>
                ))}

                <Link
                  to="/products"
                  className="btn btn-verdeva-primary w-100 justify-content-center py-2.5 mt-3 shadow-sm fs-6"
                  onClick={toggleMobileMenu}
                >
                  <BiLeaf size={18} /> Explore Products
                </Link>
              </div>

              {/* Footer Badge */}
              <div className="mt-auto text-center pt-2 border-top border-white-15 text-white-50 small">
                🌱 100% Sprouted Plant Nutrition
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
