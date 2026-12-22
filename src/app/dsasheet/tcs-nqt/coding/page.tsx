import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { ProgressLine } from '@/components/tcs-nqt/bits';
import { CodingSheet } from '@/components/tcs-nqt/coding-sheet';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { CODING_SHEET, NQT_BASE, sheetKey, type CodingSlot } from '@/lib/tcs-nqt';
import { CODING_ANALYSIS } from '@/lib/tcs-nqt/exam';

export const metadata: Metadata = { title: 'TCS NQT coding sheet | TalentPath' };

export default function NqtCodingPage() {
  const total = CODING_SHEET.reduce((n, g) => n + g.problems.length, 0);

  return (
    <NqtShell crumbs={[{ label: 'Coding' }]}>
      <PageHeading title="TCS NQT coding sheet">
        {total} problems from LeetCode, GeeksforGeeks, HackerRank and CodeChef, grouped by the question types candidates
        reported from recent exams. A problem opens on its own site. Solve it there, then tick it here.
      </PageHeading>

      <ul className="mt-5 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
        <li>The exam gives you 2 programs in about 90 minutes, one easier and one harder.</li>
        <li>Finish Question 1 before you start Question 2.</li>
        <li>Short on time? Do the problems marked “Close to a reported question” first.</li>
      </ul>

      {(['q1', 'q2'] as CodingSlot[]).map((slot) => {
        const analysis = CODING_ANALYSIS[slot];
        const groups = CODING_SHEET.filter((g) => g.slot === slot);

        return (
          <section key={slot} className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">{analysis.title}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {analysis.looksLike} Plan for {analysis.time}.
            </p>
            <div className="mt-4 max-w-md">
              <ProgressLine keys={groups.flatMap((g) => g.problems.map((p) => sheetKey(p.id)))} unit="problems" />
            </div>
            <CodingSheet groups={groups} firstOpen={slot === 'q1'} />
            <h3 className="mt-6 text-sm font-semibold">Where marks are lost</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {analysis.loseMarks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        );
      })}

      <Link
        href={`${NQT_BASE}/papers#programs`}
        className="group mt-12 flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
      >
        <span>
          <span className="block text-base font-semibold tracking-tight">Ready for exam-style questions?</span>
          <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
            Previous-year question types, told as stories. You write and run the code right here.
          </span>
        </span>
        <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </Link>

      <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground">
        TCS does not publish its questions. The types come from what candidates told preparation sites, and the split
        into Question 1 and Question 2 is our reading of those reports. The problems here are similar practice, not the
        exam questions themselves. Your ticks are saved in this browser.
      </p>
    </NqtShell>
  );
}
