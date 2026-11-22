import React, { useEffect, useRef } from 'react';
import '../styles/cursor-spotlight.css';

/**
 * CursorSpotlight Component
 * An interactive, GPU-accelerated multi-layer cursor-following atmospheric light.
 * Renders behind all portfolio sections without intercepting user input or triggering React re-renders.
 */
const CursorSpotlight = () => {
  const containerRef = useRef(null);
  const coreRef = useRef(null);
  const trailRef = useRef(null);
  const ambientRef = useRef(null);

  useEffect(() => {
    // Only enable on devices with a mouse/fine pointer and without reduced-motion preference
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!pointerQuery.matches || motionQuery.matches) {
      return;
    }

    const targetPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const corePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const trailPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ambientPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    let velocity = 0;
    let isMoving = false;
    let isInside = false;
    let rafId = null;
    let idleFrames = 0;

    const animate = () => {
      // 1. Smooth Linear Interpolation (Lerp) for multi-depth parallax
      const dx = targetPos.x - corePos.x;
      const dy = targetPos.y - corePos.y;
      const dist = Math.hypot(dx, dy);

      // Track velocity for subtle dynamic light expansion & glow
      velocity += (dist - velocity) * 0.12;

      // Core follows tightly with snappy spring response
      corePos.x += (targetPos.x - corePos.x) * 0.16;
      corePos.y += (targetPos.y - corePos.y) * 0.16;

      // Secondary trail has organic delayed lag for dimensional depth
      trailPos.x += (targetPos.x - trailPos.x) * 0.075;
      trailPos.y += (targetPos.y - trailPos.y) * 0.075;

      // Ambient wash has deep, sweeping atmospheric momentum
      ambientPos.x += (targetPos.x - ambientPos.x) * 0.04;
      ambientPos.y += (targetPos.y - ambientPos.y) * 0.04;

      // Dynamic scale & intensity modulation during fast motion
      const dynamicScale = Math.min(1.22, 1 + velocity * 0.0012);
      const trailScale = Math.min(1.28, 1 + velocity * 0.0016);

      // Hardware-accelerated GPU transforms via translate3d
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${corePos.x.toFixed(1)}px, ${corePos.y.toFixed(1)}px, 0) scale(${dynamicScale.toFixed(3)})`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailPos.x.toFixed(1)}px, ${trailPos.y.toFixed(1)}px, 0) scale(${trailScale.toFixed(3)})`;
      }
      if (ambientRef.current) {
        ambientRef.current.style.transform = `translate3d(${ambientPos.x.toFixed(1)}px, ${ambientPos.y.toFixed(1)}px, 0)`;
      }

      // Performance Optimization: If movement is negligible and stationary, enter sleep loop to conserve CPU/battery
      if (dist < 0.15 && velocity < 0.15) {
        idleFrames++;
        if (idleFrames > 45) {
          isMoving = false;
          rafId = null;
          return; // Stop animation loop until next mouse move
        }
      } else {
        idleFrames = 0;
      }

      rafId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!isMoving) {
        isMoving = true;
        idleFrames = 0;
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e) => {
      targetPos.x = e.clientX;
      targetPos.y = e.clientY;

      if (!isInside) {
        isInside = true;
        if (containerRef.current) {
          containerRef.current.classList.add('is-active');
        }
      }

      startAnimation();
    };

    const handleMouseEnter = () => {
      isInside = true;
      if (containerRef.current) {
        containerRef.current.classList.add('is-active');
      }
      startAnimation();
    };

    const handleMouseLeave = () => {
      isInside = false;
      if (containerRef.current) {
        containerRef.current.classList.remove('is-active');
      }
    };

    const handleResize = () => {
      targetPos.x = Math.min(targetPos.x, window.innerWidth);
      targetPos.y = Math.min(targetPos.y, window.innerHeight);
      startAnimation();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="cursor-spotlight-container"
      aria-hidden="true"
    >
      {/* 1. Deep Atmospheric Ambient Wash */}
      <div ref={ambientRef} className="spotlight-ambient" />

      {/* 2. Secondary Trailing Atmosphere with Organic Lag */}
      <div ref={trailRef} className="spotlight-trail" />

      {/* 3. Primary Spotlight Core (Cyberpunk Cyan, Blue, Red & Violet) */}
      <div ref={coreRef} className="spotlight-core" />
    </div>
  );
};

export default CursorSpotlight;
