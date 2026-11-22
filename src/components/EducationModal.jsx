import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTimes,
  FaUniversity,
  FaGraduationCap,
  FaAward,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBookOpen,
  FaCheckCircle
} from 'react-icons/fa';
import GlassCard from './GlassCard';
import { portfolioData } from '../data/portfolioData';
import '../styles/education.css';

const EducationModal = ({ isOpen, onClose }) => {
  const { education } = portfolioData;

  // Handle escape key and body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen, onClose]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="education-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Education Credentials Modal">
          <motion.div
            className="education-modal-wrapper"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Modal Header */}
            <div className="education-modal-top-bar">
              <div className="modal-title-cluster">
                <span className="modal-badge-tag">Academic Credentials</span>
                <h3 className="education-modal-title">Education Background</h3>
              </div>
              <button
                type="button"
                className="education-modal-close-btn"
                onClick={onClose}
                aria-label="Close Education Modal"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="education-modal-body">
              <div className="education-cards-wrapper in-modal">
                {education.map((edu, idx) => {
                  const isPrimary = idx === 0;
                  return (
                    <GlassCard
                      key={edu.institution}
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
                            <h4 className="edu-institution-title">{edu.institution}</h4>
                            <h5 className="edu-degree-subtitle">
                              {edu.degree} &bull; <span className="edu-branch-text">{edu.branch}</span>
                            </h5>
                          </div>
                        </div>

                        <div className="edu-meta-cluster">
                          {/* Academic Score Badge */}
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
                          <h6 className="coursework-label">
                            <FaBookOpen className="cw-icon" /> Core Engineering Coursework:
                          </h6>
                          <div className="coursework-chips-grid">
                            {edu.coursework.map((course, cIdx) => (
                              <span key={cIdx} className="course-chip">
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Key Academic Highlights */}
                      {edu.highlights && (
                        <div className="edu-highlights-block">
                          <h6 className="highlights-label">
                            <FaCheckCircle className="hl-icon" /> Highlights & Key Focus Areas:
                          </h6>
                          <ul className="highlights-list">
                            {edu.highlights.map((hl, hIdx) => (
                              <li key={hIdx} className="highlight-item">
                                <span className="hl-bullet">&bull;</span>
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </GlassCard>
                  );
                })}
              </div>
            </div>

            {/* Modal Bottom Bar */}
            <div className="education-modal-bottom-bar">
              <span className="modal-footer-note">Verified Academic Records &bull; REVA University</span>
              <button
                type="button"
                className="modal-done-btn"
                onClick={onClose}
              >
                Close View
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
};

export default EducationModal;
