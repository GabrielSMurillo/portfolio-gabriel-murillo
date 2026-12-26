import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { SpaceBackground } from '@/components/animations/SpaceBackground';
import { ContactForm } from '@/components/ContactForm';
import Header from '@/components/portfolio/Header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { sampleFailures, sprint } from '@/data/sprint';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/utils/constants';

const TITLE = sprint.name;
const DESCRIPTION =
  'A fixed-price, three-week sprint for teams with an AI agent: find where it fails, fix the three worst problems, and add tests that run before each release.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/sprint' },
  openGraph: { url: '/sprint', title: TITLE, description: DESCRIPTION },
};

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">{children}</h2>
);

const linkClass = 'text-primary underline underline-offset-4 hover:no-underline';

function Found({ yes }: { yes: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium ${
        yes ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
      }`}
    >
      {yes ? (
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <X className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {yes ? 'Found' : 'Missed'}
    </span>
  );
}

export default function SprintPage() {
  return (
    <>
      <Header />
      <main id="main" className="overflow-x-clip">
        <section className="relative bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
          <SpaceBackground />
          <div className="relative z-10 mx-auto max-w-4xl px-6 pt-12 pb-14 md:pt-20">
            <p className="mb-3 font-medium text-emerald-400">{sprint.name}</p>
            <h1 className="mb-5 text-4xl leading-tight font-bold tracking-tight text-balance md:text-6xl">
              Your AI agent works in the demo. Will it hold up with real users?
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-slate-300">{sprint.promise}</p>
            <Button size="lg" variant="glow" asChild>
              <a href="#start">
                Ask for a free call
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <dl className="mt-10 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
              {sprint.terms.map(([value, note]) => (
                <div key={value} className="flex flex-col-reverse justify-end">
                  <dt className="text-sm text-slate-300">{note}</dt>
                  <dd className="text-2xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="mx-auto max-w-4xl space-y-16 px-6 py-16">
          <section>
            <H2>What you get</H2>
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {sprint.deliverables.map(([name, text]) => (
                <li key={name} className="border-t pt-4">
                  <h3 className="mb-1 font-semibold">{name}</h3>
                  <p className="text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <H2>The failures a transcript hides</H2>
            <p className="mb-6 text-muted-foreground">
              An agent can sound right and still do the wrong thing. In my demo of a clinic’s phone
              agent, I planted 10 mistakes. Reading the conversation found 4. Checking the clinic’s
              records found all 10. These are four of them.
            </p>
            <table className="w-full text-left text-sm sm:text-base">
              <caption className="sr-only">
                Four planted mistakes and which check found them
              </caption>
              <thead>
                <tr className="border-b">
                  <th scope="col" className="py-3 pr-3 font-semibold">
                    What the agent does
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
                {sampleFailures.map(({ failure, conversation }) => (
                  <tr key={failure} className="border-b align-top">
                    <th scope="row" className="py-3 pr-3 font-normal">
                      {failure}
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
              The clinic and its patients are invented, and I wrote both the mistakes and the
              checks. This shows the method, not a result to expect on your agent.{' '}
              <a
                href="https://gabrielsmurillo.github.io/agent-release-check/"
                className={linkClass}
              >
                Try the demo
              </a>
            </p>
          </section>

          <section>
            <H2>How it runs</H2>
            <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6">
              {sprint.weeks.map(([name, text], i) => (
                <li key={name} className="border-t-2 border-blue-600 pt-4">
                  <p className="text-sm font-medium text-primary">Week {i + 1}</p>
                  <h3 className="mb-1 text-xl font-semibold">{name}</h3>
                  <p className="text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-muted-foreground">
              {sprint.updates} <strong className="text-foreground">{sprint.guarantee}</strong>
            </p>
          </section>

          <section className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="mb-3 text-xl font-bold">What I need from you</h2>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                {sprint.needs.map((need) => (
                  <li key={need}>{need}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-xl font-bold">Not included</h2>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                {sprint.excluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <H2>See how I work</H2>
            <p className="text-muted-foreground">
              My{' '}
              <Link href="/projects/clinical-trial-evidence-agent" className={linkClass}>
                clinical trial agent
              </Link>{' '}
              is live. It discards answers that cite sources it did not retrieve, blocks requests
              that contain personal data, and enforces a cost limit. The case study also lists what
              its tests do not prove.
            </p>
          </section>

          <section id="start" className="scroll-mt-24">
            <H2>Start with a free 20-minute call</H2>
            <p className="mb-6 text-muted-foreground">
              Tell me what your agent does and which wrong answer worries you most. I will tell you
              if this sprint fits. You can also write to{' '}
              <a href={SOCIAL_LINKS.email} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <Card className="p-6 lg:p-8">
              <ContactForm
                topic="Agent Production Readiness Sprint"
                placeholder="What the agent does, who uses it, and what has gone wrong so far"
              />
            </Card>
          </section>
        </div>
      </main>
    </>
  );
}
