# Gabriel Murillo — AI & Data Engineer Portfolio

[![CI](https://github.com/GabrielSMurillo/portfolio-gabriel-murillo/actions/workflows/ci.yml/badge.svg)](https://github.com/GabrielSMurillo/portfolio-gabriel-murillo/actions/workflows/ci.yml)

Personal engineering portfolio built with **Next.js 16** (App Router), **React 19**, **TypeScript**, and **Tailwind CSS 4**, deployed at [portfolio-gabriel-murillo.vercel.app](https://portfolio-gabriel-murillo.vercel.app).

## Focus

- **Positioning:** AI & Data Engineer (Production Agentic Systems · GCP · HealthTech)
- **Domain:** Google ADK & MCP multi-agent systems, CI-gated Agent Evals, LLM FinOps, permissions/guardrails, and GCP data pipelines (`BigQuery`, `Dataform`, `Cloud Run`, `PostgreSQL`, `Pub/Sub`, `Vertex AI`, `Looker`)
- **Projects Highlighted:** [`clinical-trial-evidence-agent`](https://github.com/GabrielSMurillo/clinical-trial-evidence-agent) ([Live Demo](https://clinical-trial-evidence-agent.vercel.app) — flagship HealthTech multi-agent workbench), [`clinical-fhir-lakehouse`](https://github.com/GabrielSMurillo/clinical-fhir-lakehouse) (synthetic FHIR data, dbt + DuckDB, hybrid search with CI evals), `proyecto-cero-epoc`, `diagnostico-oftalmico-cnn`, `malaria-epidemiological-model`, and `portfolio-gabriel-murillo`

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling & Motion:** Tailwind CSS 4, Motion, Lucide React
- **API & Validation:** Next.js Route Handlers (`/api/contact`, `/api/health`), Zod, Resend
- **Quality & Testing:** ESLint, Prettier, Jest, React Testing Library, Playwright with axe accessibility checks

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
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run type-check` | Check types |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest + React Testing Library suite |
| `npm run test:e2e` | Run the browser tests against the production build |

## Recorded agent runs

The demo on the home page replays `src/data/agent-runs.json`. `scripts/record_agent_runs.py` creates that file by running the real pipeline of `clinical-trial-evidence-agent` on synthetic patients, without a language model. The answer with made-up citations is test input written by hand.

## Assistant

Visitors can ask an assistant about my work. `src/lib/assistant.ts` holds the rules:

- It reads only the data behind the public pages (`src/data`), so new projects and roles reach it on their own.
- The model must cite the facts it used. An answer is dropped if it cites nothing, cites an unknown fact, or contains a number that no fact contains. This does not prove that every sentence is right.
- Each visitor gets 8 questions a minute per server instance. Questions are not logged.

It uses the Gemini API and stays hidden until `GEMINI_API_KEY` is set. Use a key from a project without billing, so heavy use ends in an error message and not in a bill.

`npm run eval:assistant -- http://localhost:3000` asks a running site real questions, including salary, visa and prompt-injection ones, and grades the replies with patterns. Read the answers too: patterns miss subtle mistakes. It needs a key, so it does not run in CI.

## Contact form

Set `RESEND_API_KEY` and `CONTACT_EMAIL` in the hosting settings. If either is missing or the email service fails, the form says the message was not sent.

## Contact

**Gabriel Santiago Murillo Barragán** · AI & Data Engineer  
- Portfolio: [portfolio-gabriel-murillo.vercel.app](https://portfolio-gabriel-murillo.vercel.app)
- LinkedIn: [linkedin.com/in/gabriel-santiago-murillo01](https://www.linkedin.com/in/gabriel-santiago-murillo01/)
- GitHub: [github.com/GabrielSMurillo](https://github.com/GabrielSMurillo)
- Email: [santiagomurillob@gmail.com](mailto:santiagomurillob@gmail.com)