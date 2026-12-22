'use client';

import { useTheme } from '@/hooks';

/** Applies the saved or system theme on pages that do not render the main header. */
export const ThemeSync = () => {
  useTheme();
  return null;
};
