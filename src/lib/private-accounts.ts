import 'server-only';

import { eq } from 'drizzle-orm';

import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';

/**
 * Accounts whose practice and activity only their owner may see. Other admins
 * get "No access". Checked on the server, so the data never reaches their browser.
 */
const PRIVATE_EMAILS = ['swamyrayudu7288@gmail.com'];

const clean = (email?: string | null) => (email ?? '').trim().toLowerCase();

export class NoAccessError extends Error {
  constructor() {
    super('No access');
    this.name = 'NoAccessError';
  }
}

/** True when `ownerEmail` is private and the viewer is someone else. */
export const isLockedFor = (ownerEmail?: string | null, viewerEmail?: string | null) =>
  PRIVATE_EMAILS.includes(clean(ownerEmail)) && clean(ownerEmail) !== clean(viewerEmail);

/** The same check when only the owner's id is known. The viewer is the signed-in user. */
export async function isUserLocked(ownerId: string) {
  const session = await auth();
  if (session?.user?.id === ownerId) return false;
  const [owner] = await db.select({ email: users.email }).from(users).where(eq(users.id, ownerId)).limit(1);
  return isLockedFor(owner?.email, session?.user?.email);
}
