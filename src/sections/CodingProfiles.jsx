import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank, SiGeeksforgeeks } from 'react-icons/si';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/codingprofiles.css';

const platformIcons = {
  SiLeetcode: <SiLeetcode />,
  FaGithub: <FaGithub />,
  SiHackerrank: <SiHackerrank />,
  SiGeeksforgeeks: <SiGeeksforgeeks />
};

const CodingProfiles = () => {
  const { codingProfiles } = portfolioData;

  return (
    <section id="coding-profiles" className="section-wrapper coding-profiles-section">
      <div className="container">
        <SectionHeading
          badge="Algorithmic Mastery"
          title="Coding"
          highlight="Profiles"
          subtitle="Active presence and consistent problem-solving practice across competitive programming platforms."
        />

        <motion.div
          className="coding-profiles-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {codingProfiles.map((profile) => (
            <motion.div key={profile.platform} variants={fadeInUp}>
              <GlassCard glowColor="cyan" className="profile-tile-card">
                <div className="profile-card-top">
                  <div
                    className="profile-brand-icon"
                    style={{
                      color: profile.color,
                      backgroundColor: `${profile.color}18`,
                      borderColor: `${profile.color}35`
                    }}
                  >
                    {platformIcons[profile.icon] || <FaCode />}
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-link-btn"
                    aria-label={`Visit ${profile.platform} profile`}
                  >
                    <FaExternalLinkAlt />
                  </a>
                </div>

                <div className="profile-body">
                  <h3 className="profile-platform-name">{profile.platform}</h3>
                  <div className="profile-handle-row">
                    <span className="handle-label">Handle:</span>
                    <span className="handle-value">@{profile.username}</span>
                  </div>

                  <div className="profile-focus-badge">
                    {profile.focus}
                  </div>

                  <p className="profile-description">
                    {profile.description}
                  </p>
                </div>

                <div className="profile-card-footer">
                  <span className="profile-metric-pill">
                    <span className="metric-dot" style={{ backgroundColor: profile.color }} />
                    {profile.metrics}
                  </span>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="visit-profile-text"
                  >
                    Visit Profile &rarr;
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CodingProfiles;

