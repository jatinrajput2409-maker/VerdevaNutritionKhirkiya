import React, { useState } from 'react';
import { BiChevronDown, BiChevronUp } from 'react-icons/bi';
import SectionTitle from '../SectionTitle/SectionTitle';
import './FAQComponent.css';

const FAQComponent = ({ faqs, limit }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const displayFaqs = limit ? faqs.slice(0, limit) : faqs;

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-light">
      <div className="container">
        <SectionTitle
          badge="FREQUENTLY ASKED QUESTIONS"
          title="Got Questions? We Have Answers"
          subtitle="Everything you need to know about sprouted protein, bio-availability, shipping, and usage."
        />

        <div className="row justify-content-center">
          <div className="col-lg-10">
            {displayFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.id} className="faq-accordion-item" data-aos="fade-up">
                  <button
                    className="faq-question-btn"
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon-toggle">
                      {isOpen ? <BiChevronUp /> : <BiChevronDown />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="faq-answer-body">
                      <p className="mb-0">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQComponent;
