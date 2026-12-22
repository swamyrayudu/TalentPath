'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import { DoneTick } from '@/components/tcs-nqt/bits';
import { SlotPicker, type SheetSlot } from '@/components/tcs-nqt/coding-sheet';
import { INFY_BASE, codeKey } from '@/lib/infosys/exam';

interface Row {
  slug: string;
  slot: string;
  title: string;
  /** When, and how often, candidates reported this type. */
  asked?: string;
}

/** The questions of one slot at a time. Each opens in its own tab, so the list stays where it is. Topics are not named, because that gives the answer away. */
export function QuestionList({ slots, questions }: { slots: SheetSlot[]; questions: Row[] }) {
  const { progress } = useSheetProgress();
  const [slot, setSlot] = useState(slots[0].slot);

  // The main page links to #easy, #medium and so on.
  useEffect(() => {
    const openLinked = () => {
      const linked = slots.find((s) => `#${s.slot}` === window.location.hash);
      if (linked) setSlot(linked.slot);
    };
    openLinked();
    window.addEventListener('hashchange', openLinked);
    return () => window.removeEventListener('hashchange', openLinked);
  }, [slots]);

  const solved = (q: Row) => progress[codeKey(q.slug)] === 'solved';
  const rows = questions.filter((q) => q.slot === slot);
  const next = rows.find((q) => !solved(q));

  return (
    <>
      <SlotPicker
        slots={slots.map((s) => {
          const own = questions.filter((q) => q.slot === s.slot);
          return { ...s, done: own.filter(solved).length, total: own.length };
        })}
        active={slot}
        onPick={setSlot}
      />

      {next && (
        <Link
          href={`${INFY_BASE}/questions/${next.slug}`}
          target="_blank"
          className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-primary px-5 py-4 text-primary-foreground transition-opacity hover:opacity-90"
        >
          <span className="min-w-0">
            <span className="block text-sm">Solve this next</span>
            <span className="block text-base font-semibold tracking-tight">{next.title}</span>
          </span>
          <ArrowUpRight className="size-5 shrink-0" aria-label="Opens in a new tab" />
        </Link>
      )}

      <ol className="mt-8 divide-y overflow-hidden rounded-2xl border bg-card">
        {rows.map((q, i) => (
          <li key={q.slug}>
            <Link
              href={`${INFY_BASE}/questions/${q.slug}`}
              prefetch={false}
              target="_blank"
              className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50 sm:px-5"
            >
              <DoneTick progressKey={codeKey(q.slug)} />
              <span className="w-6 shrink-0 text-sm tabular-nums text-muted-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <span className="block text-sm font-medium">{q.title}</span>
                {q.asked && <span className="mt-0.5 block text-xs text-muted-foreground sm:mt-0 sm:shrink-0">{q.asked}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
