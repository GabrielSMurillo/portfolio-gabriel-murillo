'use client';

import { useState } from 'react';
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

export function AgentStrip() {
  const [id, setId] = useState(scenarios[0].id);
  const run = scenarios.find((s) => s.id === id)!;
  const last = run.stop ?? steps.length - 1;

  return (
    <div className="strip">
      <fieldset className="strip-cases">
        <legend>Choose a situation</legend>
        {scenarios.map((s) => (
          <label key={s.id}>
            <input
              type="radio"
              name="scenario"
              value={s.id}
              checked={s.id === id}
              onChange={() => setId(s.id)}
            />
            <span>{s.label}</span>
          </label>
        ))}
      </fieldset>

      <div className="strip-run">
        <p className="strip-sent">
          <span>{run.id === 'invented-source' ? 'Answer to check' : 'Request'}</span>
          {run.sent}
        </p>

        <ol className="strip-trace" key={id}>
          {steps.map((step, i) => {
            const state = i === run.stop ? 'stopped' : i <= last ? 'passed' : 'skipped';
            const status = { stopped: 'Stopped here', passed: 'Passed', skipped: 'Not reached' }[
              state
            ];
            return (
              <li key={step} data-state={state} style={{ '--i': i } as React.CSSProperties}>
                <svg viewBox="0 0 120 90" preserveAspectRatio="none" aria-hidden="true">
                  <path d={state === 'passed' ? BEAT : state === 'stopped' ? STOPPED : FLAT} />
                </svg>
                <strong>{step}</strong>
                <span>{status}</span>
              </li>
            );
          })}
        </ol>

        <div className="strip-result" aria-live="polite">
          <h3>{run.heading}</h3>
          <p>{run.detail}</p>
          <code>{run.raw}</code>
        </div>
      </div>
    </div>
  );
}
