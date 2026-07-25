import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BiSearch, BiFilterAlt } from 'react-icons/bi';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products } from '../../data/products';
import './Products.css';

const categories = ["All", "Protein", "Sprouts", "Healthy Mix", "Superfood"];

const Products = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Sort Logic
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-low') {
      return list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      return list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      return list.sort((a, b) => b.rating - a.rating);
    }
    return list; // featured / default
  }, [filteredProducts, sortBy]);

  // Pagination Logic
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedProducts.slice(start, start + itemsPerPage);
  }, [sortedProducts, currentPage]);

  return (
    <div className="products-page">
      {/* Hero Banner */}
      <section className="products-hero-banner">
        <div className="container">
          <SectionTitle
            badge="OUR COMPLETE RANGE"
            title="Sprouted Plant Protein & Daily Nutrition"
            subtitle="Explore our 20 cold-germinated, bio-available formulas designed for peak athletic recovery and gut wellness."
          />
        </div>
      </section>

      {/* Main Filter & Grid Container */}
      <section className="section-padding bg-light pt-0">
        <div className="container">
          {/* Filter Bar */}
          <div className="product-filter-bar">
            <div className="row g-3 align-items-center">
              {/* Category Tabs */}
              <div className="col-lg-7">
                <div className="d-flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`category-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setCurrentPage(1);
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Box */}
              <div className="col-md-7 col-lg-3 position-relative">
                <BiSearch className="search-icon-pos" />
                <input
                  type="text"
                  className="search-input-box"
                  placeholder="Search products or ingredients..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              {/* Sort Select */}
              <div className="col-md-5 col-lg-2">
                <select
                  className="form-select rounded-pill border-success-subtle shadow-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated ★</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="small text-muted fw-semibold">
              Showing <span className="text-dark">{paginatedProducts.length}</span> of <span className="text-dark">{sortedProducts.length}</span> sprouted products
            </div>
          </div>

          {/* Product Grid */}
          {paginatedProducts.length > 0 ? (
            <div className="row g-4">
              {paginatedProducts.map((prod) => (
                <div key={prod.id} className="col-sm-6 col-lg-3" data-aos="fade-up">
                  <ProductCard product={prod} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 bg-white rounded-4 shadow-sm border">
              <h3 className="h5 fw-bold text-muted mb-2">No Sprouted Products Found</h3>
              <p className="small text-muted mb-3">Try searching with a different keyword or category filter.</p>
              <button
                className="btn btn-verdeva-primary btn-sm"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center gap-2 mt-5">
              {[...Array(totalPages)].map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    className={`btn ${currentPage === pageNum ? 'btn-verdeva-primary' : 'btn-outline-success'} rounded-circle width-40 height-40 p-0`}
                    style={{ width: '40px', height: '40px' }}
                    onClick={() => {
                      setCurrentPage(pageNum);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;
