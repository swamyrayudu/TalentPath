import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { ProgressLine } from '@/components/tcs-nqt/bits';
import { CODING_SHEET, NQT_BASE, PAPERS, SECTIONS, nqtTotals, sheetKey, topicKey } from '@/lib/tcs-nqt';

/** The TCS NQT block shown under the curated sheets on /dsasheet. */
export function NqtShelf() {
  const totals = nqtTotals();

  const cards = [
    ...SECTIONS.map((s) => ({
      href: `${NQT_BASE}/${s.slug}`,
      title: s.title,
      detail: s.description,
      keys: s.topics.map((t) => topicKey(s.slug, t.slug)),
      unit: 'topics',
    })),
    {
      href: `${NQT_BASE}/coding`,
      title: 'Coding sheet: Question 1 and 2',
      detail: 'Problems on LeetCode, GeeksforGeeks and more, grouped by what recent exams asked.',
      keys: CODING_SHEET.flatMap((g) => g.problems.map((p) => sheetKey(p.id))),
      unit: 'problems',
    },
  ];

  return (
    <section className="mt-12 border-t pt-8" aria-labelledby="tcs-nqt-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="tcs-nqt-heading" className="text-xl font-semibold tracking-tight">
            TCS NQT preparation
          </h2>
          <p className="mt-1 text-sm text-muted-foreground tabular-nums">
            {totals.topics} topics, {totals.questions.toLocaleString('en-IN')} aptitude questions, {totals.coding} coding
            problems and {totals.papers} timed papers with {totals.paperQuestions} more questions.
          </p>
        </div>
        <Link
          href={NQT_BASE}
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
          href={`${NQT_BASE}/papers`}
          className="group flex flex-col rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold tracking-tight">Papers and previous-year questions</h3>
            <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {PAPERS.length} full papers with section timers, plus previous-year programs you can run here.
          </p>
        </Link>
      </div>
    </section>
  );
}
