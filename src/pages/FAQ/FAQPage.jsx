import React, { useState } from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import FAQComponent from '../../components/FAQ/FAQComponent';
import CTA from '../../components/CTA/CTA';
import { faqs } from '../../data/faqs';
import './FAQPage.css';

const FAQPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Product & Sprouting", "Digestion & Allergies", "Usage & Dosage", "Manufacturing & Quality", "Shipping & Orders"];

  const filteredFaqs = selectedCategory === "All"
    ? faqs
    : faqs.filter((f) => f.category === selectedCategory);

  return (
    <div className="faq-page">
      {/* Hero Banner */}
      <section className="faq-hero-banner">
        <div className="container">
          <SectionTitle
            badge="HELP & KNOWLEDGE BASE"
            title="Frequently Asked Questions"
            subtitle="Search through categories to learn more about cold-germinated sprouted protein science, safety, and delivery."
          />

          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main FAQ Accordion Component */}
      <FAQComponent faqs={filteredFaqs} />

      {/* CTA */}
      <CTA title="Still Have Unanswered Questions?" subtitle="Our customer support and nutrition advisory desk is open Monday to Saturday." buttonText="Contact Us Now" buttonLink="/contact" />
    </div>
  );
};

export default FAQPage;
