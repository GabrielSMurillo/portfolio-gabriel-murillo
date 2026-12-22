import type { PersonalInfo } from '@/types';
import { CONTACT_EMAIL, SITE_URL, SOCIAL_LINKS } from '@/utils/constants';

export const personalInfo: PersonalInfo & {
  tagline: string;
  about: string;
  objective: string;
} = {
  name: 'Gabriel Murillo',
  fullName: 'Gabriel Santiago Murillo Barragán',
  title: 'AI & Data Engineer',
  tagline: 'Production Agentic Systems · GCP · HealthTech',
  description:
    'AI & Data Engineer building production multi-agent systems (Google ADK, MCP), CI-evaluated LLM workflows, and GCP data platforms.',
  location: 'Bogotá, Colombia',
  timezone: 'UTC-5 (US Time Zone Overlap)',
  englishLevel: 'English C1',
  email: CONTACT_EMAIL,
  linkedin: SOCIAL_LINKS.linkedin,
  github: SOCIAL_LINKS.github,
  website: SITE_URL,
  about:
    'AI & Data Engineer with a B.Sc. in Biomedical Engineering (Universidad de los Andes) and 3 years of medical school (Universidad Nacional de Colombia). Currently focused on production agentic systems (Google ADK, MCP), CI-gated Agent Evals, LLM FinOps, permissions/guardrails, and GCP data platforms.\n\nPreviously taught Python and data analysis to 100+ students at FESNA and led KPI-driven operations analytics at Teleperformance. Based in Bogotá (UTC-5) with English C1 proficiency and full US remote overlap.',
  objective:
    'Targeting US remote AI Engineer, Forward Deployed Engineer, and Senior Data Engineer roles as well as focused Agent Production Readiness freelance sprints.',
};

export const socialLinks = [
  {
    name: 'GitHub',
    url: personalInfo.github,
  },
  {
    name: 'LinkedIn',
    url: personalInfo.linkedin,
  },
  {
    name: 'Email',
    url: `mailto:${personalInfo.email}`,
  },
];

export const navigationItems = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
];