import type { InfyQuestion } from '../types';

/** Our own wording and numbers. Every answer was produced by running the solutions. */
export const COMPLEX: InfyQuestion[] = [
 {
  "slug": "lanterns-of-suryagarh",
  "title": "Lanterns of Suryagarh",
  "slot": "complex",
  "topic": "Greedy matching on a tree",
  "reported": {
   "when": "Infosys sample paper, made simpler",
   "source": "Infosys sample paper",
   "url": "https://rec-test.infosys.com/iwa-web/public/instructions/Sample_Test_SP_DSE.pdf"
  },
  "statement": "The kingdom of Suryagarh has N watch towers, joined by N - 1 stone walls. Each wall joins two towers, and a guard can reach any tower from any other tower by walking on the walls. On the top of every tower there is one lantern. A lantern is either burning or dark.\n\nKing Devraj wants a bright kingdom on the harvest night, but the lanterns can be changed in one way only. A guard is sent to a wall. He goes to both ends of that wall and changes both lanterns: a burning lantern becomes dark, and a dark lantern starts to burn. He is never allowed to change only one of the two. The walls have different heights, and the guards complain about this every year.\n\nA PLAN is a set of walls, and it may be empty. One guard is sent to every wall of the PLAN. Two guards who meet on the same tower start to quarrel, so a PLAN is called PEACEFUL if no tower is an end of two different walls of the PLAN. The GLOW of a PLAN is the number of lanterns that burn in the whole kingdom after all its guards have finished. A PEACEFUL PLAN is called ROYAL if no other PEACEFUL PLAN has a larger GLOW.\n\nThere can be many ROYAL PLANS, and they do not always use the same number of walls. Every guard must be paid, so the treasurer looks only at the ROYAL PLANS with the fewest walls. Find the GLOW of a ROYAL PLAN, and the number of walls in a ROYAL PLAN that has the fewest walls.",
  "plain": "Towers are joined by walls like a network without circles, and each tower holds 1 (burning) or 0 (dark). Choose some walls and flip both ends of each chosen wall. Two chosen walls may never touch the same tower (this is PEACEFUL). First get as many 1s as possible at the end (this is ROYAL). Then, without losing any 1, use as few walls as possible. Print both numbers.",
  "note": "A wall between a burning and a dark tower changes nothing in the count, so it is only wasted money. And taking dark pairs in any order is wrong: a bad first pair in the middle can block two better pairs.",
  "input": "Line 1: N, the number of towers. They are numbered from 1 to N.\nNext N lines: one integer each, 1 if the lantern of that tower is burning, 0 if it is dark.\nNext N - 1 lines: two integers U and V, the two towers joined by a wall.",
  "output": "One line with two integers: the GLOW of a ROYAL PLAN and the fewest walls in a ROYAL PLAN.",
  "constraints": "1 ≤ N ≤ 100000",
  "explain": "Only tower 5 is burning at the start. Towers 1, 2, 3, 4 are dark and stand in one line, and 6 is dark next to 5.\nSending guards to wall 1-2 and wall 3-4 makes four dark lanterns burn, so 1 + 4 = 5 lanterns burn.\nThe PLAN with only wall 2-3 is not ROYAL. It makes 2 and 3 burn, so its GLOW is only 3.\nAdding wall 5-6 keeps the GLOW at 5, because one lantern goes out and one starts. It only adds a guard.\nSo the answer is 5 with 2 walls.",
  "tests": [
   {
    "input": "6\n0\n0\n0\n0\n1\n0\n2 3\n1 2\n3 4\n4 5\n5 6",
    "output": "5 2"
   },
   {
    "input": "3\n1\n1\n0\n1 2\n2 3",
    "output": "2 0"
   }
  ],
  "approach": [
   "Look at one wall alone. Dark and dark gives +2, burning and dark gives 0, burning and burning gives -2. So only walls between two dark towers are useful.",
   "Now we need the largest number of such walls that do not touch each other.",
   "Start from the outer ends. A dark tower with only one wall left can only be used with its parent, so use it if the parent is dark and free. This never hurts.",
   "Visit the towers from the farthest to tower 1 and do this for each tower with its parent.",
   "If P pairs were taken, print (burning at the start) + 2P and P."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    lamp = [1] + data[1:n + 1]\n    near = [[] for _ in range(n + 1)]\n    p = n + 1\n    for _ in range(n - 1):\n        u, v = data[p], data[p + 1]\n        p += 2\n        near[u].append(v)\n        near[v].append(u)\n    parent = [0] * (n + 1)\n    order = [1]\n    for u in order:\n        for v in near[u]:\n            if v != parent[u]:\n                parent[v] = u\n                order.append(v)\n    free = [x == 0 for x in lamp]      # dark and not used yet\n    pairs = 0\n    for u in reversed(order):\n        q = parent[u]\n        if q and free[u] and free[q]:\n            free[u] = free[q] = False\n            pairs += 1\n    print(sum(lamp[1:]) + 2 * pairs, pairs)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        boolean[] free = new boolean[n + 1];\n        int burning = 0;\n        for (int i = 1; i <= n; i++) {\n            int x = next();\n            burning += x;\n            free[i] = x == 0;\n        }\n        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];\n        Arrays.fill(head, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next();\n            to[cnt] = v; nxt[cnt] = head[u]; head[u] = cnt++;\n            to[cnt] = u; nxt[cnt] = head[v]; head[v] = cnt++;\n        }\n        int[] parent = new int[n + 1], order = new int[n];\n        int size = 1;\n        order[0] = 1;\n        for (int i = 0; i < size; i++) {\n            int u = order[i];\n            for (int e = head[u]; e >= 0; e = nxt[e]) {\n                if (to[e] != parent[u]) {\n                    parent[to[e]] = u;\n                    order[size++] = to[e];\n                }\n            }\n        }\n        int pairs = 0;\n        for (int i = n - 1; i > 0; i--) {\n            int u = order[i], q = parent[u];\n            if (free[u] && free[q]) {\n                free[u] = free[q] = false;\n                pairs++;\n            }\n        }\n        System.out.println((burning + 2 * pairs) + \" \" + pairs);\n    }\n}"
  }
 },
 {
  "slug": "one-kitchen-for-the-town",
  "title": "One kitchen for the town",
  "slot": "complex",
  "topic": "Rerooting on a tree",
  "statement": "The new town of Navapuram has N colonies and N - 1 roads. Every road joins two colonies and has a length in metres. The planner made the roads in such a way that there is exactly one way to go from a colony to another colony without using a road twice. The roads were painted last month, and the colour of a road means nothing.\n\nThe council will build one big public kitchen, and it must stand inside one of the colonies. Every evening each resident of the town, one by one, walks from the colony where he lives to the kitchen, eats, and walks back home. Residents of the colony that has the kitchen do not have to walk at all. Nobody carries food for another person, so two residents of the same colony make two separate walks.\n\nIshwarya works in the planning office. For a colony C she writes down the BURDEN of C. This is the total number of metres walked by all residents of the town in one evening, if the kitchen stands in C. A colony is called KIND if no colony has a smaller BURDEN.\n\nThe number of residents is not the same everywhere. Some colonies are still empty, but the kitchen may be built in an empty colony too. If there are several KIND colonies, the office takes the one with the smallest number. Find the BURDEN of the chosen colony, and the number of that colony.",
  "plain": "Choose one colony for the kitchen so that all residents together walk the least. The BURDEN of a colony is the sum over all residents of the distance from home to the kitchen and back again. Print the smallest BURDEN and the colony that has it. If more than one colony has it, take the smallest number.",
  "note": "The colony in the middle of the map is often wrong, because one crowded colony at the end can pull the kitchen to itself. Also remember that everybody walks two times, to the kitchen and back.",
  "input": "Line 1: N, the number of colonies. They are numbered from 1 to N.\nNext N lines: one integer each, the number of residents of that colony.\nNext N - 1 lines: three integers U, V and L, a road of length L between colonies U and V.",
  "output": "One line with two integers: the smallest BURDEN and the number of the chosen colony.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ residents of a colony ≤ 1000, 1 ≤ L ≤ 1000",
  "explain": "Colony 4 has 10 residents and the other three have 1 resident each.\nWith the kitchen in colony 4 the distances are 6, 4 and 1 for the residents of colonies 1, 2 and 3.\nOne way this is 6 + 4 + 1 = 11 metres, and with the way back it is 22.\nColony 3 looks more central, but there ten residents must walk 1 metre each way. Its BURDEN is 2 x (5 + 3 + 10) = 36.",
  "tests": [
   {
    "input": "4\n1\n1\n1\n10\n1 2 2\n2 3 3\n3 4 1",
    "output": "22 4"
   },
   {
    "input": "2\n3\n3\n2 1 5",
    "output": "30 1"
   }
  ],
  "approach": [
   "Finding the total again for each colony is too slow. Find it once for colony 1, then move the kitchen step by step.",
   "Count the residents under each colony, when colony 1 is the top.",
   "When the kitchen moves over a road of length L from a colony to the one below it, the people below come L nearer and all others go L farther.",
   "So new total = old total + L x (all residents - 2 x residents below).",
   "Go from the top to the bottom with this rule, keep the smallest total, and double it at the end."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    below = [0] + data[1:n + 1]\n    everyone = sum(below)\n    near = [[] for _ in range(n + 1)]\n    p = n + 1\n    for _ in range(n - 1):\n        u, v, w = data[p], data[p + 1], data[p + 2]\n        p += 3\n        near[u].append((v, w))\n        near[v].append((u, w))\n    parent = [0] * (n + 1)\n    length = [0] * (n + 1)\n    order = [1]\n    for u in order:\n        for v, w in near[u]:\n            if v != parent[u]:\n                parent[v] = u\n                length[v] = w\n                order.append(v)\n    total = [0] * (n + 1)\n    for i in range(n - 1, 0, -1):\n        u = order[i]\n        below[parent[u]] += below[u]\n        total[1] += below[u] * length[u]     # everyone below u crosses this road\n    for i in range(1, n):\n        u = order[i]\n        total[u] = total[parent[u]] + length[u] * (everyone - 2 * below[u])\n    best = min(total[1:])\n    print(2 * best, total.index(best, 1))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long[] below = new long[n + 1];\n        long everyone = 0;\n        for (int i = 1; i <= n; i++) {\n            below[i] = next();\n            everyone += below[i];\n        }\n        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n], len = new int[2 * n];\n        Arrays.fill(head, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next(), w = next();\n            to[cnt] = v; len[cnt] = w; nxt[cnt] = head[u]; head[u] = cnt++;\n            to[cnt] = u; len[cnt] = w; nxt[cnt] = head[v]; head[v] = cnt++;\n        }\n        int[] parent = new int[n + 1], up = new int[n + 1], order = new int[n];\n        int size = 1;\n        order[0] = 1;\n        for (int i = 0; i < size; i++) {\n            int u = order[i];\n            for (int e = head[u]; e >= 0; e = nxt[e]) {\n                if (to[e] != parent[u]) {\n                    parent[to[e]] = u;\n                    up[to[e]] = len[e];\n                    order[size++] = to[e];\n                }\n            }\n        }\n        long[] total = new long[n + 1];\n        for (int i = n - 1; i > 0; i--) {\n            int u = order[i];\n            below[parent[u]] += below[u];\n            total[1] += below[u] * up[u];\n        }\n        for (int i = 1; i < n; i++) {\n            int u = order[i];\n            total[u] = total[parent[u]] + up[u] * (everyone - 2 * below[u]);\n        }\n        int best = 1;\n        for (int i = 2; i <= n; i++) if (total[i] < total[best]) best = i;\n        System.out.println(2 * total[best] + \" \" + best);\n    }\n}"
  }
 },
 {
  "slug": "twins-on-the-ring",
  "title": "Twins on the ring",
  "slot": "complex",
  "topic": "Bitmask DP over pairs",
  "statement": "The space station Akash Ganga is built like a ring. It has N modules, numbered from 1 to N as you go around the ring. Two modules are TOUCHING if their numbers differ by exactly 1. Because it is a ring, module N and module 1 are TOUCHING too.\n\nN crew members came with the last shuttle, and N is always even. They are also numbered from 1 to N. On the ground they were trained two by two: members 1 and 2 are TWINS, members 3 and 4 are TWINS, members 5 and 6 are TWINS, and so on until the last two. They are not really brothers or sisters, it is only a word from the training camp.\n\nCommander Tanmay must give every member exactly one module to repair, and no module may be given to two members. The work costs oxygen, and the same module can cost different amounts for different members. The table with these costs is ready.\n\nThere is one more expense that new commanders forget. TWINS always talk to each other by cable while they work. If their two modules are TOUCHING, they use the short cable in the wall, and it costs nothing. If their two modules are not TOUCHING, a long cable must be pulled for them, and this costs F more units of oxygen. It is paid once for each such pair of TWINS, and it does not matter how far apart the two modules are.\n\nFind the smallest total amount of oxygen, for the repairs and the long cables together, that is enough to repair all modules.",
  "plain": "Give N people N jobs, one each, for the least total cost. Members 1 and 2 belong together, 3 and 4 belong together, and so on. If two people who belong together get modules that are not next to each other on the ring, you pay F extra for that pair. Module N is next to module 1.",
  "note": "The cheapest assignment without the cables can become expensive after the cables are added. And many people forget that module 1 and module N are neighbours.",
  "input": "Line 1: N, the number of members and of modules.\nLine 2: F, the oxygen for one long cable.\nNext N lines: N integers each. The j-th number in the i-th of these lines is the oxygen that member i needs to repair module j.",
  "output": "One integer, the smallest total amount of oxygen.",
  "constraints": "2 ≤ N ≤ 16, N is even\n0 ≤ F ≤ 10000, 0 ≤ each cost ≤ 10000",
  "explain": "The cheapest repairs alone are member 1 on module 1, 2 on module 3, 3 on module 2 and 4 on module 4, and they cost 4.\nBut then no TWINS are TOUCHING, so two long cables are needed: 4 + 10 + 10 = 24.\nGive module 1 to member 1 and module 4 to member 2 (1 + 3), and module 2 to member 3 and module 3 to member 4 (1 + 2).\nModules 4 and 1 are TOUCHING on the ring, and so are 2 and 3. No long cable is needed, and the total is 7.",
  "tests": [
   {
    "input": "4\n10\n1 9 2 9\n9 9 1 3\n9 1 9 9\n2 9 2 1",
    "output": "7"
   },
   {
    "input": "2\n5\n4 7\n3 8",
    "output": "10"
   }
  ],
  "approach": [
   "Trying all orders of 16 people is far too much. But it only matters which modules are already taken, not who took them.",
   "Take the TWINS pair by pair. Let best[S] be the least cost when the first pairs have taken exactly the set S of modules.",
   "The size of S tells which pair comes next. Try every two free modules a and b for this pair, in the cheaper of the two orders, and add F if a and b are not TOUCHING.",
   "The answer is best[all modules]."
  ],
  "complexity": "O(2^N x N^2) time, O(2^N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, f = data[0], data[1]\n    cost = [data[2 + i * n: 2 + i * n + n] for i in range(n)]\n    pair = []\n    for t in range(0, n, 2):\n        x, y = cost[t], cost[t + 1]\n        table = [[0] * n for _ in range(n)]\n        for a in range(n):\n            for b in range(a + 1, n):\n                c = min(x[a] + y[b], x[b] + y[a])\n                if b - a != 1 and b - a != n - 1:\n                    c += f\n                table[a][b] = c\n        pair.append(table)\n    layer = {0: 0}\n    for table in pair:\n        after = {}\n        get = after.get\n        for s, have in layer.items():\n            free = [j for j in range(n) if not s >> j & 1]\n            for i, a in enumerate(free):\n                row = table[a]\n                sa = s | 1 << a\n                for b in free[i + 1:]:\n                    key = sa | 1 << b\n                    c = have + row[b]\n                    old = get(key)\n                    if old is None or c < old:\n                        after[key] = c\n        layer = after\n    print(layer[(1 << n) - 1])\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt();\n        int f = in.nextInt();\n        int[][] cost = new int[n][n];\n        for (int[] row : cost) for (int j = 0; j < n; j++) row[j] = in.nextInt();\n        int[] best = new int[1 << n];\n        Arrays.fill(best, Integer.MAX_VALUE);\n        best[0] = 0;\n        for (int s = 0; s < best.length; s++) {\n            if (best[s] == Integer.MAX_VALUE) continue;\n            int t = Integer.bitCount(s);\n            if (t == n) break;\n            for (int a = 0; a < n; a++) {\n                if ((s >> a & 1) == 1) continue;\n                for (int b = 0; b < n; b++) {\n                    if (b == a || (s >> b & 1) == 1) continue;\n                    int gap = Math.abs(a - b);\n                    int c = best[s] + cost[t][a] + cost[t + 1][b];\n                    if (gap != 1 && gap != n - 1) c += f;\n                    int key = s | 1 << a | 1 << b;\n                    if (c < best[key]) best[key] = c;\n                }\n            }\n        }\n        System.out.println(best[best.length - 1]);\n    }\n}"
  }
 },
 {
  "slug": "trusted-file-numbers",
  "title": "Trusted file numbers",
  "slot": "complex",
  "topic": "Digit DP",
  "statement": "The state archive at Kurnool keeps very old land papers. Every file has a number, and there is exactly one file for every whole number. The numbers are written in the ordinary way, so a number never starts with 0. Long ago a clerk copied the list by hand, and he often wrote the same digit two times by mistake.\n\nBecause of this, the archive made some rules about numbers. A number is called RESTLESS if somewhere in it two digits that stand side by side are equal. All other numbers are called CALM. The same digit may come many times in a CALM number, as long as the equal digits do not touch each other. A number with only one digit is always CALM.\n\nThe WEIGHT of a number is the sum of all its digits. The head of the archive chooses one number K for the whole year. A file number is called TRUSTED if it is CALM and its WEIGHT can be divided by K with nothing left over. The value of K changes on the first day of April, but this does not matter for today’s work.\n\nNivedita must check the shelf that starts with file number L and ends with file number R. Both of these files are on her shelf, and every number between them is there too. The shelf can be extremely long, and she can not open the files one by one. Find how many files on her shelf have a TRUSTED number.",
  "plain": "Count the numbers from L to R (both included) that follow two rules. First, no two neighbouring digits are equal (CALM). Second, the sum of the digits is divisible by K. R can have 18 zeros, so you can not check each number.",
  "note": "Only equal digits that touch each other are forbidden. 101 is fine, 110 is not. And when you build numbers with fewer digits than R, the zeros in front are not digits of the number, so they must not count as equal neighbours.",
  "input": "Line 1: L, the first file number.\nLine 2: R, the last file number.\nLine 3: K.",
  "output": "One integer, the number of TRUSTED file numbers from L to R.",
  "constraints": "1 ≤ L ≤ R ≤ 1000000000000000000 (10^18)\n1 ≤ K ≤ 100",
  "explain": "K is 5. The numbers from 90 to 120 with a digit sum divisible by 5 are 91, 96, 104, 109, 113 and 118.\n113 and 118 have 1 and 1 side by side, so they are RESTLESS.\nThe other four, 91, 96, 104 and 109, are CALM and TRUSTED.\nSo the answer is 4.",
  "tests": [
   {
    "input": "90\n120\n5",
    "output": "4"
   },
   {
    "input": "1\n9\n1",
    "output": "9"
   }
  ],
  "approach": [
   "Make a function that counts the good numbers from 1 to X. The answer is count(R) - count(L - 1).",
   "First prepare a table: in how many ways can you add m more digits after the last digit d, so that neighbours differ and the new digits give a wanted remainder by K?",
   "Numbers with fewer digits than X: choose the first digit from 1 to 9 and take the rest from the table.",
   "Numbers with the same number of digits: walk along X from the left. At each place put a smaller digit and take the rest from the table, then go on with the real digit of X.",
   "Stop the walk when X itself has two equal neighbours. If the walk reaches the end, check X itself."
  ],
  "complexity": "O(D x 10 x 10 x K) time with D = 18 digits, O(D x 10 x K) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    low, high, k = map(int, sys.stdin.read().split())\n    # ways[m][d][s]: m more digits after digit d, their sum gives remainder s\n    ways = [[[1 if s == 0 else 0 for s in range(k)] for _ in range(10)]]\n    for m in range(1, 19):\n        prev = ways[-1]\n        level = []\n        for d in range(10):\n            row = [0] * k\n            for e in range(10):\n                if e != d:\n                    src = prev[e]\n                    for s in range(k):\n                        row[(s + e) % k] += src[s]\n            level.append(row)\n        ways.append(level)\n\n    def count(x):\n        if x == 0:\n            return 0\n        t = str(x)\n        n = len(t)\n        res = 0\n        for size in range(1, n):\n            for d in range(1, 10):\n                res += ways[size - 1][d][-d % k]\n        last = -1\n        total = 0\n        for i in range(n):\n            c = int(t[i])\n            for d in range(1 if i == 0 else 0, c):\n                if d != last:\n                    res += ways[n - 1 - i][d][-(total + d) % k]\n            if c == last:\n                return res\n            last = c\n            total += c\n        if total % k == 0:\n            res += 1\n        return res\n\n    print(count(high) - count(low - 1))\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    static long[][][] ways;\n    static int k;\n\n    static long count(long x) {\n        if (x == 0) return 0;\n        String t = Long.toString(x);\n        int n = t.length();\n        long res = 0;\n        for (int size = 1; size < n; size++)\n            for (int d = 1; d < 10; d++) res += ways[size - 1][d][Math.floorMod(-d, k)];\n        int last = -1, total = 0;\n        for (int i = 0; i < n; i++) {\n            int c = t.charAt(i) - '0';\n            for (int d = i == 0 ? 1 : 0; d < c; d++)\n                if (d != last) res += ways[n - 1 - i][d][Math.floorMod(-(total + d), k)];\n            if (c == last) return res;\n            last = c;\n            total += c;\n        }\n        return total % k == 0 ? res + 1 : res;\n    }\n\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        long low = in.nextLong(), high = in.nextLong();\n        k = in.nextInt();\n        ways = new long[19][10][k];\n        for (int d = 0; d < 10; d++) ways[0][d][0] = 1;\n        for (int m = 1; m < 19; m++)\n            for (int d = 0; d < 10; d++)\n                for (int e = 0; e < 10; e++) {\n                    if (e == d) continue;\n                    for (int s = 0; s < k; s++) ways[m][d][(s + e) % k] += ways[m - 1][e][s];\n                }\n        System.out.println(count(high) - count(low - 1));\n    }\n}"
  }
 },
 {
  "slug": "the-auditors-notebook",
  "title": "The auditor’s notebook",
  "slot": "complex",
  "topic": "Segment tree, best run of neighbours",
  "statement": "Sahyadri Bank has N branches, and they stand one after another along a single coast road. For every branch the head office knows its RESULT for this year. The RESULT is a whole number. It is positive if the branch earned money, negative if it lost money, and it can also be zero.\n\nThe auditor, Harpreet, uses two words of her own. A STRETCH is one branch, or several branches that follow each other on the road with no branch left out between them. The FORCE of a STRETCH is the sum of the RESULTS of all its branches. A STRETCH always has at least one branch, even in a very bad year when every branch lost money.\n\nThe RESULTS in the first list are not final. During the audit Q CORRECTIONS arrive, one after another. A CORRECTION has two numbers P and V. It means that V must be added to the RESULT of branch P as it is at that moment. V can be negative, and the same branch can be corrected many times. A CORRECTION is never cancelled later, so all the following ones are made on top of it. The bank prints each of them on blue paper and stores it for eight years.\n\nAfter each CORRECTION, and before the next one arrives, Harpreet writes one number in her notebook: the largest FORCE that any STRETCH has at that moment. She writes nothing before the first CORRECTION. Find the sum of all the numbers in her notebook after the last CORRECTION.",
  "plain": "You have a row of numbers. Q times you add V to the number at place P, and the change stays. After every change, find the largest sum of a block of neighbours (at least one number). Add up these Q answers and print the total.",
  "note": "The changes stay, so every answer uses all changes made until then. A block can not be empty: if all numbers are negative, the best block is the single largest number and not 0.",
  "input": "Line 1: N, the number of branches.\nNext N lines: one integer each, the first RESULT of the branches in road order.\nNext line: Q, the number of CORRECTIONS.\nNext Q lines: two integers P and V each, in the order in which they arrive.",
  "output": "One integer, the sum of all numbers in the notebook.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ Q ≤ 50000\n-10000 ≤ RESULT in the first list, V ≤ 10000, 1 ≤ P ≤ N",
  "explain": "The row starts as 3, -5, 4, -1.\nBranch 2 gets +4: 3, -1, 4, -1. The best STRETCH is 3 - 1 + 4 = 6.\nBranch 4 gets +3: 3, -1, 4, 2. The best STRETCH is all four branches, 8.\nBranch 1 gets -10: -7, -1, 4, 2. The best STRETCH is 4 + 2 = 6.\nThe sum is 6 + 8 + 6 = 20.",
  "tests": [
   {
    "input": "4\n3\n-5\n4\n-1\n3\n2 4\n4 3\n1 -10",
    "output": "20"
   },
   {
    "input": "2\n-3\n-2\n1\n1 -4",
    "output": "-2"
   }
  ],
  "approach": [
   "For a block of the row keep four numbers: its sum, its best run that starts at the left end, its best run that ends at the right end, and its best run anywhere.",
   "Two neighbouring blocks can be joined: the best run is in the left one, in the right one, or it is (best end of left) + (best start of right).",
   "Build a pyramid: single branches at the bottom, joined two by two up to the whole row.",
   "A correction changes only the blocks above one branch, about 16 of them. Repair these and read the best run at the top."
  ],
  "complexity": "O(N + Q log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    size = 1\n    while size < n:\n        size *= 2\n    low = -10**15\n    total = [0] * (2 * size)\n    left = [low] * (2 * size)\n    right = [low] * (2 * size)\n    best = [low] * (2 * size)\n\n    def repair(i):\n        a = 2 * i\n        b = a + 1\n        ta, tb = total[a], total[b]\n        total[i] = ta + tb\n        x, y = left[a], ta + left[b]\n        left[i] = x if x > y else y\n        x, y = right[b], tb + right[a]\n        right[i] = x if x > y else y\n        x, y, z = best[a], best[b], right[a] + left[b]\n        if y > x:\n            x = y\n        best[i] = x if x > z else z\n\n    for i in range(n):\n        v = data[1 + i]\n        total[size + i] = left[size + i] = right[size + i] = best[size + i] = v\n    for i in range(size - 1, 0, -1):\n        repair(i)\n    p = n + 1\n    q = data[p]\n    p += 1\n    answer = 0\n    for _ in range(q):\n        i = size + data[p] - 1\n        v = total[i] + data[p + 1]\n        p += 2\n        total[i] = left[i] = right[i] = best[i] = v\n        i >>= 1\n        while i:\n            repair(i)\n            i >>= 1\n        answer += best[1]\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static long[] total, left, right, best;\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    static void repair(int i) {\n        int a = 2 * i, b = a + 1;\n        total[i] = total[a] + total[b];\n        left[i] = Math.max(left[a], total[a] + left[b]);\n        right[i] = Math.max(right[b], total[b] + right[a]);\n        best[i] = Math.max(Math.max(best[a], best[b]), right[a] + left[b]);\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), size = 1;\n        while (size < n) size *= 2;\n        total = new long[2 * size];\n        left = new long[2 * size];\n        right = new long[2 * size];\n        best = new long[2 * size];\n        long low = -1000000000000000L;\n        Arrays.fill(left, low);\n        Arrays.fill(right, low);\n        Arrays.fill(best, low);\n        for (int i = 0; i < n; i++) {\n            int k = size + i;\n            total[k] = left[k] = right[k] = best[k] = next();\n        }\n        for (int i = size - 1; i > 0; i--) repair(i);\n        int q = next();\n        long answer = 0;\n        while (q-- > 0) {\n            int i = size + next() - 1;\n            long v = total[i] + next();\n            total[i] = left[i] = right[i] = best[i] = v;\n            for (i >>= 1; i > 0; i >>= 1) repair(i);\n            answer += best[1];\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "long-duty-in-the-tunnels",
  "title": "Long duty in the tunnels",
  "slot": "complex",
  "topic": "Matrix power",
  "statement": "The Moon base Chandravasi has N cabins and M tunnels. A tunnel joins two different cabins and can be used in both directions. There is at most one tunnel between two cabins. Some cabins may have no tunnel at all, because the digging is not finished.\n\nA few cabins are called SOFT, because they have a bed. The other cabins have only a steel chair. A robot called Kabir works in the base. Its duty is made of exactly K MOVES, one after another without any gap. In one MOVE the robot either goes through one tunnel to the cabin at the other end, or it stays where it is and charges its battery. It may stay only if it is in a SOFT cabin at that moment. In a cabin that is not SOFT it is forced to go through a tunnel. The robot may visit the same cabin and use the same tunnel as many times as it likes.\n\nThe DIARY of a duty is the list of cabins in which the robot is: first the starting cabin, and then its cabin after each MOVE. So a DIARY always has K + 1 entries. A duty is called PROPER if it starts in cabin A and is in cabin B after the last MOVE. It does not matter if the robot was already in B earlier.\n\nThe base controller stores one copy of the DIARY of every possible PROPER duty, and equal DIARIES are stored only once. Find how many DIARIES of PROPER duties there are, modulo 1000000007.",
  "plain": "Count the ways to go from cabin A to cabin B in exactly K moves. A move is either one tunnel, or staying in the same cabin, but staying is allowed only in SOFT cabins. You may pass through B and leave it again. Print the count modulo 1000000007.",
  "note": "It is not about the shortest way. The robot must make exactly K moves, so going forward and back again also counts, and staying counts as a move. K is too large to make the moves one by one.",
  "input": "Line 1: N, the number of cabins. They are numbered from 1 to N.\nLine 2: M, the number of tunnels.\nLine 3: K, the number of MOVES.\nLine 4: two integers A and B, the first and the last cabin.\nNext N lines: one integer each, 1 if that cabin is SOFT, 0 if not.\nNext M lines: two integers U and V, the cabins joined by a tunnel.",
  "output": "One integer, the number of DIARIES modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 30, 0 ≤ M ≤ N(N - 1)/2\n1 ≤ K ≤ 1000000000000000000 (10^18), 1 ≤ A, B ≤ N",
  "explain": "The cabins are in one line 1, 2, 3 and only cabin 2 is SOFT. The robot goes from 1 to 3 in exactly 4 MOVES.\nIt can go to 2, stay two times, then go to 3: DIARY 1 2 2 2 3.\nIt can go back once: DIARY 1 2 1 2 3.\nIt can reach 3 early and return: DIARY 1 2 3 2 3.\nThere is no other DIARY, so the answer is 3.",
  "tests": [
   {
    "input": "3\n2\n4\n1 3\n0\n1\n0\n1 2\n2 3",
    "output": "3"
   },
   {
    "input": "3\n1\n5\n1 3\n1\n1\n1\n1 2",
    "output": "0"
   }
  ],
  "approach": [
   "Make a table T where T[u][v] is 1 if one move can take the robot from u to v. A SOFT cabin has a 1 for itself.",
   "If X tells the ways for x moves and Y for y moves, then the ways for x + y moves from u to v are the sum of X[u][w] x Y[w][v] over all cabins w in the middle.",
   "So the table for 2 moves joined with itself gives 4 moves, then 8, then 16 and so on.",
   "Write K as a sum of such powers of two and use only the tables that are needed. About 60 doublings are enough.",
   "Keep only the row of cabin A as you go. It saves time."
  ],
  "complexity": "O(N^3 log K) time, O(N^2) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    mod = 1000000007\n    n, m, k, a, b = data[:5]\n    t = [[0] * n for _ in range(n)]\n    for i in range(n):\n        t[i][i] = data[5 + i]\n    p = 5 + n\n    for _ in range(m):\n        u, v = data[p] - 1, data[p + 1] - 1\n        p += 2\n        t[u][v] = t[v][u] = 1\n    row = [0] * n\n    row[a - 1] = 1\n    while k:\n        cols = list(zip(*t))\n        if k & 1:\n            row = [sum(x * y for x, y in zip(row, c)) % mod for c in cols]\n        k >>= 1\n        if k:\n            t = [[sum([x * y for x, y in zip(r, c)]) % mod for c in cols] for r in t]\n    print(row[b - 1])\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        final long mod = 1000000007L;\n        int n = in.nextInt(), m = in.nextInt();\n        long k = in.nextLong();\n        int a = in.nextInt() - 1, b = in.nextInt() - 1;\n        long[][] t = new long[n][n];\n        for (int i = 0; i < n; i++) t[i][i] = in.nextInt();\n        for (int i = 0; i < m; i++) {\n            int u = in.nextInt() - 1, v = in.nextInt() - 1;\n            t[u][v] = t[v][u] = 1;\n        }\n        long[] row = new long[n];\n        row[a] = 1;\n        while (k > 0) {\n            if ((k & 1) == 1) {\n                long[] r = new long[n];\n                for (int i = 0; i < n; i++)\n                    for (int j = 0; j < n; j++) r[j] = (r[j] + row[i] * t[i][j]) % mod;\n                row = r;\n            }\n            k >>= 1;\n            long[][] s = new long[n][n];\n            for (int i = 0; i < n; i++)\n                for (int w = 0; w < n; w++)\n                    for (int j = 0; j < n; j++) s[i][j] = (s[i][j] + t[i][w] * t[w][j]) % mod;\n            t = s;\n        }\n        System.out.println(row[b]);\n    }\n}"
  }
 },
 {
  "slug": "the-tax-walk",
  "title": "The tax walk",
  "slot": "complex",
  "topic": "Strongly connected components, longest path",
  "statement": "In the old kingdom of Vijaydurg there are N towns. They are joined by M roads, and every road is a ONE-WAY road: the king’s law says in which direction people may walk on it, and nobody may walk against it. There can be a road from town U to town V and also another road from V to U. Some towns have no road at all, and people reach them only by boat.\n\nEach town keeps one iron box with gold coins for the king. The number of coins is not the same in every town. When a tax officer enters a town for the first time, she takes all the coins, and after that the box stays empty until the next year. If she comes to the same town again, she finds nothing, but she is allowed to come again as many times as she wants.\n\nRukmini is the new tax officer. The king gives her one TOUR. For her TOUR she chooses the town where she starts, and she takes the box of that town too. Then she walks along the roads in the allowed directions, as long as she likes, and stops in any town. She may also stop in her first town without walking at all. The boats do not carry tax officers. She may use the same road many times, and she does not have to return to her first town.\n\nThe HARVEST of a TOUR is the number of coins that she holds when she stops. The old officers always looked for a TOUR that never enters a town two times, and the king was never happy with them. Find the largest HARVEST that any TOUR can have.",
  "plain": "You have towns and one-way roads. Start in any town, walk along the arrows as long as you like and stop anywhere. The coins of a town are taken once, at the first visit, but you may pass through a town many times. Print the most coins one walk can collect.",
  "note": "You may visit a town again, so if you can go round in a circle, all towns of that circle can be collected before you go on. Searching only for paths without repeated towns gives a smaller answer.",
  "input": "Line 1: N, the number of towns. They are numbered from 1 to N.\nLine 2: M, the number of roads.\nNext N lines: one integer each, the coins in the box of that town.\nNext M lines: two integers U and V, a road on which people may walk only from U to V.",
  "output": "One integer, the largest HARVEST.",
  "constraints": "1 ≤ N ≤ 50000, 0 ≤ M ≤ 100000\n1 ≤ coins ≤ 1000000000, U and V are different. The same road can appear more than once.",
  "explain": "The towns have 3, 6, 5, 4 and 12 coins.\nStart in town 4 (4 coins), go to 1 (3 coins), then to 2 (6 coins).\nGo back to 1, where the box is empty now, and walk on to 3 (5 coins). The HARVEST is 4 + 3 + 6 + 5 = 18.\nStarting in town 5 gives only 12 + 5 = 17, because no road leads into 5.\nWithout entering town 1 two times, 17 would be the best.",
  "tests": [
   {
    "input": "5\n5\n3\n6\n5\n4\n12\n4 1\n1 2\n2 1\n1 3\n5 3",
    "output": "18"
   },
   {
    "input": "3\n2\n10\n20\n25\n1 3\n2 3",
    "output": "45"
   }
  ],
  "approach": [
   "Put towns into one group if each of them can be reached from every other one of the group. Inside a group you can collect everything.",
   "Make each group one big town with the sum of its coins. Between the big towns there is no circle any more.",
   "Order the big towns so that every road goes from an earlier one to a later one. The two-pass search that finds the groups gives them in this order.",
   "best[g] = coins of g + the largest best of any group with a road into g. The answer is the largest best.",
   "Use your own stack and not deep function calls, because a chain can have 50000 towns."
  ],
  "complexity": "O(N + M) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    coins = [0] + data[2:2 + n]\n    out = [[] for _ in range(n + 1)]\n    into = [[] for _ in range(n + 1)]\n    p = 2 + n\n    for _ in range(m):\n        u, v = data[p], data[p + 1]\n        p += 2\n        out[u].append(v)\n        into[v].append(u)\n    seen = [False] * (n + 1)\n    finish = []\n    for s in range(1, n + 1):\n        if seen[s]:\n            continue\n        seen[s] = True\n        stack = [s]\n        walk = [iter(out[s])]\n        while stack:\n            for v in walk[-1]:\n                if not seen[v]:\n                    seen[v] = True\n                    stack.append(v)\n                    walk.append(iter(out[v]))\n                    break\n            else:\n                finish.append(stack.pop())\n                walk.pop()\n    group = [-1] * (n + 1)\n    best = []\n    for s in reversed(finish):\n        if group[s] >= 0:\n            continue\n        g = len(best)\n        group[s] = g\n        members = [s]\n        total = 0\n        before = 0\n        for u in members:\n            total += coins[u]\n            for v in into[u]:\n                if group[v] < 0:\n                    group[v] = g\n                    members.append(v)\n                elif group[v] != g and best[group[v]] > before:\n                    before = best[group[v]]\n        best.append(total + before)\n    print(max(best))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        long[] coins = new long[n + 1];\n        for (int i = 1; i <= n; i++) coins[i] = next();\n        int[] outHead = new int[n + 1], inHead = new int[n + 1];\n        int[] outNext = new int[m], inNext = new int[m], from = new int[m], to = new int[m];\n        Arrays.fill(outHead, -1);\n        Arrays.fill(inHead, -1);\n        for (int i = 0; i < m; i++) {\n            from[i] = next();\n            to[i] = next();\n            outNext[i] = outHead[from[i]];\n            outHead[from[i]] = i;\n            inNext[i] = inHead[to[i]];\n            inHead[to[i]] = i;\n        }\n        boolean[] seen = new boolean[n + 1];\n        int[] at = outHead.clone(), stack = new int[n + 1], finish = new int[n];\n        int done = 0;\n        for (int s = 1; s <= n; s++) {\n            if (seen[s]) continue;\n            seen[s] = true;\n            int top = 0;\n            stack[top++] = s;\n            while (top > 0) {\n                int u = stack[top - 1], e = at[u];\n                if (e < 0) {\n                    finish[done++] = u;\n                    top--;\n                } else {\n                    at[u] = outNext[e];\n                    if (!seen[to[e]]) {\n                        seen[to[e]] = true;\n                        stack[top++] = to[e];\n                    }\n                }\n            }\n        }\n        int[] group = new int[n + 1];\n        Arrays.fill(group, -1);\n        long[] best = new long[n];\n        long answer = 0;\n        int g = 0;\n        for (int i = n - 1; i >= 0; i--) {\n            if (group[finish[i]] >= 0) continue;\n            int size = 0;\n            stack[size++] = finish[i];\n            group[finish[i]] = g;\n            long total = 0, before = 0;\n            for (int j = 0; j < size; j++) {\n                int u = stack[j];\n                total += coins[u];\n                for (int e = inHead[u]; e >= 0; e = inNext[e]) {\n                    int v = from[e];\n                    if (group[v] < 0) {\n                        group[v] = g;\n                        stack[size++] = v;\n                    } else if (group[v] != g) {\n                        before = Math.max(before, best[group[v]]);\n                    }\n                }\n            }\n            best[g] = total + before;\n            answer = Math.max(answer, best[g]);\n            g++;\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "goods-over-old-bridges",
  "title": "Goods over old bridges",
  "slot": "complex",
  "topic": "Maximum spanning tree, joining groups",
  "statement": "A railway zone has N junctions and M tracks. A track joins two different junctions, and trains can run on it in both directions. The tracks are old, and every one has a bridge somewhere on it. So each track has a LOAD MARK: a train may use the track only if the weight of the whole train is not more than this mark. Two junctions can be joined by more than one track, and these tracks can have different marks.\n\nAll goods trains of the zone use the same type of engine. The engine alone weighs E tonnes. The weight of the whole train is the weight of the engine plus the weight of the goods. The wagons are so light that the railway counts them as zero. The driver’s lunch box is not counted either.\n\nFarhan plans the goods trains. He receives Q ORDERS. An ORDER names two different junctions, A and B. For each ORDER he sends exactly one train from A to B, and he is free to choose any way through the zone. The train can pass any number of other junctions, and the length of the way is not important. The train may not leave goods anywhere on the way. The STRENGTH of an ORDER is the largest weight of goods, in tonnes, that one train can bring from A to B.\n\nIf there is no way at all from A to B, the STRENGTH of the ORDER is 0. It is also 0 if the engine alone is already too heavy for every way. The ORDERS do not disturb each other, because each train runs on a different day. Find the sum of the STRENGTHS of all Q ORDERS.",
  "plain": "Each track allows only a certain total weight. For each question (A, B) choose the way from A to B whose weakest track is as strong as possible. The goods can weigh that weakest mark minus the engine weight E, but never less than 0. If there is no way, count 0. Print the sum over all questions.",
  "note": "The shortest or direct way is often weak, and a long detour can carry more. Also subtract the engine once for each question, and do not let the result go below 0.",
  "input": "Line 1: N, the number of junctions. They are numbered from 1 to N.\nLine 2: M, the number of tracks.\nLine 3: E, the weight of the engine.\nNext M lines: three integers U, V and W, a track between U and V with LOAD MARK W.\nNext line: Q, the number of ORDERS.\nNext Q lines: two integers A and B.",
  "output": "One integer, the sum of the STRENGTHS.",
  "constraints": "2 ≤ N ≤ 50000, 0 ≤ M ≤ 100000, 1 ≤ Q ≤ 50000\n1 ≤ E, W ≤ 1000000000",
  "explain": "The engine weighs 10. In the first ORDER the train goes from 1 to 3.\nThe direct track has mark 20. The way 1, 2, 3 has marks 50 and 40, so its weakest track is 40 and the goods can weigh 40 - 10 = 30.\nIn the second ORDER junction 4 has only one track with mark 5. The engine alone is too heavy, so the STRENGTH is 0.\nIn the third ORDER the track with mark 50 gives 50 - 10 = 40.\nThe sum is 30 + 0 + 40 = 70.",
  "tests": [
   {
    "input": "4\n4\n10\n1 2 50\n2 3 40\n1 3 20\n3 4 5\n3\n1 3\n1 4\n2 1",
    "output": "70"
   },
   {
    "input": "3\n2\n4\n1 2 9\n2 1 12\n2\n1 2\n2 3",
    "output": "8"
   }
  ],
  "approach": [
   "Take the tracks from the strongest to the weakest. A track that joins two groups which are still separate is useful. All other tracks are never needed.",
   "The moment when A and B come into the same group gives the answer: the mark of the track that joined them is the weakest track of the best way.",
   "To remember this, hang the top of the smaller group under the top of the larger group and store the moment and the mark on this link.",
   "Links hung in this way make a structure that is at most about 16 levels high.",
   "For a question, climb from A and B. Always climb the one whose link is older, until both meet. The last link used gives the mark."
  ],
  "complexity": "O(M log M + Q log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, engine = data[0], data[1], data[2]\n    p = 3 + 3 * m\n    tracks = sorted(zip(data[5:p:3], data[3:p:3], data[4:p:3]), reverse=True)\n    never = m + 1\n    top = list(range(n + 1))\n    size = [1] * (n + 1)\n    moment = [never] * (n + 1)\n    mark = [0] * (never + 1)\n    for t, (w, u, v) in enumerate(tracks):\n        while top[u] != u:\n            u = top[u]\n        while top[v] != v:\n            v = top[v]\n        if u != v:\n            if size[u] > size[v]:\n                u, v = v, u\n            top[u] = v\n            size[v] += size[u]\n            moment[u] = t\n            mark[t] = w\n    q = data[p]\n    p += 1\n    answer = 0\n    for _ in range(q):\n        a, b = data[p], data[p + 1]\n        p += 2\n        last = never\n        while a != b:\n            if moment[a] > moment[b]:\n                a, b = b, a\n            last = moment[a]\n            if last == never:\n                break\n            a = top[a]\n        goods = mark[last] - engine\n        if goods > 0:\n            answer += goods\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), engine = next();\n        int[][] track = new int[m][];\n        for (int i = 0; i < m; i++) track[i] = new int[]{next(), next(), next()};\n        Arrays.sort(track, (x, y) -> Integer.compare(y[2], x[2]));\n        int never = m;\n        int[] top = new int[n + 1], size = new int[n + 1], moment = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            top[i] = i;\n            size[i] = 1;\n            moment[i] = never;\n        }\n        for (int t = 0; t < m; t++) {\n            int u = track[t][0], v = track[t][1];\n            while (top[u] != u) u = top[u];\n            while (top[v] != v) v = top[v];\n            if (u == v) continue;\n            if (size[u] > size[v]) {\n                int x = u;\n                u = v;\n                v = x;\n            }\n            top[u] = v;\n            size[v] += size[u];\n            moment[u] = t;\n        }\n        int q = next();\n        long answer = 0;\n        while (q-- > 0) {\n            int a = next(), b = next(), last = never;\n            while (a != b) {\n                if (moment[a] > moment[b]) {\n                    int x = a;\n                    a = b;\n                    b = x;\n                }\n                last = moment[a];\n                if (last == never) break;\n                a = top[a];\n            }\n            if (last != never) answer += Math.max(0, track[last][2] - engine);\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "quiet-corridors",
  "title": "Quiet corridors",
  "slot": "complex",
  "topic": "Offline questions, joining groups",
  "statement": "The space station Dhruva has N rooms and M corridors. A corridor joins two different rooms, and people can walk in it in both directions. Because of a storm on the sun, there is radiation in the corridors. The instrument in every corridor shows a LEVEL, which is a whole number. The rooms have thick walls, so inside a room there is no radiation at all.\n\nThe doctors do not trust the instruments completely. For safety they have fixed one number G for the whole station, and they call it the GUARD. They imagine that the radiation in every corridor is higher than its LEVEL by exactly G. They do not change the numbers on the instruments.\n\nEvery crew member wears a suit, and every suit has a RATING. A corridor is called QUIET for a suit if the LEVEL of the corridor plus the GUARD is strictly less than the RATING of the suit. A crew member may walk only in corridors that are QUIET for his own suit. Passing many such corridors one after another is not more dangerous than passing one.\n\nThis morning the officer Sanjana got Q REQUESTS. In a REQUEST one person stands in room A, wants to go to room B, and wears a suit with RATING S. A REQUEST is called FAIR if this person can reach room B by walking only in corridors that are QUIET for that suit. Sometimes A and B are the same room. Then nobody has to walk, and the REQUEST is always FAIR. The storm does not change during the morning. Find the number of FAIR REQUESTS.",
  "plain": "You have rooms and two-way corridors, and each corridor has a number LEVEL. For a request (A, B, S) you may use only corridors with LEVEL + G < S. Can you go from A to B? Count the requests where the answer is yes. If A = B the answer is always yes.",
  "note": "Strictly less: a corridor with LEVEL + G equal to S is not allowed. And a new search through the whole station for every request is far too slow.",
  "input": "Line 1: N, the number of rooms. They are numbered from 1 to N.\nLine 2: M, the number of corridors.\nLine 3: G, the GUARD.\nNext M lines: three integers U, V and L, a corridor between rooms U and V with LEVEL L.\nNext line: Q, the number of REQUESTS.\nNext Q lines: three integers A, B and S.",
  "output": "One integer, the number of FAIR REQUESTS.",
  "constraints": "1 ≤ N ≤ 100000, 0 ≤ M ≤ 100000, 1 ≤ Q ≤ 100000\n0 ≤ G, L ≤ 1000000000, 1 ≤ S ≤ 1000000000",
  "explain": "The GUARD is 2, so the three corridors count as 3 + 2 = 5, 5 + 2 = 7 and 1 + 2 = 3.\nRequest 1 goes from 1 to 3 with RATING 8. It needs 5 < 8 and 7 < 8, so it is FAIR.\nRequest 2 is the same way with RATING 7. But 7 is not less than 7, so it is not FAIR.\nRequest 3 goes from 3 to 4 with RATING 4, and 3 < 4, so it is FAIR.\nRequest 4 starts and ends in room 2, so it is FAIR. The answer is 3.",
  "tests": [
   {
    "input": "4\n3\n2\n1 2 3\n2 3 5\n3 4 1\n4\n1 3 8\n1 3 7\n3 4 4\n2 2 1",
    "output": "3"
   },
   {
    "input": "3\n2\n0\n1 2 10\n1 2 4\n2\n2 1 5\n1 3 99",
    "output": "1"
   }
  ],
  "approach": [
   "The answers do not depend on the order of the requests, so you may answer them in a better order.",
   "Sort the requests by RATING and the corridors by LEVEL, both from small to large.",
   "Before you answer a request, open all corridors with LEVEL + G < RATING that are not open yet. Opened corridors stay open for all later requests.",
   "Keep groups of rooms that are connected by open corridors. Opening a corridor joins two groups.",
   "A request is FAIR if A and B are in the same group at that moment."
  ],
  "complexity": "O(M log M + Q log Q) time, O(N + M + Q) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, guard = data[0], data[1], data[2]\n    p = 3 + 3 * m\n    halls = sorted(zip(data[5:p:3], data[3:p:3], data[4:p:3]))\n    q = data[p]\n    p += 1\n    end = p + 3 * q\n    asked = sorted(zip(data[p + 2:end:3], data[p:end:3], data[p + 1:end:3]))\n    top = list(range(n + 1))\n    i = 0\n    fair = 0\n    for s, a, b in asked:\n        while i < m and halls[i][0] + guard < s:\n            _, u, v = halls[i]\n            i += 1\n            while top[u] != u:\n                top[u] = top[top[u]]\n                u = top[u]\n            while top[v] != v:\n                top[v] = top[top[v]]\n                v = top[v]\n            top[u] = v\n        while top[a] != a:\n            top[a] = top[top[a]]\n            a = top[a]\n        while top[b] != b:\n            top[b] = top[top[b]]\n            b = top[b]\n        if a == b:\n            fair += 1\n    print(fair)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int[] top;\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    static int find(int x) {\n        while (top[x] != x) {\n            top[x] = top[top[x]];\n            x = top[x];\n        }\n        return x;\n    }\n    static int[][] read(int count) throws IOException {\n        int[][] rows = new int[count][];\n        for (int i = 0; i < count; i++) rows[i] = new int[]{next(), next(), next()};\n        Arrays.sort(rows, (x, y) -> Integer.compare(x[2], y[2]));\n        return rows;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), guard = next();\n        int[][] halls = read(m);\n        int q = next();\n        int[][] asked = read(q);\n        top = new int[n + 1];\n        for (int i = 1; i <= n; i++) top[i] = i;\n        int i = 0, fair = 0;\n        for (int[] r : asked) {\n            while (i < m && (long) halls[i][2] + guard < r[2]) {\n                top[find(halls[i][0])] = find(halls[i][1]);\n                i++;\n            }\n            if (find(r[0]) == find(r[1])) fair++;\n        }\n        System.out.println(fair);\n    }\n}"
  }
 },
 {
  "slug": "binding-the-letters",
  "title": "Binding the letters",
  "slot": "complex",
  "topic": "Interval DP",
  "statement": "Old letters of a merchant family were found in the town of Karwar. They are now in the state archive, in N BUNDLES that lie in one row on a long table. For every BUNDLE the number of pages is known. The order of the BUNDLES follows the dates of the letters, so it is important and may never be changed.\n\nThe archive wants to have only one BUNDLE at the end. A machine does this work. In one RUN the machine takes exactly K BUNDLES that lie next to each other in the row at that moment, and binds them into one new BUNDLE. The new BUNDLE lies in the place where the K old ones were, and it has as many pages as all of them together. The machine was built for exactly K. It can not take fewer than K BUNDLES and it can not take more. The machine is green, and it was a gift from another library.\n\nA RUN is not free. The price of one RUN is one rupee for each page in the new BUNDLE, plus F rupees for the thread. A page that goes through the machine again in a later RUN must be paid again. If there is only one BUNDLE on the table from the beginning, the machine is not used at all.\n\nGopal, the librarian, may choose which BUNDLES go into the machine in each RUN. He knows that for some values of N and K it is not possible to finish with one BUNDLE, whatever he does. In this case his answer is -1. In all other cases, find the smallest total price, in rupees, to get one BUNDLE.",
  "plain": "You have a row of piles. In one step you join exactly K neighbouring piles into one pile. The step costs the pages in the new pile plus F. Go on until one pile is left. Print the smallest total cost, or -1 if you can never reach one pile. If there is one pile at the start, print 0.",
  "note": "Joining the smallest neighbours first looks natural, but it is not always the cheapest. And with K larger than 2 the last step can fail, because there are too few piles left.",
  "input": "Line 1: N, the number of BUNDLES.\nLine 2: K, the number of BUNDLES that the machine takes.\nLine 3: F, the price of the thread for one RUN.\nNext N lines: one integer each, the pages of the BUNDLES in the order of the row.",
  "output": "One integer, the smallest total price, or -1.",
  "constraints": "1 ≤ N ≤ 150, 2 ≤ K ≤ 150\n0 ≤ F ≤ 100000, 1 ≤ pages ≤ 100000",
  "explain": "The BUNDLES are 4, 3, 3, 4, and the machine takes 2 at a time.\nBind the first two: 4 + 3 = 7 pages, price 7 + 5 = 12. Bind the last two: price 12 again.\nNow 7 and 7 are left. Binding them gives 14 pages, price 14 + 5 = 19.\nThe total is 12 + 12 + 19 = 43.\nBinding the small ones 3 and 3 first gives 11 + 15 + 19 = 45, which is more.",
  "tests": [
   {
    "input": "4\n2\n5\n4\n3\n3\n4",
    "output": "43"
   },
   {
    "input": "4\n3\n2\n1\n2\n3\n4",
    "output": "-1"
   }
  ],
  "approach": [
   "Each step removes K - 1 piles. So one pile at the end is possible only if N - 1 can be divided by K - 1.",
   "The number of steps is then always (N - 1) / (K - 1), so the thread money is fixed. Only the pages must be planned.",
   "Let cost[i][j] be the least page money to press piles i to j together as far as possible.",
   "Cut the part i to j into a left part that becomes exactly one pile, and the rest. The left part can have 1, K, 2K - 1, ... piles, so its length grows by K - 1 each time.",
   "If j - i can be divided by K - 1, the whole part becomes one pile, so add its pages once more."
  ],
  "complexity": "O(N^3 / K) time, O(N^2) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k, f = data[0], data[1], data[2]\n    pages = data[3:3 + n]\n    if (n - 1) % (k - 1):\n        print(-1)\n        return\n    before = [0]\n    for x in pages:\n        before.append(before[-1] + x)\n    cost = [[0] * n for _ in range(n)]\n    for gap in range(k - 1, n):\n        for i in range(n - gap):\n            j = i + gap\n            row = cost[i]\n            c = min([row[m] + cost[m + 1][j] for m in range(i, j, k - 1)])\n            if gap % (k - 1) == 0:\n                c += before[j + 1] - before[i]\n            row[j] = c\n    print(cost[0][n - 1] + (n - 1) // (k - 1) * f)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), k = in.nextInt();\n        long f = in.nextLong();\n        long[] before = new long[n + 1];\n        for (int i = 0; i < n; i++) before[i + 1] = before[i] + in.nextInt();\n        if ((n - 1) % (k - 1) != 0) {\n            System.out.println(-1);\n            return;\n        }\n        long[][] cost = new long[n][n];\n        for (int gap = k - 1; gap < n; gap++) {\n            for (int i = 0; i + gap < n; i++) {\n                int j = i + gap;\n                long c = Long.MAX_VALUE;\n                for (int m = i; m < j; m += k - 1) c = Math.min(c, cost[i][m] + cost[m + 1][j]);\n                if (gap % (k - 1) == 0) c += before[j + 1] - before[i];\n                cost[i][j] = c;\n            }\n        }\n        System.out.println(cost[0][n - 1] + (n - 1) / (k - 1) * f);\n    }\n}"
  }
 },
 {
  "slug": "two-surveyors",
  "title": "Two surveyors",
  "slot": "complex",
  "topic": "DP over two positions",
  "statement": "Princess Charulata wants to know her land better. The land is a table of FIELDS with R rows and C columns. Row 1 is in the north and row R is in the south. In some FIELDS there is an old well, and nobody may step on such a FIELD. In every other FIELD there is a jar with some gold coins, and a jar can also be empty.\n\nShe sends two surveyors, Hari and Moin. Hari begins in row 1, column 1. Moin begins in row 1, column C. The rainy season starts soon, so they must always go south. When they walk, both make one STEP at the same time. In one STEP a surveyor goes to the next row, and there he may choose the same column as before, or the column directly to the left of it, or the column directly to the right of it. He can not leave the table. They stop when both have reached row R, and it does not matter in which columns they stop.\n\nA surveyor takes all coins from every FIELD on which he stands, also from his first FIELD and from his last one. If both stand on the same FIELD at the same time, the jar is opened only one time and they share its coins. This is allowed as often as they like. They are friends, so it is also allowed that their ways cross. Hari is taller than Moin, but both walk with the same speed.\n\nA JOURNEY is called SAFE if no surveyor ever stands on a FIELD with a well. If no SAFE JOURNEY exists, the princess writes -1. If there is one, find the largest number of coins that the two surveyors can bring together from a SAFE JOURNEY.",
  "plain": "Two people walk down a grid at the same time, one from the top left corner and one from the top right corner. In each step they go one row down and move at most one column to the side. They collect the numbers. If both stand on the same cell, it counts once. Cells with -1 are forbidden. Print the largest total, or -1 if it is impossible.",
  "note": "Finding the best way for the first person and then the best way for the second person with what is left does not always give the best total. Both must be planned together, and a shared cell counts only once.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nNext R lines: C integers each, the coins in the FIELDS of that row. The number -1 means a well.",
  "output": "One integer, the largest number of coins, or -1.",
  "constraints": "1 ≤ R ≤ 60, 1 ≤ C ≤ 40\n0 ≤ coins ≤ 100000",
  "explain": "In row 1 Hari takes 3 and Moin takes 1.\nIn row 2 Hari goes to the 9 and Moin to the 2 on the right. If both go to the 9, they get only 9 and not 18.\nIn row 3 one of them takes the 8 and the other one takes a 1.\nThe total is 3 + 1 + 9 + 2 + 8 + 1 = 24.",
  "tests": [
   {
    "input": "3\n3\n3 1 1\n2 9 2\n1 8 1",
    "output": "24"
   },
   {
    "input": "3\n2\n5 5\n-1 -1\n7 7",
    "output": "-1"
   }
  ],
  "approach": [
   "Both are always in the same row, so a state is only the two columns: Hari in column a, Moin in column b.",
   "best[a][b] is the largest number of coins so far when they stand there. At the start only best[1][C] exists.",
   "For the next row, each of the two has 3 choices, so look at 9 old states for every new state and take the best one.",
   "Add the two jars, or only one jar if a = b. Skip a state if one of the two columns has a well.",
   "After row R take the largest value. If no state is left, print -1."
  ],
  "complexity": "O(R x C^2 x 9) time, O(C^2) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    rows, c = data[0], data[1]\n    none = -10**9\n    # one extra column on both sides, so that we never leave the table\n    best = [[none] * (c + 2) for _ in range(c + 2)]\n    first = data[2:2 + c]\n    if first[0] >= 0 and first[-1] >= 0:\n        best[1][c] = first[0] + (first[-1] if c > 1 else 0)\n    for i in range(1, rows):\n        row = data[2 + i * c: 2 + i * c + c]\n        # best old value over the 3 choices of the second walker\n        wide = [[none] + [max(b[j - 1], b[j], b[j + 1]) for j in range(1, c + 1)] + [none] for b in best]\n        fresh = [[none] * (c + 2) for _ in range(c + 2)]\n        for a in range(1, c + 1):\n            x = row[a - 1]\n            if x < 0:\n                continue\n            w0, w1, w2 = wide[a - 1], wide[a], wide[a + 1]\n            line = fresh[a]\n            for b in range(1, c + 1):\n                y = row[b - 1]\n                if y < 0:\n                    continue\n                old = max(w0[b], w1[b], w2[b])\n                if old >= 0:\n                    line[b] = old + (x if a == b else x + y)\n        best = fresh\n    answer = max(max(line) for line in best)\n    print(answer if answer >= 0 else -1)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int rows = in.nextInt(), c = in.nextInt();\n        int[][] g = new int[rows][c];\n        for (int[] row : g) for (int j = 0; j < c; j++) row[j] = in.nextInt();\n        int[][] best = new int[c][c];\n        for (int[] line : best) Arrays.fill(line, -1);\n        if (g[0][0] >= 0 && g[0][c - 1] >= 0) best[0][c - 1] = g[0][0] + (c > 1 ? g[0][c - 1] : 0);\n        for (int i = 1; i < rows; i++) {\n            int[][] fresh = new int[c][c];\n            for (int a = 0; a < c; a++) {\n                for (int b = 0; b < c; b++) {\n                    fresh[a][b] = -1;\n                    if (g[i][a] < 0 || g[i][b] < 0) continue;\n                    int old = -1;\n                    for (int p = Math.max(0, a - 1); p <= Math.min(c - 1, a + 1); p++)\n                        for (int q = Math.max(0, b - 1); q <= Math.min(c - 1, b + 1); q++)\n                            old = Math.max(old, best[p][q]);\n                    if (old >= 0) fresh[a][b] = old + g[i][a] + (a == b ? 0 : g[i][b]);\n                }\n            }\n            best = fresh;\n        }\n        int answer = -1;\n        for (int[] line : best) for (int x : line) answer = Math.max(answer, x);\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "the-last-hatch",
  "title": "The last hatch",
  "slot": "complex",
  "topic": "BFS with a set of keys",
  "statement": "Anushka is alone in an old space station. The floor of the station is a table of squares with R rows and C columns. In one STEP she goes from her square to a square that shares a side with it, so she can go up, down, left or right. She can not leave the table or enter a wall.\n\nEach square is one character on her map. A dot is an empty square and the sign # is a wall. The sign @ is the square where she stands now, and the sign * is the HATCH that leads outside. There is exactly one @ and exactly one * on the map. After she leaves the square @, it is like an empty square.\n\nA small letter from a to f is a CARD of that KIND. When she enters the square, she takes the CARD without losing any time, and she keeps it until the end. A CARD of the same KIND can lie on more than one square, and a second CARD of a KIND that she already has gives her nothing new. A capital letter from A to F is a door. She may enter the square of a door only if she already has a CARD of the KIND with the same letter. A CARD is not used up, so it opens all doors of its letter. The doors are painted yellow.\n\nThe HATCH is special. It opens only if she stands on it and has CARDS of at least T different KINDS at that moment. If she has fewer, nothing bad happens. She may walk over the HATCH like over an empty square and come back later. Find the smallest number of STEPS after which the HATCH can open, or -1 if it can never open.",
  "plain": "Walk in a grid from @ to * with the fewest steps. Small letters are keys that you pick up and keep. Capital letters are doors that need the key with the same letter. When you arrive at *, you need at least T different kinds of keys, or it does not open and you must go on. Print the fewest steps, or -1.",
  "note": "Sometimes you must walk away from the exit to get a card and then come back over the same squares. So a square may be visited again when you hold more cards. Two cards with the same letter count as one kind.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: T, the number of different KINDS that the HATCH needs.\nNext R lines: C characters each, the rows of the map.",
  "output": "One integer, the smallest number of STEPS, or -1.",
  "constraints": "1 ≤ R, C ≤ 40, 2 ≤ R x C\n0 ≤ T ≤ 6",
  "explain": "Anushka needs 2 KINDS. She goes down 2 squares and right 2 squares to take card a, which is 4 STEPS.\nShe goes right 2 more squares to take card b. Now it is 6 STEPS and she has 2 KINDS.\nThe square above b is a wall, so she goes left 1, up 2 and right 1 to the HATCH, which is 4 STEPS.\nThe total is 10. The HATCH could be reached after 8 STEPS, but only with one KIND, and then it stays closed.",
  "tests": [
   {
    "input": "3\n5\n2\n@.A.*\n.##.#\n..a.b",
    "output": "10"
   },
   {
    "input": "1\n3\n0\n@A*",
    "output": "-1"
   }
  ],
  "approach": [
   "Search step by step from the start, all places with 1 step, then with 2 steps, and so on. The first time the goal is reached is the shortest.",
   "But a place alone is not enough to describe where you are in the story. The cards in your hand matter too.",
   "So use the state (square, set of cards). With 6 kinds there are 64 sets, so there are at most 40 x 40 x 64 states.",
   "Entering a card square gives a new set. Entering a door needs its card in the set.",
   "The goal is the state on * with at least T kinds in the set. If the search ends without it, print -1."
  ],
  "complexity": "O(R x C x 64) time and space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols, need = int(data[0]), int(data[1]), int(data[2])\n    w = cols + 2\n    area = '#' * w + ''.join('#' + line + '#' for line in data[3:3 + rows]) + '#' * w\n    card = [1 << 'abcdef'.index(ch) if ch in 'abcdef' else 0 for ch in area]\n    door = [1 << 'ABCDEF'.index(ch) if ch in 'ABCDEF' else 0 for ch in area]\n    start, goal = area.index('@'), area.index('*')\n    seen = bytearray(len(area) * 64)\n    seen[start * 64] = 1\n    now = [(start, 0)]\n    steps = 0\n    while now:\n        steps += 1\n        later = []\n        for at, have in now:\n            for to in (at - w, at + w, at - 1, at + 1):\n                if area[to] == '#' or door[to] & ~have:\n                    continue\n                cards = have | card[to]\n                key = to * 64 + cards\n                if seen[key]:\n                    continue\n                seen[key] = 1\n                if to == goal and bin(cards).count('1') >= need:\n                    print(steps)\n                    return\n                later.append((to, cards))\n        now = later\n    print(-1)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int rows = in.nextInt(), cols = in.nextInt(), need = in.nextInt();\n        char[][] g = new char[rows][];\n        int[] dist = new int[rows * cols * 64];\n        Arrays.fill(dist, -1);\n        int[] queue = new int[dist.length];\n        int head = 0, tail = 0;\n        for (int i = 0; i < rows; i++) {\n            g[i] = in.next().toCharArray();\n            for (int j = 0; j < cols; j++) {\n                if (g[i][j] == '@') {\n                    queue[tail++] = (i * cols + j) * 64;\n                    dist[queue[0]] = 0;\n                }\n            }\n        }\n        int[] dx = {1, -1, 0, 0}, dy = {0, 0, 1, -1};\n        while (head < tail) {\n            int s = queue[head++], have = s % 64, x = s / 64 / cols, y = s / 64 % cols;\n            if (g[x][y] == '*' && Integer.bitCount(have) >= need) {\n                System.out.println(dist[s]);\n                return;\n            }\n            for (int d = 0; d < 4; d++) {\n                int a = x + dx[d], b = y + dy[d];\n                if (a < 0 || b < 0 || a >= rows || b >= cols || g[a][b] == '#') continue;\n                char ch = g[a][b];\n                int cards = have;\n                if (ch >= 'A' && ch <= 'F' && (have >> (ch - 'A') & 1) == 0) continue;\n                if (ch >= 'a' && ch <= 'f') cards |= 1 << (ch - 'a');\n                int t = (a * cols + b) * 64 + cards;\n                if (dist[t] < 0) {\n                    dist[t] = dist[s] + 1;\n                    queue[tail++] = t;\n                }\n            }\n        }\n        System.out.println(-1);\n    }\n}"
  }
 },
 {
  "slug": "seats-for-the-group",
  "title": "Seats for the group",
  "slot": "complex",
  "topic": "Segment tree, range add and range maximum",
  "statement": "A special train runs once a year along the coast. It stops at N stations, numbered from 1 to N in the order of the way. The part of the way between two stations that follow each other is called a SECTION, so there are N - 1 SECTIONS. The train has C seats. Standing is not allowed, so in every SECTION there can be at most C passengers in the train.\n\nThomas sells the tickets in the office at the first station. People do not come alone, they come in groups. A REQUEST has three numbers A, B and G. It means that a group of G persons wants to enter the train at station A and leave it at station B, where B comes later than A on the way. At a station, the passengers who leave always go out first, and only then the new passengers come in. A passenger may have to change to another seat during the trip, and nobody minds this. Children need a seat of their own.\n\nQ REQUESTS come one after another, and Thomas must answer each of them at once. He does not know which REQUESTS will come later, and he never takes back an answer. His rule is simple. If the whole group can travel all the way from A to B together with all groups that he ACCEPTED before, he ACCEPTS the REQUEST. If even one person of the group has no seat in even one SECTION, he refuses the whole group. A refused group goes home, takes no seats, and does not come again.\n\nThomas has no rule about who is a better customer. Find the number of REQUESTS that he ACCEPTS.",
  "plain": "A train has C seats in every part of the way. Requests come one by one: G persons from station A to station B. Accept a request if after adding G persons no part between A and B has more than C passengers, otherwise ignore it. Accepted groups keep their seats. Count the accepted requests.",
  "note": "The persons who leave at B free their seats before new persons enter at B, so a trip from A to B does not use the part after B. And you must follow the order of the requests, you may not choose the best ones.",
  "input": "Line 1: N, the number of stations.\nLine 2: C, the number of seats.\nLine 3: Q, the number of REQUESTS.\nNext Q lines: three integers A, B and G, in the order in which the REQUESTS come.",
  "output": "One integer, the number of ACCEPTED REQUESTS.",
  "constraints": "2 ≤ N ≤ 50000, 1 ≤ C ≤ 1000000000, 1 ≤ Q ≤ 30000\n1 ≤ A < B ≤ N, 1 ≤ G ≤ 1000000000",
  "explain": "There are 5 seats. The group of 3 from 1 to 3 is ACCEPTED. It uses SECTIONS 1-2 and 2-3.\nThe group of 3 from 2 to 4 needs SECTION 2-3 too, and 3 + 3 = 6 is more than 5, so it is refused.\nThe group of 4 from 3 to 5 is ACCEPTED, because the first group leaves at station 3.\nThe group of 2 from 1 to 3 is ACCEPTED (3 + 2 = 5), and the group of 2 from 4 to 5 is refused (4 + 2 = 6).\nSo 3 REQUESTS are ACCEPTED.",
  "tests": [
   {
    "input": "5\n5\n5\n1 3 3\n2 4 3\n3 5 4\n1 3 2\n4 5 2",
    "output": "3"
   },
   {
    "input": "3\n2\n2\n1 2 3\n1 3 2",
    "output": "1"
   }
  ],
  "approach": [
   "For every section keep the number of passengers. A request needs the largest number over its sections A to B - 1.",
   "If this largest number plus G is at most C, add G to all these sections.",
   "Doing this section by section is too slow for long trips, so build a pyramid of blocks over the row of sections.",
   "Each block keeps the largest number inside it, and an extra amount that was added to the whole block at once.",
   "Any range is made of a few blocks, about 2 on each level. So one question and one adding need about 16 levels each."
  ],
  "complexity": "O(N + Q log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, c, q = data[0], data[1], data[2]\n    size = 1\n    while size < n + 1:\n        size *= 2\n    high = [0] * (2 * size)     # largest number in the block, with its own extra\n    extra = [0] * (2 * size)    # added to the whole block\n    p = 3\n    accepted = 0\n    for _ in range(q):\n        a, b, g = data[p], data[p + 1], data[p + 2]\n        p += 3\n        if g > c:\n            continue\n        # sections a .. b-1, with one free place on each side\n        x = size + a - 1\n        y = size + b\n        s = t = -10**15         # nothing seen yet on this side\n        while x ^ y ^ 1:\n            if not x & 1 and high[x + 1] > s:\n                s = high[x + 1]\n            if y & 1 and high[y - 1] > t:\n                t = high[y - 1]\n            x >>= 1\n            y >>= 1\n            s += extra[x]\n            t += extra[y]\n        if t > s:\n            s = t\n        x >>= 1\n        while x:\n            s += extra[x]\n            x >>= 1\n        if s + g > c:\n            continue\n        accepted += 1\n        x = size + a - 1\n        y = size + b\n        while x ^ y ^ 1:\n            if not x & 1:\n                high[x + 1] += g\n                extra[x + 1] += g\n            if y & 1:\n                high[y - 1] += g\n                extra[y - 1] += g\n            x >>= 1\n            y >>= 1\n            i, j = high[2 * x], high[2 * x + 1]\n            high[x] = (i if i > j else j) + extra[x]\n            i, j = high[2 * y], high[2 * y + 1]\n            high[y] = (i if i > j else j) + extra[y]\n        x >>= 1\n        while x:\n            i, j = high[2 * x], high[2 * x + 1]\n            high[x] = (i if i > j else j) + extra[x]\n            x >>= 1\n    print(accepted)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static long[] high, extra;\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    static long ask(int node, int lo, int hi, int a, int b) {\n        if (b < lo || hi < a) return 0;\n        if (a <= lo && hi <= b) return high[node];\n        int mid = (lo + hi) / 2;\n        return extra[node] + Math.max(ask(2 * node, lo, mid, a, b), ask(2 * node + 1, mid + 1, hi, a, b));\n    }\n    static void add(int node, int lo, int hi, int a, int b, int g) {\n        if (b < lo || hi < a) return;\n        if (a <= lo && hi <= b) {\n            high[node] += g;\n            extra[node] += g;\n            return;\n        }\n        int mid = (lo + hi) / 2;\n        add(2 * node, lo, mid, a, b, g);\n        add(2 * node + 1, mid + 1, hi, a, b, g);\n        high[node] = extra[node] + Math.max(high[2 * node], high[2 * node + 1]);\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), c = next(), q = next(), accepted = 0;\n        high = new long[4 * n];\n        extra = new long[4 * n];\n        while (q-- > 0) {\n            int a = next(), b = next() - 1, g = next();\n            if (ask(1, 1, n - 1, a, b) + g <= c) {\n                add(1, 1, n - 1, a, b, g);\n                accepted++;\n            }\n        }\n        System.out.println(accepted);\n    }\n}"
  }
 },
 {
  "slug": "the-photo-wall",
  "title": "The photo wall",
  "slot": "complex",
  "topic": "Counting longest increasing subsequences",
  "statement": "The city archive of Bhopal has a long corridor, and N old photos hang there in one row, from left to right. Under each photo there is a small card with the YEAR in which it was taken. The photos were hung in the order in which people brought them, so the YEARS go up and down without any system. Many photos can have the same YEAR.\n\nZoya writes a small book for the visitors. In the book she tells a STORY. To make a STORY she walks once from the left end of the corridor to the right end and picks some photos, at least one. She never walks back. Every photo that she picks must have a YEAR strictly greater than the YEAR of the photo that she picked just before it. She may walk past as many photos as she likes without picking them, and the photos stay on the wall.\n\nThe SIZE of a STORY is the number of photos in it. The printer pays her for the SIZE and not for the beauty, so she calls a STORY a MASTER STORY if no other STORY from this wall has a larger SIZE. Usually there is more than one MASTER STORY.\n\nTwo STORIES are different if there is at least one place on the wall that is picked in one of them and not in the other. So photos with the same YEAR at different places give different STORIES, although the YEARS in the book look the same. Find the number of different MASTER STORIES, modulo 1000000007.",
  "plain": "You have a row of numbers. Pick some of them from left to right so that each picked number is larger than the one picked before. Find the greatest possible count of picked numbers. Then count in how many ways this greatest count can be reached. Equal numbers at different places are different choices. Print the count modulo 1000000007.",
  "note": "Do not print the length of the longest choice. The question asks how many there are. And equal numbers at two places must be counted two times, but they can not both be in the same STORY.",
  "input": "Line 1: N, the number of photos.\nNext N lines: one integer each, the YEARS from left to right.",
  "output": "One integer, the number of MASTER STORIES modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 50000\n1 ≤ YEAR ≤ 1000000000 (the archive counts years in its own way)",
  "explain": "The YEARS are 1, 4, 4, 6, 2, 5. No STORY can have more than 3 photos.\nWith the first 4 there are two of them: 1, 4, 6 and 1, 4, 5.\nWith the second 4 there are two more: 1, 4, 6 and 1, 4, 5.\nThe last one is 1, 2, 5.\nTogether there are 5 MASTER STORIES.",
  "tests": [
   {
    "input": "6\n1\n4\n4\n6\n2\n5",
    "output": "5"
   },
   {
    "input": "3\n7\n7\n7",
    "output": "3"
   }
  ],
  "approach": [
   "For each photo find two things: the size of the longest story that ends with it, and the number of such stories.",
   "Put photos with the same size into one pile, in the order in which they come. In one pile the numbers never go up, because a larger one would have been put into the next pile.",
   "A new number x goes to the first pile whose last number is not smaller than x. This place can be found by halving.",
   "Its count is the sum of the counts in the pile before, but only for numbers smaller than x. They are all at the end of that pile, so running sums and one more halving are enough.",
   "The answer is the sum of all counts in the last pile."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left, bisect_right\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    mod = 1000000007\n    last = []        # last number of each pile, always growing\n    piles = []       # numbers with a minus sign, so that each pile is sorted upwards\n    sums = []        # running sums of the counts of each pile\n    for x in data[1:data[0] + 1]:\n        k = bisect_left(last, x)\n        if k == 0:\n            count = 1\n        else:\n            s = sums[k - 1]\n            count = s[-1] - s[bisect_right(piles[k - 1], -x)]\n        if k == len(last):\n            last.append(x)\n            piles.append([])\n            sums.append([0])\n        last[k] = x\n        piles[k].append(-x)\n        sums[k].append((sums[k][-1] + count) % mod)\n    print(sums[-1][-1] % mod)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static final long MOD = 1000000007L;\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] last = new int[n];                          // last number of each pile, always growing\n        List<ArrayList<Integer>> piles = new ArrayList<>();\n        List<ArrayList<Long>> sums = new ArrayList<>();   // running sums of the counts of each pile\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval;\n            int lo = 0, hi = piles.size();\n            while (lo < hi) {\n                int mid = (lo + hi) / 2;\n                if (last[mid] < x) lo = mid + 1; else hi = mid;\n            }\n            int k = lo;\n            if (k == piles.size()) {\n                piles.add(new ArrayList<>());\n                sums.add(new ArrayList<>(Collections.singletonList(0L)));\n            }\n            long count = 1;\n            if (k > 0) {\n                ArrayList<Integer> pile = piles.get(k - 1);\n                ArrayList<Long> s = sums.get(k - 1);\n                lo = 0;\n                hi = pile.size();\n                while (lo < hi) {                         // first number of that pile smaller than x\n                    int mid = (lo + hi) / 2;\n                    if (pile.get(mid) >= x) lo = mid + 1; else hi = mid;\n                }\n                count = (s.get(pile.size()) - s.get(lo) + MOD) % MOD;\n            }\n            last[k] = x;\n            ArrayList<Long> t = sums.get(k);\n            t.add((t.get(piles.get(k).size()) + count) % MOD);\n            piles.get(k).add(x);\n        }\n        ArrayList<Long> t = sums.get(sums.size() - 1);\n        System.out.println(t.get(t.size() - 1));\n    }\n}"
  }
 },
 {
  "slug": "forts-of-the-young-queen",
  "title": "Forts of the young queen",
  "slot": "complex",
  "topic": "DP on a tree in visiting order",
  "statement": "Queen Chandrika is young, and her kingdom is new. There are N forts in her land. Fort 1 is the capital. The other forts were built later, one after another in the order of their numbers. When a new fort was built, exactly one road was made at the same time. This road joined the new fort to one fort that was already there. No other road was ever made. The walls of the older forts are thicker, but this does not matter today.\n\nEvery fort has an INCOME in gold coins per year. It can be negative, because some forts need more than they give. Every road has a GUARD PRICE, also in gold coins per year.\n\nThe queen has soldiers for exactly K forts, not fewer and not more. She calls a group of forts a CROWN GROUP if it has exactly K forts, if the capital is one of them, and if a messenger can go from every fort of the group to every other fort of the group without ever entering a fort that is outside of the group.\n\nIf a CROWN GROUP is chosen, every fort of the group gives its INCOME to the queen. A road must be guarded if both of its ends are in the group, and then its GUARD PRICE must be paid. All other roads stay without guards and cost nothing, and forts outside of the group give nothing. The YIELD of a CROWN GROUP is the sum of all INCOMES of its forts minus the sum of all GUARD PRICES that are paid. The YIELD can be negative, and the queen must still choose a group. Find the largest YIELD of a CROWN GROUP.",
  "plain": "The forts and roads make a tree with fort 1 at the top. Choose exactly K connected forts, and fort 1 must be one of them. You gain the income of each chosen fort and pay for each road between two chosen forts. Print the largest gain. It may be below zero.",
  "note": "Always adding the best fort next to your group is wrong. A bad fort can be the only way to a very rich fort behind it. And you must take exactly K forts, even if the last ones only lose money.",
  "input": "Line 1: N, the number of forts.\nLine 2: K, the number of forts in the group.\nNext N lines: one integer each, the INCOME of forts 1 to N.\nNext N - 1 lines: for the forts 2, 3, ..., N in this order, two integers P and W. The road of this fort goes to the older fort P and has GUARD PRICE W.",
  "output": "One integer, the largest YIELD.",
  "constraints": "1 ≤ K ≤ N ≤ 2000\n-1000000 ≤ INCOME ≤ 1000000, 0 ≤ W ≤ 1000000\nFor fort i the number P is between 1 and i - 1.",
  "explain": "K is 3, so two forts must be added to the capital, which gives 5.\nFort 2 gives 6 - 1 = 5 with its road, fort 3 gives -4 - 1 = -5, and fort 4 behind fort 3 gives 20 - 2 = 18. Fort 5 gives 3 - 0 = 3.\nForts 1, 3, 4 have a YIELD of 5 - 5 + 18 = 18.\nThe good looking forts 1, 2, 5 have only 5 + 5 + 3 = 13.\nSo the answer is 18.",
  "tests": [
   {
    "input": "5\n3\n5\n6\n-4\n20\n3\n1 1\n1 1\n3 2\n1 0",
    "output": "18"
   },
   {
    "input": "3\n3\n-1\n-2\n4\n1 5\n1 1",
    "output": "-5"
   }
  ],
  "approach": [
   "Give each fort one number: its income minus the price of the road to its older fort. If a fort is in the group, that road is always paid.",
   "Write the forts in visiting order: a fort first, and then everything behind it, one branch after another.",
   "At each place of this list there are two choices. Take the fort and go to the next place. Or leave it, and then jump over everything behind it, because those forts can not be reached any more.",
   "best[i][j] = largest sum when j forts are still to be chosen from place i to the end. Fill it from the last place to the first.",
   "The capital must be taken, so the answer is its number plus best[second place][K - 1]."
  ],
  "complexity": "O(N x K) time and space",
  "solution": {
   "python": "import sys\nfrom array import array\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    gain = [0] + data[2:2 + n]\n    kids = [[] for _ in range(n + 1)]\n    behind = [1] * (n + 1)\n    older = [0] * (n + 1)\n    p = 2 + n\n    for i in range(2, n + 1):\n        older[i] = data[p]\n        gain[i] -= data[p + 1]\n        kids[data[p]].append(i)\n        p += 2\n    for i in range(n, 1, -1):\n        behind[older[i]] += behind[i]\n    order = []\n    stack = [1]\n    while stack:\n        u = stack.pop()\n        order.append(u)\n        stack.extend(kids[u])\n    none = -10**15\n    best = [None] * (n + 1)\n    best[n] = array('q', [0] + [none] * k)\n    for i in range(n - 1, 0, -1):\n        g = gain[order[i]]\n        leave = best[i + behind[order[i]]]\n        take = best[i + 1]\n        row = [0]\n        row += [a + g if a + g > b else b for a, b in zip(take, leave[1:])]\n        best[i] = array('q', row)\n    print(gain[1] + best[1][k - 1])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        long[] gain = new long[n + 1];\n        for (int i = 1; i <= n; i++) gain[i] = next();\n        int[] older = new int[n + 1], behind = new int[n + 1];\n        for (int i = 2; i <= n; i++) {\n            older[i] = next();\n            gain[i] -= next();\n        }\n        Arrays.fill(behind, 1);\n        for (int i = n; i > 1; i--) behind[older[i]] += behind[i];\n        // place of each fort in the visiting order\n        int[] place = new int[n + 1], used = new int[n + 1], order = new int[n];\n        for (int i = 1; i <= n; i++) {\n            if (i > 1) {\n                place[i] = place[older[i]] + 1 + used[older[i]];\n                used[older[i]] += behind[i];\n            }\n            order[place[i]] = i;\n        }\n        long[][] best = new long[n + 1][k + 1];\n        Arrays.fill(best[n], Long.MIN_VALUE / 4);\n        best[n][0] = 0;\n        for (int i = n - 1; i > 0; i--) {\n            int u = order[i];\n            long[] take = best[i + 1], leave = best[i + behind[u]];\n            for (int j = 1; j <= k; j++) best[i][j] = Math.max(take[j - 1] + gain[u], leave[j]);\n        }\n        System.out.println(gain[1] + best[1][k - 1]);\n    }\n}"
  }
 },
 {
  "slug": "the-stone-yard",
  "title": "The stone yard",
  "slot": "complex",
  "topic": "Square by square DP with a bitmask",
  "statement": "The city of Indore will put stone slabs in the yard in front of the new library. On the plan the yard is a table of squares with R rows and C columns. Some squares have an old lamp post, and they are marked with #. Nothing may be put on a square with a lamp post. All other squares are marked with a dot and are called OPEN.\n\nAll slabs have the same form: one slab covers exactly two squares that share a side. A slab can not be cut and it can not stand partly outside of the yard. A slab is called FLAT if its two squares are in the same row. It is called TALL if its two squares are in the same column. The factory sends FLAT slabs in two colours, red and grey. TALL slabs come in grey only, because the red machine is broken. There are enough slabs of every type.\n\nLokesh, the architect, draws DESIGNS. A DESIGN tells where the slabs lie and which colour each of them has. It is a correct DESIGN only if every OPEN square is covered by exactly one slab, and no slab covers a square with a lamp post. If the yard has no OPEN square at all, there is exactly one correct DESIGN, the one without any slab.\n\nTwo DESIGNS are the same only if they have slabs on exactly the same pairs of squares and with the same colours. If you turn the plan around and one DESIGN then looks like another one, they are still two different DESIGNS. Lokesh wants to know the size of his freedom before he starts. Find the number of correct DESIGNS, modulo 1000000007.",
  "plain": "Fill all dots of a grid with pieces that cover two neighbouring squares. Squares with # must stay empty. A piece that lies left to right can have 2 colours, a piece that stands up and down has only 1 colour. Count all ways to fill the grid completely, modulo 1000000007.",
  "note": "Do not forget the colours: every slab inside a row doubles the number of ways. And if even one OPEN square can not be covered, that way does not count at all, so the answer can be 0.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nNext R lines: C characters each, a dot for an OPEN square or # for a lamp post.",
  "output": "One integer, the number of correct DESIGNS modulo 1000000007.",
  "constraints": "1 ≤ R ≤ 10, 1 ≤ C ≤ 60",
  "explain": "The yard has 2 rows and 3 columns, and all squares are OPEN.\nThree TALL slabs: 1 way.\nOne TALL slab in column 1 and two FLAT slabs on columns 2 and 3: each FLAT slab has 2 colours, so 4 ways.\nTwo FLAT slabs on columns 1 and 2, and one TALL slab in column 3: 4 ways again.\nThe answer is 1 + 4 + 4 = 9.",
  "tests": [
   {
    "input": "2\n3\n...\n...",
    "output": "9"
   },
   {
    "input": "3\n4\n#...\n....\n...#",
    "output": "28"
   }
  ],
  "approach": [
   "Go through the squares one by one: column by column, and in a column from top to bottom.",
   "When you stand on a square, all squares before it are finished. Only R squares can be already covered by a slab that started earlier, one in each row. Write this as R bits, so there are at most 1024 cases.",
   "Keep for each case the number of ways. If the square is a lamp post or already covered, just go on.",
   "If it is free, start a slab here: to the right (count it 2 times, for the two colours) or down (only if the square below is OPEN and still free).",
   "At the end the answer is the number of ways for the case with no bit set."
  ],
  "complexity": "O(R x C x 2^R) time, O(2^R) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols = int(data[0]), int(data[1])\n    g = data[2:2 + rows]\n    mod = 1000000007\n    now = {0: 1}\n    for c in range(cols):\n        for i in range(rows):\n            bit = 1 << i\n            after = {}\n            get = after.get\n            if g[i][c] == '#':\n                continue\n            right = c + 1 < cols and g[i][c + 1] == '.'\n            down = i + 1 < rows and g[i + 1][c] == '.'\n            low = bit << 1\n            for mask, w in now.items():\n                if mask & bit:\n                    k = mask ^ bit\n                    after[k] = (get(k, 0) + w) % mod\n                    continue\n                if right:\n                    k = mask | bit\n                    after[k] = (get(k, 0) + 2 * w) % mod\n                if down and not mask & low:\n                    k = mask | low\n                    after[k] = (get(k, 0) + w) % mod\n            now = after\n    print(now.get(0, 0))\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int rows = in.nextInt(), cols = in.nextInt();\n        String[] g = new String[rows];\n        for (int i = 0; i < rows; i++) g[i] = in.next();\n        final long mod = 1000000007L;\n        long[] now = new long[1 << rows];\n        now[0] = 1;\n        for (int c = 0; c < cols; c++) {\n            for (int i = 0; i < rows; i++) {\n                if (g[i].charAt(c) == '#') continue;\n                boolean right = c + 1 < cols && g[i].charAt(c + 1) == '.';\n                boolean down = i + 1 < rows && g[i + 1].charAt(c) == '.';\n                long[] after = new long[1 << rows];\n                for (int mask = 0; mask < now.length; mask++) {\n                    long w = now[mask];\n                    if (w == 0) continue;\n                    if ((mask >> i & 1) == 1) {\n                        int k = mask ^ 1 << i;\n                        after[k] = (after[k] + w) % mod;\n                        continue;\n                    }\n                    if (right) {\n                        int k = mask | 1 << i;\n                        after[k] = (after[k] + 2 * w) % mod;\n                    }\n                    if (down && (mask >> (i + 1) & 1) == 0) {\n                        int k = mask | 1 << (i + 1);\n                        after[k] = (after[k] + w) % mod;\n                    }\n                }\n                now = after;\n            }\n        }\n        System.out.println(now[0]);\n    }\n}"
  }
 },
 {
  "slug": "morning-in-the-goods-yard",
  "title": "Morning in the goods yard",
  "slot": "complex",
  "topic": "DP with lines (convex hull trick)",
  "statement": "In the goods yard at Bhusawal, N loaded wagons stand on one long track, one behind the other. The weight of every wagon is known. The track is closed on both sides, so nobody can change the order of the wagons, and no wagon can be taken away. All wagons must leave the yard this morning.\n\nBalwinder is the chief of the yard. He makes TRAINS out of the wagons. A TRAIN is made of one wagon, or of several wagons that stand directly one behind the other on the track. Every wagon goes with exactly one TRAIN. Balwinder decides how many TRAINS there will be and where one of them ends and the next one begins. He can even make one single TRAIN of everything, or give every wagon its own TRAIN.\n\nThe oil that a TRAIN needs grows very fast with its weight. If the wagons of a TRAIN weigh X tonnes together, the oil costs X multiplied by X rupees. The engine is not counted in X. In addition, each TRAIN needs a driver, and a driver gets C rupees for the morning. The driver gets the same money for a short TRAIN and for a long one. The first TRAIN leaves at 6 o’clock and gets a green flag.\n\nThe BILL of the morning is the money for all the oil and all the drivers together. The railway office will look at this BILL very carefully. Find the smallest possible BILL.",
  "plain": "Cut a row of numbers into groups of neighbours. A group with sum X costs X x X + C. Every number must be in exactly one group. Choose the cuts so that the total cost is as small as possible, and print this cost.",
  "note": "Many small groups pay C too often, and a few large groups pay too much for the square. Looking only at the next wagon and deciding at once is wrong, because the best cut depends on all the wagons before it.",
  "input": "Line 1: N, the number of wagons.\nLine 2: C, the money for one driver.\nNext N lines: one integer each, the weights of the wagons in the order of the track.",
  "output": "One integer, the smallest possible BILL.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ C ≤ 1000000000, 1 ≤ weight ≤ 10000",
  "explain": "The weights are 4, 1, 1, 5 and a driver costs 10.\nTRAIN 1 is the first wagon: 4 x 4 + 10 = 26.\nTRAIN 2 is the two wagons in the middle: 2 x 2 + 10 = 14.\nTRAIN 3 is the last wagon: 5 x 5 + 10 = 35.\nThe BILL is 26 + 14 + 35 = 75. Four single TRAINS cost 83, and one long TRAIN costs 131.",
  "tests": [
   {
    "input": "4\n10\n4\n1\n1\n5",
    "output": "75"
   },
   {
    "input": "3\n100\n2\n2\n2",
    "output": "136"
   }
  ],
  "approach": [
   "Let S[i] be the weight of the first i wagons and best[i] the smallest bill for them. If the last train starts after wagon j, then best[i] = best[j] + (S[i] - S[j])^2 + C.",
   "Trying each j for each i is about 5 billion steps, which is too slow.",
   "Open the square: for one j the part that changes with i is best[j] + S[j]^2 - 2 x S[j] x S[i]. This is a straight line in S[i].",
   "S grows, so a later j gets better and better compared with an earlier one. When a later j has won against an earlier one, the earlier one never comes back.",
   "Keep only the useful values of j in a row. Remove from the front those that have lost, and from the back those that can never be the best. Compare them by the first S at which the later one wins."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, c = data[0], data[1]\n    at = [0]        # S[j] of the useful j\n    height = [0]    # best[j] + S[j]^2\n    since = [0]     # first S at which this j is not worse than the one before it\n    front = 0\n    s = 0\n    best = 0\n    for w in data[2:2 + n]:\n        s += w\n        while front + 1 < len(at) and since[front + 1] <= s:\n            front += 1\n        best = height[front] - 2 * at[front] * s + s * s + c\n        h = best + s * s\n        while True:\n            t = -((height[-1] - h) // (2 * (s - at[-1])))\n            if len(at) - 1 > front and t <= since[-1]:\n                at.pop()\n                height.pop()\n                since.pop()\n            else:\n                break\n        at.append(s)\n        height.append(h)\n        since.append(t)\n    print(best)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long c = (long) in.nval;\n        long[] at = new long[n + 1], height = new long[n + 1], since = new long[n + 1];\n        int front = 0, back = 0;\n        long s = 0, best = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            s += (long) in.nval;\n            while (front < back && since[front + 1] <= s) front++;\n            best = height[front] - 2 * at[front] * s + s * s + c;\n            long h = best + s * s, t;\n            while (true) {\n                t = -Math.floorDiv(height[back] - h, 2 * (s - at[back]));\n                if (back > front && t <= since[back]) back--;\n                else break;\n            }\n            back++;\n            at[back] = s;\n            height[back] = h;\n            since[back] = t;\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "posts-at-the-palace",
  "title": "Posts at the palace",
  "slot": "complex",
  "topic": "Bipartite matching",
  "statement": "The palace of Anantgiri needs new officers. There are M POSTS, numbered from 1 to M, for example the keeper of the keys or the head of the kitchen. For these POSTS N persons came to the palace, and they are numbered from 1 to N. The number of persons and the number of POSTS do not have to be equal.\n\nThe minister Jagdish talked to every person. After that he made a long list. Each line of the list has the number of one person and the number of one POST that this person is able to do. If a person and a POST are not together in any line, then this person can not do this POST. Some persons can do many POSTS, some can do only one, and a few can not do anything useful. The list is not sorted, and the minister wrote it with a blue pen.\n\nNow the POSTS are given out. A person can get at most one POST, and he must be able to do it. A POST can be given to at most one person. Nobody can demand a POST, so a person who can do something may still go home with nothing. A POST that is given to nobody is called SILENT. The king does not like SILENT POSTS, because then he must do this work himself.\n\nYesterday the minister gave the first person the first free POST that he could do, then the second person, and so on. The king was angry and said that there is a better way to do it. Find the smallest possible number of SILENT POSTS.",
  "plain": "Persons and jobs are given, and a list of which person can do which job. Each person takes at most one job and each job takes at most one person. Fill as many jobs as possible. Print the number of jobs that stay empty.",
  "note": "A person who got a job early may have to change to another job, so that somebody with fewer choices can work. And the answer is the number of EMPTY jobs, not the number of filled ones.",
  "input": "Line 1: N, the number of persons.\nLine 2: M, the number of POSTS.\nLine 3: L, the number of lines in the list.\nNext L lines: two integers X and Y, person X is able to do POST Y. No line comes two times.",
  "output": "One integer, the smallest number of SILENT POSTS.",
  "constraints": "1 ≤ N, M ≤ 500\n0 ≤ L ≤ 10000",
  "explain": "Person 1 can do POSTS 1 and 2, person 2 only POST 1, and person 3 can do POSTS 2 and 3. Nobody can do POST 4.\nThe way of the minister: person 1 takes POST 1, person 2 gets nothing, person 3 takes POST 2. Then 3 and 4 are SILENT.\nBetter: person 1 takes POST 2, person 2 takes POST 1, and person 3 takes POST 3.\nNow only POST 4 is SILENT, so the answer is 1.",
  "tests": [
   {
    "input": "3\n4\n5\n1 1\n1 2\n2 1\n3 2\n3 3",
    "output": "1"
   },
   {
    "input": "2\n3\n2\n1 2\n2 2",
    "output": "2"
   }
  ],
  "approach": [
   "Give posts to the persons one after another, but allow changes.",
   "A new person looks at the posts he can do. If one of them is free, he takes it.",
   "If all are taken, ask the persons who hold them: can you move to another post? They may ask others in the same way. This makes a chain of changes, and it ends at a free post.",
   "Search the chain step by step and visit every post at most once for one new person. If a free post is found, move everybody along the chain, and one more post is filled.",
   "If no chain exists for a person, he goes home, and he will not be needed later. The answer is M minus the number of filled posts."
  ],
  "complexity": "O(N x L) time, O(N + M + L) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, lines = data[0], data[1], data[2]\n    can = [[] for _ in range(n + 1)]\n    for i in range(3, 3 + 2 * lines, 2):\n        can[data[i]].append(data[i + 1])\n    holder = [0] * (m + 1)      # person on this post\n    has = [0] * (n + 1)         # post of this person\n    filled = 0\n    for start in range(1, n + 1):\n        asked_by = [0] * (m + 1)\n        queue = [start]\n        end = 0\n        for x in queue:\n            for y in can[x]:\n                if not asked_by[y]:\n                    asked_by[y] = x\n                    if not holder[y]:\n                        end = y\n                        break\n                    queue.append(holder[y])\n            if end:\n                break\n        if end:\n            filled += 1\n            while end:\n                x = asked_by[end]\n                before = has[x]\n                holder[end] = x\n                has[x] = end\n                end = before\n    print(m - filled)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), lines = next();\n        List<List<Integer>> can = new ArrayList<>();\n        for (int i = 0; i <= n; i++) can.add(new ArrayList<>());\n        for (int i = 0; i < lines; i++) {\n            int x = next();\n            can.get(x).add(next());\n        }\n        int[] holder = new int[m + 1], has = new int[n + 1];\n        int filled = 0;\n        for (int start = 1; start <= n; start++) {\n            int[] askedBy = new int[m + 1];\n            ArrayDeque<Integer> queue = new ArrayDeque<>();\n            queue.add(start);\n            int end = 0;\n            while (end == 0 && !queue.isEmpty()) {\n                int x = queue.poll();\n                for (int y : can.get(x)) {\n                    if (askedBy[y] != 0) continue;\n                    askedBy[y] = x;\n                    if (holder[y] == 0) {\n                        end = y;\n                        break;\n                    }\n                    queue.add(holder[y]);\n                }\n            }\n            if (end != 0) filled++;\n            while (end != 0) {\n                int x = askedBy[end], before = has[x];\n                holder[end] = x;\n                has[x] = end;\n                end = before;\n            }\n        }\n        System.out.println(m - filled);\n    }\n}"
  }
 },
 {
  "slug": "codes-for-the-vault",
  "title": "Codes for the vault",
  "slot": "complex",
  "topic": "String matching automaton with DP",
  "statement": "The main vault of Deccan Bank opens with a CODE. A CODE is a word with exactly N letters. The lock is old and knows only the first A small letters of the English alphabet. If A is 3, for example, only the letters a, b and c can be used. Every letter may be used many times, and it is not necessary to use all of them. The CODE does not have to mean anything.\n\nLast year somebody saw a part of the old CODE, and since then one word P is dangerous. A HIT is a place in a CODE where the word P can be read from left to right, letter after letter, with no other letter between them. Two HITS in the same CODE can overlap, so they can use some of the same letters. A CODE is called WEAK if it has at least one HIT. If the letters of P come in the right order but with other letters between them, this alone does not make a HIT.\n\nSwarna is the manager of the vault. The security office tells her that each CODE that is not WEAK may be used. She has to write in her report how large the choice is. The report is printed on yellow paper in two copies.\n\nThe word P is made only of the first A letters, too. It can be longer than the CODE itself, and in this case the CODE can never be WEAK. Find how many CODES are not WEAK, modulo 1000000007.",
  "plain": "Count the words of length N, made from the first A letters of the alphabet, that do not contain the word P as one connected piece. Print the count modulo 1000000007.",
  "note": "Counting the places where P can stand and subtracting is wrong, because a word can contain P two or more times, and the places can overlap. Then it would be subtracted too often.",
  "input": "Line 1: N, the length of a CODE.\nLine 2: A, the number of letters that the lock knows.\nLine 3: the word P.",
  "output": "One integer, the number of CODES that are not WEAK, modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 1000, 1 ≤ A ≤ 10\n1 ≤ length of P ≤ 100",
  "explain": "There are 2 x 2 x 2 = 8 CODES with 3 letters from a and b. The word P is aa.\nWEAK are aaa, aab and baa. That makes 3.\nThe CODE aaa has two HITS that overlap, but it is still only one CODE.\nThe word aba is not WEAK, because there is a b between the two letters a.\nSo 8 - 3 = 5 CODES are not WEAK.",
  "tests": [
   {
    "input": "3\n2\naa",
    "output": "5"
   },
   {
    "input": "2\n3\nabc",
    "output": "9"
   }
  ],
  "approach": [
   "Write the code letter by letter from left to right. What do you need to remember? Only how many letters of P are already matched at the end of what you wrote.",
   "Call this number the state. It goes from 0 to (length of P) - 1. Reaching the full length is forbidden.",
   "For each state and each next letter find the new state: the longest beginning of P that is also the end of the new text. If the letter does not fit, P helps you: fall back to a shorter beginning that also ends here.",
   "Keep the number of ways for each state. For each of the N letters, move the ways to the new states.",
   "At the end add the ways of all states."
  ],
  "complexity": "O(N x length of P x A) time, O(length of P x A) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    n, a, p = int(data[0]), int(data[1]), data[2]\n    mod = 1000000007\n    size = len(p)\n    # go[s][c]: new state after letter c, when s letters are matched\n    go = [[0] * a for _ in range(size)]\n    go[0][ord(p[0]) - 97] = 1\n    back = 0\n    for s in range(1, size):\n        go[s] = go[back][:]\n        c = ord(p[s]) - 97\n        go[s][c] = s + 1\n        back = go[back][c]\n    moves = []\n    for s in range(size):\n        count = {}\n        for t in go[s]:\n            if t < size:\n                count[t] = count.get(t, 0) + 1\n        moves.append(list(count.items()))\n    ways = [0] * size\n    ways[0] = 1\n    for _ in range(n):\n        after = [0] * size\n        for s in range(size):\n            w = ways[s]\n            if w:\n                for t, k in moves[s]:\n                    after[t] += w * k\n        ways = [x % mod for x in after]\n    print(sum(ways) % mod)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), a = in.nextInt();\n        String p = in.next();\n        final long mod = 1000000007L;\n        int size = p.length();\n        int[][] go = new int[size][a];\n        go[0][p.charAt(0) - 'a'] = 1;\n        int back = 0;\n        for (int s = 1; s < size; s++) {\n            int c = p.charAt(s) - 'a';\n            go[s] = go[back].clone();\n            go[s][c] = s + 1;\n            back = go[back][c];\n        }\n        long[] ways = new long[size];\n        ways[0] = 1;\n        for (int i = 0; i < n; i++) {\n            long[] after = new long[size];\n            for (int s = 0; s < size; s++)\n                for (int t : go[s])\n                    if (t < size) after[t] = (after[t] + ways[s]) % mod;\n            ways = after;\n        }\n        long answer = 0;\n        for (long w : ways) answer += w;\n        System.out.println(answer % mod);\n    }\n}"
  }
 },
 {
  "slug": "signals-far-apart",
  "title": "Signals far apart",
  "slot": "complex",
  "topic": "Largest XOR built bit by bit",
  "statement": "The listening post Tarangini turns around the planet Mars. Its antenna has caught N SIGNALS, one after another. The post stores them in the order in which they came, and gives them the numbers 1, 2, 3 and so on up to N. Each SIGNAL is one whole number. The same number can come many times, and nobody knows who sends them.\n\nThe computer can compare two SIGNALS. It writes both numbers in binary, one under the other, with zeros in front of the shorter one. Then it writes a third number below: a 1 in every place where the two digits are different, and a 0 in every place where they are equal. In other words, it calculates the bitwise XOR of the two numbers. The value of this third number is called the CLASH of the two SIGNALS.\n\nPranav looks for the pair with the largest CLASH. But SIGNALS that come shortly after each other disturb each other in the antenna, and so their CLASH tells nothing. Because of this he uses a number D. Two SIGNALS are called CLEAN if their places in the order of coming are at least D apart. For example, if D is 3, the SIGNALS in places 2 and 5 are CLEAN, but those in places 2 and 4 are not. The size of the two SIGNALS has nothing to do with being CLEAN. The antenna is nine metres wide.\n\nPranav may choose any two SIGNALS that are CLEAN. If no two SIGNALS are CLEAN, he writes -1 in his report. Find the largest CLASH of two CLEAN SIGNALS, or -1.",
  "plain": "You have a list of numbers. Choose two of them whose places in the list differ by at least D. Their CLASH is the XOR of the two numbers. Print the largest possible CLASH. If the list is too short to choose such a pair, print -1.",
  "note": "The rule is about the places in the list, not about the values. The pair with the largest XOR of all is often too close together. A distance of exactly D is allowed.",
  "input": "Line 1: N, the number of SIGNALS.\nLine 2: D.\nNext N lines: one integer each, the SIGNALS in the order in which they came.",
  "output": "One integer, the largest CLASH, or -1.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ D ≤ 50000\n0 ≤ SIGNAL ≤ 1000000",
  "explain": "The SIGNALS are 8, 7, 1, 6, 9 and D is 2.\n8 and 7 have the CLASH 15 (1000 and 0111), but their places are only 1 apart, so they are not CLEAN.\n8 and 6 are 3 places apart, and their CLASH is 14 (1000 and 0110).\n7 and 9 are also 3 places apart, and their CLASH is 14 too. No CLEAN pair gives 15.\nSo the answer is 14.",
  "tests": [
   {
    "input": "5\n2\n8\n7\n1\n6\n9",
    "output": "14"
   },
   {
    "input": "3\n3\n5\n10\n20",
    "output": "-1"
   }
  ],
  "approach": [
   "A 1 in a higher binary place is worth more than all lower places together. So fix the answer from the highest place to the lowest one.",
   "At each place first hope for a 1. Look only at the front parts of the numbers, up to this place.",
   "You need two front parts p and q with p XOR q = the hoped front part of the answer. For each p there is only one possible q.",
   "The two numbers must also be far apart. For each front part remember its first and its last place in the list. The pair is possible if (last place of p) - (first place of q) is at least D.",
   "If some p works, keep the 1. If not, write a 0 and go on with the next place. If D is larger than N - 1, print -1."
  ],
  "complexity": "O(N x 20) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, d = data[0], data[1]\n    a = data[2:2 + n]\n    if n - 1 < d:\n        print(-1)\n        return\n    back = a[::-1]\n    answer = 0\n    for bit in range(19, -1, -1):\n        hope = answer * 2 + 1\n        # a later pair replaces an earlier one in dict(), so the order decides\n        last = dict(zip([x >> bit for x in a], range(n)))\n        first = dict(zip([x >> bit for x in back], range(n - 1, -1, -1)))\n        answer *= 2\n        for p, i in last.items():\n            j = first.get(p ^ hope)\n            if j is not None and i - j >= d:\n                answer = hope\n                break\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int d = (int) in.nval;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        if (n - 1 < d) {\n            System.out.println(-1);\n            return;\n        }\n        int[] first = new int[1 << 20], last = new int[1 << 20];\n        int answer = 0;\n        for (int bit = 19; bit >= 0; bit--) {\n            Arrays.fill(first, n);\n            Arrays.fill(last, -1);\n            for (int i = 0; i < n; i++) {\n                int p = a[i] >> bit;\n                if (first[p] == n) first[p] = i;\n                last[p] = i;\n            }\n            int hope = answer * 2 + 1;\n            answer *= 2;\n            for (int x : a) {\n                int p = x >> bit;\n                if (last[p] - first[p ^ hope] >= d) {\n                    answer = hope;\n                    break;\n                }\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "the-game-of-gold-bars",
  "title": "The game of gold bars",
  "slot": "complex",
  "topic": "Game theory, Grundy numbers",
  "statement": "Omkar and Tara work as guards in a bank at night. When everything is quiet, they play a game with N open CHESTS. In every CHEST there are some gold bars, and a CHEST can also be empty. On the cover of each CHEST a number is painted, and this number is called its HAND. Different CHESTS can have different HANDS, and the HAND of a CHEST never changes.\n\nThe two guards make MOVES one after the other, and Omkar always makes the first MOVE. In one MOVE a guard goes to exactly one CHEST and takes gold bars out of it. He must take at least 1 bar, and he may take at most as many bars as the HAND of this CHEST says. Of course he can not take more bars than there are in the CHEST. Nobody may put a bar back before the game is over, and nobody may miss his turn. The bars are heavy and shine in the light of the lamp.\n\nA guard who has to make a MOVE but finds all CHESTS empty loses the game, and the other one wins. In the morning all bars go back to their places.\n\nBoth guards are very clever and never make a mistake. A first MOVE of Omkar is called GOLDEN if after it he can be sure to win, whatever Tara does. Two first MOVES are different if they use different CHESTS or take different numbers of bars. If Omkar can not be sure to win at all, there is no GOLDEN first MOVE, and the answer is 0. Find the number of GOLDEN first MOVES that Omkar has.",
  "plain": "Two players take bars from piles in turns. In one turn you choose one pile and take from 1 up to its own limit HAND. The player who can not take anything loses. Both play perfectly. Count the first moves (which pile, how many bars) with which the first player surely wins. If there are none, print 0.",
  "note": "Each pile has its own limit, so the well known rule for games without a limit gives wrong answers here. Also the question is how many winning first moves exist, not who wins.",
  "input": "Line 1: N, the number of CHESTS.\nNext N lines: two integers B and H each, the number of bars in the CHEST and its HAND.",
  "output": "One integer, the number of GOLDEN first MOVES.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ B ≤ 1000000000, 1 ≤ H ≤ 1000000000",
  "explain": "The CHESTS have 5 bars (HAND 3), 6 bars (HAND 3) and 9 bars (HAND 1). Omkar has 3 + 3 + 1 = 7 possible first MOVES.\nIf he takes 2 bars from the first CHEST, 3, 6 and 9 bars are left. If he takes 2 bars from the second CHEST, 5, 4 and 9 bars are left. In both cases he can be sure to win, whatever Tara does.\nAfter each of the other 5 MOVES Tara can be sure to win. For example, if Omkar takes 1 bar from the third CHEST, Tara takes 1 bar from the second one. Then 5, 5 and 8 bars are left, and Omkar loses.\nSo there are 2 GOLDEN first MOVES.",
  "tests": [
   {
    "input": "3\n5 3\n6 3\n9 1",
    "output": "2"
   },
   {
    "input": "2\n4 7\n4 9",
    "output": "0"
   }
  ],
  "approach": [
   "First think about one chest with HAND h. If the bars can be divided by h + 1, the second player can always answer so that both together take h + 1. So only the rest r of the bars divided by h + 1 matters.",
   "A chest with rest r behaves like a simple pile of r bars without any limit.",
   "For many such piles the player to move loses exactly when the XOR of all rests is 0. Let X be this XOR at the start. If X is 0, print 0.",
   "A golden move changes one rest r into r XOR X = t, so that the new XOR is 0.",
   "For one chest there is at most one such move. It exists if t is at most h and one of the numbers from B - h to B - 1 (not below 0) has the rest t. This means: t < r, or t ≤ h and B > h."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    chests = list(zip(data[1:2 * n + 1:2], data[2:2 * n + 1:2]))\n    x = 0\n    for b, h in chests:\n        x ^= b % (h + 1)\n    golden = 0\n    if x:\n        for b, h in chests:\n            r = b % (h + 1)\n            t = r ^ x\n            if t < r or (t <= h and b > h):\n                golden += 1\n    print(golden)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] b = new int[n], h = new int[n];\n        int x = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            b[i] = (int) in.nval;\n            in.nextToken();\n            h[i] = (int) in.nval;\n            x ^= b[i] % (h[i] + 1);\n        }\n        int golden = 0;\n        if (x != 0) {\n            for (int i = 0; i < n; i++) {\n                int r = b[i] % (h[i] + 1), t = r ^ x;\n                if (t < r || (t <= h[i] && b[i] > h[i])) golden++;\n            }\n        }\n        System.out.println(golden);\n    }\n}"
  }
 },
 {
  "slug": "the-letter-that-never-stops",
  "title": "The letter that never stops",
  "slot": "complex",
  "topic": "Doubling of jumps",
  "statement": "In the hill kingdom of Meghpur there are N villages, numbered from 1 to N. The old king made a strange law about letters. In every village there is a wooden sign with the number of exactly one village. If a letter is in a village in the evening, a rider brings it during the night to the village on the sign. So on the next day the letter is in that village. The signs have never been changed since the law was made.\n\nMany signs can show the same village. A sign can also show its own village. In that case the rider only sleeps, and the letter stays there forever. The riders do not open the letters, and they do not know who should read them. There are enough riders for all letters, so the letters never wait for each other.\n\nDinesh works in the palace. People come to him with Q QUESTIONS about their lost letters. A QUESTION has two numbers, P and D. On DAY 1 the letter was given to village P. The person wants to know in which village this letter is on DAY D. If D is 1, the letter has not moved yet. The numbers D can be very large, because some people ask about a time that their grandchildren will not see either.\n\nFor every QUESTION Dinesh finds the number of the right village and writes it in his book, one under the other. If two QUESTIONS have the same answer, he writes this number two times. Find the sum of all numbers in his book.",
  "plain": "Every village sends a letter to one fixed next village each night. For each question, a letter starts in village P on day 1. Find the village where it is on day D, that is after D - 1 moves. Add up the village numbers of all answers and print the sum.",
  "note": "On day 1 the letter is still in village P, so on day D it has moved only D - 1 times. And D is so large that you can not follow the letter night by night.",
  "input": "Line 1: N, the number of villages.\nNext N lines: one integer each. The i-th of them is the village on the sign in village i.\nNext line: Q, the number of QUESTIONS.\nNext Q lines: two integers P and D.",
  "output": "One integer, the sum of all answers.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ Q ≤ 50000\n1 ≤ P ≤ N, 1 ≤ D ≤ 1000000000000000000 (10^18)",
  "explain": "The signs in villages 1 to 5 show 2, 3, 4, 2 and 5.\nQUESTION 1 asks for village 1 on DAY 1. The letter is still in village 1.\nQUESTION 2 asks for village 1 on DAY 5. After 4 nights the letter went 1, 2, 3, 4, 2, so it is in village 2.\nQUESTION 3 asks for village 5 on DAY 1000. The sign shows its own village, so the letter is in village 5.\nThe sum is 1 + 2 + 5 = 8.",
  "tests": [
   {
    "input": "5\n2\n3\n4\n2\n5\n3\n1 1\n1 5\n5 1000",
    "output": "8"
   },
   {
    "input": "3\n2\n3\n1\n2\n2 3\n2 3",
    "output": "2"
   }
  ],
  "approach": [
   "The signs tell where a letter is after 1 night. Use this table two times and you know where it is after 2 nights. Use the new table two times: 4 nights, then 8, 16 and so on.",
   "Every number D - 1 can be written as a sum of different powers of two.",
   "So for one question go through the powers. If the power is in D - 1, jump with the table of this power.",
   "Work on all questions at the same time, power by power. Then only one table must be kept in memory.",
   "About 60 tables are enough for 10^18."
  ],
  "complexity": "O((N + Q) x log D) time, O(N + Q) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    jump = [0] + data[1:n + 1]\n    q = data[n + 1]\n    p = n + 2\n    at = data[p:p + 2 * q:2]\n    left = [d - 1 for d in data[p + 1:p + 2 * q:2]]\n    most = max(left)\n    while most:\n        at = [jump[v] if k & 1 else v for v, k in zip(at, left)]\n        left = [k >> 1 for k in left]\n        most >>= 1\n        if most:\n            jump = [jump[v] for v in jump]\n    print(sum(at))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        int[] jump = new int[n + 1];\n        for (int i = 1; i <= n; i++) jump[i] = Integer.parseInt(in.readLine().trim());\n        int q = Integer.parseInt(in.readLine().trim());\n        int[] at = new int[q];\n        long[] left = new long[q];\n        for (int i = 0; i < q; i++) {\n            StringTokenizer t = new StringTokenizer(in.readLine());\n            at[i] = Integer.parseInt(t.nextToken());\n            left[i] = Long.parseLong(t.nextToken()) - 1;\n        }\n        for (int bit = 0; bit < 60; bit++) {\n            for (int i = 0; i < q; i++)\n                if ((left[i] >> bit & 1) == 1) at[i] = jump[at[i]];\n            int[] twice = new int[n + 1];\n            for (int i = 1; i <= n; i++) twice[i] = jump[jump[i]];\n            jump = twice;\n        }\n        long sum = 0;\n        for (int v : at) sum += v;\n        System.out.println(sum);\n    }\n}"
  }
 },
 {
  "slug": "coins-in-equal-packets",
  "title": "Coins in equal packets",
  "slot": "complex",
  "topic": "Counting by divisors",
  "statement": "On the last day of the month the Malnad Bank counts its coins. The coins are in N BAGS, and all coins are of the same type. For every BAG the number of coins is known. Two BAGS can have the same number of coins, but they are still two different BAGS.\n\nThe coins must go into paper PACKETS. If the number S is chosen as the PACKET SIZE for two BAGS, then every PACKET made from these two BAGS must have exactly S coins. The coins of one BAG may not be mixed with the coins of the other one, and no coin may stay outside of a PACKET. We say that S FITS the two BAGS if both of them can be emptied completely in this way. The PACKET SIZE 1 always FITS, but it needs a lot of paper.\n\nRamya, the head cashier, takes two different BAGS and looks for the largest PACKET SIZE that FITS both of them. She calls this number the LOVE of the two BAGS, and her young assistants laugh about the word every month. The LOVE of two BAGS is never larger than the number of coins in the smaller one.\n\nThe machine that makes PACKETS arrived last week. It is loud, and it works well only with one size G. Because of that, Ramya calls two BAGS a PERFECT PAIR if their LOVE is exactly G. It is not enough that G FITS the two BAGS. A BAG can be in many PERFECT PAIRS, and the order of the two BAGS in a pair does not matter. Find the number of PERFECT PAIRS.",
  "plain": "Count the pairs of bags whose greatest common divisor is exactly G. A pair is two different bags, and (first, second) is the same pair as (second, first). Bags with equal numbers count as different bags.",
  "note": "Both numbers divisible by G is not enough. For 4 and 8 the size 2 fits, but 4 fits too, so their LOVE is 4 and not 2.",
  "input": "Line 1: N, the number of BAGS.\nLine 2: G.\nNext N lines: one integer each, the number of coins in a BAG.",
  "output": "One integer, the number of PERFECT PAIRS.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ G ≤ 100000, 1 ≤ coins in a BAG ≤ 100000",
  "explain": "The BAGS have 4, 6, 8 and 6 coins, and G is 2.\n4 and 6 have the LOVE 2, and there are two BAGS with 6 coins. That makes 2 pairs.\n8 and 6 have the LOVE 2, again with both BAGS. That makes 2 more pairs.\n4 and 8 have the LOVE 4, and 6 and 6 have the LOVE 6, so these two pairs do not count.\nThe answer is 4.",
  "tests": [
   {
    "input": "4\n2\n4\n6\n8\n6",
    "output": "4"
   },
   {
    "input": "3\n5\n10\n20\n30",
    "output": "0"
   }
  ],
  "approach": [
   "Looking at each pair is about 5 billion steps. Count by the common size instead.",
   "For a size d count how many bags can be divided by d. If there are c such bags, then c x (c - 1) / 2 pairs have a LOVE that is d, 2d, 3d or another multiple of d.",
   "Let exact[d] be the number of pairs with LOVE exactly d. Take the number above and subtract exact[2d], exact[3d] and so on.",
   "So start with the largest d and go down. You need only the multiples of G, and the answer is exact[G].",
   "Going through all multiples of all d is only about 1.2 million steps."
  ],
  "complexity": "O(V log V + N) time and O(V) space, V is the largest number of coins",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, g = data[0], data[1]\n    top = 100000\n    bags = [0] * (top + 1)\n    for x in data[2:2 + n]:\n        bags[x] += 1\n    exact = [0] * (top + 1)\n    for d in range(top // g * g, 0, -g):\n        c = sum(bags[d::d])\n        if c > 1:\n            exact[d] = c * (c - 1) // 2 - sum(exact[2 * d::d])\n    print(exact[g])\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int g = (int) in.nval;\n        int top = 100000;\n        int[] bags = new int[top + 1];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            bags[(int) in.nval]++;\n        }\n        long[] exact = new long[top + 1];\n        for (int d = top / g * g; d > 0; d -= g) {\n            long c = 0, more = 0;\n            for (int x = d; x <= top; x += d) {\n                c += bags[x];\n                more += exact[x];\n            }\n            exact[d] = c * (c - 1) / 2 - more;\n        }\n        System.out.println(exact[g]);\n    }\n}"
  }
 },
 {
  "slug": "boxes-inside-boxes",
  "title": "Boxes inside boxes",
  "slot": "complex",
  "topic": "Different values in a subtree, small into large",
  "statement": "The archive of the old harbour in Kochi keeps its papers in N BOXES, numbered from 1 to N. BOX 1 is very big and stands on the floor. Every other BOX lies directly inside exactly one other BOX, which is called its HOME. That HOME can again lie inside another BOX, and so on, but in the end everything is somewhere inside BOX 1. The numbers of the BOXES were given by chance, so the HOME of a BOX can have a smaller or a larger number.\n\nEvery BOX has a place for one STAMP. The STAMP tells which office packed the BOX, and it is written as a number from 1 to N. Many BOXES can have the same STAMP. Some BOXES never got a STAMP, and for these the list shows 0. The BOXES are made of wood and smell of the sea.\n\nWhen the inspector Kavitha OPENS a BOX, she looks at the STAMP of this BOX itself. After that she also looks at the STAMPS of all BOXES that are inside it, in any depth. The VARIETY of a BOX is the number of different STAMPS that she sees when she OPENS it. A BOX without a STAMP adds nothing to the VARIETY, but there can still be BOXES with STAMPS inside it.\n\nThe head of the archive gave her a list with Q BOX numbers. A number can be on the list more than once, and then she must OPEN the BOX again and count its VARIETY again. After each inspection everything is put back as it was. Find the sum of the VARIETIES of all Q BOXES on her list.",
  "plain": "The boxes make a tree with box 1 at the top. Each box has a stamp number, and 0 means no stamp. For each asked box count the different stamp numbers in it and in everything below it, without counting 0. Print the sum of these counts for all Q questions.",
  "note": "0 is not a stamp, so do not count it as one more kind. And the same stamp inside two different inner boxes counts only once, so you can not simply add the results of the inner boxes.",
  "input": "Line 1: N, the number of BOXES.\nNext N lines: one integer each, the STAMP of BOX 1 to BOX N, or 0.\nNext N - 1 lines: one integer each, the HOME of BOX 2, BOX 3, ..., BOX N.\nNext line: Q, the length of the list.\nNext Q lines: one integer each, the number of a BOX.",
  "output": "One integer, the sum of the VARIETIES.",
  "constraints": "1 ≤ N ≤ 100000, 1 ≤ Q ≤ 100000\n0 ≤ STAMP ≤ N",
  "explain": "BOX 2 and BOX 5 lie in BOX 1. BOX 3 and BOX 4 lie in BOX 2. The STAMPS are 0, 4, 2, 4, 2.\nBOX 1 has no STAMP, but inside it she sees 4 and 2. Its VARIETY is 2.\nIn BOX 2 she sees 4, 2 and 4 again. Its VARIETY is 2.\nBOX 5 has only its own STAMP 2, so its VARIETY is 1.\nThe list is 1, 2, 5, 2, so the sum is 2 + 2 + 1 + 2 = 7.",
  "tests": [
   {
    "input": "5\n0\n4\n2\n4\n2\n1\n2\n2\n1\n4\n1\n2\n5\n2",
    "output": "7"
   },
   {
    "input": "3\n1\n2\n3\n3\n1\n2\n3\n1",
    "output": "5"
   }
  ],
  "approach": [
   "Give each box a set with its own stamp, and no stamp for 0.",
   "Work from the deepest boxes up to box 1. When a box is finished, the size of its set is its VARIETY. Then pour its set into the set of its HOME.",
   "Pouring can be slow if it is done without thinking. Always pour the smaller set into the larger one, and give the larger one to the HOME.",
   "A stamp moves only when its set becomes at least two times as large (counting stamps that disappear as well). So it moves at most about 17 times.",
   "Save the VARIETY of every box first. Then the questions are only reading and adding."
  ],
  "complexity": "O(N log N + Q) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    stamp = [0] + data[1:n + 1]\n    home = [0, 0] + data[n + 1:2 * n]\n    inside = [[] for _ in range(n + 1)]\n    for i in range(2, n + 1):\n        inside[home[i]].append(i)\n    order = [1]\n    for u in order:\n        order.extend(inside[u])\n    seen = [{s} if s else set() for s in stamp]\n    variety = [0] * (n + 1)\n    for u in reversed(order):\n        mine = seen[u]\n        variety[u] = len(mine)\n        h = home[u]\n        if h:\n            other = seen[h]\n            if len(other) < len(mine):\n                mine, other = other, mine\n            other |= mine\n            seen[h] = other\n        seen[u] = None\n    q = data[2 * n]\n    print(sum(variety[x] for x in data[2 * n + 1:2 * n + 1 + q]))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        List<HashSet<Integer>> seen = new ArrayList<>();\n        seen.add(null);\n        for (int i = 1; i <= n; i++) {\n            HashSet<Integer> s = new HashSet<>(4);\n            int x = next();\n            if (x > 0) s.add(x);\n            seen.add(s);\n        }\n        int[] home = new int[n + 1], waiting = new int[n + 1];\n        for (int i = 2; i <= n; i++) {\n            home[i] = next();\n            waiting[home[i]]++;\n        }\n        int[] variety = new int[n + 1], ready = new int[n];\n        int size = 0;\n        for (int i = 1; i <= n; i++) if (waiting[i] == 0) ready[size++] = i;\n        for (int i = 0; i < size; i++) {\n            int u = ready[i], h = home[u];\n            HashSet<Integer> mine = seen.get(u);\n            variety[u] = mine.size();\n            seen.set(u, null);\n            if (h == 0) continue;\n            HashSet<Integer> other = seen.get(h);\n            if (other.size() < mine.size()) {\n                HashSet<Integer> t = other;\n                other = mine;\n                mine = t;\n            }\n            other.addAll(mine);\n            seen.set(h, other);\n            if (--waiting[h] == 0) ready[size++] = h;\n        }\n        int q = next();\n        long sum = 0;\n        while (q-- > 0) sum += variety[next()];\n        System.out.println(sum);\n    }\n}"
  }
 },
 {
  "slug": "days-of-the-tunnel-machine",
  "title": "Days of the tunnel machine",
  "slot": "complex",
  "topic": "DP with a sliding window minimum",
  "statement": "The city of Nashik builds a tunnel for its first metro line. The digging is done by one huge machine, and the work is planned for N DAYS. The ground is different on every DAY of the plan. For each DAY the engineers know the GAIN, in lakhs of rupees, if the machine works on that DAY. In soft ground the GAIN is large. In hard rock it can be negative, because so many tools break.\n\nNasreen is the chief engineer. For each DAY she decides whether it is a WORK DAY or a REST DAY. On a WORK DAY the city gets the GAIN of that DAY, and it must also accept it when it is negative. On a REST DAY the machine stands still, the GAIN of that DAY is lost, and the crew must still be paid. So every REST DAY costs F lakhs, and this is the same for all REST DAYS. The plan can not become longer, and a lost GAIN can not be moved to another DAY.\n\nThere is one rule from the company that built the machine. The machine becomes too hot if it works more than K DAYS one after another without a REST DAY between them. It is not important how many WORK DAYS there are in the whole plan. One REST DAY is enough to make the machine cold again. On the DAY before the plan starts the machine is cold, and after the last DAY it will be sold to another city.\n\nThe BALANCE of the plan is the sum of the GAINS of all WORK DAYS minus the money paid for all REST DAYS. The BALANCE can be negative. Find the largest BALANCE that Nasreen can reach without breaking the rule of the company.",
  "plain": "For each day choose work or rest. Work gives the number of that day, which may be negative. Rest costs F. You may never work more than K days in a row. Print the largest possible total.",
  "note": "Working K days, then resting one day, and so on is usually not the best plan. It can be better to rest earlier, on a day with a small GAIN. And on a bad day resting is not free, so sometimes it is better to work with a small loss.",
  "input": "Line 1: N, the number of DAYS.\nLine 2: K, the largest number of WORK DAYS one after another.\nLine 3: F, the cost of a REST DAY.\nNext N lines: one integer each, the GAIN of DAY 1 to DAY N.",
  "output": "One integer, the largest BALANCE.",
  "constraints": "1 ≤ K ≤ N ≤ 100000\n0 ≤ F ≤ 1000000, -1000000 ≤ GAIN ≤ 1000000",
  "explain": "The GAINS are 5, 4, 6, -3, 2. The machine may work 2 DAYS in a row, and a REST DAY costs 1.\nResting on DAY 2 and DAY 4 gives 5 - 1 + 6 - 1 + 2 = 11.\nWorking on DAYS 1 and 2 and then resting on DAY 3 looks natural. With a rest on DAY 4 too, it gives 5 + 4 - 1 - 1 + 2 = 9.\nResting on DAYS 1 and 4 gives -1 + 4 + 6 - 1 + 2 = 10.\nSo the largest BALANCE is 11.",
  "tests": [
   {
    "input": "5\n2\n1\n5\n4\n6\n-3\n2",
    "output": "11"
   },
   {
    "input": "3\n3\n2\n-1\n-3\n-1",
    "output": "-4"
   }
  ],
  "approach": [
   "Turn the question around. Start with working on all days, and then pay for each rest day: you lose its GAIN and also F. So resting on day i costs GAIN[i] + F.",
   "Now choose the rest days as cheap as possible, so that between two rest days there are at most K work days.",
   "Let pay[i] be the least total cost if day i is a rest day. The rest day before it is at most K + 1 days earlier: pay[i] = GAIN[i] + F + smallest pay of the K + 1 days before i. Day 0 counts as a rest day with cost 0.",
   "Keep the possible values of this window in a row that always goes up. Drop the ones that are too old from the front, and the ones that are not better than the new one from the back.",
   "The last rest day must be one of the days N - K to N. The answer is the sum of all GAINS minus the smallest pay among them."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, f = data[0], data[1], data[2]\n    gain = data[3:3 + n]\n    window = deque([(0, 0)])        # (day, pay), pay goes up from left to right\n    for i, g in enumerate(gain, 1):\n        if window[0][0] < i - k - 1:\n            window.popleft()\n        pay = g + f + window[0][1]\n        while window and window[-1][1] >= pay:\n            window.pop()\n        window.append((i, pay))\n    if window[0][0] < n - k:\n        window.popleft()\n    print(sum(gain) - window[0][1])\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        long f = next(), sum = 0;\n        int[] day = new int[n + 1];\n        long[] pay = new long[n + 1];\n        int front = 0, back = 1;\n        for (int i = 1; i <= n; i++) {\n            int g = next();\n            sum += g;\n            if (day[front] < i - k - 1) front++;\n            long p = g + f + pay[front];\n            while (back > front && pay[back - 1] >= p) back--;\n            day[back] = i;\n            pay[back++] = p;\n        }\n        if (day[front] < n - k) front++;\n        System.out.println(sum - pay[front]);\n    }\n}"
  }
 },
 {
  "slug": "the-ledger-of-the-deep-mine",
  "title": "The ledger of the deep mine",
  "slot": "complex",
  "topic": "Tree in visiting order, range add and range sum",
  "statement": "The old mine at Dhanbad has N chambers, numbered from 1 to N. Chamber 1 is at the mouth of the mine. Every other chamber was dug out from exactly one chamber that was already there, and that one is called its MOTHER. The numbers were painted much later, so a MOTHER can have a larger number than the chamber dug from it.\n\nThe FAMILY of a chamber X is made like this. X itself belongs to it. When a chamber belongs to it, every chamber that has this one as its MOTHER belongs to it too. Nothing else belongs to it. So the FAMILY of chamber 1 is the whole mine.\n\nGauri keeps an ACCOUNT in rupees for each chamber. In the beginning every ACCOUNT is 0. Then Q slips arrive one after another, and she finishes a slip before she opens the next one. Some slips are NOTICES. A NOTICE names a chamber X and an amount V, and V is added to the ACCOUNT of every chamber in the FAMILY of X. Each of them gets the full V, it is not divided among them. V can be negative, and an ACCOUNT is allowed to go below 0.\n\nThe other slips are CHECKS. A CHECK names a chamber Y. Gauri adds up the ACCOUNTS of all chambers in the FAMILY of Y, as they are at that moment. If this total is below 0, she writes 0 in her ledger, because the printed page has no room for a minus sign. Otherwise she writes the total. A CHECK never changes any ACCOUNT. Find the sum of all numbers in the ledger after the last slip. If there was no CHECK, this sum is 0.",
  "plain": "Chambers form a tree with chamber 1 at the top. The FAMILY of X is X and everything below it. There are two kinds of orders. Order 1 adds V to every chamber in the FAMILY of X. Order 2 asks for the total of the FAMILY of Y, and a total below 0 is counted as 0. Add up the results of all orders of kind 2 and print this sum.",
  "note": "A negative total is written as 0, but the ACCOUNTS stay negative and still count in later CHECKS. And V is given in full to every chamber of the FAMILY, so a big FAMILY changes the total by much more than V.",
  "input": "Line 1: N, the number of chambers.\nNext N - 1 lines: one integer each, the MOTHER of chamber 2, then of chamber 3, and so on up to chamber N.\nNext line: Q, the number of slips.\nNext Q lines: three integers each, one slip per line, in the order of arrival. A NOTICE is written as 1 X V. A CHECK is written as 2 Y 0, and this last number is always 0 and means nothing.",
  "output": "One integer, the sum of all numbers in the ledger.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ Q ≤ 50000\n-1000 ≤ V ≤ 1000",
  "explain": "Chambers 2 and 3 were dug from 1, chambers 4 and 5 from 2. The first NOTICE adds 5 to chambers 2, 4 and 5.\nCHECK of 1: the whole mine has 5 + 5 + 5 = 15. She writes 15.\nThe second NOTICE adds -4 to all five chambers. Now chambers 1 and 3 have -4, and chambers 2, 4 and 5 have 1.\nCHECK of 2 gives 3. CHECK of 3 gives -4, so she writes 0. CHECK of 1 gives 3 - 8 = -5, so she writes 0.\nThe sum is 15 + 3 + 0 + 0 = 18.",
  "tests": [
   {
    "input": "5\n1\n1\n2\n2\n6\n1 2 5\n2 1 0\n1 1 -4\n2 2 0\n2 3 0\n2 1 0",
    "output": "18"
   },
   {
    "input": "4\n3\n1\n3\n5\n1 3 2\n1 4 -5\n2 4 0\n2 3 0\n2 1 0",
    "output": "2"
   }
  ],
  "approach": [
   "Walk through the tree from chamber 1 and give each chamber a new place number when you first enter it. Finish everything below a chamber before you go to the next one. Then every FAMILY is one unbroken run of places.",
   "Now a NOTICE is \"add V to all places from L to R\" and a CHECK is \"sum of the places from L to R\".",
   "Write an add on L to R as two marks: V starts at L, and -V starts at R + 1. A mark V that starts at S gives V · (I - S + 1) to the sum of the first I places.",
   "Keep two Fenwick trees, one with the sum of V and one with the sum of V · S. Together they give the sum of the first I places in log N steps.",
   "The total of a FAMILY is a difference of two such sums. Change it to 0 if it is negative and add it to the result."
  ],
  "complexity": "O((N + Q) log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    kids = [[] for _ in range(n + 1)]\n    mother = [0, 0] + data[1:n]\n    for i in range(2, n + 1):\n        kids[mother[i]].append(i)\n    order = []\n    stack = [1]\n    while stack:\n        u = stack.pop()\n        order.append(u)\n        stack.extend(kids[u])\n    first = [0] * (n + 1)\n    for i, u in enumerate(order):\n        first[u] = i\n    size = [1] * (n + 1)\n    for u in reversed(order):\n        size[mother[u]] += size[u]\n    a = [0] * (n + 2)      # sum of V\n    b = [0] * (n + 2)      # sum of V * start\n\n    def mark(s, v):\n        w = v * s\n        s += 1\n        while s <= n:\n            a[s] += v\n            b[s] += w\n            s += s & -s\n\n    def total(c):          # sum of the first c places\n        x = y = 0\n        i = c\n        while i:\n            x += a[i]\n            y += b[i]\n            i &= i - 1\n        return x * c - y\n\n    q = data[n]\n    answer = 0\n    for p in range(n + 1, n + 1 + 3 * q, 3):\n        u = data[p + 1]\n        lo = first[u]\n        hi = lo + size[u]\n        if data[p] == 1:\n            v = data[p + 2]\n            mark(lo, v)\n            mark(hi, -v)\n        else:\n            t = total(hi) - total(lo)\n            if t > 0:\n                answer += t\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int n;\n    static long[] a, b;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static void mark(int s, long v) {\n        long w = v * s;\n        for (int i = s + 1; i <= n; i += i & -i) {\n            a[i] += v;\n            b[i] += w;\n        }\n    }\n\n    static long total(int c) {\n        long x = 0, y = 0;\n        for (int i = c; i > 0; i &= i - 1) {\n            x += a[i];\n            y += b[i];\n        }\n        return x * c - y;\n    }\n\n    public static void main(String[] args) throws IOException {\n        n = next();\n        a = new long[n + 2];\n        b = new long[n + 2];\n        int[] mother = new int[n + 1], head = new int[n + 1], nxt = new int[n + 1];\n        for (int i = 2; i <= n; i++) {\n            mother[i] = next();\n            nxt[i] = head[mother[i]];\n            head[mother[i]] = i;\n        }\n        int[] order = new int[n], stack = new int[n + 1], first = new int[n + 1], size = new int[n + 1];\n        int top = 0, cnt = 0;\n        stack[top++] = 1;\n        while (top > 0) {\n            int u = stack[--top];\n            first[u] = cnt;\n            order[cnt++] = u;\n            for (int c = head[u]; c != 0; c = nxt[c]) stack[top++] = c;\n        }\n        for (int i = n - 1; i >= 0; i--) {\n            int u = order[i];\n            size[u]++;\n            size[mother[u]] += size[u];\n        }\n        int q = next();\n        long answer = 0;\n        while (q-- > 0) {\n            int type = next(), u = next(), v = next();\n            int lo = first[u], hi = lo + size[u];\n            if (type == 1) {\n                mark(lo, v);\n                mark(hi, -v);\n            } else {\n                answer += Math.max(0, total(hi) - total(lo));\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "fees-of-the-coral-islands",
  "title": "Fees of the coral islands",
  "slot": "complex",
  "topic": "Sums on tree paths with changes, Fenwick tree and lowest common ancestor",
  "statement": "Near Kavaratti there are N small islands, numbered from 1 to N. They are joined by N - 1 wooden bridges, and a walker can go from any island to any other island on these bridges. No boat is allowed, because the corals are under protection.\n\nEach island has a gate, and at the gate there is a FEE in rupees. The FEE must be paid every time somebody steps on the island from a bridge. But nobody pays for leaving an island, and nobody pays for using a bridge.\n\nVelan keeps the common diary of all islands. It has Q lines, and they are in the order in which things happened. Some lines tell about a CHANGE: from now on the FEE of island P is F. The old FEE of P is forgotten, and F is not added to it. A CHANGE can come many times for the same island. The islands that are not named in the line keep their FEE.\n\nThe other lines tell about a TRIP. A visitor wakes up on island A and walks to island B. He always takes the DIRECT WAY, which is the way that uses no bridge twice. There is exactly one such way. When he wakes up, he is already on A, so he does not pay the FEE of A. When A and B are the same island, he does not walk at all. The money paid for one TRIP, by the FEES that are valid at that moment, is called its COLLECTION. A TRIP is so short that no FEE changes while the visitor is walking. Find the sum of the COLLECTIONS of all TRIPS in the diary. If there is no TRIP, this sum is 0.",
  "plain": "Islands form a tree and each one has a number, its FEE. There are two kinds of orders. Order 1 replaces the FEE of one island by a new value. Order 2 asks for the sum of the FEES on the way from A to B, with B but without A. Add up the results of all orders of kind 2 and print this sum.",
  "note": "The start A is free but the end B is paid, so the way from A to B and the way from B to A can cost different money. And a CHANGE puts a new value in place of the old one, it does not add.",
  "input": "Line 1: N, the number of islands.\nNext N lines: one integer each, the first FEE of island 1, 2, ..., N.\nNext N - 1 lines: two integers U and V, the two islands joined by a bridge.\nNext line: Q, the number of lines in the diary.\nNext Q lines: a line of the diary, in order. A CHANGE is written as 1 P F, a TRIP is written as 2 A B.",
  "output": "One integer, the sum of the COLLECTIONS of all TRIPS.",
  "constraints": "1 ≤ N ≤ 30000, 1 ≤ Q ≤ 30000\n0 ≤ FEE ≤ 1000000 and 0 ≤ F ≤ 1000000",
  "explain": "The first FEES are 3, 1, 4, 1, 5. TRIP from 1 to 3 goes over island 2 and pays 1 + 4 = 5.\nThen the FEE of island 2 becomes 10.\nTRIP from 3 to 5 goes over 2 and 4 and pays 10 + 1 + 5 = 16.\nTRIP from 4 to 4 pays 0. TRIP from 5 to 4 pays only the FEE of 4, which is 1.\nThe sum is 5 + 16 + 0 + 1 = 22.",
  "tests": [
   {
    "input": "5\n3\n1\n4\n1\n5\n1 2\n2 3\n2 4\n4 5\n5\n2 1 3\n1 2 10\n2 3 5\n2 4 4\n2 5 4",
    "output": "22"
   },
   {
    "input": "3\n5\n6\n7\n3 1\n1 2\n4\n2 2 3\n2 3 2\n1 1 0\n2 2 3",
    "output": "30"
   }
  ],
  "approach": [
   "Take island 1 as the top. Let DOWN(X) be the sum of the FEES from the top to X, with both ends.",
   "If C is the place where the ways from the top to A and to B separate, then the sum on the way from A to B is DOWN(A) + DOWN(B) - 2 · DOWN(C) + FEE(C). Take away FEE(A) at the end.",
   "When the FEE of P changes by some amount, DOWN changes by this amount for P and for everything below P. Number the islands in the order of a walk through the tree, then these islands are one unbroken run of numbers.",
   "So a Fenwick tree with \"add to a run\" and \"read one place\" is enough.",
   "To find C quickly, cut the tree into long chains that always follow the biggest child, and jump from chain to chain. There are at most log N jumps."
  ],
  "complexity": "O((N + Q) log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    fee = [0] + data[1:n + 1]\n    near = [[] for _ in range(n + 1)]\n    p = n + 1\n    for _ in range(n - 1):\n        u, v = data[p], data[p + 1]\n        p += 2\n        near[u].append(v)\n        near[v].append(u)\n    parent = [0] * (n + 1)\n    depth = [0] * (n + 1)\n    down = [0] * (n + 1)       # with the first fees\n    first = [0] * (n + 1)\n    order = []\n    stack = [1]\n    while stack:\n        u = stack.pop()\n        first[u] = len(order)\n        order.append(u)\n        q = parent[u]\n        down[u] = down[q] + fee[u]\n        for v in near[u]:\n            if v != q:\n                parent[v] = u\n                depth[v] = depth[u] + 1\n                stack.append(v)\n    size = [1] * (n + 1)\n    heavy = [0] * (n + 1)\n    size[0] = 0\n    for u in reversed(order):\n        q = parent[u]\n        if q:\n            size[q] += size[u]\n            if size[u] > size[heavy[q]]:\n                heavy[q] = u\n    head = [0] * (n + 1)\n    for u in order:\n        q = parent[u]\n        head[u] = head[q] if q and heavy[q] == u else u\n    tree = [0] * (n + 2)\n\n    def add(i, v):\n        i += 1\n        while i <= n:\n            tree[i] += v\n            i += i & -i\n\n    def read(u):\n        s = down[u]\n        i = first[u] + 1\n        while i:\n            s += tree[i]\n            i &= i - 1\n        return s\n\n    answer = 0\n    q = data[p]\n    p += 1\n    for i in range(p, p + 3 * q, 3):\n        a, b = data[i + 1], data[i + 2]\n        if data[i] == 1:\n            d = b - fee[a]\n            if d:\n                fee[a] = b\n                add(first[a], d)\n                add(first[a] + size[a], -d)\n        elif a != b:\n            x, y = a, b\n            while head[x] != head[y]:\n                if depth[head[x]] >= depth[head[y]]:\n                    x = parent[head[x]]\n                else:\n                    y = parent[head[y]]\n            c = x if depth[x] < depth[y] else y\n            answer += read(a) + read(b) - 2 * read(c) + fee[c] - fee[a]\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int n;\n    static long[] tree;\n    static int[] first;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static void add(int i, long v) {\n        for (i++; i <= n; i += i & -i) tree[i] += v;\n    }\n\n    static long read(int u) {\n        long s = 0;\n        for (int i = first[u] + 1; i > 0; i &= i - 1) s += tree[i];\n        return s;\n    }\n\n    public static void main(String[] args) throws IOException {\n        n = next();\n        long[] fee = new long[n + 1];\n        for (int i = 1; i <= n; i++) fee[i] = next();\n        int[] start = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];\n        Arrays.fill(start, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next();\n            to[cnt] = v; nxt[cnt] = start[u]; start[u] = cnt++;\n            to[cnt] = u; nxt[cnt] = start[v]; start[v] = cnt++;\n        }\n        tree = new long[n + 2];\n        first = new int[n + 1];\n        int[] parent = new int[n + 1], depth = new int[n + 1], order = new int[n], stack = new int[n + 1];\n        int top = 0, k = 0;\n        stack[top++] = 1;\n        while (top > 0) {\n            int u = stack[--top];\n            first[u] = k;\n            order[k++] = u;\n            for (int e = start[u]; e >= 0; e = nxt[e]) {\n                int v = to[e];\n                if (v == parent[u]) continue;\n                parent[v] = u;\n                depth[v] = depth[u] + 1;\n                stack[top++] = v;\n            }\n        }\n        int[] size = new int[n + 1], heavy = new int[n + 1], head = new int[n + 1];\n        for (int i = n - 1; i >= 0; i--) {\n            int u = order[i], q = parent[u];\n            size[u]++;\n            if (q > 0) {\n                size[q] += size[u];\n                if (heavy[q] == 0 || size[u] > size[heavy[q]]) heavy[q] = u;\n            }\n        }\n        for (int u : order) {\n            int q = parent[u];\n            head[u] = q > 0 && heavy[q] == u ? head[q] : u;\n        }\n        for (int u = 1; u <= n; u++) {\n            add(first[u], fee[u]);\n            add(first[u] + size[u], -fee[u]);\n        }\n        int q = next();\n        long answer = 0;\n        while (q-- > 0) {\n            int type = next(), a = next(), b = next();\n            if (type == 1) {\n                long d = b - fee[a];\n                fee[a] = b;\n                add(first[a], d);\n                add(first[a] + size[a], -d);\n            } else {\n                int x = a, y = b;\n                while (head[x] != head[y]) {\n                    if (depth[head[x]] >= depth[head[y]]) x = parent[head[x]];\n                    else y = parent[head[y]];\n                }\n                int c = depth[x] < depth[y] ? x : y;\n                answer += read(a) + read(b) - 2 * read(c) + fee[c] - fee[a];\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "a-rope-for-the-lit-caves",
  "title": "A rope for the lit caves",
  "slot": "complex",
  "topic": "Far ends of groups in a segment tree",
  "reported": {
   "when": "4 January 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/7483679/"
  },
  "statement": "Under the green hills near Siju there are N caves with the numbers 1 to N. They are joined by N - 1 tunnels, and each tunnel has a length in metres. From every cave you can walk to every other cave through the tunnels, and there is only one way to do this without using a tunnel twice. The length of this way is called the WALK between the two caves.\n\nOne strong lamp hangs in each cave. A cave is LIT while its lamp is on, and DARK while its lamp is off. In the morning some lamps are already on. The guide Banshan keeps a list with Q lines and follows it from the first line to the last. Each line has one number X.\n\nIf X is from 1 to N, Banshan presses the button of the lamp in cave X. A LIT cave becomes DARK, and a DARK cave becomes LIT. It stays like this until somebody presses the same button again. The other lamps do not change.\n\nIf X is 0, Banshan touches no lamp. A group of visitors is coming, and he must cut a new rope for them. Visitors may start in any LIT cave and go to any other LIT cave, and on the way they may also pass through DARK caves. The rope must be as long as the longest WALK between two LIT caves at this moment. This length is the ROPE of the line. If only one cave is LIT, the ROPE is 0. If no cave is LIT, the visit is cancelled, and the ROPE of this line is counted as -1.\n\nThe caves are wet, so an old rope is never used again. Find the sum of the ROPES of all lines with X = 0. If there is no such line, the sum is 0.",
  "plain": "You have a tree with N places, and each edge has a length. Each place has a lamp that is on or off. An order from 1 to N changes the lamp of this place from on to off or from off to on. The order 0 is a question: how far are the two places with a lamp on that are the farthest from each other? The result is 0 if only one lamp is on, and -1 if no lamp is on. Add up the results of all questions and print the sum.",
  "note": "The way between two LIT caves may go through DARK caves. And a button does not always turn a lamp on: if you press it a second time, the lamp goes off, and the longest WALK can become shorter again.",
  "input": "Line 1: N and Q, the number of caves and the number of lines in the list.\nNext N lines: one integer each, 1 if the lamp of cave 1, 2, up to N is on in the morning, and 0 if it is off.\nNext N - 1 lines: three integers U, V and L, a tunnel between the caves U and V with the length L.\nNext Q lines: one integer X each, the lines of the list in order.",
  "output": "One integer, the sum of the ROPES of all lines with X = 0.",
  "constraints": "1 ≤ N, Q ≤ 60000\n1 ≤ L ≤ 1000000, 0 ≤ X ≤ N\nThe answer can be larger than 2147483647.",
  "explain": "In the morning the caves 1, 4 and 6 are LIT. The WALK from 1 to 4 is 3 + 4 = 7, from 1 to 6 it is 3 + 2 + 6 = 11, and from 4 to 6 it is 4 + 2 + 6 = 12. The first ROPE is 12.\nThen cave 6 becomes DARK. Only the caves 1 and 4 are LIT, and the ROPE is 7.\nThen cave 5 becomes LIT. The WALK from 4 to 5 goes through the DARK caves 2 and 3 and is 4 + 2 + 5 = 11. The WALK from 1 to 5 is only 3 + 2 + 5 = 10. So the ROPE is 11.\nThen the caves 1 and 4 become DARK. Only cave 5 is LIT, and the ROPE is 0. Then cave 5 becomes DARK too, and the ROPE is -1.\nThe sum is 12 + 7 + 11 + 0 - 1 = 29.",
  "tests": [
   {
    "input": "6 10\n1\n0\n0\n1\n0\n1\n1 2 3\n2 3 2\n4 2 4\n3 5 5\n6 3 6\n0\n6\n0\n5\n0\n1\n4\n0\n5\n0",
    "output": "29"
   },
   {
    "input": "5 7\n0\n0\n0\n0\n0\n2 1 10\n3 1 25\n1 4 7\n5 4 1\n0\n3\n0\n2\n5\n0\n3",
    "output": "34"
   }
  ],
  "approach": [
   "For a group of places in a tree, remember only its two FAR ENDS, the two places with the largest distance. If you join two groups, the far ends of the new group are always two of the four old far ends. So you compare only six distances, and two of them are already known.",
   "Give the places new numbers in the order of a walk through the tree. Build a segment tree over these numbers. Each node keeps the far ends of the places in its part that are on, or nothing if no lamp is on there.",
   "A change of one lamp changes only the nodes above one leaf, about 16 of them. The top node always holds the answer to a question.",
   "All this needs very quick distances. The distance of A and B is DOWN(A) + DOWN(B) - 2 · DOWN(C). DOWN is the length from the top, and C is the place where the ways from the top to A and to B separate.",
   "In the order of the walk, write for each place the DOWN of the place directly above it. DOWN(C) is the smallest of these numbers from the place after A up to B. A table with the smallest value of every piece of length 1, 2, 4, 8 and so on gives it in one step."
  ],
  "complexity": "O((N + Q) log N) time, O(N log N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, q = data[0], data[1]\n    near = [[] for _ in range(n + 1)]\n    p = 2 + n\n    for i in range(p, p + 3 * (n - 1), 3):\n        u, v, w = data[i], data[i + 1], data[i + 2]\n        near[u].append((v, w))\n        near[v].append((u, w))\n    p += 3 * (n - 1)\n    # new numbers in the order of a walk from cave 1\n    number = [0] * (n + 1)\n    down = []                      # length from the top, by new number\n    above = []                     # the same for the cave directly above\n    stack = [(1, 0, 0, 0)]\n    while stack:\n        u, came, d, a = stack.pop()\n        number[u] = len(down)\n        down.append(d)\n        above.append(a)\n        for v, w in near[u]:\n            if v != came:\n                stack.append((v, u, d + w, d))\n    low = [above]\n    k = 1\n    while 2 * k <= n:\n        t = low[-1]\n        low.append([x if x < y else y for x, y in zip(t, t[k:])])\n        k *= 2\n\n    size = 1\n    while size < n:\n        size *= 2\n    # far ends (first <= second) and their distance; -1 means nothing is on\n    one = [0] * (2 * size)\n    two = [0] * (2 * size)\n    dist = [-1] * (2 * size)\n    for i in range(n):\n        one[size + i] = two[size + i] = i\n    for u in range(1, n + 1):\n        if data[1 + u]:\n            dist[size + number[u]] = 0\n\n    def join(node):\n        left = 2 * node\n        right = left + 1\n        best = dist[left]\n        other = dist[right]\n        if other < 0:\n            one[node] = one[left]\n            two[node] = two[left]\n            dist[node] = best\n            return\n        c = one[right]\n        e = two[right]\n        if best < 0:\n            one[node] = c\n            two[node] = e\n            dist[node] = other\n            return\n        a = one[left]\n        b = two[left]\n        x, y = a, b\n        if other > best:\n            best = other\n            x, y = c, e\n        for s in ((a, b) if a != b else (a,)):\n            for t in ((c, e) if c != e else (c,)):\n                j = (t - s).bit_length() - 1\n                row = low[j]\n                m = row[s + 1]\n                z = row[t - (1 << j) + 1]\n                if z < m:\n                    m = z\n                m = down[s] + down[t] - 2 * m\n                if m > best:\n                    best = m\n                    x, y = s, t\n        one[node] = x\n        two[node] = y\n        dist[node] = best\n\n    for node in range(size - 1, 0, -1):\n        join(node)\n    total = 0\n    for x in data[p:p + q]:\n        if x == 0:\n            total += dist[1]\n        else:\n            node = size + number[x]\n            dist[node] = -1 - dist[node]\n            node //= 2\n            while node:\n                join(node)\n                node //= 2\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static long[] down;\n    static long[][] low;\n    static int[] one, two;\n    static long[] dist;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    // s and t are new numbers, s < t\n    static long walk(int s, int t) {\n        int j = 31 - Integer.numberOfLeadingZeros(t - s);\n        return down[s] + down[t] - 2 * Math.min(low[j][s + 1], low[j][t - (1 << j) + 1]);\n    }\n\n    static void tryPair(int node, int s, int t, long d) {\n        if (d > dist[node]) {\n            dist[node] = d;\n            one[node] = s;\n            two[node] = t;\n        }\n    }\n\n    static void join(int node) {\n        int l = 2 * node, r = l + 1;\n        dist[node] = -1;\n        tryPair(node, one[l], two[l], dist[l]);\n        tryPair(node, one[r], two[r], dist[r]);\n        if (dist[l] < 0 || dist[r] < 0) return;\n        int a = one[l], b = two[l], c = one[r], e = two[r];\n        tryPair(node, a, c, walk(a, c));\n        tryPair(node, a, e, walk(a, e));\n        tryPair(node, b, c, walk(b, c));\n        tryPair(node, b, e, walk(b, e));\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), q = next();\n        int[] lamp = new int[n + 1];\n        for (int i = 1; i <= n; i++) lamp[i] = next();\n        int[] start = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n], len = new int[2 * n];\n        Arrays.fill(start, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next(), w = next();\n            to[cnt] = v; len[cnt] = w; nxt[cnt] = start[u]; start[u] = cnt++;\n            to[cnt] = u; len[cnt] = w; nxt[cnt] = start[v]; start[v] = cnt++;\n        }\n        int logs = 1;\n        while ((1 << logs) <= n) logs++;\n        down = new long[n];\n        low = new long[logs][n];\n        int[] number = new int[n + 1], came = new int[n + 1], stack = new int[n + 1];\n        long[] deep = new long[n + 1];\n        int top = 0, k = 0;\n        stack[top++] = 1;\n        while (top > 0) {\n            int u = stack[--top];\n            number[u] = k;\n            down[k] = deep[u];\n            low[0][k++] = deep[came[u]];\n            for (int e = start[u]; e >= 0; e = nxt[e]) {\n                int v = to[e];\n                if (v == came[u]) continue;\n                came[v] = u;\n                deep[v] = deep[u] + len[e];\n                stack[top++] = v;\n            }\n        }\n        for (int j = 1; j < logs; j++)\n            for (int i = 0; i + (1 << j) <= n; i++)\n                low[j][i] = Math.min(low[j - 1][i], low[j - 1][i + (1 << (j - 1))]);\n        int size = 1;\n        while (size < n) size *= 2;\n        one = new int[2 * size];\n        two = new int[2 * size];\n        dist = new long[2 * size];\n        Arrays.fill(dist, -1);\n        for (int i = 0; i < n; i++) one[size + i] = two[size + i] = i;\n        for (int i = 1; i <= n; i++) if (lamp[i] == 1) dist[size + number[i]] = 0;\n        for (int i = size - 1; i > 0; i--) join(i);\n        long total = 0;\n        while (q-- > 0) {\n            int x = next();\n            if (x == 0) {\n                total += dist[1];\n            } else {\n                int node = size + number[x];\n                dist[node] = -1 - dist[node];\n                for (node /= 2; node > 0; node /= 2) join(node);\n            }\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-map-cut-in-two",
  "title": "The map cut in two",
  "slot": "complex",
  "topic": "Shortest path, then a second one with corrections",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "High in the mountains of Spiti there are N towns with the numbers 1 to N. They are joined by M roads. Every road joins two different towns, has a length in kilometres, and can be used in both directions. Two different roads can join the same two towns, for example an old one and a new one, and these are two separate roads.\n\nAn old map was found in town 1, and it must go to the museum in town N. The museum does not want to lose the whole map on one bad road. So the map was cut into two halves. Dorje takes the left half and Yangchen takes the right half. Both start in town 1, and both must come to town N.\n\nIn this season a road can break when somebody has used it. For this reason there is a strict rule: each road can be used at most one time on this day. So if Dorje uses a road, Yangchen can not use it, not even in the other direction and not even later. Dorje himself can not use it a second time either. The same is true for the roads of Yangchen.\n\nThere is no such rule for the towns. Both of them may go through the same town, and they may even drink tea there together. They may also take two different roads between the same two towns.\n\nA PLAN is one way for Dorje and one way for Yangchen that follow the rule. The EFFORT of a PLAN is the length of his way plus the length of her way. It does not matter which of the two goes farther, and nobody asks how long the day will be. A PLAN is WISE if no other PLAN has a smaller EFFORT.\n\nFind the EFFORT of a WISE PLAN, or -1 if there is no PLAN.",
  "plain": "You have a network of N towns with two-way roads, and each road has a length. Two people both go from town 1 to town N. No road may be used two times, not by the same person, not by the other person, and not in the other direction. Towns may be used again. Make the sum of the two lengths as small as possible and print it, or print -1 if it is impossible.",
  "note": "Do not simply give the shortest way to Dorje and then the best way that is left to Yangchen. Sometimes both must leave a part of the shortest way, or the sum gets too large or no second way is left.",
  "input": "Line 1: N and M, the number of towns and the number of roads.\nNext M lines: three integers U, V and L, a road between the towns U and V with the length L.",
  "output": "One integer, the EFFORT of a WISE PLAN, or -1.",
  "constraints": "2 ≤ N ≤ 10000, 1 ≤ M ≤ 30000\n1 ≤ L ≤ 1000000, U and V are different",
  "explain": "The shortest way from town 1 to town 6 is 1, 3, 4, 6 with 2 + 1 + 2 = 5 km.\nIf Dorje takes it, Yangchen can only go 1, 2, 5, 6 with 6 + 5 + 7 = 18 km. The EFFORT is 23.\nAnother PLAN: Dorje goes 1, 3, 6 with 2 + 7 = 9 km, and Yangchen goes 1, 4, 6 with 6 + 2 = 8 km. They share no road.\nThe EFFORT is 9 + 8 = 17. No PLAN is better, so the answer is 17.",
  "tests": [
   {
    "input": "6 8\n1 3 2\n3 4 1\n4 6 2\n1 4 6\n3 6 7\n1 2 6\n2 5 5\n5 6 7",
    "output": "17"
   },
   {
    "input": "5 6\n1 2 3\n2 3 4\n3 1 5\n3 4 2\n4 5 6\n5 4 1",
    "output": "-1"
   }
  ],
  "approach": [
   "Find the shortest distance D(X) from town 1 to every town X with a heap, and remember one shortest way to town N.",
   "Now look for a second way that may also correct the first one. A road of the first way can not be used again in the same direction. But it can be used in the opposite direction, and then its length counts as minus L, because this road is taken out of the PLAN.",
   "If the second way goes back over a road of the first way, the two ways exchange their ends there. What stays are two ways without a common road, and together they are as short as possible.",
   "The heap does not work with lengths below 0. So change every length: a step from A to B gets the length L + D(A) - D(B). This is never below 0, and a step back over a road of the first way gets exactly 0.",
   "Run the heap search again with these new lengths. If it gives R for town N, the second way has the real length R + D(N), and the answer is R + 2 · D(N). If town N is not reached, the answer is -1."
  ],
  "complexity": "O((N + M) log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    near = [[] for _ in range(n + 1)]\n    for i in range(m):\n        u, v, w = data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]\n        near[u].append((v, w, i))\n        near[v].append((u, w, i))\n    far = 1 << 60\n    dist = [far] * (n + 1)\n    came = [(0, 0)] * (n + 1)\n    dist[1] = 0\n    heap = [(0, 1)]\n    while heap:\n        d, u = heappop(heap)\n        if d > dist[u]:\n            continue\n        for v, w, i in near[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w\n                came[v] = (u, i)\n                heappush(heap, (d + w, v))\n    if dist[n] == far:\n        print(-1)\n        return\n    begin = [0] * m                # where the first way enters the road, 0 if not used\n    x = n\n    while x != 1:\n        u, i = came[x]\n        begin[i] = u\n        x = u\n    extra = [far] * (n + 1)\n    extra[1] = 0\n    heap = [(0, 1)]\n    while heap:\n        d, u = heappop(heap)\n        if d > extra[u]:\n            continue\n        here = d + dist[u]\n        for v, w, i in near[u]:\n            if begin[i] == u:\n                continue\n            e = d if begin[i] else here + w - dist[v]\n            if e < extra[v]:\n                extra[v] = e\n                heappush(heap, (e, v))\n    print(-1 if extra[n] == far else extra[n] + 2 * dist[n])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static final long FAR = Long.MAX_VALUE / 4;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        // road i has the two directions 2i and 2i + 1\n        int[] start = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];\n        long[] len = new long[2 * m];\n        Arrays.fill(start, -1);\n        for (int i = 0; i < m; i++) {\n            int u = next(), v = next();\n            long w = next();\n            to[2 * i] = v; len[2 * i] = w; nxt[2 * i] = start[u]; start[u] = 2 * i;\n            to[2 * i + 1] = u; len[2 * i + 1] = w; nxt[2 * i + 1] = start[v]; start[v] = 2 * i + 1;\n        }\n        boolean[] closed = new boolean[2 * m];\n        long[] base = new long[n + 1];\n        long answer = 0, before = 0;\n        for (int round = 0; round < 2; round++) {\n            long[] dist = new long[n + 1];\n            int[] came = new int[n + 1];\n            Arrays.fill(dist, FAR);\n            dist[1] = 0;\n            PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n            heap.add(new long[]{0, 1});\n            while (!heap.isEmpty()) {\n                long[] t = heap.poll();\n                int u = (int) t[1];\n                if (t[0] > dist[u]) continue;\n                for (int e = start[u]; e >= 0; e = nxt[e]) {\n                    if (closed[e]) continue;\n                    int v = to[e];\n                    long d = t[0] + len[e] + base[u] - base[v];\n                    if (d < dist[v]) {\n                        dist[v] = d;\n                        came[v] = e;\n                        heap.add(new long[]{d, v});\n                    }\n                }\n            }\n            if (dist[n] == FAR) {\n                System.out.println(-1);\n                return;\n            }\n            before += dist[n];\n            answer += before;\n            if (round == 0) {\n                for (int x = n; x != 1; x = to[came[x] ^ 1]) {\n                    closed[came[x]] = true;\n                    len[came[x] ^ 1] = -len[came[x] ^ 1];\n                }\n                base = dist;\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "backdrops-of-the-night-play",
  "title": "Backdrops of the night play",
  "slot": "complex",
  "topic": "Partition DP with a segment tree",
  "statement": "The theatre at Koraput will show an old play with N scenes. The scenes are numbered from 1 to N, and they must be played in this order. Behind the actors hangs a painted cloth, the BACKDROP. Each scene needs exactly one BACKDROP, and the BACKDROPS are known by their numbers. Many scenes can need the same one.\n\nThe play is too long for one evening, so it is shown on exactly K evenings. Every evening has at least one scene. The scenes of one evening follow each other in the play with no scene left out, and the next evening begins with the scene after them. At the end all N scenes have been played once.\n\nThe BACKDROPS belong to a painter in the next town, and he asks for rent. On each evening, a BACKDROP comes to the theatre just before the first scene of that evening that needs it. It goes back just after the last scene of that evening that needs it. Between these two scenes it stays in the theatre and is paid for, even if other BACKDROPS hang on the stage. The RENT of a BACKDROP for an evening is the number of its last scene of that evening minus the number of its first scene of that evening. So a BACKDROP that is needed by only one scene of an evening has RENT 0 on that evening.\n\nIf the same BACKDROP is needed on two evenings, it has a RENT on each of them, and these are counted separately. Nothing is paid for the time between two evenings. The BILL is the sum of the RENTS of all BACKDROPS on all K evenings. Revathi, who owns the theatre, may choose after which scenes an evening ends. Find the smallest possible BILL.",
  "plain": "Cut a row of N numbers into exactly K parts. Each part is a run of neighbours and has at least one number. The price of a part is found like this: for each different number in it, take the place of its last copy minus the place of its first copy, and add these up. Make the sum of the prices of all parts as small as possible.",
  "note": "The RENT is not the number of scenes that use the BACKDROP. It depends only on the first and the last use inside one evening. Parts of equal length are usually not the best.",
  "input": "Line 1: N, the number of scenes.\nLine 2: K, the number of evenings.\nNext N lines: one integer each, the BACKDROP of scene 1, 2, ..., N.",
  "output": "One integer, the smallest possible BILL.",
  "constraints": "1 ≤ N ≤ 5000, 1 ≤ K ≤ 12, K ≤ N\n1 ≤ BACKDROP number ≤ 1000000000",
  "explain": "The 6 scenes need the BACKDROPS 1, 2, 1, 3, 2, 3 and there are 2 evenings.\nThree scenes on each evening: 1, 2, 1 costs 3 - 1 = 2 and 3, 2, 3 costs 6 - 4 = 2. The BILL is 4.\nFour scenes and then two: in 1, 2, 1, 3 only BACKDROP 1 comes again, so it costs 2. In 2, 3 nothing comes again, so it costs 0. The BILL is 2.\nThe other cuts give 5, 2 and 5. So the answer is 2.",
  "tests": [
   {
    "input": "6\n2\n1\n2\n1\n3\n2\n3",
    "output": "2"
   },
   {
    "input": "5\n3\n4\n4\n4\n4\n4",
    "output": "2"
   }
  ],
  "approach": [
   "The RENT of a BACKDROP is the sum of the steps between neighbouring uses. So when scene i needs the same one as an earlier scene p (the nearest one), the price of a part that contains both grows by i - p.",
   "Let best[t][i] be the smallest BILL for the first i scenes on exactly t evenings. It is the minimum over j < i of best[t-1][j] + price of the part from j+1 to i.",
   "Keep the values best[t-1][j] + price for all j in a segment tree. When i moves on by one, put in the new j = i - 1, and add i - p to all j from 0 to p - 1, because these parts contain scene p.",
   "The smallest value in the whole tree is best[t][i].",
   "Do this for K rounds and print best[K][N]."
  ],
  "complexity": "O(K · N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    t = data[2:2 + n]\n    back = []\n    last = {}\n    for i, x in enumerate(t, 1):\n        back.append(last.get(x, 0))\n        last[x] = i\n    size = 1\n    while size < n:\n        size *= 2\n    far = 10 ** 15\n    prev = [0] + [far] * n\n    for _ in range(k):\n        low = [far] * (2 * size)\n        plus = [0] * (2 * size)\n        now = [far] * (n + 1)\n        for i in range(1, n + 1):\n            v = size + i - 1\n            low[v] = prev[i - 1]\n            v >>= 1\n            while v:\n                a = low[2 * v]\n                b = low[2 * v + 1]\n                low[v] = (a if a < b else b) + plus[v]\n                v >>= 1\n            p = back[i - 1]\n            if p:\n                x = i - p\n                v = size + p - 1\n                low[v] += x\n                while v > 1:\n                    if v & 1:\n                        low[v - 1] += x\n                        plus[v - 1] += x\n                    v >>= 1\n                    a = low[2 * v]\n                    b = low[2 * v + 1]\n                    low[v] = (a if a < b else b) + plus[v]\n            now[i] = low[1]\n        prev = now\n    print(prev[n])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[] back = new int[n + 1];\n        Map<Integer, Integer> last = new HashMap<>();\n        for (int i = 1; i <= n; i++) {\n            Integer p = last.put(next(), i);\n            back[i] = p == null ? 0 : p;\n        }\n        int size = 1;\n        while (size < n) size *= 2;\n        long far = 1000000000000000L;\n        long[] prev = new long[n + 1];\n        Arrays.fill(prev, far);\n        prev[0] = 0;\n        for (int round = 0; round < k; round++) {\n            long[] low = new long[2 * size], plus = new long[2 * size], now = new long[n + 1];\n            Arrays.fill(low, far);\n            now[0] = far;\n            for (int i = 1; i <= n; i++) {\n                int v = size + i - 1;\n                low[v] = prev[i - 1];\n                for (v >>= 1; v > 0; v >>= 1) low[v] = Math.min(low[2 * v], low[2 * v + 1]) + plus[v];\n                if (back[i] > 0) {\n                    long x = i - back[i];\n                    v = size + back[i] - 1;\n                    low[v] += x;\n                    while (v > 1) {\n                        if ((v & 1) == 1) {\n                            low[v - 1] += x;\n                            plus[v - 1] += x;\n                        }\n                        v >>= 1;\n                        low[v] = Math.min(low[2 * v], low[2 * v + 1]) + plus[v];\n                    }\n                }\n                now[i] = low[1];\n            }\n            prev = now;\n        }\n        System.out.println(prev[n]);\n    }\n}"
  }
 },
 {
  "slug": "painted-stones-in-the-river",
  "title": "Painted stones in the river",
  "slot": "complex",
  "topic": "Jumps joined inside blocks of square root size",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A calm river flows past the village of Joida. A row of N flat stones goes from the near bank, where the village is, to the far bank, where the mango trees are. The stones have the numbers 1 to N, and stone 1 is the one next to the village. On every stone there is also a painted number. It is called the FORCE of the stone, and it is at least 1.\n\nThe children have an old game. A child who stands on stone I must jump forward by exactly as many places as the FORCE of stone I says. So from stone 5 with the FORCE 3 the child comes to stone 8. The child does not touch the stones in between. On the new stone the child looks at the FORCE of that stone and jumps again. If the place where the jump should end is after stone N, the jump ends on the far bank, and the game is over. This jump to the bank is counted like any other jump.\n\nOld Bhumika sits under a tree and writes everything into a book with Q lines, in the order in which it happens. Each line has two numbers P and F.\n\nIf F is 0, a child starts a RUN on stone P. The child was carried there by boat, so coming to stone P is not a jump. The EFFORT of the RUN is the number of all its jumps, up to the jump to the far bank. The GOODBYE of the RUN is the number of the last stone on which the child stood.\n\nIf F is larger than 0, somebody paints stone P again. From now on its FORCE is F, and the old number is forgotten. All other stones keep their FORCE. Nobody paints during a RUN.\n\nFind two sums over all RUNS in the book: the sum of the EFFORTS and the sum of the GOODBYES.",
  "plain": "You have a row of N numbers. From place I you jump forward by the number that stands there, again and again, until you are outside of the row. An order (P, F) with F above 0 writes the new number F at place P. An order (P, 0) is a question: start at place P, count the jumps until you are outside, and find the last place inside the row. Add up all counts, add up all last places, and print the two sums.",
  "note": "The last jump, which ends on the far bank, counts for the EFFORT, so every RUN has an EFFORT of at least 1. But the GOODBYE is a stone and not the bank, and it can be stone P itself.",
  "input": "Line 1: N and Q, the number of stones and the number of lines in the book.\nNext N lines: one integer each, the first FORCE of stone 1, 2, up to N.\nNext Q lines: two integers P and F each, the lines of the book in order.",
  "output": "One line with two integers: the sum of the EFFORTS and the sum of the GOODBYES. If there is no RUN, print 0 0.",
  "constraints": "1 ≤ N, Q ≤ 100000\n1 ≤ FORCE ≤ 100000, 1 ≤ P ≤ N, 0 ≤ F ≤ 100000\nThe sums can be larger than 2147483647.",
  "explain": "The first numbers are 2, 1, 1, 3, 1, 4, 1. A RUN from stone 1 goes 1, 3, 4, 7 and then to the bank. The EFFORT is 4 and the GOODBYE is 7.\nThen stone 4 gets the FORCE 2. The next RUN from stone 1 goes 1, 3, 4, 6, and from 6 the place 10 is after the last stone. The EFFORT is 4 and the GOODBYE is 6.\nThen stone 3 gets the FORCE 9. The RUN from stone 2 goes 2, 3 and then to the bank. The EFFORT is 2 and the GOODBYE is 3.\nThe RUN from stone 7 has the EFFORT 1 and the GOODBYE 7.\nThe sums are 4 + 4 + 2 + 1 = 11 and 7 + 6 + 3 + 7 = 23.",
  "tests": [
   {
    "input": "7 7\n2\n1\n1\n3\n1\n4\n1\n1 0\n4 2\n1 0\n3 9\n2 0\n7 5\n7 0",
    "output": "11 23"
   },
   {
    "input": "5 6\n1\n1\n1\n1\n1\n1 0\n5 3\n3 2\n1 0\n3 1\n2 0",
    "output": "13 15"
   }
  ],
  "approach": [
   "Going jump by jump is too slow if all numbers are small. Remembering the full result of every place is also too slow, because one change can touch all places before it.",
   "So cut the row into blocks of about square root of N places. For each place remember only two things: the first place outside its own block that you reach from there, and how many jumps this takes.",
   "Fill a block from its right end to its left end. If one jump already leaves the block, the count is 1. If not, take over the values of the place where the jump ends, and add 1 to the count.",
   "A change touches only places of the same block that are not after P. So only this small piece must be filled again.",
   "For a question, go from block to block with the remembered values. In the last block, go jump by jump to find the last place. Both parts need at most about square root of N steps."
  ],
  "complexity": "O(N + Q · √N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, q = data[0], data[1]\n    force = data[2:2 + n]\n    size = max(1, int(n ** 0.5))\n    out = [0] * n                  # first place outside the block\n    count = [0] * n                # jumps to get there\n    for i in range(n - 1, -1, -1):\n        t = i + force[i]\n        if t >= n or t // size != i // size:\n            out[i] = t\n            count[i] = 1\n        else:\n            out[i] = out[t]\n            count[i] = count[t] + 1\n    # wait[b]: places of block b up to here must be filled again\n    wait = {}\n    efforts = 0\n    goodbyes = 0\n    for k in range(2 + n, 2 + n + 2 * q, 2):\n        p = data[k] - 1\n        f = data[k + 1]\n        if f:\n            if f != force[p]:\n                force[p] = f\n                b = p // size\n                if p > wait.get(b, -1):\n                    wait[b] = p\n            continue\n        if wait:\n            for b, w in wait.items():\n                begin = b * size\n                end = min(n, begin + size)\n                for i in range(w, begin - 1, -1):\n                    t = i + force[i]\n                    if t >= end:\n                        out[i] = t\n                        count[i] = 1\n                    else:\n                        out[i] = out[t]\n                        count[i] = count[t] + 1\n            wait.clear()\n        last = p\n        while p < n:\n            last = p\n            efforts += count[p]\n            p = out[p]\n        while last + force[last] < n:\n            last += force[last]\n        goodbyes += last + 1\n    print(efforts, goodbyes)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int n, size;\n    static int[] force, out, count;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    // fills the places from p down to the beginning of its block\n    static void fill(int p) {\n        int begin = p / size * size, end = Math.min(n, begin + size);\n        for (int i = p; i >= begin; i--) {\n            int t = i + force[i];\n            if (t >= end) {\n                out[i] = t;\n                count[i] = 1;\n            } else {\n                out[i] = out[t];\n                count[i] = count[t] + 1;\n            }\n        }\n    }\n\n    public static void main(String[] args) throws IOException {\n        n = next();\n        int q = next();\n        size = Math.max(1, (int) Math.sqrt(n));\n        force = new int[n];\n        out = new int[n];\n        count = new int[n];\n        for (int i = 0; i < n; i++) force[i] = next();\n        for (int b = 0; b < n; b += size) fill(Math.min(n, b + size) - 1);\n        long efforts = 0, goodbyes = 0;\n        while (q-- > 0) {\n            int p = next() - 1, f = next();\n            if (f > 0) {\n                force[p] = f;\n                fill(p);\n                continue;\n            }\n            int last = p;\n            while (p < n) {\n                last = p;\n                efforts += count[p];\n                p = out[p];\n            }\n            while (last + force[last] < n) last += force[last];\n            goodbyes += last + 1;\n        }\n        System.out.println(efforts + \" \" + goodbyes);\n    }\n}"
  }
 },
 {
  "slug": "three-friends-in-the-forest",
  "title": "Three friends in the forest",
  "slot": "complex",
  "topic": "Distances in a tree, lowest common ancestor",
  "statement": "There are N forest huts in the hills near Jorhat, joined by N - 1 footpaths. The length of every footpath is known in metres. By these footpaths one can walk from any hut to any other hut. The huts are numbered from 1 to N, and each of them has a small bench outside.\n\nNitin, Kiran and Pooja count birds for the forest office. On each of Q days they wake up in the huts A, B and C. Two of them, or even all three, may have slept in the same hut. In the morning they choose one hut as the TEA HUT of that day. It can be any of the N huts, also one where somebody has slept, and it does not have to be on the way of anybody.\n\nThen all three walk to the TEA HUT and drink tea there. After the tea, each of them walks back to the hut where he or she woke up. They count birds in every free minute, so nobody ever walks further than needed: to go from one hut to another, a person always takes the shortest way. Each of the three walks alone. If two of them walk on the same footpath, its length counts for both of them.\n\nThe EFFORT of a TEA HUT is the total number of metres that the three friends walk on that day, all three together, there and back. Each day they choose a TEA HUT with the smallest EFFORT, and this smallest EFFORT is called the TOLL of the day. If several huts are equally good, it does not matter which one they take. The huts of one day have nothing to do with the huts of the next day. Find the sum of the TOLLS of all Q days.",
  "plain": "Huts form a tree, and every path has a length. Each day three persons stand in the huts A, B and C. Choose the hut for which the sum of the three distances to it is the smallest, and take two times this sum, because they also walk back. Add up these values for all Q days and print the total.",
  "note": "Do not forget the way back, which doubles everything. The best hut does not have to be A, B or C, it can be a hut in the middle where nobody slept.",
  "input": "Line 1: N, the number of huts.\nNext N - 1 lines: three integers U, V and W. A footpath of W metres joins the huts U and V.\nNext line: Q, the number of days.\nNext Q lines: three integers A, B and C, the huts where the friends wake up on that day.",
  "output": "One integer, the sum of the TOLLS of all days.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ Q ≤ 50000\n1 ≤ W ≤ 10000",
  "explain": "Hut 2 is joined to 1 with 4 metres, to 3 with 3 metres and to 4 with 5 metres. Hut 5 is joined to 4 with 1 metre.\nDay 1: they wake up in 1, 3 and 5. If hut 2 is the TEA HUT, they walk 4 + 3 + 6 = 13 metres to get there and 13 metres back, so the EFFORT is 26. Every other hut is worse, for example hut 3 needs 7 + 0 + 9 = 16 metres one way.\nDay 2: two of them are in hut 3 and one is in hut 4. With hut 3 as the TEA HUT only one person walks, 8 metres there and 8 back. The TOLL is 16.\nThe sum is 26 + 16 = 42.",
  "tests": [
   {
    "input": "5\n1 2 4\n2 3 3\n2 4 5\n4 5 1\n2\n1 3 5\n3 3 4",
    "output": "42"
   },
   {
    "input": "4\n3 1 2\n1 4 7\n2 4 1\n3\n2 2 2\n3 4 2\n1 1 3",
    "output": "24"
   }
  ],
  "approach": [
   "Look at the ways from A to B, from B to C and from C to A. In a network without circles these three ways meet in one common hut, and this hut is the best TEA HUT.",
   "Going to it and back covers exactly these three ways. So the TOLL is dist(A, B) + dist(B, C) + dist(C, A).",
   "Take hut 1 as the top and let D(X) be the distance from the top to X. Then dist(X, Y) = D(X) + D(Y) - 2 · D(P), where P is the lowest hut that is above both X and Y or is one of them.",
   "Number the huts in the order of a walk through the tree. For X before Y, D(P) is the smallest D of the parents of all huts numbered after X up to Y.",
   "Prepare these smallest values for all runs of length 1, 2, 4, 8 and so on. Then each distance takes only a few steps."
  ],
  "complexity": "O(N log N + Q) time, O(N log N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    near = [[] for _ in range(n + 1)]\n    p = 1\n    for _ in range(n - 1):\n        u, v, w = data[p], data[p + 1], data[p + 2]\n        p += 3\n        near[u].append((v, w))\n        near[v].append((u, w))\n    parent = [0] * (n + 1)\n    dist = [0] * (n + 1)\n    first = [0] * (n + 1)\n    above = []             # distance of the parent, in walking order\n    stack = [1]\n    while stack:\n        u = stack.pop()\n        first[u] = len(above)\n        q = parent[u]\n        above.append(dist[q])\n        d = dist[u]\n        for v, w in near[u]:\n            if v != q:\n                parent[v] = u\n                dist[v] = d + w\n                stack.append(v)\n    table = [above]\n    size = 1\n    while 2 * size <= n:\n        t = table[-1]\n        table.append(list(map(min, t, t[size:])))\n        size *= 2\n\n    def top(x, y):         # distance of the meeting point of x and y from hut 1\n        if x == y:\n            return dist[x]\n        i, j = first[x], first[y]\n        if i > j:\n            i, j = j, i\n        k = (j - i).bit_length() - 1\n        t = table[k]\n        a = t[i + 1]\n        b = t[j + 1 - (1 << k)]\n        return a if a < b else b\n\n    q = data[p]\n    p += 1\n    total = 0\n    for i in range(p, p + 3 * q, 3):\n        a, b, c = data[i], data[i + 1], data[i + 2]\n        total += dist[a] + dist[b] + dist[c] - top(a, b) - top(b, c) - top(c, a)\n    print(2 * total)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int[][] table;\n    static int[] first, dist;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int top(int x, int y) {\n        if (x == y) return dist[x];\n        int i = Math.min(first[x], first[y]), j = Math.max(first[x], first[y]);\n        int k = 31 - Integer.numberOfLeadingZeros(j - i);\n        return Math.min(table[k][i + 1], table[k][j + 1 - (1 << k)]);\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] start = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n], len = new int[2 * n];\n        Arrays.fill(start, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next(), w = next();\n            to[cnt] = v; len[cnt] = w; nxt[cnt] = start[u]; start[u] = cnt++;\n            to[cnt] = u; len[cnt] = w; nxt[cnt] = start[v]; start[v] = cnt++;\n        }\n        first = new int[n + 1];\n        dist = new int[n + 1];\n        int[] parent = new int[n + 1], stack = new int[n + 1], above = new int[n];\n        int s = 0, k = 0;\n        stack[s++] = 1;\n        while (s > 0) {\n            int u = stack[--s];\n            first[u] = k;\n            above[k++] = dist[parent[u]];\n            for (int e = start[u]; e >= 0; e = nxt[e]) {\n                int v = to[e];\n                if (v == parent[u]) continue;\n                parent[v] = u;\n                dist[v] = dist[u] + len[e];\n                stack[s++] = v;\n            }\n        }\n        table = new int[17][];\n        table[0] = above;\n        for (int j = 1; (1 << j) <= n; j++) {\n            int half = 1 << (j - 1), size = n - (1 << j) + 1;\n            table[j] = new int[size];\n            for (int i = 0; i < size; i++) table[j][i] = Math.min(table[j - 1][i], table[j - 1][i + half]);\n        }\n        int q = next();\n        long total = 0;\n        while (q-- > 0) {\n            int a = next(), b = next(), c = next();\n            total += (long) dist[a] + dist[b] + dist[c] - top(a, b) - top(b, c) - top(c, a);\n        }\n        System.out.println(2 * total);\n    }\n}"
  }
 },
 {
  "slug": "short-trees-on-the-ridge",
  "title": "Short trees on the ridge",
  "slot": "complex",
  "topic": "Questions sorted by limit, Fenwick tree",
  "statement": "Along a forest ridge near Betul stand N trees in one row. They are numbered from 1 to N, starting from the river side. For each tree the forest office knows its height in feet. Somnath, the contractor, must cut away the dry tops of the trees, and he brings a different machine every day.\n\nA machine has an ARM, which is a number of feet. A tree is EASY for a machine if the height of the tree is not more than the ARM. Cutting a dry top does not change the height in the office list, and no tree is ever removed. So each day begins with the same row of trees.\n\nThe work goes on for Q days. The note for a day has three numbers: L, R and X. The crew starts at tree L, walks along the row to tree R, and stops there. Both of these trees belong to the walk, and so do all trees between them. L can be larger than R. Then the crew just walks towards the river, and the walk has the same trees as the walk from R to L. X is the ARM of the machine on that day.\n\nIn the evening the driver writes one number, the SCORE of the day. If at least one tree of the walk was EASY for the machine, the SCORE is the number of EASY trees on this walk. If no tree of the walk was EASY, the machine came for nothing, and the SCORE is -1 and not 0. The driver drinks two glasses of tea before he writes. Find the sum of the SCORES of all Q days.",
  "plain": "There is a row of N numbers and Q questions. Each question has two places and a limit X. Count the numbers between the two places, both included, that are at most X. If this count is 0, take -1 in its place. Add up the results of all questions and print the sum.",
  "note": "L can be larger than R, so put them in order first. And a day without an EASY tree gives -1, not 0, so the whole sum can be negative.",
  "input": "Line 1: N, the number of trees.\nNext N lines: one integer each, the height of tree 1, 2, ..., N.\nNext line: Q, the number of days.\nNext Q lines: three integers L, R and X.",
  "output": "One integer, the sum of the SCORES of all days.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ Q ≤ 50000\n1 ≤ L, R ≤ N, 1 ≤ height ≤ 1000000000, 1 ≤ X ≤ 1000000000",
  "explain": "The heights are 5, 2, 9, 2, 7, 4.\nDay 1: the walk from 2 to 5 has the heights 2, 9, 2, 7 and the ARM is 6. The two trees of height 2 are EASY, so the SCORE is 2.\nDay 2: the walk from 6 to 5 has the heights 4 and 7 and the ARM is 7. Both are EASY, so the SCORE is 2.\nDay 3: the walk has only tree 3 with height 9 and the ARM is 8. No tree is EASY, so the SCORE is -1.\nThe sum is 2 + 2 - 1 = 3.",
  "tests": [
   {
    "input": "6\n5\n2\n9\n2\n7\n4\n3\n2 5 6\n6 5 7\n3 3 8",
    "output": "3"
   },
   {
    "input": "3\n4\n4\n4\n2\n1 3 4\n3 1 3",
    "output": "2"
   }
  ],
  "approach": [
   "The notes do not change the trees, so we may answer them in any order.",
   "Sort the trees by height and sort the notes by X.",
   "Go through the notes from the smallest X to the largest. Before a note is answered, switch on all trees whose height is at most its X. Each tree is switched on only once.",
   "The answer of a note is the number of switched-on trees between its two places. Keep these counts in a Fenwick tree, so that both switching on and counting take log N steps.",
   "Change a count of 0 to -1 and add up everything."
  ],
  "complexity": "O((N + Q) log N) time, O(N + Q) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    h = data[1:n + 1]\n    p = n + 2\n    left = data[p::3]\n    right = data[p + 1::3]\n    arm = data[p + 2::3]\n    trees = sorted(range(n), key=h.__getitem__)\n    tree = [0] * (n + 1)\n    done = 0\n    answer = 0\n    for q in sorted(range(data[n + 1]), key=arm.__getitem__):\n        x = arm[q]\n        while done < n and h[trees[done]] <= x:\n            i = trees[done] + 1\n            done += 1\n            while i <= n:\n                tree[i] += 1\n                i += i & -i\n        a, b = left[q], right[q]\n        if a > b:\n            a, b = b, a\n        a -= 1\n        c = 0\n        while b > a:\n            c += tree[b]\n            b &= b - 1\n        while a > b:\n            c -= tree[a]\n            a &= a - 1\n        answer += c if c else -1\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int count(int[] tree, int i) {\n        int c = 0;\n        for (; i > 0; i &= i - 1) c += tree[i];\n        return c;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        // height or arm in the upper part, index in the lower part\n        long[] trees = new long[n];\n        for (int i = 0; i < n; i++) trees[i] = ((long) next() << 20) | (i + 1);\n        int q = next();\n        int[] left = new int[q], right = new int[q];\n        long[] notes = new long[q];\n        for (int i = 0; i < q; i++) {\n            int a = next(), b = next();\n            left[i] = Math.min(a, b);\n            right[i] = Math.max(a, b);\n            notes[i] = ((long) next() << 20) | i;\n        }\n        Arrays.sort(trees);\n        Arrays.sort(notes);\n        int[] tree = new int[n + 1];\n        int done = 0, mask = (1 << 20) - 1;\n        long answer = 0;\n        for (long note : notes) {\n            while (done < n && (trees[done] >> 20) <= (note >> 20)) {\n                for (int i = (int) (trees[done] & mask); i <= n; i += i & -i) tree[i]++;\n                done++;\n            }\n            int id = (int) (note & mask);\n            int c = count(tree, right[id]) - count(tree, left[id] - 1);\n            answer += c > 0 ? c : -1;\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "the-tape-of-the-silent-star",
  "title": "The tape of the silent star",
  "slot": "complex",
  "topic": "Suffix automaton, counting different substrings",
  "statement": "For many years a small star far away sent no signal at all. One night a machine at the observatory of Kavalur printed a long paper tape with small English letters on it. Ila, a young student, was the only person in the building. She did not sleep that night and drank six cups of coffee.\n\nShe wants to compare the tape with old tapes, and for this she makes a card box. A CUTTING is what you get when you cut one unbroken bit out of the tape. It has one or more letters, and they stand in the CUTTING in the same order as on the tape. No letter between its first and its last letter may be left out. After Ila has copied a CUTTING on a card, the tape is whole again, so CUTTINGS may overlap.\n\nShort CUTTINGS tell nothing, and long ones do not fit on a card. So a CUTTING is called a SIGN only if it has at least K letters and at most M letters. Two SIGNS are TWINS if they have the same number of letters and the same letter at each position. It does not matter from which places of the tape they were cut.\n\nIla goes through the whole tape and looks at every possible SIGN. She writes a card for a SIGN only if there is no card in the box yet that is its TWIN. The first card has the number 1, the next one the number 2, and so on. Cards are never read from right to left, so ab and ba are not TWINS. Find how many cards are in the box at the end.",
  "plain": "You get a word. Look at all its pieces of neighbouring letters whose length is at least K and at most M. Count how many different pieces there are. The same piece found at two places counts once.",
  "note": "Do not count places, count different pieces. The two limits K and M belong to the length of a piece and are both allowed lengths.",
  "input": "Line 1: the tape, one word of small letters a to z.\nLine 2: K, the smallest length of a SIGN.\nLine 3: M, the largest length of a SIGN.",
  "output": "One integer, the number of cards in the box.",
  "constraints": "1 ≤ length of the tape ≤ 20000\n1 ≤ K ≤ M ≤ length of the tape",
  "explain": "The tape is abacaba and a SIGN has 2 or 3 letters.\nWith 2 letters there are 6 places: ab, ba, ac, ca, ab, ba. The last two have a TWIN in the box, so there are 4 cards.\nWith 3 letters there are 5 places: aba, bac, aca, cab, aba. The last one has a TWIN in the box, so there are 4 cards.\nTogether there are 4 + 4 = 8 cards. The pieces a, b, c are too short and abac is too long.",
  "tests": [
   {
    "input": "abacaba\n2\n3",
    "output": "8"
   },
   {
    "input": "zzzzz\n2\n5",
    "output": "4"
   }
  ],
  "approach": [
   "Read the tape letter by letter and keep a small machine of states. Each state stands for a group of pieces that end at exactly the same places of the tape (this is a suffix automaton).",
   "The pieces of one state have all lengths from short + 1 up to long, one piece for each length. Here long is the longest length of the state, and short is the longest length of the state that its link points to.",
   "Every different piece of the tape belongs to exactly one state. So nothing is counted twice.",
   "For each state count the lengths between short + 1 and long that also lie between K and M. This is min(long, M) - max(short, K - 1), or 0 if it is negative.",
   "Add this up for all states. There are at most 2 · N of them."
  ],
  "complexity": "O(N) time, O(N) space, where N is the length of the tape",
  "solution": {
   "python": "import sys\n\ndef main():\n    s, k, m = sys.stdin.read().split()\n    k = int(k)\n    m = int(m)\n    move = [{}]\n    link = [-1]\n    size = [0]\n    last = 0\n    for ch in s:\n        cur = len(size)\n        size.append(size[last] + 1)\n        move.append({})\n        link.append(0)\n        p = last\n        while p >= 0 and ch not in move[p]:\n            move[p][ch] = cur\n            p = link[p]\n        if p >= 0:\n            q = move[p][ch]\n            if size[q] == size[p] + 1:\n                link[cur] = q\n            else:\n                copy = len(size)\n                size.append(size[p] + 1)\n                move.append(dict(move[q]))\n                link.append(link[q])\n                while p >= 0 and move[p].get(ch) == q:\n                    move[p][ch] = copy\n                    p = link[p]\n                link[q] = copy\n                link[cur] = copy\n        last = cur\n    total = 0\n    for v in range(1, len(size)):\n        c = min(size[v], m) - max(size[link[v]], k - 1)\n        if c > 0:\n            total += c\n    print(total)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        int k = Integer.parseInt(in.readLine().trim());\n        int m = Integer.parseInt(in.readLine().trim());\n        int n = s.length();\n        int[][] move = new int[2 * n + 2][];\n        int[] link = new int[2 * n + 2], size = new int[2 * n + 2];\n        move[0] = new int[26];           // 0 means no step, nothing leads back to the start\n        link[0] = -1;\n        int cnt = 1, last = 0;\n        for (int i = 0; i < n; i++) {\n            int c = s.charAt(i) - 'a';\n            int cur = cnt++;\n            size[cur] = size[last] + 1;\n            move[cur] = new int[26];\n            int p = last;\n            while (p >= 0 && move[p][c] == 0) {\n                move[p][c] = cur;\n                p = link[p];\n            }\n            if (p >= 0) {\n                int q = move[p][c];\n                if (size[q] == size[p] + 1) {\n                    link[cur] = q;\n                } else {\n                    int copy = cnt++;\n                    size[copy] = size[p] + 1;\n                    move[copy] = move[q].clone();\n                    link[copy] = link[q];\n                    while (p >= 0 && move[p][c] == q) {\n                        move[p][c] = copy;\n                        p = link[p];\n                    }\n                    link[q] = copy;\n                    link[cur] = copy;\n                }\n            }\n            last = cur;\n        }\n        long total = 0;\n        for (int v = 1; v < cnt; v++) {\n            int c = Math.min(size[v], m) - Math.max(size[link[v]], k - 1);\n            if (c > 0) total += c;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-ministers-cable-plan",
  "title": "The minister’s cable plan",
  "slot": "complex",
  "topic": "Minimum spanning tree and the strictly second best one",
  "statement": "A chain of N islands will get electric light, and the islands are numbered from 1 to N. Latika must buy sea cables for it. She has M OFFERS on her table. An OFFER names two different islands and a price, and for this price one cable is laid between these two islands. Two OFFERS can name the same two islands, even with the same price. They are still two separate OFFERS, and each OFFER can be taken only once.\n\nA PLAN is a choice of exactly N - 1 OFFERS, and with their cables the current must be able to go from every island to every other island, directly or over other islands. A choice with more OFFERS is not a PLAN, even if it gives light to all. The COST of a PLAN is the sum of the prices of its OFFERS. The papers on the table are enough to make at least one PLAN.\n\nThe minister is a careful man. He has seen that the cheapest price often hides something bad. So he has made two words. The LOW COST is the smallest COST that any PLAN has. A PLAN is called DECENT if its COST is strictly more than the LOW COST. A PLAN that uses other OFFERS but has a COST equal to the LOW COST is not DECENT.\n\nLatika must bring two numbers to the meeting. The first one is the LOW COST. The second one is the smallest COST that a DECENT PLAN can have. It is possible that no PLAN is DECENT, and then the second number is -1. Find these two numbers.",
  "plain": "You have N places and M possible links with prices. A PLAN is a set of exactly N - 1 links that joins all places. Print the smallest total price of a PLAN. Then print the next larger total price that some PLAN can have, or -1 if all PLANS have the same price.",
  "note": "The second number must be strictly larger. A different PLAN with the same COST does not count. And you may not make a DECENT PLAN by adding one more cable, because a PLAN always has exactly N - 1 OFFERS.",
  "input": "Line 1: N, the number of islands.\nLine 2: M, the number of OFFERS.\nNext M lines: three integers U, V and W. This OFFER joins the islands U and V for the price W.",
  "output": "One line with two integers: the LOW COST, and the smallest COST of a DECENT PLAN or -1.",
  "constraints": "2 ≤ N ≤ 20000, N - 1 ≤ M ≤ 50000\n1 ≤ W ≤ 1000000000, U and V are different",
  "explain": "There are 4 islands, so a PLAN has 3 OFFERS. Only the OFFERS with prices 5 and 6 lead to island 4, so one of them is needed.\nTwo of the three OFFERS with price 3 join the islands 1, 2 and 3. With the price 5 the COST is 3 + 3 + 5 = 11.\nThere are three PLANS with COST 11, so taking other OFFERS of price 3 does not make a DECENT PLAN.\nWith the price 6 in place of 5 the COST is 3 + 3 + 6 = 12. Nothing lies between 11 and 12.\nThe answer is 11 12.",
  "tests": [
   {
    "input": "4\n5\n1 2 3\n2 3 3\n1 3 3\n3 4 5\n2 4 6",
    "output": "11 12"
   },
   {
    "input": "3\n4\n1 2 7\n2 3 7\n3 1 7\n2 1 7",
    "output": "14 -1"
   }
  ],
  "approach": [
   "Find one cheapest PLAN: take the OFFERS from cheap to dear and keep an OFFER if it joins two groups that are still separate.",
   "The best DECENT PLAN can always be made from it with one exchange: add one OFFER that was not taken, and remove one OFFER on the way between its two islands.",
   "For an added OFFER with price W, we want to remove the largest price on this way that is strictly smaller than W. If the largest price is equal to W, we need the second largest different price.",
   "So for each island and each step length 1, 2, 4, 8 and so on towards the top, keep the largest and the second largest different price on this part of the way.",
   "Go through all OFFERS that were not taken and keep the smallest increase. If no exchange makes the COST larger, print -1."
  ],
  "complexity": "O(M log M + (N + M) log N) time, O(N log N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    us, vs, ws = data[2::3], data[3::3], data[4::3]\n    boss = list(range(n + 1))\n    near = [[] for _ in range(n + 1)]\n    low = 0\n    rest = []\n    for e in sorted(range(m), key=ws.__getitem__):\n        a, b = us[e], vs[e]\n        while boss[a] != a:\n            boss[a] = boss[boss[a]]\n            a = boss[a]\n        while boss[b] != b:\n            boss[b] = boss[boss[b]]\n            b = boss[b]\n        if a == b:\n            rest.append(e)\n        else:\n            boss[a] = b\n            low += ws[e]\n            near[us[e]].append((vs[e], ws[e]))\n            near[vs[e]].append((us[e], ws[e]))\n    up = [0] * (n + 1)\n    big = [0] * (n + 1)         # largest price on the part\n    depth = [0] * (n + 1)\n    up[1] = 1\n    order = [1]\n    for u in order:\n        for v, w in near[u]:\n            if v != up[u]:\n                up[v] = u\n                big[v] = w\n                depth[v] = depth[u] + 1\n                order.append(v)\n    ups, bigs, secs = [up], [big], [[0] * (n + 1)]\n    deep = max(depth)\n    while (1 << len(ups)) <= deep:\n        up, big, sec = ups[-1], bigs[-1], secs[-1]\n        nb, ns = [0] * (n + 1), [0] * (n + 1)\n        for v in range(1, n + 1):\n            h = up[v]\n            x, y = big[v], big[h]\n            if x == y:\n                s = sec[v]\n                t = sec[h]\n            elif x > y:\n                s = sec[v]\n                t = y\n            else:\n                s = x\n                t = sec[h]\n                x = y\n            nb[v] = x\n            ns[v] = s if s > t else t\n        ups.append([up[h] for h in up])\n        bigs.append(nb)\n        secs.append(ns)\n    levels = list(zip(ups, bigs, secs))[::-1]\n    more = None\n    for e in rest:\n        a, b, w = us[e], vs[e], ws[e]\n        if depth[a] < depth[b]:\n            a, b = b, a\n        best = 0                # largest price smaller than w\n        d = depth[a] - depth[b]\n        j = 0\n        while d:\n            if d & 1:\n                x = bigs[j][a]\n                if x == w:\n                    x = secs[j][a]\n                if x > best:\n                    best = x\n                a = ups[j][a]\n            d >>= 1\n            j += 1\n        if a != b:\n            for up, big, sec in levels:\n                if up[a] != up[b]:\n                    for c in (a, b):\n                        x = big[c]\n                        if x == w:\n                            x = sec[c]\n                        if x > best:\n                            best = x\n                    a = up[a]\n                    b = up[b]\n            for c in (a, b):\n                x = bigs[0][c]\n                if best < x < w:\n                    best = x\n        if best and (more is None or w - best < more):\n            more = w - best\n    print(low, -1 if more is None else low + more)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int[] boss;\n    static int first, second;       // two largest different prices seen\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int find(int x) {\n        while (boss[x] != x) {\n            boss[x] = boss[boss[x]];\n            x = boss[x];\n        }\n        return x;\n    }\n\n    static void see(int w) {\n        if (w > first) {\n            second = first;\n            first = w;\n        } else if (w < first && w > second) {\n            second = w;\n        }\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        int[] u = new int[m], v = new int[m], w = new int[m];\n        long[] sorted = new long[m];\n        for (int i = 0; i < m; i++) {\n            u[i] = next();\n            v[i] = next();\n            w[i] = next();\n            sorted[i] = ((long) w[i] << 20) | i;\n        }\n        Arrays.sort(sorted);\n        boss = new int[n + 1];\n        for (int i = 1; i <= n; i++) boss[i] = i;\n        List<List<int[]>> near = new ArrayList<>();\n        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());\n        boolean[] taken = new boolean[m];\n        long low = 0;\n        for (long s : sorted) {\n            int e = (int) (s & ((1 << 20) - 1));\n            int a = find(u[e]), b = find(v[e]);\n            if (a == b) continue;\n            boss[a] = b;\n            taken[e] = true;\n            low += w[e];\n            near.get(u[e]).add(new int[]{v[e], w[e]});\n            near.get(v[e]).add(new int[]{u[e], w[e]});\n        }\n        int LOG = 15;\n        int[][] up = new int[LOG][n + 1], big = new int[LOG][n + 1], sec = new int[LOG][n + 1];\n        int[] depth = new int[n + 1], order = new int[n];\n        int size = 1;\n        order[0] = 1;\n        up[0][1] = 1;\n        for (int i = 0; i < size; i++) {\n            int x = order[i];\n            for (int[] y : near.get(x)) {\n                if (y[0] == up[0][x]) continue;\n                up[0][y[0]] = x;\n                big[0][y[0]] = y[1];\n                depth[y[0]] = depth[x] + 1;\n                order[size++] = y[0];\n            }\n        }\n        for (int j = 1; j < LOG; j++)\n            for (int x = 1; x <= n; x++) {\n                int h = up[j - 1][x];\n                up[j][x] = up[j - 1][h];\n                first = second = 0;\n                see(big[j - 1][x]);\n                see(sec[j - 1][x]);\n                see(big[j - 1][h]);\n                see(sec[j - 1][h]);\n                big[j][x] = first;\n                sec[j][x] = second;\n            }\n        long more = Long.MAX_VALUE;\n        for (int e = 0; e < m; e++) {\n            if (taken[e]) continue;\n            int a = u[e], b = v[e];\n            if (depth[a] < depth[b]) {\n                int t = a; a = b; b = t;\n            }\n            first = second = 0;\n            for (int j = LOG - 1; j >= 0; j--)\n                if (depth[a] - (1 << j) >= depth[b]) {\n                    see(big[j][a]);\n                    see(sec[j][a]);\n                    a = up[j][a];\n                }\n            if (a != b) {\n                for (int j = LOG - 1; j >= 0; j--)\n                    if (up[j][a] != up[j][b]) {\n                        see(big[j][a]);\n                        see(sec[j][a]);\n                        see(big[j][b]);\n                        see(sec[j][b]);\n                        a = up[j][a];\n                        b = up[j][b];\n                    }\n                see(big[0][a]);\n                see(big[0][b]);\n            }\n            int out = first < w[e] ? first : second;\n            if (out > 0) more = Math.min(more, w[e] - out);\n        }\n        System.out.println(low + \" \" + (more == Long.MAX_VALUE ? -1 : low + more));\n    }\n}"
  }
 },
 {
  "slug": "the-medicine-boat",
  "title": "The medicine boat",
  "slot": "complex",
  "topic": "Bitmask DP over visited stops",
  "statement": "Dr. Mathew has one boat and a box of medicine. This morning N islands have asked for his help. At time 0 he stands at the harbour, which has the number 0. The islands have the numbers 1 to N. All times of the day are counted in minutes from time 0.\n\nThe sea has strong currents, so the way from X to Y can take more or less time than the way from Y to X. A table tells the minutes of the TRIP between any two places. He goes from the harbour straight to the first island that he wants to help, and from each helped island straight to the next one. A TRIP from X to Y always takes exactly the time in the table. He never uses a third place as a halfway stop, even if this would be quicker.\n\nEach island I has a CLOSING TIME C[I], because the nurse there goes home. If the boat comes to island I at the minute C[I] or earlier, the island is SERVED. The work then takes T[I] minutes, and only after this can the boat leave. It does not matter if the work ends after the CLOSING TIME. If the boat would come later than C[I], then island I cannot be SERVED any more, and he does not go there. No island is SERVED twice. The sea is calm and the box never becomes empty.\n\nA ROUTE is the list of SERVED islands in the order of the visits. A ROUTE is GREAT if no other ROUTE has more islands. The END of a ROUTE is the minute when the work on its last island is finished. The way back to the harbour is not counted. If no island can be SERVED at all, the ROUTE is empty and its END is 0. Find how many islands a GREAT ROUTE has, and the smallest END among all GREAT ROUTES.",
  "plain": "Start at place 0 at time 0 and visit as many islands as possible, each at most once, in any order. You must arrive at island I not later than C[I], and then you stay there for T[I] minutes. Travel times are in a table and are different in the two directions. Print the largest number of islands, and the earliest time when the last work can be finished with this number.",
  "note": "The CLOSING TIME is only for the arrival, the work may end later. And first comes the number of islands: a quick ROUTE with fewer islands never wins.",
  "input": "Line 1: N, the number of islands.\nNext N lines: two integers T[I] and C[I] for island 1, 2, ..., N.\nNext N + 1 lines: the table. The line of place X (X = 0, 1, ..., N) has N + 1 integers, the minutes of the TRIP from X to 0, 1, ..., N. The number from a place to itself is 0 and is not used.",
  "output": "One line with two integers: the number of islands of a GREAT ROUTE and the smallest END.",
  "constraints": "1 ≤ N ≤ 13\n1 ≤ T[I] ≤ 1000, 0 ≤ C[I] ≤ 100000, 1 ≤ minutes of a TRIP between two different places ≤ 1000",
  "explain": "All three islands cannot be SERVED. After any two of them the boat comes too late to the third one.\nFirst 1, then 3: he comes to 1 at minute 4 and works until 9, comes to 3 at minute 11, which is just in time, and works until 15.\nFirst 2, then 1: he works on 2 from minute 3 to 5, comes to 1 at minute 10 and works until 15.\nFirst 2, then 3: he works on 2 until 5, comes to 3 at minute 8 and works until 12.\nThe most islands is 2 and the smallest END is 12.",
  "tests": [
   {
    "input": "3\n5 10\n2 12\n4 11\n0 4 3 9\n7 0 6 2\n2 5 0 3\n8 1 1 0",
    "output": "2 12"
   },
   {
    "input": "2\n10 3\n1 20\n0 3 5\n4 0 6\n9 9 0",
    "output": "2 20"
   }
  ],
  "approach": [
   "For the rest of the day only two things matter: which islands are already SERVED, and on which island he is now. The order before that is not important.",
   "Let early[S][I] be the earliest minute when the work on I is finished, if exactly the islands of the set S are SERVED and I was the last one. An earlier minute is never worse, so one number is enough.",
   "Begin with each island I that can be reached from the harbour in time.",
   "From early[S][I] try each island J that is not in S. If early[S][I] + TRIP is not later than C[J], use it with T[J] added for the set S with J.",
   "Write each set as a number from 0 to 2^N - 1. At the end take the largest set size that was reached and its smallest minute."
  ],
  "complexity": "O(2^N · N²) time, O(2^N · N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n = data[0]\n    work = data[1:2 * n + 1:2]\n    close = data[2:2 * n + 1:2]\n    p = 2 * n + 1\n    table = [data[p + i * (n + 1):p + (i + 1) * (n + 1)] for i in range(n + 1)]\n    far = 10 ** 9\n    full = 1 << n\n    early = [None] * full\n    for i in range(n):\n        if table[0][i + 1] <= close[i]:\n            early[1 << i] = [far] * n\n            early[1 << i][i] = table[0][i + 1] + work[i]\n    go = [[(j, 1 << j, table[i + 1][j + 1], close[j], work[j]) for j in range(n) if j != i] for i in range(n)]\n    best = (0, 0)\n    for s in range(1, full):\n        row = early[s]\n        if row is None:\n            continue\n        got = (-bin(s).count('1'), min(row))\n        if got < best:\n            best = got\n        for i in range(n):\n            now = row[i]\n            if now == far:\n                continue\n            for j, bit, way, c, w in go[i]:\n                if s & bit:\n                    continue\n                t = now + way\n                if t <= c:\n                    t += w\n                    nxt = early[s | bit]\n                    if nxt is None:\n                        nxt = early[s | bit] = [far] * n\n                    if t < nxt[j]:\n                        nxt[j] = t\n    print(-best[0], best[1])\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt();\n        int[] work = new int[n], close = new int[n];\n        for (int i = 0; i < n; i++) {\n            work[i] = in.nextInt();\n            close[i] = in.nextInt();\n        }\n        int[][] table = new int[n + 1][n + 1];\n        for (int i = 0; i <= n; i++)\n            for (int j = 0; j <= n; j++) table[i][j] = in.nextInt();\n        int far = 1000000000;\n        int[][] early = new int[1 << n][n];\n        for (int[] row : early) Arrays.fill(row, far);\n        for (int i = 0; i < n; i++)\n            if (table[0][i + 1] <= close[i]) early[1 << i][i] = table[0][i + 1] + work[i];\n        int most = 0, end = 0;\n        for (int s = 1; s < 1 << n; s++) {\n            int size = Integer.bitCount(s);\n            for (int i = 0; i < n; i++) {\n                int now = early[s][i];\n                if (now == far) continue;\n                if (size > most || size == most && now < end) {\n                    most = size;\n                    end = now;\n                }\n                for (int j = 0; j < n; j++) {\n                    if ((s >> j & 1) == 1) continue;\n                    int t = now + table[i + 1][j + 1];\n                    if (t <= close[j]) {\n                        int to = s | 1 << j;\n                        early[to][j] = Math.min(early[to][j], t + work[j]);\n                    }\n                }\n            }\n        }\n        System.out.println(most + \" \" + end);\n    }\n}"
  }
 },
 {
  "slug": "toolkits-of-the-turbine-hall",
  "title": "Toolkits of the turbine hall",
  "slot": "complex",
  "topic": "Counting over subsets of bits",
  "statement": "In the power station at Talcher there are 16 kinds of tools. Every kind has a STAMP, and the STAMP is a number. The first kind has the STAMP 1, the second 2, the third 4, the fourth 8. It goes on like this, and each STAMP is two times the one before. The last kind has the STAMP 32768.\n\nN workers come to the turbine hall this morning, and each brings a bag. A bag never has two tools of the same kind, but it can have tools of many different kinds, and it can also be empty. The guard at the door does not open the bags. He only asks for the CODE of each bag. The CODE is the sum of the STAMPS of all tools in the bag, and an empty bag has the CODE 0. The guard wears a brown cap, and he believes everybody.\n\nGanpat, the head of the hall, has to send out TEAMS. A TEAM is made of two different workers. It does not matter who is named first, so the workers 3 and 8 make only one TEAM. Two workers with the same CODE are still two different workers.\n\nTwo workers who both bring the same kind of tool will stand in each other’s way. So a TEAM is called SMOOTH if there is no kind of tool that is in both of its bags. But two people with empty hands cannot repair anything. So a TEAM is called USEFUL if at least one of its two bags is not empty. Ganpat looks only for TEAMS that are SMOOTH and also USEFUL. He does not send them out yet, so one worker can be in many of the TEAMS that he counts. Find the number of TEAMS that are both SMOOTH and USEFUL.",
  "plain": "There are N bags with tools of 16 kinds. For each bag you get only one number, the sum of the values 1, 2, 4, ..., 32768 of its tools. Count the pairs of bags that have no kind of tool in common. A pair of two empty bags does not count.",
  "note": "Two empty bags have nothing in common, but this pair must not be counted. And two bags with different CODES can still share a tool, for example 5 = 1 + 4 and 6 = 2 + 4.",
  "input": "Line 1: N, the number of workers.\nNext N lines: one integer each, the CODE of the bag of worker 1, 2, ..., N.",
  "output": "One integer, the number of TEAMS that are both SMOOTH and USEFUL.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ CODE ≤ 65535",
  "explain": "There are 5 workers with the CODES 6, 1, 0, 0 and 5. The bag with CODE 6 has the tools with the STAMPS 2 and 4, the bag with CODE 5 has the tools with the STAMPS 1 and 4.\nWorker 1 (code 6): good with code 1 and with both empty bags, but not with code 5, because both have the tool with STAMP 4. That is 3 TEAMS.\nWorker 2 (code 1): good with both empty bags, but not with code 5, because both have the tool with STAMP 1. That is 2 more.\nThe two empty bags together are not USEFUL. Each of them is good with code 5, and that is 2 more.\nSo the answer is 3 + 2 + 2 = 7.",
  "tests": [
   {
    "input": "5\n6\n1\n0\n0\n5",
    "output": "7"
   },
   {
    "input": "4\n0\n0\n0\n0",
    "output": "0"
   }
  ],
  "approach": [
   "A CODE tells exactly which tools are in the bag: write it with the digits 0 and 1, and each digit 1 is one tool.",
   "For a bag X, the other bag may only have tools from the ones that X does not have. Call this set of missing tools REST(X). Its number is 65535 - X.",
   "So we need, for every set S, the number of bags whose tools all lie inside S. Begin with the number of bags that are exactly S.",
   "Go through the 16 tools one by one. For each set S with this tool, add the count of the same set without this tool. After 16 rounds every set has its full count.",
   "Add up the counts of REST(X) for all bags X. An empty bag is also counted with itself there, so take away the number of empty bags. Divide by 2, and take away the pairs of two empty bags."
  ],
  "complexity": "O(N + 16 · 2^16) time, O(2^16) space",
  "solution": {
   "python": "import sys\nfrom operator import add\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    codes = data[1:data[0] + 1]\n    full = 1 << 16\n    count = [0] * full\n    for x in codes:\n        count[x] += 1\n    empty = count[0]\n    inside = count\n    step = 1\n    while step < full:\n        for s in range(step, full, 2 * step):\n            inside[s:s + step] = map(add, inside[s:s + step], inside[s - step:s])\n        step *= 2\n    total = 0\n    for x in codes:\n        total += inside[full - 1 - x]\n    print((total - empty) // 2 - empty * (empty - 1) // 2)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int full = 1 << 16;\n        int[] codes = new int[n];\n        long[] inside = new long[full];\n        for (int i = 0; i < n; i++) {\n            codes[i] = next();\n            inside[codes[i]]++;\n        }\n        long empty = inside[0];\n        for (int b = 0; b < 16; b++)\n            for (int s = 0; s < full; s++)\n                if ((s >> b & 1) == 1) inside[s] += inside[s ^ (1 << b)];\n        long total = 0;\n        for (int x : codes) total += inside[full - 1 - x];\n        System.out.println((total - empty) / 2 - empty * (empty - 1) / 2);\n    }\n}"
  }
 },
 {
  "slug": "the-day-one-station-sleeps",
  "title": "The day one station sleeps",
  "slot": "complex",
  "topic": "Cut points of a network and sizes of the parts",
  "statement": "N small power stations stand in the hills around Chamoli, and M power lines run between them. Every line joins two different stations and carries current in both directions. Two stations can also be joined by more than one line. The stations have the numbers 1 to N, and all of them were painted white last year.\n\nTwo stations are FRIENDS if current can go from one to the other, over one line or over many lines with other stations in between. A CIRCLE is a station together with all its FRIENDS. So each station is in exactly one CIRCLE, and a station without any line is a CIRCLE of its own. Nobody has promised that all stations are in one CIRCLE. The SIZE of a CIRCLE is the number of its stations.\n\nNext month exactly one station must SLEEP for a day, because its machines will be cleaned. While it SLEEPS, no current can go into it, out of it or through it, and all its lines are dead. On that day the sleeping station does not belong to any CIRCLE, and the CIRCLES of the other stations are formed anew without it. The STRENGTH of the day is the SIZE of the largest CIRCLE on that day. If there is no other station, the STRENGTH is 0.\n\nShanta, the chief engineer, does not want a good day. She wants to see the worst thing that can happen. So she is afraid of the station whose SLEEP gives the smallest STRENGTH. If several stations give the same smallest STRENGTH, she writes down only the one with the smallest number. Find the number of this station and the STRENGTH of the day on which it SLEEPS.",
  "plain": "You get a network of N places and M links. Take away one place with all its links. The rest falls into groups, and you look at the size of the largest group. Choose the place for which this largest group is as small as possible. On a tie take the smallest place number. Print the place and the size of the largest group.",
  "note": "The station with the most lines is not always the right one. And the network can have separate parts from the beginning, so a part far away from the sleeping station can be the largest one.",
  "input": "Line 1: N, the number of stations.\nLine 2: M, the number of lines.\nNext M lines: two integers U and V, the stations at the two ends of a line.",
  "output": "One line with two integers: the number of the station and the STRENGTH.",
  "constraints": "1 ≤ N ≤ 50000, 0 ≤ M ≤ 50000\nU and V are different",
  "explain": "The stations 1, 2, 3 are joined in a ring, then come 4, 5, 6 and 7 in one line behind 3. Station 8 has no line.\nWhen 4 SLEEPS, the CIRCLES are 1, 2, 3 and 5, 6, 7 and 8. The largest has 3 stations.\nWhen 3 SLEEPS, the CIRCLES are 1, 2 and 4, 5, 6, 7 and 8. The largest has 4 stations.\nWhen 5 SLEEPS, 1, 2, 3, 4 stay together, so the largest has 4. For all other stations it is 5 or more.\nSo the answer is station 4 with STRENGTH 3.",
  "tests": [
   {
    "input": "8\n7\n1 2\n2 3\n3 1\n3 4\n4 5\n5 6\n6 7",
    "output": "4 3"
   },
   {
    "input": "4\n2\n3 4\n1 2",
    "output": "1 2"
   }
  ],
  "approach": [
   "Taking away each station and counting again is too slow. One walk through the network is enough.",
   "Walk from station to station, always as deep as possible, and give the stations numbers in the order in which you first come to them. For each station find LOW, the smallest number that it or the stations below it can reach with one line that the walk did not use.",
   "Let X be a station and Y one that was first reached from X. If LOW of Y is not smaller than the number of X, then Y and everything below it is cut off when X SLEEPS. This is one group. Its size is the number of stations below Y with Y.",
   "All stations of this CIRCLE that are not cut off in this way stay together as one more group.",
   "Compare these groups with the largest CIRCLE that does not contain X. For this keep the two largest SIZES of the beginning. Take the station with the smallest result."
  ],
  "complexity": "O(N + M) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    near = [[] for _ in range(n + 1)]\n    for i in range(2, 2 + 2 * m, 2):\n        u, v = data[i], data[i + 1]\n        near[u].append(v)\n        near[v].append(u)\n    num = [0] * (n + 1)\n    low = [0] * (n + 1)\n    size = [1] * (n + 1)\n    parent = [0] * (n + 1)\n    cut = [0] * (n + 1)        # stations cut off below x\n    worst = [0] * (n + 1)      # largest cut off group below x\n    circle = [0] * (n + 1)     # first station of the circle\n    count = 0\n    sizes = [(0, 0), (0, 0)]\n    for s in range(1, n + 1):\n        if num[s]:\n            continue\n        order = []\n        count += 1\n        num[s] = low[s] = count\n        circle[s] = s\n        order.append(s)\n        stack = [s]\n        turn = [iter(near[s])]\n        while stack:\n            u = stack[-1]\n            for v in turn[-1]:\n                if num[v]:\n                    if v != parent[u] and num[v] < low[u]:\n                        low[u] = num[v]\n                else:\n                    count += 1\n                    num[v] = low[v] = count\n                    parent[v] = u\n                    circle[v] = s\n                    stack.append(v)\n                    turn.append(iter(near[v]))\n                    break\n            else:\n                stack.pop()\n                turn.pop()\n                q = parent[u]\n                if q:\n                    size[q] += size[u]\n                    if low[u] < low[q]:\n                        low[q] = low[u]\n                    if low[u] >= num[q]:\n                        cut[q] += size[u]\n                        if size[u] > worst[q]:\n                            worst[q] = size[u]\n        sizes.append((size[s], s))\n    sizes.sort(reverse=True)\n    best = (n + 1, 0)\n    for x in range(1, n + 1):\n        s = circle[x]\n        other = sizes[1][0] if sizes[0][1] == s else sizes[0][0]\n        now = max(other, worst[x], size[s] - 1 - cut[x])\n        if now < best[0]:\n            best = (now, x)\n    print(best[1], best[0])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        int[] turn = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];\n        Arrays.fill(turn, -1);\n        for (int i = 0; i < m; i++) {\n            int u = next(), v = next();\n            to[2 * i] = v; nxt[2 * i] = turn[u]; turn[u] = 2 * i;\n            to[2 * i + 1] = u; nxt[2 * i + 1] = turn[v]; turn[v] = 2 * i + 1;\n        }\n        int[] num = new int[n + 1], low = new int[n + 1], size = new int[n + 1], parent = new int[n + 1];\n        int[] cut = new int[n + 1], worst = new int[n + 1], circle = new int[n + 1], stack = new int[n + 1];\n        int count = 0, big1 = 0, big2 = 0, big1At = 0;\n        for (int s = 1; s <= n; s++) {\n            if (num[s] > 0) continue;\n            int top = 0;\n            stack[top++] = s;\n            num[s] = low[s] = ++count;\n            size[s] = 1;\n            circle[s] = s;\n            while (top > 0) {\n                int u = stack[top - 1];\n                if (turn[u] >= 0) {\n                    int v = to[turn[u]];\n                    turn[u] = nxt[turn[u]];\n                    if (num[v] == 0) {\n                        num[v] = low[v] = ++count;\n                        size[v] = 1;\n                        parent[v] = u;\n                        circle[v] = s;\n                        stack[top++] = v;\n                    } else if (v != parent[u]) {\n                        low[u] = Math.min(low[u], num[v]);\n                    }\n                } else {\n                    top--;\n                    int q = parent[u];\n                    if (q > 0) {\n                        size[q] += size[u];\n                        low[q] = Math.min(low[q], low[u]);\n                        if (low[u] >= num[q]) {\n                            cut[q] += size[u];\n                            worst[q] = Math.max(worst[q], size[u]);\n                        }\n                    }\n                }\n            }\n            if (size[s] > big1) {\n                big2 = big1;\n                big1 = size[s];\n                big1At = s;\n            } else if (size[s] > big2) {\n                big2 = size[s];\n            }\n        }\n        int best = n + 1, at = 0;\n        for (int x = 1; x <= n; x++) {\n            int s = circle[x];\n            int now = Math.max(s == big1At ? big2 : big1, Math.max(worst[x], size[s] - 1 - cut[x]));\n            if (now < best) {\n                best = now;\n                at = x;\n            }\n        }\n        System.out.println(at + \" \" + best);\n    }\n}"
  }
 },
 {
  "slug": "the-captains-second-wish",
  "title": "The captain’s second wish",
  "slot": "complex",
  "topic": "Shortest and strictly second shortest route, with counting",
  "statement": "There are N islands in a wide bay, numbered from 1 to N, and M sea LANES between them. Because of the current, a LANE goes from one island to another island in one direction only. Every LANE has a SAILING TIME in minutes. The post office is on island 1 and the hospital is on island N.\n\nCaptain Rustom carries medicine. A TRIP starts on island 1 and ends on island N, and the boat sails only on LANES, in their own direction. A TRIP may come to the same island many times, also to island 1 or island N, and it may use the same LANE again. The boat is painted blue and white.\n\nEvery island also has a REST TIME in minutes. Each time the boat comes to an island and then sails on from there, it must first wait for the REST TIME of this island. There is no waiting before the first LANE of a TRIP, and no waiting after the last LANE. The LENGTH of a TRIP is the sum of all SAILING TIMES and all waiting on the way. If a LANE is used two times, its SAILING TIME is added two times.\n\nA TRIP is called PROUD if no TRIP has a smaller LENGTH. All captains want PROUD TRIPS, so the sea is always full there. A TRIP that is not PROUD is called CALM. A CALM TRIP is called WISE if no CALM TRIP has a smaller LENGTH. Rustom wants a WISE TRIP, but he must also report how full the sea will be.\n\nTwo TRIPS are different if their lists of islands, written in the order of the visit, are different. Find the LENGTH of a WISE TRIP, or -1 if no WISE TRIP exists, and also the number of different PROUD TRIPS modulo 1000000007, which is 0 if there is no TRIP at all.",
  "plain": "Go from island 1 to island N on one-way lanes. A route costs its lane times plus the rest time of every island where you stop in between. Islands and lanes can be used again. PROUD routes are the ones with the smallest cost. WISE routes have the smallest cost that is really bigger than that. Print the WISE cost (or -1), then how many PROUD routes there are.",
  "note": "Two routes with the same smallest time are both PROUD, so the second one is not the WISE one. And the WISE route may go in a circle and come to an island again.",
  "input": "Line 1: N, the number of islands.\nLine 2: M, the number of LANES.\nNext N lines: one integer each, the REST TIME of islands 1 to N.\nNext M lines: three integers A, B and T. The LANE goes from island A to island B and has SAILING TIME T. A and B are different, and no two LANES have the same A and the same B.",
  "output": "One line with two integers: the LENGTH of a WISE TRIP (or -1), and the number of PROUD TRIPS modulo 1000000007.",
  "constraints": "2 ≤ N ≤ 50000, 1 ≤ M ≤ 100000\n0 ≤ REST TIME ≤ 1000000000, 1 ≤ T ≤ 1000000000",
  "explain": "TRIP 1, 2, 4 sails 3, waits 2 on island 2 and sails 3. Its LENGTH is 8.\nTRIP 1, 3, 4 sails 2, waits 1 on island 3 and sails 5. Its LENGTH is also 8. So there are 2 PROUD TRIPS.\nEvery other TRIP must first go in the circle 1, 3, 1. This is 2 + 1 + 1 minutes, and then 2 minutes of waiting on island 1, together 6.\nAfter the circle the boat still needs 8 minutes, so the LENGTH of a WISE TRIP is 6 + 8 = 14.\nThe answer is 14 2.",
  "tests": [
   {
    "input": "4\n5\n2\n2\n1\n5\n1 2 3\n1 3 2\n2 4 3\n3 4 5\n3 1 1",
    "output": "14 2"
   },
   {
    "input": "2\n1\n4\n4\n1 2 7",
    "output": "-1 1"
   }
  ],
  "approach": [
   "Put the waiting into the lanes: a lane that leaves island A costs T plus the REST TIME of A. Only for the very first lane there is no waiting, so make an extra start point 0 with copies of the lanes of island 1 without waiting.",
   "For every island keep two times: the smallest, and the smallest one that is strictly bigger. Two are enough, because a third best time on the way can never give a second best time at the end.",
   "Always go on from the smallest time that is still open. A new time at an island can become the best (the old best moves to second place), can be equal to the best, or can become the second.",
   "Keep the number of ways only for the best time. If a better time comes, take over the number of ways. If an equal time comes, add it.",
   "At island N print the second time, or -1, and the number of ways."
  ],
  "complexity": "O((N + M) log M) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    rest = [0] + data[2:2 + n]\n    out = [[] for _ in range(n + 1)]\n    p = 2 + n\n    for _ in range(m):\n        a, b, t = data[p], data[p + 1], data[p + 2]\n        p += 3\n        out[a].append((b, t + rest[a]))\n        if a == 1:\n            out[0].append((b, t))\n    mod = 1000000007\n    far = 1 << 62\n    best = [far] * (n + 1)\n    second = [far] * (n + 1)\n    ways = [0] * (n + 1)\n    best[0] = 0\n    ways[0] = 1\n    size = n + 1\n    heap = [0]\n    while heap:\n        d, u = divmod(heappop(heap), size)\n        if d == best[u]:\n            w = ways[u]\n        elif d == second[u]:\n            w = 0\n        else:\n            continue\n        for v, t in out[u]:\n            e = d + t\n            if e < best[v]:\n                second[v] = best[v]\n                best[v] = e\n                ways[v] = w\n                heappush(heap, e * size + v)\n            elif e == best[v]:\n                ways[v] = (ways[v] + w) % mod\n            elif e < second[v]:\n                second[v] = e\n                heappush(heap, e * size + v)\n    print(second[n] if second[n] < far else -1, ways[n])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int[] head, nxt, to;\n    static long[] cost;\n    static int cnt = 0;\n\n    static void add(int a, int b, long t) {\n        to[cnt] = b;\n        cost[cnt] = t;\n        nxt[cnt] = head[a];\n        head[a] = cnt++;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        long[] rest = new long[n + 1];\n        for (int i = 1; i <= n; i++) rest[i] = next();\n        head = new int[n + 1];\n        Arrays.fill(head, -1);\n        nxt = new int[2 * m];\n        to = new int[2 * m];\n        cost = new long[2 * m];\n        for (int i = 0; i < m; i++) {\n            int a = next(), b = next(), t = next();\n            add(a, b, t + rest[a]);\n            if (a == 1) add(0, b, t);\n        }\n        long far = Long.MAX_VALUE, mod = 1000000007L;\n        long[] best = new long[n + 1], second = new long[n + 1], ways = new long[n + 1];\n        Arrays.fill(best, far);\n        Arrays.fill(second, far);\n        best[0] = 0;\n        ways[0] = 1;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{0, 0});\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            long d = top[0];\n            int u = (int) top[1];\n            long w;\n            if (d == best[u]) w = ways[u];\n            else if (d == second[u]) w = 0;\n            else continue;\n            for (int e = head[u]; e >= 0; e = nxt[e]) {\n                int v = to[e];\n                long x = d + cost[e];\n                if (x < best[v]) {\n                    second[v] = best[v];\n                    best[v] = x;\n                    ways[v] = w;\n                    heap.add(new long[]{x, v});\n                } else if (x == best[v]) {\n                    ways[v] = (ways[v] + w) % mod;\n                } else if (x < second[v]) {\n                    second[v] = x;\n                    heap.add(new long[]{x, v});\n                }\n            }\n        }\n        System.out.println((second[n] < far ? second[n] : -1) + \" \" + ways[n]);\n    }\n}"
  }
 },
 {
  "slug": "the-belt-inspector",
  "title": "The belt inspector",
  "slot": "complex",
  "topic": "Route that uses every one-way edge once (Euler trail)",
  "statement": "Under the floor of a new airport there is a big hall for the bags. In the hall there are N STATIONS, numbered from 1 to N, and M moving belts. Every belt starts at one STATION and ends at another STATION, and it moves in this direction only. Two or more belts can go from the same STATION to the same STATION, and each of them is a separate belt. Some STATIONS may have no belt at all.\n\nInspector Trupti has to test the belts before the opening. She stands on the belts herself, with a lamp in her hand. She may begin at any STATION she likes. From the STATION where she is, she takes a belt that starts there and rides it to its end. Then she takes the next belt from there, and so on. She can not walk from one STATION to another, because the hall is full of machines.\n\nA ROUTE is called FULL if she rides every one of the M belts exactly one time. It does not have to end at the STATION where it began. The CODE of a FULL ROUTE is the list of the STATIONS in the order of the ROUTE: first the STATION where she begins, and then the end STATION of every belt that she rides. So a CODE always has M + 1 numbers, and the same STATION can come in it many times.\n\nTo compare two different CODES, look for the first place from the left where they have different numbers. The CODE that has the smaller number at this place is the EARLIER one. The numbers are compared as numbers, so 9 is smaller than 10.\n\nThe manager wants to print only one CODE on the test paper. Find the CODE of a FULL ROUTE such that no FULL ROUTE has an EARLIER CODE, or print IMPOSSIBLE if there is no FULL ROUTE.",
  "plain": "There are points and one-way roads. Make one walk that uses every road exactly once. You may begin anywhere, and you can not jump. Write down the points of the walk in order. If there are many such walks, take the list that is smallest at the first place where the lists differ. If there is no such walk, print IMPOSSIBLE.",
  "note": "Always taking the belt to the smallest STATION can bring you to a STATION where you are stuck while other belts are still waiting. And the smallest STATION is not always allowed as the first one.",
  "input": "Line 1: N, the number of STATIONS.\nLine 2: M, the number of belts.\nNext M lines: two integers A and B, a belt that goes from STATION A to STATION B. A and B are different.",
  "output": "One line: the M + 1 numbers of the CODE with one space between them, or the word IMPOSSIBLE.",
  "constraints": "2 ≤ N ≤ 20000, 1 ≤ M ≤ 20000",
  "explain": "STATION 1 has two belts that start there and only one that ends there, so she must begin at STATION 1.\nIf she takes the belt 1 to 2 first, she is stuck, because no belt starts at STATION 2. So she goes to 3.\nFrom 3 the belt to 1 looks good because 1 is small. But then only the belt to 2 is left there, and the belts between 3 and 4 are never used.\nSo she goes 3, 4, 3 first, then 1, and at last 2.\nThe CODE is 1 3 4 3 1 2.",
  "tests": [
   {
    "input": "4\n5\n1 3\n3 4\n1 2\n3 1\n4 3",
    "output": "1 3 4 3 1 2"
   },
   {
    "input": "3\n2\n1 2\n1 3",
    "output": "IMPOSSIBLE"
   }
  ],
  "approach": [
   "Count for each STATION how many belts start there and how many end there. In a FULL ROUTE they are equal everywhere, or the first STATION has one more start and the last one has one more end. Anything else is IMPOSSIBLE.",
   "If one STATION has one more start, she must begin there. If all are equal, begin at the smallest STATION that has a belt.",
   "Walk and always take the unused belt to the smallest STATION. When you are stuck, this STATION is the last one of the CODE that is not written yet. Write it down and go one step back.",
   "Go on in the same way from there: if an unused belt starts here, take it, else write the STATION and go back again.",
   "Read the written list from its end. If it has fewer than M + 1 numbers, some belts can not be reached and the answer is IMPOSSIBLE."
  ],
  "complexity": "O(N + M log M) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    out = [[] for _ in range(n + 1)]\n    more = [0] * (n + 1)\n    for i in range(2, 2 + 2 * m, 2):\n        a, b = data[i], data[i + 1]\n        out[a].append(b)\n        more[a] += 1\n        more[b] -= 1\n    first = 0\n    for v in range(1, n + 1):\n        if more[v] > 1 or more[v] < -1:\n            print(\"IMPOSSIBLE\")\n            return\n        if more[v] == 1:\n            if first:\n                print(\"IMPOSSIBLE\")\n                return\n            first = v\n    if not first:\n        first = 1\n        while not out[first]:\n            first += 1\n    for x in out:\n        x.sort(reverse=True)      # the smallest one is at the end\n    path = [first]\n    code = []\n    while path:\n        v = path[-1]\n        if out[v]:\n            path.append(out[v].pop())\n        else:\n            code.append(path.pop())\n    if len(code) < m + 1:\n        print(\"IMPOSSIBLE\")\n    else:\n        print(*code[::-1])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        List<List<Integer>> out = new ArrayList<>();\n        for (int i = 0; i <= n; i++) out.add(new ArrayList<>());\n        int[] more = new int[n + 1];\n        for (int i = 0; i < m; i++) {\n            int a = next(), b = next();\n            out.get(a).add(b);\n            more[a]++;\n            more[b]--;\n        }\n        int first = 0;\n        boolean ok = true;\n        for (int v = 1; v <= n; v++) {\n            if (more[v] > 1 || more[v] < -1) ok = false;\n            if (more[v] == 1) {\n                if (first > 0) ok = false;\n                first = v;\n            }\n        }\n        if (!ok) {\n            System.out.println(\"IMPOSSIBLE\");\n            return;\n        }\n        if (first == 0) {\n            first = 1;\n            while (out.get(first).isEmpty()) first++;\n        }\n        for (List<Integer> x : out) Collections.sort(x);\n        int[] used = new int[n + 1], path = new int[m + 1], code = new int[m + 1];\n        int len = 1, done = 0;\n        path[0] = first;\n        while (len > 0) {\n            int v = path[len - 1];\n            if (used[v] < out.get(v).size()) {\n                path[len++] = out.get(v).get(used[v]++);\n            } else {\n                code[done++] = v;\n                len--;\n            }\n        }\n        if (done < m + 1) {\n            System.out.println(\"IMPOSSIBLE\");\n            return;\n        }\n        StringBuilder sb = new StringBuilder();\n        for (int i = m; i >= 0; i--) {\n            sb.append(code[i]);\n            if (i > 0) sb.append(' ');\n        }\n        System.out.println(sb);\n    }\n}"
  }
 },
 {
  "slug": "darkness-in-the-forest",
  "title": "Darkness in the forest",
  "slot": "complex",
  "topic": "Area of joined rectangles, sweep with a segment tree",
  "statement": "A forest near Nainital has the shape of a rectangle. On the map its lower left corner is the point (0, 0) and its upper right corner is the point (W, H). The first number is always the distance to the east and the second number is the distance to the north, in metres. A number below 0 means to the west or to the south. All sides of the forest go exactly from west to east or from south to north.\n\nLast year the forest office bought N cameras, because somebody was cutting trees at night. Camera i stands on a high pole at the point (X, Y) and has two numbers, P and Q. It SEES every point that is at most P metres to the west or to the east of the pole and at the same time at most Q metres to the south or to the north of it. So a camera always SEES a rectangle, and the pole is in its middle. A camera can look over the trees, and one camera never hides anything from another one.\n\nThe poles were put up in a hurry. Some of them stand outside of the forest, in the fields. Many cameras SEE the same ground, and there can even be two poles at the same point. The head ranger Umesh does not want to know how good a single camera is. For him the ground outside of the forest has no meaning, even when a camera SEES it. The cameras send their pictures by radio.\n\nA part of the forest is called DARK if no camera SEES it. The thieves know these parts very well, and they lie in many separate pieces. Umesh wants to send men on foot there, and he pays them by the area. Find the total DARK area in square metres.",
  "plain": "A big rectangle from (0, 0) to (W, H) is given, and N smaller rectangles, each by its middle point and its reach P to both sides and Q up and down. The small ones can overlap and can go out of the big one. Print the area of the big rectangle that is not covered by any small one.",
  "note": "P and Q go to both sides of the pole, so the rectangle is 2P wide and 2Q high. Ground that is seen by two cameras counts only once, and ground outside of the forest does not count at all.",
  "input": "Line 1: two integers W and H.\nLine 2: N, the number of cameras.\nNext N lines: four integers X, Y, P and Q of one camera.",
  "output": "One integer, the total DARK area.",
  "constraints": "1 ≤ W, H ≤ 1000000000, 1 ≤ N ≤ 10000\n-1000000000 ≤ X, Y ≤ 1000000000, 1 ≤ P, Q ≤ 1000000000",
  "explain": "The forest is 10 wide and 6 high, so its area is 60.\nCamera 1 SEES from -1 to 5 east and from -1 to 3 north. Inside of the forest this is 5 times 3 = 15.\nCamera 2 SEES from 3 to 7 and from 1 to 5. This is 16, but 4 of it is already seen by camera 1.\nCamera 3 stands outside. Only the corner from 9 to 10 and from 5 to 6 is in the forest, and this is 1.\nSeen are 15 + 16 - 4 + 1 = 28 square metres, so 60 - 28 = 32 are DARK.",
  "tests": [
   {
    "input": "10 6\n3\n2 1 3 2\n5 3 2 2\n12 6 3 1",
    "output": "32"
   },
   {
    "input": "4 4\n2\n2 2 2 2\n2 2 1 1",
    "output": "0"
   }
  ],
  "approach": [
   "Turn each camera into a rectangle and cut off everything outside of the forest. If nothing is left, forget the camera.",
   "Move a line from west to east. At the west side of a rectangle its part from south to north is switched on, and at the east side it is switched off.",
   "Between two such moments the covered length on the line does not change. So add (covered length) times (distance to the next moment).",
   "To know the covered length quickly, cut the line at all south and north ends and build a segment tree on the small pieces. Each node keeps how many rectangles cover it fully, and its covered length.",
   "Print W times H minus the collected area."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    w, h, n = data[0], data[1], data[2]\n    moments = []\n    ends = set()\n    for i in range(3, 3 + 4 * n, 4):\n        x, y, p, q = data[i:i + 4]\n        x1, x2 = max(0, x - p), min(w, x + p)\n        y1, y2 = max(0, y - q), min(h, y + q)\n        if x1 < x2 and y1 < y2:\n            moments.append((x1, 1, y1, y2))\n            moments.append((x2, -1, y1, y2))\n            ends.add(y1)\n            ends.add(y2)\n    if not moments:\n        print(w * h)\n        return\n    moments.sort()\n    ys = sorted(ends)\n    place = {y: i for i, y in enumerate(ys)}\n    size = 1\n    while size < len(ys):\n        size *= 2\n    whole = [0] * (2 * size)\n    for i in range(len(ys) - 1):\n        whole[size + i] = ys[i + 1] - ys[i]\n    for i in range(size - 1, 0, -1):\n        whole[i] = whole[2 * i] + whole[2 * i + 1]\n    times = [0] * (2 * size)\n    cover = [0] * (4 * size)       # zeros behind the last level help the leaves\n    seen = 0\n    before = 0\n    for x, change, y1, y2 in moments:\n        seen += cover[1] * (x - before)\n        before = x\n        a = place[y1] + size\n        b = place[y2] + size\n        left, right = a, b - 1\n        while a < b:\n            if a & 1:\n                times[a] += change\n                cover[a] = whole[a] if times[a] else cover[2 * a] + cover[2 * a + 1]\n                a += 1\n            if b & 1:\n                b -= 1\n                times[b] += change\n                cover[b] = whole[b] if times[b] else cover[2 * b] + cover[2 * b + 1]\n            a >>= 1\n            b >>= 1\n        left >>= 1\n        right >>= 1\n        while left:\n            cover[left] = whole[left] if times[left] else cover[2 * left] + cover[2 * left + 1]\n            if right != left:\n                cover[right] = whole[right] if times[right] else cover[2 * right] + cover[2 * right + 1]\n            left >>= 1\n            right >>= 1\n    print(w * h - seen)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    static long[] ys, cover;\n    static int[] times;\n\n    static void change(int node, int lo, int hi, int a, int b, int c) {\n        if (a >= hi || b <= lo) return;\n        if (a <= lo && hi <= b) {\n            times[node] += c;\n        } else {\n            int mid = (lo + hi) / 2;\n            change(2 * node, lo, mid, a, b, c);\n            change(2 * node + 1, mid, hi, a, b, c);\n        }\n        if (times[node] > 0) cover[node] = ys[hi] - ys[lo];\n        else if (hi - lo == 1) cover[node] = 0;\n        else cover[node] = cover[2 * node] + cover[2 * node + 1];\n    }\n\n    public static void main(String[] args) throws IOException {\n        long w = next(), h = next();\n        int n = (int) next();\n        List<long[]> moments = new ArrayList<>();\n        TreeSet<Long> ends = new TreeSet<>();\n        for (int i = 0; i < n; i++) {\n            long x = next(), y = next(), p = next(), q = next();\n            long x1 = Math.max(0, x - p), x2 = Math.min(w, x + p);\n            long y1 = Math.max(0, y - q), y2 = Math.min(h, y + q);\n            if (x1 < x2 && y1 < y2) {\n                moments.add(new long[]{x1, 1, y1, y2});\n                moments.add(new long[]{x2, -1, y1, y2});\n                ends.add(y1);\n                ends.add(y2);\n            }\n        }\n        long seen = 0;\n        if (!moments.isEmpty()) {\n            moments.sort((s, t) -> Long.compare(s[0], t[0]));\n            int k = ends.size();\n            ys = new long[k];\n            int j = 0;\n            for (long y : ends) ys[j++] = y;\n            cover = new long[4 * k];\n            times = new int[4 * k];\n            long before = 0;\n            for (long[] e : moments) {\n                seen += cover[1] * (e[0] - before);\n                before = e[0];\n                int a = Arrays.binarySearch(ys, e[2]), b = Arrays.binarySearch(ys, e[3]);\n                change(1, 0, k - 1, a, b, (int) e[1]);\n            }\n        }\n        System.out.println(w * h - seen);\n    }\n}"
  }
 },
 {
  "slug": "the-panel-in-the-mine",
  "title": "The panel in the mine",
  "slot": "complex",
  "topic": "Largest XOR of a path in a tree",
  "statement": "An old copper mine has N HALLS, numbered from 1 to N. They are joined by N - 1 tunnels, and a person can walk from any HALL to any other HALL through the tunnels. On the door of every tunnel there is a CODE, which is a whole number.\n\nEngineer Ipsita always carries a panel with 30 small lamps, numbered from 0 to 29. Lamp 0 is worth 1 point. Every next lamp is worth two times as much as the lamp before it, so lamp 1 is worth 2 points, lamp 2 is worth 4 points, and so on. The SHINE of the panel is the sum of the points of all lamps that burn at this moment. Every number from 0 to 1073741823 is the SHINE of exactly one picture of burning and dark lamps. We say that a lamp BELONGS to a number if it burns in the picture of this number. For example, lamps 0 and 2 BELONG to the number 5, and no lamp BELONGS to 0.\n\nThe panel feels the doors. When Ipsita walks through a tunnel, in any direction, every lamp that BELONGS to the CODE of this tunnel changes: a burning lamp goes dark, and a dark lamp starts to burn. All other lamps stay as they are. This happens again every time she walks through a tunnel. Nothing changes while she is inside a HALL. Ipsita also wears a helmet with its own light, but this light is not a part of the panel.\n\nBefore a WALK the panel always has the SHINE S, and it does not matter where the WALK starts. A WALK can start in any HALL and can end in any HALL. She can turn around, and she can use a tunnel many times. She can also stay in the first HALL and not walk at all, and this is also a WALK. Find the largest SHINE that the panel can have at the end of a WALK.",
  "plain": "The mine is a tree and each tunnel has a number. The panel shows a number, at first S. Walking through a tunnel flips those lamps of the panel (bits) that are 1 in the number of the tunnel. Start and stop wherever you want, or do not move. Print the largest number that the panel can show at the end.",
  "note": "The panel does not start with 0. It starts with S, and a WALK that is best for 0 can be bad for S. Also, points are not just added: a lamp that already burns goes dark.",
  "input": "Line 1: N, the number of HALLS.\nLine 2: S, the SHINE before a WALK.\nNext N - 1 lines: three integers U, V and C, a tunnel between HALL U and HALL V with CODE C.",
  "output": "One integer, the largest SHINE at the end of a WALK.",
  "constraints": "1 ≤ N ≤ 50000\n0 ≤ S, C ≤ 1073741823",
  "explain": "S is 4, so at the start only lamp 2 burns.\nThe best WALK starts in HALL 1 and goes to HALL 2 through the tunnel with CODE 3. Lamps 0 and 1 start to burn, and the SHINE is 7.\nThen it goes to HALL 4 through the tunnel with CODE 8. Lamp 3 starts to burn, and the SHINE is 15.\nThe WALK from HALL 3 to HALL 4 has CODES 6 and 8, but 6 turns lamp 2 off, and the SHINE at the end is only 10.\nWith 15 all lamps from 0 to 3 burn. No CODE has a higher lamp, so 15 is the answer.",
  "tests": [
   {
    "input": "4\n4\n1 2 3\n2 3 6\n4 2 8",
    "output": "15"
   },
   {
    "input": "2\n12\n1 2 5",
    "output": "12"
   }
  ],
  "approach": [
   "Changing lamps is the XOR of two numbers. Using a tunnel twice changes nothing, so only the direct way between two HALLS matters.",
   "Let D[v] be the XOR of all CODES from HALL 1 to HALL v. The XOR on the way from u to v is D[u] XOR D[v], because the common part cancels.",
   "So we need the largest value of S XOR D[u] XOR D[v], where u and v can be the same.",
   "Build the answer from the highest lamp down. Suppose that this lamp can burn too, and look only at the bits from this lamp upwards: is there a pair of D values that gives it? Put the cut D values in a set and look for the partner of each one.",
   "If a pair exists, keep the lamp in the answer, else leave it dark. Then go to the next lower lamp."
  ],
  "complexity": "O(30 · N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, s = data[0], data[1]\n    near = [[] for _ in range(n + 1)]\n    for i in range(2, 2 + 3 * (n - 1), 3):\n        u, v, c = data[i], data[i + 1], data[i + 2]\n        near[u].append((v, c))\n        near[v].append((u, c))\n    d = [-1] * (n + 1)\n    d[1] = 0\n    todo = [1]\n    for u in todo:\n        for v, c in near[u]:\n            if d[v] < 0:\n                d[v] = d[u] ^ c\n                todo.append(v)\n    values = set(d[1:])\n    best = 0\n    for bit in range(29, -1, -1):\n        cut = {x >> bit for x in values}\n        want = best * 2 + 1\n        partner = want ^ (s >> bit)\n        for x in cut:\n            if x ^ partner in cut:\n                best = want\n                break\n        else:\n            best = want - 1\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), s = next();\n        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n], code = new int[2 * n];\n        Arrays.fill(head, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next(), c = next();\n            to[cnt] = v; code[cnt] = c; nxt[cnt] = head[u]; head[u] = cnt++;\n            to[cnt] = u; code[cnt] = c; nxt[cnt] = head[v]; head[v] = cnt++;\n        }\n        int[] d = new int[n + 1], todo = new int[n];\n        Arrays.fill(d, -1);\n        d[1] = 0;\n        todo[0] = 1;\n        int size = 1;\n        for (int i = 0; i < size; i++) {\n            int u = todo[i];\n            for (int e = head[u]; e >= 0; e = nxt[e]) {\n                if (d[to[e]] < 0) {\n                    d[to[e]] = d[u] ^ code[e];\n                    todo[size++] = to[e];\n                }\n            }\n        }\n        // every value is stored bit by bit from the highest lamp\n        int[][] child = new int[2][30 * n + 2];\n        int nodes = 1;\n        for (int i = 1; i <= n; i++) {\n            int at = 0;\n            for (int bit = 29; bit >= 0; bit--) {\n                int b = d[i] >> bit & 1;\n                if (child[b][at] == 0) child[b][at] = nodes++;\n                at = child[b][at];\n            }\n        }\n        int best = 0;\n        for (int i = 1; i <= n; i++) {\n            int x = d[i] ^ s, at = 0, got = 0;\n            for (int bit = 29; bit >= 0; bit--) {\n                int b = 1 - (x >> bit & 1);\n                if (child[b][at] != 0) got |= 1 << bit;\n                else b = 1 - b;\n                at = child[b][at];\n            }\n            best = Math.max(best, got);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "old-and-new-stations",
  "title": "Old and new stations",
  "slot": "complex",
  "topic": "DP on a tree with three states",
  "statement": "A power company in the hills has N STATIONS, numbered from 1 to N. They are joined by N - 1 thick cables. Each cable joins two STATIONS, and from every STATION you can come to every other STATION along the cables. Two STATIONS are called NEIGHBOURS if one cable joins them directly.\n\nSome STATIONS are OLD and some are NEW. An OLD STATION has machines that can become too hot, so somebody must watch it day and night. A NEW STATION has a computer that switches everything off in time, so nobody has to watch it. The computers were very expensive, and that is why not all STATIONS have one.\n\nThe company wants to give houses to some engineers. An engineer gets a house in one STATION, and a STATION can have at most one such house. From there he watches his own STATION and also all its NEIGHBOURS, because he can see their meters on his table. He can not watch anything that is farther away. The rent of a house is different in every STATION, and it does not depend on what the engineer has to watch.\n\nA house can also be rented in a NEW STATION, if this is useful for its NEIGHBOURS. It is no problem if one STATION is watched by two or more engineers. A PLAN is a list of STATIONS where a house is rented, and it can be empty. A PLAN is called SAFE if every OLD STATION is watched by at least one engineer. The COST of a PLAN is the sum of the rents of all its houses. Find the smallest COST of a SAFE PLAN.",
  "plain": "The stations form a tree. Choose some stations and pay the rent of each chosen one. A chosen station takes care of itself and of the stations joined directly to it. Every OLD station must be taken care of. NEW stations do not need this, but you may still choose them. Print the smallest total rent.",
  "note": "A NEW STATION needs nobody, but it can be the cheapest place for an engineer who watches the OLD ones around it. And an OLD STATION does not need its own engineer.",
  "input": "Line 1: N, the number of STATIONS.\nNext N lines: two integers C and T for the STATIONS 1 to N. C is the rent of a house there. T is 1 if the STATION is OLD and 0 if it is NEW.\nNext N - 1 lines: two integers U and V, two STATIONS that are joined by a cable.",
  "output": "One integer, the smallest COST of a SAFE PLAN.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ C ≤ 1000000000",
  "explain": "STATIONS 1, 3, 5 and 6 are OLD. STATIONS 2 and 4 are NEW.\nA house in STATION 2 costs 5. From there the engineer watches the OLD STATIONS 1 and 3.\nA house in STATION 6 costs 4. From there the engineer watches 6 and 5.\nNow all four OLD STATIONS are watched. STATION 4 is watched by nobody, but it is NEW, so this is allowed.\nThe COST is 5 + 4 = 9, and no SAFE PLAN is cheaper.",
  "tests": [
   {
    "input": "6\n8 1\n5 0\n7 1\n1 0\n6 1\n4 1\n1 2\n2 3\n3 4\n3 5\n5 6",
    "output": "9"
   },
   {
    "input": "3\n4 0\n2 0\n9 0\n1 2\n1 3",
    "output": "0"
   }
  ],
  "approach": [
   "Hang the tree on STATION 1 and work from the leaves up. For each STATION v keep three smallest costs for the part below it (v and everything under it).",
   "HOUSE: v has a house. Each child can then be in any state, also not watched, because v watches it.",
   "DONE: v has no house and needs nothing more. For a NEW v the children only have to be fine without v. For an OLD v at least one child must have a house, so add the smallest extra price to give one child a house.",
   "WAIT: v has no house and nobody below watches it. All children are fine, and the parent of v must have a house if v is OLD.",
   "Go through the STATIONS from the farthest to STATION 1. The answer is the smaller one of HOUSE and DONE at STATION 1."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    rent = [0] + data[1:2 * n:2]\n    old = [0] + data[2:2 * n + 1:2]\n    near = [[] for _ in range(n + 1)]\n    for i in range(2 * n + 1, 4 * n - 1, 2):\n        u, v = data[i], data[i + 1]\n        near[u].append(v)\n        near[v].append(u)\n    parent = [0] * (n + 1)\n    order = [1]\n    for u in order:\n        for v in near[u]:\n            if v != parent[u]:\n                parent[v] = u\n                order.append(v)\n    far = 1 << 60\n    house = rent[:]                # grows while children are added\n    wait = [0] * (n + 1)\n    extra = [far] * (n + 1)        # cheapest way to give one child a house\n    done = 0\n    for v in reversed(order):\n        done = wait[v] + extra[v] if old[v] else wait[v]\n        q = parent[v]\n        fine = min(house[v], done)\n        house[q] += min(house[v], wait[v])\n        wait[q] += fine\n        if house[v] - fine < extra[q]:\n            extra[q] = house[v] - fine\n    print(min(house[1], done))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long[] house = new long[n + 1], wait = new long[n + 1], extra = new long[n + 1];\n        boolean[] old = new boolean[n + 1];\n        for (int i = 1; i <= n; i++) {\n            house[i] = next();\n            old[i] = next() == 1;\n        }\n        Arrays.fill(extra, 1L << 60);\n        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];\n        Arrays.fill(head, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next();\n            to[cnt] = v; nxt[cnt] = head[u]; head[u] = cnt++;\n            to[cnt] = u; nxt[cnt] = head[v]; head[v] = cnt++;\n        }\n        int[] parent = new int[n + 1], order = new int[n];\n        order[0] = 1;\n        int size = 1;\n        for (int i = 0; i < size; i++) {\n            int u = order[i];\n            for (int e = head[u]; e >= 0; e = nxt[e]) {\n                if (to[e] != parent[u]) {\n                    parent[to[e]] = u;\n                    order[size++] = to[e];\n                }\n            }\n        }\n        long done = 0;\n        for (int i = n - 1; i >= 0; i--) {\n            int v = order[i], q = parent[v];\n            done = old[v] ? wait[v] + extra[v] : wait[v];\n            long fine = Math.min(house[v], done);\n            house[q] += Math.min(house[v], wait[v]);\n            wait[q] += fine;\n            extra[q] = Math.min(extra[q], house[v] - fine);\n        }\n        System.out.println(Math.min(house[1], done));\n    }\n}"
  }
 },
 {
  "slug": "lamp-or-fan",
  "title": "Lamp or fan",
  "slot": "complex",
  "topic": "2-SAT, choices that are forced",
  "statement": "On a small island there is a guest house with N rooms, numbered from 1 to N. The electric line from the mainland is weak. So the owner Parveen can put only one thing into each room: a LAMP or a FAN. No room may stay empty, and no room may get both.\n\nShe asked her guests, and they gave her M slips of paper. Every slip has two HALVES. One HALF names one room and one thing, for example “room 4 gets a FAN”. A HALF is TRUE if this room really gets this thing. A slip is HAPPY if at least one of its two HALVES is TRUE. So it is also HAPPY if both HALVES are TRUE. The two HALVES of one slip may name two different rooms or the same room, and the same slip can be given two times. Many guests write with a pencil, and Parveen can still read everything.\n\nA PLAN says for each of the N rooms what it gets. A PLAN is called GOOD if every slip is HAPPY. There can be very many GOOD PLANS, and there can be none.\n\nBefore she buys the lamps and the fans, she wants to know where she has no choice. A room is called FIXED if it gets the same thing in all GOOD PLANS. This means that this room gets a LAMP in every GOOD PLAN, or this room gets a FAN in every GOOD PLAN. Two different FIXED rooms do not need to get the same thing. Some rooms may not be named on any slip, but they must get a LAMP or a FAN too. Find the number of FIXED rooms, or print -1 if there is no GOOD PLAN.",
  "plain": "Each room gets either a lamp or a fan. Each slip says: this room gets this, or that room gets that, and at least one of the two must be right. Look at all ways to fill the rooms that make every slip right. If there is none, print -1. Else count the rooms that have the same thing in all of these ways.",
  "note": "A room can be FIXED even if no single slip forces it. Slips work together: if a LAMP in room 1 leads step by step to a FAN in room 1, then room 1 can never have a LAMP.",
  "input": "Line 1: N, the number of rooms.\nLine 2: M, the number of slips.\nNext M lines: four integers A, X, B and Y. The first HALF says that room A gets a LAMP if X is 1, or a FAN if X is 0. The second HALF says the same for room B and Y.",
  "output": "One integer: the number of FIXED rooms, or -1 if there is no GOOD PLAN.",
  "constraints": "1 ≤ N ≤ 5000, 1 ≤ M ≤ 20000",
  "explain": "Slip 1 says: room 1 LAMP or room 2 LAMP. Slip 2 says: room 1 LAMP or room 2 FAN. Room 2 can make only one of them HAPPY, so room 1 must get a LAMP.\nSlip 3 says: room 1 FAN or room 3 FAN. Room 1 has a LAMP, so room 3 must get a FAN.\nSlip 4 says: room 3 LAMP or room 4 LAMP. Room 3 has a FAN, so room 4 must get a LAMP.\nRoom 2 can get a LAMP or a FAN, and all slips stay HAPPY.\nFIXED are the rooms 1, 3 and 4, so the answer is 3.",
  "tests": [
   {
    "input": "4\n4\n1 1 2 1\n1 1 2 0\n1 0 3 0\n3 1 4 1",
    "output": "3"
   },
   {
    "input": "3\n3\n1 1 1 1\n2 0 3 1\n1 0 1 0",
    "output": "-1"
   }
  ],
  "approach": [
   "Make two points for each room: “room has a LAMP” and “room has a FAN”. A slip with HALVES P and Q gives two arrows: if P is not TRUE then Q must be, and if Q is not TRUE then P must be.",
   "If the LAMP point and the FAN point of one room can reach each other along the arrows, there is no GOOD PLAN. Find the groups of points that reach each other (strongly connected components) and test this.",
   "If a GOOD PLAN exists, a room is FIXED exactly when one of its two points can reach the other one. For example, if LAMP leads to FAN, then LAMP is never possible.",
   "To know who reaches whom, go through the groups so that a group comes after all groups that it points to. Give each group a big set of bits, one bit for every group it can reach, and join the sets along the arrows.",
   "Count the rooms where the bit of the other point is set."
  ],
  "complexity": "O(N + M) steps, and O(N + M) joins of bit sets with 2N bits. The bit sets need N² / 2 bytes.",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    size = 2 * n\n    out = [[] for _ in range(size)]\n    for i in range(2, 2 + 4 * m, 4):\n        p = 2 * data[i] - 2 + data[i + 1]\n        q = 2 * data[i + 2] - 2 + data[i + 3]\n        out[p ^ 1].append(q)\n        out[q ^ 1].append(p)\n    # groups come out so that a group comes after all groups it points to\n    number = [0] * size\n    low = [0] * size\n    group = [-1] * size\n    used = [0] * size\n    reach = []\n    keep = []\n    clock = 0\n    for s in range(size):\n        if number[s]:\n            continue\n        clock += 1\n        number[s] = low[s] = clock\n        keep.append(s)\n        path = [s]\n        while path:\n            u = path[-1]\n            if used[u] < len(out[u]):\n                v = out[u][used[u]]\n                used[u] += 1\n                if not number[v]:\n                    clock += 1\n                    number[v] = low[v] = clock\n                    keep.append(v)\n                    path.append(v)\n                elif group[v] < 0 and number[v] < low[u]:\n                    low[u] = number[v]\n                continue\n            path.pop()\n            if path and low[u] < low[path[-1]]:\n                low[path[-1]] = low[u]\n            if low[u] == number[u]:\n                g = len(reach)\n                members = []\n                while True:\n                    v = keep.pop()\n                    group[v] = g\n                    members.append(v)\n                    if v == u:\n                        break\n                bits = 1 << g\n                for v in members:\n                    for w in out[v]:\n                        h = group[w]\n                        if h != g and not bits >> h & 1:\n                            bits |= reach[h]\n                reach.append(bits)\n    fixed = 0\n    for a in range(0, size, 2):\n        g, h = group[a], group[a + 1]\n        if g == h:\n            print(-1)\n            return\n        if reach[g] >> h & 1 or reach[h] >> g & 1:\n            fixed += 1\n    print(fixed)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), size = 2 * n;\n        int[] head = new int[size], nxt = new int[2 * m], to = new int[2 * m];\n        Arrays.fill(head, -1);\n        int cnt = 0;\n        for (int i = 0; i < m; i++) {\n            int p = 2 * next() - 2;\n            p += next();\n            int q = 2 * next() - 2;\n            q += next();\n            to[cnt] = q; nxt[cnt] = head[p ^ 1]; head[p ^ 1] = cnt++;\n            to[cnt] = p; nxt[cnt] = head[q ^ 1]; head[q ^ 1] = cnt++;\n        }\n        int[] number = new int[size], low = new int[size], group = new int[size];\n        int[] at = head.clone(), keep = new int[size], path = new int[size];\n        Arrays.fill(group, -1);\n        BitSet[] reach = new BitSet[size];\n        int clock = 0, groups = 0, kept = 0, len = 0;\n        for (int s = 0; s < size; s++) {\n            if (number[s] > 0) continue;\n            number[s] = low[s] = ++clock;\n            keep[kept++] = s;\n            path[len++] = s;\n            while (len > 0) {\n                int u = path[len - 1];\n                if (at[u] >= 0) {\n                    int v = to[at[u]];\n                    at[u] = nxt[at[u]];\n                    if (number[v] == 0) {\n                        number[v] = low[v] = ++clock;\n                        keep[kept++] = v;\n                        path[len++] = v;\n                    } else if (group[v] < 0) {\n                        low[u] = Math.min(low[u], number[v]);\n                    }\n                    continue;\n                }\n                len--;\n                if (len > 0) low[path[len - 1]] = Math.min(low[path[len - 1]], low[u]);\n                if (low[u] == number[u]) {\n                    int from = kept;\n                    do {\n                        kept--;\n                        group[keep[kept]] = groups;\n                    } while (keep[kept] != u);\n                    BitSet bits = new BitSet(groups + 1);\n                    bits.set(groups);\n                    for (int i = kept; i < from; i++) {\n                        for (int e = head[keep[i]]; e >= 0; e = nxt[e]) {\n                            int h = group[to[e]];\n                            if (!bits.get(h)) bits.or(reach[h]);\n                        }\n                    }\n                    reach[groups++] = bits;\n                }\n            }\n        }\n        int fixed = 0;\n        for (int a = 0; a < size; a += 2) {\n            int g = group[a], h = group[a + 1];\n            if (g == h) {\n                System.out.println(-1);\n                return;\n            }\n            if (reach[g].get(h) || reach[h].get(g)) fixed++;\n        }\n        System.out.println(fixed);\n    }\n}"
  }
 },
 {
  "slug": "diesel-for-the-tanks",
  "title": "Diesel for the tanks",
  "slot": "complex",
  "topic": "Counting with upper limits, inclusion and exclusion",
  "statement": "An airport near the desert has N machines that make electricity when the main line fails. Each machine has its own diesel tank. Tank i has F litres inside at this moment, and it can hold at most C litres. The tanks have different sizes, and some of them may already be full.\n\nAt night a tanker lorry brings exactly R litres of diesel. The driver pours it into the tanks, and he can go to them in any order. He measures with a one litre can, so every tank gets a whole number of litres from the lorry. A tank may also get nothing. The driver is not allowed to take diesel back out of a tank or to move it from one tank to another one.\n\nA POURING says for each tank how many litres it gets from the lorry. Two POURINGS are different if at least one tank gets a different number of litres. The order in which the driver goes to the tanks does not make a POURING different.\n\nThe night officer Mrinal has three rules. First, no tank may hold more than its C litres at the end. Second, every tank must hold at least M litres at the end, where M is the same number for all tanks. The diesel that was inside before counts here too. Third, the lorry must be empty when it leaves, because it has to carry water in the morning. A POURING is called LEGAL if it follows all three rules. Find the number of LEGAL POURINGS modulo 1000000007.",
  "plain": "There are N tanks. Tank i already holds F and has space up to C. Give out exactly R whole litres. At the end each tank must hold at least M and at most its C. Count in how many ways the R litres can be split between the tanks. Print the count modulo 1000000007.",
  "note": "M is about the litres at the end, not about the litres from the lorry. A tank with F bigger than M can get 0. And if some tank has C smaller than M, the answer is 0.",
  "input": "Line 1: N, the number of tanks.\nLine 2: R, the litres in the lorry.\nLine 3: M, the smallest number of litres that every tank must hold at the end.\nNext N lines: two integers F and C of one tank.",
  "output": "One integer, the number of LEGAL POURINGS modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 15, 1 ≤ R ≤ 1000000000\n0 ≤ M ≤ 1000000000, 0 ≤ F ≤ C ≤ 1000000000",
  "explain": "R is 7 and every tank must hold at least 4 at the end.\nTank 1 holds 3 of 5, so it must get 1 or 2 litres. Tank 2 holds 5 of 7, so it can get 0, 1 or 2.\nTank 3 holds 0 of 6, so it must get 4, 5 or 6.\nThe LEGAL POURINGS are 1 0 6, 1 1 5, 1 2 4, 2 0 5 and 2 1 4. Each of them has the sum 7. The answer is 5.",
  "tests": [
   {
    "input": "3\n7\n4\n3 5\n5 7\n0 6",
    "output": "5"
   },
   {
    "input": "2\n6\n5\n0 4\n2 9",
    "output": "0"
   }
  ],
  "approach": [
   "Tank i must get at least LOW = max(0, M - F) and can get at most C - F. If LOW is bigger than C - F, the answer is 0. Give LOW to every tank first. If R is not enough, the answer is 0.",
   "Now X litres are left, and tank i can take from 0 to S more, where S = C - F - LOW.",
   "Without the upper limits, X litres can be split between N tanks in “X + N - 1 choose N - 1” ways.",
   "Count the wrong ones with subsets: if a group of tanks breaks its limit, give each of them S + 1 litres first and split the rest freely. Subtract for groups with an odd number of tanks and add for groups with an even number.",
   "There are at most 2^15 groups. For the choose number, multiply N - 1 numbers and divide by (N - 1)! with the inverse modulo 1000000007."
  ],
  "complexity": "O(2^N · N) time, O(2^N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, left, m = data[0], data[1], data[2]\n    mod = 1000000007\n    spare = []\n    for i in range(3, 3 + 2 * n, 2):\n        f, c = data[i], data[i + 1]\n        low = max(0, m - f)\n        if low > c - f:\n            print(0)\n            return\n        left -= low\n        spare.append(c - f - low)\n    if left < 0:\n        print(0)\n        return\n    groups = [(left, 1)]           # litres still free, sign\n    for s in spare:\n        groups += [(x - s - 1, -g) for x, g in groups if x > s]\n    total = 0\n    for x, g in groups:\n        ways = g\n        for j in range(1, n):\n            ways = ways * (x + j) % mod\n        total += ways\n    under = 1\n    for j in range(1, n):\n        under = under * j % mod\n    print(total * pow(under, mod - 2, mod) % mod)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    static final long MOD = 1000000007L;\n\n    static long power(long b, long e) {\n        long res = 1;\n        b %= MOD;\n        while (e > 0) {\n            if ((e & 1) == 1) res = res * b % MOD;\n            b = b * b % MOD;\n            e >>= 1;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long left = sc.nextLong(), m = sc.nextLong();\n        long[] spare = new long[n];\n        boolean ok = true;\n        for (int i = 0; i < n; i++) {\n            long f = sc.nextLong(), c = sc.nextLong();\n            long low = Math.max(0, m - f);\n            if (low > c - f) ok = false;\n            left -= low;\n            spare[i] = c - f - low;\n        }\n        if (!ok || left < 0) {\n            System.out.println(0);\n            return;\n        }\n        long total = 0;\n        for (int g = 0; g < 1 << n; g++) {\n            long x = left;\n            for (int i = 0; i < n; i++) if ((g >> i & 1) == 1) x -= spare[i] + 1;\n            if (x < 0) continue;\n            long ways = 1;\n            for (int j = 1; j < n; j++) ways = ways * ((x + j) % MOD) % MOD;\n            if (Integer.bitCount(g) % 2 == 1) ways = (MOD - ways) % MOD;\n            total = (total + ways) % MOD;\n        }\n        long under = 1;\n        for (int j = 1; j < n; j++) under = under * j % MOD;\n        System.out.println(total * power(under, MOD - 2) % MOD);\n    }\n}"
  }
 },
 {
  "slug": "boats-in-the-narrow-gate",
  "title": "Boats in the narrow gate",
  "slot": "complex",
  "topic": "Counting orders by the number of pairs in the wrong order",
  "statement": "In a fishing harbour there are N boats. No two of them have the same size. They are numbered by size, so boat 1 is the smallest and boat N is the largest one. Every morning all N boats go out through a narrow gate, one after another, and each boat goes out exactly one time. The gate is so old that nobody knows who built it.\n\nThe list of the boat numbers in the order of going out is called the LINE of this day. The boat that goes out first stands on PLACE 1 of the LINE, the next one on PLACE 2, and the last one on PLACE N.\n\nA small boat does not like to wait for a larger boat, because of the waves. Take any two boats of the LINE, and they do not have to be directly one after the other. This pair is called BAD if the larger boat goes out before the smaller one. The NOISE of a LINE is the number of its BAD pairs. If the boats go out from the smallest to the largest, then the NOISE is 0.\n\nOviya has a small office at the gate. Two PLACES are given out by law and she can not change them. The largest boat has a radio, so it must stand exactly on PLACE P. The smallest boat carries the letters, so it must stand exactly on PLACE Q. The other boats can stand on the other PLACES in any order. A LINE is called LAWFUL if it follows these two rules and if its NOISE is exactly K. All BAD pairs count for the NOISE, also the pairs with the largest or the smallest boat. Find the number of different LAWFUL LINES modulo 1000000007.",
  "plain": "Write the numbers 1 to N in some order. N must be on place P and 1 must be on place Q. Count the pairs in which a bigger number stands somewhere before a smaller number. This count must be exactly K. Print how many such orders there are, modulo 1000000007.",
  "note": "The pair of the largest and the smallest boat is only one pair. If the largest stands before the smallest, do not count this pair two times. And BAD pairs can be far apart in the LINE.",
  "input": "Line 1: N, the number of boats.\nLine 2: K, the NOISE that is wanted.\nLine 3: two integers P and Q, the PLACE of boat N and the PLACE of boat 1. P and Q are different.",
  "output": "One integer, the number of LAWFUL LINES modulo 1000000007.",
  "constraints": "2 ≤ N ≤ 300, 0 ≤ K ≤ 44850\n1 ≤ P, Q ≤ N",
  "explain": "There are 5 boats. Boat 5 must stand on PLACE 2 and boat 1 on PLACE 4, and the NOISE must be 6.\nIn the LINE 3 5 2 1 4 the BAD pairs are 3 and 2, 3 and 1, 5 and 2, 5 and 1, 5 and 4, 2 and 1. These are 6.\nIn the LINE 2 5 4 1 3 the BAD pairs are 2 and 1, 5 and 4, 5 and 1, 5 and 3, 4 and 1, 4 and 3. These are also 6.\nThe other four LINES with boat 5 on PLACE 2 and boat 1 on PLACE 4 have a NOISE of 5, 7, 7 or 8. So the answer is 2.",
  "tests": [
   {
    "input": "5\n6\n2 4",
    "output": "2"
   },
   {
    "input": "4\n2\n1 3",
    "output": "0"
   }
  ],
  "approach": [
   "Boat N on PLACE P is larger than all boats behind it, so it always gives N - P BAD pairs. Boat 1 on PLACE Q always gives Q - 1 BAD pairs. If P is smaller than Q, the pair of these two was counted twice, so subtract 1.",
   "Subtract all this from K. The rest must come from the other N - 2 boats alone, and they can stand in any order on the free PLACES. If the rest is below 0, the answer is 0.",
   "Let count[j] be the number of orders of the first i boats with j BAD pairs. Put the next larger boat into the order: it can stand before 0, 1, 2, up to i boats, and it gives that many new BAD pairs.",
   "So the new count[j] is the sum of i + 1 neighbouring old values. Take this sum from running totals in one step.",
   "Do this for all N - 2 boats and print the value for the rest."
  ],
  "complexity": "O(N · K) time, O(K) space",
  "solution": {
   "python": "import sys\nfrom itertools import accumulate\n\n\ndef main():\n    n, k, p, q = map(int, sys.stdin.read().split())\n    mod = 1000000007\n    rest = k - (n - p) - (q - 1) + (1 if p < q else 0)\n    m = n - 2\n    if rest < 0 or rest > m * (m - 1) // 2:\n        print(0)\n        return\n    count = [1]\n    for i in range(2, m + 1):\n        # the new boat gives 0 .. i-1 new bad pairs\n        size = min(rest, i * (i - 1) // 2) + 1\n        run = list(accumulate(count))\n        run += [run[-1]] * (size - len(run))\n        count = [x % mod for x in run[:i]]\n        count += [(x - y) % mod for x, y in zip(run[i:size], run)]\n        del count[size:]\n    print(count[rest] % mod)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), k = sc.nextInt(), p = sc.nextInt(), q = sc.nextInt();\n        long mod = 1000000007L;\n        int rest = k - (n - p) - (q - 1) + (p < q ? 1 : 0);\n        if (rest < 0) {\n            System.out.println(0);\n            return;\n        }\n        long[] count = new long[rest + 1];\n        count[0] = 1;\n        for (int i = 2; i <= n - 2; i++) {\n            long[] cur = new long[rest + 1];\n            long run = 0;\n            for (int j = 0; j <= rest; j++) {\n                run += count[j];\n                if (j >= i) run -= count[j - i];\n                run = (run % mod + mod) % mod;\n                cur[j] = run;\n            }\n            count = cur;\n        }\n        System.out.println(count[rest]);\n    }\n}"
  }
 },
 {
  "slug": "plans-of-the-stone-company",
  "title": "Plans of the stone company",
  "slot": "complex",
  "topic": "Choosing projects with shared costs, minimum cut",
  "statement": "A company digs for coloured stone in the hills. For the next year its people wrote N PLANS, numbered from 1 to N. If the company carries out a PLAN, the buyers pay a fixed amount for it, and this amount is the VALUE of the PLAN in rupees.\n\nBut the work can not be done by hand. There is a price list with M machines, numbered from 1 to M, and the company owns none of them today. Every PLAN has its own list of machines that it NEEDS, and this list can also be empty. A PLAN can be carried out only if the company has bought every machine that this PLAN NEEDS. If even one of them is missing, the buyers pay nothing at all.\n\nThe director Yezdi knows one good thing about the machines. They are strong and the PLANS are done in different months, so one machine can be used for any number of PLANS. That is why no machine is bought more than one time. The price must be paid in full, even if only one PLAN uses the machine. A machine can not be hired and can not be sold again.\n\nA CHOICE is a set of PLANS that will be carried out. It can be all PLANS, some of them, or none. For a CHOICE the company buys exactly the machines that at least one PLAN of the CHOICE NEEDS. The GAIN of a CHOICE is the sum of the VALUES of its PLANS minus the sum of the prices of the machines that are bought. The CHOICE without any PLAN has the GAIN 0.\n\nA CHOICE is called TOP if no other CHOICE has a larger GAIN. Every PLAN also means a lot of paper work, so Yezdi wants a TOP CHOICE with few PLANS. Find the GAIN of a TOP CHOICE, and the smallest number of PLANS that a TOP CHOICE can have.",
  "plain": "Each plan brings money but needs some machines. A machine is paid once and then all plans can use it. Choose any set of plans. The gain is the money of the plans minus the price of all machines they need. Print the largest gain. Then print how few plans are enough to reach this largest gain.",
  "note": "A PLAN that loses money alone can still be good, because another PLAN pays for the same machine too. So you can not decide about the PLANS one by one. A PLAN that adds exactly 0 must be left out.",
  "input": "Line 1: N, the number of PLANS.\nLine 2: M, the number of machines.\nNext M lines: one integer each, the price of machines 1 to M.\nNext N lines: one integer each, the VALUE of PLANS 1 to N.\nNext N lines: M integers each, with spaces between them. Line I belongs to PLAN I. Number J in this line is 1 if the PLAN NEEDS machine J, and 0 if it does not.",
  "output": "One line with two integers: the GAIN of a TOP CHOICE and the smallest number of PLANS in a TOP CHOICE.",
  "constraints": "1 ≤ N ≤ 60, 1 ≤ M ≤ 60\n1 ≤ price ≤ 1000000, 1 ≤ VALUE ≤ 1000000",
  "explain": "PLAN 1 NEEDS machine 1, PLAN 2 NEEDS machines 1 and 2, PLAN 3 NEEDS machine 2, and PLAN 4 NEEDS machine 3.\nAlone, PLAN 1 has the GAIN 8 - 10 = -2, and PLAN 2 has the GAIN 7 - 10 - 6 = -9. PLAN 3 has the GAIN 9 - 6 = 3.\nTogether, PLANS 1, 2 and 3 bring 8 + 7 + 9 = 24. They need only machines 1 and 2, and these cost 16. The GAIN is 8.\nPLAN 4 brings 5 but needs machine 3 for 5 more. The GAIN stays 8, so this CHOICE is also TOP, but it has one PLAN more.\nWith only one or two PLANS the best GAIN is 3, for example from PLAN 3 alone. So the answer is 8 3.",
  "tests": [
   {
    "input": "4\n3\n10\n6\n5\n8\n7\n9\n5\n1 0 0\n1 1 0\n0 1 0\n0 0 1",
    "output": "8 3"
   },
   {
    "input": "2\n2\n9\n4\n8\n4\n1 0\n1 1",
    "output": "0 0"
   }
  ],
  "approach": [
   "Think of the money as water in pipes. Start gives each PLAN a pipe as big as its VALUE. Each machine has a pipe to the end as big as its price. From a PLAN to each machine that it NEEDS there is a pipe without a limit.",
   "To separate the start from the end, some pipes must be cut. Cutting the pipe of a PLAN means that we give up its VALUE. Cutting the pipe of a machine means that we buy it. A pipe without a limit is never cut, so every PLAN that we keep has all its machines.",
   "So the largest GAIN is the sum of all VALUES minus the cheapest cut, and the cheapest cut is as large as the largest flow.",
   "For the few PLANS, multiply all VALUES and prices by 61 and then make each VALUE smaller by 1. A better GAIN is still always better, and for equal GAIN each PLAN costs 1.",
   "Let R be the result with these new numbers. The GAIN is R / 61 rounded up, and the number of PLANS is 61 · GAIN - R."
  ],
  "complexity": "O((N + M)² · E) time in the worst case with E pipes, but much faster in practice",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m = data[0], data[1]\n    many = 61\n    start, end = n + m, n + m + 1\n    pipes = [[] for _ in range(n + m + 2)]\n    to = []\n    room = []\n\n    def pipe(a, b, c):\n        pipes[a].append(len(to))\n        to.append(b)\n        room.append(c)\n        pipes[b].append(len(to))\n        to.append(a)\n        room.append(0)\n\n    for j in range(m):\n        pipe(n + j, end, data[2 + j] * many)\n    p = 2 + m + n                  # here the table of needs begins\n    total = 0\n    for i in range(n):\n        v = data[2 + m + i] * many - 1\n        total += v\n        pipe(start, i, v)\n        for j in range(m):\n            if data[p + i * m + j]:\n                pipe(i, n + j, 1 << 40)\n\n    flow = 0\n    while True:\n        level = [-1] * (n + m + 2)\n        level[start] = 0\n        order = [start]\n        for u in order:\n            for e in pipes[u]:\n                if room[e] and level[to[e]] < 0:\n                    level[to[e]] = level[u] + 1\n                    order.append(to[e])\n        if level[end] < 0:\n            break\n        at = [0] * (n + m + 2)\n        way = []                   # pipes from the start to the current point\n        u = start\n        while True:\n            if u == end:\n                push = min(room[e] for e in way)\n                flow += push\n                for e in way:\n                    room[e] -= push\n                    room[e ^ 1] += push\n                for i, e in enumerate(way):\n                    if not room[e]:\n                        u = to[e ^ 1]\n                        del way[i:]\n                        break\n                continue\n            while at[u] < len(pipes[u]):\n                e = pipes[u][at[u]]\n                if room[e] and level[to[e]] == level[u] + 1:\n                    break\n                at[u] += 1\n            else:\n                if u == start:\n                    break\n                e = way.pop()\n                u = to[e ^ 1]\n                at[u] += 1\n                continue\n            way.append(e)\n            u = to[e]\n    result = total - flow\n    gain = (result + many - 1) // many\n    print(gain, many * gain - result)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    static int size;\n    static long[][] room;\n    static int[] level, at;\n\n    // the way is never longer than the number of points (at most 122)\n    static long push(int u, int end, long most) {\n        if (u == end) return most;\n        for (; at[u] < size; at[u]++) {\n            int v = at[u];\n            if (room[u][v] > 0 && level[v] == level[u] + 1) {\n                long got = push(v, end, Math.min(most, room[u][v]));\n                if (got > 0) {\n                    room[u][v] -= got;\n                    room[v][u] += got;\n                    return got;\n                }\n            }\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), m = sc.nextInt();\n        long many = 61, total = 0, flow = 0;\n        size = n + m + 2;\n        int start = n + m, end = n + m + 1;\n        room = new long[size][size];\n        for (int j = 0; j < m; j++) room[n + j][end] = sc.nextLong() * many;\n        for (int i = 0; i < n; i++) {\n            long v = sc.nextLong() * many - 1;\n            total += v;\n            room[start][i] = v;\n        }\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < m; j++) if (sc.nextInt() == 1) room[i][n + j] = 1L << 40;\n        while (true) {\n            level = new int[size];\n            Arrays.fill(level, -1);\n            level[start] = 0;\n            int[] order = new int[size];\n            int len = 1;\n            order[0] = start;\n            for (int i = 0; i < len; i++) {\n                int u = order[i];\n                for (int v = 0; v < size; v++) {\n                    if (room[u][v] > 0 && level[v] < 0) {\n                        level[v] = level[u] + 1;\n                        order[len++] = v;\n                    }\n                }\n            }\n            if (level[end] < 0) break;\n            at = new int[size];\n            long got;\n            while ((got = push(start, end, Long.MAX_VALUE)) > 0) flow += got;\n        }\n        long result = total - flow;\n        long gain = (result + many - 1) / many;\n        System.out.println(gain + \" \" + (many * gain - result));\n    }\n}"
  }
 },
 {
  "slug": "the-old-telescope",
  "title": "The old telescope",
  "slot": "complex",
  "topic": "DP with range maximum in a segment tree",
  "statement": "In the cold hills of Hanle there is an old telescope. Tonight N stars will pass over it, one after another. For each star the BRIGHTNESS is known, and it is also known how many POINTS the astronomer gets if she looks at this star. Some stars were studied too often, so their POINTS are below 0.\n\nSwapna is allowed to use the telescope for this one night. When a star passes, she can look at it or let it go. A star that has passed does not come back tonight. The SHOW is the list of the stars she looks at, in the order in which they pass. She drinks tea between the stars, but this takes no time.\n\nThe telescope has a glass with a screw. The screw is set before the first star of the SHOW, and at that time it can be set for any BRIGHTNESS. Later the screw turns only in one direction, and only a little at a time. So for every two stars that come directly one after the other in the SHOW, the BRIGHTNESS of the later one must be larger than the BRIGHTNESS of the earlier one, but it can be larger by at most D. The stars that she lets go do not move the screw, and it does not matter how many of them pass between two stars of the SHOW.\n\nA SHOW must have at least one star, because an empty report is not accepted. The FAME of a SHOW is the sum of the POINTS of all its stars, and it can be below 0. Many SHOWS can have the same FAME, and any of them would be fine for her. Find the largest FAME that a SHOW can have.",
  "plain": "N stars come in a fixed order, each with a brightness and points. Choose some of them, at least one, and keep the order. In your chosen list the brightness must always go up, and each step up is at most D. Make the sum of the points as large as possible and print it.",
  "note": "The limit D is for neighbours in the chosen list, not for neighbours in the sky. So a star with POINTS below 0 can be useful as a step between two good stars.",
  "input": "Line 1: N, the number of stars.\nLine 2: D, the largest allowed step of BRIGHTNESS.\nNext N lines: two integers B and G, the BRIGHTNESS and the POINTS of a star, in the order in which the stars pass.",
  "output": "One integer, the largest FAME of a SHOW.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ D ≤ 1000000000\n1 ≤ B ≤ 1000000000, -10000 ≤ G ≤ 10000",
  "explain": "D is 3. The star with BRIGHTNESS 5 gives 4 POINTS and the star with BRIGHTNESS 9 gives 10 POINTS.\nGoing from 5 directly to 9 is a step of 4, and this is too large.\nBut the star with BRIGHTNESS 6 passes between them. It costs 2 POINTS, and then the steps are 1 and 3.\nAfter 9 she can still look at the last star with BRIGHTNESS 10 for 1 POINT.\nThe FAME is 4 - 2 + 10 + 1 = 13. The way over 4, 7 and 10 gives only 8 + 3 + 1 = 12.",
  "tests": [
   {
    "input": "6\n3\n5 4\n6 -2\n9 10\n4 8\n7 3\n10 1",
    "output": "13"
   },
   {
    "input": "3\n5\n4 -7\n6 -3\n9 -5",
    "output": "-3"
   }
  ],
  "approach": [
   "For every star, find the best FAME of a SHOW that ends with this star.",
   "The star before it in the SHOW must have passed earlier and must have a BRIGHTNESS from B - D to B - 1. Take the best value among these. If there is none, or if the best is below 0, start a new SHOW with this star.",
   "So we need two quick actions: write a value at a BRIGHTNESS, and ask for the largest value in a range of BRIGHTNESS.",
   "Sort the different BRIGHTNESS values and give them places 0, 1, 2 and so on. Build a segment tree for the maximum over these places. Both actions then take about log N steps.",
   "Go through the stars in the order in which they pass. The answer is the largest value of all stars."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, d = data[0], data[1]\n    light = data[2:2 + 2 * n:2]\n    points = data[3:3 + 2 * n:2]\n    levels = sorted(set(light))\n    place = {b: i for i, b in enumerate(levels)}\n    size = 1\n    while size < len(levels):\n        size *= 2\n    tree = [0] * (2 * size)        # 0 means: start a new show\n    best = -10 ** 9\n    for b, g in zip(light, points):\n        at = place[b] + size\n        lo = bisect_left(levels, b - d) + size\n        hi = at\n        top = 0\n        while lo < hi:\n            if lo & 1:\n                if tree[lo] > top:\n                    top = tree[lo]\n                lo += 1\n            if hi & 1:\n                hi -= 1\n                if tree[hi] > top:\n                    top = tree[hi]\n            lo >>= 1\n            hi >>= 1\n        top += g\n        if top > best:\n            best = top\n        while at and tree[at] < top:\n            tree[at] = top\n            at >>= 1\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), d = next();\n        int[] light = new int[n], points = new int[n];\n        for (int i = 0; i < n; i++) {\n            light[i] = next();\n            points[i] = next();\n        }\n        int[] levels = light.clone();\n        Arrays.sort(levels);\n        int k = 0;\n        for (int i = 0; i < n; i++) if (i == 0 || levels[i] != levels[i - 1]) levels[k++] = levels[i];\n        int[] tree = new int[2 * k];       // 0 means: start a new show\n        int best = Integer.MIN_VALUE;\n        for (int i = 0; i < n; i++) {\n            int at = Arrays.binarySearch(levels, 0, k, light[i]);\n            int from = Arrays.binarySearch(levels, 0, k, light[i] - d);\n            if (from < 0) from = -from - 1;\n            int top = 0;\n            for (int lo = from + k, hi = at + k; lo < hi; lo >>= 1, hi >>= 1) {\n                if ((lo & 1) == 1) top = Math.max(top, tree[lo++]);\n                if ((hi & 1) == 1) top = Math.max(top, tree[--hi]);\n            }\n            top += points[i];\n            best = Math.max(best, top);\n            for (int p = at + k; p > 0; p >>= 1) tree[p] = Math.max(tree[p], top);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "posters-on-the-theatre-wall",
  "title": "Posters on the theatre wall",
  "slot": "complex",
  "topic": "Working backwards, jumping over filled pieces",
  "statement": "Behind the city theatre there is a very long wall. For many years the people of the theatre have pasted posters on it. Nobody ever took a poster off. If the place was already used, the new poster was simply pasted over the old ones.\n\nThe wall is measured in metres from its left end. All posters are exactly as high as the wall, so only their left and right sides are important. A poster from L to R covers the wall from L metres to R metres, and its WIDTH is R - L metres. Old Hemlata has kept a book about all N posters, in the order in which they were pasted. The first one in the book is the oldest. The paper is thick, so nothing can be seen through a poster.\n\nLook at the wall after the last poster was pasted. Some pieces of a poster may now be hidden under posters that were pasted later. The other pieces are still open. The open part of one poster does not have to be in one piece. The OPEN LENGTH of a poster is the sum of the lengths of all its open pieces, in metres.\n\nThe young manager wants to print a book with photos of the wall. A poster that shows only a small corner is not good for a photo. He calls a poster ALIVE if its OPEN LENGTH is at least half of its WIDTH. All other posters are called TIRED, also those that still show a little. The colours of the posters are not important for him. Find the number of ALIVE posters.",
  "plain": "Posters are put on a line one after another, each from L to R. A later poster hides everything below it. At the end, add up for each poster the length that can still be seen. Count the posters for which this is at least half of their own width.",
  "note": "It is not enough that a poster can still be seen a little. And the open pieces of one poster must be added, because two small pieces together can be half of the WIDTH. Exactly half is also ALIVE.",
  "input": "Line 1: N, the number of posters.\nNext N lines: two integers L and R of one poster, in the order of pasting, the oldest first.",
  "output": "One integer, the number of ALIVE posters.",
  "constraints": "1 ≤ N ≤ 50000\n0 ≤ L < R ≤ 1000000000",
  "explain": "Poster 1 goes from 3 to 20, so its WIDTH is 17. At the end only the part from 12 to 20 is open. This is 8, less than half of 17, so it is TIRED.\nPoster 2 goes from 0 to 4. The part from 0 to 2 is open. This is exactly half of 4, so it is ALIVE.\nPoster 3 goes from 2 to 5, and 2 to 4 is open. This is 2 of 3, so it is ALIVE.\nPoster 4 goes from 4 to 12, and only 6 to 7 is hidden. This is 7 of 8, so it is ALIVE.\nPoster 5 is the newest, so it is fully open. The answer is 4.",
  "tests": [
   {
    "input": "5\n3 20\n0 4\n2 5\n4 12\n6 7",
    "output": "4"
   },
   {
    "input": "4\n1 9\n1 9\n2 3\n7 8",
    "output": "3"
   }
  ],
  "approach": [
   "Look at the posters from the newest to the oldest. Then a piece of the wall belongs to the first poster that takes it, and nobody can take it later.",
   "Only the numbers L and R are important. Sort all of them. They cut the wall into at most 2N - 1 small pieces, and a poster always takes full pieces.",
   "For a poster, go through its pieces from left to right and take all that are still free. Add their lengths to the OPEN LENGTH.",
   "Do not walk over taken pieces again and again. Keep for each piece a pointer to the next free piece on its right, and make these pointers shorter while you use them. So each piece is taken only once.",
   "Count the posters with 2 · OPEN LENGTH at least as large as the WIDTH."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    marks = sorted(set(data[1:2 * n + 1]))\n    place = {x: i for i, x in enumerate(marks)}\n    free = list(range(len(marks) + 1))     # next free piece, itself if free\n    alive = 0\n    for i in range(2 * n - 1, 0, -2):\n        left, right = data[i], data[i + 1]\n        end = place[right]\n        at = place[left]\n        length = 0\n        while True:\n            top = at\n            while free[top] != top:\n                top = free[top]\n            while free[at] != top:\n                free[at], at = top, free[at]\n            if top >= end:\n                break\n            length += marks[top + 1] - marks[top]\n            free[top] = top + 1\n            at = top + 1\n        if 2 * length >= right - left:\n            alive += 1\n    print(alive)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int[] free;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int find(int x) {\n        while (free[x] != x) {\n            free[x] = free[free[x]];\n            x = free[x];\n        }\n        return x;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] left = new int[n], right = new int[n], all = new int[2 * n];\n        for (int i = 0; i < n; i++) {\n            left[i] = all[2 * i] = next();\n            right[i] = all[2 * i + 1] = next();\n        }\n        Arrays.sort(all);\n        int k = 0;\n        for (int i = 0; i < 2 * n; i++) if (i == 0 || all[i] != all[i - 1]) all[k++] = all[i];\n        free = new int[k + 1];\n        for (int i = 0; i <= k; i++) free[i] = i;\n        int alive = 0;\n        for (int i = n - 1; i >= 0; i--) {\n            int end = Arrays.binarySearch(all, 0, k, right[i]);\n            int at = find(Arrays.binarySearch(all, 0, k, left[i]));\n            long length = 0;\n            while (at < end) {\n                length += all[at + 1] - all[at];\n                free[at] = at + 1;\n                at = find(at);\n            }\n            if (2 * length >= right[i] - left[i]) alive++;\n        }\n        System.out.println(alive);\n    }\n}"
  }
 },
 {
  "slug": "huts-with-a-well",
  "title": "Huts with a well",
  "slot": "complex",
  "topic": "Splitting a tree at its centre, counting pairs",
  "statement": "Deep in a forest there are N huts, numbered from 1 to N. They are joined by N - 1 foot paths. Every path joins two huts and has a length in metres, and one can walk from every hut to every other hut on these paths. No other way through the forest exists, because the bushes are full of thorns.\n\nSome huts have a well with good water, and they are called WET. All other huts are called DRY. The people of a DRY hut have to ask somebody for water every day.\n\nThe forest officer Bhavna wants to build friendships between the huts. She looks at two different huts and at the shortest way on the paths from one to the other. The length of this way is the sum of the lengths of its paths. If this length is at most K metres, the two huts are called NEAR to each other. It does not matter if the way goes through other huts, and it also does not matter if these other huts are WET or DRY.\n\nTwo huts that are both WET do not need each other. Two huts that are both DRY can not help each other. So a pair of two huts is called USEFUL if the two huts are NEAR to each other and exactly one of them is WET. One hut can be in many USEFUL pairs. The pair of hut 3 and hut 8 is the same as the pair of hut 8 and hut 3, so it is counted only one time. Bhavna will visit each USEFUL pair with a bag of sweets. Find the number of USEFUL pairs.",
  "plain": "The huts form a tree and each path has a length. Each hut is either WET or DRY. Count the pairs with one WET hut and one DRY hut where the way between them is at most K long. Print this count.",
  "note": "Only pairs with one WET and one DRY hut count, not all pairs that are close to each other. The huts between them do not matter, and a way of exactly K metres is still NEAR.",
  "input": "Line 1: N, the number of huts.\nLine 2: K, the largest length for NEAR, in metres.\nNext N lines: one integer each, 1 if the hut is WET and 0 if it is DRY.\nNext N - 1 lines: three integers U, V and W, a path between hut U and hut V with length W metres.",
  "output": "One integer, the number of USEFUL pairs.",
  "constraints": "1 ≤ N ≤ 20000, 1 ≤ K ≤ 1000000000\n1 ≤ W ≤ 100000",
  "explain": "K is 5. Huts 1 and 4 are WET. Huts 2, 3 and 5 are DRY.\nFrom hut 1 it is 2 metres to hut 2 and 2 + 3 = 5 metres to hut 3. Both are NEAR. Hut 5 is 2 + 4 + 1 = 7 metres away, and this is too far.\nFrom hut 4 it is 4 metres to hut 2 and 1 metre to hut 5. Both are NEAR. Hut 3 is 4 + 3 = 7 metres away, and this is too far.\nHuts 2 and 5 are also NEAR to each other, but both are DRY, so this pair does not count.\nThe answer is 2 + 2 = 4.",
  "tests": [
   {
    "input": "5\n5\n1\n0\n0\n1\n0\n1 2 2\n2 3 3\n2 4 4\n4 5 1",
    "output": "4"
   },
   {
    "input": "3\n9\n1\n1\n1\n1 2 4\n2 3 1",
    "output": "0"
   }
  ],
  "approach": [
   "Choose a hut C so that no part of the tree has more than half of the huts when C is taken away. Such a hut always exists.",
   "Count all USEFUL pairs whose way goes through C. For each hut take its distance to C. A WET distance and a DRY distance fit if their sum is at most K.",
   "Sort the WET distances and the DRY distances. Go up in one list and down in the other one, and count the pairs that fit.",
   "Two huts in the same part do not have their way through C. So do the same counting for each part alone, with the distances to C, and subtract it.",
   "Now take C away and do the same in every part. The parts are at least two times smaller each time, so each hut is used only about log N times."
  ],
  "complexity": "O(N log² N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef fit(wet, dry, k):\n    if not wet or not dry:\n        return 0\n    wet.sort()\n    dry.sort()\n    total = 0\n    j = len(dry)\n    for x in wet:\n        while j and x + dry[j - 1] > k:\n            j -= 1\n        if not j:\n            break\n        total += j\n    return total\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    kind = [0] + data[2:2 + n]\n    near = [[] for _ in range(n + 1)]\n    for i in range(2 + n, 2 + n + 3 * (n - 1), 3):\n        u, v, w = data[i], data[i + 1], data[i + 2]\n        near[u].append((v, w))\n        near[v].append((u, w))\n    gone = [False] * (n + 1)\n    parent = [0] * (n + 1)\n    below = [1] * (n + 1)\n    answer = 0\n    todo = [1]\n    while todo:\n        # find the centre of this part\n        root = todo.pop()\n        parent[root] = 0\n        order = [root]\n        for u in order:\n            below[u] = 1\n            for v, w in near[u]:\n                if v != parent[u] and not gone[v]:\n                    parent[v] = u\n                    order.append(v)\n        half = len(order) // 2\n        centre = root\n        for u in reversed(order):\n            if below[u] > half:\n                centre = u\n                break\n            below[parent[u]] += below[u]\n        # distances from the centre, one part after the other\n        gone[centre] = True\n        all_huts = [[], []]\n        all_huts[kind[centre]].append(0)\n        for s, d in near[centre]:\n            if gone[s]:\n                continue\n            todo.append(s)\n            part = [[], []]\n            walk = [(s, centre, d)]\n            for u, q, x in walk:\n                part[kind[u]].append(x)\n                for v, w in near[u]:\n                    if v != q and not gone[v]:\n                        walk.append((v, u, x + w))\n            answer -= fit(part[1], part[0], k)\n            all_huts[0] += part[0]\n            all_huts[1] += part[1]\n        answer += fit(all_huts[1], all_huts[0], k)\n    print(answer)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static long k;\n\n    // counts pairs (wet, dry) between positions a and b with sum at most k\n    static long fit(long[][] far, int[] from, int[] size) {\n        Arrays.sort(far[0], from[0], size[0]);\n        Arrays.sort(far[1], from[1], size[1]);\n        long total = 0;\n        int j = size[0];\n        for (int i = from[1]; i < size[1]; i++) {\n            while (j > from[0] && far[1][i] + far[0][j - 1] > k) j--;\n            total += j - from[0];\n        }\n        return total;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        k = next();\n        int[] kind = new int[n + 1];\n        for (int i = 1; i <= n; i++) kind[i] = next();\n        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n], len = new int[2 * n];\n        Arrays.fill(head, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next(), w = next();\n            to[cnt] = v; len[cnt] = w; nxt[cnt] = head[u]; head[u] = cnt++;\n            to[cnt] = u; len[cnt] = w; nxt[cnt] = head[v]; head[v] = cnt++;\n        }\n        boolean[] gone = new boolean[n + 1];\n        int[] parent = new int[n + 1], below = new int[n + 1], order = new int[n];\n        long[] dist = new long[n + 1];\n        long[][] far = new long[2][n];\n        long answer = 0;\n        ArrayDeque<Integer> todo = new ArrayDeque<>();\n        todo.push(1);\n        while (!todo.isEmpty()) {\n            int root = todo.pop(), size = 1;\n            parent[root] = 0;\n            order[0] = root;\n            for (int i = 0; i < size; i++) {\n                int u = order[i];\n                below[u] = 1;\n                for (int e = head[u]; e >= 0; e = nxt[e]) {\n                    int v = to[e];\n                    if (v != parent[u] && !gone[v]) {\n                        parent[v] = u;\n                        order[size++] = v;\n                    }\n                }\n            }\n            int centre = root;\n            for (int i = size - 1; i >= 0; i--) {\n                int u = order[i];\n                if (below[u] > size / 2) {\n                    centre = u;\n                    break;\n                }\n                below[parent[u]] += below[u];\n            }\n            gone[centre] = true;\n            int[] had = {0, 0};\n            far[kind[centre]][had[kind[centre]]++] = 0;\n            for (int f = head[centre]; f >= 0; f = nxt[f]) {\n                int s = to[f];\n                if (gone[s]) continue;\n                todo.push(s);\n                int[] from = had.clone();\n                parent[s] = centre;\n                dist[s] = len[f];\n                order[0] = s;\n                size = 1;\n                for (int i = 0; i < size; i++) {\n                    int u = order[i];\n                    far[kind[u]][had[kind[u]]++] = dist[u];\n                    for (int e = head[u]; e >= 0; e = nxt[e]) {\n                        int v = to[e];\n                        if (v != parent[u] && !gone[v]) {\n                            parent[v] = u;\n                            dist[v] = dist[u] + len[e];\n                            order[size++] = v;\n                        }\n                    }\n                }\n                answer -= fit(far, from, had);\n            }\n            answer += fit(far, new int[]{0, 0}, had);\n        }\n        System.out.println(answer);\n    }\n}"
  }
 }
];
