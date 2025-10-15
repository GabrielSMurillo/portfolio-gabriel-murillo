export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  story: string;
  icon: string;
  category: 'scholarship' | 'academic' | 'professional';
}

export const awards: Award[] = [
  {
    id: 'ser-pilo-paga',
    title: 'Ser Pilo Paga National Scholarship',
    organization: 'Colombian Ministry of Education',
    year: '2016',
    description: 'Full scholarship for top 5% ICFES (national standardized test) performers in Colombia',
    story: `In 2016, I achieved what only 5% of Colombian students accomplish—scoring in the outstanding tier on the ICFES national exams. This wasn't just about test performance; it represented years of dedication and a commitment to excellence that would define my career.

The Ser Pilo Paga scholarship recognized academic merit and potential, providing full funding for undergraduate studies at one of Colombia's top institutions. This opportunity opened doors to Universidad de los Andes, where I would transform my passion for solving complex problems into a career bridging engineering and healthcare.

This achievement marked the beginning of a deliberate trajectory: from understanding biological systems through biomedical engineering, to seeking the 'why' through medical training, to finally unifying these perspectives in data science and AI.`,
    icon: 'fa-trophy',
    category: 'scholarship'
  },
  {
    id: 'vamos-pa-lante',
    title: 'Vamos pa\' Lante Excellence Scholarship',
    organization: 'Universidad de los Andes',
    year: '2022',
    description: 'Awarded for outstanding academic performance to complete undergraduate studies',
    story: `After years of rigorous training in biomedical engineering, Universidad de los Andes recognized my academic excellence with the competitive "Vamos pa' Lante" scholarship in 2022. This wasn't just financial support—it was validation that my interdisciplinary approach and commitment to healthcare innovation resonated with Colombia's leading engineering institution.

While pursuing my degree, I didn't follow the traditional path. I asked bigger questions: How can we use machine learning to detect diseases earlier? How can we make healthcare more accessible through AI? How can engineering thinking solve clinical problems?

This scholarship enabled me to complete my undergraduate studies while deepening my expertise in signal processing, medical imaging, and healthcare systems—the foundation for my transition into data science and AI.`,
    icon: 'fa-award',
    category: 'scholarship'
  },
  {
    id: 'ibm-data-science',
    title: 'IBM Data Science Professional Certificate',
    organization: 'IBM & Coursera',
    year: '2024',
    description: 'Comprehensive data science certification covering Python, ML, SQL, and data visualization',
    story: `Earning the IBM Data Science Professional Certificate validated my transition from biomedical engineering to data science. Through 9 rigorous courses and a capstone project, I demonstrated mastery of Python, SQL, machine learning, and data visualization.

But more importantly, this certification represented a deliberate pivot point in my career—proof that my analytical foundation in engineering could be channeled into solving data-driven problems across any domain.`,
    icon: 'fa-certificate',
    category: 'professional'
  },
  {
    id: 'deeplearning-ai',
    title: 'Neural Networks and Deep Learning',
    organization: 'DeepLearning.AI',
    year: '2024',
    description: 'Specialized training in deep learning architectures and neural network optimization',
    story: `Through Andrew Ng's DeepLearning.AI specialization, I gained deep expertise in neural networks—from fundamentals to advanced architectures. This wasn't just theoretical knowledge; it directly informed my work on respiratory disease classification and medical image analysis.

Understanding how to build, train, and optimize neural networks transformed how I approach healthcare AI problems, ensuring my models aren't just accurate, but clinically meaningful and interpretable.`,
    icon: 'fa-brain',
    category: 'professional'
  }
];

export const getAwardsByCategory = (category?: string) => {
  if (!category) return awards;
  return awards.filter(award => award.category === category);
};

export const getScholarships = () => {
  return awards.filter(award => award.category === 'scholarship');
};

export const getProfessionalCertifications = () => {
  return awards.filter(award => award.category === 'professional');
};

export const getAwardById = (id: string) => {
  return awards.find(award => award.id === id);
};
