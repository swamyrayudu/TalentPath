'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { LoginNote } from '@/components/tcs-nqt/login';
import { usePracticeStore, type PaperResult, type TopicScore } from '@/components/tcs-nqt/practice-store';

const BASE = '/dsasheet/tcs-nqt';
const pct = (right: number, total: number) => (total > 0 ? Math.round((right / total) * 100) : 0);
const sum = (list: { right: number; total: number }[]) =>
  list.reduce((a, b) => ({ right: a.right + b.right, total: a.total + b.total }), { right: 0, total: 0 });

function Bar({ value }: { value: number }) {
  return (
    <span className="block h-1.5 overflow-hidden rounded-full bg-muted">
      <span
        className={`block h-full rounded-full ${value >= 75 ? 'bg-emerald-500' : value >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
        style={{ width: `${value}%` }}
      />
    </span>
  );
}

/** Adds up every result, so a topic seen in several papers gets one fair score. */
function byTopic(results: PaperResult[]) {
  const map = new Map<string, TopicScore>();
  results
    .flatMap((r) => r.topics)
    .forEach((t) => {
      const e = map.get(t.href) ?? { ...t, right: 0, total: 0 };
      map.set(t.href, { ...e, right: e.right + t.right, total: e.total + t.total });
    });
  return [...map.values()].sort((a, b) => pct(a.right, a.total) - pct(b.right, b.total) || b.total - a.total);
}

function TopicRows({ topics }: { topics: TopicScore[] }) {
  return (
    <ul className="mt-3 divide-y overflow-hidden rounded-2xl border bg-card">
      {topics.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="group flex items-center gap-4 px-5 py-3 transition-colors hover:bg-muted/50">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{t.title}</span>
              <span className="block text-xs text-muted-foreground">{t.section}</span>
            </span>
            <span className="w-24 shrink-0 text-right text-sm tabular-nums">
              {t.right} of {t.total}
              <span className="mt-1.5 block">
                <Bar value={pct(t.right, t.total)} />
              </span>
            </span>
            <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:block" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** What to practise next, from every paper and section test finished in this browser. */
export function Report() {
  const { store } = usePracticeStore();
  if (!store) return <LoginNote className="mt-8">Sign in to see your report.</LoginNote>;

  const { results, mistakes } = store;
  if (results.length === 0) {
    return (
      <section className="mt-8 rounded-2xl border bg-card p-6">
        <h2 className="text-base font-semibold tracking-tight">No tests yet</h2>
        <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Finish one paper, or just one 25-minute section. Then this page shows which topics to practise first.
        </p>
        <Link href={`${BASE}/papers`} className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
          Choose a paper
        </Link>
      </section>
    );
  }

  const topics = byTopic(results);
  const weak = topics.filter((t) => pct(t.right, t.total) < 60);
  const strong = topics.filter((t) => pct(t.right, t.total) >= 75);
  const sections = [...new Set(results.flatMap((r) => r.sections.map((s) => s.title)))].map((title) => {
    const parts = results.flatMap((r) => r.sections.filter((s) => s.title === title));
    const { right, total } = sum(parts);
    const seconds = parts.reduce((n, s) => n + s.seconds, 0);
    return { title, right, total, tests: parts.length, perQuestion: Math.round(seconds / Math.max(total, 1)) };
  });

  return (
    <div className="mt-8 space-y-10">
      <section>
        <h2 className="text-lg font-semibold tracking-tight">Your sections</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {sections.map((s) => (
            <div key={s.title} className="rounded-2xl border bg-card p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-medium">{s.title}</h3>
                <span className="text-xl font-semibold tabular-nums">{pct(s.right, s.total)}%</span>
              </div>
              <div className="mt-3">
                <Bar value={pct(s.right, s.total)} />
              </div>
              <p className="mt-3 text-xs text-muted-foreground tabular-nums">
                {s.right} of {s.total} right in {s.tests} {s.tests === 1 ? 'test' : 'tests'}
                {s.perQuestion > 0 && `, about ${s.perQuestion} seconds a question`}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold tracking-tight">Practise these first</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {weak.length > 0
            ? 'You got less than 60% here. Read the rules, do the 10 questions, then take another test.'
            : 'No topic is below 60%. Take the next paper to keep your speed.'}
        </p>
        {weak.length > 0 && <TopicRows topics={weak.slice(0, 12)} />}
        {mistakes.length > 0 && (
          <Link
            href={`${BASE}/mistakes`}
            className="group mt-3 flex items-center justify-between gap-3 rounded-2xl border bg-card px-5 py-4 text-sm transition-colors hover:border-primary/40"
          >
            <span className="font-medium">
              Try your {mistakes.length} wrong {mistakes.length === 1 ? 'question' : 'questions'} again
            </span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </section>

      {strong.length > 0 && (
        <details>
          <summary className="cursor-pointer text-lg font-semibold tracking-tight">
            Your strong topics ({strong.length})
          </summary>
          <TopicRows topics={[...strong].reverse()} />
        </details>
      )}

      <section>
        <h2 className="text-lg font-semibold tracking-tight">Your tests</h2>
        <ul className="mt-3 divide-y rounded-2xl border bg-card">
          {results.map((r) => {
            const { right, total } = sum(r.sections);
            return (
              <li key={r.at} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                <span className="min-w-0">
                  <span className="block font-medium">{r.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    {new Date(r.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums">
                  {right} of {total}{' '}
                  <span className="text-muted-foreground">({pct(right, total)}%)</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Saved in this browser only. TCS does not publish a pass mark, so compare yourself with your last test.
        </p>
      </section>
    </div>
  );
}

/** Best score of a paper or section test, once it has been taken. */
export function BestScore({ slug }: { slug: string }) {
  const { store } = usePracticeStore();
  const scores = (store?.results ?? []).filter((r) => r.slug === slug).map((r) => sum(r.sections));
  if (scores.length === 0) return null;
  const best = scores.reduce((a, b) => (b.right > a.right ? b : a));
  return (
    <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
      {best.right}/{best.total}
    </span>
  );
}
