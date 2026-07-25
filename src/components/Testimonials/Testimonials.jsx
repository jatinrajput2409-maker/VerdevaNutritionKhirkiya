import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FaStar, FaQuoteRight } from 'react-icons/fa';
import SectionTitle from '../SectionTitle/SectionTitle';
import './Testimonials.css';

const Testimonials = ({ testimonials }) => {
  return (
    <section className="section-padding bg-light position-relative">
      <div className="container">
        <SectionTitle
          badge="10000+ HAPPY CUSTOMERS"
          title="Loved by Athletes, Moms & Doctors"
          subtitle="See what our community has to say about their journey to clean zero-bloat plant nutrition."
        />

        <div className="product-slider-wrapper">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 }
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id} style={{ height: 'auto' }}>
                <div className="testimonial-card">
                  <FaQuoteRight className="testimonial-quote-icon" />

                  <div className="testimonial-stars">
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  <p className="testimonial-text">"{item.comment}"</p>

                  <div className="testimonial-user">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="testimonial-avatar"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="testimonial-name">{item.name}</h4>
                      <div className="testimonial-role">
                        {item.role} • <span className="fw-semibold text-success">{item.city}</span>
                      </div>
                      {item.productUsed && (
                        <span className="testimonial-product-tag">
                          Verified Purchase: {item.productUsed}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
