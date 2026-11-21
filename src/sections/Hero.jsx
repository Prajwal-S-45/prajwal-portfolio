import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaEnvelope, FaFileDownload, FaCode, FaDatabase, FaServer, FaJava, FaReact } from 'react-icons/fa';
import { SiMysql } from 'react-icons/si';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer, floatingElement } from '../utils/motionVariants';
import '../styles/hero.css';

const Hero = () => {
  const { personal } = portfolioData;

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <motion.div
          className="hero-grid"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column: Text & CTAs */}
          <div className="hero-content">
            {/* Status Pill */}
            <motion.div variants={fadeInUp} className="hero-status-badge">
              <span className="status-ping" />
              <span className="status-text">{personal.status}</span>
            </motion.div>

            {/* Intro Greeting */}
            <motion.div variants={fadeInUp} className="hero-subheading">
              <span className="code-tag">&lt;p&gt;</span>
              <span>Hello, I am</span>
              <span className="code-tag">&lt;/p&gt;</span>
            </motion.div>

            {/* Hero Main Name */}
            <motion.h1 variants={fadeInUp} className="hero-title">
              Prajwal <span className="gradient-text">S A</span>
            </motion.h1>

            {/* Role Title */}
            <motion.h2 variants={fadeInUp} className="hero-role">
              {personal.title}
            </motion.h2>

            {/* Bio Description */}
            <motion.p variants={fadeInUp} className="hero-description">
              B.Tech Computer Science student at <strong className="highlight-text">REVA University</strong>. Passionate about engineering high-performance <strong className="highlight-text">Java Backend Systems</strong>, robust relational databases with <strong className="highlight-text">MySQL</strong>, and modern reactive user interfaces with <strong className="highlight-text">React</strong>.
            </motion.p>

            {/* Action Buttons */}
            <motion.div variants={fadeInUp} className="hero-cta-group">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                icon={<FaArrowRight />}
                iconPosition="right"
              >
                Explore Projects
              </Button>
              <Button
                href="#contact"
                variant="secondary"
                size="lg"
                icon={<FaEnvelope />}
                iconPosition="left"
              >
                Get In Touch
              </Button>
            </motion.div>

            {/* Micro Highlights Pill Row */}
            <motion.div variants={fadeInUp} className="hero-tech-pills">
              <span className="tech-pill-label">Core Focus:</span>
              <div className="tech-pill-list">
                <span className="tech-mini-pill"><FaJava /> Java OOP</span>
                <span className="tech-mini-pill"><FaServer /> Backend & APIs</span>
                <span className="tech-mini-pill"><SiMysql /> MySQL</span>
                <span className="tech-mini-pill"><FaReact /> React.js</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Futuristic Interactive Code Matrix Terminal */}
          <motion.div
            className="hero-visual-wrapper"
            variants={fadeInUp}
          >
            {/* Floating Decorative Badges */}
            <motion.div
              className="floating-tech-card float-top-right"
              variants={floatingElement}
              initial="initial"
              animate="animate"
            >
              <div className="tech-card-icon java-icon"><FaJava /></div>
              <div className="tech-card-info">
                <span className="tech-card-title">Java Specialist</span>
                <span className="tech-card-sub">Core & OOP Design</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-tech-card float-bottom-left"
              animate={{
                y: [8, -8, 8],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="tech-card-icon mysql-icon"><SiMysql /></div>
              <div className="tech-card-info">
                <span className="tech-card-title">Relational DB</span>
                <span className="tech-card-sub">MySQL & Schemas</span>
              </div>
            </motion.div>

            {/* Futuristic Glass Terminal Card */}
            <div className="glass-terminal-card">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </div>
                <div className="terminal-title">
                  <FaCode className="term-icon" /> DeveloperProfile.java
                </div>
                <div className="terminal-badge">JDK 21</div>
              </div>

              <div className="terminal-body">
                <pre className="code-block">
                  <code>
                    <span className="code-keyword">package</span> com.prajwalsa.developer;<br /><br />
                    <span className="code-keyword">public class</span> <span className="code-class">Engineer</span> <span className="code-keyword">implements</span> <span className="code-interface">FullStackDeveloper</span> &#123;<br />
                    &nbsp;&nbsp;<span className="code-keyword">private final String</span> name = <span className="code-string">"{personal.name}"</span>;<br />
                    &nbsp;&nbsp;<span className="code-keyword">private final String</span> university = <span className="code-string">"REVA University"</span>;<br />
                    &nbsp;&nbsp;<span className="code-keyword">private final String</span> major = <span className="code-string">"B.Tech CSE"</span>;<br />
                    &nbsp;&nbsp;<span className="code-keyword">private final String[]</span> primaryStack = &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">"Java"</span>, <span className="code-string">"MySQL"</span>, <span className="code-string">"React"</span>, <span className="code-string">"Node.js"</span><br />
                    &nbsp;&nbsp;&#125;;<br /><br />
                    &nbsp;&nbsp;<span className="code-annotation">@Override</span><br />
                    &nbsp;&nbsp;<span className="code-keyword">public void</span> <span className="code-method">engineerSolutions</span>() &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">this</span>.designCleanArchitecture();<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">this</span>.optimizeDatabaseQueries();<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">this</span>.buildScalableApplications();<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;
                  </code>
                </pre>
              </div>

              {/* Terminal Footer Status Bar */}
              <div className="terminal-footer">
                <div className="term-status-left">
                  <span className="term-branch-icon">&#9094;</span> main
                  <span className="term-separator">&bull;</span> UTF-8
                </div>
                <div className="term-status-right">
                  <span className="term-ready-dot" /> BUILD SUCCESS
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
