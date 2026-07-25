import React from 'react';
import { BiLeaf } from 'react-icons/bi';
import './SectionTitle.css';

const SectionTitle = ({ badge, title, subtitle, align = 'center' }) => {
  return (
    <div className={`section-title-wrapper ${align}`} data-aos="fade-up">
      {badge && (
        <span className="badge-verdeva">
          <BiLeaf /> {badge}
        </span>
      )}
      <h2 className="section-title-heading">{title}</h2>
      {subtitle && <p className="section-title-subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
