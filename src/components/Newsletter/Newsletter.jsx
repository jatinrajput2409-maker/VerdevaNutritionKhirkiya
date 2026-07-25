import React, { useState } from 'react';
import { BiEnvelope, BiCheckCircle } from 'react-icons/bi';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="newsletter-card text-center" data-aos="zoom-in">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <span className="badge-verdeva bg-white text-dark mb-3">
                <BiEnvelope /> VERDEVA INSIDER CLUB
              </span>

              <h2 className="newsletter-title mb-3">
                Get 15% OFF Your First Order & Free Recipe E-Book
              </h2>
              <p className="text-light-50 mb-4 opacity-90 fs-5">
                Subscribe to receive weekly plant protein recipes, nutritional guides from Dr. Ananya Sharma, and exclusive early product access.
              </p>

              {subscribed ? (
                <div className="p-3 bg-white text-success rounded-5 fw-bold d-inline-flex align-items-center gap-2">
                  <BiCheckCircle size={24} /> Thank you for subscribing! Check your email for your 15% OFF coupon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="newsletter-input-group max-w-lg mx-auto">
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-verdeva-primary newsletter-submit-btn">
                    Subscribe Now
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
