import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Search, TriangleAlert } from 'lucide-react';

import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { NQT_BASE } from '@/lib/tcs-nqt';
import { FORMULA_PAGES, formulaUses } from '@/lib/tcs-nqt/formulas';

type Params = { params: Promise<{ path: string[] }> };

export function generateStaticParams() {
  return FORMULA_PAGES.map((p) => ({ path: p.path.split('/') }));
}

async function find(params: Params['params']) {
  const path = (await params).path.join('/');
  return FORMULA_PAGES.find((p) => p.path === path);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = await find(params);
  return {
    title: `${page ? `${page.formula.label}, ${page.home.title}` : 'Formula'}: TCS NQT | TalentPath`,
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

export default async function NqtFormulaPage({ params }: Params) {
  const page = await find(params);
  if (!page) notFound();
  const { formula, note, section, topic, subtopic, siblings, home } = page;

  const uses = formulaUses(formula.href);
  const next = siblings[siblings.indexOf(formula) + 1];
  const topicHref = `${NQT_BASE}/${section.slug}/${topic.slug}`;

  return (
    <NqtShell
      crumbs={[
        { label: section.title, href: `${NQT_BASE}/${section.slug}` },
        { label: topic.title, href: topicHref },
        ...(subtopic ? [{ label: subtopic.title, href: home.href }] : []),
        { label: formula.label },
      ]}
    >
      <article className="max-w-3xl">
        <PageHeading title={formula.label}>
          {subtopic ? `${topic.title}, ${subtopic.title}` : topic.title}
        </PageHeading>

        <p className="mt-5 rounded-2xl border border-primary/30 bg-primary/5 p-5 text-lg font-semibold leading-relaxed md:text-xl">
          {formula.text}
        </p>

        <Part title="In simple words">
          <p className="mt-2 leading-relaxed">{note.meaning}</p>
        </Part>

        <Part title="Why it works">
          <p className="mt-2 leading-relaxed">{note.why}</p>
        </Part>

        <Part title="Example, step by step">
          <div className="mt-3 rounded-2xl border bg-card p-5">
            <p className="font-medium leading-relaxed">{note.example.question}</p>
            <ol className="mt-4 space-y-3">
              {note.example.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums">
                    {i + 1}
                  </span>
                  <span className="min-w-0 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Part>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <Search className="size-4 text-muted-foreground" strokeWidth={1.75} />
              When to use it
            </h2>
            <p className="mt-2 text-sm leading-relaxed">{note.use}</p>
          </section>
          <section className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <TriangleAlert className="size-4 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
              Common mistake
            </h2>
            <p className="mt-2 text-sm leading-relaxed">{note.mistake}</p>
          </section>
        </div>

        {uses.length > 0 && (
          <Part title="Practise it">
            <p className="mt-0.5 text-sm text-muted-foreground">Click a number to open that question.</p>
            <ul className="mt-3 divide-y rounded-2xl border bg-card">
              {uses.map((use) => (
                <li key={use.href} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
                  <Link href={use.href} className="text-sm font-medium hover:underline">
                    {use.title}
                  </Link>
                  <span className="flex flex-wrap gap-1.5">
                    {use.numbers.map((n) => (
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

        {siblings.length > 1 && (
          <Part title={`More in ${home.title}`}>
            <ul className="mt-3 flex flex-wrap gap-2">
              {siblings.map((f) => (
                <li key={f.href}>
                  <Link
                    href={f.href}
                    aria-current={f === formula ? 'page' : undefined}
                    className={`block rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                      f === formula ? 'border-primary bg-primary/10 font-medium' : 'hover:border-primary/40 hover:bg-muted'
                    }`}
                  >
                    {f.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Part>
        )}

        <Link
          href={next?.href ?? home.href}
          className="group mt-8 flex items-center justify-between gap-3 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
        >
          <span>
            <span className="block text-xs text-muted-foreground">{next ? 'Next' : 'Back to practice'}</span>
            <span className="block text-sm font-semibold">{next?.label ?? home.title}</span>
          </span>
          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>
      </article>
    </NqtShell>
  );
}
