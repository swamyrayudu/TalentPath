import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { RowLink } from '@/components/tcs-nqt/bits';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { CODING_PROBLEMS, NQT_BASE, PAPERS, SECTIONS, codingKey } from '@/lib/tcs-nqt';
import { RESOURCES, TOTAL_MINUTES } from '@/lib/tcs-nqt/exam';

export const metadata: Metadata = { title: 'TCS NQT papers and previous-year questions | TalentPath' };

const RECALLED = [
  'https://prepinsta.com/tcs-nqt/placement-papers/',
  'https://bharatnqt.com/tcs-nqt-previous-year-questions/',
  'https://www.youtube.com/playlist?list=PLIUso1jSUd-aNKQySIoypDkeeFlMHk99J',
  'https://www.youtube.com/playlist?list=PLravv7D3PJJaBJ9uSBVGcWA79pdRN7AOm',
];

/** Newest first. */
const DRIVES = [
  'Posted September 2026',
  '9 August 2026',
  '7 July 2026',
  '1 April 2026',
  '20–21 March 2026',
  'March 2026 drive',
  'Date not given',
];

export default function NqtPapersPage() {
  const questions = SECTIONS.reduce((n, s) => n + s.questionCount, 0);
  const groups = [
    ...DRIVES.map((when) => ({ title: when, programs: CODING_PROBLEMS.filter((p) => p.reported?.when === when) })),
    { title: 'More practice in the same style', programs: CODING_PROBLEMS.filter((p) => !p.reported) },
  ];

  return (
    <NqtShell crumbs={[{ label: 'Papers' }]}>
      <PageHeading title="Papers and previous-year questions">
        TCS does not release its old papers. What you find online is written from candidates’ memory. The papers here
        copy the test’s structure with our own questions.
      </PageHeading>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight">Full timed papers</h2>
        <p className="mt-1 text-sm text-muted-foreground tabular-nums">
          {questions} questions and 2 programs in {TOTAL_MINUTES} minutes, with a clock for each section. No question
          repeats between papers, but they do share questions with the topic pages.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {PAPERS.map((paper) => (
            <Link
              key={paper.slug}
              href={`${NQT_BASE}/papers/${paper.slug}`}
              className="group rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="text-base font-semibold tracking-tight">{paper.title}</span>
                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 block text-sm text-muted-foreground">
                Programs:{' '}
                {paper.codingSlugs
                  .map((slug) => CODING_PROBLEMS.find((p) => p.slug === slug)?.title)
                  .join(' and ')}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="programs" className="mt-12 scroll-mt-24">
        <h2 className="text-lg font-semibold tracking-tight">Previous-year programs: write and run here</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Question types candidates reported, newest first, retold as our own stories. Write your code beside the
          question and run it. Open the hint only when you are stuck.
        </p>
        {groups.map(({ title, programs }) => (
          <div key={title} className="mt-6">
            <h3 className="text-sm font-semibold">{title}</h3>
            <div className="mt-3 space-y-2">
              {programs.map((p) => (
                <RowLink
                  key={p.slug}
                  href={`${NQT_BASE}/papers/coding/${p.slug}`}
                  progressKey={codingKey(p.slug)}
                  title={p.title}
                  detail={`${p.slot === 'q1' ? 'Question 1' : 'Question 2'} level${p.reported ? ` · ${p.reported.source}` : ''}`}
                  trailing={<DifficultyBadge difficulty={p.difficulty} className="shrink-0" />}
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold tracking-tight">Recalled papers on other sites</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {RESOURCES.filter((r) => RECALLED.includes(r.url)).map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 rounded-xl border bg-card px-4 py-3 transition-colors hover:border-primary/40"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{r.title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {r.by}. {r.note}
                </span>
              </span>
              <ExternalLink className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </section>
    </NqtShell>
  );
}
