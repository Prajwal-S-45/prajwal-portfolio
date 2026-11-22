import React from 'react';
import { motion } from 'framer-motion';
import {
  FaAward,
  FaCheckCircle,
  FaCogs,
  FaDatabase,
  FaGraduationCap,
  FaLayerGroup,
  FaRocket,
  FaTerminal
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/summary.css';

const summaryHighlights = [
  {
    icon: <FaLayerGroup />,
    title: "Full-Stack Architecture",
    tag: "Java & Modern Web",
    color: "#00f0ff",
    description: "Solid foundation in Java backend architectures, RESTful API design, and reactive frontends with React.js and modern JavaScript."
  },
  {
    icon: <FaDatabase />,
    title: "Database Engineering",
    tag: "Relational Modeling",
    color: "#3b82f6",
    description: "Hands-on experience architecting normalized relational databases in MySQL, optimizing queries, and enforcing ACID transaction safety."
  },
  {
    icon: <FaTerminal />,
    title: "Algorithmic Rigor",
    tag: "Data Structures & DSA",
    color: "#a855f7",
    description: "Consistent problem solver focusing on optimal time & space complexity (O(N), O(log N)) across Arrays, Trees, HashMaps, and Graphs."
  },
  {
    icon: <FaRocket />,
    title: "Production Mindset",
    tag: "Applied Engineering",
    color: "#10b981",
    description: "Dedicated to building practical, scalable software with clean code structure, version control (Git/GitHub), and end-to-end testing."
  }
];

const ProfessionalSummary = () => {
  return (
    <section id="summary" className="section-wrapper summary-section">
      <div className="container">
        <SectionHeading
          badge="Executive Overview"
          title="Professional"
          highlight="Summary"
          subtitle="A concise breakdown of core competencies, engineering discipline, and technical readiness for software engineering teams."
        />

        {/* Executive Banner Card */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="summary-banner-wrapper"
        >
          <GlassCard glowColor="cyan" className="summary-banner-card">
            <div className="summary-banner-glow-edge" />
            
            <div className="summary-banner-content">
              <div className="summary-badge-row">
                <span className="summary-candidate-tag">
                  <FaGraduationCap className="summary-icon" /> Candidate Profile
                </span>
                <span className="summary-score-tag">
                  <FaAward className="summary-icon" /> Current CGPA: 8.5 / 10
                </span>
              </div>

              <h3 className="summary-lead-heading">
                Aspiring Software Developer with a Strong Foundation in Java Full Stack Engineering
              </h3>

              <p className="summary-lead-body">
                Computer Science and Engineering undergraduate at <strong>REVA University, Bengaluru</strong>. Passionate about designing robust backend services, relational database schemas, and modern single-page applications. Actively developing practical projects, exploring system architecture patterns, and solving data structure challenges.
              </p>

              <div className="summary-metrics-strip">
                <div className="summary-metric-item">
                  <span className="metric-val">B.Tech CSE</span>
                  <span className="metric-lbl">Academic Major</span>
                </div>
                <div className="summary-metric-divider" />
                <div className="summary-metric-item">
                  <span className="metric-val">REVA Univ.</span>
                  <span className="metric-lbl">Institution</span>
                </div>
                <div className="summary-metric-divider" />
                <div className="summary-metric-item">
                  <span className="metric-val">Java & React</span>
                  <span className="metric-lbl">Core Focus</span>
                </div>
                <div className="summary-metric-divider" />
                <div className="summary-metric-item">
                  <span className="metric-val">Full Stack</span>
                  <span className="metric-lbl">Target Roles</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* 4 Competency Pillar Cards */}
        <motion.div
          className="summary-pillars-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {summaryHighlights.map((item, index) => (
            <motion.div key={item.title} variants={fadeInUp}>
              <GlassCard
                glowColor={index % 2 === 0 ? 'cyan' : 'purple'}
                className="summary-pillar-card"
              >
                <div className="pillar-header">
                  <div
                    className="pillar-icon-box"
                    style={{ color: item.color, borderColor: `${item.color}40`, backgroundColor: `${item.color}15` }}
                  >
                    {item.icon}
                  </div>
                  <span className="pillar-tag">{item.tag}</span>
                </div>

                <h4 className="pillar-title">{item.title}</h4>
                <p className="pillar-desc">{item.description}</p>

                <div className="pillar-verified-badge">
                  <FaCheckCircle className="check-icon" style={{ color: item.color }} />
                  <span>Verified Capability</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProfessionalSummary;
