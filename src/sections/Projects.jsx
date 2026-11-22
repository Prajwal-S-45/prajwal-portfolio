import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCodeBranch,
  FaCheckCircle,
  FaTimes,
  FaLaptopCode,
  FaLayerGroup,
  FaLightbulb,
  FaInfoCircle,
  FaPlay,
  FaMusic,
  FaUsers,
  FaBolt,
  FaShieldAlt,
  FaLeaf,
  FaArrowRight
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/projects.css';

const filterCategories = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI / ML'];

// Bespoke High-Tech Graphic Mockups for Each Project
const ProjectMockup = ({ type, color = '#00f0ff' }) => {
  switch (type) {
    case 'hr':
      return (
        <div className="mockup-frame hr-mockup">
          <div className="mockup-header-bar">
            <span className="mockup-dot red" />
            <span className="mockup-dot yellow" />
            <span className="mockup-dot green" />
            <span className="mockup-url">dayflow.internal/hrms</span>
          </div>
          <div className="mockup-body">
            <div className="hr-kpi-row">
              <div className="kpi-mini-card">
                <span className="kpi-num">142</span>
                <span className="kpi-lbl">Active Employees</span>
              </div>
              <div className="kpi-mini-card">
                <span className="kpi-num">98.4%</span>
                <span className="kpi-lbl">On-Time Attendance</span>
              </div>
              <div className="kpi-mini-card">
                <span className="kpi-num">12</span>
                <span className="kpi-lbl">Leave Requests</span>
              </div>
            </div>
            <div className="hr-table-preview">
              <div className="table-row-item header">
                <span>Employee</span>
                <span>Role</span>
                <span>Status</span>
              </div>
              <div className="table-row-item">
                <span>Alex M.</span>
                <span>Backend Dev</span>
                <span className="status-badge-active">Present</span>
              </div>
              <div className="table-row-item">
                <span>Sarah K.</span>
                <span>HR Lead</span>
                <span className="status-badge-leave">On Leave</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'music':
      return (
        <div className="mockup-frame music-mockup">
          <div className="mockup-header-bar">
            <span className="mockup-dot red" />
            <span className="mockup-dot yellow" />
            <span className="mockup-dot green" />
            <span className="mockup-url">sync.music-app/room#774</span>
          </div>
          <div className="mockup-body music-body">
            <div className="music-player-panel">
              <div className="now-playing-disc">
                <FaMusic className="disc-icon" />
              </div>
              <div className="music-meta-block">
                <span className="song-title">Midnight Cyber Synth</span>
                <span className="room-sync-tag"><FaUsers /> 8 Listeners Synced</span>
                <div className="audio-progress-bar">
                  <div className="audio-progress-fill" />
                </div>
              </div>
            </div>
            <div className="equalizer-bars">
              <span className="eq-bar eq-1" />
              <span className="eq-bar eq-2" />
              <span className="eq-bar eq-3" />
              <span className="eq-bar eq-4" />
              <span className="eq-bar eq-5" />
              <span className="eq-bar eq-6" />
            </div>
          </div>
        </div>
      );

    case 'ecommerce':
      return (
        <div className="mockup-frame ecommerce-mockup">
          <div className="mockup-header-bar">
            <span className="mockup-dot red" />
            <span className="mockup-dot yellow" />
            <span className="mockup-dot green" />
            <span className="mockup-url">marketplace.engine/portal</span>
          </div>
          <div className="mockup-body ecommerce-body">
            <div className="ecom-grid-preview">
              <div className="ecom-product-card">
                <div className="prod-img-ph" />
                <span className="prod-name">Developer Rig Pro</span>
                <span className="prod-price">₹84,999</span>
              </div>
              <div className="ecom-product-card">
                <div className="prod-img-ph" />
                <span className="prod-name">Mechanical Switch</span>
                <span className="prod-price">₹6,499</span>
              </div>
            </div>
            <div className="ecom-merchant-status">
              <span>Vendor Commission: 4.5%</span>
              <span className="ecom-verified"><FaShieldAlt /> ACID Safe</span>
            </div>
          </div>
        </div>
      );

    case 'architecture':
      return (
        <div className="mockup-frame arch-mockup">
          <div className="mockup-header-bar">
            <span className="mockup-dot red" />
            <span className="mockup-dot yellow" />
            <span className="mockup-dot green" />
            <span className="mockup-url">arch-review.ai/audit</span>
          </div>
          <div className="mockup-body arch-body">
            <div className="arch-flow-diagram">
              <span className="node node-gateway">API Gateway</span>
              <span className="node-arrow">&rarr;</span>
              <span className="node node-service">Auth Service</span>
              <span className="node-arrow">&rarr;</span>
              <span className="node node-db">DB Cluster</span>
            </div>
            <div className="arch-verdict-box">
              <span className="verdict-score">Architecture Score: 94/100</span>
              <span className="verdict-pill">No Single Point of Failure</span>
            </div>
          </div>
        </div>
      );

    case 'arbitrage':
      return (
        <div className="mockup-frame arb-mockup">
          <div className="mockup-header-bar">
            <span className="mockup-dot red" />
            <span className="mockup-dot yellow" />
            <span className="mockup-dot green" />
            <span className="mockup-url">engine.arbitrage/stream</span>
          </div>
          <div className="mockup-body arb-body">
            <div className="arb-live-ticker">
              <span className="pulse-ping" />
              <span className="ticker-label">WebSocket Feed Active &bull; 14ms Latency</span>
            </div>
            <div className="arb-opportunity-card">
              <div className="pair-spread">
                <span className="pair-name">USDT &rarr; ETH &rarr; BTC</span>
                <span className="spread-val">+1.48% Spread</span>
              </div>
              <span className="net-profit-badge">Net Profit: +$142.60 after gas & fees</span>
            </div>
          </div>
        </div>
      );

    case 'climax':
    default:
      return (
        <div className="mockup-frame climax-mockup">
          <div className="mockup-header-bar">
            <span className="mockup-dot red" />
            <span className="mockup-dot yellow" />
            <span className="mockup-dot green" />
            <span className="mockup-url">climax.climate-ai/msme</span>
          </div>
          <div className="mockup-body climax-body">
            <div className="climax-stats-row">
              <div className="stat-pill">
                <FaLeaf className="leaf-icon" />
                <span>-24% Carbon Reduction</span>
              </div>
              <div className="stat-pill green">
                <span>₹1.4L Saved/Year</span>
              </div>
            </div>
            <div className="climax-chart-preview">
              <div className="chart-bar bar-1" />
              <div className="chart-bar bar-2" />
              <div className="chart-bar bar-3" />
              <div className="chart-bar bar-4" />
            </div>
          </div>
        </div>
      );
  }
};

const Projects = () => {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Close modal with Escape key and lock body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.categories?.includes(activeCategory) || p.category === activeCategory);

  return (
    <section id="projects" className="section-wrapper projects-section">
      <div className="container">
        <SectionHeading
          badge="Verified Repositories"
          title="Featured"
          highlight="Projects"
          subtitle="Real-world engineering projects from my GitHub profile covering full-stack architectures, real-time WebSockets, algorithmic engines, and AI solutions."
        />

        {/* 1. Category Filter Tabs */}
        <div className="projects-filter-bar">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  className="filter-pill-glow"
                  layoutId="activeProjectFilter"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* 2. Modern Bento Grid of Project Cards */}
        <motion.div
          className="projects-bento-grid"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isLarge = project.featured;
              return (
                <motion.div
                  key={project.id}
                  layout
                  variants={fadeInUp}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: (index % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className={`project-bento-item ${isLarge ? 'is-featured-span' : ''}`}
                >
                  <GlassCard
                    glowColor={index % 2 === 0 ? 'cyan' : 'purple'}
                    className="project-bento-card"
                  >
                    {/* Visual Interactive Mockup Banner with Zoom on Hover */}
                    <div
                      className="project-mockup-wrapper"
                      onClick={() => setSelectedProject(project)}
                      title="Click to view full project architecture & details"
                    >
                      <ProjectMockup type={project.mockupType} color={project.accentColor} />
                      <div className="mockup-overlay-badge">
                        <span>Click for Deep Dive &bull; Details</span>
                      </div>
                    </div>

                    {/* Project Body */}
                    <div className="project-card-body">
                      <div className="project-meta-top">
                        <span className="project-category-badge">
                          <FaLaptopCode className="badge-icon" /> {project.category}
                        </span>
                        <span className="project-status-pill">{project.status}</span>
                      </div>

                      <h3
                        className="project-card-title"
                        onClick={() => setSelectedProject(project)}
                      >
                        {project.title}
                      </h3>

                      <p className="project-short-desc">
                        {project.shortDescription}
                      </p>

                      {/* Problem It Solves Highlight */}
                      <div className="project-problem-box">
                        <div className="problem-label">
                          <FaLightbulb className="problem-icon" /> Problem Solved:
                        </div>
                        <p className="problem-text">{project.problemSolved}</p>
                      </div>

                      {/* Technology Badges */}
                      <div className="project-tech-pills">
                        {project.tags.slice(0, 4).map((tech) => (
                          <span key={tech} className="tech-badge">
                            {tech}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="tech-badge more-tag">
                            +{project.tags.length - 4} more
                          </span>
                        )}
                      </div>

                      {/* Card Action Buttons */}
                      <div className="project-card-actions">
                        <button
                          type="button"
                          className="action-btn view-details-btn"
                          onClick={() => setSelectedProject(project)}
                        >
                          View Details <FaArrowRight className="btn-arrow" />
                        </button>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="action-btn github-btn"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <FaGithub /> GitHub
                        </a>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 3. Interactive Project Details Modal (Rendered directly in document.body via Portal) */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedProject && (
            <div
              className="project-modal-backdrop"
              onClick={() => setSelectedProject(null)}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} Project Details`}
            >
              <motion.div
                className="project-modal-dialog"
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 24 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Glowing Top Trim Laser */}
                <div className="modal-top-trim" />

                {/* Sticky High-Tech HUD Header Bar */}
                <div className="modal-top-hud-bar">
                  <div className="modal-hud-telemetry">
                    <span className="modal-hud-bracket">[</span>
                    <span className="modal-hud-text">SYS_PROJECT // SPEC_VIEW</span>
                    <span className="modal-hud-bracket">]</span>
                    <span className="modal-hud-dot" />
                  </div>
                  <button
                    type="button"
                    className="modal-hud-close-btn"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close Project Modal"
                  >
                    <FaTimes className="close-x-icon" />
                    <span className="close-btn-text">CLOSE [ESC]</span>
                  </button>
                </div>

                {/* Modal Top Mockup Preview */}
                <div className="modal-mockup-header">
                  <ProjectMockup type={selectedProject.mockupType} color={selectedProject.accentColor} />
                </div>

                {/* Modal Content */}
                <div className="modal-body">
                  <div className="modal-category-row">
                    <span className="modal-category-badge">{selectedProject.category}</span>
                    <span className="modal-status-badge">{selectedProject.status}</span>
                  </div>

                  <h2 className="modal-title">{selectedProject.title}</h2>
                  <p className="modal-desc">{selectedProject.shortDescription}</p>

                  {/* Problem Solved Callout */}
                  <div className="modal-callout-box">
                    <h4 className="callout-heading">
                      <FaLightbulb className="callout-icon" /> Problem Addressed:
                    </h4>
                    <p className="callout-content">{selectedProject.problemSolved}</p>
                  </div>

                  {/* Architecture Specs */}
                  <div className="modal-arch-section">
                    <h4 className="modal-subheading">
                      <FaCodeBranch className="sub-icon" /> Architecture & Data Layer:
                    </h4>
                    <p className="modal-arch-text">{selectedProject.architecture}</p>
                  </div>

                  {/* Key Features List */}
                  <div className="modal-features-section">
                    <h4 className="modal-subheading">
                      <FaCheckCircle className="sub-icon" /> Key Engineering Features:
                    </h4>
                    <ul className="modal-features-list">
                      {selectedProject.keyFeatures.map((feat, fIdx) => (
                        <li key={fIdx}>
                          <FaCheckCircle className="feat-check" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Used Badges */}
                  <div className="modal-tech-section">
                    <h4 className="modal-subheading">
                      <FaLayerGroup className="sub-icon" /> Technologies Applied:
                    </h4>
                    <div className="modal-tech-pills">
                      {selectedProject.tags.map((tag) => (
                        <span key={tag} className="modal-tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Modal Footer Links */}
                  <div className="modal-actions-footer">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-action-btn github-action"
                    >
                      <FaGithub /> View GitHub Repository
                    </a>
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="modal-action-btn live-action"
                      >
                        <FaExternalLinkAlt /> Open Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Projects;
