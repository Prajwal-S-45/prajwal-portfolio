import React from 'react';
import { motion } from 'framer-motion';
import { FaFlag, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/journey.css';

const Journey = () => {
  const { journey } = portfolioData;

  return (
    <section id="journey" className="section-wrapper journey-section">
      <div className="container">
        <SectionHeading
          badge="Growth & Milestones"
          title="Professional"
          highlight="Journey"
          subtitle="A progression of technical depth, university milestones, and hands-on software development evolution."
        />

        <div className="timeline-container">
          {/* Glowing Vertical Spine */}
          <div className="timeline-spine" />

          <motion.div
            className="timeline-nodes-wrapper"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {journey.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  variants={fadeInUp}
                  className={`timeline-item ${isEven ? 'item-left' : 'item-right'}`}
                >
                  {/* Central Node Beacon */}
                  <div className="timeline-node-dot">
                    <span className="dot-inner" />
                  </div>

                  {/* Card Content */}
                  <div className="timeline-card-wrapper">
                    <GlassCard
                      glowColor={isEven ? "cyan" : "purple"}
                      className="journey-card"
                    >
                      <div className="journey-card-header">
                        <span className="journey-year-badge">
                          <FaCalendarAlt className="year-icon" /> {item.year}
                        </span>
                        <span className="journey-tag-pill">{item.tag}</span>
                      </div>

                      <h3 className="journey-title">{item.title}</h3>
                      <h4 className="journey-subtitle">{item.subtitle}</h4>
                      <p className="journey-description">{item.description}</p>
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Journey;

