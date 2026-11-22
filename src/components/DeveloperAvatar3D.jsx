import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaJava, FaReact, FaDatabase, FaCode, FaTerminal, FaLaptopCode } from 'react-icons/fa';
import '../styles/avatar3d.css';

const DeveloperAvatar3D = () => {
  const cardRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  // Mouse tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const smoothRotateX = useSpring(mouseY, springConfig);
  const smoothRotateY = useSpring(mouseX, springConfig);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches && !reducedMotionQuery.matches) {
      setCanTilt(true);
    }
  }, []);

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(xPct * 12);
    mouseY.set(-yPct * 12);
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={cardRef}
      className="developer-3d-scene"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. Ambient Background Glowing Rings */}
      <div className="scene-ambient-ring ring-outer" />
      <div className="scene-ambient-ring ring-inner" />

      {/* 2. Floating 3D Main Container */}
      <motion.div
        className="avatar-3d-card-wrapper"
        style={{
          rotateX: canTilt ? smoothRotateX : 0,
          rotateY: canTilt ? smoothRotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          y: [-8, 8, -8]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        {/* Holographic Glowing Backdrop */}
        <div className="avatar-glass-shield">
          <div className="shield-glow-trim" />
          
          {/* Cybernetic Developer 3D Vector Artwork */}
          <div className="developer-illustration-layer">
            <svg
              className="developer-3d-svg"
              viewBox="0 0 320 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="3D Developer Avatar"
            >
              <defs>
                <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0d1b38" />
                  <stop offset="100%" stopColor="#060c1d" />
                </linearGradient>
                <linearGradient id="neonCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f0ff" />
                  <stop offset="100%" stopColor="#0088ff" />
                </linearGradient>
                <linearGradient id="neonPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
                <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffd8b3" />
                  <stop offset="100%" stopColor="#f3b98c" />
                </linearGradient>
                <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Developer Body / Cyber Hoodie */}
              <path
                d="M80 320 C80 230, 110 205, 160 205 C210 205, 240 230, 240 320 Z"
                fill="url(#hoodieGrad)"
                stroke="rgba(0, 240, 255, 0.4)"
                strokeWidth="2"
              />
              <path
                d="M120 220 L160 270 L200 220"
                stroke="url(#neonCyan)"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Neck & Face */}
              <rect x="145" y="175" width="30" height="35" rx="8" fill="url(#skinGrad)" />
              <ellipse cx="160" cy="140" rx="42" ry="48" fill="url(#skinGrad)" />

              {/* Developer Hair */}
              <path
                d="M116 130 C116 90, 140 76, 160 76 C180 76, 204 90, 204 130 C194 100, 175 92, 160 92 C145 92, 126 100, 116 130 Z"
                fill="#1a1c29"
              />

              {/* Smart Developer Glasses with Cyan Reflection */}
              <rect x="126" y="128" width="28" height="18" rx="6" fill="rgba(0, 240, 255, 0.2)" stroke="#00f0ff" strokeWidth="2" />
              <rect x="166" y="128" width="28" height="18" rx="6" fill="rgba(0, 240, 255, 0.2)" stroke="#00f0ff" strokeWidth="2" />
              <line x1="154" y1="137" x2="166" y2="137" stroke="#00f0ff" strokeWidth="2" />
              <line x1="130" y1="133" x2="142" y2="133" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
              <line x1="170" y1="133" x2="182" y2="133" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

              {/* Pro Studio Headset with Glowing LEDs */}
              <path
                d="M112 140 C106 100, 128 70, 160 70 C192 70, 214 100, 208 140"
                fill="none"
                stroke="#2a334d"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <rect x="108" y="125" width="12" height="30" rx="6" fill="#0b1329" stroke="url(#neonPurple)" strokeWidth="2" filter="url(#neonGlow)" />
              <rect x="200" y="125" width="12" height="30" rx="6" fill="#0b1329" stroke="url(#neonPurple)" strokeWidth="2" filter="url(#neonGlow)" />
              <circle cx="114" cy="140" r="3" fill="#a855f7" />
              <circle cx="206" cy="140" r="3" fill="#a855f7" />

              {/* 3D Holographic Laptop Screen in Front */}
              <g transform="translate(90, 225)">
                {/* Laptop Base */}
                <path d="M0 55 L140 55 L125 70 L15 70 Z" fill="#091124" stroke="rgba(0, 240, 255, 0.5)" strokeWidth="1.5" />
                {/* Laptop Screen with Code Matrix */}
                <rect x="15" y="0" width="110" height="55" rx="6" fill="#050b1a" stroke="url(#neonCyan)" strokeWidth="2" filter="url(#neonGlow)" />
                {/* Code Lines on Screen */}
                <line x1="25" y1="14" x2="65" y2="14" stroke="#00f0ff" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="25" y1="24" x2="95" y2="24" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="25" y1="34" x2="78" y2="34" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="25" y1="44" x2="55" y2="44" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
              </g>

              {/* Floating Holographic Particles */}
              <circle cx="70" cy="90" r="2.5" fill="#00f0ff" opacity="0.7" />
              <circle cx="250" cy="110" r="3" fill="#a855f7" opacity="0.8" />
              <circle cx="85" cy="210" r="2" fill="#38bdf8" opacity="0.6" />
              <circle cx="240" cy="230" r="2.5" fill="#00f0ff" opacity="0.7" />
            </svg>
          </div>

          {/* Identity Tag Badge */}
          <div className="avatar-identity-pill">
            <span className="identity-dot" />
            <span className="identity-text">Java Full Stack &bull; REVA University</span>
          </div>
        </div>

        {/* 3. Orbiting Floating 3D Badges */}
        <motion.div
          className="avatar-orbit-badge badge-top-left"
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="badge-icon java-bg"><FaJava /></div>
          <div className="badge-details">
            <span className="b-title">Java Backend</span>
            <span className="b-desc">Spring & OOP</span>
          </div>
        </motion.div>

        <motion.div
          className="avatar-orbit-badge badge-top-right"
          animate={{ y: [6, -6, 6] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="badge-icon react-bg"><FaReact /></div>
          <div className="badge-details">
            <span className="b-title">React.js</span>
            <span className="b-desc">Modern SPA</span>
          </div>
        </motion.div>

        <motion.div
          className="avatar-orbit-badge badge-bottom-right"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="badge-icon db-bg"><FaDatabase /></div>
          <div className="badge-details">
            <span className="b-title">MySQL Relational</span>
            <span className="b-desc">ACID & Schemas</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DeveloperAvatar3D;
