'use client';

import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { technologies } from '@/data/technologies';
import { useTheme } from '@/hooks';
import { TechIcon } from './TechIcon';

export const TechCarousel: React.FC = () => {
  const { isDark } = useTheme();
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimation();
  const [currentX, setCurrentX] = useState(0);

  // Triplicate for seamless infinite scroll
  const displayTechs = [...technologies, ...technologies, ...technologies];

  useEffect(() => {
    if (isPaused) return;

    const totalWidth = -technologies.length * 180; // 180px per card
    const duration = 60; // 60 seconds for smooth scroll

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
  }, [isPaused, currentX, controls]);

  const handleMouseEnter = () => {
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
  };

  const handleMouseLeave = () => {
    setTimeout(() => {
      setIsPaused(false);
    }, 500);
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
        className="flex gap-8"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ willChange: 'transform' }}
      >
        {displayTechs.map((tech, index) => (
          <motion.div
            key={`${tech.name}-${index}`}
            whileHover={{ 
              scale: 1.15, 
              y: -8,
              rotate: [0, -2, 2, 0],
              transition: { 
                type: "spring", 
                stiffness: 400,
                damping: 10
              }
            }}
            className={`flex-shrink-0 w-44 h-44 rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-500 group p-6 shadow-xl hover:shadow-2xl relative overflow-hidden ${
              isDark
                ? 'bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-md border-2 border-slate-700/50 hover:border-blue-500/70 hover:from-slate-800 hover:to-slate-900'
                : 'bg-gradient-to-br from-white to-blue-50/50 border-2 border-blue-200 hover:border-blue-400 hover:shadow-blue-500/30 hover:from-white hover:to-blue-50'
            }`}
          >
            {/* Animated background glow on hover */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
              isDark
                ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
                : 'bg-gradient-to-br from-blue-500/5 to-purple-500/5'
            }`} />
            
            <motion.div 
              className="relative z-10 mb-4"
              whileHover={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.4 }}
            >
              <TechIcon 
                src={tech.iconUrl} 
                alt={tech.name}
                size={72}
                className="drop-shadow-2xl"
              />
            </motion.div>
            
            <span className={`text-base font-bold text-center leading-tight tracking-wide relative z-10 ${
              isDark 
                ? 'text-gray-200 group-hover:text-blue-400' 
                : 'text-gray-900 group-hover:text-blue-600'
            } transition-all duration-300`}>
              {tech.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
