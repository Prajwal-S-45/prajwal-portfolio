import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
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
  ariaLabel,
  magnetic = true,
  disabled = false
}) => {
  const btnRef = useRef(null);
  const [canMagnetic, setCanMagnetic] = useState(false);

  // Magnetic motion values
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 280, damping: 20, mass: 0.5 };
  const magneticX = useSpring(rawX, springConfig);
  const magneticY = useSpring(rawY, springConfig);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (hoverQuery.matches && !reducedMotionQuery.matches && magnetic && !disabled) {
      setCanMagnetic(true);
    } else {
      setCanMagnetic(false);
    }
  }, [magnetic, disabled]);

  const handleMouseMove = (e) => {
    if (!canMagnetic || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const pullStrength = 0.28;
    rawX.set((e.clientX - centerX) * pullStrength);
    rawY.set((e.clientY - centerY) * pullStrength);
  };

  const handleMouseLeave = () => {
    if (!canMagnetic) return;
    rawX.set(0);
    rawY.set(0);
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="btn-icon left">{icon}</span>}
      <span className="btn-text">{children}</span>
      {icon && iconPosition === 'right' && <span className="btn-icon right">{icon}</span>}
      <span className="btn-shine-effect" />
    </>
  );

  const classes = `custom-btn btn-${variant} btn-size-${size} ${className}`;

  const motionProps = {
    ref: btnRef,
    style: {
      x: canMagnetic ? magneticX : 0,
      y: canMagnetic ? magneticY : 0,
    },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileHover: { scale: 1.04 },
    whileTap: { scale: 0.96 }
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        download={download}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        aria-label={ariaLabel}
        {...motionProps}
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
      disabled={disabled}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
};

export default Button;
