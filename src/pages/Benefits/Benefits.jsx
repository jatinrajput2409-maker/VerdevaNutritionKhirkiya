import React from 'react';
import { BiLeaf, BiHeart, BiCheckCircle } from 'react-icons/bi';
import { FaDumbbell, FaMicroscope, FaSpa, FaHeartbeat, FaBolt, FaShieldAlt } from 'react-icons/fa';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import CTA from '../../components/CTA/CTA';
import './Benefits.css';

const Benefits = () => {
  return (
    <div className="benefits-page">
      {/* Hero Banner */}
      <section className="benefits-hero-section">
        <div className="container">
          <span className="badge-verdeva mb-3">
            <BiLeaf /> CLINICAL & BIOCHEMICAL SCIENCE
          </span>
          <h1 className="display-4 fw-bold mb-3 text-dark">The Science Behind Sprouted Nutrition</h1>
          <p className="fs-5 max-w-2xl mx-auto text-muted">
            Discover how germinating pulses and grains unlocks maximum bio-availability, destroys anti-nutrients, and delivers smooth 0%-bloat digestion.
          </p>
        </div>
      </section>

      {/* 7 Key Health Benefit Cards */}
      <section className="section-padding bg-light">
        <div className="container">
          <SectionTitle
            badge="7 CORE PILLARS"
            title="How Germinated Sprouts Transform Your Body"
            subtitle="Backed by nutritional biochemistry and peer-reviewed literature."
          />

          <div className="row g-4">
            {/* Pillar 1 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <div className="benefit-detail-card">
                <div className="fs-1 text-success mb-3"><FaDumbbell /></div>
                <h3 className="h4 fw-bold mb-3">1. Superior Protein Bioavailability</h3>
                <p className="text-muted mb-0">
                  Cold-sprouting breaks complex legume proteins into short amino-acid chains and peptides, allowing up to 3x faster absorption post-workout compared to raw plant powder.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
              <div className="benefit-detail-card">
                <div className="fs-1 text-success mb-3"><FaMicroscope /></div>
                <h3 className="h4 fw-bold mb-3">2. 95% Phytic Acid Removal</h3>
                <p className="text-muted mb-0">
                  Phytic acid binds tightly to Zinc, Iron, and Calcium. Germination activates natural phytase enzymes that neutralize phytic acid, unbinding essential minerals.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="300">
              <div className="benefit-detail-card">
                <div className="fs-1 text-success mb-3"><BiLeaf /></div>
                <h3 className="h4 fw-bold mb-3">3. Vitamin & Folate Explosion</h3>
                <p className="text-muted mb-0">
                  During 48-hour sprout germination, Vitamin C increases up to 300%, Folate increases 400%, and B-Complex vitamins double naturally inside the seed.
                </p>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="400">
              <div className="benefit-detail-card">
                <div className="fs-1 text-success mb-3"><FaSpa /></div>
                <h3 className="h4 fw-bold mb-3">4. Prebiotic Gut Microbiome Support</h3>
                <p className="text-muted mb-0">
                  Soluble fibers in sprouted green gram feed beneficial gut probiotics (Lactobacillus), eliminating gas, heartburn, and post-meal stomach heaviness.
                </p>
              </div>
            </div>

            {/* Pillar 5 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="500">
              <div className="benefit-detail-card">
                <div className="fs-1 text-success mb-3"><FaBolt /></div>
                <h3 className="h4 fw-bold mb-3">5. Sustained Energy & Low GI</h3>
                <p className="text-muted mb-0">
                  Complex starches are converted into slow-release carbohydrates, maintaining steady blood sugar levels without insulin spikes or afternoon energy crashes.
                </p>
              </div>
            </div>

            {/* Pillar 6 */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="600">
              <div className="benefit-detail-card">
                <div className="fs-1 text-success mb-3"><FaHeartbeat /></div>
                <h3 className="h4 fw-bold mb-3">6. Heart & Cholesterol Health</h3>
                <p className="text-muted mb-0">
                  Beta-glucan fibers and active polyphenols in sprouted barley and lentils lower LDL (bad) cholesterol and protect arterial blood vessel elasticity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </div>
  );
};

export default Benefits;
