'use client';

import { lazy, Suspense } from 'react';
import type { HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';

// Lazy load Framer Motion to reduce initial bundle size
const MotionDiv = lazy(() =>
  import('framer-motion').then(module => ({
    default: module.motion.div
  }))
);

const MotionButton = lazy(() =>
  import('framer-motion').then(module => ({
    default: module.motion.button
  }))
);

const MotionSpan = lazy(() =>
  import('framer-motion').then(module => ({
    default: module.motion.span
  }))
);

// Loading component for lazy motion components
const MotionLoader = () => (
  <div className="flex items-center justify-center">
    <Loader2 className="w-4 h-4 animate-spin" />
  </div>
);

// Optimized motion components with loading states
export const OptimizedMotionDiv = (props: HTMLMotionProps<'div'>) => (
  <Suspense fallback={<MotionLoader />}>
    <MotionDiv {...props} />
  </Suspense>
);

export const OptimizedMotionButton = (props: HTMLMotionProps<'button'>) => (
  <Suspense fallback={<MotionLoader />}>
    <MotionButton {...props} />
  </Suspense>
);

export const OptimizedMotionSpan = (props: HTMLMotionProps<'span'>) => (
  <Suspense fallback={<MotionLoader />}>
    <MotionSpan {...props} />
  </Suspense>
);

// Export specific animation variants for reuse
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 }
};

export const slideInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 }
};

export const slideInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 }
};