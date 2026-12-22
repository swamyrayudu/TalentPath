'use client';

import React, { useState } from 'react';
import { Reveal } from '@/components/tcs-nqt/bits';

/** Everything that gives the answer away stays folded, so the reader tries first. */
export function SolutionPanel({
  plain,
  topic,
  note,
  approach,
  complexity,
  solution,
  solutionNote,
}: {
  plain: string;
  topic: string;
  note?: string;
  approach: string[];
  complexity: string;
  solution: { python: string; java: string };
  solutionNote?: string;
}) {
  const [language, setLanguage] = useState<'python' | 'java'>('python');

  return (
    <div className="space-y-3">
      <Reveal title="Hint: what is it really asking?">
        <p className="whitespace-pre-line text-sm leading-relaxed">{plain}</p>
        <p className="mt-4 text-sm text-muted-foreground">Technique: {topic}</p>
        {note && (
          <p className="mt-4 rounded-xl border border-amber-500/40 p-3 text-sm leading-relaxed">{note}</p>
        )}
      </Reveal>
      <Reveal title="Approach">
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          {approach.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted-foreground">Complexity: {complexity}</p>
      </Reveal>
      <Reveal title="Full solution">
        {solutionNote && <p className="mb-3 text-sm text-muted-foreground">{solutionNote}</p>}
        <div className="inline-flex rounded-full border p-1">
          {(['python', 'java'] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={language === l}
              onClick={() => setLanguage(l)}
              className={`rounded-full px-3.5 py-1 text-sm transition-colors ${
                language === l ? 'bg-muted font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {l === 'python' ? 'Python' : 'Java'}
            </button>
          ))}
        </div>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-muted/50 p-4 font-mono text-xs leading-relaxed">
          {solution[language]}
        </pre>
      </Reveal>
    </div>
  );
}
