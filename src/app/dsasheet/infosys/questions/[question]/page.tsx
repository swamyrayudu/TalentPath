import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

import { CodingWorkspace } from '@/components/tcs-nqt/coding-workspace';
import { ProblemText } from '@/components/tcs-nqt/problem-text';
import { NqtShell } from '@/components/tcs-nqt/shell';
import { SolutionPanel } from '@/components/tcs-nqt/solution-panel';
import { INFY, INFY_BASE, QUESTIONS, SLOTS, codeKey, getQuestion } from '@/lib/infosys';

type Params = { params: Promise<{ question: string }> };

export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ question: q.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const question = getQuestion((await params).question);
  return { title: `${question?.title ?? 'Question'}: Infosys SP and DSE practice | TalentPath` };
}

export default async function InfosysQuestionPage({ params }: Params) {
  const question = getQuestion((await params).question);
  if (!question) notFound();

  const slot = SLOTS.find((s) => s.slot === question.slot)!;
  const next = QUESTIONS[QUESTIONS.indexOf(question) + 1];

  return (
    <NqtShell
      wide
      exam={INFY}
      crumbs={[{ label: slot.title, href: `${INFY_BASE}/questions#${slot.slot}` }, { label: question.title }]}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-3">
          <section className="rounded-2xl border bg-card p-5">
            <div className="mb-4">
              <h1 className="text-xl font-semibold tracking-tight">{question.title}</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                {slot.title}, {slot.name}. Try to finish in {slot.minutes} minutes.
              </p>
            </div>
            <ProblemText problem={question} />
            {question.reported && (
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                Type of question asked: {question.reported.when}. The story, numbers and tests are ours.{' '}
                <a
                  href={question.reported.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  {question.reported.source}
                </a>
              </p>
            )}
          </section>

          <SolutionPanel
            plain={question.plain}
            topic={question.topic}
            note={question.note}
            approach={question.approach}
            complexity={question.complexity}
            solution={question.solution}
          />
        </div>

        {/* The story is long, so the editor stays in view while reading. */}
        <div className="min-w-0 space-y-3 lg:sticky lg:top-20 lg:self-start">
          <CodingWorkspace
            slug={`infosys:${question.slug}`}
            tests={question.tests}
            progressKey={codeKey(question.slug)}
          />
          {next && (
            <Link
              href={`${INFY_BASE}/questions/${next.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span>
                <span className="block text-xs text-muted-foreground">Next question</span>
                <span className="block text-sm font-medium">{next.title}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </NqtShell>
  );
}
