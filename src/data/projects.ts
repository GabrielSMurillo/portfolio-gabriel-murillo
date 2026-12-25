import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'clinical-trial-evidence-agent',
    title: 'Clinical Trial Evidence Agent',
    description:
      'Matches synthetic patients to recruiting clinical trials and cites PubMed evidence. Rules decide eligibility, the model explains it, and any answer that cites a source it did not retrieve is discarded.',
    techStack: [
      'Google ADK',
      'MCP',
      'Python',
      'FastAPI',
      'Next.js 15',
      'Docker',
      'Cloud Run',
      'GitHub Actions',
    ],
    metrics: [
      '13/13 CI Agent Evals (100%)',
      '50+ Pytest tests · Live CT.gov & PubMed',
      'RBAC · PHI · Injection · FinOps Caps',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/clinical-trial-evidence-agent',
    demoUrl: 'https://clinical-trial-evidence-agent.vercel.app',
    caseStudyUrl: '/projects/clinical-trial-evidence-agent',
    imageUrl: '/img/clinical-agent.webp',
    category: 'Agentic AI',
  },
  {
    id: 'clinical-fhir-lakehouse',
    title: 'Clinical FHIR Lakehouse and Hybrid Search',
    description:
      'Synthetic FHIR R4 records modeled with dbt and DuckDB, searchable with BM25 + embeddings, and scored in CI against answers that come from SQL.',
    techStack: ['Python', 'dbt Core', 'DuckDB', 'FHIR R4', 'FastAPI', 'GitHub Actions'],
    metrics: [
      '0.761 recall@5 with hybrid search',
      '40 questions with answers taken from SQL',
      'CI fails if search quality drops',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/clinical-fhir-lakehouse',
    imageUrl: '/img/fhir-lakehouse.webp',
    category: 'Data Engineering',
  },
  {
    id: 'proyecto-cero-epoc',
    title: 'Lung Sound Classifier for COPD',
    description:
      'Compares three models on lung recordings turned into spectrograms, and serves the best one through an API.',
    techStack: ['Python', 'PyTorch', 'FastAPI', 'librosa', 'Docker', 'EfficientNet-B0'],
    metrics: [
      '0.91 weighted F1 for the best one, EfficientNet-B0',
      'Found only 66% of healthy and pneumonia cases',
      'Served with FastAPI and Docker',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/proyecto-cero-epoc',
    category: 'Healthcare AI',
  },
  {
    id: 'diagnostico-oftalmico-cnn',
    title: 'Retinal Disease Classifier',
    description:
      'Sorts eye photographs into cataract, diabetic retinopathy, glaucoma or normal, with heatmaps of the areas the model used.',
    techStack: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB0', 'OpenCV', 'Plotly'],
    metrics: [
      '77% accuracy, 0.76 weighted F1',
      '637 test images in four classes',
      'Heatmaps with Grad-CAM and saliency maps',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/diagnostico-oftalmico-cnn',
    category: 'Healthcare AI',
  },
  {
    id: 'malaria-epidemiological-model',
    title: 'Malaria Transmission Model',
    description:
      'Simulates how travel between a city and an illegal mining area changes malaria in the Colombian Pacific.',
    techStack: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'ODE Modeling'],
    metrics: ['Nine coupled equations, two regions', 'Solved with SciPy', '650 simulated days'],
    githubUrl: 'https://github.com/GabrielSMurillo/malaria-epidemiological-model',
    category: 'Epidemiological Modeling',
  },
  {
    id: 'portfolio-gabriel-murillo',
    title: 'This Portfolio',
    description:
      'The site you are reading. Its animations respect reduced-motion settings, and browser tests check accessibility in both themes.',
    techStack: ['TypeScript', 'Next.js 16', 'React 19', 'Tailwind CSS 4', 'Motion', 'Playwright'],
    metrics: [
      'Next.js 16 and React 19',
      'Axe accessibility checks in CI',
      'Tested with Jest and Playwright',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/portfolio-gabriel-murillo',
    demoUrl: 'https://portfolio-gabriel-murillo.vercel.app',
    imageUrl: '/img/logo.webp',
    category: 'Web & Systems',
  },
];
