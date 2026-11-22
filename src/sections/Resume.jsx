import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaPrint, FaCopy, FaCheck, FaFileAlt, FaUserTie, FaGraduationCap, FaCode } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp } from '../utils/motionVariants';
import '../styles/resume.css';

const Resume = () => {
  const { personal, education, projects, skills, contact } = portfolioData;
  const [copied, setCopied] = useState(false);
  const emailAddress = contact?.email || personal?.socials?.email?.replace('mailto:', '') || 'contact.prajwalsa@gmail.com';

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const resumeText = `
${(personal.fullName || personal.name).toUpperCase()}
${personal.title}
Location: ${personal.location}
Contact: ${emailAddress}
Education: B.Tech Computer Science & Engineering - REVA University

SUMMARY:
${personal.bio.join('\n')}

CORE SKILLS:
- Languages: Java, Python, JavaScript, SQL
- Frontend: React.js, HTML5, CSS3, Modern Web
- Backend: Java Servlets/MVC, Node.js, Express, REST APIs
- Databases: MySQL, Relational Database Modeling
- Tools: Git, GitHub, VS Code, IntelliJ IDEA, Postman

KEY PROJECTS:
${projects.map(p => `* ${p.title} (${p.category}) - ${p.architecture}\n  ${p.shortDescription || p.description}`).join('\n\n')}

EDUCATION:
${education.map(e => `* ${e.institution} - ${e.degree} in ${e.branch || e.field} (${e.period})`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(resumeText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  return (
    <section id="resume" className="section-wrapper resume-section">
      <div className="container">
        <SectionHeading
          badge="Curriculum Vitae"
          title="Resume"
          highlight="& Credentials"
          subtitle="A comprehensive recruiter-friendly view of verified technical capabilities, academic background, and projects."
        />

        <div className="resume-outer-wrapper">
          {/* Action Bar */}
          <div className="resume-controls-bar">
            <div className="resume-status-flag">
              <span className="pulse-indicator" />
              <span>Verified B.Tech CSE Candidate &bull; REVA University</span>
            </div>

            <div className="resume-button-group">
              <Button
                variant="primary"
                size="md"
                icon={<FaDownload />}
                iconPosition="left"
                onClick={handlePrint}
              >
                Download / Print CV
              </Button>
              <Button
                variant="secondary"
                size="md"
                icon={copied ? <FaCheck /> : <FaCopy />}
                iconPosition="left"
                onClick={handleCopyText}
              >
                {copied ? 'Copied to Clipboard!' : 'Copy Text Resume'}
              </Button>
            </div>
          </div>

          {/* Interactive Styled Resume Sheet (Recruiter Preview) */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <GlassCard glowColor="cyan" className="resume-sheet-card">
              {/* Document Header */}
              <div className="doc-header">
                <div>
                  <h3 className="doc-name">{personal.name}</h3>
                  <h4 className="doc-role">{personal.title}</h4>
                  <p className="doc-university">B.Tech Computer Science &bull; REVA University, Bengaluru</p>
                </div>
                <div className="doc-contact-meta">
                  <span>{personal.location}</span>
                  <span>{emailAddress}</span>
                  <span>LinkedIn &bull; GitHub</span>
                </div>
              </div>

              {/* Document Section: Executive Profile */}
              <div className="doc-section">
                <h5 className="doc-section-title">
                  <FaUserTie className="doc-icon" /> Professional Objective & Profile
                </h5>
                <p className="doc-text">
                  Computer Science undergraduate at REVA University specializing in Java Full Stack Engineering. Experienced in building robust backends with Java, architecting normalized MySQL databases, and engineering intuitive single-page frontends using React.js. Passionate about clean code, scalable architecture, and structured problem solving.
                </p>
              </div>

              {/* Document Section: Technical Core */}
              <div className="doc-section">
                <h5 className="doc-section-title">
                  <FaCode className="doc-icon" /> Technical Toolkit
                </h5>
                <div className="doc-skills-row">
                  <div className="skill-line">
                    <strong>Programming Languages:</strong> Java (Core & OOP), Python, JavaScript (ES6+), SQL
                  </div>
                  <div className="skill-line">
                    <strong>Frontend Engineering:</strong> React.js, HTML5, CSS3, Modern Responsive Layouts, Framer Motion
                  </div>
                  <div className="skill-line">
                    <strong>Backend & Database:</strong> Java Servlets/MVC, Node.js, Express REST APIs, MySQL, JDBC
                  </div>
                  <div className="skill-line">
                    <strong>Developer Tools & Concepts:</strong> Git, GitHub, VS Code, IntelliJ IDEA, Postman, DSA
                  </div>
                </div>
              </div>

              {/* Document Section: Featured Academic & Full Stack Projects */}
              <div className="doc-section">
                <h5 className="doc-section-title">
                  <FaFileAlt className="doc-icon" /> Featured Projects
                </h5>
                <div className="doc-projects-stack">
                  {projects.map((proj) => (
                    <div key={proj.id} className="doc-project-entry">
                      <div className="proj-head-line">
                        <span className="proj-name">{proj.title}</span>
                        <span className="proj-cat">{proj.category}</span>
                      </div>
                      <div className="proj-sub-tech">{proj.architecture}</div>
                      <p className="proj-desc-short">{proj.shortDescription || proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Document Section: Education */}
              <div className="doc-section" id="education">
                <h5 className="doc-section-title">
                  <FaGraduationCap className="doc-icon" /> Education & Academic Credentials
                </h5>
                {education.map((edu, idx) => (
                  <div key={idx} className="doc-edu-entry">
                    <div className="edu-head-line">
                      <span className="edu-school">{edu.institution}</span>
                      <span className="edu-time">{edu.period}</span>
                    </div>
                    <div className="edu-major">{edu.degree} — {edu.branch || edu.field} ({edu.location})</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;

