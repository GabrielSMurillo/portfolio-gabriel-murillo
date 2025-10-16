import { lazy } from 'react';
import { Loader2 } from 'lucide-react';
import React from 'react';

// Loading component for lazy loaded components
export const LoadingSpinner: React.FC<{ size?: 'small' | 'default' | 'large' }> = ({ size = 'default' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    default: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  return (
    <div className="flex items-center justify-center p-8">
      <Loader2 className={`${sizeClasses[size]} animate-spin text-primary`} />
    </div>
  );
};

// Optimized lazy loading with loading component
export const createLazyComponent = <T extends React.ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  _fallback?: React.ReactNode
) => {
  return lazy(importFunc);
};

// Lazy load heavy portfolio components
export const LazyProjects = lazy(() =>
  import('@/components/portfolio/Projects').then(module => ({
    default: module.Projects
  }))
);

export const LazyContact = lazy(() =>
  import('@/components/portfolio/Contact').then(module => ({
    default: module.Contact
  }))
);

export const LazyAbout = lazy(() =>
  import('@/components/portfolio/About').then(module => ({
    default: module.About
  }))
);

export const LazyExperience = lazy(() =>
  import('@/components/portfolio/Experience').then(module => ({
    default: module.Experience
  }))
);

export const LazyTimeline = lazy(() =>
  import('@/components/portfolio/Timeline').then(module => ({
    default: module.default
  }))
);

export const LazyCertifications = lazy(() =>
  import('@/components/portfolio/Certifications').then(module => ({
    default: module.Certifications
  }))
);

export const LazyAwards = lazy(() =>
  import('@/components/portfolio/Awards').then(module => ({
    default: module.default
  }))
);

export const LazySkills = lazy(() =>
  import('@/components/portfolio/SkillsOptimized').then(module => ({
    default: module.SkillsOptimized
  }))
);

// Lazy load animation components
export const LazyMagneticEffects = lazy(() =>
  import('@/components/animations/MagneticEffects').then(module => ({
    default: module.MagneticButton
  }))
);

export const LazyFloatingParticles = lazy(() =>
  import('@/components/animations').then(module => ({
    default: module.FloatingParticles
  }))
);

export const LazyTwinklingStars = lazy(() =>
  import('@/components/animations').then(module => ({
    default: module.TwinklingStars
  }))
);

export const LazyEnergyWaves = lazy(() =>
  import('@/components/animations').then(module => ({
    default: module.EnergyWaves
  }))
);