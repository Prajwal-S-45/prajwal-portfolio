import React from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaFileDownload,
  FaGithub,
  FaLinkedin,
  FaJava,
  FaReact,
  FaServer,
  FaChevronDown,
  FaCode
} from 'react-icons/fa';
import { SiMysql } from 'react-icons/si';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import {
  fadeInUp,
  staggerContainer,
  floatingElement
} from '../utils/motionVariants';
import '../styles/hero.css';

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
      {/* Subtle Animated Blue & Purple Ambient Lights within Hero */}
      <div className="hero-ambient-lights" aria-hidden="true">
        <motion.div
          className="hero-light-orb hero-light-cyan"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="hero-light-orb hero-light-purple"
          animate={{
            x: [0, -35, 25, 0],
            y: [0, 25, -25, 0],
            scale: [1, 1.15, 0.92, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        {/* Subtle geometric particles grid */}
        <div className="hero-geometric-grid" />
      </div>

      <div className="container hero-container">
        <div className="hero-content-wrapper">
          {/* Left Column: Information & CTAs */}
          <motion.div
            className="hero-text-col"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* 1. Subtle Availability Indicator (Configurable) */}
            <motion.div variants={fadeInUp} className="hero-badge-wrapper">
              <div className={`hero-availability-pill ${isAvailable ? 'is-available' : 'is-neutral'}`}>
                <span className="availability-ping-outer">
                  <span className="availability-ping-core" />
                </span>
                <span className="availability-label">
                  {isAvailable ? personal.availability.statusText : personal.availability.neutralText}
                </span>
              </div>
            </motion.div>

            {/* 2. Main Heading: "Hi, I'm Prajwal." */}
            <motion.div variants={fadeInUp} className="hero-greeting-box">
              <span className="greeting-eyebrow">
                <span className="eyebrow-accent">&lt;greeting&gt;</span> Welcome to my digital workspace <span className="eyebrow-accent">&lt;/greeting&gt;</span>
              </span>
              <h1 className="hero-main-title">
                Hi, I'm <span className="gradient-text hero-name-highlight">Prajwal</span>.
              </h1>
            </motion.div>

            {/* 3. Professional Title: "Java Full Stack Developer | Software Developer." */}
            <motion.h2 variants={fadeInUp} className="hero-title-role">
              <span className="role-segment">Java Full Stack Developer</span>
              <span className="role-divider">|</span>
              <span className="role-segment">Software Developer</span>
            </motion.h2>

            {/* 4. Short Professional Introduction */}
            <motion.p variants={fadeInUp} className="hero-intro-text">
              I specialize in building <strong className="text-white">scalable applications</strong> and solving <strong className="text-white">real-world problems</strong>. With a strong foundation in <span className="text-cyan">Java</span>, <span className="text-cyan">MySQL</span>, and modern <span className="text-cyan">Full Stack</span> architectures, I engineer clean, reliable, and high-performance digital solutions.
            </motion.p>

            {/* 5. Two Prominent Buttons: Explore My Work & Download Resume */}
            <motion.div variants={fadeInUp} className="hero-actions-group">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                icon={<FaArrowRight />}
                iconPosition="right"
                className="hero-primary-btn"
              >
                Explore My Work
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

            {/* 6. GitHub and LinkedIn Social Links */}
            <motion.div variants={fadeInUp} className="hero-socials-row">
              <span className="socials-label">Connect:</span>
              <div className="social-links-list">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-pill"
                  aria-label="GitHub Profile"
                >
                  <FaGithub className="social-icon" />
                  <span className="social-name">GitHub</span>
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-pill"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin className="social-icon" />
                  <span className="social-name">LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Professional Profile Image Area with Floating Animation */}
          <motion.div
            className="hero-media-col"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="profile-showcase-container"
              variants={floatingElement}
              initial="initial"
              animate="animate"
            >
              {/* Outer Rotating Cyber Glow Ring */}
              <div className="profile-glowing-ring" />

              {/* Glassmorphic Profile Card Frame */}
              <div className="profile-glass-frame">
                {personal.profileImage ? (
                  <img
                    src={personal.profileImage}
                    alt={personal.fullName || "Prajwal S A"}
                    className="profile-photo"
                  />
                ) : (
                  <div className="profile-avatar-placeholder">
                    <div className="avatar-cyber-grid" />
                    <div className="avatar-center-emblem">
                      <div className="emblem-initials">PS</div>
                      <div className="emblem-code-badge">&lt;dev/&gt;</div>
                    </div>
                    {/* High-tech inner detail lines */}
                    <div className="cyber-circle-inner" />
                    <div className="cyber-circle-outer" />
                  </div>
                )}

                {/* Profile Identity Overlay Bar */}
                <div className="profile-identity-bar">
                  <span className="identity-tag">Software Engineer</span>
                  <span className="identity-sub">REVA University</span>
                </div>
              </div>

              {/* Floating Decorative Tech Badges */}
              <motion.div
                className="profile-float-badge badge-top-right"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="badge-icon-box java-tint">
                  <FaJava />
                </div>
                <div className="badge-text-box">
                  <span className="badge-title">Java Full Stack</span>
                  <span className="badge-subtitle">Enterprise & Core OOP</span>
                </div>
              </motion.div>

              <motion.div
                className="profile-float-badge badge-bottom-left"
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="badge-icon-box problem-tint">
                  <FaCode />
                </div>
                <div className="badge-text-box">
                  <span className="badge-title">Problem Solving</span>
                  <span className="badge-subtitle">Algorithms & SQL</span>
                </div>
              </motion.div>

              <motion.div
                className="profile-float-badge badge-center-left"
                animate={{ x: [-4, 4, -4] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="badge-icon-box server-tint">
                  <FaServer />
                </div>
                <div className="badge-text-box">
                  <span className="badge-title">Backend Architecture</span>
                  <span className="badge-subtitle">APIs & Microservices</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 7. Animated Scroll-Down Indicator */}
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
        <div className="mouse-scroll-icon">
          <div className="mouse-wheel-dot" />
        </div>
        <div className="scroll-text-group">
          <span className="scroll-text">Scroll Down</span>
          <FaChevronDown className="scroll-chevron-icon" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
