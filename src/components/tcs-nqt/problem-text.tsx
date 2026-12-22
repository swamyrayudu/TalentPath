import React from 'react';
import type { CodingProblem } from '@/lib/tcs-nqt/types';

/** The question itself: no hints, so the mock papers can reuse it. */
export function ProblemText({ problem }: { problem: Pick<CodingProblem, 'statement' | 'input' | 'output' | 'constraints' | 'explain' | 'tests'> }) {
  return (
    <div className="space-y-5 text-sm leading-relaxed">
      <p className="whitespace-pre-line">{problem.statement}</p>
      {(
        [
          ['Input', problem.input],
          ['Output', problem.output],
          ['Limits', problem.constraints],
        ] as const
      ).map(([label, text]) => (
        <div key={label}>
          <h3 className="font-semibold">{label}</h3>
          <p className="mt-1 whitespace-pre-line text-muted-foreground">{text}</p>
        </div>
      ))}
      {problem.tests.slice(0, 2).map((test, i) => (
        <div key={i}>
          <h3 className="font-semibold">Sample {i + 1}</h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {(
              [
                ['Input', test.input],
                ['Output', test.output],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="min-w-0 rounded-xl bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <pre className="mt-1 max-h-72 overflow-auto lg:max-h-none font-mono text-xs">{text}</pre>
              </div>
            ))}
          </div>
          {i === 0 && <p className="mt-2 whitespace-pre-line text-muted-foreground">{problem.explain}</p>}
        </div>
      ))}
    </div>
  );
}
