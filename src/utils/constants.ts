export const NAVIGATION_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
] as const;

export const PROJECT_CATEGORIES = [
  { value: 'ml', label: 'Machine Learning' },
  { value: 'data-analysis', label: 'Data Analysis' },
  { value: 'visualization', label: 'Visualization' },
  { value: 'deployment', label: 'Deployment' },
] as const;

export const SKILL_CATEGORIES = [
  { value: 'programming', label: 'Programming' },
  { value: 'ml', label: 'Machine Learning' },
  { value: 'data', label: 'Data' },
  { value: 'tools', label: 'Tools' },
  { value: 'cloud', label: 'Cloud' },
] as const;

export const PROJECT_TYPES = [
  'Web Development',
  'Machine Learning',
  'Data Analysis',
  'Mobile App',
  'API Development',
  'Other',
] as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/gabrielmurillo',
  linkedin: 'https://linkedin.com/in/gabrielmurillo',
  twitter: 'https://twitter.com/gabrielmurillo',
} as const;

export const CONTACT_FORM_ENDPOINTS = {
  contact: '/api/contact',
} as const;

export const ANIMATION_DURATIONS = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.5,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;