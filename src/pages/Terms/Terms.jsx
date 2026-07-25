import React from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';

const Terms = () => {
  return (
    <div className="terms-page pt-5 mt-5">
      <section className="section-padding bg-light">
        <div className="container">
          <SectionTitle
            badge="TERMS OF SERVICE"
            title="Terms & Conditions"
            subtitle="Last updated: July 25, 2026"
          />

          <div className="bg-white p-5 rounded-4 shadow-sm border text-secondary leading-relaxed">
            <h3 className="h5 fw-bold text-dark mb-3">1. Agreement to Terms</h3>
            <p>
              By accessing this official brand website of <strong>VERDEVA PRIVATE LIMITED</strong> (CIN: U47219MP2025PTC080558, Registered under ROC Gwalior, Inc. Dec 15, 2025), you agree to be bound by these Terms and Conditions.
            </p>

            <h3 className="h5 fw-bold text-dark mb-3 mt-4">2. Product Claims & Medical Disclaimer</h3>
            <p>
              Verdeva products are 100% natural organic food and protein mixes. Statements regarding dietary benefits have not been evaluated as pharmaceutical drugs. Our products are not intended to diagnose, treat, cure, or prevent medical diseases. Always consult your healthcare provider if you have medical conditions.
            </p>

            <h3 className="h5 fw-bold text-dark mb-3 mt-4">3. Pricing & Shipping</h3>
            <p>
              Prices for our products are subject to change without notice. Delivery times are estimated between 2 to 5 business days across India. Cash on delivery orders require mandatory OTP phone verification.
            </p>

            <h3 className="h5 fw-bold text-dark mb-3 mt-4">4. Returns & Replacement Policy</h3>
            <p>
              We offer a 7-day replacement guarantee if you receive damaged products or transit defect Jars. Please contact support@verdeva.com within 7 days of receiving your package.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
