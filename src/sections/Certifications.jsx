import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaCheckCircle, FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/certifications.css';

const Certifications = () => {
  const { certifications } = portfolioData;

  const achievementsList = [
    {
      title: "Active Contributor to Academic Development Labs",
      detail: "Engineered Java MVC database implementations and demonstrated multi-tier client-server architectures in university practical sessions."
    },
    {
      title: "Departmental Coding & Hackathon Participant",
      detail: "Engaged in collaborative problem-solving events and full-stack software development challenges at REVA University."
    },
    {
      title: "Continuous Algorithmic Practice",
      detail: "Consistent problem solver solving fundamental and intermediate data structure challenges on competitive platforms."
    }
  ];

  return (
    <section id="certifications" className="section-wrapper certifications-section">
      <div className="container">
        <SectionHeading
          badge="Verified Credentials"
          title="Certifications"
          highlight="& Achievements"
          subtitle="Documented technical credentials, foundational engineering training, and university milestones."
        />

        <div className="certifications-layout-grid">
          {/* Left Column: Certifications Grid */}
          <motion.div
            className="certs-list-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="column-section-title">
              <FaCertificate className="title-icon" /> Technical Coursework & Certifications
            </h3>

            <div className="certs-cards-grid">
              {certifications.map((cert, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <GlassCard glowColor="cyan" className="cert-item-card">
                    <div className="cert-card-header">
                      <div className="cert-icon-box">
                        <FaCertificate />
                      </div>
                      <span className="cert-status-badge">
                        <FaCheckCircle className="cert-check" /> {cert.date}
                      </span>
                    </div>

                    <h4 className="cert-title">{cert.title}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>

                    <div className="cert-skills-tags">
                      {cert.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="cert-skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Achievements & Academic Highlights */}
          <motion.div
            className="achievements-col"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="column-section-title">
              <FaAward className="title-icon award-color" /> Academic Highlights & Activities
            </h3>

            <GlassCard glowColor="purple" className="achievements-box-card">
              <div className="achievements-stack">
                {achievementsList.map((item, idx) => (
                  <div key={idx} className="achievement-single-item">
                    <div className="achieve-index-bubble">
                      0{idx + 1}
                    </div>
                    <div className="achieve-text-info">
                      <h4 className="achieve-item-title">{item.title}</h4>
                      <p className="achieve-item-detail">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Integrity Note */}
              <div className="integrity-notice">
                <span className="integrity-dot" />
                <span className="integrity-text">
                  All listed qualifications and background details are authentic and university-verified.
                </span>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;

