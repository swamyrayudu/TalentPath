'use client';

import React, { Fragment, useState } from 'react';
import { RotateCcw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { LoginNote, useLogin } from '@/components/tcs-nqt/login';
import { QuestionCard, sharesContext } from '@/components/tcs-nqt/question-card';
import { usePracticeStore } from '@/components/tcs-nqt/practice-store';
import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import type { NqtQuestion } from '@/lib/tcs-nqt/types';

function LevelHeading({ exam }: { exam: boolean }) {
  return (
    <div className={exam ? 'pt-5' : ''}>
      <h3 className="text-sm font-semibold">{exam ? 'Exam level' : 'Warm-up'}</h3>
      <p className="mt-0.5 text-sm text-muted-foreground">
        {exam
          ? 'Longer and trickier, like the real test. Read twice and watch for details you do not need.'
          : 'Short questions to check that you know the idea.'}
      </p>
    </div>
  );
}

/** Practice mode: each answer is marked as soon as it is chosen. */
export function TopicQuiz({
  questions,
  progressKey,
  page,
}: {
  questions: NqtQuestion[];
  progressKey: string;
  /** This page, for the list of mistakes. */
  page: { title: string; href: string };
}) {
  const { progress, setStatus } = useSheetProgress();
  const { signedIn } = useLogin();
  const { addMistakes } = usePracticeStore();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answered = questions.filter((q) => answers[q.id] !== undefined).length;
  const right = questions.filter((q) => answers[q.id] === q.answer).length;
  const finished = answered === questions.length;
  const passMark = Math.ceil(questions.length * 0.75);
  const hasLevels = questions.some((q) => q.level);

  const choose = (question: NqtQuestion, option: number) => {
    const next = { ...answers, [question.id]: option };
    setAnswers(next);
    if (option !== question.answer) addMistakes([{ question, ...page }]);

    // A topic already marked done stays done, even on a weaker second try.
    if (progress[progressKey] === 'solved') return;
    const allAnswered = questions.every((q) => next[q.id] !== undefined);
    const score = questions.filter((q) => next[q.id] === q.answer).length;
    setStatus(progressKey, allAnswered && score >= passMark ? 'solved' : 'attempted');
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight">Practice questions</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Get {passMark} of {questions.length} right to mark this topic done.
          </p>
        </div>
        <p className="text-sm tabular-nums" aria-live="polite">
          <span className="font-semibold">{right}</span>
          <span className="text-muted-foreground"> right of {answered} answered</span>
        </p>
      </div>

      {/* Stays in view, because formula pages link to questions further down. */}
      <LoginNote className="sticky top-20 z-10 mt-4">Sign in to answer these questions.</LoginNote>

      <div className="mt-4 space-y-3">
        {questions.map((q, i) => (
          <Fragment key={q.id}>
            {hasLevels && (i === 0 || questions[i - 1].level !== q.level) && (
              <LevelHeading exam={q.level === 'exam'} />
            )}
            {/* Formula pages link to single questions. */}
            <div id={`question-${i + 1}`} className={signedIn ? 'scroll-mt-24' : 'scroll-mt-40'}>
              <QuestionCard
                question={q}
                number={i + 1}
                chosen={answers[q.id]}
                reveal={answers[q.id] !== undefined}
                showContext={!sharesContext(questions, i)}
                hint
                onChoose={signedIn ? (option) => choose(q, option) : undefined}
              />
            </div>
          </Fragment>
        ))}
      </div>

      {finished && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-5">
          <p className="text-sm">
            <span className="font-semibold">
              {right} of {questions.length} right.
            </span>{' '}
            <span className="text-muted-foreground">
              {right >= passMark
                ? 'Topic done. Move to the next one.'
                : 'Read the explanations and formulas again, then retry.'}
            </span>
          </p>
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setAnswers({})}>
            <RotateCcw className="size-4" />
            Try again
          </Button>
        </div>
      )}
    </div>
  );
}
