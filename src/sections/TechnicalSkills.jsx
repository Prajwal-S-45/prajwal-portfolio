import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaJava,
  FaPython,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaServer,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaNetworkWired,
  FaCode,
  FaLaptopCode,
  FaHdd,
  FaTools,
  FaCheckCircle
} from 'react-icons/fa';
import { SiMysql, SiApachemaven, SiPostman } from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/skills.css';

// Map icon strings to React Icons
const iconMap = {
  FaJava: <FaJava />,
  FaPython: <FaPython />,
  FaJs: <FaJs />,
  FaHtml5: <FaHtml5 />,
  FaCss3Alt: <FaCss3Alt />,
  FaReact: <FaReact />,
  FaServer: <FaServer />,
  FaNodeJs: <FaNodeJs />,
  FaNetworkWired: <FaNetworkWired />,
  SiMysql: <SiMysql />,
  FaDatabase: <FaDatabase />,
  FaGitAlt: <FaGitAlt />,
  FaGithub: <FaGithub />,
  VscCode: <VscCode />,
  SiApachemaven: <SiApachemaven />,
  SiPostman: <SiPostman />
};

// Category header icons
const categoryHeaderIcons = {
  languages: <FaCode />,
  frontend: <FaLaptopCode />,
  backend: <FaServer />,
  databases: <FaHdd />,
  tools: <FaTools />
};

const TechnicalSkills = () => {
  const { categories } = portfolioData.skills;
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredCategories = activeFilter === 'all'
    ? categories
    : categories.filter(c => c.id === activeFilter);

  return (
    <section id="skills" className="section-wrapper skills-section">
      <div className="container">
        <SectionHeading
          badge="Core Competencies"
          title="Technical"
          highlight="Proficiency"
          subtitle="A structured overview of modern programming languages, web technologies, backend architectures, databases, and developer tooling."
        />

        {/* Category Quick Filter Pills */}
        <div className="skills-filter-nav">
          <button
            type="button"
            className={`skills-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Disciplines
            {activeFilter === 'all' && (
              <motion.div
                className="filter-active-indicator"
                layoutId="activeSkillTab"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`skills-filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.name}
              {activeFilter === cat.id && (
                <motion.div
                  className="filter-active-indicator"
                  layoutId="activeSkillTab"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Master Bento Layout */}
        <motion.div
          className={`skills-cards-grid ${activeFilter !== 'all' ? 'single-category-view' : ''}`}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, idx) => {
              const categoryIndex = categories.findIndex(c => c.id === cat.id) + 1;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  variants={fadeInUp}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`skills-category-pod pod-${cat.id}`}
                >
                  <GlassCard
                    glowColor={cat.glowColor || 'cyan'}
                    className="category-glass-pod"
                  >
                    {/* Top Glowing Trim */}
                    <div className={`pod-top-trim trim-${cat.glowColor || 'cyan'}`} />

                    {/* Category Title Header */}
                    <div className="pod-header">
                      <div className="pod-header-left">
                        <div className={`pod-icon-bubble bubble-${cat.glowColor || 'cyan'}`}>
                          {categoryHeaderIcons[cat.id] || <FaCode />}
                        </div>
                        <div>
                          <div className="pod-index-label">0{categoryIndex} // CATEGORY</div>
                          <h3 className="pod-title">{cat.name}</h3>
                        </div>
                      </div>
                      <span className="pod-badge">{cat.badge}</span>
                    </div>

                    {/* Skill Cards Grid inside Category */}
                    <div className="pod-skills-grid">
                      {cat.skills.map((skill) => (
                        <motion.div
                          key={skill.name}
                          className="tech-tile"
                          style={{
                            '--tech-accent': skill.color,
                            '--tech-bg-tint': `${skill.color}15`,
                            '--tech-border-tint': `${skill.color}35`
                          }}
                          whileHover={{ y: -3, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className="tech-tile-icon-box"
                            style={{
                              color: skill.color,
                              backgroundColor: `${skill.color}18`,
                              borderColor: `${skill.color}35`
                            }}
                          >
                            {iconMap[skill.icon] || <FaCode />}
                          </div>

                          <div className="tech-tile-info">
                            <span className="tech-tile-name">{skill.name}</span>
                            <span className="tech-tile-verified">
                              <FaCheckCircle className="verified-check" /> Verified Stack
                            </span>
                          </div>

                          <div
                            className="tech-tile-ambient-glow"
                            style={{
                              background: `radial-gradient(circle, ${skill.color}30 0%, transparent 70%)`
                            }}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
