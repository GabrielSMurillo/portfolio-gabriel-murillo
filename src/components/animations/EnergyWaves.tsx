'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EnergyWave {
  id: number;
  x: number;
  y: number;
}

interface EnergyWavesProps {
  children: React.ReactNode;
}

const EnergyWaves: React.FC<EnergyWavesProps> = ({ children }) => {
  const [waves, setWaves] = useState<EnergyWave[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!mounted) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newWave: EnergyWave = {
      id: Date.now() + Math.random(),
      x,
      y
    };

    setWaves(prev => [...prev, newWave]);

    // Remove wave after animation completes
    setTimeout(() => {
      setWaves(prev => prev.filter(wave => wave.id !== newWave.id));
    }, 1500);
  }, [mounted]);

  return (
    <div className="relative w-full h-full" onClick={handleClick}>
      {children}
      <AnimatePresence>
        {waves.map(wave => (
          <motion.div
            key={wave.id}
            initial={{
              scale: 0,
              opacity: 0.8,
              x: wave.x - 25, // Center the wave
              y: wave.y - 25
            }}
            animate={{
              scale: [0, 2, 4],
              opacity: [0.8, 0.4, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              ease: 'easeOut'
            }}
            className="absolute pointer-events-none"
            style={{
              left: 0,
              top: 0,
              width: 50,
              height: 50
            }}
          >
            <div className="w-full h-full rounded-full border-2 border-cyan-400/30" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default EnergyWaves;