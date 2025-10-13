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
  imageUrl: string;
  category: 'ml' | 'data-analysis' | 'visualization' | 'deployment';
  featured: boolean;
  dateAdded?: string;
  tags?: string[];
}

export interface Skill {
  name: string;
  level: number; // 1-5
  category: 'programming' | 'ml' | 'data' | 'tools' | 'cloud';
  icon?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface PersonalInfo {
  name: string;
  title: string;
  description: string;
  email: string;
  phone?: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
  projectType?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}