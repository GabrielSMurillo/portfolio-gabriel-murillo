'use client';

import { Suspense } from 'react';
import Header from '@/components/portfolio/Header';
import { Hero } from '@/components/portfolio/Hero';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ErrorBoundaryAsync } from '@/components/ErrorBoundaryAsync';
import { LoadingSpinner, LazyAbout, LazyProjects, LazyTimeline, LazyCertifications, LazyAwards, LazyContact } from '@/utils/lazyLoad';
import { SkillsImproved } from '@/components/portfolio/SkillsImproved';

export default function Home() {
  return (
    <>
      <ErrorBoundary>
        <Header />
        <main>
          <ErrorBoundary>
            <Hero />
          </ErrorBoundary>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyAbout />
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundary>
            <SkillsImproved />
          </ErrorBoundary>

          <ErrorBoundaryAsync>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyProjects />
            </Suspense>
          </ErrorBoundaryAsync>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyTimeline />
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyCertifications />
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyAwards />
            </Suspense>
          </ErrorBoundary>

          <ErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <LazyContact />
            </Suspense>
          </ErrorBoundary>
        </main>
      </ErrorBoundary>
    </>
  );
}