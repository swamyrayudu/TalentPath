'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { useSheetProgress } from '@/components/dsa/use-sheet-progress';

export interface Step {
  key: string;
  href: string;
  title: string;
  section: string;
}

/** One clear thing to do: the first step in the learning order that is not done. */
export function NextStep({
  steps,
  papersHref,
  startLabel = 'Start learning',
  newTab = false,
}: {
  steps: Step[];
  papersHref: string;
  startLabel?: string;
  /** Open the step in its own tab. */
  newTab?: boolean;
}) {
  const { progress } = useSheetProgress();
  const next = steps.find((s) => progress[s.key] !== 'solved');
  const started = steps.some((s) => progress[s.key]);

  return (
    <section className="mt-6 flex flex-col gap-4 rounded-2xl border border-primary/50 bg-primary/10 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{started ? 'Your next step' : 'New here? Start with this'}</p>
        <p className="mt-0.5 text-lg font-semibold tracking-tight">
          {next ? `${next.section}: ${next.title}` : 'Take a full timed paper'}
        </p>
      </div>
      <Link
        href={next?.href ?? papersHref}
        target={next && newTab ? '_blank' : undefined}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        {!next ? 'See the papers' : started ? 'Continue' : startLabel}
        {next && newTab ? (
          <ArrowUpRight className="size-4" aria-label="Opens in a new tab" />
        ) : (
          <ArrowRight className="size-4" />
        )}
      </Link>
    </section>
  );
}
