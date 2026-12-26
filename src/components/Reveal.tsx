'use client';

import { LazyMotion, MotionConfig, type HTMLMotionProps } from 'motion/react';
import * as m from 'motion/react-m';

type RevealProps = HTMLMotionProps<'div'> & { x?: number; y?: number; delay?: number };

/** Fades content in once, when it scrolls into view. */
export function Reveal({ x = 0, y = 20, delay = 0, ...props }: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      {...props}
    />
  );
}

export function SectionHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="mb-8 text-center sm:mb-12">
      <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <p className="mx-auto max-w-2xl text-lg text-balance text-muted-foreground">{children}</p>
    </Reveal>
  );
}

// Loaded after the first screen, which only uses CSS and canvas animations.
const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Moves the card's light with the pointer. Pair it with the `spotlight` class. */
export const followPointer = (e: React.PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
};
