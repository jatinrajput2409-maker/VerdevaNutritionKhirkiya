import React from 'react';
import SectionTitle from '../../components/SectionTitle/SectionTitle';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-page pt-5 mt-5">
      <section className="section-padding bg-light">
        <div className="container">
          <SectionTitle
            badge="LEGAL & TRANSPARENCY"
            title="Privacy Policy"
            subtitle="Last updated: July 25, 2026"
          />

          <div className="bg-white p-5 rounded-4 shadow-sm border text-secondary leading-relaxed">
            <h3 className="h5 fw-bold text-dark mb-3">1. Information Collection & Usage</h3>
            <p>
              At <strong>VERDEVA PRIVATE LIMITED</strong> (CIN: U47219MP2025PTC080558, Incorporated Dec 15, 2025, ROC Gwalior), we respect your privacy. We collect personal contact information (name, inquiry details, email address, phone number) exclusively to assist your product inquiries and deliver product updates.
            </p>

            <h3 className="h5 fw-bold text-dark mb-3 mt-4">2. Data Security & Encryption</h3>
            <p>
              All online transactions and payment details are encrypted using Industry Standard SSL (Secure Sockets Layer) encryption technology. We do not store raw credit card numbers or banking passwords on our servers.
            </p>

            <h3 className="h5 fw-bold text-dark mb-3 mt-4">3. Third-Party Sharing</h3>
            <p>
              We never sell, rent, or trade your personal information to third-party marketing companies. Data is shared strictly with authorized logistics partners (e.g. BlueDart, Delhivery) and payment gateways (e.g. Razorpay) to complete delivery.
            </p>

            <h3 className="h5 fw-bold text-dark mb-3">4. Cookies & Web Analytics</h3>
            <p>
              Our website uses cookies to remember your browsing preferences, analyze site traffic, and personalize your experience. You can disable cookies in your web browser settings.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
