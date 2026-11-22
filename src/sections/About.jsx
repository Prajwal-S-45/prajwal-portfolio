import React from 'react';
import { motion } from 'framer-motion';
import {
  FaCode,
  FaLightbulb,
  FaServer,
  FaDatabase,
  FaLaptopCode,
  FaBookReader,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaTerminal,
  FaCompass,
  FaRoad,
  FaShieldAlt
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/about.css';

const aboutDimensions = [
  {
    id: "background",
    title: "My Background",
    icon: <FaGraduationCap />,
    color: "#00f0ff",
    tag: "Education & Roots",
    content: "Computer Science & Engineering undergraduate at REVA University, Bengaluru. Rooted in strong theoretical foundations of computer systems, object-oriented design, and database engineering."
  },
  {
    id: "development-interests",
    title: "Development Interests",
    icon: <FaServer />,
    color: "#ff003c",
    tag: "Architecture & Scale",
    content: "Building high-performance Java backend services, architecting normalized MySQL schemas, exploring RESTful microservices, and developing real-time synchronized applications using WebSockets."
  },
  {
    id: "technical-direction",
    title: "Technical Direction",
    icon: <FaCompass />,
    color: "#a855f7",
    tag: "Future Roadmap",
    content: "Expanding deep expertise across the enterprise Spring ecosystem, cloud-native deployments, distributed concurrency, and integrating intelligent AI APIs into production systems."
  },
  {
    id: "approach",
    title: "Approach to Development",
    icon: <FaShieldAlt />,
    color: "#38bdf8",
    tag: "Engineering Philosophy",
    content: "Writing clean, modular code following SOLID principles. Prioritizing defensive schema design (ACID compliance), predictable API contracts, and optimal time/space complexity (O(N), O(log N))."
  },
  {
    id: "learning-journey",
    title: "Learning Journey",
    icon: <FaRoad />,
    color: "#10b981",
    tag: "Continuous Evolution",
    content: "Self-driven engineer actively practicing daily coding patterns on LeetCode, contributing to open-source GitHub repositories, and transforming complex specifications into deployable software."
  }
];

const About = () => {
  const { personal } = portfolioData;

  return (
    <section id="about" className="section-wrapper about-section">
      <div className="container">
        <SectionHeading
          badge="// 01. PROFILE_MANIFEST"
          title="About"
          highlight="My Journey"
          subtitle="A comprehensive look at my engineering philosophy, technical background, and approach to building scalable software."
        />

        <div className="about-asymmetric-layout">
          {/* Left Column: Cyberpunk Interactive Code Manifest Card */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="about-terminal-col"
          >
            <GlassCard glowColor="cyan" className="about-terminal-card">
              <div className="terminal-header-bar">
                <div className="terminal-dots-cluster">
                  <span className="term-dot red" />
                  <span className="term-dot yellow" />
                  <span className="term-dot green" />
                </div>
                <span className="terminal-file-title">PrajwalManifest.java</span>
                <span className="terminal-status-pill">STATUS: ONLINE</span>
              </div>

              <div className="terminal-code-body">
                <pre className="code-block-content">
                  <code>
                    <span className="code-keyword">package</span> <span className="code-pkg">com.prajwal.identity</span>;{'\n\n'}
                    <span className="code-comment">/**{'\n'} * Verified Software Developer Profile{'\n'} * Core: Java Full Stack & System Engineering{'\n'} */</span>{'\n'}
                    <span className="code-keyword">public class</span> <span className="code-class">DeveloperProfile</span> {'{'}{'\n'}
                    {'  '}<span className="code-keyword">private final String</span> name = <span className="code-str">"Prajwal S A"</span>;{'\n'}
                    {'  '}<span className="code-keyword">private final String</span> institution = <span className="code-str">"REVA University"</span>;{'\n'}
                    {'  '}<span className="code-keyword">private final String</span> degree = <span className="code-str">"B.Tech CSE"</span>;{'\n'}
                    {'  '}<span className="code-keyword">private final String</span> location = <span className="code-str">"Bengaluru, India"</span>;{'\n\n'}
                    {'  '}<span className="code-keyword">public String</span> <span className="code-fn">getMission</span>() {'{'}{'\n'}
                    {'    '}<span className="code-keyword">return</span> <span className="code-str">"Architect scalable systems, "</span> +{'\n'}
                    {'           '}<span className="code-str">"optimize relational databases, "</span> +{'\n'}
                    {'           '}<span className="code-str">"and engineer robust web products."</span>;{'\n'}
                    {'  '}{'}'}{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>

              <div className="terminal-footer-meta">
                <div className="meta-badge-row">
                  <span className="meta-badge">
                    <FaGraduationCap className="meta-icon" /> REVA University
                  </span>
                  <span className="meta-badge">
                    <FaMapMarkerAlt className="meta-icon" /> Bengaluru, IN
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right Column: 5 Thematic Dimensions Grid */}
          <motion.div
            className="about-dimensions-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            {aboutDimensions.map((dim, idx) => (
              <motion.div key={dim.id} variants={fadeInUp}>
                <div className="dimension-cyber-card">
                  <div className="dim-glow-edge" style={{ background: `linear-gradient(90deg, transparent, ${dim.color}, transparent)` }} />
                  <div className="dim-card-header">
                    <div
                      className="dim-icon-box"
                      style={{ color: dim.color, borderColor: `${dim.color}40`, backgroundColor: `${dim.color}15` }}
                    >
                      {dim.icon}
                    </div>
                    <div className="dim-title-group">
                      <span className="dim-tag" style={{ color: dim.color }}>{dim.tag}</span>
                      <h4 className="dim-title">{dim.title}</h4>
                    </div>
                  </div>
                  <p className="dim-content">{dim.content}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
