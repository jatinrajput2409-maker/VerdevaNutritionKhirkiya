import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { BiPhoneCall, BiChevronUp } from 'react-icons/bi';
import './FloatingButtons.css';

const FloatingButtons = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-buttons-container">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919926607605?text=Hi%20Verdeva%20Team!%20I%20have%20a%20query%20about%20your%20Sprouted%20Protein%20products."
        target="_blank"
        rel="noreferrer"
        className="floating-btn btn-whatsapp"
        title="Chat on WhatsApp"
        aria-label="WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {/* Call Button */}
      <a
        href="tel:+919926607605"
        className="floating-btn btn-call"
        title="Call Verdeva Support"
        aria-label="Call Us"
      >
        <BiPhoneCall />
      </a>

      {/* Instagram Button */}
      <a
        href="https://www.instagram.com/verdeva_private_limited/"
        target="_blank"
        rel="noreferrer"
        className="floating-btn btn-instagram"
        title="Follow us on Instagram"
        aria-label="Instagram"
      >
        <FaInstagram />
      </a>

      {/* Scroll To Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="floating-btn btn-scroll-top"
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <BiChevronUp size={28} />
        </button>
      )}
    </div>
  );
};

export default FloatingButtons;
