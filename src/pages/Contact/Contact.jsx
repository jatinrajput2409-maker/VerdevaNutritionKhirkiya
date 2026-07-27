import React, { useState } from 'react';
import { BiMap, BiPhoneCall, BiEnvelope, BiTime, BiCheckCircle, BiPaperPlane } from 'react-icons/bi';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import FAQComponent from '../../components/FAQ/FAQComponent';
import { faqs } from '../../data/faqs';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Banner */}
      <section className="contact-hero-banner">
        <div className="container">
          <SectionTitle
            badge="WE ARE HERE TO HELP"
            title="Get in Touch with Verdeva Nutrition"
            subtitle="Have a question about sprouted protein, bulk orders, or your recent delivery? Our nutrition experts are here to assist you."
          />
        </div>
      </section>

      {/* Main Form & Info Section */}
      <section className="section-padding bg-light pt-0">
        <div className="container">
          <div className="row g-4">
            {/* Info Cards Column */}
            <div className="col-lg-4">
              <div className="d-flex flex-column gap-3">
                <div className="contact-card" data-aos="fade-right">
                  <div className="d-flex gap-3 align-items-center mb-2 text-success fs-3">
                    <BiMap />
                    <h4 className="h6 fw-bold mb-0 text-dark">Registered Office Address</h4>
                  </div>
                  <p className="small text-muted mb-1">
                    <strong>VERDEVA PRIVATE LIMITED</strong><br />
                    C/o Sabal Singh Ward No 12, Near Bharat Gas Office, Khirkiyan R.S., Harda, Khirkiya, Madhya Pradesh, India - 461441
                  </p>
                  <span className="badge bg-success-subtle text-success small">CIN: U47219MP2025PTC080558 (ROC Gwalior)</span>
                </div>

                <div className="contact-card" data-aos="fade-right" data-aos-delay="100">
                  <div className="d-flex gap-3 align-items-center mb-2 text-success fs-3">
                    <BiPhoneCall />
                    <h4 className="h6 fw-bold mb-0 text-dark">Customer & WhatsApp Support</h4>
                  </div>
                  <p className="small text-muted mb-1">+91 99266 07605 (Direct Call & WhatsApp)</p>
                  <p className="small text-muted mb-0">Mon - Sat: 9:00 AM to 7:00 PM IST</p>
                </div>

                <div className="contact-card" data-aos="fade-right" data-aos-delay="200">
                  <div className="d-flex gap-3 align-items-center mb-2 text-success fs-3">
                    <BiEnvelope />
                    <h4 className="h6 fw-bold mb-0 text-dark">Email Support</h4>
                  </div>
                  <p className="small text-muted mb-1">Support: support@verdeva.com</p>
                  <p className="small text-muted mb-0">Partnerships: B2B@verdeva.com</p>
                </div>

                <div className="contact-card" data-aos="fade-right" data-aos-delay="300">
                  <div className="d-flex gap-3 align-items-center mb-2 text-success fs-3">
                    <BiTime />
                    <h4 className="h6 fw-bold mb-0 text-dark">Working Hours</h4>
                  </div>
                  <p className="small text-muted mb-0">Monday - Saturday: 9:00 AM to 7:00 PM IST</p>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="col-lg-8">
              <div className="contact-card p-5" data-aos="fade-left">
                <h3 className="h4 fw-bold mb-3">Send Us a Message</h3>
                <p className="small text-muted mb-4">Fill out the form below and our team will get back to you within 24 hours.</p>

                {submitted ? (
                  <div className="p-4 bg-success-subtle text-success rounded-4 text-center">
                    <BiCheckCircle size={48} className="mb-2" />
                    <h4 className="fw-bold">Message Sent Successfully!</h4>
                    <p className="small mb-0">Thank you {formData.name}. Our nutrition support advisor will respond to your email shorty.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">Full Name *</label>
                        <input
                          type="text"
                          className="form-control rounded-pill p-3"
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">Email Address *</label>
                        <input
                          type="email"
                          className="form-control rounded-pill p-3"
                          placeholder="e.g. rahul@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">Phone Number</label>
                        <input
                          type="tel"
                          className="form-control rounded-pill p-3"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">Subject</label>
                        <input
                          type="text"
                          className="form-control rounded-pill p-3"
                          placeholder="e.g. Product Inquiry / Order Help"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-bold">Your Message *</label>
                        <textarea
                          className="form-control rounded-4 p-3"
                          rows="4"
                          placeholder="How can we assist you today?"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                        ></textarea>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-verdeva-primary px-5 py-3 w-100 justify-content-center fs-6">
                          <BiPaperPlane /> Send Message Now
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Map Embed Placeholder */}
          <div className="mt-5" data-aos="fade-up">
            <h3 className="h5 fw-bold mb-3 text-dark">Find Our Innovation Park</h3>
            <iframe
              title="Verdeva Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.458920407764!2d77.0863071!3d28.4656758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18d4076f8e77%3A0xe54191ebff078c52!2sSector%2062%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="contact-map-iframe"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <FAQComponent faqs={faqs} limit={4} />
    </div>
  );
};

export default Contact;
