export const SITE_URL = 'https://gabrielmurillo.dev';
export const TAGLINE = 'Production-ready AI agents and data pipelines';
export const CONTACT_EMAIL = 'santiagomurillob@gmail.com';

export const NAVIGATION_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
] as const;

export const PROJECT_CATEGORIES = [
  { value: 'Agentic AI', label: 'Agentic AI' },
  { value: 'Data Engineering', label: 'Data Engineering' },
  { value: 'Healthcare AI', label: 'Healthcare AI' },
  { value: 'Epidemiological Modeling', label: 'Epidemiological Modeling' },
  { value: 'Web & Systems', label: 'Web & Systems' },
] as const;

export const SKILL_CATEGORIES = [
  { value: 'ai-agents', label: 'AI & Agentic Systems' },
  { value: 'data-cloud', label: 'Data & Cloud (GCP)' },
  { value: 'software-api', label: 'Software & API Engineering' },
  { value: 'ml-clinical', label: 'Applied ML & Clinical Domain' },
] as const;

export const PROJECT_TYPES = [
  'US Remote Role (AI / Data / FDE)',
  'Agent Production Readiness Sprint',
  'GCP Data & Analytics Engineering',
  'Healthcare AI Collaboration',
  'General Inquiry',
] as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/GabrielSMurillo',
  linkedin: 'https://www.linkedin.com/in/gabriel-santiago-murillo01/',
  email: `mailto:${CONTACT_EMAIL}`,
  portfolio: SITE_URL,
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
