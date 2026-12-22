import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'clinical-trial-evidence-agent',
    title: 'Clinical Trial Eligibility & Evidence Triage Agent',
    description:
      'Matches synthetic patients to recruiting clinical trials and cites PubMed evidence. Rules decide eligibility, the model explains it, and any answer that cites a source it did not retrieve is discarded.',
    detailedDescription:
      'End-to-end agentic platform matching 100% synthetic Synthea-schema patients (SYN-001..SYN-005) against ClinicalTrials.gov v2 studies and PubMed E-utilities citations with deterministic regression gates in GitHub Actions.',
    problem:
      'Agentic AI demos frequently lack safety boundaries, cost predictability, citation grounding, and automated CI regression evaluations needed for regulated HealthTech environments.',
    approach:
      'Built a two-agent Google ADK 2.x SequentialAgent that explains rule-based eligibility verdicts and cites retrieved PubMed abstracts, plus a separate MCP SDK 2.x server exposing 4 typed clinical tools to external clients, fronted by FastAPI and Next.js 15 with RBAC permissions, PHI/injection scanners, and a Gemini complexity router enforcing per-request USD caps.',
    results:
      'Live on Vercel + GCP Cloud Run; passed 13/13 automated CI Agent Evals (100% eligibility, citation grounding, guardrail block rate, and FinOps compliance) and 50+ pytest tests in GitHub Actions.',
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
    featured: true,
  },
  {
    id: 'clinical-fhir-lakehouse',
    title: 'Clinical FHIR Lakehouse & Hybrid Search',
    description:
      'Synthetic FHIR R4 records modeled with dbt and DuckDB, searchable with BM25 + embeddings, and scored in CI against answers that come from SQL.',
    detailedDescription:
      'Synthea FHIR R4 bundles flow through tested bronze, silver, and gold dbt models in DuckDB. Each gold encounter summary is indexed for keyword and embedding search and served through a FastAPI endpoint. All data is synthetic.',
    problem:
      'Clinical search has to match exact terms such as drug names as well as everyday wording, and its quality is hard to judge without known correct answers.',
    approach:
      'Fused DuckDB full-text BM25 with bge-small embeddings through reciprocal rank fusion, and paired every evaluation question with a SQL condition that defines its correct answers. CI fails if average retrieval quality drops below a set threshold.',
    results:
      'Hybrid search reached 0.761 recall@5 and 0.788 MRR@10 over 40 questions, the best overall average of the three modes. Embeddings alone scored higher on paraphrased questions.',
    techStack: ['Python', 'dbt Core', 'DuckDB', 'FHIR R4', 'FastAPI', 'GitHub Actions'],
    metrics: [
      'Hybrid: 0.761 recall@5 · 0.788 MRR@10',
      '40 questions with SQL-derived answers',
      'Retrieval evals gate CI',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/clinical-fhir-lakehouse',
    imageUrl: '/img/fhir-lakehouse.webp',
    category: 'Data Engineering',
    featured: true,
  },
  {
    id: 'proyecto-cero-epoc',
    title: 'Project Zero: Respiratory Sound Classifier for COPD',
    description:
      'Containerized FastAPI + PyTorch microservice classifying respiratory conditions from lung audio Mel-spectrograms with a 2D-CNN (EfficientNet-B0).',
    detailedDescription:
      'End-to-end audio machine learning system comparing a Random Forest MFCC baseline, a regularized 1D-CNN, and a 2D-CNN (EfficientNet-B0) trained on Mel-spectrogram representations, packaged as a Dockerized FastAPI prediction service.',
    problem:
      'Early detection of acoustic biomarkers such as wheezes and crackles supports timely intervention for COPD exacerbations and respiratory conditions.',
    approach:
      'Converted respiratory WAV recordings into Mel-spectrograms via librosa, benchmarked Random Forest, 1D-CNN, and 2D-CNN transfer learning pipelines, and exposed inference through a multi-stage Dockerized FastAPI endpoint (/predict).',
    results:
      'The winning 2D-CNN model achieved 0.91 weighted F1-score and 91% accuracy (0.66 Healthy recall and 0.66 Pneumonia recall), outperforming the Random Forest (0.89 weighted F1) and 1D-CNN (0.84 weighted F1) baselines.',
    techStack: ['Python', 'PyTorch', 'FastAPI', 'librosa', 'Docker', 'EfficientNet-B0'],
    metrics: [
      '0.91 Weighted F1 · 91% Accuracy',
      '2D-CNN EfficientNet-B0',
      'FastAPI + Docker Microservice',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/proyecto-cero-epoc',
    imageUrl: '/img/lungs.webp',
    category: 'Healthcare AI',
    featured: true,
  },
  {
    id: 'diagnostico-oftalmico-cnn',
    title: 'Automated Ophthalmic Pathology Diagnosis (XAI)',
    description:
      'Multi-class retinal fundus classifier (Cataract, Diabetic Retinopathy, Glaucoma, Normal) built with EfficientNetB0 and Saliency/Grad-CAM explainability.',
    detailedDescription:
      'Deep learning computer vision pipeline in TensorFlow/Keras that classifies retinal fundus photographs into four clinical categories while generating Saliency Maps and Grad-CAM heatmaps to validate clinical focus.',
    problem:
      'Manual retinal fundus screening is bottlenecked by specialist availability, and black-box predictions lack the visual transparency needed for clinical trust.',
    approach:
      'Applied ImageNet transfer learning and two-stage fine-tuning on EfficientNetB0 with class-weighted loss, data augmentation, and Saliency Map + Grad-CAM interpretability overlays.',
    results:
      'Reached 77% accuracy (0.7661 exact) and 0.76 weighted F1-score across 637 test images (0.84 macro precision, 0.90 F1 on Cataract, and 0.82 F1 on Diabetic Retinopathy).',
    techStack: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB0', 'OpenCV', 'Plotly'],
    metrics: [
      '77% Accuracy · 0.76 Weighted F1',
      '637 Test Images (4 Classes)',
      'Saliency Maps & Grad-CAM XAI',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/diagnostico-oftalmico-cnn',
    imageUrl: '/img/eye.webp',
    category: 'Healthcare AI',
    featured: true,
  },
  {
    id: 'malaria-epidemiological-model',
    title: 'Two-Patch Ross-Macdonald Malaria Metapopulation Model',
    description:
      'Coupled 9-equation compartmental ODE simulator in Python assessing how urban-to-mining migration shapes malaria dynamics in the Colombian Pacific.',
    detailedDescription:
      'Mathematical epidemiological model extending the Ross-Macdonald vector-host formulation across urban and illegal-mining rural (Bajamar) patches with bidirectional human migration parameters (τ, η).',
    problem:
      'Illegal gold mining creates Anopheles vector habitats and drives human mobility between urban centers and rural camps, altering regional malaria transmission dynamics.',
    approach:
      'Formulated a coupled SEIR-style human and SI mosquito ODE system across two patches and solved it numerically over a 650-day horizon in Python using NumPy, SciPy odeint, and Matplotlib.',
    results:
      'Demonstrates sensitivity of endemic prevalence and stability thresholds to asymmetric migration flows between low-exposure urban areas and high-exposure mining zones.',
    techStack: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'ODE Modeling'],
    metrics: [
      'Two-Patch Ross-Macdonald ODE',
      'Python · SciPy odeint',
      '650-Day Migration Simulation',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/malaria-epidemiological-model',
    imageUrl: '/img/malaria.webp',
    category: 'Epidemiological Modeling',
    featured: true,
  },
  {
    id: 'portfolio-gabriel-murillo',
    title: 'AI & Data Engineer Portfolio Platform',
    description:
      'Production Next.js 15 / React 19 / TypeScript portfolio featuring Zod-validated API routes, SEO structured data, and Jest + RTL test coverage.',
    detailedDescription:
      'Full-stack personal engineering site engineered with Next.js App Router, TypeScript strict mode, Tailwind CSS, Framer Motion, Zod API validation, and automated testing.',
    problem:
      'Present verified production AI, GCP data engineering, and open-source biomedical ML work cleanly without bloated static copy or broken links.',
    approach:
      'Built modular typed data layers backing Next.js route handlers (/api/projects, /api/skills, /api/contact, /api/health), Schema.org JSON-LD metadata, and React Testing Library unit coverage.',
    results:
      'Deployed on Vercel with passing type-check, ESLint, Jest suite, and automated sitemap generation.',
    techStack: ['TypeScript', 'Next.js 15', 'React 19', 'Tailwind CSS', 'Zod', 'Jest'],
    metrics: [
      'Next.js 15 · React 19',
      'TypeScript · Zod APIs',
      'Jest + RTL Tested',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/portfolio-gabriel-murillo',
    demoUrl: 'https://portfolio-gabriel-murillo.vercel.app',
    imageUrl: '/img/logo.webp',
    category: 'Web & Systems',
    featured: true,
  },
];

export const getProjectsByCategory = (category?: string) => {
  if (!category || category === 'All') return projects;
  return projects.filter((project) => project.category === category);
};

export const getFeaturedProjects = () => {
  return projects.filter((project) => project.featured);
};

export const getProjectById = (id: string) => {
  return projects.find((project) => project.id === id);
};