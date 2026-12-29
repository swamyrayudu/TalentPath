import 'server-only';

import { DRIVER } from './driver';
import hiddenTests from './hidden-tests.json';
import { zip } from './zip';

/**
 * Hidden tests for one question. Tests 1–6 are stored as text. The larger ones
 * are made by a small Python program where the code runs, and `in` proves that
 * it made the right input. Python runs in the student's browser, so the inputs
 * go there. `out` must never leave the server.
 */
interface Hidden {
  seed: number;
  /** Text of tests 1–6. */
  texts: string[];
  /** Python that makes tests 7, 8, 10, 11 and 12 (k = 0 to 4). */
  gen: string;
  /** Python that prints test 9. */
  big: string;
  /** MD5 of every input. */
  in: string[];
  /** MD5 of every right answer. The answers never leave the server. */
  out: string[];
}

const HIDDEN = hiddenTests as Record<string, Hidden>;

export type Verdict = 'passed' | 'wrong' | 'slow' | 'crashed';
export type SubmitResult = { verdicts: Verdict[] } | { compileError: string };

export class DailyLimitError extends Error {}

const API = 'https://judge0-ce.p.rapidapi.com';
const HEADERS = {
  'Content-Type': 'application/json',
  'X-RapidAPI-Key': process.env.RAPID_API_KEY ?? '',
  'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
};

/** Judge0's "Multi-file program". */
const MULTI_FILE = 89;

/** The tests are split over three runs, so slow code cannot use up the time of the others. */
const GROUPS = [
  [1, 2, 3, 4, 5, 6, 7, 8],
  [9, 10],
  [11, 12],
];

const GCC = '/usr/local/gcc-9.2.0';
const JDK = '/usr/local/openjdk13/bin';
const PYTHON = '/usr/local/python-3.8.1/bin/python3';

/** `heavy` is the CPU time in seconds for one large test. */
const LANGUAGES: Record<string, { file: string; compile: string; run: string; heavy: number }> = {
  python: { file: 'script.py', compile: `${PYTHON} -m py_compile script.py`, run: `${PYTHON} script.py`, heavy: 8 },
  java: { file: 'Main.java', compile: `${JDK}/javac Main.java`, run: `${JDK}/java -Xmx512m -XX:+UseSerialGC Main`, heavy: 4 },
  cpp: { file: 'main.cpp', compile: `${GCC}/bin/g++ -O2 main.cpp`, run: './a.out', heavy: 2 },
  c: { file: 'main.c', compile: `${GCC}/bin/gcc -O2 main.c -lm`, run: './a.out', heavy: 2 },
};

/** Longest code that is accepted, in characters. */
export const MAX_CODE = 60_000;

export const canRun = (language: string) => Object.hasOwn(LANGUAGES, language);

export const canJudge = (slug: string, language: string) => Object.hasOwn(HIDDEN, slug) && canRun(language);

const encode = (text: string) => Buffer.from(text, 'utf8').toString('base64');
const decode = (text: string | null) => (text ? Buffer.from(text, 'base64').toString('utf8') : '');

async function call(path: string, init?: RequestInit) {
  const res = await fetch(API + path, { ...init, headers: HEADERS, cache: 'no-store' });
  if (res.ok) return res.json();
  const text = await res.text();
  if (res.status === 429 && /quota/i.test(text)) throw new DailyLimitError();
  throw new Error(`Judge0 returned ${res.status}`);
}

const testSpec = (hidden: Hidden, n: number) =>
  n <= 6 ? { n, text: hidden.texts[n - 1] } : n === 9 ? { n, big: true } : { n, k: n < 9 ? n - 7 : n - 8 };

/** Everything that a browser needs to run the hidden tests. The right answers are not in it. */
export function hiddenInputs(slug: string) {
  const { seed, texts, gen, big, in: hashes } = HIDDEN[slug];
  // Encoded only so that the inputs are not readable at a glance. It is no protection.
  return encode(JSON.stringify({ seed, texts, gen, big, in: hashes }));
}

/** Verdicts for a run in the browser. Each answer is the MD5 of an output, or how the test ended. */
export const checkAnswers = (slug: string, answers: string[]): Verdict[] =>
  HIDDEN[slug].out.map((right, i) => {
    const answer = answers[i];
    if (answer === 'slow' || answer === 'crashed') return answer;
    return answer === right ? 'passed' : 'wrong';
  });

type Run = { status_id: number; stdout: string | null; compile_output: string | null };

/** One "multi-file" submission: the code, the driver and the tests for the driver. */
function submission(language: string, code: string, spec: object) {
  const lang = LANGUAGES[language];
  return {
    language_id: MULTI_FILE,
    additional_files: zip({
      [lang.file]: code,
      'driver.py': DRIVER,
      cmd: lang.run,
      compile: `${lang.compile}\n`,
      run: `export LD_LIBRARY_PATH=${GCC}/lib64\n${PYTHON} driver.py\n`,
    }).toString('base64'),
    // Only the run step can read this, so a compile step has no test data to show.
    stdin: encode(encode(JSON.stringify({ small: 3, heavy: lang.heavy, ...spec }))),
    cpu_time_limit: 20,
    wall_time_limit: 30,
    memory_limit: 1024000,
    max_processes_and_or_threads: 200,
  };
}

const FIELDS = 'base64_encoded=true&fields=status_id,stdout,compile_output';

/** Ask again until every run has ended. */
async function finished(read: () => Promise<Run[]>) {
  const deadline = Date.now() + 50_000;
  for (;;) {
    if (Date.now() > deadline) throw new Error('Judge0 took too long');
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const runs = await read();
    if (runs.some((r) => r.status_id <= 2)) continue;
    if (runs.some((r) => r.status_id >= 13)) throw new Error('Judge0 internal error');
    return runs;
  }
}

/** The lines of the driver, by test number. */
const readLines = (run: Run) =>
  new Map(decode(run.stdout).split('\n').map((line) => [line.split(' ')[0], line.split(' ')]));

/** Run the code on all 12 hidden tests. Costs one batch on the compiler service. */
export async function judge(slug: string, language: string, code: string): Promise<SubmitResult> {
  const hidden = HIDDEN[slug];
  const { seed, gen, big } = hidden;

  const submissions = GROUPS.map((group) =>
    submission(language, code, { seed, gen, big, tests: group.map((n) => testSpec(hidden, n)) })
  );
  const created: { token?: string }[] = await call('/submissions/batch?base64_encoded=true', {
    method: 'POST',
    body: JSON.stringify({ submissions }),
  });
  const tokens = created.map((c) => c.token);
  if (tokens.some((t) => !t)) throw new Error('Judge0 did not accept the submission');

  const runs = await finished(async () => (await call(`/submissions/batch?tokens=${tokens.join(',')}&${FIELDS}`)).submissions);

  const failed = runs.find((r) => r.status_id === 6);
  if (failed) return { compileError: decode(failed.compile_output) || 'The code did not compile.' };

  const verdicts = runs.flatMap((run, g) => {
    const lines = readLines(run);
    return GROUPS[g].map((n): Verdict => {
      const line = lines.get(String(n));
      // The sandbox stopped before this test: time ran out, or the memory.
      if (!line) return run.status_id === 5 ? 'slow' : 'crashed';
      const [, verdict, input, output] = line;
      if (input !== hidden.in[n - 1]) throw new Error(`Hidden test ${n} of ${slug} was not made correctly`);
      if (verdict !== 'ok') return verdict === 'slow' ? 'slow' : 'crashed';
      return output === hidden.out[n - 1] ? 'passed' : 'wrong';
    });
  });
  return { verdicts };
}

export type SampleResult = { results: { output: string; error: string }[] } | { compileError: string };

/** Run the code on the visible samples. Costs one run on the compiler service, however many samples there are. */
export async function runSamples(inputs: string[], language: string, code: string): Promise<SampleResult> {
  const tests = inputs.map((text, i) => ({ n: i + 1, text: `${text}\n` }));
  const { token }: { token?: string } = await call('/submissions?base64_encoded=true', {
    method: 'POST',
    body: JSON.stringify(submission(language, code, { show: true, tests })),
  });
  if (!token) throw new Error('Judge0 did not accept the run');

  const [run] = await finished(async () => [await call(`/submissions/${token}?${FIELDS}`)]);
  if (run.status_id === 6) return { compileError: decode(run.compile_output) || 'The code did not compile.' };

  const lines = readLines(run);
  return {
    results: tests.map(({ n }) => {
      const [, verdict = 'crash', , , output = '', error = ''] = lines.get(String(n)) ?? [];
      return {
        output: decode(output),
        error: verdict === 'ok' ? '' : verdict === 'slow' ? 'The code took too long.' : decode(error) || 'The code crashed.',
      };
    }),
  };
}
