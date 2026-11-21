import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaLaptopCode, FaDatabase, FaServer, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/about.css';

const About = () => {
  const { personal } = portfolioData;

  const coreFocusAreas = [
    {
      icon: <FaLaptopCode />,
      title: "Full Stack Web Engineering",
      desc: "Architecting interactive single-page frontends using React paired with robust Node.js / Java REST services."
    },
    {
      icon: <FaServer />,
      title: "Java & Backend Architecture",
      desc: "Applying Object-Oriented principles, multi-layered MVC patterns, and clean code standards for scalable backends."
    },
    {
      icon: <FaDatabase />,
      title: "Relational Database Design",
      desc: "Designing normalized schemas, writing performant SQL queries, and managing ACID transactions in MySQL."
    },
    {
      icon: <FaGraduationCap />,
      title: "Analytical Problem Solving",
      desc: "Applying Data Structures and Algorithms with systematic complexity analysis in Java and Python."
    }
  ];

  return (
    <section id="about" className="section-wrapper about-section">
      <div className="container">
        <SectionHeading
          badge="Profile Overview"
          title="About"
          highlight="My Journey"
          subtitle="A passionate Computer Science student dedicated to mastering Java, backend architectures, and high-performance full-stack web applications."
        />

        {/* Bento Grid Layout */}
        <motion.div
          className="about-bento-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Main Story Bento Card */}
          <motion.div variants={fadeInUp} className="bento-card-main">
            <GlassCard glowColor="cyan" className="about-main-card">
              <div className="about-bio-header">
                <div className="bio-avatar-glow">
                  <span className="avatar-initials">PS</span>
                </div>
                <div className="bio-header-info">
                  <h3 className="bio-name">{personal.name}</h3>
                  <p className="bio-title">{personal.title}</p>
                  <p className="bio-location">
                    <FaMapMarkerAlt className="location-icon" /> {personal.location}
                  </p>
                </div>
              </div>

              <div className="about-bio-body">
                {personal.bio.map((paragraph, index) => (
                  <p key={index} className="bio-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Quick Info Grid */}
              <div className="bio-specs-grid">
                <div className="spec-item">
                  <span className="spec-label">Education</span>
                  <span className="spec-value">B.Tech CSE &bull; REVA University</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Core Specialization</span>
                  <span className="spec-value">Java & Full Stack Development</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Key Technologies</span>
                  <span className="spec-value">Java, Python, React, MySQL, Node.js</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Current Goal</span>
                  <span className="spec-value">Software Engineering Opportunities</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Academic Profile Bento Card */}
          <motion.div variants={fadeInUp} className="bento-card-academic">
            <GlassCard glowColor="purple" className="academic-highlight-card">
              <div className="card-badge-header">
                <FaGraduationCap className="card-header-icon" />
                <span className="card-badge-tag">Academic Excellence</span>
              </div>
              <h4 className="card-sub-title">REVA University</h4>
              <p className="academic-degree">B.Tech in Computer Science and Engineering</p>
              <p className="academic-summary">
                Gaining rigorous theoretical knowledge and practical hands-on engineering in core computing domains.
              </p>
              <ul className="academic-check-list">
                <li><FaCheckCircle className="check-icon" /> Strong foundation in OOP and Java fundamentals</li>
                <li><FaCheckCircle className="check-icon" /> Relational Database Management Systems (DBMS)</li>
                <li><FaCheckCircle className="check-icon" /> Data Structures & Algorithmic complexity</li>
                <li><FaCheckCircle className="check-icon" /> Operating Systems & Computer Networks</li>
              </ul>
            </GlassCard>
          </motion.div>

          {/* Core Focus Areas Bento Grid (4 smaller items) */}
          <div className="bento-card-features-container">
            {coreFocusAreas.map((area, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <GlassCard glowColor="blue" className="focus-feature-card">
                  <div className="feature-icon-wrapper">{area.icon}</div>
                  <h4 className="feature-title">{area.title}</h4>
                  <p className="feature-desc">{area.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

