import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { INFY, INFY_BASE, TESTS } from '@/lib/infosys';

export const metadata: Metadata = { title: 'Infosys SP and DSE timed tests | TalentPath' };

export default function InfosysTestsPage() {
  return (
    <NqtShell exam={INFY} crumbs={[{ label: 'Timed tests' }]}>
      <PageHeading title="Timed tests">
        Like the real test: 4 questions, 3 hours, no hints. The questions come from the practice questions here, so take a
        test before you practise its questions if you can.
      </PageHeading>
      <ul className="mt-6 space-y-3">
        {TESTS.map((test) => (
          <li key={test.slug}>
            <Link
              href={`${INFY_BASE}/tests/${test.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span>
                <span className="block text-base font-semibold tracking-tight">{test.title}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                  {test.questions.map((q) => q.title).join(', ')}
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </NqtShell>
  );
}
