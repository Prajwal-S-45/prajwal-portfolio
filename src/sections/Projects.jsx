import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCodeBranch, FaCheckCircle, FaLaptopCode } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/projects.css';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section-wrapper projects-section">
      <div className="container">
        <SectionHeading
          badge="Featured Engineering"
          title="Engineered"
          highlight="Projects"
          subtitle="Real-world applications showcasing full-stack architectures, relational database schemas, and clean Java & web implementations."
        />

        <motion.div
          className="projects-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={fadeInUp}
              className={`project-grid-item ${project.featured ? 'featured-card' : ''}`}
            >
              <GlassCard
                glowColor={index % 2 === 0 ? "cyan" : "purple"}
                className="project-glass-card"
              >
                <div className="project-card-top">
                  <div className="project-category-row">
                    <span className="project-cat-badge">
                      <FaLaptopCode className="cat-icon" /> {project.category}
                    </span>
                    <span className="project-status-tag">{project.status}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>

                {/* Architecture Banner */}
                <div className="project-architecture-bar">
                  <FaCodeBranch className="arch-icon" />
                  <span className="arch-label">Architecture:</span>
                  <span className="arch-text">{project.architecture}</span>
                </div>

                {/* Engineering Highlights */}
                <div className="project-highlights-box">
                  <h4 className="highlights-title">Key Implementations:</h4>
                  <ul className="highlights-list">
                    {project.highlights.map((highlight, hIdx) => (
                      <li key={hIdx}>
                        <FaCheckCircle className="highlight-check" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Tags */}
                <div className="project-tags-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="project-actions-row">
                  <Button
                    href={project.githubUrl}
                    variant="secondary"
                    size="sm"
                    icon={<FaGithub />}
                    iconPosition="left"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Source Code
                  </Button>
                  {project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      variant="primary"
                      size="sm"
                      icon={<FaExternalLinkAlt />}
                      iconPosition="right"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </Button>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

