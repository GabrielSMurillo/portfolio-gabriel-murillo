'use client';

import React, { useState, useCallback } from 'react';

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

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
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
  }, []);

  return (
    <div className="relative w-full h-full" onClick={handleClick}>
      {children}
      {waves.map(wave => (
        <div
          key={wave.id}
          className="absolute pointer-events-none animate-wave-expand"
          style={{
            left: wave.x - 25,
            top: wave.y - 25,
            width: 50,
            height: 50
          }}
        >
          <div className="w-full h-full rounded-full border-2 border-cyan-400/30" />
        </div>
      ))}
    </div>
  );
};

export default EnergyWaves;