'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from 'next-themes';
import { Check, Loader2, Lock, Play, RotateCcw, Send, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LoginNote, useLogin } from '@/components/tcs-nqt/login';
import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import { runHiddenTests, runPython, type PythonResult } from '@/lib/browser-python';
import { formatCode } from '@/lib/format-code';

const Editor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
      Loading editor…
    </div>
  ),
});

const LANGUAGES = [
  { value: 'python', label: 'Python 3', starter: '# Read with input(), print only the answer\n' },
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

/** Tests that the student cannot see. The page only shows how each one ended. */
export type HiddenTests = {
  /** Runs all of them on the compiler service. */
  url: string;
  samplesUrl: string;
  /** Python runs in the browser: the inputs come from here, and the answers are compared there. */
  inputsUrl: string;
  checkUrl: string;
  slug: string;
  count: number;
};
type Verdict = 'passed' | 'wrong' | 'slow' | 'crashed';

const VERDICTS: Record<Verdict, string> = {
  passed: 'Passed',
  wrong: 'Wrong answer',
  slow: 'Too slow',
  crashed: 'Crashed',
};

/** Starter code by language. A language that is missing gets the general one. */
export type Starters = Partial<Record<string, string>>;

const generalStarter = (language: string) => LANGUAGES.find((l) => l.value === language)!.starter;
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

/** The compiler service has a daily limit for the whole site. Waiting a minute does not help. */
class DailyLimitError extends Error {}

/** A browser could not decide about this code, and the compiler service has reached its limit. */
class TooDeepError extends Error {}

/** The login ended while the page was open. */
class LoginError extends Error {}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function CodingWorkspace({
  slug,
  tests,
  progressKey,
  hidden,
  starters,
  onScore,
}: {
  slug: string;
  tests: Test[];
  progressKey: string;
  /** When set, `tests` are only samples and Submit runs these instead. */
  hidden?: HiddenTests;
  /** Starter code made for this question. */
  starters?: Starters;
  /** Called after a full submit. */
  onScore?: (passed: number, total: number) => void;
}) {
  const { resolvedTheme } = useTheme();
  const { progress, setStatus } = useSheetProgress();
  const { signedIn, signedOut, leaving, login } = useLogin();

  const starterFor = (lang: string) => starters?.[lang] ?? generalStarter(lang);

  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(starterFor('python'));
  const [busy, setBusy] = useState<'run' | 'submit' | null>(null);
  const [message, setMessage] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [verdicts, setVerdicts] = useState<Verdict[]>([]);
  const [compileError, setCompileError] = useState('');

  const load = (lang: string) => {
    setLanguage(lang);
    try {
      const draft = localStorage.getItem(draftKey(slug, lang));
      // A saved general starter holds no work, so the one for this question replaces it.
      setCode(draft === null || draft === generalStarter(lang) ? starterFor(lang) : draft);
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

  /** Post the code, waiting out the rate limit. `retry` sends it again when the service fails. */
  const post = async (url: string, body: object, retry: boolean) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, code, ...body }),
      });

      if (res.status === 401) throw new LoginError();

      if (res.status === 429 && attempt < 2) {
        const wait = Number(res.headers.get('Retry-After')) || 10;
        setMessage(`The compiler allows 5 runs every 30 seconds. Continuing in ${wait} seconds.`);
        await sleep((wait + 1) * 1000);
        setMessage('');
        continue;
      }

      if (res.status >= 500 && /daily[- ](quota|limit)/i.test(await res.clone().text())) throw new DailyLimitError();

      // A dropped connection to the judge usually works on the next try.
      if (retry && res.status >= 500 && attempt < 2) {
        await sleep(1500);
        continue;
      }

      // The service failed, not the student's code, so no test is marked.
      if (res.status >= 500 || res.status === 429) throw new Error(`Compiler returned ${res.status}`);

      return res.json();
    }
    throw new Error('Compiler busy');
  };

  /** Ask our own server, which has no limit. */
  const ask = async (url: string, body: object) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (res.status === 401) throw new LoginError();
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    return res.json();
  };

  /** One visible test through the shared compiler API. */
  const runOne = async (test: Test): Promise<Result> => {
    const data = await post('/api/compile', { stdin: test.input + '\n' }, true);
    if (!data.success) {
      return { ok: false, output: data.output ?? '', error: data.stderr || data.error || 'The code did not run.' };
    }
    return { ok: normalise(data.output) === normalise(test.output), output: data.output };
  };

  const check = (test: Test, output: string, error?: string): Result => ({
    ok: !error && normalise(output) === normalise(test.output),
    output,
    error: error || undefined,
  });

  /**
   * Samples in Python run in this browser, without any limit. Null means that Python did not load.
   * `sure` is false when the code nests its calls too deep for a browser, so the service should decide.
   */
  const runHere = async (list: Test[]): Promise<{ results: Result[]; sure: boolean } | null> => {
    const script = formatCode(code, 'python');
    const done: PythonResult[] = [];
    try {
      for (const test of list) {
        done.push(await runPython(script, test.input + '\n'));
        if (done[done.length - 1].error) break;
      }
    } catch {
      return null;
    }
    return {
      results: done.map((d, i) => check(list[i], d.output, d.error)),
      sure: !done.some((d) => d.tooDeep),
    };
  };

  /** Run the visible tests one after the other on the compiler service. */
  const runThere = async (list: Test[]) => {
    const collected: Result[] = [];
    for (const test of list) {
      const result = await runOne(test);
      collected.push(result);
      setResults([...collected]);
      // A compile or runtime error will repeat for every test.
      if (result.error) break;
    }
    return collected;
  };

  /** All samples of a question with hidden tests, in one run on the compiler service. */
  const runSamples = async ({ samplesUrl, slug }: HiddenTests): Promise<Result[]> => {
    const data = await post(samplesUrl, { slug }, false);
    if (data.compileError) return [{ ok: false, output: '', error: data.compileError }];
    if (!Array.isArray(data.results)) throw new Error('The code was not accepted');
    return data.results.map((r: { output: string; error: string }, i: number) => check(tests[i], r.output, r.error));
  };

  const score = (passed: number, total: number) => {
    if (passed === total) setStatus(progressKey, 'solved');
    else if (progress[progressKey] !== 'solved') setStatus(progressKey, 'attempted');
    onScore?.(passed, total);
  };

  /** The hidden tests in this browser, without any limit. Null or `unsure` means that the service should decide. */
  const submitHere = async ({ inputsUrl, checkUrl, slug, count }: HiddenTests) => {
    const { data } = await ask(inputsUrl, { slug });
    setMessage('Getting Python ready…');
    const run = await runHiddenTests(formatCode(code, 'python'), data, count, (n) =>
      setMessage(`Checking hidden test case ${n} of ${count}…`)
    ).catch(() => null);
    setMessage('');
    return run && 'answers' in run ? ask(checkUrl, { slug, answers: run.answers }) : run;
  };

  /** All hidden tests on the compiler service, in one call. */
  const submitThere = async ({ url, slug }: HiddenTests, unsure: boolean) => {
    try {
      return await post(url, { slug }, false);
    } catch (error) {
      throw unsure && error instanceof DailyLimitError ? new TooDeepError() : error;
    }
  };

  const submitHidden = async (tests: HiddenTests) => {
    const { count } = tests;
    const here = language === 'python' ? await submitHere(tests) : null;
    const data = here && !here.unsure ? here : await submitThere(tests, !!here?.unsure);
    if (data.compileError) setCompileError(data.compileError);
    else if (Array.isArray(data.verdicts)) setVerdicts(data.verdicts);
    else throw new Error('The code was not accepted');
    score((data.verdicts ?? []).filter((v: Verdict) => v === 'passed').length, count);
  };

  /** Empty the results box, which also closes it. */
  const clearResults = () => {
    setResults([]);
    setVerdicts([]);
    setCompileError('');
    setMessage('');
  };

  const execute = async (kind: 'run' | 'submit') => {
    if (signedOut) return login();
    setBusy(kind);
    clearResults();

    try {
      if (kind === 'run') {
        const samples = hidden ? tests : tests.slice(0, 1);
        const local = language === 'python' ? await runHere(samples) : null;
        if (local?.sure) return setResults(local.results);
        try {
          setResults(await (hidden ? runSamples(hidden) : runThere(samples)));
        } catch (error) {
          if (!local) throw error;
          setResults(local.results);
        }
      } else if (hidden) {
        await submitHidden(hidden);
      } else {
        const local = language === 'python' ? await runHere(tests) : null;
        if (local?.sure) setResults(local.results);
        const all = local?.sure ? local.results : await runThere(tests);
        score(all.filter((r) => r.ok).length, tests.length);
      }
    } catch (error) {
      setResults([]);
      setMessage(
        error instanceof LoginError
          ? 'Your login has ended. Your code is saved. Refresh the page and sign in again.'
          : error instanceof TooDeepError
          ? 'This code calls itself too deep for a browser, and the online compiler has reached its limit for today, so this was not scored. Your code is saved. Use a loop with a list instead of recursion, or try again tomorrow.'
          : error instanceof DailyLimitError
          ? kind === 'run'
            ? 'The compiler for this language has reached its limit for today. Your code is saved. Samples in Python have no limit.'
            : 'The compiler for this language has reached its limit for today, so this was not scored. Your code is saved. Submit in Python has no limit.'
          : 'The compiler is not available right now, so this was not scored. Your code is saved. Try again in a minute.'
      );
    } finally {
      setBusy(null);
    }
  };

  const passed = results.filter((r) => r.ok).length;
  const hiddenPassed = verdicts.filter((v) => v === 'passed').length;

  return (
    <div className="min-w-0 rounded-2xl border bg-card lg:flex lg:h-full lg:flex-col">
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
          <Button variant="outline" size="sm" className="gap-2" disabled={!!busy || leaving || !(signedIn || signedOut)} onClick={() => execute('run')}>
            {busy === 'run' ? <Loader2 className="size-4 animate-spin" /> : signedOut ? <Lock className="size-4" /> : <Play className="size-4" />}
            {hidden && tests.length > 1 ? 'Run samples' : 'Run sample'}
          </Button>
          <Button size="sm" className="gap-2" disabled={!!busy || leaving || !(signedIn || signedOut)} onClick={() => execute('submit')}>
            {busy === 'submit' ? <Loader2 className="size-4 animate-spin" /> : signedOut ? <Lock className="size-4" /> : <Send className="size-4" />}
            Submit
          </Button>
        </div>
      </div>

      <LoginNote className="m-3">Sign in to run and submit. Your code stays saved.</LoginNote>

      <div className="h-[360px] lg:h-auto lg:min-h-0 lg:flex-1">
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
            // At the end of the code, let the page scroll on instead of getting stuck.
            scrollbar: { alwaysConsumeMouseWheel: false },
          }}
        />
      </div>

      {(results.length > 0 || verdicts.length > 0 || compileError || message || busy) && (
        <div className="border-t lg:flex lg:max-h-[45%] lg:shrink-0 lg:flex-col">
          {/* Outside the scrolling part, so Close is always in view. */}
          <div className="flex h-11 shrink-0 items-center justify-between gap-3 pl-4 pr-2">
            <h2 className="text-xs font-medium text-muted-foreground">Test results</h2>
            {!busy && (
              <Button variant="ghost" size="sm" className="gap-1.5" onClick={clearResults}>
                <X className="size-4" />
                Close
              </Button>
            )}
          </div>
          <div
            className="space-y-2 px-4 pb-4 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:pb-20"
            aria-live="polite"
          >
          {message && <p className="text-sm text-muted-foreground">{message}</p>}
          {busy === null && results.length > 1 && (
            <p className="text-sm font-semibold">
              {passed} of {tests.length} {hidden ? 'samples' : 'tests'} passed
            </p>
          )}
          {hidden && compileError && (
            <>
              <p className="text-sm font-semibold">0 of {hidden.count} test cases passed. The code did not compile.</p>
              <pre className="overflow-auto whitespace-pre-wrap rounded-xl border p-3 font-mono text-xs text-muted-foreground">
                {compileError}
              </pre>
            </>
          )}
          {verdicts.length > 0 && (
            <>
              <p className="text-sm font-semibold">
                {hiddenPassed} of {verdicts.length} test cases passed
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {verdicts.map((v, i) => (
                  <li key={i} className="flex items-center gap-2 rounded-xl border px-3 py-2 text-sm">
                    <Lock className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                    <span className="font-medium">Test case {i + 1}</span>
                    <span
                      className={`ml-auto flex items-center gap-1.5 text-xs font-medium ${
                        v === 'passed' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {v === 'passed' ? <Check className="size-4" /> : <X className="size-4" />}
                      {VERDICTS[v]}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">
                {verdicts.includes('slow')
                  ? '“Too slow” means the input is large. Find a faster method.'
                  : 'These test cases are hidden, as in the exam. You see only the result.'}
              </p>
            </>
          )}
          {results.map((r, i) => (
            <div key={i} className="rounded-xl border p-3 text-sm">
              <p className="flex items-center gap-2 font-medium">
                {r.ok ? (
                  <Check className="size-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <X className="size-4 text-rose-600 dark:text-rose-400" />
                )}
                {hidden ? 'Sample' : 'Test'} {i + 1} {r.ok ? 'passed' : 'failed'}
              </p>
              {(!r.ok || hidden) && (
                <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap lg:max-h-none font-mono text-xs text-muted-foreground">
                  {r.error ?? `Your output:\n${normalise(r.output)}\n\nExpected:\n${tests[i].output}\n\nInput:\n${tests[i].input}`}
                </pre>
              )}
            </div>
          ))}
          {busy && !message && <p className="text-sm text-muted-foreground">
              {hidden && busy === 'submit' ? `Checking ${hidden.count} hidden test cases. This can take up to a minute.` : 'Running…'}
            </p>}
          </div>
        </div>
      )}
    </div>
  );
}
