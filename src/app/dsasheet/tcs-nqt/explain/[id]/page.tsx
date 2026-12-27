import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lightbulb, TriangleAlert, X } from 'lucide-react';

import { DataTable } from '@/components/tcs-nqt/bits';
import { ChartView, FigureView } from '@/components/tcs-nqt/figure';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { NQT_BASE } from '@/lib/tcs-nqt';
import { getExplanation } from '@/lib/tcs-nqt/explanations';

type Params = { params: Promise<{ id: string }> };

// 3,000 pages would slow every build, so each is made on its first visit and then kept.
export const dynamic = 'force-static';
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = await getExplanation((await params).id);
  return {
    title: `${found ? `Question ${found.number} explained, ${found.home.title}` : 'Explanation'}: TCS NQT | TalentPath`,
  };
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export default async function NqtExplanationPage({ params }: Params) {
  const found = await getExplanation((await params).id);
  if (!found) notFound();
  const { question: q, number, section, home, backHref, previous, next, explanation, formulas, similar } = found;

  const isRule = formulas[0]?.section.slug === 'reasoning' || formulas[0]?.section.slug === 'verbal';
  const option = (i: number) =>
    q.optionFigures ? <FigureView figure={q.optionFigures[i]} /> : <span>{q.options[i]}</span>;

  return (
    <NqtShell
      crumbs={[
        { label: section.title, href: section.href },
        { label: home.title, href: home.href },
        { label: `Question ${number}` },
      ]}
    >
      <article className="max-w-3xl">
        <PageHeading title={`Question ${number}, explained`}>{home.title}</PageHeading>

        <div className="mt-6 space-y-4 rounded-2xl border bg-card p-5">
          {q.passage && (
            <p className="whitespace-pre-line rounded-xl bg-muted/50 p-4 text-sm leading-relaxed">{q.passage}</p>
          )}
          {q.table && <DataTable table={q.table} />}
          {q.chart && <ChartView chart={q.chart} />}
          <p className="whitespace-pre-wrap font-medium leading-relaxed">{q.question}</p>
          {q.figure && (
            <div className="rounded-xl bg-muted/50 p-4">
              <FigureView figure={q.figure} />
            </div>
          )}
        </div>

        {explanation && (
          <Part title="What the question asks">
            <p className="mt-2 leading-relaxed">{explanation.ask}</p>
          </Part>
        )}

        {formulas.length > 0 && (
          <Part title={`${isRule ? 'Rule' : 'Formula'}${formulas.length > 1 ? 's' : ''} used`}>
            <ul className="mt-3 space-y-2">
              {formulas.map(({ formula }) => (
                <li key={formula.href}>
                  <Link
                    href={formula.href}
                    target="_blank"
                    prefetch={false}
                    className="group flex items-start gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-5 transition-colors hover:border-primary/60"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-muted-foreground">{formula.label}</span>
                      <span className="mt-1 block font-semibold leading-relaxed">{formula.text}</span>
                    </span>
                    <ExternalLink
                      className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-foreground"
                      strokeWidth={1.75}
                      aria-label="Opens in a new tab"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Part>
        )}

        <Part title="Step by step">
          <div className="mt-3 rounded-2xl border bg-card p-5">
            <ol className="space-y-4">
              {(explanation?.steps ?? [q.why]).map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums">
                    {i + 1}
                  </span>
                  <span className="min-w-0 whitespace-pre-wrap leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-500/60 bg-emerald-500/10 px-4 py-3">
              <Check className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
              <span className="shrink-0 text-sm text-muted-foreground">Answer</span>
              <span className="min-w-0 font-semibold">{option(q.answer)}</span>
            </div>
          </div>
        </Part>

        {explanation && (
          <>
            <Part title="Why the other options are wrong">
              <ul className="mt-3 divide-y rounded-2xl border bg-card">
                {q.options.map((text, i) =>
                  i === q.answer ? null : (
                    <li key={text} className="flex gap-3 px-5 py-4">
                      <X className="mt-1 size-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden />
                      <span className="min-w-0">
                        <span className="block font-medium">{option(i)}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                          {explanation.wrong[text]}
                        </span>
                      </span>
                    </li>
                  )
                )}
              </ul>
            </Part>

            <div className={`mt-8 grid gap-3 ${formulas.length > 0 ? 'sm:grid-cols-2' : ''}`}>
              <section className="rounded-2xl border bg-card p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold">
                  <Lightbulb className="size-4 text-muted-foreground" strokeWidth={1.75} />
                  Quick tip
                </h2>
                <p className="mt-2 text-sm leading-relaxed">{explanation.tip}</p>
              </section>
              {formulas.length > 0 && (
                <section className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-5">
                  <h2 className="flex items-center gap-2 text-sm font-semibold">
                    <TriangleAlert className="size-4 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
                    Common mistake with this {isRule ? 'rule' : 'formula'}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed">{formulas[0].note.mistake}</p>
                </section>
              )}
            </div>

            {explanation.words && (
              <Part title="Hard words">
                <dl className="mt-3 divide-y rounded-2xl border bg-card">
                  {explanation.words.map(([word, meaning]) => (
                    <div key={word} className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[11rem_1fr] sm:gap-6">
                      <dt className="font-medium">{word}</dt>
                      <dd className="text-muted-foreground">{meaning}</dd>
                    </div>
                  ))}
                </dl>
              </Part>
            )}
          </>
        )}

        {similar.length > 0 && (
          <Part title="Try similar questions">
            <ul className="mt-3 divide-y rounded-2xl border bg-card">
              {similar.map((use) => (
                <li key={use.href} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
                  <Link href={use.href} className="text-sm font-medium hover:underline">
                    {use.title}
                  </Link>
                  <span className="flex flex-wrap gap-1.5">
                    {use.numbers.slice(0, 6).map((n) => (
                      <Link
                        key={n}
                        href={`${use.href}#question-${n}`}
                        aria-label={`${use.title}, question ${n}`}
                        className="flex size-7 items-center justify-center rounded-lg border text-xs font-medium tabular-nums transition-colors hover:border-primary/40 hover:bg-muted"
                      >
                        {n}
                      </Link>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </Part>
        )}

        <nav aria-label="More explanations" className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-sm">
          {previous ? (
            <Link href={`${NQT_BASE}/explain/${previous}`} prefetch={false} className="inline-flex items-center gap-2 font-medium hover:underline">
              <ArrowLeft className="size-4" />
              Question {number - 1}
            </Link>
          ) : (
            <span />
          )}
          {backHref && (
            <Link href={backHref} className="text-muted-foreground hover:text-foreground hover:underline">
              Back to the question
            </Link>
          )}
          {next ? (
            <Link href={`${NQT_BASE}/explain/${next}`} prefetch={false} className="inline-flex items-center gap-2 font-medium hover:underline">
              Question {number + 1}
              <ArrowRight className="size-4" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </NqtShell>
  );
}
