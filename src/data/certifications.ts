export interface Certification {
  id: string;
  name: string;
  url: string;
  authority: string;
  startedOn: string;
  finishedOn?: string;
  licenseNumber?: string;
  category: 'Data Science' | 'Machine Learning' | 'Healthcare' | 'Business' | 'Programming' | 'Professional Development';
  icon: string;
  featured?: boolean;
}

export const certifications: Certification[] = [
  {
    id: 'ibm-data-science-cert',
    name: 'IBM Data Science Professional Certificate',
    url: 'https://www.coursera.org/account/accomplishments/specialization/CVXB3AJBA6AL',
    authority: 'IBM',
    startedOn: 'Mar 2025',
    finishedOn: 'Mar 2025',
    licenseNumber: 'CVXB3AJBA6AL',
    category: 'Data Science',
    icon: 'fa-certificate',
    featured: true
  },
  {
    id: 'ibm-data-analyst',
    name: 'IBM Data Analyst Professional Certificate',
    url: 'https://www.coursera.org/account/accomplishments/specialization/SC9OXW3HCJ26',
    authority: 'IBM',
    startedOn: 'Mar 2025',
    finishedOn: 'Mar 2025',
    licenseNumber: 'SC9OXW3HCJ26',
    category: 'Data Science',
    icon: 'fa-chart-line',
    featured: true
  },
  {
    id: 'ml-math',
    name: 'Mathematics for Machine Learning and Data Science',
    url: 'https://www.coursera.org/account/accomplishments/specialization/87Y17ISIYX65',
    authority: 'DeepLearning.AI',
    startedOn: 'Jul 2025',
    finishedOn: 'Jul 2025',
    licenseNumber: '87Y17ISIYX65',
    category: 'Machine Learning',
    icon: 'fa-square-root-alt',
    featured: true
  },
  {
    id: 'ml-production',
    name: 'Machine Learning in Production',
    url: 'https://www.coursera.org/account/accomplishments/verify/F2IPMLF499D0',
    authority: 'DeepLearning.AI',
    startedOn: 'Aug 2025',
    finishedOn: 'Aug 2025',
    licenseNumber: 'F2IPMLF499D0',
    category: 'Machine Learning',
    icon: 'fa-cogs',
    featured: true
  },
  {
    id: 'ml-python',
    name: 'Machine Learning with Python',
    url: 'https://www.coursera.org/account/accomplishments/records/55OZHBKI8SVM',
    authority: 'IBM',
    startedOn: 'Mar 2025',
    finishedOn: 'Mar 2025',
    licenseNumber: '55OZHBKI8SVM',
    category: 'Machine Learning',
    icon: 'fa-robot',
    featured: true
  },
  {
    id: 'neural-networks',
    name: 'Neural Networks and Deep Learning',
    url: 'https://www.coursera.org/account/accomplishments/records/422WTQDNHRVJ',
    authority: 'DeepLearning.AI',
    startedOn: 'Dec 2023',
    finishedOn: 'Dec 2023',
    licenseNumber: '422WTQDNHRVJ',
    category: 'Machine Learning',
    icon: 'fa-brain',
    featured: true
  },
  {
    id: 'python-specialization',
    name: 'Python for Everybody Specialization',
    url: 'https://www.coursera.org/account/accomplishments/specialization/N86VA2E6R1SQ',
    authority: 'University of Michigan',
    startedOn: 'Jan 2025',
    finishedOn: 'Jan 2025',
    licenseNumber: 'N86VA2E6R1SQ',
    category: 'Programming',
    icon: 'fa-python',
    featured: true
  },
  {
    id: 'oop-concepts',
    name: 'Object-Oriented Programming Concepts',
    url: 'https://www.coursera.org/account/accomplishments/records/ISM1GBVTP3BP',
    authority: 'LearnQuest',
    startedOn: 'Feb 2025',
    finishedOn: 'Feb 2025',
    licenseNumber: 'ISM1GBVTP3BP',
    category: 'Programming',
    icon: 'fa-code',
  },
  {
    id: 'excel-business',
    name: 'Excel Skills for Business Specialization',
    url: 'https://www.coursera.org/account/accomplishments/specialization/FHCLKKOI2QJ9',
    authority: 'Macquarie University',
    startedOn: 'Oct 2024',
    finishedOn: 'Oct 2024',
    licenseNumber: 'FHCLKKOI2QJ9',
    category: 'Business',
    icon: 'fa-file-excel',
  },
  {
    id: 'project-management',
    name: 'Project Management Principles and Practices Specialization',
    url: 'https://www.coursera.org/account/accomplishments/specialization/EP7T2ASUFQ6K',
    authority: 'University of California, Irvine Division of Continuing Education',
    startedOn: 'Dec 2023',
    finishedOn: 'Dec 2023',
    licenseNumber: 'EP7T2ASUFQ6K',
    category: 'Business',
    icon: 'fa-tasks',
  },
  {
    id: 'clinical-data-science',
    name: 'Introduction to Clinical Data Science',
    url: 'https://www.coursera.org/account/accomplishments/records/CVKKYXMSFMGB',
    authority: 'University of Colorado',
    startedOn: 'Dec 2023',
    finishedOn: 'Dec 2023',
    licenseNumber: 'CVKKYXMSFMGB',
    category: 'Healthcare',
    icon: 'fa-heartbeat',
  },
  {
    id: 'bioinformatics',
    name: 'Finding Hidden Messages in DNA (Bioinformatics I)',
    url: 'https://www.coursera.org/account/accomplishments/records/2SEU8Z3ZEKNJ',
    authority: 'University of California, San Diego',
    startedOn: 'Jan 2024',
    finishedOn: 'Jan 2024',
    licenseNumber: '2SEU8Z3ZEKNJ',
    category: 'Healthcare',
    icon: 'fa-dna',
  },
  {
    id: 'pap',
    name: 'Primeros Auxilios Psicológicos (PAP)',
    url: 'https://www.coursera.org/account/accomplishments/records/YZM47N2KVLAD',
    authority: 'Universitat Autònoma de Barcelona',
    startedOn: 'Jun 2023',
    finishedOn: 'Jun 2023',
    licenseNumber: 'YZM47N2KVLAD',
    category: 'Healthcare',
    icon: 'fa-hand-holding-heart',
  },
  {
    id: 'healthtech-forum',
    name: 'LATAM HealthTech Forum 2025',
    url: 'https://wallet.xertify.co/certificates/36315BC4A002?r=1',
    authority: 'HealthTech Colombia',
    startedOn: 'Apr 2025',
    finishedOn: 'Apr 2025',
    licenseNumber: '36315BC4A002',
    category: 'Professional Development',
    icon: 'fa-users',
  },
  {
    id: 'innovacion-sostenibilidad',
    name: 'Semana de la Innovación y la Sostenibilidad 2025',
    url: 'https://www.acreditta.com/credential/e7e01b55-5d68-4a75-bc64-e8b0902a5abe',
    authority: 'Educación Continuada FSFB',
    startedOn: 'May 2025',
    finishedOn: 'May 2025',
    licenseNumber: 'e7e01b55-5d68-4a75-bc64-e8b0902a5abe',
    category: 'Professional Development',
    icon: 'fa-leaf',
  },
  {
    id: 'data-fundamentals',
    name: 'Data Fundamentals',
    url: 'https://www.credly.com/badges/8e3be03f-77a1-489b-9425-49a7ee47514e/linked_in_profile',
    authority: 'IBM',
    startedOn: 'Dec 2023',
    finishedOn: 'Dec 2023',
    licenseNumber: '',
    category: 'Data Science',
    icon: 'fa-database',
  }
];

export const getCertificationsByCategory = (category?: string) => {
  if (!category) return certifications;
  return certifications.filter(cert => cert.category === category);
};

export const getFeaturedCertifications = () => {
  return certifications.filter(cert => cert.featured);
};

export const getAllCategories = () => {
  const categories = certifications.map(cert => cert.category);
  return Array.from(new Set(categories));
};
