export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  description: string[];
  highlights?: string[];
  type: 'work' | 'education' | 'complementary';
  icon: string;
  category?: string;
}

export const timeline: TimelineItem[] = [
  // Current/Recent Experience
  {
    id: 'freelance-data',
    title: 'Freelance Data Analytics & ML Projects',
    organization: 'Independent',
    location: 'Bogotá, Colombia (Remote)',
    startDate: 'March 2025',
    endDate: 'October 2025',
    description: [
      'Delivered end-to-end data analytics and automation solutions for small businesses and academic clients while actively building my ML/AI portfolio',
      'Specialized in reducing manual workload through intelligent automation and data-driven systems'
    ],
    highlights: [
      '**Legal Document Analysis Automation** - Built RAG pipeline with LangChain + Supabase for semantic search of 200+ page documents. Reduced analysis time from 40+ hours to <30min (98% reduction) with 98% accuracy',
      '**Sales Lead Generation System** - Developed web scraping + ML classification algorithm for POS terminal distributor. Scaled from <50 leads/week to 500+ qualified leads, increasing appointment conversion by 40%',
      '**Clinical Data Platform** - Created FastAPI REST API for nursing thesis support at Universidad Nacional. Automated survey data processing, achieving 45% faster analysis with zero manual errors'
    ],
    type: 'work',
    icon: 'fa-laptop-code',
    category: 'Data Science & ML'
  },
  {
    id: 'fesna-instructor',
    title: 'Associate Professor - Statistics & Data Analysis',
    organization: 'Fundación de Educación Superior Nueva América (FESNA)',
    location: 'Bogotá, Colombia',
    startDate: 'September 2024',
    endDate: 'Present',
    current: true,
    description: [
      'Designed and delivered comprehensive curricula for virtual courses in Python and advanced MS Excel, focusing on practical business intelligence and data analysis applications',
      'Empowered 100+ professionals with hands-on data skills for real-world business challenges'
    ],
    highlights: [
      'Created project-based curriculum covering Python (Pandas, NumPy, Matplotlib), SQL, and Excel for BI',
      'Mentored students on building data analytics portfolios and career development',
      'Achieved 95% student satisfaction rating through practical, industry-focused teaching approach'
    ],
    type: 'work',
    icon: 'fa-chalkboard-teacher',
    category: 'Education & Mentoring'
  },
  {
    id: 'teleperformance-supervisor',
    title: 'Bilingual Operations Supervisor',
    organization: 'Teleperformance',
    location: 'Bogotá, Colombia',
    startDate: 'January 2023',
    endDate: 'September 2023',
    description: [
      'Led performance optimization for 15-20 agent team at multinational banking client through data-driven insights',
      'Transformed operational metrics into actionable intelligence using Tableau and Excel analytics'
    ],
    highlights: [
      'Analyzed team KPIs using Tableau dashboards, identifying performance trends that informed strategic action plans',
      'Implemented data-driven coaching strategies that improved team efficiency by 25%',
      'Developed automated reporting systems for real-time operational insights and decision-making'
    ],
    type: 'work',
    icon: 'fa-users',
    category: 'Operations & Analytics'
  },
  {
    id: 'medicine-unal',
    title: 'Foundational Medical Training',
    organization: 'Universidad Nacional de Colombia',
    location: 'Bogotá, Colombia',
    startDate: 'July 2022',
    endDate: 'July 2025',
    description: [
      'Complementary medical education deepening clinical domain knowledge and healthcare system understanding',
      'Bridged technical engineering expertise with medical insights to enhance healthcare AI solutions'
    ],
    highlights: [
      'Gained deep understanding of clinical workflows, medical terminology, and patient care protocols',
      'Applied biomedical engineering background to analyze healthcare systems and processes',
      'Collaborated with medical students on data-driven clinical research projects'
    ],
    type: 'complementary',
    icon: 'fa-stethoscope',
    category: 'Healthcare Domain Expertise'
  },
  {
    id: 'teleperformance-csr',
    title: 'Bilingual Customer Service Representative',
    organization: 'Teleperformance',
    location: 'Bogotá, Colombia',
    startDate: 'June 2022',
    endDate: 'December 2022',
    description: [
      'Delivered high-quality bilingual customer support for multinational banking client',
      'Resolved complex inquiries while maintaining operational excellence in fast-paced environment'
    ],
    type: 'work',
    icon: 'fa-headset',
    category: 'Customer Operations'
  },
  {
    id: 'universidad-andes',
    title: 'B.Sc. Biomedical Engineering',
    organization: 'Universidad de los Andes',
    location: 'Bogotá, Colombia',
    startDate: '2017',
    endDate: '2022',
    description: [
      'Graduated with comprehensive training in signal processing, medical imaging, and healthcare systems',
      'Combined engineering principles with healthcare applications to build foundation for data science career'
    ],
    highlights: [
      '**Scholarship**: Awarded "Vamos pa\' Lante" scholarship (2022) for outstanding academic performance',
      '**Capstone Project**: Developed ML model for respiratory disease classification using audio signals',
      '**Focus Areas**: Signal processing, medical imaging, statistical analysis, Python programming',
      'Research on applying machine learning to biomedical signal analysis and healthcare optimization'
    ],
    type: 'education',
    icon: 'fa-graduation-cap',
    category: 'Education'
  },
  {
    id: 'sena-accounting',
    title: 'Accounting Technician',
    organization: 'Topografía Pozos Profundos Aguas Subterráneas LTDA',
    location: 'Bogotá, Colombia',
    startDate: 'September 2015',
    endDate: 'October 2016',
    description: [
      'Managed full-cycle accounting operations ensuring accuracy, integrity, and compliance of financial records',
      'Early career experience developing attention to detail and systematic data management skills'
    ],
    type: 'work',
    icon: 'fa-calculator',
    category: 'Finance & Operations'
  },
  {
    id: 'sena-commerce',
    title: 'Technical Diploma - Commerce & Finance',
    organization: 'Servicio Nacional de Aprendizaje (SENA)',
    location: 'Bogotá, Colombia',
    startDate: '2015',
    endDate: '2016',
    description: [
      'Technical training in business operations, financial management, and commercial processes'
    ],
    type: 'education',
    icon: 'fa-certificate',
    category: 'Technical Education'
  }
];

export const getWorkExperience = () => {
  return timeline.filter(item => item.type === 'work');
};

export const getEducation = () => {
  return timeline.filter(item => item.type === 'education');
};

export const getComplementaryEducation = () => {
  return timeline.filter(item => item.type === 'complementary');
};

export const getAllTimelineItems = () => {
  return timeline.sort((a, b) => {
    // Sort by start date descending (most recent first)
    const dateA = new Date(a.startDate);
    const dateB = new Date(b.startDate);
    return dateB.getTime() - dateA.getTime();
  });
};

export const getTimelineItemById = (id: string) => {
  return timeline.find(item => item.id === id);
};
