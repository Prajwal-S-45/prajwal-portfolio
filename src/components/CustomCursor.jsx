import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import '../styles/cursor.css';

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  // Raw mouse coordinates for precise dot positioning
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for outer ring to create elegant organic trail
  const springConfig = { damping: 24, stiffness: 280, mass: 0.45 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on desktop pointer devices without reduced motion preferences
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!hoverQuery.matches || reducedMotionQuery.matches) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive = target.closest(
        'a, button, input, textarea, select, [role="button"], .custom-btn, .filter-btn, .repo-mini-chip, .project-mockup-wrapper, .navbar-logo-link, .interactive, .contact-social-tile, .resume-category-chip'
      );
      setIsHovered(!!isInteractive);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovered(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isEnabled || !isVisible) {
    return null;
  }

  return (
    <div className="custom-cursor-root" aria-hidden="true">
      {/* 1. Outer Smooth Follower Ring with Cyan Ambient Glow */}
      <motion.div
        className={`cursor-ring ${isHovered ? 'is-hovered' : ''} ${isClicking ? 'is-clicking' : ''}`}
        style={{
          x: smoothX,
          y: smoothY,
        }}
      />

      {/* 2. Inner Precise Dot */}
      <motion.div
        className={`cursor-dot ${isHovered ? 'is-hovered' : ''} ${isClicking ? 'is-clicking' : ''}`}
        style={{
          x: mouseX,
          y: mouseY,
        }}
      />
    </div>
  );
};

export default CustomCursor;
