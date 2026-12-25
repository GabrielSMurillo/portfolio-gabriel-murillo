import { NextResponse } from 'next/server';
import {
  buildModelRequest,
  chatRequestSchema,
  checkReply,
  createRateLimiter,
  type ChatMessage,
} from '@/lib/assistant';
import { ModelStatusError, generate } from '@/lib/gemini';

export const dynamic = 'force-dynamic';
export const maxDuration = 20;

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
    const raw = await generate(key, buildModelRequest(messages), 15_000);
    return NextResponse.json(checkReply(raw));
  } catch (error) {
    if (error instanceof ModelStatusError) {
      console.error('Assistant: model returned', error.status);
      return fail(503, 'The assistant is busy. Please try again in a minute, or write to Gabriel.');
    }
    console.error('Assistant:', error instanceof Error ? error.name : 'unknown error');
    return fail(503, 'The assistant took too long. Please try again, or write to Gabriel.');
  }
}
