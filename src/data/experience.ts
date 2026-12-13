import type { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'production-ai-data',
    title: 'Data & AI Engineer (Production)',
    company: 'Tech & Analytics Company',
    location: 'Remote (US Time Zone)',
    startDate: '2026',
    endDate: 'Present',
    current: true,
    type: 'work',
    description: [
      'Architect production multi-agent workflows with Google ADK and Model Context Protocol (MCP) across Gemini and Claude models',
      'Implement CI-gated Agent Evals in GitHub Actions to validate tool-use reliability and prevent regressions before deployment',
      'Design LLM FinOps controls with dynamic model routing, token telemetry, and budget caps alongside role-based permissions and guardrails',
      'Build and operate cloud data pipelines and services on GCP across BigQuery, Dataform, Cloud Run, PostgreSQL, Pub/Sub, Vertex AI, and Looker',
    ],
    technologies: [
      'Google ADK',
      'MCP',
      'Python',
      'FastAPI',
      'BigQuery',
      'Dataform',
      'Cloud Run',
      'PostgreSQL',
      'Pub/Sub',
      'Vertex AI',
      'Looker',
      'Agent Evals',
      'LLM FinOps',
    ],
  },
  {
    id: 'fesna',
    title: 'Technical Instructor',
    company: 'FESNA',
    location: 'Bogotá, Colombia',
    startDate: 'Sep 2024',
    endDate: 'Mar 2025',
    type: 'work',
    description: [
      'Taught Python, SQL, and applied data analysis to 100+ students and professionals',
      'Designed hands-on curricula and practical workshops focused on reproducible analytical workflows',
      'Mentored learners on debugging, structured problem-solving, and technical portfolio projects',
    ],
    technologies: ['Python', 'SQL', 'Pandas', 'Data Analysis', 'Curriculum Design'],
  },
  {
    id: 'teleperformance',
    title: 'Analytics & Operations Supervisor',
    company: 'Teleperformance',
    location: 'Bogotá, Colombia',
    startDate: 'Jun 2022',
    endDate: 'Sep 2023',
    type: 'work',
    description: [
      'Supervised operations teams using quantitative KPI tracking and structured SLA monitoring',
      'Built automated operational reporting workflows to surface bottlenecks and service quality trends',
      'Guided team coaching and day-to-day execution through clear analytical metrics',
    ],
    technologies: ['Operational Analytics', 'KPI Tracking', 'Automated Reporting', 'Operations Leadership'],
  },
  {
    id: 'universidad',
    title: 'B.Sc. Biomedical Engineering (+ 3 Years of Medical School)',
    company: 'Universidad de los Andes',
    location: 'Bogotá, Colombia',
    startDate: 'Academic Background',
    type: 'education',
    description: [
      'Graduated in Biomedical Engineering alongside 3 years of Medical School coursework',
      'Focused on biomedical signal processing, medical imaging, statistical modeling, and clinical systems',
      'Developed applied ML and ODE modeling projects across respiratory audio, retinal fundus images, and malaria epidemiology',
    ],
    technologies: [
      'Biomedical Engineering',
      'Medical Foundations (3 yrs)',
      'Signal Processing',
      'Medical Imaging',
      'Applied ML',
    ],
  },
];

export const getWorkExperience = () => {
  return experiences.filter((exp) => exp.type === 'work');
};

export const getEducation = () => {
  return experiences.filter((exp) => exp.type === 'education');
};

export const getExperienceById = (id: string) => {
  return experiences.find((exp) => exp.id === id);
};