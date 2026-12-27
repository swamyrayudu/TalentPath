import { MAKE } from './infosys/judge/make';

/**
 * Python that runs inside the visitor's browser, so it needs no compiler
 * service and has no run limit. Pyodide 0.29 is Python 3.13. It is about as
 * fast as normal Python, and plain recursion can go 100000 calls deep.
 */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/';

const SAMPLE_LIMIT_MS = 10_000;
/** Seconds for a hidden test, the same as on the compiler service. */
const SMALL_LIMIT_MS = 3_000;
const LARGE_LIMIT_MS = 8_000;
const LOAD_LIMIT_MS = 60_000;

/** Tests 1 to 6 are small. Only code that calls itself without end can go too deep there. */
const SMALL_TESTS = 6;

/** What the speed test takes on a normal laptop. A slower one gets up to three times the seconds. */
const NORMAL_SPEED_MS = 130;

const HARNESS = String.raw`
import builtins, functools, gc, hashlib, io, json, random, sys, threading, time, traceback

# There are no threads here. Code that starts one, often for a deeper recursion, runs in place.
threading.Thread.start = lambda self: self.run()
threading.Thread.join = lambda self, timeout=None: None
threading.stack_size = lambda *a: 0

# Without an upper end, code that calls itself forever would fill the memory of the laptop.
set_limit = sys.setrecursionlimit
sys.setrecursionlimit = lambda n: set_limit(min(n, 500000))

# open(0) is the input, as in a normal Python.
real_open = builtins.open
def open_input(file, *a, **k):
    if file in (0, '/dev/stdin'):
        mode = a[0] if a else k.get('mode', 'r')
        return sys.stdin.buffer if 'b' in mode else sys.stdin
    return real_open(file, *a, **k)
builtins.open = open_input

# The built-in lru_cache is written in C, and a browser stops C code that calls itself a few hundred times.
def lru_cache(maxsize=128, typed=False):
    def wrap(f):
        memo = {}
        hits = 0
        def call(*args, **kw):
            nonlocal hits
            key = (args, tuple(kw.items()), call) if kw else args
            if key in memo:
                hits += 1
                return memo[key]
            value = memo[key] = f(*args, **kw)
            return value
        functools.update_wrapper(call, f)
        call.cache_clear = memo.clear
        call.cache_info = lambda: functools._CacheInfo(hits, len(memo), None, len(memo))
        return call
    return wrap(maxsize) if callable(maxsize) else wrap
functools.lru_cache = lru_cache
functools.cache = lru_cache(None)
${MAKE}
class Output(io.BytesIO):
    # The text stays readable after sys.stdout is closed or dropped.
    def close(self): pass

def execute(code, text):
    """Output, error text, and True when the code went deeper than a browser allows."""
    saved = sys.stdin, sys.stdout, sys.stderr
    out = Output()
    sys.stdin = io.TextIOWrapper(io.BytesIO(text.encode()), encoding='utf-8')
    sys.stdout = io.TextIOWrapper(out, encoding='utf-8', write_through=True)
    sys.stderr = io.StringIO()
    set_limit(1000)
    error, deep = '', False
    try:
        exec(compile(code, 'script.py', 'exec'), {'__name__': '__main__'})
    except SystemExit as e:
        if e.code not in (None, 0): error = 'The code stopped with exit code ' + str(e.code)
    except SyntaxError as e:
        error = ''.join(traceback.format_exception_only(type(e), e))
    except BaseException as e:
        error = ''.join(traceback.format_exception(type(e), e, e.__traceback__.tb_next, limit=-8))
        # With the normal limit of 1000 calls it would also fail outside a browser.
        deep = isinstance(e, RecursionError) and sys.getrecursionlimit() > 1000
    finally:
        try: sys.stdout.flush()
        except ValueError: pass
        sys.stdin, sys.stdout, sys.stderr = saved
        set_limit(1000)
    return out.getvalue(), error, deep

def run_script(code, text):
    out, error, deep = execute(code, text)
    return json.dumps([out.decode('utf-8', 'replace')[:100000], error, deep])

def check_syntax(code):
    try: compile(code, 'script.py', 'exec')
    except (SyntaxError, ValueError) as e: return ''.join(traceback.format_exception_only(type(e), e))
    return ''

hidden = {}
def load_tests(text):
    hidden.update(json.loads(text))
    return ''

def make_test(n):
    """Make one hidden test and say if it is the right one."""
    gc.collect()
    hidden['text'] = hidden['texts'][n - 1] if n <= 6 else big(hidden['big']) if n == 9 else make(hidden['gen'], hidden['seed'], n - 7 if n < 9 else n - 8)
    return 'ok' if hashlib.md5(hidden['text'].encode()).hexdigest() == hidden['in'][n - 1] else 'different'

def run_test(code):
    out, error, deep = execute(code, hidden['text'])
    return 'deep' if deep else 'crashed' if error else hashlib.md5(norm(out).encode()).hexdigest()

def speed():
    best = 10 ** 9
    for _ in range(3):
        start = time.perf_counter()
        a = list(range(1000)); s = 0
        for i in range(500000): s += a[i % 1000] ^ i
        best = min(best, time.perf_counter() - start)
    return str(best * 1000)
`;

const WORKER = `
importScripts('${PYODIDE}pyodide.js');
let python;
loadPyodide({ indexURL: '${PYODIDE}' })
  .then((loaded) => {
    python = loaded;
    python.runPython(${JSON.stringify(HARNESS)});
    postMessage({ value: 'ready' });
  })
  .catch((e) => postMessage({ failed: String(e) }));
onmessage = ({ data }) => {
  try {
    postMessage({ value: python.globals.get(data.name)(...data.args) });
  } catch (e) {
    postMessage({ failed: String(e) });
  }
};
`;

let worker: Worker | null = null;
let loaded: Promise<void> | null = null;

function stop() {
  worker?.terminate();
  worker = null;
  loaded = null;
}

/** Wait for the next message of the worker. After an error or a timeout the worker is gone. */
function next(limitMs: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const target = worker!;
    const end = (error?: Error) => {
      clearTimeout(timer);
      target.onmessage = target.onerror = null;
      if (!error) return;
      stop();
      reject(error);
    };
    const timer = setTimeout(() => end(new Error('timeout')), limitMs);
    target.onmessage = ({ data }) => {
      if ('failed' in data) return end(new Error(data.failed));
      end();
      resolve(data.value);
    };
    target.onerror = (event) => {
      event.preventDefault();
      end(new Error(event.message || 'worker error'));
    };
  });
}

/** Start Python. It rejects when the browser cannot load it, for example offline. */
function start() {
  if (!loaded) {
    const url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }));
    worker = new Worker(url);
    loaded = next(LOAD_LIMIT_MS).then(() => URL.revokeObjectURL(url));
  }
  return loaded;
}

/** Call a function of the harness. It rejects after `limitMs`, or when the browser had to stop Python. */
function call(limitMs: number, name: string, ...args: (string | number)[]) {
  const answer = next(limitMs);
  worker!.postMessage({ name, args });
  return answer;
}

const isTimeout = (error: unknown) => error instanceof Error && error.message === 'timeout';

export interface PythonResult {
  output: string;
  error: string;
  /** The code nests its calls deeper than a browser allows, so this result says nothing. */
  tooDeep: boolean;
}

/** Run one script on one input. It rejects only when Python itself could not be loaded. */
export async function runPython(code: string, stdin: string): Promise<PythonResult> {
  await start();
  try {
    const [output, error, tooDeep] = JSON.parse(await call(SAMPLE_LIMIT_MS, 'run_script', code, stdin));
    return { output, error, tooDeep };
  } catch (e) {
    const slow = isTimeout(e);
    return {
      output: '',
      error: slow
        ? `The code did not finish in ${SAMPLE_LIMIT_MS / 1000} seconds. Check for a loop that never ends.`
        : 'The code stopped because it used too much memory or too many nested calls.',
      tooDeep: !slow,
    };
  }
}

/** How often the seconds of this laptop fit into those of a normal one, from 1 to 3. */
let slowness = 0;

/**
 * Run the hidden tests here. `answers` has the MD5 of each output, or `slow` or `crashed`.
 * `unsure` means that a browser cannot decide, so the compiler service should.
 * It rejects only when Python itself could not be loaded.
 */
export async function runHiddenTests(
  code: string,
  /** The hidden inputs, as the server sent them. */
  data: string,
  count: number,
  onTest: (n: number) => void
): Promise<{ answers: string[] } | { compileError: string } | { unsure: true }> {
  const tests = new TextDecoder().decode(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)));
  const answers: string[] = [];
  /** The worker that has the tests. A new one starts after a timeout. */
  let ready: Worker | null = null;
  /** How often the browser had to stop Python, one test after the other. */
  let stops = 0;

  for (let n = 1; n <= count; n++) {
    // Three tiny tests in a row that never end: the others would not either.
    if (stops === 3 && n === 4) return { answers: Array.from({ length: count }, (_, i) => answers[i] ?? answers[2]) };
    onTest(n);
    await start();
    if (ready !== worker) {
      await call(LOAD_LIMIT_MS, 'load_tests', tests);
      ready = worker;
    }
    if (n === 1) {
      const compileError = await call(LOAD_LIMIT_MS, 'check_syntax', code);
      if (compileError) return { compileError };
      slowness ||= Math.min(3, Math.max(1, Number(await call(LOAD_LIMIT_MS, 'speed')) / NORMAL_SPEED_MS));
    }
    if ((await call(LOAD_LIMIT_MS, 'make_test', n)) !== 'ok') return { unsure: true };

    const small = n <= SMALL_TESTS;
    let answer: string;
    try {
      answer = await call((small ? SMALL_LIMIT_MS : LARGE_LIMIT_MS) * slowness, 'run_test', code);
      stops = 0;
    } catch (e) {
      stops++;
      answer = isTimeout(e) ? 'slow' : 'deep';
    }
    if (answer === 'deep') {
      if (!small) return { unsure: true };
      answer = 'crashed';
    }
    answers.push(answer);
  }
  return { answers };
}
