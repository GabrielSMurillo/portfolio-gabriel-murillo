'use client';

import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Image from 'next/image';
import { technologies } from '@/data/technologies';
import { useTheme } from '@/hooks';

export const TechCarousel: React.FC = () => {
  const { isDark } = useTheme();
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimation();
  const [currentX, setCurrentX] = useState(0);

  // Triplicate for seamless infinite scroll
  const displayTechs = [...technologies, ...technologies, ...technologies];

  useEffect(() => {
    if (isPaused) return;

    const totalWidth = -technologies.length * 160; // 160px per card (w-40)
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
      {/* Gradient overlays */}
      <div className={`absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r z-10 pointer-events-none ${
        isDark ? 'from-slate-900 to-transparent' : 'from-white to-transparent'
      }`} />
      <div className={`absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l z-10 pointer-events-none ${
        isDark ? 'from-slate-900 to-transparent' : 'from-white to-transparent'
      }`} />
      
      <motion.div
        id="tech-carousel"
        animate={controls}
        className="flex gap-6"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ willChange: 'transform' }}
      >
        {displayTechs.map((tech, index) => (
          <motion.div
            key={`${tech.name}-${index}`}
            whileHover={{ scale: 1.1, y: -4 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`flex-shrink-0 w-40 h-40 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group p-4 shadow-lg ${
              isDark
                ? 'bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50'
                : 'bg-white/90 border border-blue-200 hover:border-blue-400 hover:shadow-blue-500/20'
            }`}
          >
            <div className="relative w-16 h-16 mb-3">
              <Image 
                src={tech.iconUrl} 
                alt={tech.name}
                width={64}
                height={64}
                className="object-contain drop-shadow-lg"
                loading="lazy"
                unoptimized
              />
            </div>
            <span className={`text-sm font-semibold text-center ${
              isDark ? 'text-gray-300 group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'
            } transition-colors`}>
              {tech.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
