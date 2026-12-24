import 'server-only';

import { and, eq, inArray, sql } from 'drizzle-orm';

import { db } from '@/lib/db';
import { prepProgress } from '@/lib/db/schema';
import type { PrepRow } from '@/lib/exam-progress';

/** All saved items of one user. */
export async function getPrepRows(userId: string): Promise<PrepRow[]> {
  return db
    .select({ key: prepProgress.itemKey, status: prepProgress.status, updatedAt: prepProgress.updatedAt })
    .from(prepProgress)
    .where(eq(prepProgress.userId, userId));
}

/** Null when the table cannot be read, so a page can still show everything else. */
export async function tryPrepRows(userId: string): Promise<PrepRow[] | null> {
  return getPrepRows(userId).catch((error) => {
    console.error('Could not read prep_progress:', error);
    return null;
  });
}

/** Finished exam items for every user, for the admin list. */
export async function tryPrepCounts() {
  const done = (prefix: string) =>
    sql<number>`(count(*) filter (where ${prepProgress.status} = 'solved' and ${prepProgress.itemKey} like ${prefix + '%'}))::int`;
  try {
    const rows = await db
      .select({ userId: prepProgress.userId, tcs: done('tcs-nqt:'), infosys: done('infosys:') })
      .from(prepProgress)
      .groupBy(prepProgress.userId);
    return new Map(rows.map((r) => [r.userId, { tcs: r.tcs, infosys: r.infosys }]));
  } catch (error) {
    console.error('Could not read prep_progress:', error);
    return null;
  }
}

/** Save changes. Null removes an item. A finished item never goes back to "attempted". */
export async function savePrepChanges(userId: string, changes: [string, PrepRow['status'] | null][]) {
  const removed = changes.filter(([, status]) => status === null).map(([key]) => key);
  const values = changes.flatMap(([itemKey, status]) => (status ? [{ userId, itemKey, status }] : []));

  await db.transaction(async (tx) => {
    if (removed.length > 0) {
      await tx.delete(prepProgress).where(and(eq(prepProgress.userId, userId), inArray(prepProgress.itemKey, removed)));
    }
    if (values.length > 0) {
      await tx
        .insert(prepProgress)
        .values(values)
        .onConflictDoUpdate({
          target: [prepProgress.userId, prepProgress.itemKey],
          set: { status: sql`excluded.status`, updatedAt: sql`now()` },
          setWhere: sql`${prepProgress.status} = 'attempted' and excluded.status = 'solved'`,
        });
    }
  });
}
