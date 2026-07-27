import React from 'react';
import { Link } from 'react-router-dom';
import { BiLeaf, BiPhoneCall } from 'react-icons/bi';
import './CTA.css';

const CTA = ({
  title = "Ready to Experience Clean, Bio-Available Plant Power?",
  subtitle = "Discover Verdeva Sprouted Protein formulations and feel the difference of 0% gas, 0% bloat, and 100% natural vitality.",
  buttonText = "Explore Product Catalog",
  buttonLink = "/products"
}) => {
  return (
    <section className="cta-banner-wrapper">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-9" data-aos="fade-up">
            <h2 className="cta-banner-title mb-3">{title}</h2>
            <p className="fs-5 opacity-90 mb-4">{subtitle}</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to={buttonLink} className="btn btn-warning btn-lg rounded-pill fw-bold px-4 py-3 text-dark shadow">
                <BiLeaf className="fs-4" /> {buttonText}
              </Link>
              <a href="tel:+919926607605" className="btn btn-outline-light btn-lg rounded-pill fw-bold px-4 py-3">
                <BiPhoneCall className="fs-4" /> Talk to Nutrition Expert
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
