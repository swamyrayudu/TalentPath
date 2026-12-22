import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { ProgressLine } from '@/components/tcs-nqt/bits';
import { INFY_BASE, INFY_SHEET, QUESTIONS, SLOTS, TESTS, codeKey, sheetKey } from '@/lib/infosys';

/** The Infosys block shown under TCS NQT on /dsasheet. */
export function InfosysShelf() {
  const problems = INFY_SHEET.flatMap((g) => g.problems);
  const cards = [
    ...SLOTS.map((s) => ({
      href: `${INFY_BASE}/questions#${s.slot}`,
      title: `${s.title}: ${s.name}`,
      detail: s.plain,
      keys: QUESTIONS.filter((q) => q.slot === s.slot).map((q) => codeKey(q.slug)),
      unit: 'questions, run here',
    })),
    {
      href: `${INFY_BASE}/practice`,
      title: 'Practice sheet',
      detail: 'Problems on LeetCode and GeeksforGeeks for each topic, closest to the exam first.',
      keys: problems.map((p) => sheetKey(p.id)),
      unit: 'problems',
    },
  ];

  return (
    <section className="mt-12 border-t pt-8" aria-labelledby="infosys-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="infosys-heading" className="text-xl font-semibold tracking-tight">
            Infosys SP and DSE preparation
          </h2>
          <p className="mt-1 text-sm text-muted-foreground tabular-nums">
            For DSE and SP L1, L2 and L3. {QUESTIONS.length} questions to run here, {problems.length} practice problems and{' '}
            {TESTS.length} timed tests.
          </p>
        </div>
        <Link
          href={INFY_BASE}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          New here? See the exam
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold tracking-tight">{card.title}</h3>
              <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">{card.detail}</p>
            <div className="mt-auto">
              <ProgressLine keys={card.keys} unit={card.unit} />
            </div>
          </Link>
        ))}
        <Link
          href={`${INFY_BASE}/tests`}
          className="group flex flex-col rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold tracking-tight">Timed tests</h3>
            <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            4 questions and a 3-hour clock, like the real test.
          </p>
        </Link>
      </div>
    </section>
  );
}
