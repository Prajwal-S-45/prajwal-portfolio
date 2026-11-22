import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import '../styles/scrollprogress.css';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <motion.div
        className="scroll-progress-indicator"
        style={{ scaleX }}
      />
    </div>
  );
};

export default ScrollProgress;
