'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

import type { NqtQuestion } from '@/lib/tcs-nqt/types';

/**
 * Paper results and wrong answers, for the report and the mistakes page.
 * They stay in this browser, in a separate list for each user, so two students
 * on one computer never see each other's.
 */
export interface TopicScore {
  title: string;
  href: string;
  /** Section title. */
  section: string;
  right: number;
  total: number;
}

export interface PaperResult {
  /** Paper slug, with the section for a one-section test. */
  slug: string;
  title: string;
  at: number;
  sections: { slug: string; title: string; right: number; total: number; seconds: number }[];
  topics: TopicScore[];
}

export interface Mistake {
  question: NqtQuestion;
  /** Where it is taught. */
  title: string;
  href: string;
  at: number;
}

interface Store {
  results: PaperResult[];
  mistakes: Mistake[];
}

const EMPTY: Store = { results: [], mistakes: [] };
const MAX_RESULTS = 60;
const MAX_MISTAKES = 150;
const CHANGED = 'talentpath:nqt-practice-changed';
const keyFor = (user: string) => `talentpath:nqt-practice:${user}`;

function read(user: string): Store {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(keyFor(user)) ?? '{}') };
  } catch {
    return EMPTY;
  }
}

/** `store` is null until it is loaded, and stays null when nobody is signed in. */
export function usePracticeStore() {
  const { data } = useSession();
  const user = (data?.user as { id?: string } | undefined)?.id;
  const [store, setStore] = useState<Store | null>(null);

  useEffect(() => {
    if (!user) {
      setStore(null);
      return;
    }
    const load = () => setStore(read(user));
    load();
    window.addEventListener(CHANGED, load);
    window.addEventListener('storage', load);
    return () => {
      window.removeEventListener(CHANGED, load);
      window.removeEventListener('storage', load);
    };
  }, [user]);

  const change = useCallback(
    (edit: (s: Store) => Store) => {
      if (!user) return;
      try {
        localStorage.setItem(keyFor(user), JSON.stringify(edit(read(user))));
      } catch {
        // Storage full or blocked: the practice itself still works.
      }
      window.dispatchEvent(new Event(CHANGED));
    },
    [user]
  );

  const addResult = useCallback(
    (result: PaperResult) => change((s) => ({ ...s, results: [result, ...s.results].slice(0, MAX_RESULTS) })),
    [change]
  );

  /** Newest first; a question is kept once. */
  const addMistakes = useCallback(
    (list: Omit<Mistake, 'at'>[]) =>
      change((s) => {
        const ids = new Set(list.map((m) => m.question.id));
        const added = list.map((m) => ({ ...m, at: Date.now() }));
        return { ...s, mistakes: [...added, ...s.mistakes.filter((m) => !ids.has(m.question.id))].slice(0, MAX_MISTAKES) };
      }),
    [change]
  );

  const removeMistake = useCallback(
    (id: string) => change((s) => ({ ...s, mistakes: s.mistakes.filter((m) => m.question.id !== id) })),
    [change]
  );

  return { store, addResult, addMistakes, removeMistake };
}
