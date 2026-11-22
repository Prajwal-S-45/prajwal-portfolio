import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFileAlt, FaBolt, FaSun } from 'react-icons/fa';
import '../styles/navbar.css';

const navItems = [
  { name: 'Home', href: '#hero', id: 'hero', index: '01' },
  { name: 'About', href: '#about', id: 'about', index: '02' },
  { name: 'Skills', href: '#skills', id: 'skills', index: '03' },
  { name: 'Projects', href: '#projects', id: 'projects', index: '04' },
  { name: 'Journey', href: '#journey', id: 'journey', index: '05' },
  { name: 'Contact', href: '#contact', id: 'contact', index: '06' }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio_theme') || 'cyber';
  });

  useEffect(() => {
    if (theme === 'overdrive') {
      document.body.classList.add('theme-overdrive');
    } else {
      document.body.classList.remove('theme-overdrive');
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'cyber' ? 'overdrive' : 'cyber';
    setTheme(nextTheme);
    localStorage.setItem('portfolio_theme', nextTheme);
    if (nextTheme === 'overdrive') {
      document.body.classList.add('theme-overdrive');
    } else {
      document.body.classList.remove('theme-overdrive');
    }
  };

  // Track scroll position to update sticky background and active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check if user is scrolled near bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
        return;
      }

      // Scroll Spy for active section indicator
      const scrollPosition = window.scrollY + 180;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const item = navItems[i];
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler with offset calculation for floating navbar
  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetEl = document.querySelector(href);
    if (targetEl) {
      const navOffset = 85;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <header className={`floating-navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-glass-island">
        {/* Glowing Top Laser Beam */}
        <div className="nav-top-laser-beam" />

        {/* Left Section: Futuristic Brand Logo & Telemetry Indicator */}
        <div className="nav-brand-cluster">
          <a
            href="#hero"
            className="navbar-logo-link"
            onClick={(e) => handleNavClick(e, '#hero', 'hero')}
            aria-label="Prajwal Portfolio Home"
          >
            <span className="logo-bracket">[</span>
            <span className="logo-brand-text">PRAJWAL</span>
            <span className="logo-brand-tag">_DEV</span>
            <span className="logo-bracket">]</span>
          </a>
          <span className="nav-online-beacon" title="System Online">
            <span className="beacon-core-dot" />
            <span className="beacon-ping-ring" />
          </span>
        </div>

        {/* Center: Desktop Navigation Items */}
        <nav className="desktop-navbar-nav" aria-label="Main Navigation">
          <ul className="desktop-nav-list">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.name} className="desktop-nav-item">
                  <a
                    href={item.href}
                    className={`desktop-nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                  >
                    <span className="nav-index-num">{item.index}.</span>
                    <span className="nav-label-text">{item.name}</span>
                    {isActive && (
                      <motion.div
                        className="active-indicator-pill"
                        layoutId="activeNavIndicator"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Section: Theme Toggle & Tactical Resume CTA */}
        <div className="navbar-actions-group">
          {/* Cyberpunk Theme Toggle with HUD Tag */}
          <button
            type="button"
            className={`navbar-theme-toggle-btn ${theme === 'overdrive' ? 'is-overdrive' : 'is-cyber'}`}
            onClick={toggleTheme}
            aria-label={`Toggle visual mode (current: ${theme})`}
            title={`Switch to ${theme === 'cyber' ? 'Overdrive Red' : 'Neon Cyan'} theme`}
          >
            {theme === 'cyber' ? (
              <>
                <FaBolt className="theme-toggle-icon bolt-cyan" />
                <span className="theme-toggle-label">CYBER</span>
              </>
            ) : (
              <>
                <FaSun className="theme-toggle-icon sun-red" />
                <span className="theme-toggle-label">OVRD</span>
              </>
            )}
          </button>

          {/* Tactical Resume Button */}
          <motion.a
            href="#resume"
            className="cyber-nav-resume-btn"
            onClick={(e) => handleNavClick(e, '#resume', 'resume')}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            aria-label="View Resume"
          >
            <span className="resume-btn-inner">
              <FaFileAlt className="resume-btn-icon" />
              <span className="resume-btn-text">RESUME</span>
            </span>
            <span className="btn-accent-glow" />
          </motion.a>

          {/* Animated Hamburger Button (Mobile) */}
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            <motion.span
              className="hamburger-bar"
              animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="hamburger-bar"
              animate={mobileMenuOpen ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="hamburger-bar"
              animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
          </button>
        </div>
      </div>

      {/* Animated Mobile Dropdown Menu (HUD Drawer) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-dropdown-menu"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-drawer-header">
              <span className="mobile-drawer-title">[SYS_NAVIGATION // MENU]</span>
              <span className="mobile-status-tag">ONLINE</span>
            </div>

            <nav className="mobile-menu-nav" aria-label="Mobile Navigation">
              <ul className="mobile-menu-list">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.name}
                      className="mobile-menu-item"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.035, duration: 0.2 }}
                    >
                      <a
                        href={item.href}
                        className={`mobile-menu-link ${isActive ? 'is-active' : ''}`}
                        onClick={(e) => handleNavClick(e, item.href, item.id)}
                      >
                        <span className="mobile-link-index">{item.index} //</span>
                        <span className="mobile-link-name">{item.name}</span>
                        {isActive && <span className="mobile-active-tag">ACTIVE</span>}
                      </a>
                    </motion.li>
                  );
                })}

                {/* Mobile Theme Toggle */}
                <motion.li
                  className="mobile-menu-item"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.035 + 0.02, duration: 0.2 }}
                >
                  <button
                    type="button"
                    className="mobile-theme-toggle-btn"
                    onClick={toggleTheme}
                  >
                    {theme === 'cyber' ? <FaBolt className="theme-toggle-icon bolt-cyan" /> : <FaSun className="theme-toggle-icon sun-red" />}
                    <span>THEME: {theme === 'cyber' ? 'CYBER NEON' : 'OVERDRIVE RED'}</span>
                  </button>
                </motion.li>

                {/* Mobile Resume Link */}
                <motion.li
                  className="mobile-menu-item mobile-resume-item"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.035 + 0.05, duration: 0.2 }}
                >
                  <a
                    href="#resume"
                    className="mobile-resume-btn"
                    onClick={(e) => handleNavClick(e, '#resume', 'resume')}
                  >
                    <FaFileAlt className="resume-icon" />
                    <span>VIEW RESUME // CREDENTIALS</span>
                  </a>
                </motion.li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
