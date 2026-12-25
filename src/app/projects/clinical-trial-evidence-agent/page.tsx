import type { Metadata } from 'next';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { Github } from '@/components/icons';
import Header from '@/components/portfolio/Header';
import { Button } from '@/components/ui/button';
import { decisions, limits, next, steps } from '@/data/case-study';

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

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-14 mb-4 text-2xl font-bold md:text-3xl">{children}</h2>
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
      <Header />

      <main id="main" className="mx-auto max-w-3xl px-6 pt-12 pb-20 leading-relaxed">
        <p className="mb-3 text-sm font-medium text-primary">
          Case study · Personal project, December 2026
        </p>
        <h1 className="mb-5 text-4xl leading-tight font-bold md:text-5xl">
          A clinical trial agent that knows what it has not checked
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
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
          className="mt-10 h-auto w-full rounded-lg border"
        />

        <H2>The problem</H2>
        <p className="text-muted-foreground">
          Screening a patient for a trial means reading long eligibility criteria and checking them
          one by one. A language model can summarize a protocol quickly, but it can also invent a
          study or say a patient qualifies when nobody checked. In a clinical setting, a confident
          wrong answer is worse than an incomplete one.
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
          The backend is FastAPI on Cloud Run and the interface is Next.js on Vercel. A separate MCP
          server offers the same trial, article, and patient tools to other AI clients.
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
          All 13 eval cases and more than 50 automated tests pass in GitHub Actions. The evals
          include patients who must be excluded, blocked roles, personal data, prompt injection, and
          requests over budget.
        </p>
        <p className="mt-4 text-muted-foreground">
          The live demo is less tidy. In 9 manual runs on December 22, 2026, 7 returned a
          model-written answer and 2 used the fallback. At least one of those was a timeout. In the
          runs that succeeded, the model step took about 6 to 16 seconds. The fallback kept every
          request answered, but latency is the first thing I would fix.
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
            The demo uses synthetic patients only. It is not medical advice, so please do not enter
            real patient data.
          </p>
          <DemoButtons />
        </div>
      </main>
    </>
  );
}
