import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaJava,
  FaPython,
  FaJs,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub
} from 'react-icons/fa';
import { SiMysql, SiPostman } from 'react-icons/si';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/techstack.css';

const iconComponents = {
  FaJava: <FaJava />,
  FaPython: <FaPython />,
  FaJs: <FaJs />,
  FaReact: <FaReact />,
  FaNodeJs: <FaNodeJs />,
  SiMysql: <SiMysql />,
  FaHtml5: <FaHtml5 />,
  FaCss3Alt: <FaCss3Alt />,
  FaGitAlt: <FaGitAlt />,
  FaGithub: <FaGithub />,
  SiPostman: <SiPostman />
};

const filterTabs = ['All', 'Languages', 'Frontend', 'Backend', 'Databases', 'Tools'];

const TechStack = () => {
  const [activeTab, setActiveTab] = useState('All');
  const { techStack } = portfolioData;

  const filteredTech = activeTab === 'All'
    ? techStack
    : techStack.filter(item => item.category === activeTab);

  return (
    <section id="tech-stack" className="section-wrapper tech-stack-section">
      <div className="container">
        <SectionHeading
          badge="Interactive Stack"
          title="Technologies"
          highlight="& Tools"
          subtitle="Modern toolchains, languages, and frameworks leveraged to build end-to-end scalable digital products."
        />

        {/* Filter Navigation Tabs */}
        <div className="tech-filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  className="tab-active-indicator"
                  layoutId="activeTechFilter"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <motion.div
          className="tech-stack-grid"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          layout
        >
          <AnimatePresence>
            {filteredTech.map((tech) => (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="tech-tile-card" glowColor="cyan">
                  <div
                    className="tech-icon-container"
                    style={{
                      color: tech.color,
                      backgroundColor: `${tech.color}15`,
                      borderColor: `${tech.color}35`
                    }}
                  >
                    {iconComponents[tech.icon] || <FaJava />}
                  </div>

                  <div className="tech-tile-info">
                    <div className="tech-name-row">
                      <h4 className="tech-name">{tech.name}</h4>
                      <span className="tech-cat-badge">{tech.category}</span>
                    </div>
                    <p className="tech-desc">{tech.description}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;

