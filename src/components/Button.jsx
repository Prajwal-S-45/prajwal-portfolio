import React from 'react';
import { motion } from 'framer-motion';
import '../styles/button.css';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  icon,
  iconPosition = 'right',
  className = '',
  download,
  target,
  rel,
  ariaLabel
}) => {
  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="btn-icon left">{icon}</span>}
      <span className="btn-text">{children}</span>
      {icon && iconPosition === 'right' && <span className="btn-icon right">{icon}</span>}
      <span className="btn-shine-effect" />
    </>
  );

  const classes = `custom-btn btn-${variant} btn-size-${size} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        download={download}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        aria-label={ariaLabel}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {content}
    </motion.button>
  );
};

export default Button;

