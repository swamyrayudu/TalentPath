import React from 'react';
import { Linkedin } from 'lucide-react';

import { SheetBreadcrumb, type Crumb } from '@/components/dsa/sheet-breadcrumb';

const TCS_NQT: Crumb = { label: 'TCS NQT', href: '/dsasheet/tcs-nqt' };

/** Page frame shared by every exam preparation page. */
export function NqtShell({
  exam = TCS_NQT,
  crumbs = [],
  wide = false,
  action,
  children,
}: {
  /** The exam these pages belong to. */
  exam?: Crumb;
  /** Trail below the exam. Empty on its main page. */
  crumbs?: Crumb[];
  /** Coding pages: use the full width and leave little space around. */
  wide?: boolean;
  /** Shown at the end of the breadcrumb row. */
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={`min-h-screen bg-background ${wide ? 'lg:min-h-0' : ''}`}>
      <div className={`mx-auto px-4 md:px-6 ${wide ? 'max-w-7xl py-6' : 'max-w-5xl py-8 md:py-10'}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <SheetBreadcrumb
            items={[
              { label: 'DSA Sheets', href: '/dsasheet' },
              exam,
              ...crumbs,
            ]}
          />
          {action}
        </div>
        <div className={wide ? 'mt-4' : 'mt-6'}>{children}</div>
      </div>
    </div>
  );
}

export function PageHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header>
      <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
      {children && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{children}</p>
      )}
    </header>
  );
}

/** Author credit shown on the main page of each exam sheet. */
export function DevelopedBy() {
  return (
    <p className="mt-3 text-sm text-muted-foreground">
      Developed by{' '}
      <a
        href="https://www.linkedin.com/in/rayudu-veera-venkata-swamy/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Swamy Rayudu on LinkedIn"
        className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"
      >
        Swamy Rayudu
        <Linkedin className="size-4" strokeWidth={1.75} aria-hidden />
      </a>
    </p>
  );
}
