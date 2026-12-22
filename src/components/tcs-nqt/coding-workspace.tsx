'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from 'next-themes';
import { Check, Loader2, Play, RotateCcw, Send, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useSheetProgress } from '@/components/dsa/use-sheet-progress';

const Editor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
      Loading editor…
    </div>
  ),
});

const LANGUAGES = [
  { value: 'python', label: 'Python', starter: '# Read with input(), print only the answer\n' },
  {
    value: 'java',
    label: 'Java',
    starter:
      'import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n    }\n}\n',
  },
  {
    value: 'cpp',
    label: 'C++',
    starter: '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n\n    return 0;\n}\n',
  },
  { value: 'c', label: 'C', starter: '#include <stdio.h>\n\nint main() {\n\n    return 0;\n}\n' },
];

type Test = { input: string; output: string };
type Result = { ok: boolean; output: string; error?: string };

const starterFor = (language: string) => LANGUAGES.find((l) => l.value === language)!.starter;
const draftKey = (slug: string, language: string) => `talentpath:nqt-code:${slug}:${language}`;

/** Remove saved code whose slug starts with `prefix`. */
export function clearDrafts(prefix: string) {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(`talentpath:nqt-code:${prefix}`))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    // Storage blocked: there is nothing saved to clear.
  }
}

const LANGUAGE_KEY = 'talentpath:nqt-language';

/** Ignore trailing spaces and blank lines at the end, as most judges do. */
const normalise = (text: string) =>
  text
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function CodingWorkspace({
  slug,
  tests,
  progressKey,
  onScore,
}: {
  slug: string;
  tests: Test[];
  progressKey: string;
  /** Called after a full submit. */
  onScore?: (passed: number, total: number) => void;
}) {
  const { resolvedTheme } = useTheme();
  const { progress, setStatus } = useSheetProgress();

  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(starterFor('python'));
  const [busy, setBusy] = useState<'run' | 'submit' | null>(null);
  const [message, setMessage] = useState('');
  const [results, setResults] = useState<Result[]>([]);

  const load = (lang: string) => {
    setLanguage(lang);
    try {
      setCode(localStorage.getItem(draftKey(slug, lang)) ?? starterFor(lang));
    } catch {
      setCode(starterFor(lang));
    }
  };

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANGUAGE_KEY);
    } catch {
      // Storage blocked: start with the default language.
    }
    load(LANGUAGES.some((l) => l.value === saved) ? saved! : 'python');
  }, [slug]);

  const save = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage full or blocked: the code stays in memory for this visit.
    }
  };

  /** One test through the shared compiler API, waiting out its rate limit. */
  const runOne = async (test: Test): Promise<Result> => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const res = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, code, stdin: test.input + '\n' }),
      });

      if (res.status === 429 && attempt < 2) {
        const wait = Number(res.headers.get('Retry-After')) || 10;
        setMessage(`The compiler allows 5 runs every 30 seconds. Continuing in ${wait} seconds.`);
        await sleep((wait + 1) * 1000);
        setMessage('');
        continue;
      }

      // A dropped connection to the judge usually works on the next try.
      if (res.status >= 500 && attempt < 2) {
        await sleep(1500);
        continue;
      }

      // The service failed, not the student's code, so no test is marked.
      if (res.status >= 500 || res.status === 429) throw new Error(`Compiler returned ${res.status}`);

      const data = await res.json();
      if (!data.success) {
        return { ok: false, output: data.output ?? '', error: data.stderr || data.error || 'The code did not run.' };
      }
      return { ok: normalise(data.output) === normalise(test.output), output: data.output };
    }
    throw new Error('Compiler busy');
  };

  const execute = async (kind: 'run' | 'submit') => {
    setBusy(kind);
    setResults([]);
    setMessage('');
    const list = kind === 'run' ? tests.slice(0, 1) : tests;
    const collected: Result[] = [];

    try {
      for (const test of list) {
        const result = await runOne(test);
        collected.push(result);
        setResults([...collected]);
        // A compile or runtime error will repeat for every test.
        if (result.error) break;
      }
      if (kind === 'submit') {
        const passed = collected.filter((r) => r.ok).length;
        if (passed === tests.length) setStatus(progressKey, 'solved');
        else if (progress[progressKey] !== 'solved') setStatus(progressKey, 'attempted');
        onScore?.(passed, tests.length);
      }
    } catch {
      setResults([]);
      setMessage('The compiler is not available right now, so this was not scored. Your code is saved. Try again in a minute.');
    } finally {
      setBusy(null);
    }
  };

  const passed = results.filter((r) => r.ok).length;

  return (
    <div className="min-w-0 rounded-2xl border bg-card">
      <div className="flex flex-wrap items-center gap-2 border-b p-3">
        <Select
          value={language}
          onValueChange={(lang) => {
            save(LANGUAGE_KEY, lang);
            load(lang);
          }}
        >
          <SelectTrigger className="w-32" aria-label="Language">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LANGUAGES.map((l) => (
              <SelectItem key={l.value} value={l.value}>
                {l.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Reset code"
          title="Reset code"
          onClick={() => {
            setCode(starterFor(language));
            save(draftKey(slug, language), starterFor(language));
          }}
        >
          <RotateCcw className="size-4" />
        </Button>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm" className="gap-2" disabled={!!busy} onClick={() => execute('run')}>
            {busy === 'run' ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}
            Run sample
          </Button>
          <Button size="sm" className="gap-2" disabled={!!busy} onClick={() => execute('submit')}>
            {busy === 'submit' ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            Submit
          </Button>
        </div>
      </div>

      <div className="h-[360px]">
        <Editor
          language={language}
          theme={resolvedTheme === 'light' ? 'light' : 'vs-dark'}
          value={code}
          onChange={(value) => {
            setCode(value ?? '');
            save(draftKey(slug, language), value ?? '');
          }}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            padding: { top: 12 },
          }}
        />
      </div>

      {(results.length > 0 || message || busy) && (
        <div className="space-y-2 border-t p-4" aria-live="polite">
          {message && <p className="text-sm text-muted-foreground">{message}</p>}
          {busy === null && results.length > 1 && (
            <p className="text-sm font-semibold">
              {passed} of {tests.length} tests passed
            </p>
          )}
          {results.map((r, i) => (
            <div key={i} className="rounded-xl border p-3 text-sm">
              <p className="flex items-center gap-2 font-medium">
                {r.ok ? (
                  <Check className="size-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <X className="size-4 text-rose-600 dark:text-rose-400" />
                )}
                Test {i + 1} {r.ok ? 'passed' : 'failed'}
              </p>
              {!r.ok && (
                <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap font-mono text-xs text-muted-foreground">
                  {r.error ?? `Input:\n${tests[i].input}\n\nExpected:\n${tests[i].output}\n\nYour output:\n${r.output}`}
                </pre>
              )}
            </div>
          ))}
          {busy && !message && <p className="text-sm text-muted-foreground">Running…</p>}
        </div>
      )}
    </div>
  );
}
