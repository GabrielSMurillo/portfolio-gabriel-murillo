'use client';

import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { technologies } from '@/data/technologies';
import { useTheme } from '@/hooks';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';
import { TechIcon } from './TechIcon';

export const TechCarousel: React.FC = () => {
  const { isDark } = useTheme();
  const { animationQuality } = usePerformanceDetection();
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimation();
  const [currentX, setCurrentX] = useState(0);

  // Optimize based on performance
  const cardSize = animationQuality === 'high' ? 'w-44 h-44' : animationQuality === 'medium' ? 'w-40 h-40' : 'w-36 h-36';
  const iconSize = animationQuality === 'high' ? 72 : animationQuality === 'medium' ? 64 : 56;
  const displayTechs = animationQuality === 'low' 
    ? [...technologies.slice(0, 25), ...technologies.slice(0, 25)]
    : [...technologies, ...technologies, ...technologies];

  useEffect(() => {
    if (isPaused) return;

    const cardWidth = animationQuality === 'high' ? 180 : animationQuality === 'medium' ? 168 : 152;
    const techCount = animationQuality === 'low' ? 25 : technologies.length;
    const totalWidth = -techCount * cardWidth;
    const duration = animationQuality === 'high' ? 60 : animationQuality === 'medium' ? 45 : 30;

    const animate = async () => {
      await controls.start({
        x: [currentX, totalWidth],
        transition: {
          duration: ((totalWidth - currentX) / totalWidth) * duration,
          ease: 'linear',
          repeat: 0,
        },
      });
      
      setCurrentX(0);
      controls.set({ x: 0 });
    };

    animate();
  }, [isPaused, currentX, controls, animationQuality]);

  const handleMouseEnter = () => {
    // Only pause on non-touch devices
    if (typeof window !== 'undefined' && !('ontouchstart' in window)) {
      setIsPaused(true);
      const element = document.getElementById('tech-carousel');
      if (element) {
        const transform = window.getComputedStyle(element).transform;
        if (transform !== 'none') {
          const matrix = new DOMMatrix(transform);
          setCurrentX(matrix.m41);
        }
      }
      controls.stop();
    }
  };

  const handleMouseLeave = () => {
    // Only handle on non-touch devices
    if (typeof window !== 'undefined' && !('ontouchstart' in window)) {
      setTimeout(() => {
        setIsPaused(false);
      }, 300);
    }
  };

  return (
    <div className="relative overflow-hidden py-12">
      {/* Enhanced gradient overlays */}
      <div className={`absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r z-10 pointer-events-none ${
        isDark 
          ? 'from-slate-900 via-slate-900/80 to-transparent' 
          : 'from-white via-white/80 to-transparent'
      }`} />
      <div className={`absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l z-10 pointer-events-none ${
        isDark 
          ? 'from-slate-900 via-slate-900/80 to-transparent' 
          : 'from-white via-white/80 to-transparent'
      }`} />
      
      <motion.div
        id="tech-carousel"
        animate={controls}
        className={animationQuality === 'high' ? 'flex gap-8' : 'flex gap-6'}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ willChange: animationQuality === 'high' ? 'transform' : 'auto' }}
      >
        {displayTechs.map((tech, index) => {
          const hoverAnimation = animationQuality !== 'low' ? { 
            scale: animationQuality === 'high' ? 1.15 : 1.1, 
            y: animationQuality === 'high' ? -8 : -4,
            ...(animationQuality === 'high' && { rotate: [0, -2, 2, 0] }),
          } : undefined;

          const hoverTransition = animationQuality !== 'low' ? { 
            type: "spring" as const,
            stiffness: animationQuality === 'high' ? 400 : 300,
            damping: 10
          } : undefined;

          return (
            <motion.div
              key={`${tech.name}-${index}`}
              whileHover={hoverAnimation}
              transition={hoverTransition}
              className={`flex-shrink-0 ${cardSize} ${
                animationQuality === 'high' ? 'rounded-3xl' : 'rounded-2xl'
              } flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group ${
                animationQuality === 'high' ? 'p-6' : 'p-4'
              } shadow-lg hover:shadow-xl relative overflow-hidden ${
                isDark
                  ? 'bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-slate-700/50 hover:border-blue-500/60'
                  : 'bg-white border-2 border-gray-200 hover:border-blue-400 hover:shadow-blue-400/20'
              }`}
            >
              {/* Simplified glow for performance */}
              {animationQuality === 'high' && (
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  isDark
                    ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
                    : 'bg-gradient-to-br from-blue-400/5 to-purple-400/5'
                }`} />
              )}
              
              <div className={`relative z-10 ${animationQuality === 'high' ? 'mb-4' : 'mb-3'}`}>
                <TechIcon 
                  src={tech.iconUrl} 
                  alt={tech.name}
                  size={iconSize}
                  className="drop-shadow-lg"
                />
              </div>
              
              <span className={`${
                animationQuality === 'high' ? 'text-base' : 'text-sm'
              } font-bold text-center leading-tight tracking-wide relative z-10 ${
                isDark 
                  ? 'text-gray-200 group-hover:text-blue-400' 
                  : 'text-gray-800 group-hover:text-blue-600'
              } transition-colors duration-300`}>
                {tech.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
