import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaUsers,
  FaUserPlus,
  FaBook,
  FaCheckCircle,
  FaCodeBranch,
  FaTerminal
} from 'react-icons/fa';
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

const topRepositories = [
  {
    name: "Dayflow---Human-Resource-Management-System-",
    displayName: "Dayflow HRMS",
    lang: "Full Stack",
    langColor: "#00f0ff",
    url: "https://github.com/Prajwal-S-45/Dayflow---Human-Resource-Management-System-"
  },
  {
    name: "Music-app",
    displayName: "Music-app (Sync Streaming)",
    lang: "JavaScript",
    langColor: "#f7df1e",
    url: "https://github.com/Prajwal-S-45/Music-app"
  },
  {
    name: "Multi-Vendor-E-Commerce-Platform",
    displayName: "Multi-Vendor E-Commerce",
    lang: "Java",
    langColor: "#f89820",
    url: "https://github.com/Prajwal-S-45/Multi-Vendor-E-Commerce-Platform"
  },
  {
    name: "AI-Powered-Architecture-Review-Assistant",
    displayName: "AI Architecture Review",
    lang: "JavaScript",
    langColor: "#f7df1e",
    url: "https://github.com/Prajwal-S-45/AI-Powered-Architecture-Review-Assistant"
  },
  {
    name: "AI-Powered-Real-Time-Arbitrage-Detection-Engine",
    displayName: "Real-Time Arbitrage Engine",
    lang: "Node.js",
    langColor: "#68a063",
    url: "https://github.com/Prajwal-S-45/AI-Powered-Real-Time-Arbitrage-Detection-Engine"
  },
  {
    name: "Leetcode-Problem-Solved",
    displayName: "LeetCode Solutions Tracker",
    lang: "Java",
    langColor: "#f89820",
    url: "https://github.com/Prajwal-S-45/Leetcode-Problem-Solved"
  }
];

const CodingProfiles = () => {
  const { codingProfiles } = portfolioData;
  const githubProfile = codingProfiles.find(p => p.platform === 'GitHub');
  const leetcodeProfile = codingProfiles.find(p => p.platform === 'LeetCode');
  const secondaryProfiles = codingProfiles.filter(p => p.platform !== 'GitHub' && p.platform !== 'LeetCode');

  // Real-time GitHub statistics with graceful fallback
  const fallbackStats = githubProfile?.verifiedStats || {
    publicRepos: 14,
    followers: 7,
    following: 8,
    bio: "B.Tech CSE | Aspiring developer | AI enthusiast | Java & DSA",
    avatarUrl: "https://avatars.githubusercontent.com/u/165166755?v=4",
    languages: [
      { name: "JavaScript", percentage: 40, color: "#f7df1e" },
      { name: "Python", percentage: 30, color: "#3776ab" },
      { name: "Java", percentage: 20, color: "#f89820" },
      { name: "TypeScript", percentage: 10, color: "#3178c6" }
    ]
  };

  const [githubStats, setGithubStats] = useState(fallbackStats);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://api.github.com/users/Prajwal-S-45');
        if (!res.ok) throw new Error('GitHub API rate limited or unavailable');
        const data = await res.json();
        if (isMounted && data.public_repos !== undefined) {
          setGithubStats(prev => ({
            ...prev,
            publicRepos: data.public_repos,
            followers: data.followers,
            following: data.following,
            bio: data.bio || prev.bio,
            avatarUrl: data.avatar_url || prev.avatarUrl
          }));
        }
      } catch (err) {
        // Graceful fallback to verified stats without error logging
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchGitHubData();
    return () => { isMounted = false; };
  }, []);

  return (
    <section id="coding-profiles" className="section-wrapper coding-profiles-section">
      <div className="container">
        <SectionHeading
          badge="Verified Profiles & Metrics"
          title="Coding Profiles &"
          highlight="Developer Statistics"
          subtitle="Real-time public data from GitHub and algorithmic problem-solving practice on competitive platforms."
        />

        <div className="profiles-dashboard-grid">
          {/* 1. Featured GitHub Profile & Stats Card */}
          <motion.div
            className="dashboard-col-featured"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <GlassCard glowColor="cyan" className="github-dashboard-card">
              <div className="dashboard-card-glow-edge" />

              {/* Profile Identity Top */}
              <div className="github-profile-header">
                <div className="github-avatar-wrap">
                  <img
                    src={githubStats.avatarUrl}
                    alt="Prajwal-S-45 GitHub Avatar"
                    className="github-avatar-img"
                  />
                  <span className="github-online-status" />
                </div>

                <div className="github-user-meta">
                  <div className="github-title-row">
                    <h3 className="github-username">Prajwal-S-45</h3>
                    <span className="github-verified-tag">
                      <FaCheckCircle className="check-icon" /> Verified Profile
                    </span>
                  </div>
                  <p className="github-bio">{githubStats.bio}</p>
                </div>

                <a
                  href="https://github.com/Prajwal-S-45"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-profile-cta-btn"
                  aria-label="View Prajwal-S-45 GitHub Profile"
                >
                  <FaGithub /> View GitHub <FaExternalLinkAlt className="external-tiny" />
                </a>
              </div>

              {/* Animated Statistics Counters Row */}
              <div className="github-stats-row">
                <div className="stat-counter-box">
                  <div className="counter-icon-box cyan-tint">
                    <FaBook />
                  </div>
                  <div className="counter-data">
                    <span className="counter-number">{githubStats.publicRepos}</span>
                    <span className="counter-label">Public Repos</span>
                  </div>
                </div>

                <div className="stat-counter-box">
                  <div className="counter-icon-box purple-tint">
                    <FaUsers />
                  </div>
                  <div className="counter-data">
                    <span className="counter-number">{githubStats.followers}</span>
                    <span className="counter-label">Followers</span>
                  </div>
                </div>

                <div className="stat-counter-box">
                  <div className="counter-icon-box blue-tint">
                    <FaUserPlus />
                  </div>
                  <div className="counter-data">
                    <span className="counter-number">{githubStats.following}</span>
                    <span className="counter-label">Following</span>
                  </div>
                </div>
              </div>

              {/* Most-Used Languages Clean Visualizer */}
              <div className="languages-breakdown-section">
                <div className="languages-header">
                  <span className="languages-title">
                    <FaCodeBranch className="lang-icon" /> Most-Used Languages Across Repositories
                  </span>
                  <span className="languages-source-tag">GitHub Public Repos</span>
                </div>

                {/* Multi-segment Distribution Bar */}
                <div className="multi-lang-progress-bar">
                  {fallbackStats.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="lang-segment"
                      style={{
                        width: `${lang.percentage}%`,
                        backgroundColor: lang.color
                      }}
                      title={`${lang.name}: ${lang.percentage}%`}
                    />
                  ))}
                </div>

                {/* Languages Legend Pills */}
                <div className="languages-legend-row">
                  {fallbackStats.languages.map((lang) => (
                    <div key={lang.name} className="lang-legend-item">
                      <span className="legend-dot" style={{ backgroundColor: lang.color }} />
                      <span className="legend-name">{lang.name}</span>
                      <span className="legend-pct">{lang.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Verified Repositories Ticker */}
              <div className="recent-repos-section">
                <span className="repos-lead-title">Verified Public Repositories</span>
                <div className="repos-chips-grid">
                  {topRepositories.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-mini-chip"
                    >
                      <FaBook className="repo-icon" />
                      <span className="repo-name-text">{repo.displayName}</span>
                      <span
                        className="repo-lang-pill"
                        style={{ color: repo.langColor }}
                      >
                        {repo.lang}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* 2. LeetCode & Problem Solving Dashboard Card */}
          <motion.div
            className="dashboard-col-side"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <GlassCard glowColor="purple" className="leetcode-dashboard-card">
              <div className="leetcode-card-header">
                <div className="leetcode-brand-bubble">
                  <SiLeetcode />
                </div>
                <div>
                  <h3 className="leetcode-title">LeetCode</h3>
                  <span className="leetcode-handle">@Prajwal_S_A</span>
                </div>
              </div>

              <div className="leetcode-focus-badge">
                <FaTerminal className="term-icon" /> {leetcodeProfile?.focus || "Data Structures & Algorithms in Java"}
              </div>

              <p className="leetcode-desc">
                {leetcodeProfile?.description}
              </p>

              {/* Problem Solving Highlights Checklist */}
              <div className="problem-solving-checklist">
                <h4 className="checklist-heading">Problem-Solving Highlights:</h4>
                <ul className="checklist-items">
                  {leetcodeProfile?.problemSolvingHighlights?.map((hl, idx) => (
                    <li key={idx}>
                      <FaCheckCircle className="check-green" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="leetcode-actions-bottom">
                <a
                  href={leetcodeProfile?.url || "https://leetcode.com/u/Prajwal_S_A/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leetcode-cta-btn"
                >
                  <SiLeetcode /> View LeetCode Profile &rarr;
                </a>
              </div>
            </GlassCard>

            {/* 3. Secondary Platforms (HackerRank & GeeksforGeeks) */}
            <div className="secondary-platforms-grid">
              {secondaryProfiles.map((platform) => (
                <GlassCard
                  key={platform.platform}
                  glowColor="blue"
                  className="secondary-platform-tile"
                >
                  <div className="sec-platform-top">
                    <div
                      className="sec-icon-box"
                      style={{ color: platform.color, borderColor: `${platform.color}40` }}
                    >
                      {platformIcons[platform.icon] || <FaCode />}
                    </div>
                    <span className="sec-tag">{platform.metrics}</span>
                  </div>
                  <h4 className="sec-title">{platform.platform}</h4>
                  <p className="sec-desc">{platform.description}</p>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sec-profile-link"
                    style={{ color: platform.color }}
                  >
                    Visit Profile &rarr;
                  </a>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
