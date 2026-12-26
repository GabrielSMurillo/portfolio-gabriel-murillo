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
  techStack: string[];
  metrics: string[];
  githubUrl: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  imageUrl?: string;
  category: ProjectCategory;
}

export interface SkillBlock {
  id: 'ai-agents' | 'data-cloud' | 'software-api' | 'ml-clinical';
  title: string;
  subtitle: string;
  badge: string;
  color: string;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer:
    'DataCamp' | 'DeepLearning.AI' | 'IBM' | 'Google' | 'Microsoft' | 'University of Colorado';
  issued: string;
  url: string;
  /** Also listed on the résumé, which has to print on one page. */
  onResume?: boolean;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  /** One line shown on the home page in place of the full entry. The résumé keeps the full one. */
  summary?: string;
  description: string[];
  technologies: string[];
  type: 'work' | 'education';
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
  projectType?: string;
}
