export type ProjectCategory =
  | 'Agentic AI'
  | 'Data Engineering'
  | 'Healthcare AI'
  | 'Epidemiological Modeling'
  | 'Web & Systems';

export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  problem: string;
  approach: string;
  results: string;
  techStack: string[];
  metrics: string[];
  githubUrl: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  imageUrl: string;
  category: ProjectCategory;
  featured: boolean;
  dateAdded?: string;
  tags?: string[];
}

export interface Skill {
  name: string;
  category: 'ai-agents' | 'data-cloud' | 'software-api' | 'ml-clinical';
  description?: string;
}

export interface SkillBlock {
  id: 'ai-agents' | 'data-cloud' | 'software-api' | 'ml-clinical';
  title: string;
  subtitle: string;
  badge: string;
  color: string;
  skills: string[];
}

export interface ProfileHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: string[];
  technologies: string[];
  type: 'work' | 'education';
}

export interface PersonalInfo {
  name: string;
  fullName: string;
  title: string;
  description: string;
  email: string;
  location: string;
  timezone: string;
  englishLevel: string;
  website: string;
  linkedin: string;
  github: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
  projectType?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}