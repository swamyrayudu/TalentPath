'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';

import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { sheetKey } from '@/lib/tcs-nqt/keys';
import type { CodingSlot, SheetGroup, SheetProblem } from '@/lib/tcs-nqt/types';

const SLOTS: { slot: CodingSlot; title: string; about: string }[] = [
  { slot: 'q1', title: 'Question 1', about: 'Easier, start here' },
  { slot: 'q2', title: 'Question 2', about: 'Harder, do later' },
];

function ProblemRow({ problem, solved, onToggle }: { problem: SheetProblem; solved: boolean; onToggle: () => void }) {
  return (
    <li className="flex items-center">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={solved}
        aria-label={`Mark ${problem.title} as solved`}
        className="group/tick flex shrink-0 self-stretch items-center py-3 pl-4 pr-3 sm:pl-5"
      >
        <span
          className={`flex size-6 items-center justify-center rounded-full border transition-colors ${
            solved
              ? 'border-emerald-500 bg-emerald-500 text-white'
              : 'border-muted-foreground/40 group-hover/tick:border-foreground'
          }`}
        >
          {solved && <Check className="size-3.5" strokeWidth={3} />}
        </span>
      </button>
      <a
        href={problem.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link flex min-w-0 flex-1 items-center gap-3 py-3 pr-4 sm:pr-5"
      >
        <span className="min-w-0 flex-1">
          <span
            className={`block text-sm font-medium underline-offset-4 group-hover/link:underline ${
              solved ? 'text-muted-foreground' : ''
            }`}
          >
            {problem.title}
          </span>
          <span className="mt-0.5 block text-xs text-muted-foreground">{problem.platform}</span>
        </span>
        {problem.like && !solved && (
          <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
            Do first
          </span>
        )}
        <DifficultyBadge difficulty={problem.difficulty} className="shrink-0" />
      </a>
    </li>
  );
}

/** One question at a time, one topic open at a time. */
export function CodingSheet({ groups }: { groups: SheetGroup[] }) {
  const { progress, toggleSolved } = useSheetProgress();
  const [slot, setSlot] = useState<CodingSlot>('q1');
  /** undefined: nothing chosen yet, so the first unfinished topic is open. */
  const [chosen, setChosen] = useState<string | null | undefined>(undefined);
  const [scrollTo, setScrollTo] = useState<string | null>(null);

  const isSolved = (p: SheetProblem) => progress[sheetKey(p.id)] === 'solved';
  const topics = groups.filter((g) => g.slot === slot);
  const next = topics.flatMap((g) => g.problems).find((p) => !isSolved(p));
  const openId = chosen === undefined ? topics.find((g) => !g.problems.every(isSolved))?.id : chosen;

  // "Continue" on the main page links to #<topic>.
  useEffect(() => {
    const openLinked = () => {
      const group = groups.find((g) => `#${g.id}` === window.location.hash);
      if (!group) return;
      setSlot(group.slot);
      setChosen(group.id);
      setScrollTo(group.id);
    };
    openLinked();
    window.addEventListener('hashchange', openLinked);
    return () => window.removeEventListener('hashchange', openLinked);
  }, [groups]);

  useEffect(() => {
    if (!scrollTo) return;
    document.getElementById(scrollTo)?.scrollIntoView();
    setScrollTo(null);
  }, [scrollTo]);

  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {SLOTS.map((s) => {
          const problems = groups.filter((g) => g.slot === s.slot).flatMap((g) => g.problems);
          const done = problems.filter(isSolved).length;
          const active = s.slot === slot;
          return (
            <button
              key={s.slot}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSlot(s.slot);
                setChosen(undefined);
              }}
              className={`rounded-2xl border-2 p-4 text-left transition-colors sm:p-5 ${
                active ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/40'
              }`}
            >
              <span className="block text-base font-semibold tracking-tight sm:text-lg">{s.title}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">{s.about}</span>
              <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-muted">
                <span
                  className="block h-full rounded-full bg-emerald-500 transition-[width] duration-500"
                  style={{ width: `${(done / problems.length) * 100}%` }}
                />
              </span>
              <span className="mt-2 block text-sm tabular-nums">
                {done} of {problems.length} solved
              </span>
            </button>
          );
        })}
      </div>

      {next && (
        <a
          href={next.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-primary px-5 py-4 text-primary-foreground transition-opacity hover:opacity-90"
        >
          <span className="min-w-0">
            <span className="block text-sm">Solve this next</span>
            <span className="block text-base font-semibold tracking-tight">
              {next.title} on {next.platform}
            </span>
          </span>
          <ArrowUpRight className="size-5 shrink-0" aria-label="Opens in a new tab" />
        </a>
      )}

      <ol className="mt-8 space-y-3">
        {topics.map((group, i) => {
          const done = group.problems.filter(isSolved).length;
          const finished = done === group.problems.length;
          const open = group.id === openId;
          return (
            <li key={group.id} id={group.id} className="scroll-mt-24 overflow-hidden rounded-2xl border bg-card">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setChosen(open ? null : group.id)}
                className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-muted/50 sm:p-5"
              >
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold tabular-nums ${
                    finished ? 'bg-emerald-500 text-white' : 'bg-muted'
                  }`}
                >
                  {finished ? <Check className="size-4" strokeWidth={3} aria-label="Finished" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold tracking-tight">{group.title}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{group.tip}</span>
                </span>
                <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                  {done}/{group.problems.length}
                </span>
                <ChevronDown
                  className={`size-4 shrink-0 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </button>
              {open && (
                <ul className="divide-y border-t">
                  {group.problems.map((p) => (
                    <ProblemRow
                      key={p.id}
                      problem={p}
                      solved={isSolved(p)}
                      onToggle={() => {
                        toggleSolved(sheetKey(p.id));
                        // Stay on this topic when its last problem is ticked.
                        setChosen(group.id);
                      }}
                    />
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
