'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { LoginNote } from '@/components/tcs-nqt/login';
import { usePracticeStore, type Mistake } from '@/components/tcs-nqt/practice-store';
import { QuestionCard, sharesContext } from '@/components/tcs-nqt/question-card';

const BASE = '/dsasheet/tcs-nqt';
const PAGE = 10;

/** Every question answered wrong, to try again. A right answer takes it off the list. */
export function Mistakes() {
  const { store, removeMistake } = usePracticeStore();
  // The list as it was on arrival, so a question does not vanish while its explanation is being read.
  const [list, setList] = useState<Mistake[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    if (store && !list) setList(store.mistakes);
  }, [store, list]);

  if (!store || !list) return <LoginNote className="mt-8">Sign in to see your mistakes.</LoginNote>;
  if (list.length === 0) {
    return (
      <section className="mt-8 rounded-2xl border bg-card p-6">
        <h2 className="text-base font-semibold tracking-tight">Nothing here yet</h2>
        <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
          When you answer a practice or paper question wrong, it is saved here so you can try it again.
        </p>
        <Link href={BASE} className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
          Go to practice
        </Link>
      </section>
    );
  }

  const visible = list.slice(0, shown);
  const questions = visible.map((m) => m.question);
  const fixed = list.filter((m) => answers[m.question.id] === m.question.answer).length;

  return (
    <div className="mt-8">
      <p className="text-sm text-muted-foreground tabular-nums" aria-live="polite">
        {list.length} to fix{fixed > 0 && `, ${fixed} fixed now`}. A right answer takes a question off this list.
      </p>
      <div className="mt-4 space-y-3">
        {visible.map(({ question: q, title, href }, i) => (
          <QuestionCard
            key={q.id}
            question={q}
            number={i + 1}
            chosen={answers[q.id]}
            reveal={answers[q.id] !== undefined}
            showContext={!sharesContext(questions, i)}
            onChoose={(option) => {
              setAnswers({ ...answers, [q.id]: option });
              if (option === q.answer) removeMistake(q.id);
            }}
            footer={
              <Link href={href} className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
                Practise {title}
              </Link>
            }
          />
        ))}
      </div>
      {list.length > shown && (
        <Button variant="outline" className="mt-4" onClick={() => setShown(shown + PAGE)}>
          Show more ({list.length - shown} left)
        </Button>
      )}
    </div>
  );
}
