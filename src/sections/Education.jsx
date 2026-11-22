import React from 'react';
import { motion } from 'framer-motion';
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBookOpen,
  FaAward,
  FaCheckCircle,
  FaUniversity
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/education.css';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="section-wrapper education-section">
      <div className="container">
        <SectionHeading
          badge="Academic Qualifications"
          title="Education &"
          highlight="Credentials"
          subtitle="Undergraduate engineering degree in Computer Science and Engineering at REVA University, backed by strong foundational sciences."
        />

        <motion.div
          className="education-cards-wrapper"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {education.map((edu, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.div key={edu.institution} variants={fadeInUp}>
                <GlassCard
                  glowColor={isPrimary ? 'cyan' : 'purple'}
                  className={`education-glass-card ${isPrimary ? 'is-university-card' : ''}`}
                >
                  {/* Glowing Top Trim */}
                  <div className={`edu-top-trim ${isPrimary ? 'trim-cyan' : 'trim-purple'}`} />

                  {/* Header Row */}
                  <div className="edu-card-top-header">
                    <div className="edu-institution-cluster">
                      <div className="edu-emblem-orb">
                        {isPrimary ? <FaUniversity /> : <FaGraduationCap />}
                      </div>
                      <div className="edu-title-group">
                        <span className="edu-status-pill">{edu.status}</span>
                        <h3 className="edu-institution-title">{edu.institution}</h3>
                        <h4 className="edu-degree-subtitle">
                          {edu.degree} &bull; <span className="edu-branch-text">{edu.branch}</span>
                        </h4>
                      </div>
                    </div>

                    <div className="edu-meta-cluster">
                      {/* Centralized Editable Academic Score Badge */}
                      {edu.academicScore && (
                        <div className="edu-score-badge">
                          <FaAward className="score-icon" />
                          <span className="score-text">{edu.academicScore}</span>
                        </div>
                      )}

                      <div className="edu-pills-row">
                        <span className="edu-info-pill">
                          <FaCalendarAlt className="pill-icon" /> {edu.period}
                        </span>
                        <span className="edu-info-pill">
                          <FaMapMarkerAlt className="pill-icon" /> {edu.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Descriptive Narrative */}
                  <p className="edu-narrative-text">{edu.description}</p>

                  {/* Coursework Modules */}
                  {edu.coursework && (
                    <div className="edu-coursework-block">
                      <h5 className="coursework-label">
                        <FaBookOpen className="cw-icon" /> Core Engineering Coursework:
                      </h5>
                      <div className="coursework-chips-grid">
                        {edu.coursework.map((course, cIdx) => (
                          <span key={cIdx} className="course-chip">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Academic Highlights */}
                  {edu.highlights && (
                    <div className="edu-highlights-block">
                      <h5 className="highlights-label">
                        <FaCheckCircle className="hl-icon" /> Academic Focus & Highlights:
                      </h5>
                      <ul className="highlights-bullet-list">
                        {edu.highlights.map((hl, hIdx) => (
                          <li key={hIdx}>{hl}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
