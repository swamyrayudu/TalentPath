import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExternalLink, Play } from 'lucide-react';

import { DifficultyBadge } from '@/components/ui/difficulty-badge';
import { CodingWorkspace } from '@/components/tcs-nqt/coding-workspace';
import { ProblemText } from '@/components/tcs-nqt/problem-text';
import { NqtShell } from '@/components/tcs-nqt/shell';
import { SolutionPanel } from '@/components/tcs-nqt/solution-panel';
import { FIT_SCREEN, SplitView } from '@/components/tcs-nqt/split-view';
import { CODING_PROBLEMS, NQT_BASE, codingKey, getCodingProblem } from '@/lib/tcs-nqt';

type Params = { params: Promise<{ problem: string }> };

export function generateStaticParams() {
  return CODING_PROBLEMS.map((p) => ({ problem: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const problem = getCodingProblem((await params).problem);
  return { title: `${problem?.title ?? 'Program'}: TCS NQT previous-year program | TalentPath` };
}

export default async function NqtProblemPage({ params }: Params) {
  const problem = getCodingProblem((await params).problem);
  if (!problem) notFound();

  return (
    <NqtShell wide crumbs={[{ label: 'Papers', href: `${NQT_BASE}/papers#programs` }, { label: problem.title }]}>
      <div className={FIT_SCREEN}>
        <SplitView
          left={
            <>
              <section className="rounded-2xl border bg-card p-5">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <h1 className="text-xl font-semibold tracking-tight">{problem.title}</h1>
                  <DifficultyBadge difficulty={problem.difficulty} />
                  <span className="text-xs text-muted-foreground">
                    {problem.slot === 'q1' ? 'Question 1' : 'Question 2'} level
                  </span>
                </div>
                <ProblemText problem={problem} />
                {problem.reported && (
                  <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                    Candidates reported this type of problem ({problem.reported.when}). The wording and tests here are
                    ours.{' '}
                    <a
                      href={problem.reported.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-foreground"
                    >
                      {problem.reported.source}
                    </a>
                  </p>
                )}
              </section>

              <SolutionPanel
                plain={problem.plain}
                topic={problem.topic}
                note={problem.note}
                approach={problem.approach}
                complexity={problem.complexity}
                solution={problem.solution}
              />

              {problem.videoUrl && (
                <a
                  href={problem.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border bg-card p-5 text-sm transition-colors hover:border-primary/40"
                >
                  <Play className="size-4 text-muted-foreground" strokeWidth={1.75} />
                  <span className="flex-1 font-medium">Learn the idea: take U forward on YouTube</span>
                  <ExternalLink className="size-4 text-muted-foreground" strokeWidth={1.75} />
                </a>
              )}
            </>
          }
          right={<CodingWorkspace slug={problem.slug} tests={problem.tests} progressKey={codingKey(problem.slug)} />}
        />
      </div>
    </NqtShell>
  );
}
