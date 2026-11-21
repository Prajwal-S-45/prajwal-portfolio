import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaServer, FaTools, FaCheck } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/skills.css';

const categoryIcons = {
  "Programming Languages": <FaCode />,
  "Frontend Development": <FaLaptopCode />,
  "Backend & Databases": <FaServer />,
  "Tools, Systems & Concepts": <FaTools />
};

const TechnicalSkills = () => {
  const { categories } = portfolioData.skills;

  return (
    <section id="skills" className="section-wrapper skills-section">
      <div className="container">
        <SectionHeading
          badge="Engineering Capabilities"
          title="Technical"
          highlight="Skillset"
          subtitle="A comprehensive breakdown of programming languages, frontend engineering, backend frameworks, and core computing fundamentals."
        />

        <motion.div
          className="skills-categories-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {categories.map((cat, idx) => (
            <motion.div key={cat.name} variants={fadeInUp}>
              <GlassCard
                glowColor={idx % 2 === 0 ? "cyan" : "purple"}
                className="skills-category-card"
              >
                <div className="category-header">
                  <div className="category-icon-box">
                    {categoryIcons[cat.name] || <FaCode />}
                  </div>
                  <div>
                    <h3 className="category-title">{cat.name}</h3>
                    <span className="category-count">{cat.skills.length} Core Competencies</span>
                  </div>
                </div>

                <div className="skills-items-list">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={skill.name} className="skill-detail-item">
                      <div className="skill-item-top">
                        <span className="skill-name">
                          <FaCheck className="skill-check-mark" />
                          {skill.name}
                        </span>
                        <div className="skill-badges-row">
                          <span className="skill-badge-tag">{skill.badge}</span>
                          <span className="skill-level-pill">{skill.level}</span>
                        </div>
                      </div>
                      <p className="skill-experience-desc">
                        {skill.experience}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalSkills;

