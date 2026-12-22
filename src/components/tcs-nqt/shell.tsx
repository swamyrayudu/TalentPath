import React from 'react';
import { SheetBreadcrumb, type Crumb } from '@/components/dsa/sheet-breadcrumb';

/** Page frame shared by every TCS NQT page. */
export function NqtShell({
  crumbs = [],
  wide = false,
  children,
}: {
  /** Trail below "TCS NQT". Empty on the hub itself. */
  crumbs?: Crumb[];
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className={`mx-auto px-4 py-8 md:px-6 md:py-10 ${wide ? 'max-w-7xl' : 'max-w-5xl'}`}>
        <SheetBreadcrumb
          items={[
            { label: 'DSA Sheets', href: '/dsasheet' },
            { label: 'TCS NQT', href: '/dsasheet/tcs-nqt' },
            ...crumbs,
          ]}
        />
        <div className="mt-6">{children}</div>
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
