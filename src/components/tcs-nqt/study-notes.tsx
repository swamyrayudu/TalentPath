import React from 'react';
import { Lightbulb, TriangleAlert } from 'lucide-react';

import { DataTable } from '@/components/tcs-nqt/bits';
import type { StudyNote } from '@/lib/tcs-nqt/study-notes';

const h = 'text-sm font-semibold tracking-tight';

/** Ways down a long subtopic page, for a learner who comes back only to practise. */
export function JumpLinks({ links, seconds }: { links: { id: string; label: string }[]; seconds?: number }) {
  return (
    <nav aria-label="On this page" className="mt-5 flex flex-wrap items-center gap-2 text-sm">
      {links.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          className="rounded-full border px-3 py-1.5 transition-colors hover:border-primary/40 hover:bg-muted"
        >
          {l.label}
        </a>
      ))}
      {seconds && (
        <span className="ml-1 text-xs text-muted-foreground tabular-nums">
          Aim for about {seconds < 120 ? `${seconds} seconds` : `${Math.round(seconds / 60)} minutes`} a question
        </span>
      )}
    </nav>
  );
}

/** The notes of one topic or subtopic. `overview` is for a topic: its steps say how to study it. */
export function StudyNotes({ note, overview = false }: { note: StudyNote; overview?: boolean }) {
  return (
    <div className="mt-3 space-y-6 rounded-2xl border bg-card p-5 leading-relaxed">
      <p className="font-medium">{note.line}</p>

      <section>
        <h3 className={h}>Understand it</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm">
          {note.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      {note.types.length > 0 && (
        <section>
          <h3 className={h}>Questions you will see</h3>
          <dl className="mt-2 divide-y rounded-xl border text-sm">
            {note.types.map(([name, text]) => (
              <div key={name} className="grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-5">
                <dt className="font-medium">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section>
        <h3 className={h}>{overview ? 'How to study it' : 'How to solve it'}</h3>
        <ol className="mt-2 space-y-2 text-sm">
          {note.steps.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums">
                {i + 1}
              </span>
              <span className="min-w-0">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {note.table && (
        <section>
          <h3 className={h}>Learn by heart</h3>
          <DataTable table={note.table} text />
        </section>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <section className="rounded-xl border p-4">
          <h3 className={`flex items-center gap-2 ${h}`}>
            <Lightbulb className="size-4 text-muted-foreground" strokeWidth={1.75} />
            Remember
          </h3>
          <ul className="mt-2 space-y-2 text-sm">
            {note.remember.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-4">
          <h3 className={`flex items-center gap-2 ${h}`}>
            <TriangleAlert className="size-4 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
            Where marks are lost
          </h3>
          <ul className="mt-2 space-y-2 text-sm">
            {note.traps.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
