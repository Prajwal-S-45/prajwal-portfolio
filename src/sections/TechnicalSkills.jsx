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

// Map icon identifiers to React Icons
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
          highlight="Skills"
          subtitle="Core programming languages, frontend tools, backend frameworks, databases, and developer environments."
        />

        {/* Bento Grid: 2 Top Cards + 3 Bottom Cards */}
        <motion.div
          className="skills-bento-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              variants={fadeInUp}
              className={`skills-bento-item item-${cat.id}`}
            >
              <GlassCard
                glowColor={cat.glowColor || 'cyan'}
                className="skills-bento-card"
              >
                {/* Top Subtle Gradient Accent Line */}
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
                </div>

                {/* Direct Skills Badges / Chips Grid (Names & Icons Only) */}
                <div className="skills-chips-grid">
                  {cat.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="skill-chip"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span
                        className="skill-chip-icon"
                        style={{
                          color: skill.color,
                          backgroundColor: `${skill.color}15`,
                          borderColor: `${skill.color}35`
                        }}
                      >
                        {iconMap[skill.icon] || <FaCode />}
                      </span>
                      <span className="skill-chip-name">{skill.name}</span>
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
