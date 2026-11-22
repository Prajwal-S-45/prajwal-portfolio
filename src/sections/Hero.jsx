import React from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaFileDownload,
  FaGithub,
  FaLinkedin,
  FaCodeBranch,
  FaTerminal,
  FaLayerGroup,
  FaRocket,
  FaChevronDown,
  FaExternalLinkAlt
} from 'react-icons/fa';
import Button from '../components/Button';
import DeveloperAvatar3D from '../components/DeveloperAvatar3D';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/hero.css';

const floatingStats = [
  {
    icon: <FaCodeBranch />,
    number: "14",
    suffix: "",
    label: "Public Repositories",
    subtext: "Verified GitHub",
    color: "#00f0ff",
    link: "https://github.com/Prajwal-S-45"
  },
  {
    icon: <FaTerminal />,
    number: "50+",
    suffix: "",
    label: "DSA Problems Solved",
    subtext: "Java & Algorithms",
    color: "#ff003c",
    link: "https://leetcode.com/u/Prajwal_S_A/"
  },
  {
    icon: <FaLayerGroup />,
    number: "10+",
    suffix: "",
    label: "Modern Technologies",
    subtext: "Java, React & SQL",
    color: "#38bdf8",
    link: "#skills"
  },
  {
    icon: <FaRocket />,
    number: "6",
    suffix: "",
    label: "Featured Repositories",
    subtext: "Full Stack & AI",
    color: "#a855f7",
    link: "#projects"
  }
];

const Hero = () => {
  const { personal } = portfolioData;
  const isAvailable = personal.availability?.configured;

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* Cyberpunk Red, Cyan & Violet Ambient Lighting */}
      <div className="hero-ambient-lights" aria-hidden="true">
        <motion.div
          className="hero-light-orb hero-light-cyan"
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -35, 25, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="hero-light-orb hero-light-red"
          animate={{
            x: [0, -45, 30, 0],
            y: [0, 30, -30, 0],
            scale: [1, 1.18, 0.92, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="hero-light-orb hero-light-purple"
          animate={{
            x: [0, 25, -35, 0],
            y: [0, -25, 35, 0],
            scale: [1, 1.12, 0.94, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        {/* Futuristic Laser & Scanline Grid */}
        <div className="hero-geometric-grid" />
        <div className="hero-scanline-overlay" />
      </div>

      <div className="container hero-container">
        {/* Top Asymmetric Main Layout */}
        <div className="hero-content-wrapper">
          {/* Left Column: Bold Cinematic Header & CTAs */}
          <motion.div
            className="hero-text-col"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Tactical System HUD Badge */}
            <motion.div variants={fadeInUp} className="hero-badge-wrapper">
              <div className="hero-hud-telemetry">
                <span className="telemetry-bracket">[</span>
                <span className="telemetry-code">SYS_ONLINE // DEV_WORKSPACE</span>
                <span className="telemetry-bracket">]</span>
              </div>
              <div className={`hero-availability-pill ${isAvailable ? 'is-available' : 'is-neutral'}`}>
                <span className="availability-ping-outer">
                  <span className="availability-ping-core" />
                </span>
                <span className="availability-label">
                  {isAvailable ? personal.availability.statusText : personal.availability.neutralText}
                </span>
              </div>
            </motion.div>

            {/* Cinematic Main Heading: "HI, I'M PRAJWAL." */}
            <motion.div variants={fadeInUp} className="hero-greeting-box">
              <span className="greeting-eyebrow">
                <span className="eyebrow-accent">&lt;init&gt;</span> SOFTWARE ARCHITECT & FULL STACK DEVELOPER <span className="eyebrow-accent">&lt;/init&gt;</span>
              </span>
              <h1 className="hero-main-title">
                HI, I'M <span className="gradient-text hero-name-highlight">PRAJWAL</span>.
              </h1>
            </motion.div>

            {/* Role Line 1 & Line 2 */}
            <motion.div variants={fadeInUp} className="hero-title-role-group">
              <h2 className="hero-role-primary">
                Java Full Stack Developer
              </h2>
              <div className="hero-role-secondary">
                <span className="role-tag-bracket">&lt;</span>
                <span className="role-segment">Software Developer</span>
                <span className="role-divider">&bull;</span>
                <span className="role-segment">Problem Solver</span>
                <span className="role-tag-bracket">/&gt;</span>
              </div>
            </motion.div>

            {/* Professional Introduction */}
            <motion.p variants={fadeInUp} className="hero-intro-text">
              Engineering scalable backend architectures, normalized relational database schemas, and responsive web applications. Dedicated to writing clean, maintainable code with <strong className="text-white">Java</strong>, <span className="text-cyan">MySQL</span>, <span className="text-red">Spring</span>, and modern <span className="text-cyan">React</span> ecosystems.
            </motion.p>

            {/* CTAs: Explore Projects & Download Resume */}
            <motion.div variants={fadeInUp} className="hero-actions-group">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                icon={<FaArrowRight />}
                iconPosition="right"
                className="hero-primary-btn"
              >
                Explore Projects
              </Button>
              <Button
                href="#resume"
                variant="secondary"
                size="lg"
                icon={<FaFileDownload />}
                iconPosition="left"
                className="hero-secondary-btn"
              >
                Download Resume
              </Button>
            </motion.div>

            {/* Verified GitHub and LinkedIn Links */}
            <motion.div variants={fadeInUp} className="hero-socials-row">
              <span className="socials-label">Direct Connect:</span>
              <div className="social-links-list">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-pill github-pill"
                  aria-label="GitHub Profile"
                >
                  <FaGithub className="social-icon" />
                  <span className="social-name">github.com/Prajwal-S-45</span>
                  <FaExternalLinkAlt className="external-tiny" />
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-pill linkedin-pill"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin className="social-icon" />
                  <span className="social-name">linkedin.com/in/prajwal-angadi-45ps</span>
                  <FaExternalLinkAlt className="external-tiny" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Futuristic Developer Avatar */}
          <motion.div
            className="hero-media-col"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <DeveloperAvatar3D />
          </motion.div>
        </div>

        {/* Section 3: Floating Dashboard Statistics */}
        <motion.div
          className="hero-floating-stats-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {floatingStats.map((stat, idx) => (
            <motion.a
              key={stat.label}
              href={stat.link}
              target={stat.link.startsWith('http') ? '_blank' : '_self'}
              rel={stat.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              variants={fadeInUp}
              className="hero-stat-card"
            >
              <div className="stat-card-glow-edge" style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }} />
              <div className="stat-card-inner">
                <div
                  className="stat-card-icon"
                  style={{ color: stat.color, borderColor: `${stat.color}40`, backgroundColor: `${stat.color}15` }}
                >
                  {stat.icon}
                </div>
                <div className="stat-card-meta">
                  <div className="stat-number-row">
                    <span className="stat-val">{stat.number}</span>
                    <span className="stat-suffix">{stat.suffix}</span>
                  </div>
                  <span className="stat-lbl">{stat.label}</span>
                  <span className="stat-sub">{stat.subtext}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Animated Scroll-Down Indicator */}
      <motion.div
        className="hero-scroll-indicator"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        onClick={scrollToAbout}
        role="button"
        tabIndex={0}
        aria-label="Scroll down to About section"
      >
        <span className="scroll-indicator-text">SCROLL TO DISCOVER</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaChevronDown className="scroll-arrow-icon" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
