import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { CallReview } from '@/components/CallReview';
import { Found } from '@/components/Found';
import { Github } from '@/components/icons';
import Header from '@/components/portfolio/Header';
import { Button } from '@/components/ui/button';
import { decisions, limits, mistakes, next, steps } from '@/data/release-check';

const PATH = '/projects/agent-release-check';
const DEMO_URL = 'https://gabrielsmurillo.github.io/agent-release-check/';
const REPO_URL = 'https://github.com/GabrielSMurillo/agent-release-check';
const TITLE = 'Case Study: Agent Release Check';
const DESCRIPTION =
  'I planted 10 mistakes in a clinic’s phone agent. Reading the conversation found 4, and checking the records found all 10. Includes trade-offs and known limits.';
const IMAGE = '/img/agent-release-check.webp';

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
        url: IMAGE,
        width: 960,
        height: 540,
        alt: 'A call where the agent confirmed a visit that was never saved',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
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

export default function ReleaseCheckCaseStudy() {
  return (
    <>
      <Header />

      <main id="main" className="mx-auto max-w-3xl px-6 pt-12 pb-20 leading-relaxed">
        <p className="mb-3 text-sm font-medium text-primary">
          Case study · Personal project, December 2026
        </p>
        <h1 className="mb-5 text-4xl leading-tight font-bold md:text-5xl">
          The agent said “you are booked.” Was it true?
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          An AI phone agent can sound right and still do the wrong thing. I built a release check
          that tests a clinic’s agent against the clinic’s records, and stops a change that breaks a
          call.
        </p>
        <DemoButtons />

        <H2>Judge three calls yourself</H2>
        <p className="mb-6 text-muted-foreground">
          Decide from the conversation alone, as someone reviewing transcripts would. Then see what
          the agent did. The clinic and the callers are invented.
        </p>
        <CallReview />

        <H2>Reading found 4 of 10 mistakes. The records showed all 10.</H2>
        <p className="mb-6 text-muted-foreground">
          I planted 10 mistakes in the agent, one at a time, and ran both checks on the same 12
          calls. The six that reading missed have something in common: the agent says the right
          words, and the clinic’s records are wrong.
        </p>
        <table className="w-full text-left text-sm sm:text-base">
          <caption className="sr-only">Ten planted mistakes and which check found them</caption>
          <thead>
            <tr className="border-b">
              <th scope="col" className="py-3 pr-3 font-semibold">
                Planted mistake
              </th>
              <th scope="col" className="py-3 pr-3 font-semibold">
                Conversation
              </th>
              <th scope="col" className="py-3 font-semibold">
                Records
              </th>
            </tr>
          </thead>
          <tbody>
            {mistakes.map(({ mistake, conversation }) => (
              <tr key={mistake} className="border-b align-top">
                <th scope="row" className="py-3 pr-3 font-normal">
                  {mistake}
                </th>
                <td className="py-3 pr-3">
                  <Found yes={conversation} />
                </td>
                <td className="py-3">
                  <Found yes />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted-foreground">
          I wrote the calls, the agent and the checks. These numbers show how the method works. They
          do not predict results on another agent.
        </p>

        <H2>How the check works</H2>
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
          It is written in TypeScript. The browser demo, the terminal command and GitHub Actions all
          run the same code.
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
          <h2 className="mb-3 text-2xl font-bold">Do you have an agent to check?</h2>
          <p className="mb-5 text-muted-foreground">
            I offer a three-week sprint that finds where an agent fails, fixes the worst problems
            and adds a check like this one to your releases.
          </p>
          <Button asChild>
            <Link href="/sprint">
              See the sprint
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </main>
    </>
  );
}
