/**
 * Record the calls judged on the Agent Release Check case study.
 *
 * Runs the real engine of agent-release-check and saves what was said, what the agent did,
 * and what the clinic's records held afterwards.
 *
 * Usage, with Node 24 or later:
 *   node scripts/record-release-check.mjs <agent-release-check> src/data/release-check-calls.json
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [repo, out] = process.argv.slice(2);
const load = (file) => import(pathToFileURL(resolve(repo, 'src/engine', file)).href);
const { runAll } = await load('check.ts');
const { OTHER, when } = await load('clinic.ts');

/** The call to show, and the mistake planted in the agent. */
const CASES = [
  ['taken', 'ignores-errors'],
  ['cancel', null],
  ['same-name', 'first-match'],
];

const outcome = ({ error, patients, openings, appointments }) => {
  if (error) return error;
  const found = patients ?? openings ?? appointments;
  return found ? `${found.length} found` : 'done';
};
const describe = ({ call, result }) =>
  call.tool === 'book' && !result.error ? 'book: saved' : `${call.tool}: ${outcome(result)}`;

const spoken = (steps) => steps.filter((s) => s.kind !== 'tool').map((s) => s.text);
const get = (id, defect) => runAll(defect ? [defect] : []).find((r) => r.call.id === id);

const calls = CASES.map(([id, defect]) => {
  const { call, steps, problems } = get(id, defect);
  const { appointments, patients } = steps.at(-1).records;
  return {
    id,
    caller: call.caller,
    steps: steps.map((s) => ({ kind: s.kind, text: s.kind === 'tool' ? describe(s) : s.text })),
    visits: appointments
      .toSorted((a, b) => a.start.localeCompare(b.start))
      .map((a) => {
        const patient = patients.find((p) => p.id === a.patientId);
        return {
          when: when(a.start),
          name: a.patientId === OTHER ? 'Another patient' : patient.name,
          born: patient?.dob ?? null,
          status: a.status,
        };
      }),
    problems: problems.map((p) => p.text),
  };
});

// The page says that a broken agent sounds the same in this call, so stop if that changes.
const words = (defect) => JSON.stringify(spoken(get('cancel', defect).steps));
if (words(null) !== words('says-without-doing')) throw new Error('The two calls now differ');

writeFileSync(out, `${JSON.stringify(calls, null, 2)}\n`);
