export type Job = {
  title: string;
  org: string;
  dates: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    title: 'Data and AI Engineer',
    org: 'Technology and analytics company (name shared in interviews)',
    dates: 'Feb 2026 to present',
    points: [
      'Co-develop an internal multi-agent platform (Google ADK, with Claude and Gemini on Vertex AI) that IT and business teams use for support, knowledge search and data questions.',
      'Built its SQL agent for BigQuery: it finds the right tables with embeddings and pgvector, uses a semantic layer, and validates every query before it runs.',
      'Write evals from real production failures, because a change that passes on mocked data can still fail on live data.',
      'Attacked the data agent with adversarial prompts, then built the guardrail that keeps personal data out of its answers.',
      'Shipped an internal support console (React, TypeScript, FastAPI, PostgreSQL, Cloud Run) with role-based access and CI/CD.',
      'Co-built event-driven pipelines (Python, Cloud Run, Pub/Sub) that load client files from email and SFTP into BigQuery.',
    ],
  },
  {
    title: 'Regional Data Analytics and Workforce Lead',
    org: 'Same company',
    dates: 'Oct 2025 to Feb 2026',
    points: [
      'Led a team of three across Colombia and Costa Rica.',
      'Built the client executive dashboard in Looker and automated daily reporting in Python.',
    ],
  },
  {
    title: 'Data and AI Consultant',
    org: 'Freelance',
    dates: 'Mar 2025 to Feb 2026',
    points: [
      'Built a RAG application (LangChain, Supabase) that reviews legal documents, and a FastAPI application for clinical data.',
    ],
  },
  {
    title: 'Adjunct Lecturer',
    org: 'FESNA (La Nueva América)',
    dates: 'Sep 2024 to Mar 2025',
    points: ['Taught Python, SQL and data analysis to more than 100 students and professionals.'],
  },
  {
    title: 'Operations Supervisor',
    org: 'Teleperformance',
    dates: 'Jun 2022 to Sep 2023',
    points: [
      'Started as a customer service representative and was promoted in January 2023 to lead a team of agents against client targets.',
    ],
  },
];

export const education = [
  {
    title: 'Biomedical Engineering, B.Sc.',
    org: 'Universidad de los Andes',
    dates: '2017 to 2022',
  },
  {
    title: 'Medicine, three years completed',
    org: 'Universidad Nacional de Colombia',
    dates: '2022 to 2025',
  },
];

export const certifications =
  'DataCamp AI Engineer for Developers Associate and Data Engineer Associate (2026), GitHub Foundations (2026)';
