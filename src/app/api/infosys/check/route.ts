import { NextRequest, NextResponse } from 'next/server';

import { auth } from '@/lib/auth';
import { HIDDEN_TESTS } from '@/lib/infosys/exam';
import { canJudge, checkAnswers } from '@/lib/infosys/judge';

/** Compares the answers of a submit that ran in the student's browser. It sends back only verdicts. */
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'login' }, { status: 401 });

  const { slug, answers } = (await request.json().catch(() => null)) ?? {};
  if (
    typeof slug !== 'string' ||
    !canJudge(slug, 'python') ||
    !Array.isArray(answers) ||
    answers.length !== HIDDEN_TESTS.count ||
    !answers.every((a) => typeof a === 'string')
  ) {
    return NextResponse.json({ error: 'bad-request' }, { status: 400 });
  }
  return NextResponse.json({ verdicts: checkAnswers(slug, answers) });
}
