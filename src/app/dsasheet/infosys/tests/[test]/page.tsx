import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PaperRunner } from '@/components/tcs-nqt/paper-runner';
import { NqtShell } from '@/components/tcs-nqt/shell';
import { INFY, INFY_BASE, TESTS, codeKey } from '@/lib/infosys';
import { HIDDEN_TESTS, TEST_MINUTES, testKey } from '@/lib/infosys/exam';
import { functionSpec, startersFor } from '@/lib/infosys/starter-code';

type Params = { params: Promise<{ test: string }> };

export function generateStaticParams() {
  return TESTS.map((t) => ({ test: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { test } = await params;
  return { title: `Infosys SP and DSE ${TESTS.find((t) => t.slug === test)?.title.toLowerCase() ?? 'test'} | TalentPath` };
}

export default async function InfosysTestPage({ params }: Params) {
  const { test: slug } = await params;
  const test = TESTS.find((t) => t.slug === slug);
  if (!test) notFound();

  // Solutions stay on the server: only what the exam screen shows is sent.
  const problems = test.questions.map(({ slug, title, statement, input, output, constraints, explain, tests }) => ({
    slug,
    title,
    statement,
    input,
    output,
    constraints,
    explain,
    tests,
    starters: startersFor(slug),
    fn: functionSpec({ slug, input, output }),
  }));

  return (
    <NqtShell wide exam={INFY} crumbs={[{ label: 'Timed tests', href: `${INFY_BASE}/tests` }, { label: test.title }]}>
      <PaperRunner
        key={slug}
        slug={`infosys-${slug}`}
        progressKey={testKey(slug)}
        title={test.title}
        sections={[]}
        problems={problems}
        codingMinutes={TEST_MINUTES}
        exam={{
          intro: 'Four questions, from Easy to Complex. No hints.',
          rules: [
            'One clock runs for all four questions. Move between them as you like.',
            `Submit checks ${HIDDEN_TESTS.count} hidden test cases. Submit a slow solution too: each one you pass counts.`,
            'Your code is saved. If you close the page, the clock keeps running.',
          ],
          programBase: `${INFY_BASE}/questions`,
          keyPrefix: codeKey(''),
          newTab: true,
          hidden: HIDDEN_TESTS,
        }}
      />
    </NqtShell>
  );
}
