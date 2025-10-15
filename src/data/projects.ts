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
    description: 'End-to-end AI project to classify 8 respiratory pathologies from lung audio, culminating in a deployable service. This project demonstrates the complete lifecycle of a Machine Learning product.',
    detailedDescription: `<p>End-to-end AI project to classify 8 respiratory pathologies from lung audio, culminating in a deployable service. This project demonstrates the complete lifecycle of a Machine Learning product.</p>
    <h4 class='text-xl font-semibold mt-4 mb-2 text-primary'>Key Features:</h4>
    <ul class='list-disc list-inside space-y-2'>
      <li><strong>Iterative Modeling:</strong> Systematically compared 3 architectures (Random Forest, 1D-CNN, 2D-CNN) to select the optimal model.</li>
      <li><strong>State-of-the-Art Model:</strong> The final model uses an <strong>EfficientNet-B0</strong> architecture with <strong>Transfer Learning</strong> on Mel-spectrograms, achieving an F1-score of <strong>0.91</strong> and drastically improving recall on minority classes.</li>
      <li><strong>Overfitting Resolution:</strong> Successfully diagnosed and mitigated overfitting in intermediate models using regularization techniques like Data Augmentation and Early Stopping.</li>
      <li><strong>MLOps & Deployment:</strong> The winning model was encapsulated in a RESTful API with <strong>FastAPI</strong> and containerized with <strong>Docker</strong>, creating a reproducible, production-ready software artifact.</li>
    </ul>`,
    problem: 'Early diagnosis of respiratory diseases is crucial for effective treatment, but requires specialized medical expertise and equipment.',
    solution: 'Developed end-to-end ML pipeline comparing 3 architectures, implementing EfficientNet-B0 with Transfer Learning on Mel-spectrograms, and deploying as containerized FastAPI service.',
    results: 'F1-Score: 0.91 | Improved minority class recall | Production-ready Docker container | RESTful API deployment',
    techStack: ['Python', 'PyTorch', 'Deep Learning', 'Audio Processing', 'API', 'FastAPI', 'Docker', 'MLOps'],
    metrics: ['F1-Score: 0.91', '8 Pathologies', 'Transfer Learning', 'Dockerized API'],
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
    description: 'Final project for the IBM Data Science Professional Certificate, where I led an end-to-end analysis to predict the landing success of the Falcon 9 rocket\'s first stage.',
    detailedDescription: `<p>Final project for the <strong>IBM Data Science Professional Certificate</strong>, where I led an end-to-end analysis to predict the landing success of the Falcon 9 rocket's first stage.</p>
    <p>The project covered the entire data science lifecycle: multi-source data collection (APIs, Web Scraping), data wrangling, exploratory data analysis (EDA) with SQL and visualizations, and building an interactive dashboard with <strong>Plotly Dash</strong>. Finally, multiple Machine Learning models (Logistic Regression, SVM, Decision Tree) were trained and evaluated to find the best performer.</p>
    <p>This project demonstrates my ability to handle complex datasets from any domain and apply a rigorous analytical process, a competence directly transferable to the challenges of the healthcare sector.</p>`,
    problem: 'Predicting rocket landing success to optimize launch parameters and improve cost-saving reusability program.',
    solution: 'Multi-source data collection (APIs, web scraping), comprehensive EDA with SQL, interactive Plotly Dash dashboard, and ML model comparison (Logistic Regression, SVM, Decision Tree).',
    results: 'Complete data science lifecycle demonstration | Interactive dashboard | Model comparison | IBM Certificate completion',
    techStack: ['Python', 'Pandas', 'Machine Learning', 'API', 'Plotly Dash'],
    metrics: ['IBM Certified', 'End-to-End Pipeline', 'ML Comparison', 'Interactive Dashboard'],
    githubUrl: 'https://github.com/GabrielSMurillo/spacex-IBM-DataScientist-capstone-project',
    reportUrl: '/docs/Rocket.pdf',
    imageUrl: '/img/logo.webp',
    category: 'Analytics',
    featured: true
  },
  {
    id: 'ophthalmic-diagnosis',
    title: 'AI for Ophthalmic Pathology Diagnosis',
    description: 'Development of an automated diagnostic system based on Deep Learning to classify retinal fundus images into four categories: Normal, Diabetic Retinopathy, Cataract, and Glaucoma.',
    detailedDescription: `<p>Development of an automated diagnostic system based on Deep Learning to classify retinal fundus images into four categories: Normal, Diabetic Retinopathy, Cataract, and Glaucoma. The goal is to provide a support tool for the early and accurate detection of eye diseases.</p>
    <h4 class='text-xl font-semibold mt-4 mb-2 text-primary'>Key Features:</h4>
    <ul class='list-disc list-inside space-y-2'>
      <li>Utilization of a Convolutional Neural Network (CNN) with an <strong>EfficientNetB0</strong> architecture and <strong>Transfer Learning</strong> techniques for high performance.</li>
      <li>Advanced image preprocessing to enhance contrast and isolate regions of interest.</li>
      <li>Model evaluation with rigorous metrics (Accuracy > 75%, AUC > 0.90).</li>
      <li>Implementation of Explainable AI (<strong>XAI</strong>) techniques using heatmaps (Saliency Maps) to validate that the model focuses on clinically relevant features.</li>
    </ul>`,
    problem: 'Early detection of eye diseases is crucial for preventing vision loss, but requires specialized ophthalmologist expertise.',
    solution: 'CNN with EfficientNetB0 architecture, Transfer Learning, advanced image preprocessing, and XAI validation with Saliency Maps.',
    results: 'Accuracy > 75% | AUC > 0.90 | XAI Validated | Clinically Relevant Feature Detection',
    techStack: ['Python', 'TensorFlow', 'Deep Learning', 'Computer Vision', 'XAI'],
    metrics: ['Accuracy: >75%', 'AUC: >0.90', '4 Categories', 'XAI Saliency Maps'],
    githubUrl: 'https://github.com/GabrielSMurillo/diagnostico-oftalmico-cnn',
    reportUrl: '/docs/IAparaMedicos.pdf',
    imageUrl: '/img/eye.webp',
    category: 'Healthcare',
    featured: true
  },
  {
    id: 'malaria-epidemiology',
    title: 'Epidemiological Modeling of Malaria in Mining Areas',
    description: 'Developed a metapopulational mathematical model (based on Ross-McDonald) to determine the impact of migration, driven by illegal mining, on Malaria transmission on the Colombian Pacific coast.',
    detailedDescription: `<p>Developed a metapopulational mathematical model (based on Ross-McDonald) to determine the impact of migration, driven by illegal mining, on <strong>Malaria</strong> transmission on the Colombian Pacific coast.</p>
    <h4 class='text-xl font-semibold mt-4 mb-2 text-primary'>Process:</h4>
    <ul class='list-disc list-inside space-y-2'>
      <li>Formulation of a two-patch model (urban and rural/mining).</li>
      <li>Implementation of differential equations to simulate infection dynamics.</li>
      <li>Analysis of the impact of migration rates on disease spread.</li>
      <li>Validation that higher migration rates to mining areas proportionally increase the number of infected individuals.</li>
    </ul>`,
    problem: 'Understanding how migration driven by illegal mining impacts malaria transmission in Colombian Pacific coastal regions.',
    solution: 'Ross-McDonald based two-patch model using differential equations to simulate urban and rural/mining population dynamics.',
    results: 'Validated migration impact on infection rates | Informed public health policy | Epidemiological insights',
    techStack: ['Python', 'Mathematical Modeling', 'Epidemiology', 'Simulation'],
    metrics: ['2-Patch Model', 'Differential Equations', 'Migration Analysis', 'Policy Impact'],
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
