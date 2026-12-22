import React from 'react';
import type { CodingProblem, FunctionSpec } from '@/lib/tcs-nqt/types';

/** Name, parameters and return value, laid out as in the official Infosys sample paper. */
function FunctionDescription({ fn }: { fn: FunctionSpec }) {
  const type = (text: string) => <span className="font-mono text-xs">({text})</span>;
  return (
    <div>
      <h3 className="font-semibold">Function description</h3>
      <div className="mt-1 space-y-2 text-muted-foreground">
        <p>
          Complete the function <code className="font-mono text-foreground">{fn.name}</code>. The code below it reads the
          input and prints the answer.
        </p>
        <p className="font-medium text-foreground">Parameters</p>
        <ul className="list-disc space-y-1 pl-5">
          {fn.params.map((p) => (
            <li key={p.name}>
              <code className="font-mono text-foreground">{p.name}</code> {type(p.type)}
              : {p.about}
            </li>
          ))}
        </ul>
        <p>
          <span className="font-medium text-foreground">Return</span> {type(fn.returns.type)}: {fn.returns.about}
        </p>
      </div>
    </div>
  );
}

/** The question itself: no hints, so the mock papers can reuse it. With `fn`, it follows the Infosys paper. */
export function ProblemText({
  problem,
  fn,
}: {
  problem: Pick<CodingProblem, 'statement' | 'input' | 'output' | 'constraints' | 'explain' | 'tests'>;
  fn?: FunctionSpec;
}) {
  const parts = fn
    ? [
        ['Constraints', problem.constraints],
        ['Input format', problem.input],
        ['Output format', problem.output],
      ]
    : [
        ['Input', problem.input],
        ['Output', problem.output],
        ['Limits', problem.constraints],
      ];

  return (
    <div className="space-y-5 text-sm leading-relaxed">
      <p className="whitespace-pre-line">{problem.statement}</p>
      {fn && <FunctionDescription fn={fn} />}
      {parts.map(([label, text]) => (
        <div key={label}>
          <h3 className="font-semibold">{label}</h3>
          <p className="mt-1 whitespace-pre-line text-muted-foreground">{text}</p>
        </div>
      ))}
      {problem.tests.slice(0, 2).map((test, i) => (
        <div key={i}>
          <h3 className="font-semibold">{fn ? 'Sample test case' : 'Sample'} {i + 1}</h3>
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
