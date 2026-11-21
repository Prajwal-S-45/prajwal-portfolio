import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaBookOpen, FaAward } from 'react-icons/fa';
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
          badge="Academic Background"
          title="Education"
          highlight="& Foundations"
          subtitle="Rigorous academic preparation in Computer Science and Engineering at REVA University, backed by foundational sciences."
        />

        <motion.div
          className="education-cards-wrapper"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {education.map((edu, idx) => (
            <motion.div key={edu.institution} variants={fadeInUp}>
              <GlassCard
                glowColor={idx === 0 ? "cyan" : "purple"}
                className={`education-card ${idx === 0 ? 'primary-degree-card' : ''}`}
              >
                <div className="edu-card-header">
                  <div className="edu-institution-info">
                    <div className="edu-icon-bubble">
                      <FaGraduationCap />
                    </div>
                    <div>
                      <h3 className="edu-institution-name">{edu.institution}</h3>
                      <h4 className="edu-degree-title">
                        {edu.degree} &bull; <span className="edu-field">{edu.field}</span>
                      </h4>
                    </div>
                  </div>

                  <div className="edu-meta-pills">
                    <span className="edu-meta-pill">
                      <FaCalendarAlt className="meta-icon" /> {edu.period}
                    </span>
                    <span className="edu-meta-pill">
                      <FaMapMarkerAlt className="meta-icon" /> {edu.location}
                    </span>
                  </div>
                </div>

                <p className="edu-description">{edu.description}</p>

                {/* Coursework Modules */}
                {edu.coursework && (
                  <div className="edu-coursework-section">
                    <h5 className="coursework-title">
                      <FaBookOpen className="cw-icon" /> Core Engineering Coursework:
                    </h5>
                    <div className="coursework-pills-wrap">
                      {edu.coursework.map((course, cIdx) => (
                        <span key={cIdx} className="course-pill">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Highlights */}
                {edu.highlights && (
                  <div className="edu-highlights-box">
                    <h5 className="edu-highlights-title">
                      <FaAward className="award-icon" /> Academic Focus & Highlights:
                    </h5>
                    <ul className="edu-highlights-list">
                      {edu.highlights.map((item, hIdx) => (
                        <li key={hIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;

