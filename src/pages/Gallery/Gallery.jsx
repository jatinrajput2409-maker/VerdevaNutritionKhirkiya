import React, { useState } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { galleryItems } from '../../data/gallery';
import './Gallery.css';

const categories = ["All", "Products", "Organic Farming", "Manufacturing", "Lifestyle", "Recipes"];

const Gallery = () => {
  const [selectedCat, setSelectedCat] = useState("All");
  const [activeImage, setActiveImage] = useState(null);

  const filteredItems = selectedCat === "All"
    ? galleryItems
    : galleryItems.filter((g) => g.category === selectedCat);

  return (
    <div className="gallery-page">
      {/* Hero Banner */}
      <section className="gallery-hero-banner">
        <div className="container">
          <SectionTitle
            badge="VISUAL HERITAGE"
            title="Verdeva Media & Farm Gallery"
            subtitle="Explore our organic farming partners, ISO-certified cold-dehydration facilities, and lifestyle moments."
          />

          {/* Filter Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-tab-btn ${selectedCat === cat ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding bg-light pt-0">
        <div className="container">
          <div className="row g-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="col-sm-6 col-md-4 col-lg-3" data-aos="zoom-in">
                <div
                  className="gallery-grid-item"
                  onClick={() => setActiveImage(item)}
                >
                  <img src={item.image} alt={item.title} className="gallery-grid-img" loading="lazy" />
                  <div className="gallery-overlay-caption">
                    <span className="badge bg-success-subtle text-white small mb-1">{item.category}</span>
                    <h4 className="h6 fw-bold mb-0 text-white">{item.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="modal show d-block"
          style={{ background: 'rgba(0,0,0,0.85)', zIndex: 1060 }}
          onClick={() => setActiveImage(null)}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content bg-transparent border-0 text-center text-white">
              <img src={activeImage.image} alt={activeImage.title} className="img-fluid rounded-4 mb-3 shadow-lg" />
              <h3 className="h5 fw-bold">{activeImage.title}</h3>
              <p className="small text-light-50">{activeImage.caption}</p>
              <button className="btn btn-outline-light btn-sm mx-auto" onClick={() => setActiveImage(null)}>
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
