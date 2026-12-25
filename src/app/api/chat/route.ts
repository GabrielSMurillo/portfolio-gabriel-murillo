import { NextResponse } from 'next/server';
import {
  buildModelRequest,
  chatRequestSchema,
  checkReply,
  createRateLimiter,
  type ChatMessage,
} from '@/lib/assistant';

export const dynamic = 'force-dynamic';
export const maxDuration = 20;

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const allow = createRateLimiter(8, 60_000);

const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

/** Tells the page whether to show the assistant at all. */
export function GET() {
  return NextResponse.json({ enabled: Boolean(process.env.GEMINI_API_KEY) });
}

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail(503, 'The assistant is not available right now.');

  const ip = request.headers.get('x-real-ip') ?? 'unknown';
  if (!allow(ip)) return fail(429, 'That was a lot of questions. Please wait a minute.');

  let messages: ChatMessage[];
  try {
    messages = chatRequestSchema.parse(await request.json()).messages;
  } catch {
    return fail(400, 'Please send a shorter question.');
  }

  // Questions are never logged: a visitor may type something private.
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(buildModelRequest(messages)),
        signal: AbortSignal.timeout(15_000),
      }
    );
    if (!response.ok) {
      console.error('Assistant: model returned', response.status);
      return fail(503, 'The assistant is busy. Please try again in a minute, or write to Gabriel.');
    }
    const data = await response.json();
    const parts: { text?: string; thought?: boolean }[] =
      data.candidates?.[0]?.content?.parts ?? [];
    const raw = parts.map((p) => (p.thought ? '' : (p.text ?? ''))).join('');
    return NextResponse.json(checkReply(raw));
  } catch (error) {
    console.error('Assistant:', error instanceof Error ? error.name : 'unknown error');
    return fail(503, 'The assistant took too long. Please try again, or write to Gabriel.');
  }
}
