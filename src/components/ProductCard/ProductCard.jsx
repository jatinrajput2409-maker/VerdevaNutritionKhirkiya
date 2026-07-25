import React from 'react';
import { Link } from 'react-router-dom';
import { BiStar, BiCheck, BiLeaf } from 'react-icons/bi';
import { FaStar } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      {/* Image Container with Badges */}
      <div className="product-img-box">
        <img
          src={product.image}
          alt={product.title}
          className="product-img-main"
          loading="lazy"
        />
        <img
          src={product.hoverImage || product.image}
          alt={product.title}
          className="product-img-hover"
          loading="lazy"
        />

        <div className="product-badge-group">
          {product.discount && (
            <span className="badge-discount">{product.discount}</span>
          )}
          {product.protein && (
            <span className="badge-protein-count">⚡ {product.protein} Protein</span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="product-content">
        <span className="product-category-text">{product.category}</span>

        <Link to={`/products/${product.id}`}>
          <h3 className="product-title">{product.title}</h3>
        </Link>

        {/* Rating */}
        <div className="product-rating">
          <FaStar />
          <span className="fw-semibold text-dark">{product.rating}</span>
          <span className="text-muted">({product.reviewCount} reviews)</span>
        </div>

        {/* Short Subtitle */}
        <p className="small text-muted mb-2 text-truncate">{product.subtitle}</p>

        {/* Price Row */}
        <div className="product-price-row">
          <span className="product-current-price">₹{product.price}</span>
          {product.originalPrice && (
            <span className="product-original-price">₹{product.originalPrice}</span>
          )}
          <span className="ms-auto small text-success fw-medium">
            <BiCheck /> In Stock
          </span>
        </div>

        {/* CTA Button */}
        <Link
          to={`/products/${product.id}`}
          className="btn btn-verdeva-primary product-card-btn"
        >
          <BiLeaf /> View Product Info
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
