'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['class'] });
  return () => observer.disconnect();
};

/** The class on <html> is set before first paint by the script in the root layout. */
export const useTheme = () => {
  const isDark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains('dark'),
    () => true
  );

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark', !isDark);
    try {
      localStorage.setItem('theme', isDark ? 'light' : 'dark');
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };

  return { isDark, toggleTheme };
};
