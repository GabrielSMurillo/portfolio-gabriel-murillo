import type { ProfileHighlight, SkillBlock } from '@/types';

export const skillBlocks: SkillBlock[] = [
  {
    id: 'ai-agents',
    title: 'AI & Agentic Systems',
    subtitle: 'Production agent orchestration, reliability evals, cost governance, and safety boundaries',
    badge: 'Production',
    color: 'from-violet-500 to-indigo-600',
    skills: [
      'Google ADK',
      'MCP (Model Context Protocol)',
      'Gemini',
      'Claude',
      'RAG & pgvector',
      'Agent Evals (CI)',
      'LLM FinOps',
      'Model Routing & Cost Caps',
      'Permissions & Guardrails',
      'OpenTelemetry & Langfuse',
    ],
  },
  {
    id: 'data-cloud',
    title: 'Data & Cloud (GCP)',
    subtitle: 'Analytical warehousing, transformation pipelines, serverless serving, and BI observability',
    badge: 'GCP Core',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      'BigQuery',
      'Dataform',
      'Cloud Run',
      'PostgreSQL',
      'Pub/Sub',
      'Vertex AI',
      'Looker',
      'SQL',
    ],
  },
  {
    id: 'software-api',
    title: 'Software & API Engineering',
    subtitle: 'Typed services, full-stack interfaces, containerization, and CI automation',
    badge: 'Full-Stack',
    color: 'from-emerald-500 to-teal-600',
    skills: [
      'Python',
      'TypeScript',
      'FastAPI',
      'Next.js',
      'React',
      'Docker',
      'GitHub Actions',
      'REST APIs & Zod',
    ],
  },
  {
    id: 'ml-clinical',
    title: 'Applied ML & Clinical Domain',
    subtitle: 'Medical imaging, respiratory audio, epidemiological modeling, and clinical foundations',
    badge: 'HealthTech',
    color: 'from-rose-500 to-orange-500',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Computer Vision',
      'Audio Signal Processing',
      'Explainable AI (Grad-CAM / Saliency)',
      'ODE Modeling (SciPy)',
      'Biomedical Engineering',
      'Medical Foundations (3 yrs)',
    ],
  },
];

export const profileHighlights: ProfileHighlight[] = [
  {
    value: 'ADK · MCP',
    label: 'Production Agent Systems',
    detail: 'CI Evals, LLM FinOps & Guardrails',
  },
  {
    value: 'GCP Stack',
    label: 'Cloud Data Engineering',
    detail: 'BigQuery · Dataform · Cloud Run · Pub/Sub',
  },
  {
    value: '100+ Students',
    label: 'Technical Teaching',
    detail: 'FESNA Python & Data Lecturer',
  },
  {
    value: 'UTC-5 · C1',
    label: 'US Remote Overlap',
    detail: 'Bogotá, Colombia · English C1',
  },
];

export const getSkillsByCategory = (categoryId: SkillBlock['id']) => {
  return skillBlocks.find((block) => block.id === categoryId)?.skills || [];
};

export const getAllSkills = () => {
  return skillBlocks.flatMap((block) => block.skills);
};