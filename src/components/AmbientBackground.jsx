import React from 'react';
import { motion } from 'framer-motion';
import '../styles/ambient.css';

const AmbientBackground = () => {
  return (
    <div className="ambient-background" aria-hidden="true">
      {/* Dynamic Ambient Glowing Orbs */}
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

      {/* Cyber Grid Overlay */}
      <div className="ambient-grid-overlay" />
      {/* Vignette Depth Layer */}
      <div className="ambient-vignette" />
    </div>
  );
};

export default AmbientBackground;

