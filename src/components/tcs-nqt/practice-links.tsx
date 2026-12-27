'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, ChartNoAxesColumn, RotateCcw } from 'lucide-react';

import { usePracticeStore } from '@/components/tcs-nqt/practice-store';

const BASE = '/dsasheet/tcs-nqt';

/** Ways into the notes and the learner's own report and mistakes. */
export function PracticeLinks({ className = '' }: { className?: string }) {
  const { store } = usePracticeStore();
  const mistakes = store?.mistakes.length ?? 0;
  const tests = store?.results.length ?? 0;
  const links = [
    {
      href: `${BASE}/notes`,
      icon: BookOpen,
      title: 'Notes',
      detail: 'Every topic, important ones first',
    },
    {
      href: `${BASE}/report`,
      icon: ChartNoAxesColumn,
      title: 'Your report',
      detail: tests > 0 ? `From ${tests} ${tests === 1 ? 'test' : 'tests'}: what to practise next` : 'Shows your weak topics after a test',
    },
    {
      href: `${BASE}/mistakes`,
      icon: RotateCcw,
      title: 'Your mistakes',
      detail: mistakes > 0 ? `${mistakes} to try again` : 'Wrong answers are saved here',
    },
  ];

  return (
    <div className={`grid gap-3 sm:grid-cols-3 ${className}`}>
      {links.map(({ href, icon: Icon, title, detail }) => (
        <Link
          key={href}
          href={href}
          className="group flex items-center gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
        >
          <Icon className="size-5 shrink-0" strokeWidth={1.75} />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold tracking-tight">{title}</span>
            <span className="mt-0.5 block text-sm text-muted-foreground tabular-nums">{detail}</span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>
      ))}
    </div>
  );
}
