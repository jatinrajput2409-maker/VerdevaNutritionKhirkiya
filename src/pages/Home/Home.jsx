import React from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import {
  BiShoppingBag,
  BiLeaf,
  BiHeart,
  BiCheckCircle,
  BiSun,
  BiMoon,
  BiTime,
  BiCheckDouble,
  BiPackage,
  BiDroplet
} from 'react-icons/bi';
import {
  FaDumbbell,
  FaWeight,
  FaRunning,
  FaChild,
  FaFemale,
  FaUserFriends,
  FaBolt,
  FaShieldAlt
} from 'react-icons/fa';

import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ProductSlider from '../../components/ProductSlider/ProductSlider';
import Testimonials from '../../components/Testimonials/Testimonials';
import InstagramFeed from '../../components/InstagramFeed/InstagramFeed';
import FAQComponent from '../../components/FAQ/FAQComponent';
import Newsletter from '../../components/Newsletter/Newsletter';
import CTA from '../../components/CTA/CTA';

import { products } from '../../data/products';
import { testimonials } from '../../data/testimonials';
import { faqs } from '../../data/faqs';
import './Home.css';

const Home = () => {
  const featuredProducts = products.filter((p) => p.isFeatured || p.isBestseller);

  return (
    <div className="home-page-wrapper">
      {/* 1. Hero Section */}
      <section className="hero-section">
        {/* Floating leaf background particles */}
        <BiLeaf className="leaf-particle animate-float" style={{ top: '15%', left: '5%', fontSize: '4rem', color: '#4CAF50' }} />
        <BiLeaf className="leaf-particle animate-float-delayed" style={{ bottom: '20%', right: '8%', fontSize: '5rem', color: '#8BC34A' }} />

        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <span className="badge-verdeva mb-3">
                <BiLeaf /> 100% ORGANIC SPROUTED NUTRITION
              </span>
              <h1 className="hero-heading">
                Fuel Your Day <span className="text-gradient">Naturally</span>
              </h1>
              <p className="hero-subheading">
                Plant-Based Daily Nutrition for a Healthier Lifestyle. Activated cold-germinated sprouted protein powders crafted for high bioavailability, zero bloat, and pure organic power.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/products" className="btn btn-verdeva-primary fs-6 px-4 py-3">
                  <BiLeaf className="fs-5" /> Explore Products
                </Link>
                <Link to="/contact" className="btn btn-verdeva-outline fs-6 px-4 py-3">
                  Inquire Now
                </Link>
              </div>
            </div>

            <div className="col-lg-6" data-aos="fade-left">
              <div className="hero-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=900"
                  alt="Verdeva Sprouted Protein"
                  className="hero-main-img"
                />

                {/* Floating Nutrition Badges */}
                <div className="floating-badge badge-pos-1 animate-float">
                  <span className="text-success fs-5">⚡</span> 26g Protein
                </div>
                <div className="floating-badge badge-pos-2 animate-float-delayed">
                  <span className="text-warning fs-5">🌱</span> 7 Sprouts
                </div>
                <div className="floating-badge badge-pos-3 animate-float">
                  <span className="text-info fs-5">✨</span> 0% Anti-Nutrients
                </div>
                <div className="floating-badge badge-pos-4 animate-float-delayed">
                  <span className="text-danger fs-5">❤️</span> 100% Easy Digestion
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section (Animated Counter) */}
      <section className="stats-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-6 col-md-3">
              <div className="stat-box">
                <div className="stat-number">
                  <CountUp end={26} suffix="g" duration={2.5} />
                </div>
                <div className="stat-label">Plant Protein</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-box">
                <div className="stat-number">
                  <CountUp end={7} duration={2} />
                </div>
                <div className="stat-label">Germinated Sprouts</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-box">
                <div className="stat-number">
                  <CountUp end={100} suffix="%" duration={2.5} />
                </div>
                <div className="stat-label">Natural & Organic</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-box">
                <div className="stat-number">
                  <CountUp end={10000} suffix="+" duration={3} />
                </div>
                <div className="stat-label">Happy Customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Verdeva - 4 Premium Cards */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle
            badge="OUR CORE STANDARDS"
            title="Why Choose Verdeva Nutrition"
            subtitle="Engineered through ancient sprouting wisdom and modern cold-dehydration technology."
          />

          <div className="row g-4">
            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
              <div className="why-card">
                <div className="why-icon-box">
                  <FaBolt />
                </div>
                <h3 className="h5 fw-bold mb-2">High Protein</h3>
                <p className="small text-muted mb-0">
                  Up to 26g-30g bio-available protein per serving with complete BCAA profile for lean muscle recovery.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="200">
              <div className="why-card">
                <div className="why-icon-box">
                  <BiLeaf />
                </div>
                <h3 className="h5 fw-bold mb-2">Natural Ingredients</h3>
                <p className="small text-muted mb-0">
                  100% organic sprouted legumes, grains, and real fruit solids with zero artificial chemical sweeteners.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
              <div className="why-card">
                <div className="why-icon-box">
                  <BiHeart />
                </div>
                <h3 className="h5 fw-bold mb-2">Rich in Fiber</h3>
                <p className="small text-muted mb-0">
                  Abundant prebiotic dietary fiber that feeds healthy gut bacteria and supports steady digestive transit.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
              <div className="why-card">
                <div className="why-icon-box">
                  <FaShieldAlt />
                </div>
                <h3 className="h5 fw-bold mb-2">No Preservatives</h3>
                <p className="small text-muted mb-0">
                  Zero maltodextrin, zero added refined sugar, zero heavy metal toxins, and zero artificial preservatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Products Section (Horizontal Slider) */}
      <section className="section-padding bg-light">
        <div className="container">
          <SectionTitle
            badge="BESTSELLERS & FEATURED"
            title="Explore Our Bestselling Products"
            subtitle="Discover cold-activated sprouted protein powders formulated for every fitness goal and family requirement."
          />
          <ProductSlider products={featuredProducts} />

          <div className="text-center mt-4">
            <Link to="/products" className="btn btn-verdeva-outline px-5 py-3 fs-6">
              View All 20 Products
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Sprouting Section (Infographic Style) */}
      <section className="section-padding bg-white position-relative">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5" data-aos="fade-right">
              <span className="badge-verdeva mb-3">
                <BiLeaf /> THE SCIENCE OF SPROUTING
              </span>
              <h2 className="display-6 fw-bold mb-3">
                Why Germinated Sprouts Outperform Raw Grains
              </h2>
              <p className="text-muted mb-4">
                Raw seeds contain natural protective chemical shields (phytic acid, lectins) that bind minerals and cause heavy bloating. Cold sprouting unlocks the seed's living potential.
              </p>
              <Link to="/benefits" className="btn btn-verdeva-primary px-4 py-3">
                Read Science Whitepaper
              </Link>
            </div>

            <div className="col-lg-7" data-aos="fade-left">
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="infographic-card">
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <div className="fs-2 text-success"><BiCheckDouble /></div>
                      <h4 className="h6 fw-bold mb-0">Improve Digestibility</h4>
                    </div>
                    <p className="small text-muted mb-0">
                      Enzymatic germination breaks down complex starches into light, easily absorbable peptides.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="infographic-card">
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <div className="fs-2 text-success"><FaShieldAlt /></div>
                      <h4 className="h6 fw-bold mb-0">Reduce Anti Nutrients</h4>
                    </div>
                    <p className="small text-muted mb-0">
                      Eliminates up to 95% of phytic acid and enzyme inhibitors that lock away essential minerals.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="infographic-card">
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <div className="fs-2 text-success"><FaBolt /></div>
                      <h4 className="h6 fw-bold mb-0">Increase Vitamin Availability</h4>
                    </div>
                    <p className="small text-muted mb-0">
                      Sprouting spikes natural Vitamin C, Vitamin B-Complex, and Folate levels by up to 300%.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="infographic-card">
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <div className="fs-2 text-success"><BiCheckCircle /></div>
                      <h4 className="h6 fw-bold mb-0">Better Nutrient Absorption</h4>
                    </div>
                    <p className="small text-muted mb-0">
                      Ensures 100% bio-availability of Iron, Zinc, Calcium, and Magnesium into the blood.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 How to Prepare Daily Sprout Mix (4 Simple Steps) */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle
            badge="SIMPLE STEPS FOR MAXIMUM NUTRITION"
            title="How to Prepare Daily Sprout Mix"
            subtitle="Wake up to fresh, nutritious sprouts! Follow these 4 simple steps to fuel your body the natural way."
          />

          <div className="row g-4 mb-4">
            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
              <div className="p-4 bg-light rounded-4 border text-center h-100 position-relative shadow-sm hover-lift">
                <span className="badge bg-success position-absolute top-0 start-50 translate-middle px-3 py-2 rounded-pill fs-6 fw-bold">Step 1</span>
                <div className="fs-1 text-warning my-3"><BiSun /></div>
                <h3 className="h6 fw-bold text-dark mb-2">SOAK IN THE MORNING</h3>
                <p className="small text-muted mb-0">Take required amount and soak in clean water.</p>
                <span className="badge bg-warning-subtle text-dark small mt-3">☀️ Morning</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="200">
              <div className="p-4 bg-light rounded-4 border text-center h-100 position-relative shadow-sm hover-lift">
                <span className="badge bg-success position-absolute top-0 start-50 translate-middle px-3 py-2 rounded-pill fs-6 fw-bold">Step 2</span>
                <div className="fs-1 text-info my-3"><BiDroplet /></div>
                <h3 className="h6 fw-bold text-dark mb-2">RINSE IN THE EVENING</h3>
                <p className="small text-muted mb-0">After 8 hours, drain the water and rinse it well with fresh water.</p>
                <span className="badge bg-info-subtle text-dark small mt-3">💧 After 8 Hours</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
              <div className="p-4 bg-light rounded-4 border text-center h-100 position-relative shadow-sm hover-lift">
                <span className="badge bg-success position-absolute top-0 start-50 translate-middle px-3 py-2 rounded-pill fs-6 fw-bold">Step 3</span>
                <div className="fs-1 text-success my-3"><BiPackage /></div>
                <h3 className="h6 fw-bold text-dark mb-2">TRANSFER TO SPROUTING BOX</h3>
                <p className="small text-muted mb-0">Put the rinsed seeds in a sprouting box or clean cotton cloth.</p>
                <span className="badge bg-success-subtle text-dark small mt-3">📦 Evening</span>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
              <div className="p-4 bg-light rounded-4 border text-center h-100 position-relative shadow-sm hover-lift">
                <span className="badge bg-success position-absolute top-0 start-50 translate-middle px-3 py-2 rounded-pill fs-6 fw-bold">Step 4</span>
                <div className="fs-1 text-primary my-3"><BiMoon /></div>
                <h3 className="h6 fw-bold text-dark mb-2">LEAVE IT OVERNIGHT</h3>
                <p className="small text-muted mb-0">Cover and leave it overnight for best germination results.</p>
                <span className="badge bg-primary-subtle text-dark small mt-3">🌙 Overnight</span>
              </div>
            </div>
          </div>

          {/* Bottom Banner Feature Bar */}
          <div className="p-3 bg-success text-white rounded-pill text-center d-flex flex-wrap align-items-center justify-content-around gap-2 fw-bold small shadow-sm" data-aos="zoom-in">
            <div>🌱 100% NATURAL</div>
            <div>⚡ 24g PROTEIN PER 100g</div>
            <div>🚫 NO PRESERVATIVES</div>
            <div>💚 RICH IN FIBER & VITAMINS</div>
            <div>✨ UNPOLISHED PREMIUM QUALITY</div>
          </div>
        </div>
      </section>

      {/* 6. Daily Nutrition Timeline */}
      <section className="section-padding bg-light">
        <div className="container">
          <SectionTitle
            badge="EVERYDAY LIFESTYLE"
            title="Daily Nutrition Timeline"
            subtitle="Incorporate Verdeva sprouted nutrition effortlessly throughout your day."
          />

          <div className="row g-4">
            <div className="col-md-6 col-lg-3" data-aos="zoom-in" data-aos-delay="100">
              <div className="timeline-card">
                <span className="timeline-badge-time"><BiSun /> 7:00 AM • Morning</span>
                <h4 className="h6 fw-bold">Greens Detox Drink</h4>
                <p className="small text-muted mb-0">
                  Verdeva Daily Greens & Sprouted Detox with cold water to alkalize and clear digestive system.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="zoom-in" data-aos-delay="200">
              <div className="timeline-card">
                <span className="timeline-badge-time"><BiTime /> 8:30 AM • Breakfast</span>
                <h4 className="h6 fw-bold">Sprouted Porridge / Smoothie</h4>
                <p className="small text-muted mb-0">
                  Multi-Grain Sprouted Breakfast Fuel or Sprouted Moong Chilla for sustained morning energy.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="zoom-in" data-aos-delay="300">
              <div className="timeline-card">
                <span className="timeline-badge-time"><FaBolt /> 5:30 PM • Evening</span>
                <h4 className="h6 fw-bold">Post-Workout Protein Shake</h4>
                <p className="small text-muted mb-0">
                  Raw Sprouted Ultra Protein or Black Chana Muscle Fuel mixed in almond milk after training.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3" data-aos="zoom-in" data-aos-delay="400">
              <div className="timeline-card">
                <span className="timeline-badge-time"><BiMoon /> 9:00 PM • Night</span>
                <h4 className="h6 fw-bold">Golden Turmeric Latte</h4>
                <p className="small text-muted mb-0">
                  Warm Sprouted Masoor Golden Milk for peaceful sleep and anti-inflammatory muscle repair.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Featured Ingredients */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle
            badge="100% ORGANIC GRAINS"
            title="Our Powerhouse Germinated Ingredients"
            subtitle="Carefully direct-sourced from certified organic Indian farms."
          />

          <div className="row g-4 justify-content-center">
            {[
              { name: "Green Moong", protein: "24% Protein", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400" },
              { name: "Moth Beans", protein: "23% Protein", img: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&q=80&w=400" },
              { name: "Kala Chana", protein: "25% Protein", img: "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&q=80&w=400" },
              { name: "Organic Soy", protein: "40% Protein", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400" },
              { name: "Red Masoor", protein: "26% Protein", img: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&q=80&w=400" },
              { name: "Roasted Peanuts", protein: "26% Protein", img: "https://images.unsplash.com/photo-1567892998869-fcd11131855f?auto=format&fit=crop&q=80&w=400" }
            ].map((ing, idx) => (
              <div key={idx} className="col-6 col-sm-4 col-md-2" data-aos="flip-up" data-aos-delay={idx * 100}>
                <div className="ingredient-card">
                  <img src={ing.img} alt={ing.name} className="ingredient-img" loading="lazy" />
                  <h4 className="h6 fw-bold mb-1">{ing.name}</h4>
                  <span className="badge bg-success-subtle text-success small">{ing.protein}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Health Benefits Grid */}
      <section className="section-padding bg-light">
        <div className="container">
          <SectionTitle
            badge="TAILORED NUTRITION"
            title="Formulated for Every Goal & Age Group"
            subtitle="Targeted sprout formulations tailored for athletes, families, women, and seniors."
          />

          <div className="row g-4">
            {[
              { icon: <FaDumbbell />, title: "Gym & Strength", desc: "Heavy-duty 28g-30g protein mixes with natural BCAAs for muscle growth." },
              { icon: <FaWeight />, title: "Weight Loss", desc: "Low GI satiety fiber shakes that curb hunger cravings for 4+ hours." },
              { icon: <FaRunning />, title: "Endurance & Stamina", desc: "Iron-rich sprouted moth bean boosters for runners and cyclists." },
              { icon: <FaChild />, title: "Kids Growth", desc: "DHA & Brahmi fortified delicious sprouted mango mix for sharp young minds." },
              { icon: <FaFemale />, title: "Women's Wellness", desc: "Shatavari & Biotin blended sprouted powders for skin collagen and cycle balance." },
              { icon: <FaUserFriends />, title: "Senior Care", desc: "Gentle payasam-inspired sprouted ragi & masoor formulas for joint mobility." }
            ].map((item, idx) => (
              <div key={idx} className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="benefit-grid-card">
                  <div className="fs-1 text-success mb-3">{item.icon}</div>
                  <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                  <p className="small text-muted mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials Slider */}
      <Testimonials testimonials={testimonials} />

      {/* 10. Instagram Feed */}
      <InstagramFeed />

      {/* 11. FAQ Component */}
      <FAQComponent faqs={faqs} limit={6} />

      {/* 12. Newsletter Section */}
      <Newsletter />

      {/* 13. CTA Banner */}
      <CTA />
    </div>
  );
};

export default Home;
