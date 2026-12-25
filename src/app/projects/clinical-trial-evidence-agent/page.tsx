import type { Metadata } from 'next';
import Image from 'next/image';
import { flagship } from '@/data/site';

const PATH = flagship.caseStudy;
const TITLE = 'Case study: clinical trial evidence agent';
const DESCRIPTION =
  'How I built a clinical trial agent where rules decide, the model explains, and unsupported citations are discarded. Includes trade-offs and known limits.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: 'article',
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/img/clinical-agent.webp',
        width: 1200,
        height: 675,
        alt: 'Clinical trial agent workbench',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/img/clinical-agent.webp'],
  },
};

const steps = [
  [
    'Guardrails',
    'Check the role, then block personal data and prompt injection before any tool runs.',
  ],
  [
    'Budget',
    'Pick a Gemini model and reserve the estimated cost. Reject the request if it exceeds the cap.',
  ],
  ['Retrieval', 'Fetch recruiting studies from ClinicalTrials.gov and abstracts from PubMed.'],
  ['Rules', 'Check age, condition, kidney function, and performance status in plain Python.'],
  ['Agents', 'Two Google ADK agents explain the verdicts and summarize the evidence.'],
  ['Citation check', 'Discard the answer if it cites a trial or article that was not retrieved.'],
];

const decisions = [
  {
    title: 'Rules decide, the model explains',
    body: 'Eligibility is computed by a rule engine, and the agents are told never to change a verdict. The verdict shown for each trial comes from the rules, so it is repeatable and testable.',
    cost: 'The rules cover only a few structured criteria. Most of a real protocol is free text.',
  },
  {
    title: 'A live trial is never called “eligible”',
    body: 'Real protocols list many criteria the rules cannot read. For live trials, the best possible verdict is “potential match”, and the interface says how many criteria still need review.',
    cost: 'The answer is less impressive, but it does not claim something the system did not check.',
  },
  {
    title: 'Unsupported citations discard the whole answer',
    body: 'Every trial and article ID in the final text is compared with what was retrieved. One unknown ID is enough to replace the answer with a summary built without the model.',
    cost: 'This proves that a source was retrieved, not that it supports the sentence next to it.',
  },
  {
    title: 'Every request has a cost limit and a deadline',
    body: 'The router reserves an estimate, then settles it with the tokens Gemini reports. Each run is limited to 4 model calls and 26 seconds, just under the 30-second limit of the web proxy.',
    cost: 'A slow model response ends in the fallback summary instead of a late answer.',
  },
];

const limits = [
  'The CI evals run without a model key, so they test guardrails, rules, routing, and fallbacks. They do not grade the text Gemini writes.',
  'The eval set is small: 13 cases, and only one covers citation grounding.',
  'The role is chosen in the demo and is not tied to a login. A real deployment needs authentication.',
  'Personal data and prompt injection are detected with patterns. They catch known formats, not every case.',
  'The daily budget is kept in memory, so it resets when the service restarts.',
];

const next = [
  'Add a scheduled eval that runs the live model and grades whether each citation supports its claim.',
  'Reduce model latency so fewer requests reach the deadline.',
  'Move the budget to a shared store and add authentication.',
];

const DemoButtons = () => (
  <div className="actions">
    <a className="button primary" href={flagship.demo}>
      Try the live demo
    </a>
    <a className="button" href={flagship.repo}>
      Read the code
    </a>
  </div>
);

export default function ClinicalTrialCaseStudy() {
  return (
    <article className="case wrap">
      <p className="meta">Personal project, December 2026</p>
      <h1>A clinical trial agent that knows what it has not checked</h1>
      <p className="lead">
        It matches a synthetic patient to recruiting clinical trials and summarizes the related
        PubMed evidence. I designed it around one question: what should happen when the model is
        wrong, slow, or too expensive?
      </p>
      <DemoButtons />

      <Image
        src="/img/clinical-agent.webp"
        alt="Workbench showing trial matches, cited evidence, and the agent trace for a synthetic patient"
        width={1200}
        height={675}
        preload
        sizes="(max-width: 768px) 100vw, 720px"
        className="shot"
      />

      <h2>The problem</h2>
      <p>
        Screening a patient for a trial means reading long eligibility criteria and checking them
        one by one. A language model can summarize a protocol quickly, but it can also invent a
        study or say a patient qualifies when nobody checked. In a clinical setting, a confident
        wrong answer is worse than an incomplete one.
      </p>

      <h2>How a request works</h2>
      <ol className="steps">
        {steps.map(([name, text]) => (
          <li key={name}>
            <p>
              <strong>{name}.</strong> {text}
            </p>
          </li>
        ))}
      </ol>
      <p>
        The backend is FastAPI on Cloud Run and the interface is Next.js on Vercel. A separate MCP
        server offers the same trial, article, and patient tools to other AI clients.
      </p>

      <h2>Decisions and what they cost</h2>
      <div>
        {decisions.map((d) => (
          <section key={d.title}>
            <h3>{d.title}</h3>
            <p>{d.body}</p>
            <p>
              <strong>Trade-off:</strong> {d.cost}
            </p>
          </section>
        ))}
      </div>

      <h2>What the tests show</h2>
      <p>
        All 13 eval cases and more than 50 automated tests pass in GitHub Actions. The evals include
        patients who must be excluded, blocked roles, personal data, prompt injection, and requests
        over budget.
      </p>
      <p>
        The live demo is less tidy. In 9 manual runs on December 22, 2026, 7 returned a
        model-written answer and 2 used the fallback. At least one of those was a timeout. In the
        runs that succeeded, the model step took about 6 to 16 seconds. The fallback kept every
        request answered, but latency is the first thing I would fix.
      </p>

      <h2>Known limits</h2>
      <ul>
        {limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>

      <h2>What I would do next</h2>
      <ul>
        {next.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>

      <div>
        <p>
          The demo uses synthetic patients only. It is not medical advice, so please do not enter
          real patient data.
        </p>
        <DemoButtons />
      </div>
    </article>
  );
}
