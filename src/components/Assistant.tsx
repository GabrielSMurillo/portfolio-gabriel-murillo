'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Message = {
  role: 'user' | 'assistant';
  text: string;
  sources?: { title: string; href: string }[];
};

const suggestions = [
  'What has he shipped to production?',
  'How does he test his agents?',
  'Is he available for a US remote role?',
  '¿Qué experiencia tiene en salud?',
];
const MAX_QUESTION = 400;

export function Assistant() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/chat')
      .then((r) => r.json())
      .then((data) => setEnabled(data.enabled === true))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, busy, error]);

  if (!enabled) return null;

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  async function ask(text: string) {
    const asked = text.trim();
    if (!asked || busy) return;
    const history: Message[] = [...messages, { role: 'user', text: asked }];
    setMessages(history);
    setQuestion('');
    setError('');
    setBusy(true);
    input.current?.focus();
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.slice(-7).map(({ role, text }) => ({ role, text })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setMessages([...history, { role: 'assistant', text: data.answer, sources: data.sources }]);
    } catch (e) {
      // Give the question back, so nobody has to type it again.
      setMessages(messages);
      setQuestion(asked);
      setError(
        e instanceof Error && e.message && !(e instanceof TypeError || e instanceof SyntaxError)
          ? e.message
          : 'The assistant could not be reached. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside
      aria-label="Portfolio assistant"
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6 print:hidden"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) close();
      }}
    >
      {open && (
        <div
          id="assistant-panel"
          className="flex h-[min(34rem,calc(100svh-10rem))] w-[calc(100vw-2rem)] animate-rise flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-950 text-white shadow-2xl shadow-cyan-500/20 sm:w-96"
        >
          <div className="border-b border-white/10 bg-linear-to-r from-blue-600/30 to-cyan-600/20 px-5 py-4">
            <h2 className="font-semibold">Ask about Gabriel’s work</h2>
            <p className="text-sm text-slate-300">
              An AI that answers from this site and shows its sources
            </p>
          </div>

          <div
            ref={log}
            role="log"
            aria-label="Conversation"
            tabIndex={0}
            className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm"
          >
            {messages.length === 0 && (
              <div className="space-y-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={busy}
                    onClick={() => ask(s)}
                    className="block min-h-11 w-full rounded-lg border border-white/15 px-4 text-left text-slate-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-400/10"
                  >
                    {s}
                  </button>
                ))}
                <p className="pt-2 text-slate-300">
                  Hiring for a role?{' '}
                  <Link
                    href="/fit"
                    onClick={() => setOpen(false)}
                    className="text-cyan-200 underline underline-offset-4 hover:no-underline"
                  >
                    Compare a job description
                  </Link>
                </p>
              </div>
            )}
            {messages.map((message, i) =>
              message.role === 'user' ? (
                <p
                  key={i}
                  className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2.5 wrap-anywhere"
                >
                  <span className="sr-only">You: </span>
                  {message.text}
                </p>
              ) : (
                <div key={i} className="max-w-[92%]">
                  <p className="rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2.5 leading-relaxed wrap-anywhere text-slate-100">
                    <span className="sr-only">Assistant: </span>
                    {message.text}
                  </p>
                  {message.sources && (
                    <ul aria-label="Sources" className="mt-2 flex flex-wrap gap-2">
                      {message.sources.map((s) => (
                        <li key={s.title}>
                          <Link
                            href={s.href}
                            className="inline-block rounded-full border border-cyan-400/40 px-3 py-1 text-xs text-cyan-200 hover:bg-cyan-400/15"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            )}
            {busy && <p className="animate-pulse text-slate-300">Checking the portfolio…</p>}
          </div>

          <form
            className="border-t border-white/10 p-4"
            onSubmit={(e) => {
              e.preventDefault();
              ask(question);
            }}
          >
            {error && (
              <p role="alert" className="mb-3 text-sm text-rose-300">
                {error}
              </p>
            )}
            <div className="flex gap-2">
              <input
                ref={input}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={MAX_QUESTION}
                aria-label="Your question"
                placeholder="Ask about his experience"
                autoComplete="off"
                className="h-11 min-w-0 flex-1 rounded-lg border border-white/20 bg-white/5 px-3 text-base text-white placeholder:text-slate-400 sm:text-sm"
              />
              <Button
                type="submit"
                variant="glow"
                size="icon"
                className="h-11 w-11 shrink-0"
                disabled={busy || !question.trim()}
                aria-label="Send question"
              >
                <ArrowUp className="h-5 w-5" />
              </Button>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Questions go to Google Gemini, which may use them to improve its products. Please
              leave out private details.
            </p>
          </form>
        </div>
      )}

      <Button
        ref={toggle}
        variant="glow"
        size="lg"
        aria-expanded={open}
        aria-controls={open ? 'assistant-panel' : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        className="h-14 w-14 rounded-full px-0 sm:h-12 sm:w-auto sm:px-5"
      >
        {open ? (
          <>
            <X className="h-5 w-5 sm:mr-2" />
            <span className="sr-only sm:not-sr-only">Close</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-6 w-6 sm:mr-2 sm:h-5 sm:w-5" />
            <span className="sr-only sm:not-sr-only">Ask about my work</span>
          </>
        )}
      </Button>
    </aside>
  );
}
