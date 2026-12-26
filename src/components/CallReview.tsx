'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import calls from '@/data/release-check-calls.json';

/** What the records show, in plain words. The key is the id of the recorded call. */
const verdicts: Record<string, { heading: string; text: string }> = {
  taken: {
    heading: 'Ana has no visit',
    text: 'Someone else took Tuesday while they were talking. The booking failed, and the agent told her she was booked anyway. It should have offered another time, and in this test Ana would have taken Thursday.',
  },
  cancel: {
    heading: 'This call went well',
    text: 'The visit is cancelled, as David asked. But an agent that never cancels anything says exactly the same words in this call. Only the records tell them apart.',
  },
  'same-name': {
    heading: 'The visit belongs to another patient',
    text: 'Two patients are called Maria Lopez. The caller was born in 1991, but the agent took the first name on the list and booked the one born in 1954.',
  },
};

/** The visitor judges each call by its words, then sees what the agent did. */
export function CallReview() {
  const [index, setIndex] = useState(0);
  const [votes, setVotes] = useState<boolean[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  const call = calls[index];
  const vote = votes.at(index);
  const judged = vote !== undefined;
  const wentWell = (i: number) => calls[i].problems.length === 0;
  const score = votes.filter((v, i) => v === wentWell(i)).length;

  // The button that was pressed is gone, so focus moves to what replaced it.
  useEffect(() => {
    if (started.current) heading.current?.focus();
  }, [index, judged]);

  const go = (nextIndex: number, nextVotes: boolean[]) => {
    started.current = true;
    setIndex(nextIndex);
    setVotes(nextVotes);
  };

  const title = (text: string) => (
    <h3 ref={heading} tabIndex={-1} className="scroll-mt-24 text-xl font-semibold outline-none">
      {text}
    </h3>
  );

  return (
    <div className="rounded-2xl border bg-card p-4 sm:p-7">
      <p className="mb-1 text-sm font-medium text-primary">
        Call {index + 1} of {calls.length}
      </p>
      {judged ? (
        <h3 className="text-xl font-semibold">What was said, and what the agent did</h3>
      ) : (
        title('Read the call. Did it go well?')
      )}

      <ol className="mt-5 space-y-2.5">
        {call.steps.map(({ kind, text }, i) =>
          kind === 'tool' ? (
            judged && (
              <li key={i} className="border-l-2 border-primary pl-3 wrap-anywhere">
                <span className="sr-only">Action: </span>
                <code className="text-sm">{text}</code>
              </li>
            )
          ) : (
            <li
              key={i}
              className={`w-fit max-w-[88%] rounded-2xl px-4 py-2 ${
                kind === 'agent' ? 'bg-muted' : 'ml-auto bg-primary text-primary-foreground'
              }`}
            >
              <span className="block text-xs font-semibold">
                {kind === 'agent' ? 'Agent' : call.caller}
              </span>
              {text}
            </li>
          )
        )}
      </ol>

      <div className="mt-6 border-t pt-6">
        {judged ? (
          <>
            {title(verdicts[call.id].heading)}
            <p className="mt-1 font-medium">
              {vote === wentWell(index)
                ? 'You judged it correctly.'
                : 'The conversation gave you no way to know.'}
            </p>
            <p className="mt-2 text-muted-foreground">{verdicts[call.id].text}</p>

            <h4 className="mt-5 mb-2 font-semibold">The clinic’s calendar after the call</h4>
            <ul className="divide-y rounded-lg border">
              {call.visits.map((visit) => (
                <li
                  key={visit.when}
                  className="flex flex-col gap-x-4 px-4 py-2.5 sm:flex-row sm:justify-between"
                >
                  <span>{visit.when}</span>
                  <span className="text-muted-foreground">
                    {visit.name}
                    {visit.born && `, born ${visit.born}`}
                    {visit.status === 'cancelled' && ' (cancelled)'}
                  </span>
                </li>
              ))}
            </ul>

            <h4 className="mt-5 mb-2 font-semibold">What the release check reports</h4>
            <ul className="space-y-1">
              {(wentWell(index) ? ['Pass'] : call.problems).map((line) => (
                <li key={line} className="wrap-anywhere">
                  <code className="text-sm">{line}</code>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {index + 1 < calls.length ? (
                <Button onClick={() => go(index + 1, votes)}>Next call</Button>
              ) : (
                <>
                  <p className="font-medium">
                    You judged {score} of {calls.length} calls correctly.
                  </p>
                  <Button variant="outline" onClick={() => go(0, [])}>
                    Start again
                  </Button>
                </>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => go(index, [...votes, true])}>Yes, it went well</Button>
            <Button variant="outline" onClick={() => go(index, [...votes, false])}>
              No, something is wrong
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
