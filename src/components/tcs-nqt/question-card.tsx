'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Check, X } from 'lucide-react';

import { DataTable, FormulasUsed } from '@/components/tcs-nqt/bits';
import { ChartView, FigureView } from '@/components/tcs-nqt/figure';
import type { NqtQuestion } from '@/lib/tcs-nqt/types';

const LETTERS = ['A', 'B', 'C', 'D'];

/** The long explanation: every step, the formula and why the other options fail. */
function FullExplanation({ id }: { id: string }) {
  return (
    <Link
      href={`/dsasheet/tcs-nqt/explain/${id}`}
      target="_blank"
      prefetch={false}
      className="mt-4 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-muted"
    >
      <BookOpen className="size-4" strokeWidth={1.75} />
      Full explanation, step by step
    </Link>
  );
}

/**
 * One multiple-choice question. With `reveal` it shows the right answer and the
 * reason; without it, only the current choice (exam mode).
 */
export function QuestionCard({
  question,
  number,
  chosen,
  reveal,
  showContext = true,
  hint = false,
  footer,
  onChoose,
}: {
  question: NqtQuestion;
  number: number;
  chosen: number | undefined;
  reveal: boolean;
  /** Hide the passage or table when the card above already shows it. */
  showContext?: boolean;
  /** Offer the formula before the question is answered. */
  hint?: boolean;
  /** Shown below the explanation. */
  footer?: React.ReactNode;
  onChoose?: (option: number) => void;
}) {
  const formulas = question.formulas ?? [];

  return (
    <fieldset className="min-w-0 rounded-2xl border bg-card p-5">
      <legend className="sr-only">Question {number}</legend>

      {showContext && question.passage && (
        <p className="mb-4 whitespace-pre-line rounded-xl bg-muted/50 p-4 text-sm leading-relaxed">{question.passage}</p>
      )}
      {showContext && question.table && (
        <div className="mb-4">
          <DataTable table={question.table} />
        </div>
      )}

      {showContext && question.chart && (
        <div className="mb-4">
          <ChartView chart={question.chart} />
        </div>
      )}

      {!showContext && (question.passage || question.table || question.chart) && (
        <p className="mb-2 text-xs text-muted-foreground">
          Use the {question.passage ? 'passage' : question.table && question.chart ? 'data' : question.table ? 'table' : 'chart'}{' '}
          above.
        </p>
      )}

      <p className="flex gap-2 text-sm font-medium leading-relaxed">
        <span className="shrink-0 text-muted-foreground tabular-nums">{number}.</span>
        {/* Keeps the indents of pseudocode, which show what is inside a loop. */}
        <span className="min-w-0 whitespace-pre-wrap">{question.question}</span>
      </p>

      {question.figure && (
        <div className="mt-4 rounded-xl bg-muted/50 p-4">
          <FigureView figure={question.figure} />
        </div>
      )}

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {question.options.map((option, i) => {
          const isChosen = chosen === i;
          const isRight = question.answer === i;
          const tone = reveal
            ? isRight
              ? 'border-emerald-500/60 bg-emerald-500/10'
              : isChosen
                ? 'border-rose-500/60 bg-rose-500/10'
                : 'opacity-70'
            : isChosen
              ? 'border-primary bg-primary/10'
              : onChoose
                ? 'hover:border-primary/40'
                : 'cursor-not-allowed opacity-70';

          return (
            <button
              key={option}
              type="button"
              disabled={reveal || !onChoose}
              aria-pressed={isChosen}
              onClick={() => onChoose?.(i)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${tone}`}
            >
              <span className="shrink-0 text-xs font-medium text-muted-foreground">{LETTERS[i]}</span>
              <span className="min-w-0 flex-1">
                {question.optionFigures ? <FigureView figure={question.optionFigures[i]} /> : option}
              </span>
              {reveal && isRight && (
                <Check className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-label="Correct answer" />
              )}
              {reveal && isChosen && !isRight && (
                <X className="size-4 shrink-0 text-rose-600 dark:text-rose-400" aria-label="Your answer" />
              )}
            </button>
          );
        })}
      </div>

      {reveal && (
        <>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">
              {chosen === undefined ? 'Skipped. ' : chosen === question.answer ? 'Correct. ' : 'Not quite. '}
            </span>
            {question.why}
          </p>
          <FormulasUsed formulas={formulas} />
          <FullExplanation id={question.id} />
          {footer && <div>{footer}</div>}
        </>
      )}

      {!reveal && hint && (
        <details className="mt-4 text-sm">
          <summary className="w-fit cursor-pointer text-muted-foreground transition-colors hover:text-foreground">
            Stuck? {formulas.length === 0 ? 'Get help' : `Show the ${formulas[0].rule ? 'rule' : 'formula'}`}
          </summary>
          <FormulasUsed formulas={formulas} />
          <FullExplanation id={question.id} />
        </details>
      )}
    </fieldset>
  );
}

/** True when a question repeats the passage or table of the one before it. */
export function sharesContext(list: NqtQuestion[], i: number) {
  if (i === 0) return false;
  const a = list[i - 1];
  const b = list[i];
  if (b.passage) return a.passage === b.passage;
  if (b.table) return a.table?.caption === b.table.caption;
  return !!b.chart && a.chart?.caption === b.chart.caption;
}
