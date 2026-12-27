/**
 * Python that makes the large hidden tests and tidies an answer before it is
 * compared. The browser and the compiler service both use it, so a test is the
 * same in both places.
 */
export const MAKE = String.raw`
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
`;
