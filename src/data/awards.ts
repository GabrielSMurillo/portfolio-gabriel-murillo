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
    description: 'Comprehensive 9-course certification covering Python, ML, SQL, data visualization, and data science methodology',
    story: `Earning the IBM Data Science Professional Certificate marked a pivotal moment in my career transition. Through 9 rigorous courses and a comprehensive capstone project analyzing SpaceX Falcon 9 landing data, I demonstrated mastery of:

- **Python programming** for data science (Pandas, NumPy, Matplotlib)
- **Machine Learning** algorithms and model evaluation
- **SQL** for data wrangling and analysis
- **Data visualization** and storytelling
- **Complete data science lifecycle** from collection to deployment

This certification validated that my analytical foundation in biomedical engineering could be channeled into solving complex data-driven problems across any domain—from rocket science to healthcare.`,
    icon: 'fa-certificate',
    category: 'professional'
  },
  {
    id: 'deeplearning-ai',
    title: 'Neural Networks and Deep Learning (DeepLearning.AI)',
    organization: 'DeepLearning.AI & Coursera',
    year: '2024',
    description: 'Foundational course in deep learning by Andrew Ng, covering neural network architectures and optimization',
    story: `Through Andrew Ng&apos;s foundational Deep Learning course, I gained rigorous expertise in:

- **Neural network architectures** (from basics to CNNs)
- **Backpropagation** and gradient descent optimization
- **Regularization techniques** to prevent overfitting
- **Hyperparameter tuning** for model optimization

This knowledge directly informed my healthcare AI projects—particularly the respiratory sound classifier and ophthalmic diagnosis systems. Understanding how to build, train, and optimize neural networks from first principles ensures my models aren&apos;t just accurate, but clinically meaningful and interpretable.

It transformed me from someone who uses ML libraries to someone who understands the mathematics behind them.`,
    icon: 'fa-brain',
    category: 'professional'
  },
  {
    id: 'clinical-data-science',
    title: 'Introduction to Clinical Data Science',
    organization: 'Coursera',
    year: '2023',
    description: 'Specialized training in applying data science methodologies to clinical and healthcare data',
    story: `This certification bridged my biomedical engineering background with data science practice specifically for healthcare. I learned how to:

- Navigate healthcare data regulations (HIPAA, anonymization)
- Work with Electronic Health Records (EHR) data
- Apply statistical methods to clinical trial data
- Ensure clinical validity in ML healthcare applications

This training ensures that my healthcare AI solutions aren&apos;t just technically sound—they&apos;re clinically appropriate, ethically compliant, and practically deployable in real medical settings.`,
    icon: 'fa-heartbeat',
    category: 'professional'
  },
  {
    id: 'python-specialization',
    title: 'Python for Everybody Specialization',
    organization: 'University of Michigan & Coursera',
    year: '2023',
    description: 'Comprehensive Python programming specialization covering fundamentals, data structures, databases, and web scraping',
    story: `This specialization gave me the Python foundations that power all my data science work today. From basic programming to database integration and web scraping, it built the technical toolkit I use daily.

Every project I&apos;ve completed—from respiratory sound classification to legal document automation—relies on the solid Python fundamentals I gained through this rigorous program.`,
    icon: 'fa-python',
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
