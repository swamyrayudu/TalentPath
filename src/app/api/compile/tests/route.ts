import { NextRequest, NextResponse } from 'next/server';

import { auth } from '@/lib/auth';
import { formatCode } from '@/lib/format-code';
import { DailyLimitError, MAX_CODE, canRun, runSamples } from '@/lib/infosys/judge';
import { limitCompile } from '@/lib/ratelimit';

export const maxDuration = 60;

const MAX_TESTS = 10;
const MAX_INPUT = 20_000;

/** Runs one program on several inputs. However many there are, it costs one run on the compiler service. */
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'login' }, { status: 401 });

  const limit = await limitCompile(session.user.id || session.user.email || 'unknown');
  if (limit && !limit.success) {
    const wait = Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000));
    return NextResponse.json({ error: 'busy' }, { status: 429, headers: { 'Retry-After': String(wait) } });
  }

  const { inputs, language, code } = (await request.json().catch(() => null)) ?? {};
  if (
    !Array.isArray(inputs) ||
    inputs.length === 0 ||
    inputs.length > MAX_TESTS ||
    !inputs.every((i) => typeof i === 'string' && i.length <= MAX_INPUT) ||
    typeof code !== 'string' ||
    code.length > MAX_CODE ||
    typeof language !== 'string' ||
    !canRun(language)
  ) {
    return NextResponse.json({ error: 'bad-request' }, { status: 400 });
  }

  try {
    return NextResponse.json(await runSamples(inputs, language, formatCode(code, language)));
  } catch (error) {
    if (error instanceof DailyLimitError) return NextResponse.json({ error: 'daily-limit' }, { status: 503 });
    console.error('Compile tests error:', error);
    return NextResponse.json({ error: 'unavailable' }, { status: 502 });
  }
}
