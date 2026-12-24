'use client';

import React from 'react';
import { Check, X } from 'lucide-react';

import { DataTable, FormulasUsed } from '@/components/tcs-nqt/bits';
import type { NqtQuestion } from '@/lib/tcs-nqt/types';

const LETTERS = ['A', 'B', 'C', 'D'];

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
  onChoose?: (option: number) => void;
}) {
  const formulas = question.formulas ?? [];

  return (
    <fieldset className="min-w-0 rounded-2xl border bg-card p-5">
      <legend className="sr-only">Question {number}</legend>

      {showContext && question.passage && (
        <p className="mb-4 rounded-xl bg-muted/50 p-4 text-sm leading-relaxed">{question.passage}</p>
      )}
      {showContext && question.table && (
        <div className="mb-4">
          <DataTable table={question.table} />
        </div>
      )}

      {!showContext && (question.passage || question.table) && (
        <p className="mb-2 text-xs text-muted-foreground">
          Use the {question.passage ? 'passage' : 'table'} above.
        </p>
      )}

      <p className="flex gap-2 text-sm font-medium leading-relaxed">
        <span className="shrink-0 text-muted-foreground tabular-nums">{number}.</span>
        <span className="whitespace-pre-line">{question.question}</span>
      </p>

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
              <span className="min-w-0 flex-1">{option}</span>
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
        </>
      )}

      {!reveal && hint && formulas.length > 0 && (
        <details className="mt-4 text-sm">
          <summary className="w-fit cursor-pointer text-muted-foreground transition-colors hover:text-foreground">
            Stuck? Show the {formulas[0].rule ? 'rule' : 'formula'}
          </summary>
          <FormulasUsed formulas={formulas} />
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
  return !!b.table && a.table?.caption === b.table.caption;
}
