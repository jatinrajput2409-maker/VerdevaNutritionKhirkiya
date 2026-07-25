import React from 'react';
import { Link } from 'react-router-dom';
import { BiLeaf, BiAward, BiCheckCircle } from 'react-icons/bi';
import { FaShieldAlt, FaBullseye, FaEye } from 'react-icons/fa';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import CTA from '../../components/CTA/CTA';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* 1. Hero Banner */}
      <section className="about-hero-section">
        <div className="container">
          <span className="badge-verdeva mb-3">
            <BiLeaf /> VERDEVA PRIVATE LIMITED
          </span>
          <h1 className="display-4 fw-bold mb-3 text-dark">Pioneering Plant-Based Sprouted Nutrition</h1>
          <p className="fs-5 max-w-2xl mx-auto text-muted">
            We are on a mission to modernize ancient Indian germination wisdom into world-class, bio-available clean protein for every athlete, family, and home.
          </p>
        </div>
      </section>

      {/* 2. Company Story */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=900"
                alt="Verdeva Sprouted Heritage"
                className="about-story-img"
              />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <span className="badge-verdeva mb-2">OUR ORIGIN STORY</span>
              <h2 className="display-6 fw-bold mb-3">Rooted in Organic Agriculture & Biochemical Science</h2>
              <p className="text-muted">
                Verdeva Private Limited was founded with a clear realization: traditional plant protein powders cause post-workout gas and digestive inflammation because they rely on raw, unsprouted pulses loaded with phytic acid and lectins.
              </p>
              <p className="text-muted">
                Inspired by ancestral Indian 'Ankurit Dhanya' traditions, our team of food scientists and bio-engineers spent 3 years perfecting cold-germination hydration and low-temperature 40°C drying technology. Today, Verdeva products deliver maximum protein bioavailability with 0% gas, 0% bloat, and 100% natural purity.
              </p>
              <div className="row g-3 mt-3">
                <div className="col-6">
                  <div className="d-flex align-items-center gap-2 fw-bold text-success">
                    <BiCheckCircle size={22} /> 100% Certified Organic
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center gap-2 fw-bold text-success">
                    <BiCheckCircle size={22} /> 40°C Cold Dehydrated
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center gap-2 fw-bold text-success">
                    <BiCheckCircle size={22} /> Zero Chemical Additives
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center gap-2 fw-bold text-success">
                    <BiCheckCircle size={22} /> Third-Party Lab Tested
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="section-padding bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div className="mission-vision-card">
                <div className="fs-1 text-success mb-3"><FaBullseye /></div>
                <h3 className="h4 fw-bold mb-3">Our Mission</h3>
                <p className="text-muted mb-0">
                  To eliminate digestive discomfort from daily plant nutrition by making activated sprouted protein accessible, delicious, and 100% clean for every Indian household.
                </p>
              </div>
            </div>

            <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div className="mission-vision-card">
                <div className="fs-1 text-success mb-3"><FaEye /></div>
                <h3 className="h4 fw-bold mb-3">Our Vision</h3>
                <p className="text-muted mb-0">
                  To become India's leading clean-label plant protein brand, empowering over 10 million families to achieve peak athletic strength and gut health naturally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Journey Timeline */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle
            badge="OUR GROWTH MILESTONES"
            title="The Verdeva Journey"
            subtitle="How we grew from an organic farm experiment into a premier plant protein brand."
          />

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {[
                { year: "2023", title: "Research & Development", desc: "Formulated cold-germination protocols and partnered with 50+ organic farmers in Madhya Pradesh." },
                { year: "2024", title: "Factory Setup & ISO Certification", desc: "Established our state-of-the-art ISO 22000 & GMP certified cold-dehydration facility in Haryana." },
                { year: "2025", title: "Launch of Raw Sprouted Ultra Protein", desc: "Introduced our flagship 7-sprout protein mix, crossing 5,000 active subscribers." },
                { year: "2026", title: "Expansion to 20 Specialty Formulations", desc: "Serving 10,000+ athletes, moms, and senior citizens across 18,000+ Indian PIN codes." }
              ].map((item, idx) => (
                <div key={idx} className="timeline-item-box" data-aos="fade-up" data-aos-delay={idx * 100}>
                  <span className="badge bg-success text-white mb-2">{item.year}</span>
                  <h4 className="h5 fw-bold mb-1">{item.title}</h4>
                  <p className="small text-muted mb-0">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Achievements & Certifications */}
      <section className="section-padding bg-light">
        <div className="container">
          <SectionTitle
            badge="CERTIFIED QUALITY"
            title="Gold-Standard Manufacturing & Trust"
            subtitle="We adhere to strict global food safety regulations."
          />

          <div className="row g-4 text-center">
            {[
              { title: "FSSAI Approved", desc: "100% compliant with Central FSSAI food licensing." },
              { title: "ISO 22000 Certified", desc: "Internationally audited food safety management system." },
              { title: "GMP Certified", desc: "Good Manufacturing Practices maintained strictly." },
              { title: "Zero Heavy Metals", desc: "ICP-MS tested zero Lead, Arsenic, or Cadmium." }
            ].map((cert, idx) => (
              <div key={idx} className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay={idx * 100}>
                <div className="p-4 bg-white rounded-4 shadow-sm border h-100">
                  <div className="fs-1 text-warning mb-2"><BiAward /></div>
                  <h4 className="h6 fw-bold mb-1">{cert.title}</h4>
                  <p className="small text-muted mb-0">{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Official Corporate Registration Details */}
          <div className="mt-5 p-4 p-md-5 bg-white rounded-4 shadow-sm border border-success-subtle" data-aos="fade-up">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="badge bg-success-subtle text-success mb-2">OFFICIAL GOVERNMENT REGISTRATION</span>
                <h3 className="h4 fw-bold text-dark mb-2">VERDEVA PRIVATE LIMITED</h3>
                <p className="small text-muted mb-3">
                  Incorporated on <strong>Dec 15, 2025</strong> in India under the Indian Companies Act. Registered at Registrar of Companies, <strong>ROC Gwalior</strong>.
                </p>
                <div className="d-flex flex-wrap gap-3 small text-secondary">
                  <div className="p-2 bg-light rounded">🏢 <strong>CIN:</strong> U47219MP2025PTC080558</div>
                  <div className="p-2 bg-light rounded">🏛️ <strong>ROC:</strong> ROC Gwalior</div>
                  <div className="p-2 bg-light rounded text-success">✅ <strong>Company Status:</strong> Active</div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="p-3 bg-light rounded-3 border">
                  <div className="small fw-bold text-success mb-1">📍 Registered Office Address:</div>
                  <div className="small text-muted">
                    C/o Sabal Singh Ward No 12, Near Bharat Gas Office, Khirkiyan R.S., Harda, Khirkiya, Madhya Pradesh, India - 461441
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTA />
    </div>
  );
};

export default About;
