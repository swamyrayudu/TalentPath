import React from 'react';

/**
 * Exactly fills the screen below the navbar and breadcrumb on large screens, so
 * the page itself does not scroll. The number is everything around it in `NqtShell wide`.
 */
export const FIT_SCREEN = 'lg:flex lg:h-[calc(100dvh-9.5rem)] lg:min-h-[28rem] lg:flex-col';

/** Question on the left, editor on the right. On large screens each side scrolls by itself. */
export function SplitView({ left, right, className = '' }: { left: React.ReactNode; right: React.ReactNode; className?: string }) {
  return (
    <div className={`grid gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-2 lg:grid-rows-1 ${className}`}>
      <div className="min-w-0 space-y-3 lg:overflow-y-auto lg:overscroll-contain lg:pr-2">{left}</div>
      <div className="min-w-0 lg:min-h-0">{right}</div>
    </div>
  );
}
