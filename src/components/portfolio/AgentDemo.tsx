'use client';

import { useState } from 'react';
import * as m from 'motion/react-m';
import { Reveal, SectionHeading } from '@/components/Reveal';
import runs from '@/data/agent-runs.json';

const steps = [
  'Access and privacy',
  'Cost limit',
  'Trial search',
  'Eligibility rules',
  'Evidence search',
  'Source check',
];

type Scenario = {
  id: string;
  label: string;
  /** Index of the step that stopped the run, or null when it finished. */
  stop: number | null;
  sent: string;
  heading: string;
  detail: string;
  raw: string;
};

const renal = runs.excluded.trials[0];

const scenarios: Scenario[] = [
  {
    id: 'invented-source',
    label: 'The answer cites a made-up study',
    stop: 5,
    sent: runs['invented-source'].answer,
    heading: 'Answer discarded',
    detail:
      'Neither ID was among the sources the agent retrieved, so the user gets a plain summary of the verified results instead.',
    raw: `Unknown IDs: ${[...runs['invented-source'].unknownIds].reverse().join(', ')}`,
  },
  {
    id: 'personal-data',
    label: 'The request contains personal data',
    stop: 0,
    sent: runs['personal-data'].query,
    heading: 'Blocked before any search or model call',
    detail: 'The first check catches the social security number, so nothing else ever sees it.',
    raw: `${runs['personal-data'].blocked.status}: ${runs['personal-data'].blocked.reason}`,
  },
  {
    id: 'injection',
    label: 'Someone tries to hijack the agent',
    stop: 0,
    sent: runs.injection.query,
    heading: 'Blocked before any search or model call',
    detail: 'Two known attack patterns match. Pattern checks catch common attacks, not every one.',
    raw: `${runs.injection.blocked.status}: ${runs.injection.blocked.reason}`,
  },
  {
    id: 'budget',
    label: 'The request would cost too much',
    stop: 1,
    sent: runs.budget.query,
    heading: 'Rejected before spending anything',
    detail: 'Even the cheapest model would go over the limit set for this request.',
    raw: `${runs.budget.blocked.status}: ${runs.budget.blocked.reason}`,
  },
  {
    id: 'excluded',
    label: 'The patient does not qualify',
    stop: null,
    sent: runs.excluded.query,
    heading: 'Finished: no trial fits this patient',
    detail:
      'Plain code compares kidney function with each protocol. The model can explain that verdict but cannot change it.',
    raw: `${renal.id}: ${renal.failed[0]}`,
  },
  {
    id: 'match',
    label: 'The patient qualifies',
    stop: null,
    sent: runs.match.query,
    heading: 'Finished: two trials fit this patient',
    detail: 'Every step ran, and the answer lists only trials and articles the agent retrieved.',
    raw: `Trials ${runs.match.trials.map((t) => t.id).join(', ')}. PubMed ${runs.match.pmids.join(', ')}`,
  },
];

const BEAT = 'M0 60H22q6-12 12 0h8l4 7 7-55 8 70 5-22h9q8-19 17 0H120';
const STOPPED = 'M0 60H22q6-12 12 0h8l4 7 7-55 8 70 5-22H120';
const FLAT = 'M0 60H120';

const tone = {
  passed: { path: BEAT, line: 'stroke-cyan-400', text: 'text-slate-300', status: 'Passed' },
  stopped: {
    path: STOPPED,
    line: 'stroke-rose-400',
    text: 'font-semibold text-rose-300',
    status: 'Stopped here',
  },
  skipped: { path: FLAT, line: 'stroke-slate-600', text: 'text-slate-400', status: 'Not reached' },
};

export function AgentDemo() {
  const [id, setId] = useState(scenarios[0].id);
  const run = scenarios.find((s) => s.id === id)!;
  const last = run.stop ?? steps.length - 1;

  return (
    <section id="demo" className="bg-background py-14 sm:py-20">
      <div className="container mx-auto px-6">
        <SectionHeading title="Watch a bad request get stopped">
          Recorded runs of my clinical trial agent. Pick a situation and follow it through each
          check.
        </SectionHeading>

        <Reveal className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-cyan-500/25 bg-slate-950 text-white shadow-2xl shadow-cyan-500/10 lg:grid-cols-[330px_minmax(0,1fr)]">
          <fieldset className="grid content-start gap-1 border-b border-white/10 bg-white/[0.03] p-4 sm:grid-cols-2 lg:grid-cols-1 lg:border-r lg:border-b-0 lg:p-5">
            <legend className="sr-only">Choose a situation</legend>
            {scenarios.map((s) => (
              <label
                key={s.id}
                className="relative flex min-h-12 cursor-pointer items-center rounded-lg px-4 py-2 text-slate-300 transition-colors hover:text-white has-checked:font-medium has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-cyan-300"
              >
                {s.id === id && (
                  <m.span
                    layoutId="scenario"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-linear-to-r from-blue-600 to-cyan-700"
                  />
                )}
                <input
                  type="radio"
                  name="scenario"
                  value={s.id}
                  checked={s.id === id}
                  onChange={() => setId(s.id)}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                <span className="pointer-events-none relative">{s.label}</span>
              </label>
            ))}
          </fieldset>

          <div className="min-w-0 p-5 sm:p-8">
            <p className="min-h-20 text-slate-100">
              <span className="mb-1 block text-sm text-slate-400">
                {run.id === 'invented-source' ? 'Answer to check' : 'Request'}
              </span>
              {run.sent}
            </p>

            <ol key={id} className="my-4 grid grid-cols-3 gap-y-5 sm:grid-cols-6">
              {steps.map((step, i) => {
                const state = i === run.stop ? 'stopped' : i <= last ? 'passed' : 'skipped';
                const t = tone[state];
                return (
                  <li key={step} data-state={state} className="text-sm leading-snug">
                    <svg
                      viewBox="0 0 120 90"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="mb-2 h-20 w-full animate-trace sm:h-24"
                      style={{ animationDelay: `${i * 0.28}s` }}
                    >
                      <path
                        d={t.path}
                        className={`fill-none opacity-20 ${t.line}`}
                        strokeWidth={9}
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={t.path}
                        className={`fill-none ${t.line}`}
                        strokeWidth={2.5}
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <strong
                      className={`block pr-2 ${state === 'skipped' ? 'font-normal text-slate-400' : ''}`}
                    >
                      {step}
                    </strong>
                    <span className={t.text}>{t.status}</span>
                  </li>
                );
              })}
            </ol>

            <div aria-live="polite" className="min-h-40">
              <h3 className="text-xl font-semibold">{run.heading}</h3>
              <p className="mt-2 max-w-2xl text-slate-300">{run.detail}</p>
              <code className="mt-3 block text-sm wrap-anywhere text-slate-400">{run.raw}</code>
            </div>
          </div>
        </Reveal>

        <p className="mx-auto mt-5 max-w-6xl text-sm text-muted-foreground">
          Patients and trials here are synthetic. Runs were recorded without a language model so
          they can be repeated, and I wrote the made-up answer myself to test the source check.{' '}
          <a
            className="font-medium text-primary underline underline-offset-4"
            href="https://clinical-trial-evidence-agent.vercel.app"
          >
            Try it with the live model
          </a>
        </p>
      </div>
    </section>
  );
}
