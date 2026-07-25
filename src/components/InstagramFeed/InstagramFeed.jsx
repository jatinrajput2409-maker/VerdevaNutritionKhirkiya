import React from 'react';
import { FaInstagram, FaHeart, FaComment } from 'react-icons/fa';
import SectionTitle from '../SectionTitle/SectionTitle';
import './InstagramFeed.css';

const instaPosts = [
  { id: 1, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600", likes: "1.4k", comments: "98" },
  { id: 2, image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=600", likes: "2.8k", comments: "142" },
  { id: 3, image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600", likes: "3.1k", comments: "210" },
  { id: 4, image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=600", likes: "1.9k", comments: "85" },
  { id: 5, image: "https://images.unsplash.com/photo-1509358211525-4421b3265452?auto=format&fit=crop&q=80&w=600", likes: "4.5k", comments: "320" },
  { id: 6, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=600", likes: "2.2k", comments: "118" },
  { id: 7, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600", likes: "1.7k", comments: "76" },
  { id: 8, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600", likes: "3.6k", comments: "195" },
  { id: 9, image: "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&q=80&w=600", likes: "5.0k", comments: "410" }
];

const InstagramFeed = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <SectionTitle
          badge="JOIN OUR COMMUNITY"
          title="Follow @verdeva_private_limited on Instagram"
          subtitle="Get daily plant protein recipes, workout tips, and exclusive behind-the-scenes organic farming stories."
        />

        <div className="row g-3">
          {instaPosts.map((post) => (
            <div key={post.id} className="col-4 col-md-4 col-lg-4" data-aos="zoom-in">
              <a
                href="https://www.instagram.com/verdeva_private_limited/"
                target="_blank"
                rel="noreferrer"
                className="insta-grid-item d-block"
              >
                <img src={post.image} alt="Verdeva Instagram" className="insta-img" loading="lazy" />
                <div className="insta-overlay">
                  <div className="d-flex align-items-center gap-1">
                    <FaHeart /> <span className="fs-6 fw-bold">{post.likes}</span>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <FaComment /> <span className="fs-6 fw-bold">{post.comments}</span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-5" data-aos="fade-up">
          <a
            href="https://www.instagram.com/verdeva_private_limited/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-verdeva-primary px-5 py-3 fs-6"
          >
            <FaInstagram className="fs-4" /> Follow Us @verdeva_private_limited
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
