# Gabriel Murillo: portfolio

[![CI](https://github.com/GabrielSMurillo/portfolio-gabriel-murillo/actions/workflows/ci.yml/badge.svg)](https://github.com/GabrielSMurillo/portfolio-gabriel-murillo/actions/workflows/ci.yml)

Source of [portfolio-gabriel-murillo.vercel.app](https://portfolio-gabriel-murillo.vercel.app). It has a home page, a case
study of my [clinical trial evidence agent](https://github.com/GabrielSMurillo/clinical-trial-evidence-agent), and a
one-page résumé that prints from the browser.

## How it is built

- **Next.js 16, React 19 and TypeScript.** Every page is static. There is no UI library, and the styles are one CSS file.
- **The demo on the home page replays real runs.** [`scripts/record_agent_runs.py`](scripts/record_agent_runs.py) runs the
  agent's own pipeline on its eval cases and writes [`src/data/agent-runs.json`](src/data/agent-runs.json). The runs use
  synthetic patients and no language model, so they can be repeated.
- **Light and dark themes** follow the system setting, and animation is off for people who ask for reduced motion.

## Run it

Needs Node 22 or later.

```bash
npm ci
npm run dev
```

Set `CONTACT_EMAIL` to show an email address (see [`.env.example`](.env.example)). It is read at build time.

## Tests

```bash
npm run type-check
npm run lint
npm run build
npm run test:e2e
```

The browser tests check every demo scenario, accessibility in both themes with axe, layout from 320 px wide, and that the
résumé fits on one printed page.
