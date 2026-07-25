import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  BiStar,
  BiCheck,
  BiLeaf,
  BiChevronRight,
  BiEnvelope
} from 'react-icons/bi';
import { FaStar, FaBolt, FaShieldAlt, FaWhatsapp } from 'react-icons/fa';
import ProductSlider from '../../components/ProductSlider/ProductSlider';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { products } from '../../data/products';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];

  const [activeImage, setActiveImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState('nutrition');

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 6);

  return (
    <div className="product-details-page">
      {/* Breadcrumb */}
      <div className="bg-light py-3 border-bottom" style={{ paddingTop: '110px' }}>
        <div className="container">
          <div className="d-flex align-items-center gap-2 small text-muted">
            <Link to="/" className="text-muted">Home</Link>
            <BiChevronRight />
            <Link to="/products" className="text-muted">Products</Link>
            <BiChevronRight />
            <span className="text-dark fw-semibold">{product.title}</span>
          </div>
        </div>
      </div>

      {/* Main Details Hero */}
      <section className="product-details-hero">
        <div className="container">
          <div className="row g-5">
            {/* Gallery Images Column */}
            <div className="col-lg-6">
              <img
                src={activeImage}
                alt={product.title}
                className="details-main-img mb-3"
              />
              <div className="d-flex gap-3">
                <img
                  src={product.image}
                  alt="Thumb 1"
                  className={`details-thumbnail ${activeImage === product.image ? 'active' : ''}`}
                  onClick={() => setActiveImage(product.image)}
                />
                {product.hoverImage && (
                  <img
                    src={product.hoverImage}
                    alt="Thumb 2"
                    className={`details-thumbnail ${activeImage === product.hoverImage ? 'active' : ''}`}
                    onClick={() => setActiveImage(product.hoverImage)}
                  />
                )}
              </div>
            </div>

            {/* Product Meta Column */}
            <div className="col-lg-6">
              <span className="badge-verdeva mb-2">
                <BiLeaf /> {product.category}
              </span>
              <h1 className="h2 fw-bold mb-2">{product.title}</h1>
              <p className="text-muted mb-3">{product.subtitle}</p>

              {/* Rating */}
              <div className="d-flex align-items-center gap-2 mb-3 text-warning">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
                <span className="fw-bold text-dark">{product.rating}</span>
                <span className="text-muted">({product.reviewCount} customer reviews)</span>
              </div>

              {/* Price Box */}
              <div className="p-3 bg-light rounded-3 d-inline-flex align-items-baseline gap-3 mb-4">
                <span className="display-6 fw-bold text-success">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="fs-5 text-muted text-decoration-line-through">₹{product.originalPrice}</span>
                )}
                {product.discount && (
                  <span className="badge bg-danger">{product.discount}</span>
                )}
              </div>

              {/* Specs Grid */}
              <div className="row g-2 mb-4">
                <div className="col-6">
                  <div className="p-2 border rounded bg-white">
                    <span className="small text-muted d-block">Protein per scoop</span>
                    <span className="fw-bold text-dark">⚡ {product.protein}</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2 border rounded bg-white">
                    <span className="small text-muted d-block">Net Weight</span>
                    <span className="fw-bold text-dark">📦 {product.weight}</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2 border rounded bg-white">
                    <span className="small text-muted d-block">Flavor Profile</span>
                    <span className="fw-bold text-dark">🍨 {product.flavor}</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-2 border rounded bg-white">
                    <span className="small text-muted d-block">Serving Size</span>
                    <span className="fw-bold text-dark">🥄 {product.servingSize}</span>
                  </div>
                </div>
              </div>

              {/* Marketing Action Buttons */}
              <div className="d-flex flex-wrap gap-3 mb-4">
                <a
                  href={`https://wa.me/9118008897338?text=Hi%20Verdeva!%20I%20want%20more%20information%20about%20${encodeURIComponent(product.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-verdeva-primary btn-lg px-4 flex-grow-1"
                >
                  <FaWhatsapp /> Inquire About Product
                </a>
                <Link to="/contact" className="btn btn-verdeva-outline btn-lg px-4">
                  <BiEnvelope /> Contact Sales
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="d-flex flex-wrap gap-4 pt-3 border-top small text-muted">
                <div><FaShieldAlt className="text-success fs-5" /> 100% Organic</div>
                <div><FaBolt className="text-success fs-5" /> 0% Anti-Nutrients</div>
                <div><BiCheck className="text-success fs-5" /> Free Express Shipping</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section: Nutrition, Benefits, Ingredients, Usage */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="d-flex justify-content-center border-bottom mb-4">
            <button
              className={`btn btn-lg rounded-0 fw-bold border-0 border-bottom border-3 ${activeTab === 'nutrition' ? 'border-success text-success' : 'text-muted'}`}
              onClick={() => setActiveTab('nutrition')}
            >
              Nutrition Facts
            </button>
            <button
              className={`btn btn-lg rounded-0 fw-bold border-0 border-bottom border-3 ${activeTab === 'ingredients' ? 'border-success text-success' : 'text-muted'}`}
              onClick={() => setActiveTab('ingredients')}
            >
              Ingredients & Benefits
            </button>
            <button
              className={`btn btn-lg rounded-0 fw-bold border-0 border-bottom border-3 ${activeTab === 'usage' ? 'border-success text-success' : 'text-muted'}`}
              onClick={() => setActiveTab('usage')}
            >
              How to Use
            </button>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {activeTab === 'nutrition' && (
                <div className="nutrition-table p-4">
                  <h3 className="h5 fw-bold mb-3">Nutritional Information (Per {product.servingSize} Serving)</h3>
                  <table className="table table-striped table-hover mb-0">
                    <tbody>
                      <tr>
                        <td>Energy</td>
                        <td className="fw-bold">{product.nutritionFacts.energy}</td>
                      </tr>
                      <tr>
                        <td>Protein</td>
                        <td className="fw-bold text-success">{product.nutritionFacts.protein}</td>
                      </tr>
                      <tr>
                        <td>Total Carbohydrates</td>
                        <td className="fw-bold">{product.nutritionFacts.carbs}</td>
                      </tr>
                      <tr>
                        <td>Prebiotic Dietary Fiber</td>
                        <td className="fw-bold">{product.nutritionFacts.dietaryFiber}</td>
                      </tr>
                      <tr>
                        <td>Fat</td>
                        <td className="fw-bold">{product.nutritionFacts.fat}</td>
                      </tr>
                      <tr>
                        <td>Added Sugars</td>
                        <td className="fw-bold text-success">{product.nutritionFacts.sugar}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'ingredients' && (
                <div className="bg-white p-4 rounded-4 border shadow-sm">
                  <h3 className="h5 fw-bold mb-3">Ingredients</h3>
                  <ul className="mb-4">
                    {product.ingredients.map((ing, idx) => (
                      <li key={idx} className="mb-1">{ing}</li>
                    ))}
                  </ul>

                  <h3 className="h5 fw-bold mb-3">Key Benefits</h3>
                  <ul>
                    {product.benefits.map((b, idx) => (
                      <li key={idx} className="mb-1">{b}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'usage' && (
                <div className="bg-white p-4 rounded-4 border shadow-sm">
                  <h3 className="h5 fw-bold mb-3">How to Prepare Daily Sprout Mix</h3>
                  <p className="fs-6 text-muted mb-4">{product.usage}</p>

                  <div className="row g-3 mb-4">
                    <div className="col-6 col-md-3">
                      <div className="p-3 bg-light rounded-3 text-center border h-100">
                        <div className="fw-bold text-success mb-1">1. SOAK</div>
                        <p className="small text-muted mb-0">Soak required amount in clean water in the morning.</p>
                      </div>
                    </div>
                    <div className="col-6 col-md-3">
                      <div className="p-3 bg-light rounded-3 text-center border h-100">
                        <div className="fw-bold text-info mb-1">2. RINSE</div>
                        <p className="small text-muted mb-0">After 8 hours, drain & rinse with fresh water in evening.</p>
                      </div>
                    </div>
                    <div className="col-6 col-md-3">
                      <div className="p-3 bg-light rounded-3 text-center border h-100">
                        <div className="fw-bold text-success mb-1">3. TRANSFER</div>
                        <p className="small text-muted mb-0">Place seeds in a sprouting box or cotton cloth.</p>
                      </div>
                    </div>
                    <div className="col-6 col-md-3">
                      <div className="p-3 bg-light rounded-3 text-center border h-100">
                        <div className="fw-bold text-primary mb-1">4. OVERNIGHT</div>
                        <p className="small text-muted mb-0">Cover and leave overnight to get fresh sprouts!</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-success-subtle text-success rounded-3 border border-success-subtle">
                    <span className="fw-bold">💡 Nutritionist Tip:</span> Add to salads, morning chilla batter, or blend into post-workout shakes for 24g of bio-available plant protein!
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container">
            <SectionTitle
              badge="YOU MIGHT ALSO LIKE"
              title="Related Sprouted Products"
              subtitle="Complementary formulas for your health journey."
            />
            <ProductSlider products={relatedProducts} />
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
