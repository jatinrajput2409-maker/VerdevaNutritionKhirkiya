import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { BiLeaf, BiSearch, BiShoppingBag, BiMenu, BiX } from 'react-icons/bi';
import './Navbar.css';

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
  }, [location]);

  return (
    <nav className={`verdeva-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container d-flex align-items-center justify-content-between">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand-logo">
          <BiLeaf className="brand-leaf-icon" />
          VERDEVA <span>NUTRITION</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="d-none d-lg-flex align-items-center gap-1">
          <NavLink to="/" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Products
          </NavLink>
          <NavLink to="/benefits" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Benefits
          </NavLink>
          <NavLink to="/recipes" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Recipes
          </NavLink>
          <NavLink to="/gallery" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Gallery
          </NavLink>
          <NavLink to="/blog" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Blog
          </NavLink>
          <NavLink to="/faq" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            FAQ
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
        </div>

        {/* Action Buttons */}
        <div className="d-flex align-items-center gap-3">
          <Link to="/products" className="btn btn-verdeva-primary navbar-action-btn d-none d-sm-inline-flex">
            <BiLeaf size={18} /> Explore Products
          </Link>

          {/* Mobile Menu Toggler */}
          <button
            className="mobile-toggler d-lg-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <BiX /> : <BiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="glass-dark d-lg-none position-fixed top-0 start-0 w-100 h-100 p-4 z-3 d-flex flex-column justify-content-center align-items-center gap-3">
          <button
            className="btn text-white position-absolute top-0 end-0 m-4 fs-1"
            onClick={() => setMobileMenuOpen(false)}
          >
            <BiX />
          </button>
          <div className="d-flex flex-column align-items-center gap-3 fs-5">
            <Link to="/" className="text-white fw-bold">Home</Link>
            <Link to="/about" className="text-white">About Us</Link>
            <Link to="/products" className="text-white">Our Products</Link>
            <Link to="/benefits" className="text-white">Health Benefits</Link>
            <Link to="/recipes" className="text-white">Recipes</Link>
            <Link to="/gallery" className="text-white">Gallery</Link>
            <Link to="/blog" className="text-white">Blog</Link>
            <Link to="/faq" className="text-white">FAQ</Link>
            <Link to="/contact" className="text-white">Contact</Link>
            <Link to="/products" className="btn btn-verdeva-primary mt-3">
              Explore Products <BiLeaf />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
