export const site = {
  url: 'https://portfolio-gabriel-murillo.vercel.app',
  name: 'Gabriel Murillo',
  fullName: 'Gabriel Santiago Murillo Barragán',
  role: 'AI & Data Engineer',
  description:
    'AI and data engineer who builds LLM agents, the evals and guardrails that keep them reliable, and the Google Cloud pipelines behind them.',
  linkedin: 'https://www.linkedin.com/in/gabriel-santiago-murillo01/',
  github: 'https://github.com/GabrielSMurillo',
} as const;

/** Set by the site owner in the hosting settings. Read when the site is built. */
export const contactEmail = process.env.CONTACT_EMAIL;

export const flagship = {
  caseStudy: '/projects/clinical-trial-evidence-agent',
  demo: 'https://clinical-trial-evidence-agent.vercel.app',
  repo: 'https://github.com/GabrielSMurillo/clinical-trial-evidence-agent',
} as const;

export const lakehouse = {
  repo: 'https://github.com/GabrielSMurillo/clinical-fhir-lakehouse',
  // recall@5 from evals/results.json in that repository
  recall: [
    { group: 'Exact clinical terms', keyword: 1, meaning: 0.821, both: 1 },
    { group: 'Everyday wording', keyword: 0.321, meaning: 0.685, both: 0.627 },
    { group: 'A mix of the two', keyword: 0.667, meaning: 0.692, both: 0.642 },
    { group: 'All 40 questions', keyword: 0.645, meaning: 0.735, both: 0.761 },
  ],
} as const;

export const earlierWork = [
  {
    title: 'Lung sound classifier',
    body: 'Compared three models on respiratory recordings and served the best one through an API. It reached a weighted F1 of 0.91, but found only 66% of the healthy and pneumonia recordings.',
    stack: 'PyTorch, librosa, FastAPI, Docker',
    repo: 'https://github.com/GabrielSMurillo/proyecto-cero-epoc',
  },
  {
    title: 'Retinal disease classifier',
    body: 'Sorts eye photographs into cataract, diabetic retinopathy, glaucoma or normal, with heatmaps of the areas the model used. 77% accuracy on 637 test images.',
    stack: 'TensorFlow, EfficientNetB0, Grad-CAM',
    repo: 'https://github.com/GabrielSMurillo/diagnostico-oftalmico-cnn',
  },
  {
    title: 'Malaria transmission model',
    body: 'Simulates how travel between a city and an illegal mining area changes malaria in the Colombian Pacific, using nine coupled equations over 650 days.',
    stack: 'Python, SciPy, NumPy',
    repo: 'https://github.com/GabrielSMurillo/malaria-epidemiological-model',
  },
] as const;

export const skills = [
  {
    name: 'AI and agents',
    items:
      'Google ADK, MCP, Claude, Gemini, RAG, embeddings, pgvector, LLM evals, guardrails, OpenTelemetry, Langfuse',
  },
  {
    name: 'Data and cloud',
    items: 'SQL, BigQuery, Dataform, dbt, PostgreSQL, Looker, Cloud Run, Pub/Sub, Vertex AI',
  },
  {
    name: 'Software',
    items: 'Python, TypeScript, FastAPI, React, Next.js, Docker, GitHub Actions, pytest',
  },
] as const;
