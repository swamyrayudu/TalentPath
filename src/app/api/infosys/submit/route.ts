import { NextRequest, NextResponse } from 'next/server';

import { auth } from '@/lib/auth';
import { formatCode } from '@/lib/format-code';
import { DailyLimitError, canJudge, judge } from '@/lib/infosys/judge';
import { limitCompile } from '@/lib/ratelimit';

export const maxDuration = 60;

const MAX_CODE = 60_000;

/**
 * Runs code on the 12 hidden tests of an Infosys question. The answer holds
 * only a verdict for each test, never an input or an output.
 */
export async function POST(request: NextRequest) {
  const session = await auth();
  const limit = await limitCompile(
    session?.user?.id ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'anonymous'
  );
  if (limit && !limit.success) {
    const wait = Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000));
    return NextResponse.json({ error: 'busy' }, { status: 429, headers: { 'Retry-After': String(wait) } });
  }

  const body = await request.json().catch(() => null);
  const { slug, language, code } = body ?? {};
  if (typeof slug !== 'string' || typeof language !== 'string' || typeof code !== 'string' || code.length > MAX_CODE || !canJudge(slug, language)) {
    return NextResponse.json({ error: 'bad-request' }, { status: 400 });
  }

  try {
    return NextResponse.json(await judge(slug, language, formatCode(code, language)));
  } catch (error) {
    if (error instanceof DailyLimitError) return NextResponse.json({ error: 'daily-limit' }, { status: 503 });
    console.error('Infosys submit error:', error);
    return NextResponse.json({ error: 'unavailable' }, { status: 502 });
  }
}
