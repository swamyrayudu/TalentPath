import { NextRequest, NextResponse } from 'next/server';

import { auth } from '@/lib/auth';
import { formatCode } from '@/lib/format-code';
import { getQuestion } from '@/lib/infosys';
import { DailyLimitError, MAX_CODE, canJudge, runSamples } from '@/lib/infosys/judge';

export const maxDuration = 60;

/**
 * Runs code on the visible samples of an Infosys question. There is no waiting
 * limit here on purpose. The compiler service still has its own daily limit.
 */
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'login' }, { status: 401 });

  const { slug, language, code } = (await request.json().catch(() => null)) ?? {};
  const question = typeof slug === 'string' ? getQuestion(slug) : undefined;
  if (!question || typeof language !== 'string' || typeof code !== 'string' || code.length > MAX_CODE || !canJudge(slug, language)) {
    return NextResponse.json({ error: 'bad-request' }, { status: 400 });
  }

  try {
    const inputs = question.tests.map((t) => t.input);
    return NextResponse.json(await runSamples(inputs, language, formatCode(code, language)));
  } catch (error) {
    if (error instanceof DailyLimitError) return NextResponse.json({ error: 'daily-limit' }, { status: 503 });
    console.error('Infosys samples error:', error);
    return NextResponse.json({ error: 'unavailable' }, { status: 502 });
  }
}
