import { NextResponse } from 'next/server';
import { profileHighlights, skillBlocks } from '@/data/skills';

export async function GET() {
  return NextResponse.json({
    categories: skillBlocks,
    highlights: profileHighlights,
  });
}
