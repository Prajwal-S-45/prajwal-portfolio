import React from 'react';
import { motion } from 'framer-motion';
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
  FaTools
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

  return (
    <section id="skills" className="section-wrapper skills-section">
      <div className="container">
        <SectionHeading
          badge="Technical Proficiency"
          title="Technical"
          highlight="Skills & Stack"
          subtitle="A categorized overview of core programming languages, web technologies, backend frameworks, and engineering tools applied across real projects."
        />

        {/* Bento Grid Layout: 2 Featured cards on Top + 3 Cards on Bottom */}
        <motion.div
          className="skills-bento-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              variants={fadeInUp}
              className={`skills-bento-item item-${cat.id}`}
            >
              <GlassCard
                glowColor={cat.glowColor || 'cyan'}
                className="skills-bento-card"
              >
                {/* Subtle Card Top Gradient Accent Line */}
                <div className={`card-accent-line line-${cat.glowColor || 'cyan'}`} />

                {/* Category Header */}
                <div className="bento-category-header">
                  <div className="category-header-left">
                    <div className={`category-icon-orb orb-tint-${cat.glowColor || 'cyan'}`}>
                      {categoryHeaderIcons[cat.id] || <FaCode />}
                    </div>
                    <div>
                      <h3 className="category-heading">{cat.name}</h3>
                      <span className="category-badge-pill">{cat.badge}</span>
                    </div>
                  </div>
                  <span className="category-items-count">
                    {cat.skills.length} Technologies
                  </span>
                </div>

                <p className="category-summary-text">{cat.description}</p>

                {/* Skill Items List */}
                <div className="bento-skills-list">
                  {cat.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="skill-bento-tile"
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="skill-tile-top">
                        <div className="skill-name-cluster">
                          <span
                            className="skill-icon-wrap"
                            style={{
                              color: skill.color,
                              backgroundColor: `${skill.color}18`,
                              borderColor: `${skill.color}35`
                            }}
                          >
                            {iconMap[skill.icon] || <FaCode />}
                          </span>
                          <h4 className="skill-name-text">{skill.name}</h4>
                        </div>
                        <span className="skill-status-tag">
                          {skill.status}
                        </span>
                      </div>

                      <p className="skill-narrative-desc">
                        {skill.description}
                      </p>
                    </motion.div>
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
