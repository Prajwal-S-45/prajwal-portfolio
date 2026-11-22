import React from 'react';
import { motion } from 'framer-motion';
import {
  FaCode,
  FaJava,
  FaGlobe,
  FaLayerGroup,
  FaDatabase,
  FaLaptopCode,
  FaTerminal,
  FaRocket,
  FaCheckCircle
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/journey.css';

const journeyIcons = {
  start: <FaCode />,
  java: <FaJava />,
  web: <FaGlobe />,
  fullstack: <FaLayerGroup />,
  database: <FaDatabase />,
  projects: <FaLaptopCode />,
  dsa: <FaTerminal />,
  growth: <FaRocket />
};

const Journey = () => {
  const { journey } = portfolioData;

  return (
    <section id="journey" className="section-wrapper journey-section">
      <div className="container">
        <SectionHeading
          badge="Evolution & Milestones"
          title="My Developer"
          highlight="Journey"
          subtitle="A progressive timeline tracking my growth from initial programming logic to building production-ready full-stack applications."
        />

        <div className="journey-timeline-wrapper">
          {/* Luminous Glowing Vertical Spine */}
          <div className="timeline-glowing-spine" aria-hidden="true">
            <div className="spine-light-beam" />
          </div>

          <motion.div
            className="timeline-items-flow"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            {journey.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.step}
                  variants={fadeInUp}
                  className={`timeline-entry ${isEven ? 'entry-left' : 'entry-right'}`}
                >
                  {/* Central Glowing Node with Icon */}
                  <div className="timeline-node-beacon">
                    <span className="beacon-ring" />
                    <span className="beacon-center-dot">
                      {item.step}
                    </span>
                  </div>

                  {/* Glassmorphic Milestone Card */}
                  <div className="timeline-card-anchor">
                    <GlassCard
                      glowColor={isEven ? 'cyan' : 'purple'}
                      className="journey-glass-card"
                    >
                      <div className="journey-card-top-bar">
                        <div className="journey-icon-chip">
                          {journeyIcons[item.icon] || <FaCode />}
                        </div>
                        <span className="journey-step-tag">
                          STEP {item.step} &bull; {item.category}
                        </span>
                      </div>

                      <h3 className="journey-milestone-title">{item.title}</h3>
                      <p className="journey-milestone-desc">{item.description}</p>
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
