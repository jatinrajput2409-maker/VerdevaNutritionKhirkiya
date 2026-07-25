import React, { useState } from 'react';
import { BiCalendar, BiTime, BiUser, BiArrowBack, BiBookOpen } from 'react-icons/bi';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { blogs } from '../../data/blogs';
import './Blog.css';

const Blog = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBlogs = blogs.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="blog-page">
      {/* Hero Banner */}
      <section className="blog-hero-banner">
        <div className="container">
          <SectionTitle
            badge="KNOWLEDGE HUB"
            title="Verdeva Health & Nutrition Blog"
            subtitle="Articles, scientific whitepapers, gym diet guides, and sprout recipes from clinical nutritionists."
          />

          <div className="max-w-md mx-auto">
            <input
              type="text"
              className="search-input-box"
              placeholder="Search articles on sprouts, protein, gut health..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="section-padding bg-light pt-4">
        <div className="container">
          <div className="row g-4">
            {filteredBlogs.map((article) => (
              <div key={article.id} className="col-md-6 col-lg-4" data-aos="fade-up">
                <div className="blog-card">
                  <div className="blog-img-box">
                    <img src={article.image} alt={article.title} className="blog-img" loading="lazy" />
                  </div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-success-subtle text-success small">{article.category}</span>
                      <span className="small text-muted"><BiTime /> {article.readTime}</span>
                    </div>

                    <h3 className="h5 fw-bold mb-2 text-dark">{article.title}</h3>
                    <p className="small text-muted mb-3">{article.excerpt}</p>

                    <div className="mt-auto border-top pt-3 d-flex align-items-center justify-content-between">
                      <span className="small text-muted"><BiUser /> {article.author.split(' ')[0]}</span>
                      <button
                        className="btn btn-verdeva-outline btn-sm"
                        onClick={() => setSelectedArticle(article)}
                      >
                        <BiBookOpen /> Read Article
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Modal Reader */}
      {selectedArticle && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.7)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
            <div className="modal-content rounded-4 border-0">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title fw-bold">{selectedArticle.title}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedArticle(null)}></button>
              </div>

              <div className="modal-body p-4">
                <img src={selectedArticle.image} alt={selectedArticle.title} className="img-fluid rounded-3 mb-3 w-100" style={{ maxHeight: '350px', objectFit: 'cover' }} />
                <div className="d-flex gap-3 small text-muted mb-3 border-bottom pb-2">
                  <div>✍️ {selectedArticle.author}</div>
                  <div>📅 {selectedArticle.date}</div>
                  <div>⏱️ {selectedArticle.readTime}</div>
                </div>
                <div className="article-rendered-body leading-relaxed text-secondary fs-6">
                  {selectedArticle.content}
                </div>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary rounded-pill" onClick={() => setSelectedArticle(null)}>
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
