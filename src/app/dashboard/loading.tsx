import React from 'react';

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-background" role="status" aria-label="Loading dashboard">
      <div className="mx-auto max-w-6xl animate-pulse px-4 py-8 md:px-6 md:py-10">
        <div className="h-9 w-64 rounded-lg bg-muted" />
        <div className="mt-2 h-4 w-80 max-w-full rounded bg-muted/60" />

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className="h-36 rounded-2xl border bg-card" />
          ))}
        </div>

        <div className="mt-8 h-28 rounded-2xl border bg-card" />

        <div className="mt-8 h-10 rounded-lg bg-muted" />
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <div className="h-72 rounded-2xl border bg-card lg:col-span-2" />
          <div className="h-72 rounded-2xl border bg-card" />
        </div>
      </div>
    </div>
  );
}
