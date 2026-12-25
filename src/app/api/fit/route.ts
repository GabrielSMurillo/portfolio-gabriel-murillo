import { NextResponse } from 'next/server';
import { createRateLimiter } from '@/lib/assistant';
import { buildFitRequest, checkFit, fitRequestSchema } from '@/lib/fit';
import { ModelStatusError, generate } from '@/lib/gemini';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const allow = createRateLimiter(3, 60_000);

const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail(503, 'This tool is not available right now. Please write to Gabriel.');

  let post: string;
  try {
    post = fitRequestSchema.parse(await request.json()).post;
  } catch {
    return fail(400, 'Please paste a job description of 80 to 10,000 characters.');
  }

  const ip = request.headers.get('x-real-ip') ?? 'unknown';
  if (!allow(ip)) return fail(429, 'That was a lot of job posts. Please wait a minute.');

  // Job posts are never logged: they may be confidential.
  try {
    const report = checkFit(await generate(key, buildFitRequest(post), 25_000), post);
    if (!report) {
      console.error('Fit: unreadable model output');
      return fail(503, 'The comparison failed. Please try again, or write to Gabriel.');
    }
    return NextResponse.json(report);
  } catch (error) {
    if (error instanceof ModelStatusError) {
      console.error('Fit: model returned', error.status);
      return fail(503, 'The tool is busy. Please try again in a minute, or write to Gabriel.');
    }
    console.error('Fit:', error instanceof Error ? error.name : 'unknown error');
    return fail(503, 'The comparison took too long. Please try again, or write to Gabriel.');
  }
}
