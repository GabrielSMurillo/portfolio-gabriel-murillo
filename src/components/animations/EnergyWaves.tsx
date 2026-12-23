'use client';

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';

type Wave = { id: number; x: number; y: number };

/** Sends out a ring from wherever the visitor clicks. */
export function EnergyWaves({ children }: { children: React.ReactNode }) {
  const [waves, setWaves] = useState<Wave[]>([]);

  const addWave = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const wave = { id: e.timeStamp, x: e.clientX - box.left, y: e.clientY - box.top };
    setWaves((all) => [...all, wave]);
  };

  return (
    <div className="relative overflow-hidden" onClick={addWave}>
      {children}
      <AnimatePresence>
        {waves.map((wave) => (
          <m.span
            key={wave.id}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 5, opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            onAnimationComplete={() => setWaves((all) => all.filter((w) => w.id !== wave.id))}
            className="pointer-events-none absolute h-12 w-12 rounded-full border-2 border-cyan-400/50"
            style={{ left: wave.x - 24, top: wave.y - 24 }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
