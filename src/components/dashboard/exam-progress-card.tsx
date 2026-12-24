import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { ExamSummary } from '@/lib/exam-progress';

const percent = (done: number, total: number) => (total > 0 ? Math.round((done / total) * 100) : 0);

function Bar({ done, total, className }: { done: number; total: number; className: string }) {
  return (
    <div className={`overflow-hidden rounded-full bg-muted ${className}`}>
      <div
        className={`h-full rounded-full ${done === total ? 'bg-emerald-500' : 'bg-primary'}`}
        style={{ width: `${(done / Math.max(total, 1)) * 100}%` }}
      />
    </div>
  );
}

/** Progress in one exam: the total, then each part. `links` is off where an admin reads someone else's progress. */
export function ExamProgressCard({ exam, links = true }: { exam: ExamSummary; links?: boolean }) {
  const begun = exam.done + exam.started > 0;

  return (
    <section className="rounded-2xl border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold tracking-tight">{exam.title}</h3>
        {links && (
          <Link
            href={exam.href}
            className="group inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {begun ? 'Continue' : 'Start'}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold tracking-tight tabular-nums">{percent(exam.done, exam.total)}%</p>
        <p className="pb-1 text-xs text-muted-foreground tabular-nums">
          {exam.done} of {exam.total} done
          {exam.started > 0 && ` · ${exam.started} in progress`}
        </p>
      </div>
      <Bar done={exam.done} total={exam.total} className="mt-2 h-2" />

      <ul className="mt-5 space-y-3">
        {exam.groups.map((g) => (
          <li key={g.title} className="text-xs">
            <div className="flex items-center justify-between gap-3">
              {links ? (
                <Link href={g.href} className="min-w-0 truncate underline-offset-4 hover:underline">
                  {g.title}
                </Link>
              ) : (
                <span className="min-w-0 truncate">{g.title}</span>
              )}
              <span className="shrink-0 text-muted-foreground tabular-nums">
                {g.done} of {g.total}
              </span>
            </div>
            <Bar done={g.done} total={g.total} className="mt-1.5 h-1" />
          </li>
        ))}
      </ul>
    </section>
  );
}
