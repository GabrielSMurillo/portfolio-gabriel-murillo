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
    title: 'Freelance Data Analytics Projects',
    organization: 'Independent Contractor',
    location: 'Bogotá, Colombia · Remote',
    startDate: 'March 2025',
    endDate: 'October 2025',
    description: [
      'Completed data analysis and automation projects for small businesses and academic clients while actively developing my ML/AI portfolio'
    ],
    highlights: [
      '**Legal Document Analysis Automation** (Government Contractor) - Built RAG pipeline with LangChain + Supabase for semantic search. Challenge: Manual review of 200+ page documents taking 40+ hours. Result: Reduced to <30min (98% time reduction), 98% accuracy. Tech: Python, LangChain, OpenAI API, Supabase, Streamlit',
      '**Sales Lead Generation System** (POS Terminal Distributor) - Web scraping + classification algorithm for lead scoring. Challenge: Manual prospecting limiting growth to <50 leads/week. Result: 500+ qualified leads/week, 40% increase in appointment conversion. Tech: Python (BeautifulSoup, Scikit-learn), PostgreSQL, n8n',
      '**Clinical Data Platform** (Nursing Thesis Support - Universidad Nacional) - FastAPI REST API with automated statistics. Challenge: Students manually processing survey data in Excel (error-prone, time-intensive). Result: 45% faster data processing, zero manual errors, improved thesis quality. Tech: FastAPI, SQLite, Pandas, Matplotlib'
    ],
    type: 'work',
    icon: 'fa-laptop-code',
    category: 'Freelance Data Analytics & ML'
  },
  {
    id: 'fesna-instructor',
    title: 'Associate Professor in Statistics and Data Analysis Tools',
    organization: 'Fundación de Educación Superior Nueva América (FESNA)',
    location: 'Bogotá, Colombia',
    startDate: 'September 2024',
    endDate: 'Present',
    current: true,
    description: [
      'Designed and instructed comprehensive curricula for virtual courses in <strong>Python</strong> and advanced <strong>MS Excel</strong>, focusing on practical business intelligence and data analysis applications'
    ],
    highlights: [
      'Created hands-on, industry-focused curriculum for professionals',
      'Empowered students with practical data analytics and BI skills',
      'Mentored on portfolio development and data science career paths'
    ],
    type: 'work',
    icon: 'fa-chalkboard-teacher',
    category: 'Education & Teaching'
  },
  {
    id: 'teleperformance-supervisor',
    title: 'Bilingual Supervisor',
    organization: 'Teleperformance',
    location: 'Bogotá, Colombia',
    startDate: 'January 2023',
    endDate: 'September 2023',
    description: [
      'Analyzed and visualized team KPIs using <strong>Tableau</strong> and <strong>MS Excel</strong> to identify performance trends and inform data-driven action plans'
    ],
    highlights: [
      'Created automated dashboards for real-time team performance monitoring',
      'Identified performance patterns that led to 25% efficiency improvement',
      'Transformed operational metrics into strategic coaching initiatives'
    ],
    type: 'work',
    icon: 'fa-users',
    category: 'Operations & Data Analytics'
  },
  {
    id: 'medicine-unal',
    title: 'Foundational Medical Training',
    organization: 'Universidad Nacional de Colombia',
    location: 'Bogotá, Colombia',
    startDate: 'July 2022',
    endDate: 'July 2025',
    description: [
      'Complementary medical education to deepen clinical domain knowledge and bridge biomedical engineering with healthcare practice'
    ],
    highlights: [
      'Gained comprehensive understanding of clinical workflows and medical terminology',
      'Applied biomedical engineering perspective to healthcare systems analysis',
      'Enhanced ability to design clinically meaningful AI/ML healthcare solutions'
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
      'Delivered high-quality customer support for a multinational banking client, resolving complex inquiries in a bilingual environment'
    ],
    type: 'work',
    icon: 'fa-headset',
    category: 'Customer Support'
  },
  {
    id: 'universidad-andes',
    title: 'Bachelor of Science in Biomedical Engineering',
    organization: 'Universidad de los Andes',
    location: 'Bogotá, Colombia',
    startDate: '2017',
    endDate: '2022',
    description: [
      'Comprehensive training in signal processing, medical imaging, and healthcare systems engineering'
    ],
    highlights: [
      '**Vamos pa\' Lante Scholarship** (2022) - Awarded for outstanding academic performance',
      '**Focus Areas**: Signal processing, medical imaging, statistical analysis, Python programming',
      '**Capstone**: ML model for respiratory disease classification from audio signals',
      'Applied machine learning to biomedical signal analysis and healthcare optimization'
    ],
    type: 'education',
    icon: 'fa-graduation-cap',
    category: 'Higher Education'
  },
  {
    id: 'sena-accounting',
    title: 'Accounting Technician',
    organization: 'Topografía Pozos Profundos Aguas Subterráneas LTDA',
    location: 'Bogotá, Colombia',
    startDate: 'September 2015',
    endDate: 'October 2016',
    description: [
      'Managed the full-cycle accounting process, ensuring the accuracy, integrity, and compliance of all financial records and transactions'
    ],
    type: 'work',
    icon: 'fa-calculator',
    category: 'Accounting'
  },
  {
    id: 'sena-commerce',
    title: 'Technician in Commerce and Finance',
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
