import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

import { AskedReports } from '@/components/infosys/asked-reports';
import { StarRating } from '@/components/tcs-nqt/bits';
import { CodingWorkspace } from '@/components/tcs-nqt/coding-workspace';
import { ProblemText } from '@/components/tcs-nqt/problem-text';
import { NqtShell } from '@/components/tcs-nqt/shell';
import { SolutionPanel } from '@/components/tcs-nqt/solution-panel';
import { FIT_SCREEN, SplitView } from '@/components/tcs-nqt/split-view';
import { INFY, INFY_BASE, QUESTIONS, RATINGS, SLOTS, codeKey, getQuestion } from '@/lib/infosys';
import { HIDDEN_TESTS } from '@/lib/infosys/exam';
import { functionSpec, startersFor } from '@/lib/infosys/starter-code';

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
      action={
        next && (
          <Link
            href={`${INFY_BASE}/questions/${next.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            Next question
            <ArrowRight className="size-4" />
          </Link>
        )
      }
    >
      <div className={FIT_SCREEN}>
        <SplitView
          left={
            <>
              <section className="rounded-2xl border bg-card p-5">
                <div className="mb-4">
                  <h1 className="text-xl font-semibold tracking-tight">{question.title}</h1>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {slot.title}. Try to finish in {slot.minutes} minutes. Submit checks {HIDDEN_TESTS.count} hidden
                    test cases.
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    Importance <StarRating stars={RATINGS[question.slug]} />
                  </p>
                </div>
                <ProblemText problem={question} fn={functionSpec(question)} />
                {question.asked && <AskedReports reports={question.asked} />}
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
                solutionNote="This is a complete program that reads the input itself. To run it, replace all the code in the editor."
              />
            </>
          }
          right={
            <CodingWorkspace
              slug={`infosys:${question.slug}`}
              tests={question.tests}
              progressKey={codeKey(question.slug)}
              hidden={{ ...HIDDEN_TESTS, slug: question.slug }}
              starters={startersFor(question.slug)}
            />
          }
        />
      </div>
    </NqtShell>
  );
}
