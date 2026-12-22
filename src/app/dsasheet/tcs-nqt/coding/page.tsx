import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Reveal } from '@/components/tcs-nqt/bits';
import { CodingSheet } from '@/components/tcs-nqt/coding-sheet';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { CODING_SHEET, NQT_BASE, sheetKey } from '@/lib/tcs-nqt';
import { CODING_ANALYSIS, REPORT_SOURCES } from '@/lib/tcs-nqt/exam';

export const metadata: Metadata = { title: 'TCS NQT coding sheet | TalentPath' };

const SLOTS = [
  { slot: 'q1', title: 'Question 1', about: 'Easier, start here' },
  { slot: 'q2', title: 'Question 2', about: 'Harder, do later' },
];

export default function NqtCodingPage() {
  return (
    <NqtShell crumbs={[{ label: 'Coding' }]}>
      <PageHeading title="Coding sheet">
        The exam has 2 programs. Click a problem to solve it on its own site, then come back and tick the circle.
      </PageHeading>

      <CodingSheet groups={CODING_SHEET} slots={SLOTS} keyPrefix={sheetKey('')} />

      <Link
        href={`${NQT_BASE}/papers#programs`}
        className="group mt-8 flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
      >
        <span>
          <span className="block text-base font-semibold tracking-tight">Done practising? Try previous-year questions</span>
          <span className="mt-0.5 block text-sm text-muted-foreground">Write and run your code here, like in the exam.</span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </Link>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight">Good to know</h2>
        <div className="mt-4 space-y-3">
          <Reveal title="How much time do I get?">
            <p className="text-sm leading-relaxed">
              About 90 minutes for both programs. Plan {CODING_ANALYSIS.q1.time} for Question 1 and{' '}
              {CODING_ANALYSIS.q2.time} for Question 2.
            </p>
          </Reveal>
          <Reveal title="Which mistakes lose marks?">
            <div className="grid gap-6 sm:grid-cols-2">
              {[CODING_ANALYSIS.q1, CODING_ANALYSIS.q2].map((q, i) => (
                <div key={q.title}>
                  <h3 className="text-sm font-semibold">Question {i + 1}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                    {q.loseMarks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal title="What did recent exams ask?">
            <p className="text-sm leading-relaxed">
              Candidates told preparation sites about these questions. Problems marked “Do first” are close to them. TCS
              does not publish its questions, so these are not the exact ones.
            </p>
            <ul className="mt-4 divide-y text-sm">
              {CODING_SHEET.flatMap((g) => g.asked).map((a) => (
                <li key={a.type} className="grid gap-0.5 py-2.5 sm:grid-cols-[1fr_11rem_15rem] sm:gap-4">
                  <span className="font-medium">{a.type}</span>
                  <span className="text-muted-foreground">{a.when.charAt(0).toUpperCase() + a.when.slice(1)}</span>
                  <a
                    href={REPORT_SOURCES[a.source].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground underline underline-offset-2 hover:text-foreground"
                  >
                    {REPORT_SOURCES[a.source].label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Your ticks are saved in this browser.</p>
      </section>
    </NqtShell>
  );
}
