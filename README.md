# Gabriel Murillo — AI & Data Engineer Portfolio

[![CI](https://github.com/GabrielSMurillo/portfolio-gabriel-murillo/actions/workflows/ci.yml/badge.svg)](https://github.com/GabrielSMurillo/portfolio-gabriel-murillo/actions/workflows/ci.yml)

Personal engineering portfolio built with **Next.js 15** (App Router), **React 19**, **TypeScript**, and **Tailwind CSS**, deployed at [portfolio-gabriel-murillo.vercel.app](https://portfolio-gabriel-murillo.vercel.app).

## Focus

- **Positioning:** AI & Data Engineer (Production Agentic Systems · GCP · HealthTech)
- **Domain:** Google ADK & MCP multi-agent systems, CI-gated Agent Evals, LLM FinOps, permissions/guardrails, and GCP data pipelines (`BigQuery`, `Dataform`, `Cloud Run`, `PostgreSQL`, `Pub/Sub`, `Vertex AI`, `Looker`)
- **Projects Highlighted:** [`clinical-trial-evidence-agent`](https://github.com/GabrielSMurillo/clinical-trial-evidence-agent) ([Live Demo](https://clinical-trial-evidence-agent.vercel.app) — flagship HealthTech multi-agent workbench), [`clinical-fhir-lakehouse`](https://github.com/GabrielSMurillo/clinical-fhir-lakehouse) (synthetic FHIR data, dbt + DuckDB, hybrid search with CI evals), `proyecto-cero-epoc`, `diagnostico-oftalmico-cnn`, `malaria-epidemiological-model`, and `portfolio-gabriel-murillo`

## Tech Stack

- **Framework:** Next.js 15, React 19, TypeScript
- **Styling & Motion:** Tailwind CSS, Radix UI, Framer Motion, Lucide React
- **API & Validation:** Next.js Route Handlers (`/api/projects`, `/api/skills`, `/api/contact`, `/api/health`), Zod, Resend
- **Quality & Testing:** ESLint, Prettier, Jest, React Testing Library, Playwright E2E, `next-sitemap`

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/GabrielSMurillo/portfolio-gabriel-murillo.git
cd portfolio-gabriel-murillo

# 2. Install dependencies
npm install

# 3. Configure optional environment variables
cp .env.example .env.local

# 4. Run development server
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Build production bundle and regenerate `public/sitemap.xml` |
| `npm run start` | Start production server |
| `npm run type-check` | Run `tsc --noEmit` |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest + React Testing Library suite |
| `npm run test:e2e` | Run Playwright E2E smoke tests against production build |

## Contact

**Gabriel Santiago Murillo Barragán** · AI & Data Engineer  
- Portfolio: [portfolio-gabriel-murillo.vercel.app](https://portfolio-gabriel-murillo.vercel.app)
- LinkedIn: [linkedin.com/in/gabriel-santiago-murillo01](https://www.linkedin.com/in/gabriel-santiago-murillo01/)
- GitHub: [github.com/GabrielSMurillo](https://github.com/GabrielSMurillo)
- Email: [santiagomurillob@gmail.com](mailto:santiagomurillob@gmail.com)