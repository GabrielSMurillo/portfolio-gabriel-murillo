export interface PersonalInfo {
  name: string;
  fullName: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  website: string;
  about: string;
  objective: string;
}

export const personalInfo: PersonalInfo = {
  name: 'Gabriel Murillo',
  fullName: 'Gabriel Santiago Murillo Barragán',
  title: 'Data Scientist & Machine Learning Engineer',
  tagline: 'Biomedical Engineer turned Data Scientist',
  location: 'Bogotá, Colombia',
  email: 'santiagomurillob@gmail.com',
  phone: '+57 314 379 2687',
  linkedin: 'https://linkedin.com/in/gabriel-santiago-murillo01',
  github: 'https://github.com/GabrielSMurillo',
  website: 'https://gabrielsmurillo.github.io',
  about: `From biomedical engineering to data science, I combine analytical thinking with domain expertise in healthcare and operations. My journey includes supervising operations at Teleperformance with data-driven KPIs, teaching Python and data analysis at FESNA, and building machine learning models with verifiable metrics.

I'm passionate about using data to drive decisions and build systems that scale. My interdisciplinary background gives me a unique perspective on solving complex problems at the intersection of healthcare, technology, and business operations.`,
  objective: 'Seeking Data Analyst, Data Scientist, or ML Engineer roles where I can apply my machine learning expertise and analytical skills to solve real-world problems and drive data-informed decision making.'
};

export const socialLinks = [
  {
    name: 'GitHub',
    url: personalInfo.github,
    icon: '🐙'
  },
  {
    name: 'LinkedIn',
    url: personalInfo.linkedin,
    icon: '💼'
  },
  {
    name: 'Email',
    url: `mailto:${personalInfo.email}`,
    icon: '📧'
  },
  {
    name: 'Phone',
    url: `tel:${personalInfo.phone}`,
    icon: '📱'
  }
];

export const navigationItems = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' }
];