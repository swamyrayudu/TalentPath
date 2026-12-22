/**
 * Runs inside the Judge0 sandbox. It gets the hidden tests through its own
 * input, so the student's program and the compile step never see them as files.
 * It prints one line per test: number, verdict, input hash, output hash.
 * With `show`, which is only for samples, the output and the error follow in base64.
 */
export const DRIVER = String.raw`import base64, hashlib, json, random, resource, subprocess, sys

spec = json.loads(base64.b64decode(sys.stdin.buffer.read()))
cmd = open('cmd').read().split()

def make(code, seed, k):
    r = random.Random(seed * 100 + k); out = []; R = r.randint
    def p(*a): out.append(' '.join(map(str, a)))
    def l(s): out.extend(map(str, s))
    def sh(s):
        s = list(s) if not isinstance(s, (set, frozenset)) else sorted(s); r.shuffle(s); return s
    g = {'random': random, 'r': r, 'k': k, 'R': R, 'p': p, 'l': l, 'sh': sh, 'ch': lambda s: r.choice(s),
         'rl': lambda a, b, n: [R(a, b) for _ in range(n)], 'z': lambda a, b: a if k < 2 else b, 'pick': lambda *f: f[k]()}
    exec(code, g)
    return '\n'.join(out) + '\n'

def big(code):
    out = []
    def pr(*a, **k): out.append(k.get('sep', ' ').join(map(str, a)) + k.get('end', '\n'))
    exec(code, {'print': pr, 'random': random, '__name__': '__main__'})
    return ''.join(out).strip('\n') + '\n'

def norm(b):
    return '\n'.join(x.rstrip() for x in b.decode('utf-8', 'replace').replace('\r', '').split('\n')).strip()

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
