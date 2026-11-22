import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';
import '../styles/footer.css';

const Footer = ({ onOpenEducation }) => {
  const { personal } = portfolioData;

  const quickNav = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Tech Stack', href: '#tech-stack' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Journey', href: '#journey' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Profiles', href: '#coding-profiles' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="portfolio-footer">
      <div className="container footer-container">
        <div className="footer-top-grid">
          {/* Identity Column */}
          <div className="footer-identity-col">
            <a href="#hero" className="footer-logo">
              <span className="logo-symbol">&lt;</span>
              <span className="logo-name">Prajwal S A</span>
              <span className="logo-symbol">/&gt;</span>
            </a>
            <p className="footer-tagline">
              Software Developer & Java Full Stack Developer specializing in robust backend systems, relational databases, and clean modern web architectures.
            </p>
            <div className="footer-status-pill">
              <span className="status-beacon" />
              <span className="status-label">Available for Software Roles & Projects</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-links">
              {quickNav.map((link) => (
                <li key={link.name}>
                  {link.name === 'Education' ? (
                    <button
                      type="button"
                      className="footer-link"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onOpenEducation) onOpenEducation();
                      }}
                      title="View Education Background & Academic Credentials"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a href={link.href} className="footer-link">
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="footer-connect-col">
            <h4 className="footer-col-title">Connect & Profiles</h4>
            <div className="footer-social-row">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="GitHub Profile"
              >
                <FaGithub />
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin />
              </a>
              <a
                href={personal.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LeetCode Profile"
              >
                <SiLeetcode />
              </a>
              <a
                href={personal.socials.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="HackerRank Profile"
              >
                <SiHackerrank />
              </a>
              <a
                href={personal.socials.email}
                className="footer-social-btn"
                aria-label="Send Email"
              >
                <FaEnvelope />
              </a>
            </div>
            <div className="footer-meta-item">
              <span className="meta-label">Campus:</span>
              <span className="meta-value">REVA University, Bengaluru</span>
            </div>
            <div className="footer-meta-item">
              <span className="meta-label">Discipline:</span>
              <span className="meta-value">B.Tech Computer Science</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} {personal.name}. Designed & Built with React, Framer Motion & Custom CSS.
          </p>
          <div className="system-indicator">
            <span className="system-dot" />
            <span className="system-text">High-Efficiency Protocol 200 OK</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

