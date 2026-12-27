import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PaperRunner } from '@/components/tcs-nqt/paper-runner';
import { NqtShell } from '@/components/tcs-nqt/shell';
import { NQT_BASE, PAPERS, getCodingProblem, paperKey, paperSections } from '@/lib/tcs-nqt';
import { attemptSlug } from '@/lib/tcs-nqt/exam';

type Params = { params: Promise<{ paper: string }> };

export function generateStaticParams() {
  return PAPERS.map((p) => ({ paper: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { paper: slug } = await params;
  return { title: `TCS NQT ${PAPERS.find((p) => p.slug === slug)?.title ?? 'paper'} | TalentPath` };
}

export default async function NqtPaperPage({ params }: Params) {
  const { paper: slug } = await params;
  const paper = PAPERS.find((p) => p.slug === slug);
  if (!paper) notFound();

  // Solutions stay on the server: only what the exam screen shows is sent.
  const problems = paper.codingSlugs.map((s) => {
    const p = getCodingProblem(s)!;
    return {
      slug: p.slug,
      title: p.title,
      statement: p.statement,
      input: p.input,
      output: p.output,
      constraints: p.constraints,
      explain: p.explain,
      tests: p.tests,
    };
  });

  return (
    <NqtShell wide crumbs={[{ label: 'Papers', href: `${NQT_BASE}/papers` }, { label: paper.title }]}>
      <PaperRunner
        key={paper.slug}
        slug={attemptSlug(paper.slug)}
        progressKey={paperKey(paper.slug)}
        title={paper.title}
        sections={paperSections(paper)}
        problems={problems}
        codingMinutes={paper.codingMinutes}
      />
    </NqtShell>
  );
}
