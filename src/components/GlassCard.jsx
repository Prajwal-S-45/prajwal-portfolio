import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import '../styles/glasscard.css';

const GlassCard = ({
  children,
  className = '',
  glowColor = 'cyan',
  hoverEffect = true,
  tilt = true,
  onClick,
  ...props
}) => {
  const cardRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);

  // Motion values for subtle 3D card tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(mouseY, springConfig);
  const rotateY = useSpring(mouseX, springConfig);

  useEffect(() => {
    // Only enable 3D tilt on fine-pointer desktop devices without reduced motion
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (hoverQuery.matches && !reducedMotionQuery.matches && tilt) {
      setCanTilt(true);
    } else {
      setCanTilt(false);
    }
  }, [tilt]);

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;

    // Subtle 4.5 degree maximum tilt for refined elegance
    mouseX.set(xPct * 4.5);
    mouseY.set(-yPct * 4.5);
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`glass-card-container glow-${glowColor} ${hoverEffect ? 'has-hover' : ''} ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: canTilt ? rotateX : 0,
        rotateY: canTilt ? rotateY : 0,
        transformStyle: 'preserve-3d',
        perspective: 1000
      }}
      {...props}
    >
      <div className="glass-card-inner">
        {children}
      </div>
      <div className="glass-card-ambient-glow" />
    </motion.div>
  );
};

export default GlassCard;
