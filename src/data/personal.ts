export interface PersonalInfo {
  name: string;
  fullName: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  calendly: string;
  linkedin: string;
  github: string;
  website: string;
  about: string;
  objective: string;
}

export const personalInfo: PersonalInfo = {
  name: 'Gabriel Murillo',
  fullName: 'Gabriel Santiago Murillo Barragán',
  title: 'Biomedical Engineer & Data Scientist',
  tagline: 'Building the bridge between healthcare and technology through AI',
  location: 'Bogotá, Colombia',
  email: 'santiagomurillob@gmail.com',
  phone: '+573143792687',
  whatsapp: 'https://wa.me/573143792687?text=Hi%20Gabriel!%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20data%20science%20opportunity.',
  calendly: 'https://calendly.com/gabrielsmurillo/30min',
  linkedin: 'https://linkedin.com/in/gabriel-santiago-murillo01',
  github: 'https://github.com/GabrielSMurillo',
  website: 'https://gabrielsmurillo.github.io',
  about: `I'm the bridge between health and technology, applying data science and AI to create solutions with clinical impact. My deliberate career trajectory began with **Biomedical Engineering** to understand the 'how' of biological systems. My curiosity led me to **Medicine**, seeking the 'why' and the human context.

Today, I've unified these perspectives in **data science**. I don't just build models—I translate biological complexity into clarity, creating tools that empower human capability in healthcare and beyond.`,
  objective: 'Seeking Data Scientist, ML Engineer, or BI Analyst roles where I can apply my unique blend of healthcare domain expertise and technical skills to solve complex problems and drive data-informed decision making.'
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
    name: 'WhatsApp',
    url: personalInfo.whatsapp,
    icon: '💬'
  },
  {
    name: 'Calendar',
    url: personalInfo.calendly,
    icon: '📅'
  }
];

export const navigationItems = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Timeline', href: '#timeline' },
  { name: 'Awards', href: '#awards' },
  { name: 'Contact', href: '#contact' }
];
