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
  FaCheckCircle
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/about.css';

const pillars = [
  {
    id: "programming",
    title: "Programming",
    icon: <FaCode />,
    color: "#00f0ff",
    tag: "Core Discipline",
    description: "Writing clean, modular, and maintainable code in Java, Python, and JavaScript with strong adherence to Object-Oriented principles."
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    icon: <FaLightbulb />,
    color: "#f59e0b",
    tag: "Algorithmic Logic",
    description: "Approaching complex software challenges with structured algorithmic thinking, data structures, and optimized time/space complexity."
  },
  {
    id: "backend-dev",
    title: "Backend Development",
    icon: <FaServer />,
    color: "#a855f7",
    tag: "Server Architecture",
    description: "Designing scalable server-side systems, RESTful web services, multi-tier MVC architectures, and secure API endpoints."
  },
  {
    id: "database-mgmt",
    title: "Database Management",
    icon: <FaDatabase />,
    color: "#38bdf8",
    tag: "Relational Persistence",
    description: "Architecting normalized relational schemas in MySQL, optimizing complex SQL queries, and ensuring ACID transactional consistency."
  },
  {
    id: "practical-apps",
    title: "Building Practical Applications",
    icon: <FaLaptopCode />,
    color: "#10b981",
    tag: "Applied Engineering",
    description: "Translating real-world user requirements into end-to-end full-stack applications—from intuitive frontends to persistent backends."
  },
  {
    id: "continuous-learning",
    title: "Continuous Learning",
    icon: <FaBookReader />,
    color: "#ec4899",
    tag: "Growth Mindset",
    description: "Proactively expanding my technical toolkit, exploring distributed systems, modern frameworks, and industry best practices."
  }
];

const About = () => {
  const { personal } = portfolioData;

  return (
    <section id="about" className="section-wrapper about-section">
      <div className="container">
        <SectionHeading
          badge="Professional Profile"
          title="About"
          highlight="Me"
          subtitle="A Computer Science and Engineering student at REVA University dedicated to Java Full Stack Development, robust backend architectures, and continuous learning."
        />

        {/* Narrative Glass Header Card */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="about-narrative-wrapper"
        >
          <GlassCard glowColor="cyan" className="about-narrative-card">
            <div className="narrative-top-row">
              <div className="narrative-avatar-emblem">
                <span className="emblem-text">PS</span>
              </div>
              <div className="narrative-lead-info">
                <span className="lead-university-badge">
                  <FaGraduationCap className="badge-cap-icon" /> REVA University &bull; B.Tech CSE
                </span>
                <h3 className="narrative-name">{personal.fullName || "Prajwal S A"}</h3>
                <p className="narrative-role-text">{personal.title}</p>
              </div>
              <div className="narrative-location-box">
                <FaMapMarkerAlt className="loc-pin" />
                <span>{personal.location}</span>
              </div>
            </div>

            <div className="narrative-body-text">
              <p>
                I am a <strong>Computer Science and Engineering student</strong> at <strong>REVA University</strong> with a strong passion for <strong>Java Full Stack Development</strong>. My technical foundation centers on building reliable server-side systems, designing structured relational databases, and crafting responsive user experiences.
              </p>
              <p>
                Driven by curiosity and a commitment to continuous learning, I enjoy transforming complex requirements into functional, scalable software. Whether modeling database schemas, optimizing backend APIs, or solving algorithmic problems, I focus on writing clean, well-architected code that delivers measurable value.
              </p>
            </div>
          </GlassCard>
        </motion.div>

        {/* 6 Key Pillars Bento Grid */}
        <div className="about-pillars-header">
          <h3 className="pillars-section-title">
            <span className="gradient-text">Core Engineering Pillars</span> & Focus Areas
          </h3>
          <span className="pillars-count-tag">6 Focus Disciplines</span>
        </div>

        <motion.div
          className="about-pillars-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {pillars.map((pillar) => (
            <motion.div key={pillar.id} variants={fadeInUp}>
              <GlassCard
                glowColor={pillar.id.includes('database') || pillar.id.includes('programming') ? 'cyan' : 'purple'}
                className="pillar-card"
              >
                <div className="pillar-card-top">
                  <div
                    className="pillar-icon-box"
                    style={{
                      color: pillar.color,
                      backgroundColor: `${pillar.color}15`,
                      borderColor: `${pillar.color}35`
                    }}
                  >
                    {pillar.icon}
                  </div>
                  <span className="pillar-tag-badge">{pillar.tag}</span>
                </div>

                <h4 className="pillar-title">{pillar.title}</h4>
                <p className="pillar-description">{pillar.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
