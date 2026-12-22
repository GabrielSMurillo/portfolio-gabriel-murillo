import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Github, Mail } from 'lucide-react';
import { ThemeSync } from '@/components/ThemeSync';
import { Button } from '@/components/ui/button';
import { SOCIAL_LINKS } from '@/utils/constants';

const PATH = '/projects/clinical-trial-evidence-agent';
const DEMO_URL = 'https://clinical-trial-evidence-agent.vercel.app';
const REPO_URL = 'https://github.com/GabrielSMurillo/clinical-trial-evidence-agent';
const TITLE = 'Case Study: Clinical Trial Evidence Agent';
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
    images: [{ url: '/img/clinical-agent.webp', width: 1200, height: 675, alt: 'Clinical trial agent workbench' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/img/clinical-agent.webp'],
  },
};

const steps = [
  ['Guardrails', 'Check the role, then block personal data and prompt injection before any tool runs.'],
  ['Budget', 'Pick a Gemini model and reserve the estimated cost. Reject the request if it exceeds the cap.'],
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
    title: 'A live trial is never called "eligible"',
    body: 'Real protocols list many criteria the rules cannot read. For live trials, the best possible verdict is "potential match", and the interface says how many criteria still need review.',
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

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-4 mt-14 text-2xl font-bold md:text-3xl">{children}</h2>
);

const DemoButtons = () => (
  <div className="flex flex-wrap gap-3">
    <Button asChild>
      <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
        Try the Live Demo
        <ExternalLink className="ml-2 h-4 w-4" />
      </a>
    </Button>
    <Button variant="outline" asChild>
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
        <Github className="mr-2 h-4 w-4" />
        Read the Code
      </a>
    </Button>
  </div>
);

export default function ClinicalTrialCaseStudy() {
  return (
    <>
      <ThemeSync />
      <header className="border-b">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            Gabriel Murillo
          </Link>
          <a href={SOCIAL_LINKS.email} className="flex items-center gap-2 text-sm font-medium hover:text-primary">
            <Mail className="h-4 w-4" />
            Email me
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-20 pt-12 leading-relaxed">
        <p className="mb-3 text-sm font-medium text-primary">Case study · Personal project, December 2026</p>
        <h1 className="mb-5 text-4xl font-bold leading-tight md:text-5xl">
          A clinical trial agent that knows what it has not checked
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          It matches a synthetic patient to recruiting clinical trials and summarizes the related PubMed evidence. I
          designed it around one question: what should happen when the model is wrong, slow, or too expensive?
        </p>
        <DemoButtons />

        <Image
          src="/img/clinical-agent.webp"
          alt="Workbench showing trial matches, cited evidence, and the agent trace for a synthetic patient"
          width={1200}
          height={675}
          priority
          sizes="(max-width: 768px) 100vw, 720px"
          className="mt-10 h-auto w-full rounded-lg border"
        />

        <H2>The problem</H2>
        <p className="text-muted-foreground">
          Screening a patient for a trial means reading long eligibility criteria and checking them one by one. A
          language model can summarize a protocol quickly, but it can also invent a study or say a patient qualifies
          when nobody checked. In a clinical setting, a confident wrong answer is worse than an incomplete one.
        </p>

        <H2>How a request works</H2>
        <ol className="space-y-4">
          {steps.map(([name, text], i) => (
            <li key={name} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {i + 1}
              </span>
              <p className="text-muted-foreground">
                <strong className="text-foreground">{name}.</strong> {text}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-muted-foreground">
          The backend is FastAPI on Cloud Run and the interface is Next.js on Vercel. A separate MCP server offers the
          same trial, article, and patient tools to other AI clients.
        </p>

        <H2>Decisions and what they cost</H2>
        <div className="space-y-8">
          {decisions.map((d) => (
            <section key={d.title}>
              <h3 className="mb-2 text-lg font-semibold">{d.title}</h3>
              <p className="text-muted-foreground">{d.body}</p>
              <p className="mt-2 text-muted-foreground">
                <strong className="text-foreground">Trade-off:</strong> {d.cost}
              </p>
            </section>
          ))}
        </div>

        <H2>What the tests show</H2>
        <p className="text-muted-foreground">
          All 13 eval cases and more than 50 automated tests pass in GitHub Actions. The evals include patients who must
          be excluded, blocked roles, personal data, prompt injection, and requests over budget.
        </p>
        <p className="mt-4 text-muted-foreground">
          The live demo is less tidy. In 9 manual runs on December 22, 2026, 7 returned a model-written answer and 2 used
          the fallback. At least one of those was a timeout. In the runs that succeeded, the model step took
          about 6 to 16 seconds. The fallback kept every request answered, but latency is the first thing I would fix.
        </p>

        <H2>Known limits</H2>
        <ul className="list-disc space-y-3 pl-5 text-muted-foreground">
          {limits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>

        <H2>What I would do next</H2>
        <ul className="list-disc space-y-3 pl-5 text-muted-foreground">
          {next.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>

        <div className="mt-14 border-t pt-8">
          <p className="mb-5 text-muted-foreground">
            The demo uses synthetic patients only. It is not medical advice, so please do not enter real patient data.
          </p>
          <DemoButtons />
        </div>
      </main>
    </>
  );
}
