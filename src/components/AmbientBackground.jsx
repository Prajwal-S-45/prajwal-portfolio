import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import '../styles/ambient.css';

const AmbientBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Only track spotlight on desktop devices with fine pointers
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!mediaQuery.matches || reducedMotionQuery.matches) return;

    let rafId = null;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;

    const handleMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (containerRef.current) {
            containerRef.current.style.setProperty('--spotlight-x', `${targetX}px`);
            containerRef.current.style.setProperty('--spotlight-y', `${targetY}px`);
          }
          rafId = null;
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className="ambient-background" aria-hidden="true">
      {/* 1. Dynamic Ambient Glowing Orbs */}
      <motion.div
        className="ambient-orb orb-cyan"
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -50, 20, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="ambient-orb orb-purple"
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 60, -30, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="ambient-orb orb-blue"
        animate={{
          x: [0, 30, -40, 0],
          y: [0, 35, -45, 0],
          scale: [1, 1.1, 0.92, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="ambient-orb orb-red"
        animate={{
          x: [0, -40, 35, 0],
          y: [0, -30, 45, 0],
          scale: [1, 1.18, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* 2. Mouse-Following Ambient Spotlight */}
      <div className="ambient-spotlight" />

      {/* 3. Floating Background Particles (Pure Lightweight CSS) */}
      <div className="ambient-particles-layer">
        <span className="particle p1" />
        <span className="particle p2" />
        <span className="particle p3" />
        <span className="particle p4" />
        <span className="particle p5" />
        <span className="particle p6" />
        <span className="particle p7" />
        <span className="particle p8" />
        <span className="particle p9" />
        <span className="particle p10" />
        <span className="particle p11" />
        <span className="particle p12" />
      </div>

      {/* 4. Cyber Grid Overlay */}
      <div className="ambient-grid-overlay" />

      {/* 5. Vignette Depth Layer */}
      <div className="ambient-vignette" />
    </div>
  );
};

export default AmbientBackground;
