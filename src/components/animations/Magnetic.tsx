'use client';

import { useReducedMotion, useSpring } from 'motion/react';
import * as m from 'motion/react-m';

const SPRING = { stiffness: 400, damping: 22 };

/** Pulls a button slightly toward the pointer. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  return (
    <m.div
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * 0.2);
        y.set((e.clientY - box.top - box.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
}
