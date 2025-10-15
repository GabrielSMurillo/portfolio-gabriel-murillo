export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  problem: string;
  solution: string;
  results: string;
  techStack: string[];
  metrics: string[];
  githubUrl: string;
  demoUrl?: string;
  reportUrl?: string;
  imageUrl: string;
  category: 'Healthcare' | 'Analytics' | 'ML/AI';
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'respiratory-mlops',
    title: 'Respiratory Sound Classifier with MLOps Pipeline',
    description: 'End-to-end AI system classifying 8 respiratory pathologies from lung audio, achieving 91% F1-score with production-ready deployment.',
    detailedDescription: 'A comprehensive machine learning product demonstrating the complete ML lifecycle—from iterative model development to production deployment with MLOps best practices.',
    problem: 'Early diagnosis of respiratory diseases requires specialized medical expertise and expensive equipment. Automated analysis of lung sounds can provide accessible initial screening and support clinical decision-making.',
    solution: 'Systematically compared 3 architectures (Random Forest, 1D-CNN, 2D-CNN), ultimately implementing EfficientNet-B0 with Transfer Learning on Mel-spectrograms. Resolved overfitting through Data Augmentation and Early Stopping. Encapsulated final model in FastAPI REST API, containerized with Docker for production readiness.',
    results: 'F1-Score of 0.91 with dramatic improvement in minority class recall. Created reproducible, deployable ML artifact ready for clinical integration.',
    techStack: ['PyTorch', 'EfficientNet-B0', 'Transfer Learning', 'FastAPI', 'Docker', 'MLOps', 'Audio Processing', 'Python'],
    metrics: ['F1-Score: 0.91', '8 Disease Classes', 'Docker Containerized', 'REST API'],
    githubUrl: 'https://github.com/GabrielSMurillo/proyecto-cero-epoc',
    reportUrl: '/docs/proyect_zero_copd.pdf',
    imageUrl: '/img/lungs.webp',
    category: 'Healthcare',
    featured: true
  },
  {
    id: 'legal-rag-automation',
    title: 'Legal Document Analysis Automation (RAG Pipeline)',
    description: 'AI-powered system reducing 200+ page document analysis from 40+ hours to <30min with 98% accuracy using LangChain and semantic search.',
    detailedDescription: 'Built for a government contractor, this Retrieval-Augmented Generation (RAG) pipeline transforms manual legal document review into an intelligent, automated process.',
    problem: 'Government contractor spent 40+ hours manually reviewing 200+ page legal documents for key information extraction and compliance checking—a time-intensive, error-prone process limiting throughput.',
    solution: 'Developed RAG pipeline using LangChain for document processing and OpenAI embeddings for semantic search. Implemented Supabase vector database for efficient similarity matching. Created Streamlit interface for interactive document querying with source citations.',
    results: '98% time reduction (40+ hours → <30min), 98% accuracy on information extraction, eliminated manual review bottlenecks.',
    techStack: ['Python', 'LangChain', 'OpenAI API', 'Supabase', 'Vector DB', 'Streamlit', 'RAG'],
    metrics: ['98% Time Saved', '98% Accuracy', '<30min Processing', 'Semantic Search'],
    githubUrl: 'https://github.com/GabrielSMurillo/legal-rag-automation',
    imageUrl: '/img/logo.webp',
    category: 'Analytics',
    featured: true
  },
  {
    id: 'sales-lead-generation',
    title: 'AI-Powered Sales Lead Generation System',
    description: 'Web scraping + ML classification system scaling lead generation from <50/week to 500+/week with 40% conversion boost.',
    detailedDescription: 'Automated lead generation pipeline for POS terminal distributor, transforming manual prospecting into intelligent, scalable system.',
    problem: 'POS distributor limited to <50 leads/week through manual prospecting, constraining business growth and sales team efficiency.',
    solution: 'Built web scraping system with BeautifulSoup to extract business data from multiple sources. Implemented Scikit-learn classification model for lead scoring based on business characteristics. Integrated PostgreSQL database with n8n workflow automation for CRM synchronization.',
    results: '10x lead volume increase (500+ qualified leads/week), 40% improvement in appointment conversion rate through better targeting.',
    techStack: ['Python', 'BeautifulSoup', 'Scikit-learn', 'PostgreSQL', 'n8n', 'Web Scraping', 'ML Classification'],
    metrics: ['10x Lead Volume', '500+ Leads/Week', '+40% Conversion', 'Automated Pipeline'],
    githubUrl: 'https://github.com/GabrielSMurillo/sales-lead-generation',
    imageUrl: '/img/logo.webp',
    category: 'Analytics',
    featured: true
  },
  {
    id: 'clinical-data-platform',
    title: 'Clinical Data Analysis Platform (Universidad Nacional)',
    description: 'FastAPI platform automating nursing thesis survey data processing, achieving 45% faster analysis with zero manual errors.',
    detailedDescription: 'Academic data platform supporting nursing students at Universidad Nacional in processing and analyzing clinical survey data with automated statistics and visualization.',
    problem: 'Nursing students manually processed survey data in Excel—time-intensive, error-prone process that slowed thesis completion and reduced analysis quality.',
    solution: 'Created FastAPI REST API with SQLite database for survey data management. Implemented Pandas-based automated statistical analysis and Matplotlib visualization generation. Built clean web interface for data upload and report download.',
    results: '45% faster data processing time, zero manual calculation errors, improved thesis quality through comprehensive automated analysis.',
    techStack: ['FastAPI', 'SQLite', 'Pandas', 'Matplotlib', 'Statistical Analysis', 'REST API', 'Python'],
    metrics: ['45% Faster', 'Zero Errors', 'Automated Stats', 'API-Based'],
    githubUrl: 'https://github.com/GabrielSMurillo/clinical-data-platform',
    imageUrl: '/img/logo.webp',
    category: 'Analytics',
    featured: true
  },
  {
    id: 'spacex-ibm-capstone',
    title: 'Falcon 9 Landing Prediction (IBM Capstone)',
    description: 'End-to-end data science project predicting SpaceX Falcon 9 landing success through comprehensive analysis and ML modeling.',
    detailedDescription: 'Capstone project for IBM Data Science Professional Certificate, demonstrating complete data science lifecycle from data collection to deployment.',
    problem: 'Predicting rocket landing success helps optimize launch parameters and improve SpaceX\'s cost-saving reusability program.',
    solution: 'Performed multi-source data collection (API, web scraping), comprehensive EDA with SQL and visualizations, and built interactive Plotly Dash dashboard. Trained and evaluated multiple ML models (Logistic Regression, SVM, Decision Tree) for optimal performance.',
    results: 'Demonstrated ability to handle complex datasets from any domain and apply rigorous analytical process—skills directly transferable to healthcare and business analytics.',
    techStack: ['Python', 'Pandas', 'Scikit-learn', 'Plotly Dash', 'SQL', 'Web Scraping', 'EDA'],
    metrics: ['Multi-Source Data', 'Interactive Dashboard', 'ML Comparison', 'IBM Certified'],
    githubUrl: 'https://github.com/GabrielSMurillo/spacex-IBM-DataScientist-capstone-project',
    reportUrl: '/docs/Rocket.pdf',
    imageUrl: '/img/logo.webp',
    category: 'Analytics',
    featured: true
  },
  {
    id: 'ophthalmic-diagnosis',
    title: 'AI for Ophthalmic Pathology Diagnosis',
    description: 'Deep learning system classifying retinal fundus images into 4 categories with >75% accuracy and explainable AI validation.',
    detailedDescription: 'Computer vision model for automated screening of eye diseases (Normal, Diabetic Retinopathy, Cataract, Glaucoma) supporting early detection.',
    problem: 'Early detection of eye diseases is crucial for preventing vision loss, but requires specialized ophthalmologist expertise not readily available in all regions.',
    solution: 'Implemented CNN with EfficientNetB0 architecture and Transfer Learning. Applied advanced image preprocessing for contrast enhancement and ROI isolation. Used Explainable AI (XAI) with Saliency Maps to validate model focuses on clinically relevant features.',
    results: 'Accuracy >75%, AUC >0.90 with XAI validation ensuring clinical reliability and interpretability.',
    techStack: ['TensorFlow', 'EfficientNetB0', 'Transfer Learning', 'Computer Vision', 'XAI', 'Medical Imaging'],
    metrics: ['Accuracy: >75%', 'AUC: >0.90', '4-Class Classification', 'XAI Validated'],
    githubUrl: 'https://github.com/GabrielSMurillo/diagnostico-oftalmico-cnn',
    reportUrl: '/docs/IAparaMedicos.pdf',
    imageUrl: '/img/eye.webp',
    category: 'Healthcare',
    featured: true
  },
  {
    id: 'malaria-epidemiology',
    title: 'Malaria Epidemiological Model (Mining Migration Impact)',
    description: 'Mathematical metapopulation model analyzing how illegal mining migration drives malaria transmission in Colombian Pacific coast.',
    detailedDescription: 'Epidemiological modeling project examining the relationship between mining-driven migration and disease spread in vulnerable regions.',
    problem: 'Understanding how human migration from illegal mining affects malaria transmission patterns is crucial for public health intervention planning.',
    solution: 'Developed Ross-McDonald based two-patch model (urban/rural-mining) using differential equations. Implemented simulations to analyze impact of migration rates on infection dynamics.',
    results: 'Validated that higher migration rates to mining areas proportionally increase infected population, informing public health policy and resource allocation.',
    techStack: ['Python', 'Mathematical Modeling', 'Differential Equations', 'Epidemiology', 'Simulation'],
    metrics: ['2-Patch Model', 'Migration Impact', 'Policy Insights', 'Validation'],
    githubUrl: 'https://github.com/GabrielSMurillo/malaria-epidemiological-model',
    reportUrl: '/docs/Malaria_Bajamar (4).pdf',
    imageUrl: '/img/malaria.webp',
    category: 'Healthcare',
    featured: true
  }
];

export const getProjectsByCategory = (category?: string) => {
  if (!category) return projects;
  return projects.filter(project => project.category === category);
};

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured);
};

export const getProjectById = (id: string) => {
  return projects.find(project => project.id === id);
};
