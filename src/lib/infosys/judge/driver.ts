import { MAKE } from './make';

/**
 * Runs inside the Judge0 sandbox. It gets the hidden tests through its own
 * input, so the student's program and the compile step never see them as files.
 * It prints one line per test: number, verdict, input hash, output hash.
 * With `show`, which is only for samples, the output and the error follow in base64.
 */
export const DRIVER = String.raw`import base64, hashlib, json, random, resource, subprocess, sys

spec = json.loads(base64.b64decode(sys.stdin.buffer.read()))
cmd = open('cmd').read().split()

${MAKE}
for t in spec['tests']:
    text = t['text'] if 'text' in t else big(spec['big']) if t.get('big') else make(spec['gen'], spec['seed'], t['k'])
    cpu = spec['small'] if 'text' in t else spec['heavy']
    def limits():
        resource.setrlimit(resource.RLIMIT_CPU, (cpu, cpu + 1))
    data = text.encode()
    verdict, digest = 'ok', '-'
    shown = [b'', b'']
    try:
        p = subprocess.run(cmd, input=data, stdout=subprocess.PIPE, stderr=subprocess.PIPE if spec.get('show') else subprocess.DEVNULL, timeout=cpu + 2, preexec_fn=limits)
        shown = [p.stdout[:50000], (p.stderr or b'')[-3000:]]
        if p.returncode in (-24, -9, 152, 137): verdict = 'slow'
        elif p.returncode: verdict = 'crash'
        else: digest = hashlib.md5(norm(p.stdout).encode()).hexdigest()
    except subprocess.TimeoutExpired:
        verdict = 'slow'
    print(t['n'], verdict, hashlib.md5(data).hexdigest(), digest,
          *([base64.b64encode(x).decode() for x in shown] if spec.get('show') else []), flush=True)
`;
