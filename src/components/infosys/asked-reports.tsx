import React from 'react';

import type { InfyReport } from '@/lib/infosys/types';

/** When this type of question was asked, for which role, and who says so. */
export function AskedReports({ reports }: { reports: InfyReport[] }) {
  return (
    <section className="mt-6 border-t pt-5">
      <h2 className="text-sm font-semibold">
        {reports.length > 1 ? `Reported ${reports.length} times, last: ${reports[0].when}` : `Reported once: ${reports[0].when}`}
      </h2>
      <ol className="mt-3 space-y-3">
        {reports.map((r) => (
          <li key={`${r.when} ${r.url}`} className="text-sm leading-relaxed">
            <span className="block font-medium">{r.when}</span>
            <span className="block text-muted-foreground">
              {r.role}. {r.what}.{' '}
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                {r.source}
              </a>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        These are the reports that we found, not an official count. The story, numbers and tests are ours.
      </p>
    </section>
  );
}
