import React from 'react';
import { motion } from 'framer-motion';
import '../styles/glasscard.css';

const GlassCard = ({
  children,
  className = '',
  glowColor = 'cyan',
  hoverEffect = true,
  onClick,
  ...props
}) => {
  return (
    <motion.div
      className={`glass-card-container glow-${glowColor} ${hoverEffect ? 'has-hover' : ''} ${className}`}
      onClick={onClick}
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

