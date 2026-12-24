'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

import {
  readProgress,
  replaceProgress,
  setChangeListener,
  type SheetProgressMap,
  type SheetStatus,
} from '@/components/dsa/use-sheet-progress';

/**
 * Keeps the browser copy of the progress and the user's account the same.
 *
 * Every change first goes to a waiting list in localStorage and leaves it only
 * after the server has saved it, so nothing is lost when the network fails or
 * the tab closes. Each user has their own list, and a browser remembers whose
 * copy it holds: on a shared computer one student never gets another's ticks.
 */
type Changes = Record<string, SheetStatus | null>;

const API = '/api/prep-progress';
const OWNER_KEY = 'talentpath:sheet-progress-owner';
const waitingKey = (user: string) => `talentpath:sheet-progress-waiting:${user}`;
const CHUNK = 400;

const get = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const put = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage blocked: changes are then saved only in this browser tab.
  }
};

const readWaiting = (user: string): Changes => {
  try {
    return JSON.parse(get(waitingKey(user)) ?? '{}');
  } catch {
    return {};
  }
};
const writeWaiting = (user: string, changes: Changes) => put(waitingKey(user), JSON.stringify(changes));

let activeUser: string | null = null;
let sending = false;
let timer: ReturnType<typeof setTimeout> | undefined;

/** Send the waiting changes. True when something was saved. */
async function send(): Promise<boolean> {
  const user = activeUser;
  if (!user || sending) return false;
  sending = true;
  let saved = false;
  try {
    for (;;) {
      const batch = Object.entries(readWaiting(user)).slice(0, CHUNK);
      if (batch.length === 0 || activeUser !== user) break;
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ changes: Object.fromEntries(batch) }),
        keepalive: true,
      });
      if (!res.ok) break;
      saved = true;
      // Keep an item that changed again while this was on its way.
      const waiting = readWaiting(user);
      for (const [key, status] of batch) if (waiting[key] === status) delete waiting[key];
      writeWaiting(user, waiting);
    }
  } catch {
    // Offline: the list waits for the next change or the next page.
  } finally {
    sending = false;
  }
  return saved;
}

function queue(changes: Changes) {
  // Signed out, the changes still belong to the browser's last user. With no user yet, the first login takes all.
  const owner = activeUser ?? get(OWNER_KEY);
  if (!owner) return;
  writeWaiting(owner, { ...readWaiting(owner), ...changes });
  clearTimeout(timer);
  timer = setTimeout(send, 400);
}

setChangeListener(queue);

/** Load the user's progress and add what this browser has not sent yet. */
async function start(user: string): Promise<boolean> {
  if (activeUser === user) return send();
  activeUser = user;

  const owner = get(OWNER_KEY);
  if (!owner) writeWaiting(user, { ...readProgress(), ...readWaiting(user) });
  else if (owner !== user) replaceProgress({});
  put(OWNER_KEY, user);

  try {
    const res = await fetch(API);
    if (res.ok && activeUser === user) {
      const merged: SheetProgressMap = { ...(await res.json()).progress };
      for (const [key, status] of Object.entries(readWaiting(user))) {
        if (status === null) delete merged[key];
        else if (merged[key] !== 'solved') merged[key] = status;
      }
      replaceProgress(merged);
    }
  } catch {
    // Offline: go on with the browser copy.
  }
  return send();
}

/** `refresh` reloads a server page that shows progress, after older browser progress was saved. */
export function ProgressSync({ refresh = false }: { refresh?: boolean }) {
  const { data, status } = useSession();
  const router = useRouter();
  const user = (data?.user as { id?: string } | undefined)?.id;

  useEffect(() => {
    if (status === 'unauthenticated') activeUser = null;
    if (status !== 'authenticated' || !user) return;
    start(user).then((saved) => {
      if (saved && refresh) router.refresh();
    });
  }, [status, user, refresh, router]);

  return null;
}
