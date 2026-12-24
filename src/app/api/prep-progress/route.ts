import { NextRequest, NextResponse } from 'next/server';

import { auth } from '@/lib/auth';
import { getPrepRows, savePrepChanges } from '@/lib/db/prep-progress';
import { isProgressKey } from '@/lib/exam-progress';

const MAX_CHANGES = 500;

async function userId() {
  const session = await auth();
  return session?.user?.id;
}

const unavailable = (error: unknown) => {
  console.error('Prep progress error:', error);
  return NextResponse.json({ error: 'unavailable' }, { status: 503 });
};

/** The signed-in user's progress, as { key: status }. */
export async function GET() {
  const id = await userId();
  if (!id) return NextResponse.json({ error: 'login' }, { status: 401 });
  try {
    const rows = await getPrepRows(id);
    return NextResponse.json({ progress: Object.fromEntries(rows.map((r) => [r.key, r.status])) });
  } catch (error) {
    return unavailable(error);
  }
}

/** Save { changes: { key: 'solved' | 'attempted' | null } } for the signed-in user. */
export async function POST(request: NextRequest) {
  const id = await userId();
  if (!id) return NextResponse.json({ error: 'login' }, { status: 401 });

  const body = await request.json().catch(() => null);
  const changes = body?.changes;
  if (!changes || typeof changes !== 'object' || Array.isArray(changes) || Object.keys(changes).length > MAX_CHANGES) {
    return NextResponse.json({ error: 'bad-request' }, { status: 400 });
  }

  // An unknown item is skipped, not refused: an old browser may still hold one that was renamed.
  const valid = Object.entries(changes).filter(
    (c): c is [string, 'solved' | 'attempted' | null] =>
      isProgressKey(c[0]) && (c[1] === null || c[1] === 'solved' || c[1] === 'attempted')
  );
  try {
    await savePrepChanges(id, valid);
    return NextResponse.json({ saved: valid.length });
  } catch (error) {
    return unavailable(error);
  }
}
