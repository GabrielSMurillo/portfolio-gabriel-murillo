'use client';

import { Suspense } from 'react';
import Header from '@/components/portfolio/Header';
import { Hero } from '@/components/portfolio/Hero';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ErrorBoundaryAsync } from '@/components/ErrorBoundaryAsync';
import { useTheme } from '@/hooks';
import { LoadingSpinner, LazyAbout, LazySkills, LazyProjects, LazyExperience, LazyContact } from '@/utils/lazyLoad';

export default function Home() {
  const { isDark } = useTheme();

  return (
    <div className={isDark ? 'dark' : ''}>
      <ErrorBoundary>
        <Header />
        <main className="overflow-x-clip">
          <ErrorBoundary>
            <Hero />
          </ErrorBoundary>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyAbout />
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundaryAsync>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyProjects />
            </Suspense>
          </ErrorBoundaryAsync>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazySkills />
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyExperience />
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyContact />
            </Suspense>
          </ErrorBoundary>
        </main>
      </ErrorBoundary>
    </div>
  );
}