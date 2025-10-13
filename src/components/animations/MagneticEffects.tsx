'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  range?: number;
  className?: string;
  onClick?: () => void;
}

/**
 * Optimized MagneticButton with accessibility features
 * Features: Throttled animations, reduced motion support, performance optimized
 */
export const MagneticButton: React.FC<MagneticButtonProps> = React.memo(({
  children,
  strength = 0.2,
  range = 50,
  className = '',
  onClick
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const animationRef = useRef<number | undefined>(undefined);
  const prefersReducedMotion = useRef(false);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotion.current = mediaQuery.matches;

    const handleChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Skip animation if user prefers reduced motion
    if (prefersReducedMotion.current || !ref.current || animationRef.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / range;
    const deltaY = (e.clientY - centerY) / range;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < 1) {
      // Throttle animation updates for better performance
      animationRef.current = requestAnimationFrame(() => {
        setPosition({
          x: deltaX * strength * range,
          y: deltaY * strength * range
        });
        animationRef.current = undefined;
      });
    }
  };

  const handleMouseLeave = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = undefined;
    }
    setPosition({ x: 0, y: 0 });
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      className={className}
      animate={{ x: position.x, y: position.y }}
      transition={{
        type: prefersReducedMotion.current ? 'tween' : 'spring',
        stiffness: prefersReducedMotion.current ? 400 : 600,
        damping: prefersReducedMotion.current ? 30 : 25
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      aria-label="Interactive button with magnetic effect"
    >
      {children}
    </motion.div>
  );
});

MagneticButton.displayName = 'MagneticButton';