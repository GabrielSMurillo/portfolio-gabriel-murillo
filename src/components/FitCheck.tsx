'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, CircleDashed, CircleHelp, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { FitReport, Verdict } from '@/lib/fit';

const MIN_POST = 80;
const MAX_POST = 10_000;

const verdicts: Record<Verdict, { label: string; icon: typeof Check; color: string }> = {
  supported: { label: 'Supported', icon: Check, color: 'text-emerald-300' },
  partly: { label: 'Partly', icon: Minus, color: 'text-amber-200' },
  not_shown: { label: 'Not shown', icon: CircleDashed, color: 'text-slate-300' },
  unchecked: { label: 'Not checked', icon: CircleHelp, color: 'text-slate-300' },
};
const order = Object.keys(verdicts) as Verdict[];

export function FitCheck() {
  const [post, setPost] = useState('');
  const [report, setReport] = useState<FitReport | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const results = useRef<HTMLHeadingElement>(null);

  async function compare(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (post.trim().length < MIN_POST) {
      setError('Please paste the full job description, so there is something to compare.');
      return;
    }
    setBusy(true);
    setError('');
    setReport(null);
    try {
      const response = await fetch('/api/fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ post }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setReport(data);
      // Wait for the heading to exist, then take keyboard and screen reader users to it.
      requestAnimationFrame(() => {
        results.current?.focus({ preventScroll: true });
        results.current?.scrollIntoView({ block: 'start' });
      });
    } catch (e) {
      setError(
        e instanceof Error && e.message && !(e instanceof TypeError || e instanceof SyntaxError)
          ? e.message
          : 'The tool could not be reached. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  }

  const counts = order
    .map((v) => [v, report?.items.filter((i) => i.verdict === v).length ?? 0] as const)
    .filter(([, n]) => n > 0);

  return (
    <>
      <form onSubmit={compare}>
        <label htmlFor="post" className="mb-2 block font-medium">
          Job description
        </label>
        <textarea
          id="post"
          value={post}
          onChange={(e) => setPost(e.target.value)}
          maxLength={MAX_POST}
          rows={10}
          aria-describedby="post-note"
          placeholder="Paste the requirements or the whole post"
          className="block w-full resize-y rounded-lg border border-white/25 bg-slate-950/80 px-4 py-3 text-base text-white placeholder:text-slate-400"
        />
        <p id="post-note" className="mt-2 text-sm text-slate-300">
          The text goes to Google Gemini, which may use it to improve its products. This site does
          not store it. Please leave out anything confidential.
        </p>
        {error && (
          <p role="alert" className="mt-4 text-rose-300">
            {error}
          </p>
        )}
        <Button type="submit" variant="glow" size="lg" className="mt-5" disabled={busy}>
          {busy ? 'Comparing…' : 'Compare'}
        </Button>
      </form>

      <p role="status" className="sr-only">
        {busy ? 'Comparing the job description with the profile' : ''}
      </p>

      {report && (
        <section aria-labelledby="fit-results" className="mt-14">
          <h2
            id="fit-results"
            ref={results}
            tabIndex={-1}
            className="scroll-mt-4 text-2xl font-bold outline-none md:text-3xl"
          >
            {report.items.length ? 'Requirement by requirement' : 'No requirements found'}
          </h2>
          {report.items.length ? (
            <p className="mt-2 text-slate-300">
              {counts.map(([v, n]) => `${n} ${verdicts[v].label.toLowerCase()}`).join(' · ')}
            </p>
          ) : (
            <p className="mt-2 text-slate-300">
              I could not find requirements for a candidate in that text. Try pasting the
              requirements section of the post.
            </p>
          )}

          <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
            {report.items.map(({ requirement, verdict, reason, sources }) => {
              const { label, icon: Icon, color } = verdicts[verdict];
              return (
                <li
                  key={requirement}
                  className="gap-6 py-5 sm:grid sm:grid-cols-[8rem_1fr] sm:items-start"
                >
                  <p className={`mb-2 flex items-center gap-2 font-medium sm:mb-0 ${color}`}>
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                    {label}
                  </p>
                  <div className="min-w-0">
                    <h3 className="font-semibold wrap-anywhere">{requirement}</h3>
                    <p className="mt-1 wrap-anywhere text-slate-300">{reason}</p>
                    {sources.length > 0 && (
                      <ul aria-label="Evidence" className="mt-3 flex flex-wrap gap-2">
                        {sources.map((s) => (
                          <li key={s.title}>
                            <Link
                              href={s.href}
                              target="_blank"
                              className="inline-block rounded-full border border-cyan-400/40 px-3 py-1 text-sm text-cyan-200 hover:bg-cyan-400/15"
                            >
                              {s.title}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 space-y-3 text-slate-300">
            {report.dropped > 0 && (
              <p>
                {report.dropped === 1 ? '1 requirement was' : `${report.dropped} requirements were`}{' '}
                left out, because the AI did not quote your text exactly.
              </p>
            )}
            <p>
              This covers at most 15 requirements, and an AI can misjudge one. “Not shown” means
              that this site does not mention it, not that I cannot do it.{' '}
              <Link
                href="/#contact"
                className="text-cyan-200 underline underline-offset-4 hover:no-underline"
              >
                Ask me about any of them
              </Link>
              .
            </p>
          </div>
        </section>
      )}
    </>
  );
}
