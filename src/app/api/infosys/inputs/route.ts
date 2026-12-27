import { NextRequest, NextResponse } from 'next/server';

import { auth } from '@/lib/auth';
import { canJudge, hiddenInputs } from '@/lib/infosys/judge';

/** The hidden inputs of a question, for a submit that runs in the student's browser. */
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'login' }, { status: 401 });

  const { slug } = (await request.json().catch(() => null)) ?? {};
  if (typeof slug !== 'string' || !canJudge(slug, 'python')) {
    return NextResponse.json({ error: 'bad-request' }, { status: 400 });
  }
  return NextResponse.json({ data: hiddenInputs(slug) });
}
