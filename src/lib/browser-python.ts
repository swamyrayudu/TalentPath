/**
 * Python that runs inside the visitor's browser, so it needs no compiler
 * service and has no run limit. Pyodide 0.17 is Python 3.8, the same version
 * that the compiler service uses for a submit.
 */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.17.0/full/';

const TIME_LIMIT_MS = 10_000;
const LOAD_LIMIT_MS = 60_000;

/** Safe number of nested calls. */
const DEPTH = 250;

const HARNESS = String.raw`
import io, json, sys, threading, traceback

# There are no threads here. Code that starts one, often for a deeper recursion, runs in place.
threading.Thread.start = lambda self: self.run()
threading.Thread.join = lambda self, timeout=None: None
threading.stack_size = lambda *a: 0
# A browser has a small stack, and going over it would stop Python for good.
sys.setrecursionlimit(DEPTH)
sys.setrecursionlimit = lambda n: None

class Output(io.BytesIO):
    # The text stays readable after sys.stdout is closed or dropped.
    def close(self): pass

def run_script(code, text):
    saved = sys.stdin, sys.stdout, sys.stderr
    out = Output()
    sys.stdin = io.TextIOWrapper(io.BytesIO(text.encode()), encoding='utf-8')
    sys.stdout = io.TextIOWrapper(out, encoding='utf-8', write_through=True)
    sys.stderr = io.StringIO()
    error, deep = '', False
    try:
        exec(compile(code, 'script.py', 'exec'), {'__name__': '__main__'})
    except SystemExit as e:
        if e.code not in (None, 0): error = 'The code stopped with exit code ' + str(e.code)
    except SyntaxError as e:
        error = ''.join(traceback.format_exception_only(type(e), e))
    except BaseException as e:
        error = ''.join(traceback.format_exception(type(e), e, e.__traceback__.tb_next, limit=-8))
        deep = isinstance(e, RecursionError)
    finally:
        try: sys.stdout.flush()
        except ValueError: pass
        sys.stdin, sys.stdout, sys.stderr = saved
    return json.dumps([out.getvalue().decode('utf-8', 'replace')[:100000], error, deep])
`;

const WORKER = `
importScripts('${PYODIDE}pyodide.js');
const ready = loadPyodide({ indexURL: '${PYODIDE}' }).then(() => {
  self.pyodide.runPython(${JSON.stringify(HARNESS.replace('DEPTH', String(DEPTH)))});
  postMessage({ value: 'ready' });
});
ready.catch((e) => postMessage({ failed: String(e) }));
onmessage = ({ data }) => {
  try {
    postMessage({ value: JSON.parse(self.pyodide.globals.get('run_script')(data.code, data.stdin)) });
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
function next<T>(limitMs: number): Promise<T> {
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
    loaded = next<'ready'>(LOAD_LIMIT_MS).then(() => URL.revokeObjectURL(url));
  }
  return loaded;
}

export interface PythonResult {
  output: string;
  error: string;
  /** The code nests its calls deeper than a browser allows, so this result says nothing. */
  tooDeep: boolean;
}

/** Run one script on one input. It rejects only when Python itself could not be loaded. */
export async function runPython(code: string, stdin: string): Promise<PythonResult> {
  await start();
  const answer = next<[string, string, boolean]>(TIME_LIMIT_MS);
  worker!.postMessage({ code, stdin });
  try {
    const [output, error, tooDeep] = await answer;
    return { output, error, tooDeep };
  } catch (e) {
    const slow = e instanceof Error && e.message === 'timeout';
    return {
      output: '',
      error: slow
        ? `The code did not finish in ${TIME_LIMIT_MS / 1000} seconds. Check for a loop that never ends.`
        : 'The code stopped because it used too much memory or too many nested calls.',
      tooDeep: !slow,
    };
  }
}
