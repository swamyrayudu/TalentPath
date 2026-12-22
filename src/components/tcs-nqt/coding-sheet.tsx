'use client';

import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ExternalLink } from 'lucide-react';

import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { REPORT_SOURCES } from '@/lib/tcs-nqt/exam';
import { sheetKey } from '@/lib/tcs-nqt/keys';
import type { SheetGroup, SheetProblem } from '@/lib/tcs-nqt/types';

/** Tick on the left is yours to set: the problem is solved on another site. */
function ProblemLine({ problem }: { problem: SheetProblem }) {
  const { progress, toggleSolved } = useSheetProgress();
  const key = sheetKey(problem.id);
  const solved = progress[key] === 'solved';

  return (
    <li className="flex items-center gap-1 pr-4 transition-colors hover:bg-muted/50 sm:pr-5">
      <button
        type="button"
        onClick={() => toggleSolved(key)}
        aria-pressed={solved}
        aria-label={`Mark ${problem.title} as solved`}
        className="group/tick flex shrink-0 self-stretch items-center py-3 pl-4 pr-2 sm:pl-5"
      >
        <span
          className={`flex size-5 items-center justify-center rounded-full border transition-colors ${
            solved
              ? 'border-emerald-500 bg-emerald-500 text-white'
              : 'border-muted-foreground/30 group-hover/tick:border-muted-foreground'
          }`}
        >
          {solved && <Check className="size-3" strokeWidth={3} />}
        </span>
      </button>
      <a
        href={problem.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link flex min-w-0 flex-1 items-center gap-3 py-3"
      >
        <span className="min-w-0 flex-1">
          <span
            className={`block text-sm font-medium underline-offset-4 group-hover/link:underline ${
              solved ? 'text-muted-foreground' : ''
            }`}
          >
            {problem.title}
          </span>
          <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
            {problem.platform}
            {problem.like && (
              <span className="font-medium text-foreground"> · Close to a reported question</span>
            )}
          </span>
        </span>
        <DifficultyBadge difficulty={problem.difficulty} className="shrink-0" />
        <ExternalLink
          className="size-4 shrink-0 text-muted-foreground"
          strokeWidth={1.75}
          aria-label="Opens in a new tab"
        />
      </a>
    </li>
  );
}

function Group({ group, startOpen }: { group: SheetGroup; startOpen: boolean }) {
  const { progress } = useSheetProgress();
  const [open, setOpen] = useState(startOpen);
  const done = group.problems.filter((p) => progress[sheetKey(p.id)] === 'solved').length;
  const sources = [...new Set(group.asked.map((a) => a.source))].map((s) => REPORT_SOURCES[s]);

  // "Continue" on the main page links to #<group>.
  useEffect(() => {
    const openIfLinked = () => {
      if (window.location.hash === `#${group.id}`) setOpen(true);
    };
    openIfLinked();
    window.addEventListener('hashchange', openIfLinked);
    return () => window.removeEventListener('hashchange', openIfLinked);
  }, [group.id]);

  return (
    <details
      id={group.id}
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      className="group scroll-mt-24 overflow-hidden rounded-2xl border bg-card"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold tracking-tight">{group.title}</span>
          <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{group.tip}</span>
        </span>
        <span
          className={`shrink-0 text-sm font-medium tabular-nums ${
            done === group.problems.length ? 'text-emerald-600 dark:text-emerald-400' : ''
          }`}
        >
          {done}/{group.problems.length}
        </span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>

      <div className="border-t bg-muted/30 px-4 py-3 text-sm leading-relaxed sm:px-5">
        <p className="text-xs text-muted-foreground">Reported from the exam</p>
        <ul className="mt-1 space-y-0.5">
          {group.asked.map((a) => (
            <li key={a.type}>
              {a.type} <span className="text-muted-foreground">({a.when})</span>
            </li>
          ))}
        </ul>
        <p className="mt-1.5 text-xs text-muted-foreground">
          Source:{' '}
          {sources.map((s, i) => (
            <React.Fragment key={s.url}>
              {i > 0 && ', '}
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                {s.label}
              </a>
            </React.Fragment>
          ))}
        </p>
      </div>

      <ul className="divide-y border-t">
        {group.problems.map((p) => (
          <ProblemLine key={p.id} problem={p} />
        ))}
      </ul>
    </details>
  );
}

export function CodingSheet({ groups, firstOpen = false }: { groups: SheetGroup[]; firstOpen?: boolean }) {
  return (
    <div className="mt-4 space-y-3">
      {groups.map((g, i) => (
        <Group key={g.id} group={g} startOpen={firstOpen && i === 0} />
      ))}
    </div>
  );
}
