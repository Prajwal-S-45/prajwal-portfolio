import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/motionVariants';
import '../styles/sectionheading.css';

const SectionHeading = ({ badge, title, highlight, subtitle, align = 'center' }) => {
  return (
    <motion.div
      className={`section-header-block align-${align}`}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {badge && (
        <div className="section-badge-pill">
          <span className="badge-pulse-dot" />
          <span className="badge-text">{badge}</span>
        </div>
      )}

      <h2 className="section-main-title">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>

      {subtitle && <p className="section-subtitle">{subtitle}</p>}

      <div className="section-title-divider" />
    </motion.div>
  );
};

export default SectionHeading;

