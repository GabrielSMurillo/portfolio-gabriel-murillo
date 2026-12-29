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
    id: 'client-file-onboarding',
    title: 'Client File Onboarding',
    description:
      'Every client sends the same data in a different shape. This demo maps each file to one format, asks a person only about unclear columns, and loads it once or not at all.',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Pub/Sub', 'Cloud Run', 'Terraform'],
    metrics: [
      '60 of 86 test columns mapped without review, none wrong',
      'Repeated messages never load a file twice',
      'Failed files are set aside and replayed in one click',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/client-file-onboarding',
    demoUrl: 'https://client-file-onboarding-73e3x5mexq-uc.a.run.app',
    imageUrl: '/img/client-file-onboarding.webp',
    category: 'Data Engineering',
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
    id: 'agent-release-check',
    title: 'Agent Release Check',
    description:
      'An AI phone agent can say "you are booked" when nothing was saved. This demo tests a clinic agent against the clinic records and stops a change that breaks a call.',
    techStack: ['TypeScript', 'React 19', 'Vite', 'Playwright', 'GitHub Actions'],
    metrics: [
      'Records showed 10 of 10 planted mistakes',
      'Reading the conversation found 4 of 10',
      '12 test calls with invented patients',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/agent-release-check',
    demoUrl: 'https://gabrielsmurillo.github.io/agent-release-check/',
    caseStudyUrl: '/projects/agent-release-check',
    imageUrl: '/img/agent-release-check.webp',
    category: 'Agentic AI',
  },
  {
    id: 'phi-screen-guard',
    title: 'PHI Screen Guard',
    description:
      'AI agents that use a computer send screenshots to the cloud. This vision model finds patient details in a clinic screen and masks them on the device first. Trained and tested on invented screens only.',
    techStack: ['Python', 'PyTorch', 'Hugging Face', 'ONNX Runtime', 'FastAPI', 'Playwright'],
    metrics: [
      'A detail stayed readable on 3% of 400 screens with new layouts',
      'On the first 100, OCR + Presidio missed one on 59%, this model on 2%',
      'The demo runs in the browser and uploads nothing',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/phi-screen-guard',
    demoUrl: 'https://gabrielsmurillo.github.io/phi-screen-guard/',
    imageUrl: '/img/phi-screen-guard.webp',
    category: 'Healthcare AI',
  },
  {
    id: 'clinic-call-check',
    title: 'Clinic Call Check',
    description:
      'A phone agent can sound right and still save the wrong drug. This test calls a Spanish-speaking clinic agent with real audio and compares six ways to check the data before saving it. The clinic, the patient and the voices are invented.',
    techStack: ['Python', 'LiveKit', 'Whisper', 'Ollama', 'PostgreSQL', 'OpenTelemetry'],
    metrics: [
      'The best repair raised correct visits from 17 to 64 of 80',
      'Reading the data back still saved a wrong drug name in 48 of 80',
      '480 simulated calls, 72 of them to listen to in the demo',
    ],
    githubUrl: 'https://github.com/GabrielSMurillo/clinic-call-check',
    demoUrl: 'https://gabrielsmurillo.github.io/clinic-call-check/',
    imageUrl: '/img/clinic-call-check.webp',
    category: 'Agentic AI',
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
    imageUrl: '/img/logo.svg',
    category: 'Web & Systems',
  },
];
