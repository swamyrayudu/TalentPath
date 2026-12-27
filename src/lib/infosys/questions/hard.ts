import type { InfyQuestion } from '../types';

/** Our own wording and numbers. Every answer was produced by running the solutions. */
export const HARD: InfyQuestion[] = [
 {
  "slug": "the-calm-tray",
  "title": "The calm tray",
  "slot": "hard",
  "topic": "DP on last value and XOR, prefix maximum",
  "reported": {
   "when": "Infosys sample paper",
   "source": "Infosys sample paper",
   "url": "https://rec-test.infosys.com/iwa-web/public/instructions/Sample_Test_SP_DSE.pdf"
  },
  "statement": "Dr Meenakshi keeps N glass vials on a long shelf in a laboratory at Hosur. The vials stand in the order in which they were filled, and nobody may change this order. Every vial has a whole number on it, called its TONE. Two vials may have the same TONE.\n\nFor a test she takes some vials from the shelf and puts them in a tray. In the tray the vials keep the same left to right order, but they did not have to stand side by side on the shelf. A tray is called CALM if, going from left to right, no TONE is smaller than the TONE just before it. A tray with a single vial is also CALM.\n\nA machine gives every tray one number, called its BLEND. To get it, all the TONES in the tray are written in binary, one under the other, with the last digits in one line. A column of the BLEND is 1 if an odd number of TONES in the tray have 1 in that column, and it is 0 otherwise. So the tray 3, 3, 5 has BLEND 5, because the two 3s wash each other out.\n\nThe machine is old and it ignores weak trays. A tray is called USEFUL only if it is CALM and its BLEND is at least M. The colour of the glass changes nothing. Dr Meenakshi wants one USEFUL tray with as many vials as possible. Find the number of vials in the largest USEFUL tray, or 0 if no USEFUL tray can be made.",
  "plain": "Choose some numbers from the list without changing their order. The chosen numbers must never go down from left to right (this is CALM). The XOR of all chosen numbers (this is the BLEND) must be M or more. Print how many numbers you can choose at most. Print 0 if it is impossible.",
  "note": "The longest CALM tray is often not USEFUL. Adding one more vial can make the BLEND smaller, so you cannot first find the longest tray and then check its BLEND.",
  "input": "Line 1: N, the number of vials.\nLine 2: M, the smallest BLEND that the machine accepts.\nNext N lines: one integer each, the TONE of a vial, from left to right on the shelf.",
  "output": "One integer, the number of vials in the largest USEFUL tray, or 0.",
  "constraints": "1 ≤ N ≤ 1000\n1 ≤ M ≤ 500\n0 ≤ TONE ≤ N",
  "explain": "The longest CALM tray is 1, 2, 3, 4, 4 with 5 vials.\nIts BLEND is 0, because 1, 2 and 3 give 0 and the two 4s give 0. So it is not USEFUL.\nThe tray 1, 2, 3, 7 is CALM and its BLEND is 7, which is at least 6.\nNo CALM tray with 5 vials has BLEND 6 or more, so the answer is 4.",
  "tests": [
   {
    "input": "7\n6\n1\n5\n2\n3\n7\n4\n4",
    "output": "4"
   },
   {
    "input": "3\n7\n1\n1\n2",
    "output": "0"
   }
  ],
  "approach": [
   "A tray is described well enough by two things: its last TONE and its BLEND. Keep the largest size for each such pair.",
   "Go through the shelf from left to right. A vial with TONE a can be added to any tray whose last TONE is at most a.",
   "So for every BLEND x we need the largest size over all last TONES from 0 to a. The new tray has BLEND x XOR a and one vial more.",
   "Keep these prefix maximums in a Fenwick tree over the TONE, where every node is a whole row of sizes, one for each BLEND.",
   "At the end take the largest size over all BLENDS that are at least M."
  ],
  "complexity": "O(N · 1024 · log N) time, O(N · 1024) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m = data[0], data[1]\n    a = data[2:2 + n]\n    width = 1\n    while width <= max(a):\n        width *= 2\n    low = -10 ** 6\n    size = max(a) + 1\n    tree = [None] * (size + 1)\n    empty = [low] * width\n    empty[0] = 0\n    total = [low] * width\n    for v in a:\n        rows = [empty, empty]\n        i = v + 1\n        while i > 0:\n            if tree[i] is not None:\n                rows.append(tree[i])\n            i -= i & -i\n        best = list(map(max, *rows))\n        fresh = [best[x ^ v] + 1 for x in range(width)]\n        i = v + 1\n        while i <= size:\n            if tree[i] is None:\n                tree[i] = fresh\n            else:\n                tree[i] = list(map(max, tree[i], fresh))\n            i += i & -i\n        total = list(map(max, total, fresh))\n    print(max([0] + total[m:]))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        final int W = 1024;\n        final int LOW = -1000000;\n        int size = n + 1;\n        int[][] tree = new int[size + 1][W];\n        for (int[] row : tree) Arrays.fill(row, LOW);\n        int[] best = new int[W];\n        int ans = 0;\n        for (int k = 0; k < n; k++) {\n            in.nextToken();\n            int v = (int) in.nval;\n            Arrays.fill(best, LOW);\n            best[0] = 0;\n            for (int i = v + 1; i > 0; i -= i & -i)\n                for (int x = 0; x < W; x++) best[x] = Math.max(best[x], tree[i][x]);\n            for (int i = v + 1; i <= size; i += i & -i)\n                for (int x = 0; x < W; x++) tree[i][x ^ v] = Math.max(tree[i][x ^ v], best[x] + 1);\n            for (int x = 0; x < W; x++)\n                if ((x ^ v) >= m) ans = Math.max(ans, best[x] + 1);\n        }\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-golden-coupon-run",
  "title": "The golden coupon run",
  "slot": "hard",
  "topic": "DP on number of stops, coupon used or not",
  "reported": {
   "when": "September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Selvam drives an electric van that carries exhibition boxes on a straight road. The warehouse is at kilometre 0 and the festival ground is at kilometre D. The van starts with S units in its battery. It uses exactly 1 unit for every kilometre, and it never turns back.\n\nThere are N charging sheds beside the road, each at its own kilometre. A shed also has a POWER, which is written on its board. When Selvam halts at a shed, the full POWER of that shed is added to what is still left in the battery. The battery is so large that it can hold any amount. A shed can be used only once, and Selvam may also drive past a shed without halting. He cannot take only a part of the POWER.\n\nThe van can reach a place if it never needs more units than it has on the way. Reaching a shed or the ground with exactly 0 units left is fine.\n\nThe road company gave Selvam one GOLDEN coupon. If he shows it at a shed where he halts, that shed adds two times its POWER. The coupon is taken away at that moment, so it helps at one shed only. He does not have to use it. The boxes are not heavy, so their weight has no effect on the battery.\n\nEvery halt costs him the same long wait, so he wants as few halts as possible. A plan is called SMOOTH if the van reaches kilometre D with it. Find the smallest number of halts in a SMOOTH plan, or -1 if there is no SMOOTH plan.",
  "plain": "The van has S units and needs 1 unit per kilometre to go from 0 to D. At a charging shed it can stop and add the POWER of that shed. At one stop only, the amount added can be doubled. Print the fewest stops needed to reach D, or -1 if D cannot be reached.",
  "note": "The coupon is not always best at the shed with the largest POWER, because the van may not get that far without using the coupon earlier. The sheds are also not given in road order.",
  "input": "Line 1: D, the kilometre of the festival ground.\nLine 2: S, the units in the battery at the start.\nLine 3: N, the number of charging sheds.\nNext N lines: two integers P and C, the kilometre of a shed and its POWER. The sheds can come in any order, and all P are different.",
  "output": "One integer, the smallest number of halts, or -1.",
  "constraints": "2 ≤ D ≤ 1000000000, 0 ≤ S ≤ 1000000000\n1 ≤ N ≤ 2000, 1 ≤ P < D, 1 ≤ C ≤ 1000000",
  "explain": "With 20 units the van can reach kilometre 20. No single shed is enough: the best is shed 10 with the coupon, 20 + 60 = 80, and that is less than 100.\nHalt at kilometre 10 with the coupon. Now the van can reach kilometre 20 + 60 = 80 in total.\nHalt at kilometre 45 and add 20. Now the van can reach kilometre 100, which is the ground.\nSo 2 halts are enough. Without the coupon the van would need all 4 sheds.",
  "tests": [
   {
    "input": "100\n20\n4\n45 20\n10 30\n60 25\n20 15",
    "output": "2"
   },
   {
    "input": "50\n10\n1\n20 100",
    "output": "-1"
   }
  ],
  "approach": [
   "The van can reach kilometre S plus all units added so far. So for a plan, only this total matters.",
   "Sort the sheds by kilometre. For every number of halts j keep two values: the farthest reach with the coupon still in hand, and the farthest reach with the coupon already used.",
   "At each shed, a plan can halt there only if its reach is at least the kilometre of the shed. Then try a normal halt and a halt with the coupon.",
   "Go through j from large to small, so that one shed is not used two times.",
   "The answer is the smallest j where one of the two values is at least D."
  ],
  "complexity": "O(N²) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    d, s, n = data[0], data[1], data[2]\n    sheds = sorted((data[3 + 2 * i], data[4 + 2 * i]) for i in range(n))\n    keep = [-1] * (n + 2)\n    used = [-1] * (n + 2)\n    keep[0] = s\n    count = 0\n    for p, c in sheds:\n        for j in range(count, -1, -1):\n            u = used[j]\n            if u >= p and u + c > used[j + 1]:\n                used[j + 1] = u + c\n            k = keep[j]\n            if k >= p:\n                if k + c > keep[j + 1]:\n                    keep[j + 1] = k + c\n                if k + 2 * c > used[j + 1]:\n                    used[j + 1] = k + 2 * c\n        count += 1\n    for j in range(n + 1):\n        if keep[j] >= d or used[j] >= d:\n            print(j)\n            return\n    print(-1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        long d = next(), s = next();\n        int n = next();\n        int[][] shed = new int[n][];\n        for (int i = 0; i < n; i++) shed[i] = new int[]{next(), next()};\n        Arrays.sort(shed, (x, y) -> Integer.compare(x[0], y[0]));\n        long[] keep = new long[n + 2], used = new long[n + 2];\n        Arrays.fill(keep, -1);\n        Arrays.fill(used, -1);\n        keep[0] = s;\n        for (int i = 0; i < n; i++) {\n            long p = shed[i][0], c = shed[i][1];\n            for (int j = i; j >= 0; j--) {\n                if (used[j] >= p) used[j + 1] = Math.max(used[j + 1], used[j] + c);\n                if (keep[j] >= p) {\n                    keep[j + 1] = Math.max(keep[j + 1], keep[j] + c);\n                    used[j + 1] = Math.max(used[j + 1], keep[j] + 2 * c);\n                }\n            }\n        }\n        for (int j = 0; j <= n; j++) {\n            if (keep[j] >= d || used[j] >= d) {\n                System.out.println(j);\n                return;\n            }\n        }\n        System.out.println(-1);\n    }\n}"
  }
 },
 {
  "slug": "the-heat-of-the-pulses",
  "title": "The heat of the pulses",
  "slot": "hard",
  "topic": "Matrix power, state is cost mod 4",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A research centre near Ooty tests sensors by sending them short pulses. There are three kinds of pulses, named A, B and C. A row of pulses sent one after the other is called a TAPE, and its LENGTH is the number of pulses in it. Two TAPES are different if they have a different pulse in at least one place.\n\nEvery sensor starts with HEAT 0. Pulse A adds 1 to the HEAT. Pulse B is only a check, so it adds nothing. Pulse C adds 2 to the HEAT. The HEAT never goes down by itself, and it can grow without any limit.\n\nLakshanya, who runs the tests, has found one danger. If the HEAT at this moment leaves remainder 3 when it is divided by 4, then the next pulse must not be C, because the sensor breaks. Pulses A and B are safe at every moment.\n\nA TAPE is called CLEAN if it can be sent from its first to its last pulse without breaking the sensor, and after its last pulse the HEAT can be divided by 4 with nothing left over (HEAT 0 is also fine). The HEAT may pass such values in the middle too, that is not a problem.\n\nToday Q sensors came to her table. The sensor number i needs a TAPE of LENGTH exactly N_i, and she counts how many different CLEAN TAPES of that LENGTH exist. She does this for every sensor and adds all Q counts. Two sensors with the same LENGTH are counted separately. Find this total, modulo 1000000007.",
  "plain": "Count strings of length N made of the letters A, B and C. A adds 1 to a sum, B adds 0, C adds 2. You may not write C when the sum mod 4 is 3. At the end the sum must be divisible by 4. Do this for each of the Q given lengths and print the sum of all counts mod 1000000007.",
  "note": "The rule about C looks at the HEAT before the pulse is sent, not after it. And N can be 10^18, so you cannot go pulse by pulse.",
  "input": "Line 1: Q, the number of sensors.\nNext Q lines: one integer each, the LENGTH N_i for one sensor.",
  "output": "One integer, the total of all counts modulo 1000000007.",
  "constraints": "1 ≤ Q ≤ 200\n1 ≤ N_i ≤ 1000000000000000000",
  "explain": "For LENGTH 3 the CLEAN TAPES are BBB, BCC, CBC, CCB, AAC, ACA, CAA. That is 7.\nAAC is safe: the HEAT is 0, then 1, then 2, and C is sent at 2. The last HEAT is 4.\nFor LENGTH 2 the CLEAN TAPES are BB and CC. That is 2.\nThe total is 7 + 2 = 9.",
  "tests": [
   {
    "input": "2\n3\n2",
    "output": "9"
   },
   {
    "input": "1\n5",
    "output": "57"
   }
  ],
  "approach": [
   "Only the remainder of the HEAT by 4 matters, so there are 4 states.",
   "Write a 4 by 4 table: how many pulses take you from remainder x to remainder y. From 3, pulse C is not allowed.",
   "Sending N pulses is the same as multiplying this table by itself N times. Calculate the table for 1, 2, 4, 8, ... pulses by squaring, only once.",
   "For every N, start with remainder 0 and use the tables of the binary digits of N that are 1.",
   "Add the number of ways that end in remainder 0."
  ],
  "complexity": "O(64 · 60 + Q · 16 · 60) time, O(60 · 16) space",
  "solution": {
   "python": "import sys\n\nMOD = 1000000007\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    table = [[0] * 4 for _ in range(4)]\n    for x in range(4):\n        table[x][(x + 1) % 4] += 1\n        table[x][x] += 1\n        if x != 3:\n            table[x][(x + 2) % 4] += 1\n    powers = [table]\n    for _ in range(60):\n        t = powers[-1]\n        powers.append([[sum(t[i][k] * t[k][j] for k in range(4)) % MOD\n                        for j in range(4)] for i in range(4)])\n    total = 0\n    for n in data[1:data[0] + 1]:\n        row = [1, 0, 0, 0]\n        bit = 0\n        while n:\n            if n & 1:\n                t = powers[bit]\n                row = [sum(row[k] * t[k][j] for k in range(4)) % MOD for j in range(4)]\n            n >>= 1\n            bit += 1\n        total += row[0]\n    print(total % MOD)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static final long MOD = 1000000007L;\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int q = Integer.parseInt(in.readLine().trim());\n        long[][][] pow = new long[61][4][4];\n        for (int x = 0; x < 4; x++) {\n            pow[0][x][(x + 1) % 4]++;\n            pow[0][x][x]++;\n            if (x != 3) pow[0][x][(x + 2) % 4]++;\n        }\n        for (int b = 1; b <= 60; b++)\n            for (int i = 0; i < 4; i++)\n                for (int j = 0; j < 4; j++)\n                    for (int k = 0; k < 4; k++)\n                        pow[b][i][j] = (pow[b][i][j] + pow[b - 1][i][k] * pow[b - 1][k][j]) % MOD;\n        long total = 0;\n        while (q-- > 0) {\n            long n = Long.parseLong(in.readLine().trim());\n            long[] row = {1, 0, 0, 0};\n            for (int b = 0; n > 0; b++, n >>= 1) {\n                if ((n & 1) == 0) continue;\n                long[] next = new long[4];\n                for (int k = 0; k < 4; k++)\n                    for (int j = 0; j < 4; j++)\n                        next[j] = (next[j] + row[k] * pow[b][k][j]) % MOD;\n                row = next;\n            }\n            total += row[0];\n        }\n        System.out.println(total % MOD);\n    }\n}"
  }
 },
 {
  "slug": "crossing-the-hall",
  "title": "Crossing the hall",
  "slot": "hard",
  "topic": "DP by number of jumps",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "For the science festival in Madurai, N wooden stages are placed in one straight line. They are numbered 1 to N from left to right. The top of stage i is at HEIGHT A_i, and heights can be equal.\n\nHarish has built a small robot that must go from stage 1 to stage N. The robot knows only one kind of move, a LEAP. In a LEAP it goes from the stage where it stands to any stage with a larger number. It may fly over as many stages as it likes, and the stages under it do not matter at all.\n\nA LEAP has two prices. The first is the STRAIN, which is the difference between the two heights multiplied by itself, so going up 3 or down 3 gives the same STRAIN 9. The second is the LANDING FEE. Every stage j has its own fee B_j, and the robot pays it each time it lands there. The robot was carried to stage 1 by hand, so it does not pay B_1. The fee of stage N is paid like any other fee.\n\nThe motor is weak. After K LEAPS it stops for ever, wherever the robot is. The robot is allowed to use fewer LEAPS than K. A trip is called GOOD if the robot stands on stage N at the end. The COST of a trip is the sum of the two prices over all its LEAPS. A trip with no LEAP has COST 0, which is possible only when N is 1. Find the smallest COST of a GOOD trip.",
  "plain": "Go from position 1 to position N, always to the right, with at most K jumps. A jump from i to j costs (A_i - A_j) squared plus B_j. Print the smallest total cost.",
  "note": "The cheapest way without looking at K may use too many LEAPS. You must remember how many LEAPS were used, not only the cheapest cost for each stage.",
  "input": "Line 1: N, the number of stages.\nLine 2: K, the largest number of LEAPS.\nNext N lines: two integers A_i and B_i, the HEIGHT and the LANDING FEE of stage i.",
  "output": "One integer, the smallest COST of a GOOD trip.",
  "constraints": "1 ≤ K ≤ N ≤ 400\n0 ≤ A_i ≤ 1000000, 0 ≤ B_i ≤ 1000000000",
  "explain": "With one LEAP from 1 to 5 the COST is 8 × 8 + 3 = 67.\nWith two LEAPS, over stage 3: (4 × 4 + 1) + (4 × 4 + 3) = 17 + 19 = 36.\nOver stage 2 the COST is 45, and over stage 4 it is 59.\nThe trip 1, 2, 3, 5 costs only 30, but it needs 3 LEAPS and K is 2.\nSo the answer is 36.",
  "tests": [
   {
    "input": "5\n2\n1 9\n3 2\n5 1\n8 6\n9 3",
    "output": "36"
   },
   {
    "input": "2\n1\n5 7\n5 4",
    "output": "4"
   }
  ],
  "approach": [
   "Let best[t][j] be the smallest COST to stand on stage j after exactly t LEAPS.",
   "The last LEAP came from some stage i with i < j, so best[t][j] is the minimum of best[t-1][i] plus the price of the LEAP from i to j.",
   "Only the row for t-1 is needed to make the row for t.",
   "The answer is the smallest best[t][N] over all t from 0 to K."
  ],
  "complexity": "O(K · N²) time, O(N²) space",
  "solution": {
   "python": "import sys\nfrom operator import add\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + 2 * n:2]\n    b = data[3:3 + 2 * n:2]\n    price = [[(a[i] - a[j]) ** 2 + b[j] for i in range(j)] for j in range(n)]\n    big = 10 ** 18\n    row = [big] * n\n    row[0] = 0\n    ans = row[n - 1]\n    for t in range(1, min(k, n - 1) + 1):\n        # after t leaps the robot is on index t or later, so index t-1 or later before the last leap\n        old = row[t - 1:]\n        row = [big] * t + [min(map(add, old, price[j][t - 1:])) for j in range(t, n)]\n        ans = min(ans, row[n - 1])\n    print(ans)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        long[] a = new long[n], b = new long[n];\n        for (int i = 0; i < n; i++) {\n            a[i] = next();\n            b[i] = next();\n        }\n        long big = 1000000000000000000L;\n        long[] row = new long[n];\n        Arrays.fill(row, big);\n        row[0] = 0;\n        long ans = row[n - 1];\n        for (int t = 1; t <= k; t++) {\n            long[] cur = new long[n];\n            Arrays.fill(cur, big);\n            for (int j = 1; j < n; j++)\n                for (int i = 0; i < j; i++) {\n                    long d = a[i] - a[j];\n                    cur[j] = Math.min(cur[j], row[i] + d * d + b[j]);\n                }\n            row = cur;\n            ans = Math.min(ans, row[n - 1]);\n        }\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-faded-logbook",
  "title": "The faded logbook",
  "slot": "hard",
  "topic": "Counting DP on the last value",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A laboratory in Pune has an old logbook with N readings, written one after the other and numbered 1 to N. Every reading was a whole number from 1 to M. Water fell on the book, and some readings cannot be seen any more. Rukmini has typed the book into a file. She typed 0 for a lost reading, and the real number for a reading that she could still see.\n\nThe old machine followed two laws. For two numbers x and y, their HUG is the largest whole number that divides both of them. Their SPAN is the smallest whole number, 1 or more, that both of them divide. For example, 4 and 6 have HUG 2 and SPAN 12.\n\nThe change from reading i to reading i+1 is called STEP i, so there are N-1 STEPS. In every STEP with an odd number, the HUG of the two readings was more than G. In every STEP with an even number, the SPAN of the two readings was less than L. An odd STEP says nothing about the SPAN, and an even STEP says nothing about the HUG.\n\nA GUESS is a complete list of N readings from 1 to M that agrees with every number Rukmini could see, and in which every STEP follows its law. A list with one reading has no STEP, so no law can be broken there. The ink of the old pages was blue, but this helps nobody. Two GUESSES are different if they differ in at least one reading. Find the number of different GUESSES, modulo 1000000007.",
  "plain": "Count lists of N numbers from 1 to M. Some places of the list are already fixed, and 0 means the place is free. For neighbours at places 1-2, 3-4, 5-6 and so on, the greatest common divisor must be more than G. For neighbours at places 2-3, 4-5 and so on, the least common multiple must be less than L. Print the count mod 1000000007.",
  "note": "Both laws are strict: HUG equal to G is not allowed, and SPAN equal to L is not allowed. And two readings that can be seen can already break a law, then the answer is 0.",
  "input": "Line 1: N, the number of readings.\nLine 2: M, the largest possible reading.\nLine 3: G, the limit for the HUG in odd STEPS.\nLine 4: L, the limit for the SPAN in even STEPS.\nNext N lines: one integer each, the reading at that place, or 0 if it is lost.",
  "output": "One integer, the number of different GUESSES modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 1000, 1 ≤ M ≤ 60\n0 ≤ G ≤ 60, 1 ≤ L ≤ 4000, 0 ≤ reading ≤ M",
  "explain": "The first reading is 4. STEP 1 is odd, so the HUG of 4 and the second reading must be more than 1. The second reading can be 2, 4 or 6.\nSTEP 2 is even, so the SPAN of the second and third reading must be less than 7.\nAfter 2 the third reading can be 1, 2, 3, 4 or 6. That is 5 ways.\nAfter 4 it can be 1, 2 or 4, and after 6 it can be 1, 2, 3 or 6. That is 3 and 4 ways.\nThe total is 5 + 3 + 4 = 12.",
  "tests": [
   {
    "input": "3\n6\n1\n7\n4\n0\n0",
    "output": "12"
   },
   {
    "input": "2\n5\n2\n10\n3\n4",
    "output": "0"
   }
  ],
  "approach": [
   "Before the count, find for every pair x, y if it is allowed in an odd STEP and if it is allowed in an even STEP.",
   "Let ways[v] be the number of good lists so far that end with the value v.",
   "For the next place, the new ways[y] is the sum of ways[x] over all x that are allowed before y in this STEP.",
   "If the reading at this place can be seen, keep only that value and make all others 0.",
   "The answer is the sum of ways at the last place."
  ],
  "complexity": "O(N · M²) time, O(M²) space",
  "solution": {
   "python": "import sys\nfrom math import gcd\n\nMOD = 1000000007\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m, g, limit = data[:4]\n    seen = data[4:4 + n]\n    odd = [[] for _ in range(m + 1)]\n    even = [[] for _ in range(m + 1)]\n    for y in range(1, m + 1):\n        for x in range(1, m + 1):\n            h = gcd(x, y)\n            if h > g:\n                odd[y].append(x)\n            if x * y // h < limit:\n                even[y].append(x)\n    ways = [0] * (m + 1)\n    for v in range(1, m + 1):\n        if seen[0] in (0, v):\n            ways[v] = 1\n    for i in range(1, n):\n        allowed = odd if i % 2 == 1 else even\n        fresh = [0] * (m + 1)\n        for y in range(1, m + 1):\n            if seen[i] in (0, y):\n                fresh[y] = sum([ways[x] for x in allowed[y]]) % MOD\n        ways = fresh\n    print(sum(ways) % MOD)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int gcd(int a, int b) {\n        while (b != 0) {\n            int t = a % b;\n            a = b;\n            b = t;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) throws IOException {\n        final long MOD = 1000000007L;\n        int n = next(), m = next(), g = next(), limit = next();\n        long[] ways = new long[m + 1];\n        int first = next();\n        for (int v = 1; v <= m; v++) if (first == 0 || first == v) ways[v] = 1;\n        for (int i = 1; i < n; i++) {\n            int seen = next();\n            long[] fresh = new long[m + 1];\n            for (int y = 1; y <= m; y++) {\n                if (seen != 0 && seen != y) continue;\n                long sum = 0;\n                for (int x = 1; x <= m; x++) {\n                    int h = gcd(x, y);\n                    boolean ok = i % 2 == 1 ? h > g : x * y / h < limit;\n                    if (ok) sum += ways[x];\n                }\n                fresh[y] = sum % MOD;\n            }\n            ways = fresh;\n        }\n        long total = 0;\n        for (long w : ways) total += w;\n        System.out.println(total % MOD);\n    }\n}"
  }
 },
 {
  "slug": "cutting-the-paper-chain",
  "title": "Cutting the paper chain",
  "slot": "hard",
  "topic": "Counting DP with last positions of letters",
  "reported": {
   "when": "17 September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "For the kite festival in Jaipur, Omkar has made one long paper chain. The chain is a line of small paper squares, and each square has one letter from a to z on it. The chain has a left end and a right end, and it is never turned around.\n\nThe chain is too long for one gate, so he may cut it. A cut is always made between two neighbouring squares, never through a square. After the cuts, the chain becomes one or more STRIPS. Every square belongs to exactly one STRIP and the STRIPS hang in the old order. Omkar may also make no cut at all, and then the whole chain is one STRIP.\n\nThe RICHNESS of a STRIP is the number of different letters on it. A letter that comes many times on a STRIP is counted once. So the STRIP aab has RICHNESS 2, and the STRIP zzz has RICHNESS 1.\n\nThe gate keeper is a strict man. He says that the decoration is FAIR only if all STRIPS have the same RICHNESS. He does not ask for equal lengths, he does not ask for the same letters, and he does not say which RICHNESS he wants. The paste used for the squares was cheap, but it holds well. If there is only one STRIP, the decoration is always FAIR.\n\nTwo decorations are different if there is a place between two squares where one of them has a cut and the other has none. Find the number of different FAIR decorations, modulo 1000000007.",
  "plain": "Cut a string into one or more parts. Every part must have the same number of different letters. This number is not given, any value is fine if all parts share it. Count the ways to cut, mod 1000000007. No cut at all is also one way.",
  "note": "The common RICHNESS is free. You have to count the ways for RICHNESS 1, for 2, and so on, and add them. The case with no cut must be counted exactly once.",
  "input": "Line 1: the chain, a string of small letters from a to z, without spaces.",
  "output": "One integer, the number of different FAIR decorations modulo 1000000007.",
  "constraints": "1 ≤ length of the chain ≤ 20000",
  "explain": "RICHNESS 1 for every STRIP: a|a|b|c|b and aa|b|c|b. That is 2 ways.\nRICHNESS 2 for every STRIP: aab|cb. That is 1 way.\nRICHNESS 3: the whole chain aabcb with no cut. That is 1 way.\nThe total is 2 + 1 + 1 = 4.",
  "tests": [
   {
    "input": "aabcb",
    "output": "4"
   },
   {
    "input": "zzz",
    "output": "4"
   }
  ],
  "approach": [
   "Fix the RICHNESS d. Let ways[i] be the number of ways to cut the first i squares so that every STRIP has RICHNESS d.",
   "The last STRIP ends at square i. As its start moves to the left, its RICHNESS never goes down. So the starts that give exactly d form one block without holes.",
   "The borders of this block come from the last places of the letters: sort the letters by their last place, and use number d and number d+1 in that order.",
   "Keep running sums of ways, so the sum over the block takes one subtraction.",
   "Do it for all d from 1 to 26 and add the results for the full chain."
  ],
  "complexity": "O(26 · N) time, O(26 · N) space",
  "solution": {
   "python": "import sys\n\nMOD = 1000000007\n\n\ndef main():\n    s = sys.stdin.readline().strip()\n    n = len(s)\n    kinds = len(set(s))\n    # run[d][j] = ways[0] + ... + ways[j-1] for richness d\n    run = [[0, 1] for _ in range(kinds + 1)]\n    recent = []\n    last = {}\n    ways = [0] * (kinds + 1)\n    for i, c in enumerate(s):\n        if c in last:\n            recent.remove(c)\n        recent.insert(0, c)\n        last[c] = i\n        border = [last[x] + 1 for x in recent]\n        border.append(0)\n        size = len(recent)\n        for d in range(1, kinds + 1):\n            r = run[d]\n            if d <= size:\n                w = (r[border[d - 1]] - r[border[d]]) % MOD\n            else:\n                w = 0\n            ways[d] = w\n            r.append((r[-1] + w) % MOD)\n    print(sum(ways) % MOD)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        int n = s.length();\n        final long MOD = 1000000007L;\n        long[][] run = new long[27][n + 2];\n        for (int d = 1; d <= 26; d++) run[d][1] = 1;\n        int[] recent = new int[27];\n        int[] last = new int[26];\n        int size = 0;\n        long ans = 0;\n        for (int i = 0; i < n; i++) {\n            int c = s.charAt(i) - 'a';\n            int at = 0;\n            while (at < size && recent[at] != c) at++;\n            if (at == size) size++;\n            for (int k = at; k > 0; k--) recent[k] = recent[k - 1];\n            recent[0] = c;\n            last[c] = i;\n            ans = 0;\n            for (int d = 1; d <= 26; d++) {\n                long w = 0;\n                if (d <= size) {\n                    int hi = last[recent[d - 1]] + 1;\n                    int lo = d < size ? last[recent[d]] + 1 : 0;\n                    w = (run[d][hi] - run[d][lo] + MOD) % MOD;\n                }\n                run[d][i + 2] = (run[d][i + 1] + w) % MOD;\n                ans += w;\n            }\n        }\n        System.out.println(ans % MOD);\n    }\n}"
  }
 },
 {
  "slug": "the-double-name-boards",
  "title": "The double name boards",
  "slot": "hard",
  "topic": "Hash map of reversed words, try every split",
  "reported": {
   "when": "23 April 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A game studio in Kochi is making a puzzle about name boards. The artists have painted N wooden boards. Each board carries one WORD of small letters, and no two boards carry the same WORD.\n\nIn the puzzle the player hangs two boards on a wall, one on the left and one on the right, with no gap between them. The letters of both boards together make one long line, called the BANNER. The two boards must be two different boards, because every WORD was painted only once.\n\nThe wall has a mirror on the other side of the room. A BANNER is called MAGIC if a person who reads it from the last letter to the first letter gets exactly the same line as a person who reads it from the first letter to the last. The place where the two boards touch does not have to be in the middle, and it is not marked in any way. Boards of different lengths can be hung together. The mirror itself does not turn any letter, so the shape of a letter is not important.\n\nFathima has to tell the team how many answers the puzzle has. She counts a PAIR as (left board, right board). If two boards make a MAGIC BANNER in both orders, she counts them two times, once for each order. If they do it in only one order, she counts them once. A single board that reads the same from both sides gives nothing by itself. Find the number of PAIRS that make a MAGIC BANNER.",
  "plain": "You get N different words. Take two different words X and Y and join them as X + Y. Count how many ordered pairs (X, Y) give a line that is a palindrome, which means it reads the same from both ends. (X, Y) and (Y, X) are two separate pairs.",
  "note": "The words do not need equal lengths. A short word can match only the outer part of a long word, and then the rest of the long word must be a palindrome alone.",
  "input": "Line 1: N, the number of boards.\nNext N lines: one WORD each, small letters a to z.",
  "output": "One integer, the number of PAIRS that make a MAGIC BANNER.",
  "constraints": "1 ≤ N ≤ 20000\n1 ≤ length of a WORD ≤ 20, all WORDS are different",
  "explain": "ab + ba = abba and ba + ab = baab. Both read the same from both ends, so 2 PAIRS.\nab + a = aba and a + ba = aba. That is 2 more PAIRS.\nbab + ab = babab and ba + bab = babab. That is 2 more PAIRS.\nAll other PAIRS fail, for example ab + bab = abbab. The board bab alone gives nothing.\nThe answer is 6.",
  "tests": [
   {
    "input": "4\nab\nba\na\nbab",
    "output": "6"
   },
   {
    "input": "3\ncat\ntac\nact",
    "output": "2"
   }
  ],
  "approach": [
   "Put all WORDS in a hash set.",
   "Look at the longer WORD w of a PAIR, or any of the two if they are equally long. The other WORD must be the reverse of one end of w, and the rest of w must be a palindrome.",
   "For w on the left: for every k, take the first k letters, reverse them, look for this WORD in the set, and check that the rest of w is a palindrome.",
   "For w on the right: do the same with the last k letters, but only for k smaller than the length of w, so that equal lengths are not counted two times.",
   "Never pair a WORD with itself."
  ],
  "complexity": "O(N · L²) time, O(N · L) space, where L is the longest WORD",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    words = data[1:int(data[0]) + 1]\n    known = set(words)\n    count = 0\n    for w in words:\n        size = len(w)\n        back = w[::-1]\n        for k in range(1, size + 1):\n            # w on the left, the partner is the reverse of its first k letters\n            partner = back[size - k:]\n            if partner in known and partner != w:\n                rest = w[k:]\n                if rest == rest[::-1]:\n                    count += 1\n            # w on the right, the partner is the reverse of its last k letters\n            if k < size and back[:k] in known:\n                rest = w[:size - k]\n                if rest == rest[::-1]:\n                    count += 1\n    print(count)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static boolean same(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        String[] words = new String[n];\n        Set<String> known = new HashSet<>();\n        for (int i = 0; i < n; i++) {\n            words[i] = in.readLine().trim();\n            known.add(words[i]);\n        }\n        long count = 0;\n        for (String w : words) {\n            int size = w.length();\n            String back = new StringBuilder(w).reverse().toString();\n            for (int k = 1; k <= size; k++) {\n                String partner = back.substring(size - k);\n                if (same(w, k, size - 1) && !partner.equals(w) && known.contains(partner)) count++;\n                if (k < size && same(w, 0, size - k - 1) && known.contains(back.substring(0, k))) count++;\n            }\n        }\n        System.out.println(count);\n    }\n}"
  }
 },
 {
  "slug": "the-return-gift-boxes",
  "title": "The return gift boxes",
  "slot": "hard",
  "topic": "Partition DP with different counts",
  "reported": {
   "when": "2023–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "In a warehouse at Surat, N gifts move on a belt. They come one behind the other and the order cannot be changed. Every gift has a TYPE, which is a whole number. Many gifts can have the same TYPE.\n\nAt the end of the belt Jignesh packs the gifts into boxes. He opens a box, puts gifts into it as they come, closes it, and opens the next one. A closed box is never opened again. So the gifts in one box always came one right after the other on the belt. Exactly K boxes were ordered. He must use all K boxes, no box may stay empty, and every gift must go into a box. A box can hold any number of gifts.\n\nA customer looks only at how many kinds he gets. The JOY of a box is the number of different TYPES in it. A TYPE that comes again in the same box adds nothing. But if the same TYPE is also in another box, it counts there too, because that box goes to another customer.\n\nThe GLORY of the full order is the sum of the JOY of all K boxes. The manager does not care if one box has a large JOY and another one a small JOY. The boxes are brown and all have the same price. Find the largest possible GLORY.",
  "plain": "Cut a row of N numbers into exactly K parts. Each part is a run of neighbours and has at least one number. The value of a part is how many different numbers it has. Make the sum of all part values as large as possible and print it.",
  "note": "Boxes of equal size are not always best. And a TYPE counts again in every new box, so it is good to cut between two equal gifts.",
  "input": "Line 1: N, the number of gifts.\nLine 2: K, the number of boxes.\nNext N lines: one integer each, the TYPE of a gift, in belt order.",
  "output": "One integer, the largest possible GLORY.",
  "constraints": "1 ≤ N ≤ 1000, 1 ≤ K ≤ 50, K ≤ N\n1 ≤ TYPE ≤ 1000000000",
  "explain": "There are 6 gifts with TYPES 1, 2, 1, 3, 3, 2 and 2 boxes.\nCutting in the middle gives 1, 2, 1 with JOY 2 and 3, 3, 2 with JOY 2. The GLORY is 4.\nCutting after 1, 2, 1, 3 gives JOY 3, and 3, 2 gives JOY 2. The GLORY is 5.\nNo other cut gives more than 5, so the answer is 5.",
  "tests": [
   {
    "input": "6\n2\n1\n2\n1\n3\n3\n2",
    "output": "5"
   },
   {
    "input": "4\n4\n7\n7\n7\n7",
    "output": "4"
   }
  ],
  "approach": [
   "Let best[b][i] be the largest GLORY when the first i gifts are packed into exactly b boxes.",
   "If the last box starts after gift j, then best[b][i] is the maximum of best[b-1][j] plus the number of different TYPES in gifts j+1 to i.",
   "When a new gift i comes, it adds 1 to the JOY of a box that starts after the previous gift of the same TYPE. For earlier starts the JOY stays the same. So all JOY values can be prepared in N² steps.",
   "Fill the table for 1 box, 2 boxes, up to K boxes, and print best[K][N]."
  ],
  "complexity": "O(K · N²) time, O(N²) space",
  "solution": {
   "python": "import sys\nfrom operator import add\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    t = data[2:2 + n]\n    # joy[i][j] = different types in gifts j .. i-1\n    joy = [[]]\n    last = {}\n    row = []\n    for i, x in enumerate(t):\n        p = last.get(x, -1) + 1\n        row = row[:p] + [v + 1 for v in row[p:]] + [1]\n        joy.append(row)\n        last[x] = i\n    low = -10 ** 6\n    best = [0] + [low] * n\n    for _ in range(k):\n        best = [low] + [max(map(add, best, joy[i])) for i in range(1, n + 1)]\n    print(best[n])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[][] joy = new int[n + 1][];\n        joy[0] = new int[0];\n        Map<Integer, Integer> last = new HashMap<>();\n        for (int i = 1; i <= n; i++) {\n            int x = next();\n            int p = last.getOrDefault(x, 0);\n            joy[i] = new int[i];\n            for (int j = 0; j < i - 1; j++) joy[i][j] = joy[i - 1][j] + (j >= p ? 1 : 0);\n            joy[i][i - 1] = 1;\n            last.put(x, i);\n        }\n        int low = -1000000;\n        int[] best = new int[n + 1];\n        Arrays.fill(best, low);\n        best[0] = 0;\n        for (int b = 0; b < k; b++) {\n            int[] cur = new int[n + 1];\n            Arrays.fill(cur, low);\n            for (int i = 1; i <= n; i++)\n                for (int j = 0; j < i; j++) cur[i] = Math.max(cur[i], best[j] + joy[i][j]);\n            best = cur;\n        }\n        System.out.println(best[n]);\n    }\n}"
  }
 },
 {
  "slug": "the-hill-of-drums",
  "title": "The hill of drums",
  "slot": "hard",
  "topic": "LIS after subtracting the index, from both sides",
  "reported": {
   "when": "2022–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "For the parade in Mysuru, N drummers stand in one line. In front of every drummer stands a drum, and the drums have whole number HEIGHTS. The drummers are not allowed to change places, because each of them has learned the music for his own place.\n\nThe parade master Nagaraj has seen a picture of a hill and wants the drums to look like it. He says that the line forms a HILL if there is one drum, called the TOP, such that two things are true. First, going from the left end to the TOP, every drum is higher than the drum just before it. Second, going from the TOP to the right end, every drum is lower than the drum just before it. The TOP must not be the first drum and must not be the last drum, so there is at least one drum on each side of it.\n\nTwo neighbours of equal HEIGHT are never allowed in a HILL. The two sides do not need the same number of drums.\n\nThe workshop can REPAIR a drum. A REPAIR gives this one drum any new HEIGHT that Nagaraj wishes, but the new HEIGHT must again be a whole number. A drum can also be sunk into the ground, so 0 and numbers below 0 are allowed as new HEIGHTS, and there is no upper limit. One REPAIR costs the same for a small change and for a big change. The sound of the drum stays the same. Find the smallest number of drums that must be REPAIRED so that the line forms a HILL.",
  "plain": "Change as few numbers as possible so that the list first goes strictly up and then strictly down. Both the up part and the down part must have at least one step. A changed number can become any whole number, also a negative one. Print how many numbers must be changed.",
  "note": "It is not enough to keep the longest growing part. If you keep 4 and 5 and there is one drum between them, no whole number fits between 4 and 5.",
  "input": "Line 1: N, the number of drums.\nNext N lines: one integer each, the HEIGHT of a drum, from left to right.",
  "output": "One integer, the smallest number of REPAIRED drums.",
  "constraints": "3 ≤ N ≤ 100000\n1 ≤ HEIGHT ≤ 1000000000",
  "explain": "The HEIGHTS are 3, 4, 4, 5, 6, 2.\nOne REPAIR is not enough. Drums 2 and 3 are both 4, so one of them must be repaired. If only drum 2 is repaired, no whole number fits between 3 and 4. If only drum 3 is repaired, no whole number fits between 4 and 5.\nKeep 4, 5, 6 at places 3, 4, 5 and the 2 at place 6.\nREPAIR the first drum to 2 and the second drum to 3. The line is 2, 3, 4, 5, 6, 2, which is a HILL.\nThe answer is 2.",
  "tests": [
   {
    "input": "6\n3\n4\n4\n5\n6\n2",
    "output": "2"
   },
   {
    "input": "3\n5\n5\n5",
    "output": "1"
   }
  ],
  "approach": [
   "Count the most drums that can stay. Two drums i < j on the rising side can both stay only if A[j] - A[i] is at least j - i. This means A[i] - i is not larger than A[j] - j.",
   "So on the rising side the kept drums form a subsequence of A[i] - i that never goes down. Find for every place the longest such subsequence that ends there, with binary search.",
   "Do the same from the right end for the falling side, with A[i] + i.",
   "Try every place as the TOP. If the TOP stays, add the two lengths that end there and subtract 1. If the TOP is repaired, it can be very high, so add the best length on the left and the best length on the right of it.",
   "The answer is N minus the largest number of drums that can stay."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_right\n\n\ndef lengths(b):\n    tails, out = [], []\n    for x in b:\n        p = bisect_right(tails, x)\n        if p == len(tails):\n            tails.append(x)\n        else:\n            tails[p] = x\n        out.append(p + 1)\n    return out\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n = data[0]\n    a = data[1:n + 1]\n    left = lengths([a[i] - i for i in range(n)])\n    right = lengths([a[i] + i for i in range(n - 1, -1, -1)])[::-1]\n    best_right = right[:]\n    for i in range(n - 2, -1, -1):\n        if best_right[i + 1] > best_right[i]:\n            best_right[i] = best_right[i + 1]\n    keep = 0\n    best_left = left[0]\n    for p in range(1, n - 1):\n        keep = max(keep, left[p] + right[p] - 1, best_left + best_right[p + 1])\n        best_left = max(best_left, left[p])\n    print(n - keep)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static int[] lengths(long[] b) {\n        int n = b.length, size = 0;\n        long[] tails = new long[n];\n        int[] out = new int[n];\n        for (int i = 0; i < n; i++) {\n            int lo = 0, hi = size;\n            while (lo < hi) {\n                int mid = (lo + hi) / 2;\n                if (tails[mid] <= b[i]) lo = mid + 1;\n                else hi = mid;\n            }\n            tails[lo] = b[i];\n            if (lo == size) size++;\n            out[i] = lo + 1;\n        }\n        return out;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] up = new long[n], down = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            long a = (long) in.nval;\n            up[i] = a - i;\n            down[n - 1 - i] = a + i;\n        }\n        int[] left = lengths(up), r = lengths(down);\n        int[] right = new int[n], bestRight = new int[n + 1];\n        for (int i = n - 1; i >= 0; i--) {\n            right[i] = r[n - 1 - i];\n            bestRight[i] = Math.max(bestRight[i + 1], right[i]);\n        }\n        int keep = 0, bestLeft = left[0];\n        for (int p = 1; p < n - 1; p++) {\n            keep = Math.max(keep, Math.max(left[p] + right[p] - 1, bestLeft + bestRight[p + 1]));\n            bestLeft = Math.max(bestLeft, left[p]);\n        }\n        System.out.println(n - keep);\n    }\n}"
  }
 },
 {
  "slug": "the-lamp-wall",
  "title": "The lamp wall",
  "slot": "hard",
  "topic": "Linear basis for XOR",
  "reported": {
   "when": "2021–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "A game studio in Hyderabad shows a new game at an exhibition. On a wall there are 60 lamps, numbered from 0 to 59. A lamp is either on or off. When lamp number i is on, it gives 2^i points, and when it is off, it gives 0 points. The GLOW of the wall is the sum of the points of all lamps. Therefore each GLOW belongs to exactly one picture of lamps, and the picture for a GLOW is the same as the GLOW written in binary.\n\nAt the start of the game the wall has GLOW S, so some lamps may already be on.\n\nThe player Sravani has N cards. Each card has a whole number on it, and this number also describes a picture of lamps in the same way. When she plays a card, all lamps that are on in the picture of the card change their state on the wall. A lamp that was on goes off, and a lamp that was off goes on. All other lamps stay as they are. After that the card is torn, so one card can be played only one time. Two cards can have the same number, and then they are still two cards.\n\nShe can stop whenever she likes. She may play all cards, some cards, or no card at all, in any order. In the middle of the game the GLOW can fall very low, but nobody looks at it then. Only the GLOW at the moment when she stops is written on the board. Find the largest GLOW that can be written on the board.",
  "plain": "You have a start number S and N other numbers. Choose any of them, maybe none, and XOR them all with S. Each number can be used at most once. Print the largest result you can get.",
  "note": "A card that makes the GLOW smaller can still be useful together with another card. Trying the cards one by one and keeping only the good ones gives a wrong answer.",
  "input": "Line 1: N, the number of cards.\nLine 2: S, the GLOW at the start.\nNext N lines: one integer each, the number on a card.",
  "output": "One integer, the largest possible GLOW at the end.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ S ≤ 1000000000000000000\n0 ≤ number on a card ≤ 1000000000000000000",
  "explain": "The start GLOW is 5, so lamps 0 and 2 are on.\nCard 6 changes lamps 1 and 2. Alone it gives GLOW 3.\nCard 4 changes lamp 2. Alone it gives GLOW 1.\nCards 6 and 4 together change only lamp 1. The GLOW becomes 7.\nOnly lamps 0, 1 and 2 can ever be on here, so 7 is the largest.",
  "tests": [
   {
    "input": "3\n5\n6\n4\n3",
    "output": "7"
   },
   {
    "input": "2\n10\n8\n2",
    "output": "10"
   }
  ],
  "approach": [
   "Playing two cards is the same as playing one card with the XOR of their numbers. So many cards can be replaced by a few strong ones.",
   "Keep at most one number for every highest lamp. To add a new card, look at its highest lamp. If there is already a number for this lamp, XOR the card with it and go on. If not, store the card there. If it becomes 0, throw it away.",
   "Now start with S and go from the highest lamp to the lowest.",
   "If there is a stored number for this lamp and the lamp is off in the current GLOW, use the number. A higher lamp is worth more than all lower lamps together, so this is always right."
  ],
  "complexity": "O(N · 60) time, O(60) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, glow = data[0], data[1]\n    store = [0] * 61\n    for x in data[2:2 + n]:\n        while x:\n            h = x.bit_length()\n            if store[h]:\n                x ^= store[h]\n            else:\n                store[h] = x\n                break\n    for h in range(60, 0, -1):\n        if store[h] and not glow >> (h - 1) & 1:\n            glow ^= store[h]\n    print(glow)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        long glow = Long.parseLong(in.readLine().trim());\n        long[] store = new long[60];\n        for (int i = 0; i < n; i++) {\n            long x = Long.parseLong(in.readLine().trim());\n            while (x != 0) {\n                int h = 63 - Long.numberOfLeadingZeros(x);\n                if (store[h] == 0) {\n                    store[h] = x;\n                    break;\n                }\n                x ^= store[h];\n            }\n        }\n        for (int h = 59; h >= 0; h--)\n            if (store[h] != 0 && (glow >> h & 1) == 0) glow ^= store[h];\n        System.out.println(glow);\n    }\n}"
  }
 },
 {
  "slug": "the-hidden-key",
  "title": "The hidden key",
  "slot": "hard",
  "topic": "Split by highest bit and count crossed pairs",
  "reported": {
   "when": "2022–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "A game studio in Chennai saves the scores of N rounds in a file, one score per line. The lines must stay in the order in which the rounds were played. To protect the file, the program does not write the real score. It uses a KEY, which is any whole number from 0 upwards, and it uses the same KEY for all lines.\n\nThe program writes the score and the KEY in binary, one under the other, with the last digits in one line, and adds zeros in front of the shorter one. In every column it looks at the two digits. If they are different, the new digit is 1. If they are equal, the new digit is 0. The new digits together are the COVER of this score. For example, score 6 with KEY 3 has COVER 5.\n\nVignesh must choose the KEY. The machine that reads the file later is slow when a large number comes before a small number. He says that two lines are CROSSED if the COVER in the earlier line is greater than the COVER in the later line. The two lines do not have to be neighbours. Two equal COVERS are never CROSSED.\n\nThe DISORDER of a KEY is the number of pairs of lines that are CROSSED when this KEY is used. The file is copied every night, but the copy is not important here. Vignesh wants a KEY with the smallest possible DISORDER. If more than one KEY gives this smallest value, he takes the smallest KEY among them. Find the smallest DISORDER and the KEY that Vignesh takes.",
  "plain": "Choose one number B and replace every A[i] by A[i] XOR B. Count the pairs where an earlier number is larger than a later number. Choose B so that this count is as small as possible. Print the smallest count and the smallest B that gives it.",
  "note": "The KEY 0 is allowed. If changing a binary digit of the KEY does not make the DISORDER smaller, that digit must stay 0, because the smallest KEY is wanted.",
  "input": "Line 1: N, the number of scores.\nNext N lines: one integer each, the score of a round, in the order of the file.",
  "output": "Two integers with one space between them: the smallest DISORDER and the KEY.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ score ≤ 1000000000",
  "explain": "The scores are 4, 6, 7, 4, 1. With KEY 0 there are 6 CROSSED pairs.\nWith KEY 4 the COVERS are 0, 2, 3, 0, 5.\nNow only two pairs are CROSSED: the 2 before the 0, and the 3 before the 0.\nKEYS 1, 2 and 3 give 7, 6 and 7 pairs, and no KEY gives less than 2.\nSo the DISORDER is 2 and the smallest KEY for it is 4.",
  "tests": [
   {
    "input": "5\n4\n6\n7\n4\n1",
    "output": "2 4"
   },
   {
    "input": "3\n1\n2\n2",
    "output": "0 0"
   }
  ],
  "approach": [
   "Which of two different numbers is larger is decided by the first binary digit, from the left, where they differ. The KEY can only turn around this one digit for the pair.",
   "So each binary digit of the KEY can be decided alone. For digit b, look only at pairs that are equal in all higher digits and differ at b.",
   "Go from the highest digit to the lowest. Keep groups of numbers that are equal in all higher digits, in file order. In each group count two things: pairs with 1 before 0, and pairs with 0 before 1.",
   "Add these counts over all groups. If 1 before 0 is more than 0 before 1, set this digit of the KEY to 1. Add the smaller count to the DISORDER.",
   "Split every group into the numbers with 0 and the numbers with 1 at this digit, and go on."
  ],
  "complexity": "O(30 · N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    groups = [data[1:data[0] + 1]]\n    key = disorder = 0\n    for b in range(29, -1, -1):\n        bit = 1 << b\n        fall = rise = 0\n        fresh = []\n        for g in groups:\n            zeros, ones = [], []\n            for x in g:\n                if x & bit:\n                    ones.append(x)\n                    rise += len(zeros)\n                else:\n                    zeros.append(x)\n                    fall += len(ones)\n            if len(zeros) > 1:\n                fresh.append(zeros)\n            if len(ones) > 1:\n                fresh.append(ones)\n        groups = fresh\n        if fall > rise:\n            key |= bit\n            disorder += rise\n        else:\n            disorder += fall\n    print(disorder, key)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        int[] ones = new int[n];\n        int key = 0;\n        long disorder = 0;\n        for (int b = 29; b >= 0; b--) {\n            long fall = 0, rise = 0;\n            int start = 0;\n            // numbers of one group stand next to each other in a\n            while (start < n) {\n                int end = start, z = start, o = 0;\n                int high = a[start] >> (b + 1);\n                while (end < n && (a[end] >> (b + 1)) == high) {\n                    int x = a[end++];\n                    if ((x >> b & 1) == 1) {\n                        ones[o++] = x;\n                        rise += z - start;\n                    } else {\n                        a[z++] = x;\n                        fall += o;\n                    }\n                }\n                System.arraycopy(ones, 0, a, z, o);\n                start = end;\n            }\n            if (fall > rise) {\n                key |= 1 << b;\n                disorder += rise;\n            } else {\n                disorder += fall;\n            }\n        }\n        System.out.println(disorder + \" \" + key);\n    }\n}"
  }
 },
 {
  "slug": "the-gene-strip",
  "title": "The gene strip",
  "slot": "hard",
  "topic": "LIS with an extra test on each pair",
  "reported": {
   "when": "2023–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "Researchers in Shillong study a long strip with N cells. The cells are numbered 1 to N from left to right, and each cell holds a CODE, which is a whole number.\n\nThe CODES are studied in binary. For two CODES x and y, write them one under the other, with the last digits in one line, and fill the shorter one with zeros in front. The COMMON number of x and y has a 1 in exactly those columns where both of them have 1. The JOINT number of x and y has a 1 in exactly those columns where at least one of them has 1. All other columns are 0. For example, the CODES 3 and 6 have COMMON number 2 and JOINT number 7.\n\nThe two CODES are called STRANGERS if two times their COMMON number is less than their JOINT number. If both sides are equal, they are not STRANGERS.\n\nNow Ritika picks some cells from the strip and reads them from left to right. The cells do not have to be side by side. Her pick is called a LADDER if for every two picked cells that come one directly after the other in the pick, the later CODE is greater than the earlier CODE, and the two CODES are STRANGERS. Two picked cells that have another picked cell between them do not have to be STRANGERS. A pick with only one cell is always a LADDER. The strip is made of thin glass and it is kept in a cold room. Find the largest number of cells in a LADDER.",
  "plain": "Choose numbers from the list from left to right. Each chosen number must be larger than the chosen one before it. For these two numbers x and y also (x AND y) × 2 must be less than (x OR y). Print how many numbers you can choose at most.",
  "note": "The STRANGERS rule is only for neighbours in the pick, not for all pairs. And a number that is larger is not enough: 4 and 5 are not STRANGERS.",
  "input": "Line 1: N, the number of cells.\nNext N lines: one integer each, the CODE in the cell, from left to right.",
  "output": "One integer, the largest number of cells in a LADDER.",
  "constraints": "1 ≤ N ≤ 2000\n0 ≤ CODE ≤ 1000000000",
  "explain": "The CODES are 2, 3, 4, 6, 5, 9, 12.\n3 and 6: COMMON is 2, JOINT is 7, and 4 < 7. They are STRANGERS.\n6 and 12: COMMON is 4, JOINT is 14, and 8 < 14. They are STRANGERS.\nSo 3, 6, 12 is a LADDER with 3 cells. The growing row 2, 3, 4, 6, 9, 12 has 6 cells, but 2 and 3 are not STRANGERS, because 4 is not less than 3.\nNo LADDER has 4 cells, so the answer is 3.",
  "tests": [
   {
    "input": "7\n2\n3\n4\n6\n5\n9\n12",
    "output": "3"
   },
   {
    "input": "4\n7\n6\n5\n4",
    "output": "1"
   }
  ],
  "approach": [
   "Let size[i] be the largest LADDER that ends at cell i. It is at least 1.",
   "For every earlier cell j, check the two rules for CODE j and CODE i. If both are true, size[i] can be size[j] + 1.",
   "Take the best of these for each i, and the best of all cells at the end.",
   "The fast method for a normal growing row does not work here, because the smallest last CODE is not always the best one to continue with."
  ],
  "complexity": "O(N²) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    a = data[1:data[0] + 1]\n    size = []\n    for i, y in enumerate(a):\n        best = 0\n        for x, s in zip(a, size):\n            if s > best and x < y and (x & y) * 2 < (x | y):\n                best = s\n        size.append(best + 1)\n    print(max(size))\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] a = new long[n];\n        int[] size = new int[n];\n        int ans = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n            size[i] = 1;\n            for (int j = 0; j < i; j++)\n                if (a[j] < a[i] && (a[j] & a[i]) * 2 < (a[j] | a[i]))\n                    size[i] = Math.max(size[i], size[j] + 1);\n            ans = Math.max(ans, size[i]);\n        }\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-wrong-label",
  "title": "The wrong label",
  "slot": "hard",
  "topic": "Edit distance with own prices",
  "reported": {
   "when": "2022–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "In a warehouse at Nagpur every carton has a printed label with small letters only. Prasad finds a carton whose label shows the word S, but the paper says that it must show the word T. Printing a new label takes a day, so he uses the repair robot, which works on one letter at a time.\n\nThe robot knows three WORKS. The first is ADD: it puts one new letter of any kind at any place of the word, also at the front or at the end. One ADD costs X rupees. The second is ERASE: it takes one letter away from any place, and the letters on both sides move together. One ERASE costs Y rupees.\n\nThe third is TURN: it changes one letter into another letter and leaves it at the same place. For the robot the 26 letters stand on a straight line in the order a, b, c, up to z. The GAP between two letters is the number of steps from one to the other on this line, so the GAP between a and d is 3, and the GAP between z and a is 25. A TURN costs Z rupees for each step of the GAP.\n\nThe WORKS can be done in any order and as often as needed, and the word may become empty in between. The colour of the label does not matter. The BILL is the sum of the costs of all WORKS. If S and T are already the same word, nothing is done and the BILL is 0. Find the smallest BILL that changes S into T.",
  "plain": "Change the word S into the word T as cheaply as possible. Putting in a letter costs X, removing a letter costs Y, and changing a letter costs Z times the distance of the two letters in the alphabet. Print the smallest total cost.",
  "note": "A TURN does not have one fixed price. If the two letters are far apart, one ERASE and one ADD can be cheaper than one TURN.",
  "input": "Line 1: X, the cost of one ADD.\nLine 2: Y, the cost of one ERASE.\nLine 3: Z, the cost of a TURN for each step of the GAP.\nLine 4: the word S.\nLine 5: the word T.",
  "output": "One integer, the smallest BILL.",
  "constraints": "1 ≤ X, Y, Z ≤ 1000000\n1 ≤ length of S, length of T ≤ 1500, small letters a to z",
  "explain": "S is mxb and T is nbc. The costs are X = 3, Y = 2, Z = 2.\nTURN m into n: the GAP is 1, so this costs 2.\nERASE x: this costs 2. Now the word is nb.\nADD c at the end: this costs 3. Now the word is nbc.\nThe BILL is 2 + 2 + 3 = 7. Turning x into b alone would cost 22 × 2 = 44.",
  "tests": [
   {
    "input": "3\n2\n2\nmxb\nnbc",
    "output": "7"
   },
   {
    "input": "5\n5\n1\ncat\nbat",
    "output": "1"
   }
  ],
  "approach": [
   "Let cost[i][j] be the smallest BILL that changes the first i letters of S into the first j letters of T.",
   "If i or j is 0, there is only one way: ADD all j letters or ERASE all i letters.",
   "For the last letters there are three choices. ERASE the last letter of S and use cost[i-1][j]. ADD the last letter of T and use cost[i][j-1]. Or TURN one into the other and use cost[i-1][j-1]. For equal letters this TURN costs 0.",
   "Take the smallest of the three. Only the last row is needed for the next one."
  ],
  "complexity": "O(|S| · |T|) time, O(|T|) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    x, y, z = int(data[0]), int(data[1]), int(data[2])\n    s = [ord(c) for c in data[3]]\n    t = [ord(c) for c in data[4]]\n    row = [j * x for j in range(len(t) + 1)]\n    for i, p in enumerate(s):\n        left = (i + 1) * y\n        fresh = [left]\n        turn = {q: abs(p - q) * z for q in set(t)}\n        for j, q in enumerate(t):\n            best = row[j] + turn[q]\n            left += x\n            if left < best:\n                best = left\n            up = row[j + 1] + y\n            if up < best:\n                best = up\n            left = best\n            fresh.append(best)\n        row = fresh\n    print(row[-1])\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        long x = Long.parseLong(in.readLine().trim());\n        long y = Long.parseLong(in.readLine().trim());\n        long z = Long.parseLong(in.readLine().trim());\n        String s = in.readLine().trim(), t = in.readLine().trim();\n        int m = t.length();\n        long[] row = new long[m + 1];\n        for (int j = 0; j <= m; j++) row[j] = j * x;\n        for (int i = 1; i <= s.length(); i++) {\n            long[] cur = new long[m + 1];\n            cur[0] = i * y;\n            for (int j = 1; j <= m; j++) {\n                long turn = row[j - 1] + Math.abs(s.charAt(i - 1) - t.charAt(j - 1)) * z;\n                cur[j] = Math.min(turn, Math.min(row[j] + y, cur[j - 1] + x));\n            }\n            row = cur;\n        }\n        System.out.println(row[m]);\n    }\n}"
  }
 },
 {
  "slug": "the-mirror-banner",
  "title": "The mirror banner",
  "slot": "hard",
  "topic": "Interval DP on a string",
  "reported": {
   "when": "2022–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "For the light festival in Kolkata, Moushumi has a long cloth banner. A word S is already sewn on it, one small letter after the other. The banner hangs between two tall mirrors, and the visitors read it once from left to right and once from right to left.\n\nShe calls a banner PEACEFUL if both ways of reading give exactly the same line of letters. A banner with one letter is always PEACEFUL. If S is not PEACEFUL, she has to sew more letters on it. She can put a new letter at the front, at the end, or between any two letters that are there, as many times as she likes. The letters that are already on the cloth cannot be removed, cannot be changed and cannot change their order.\n\nThe cloth letters come from a shop. The shop sells only K kinds of letters, and each kind has its own PRICE for one piece. It has enough pieces of each kind. Every letter that appears in S is also sold in the shop, but the shop can sell other letters too. The letters already sewn on the cloth are paid, so they cost nothing now.\n\nHer sister thinks that sewing the fewest letters is the best plan, but sewing itself is free. Only the money for the new letters is counted. The thread is golden and was a gift. The EXPENSE is the sum of the PRICES of all new letters, and it is 0 if no letter is added. Find the smallest EXPENSE that makes the banner PEACEFUL.",
  "plain": "Add letters to the word S, at any places, so that it becomes a palindrome, which means it reads the same from both ends. Each kind of letter has its own price. Print the smallest total price of the added letters.",
  "note": "The fewest new letters are not always the cheapest. Three cheap letters can cost less than two letters with a high PRICE.",
  "input": "Line 1: the word S.\nLine 2: K, the number of kinds of letters in the shop.\nNext K lines: a small letter and its PRICE, with one space between them. All K letters are different.",
  "output": "One integer, the smallest EXPENSE.",
  "constraints": "1 ≤ length of S ≤ 2000, small letters a to z\n1 ≤ K ≤ 26, 1 ≤ PRICE ≤ 1000000",
  "explain": "S is abazz. The letters a and b cost 1 each, and z costs 10.\nThe plan with the fewest letters adds zz at the front: zzabazz. It has 2 new letters, but the EXPENSE is 20.\nAnother plan adds a, b, a at the end: abazzaba. It reads the same from both ends.\nIt has 3 new letters and the EXPENSE is 1 + 1 + 1 = 3.\nNo plan is cheaper than 3.",
  "tests": [
   {
    "input": "abazz\n3\na 1\nb 1\nz 10",
    "output": "3"
   },
   {
    "input": "noon\n2\nn 3\no 2",
    "output": "0"
   }
  ],
  "approach": [
   "Look at a piece of S from place l to place r. Let cost[l][r] be the smallest EXPENSE to make this piece PEACEFUL.",
   "A piece with one letter or no letter costs 0.",
   "If the first and the last letter of the piece are equal, they match each other, and the cost is the cost of the piece between them.",
   "If they are different, one of them must get a new partner on the other side. Pay for the letter at l and go on with l+1 to r, or pay for the letter at r and go on with l to r-1. Take the cheaper one.",
   "Fill the table from the last l to the first. Only one old row is needed."
  ],
  "complexity": "O(N²) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    s = data[0]\n    k = int(data[1])\n    price = {data[2 + 2 * i]: int(data[3 + 2 * i]) for i in range(k)}\n    n = len(s)\n    p = [price[c] for c in s]\n    row = [0] * n\n    for l in range(n - 2, -1, -1):\n        c, pay = s[l], p[l]\n        inner = 0    # cost of l+1 .. r-1\n        cur = 0      # cost of l .. r-1\n        for r in range(l + 1, n):\n            below = row[r]\n            if s[r] == c:\n                cur = inner\n            else:\n                a = below + pay\n                b = cur + p[r]\n                cur = a if a < b else b\n            inner = below\n            row[r] = cur\n    print(row[n - 1])\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        int k = Integer.parseInt(in.readLine().trim());\n        long[] price = new long[26];\n        for (int i = 0; i < k; i++) {\n            String[] p = in.readLine().trim().split(\" +\");\n            price[p[0].charAt(0) - 'a'] = Long.parseLong(p[1]);\n        }\n        int n = s.length();\n        long[][] cost = new long[n + 1][n + 1];\n        for (int l = n - 2; l >= 0; l--)\n            for (int r = l + 1; r < n; r++) {\n                char a = s.charAt(l), b = s.charAt(r);\n                if (a == b) cost[l][r] = r - l == 1 ? 0 : cost[l + 1][r - 1];\n                else cost[l][r] = Math.min(cost[l + 1][r] + price[a - 'a'], cost[l][r - 1] + price[b - 'a']);\n            }\n        System.out.println(cost[0][n - 1]);\n    }\n}"
  }
 },
 {
  "slug": "one-trolley-for-the-night",
  "title": "One trolley for the night",
  "slot": "hard",
  "topic": "Knapsack with two limits",
  "reported": {
   "when": "2021–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "Every evening one trolley leaves the warehouse at Ludhiana. It goes only once, and what is not on it stays behind until the next day. There are N parcels on the floor. For each parcel the office has written three numbers: its MASS in kilos, its ROOM in boxes of space, and its REWARD in rupees. A parcel goes on the trolley as a whole, or it stays on the floor. There is only one piece of each parcel.\n\nThe trolley has two LIMITS. The total mass on it must not be more than W kilos, and the total space taken on it must not be more than V boxes. Reaching a LIMIT exactly is allowed.\n\nBefore a parcel is put on the trolley, Gurpreet must wrap it in a thick rain sheet. Each parcel gets its own sheet. One sheet has a mass of exactly 1 kilo, and this kilo is also carried by the trolley. The sheet is pressed flat, so it takes no space. Parcels that stay on the floor get no sheet.\n\nA choice of parcels is called LEGAL if the trolley stays within both LIMITS after all wrapping is done. The EARNING of a choice is the sum of the REWARDS of its parcels. The way in which the parcels are placed on the trolley is not a problem, and the driver waits as long as needed. An empty trolley is also LEGAL, and its EARNING is 0. Find the largest EARNING of a LEGAL choice.",
  "plain": "Choose some parcels. The sum of their masses, plus 1 for each chosen parcel, can be at most W. The sum of their spaces can be at most V. Make the sum of the rewards as large as possible and print it.",
  "note": "Each packed parcel is 1 kilo heavier than its number says, because of the sheet. Without this kilo you will choose too many parcels.",
  "input": "Line 1: N, the number of parcels.\nLine 2: W, the LIMIT for the mass.\nLine 3: V, the LIMIT for the space.\nNext N lines: three integers, the MASS, the ROOM and the REWARD of a parcel.",
  "output": "One integer, the largest EARNING.",
  "constraints": "1 ≤ N ≤ 100, 1 ≤ W, V ≤ 200\n1 ≤ MASS, ROOM ≤ 200, 1 ≤ REWARD ≤ 1000000",
  "explain": "With the sheets the four parcels have masses 5, 6, 3 and 4.\nParcels 1 and 2 give 21 rupees, but their mass is 5 + 6 = 11, and W is 10. Not LEGAL.\nParcels 1, 3 and 4 have mass 5 + 3 + 4 = 12. Not LEGAL.\nParcels 2 and 4 have mass 6 + 4 = 10 and space 4 + 3 = 7. LEGAL, and the EARNING is 11 + 7 = 18.\nAll other LEGAL choices earn less, so the answer is 18.",
  "tests": [
   {
    "input": "4\n10\n8\n4 3 10\n5 4 11\n2 2 6\n3 3 7",
    "output": "18"
   },
   {
    "input": "1\n3\n5\n3 1 50",
    "output": "0"
   }
  ],
  "approach": [
   "Add 1 to every mass, then the sheets can be forgotten.",
   "Let best[w][v] be the largest EARNING when at most w kilos and at most v boxes of space are used.",
   "Take the parcels one by one. For each w and v choose the better one: leave the parcel, or take it and add its REWARD to best[w - mass][v - room].",
   "Go through w from large to small, so that a parcel is not taken two times.",
   "The answer is best[W][V]."
  ],
  "complexity": "O(N · W · V) time, O(W · V) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, w, v = data[:3]\n    best = [[0] * (v + 1) for _ in range(w + 1)]\n    for i in range(n):\n        m, room, reward = data[3 + 3 * i:6 + 3 * i]\n        m += 1\n        if m > w or room > v:\n            continue\n        for x in range(w, m - 1, -1):\n            row = best[x]\n            taken = [e + reward for e in best[x - m][:v + 1 - room]]\n            row[room:] = map(max, row[room:], taken)\n    print(best[w][v])\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), w = next(), v = next();\n        int[][] best = new int[w + 1][v + 1];\n        for (int i = 0; i < n; i++) {\n            int m = next() + 1, room = next(), reward = next();\n            for (int x = w; x >= m; x--)\n                for (int y = v; y >= room; y--)\n                    best[x][y] = Math.max(best[x][y], best[x - m][y - room] + reward);\n        }\n        System.out.println(best[w][v]);\n    }\n}"
  }
 },
 {
  "slug": "weeks-between-the-cities",
  "title": "Weeks between the cities",
  "slot": "hard",
  "topic": "DP over weeks and cities",
  "reported": {
   "when": "2025",
   "source": "Title from a community list on GitHub",
   "url": "https://github.com/bhasidhshaik/Infosys-SP-DSE-resources"
  },
  "statement": "Tenzin is a sound engineer for a festival company that works in N cities, numbered 1 to N. The festival season has K weeks. In every week he works in one city only, and he sleeps there too. On the evening before the first week he is in city 1.\n\nA move is possible only on a Monday morning, before the work of that week begins. The first Monday is included, so he may leave city 1 before he has worked there. On one Monday he can take at most one flight. The company has a flight table. If the table has 1 in row i and column j, there is a flight from city i to city j. It can happen that there is a flight from i to j but no flight back. A person who does not fly stays in the same city, and this is allowed every week, whatever the table says.\n\nEvery city has its own calendar. The number F for city i and week j tells how many FREE days a worker there gets in week j. But if Tenzin comes to the city by a flight on this Monday, he loses one FREE day of this week, because he is tired. If F is already 0, nothing can be lost and it stays 0. A person who stays where he is loses nothing.\n\nThe JOLLY number of a season is the sum of the FREE days that he really gets in all K weeks. The tickets are paid by the company, so he does not think about money. Find the largest JOLLY number he can reach.",
  "plain": "Start in city 1. Each week you may stay, or fly to one other city if there is a direct flight. Then you get the free days of that city in that week, but one day less (not below 0) if you flew this week. Print the largest total of free days after K weeks.",
  "note": "He is already allowed to fly before week 1. And the lost day is only for the week in which he flies, not for later weeks in the same city.",
  "input": "Line 1: N, the number of cities.\nLine 2: K, the number of weeks.\nNext N lines: the flight table, row i has N numbers 0 or 1. The number in row i and column i is always 0.\nNext N lines: the calendars, row i has K numbers, the FREE days of city i in week 1 to week K.",
  "output": "One integer, the largest JOLLY number.",
  "constraints": "1 ≤ N ≤ 100, 1 ≤ K ≤ 100\n0 ≤ FREE days ≤ 7",
  "explain": "Week 1: he flies from city 1 to city 2. It has 6 FREE days, he gets 6 - 1 = 5.\nWeek 2: he flies back to city 1. It has 4 FREE days, he gets 4 - 1 = 3.\nWeek 3: he flies to city 2 again. It has 5 FREE days, he gets 5 - 1 = 4.\nThe total is 5 + 3 + 4 = 12.\nStaying in city 2 all the time gives only 6 - 1 + 0 + 5 = 10, and no other plan gives more than 12.",
  "tests": [
   {
    "input": "3\n3\n0 1 1\n1 0 0\n0 1 0\n1 4 1\n6 0 5\n4 3 1",
    "output": "12"
   },
   {
    "input": "2\n2\n0 0\n1 0\n2 3\n7 7",
    "output": "5"
   }
  ],
  "approach": [
   "Let best[c] be the largest number of FREE days so far if he works in city c in the current week. Before week 1 only city 1 is possible, with 0.",
   "For the next week and every city c there are two choices. Stay: the old best[c] plus F. Fly: the largest old best[b] over all cities b with a flight to c, plus F minus 1, but not less than 0 for this week.",
   "Cities that cannot be reached yet must have a very small value, not 0.",
   "After K weeks take the largest value over all cities."
  ],
  "complexity": "O(K · N²) time, O(N² + N · K) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    pos = 2\n    come = [[] for _ in range(n)]\n    for i in range(n):\n        for j in range(n):\n            if data[pos + j]:\n                come[j].append(i)\n        pos += n\n    free = [data[pos + i * k: pos + (i + 1) * k] for i in range(n)]\n    low = -10 ** 9\n    best = [low] * n\n    best[0] = 0\n    for w in range(k):\n        fresh = []\n        for c in range(n):\n            f = free[c][w]\n            top = best[c] + f\n            if come[c]:\n                fly = max([best[b] for b in come[c]]) + max(f - 1, 0)\n                if fly > top:\n                    top = fly\n            fresh.append(top)\n        best = fresh\n    print(max(best))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[][] go = new int[n][n], free = new int[n][k];\n        for (int[] row : go) for (int j = 0; j < n; j++) row[j] = next();\n        for (int[] row : free) for (int j = 0; j < k; j++) row[j] = next();\n        int[] best = new int[n];\n        Arrays.fill(best, -1000000000);\n        best[0] = 0;\n        for (int w = 0; w < k; w++) {\n            int[] cur = new int[n];\n            for (int c = 0; c < n; c++) {\n                int f = free[c][w];\n                cur[c] = best[c] + f;\n                for (int b = 0; b < n; b++)\n                    if (go[b][c] == 1) cur[c] = Math.max(cur[c], best[b] + Math.max(f - 1, 0));\n            }\n            best = cur;\n        }\n        int ans = 0;\n        for (int x : best) ans = Math.max(ans, x);\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-stage-booking-diary",
  "title": "The stage booking diary",
  "slot": "hard",
  "topic": "Interval DP with a used or unused voucher",
  "statement": "Savio owns the only big stage in a festival ground in Goa. People write to him many weeks before and ask for the stage. His diary now has N requests. Each request has a first day, a last day and a PAY in rupees. The stage is needed on all days from the first day to the last day, and both of these days belong to the request. A request for a single day has the same first and last day.\n\nOn one day the stage can be given to only one request. So if one request ends on day 9, the next one cannot begin on day 9, but it can begin on day 10. A request is taken completely or not at all. The requests were written in the diary as the letters came, not in the order of days.\n\nA group of requests that can all be served is called a CLEAR PLAN. There is no need to keep the stage busy on every day, and empty days cost nothing.\n\nThis year the tourism office gave Savio one BLUE STAMP. He can put it on one request of his plan, and then the office pays the same amount to him once more, so that request brings two times its PAY. The stamp cannot be split between two requests, and there is no second stamp. The TAKING of a CLEAR PLAN is the sum of all money that it brings, when the stamp is used in the best way. Find the largest TAKING among all CLEAR PLANS.",
  "plain": "Choose requests that do not share any day. You get the pay of all chosen requests, and for one of them you get double pay. Print the largest total money.",
  "note": "Do not first find the best plan without the stamp and then double its largest PAY. The stamp can make a completely different plan the best one.",
  "input": "Line 1: N, the number of requests.\nNext N lines: three integers, the first day, the last day and the PAY of a request.",
  "output": "One integer, the largest TAKING.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ first day ≤ last day ≤ 1000000000, 1 ≤ PAY ≤ 1000000000",
  "explain": "Requests 1, 3 and 4 (days 1-3, 4-6 and 7-8) share no day. They bring 5 + 6 + 3 = 14, and with the stamp on the 6 it is 20.\nRequest 2 needs days 3 to 7, so it shares a day with each of the others.\nAlone it brings only 13, but with the stamp it brings 13 + 13 = 26.\n26 is more than 20, so the answer is 26.",
  "tests": [
   {
    "input": "4\n1 3 5\n3 7 13\n4 6 6\n7 8 3",
    "output": "26"
   },
   {
    "input": "2\n1 2 4\n2 3 4",
    "output": "8"
   }
  ],
  "approach": [
   "Sort the requests by last day.",
   "Keep two values for the first i requests in this order: the best money without the stamp, and the best money when the stamp may already be used.",
   "For request i, find with binary search how many requests end before its first day. Only those can be in the same plan before it.",
   "Without the stamp: leave it, or take it and add its PAY. With the stamp: leave it, or take it with normal PAY after a plan that may have used the stamp, or put the stamp here and add two times the PAY to a plan without the stamp.",
   "The answer is the second value after all requests."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n = data[0]\n    req = sorted((data[2 + 3 * i], data[1 + 3 * i], data[3 + 3 * i]) for i in range(n))\n    ends = [q[0] for q in req]\n    plain = [0]\n    stamp = [0]\n    for end, start, pay in req:\n        k = bisect_left(ends, start)\n        plain.append(max(plain[-1], plain[k] + pay))\n        stamp.append(max(stamp[-1], stamp[k] + pay, plain[k] + 2 * pay))\n    print(stamp[n])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[][] q = new int[n][];\n        for (int i = 0; i < n; i++) q[i] = new int[]{next(), next(), next()};\n        Arrays.sort(q, (a, b) -> Integer.compare(a[1], b[1]));\n        long[] plain = new long[n + 1], stamp = new long[n + 1];\n        for (int i = 0; i < n; i++) {\n            int lo = 0, hi = i;\n            while (lo < hi) {\n                int mid = (lo + hi) / 2;\n                if (q[mid][1] < q[i][0]) lo = mid + 1;\n                else hi = mid;\n            }\n            long pay = q[i][2];\n            plain[i + 1] = Math.max(plain[i], plain[lo] + pay);\n            stamp[i + 1] = Math.max(stamp[i], Math.max(stamp[lo] + pay, plain[lo] + 2 * pay));\n        }\n        System.out.println(stamp[n]);\n    }\n}"
  }
 },
 {
  "slug": "cable-and-radio",
  "title": "Cable and radio",
  "slot": "hard",
  "topic": "Shortest path with an extra state",
  "statement": "The state data network in Bhopal has N towers, numbered 1 to N. Between some towers there are links. Every link joins two different towers and works in both directions. A link is either a CABLE link or a RADIO link, and each link has a DELAY in milliseconds. Two towers can be joined by more than one link.\n\nA message is born at tower 1 and must arrive at tower N. It moves from tower to tower over the links, and the DELAY of a link is counted every time the message uses it. The message waits at no tower, so the towers themselves add nothing. It may visit the same tower again and use the same link again, in the same or in the other direction.\n\nA message gets a little weaker on each RADIO link and is made fresh again on a CABLE link. If it goes over too many RADIO links one directly after the other, it is lost. The engineers call a ROUTE from tower 1 to tower N SAFE if it never uses more than L RADIO links one directly after the other. As soon as the message uses a CABLE link, this count starts again from 0. Arriving at a tower does not start the count again. At the beginning the count is 0.\n\nAnjali, the new engineer, drew the quickest path on paper, and her message was lost on the way. The AGE of a message is the sum of all DELAYS on its ROUTE. Find the smallest AGE with which a message can arrive at tower N over a SAFE ROUTE, or -1 if there is no SAFE ROUTE.",
  "plain": "Go from tower 1 to tower N in the least time. Links are of two kinds, cable and radio. You may never use more than L radio links in a row, and a cable link sets the count back to 0. You can visit towers more than once. Print the least time, or -1.",
  "note": "Sometimes it is right to go over a CABLE link to a side tower and come back over the same link, only to make the message fresh. So one best time per tower is not enough.",
  "input": "Line 1: N, the number of towers.\nLine 2: M, the number of links.\nLine 3: L, the most RADIO links in a row.\nNext M lines: four integers A, B, R, T. The link joins towers A and B, R is 0 for CABLE and 1 for RADIO, and T is the DELAY.",
  "output": "One integer, the smallest AGE, or -1.",
  "constraints": "2 ≤ N ≤ 10000, 0 ≤ M ≤ 20000, 1 ≤ L ≤ 5\n1 ≤ A, B ≤ N, A ≠ B, 1 ≤ T ≤ 1000000",
  "explain": "L is 1. The way 1, 2, 4 takes 2 + 2 = 4, but it uses two RADIO links in a row, so it is not SAFE.\nThe CABLE link from 1 to 4 is SAFE and takes 10.\nBetter: go from 1 to 2 by RADIO (2), from 2 to 3 by CABLE (1), and back from 3 to 2 by CABLE (1).\nNow the count is 0 again, so the RADIO link from 2 to 4 (2) can be used.\nThe AGE is 2 + 1 + 1 + 2 = 6, and this is the smallest.",
  "tests": [
   {
    "input": "4\n4\n1\n1 2 1 2\n2 4 1 2\n2 3 0 1\n1 4 0 10",
    "output": "6"
   },
   {
    "input": "3\n2\n1\n1 2 1 5\n2 3 1 5",
    "output": "-1"
   }
  ],
  "approach": [
   "Do not store one best time per tower. Store a best time for each pair (tower, number of RADIO links used in a row just now). There are N times (L + 1) such pairs.",
   "A CABLE link leads to the pair (next tower, 0). A RADIO link leads to (next tower, count + 1), but only if this is not more than L.",
   "All DELAYS are positive, so take the pair with the smallest time from a priority queue again and again, and improve its neighbours.",
   "The first time a pair with tower N is taken out, its time is the answer. If this never happens, print -1."
  ],
  "complexity": "O(L · (N + M) · log(N · L)) time, O(L · N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m, most = data[:3]\n    width = most + 1\n    cable = [[] for _ in range(n)]\n    radio = [[] for _ in range(n)]\n    for i in range(3, 3 + 4 * m, 4):\n        a, b, kind, t = data[i:i + 4]\n        links = radio if kind else cable\n        links[a - 1].append((b - 1, t))\n        links[b - 1].append((a - 1, t))\n    far = 10 ** 18\n    best = [far] * (n * width)\n    best[0] = 0\n    heap = [(0, 0)]\n    while heap:\n        time, state = heappop(heap)\n        if time > best[state]:\n            continue\n        tower, count = divmod(state, width)\n        if tower == n - 1:\n            print(time)\n            return\n        for other, t in cable[tower]:\n            s = other * width\n            if time + t < best[s]:\n                best[s] = time + t\n                heappush(heap, (time + t, s))\n        if count < most:\n            for other, t in radio[tower]:\n                s = other * width + count + 1\n                if time + t < best[s]:\n                    best[s] = time + t\n                    heappush(heap, (time + t, s))\n    print(-1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), most = next(), width = most + 1;\n        List<List<int[]>> links = new ArrayList<>();\n        for (int i = 0; i < n; i++) links.add(new ArrayList<>());\n        for (int i = 0; i < m; i++) {\n            int a = next() - 1, b = next() - 1, kind = next(), t = next();\n            links.get(a).add(new int[]{b, kind, t});\n            links.get(b).add(new int[]{a, kind, t});\n        }\n        long[] best = new long[n * width];\n        Arrays.fill(best, Long.MAX_VALUE);\n        best[0] = 0;\n        PriorityQueue<long[]> queue = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        queue.add(new long[]{0, 0});\n        while (!queue.isEmpty()) {\n            long[] top = queue.poll();\n            int state = (int) top[1];\n            if (top[0] > best[state]) continue;\n            int tower = state / width, count = state % width;\n            if (tower == n - 1) {\n                System.out.println(top[0]);\n                return;\n            }\n            for (int[] e : links.get(tower)) {\n                int c = e[1] == 1 ? count + 1 : 0;\n                if (c > most) continue;\n                int s = e[0] * width + c;\n                long time = top[0] + e[2];\n                if (time < best[s]) {\n                    best[s] = time;\n                    queue.add(new long[]{time, s});\n                }\n            }\n        }\n        System.out.println(-1);\n    }\n}"
  }
 },
 {
  "slug": "testing-the-branches",
  "title": "Testing the branches",
  "slot": "hard",
  "topic": "Tree DP with a limited number of choices",
  "statement": "The internet company in Raipur has N junction boxes, numbered 1 to N. Box 1 is the main box. Every other box gets its signal from exactly one box, which is called its FEEDER, and the FEEDER always has a smaller number than the box itself. A box can be the FEEDER of many boxes. A box that is not the FEEDER of any box is called an END box, because only homes are connected to it.\n\nThe signal goes from the main box through the FEEDERS down to the END boxes. We say that box b is UNDER box a if a is b itself, or if a comes before b on the way of the signal from box 1 to b.\n\nDinesh has a machine that can TEST a box. One TEST at box a tells him the truth about every box that is UNDER a. Each box has its own FEE for a TEST, and a large box does not always have a large FEE. The company does not ask for a report on every box. It wants to know only about the homes. So a list of TESTS is called ENOUGH if every END box is UNDER at least one tested box. It does not matter if an END box is covered two times.\n\nThe battery of the machine is old. Dinesh can do at most K TESTS before it is empty, and testing the same box again brings nothing new. The boxes were painted grey last year. Find the smallest sum of FEES for a list of TESTS that is ENOUGH and has at most K TESTS.",
  "plain": "You have a tree with box 1 at the top. Choosing a box costs its FEE and covers the box and everything below it. Every box without children must be covered. You can choose at most K boxes. Print the smallest total FEE.",
  "note": "The cheapest list without the limit may need more than K TESTS. For each part of the tree you must know the cheapest cost for each number of TESTS, not only one cheapest cost.",
  "input": "Line 1: N, the number of boxes.\nLine 2: K, the largest number of TESTS.\nNext N lines: two integers for box 1 to N, its FEEDER and its FEE. The FEEDER of box 1 is written as 0.",
  "output": "One integer, the smallest sum of FEES.",
  "constraints": "1 ≤ N ≤ 5000, 1 ≤ K ≤ 50\n1 ≤ FEEDER of box i < i for i ≥ 2, 1 ≤ FEE ≤ 1000000",
  "explain": "The END boxes are 4, 5, 6 and 7. Boxes 4 and 5 are UNDER box 2, boxes 6 and 7 are UNDER box 3.\nTesting all four END boxes costs 3 + 4 + 2 + 3 = 12, but it needs 4 TESTS and K is 3.\nTesting 2 and 3 costs 9 + 8 = 17. Testing 4, 5 and 3 costs 3 + 4 + 8 = 15.\nTesting 2, 6 and 7 costs 9 + 2 + 3 = 14, with exactly 3 TESTS.\nTesting box 1 alone costs 20. So the answer is 14.",
  "tests": [
   {
    "input": "7\n3\n0 20\n1 9\n1 8\n2 3\n2 4\n3 2\n3 3",
    "output": "14"
   },
   {
    "input": "3\n1\n0 10\n1 1\n1 1",
    "output": "10"
   }
  ],
  "approach": [
   "For each box a and each number t, let cost[a][t] be the smallest FEE sum that covers all END boxes UNDER a with exactly t TESTS UNDER a.",
   "For an END box there is only t = 1 with its own FEE.",
   "For another box, join its children one by one. For t tests in total, try every way to give some of them to the next child and the rest to the children before it. After this, also try to test the box itself, which needs only 1 TEST.",
   "A FEEDER has a smaller number, so go from box N down to box 1. No recursion is needed.",
   "The answer is the smallest cost[1][t] for t from 1 to K."
  ],
  "complexity": "O(N · K) time, O(N · K) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    feeder = [0] + data[2:2 + 2 * n:2]\n    fee = [0] + data[3:3 + 2 * n:2]\n    far = 10 ** 15\n    cost = [None] * (n + 1)\n    for box in range(n, 0, -1):\n        mine = cost[box]\n        if mine is None:\n            mine = [far, fee[box]]\n        elif fee[box] < mine[1]:\n            mine[1] = fee[box]\n        if box == 1:\n            print(min(mine[1:]))\n            return\n        f = feeder[box]\n        old = cost[f]\n        if old is None:\n            cost[f] = mine[:]\n        else:\n            size = min(k, len(old) + len(mine) - 2)\n            fresh = [far] * (size + 1)\n            for i, a in enumerate(old):\n                if a < far:\n                    for j in range(1, min(len(mine) - 1, size - i) + 1):\n                        v = a + mine[j]\n                        if v < fresh[i + j]:\n                            fresh[i + j] = v\n            if size == 1:\n                fresh = [far, far]\n            cost[f] = fresh\n        cost[box] = None\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[] feeder = new int[n + 1];\n        long[] fee = new long[n + 1];\n        for (int i = 1; i <= n; i++) {\n            feeder[i] = next();\n            fee[i] = next();\n        }\n        long far = 1000000000000000L;\n        long[][] cost = new long[n + 1][];\n        for (int box = n; box >= 1; box--) {\n            long[] mine = cost[box];\n            if (mine == null) mine = new long[]{far, far};\n            mine[1] = Math.min(mine[1], fee[box]);\n            cost[box] = mine;\n            if (box == 1) break;\n            long[] old = cost[feeder[box]];\n            if (old == null) {\n                cost[feeder[box]] = mine.clone();\n            } else {\n                int size = Math.min(k, old.length + mine.length - 2);\n                long[] fresh = new long[size + 1];\n                Arrays.fill(fresh, far);\n                for (int i = 1; i < old.length; i++)\n                    for (int j = 1; j < mine.length && i + j <= size; j++)\n                        fresh[i + j] = Math.min(fresh[i + j], old[i] + mine[j]);\n                cost[feeder[box]] = fresh;\n            }\n            cost[box] = null;\n        }\n        long ans = far;\n        for (int t = 1; t < cost[1].length; t++) ans = Math.min(ans, cost[1][t]);\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-climbing-hero",
  "title": "The climbing hero",
  "slot": "hard",
  "topic": "DP over cells sorted by value",
  "statement": "A game studio in Bengaluru is testing a new map. The map is a board with R rows and C columns of square tiles. Every tile has a LEVEL, which is a whole number and tells how high the tile is. Many tiles can have the same LEVEL.\n\nThe hero of the game is small. At one moment he stands on one tile. In one MOVE he goes to a tile that shares a side with his tile, so it is the tile above, below, left or right of him. He never moves over a corner and never leaves the board. The left end of a row is not connected with its right end.\n\nThe hero loves climbing. He makes a MOVE only if the new tile is higher than the tile where he stands. But his legs are short, so the new tile must also be at most D higher. A difference of exactly D is still fine. If no such tile is next to him, he sits down and the game ends. He may also sit down earlier, whenever he wants.\n\nKavitha, who tests the map, can put the hero on any tile at the start. The tile where he starts is called LIT, and every tile he steps on becomes LIT too. The SHINE of a game is the number of LIT tiles at its end. Even a game without any MOVE has SHINE 1. The LIT tiles look yellow on the screen, and this has no effect on the hero. Find the largest SHINE that Kavitha can reach in one game.",
  "plain": "You have a grid of numbers. Start on any cell and move up, down, left or right. Each new cell must be larger than the cell before it, by at most D. Print the largest number of cells you can visit, with the start cell included.",
  "note": "Count tiles, not MOVES, so the start tile counts too. And a tile that is higher by more than D cannot be used, even if it is the only higher one.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: D, the largest climb in one MOVE.\nNext R lines: C integers each, the LEVELS of one row.",
  "output": "One integer, the largest SHINE.",
  "constraints": "1 ≤ R, C ≤ 400\n1 ≤ D ≤ 1000000000, 1 ≤ LEVEL ≤ 1000000000",
  "explain": "D is 2. The hero starts on the tile with LEVEL 1 in the first row.\nHe moves right to LEVEL 2, one higher, and then down to LEVEL 4, two higher.\nThe tiles around the 4 have LEVELS 2, 8, 10 and 7. The higher ones are more than 2 higher, so he must stop.\nThe SHINE is 3. Other games, like 6, 7, 9, also give 3.\nWithout the limit D the game 1, 2, 4, 7, 9 would give 5.",
  "tests": [
   {
    "input": "3\n3\n2\n1 2 9\n8 4 10\n9 7 6",
    "output": "3"
   },
   {
    "input": "2\n2\n4\n5 5\n5 5",
    "output": "1"
   }
  ],
  "approach": [
   "Every MOVE goes to a higher tile, so the hero can never come back. This gives a natural order for the work.",
   "Let best[tile] be the largest number of LIT tiles in a game that ends on this tile. It is at least 1.",
   "Sort all tiles by LEVEL and work from the lowest to the highest.",
   "For a tile look at its four neighbours. If a neighbour is lower by at most D, then best[tile] can be best[neighbour] + 1. The neighbour is already finished, because it is lower.",
   "The answer is the largest value of best."
  ],
  "complexity": "O(R · C · log(R · C)) time, O(R · C) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    rows, cols, d = data[:3]\n    # put a border around the board, far away from every level\n    w = cols + 2\n    wall = -10 ** 12\n    level = [wall] * w\n    for i in range(rows):\n        level.append(wall)\n        level.extend(data[3 + i * cols: 3 + (i + 1) * cols])\n        level.append(wall)\n    level.extend([wall] * w)\n    best = [0] * len(level)\n    order = sorted(range(len(level)), key=level.__getitem__)\n    for p in order:\n        v = level[p]\n        if v == wall:\n            continue\n        low = v - d\n        b = 0\n        for q in (p - 1, p + 1, p - w, p + w):\n            if low <= level[q] < v and best[q] > b:\n                b = best[q]\n        best[p] = b + 1\n    print(max(best))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int rows = next(), cols = next();\n        long d = next();\n        int n = rows * cols;\n        long[] level = new long[n], order = new long[n];\n        for (int i = 0; i < n; i++) {\n            level[i] = next();\n            order[i] = level[i] * 200000L + i;\n        }\n        Arrays.sort(order);\n        int[] best = new int[n];\n        int[] dr = {0, 0, 1, -1}, dc = {1, -1, 0, 0};\n        int ans = 0;\n        for (long o : order) {\n            int p = (int) (o % 200000L), r = p / cols, c = p % cols;\n            best[p] = 1;\n            for (int k = 0; k < 4; k++) {\n                int x = r + dr[k], y = c + dc[k];\n                if (x < 0 || y < 0 || x >= rows || y >= cols) continue;\n                int q = x * cols + y;\n                long climb = level[p] - level[q];\n                if (climb >= 1 && climb <= d) best[p] = Math.max(best[p], best[q] + 1);\n            }\n            ans = Math.max(ans, best[p]);\n        }\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "taking-down-the-light-boxes",
  "title": "Taking down the light boxes",
  "slot": "hard",
  "topic": "Interval DP, choose the last one",
  "statement": "After the boat festival in Cuttack, N light boxes still hang side by side on one rope. Each box has a POWER, which is a whole number written on its back. Lopamudra must take all of them down, one after the other, and she can choose the order freely.\n\nThe rope is clever. When a box is taken down, the boxes on its two sides move together until they touch, so the row never has a hole. The order of the boxes that still hang never changes.\n\nAt the moment when a box is taken down, look at the box that hangs directly to its left and the box that hangs directly to its right at this moment. The POWERS of these two are added. This sum is called the SUPPORT of the box. If nothing hangs on one side, the end of the rope itself is used, and the end of the rope counts as POWER 1. This is true for the left end and for the right end, and the two ends are never taken down. So the last box of all always has SUPPORT 2.\n\nFor every box she takes down, the lamp owner pays her its own POWER multiplied by its SUPPORT at that moment. This money is called a TIP. A TIP is fixed when the box comes down, and later changes in the row do not change it. The boxes are light, so the work itself is easy. The HARVEST is the sum of all N TIPS. Find the largest HARVEST that she can reach.",
  "plain": "You remove numbers from a row one by one, in any order you like. When you remove a number, you earn that number times the sum of its two neighbours at that moment. A missing neighbour counts as 1. After a removal the row closes up. Print the largest total you can earn.",
  "note": "The neighbours change after each removal, so the order matters. Always taking the largest TIP of the moment does not give the best total.",
  "input": "Line 1: N, the number of light boxes.\nNext N lines: one integer each, the POWER of a box, from left to right.",
  "output": "One integer, the largest HARVEST.",
  "constraints": "1 ≤ N ≤ 150\n1 ≤ POWER ≤ 1000",
  "explain": "The POWERS are 2, 5, 3.\nTaking 5 first gives 5 × (2 + 3) = 25. After that the best is 8 + 6, so the HARVEST is 39.\nBetter: take 2 first. Its neighbours are the rope end and 5, so the TIP is 2 × (1 + 5) = 12.\nThen take 3. Its neighbours are 5 and the rope end: 3 × (5 + 1) = 18.\nThen take 5, the last box: 5 × (1 + 1) = 10. The HARVEST is 12 + 18 + 10 = 40, and no order gives more.",
  "tests": [
   {
    "input": "3\n2\n5\n3",
    "output": "40"
   },
   {
    "input": "1\n7",
    "output": "14"
   }
  ],
  "approach": [
   "Put a 1 at both ends of the row. These two are never taken.",
   "Look at two fixed places l and r and think that both still hang while everything between them is taken down. Let best[l][r] be the largest money from the boxes between them.",
   "Ask which box m between them is taken down last. At that moment its neighbours are exactly l and r, so its TIP is P[m] × (P[l] + P[r]).",
   "Before that, the boxes between l and m and the boxes between m and r do not touch each other. So the total is best[l][m] + best[m][r] + this TIP. Take the largest over all m.",
   "Fill the table from short distances to long ones. The answer is for the two rope ends."
  ],
  "complexity": "O(N³) time, O(N²) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n = data[0]\n    p = [1] + data[1:n + 1] + [1]\n    size = n + 2\n    best = [[0] * size for _ in range(size)]\n    for gap in range(2, size):\n        for l in range(size - gap):\n            r = l + gap\n            row = best[l]\n            ends = p[l] + p[r]\n            top = 0\n            for m in range(l + 1, r):\n                v = row[m] + best[m][r] + p[m] * ends\n                if v > top:\n                    top = v\n            row[r] = top\n    print(best[0][n + 1])\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] p = new long[n + 2];\n        p[0] = p[n + 1] = 1;\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            p[i] = (long) in.nval;\n        }\n        long[][] best = new long[n + 2][n + 2];\n        for (int gap = 2; gap <= n + 1; gap++)\n            for (int l = 0; l + gap <= n + 1; l++) {\n                int r = l + gap;\n                for (int m = l + 1; m < r; m++)\n                    best[l][r] = Math.max(best[l][r], best[l][m] + best[m][r] + p[m] * (p[l] + p[r]));\n            }\n        System.out.println(best[0][n + 1]);\n    }\n}"
  }
 },
 {
  "slug": "the-weak-wires",
  "title": "The weak wires",
  "slot": "hard",
  "topic": "Bridges and longest path in a tree",
  "statement": "The offices of Indore are joined by a data network with N offices and M wires. The offices are numbered 1 to N. Every wire joins two different offices and works in both directions, and there is at most one wire between the same two offices. Today everything works, so data can go from every office to every other office, maybe through offices in between.\n\nFarhan keeps the network alive. He is afraid of storms. A storm always breaks exactly one wire, and it is repaired before the next storm comes. He calls a wire WEAK if, when this one wire is broken and all other wires are fine, there are two offices that can no longer send data to each other. A wire that is not WEAK is called STEADY.\n\nThe number of WEAK wires is called the FEAR of the network. The length of a wire and the size of an office play no role in it.\n\nNow he has got money for exactly one new wire. He can put it between any two different offices he likes, even between two offices that already have a wire between them. The new wire is a normal wire and obeys the same definitions. After it is placed, some old wires that were WEAK can become STEADY, because data finds another way around. A STEADY wire can never become WEAK by adding a wire. Farhan chooses the best place. Find the smallest FEAR that the network can have after the new wire is added.",
  "plain": "You have a connected graph. A wire is WEAK if removing it cuts the graph into two pieces. You must add one new wire between any two different places. Choose it so that the number of WEAK wires left is as small as possible, and print this number.",
  "note": "The question is not how many wires are WEAK today. And the new wire helps all WEAK wires on the way between its two ends, not only one of them.",
  "input": "Line 1: N, the number of offices.\nLine 2: M, the number of wires.\nNext M lines: two integers A and B, the two offices that a wire joins.",
  "output": "One integer, the smallest FEAR after one new wire is added.",
  "constraints": "2 ≤ N ≤ 50000, N - 1 ≤ M ≤ 100000\n1 ≤ A, B ≤ N, A ≠ B, the network is connected",
  "explain": "Offices 1, 2 and 3 form a ring, so the wires between them are STEADY.\nThe wires 3-4, 4-5 and 4-6 are WEAK. The FEAR today is 3.\nPut the new wire between 1 and 5. Now 3-4 and 4-5 lie on a ring, so both become STEADY.\nThe wire 4-6 is still WEAK. No other place for the new wire makes all three of them STEADY.\nThe smallest FEAR is 1.",
  "tests": [
   {
    "input": "6\n6\n1 2\n2 3\n3 1\n3 4\n4 5\n4 6",
    "output": "1"
   },
   {
    "input": "3\n3\n1 2\n2 3\n1 3",
    "output": "0"
   }
  ],
  "approach": [
   "Walk through the network from office 1, always going deeper first, and number the offices in the order of the visit. For each office find the smallest number that can be reached from the part below it with one wire outside the walk.",
   "A wire from a parent to a child is WEAK exactly if the part below the child cannot reach the parent or anything before it.",
   "A new wire between a and b makes all WEAK wires on the way from a to b STEADY. So we look for the two offices with the most WEAK wires between them.",
   "Give the value 1 to WEAK wires of the walk and 0 to the others. Find the longest way in this tree: for each office join its two best branches.",
   "The answer is the number of WEAK wires minus this longest way. Use a loop with your own stack, not recursion."
  ],
  "complexity": "O(N + M) time and space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m = data[0], data[1]\n    near = [[] for _ in range(n + 1)]\n    for i in range(2, 2 + 2 * m, 2):\n        a, b = data[i], data[i + 1]\n        near[a].append(b)\n        near[b].append(a)\n    seen = [0] * (n + 1)\n    parent = [0] * (n + 1)\n    todo = [iter(x) for x in near]\n    order = [1]\n    seen[1] = 1\n    v = 1\n    while v:\n        for u in todo[v]:\n            if not seen[u]:\n                parent[u] = v\n                order.append(u)\n                seen[u] = len(order)\n                v = u\n                break\n        else:\n            v = parent[v]\n    low = seen[:]\n    deep = [0] * (n + 1)\n    weak = longest = 0\n    for v in reversed(order):\n        p = parent[v]\n        l = low[v]\n        for u in near[v]:\n            if u != p and seen[u] < l:\n                l = seen[u]\n        low[v] = l\n        if p:\n            if l < low[p]:\n                low[p] = l\n            d = deep[v]\n            if l == seen[v]:\n                weak += 1\n                d += 1\n            if d + deep[p] > longest:\n                longest = d + deep[p]\n            if d > deep[p]:\n                deep[p] = d\n    print(weak - longest)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];\n        Arrays.fill(head, -1);\n        for (int i = 0; i < m; i++) {\n            int a = next(), b = next();\n            to[2 * i] = b;\n            nxt[2 * i] = head[a];\n            head[a] = 2 * i;\n            to[2 * i + 1] = a;\n            nxt[2 * i + 1] = head[b];\n            head[b] = 2 * i + 1;\n        }\n        int[] at = head.clone(), seen = new int[n + 1], parent = new int[n + 1], order = new int[n];\n        int count = 1, v = 1;\n        order[0] = 1;\n        seen[1] = 1;\n        while (v != 0) {\n            if (at[v] == -1) {\n                v = parent[v];\n                continue;\n            }\n            int u = to[at[v]];\n            at[v] = nxt[at[v]];\n            if (seen[u] == 0) {\n                parent[u] = v;\n                order[count++] = u;\n                seen[u] = count;\n                v = u;\n            }\n        }\n        int[] low = seen.clone(), deep = new int[n + 1];\n        int weak = 0, longest = 0;\n        for (int i = n - 1; i > 0; i--) {\n            v = order[i];\n            int p = parent[v];\n            for (int e = head[v]; e != -1; e = nxt[e])\n                if (to[e] != p) low[v] = Math.min(low[v], seen[to[e]]);\n            low[p] = Math.min(low[p], low[v]);\n            int d = deep[v];\n            if (low[v] == seen[v]) {\n                weak++;\n                d++;\n            }\n            longest = Math.max(longest, d + deep[p]);\n            deep[p] = Math.max(deep[p], d);\n        }\n        System.out.println(weak - longest);\n    }\n}"
  }
 },
 {
  "slug": "the-prototype-plan",
  "title": "The prototype plan",
  "slot": "hard",
  "topic": "Longest path in a dependency graph",
  "statement": "A robotics laboratory in Coimbatore is building a prototype. The work is divided into N JOBS, numbered 1 to N. JOB i needs H_i hours, and once it is started, it runs without a break until it is finished.\n\nThere are M RULES. A RULE is a pair (a, b), and it says that JOB b may start only after JOB a is completely finished. It may start in the same moment in which JOB a finishes. A JOB can appear in many RULES, and it must wait for all JOBS that the RULES ask for. A JOB that waits for nobody can start at hour 0. The laboratory has enough people and enough tables, so any number of JOBS can run at the same time.\n\nSometimes the RULES are written badly, and a JOB would have to wait, directly or through other JOBS, for itself. Then some JOBS can never start, and the plan is called BROKEN.\n\nYamini, the head of the laboratory, can give one JOB a BOOST. She may do this for at most one JOB, and she chooses it before hour 0. A JOB with a BOOST needs only half of its hours. If H_i is odd, the half is rounded down, so 7 hours become 3 hours and 1 hour becomes 0 hours. A BOOST does not remove any RULE. The electricity bill is paid by someone else.\n\nThe LAUNCH is the hour in which the last JOB finishes, if every JOB starts as early as it can. Find the smallest possible LAUNCH when the BOOST is used in the best way, or -1 if the plan is BROKEN.",
  "plain": "There are jobs with hours, and some jobs must be finished before others start. Jobs can run at the same time. You may cut the hours of one job to half, rounded down. Print the earliest hour at which all jobs can be finished, or -1 if the rules go in a circle.",
  "note": "Giving the BOOST to the longest JOB is not always best. After the BOOST, another chain of JOBS can become the one that decides the end.",
  "input": "Line 1: N, the number of JOBS.\nLine 2: M, the number of RULES.\nNext N lines: one integer each, H_i for JOB 1 to JOB N.\nNext M lines: two integers a and b, one RULE.",
  "output": "One integer, the smallest LAUNCH, or -1.",
  "constraints": "1 ≤ N ≤ 500, 0 ≤ M ≤ 3000\n1 ≤ H_i ≤ 1000000, 1 ≤ a, b ≤ N, a ≠ b",
  "explain": "JOB 1 (5 hours) comes first, then JOBS 2 (8 hours) and 3 (6 hours) at the same time, and JOB 4 (3 hours) last.\nWithout a BOOST the LAUNCH is 5 + 8 + 3 = 16.\nBOOST for JOB 2, the longest: now JOB 3 decides, and the LAUNCH is 5 + 6 + 3 = 14.\nBOOST for JOB 1: it needs 2 hours, and the LAUNCH is 2 + 8 + 3 = 13.\nBOOST for JOB 4 gives 5 + 8 + 1 = 14, and for JOB 3 it stays 16. The best is 13.",
  "tests": [
   {
    "input": "4\n4\n5\n8\n6\n3\n1 2\n1 3\n2 4\n3 4",
    "output": "13"
   },
   {
    "input": "3\n3\n4\n4\n4\n1 2\n2 3\n3 1",
    "output": "-1"
   }
  ],
  "approach": [
   "First put the JOBS in an order in which every JOB comes after all JOBS it waits for. Take a JOB with nothing left to wait for, again and again. If some JOBS are never taken, the plan is BROKEN and the answer is -1.",
   "In this order the end of each JOB is easy: its start is the largest end of the JOBS it waits for, and its end is the start plus its hours.",
   "The largest end of all JOBS is the LAUNCH.",
   "Now try the BOOST for each JOB, one at a time, and calculate the LAUNCH again with the same order.",
   "Print the smallest LAUNCH that you saw. The limits are small enough for N repeats."
  ],
  "complexity": "O(N · (N + M)) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m = data[0], data[1]\n    hours = data[2:2 + n]\n    after = [[] for _ in range(n)]\n    need = [[] for _ in range(n)]\n    wait = [0] * n\n    for i in range(2 + n, 2 + n + 2 * m, 2):\n        a, b = data[i] - 1, data[i + 1] - 1\n        after[a].append(b)\n        need[b].append(a)\n        wait[b] += 1\n    order = [i for i in range(n) if wait[i] == 0]\n    for a in order:\n        for b in after[a]:\n            wait[b] -= 1\n            if wait[b] == 0:\n                order.append(b)\n    if len(order) < n:\n        print(-1)\n        return\n    # rename the jobs by their place in the order\n    place = [0] * n\n    for i, a in enumerate(order):\n        place[a] = i\n    h = [hours[a] for a in order]\n    before = [sorted({place[b] for b in need[a]}) for a in order]\n    best = None\n    for boost in range(n):\n        normal = h[boost]\n        h[boost] = normal // 2\n        end = []\n        for x, b in zip(h, before):\n            if b:\n                x += max([end[j] for j in b])\n            end.append(x)\n        h[boost] = normal\n        launch = max(end)\n        if best is None or launch < best:\n            best = launch\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        long[] h = new long[n];\n        for (int i = 0; i < n; i++) h[i] = next();\n        List<List<Integer>> after = new ArrayList<>();\n        for (int i = 0; i < n; i++) after.add(new ArrayList<>());\n        int[] wait = new int[n];\n        for (int i = 0; i < m; i++) {\n            int a = next() - 1, b = next() - 1;\n            after.get(a).add(b);\n            wait[b]++;\n        }\n        int[] order = new int[n];\n        int size = 0;\n        for (int i = 0; i < n; i++) if (wait[i] == 0) order[size++] = i;\n        for (int i = 0; i < size; i++)\n            for (int b : after.get(order[i]))\n                if (--wait[b] == 0) order[size++] = b;\n        if (size < n) {\n            System.out.println(-1);\n            return;\n        }\n        long best = Long.MAX_VALUE;\n        for (int boost = 0; boost < n; boost++) {\n            long[] start = new long[n];\n            long launch = 0;\n            for (int a : order) {\n                long end = start[a] + (a == boost ? h[a] / 2 : h[a]);\n                launch = Math.max(launch, end);\n                for (int b : after.get(a)) start[b] = Math.max(start[b], end);\n            }\n            best = Math.min(best, launch);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-uneasy-shelves",
  "title": "The uneasy shelves",
  "slot": "hard",
  "topic": "Counting pairs while merging",
  "statement": "A cold warehouse in Vizag has N shelves in one long row. They are numbered 1 to N from the door to the back wall. Each shelf has a small meter that shows its TEMPERATURE as a whole number, and it can be below 0, because some shelves are used for frozen food.\n\nRamesh checks the shelves every morning. He is not worried about one warm shelf alone. He is worried when a shelf near the door is much warmer than a shelf behind it. To make this clear, the owner gave him a number C, which can be positive, zero or negative.\n\nFor a shelf j, its BAR is two times its TEMPERATURE, plus C. So with C = 1 a shelf with TEMPERATURE 4 has the BAR 9, and a shelf with TEMPERATURE -2 has the BAR -3. The BAR is only a number in his notebook, and it does not change the shelf.\n\nTwo different shelves i and j make an UNEASY PAIR if shelf i is nearer to the door than shelf j, and the TEMPERATURE of shelf i is greater than the BAR of shelf j. If the two values are equal, the pair is not UNEASY. The shelves do not have to be neighbours, and the shelves between them do not matter. One shelf can be part of many UNEASY PAIRS, and each pair is counted on its own. The meters are new and always correct. Find the number of UNEASY PAIRS in the warehouse.",
  "plain": "Count pairs of places i < j where A[i] is greater than 2 × A[j] + C. The BAR is this value 2 × A[j] + C. The numbers and C can be negative.",
  "note": "Only the later shelf is doubled, never the earlier one. With numbers below 0, a shelf can make an UNEASY PAIR even with a warmer shelf behind it.",
  "input": "Line 1: N, the number of shelves.\nLine 2: C, the number from the owner.\nNext N lines: one integer each, the TEMPERATURE of a shelf, from the door to the back.",
  "output": "One integer, the number of UNEASY PAIRS.",
  "constraints": "1 ≤ N ≤ 100000\n-1000000000 ≤ C, TEMPERATURE ≤ 1000000000",
  "explain": "The TEMPERATURES are 10, 3, 4, 1, -2 and C is 1. The BARS are 21, 7, 9, 3, -3.\nShelf 2 has BAR 7. Before it only 10 is greater than 7, so 1 pair. Shelf 3 has BAR 9, and again only 10 is greater, so 1 pair.\nShelf 4 has BAR 3. The 10 and the 4 are greater, but the 3 is only equal, so 2 pairs.\nShelf 5 has BAR -3. All four shelves before it are greater, so 4 pairs.\nThe total is 1 + 1 + 2 + 4 = 8.",
  "tests": [
   {
    "input": "5\n1\n10\n3\n4\n1\n-2",
    "output": "8"
   },
   {
    "input": "3\n-5\n1\n1\n1",
    "output": "3"
   }
  ],
  "approach": [
   "Checking all pairs is too slow for 100000 shelves.",
   "Cut the row into two halves. A pair lies in the left half, or in the right half, or it has i in the left and j in the right.",
   "For the third kind the order inside each half is not important any more. So sort both halves. Go through the right half from small to large. The BAR only grows, so a pointer in the left half only moves forward. All values behind the pointer are greater than the BAR.",
   "Then join the two sorted halves and use them on the next level. Start with pieces of size 1 and double the size each time.",
   "The number of pairs can be about 5000000000, so use a 64 bit number."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, c = data[0], data[1]\n    parts = [[x] for x in data[2:2 + n]]\n    total = 0\n    while len(parts) > 1:\n        fresh = []\n        for i in range(0, len(parts) - 1, 2):\n            left, right = parts[i], parts[i + 1]\n            at, size = 0, len(left)\n            for x in right:\n                bar = 2 * x + c\n                while at < size and left[at] <= bar:\n                    at += 1\n                if at == size:\n                    break\n                total += size - at\n            left += right\n            left.sort()\n            fresh.append(left)\n        if len(parts) % 2:\n            fresh.append(parts[-1])\n        parts = fresh\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long c = (long) in.nval;\n        long[] a = new long[n], b = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n        }\n        long total = 0;\n        for (int size = 1; size < n; size *= 2) {\n            for (int l = 0; l < n; l += 2 * size) {\n                int m = Math.min(l + size, n), r = Math.min(l + 2 * size, n);\n                int at = l;\n                for (int j = m; j < r; j++) {\n                    while (at < m && a[at] <= 2 * a[j] + c) at++;\n                    total += m - at;\n                }\n                int i = l, j = m;\n                for (int k = l; k < r; k++)\n                    b[k] = j >= r || (i < m && a[i] <= a[j]) ? a[i++] : a[j++];\n            }\n            long[] t = a;\n            a = b;\n            b = t;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-night-watch",
  "title": "The night watch",
  "slot": "hard",
  "topic": "DP with a sliding window maximum",
  "statement": "In a plant laboratory near Dehradun the machines run all night. The night is divided into N short HOURS, numbered 1 to N. The guard Negi can make a ROUND in an HOUR or rest in it.\n\nEvery HOUR i has a SCORE. If he makes a ROUND in a good HOUR, he finds a problem in time and gets points. In a bad HOUR he only disturbs the plants, and then the SCORE is below 0 and points are taken away. An HOUR in which he rests gives nothing and takes nothing.\n\nThe laboratory has made two rules for him. After a ROUND he must cool down, so he can never make ROUNDS in two HOURS that come directly one after the other. But the machines must not be alone for long. So if he makes a ROUND in HOUR i and his next ROUND is in HOUR j, then j - i can be at most K.\n\nThese rules speak only about a ROUND and the next one. The first ROUND can be in any HOUR, even late in the night, and the last ROUND can be in any HOUR, even an early one. Before the first and after the last ROUND another guard is awake. Negi must make at least one ROUND in the night, because his name must stand in the book. The tea in the guard room is free. A list of ROUNDS that follows all this is called a VALID WATCH, and its RESULT is the sum of the SCORES of its HOURS. Find the largest RESULT of a VALID WATCH.",
  "plain": "Choose at least one place in the list. Two chosen places that follow each other must be at least 2 apart and at most K apart. Print the largest possible sum of the chosen numbers. The numbers can be negative.",
  "note": "Sometimes a bad HOUR must be taken, only to keep the distance to the next good HOUR within K. And if all SCORES are below 0, the answer is below 0, not 0.",
  "input": "Line 1: N, the number of HOURS.\nLine 2: K, the largest distance between a ROUND and the next one.\nNext N lines: one integer each, the SCORE of an HOUR.",
  "output": "One integer, the largest RESULT.",
  "constraints": "1 ≤ N ≤ 100000, 2 ≤ K ≤ 100000\n-1000000000 ≤ SCORE ≤ 1000000000",
  "explain": "The SCORES are 6, 9, -4, -3, -8, 7 and K is 3.\nHOURS 2 and 6 together would give 16, but their distance is 4, which is more than 3.\nHOURS 1 and 2 are directly one after the other, so they cannot both be taken.\nTake HOURS 2, 4 and 6. The distances are 2 and 2, and the RESULT is 9 - 3 + 7 = 13.\nEvery other VALID WATCH gives less, so the answer is 13.",
  "tests": [
   {
    "input": "6\n3\n6\n9\n-4\n-3\n-8\n7",
    "output": "13"
   },
   {
    "input": "3\n2\n-5\n-2\n-7",
    "output": "-2"
   }
  ],
  "approach": [
   "Let best[i] be the largest RESULT of a VALID WATCH whose last ROUND is in HOUR i.",
   "HOUR i can be the first ROUND, then best[i] is only its SCORE. Or the ROUND before it was in one of the HOURS i-K to i-2, then add the largest best value of these HOURS. Add it only if it is more than 0.",
   "Looking at K values each time is too slow. Keep a line of HOURS that can still be useful, with their best values going down. When HOUR i-2 enters at the end, first remove all HOURS there with a smaller or equal value, because they are older and not better.",
   "Remove the front when it is more than K behind. The front is always the largest value.",
   "The answer is the largest best[i] over all i."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + n]\n    best = []\n    line = deque()\n    for i, x in enumerate(a):\n        if i >= 2:\n            v = best[i - 2]\n            while line and best[line[-1]] <= v:\n                line.pop()\n            line.append(i - 2)\n        if line and line[0] < i - k:\n            line.popleft()\n        if line and best[line[0]] > 0:\n            x += best[line[0]]\n        best.append(x)\n    print(max(best))\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        long[] best = new long[n];\n        int[] line = new int[n + 1];\n        int front = 0, back = 0;\n        long ans = Long.MIN_VALUE;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            long x = (long) in.nval;\n            if (i >= 2) {\n                while (back > front && best[line[back - 1]] <= best[i - 2]) back--;\n                line[back++] = i - 2;\n            }\n            if (back > front && line[front] < i - k) front++;\n            if (back > front && best[line[front]] > 0) x += best[line[front]];\n            best[i] = x;\n            ans = Math.max(ans, x);\n        }\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-one-digit-scoreboard",
  "title": "The one digit scoreboard",
  "slot": "hard",
  "topic": "Number bases and divisors",
  "statement": "The old stadium at Nellore has a scoreboard on which numbers are hung with wooden plates. Tonight N numbers must be shown, and Zubin has to hang them. The plates are heavy and the ladder is weak, but his real problem is another one: the store room keeps the plates in boxes, and each box holds only one kind of plate.\n\nZubin may write a number in any base K, where K is a whole number and K is at least 2. In base K there are K kinds of plates, for the digits 0, 1, 2 and so on up to K - 1. Every digit is one plate, even if the digit is 10 or more. The last plate counts ones, the plate before it counts groups of K, the plate before that counts groups of K × K, and so on. The first plate is never 0. For example, the number 23 in base 11 needs two plates, 2 and 1, because 23 = 2 × 11 + 1.\n\nA base K is called EASY for a number if all the plates of that number in base K show the same digit. If the number needs only one plate in base K, then K is also EASY for it. The digit itself does not matter.\n\nA number can have many EASY bases. The COMFORT of a number is the smallest base that is EASY for it. Zubin finds the COMFORT of each number alone, so different numbers may use different bases. The same number can be shown twice, and then it is counted twice. Find the sum of the COMFORT of all N numbers.",
  "plain": "You get N numbers. For each number find the smallest base K (2 or more) in which all its digits are the same. A number with one digit is fine too. Add the N bases you found and print the sum.",
  "note": "The digit does not have to be 1. The number 10 is 22 in base 4, so 4 is good for it. And trying every base up to the number itself is far too slow.",
  "input": "Line 1: N, how many numbers are shown.\nNext N lines: one integer each, a number M.",
  "output": "One integer, the sum of the COMFORT of all N numbers.",
  "constraints": "1 ≤ N ≤ 20\n1 ≤ M ≤ 1000000000000",
  "explain": "21 is 10101 in base 2, 210 in base 3 and 111 in base 4, so its COMFORT is 4.\n10 is 1010 in base 2, 101 in base 3 and 22 in base 4, so its COMFORT is 4.\n6 is 110 in base 2, 20 in base 3, 12 in base 4 and 11 in base 5, so its COMFORT is 5.\n2 is 10 in base 2 and only one plate in base 3, so its COMFORT is 3.\nThe sum is 4 + 4 + 5 + 3 = 16.",
  "tests": [
   {
    "input": "4\n21\n10\n6\n2",
    "output": "16"
   },
   {
    "input": "1\n1",
    "output": "2"
   }
  ],
  "approach": [
   "If all plates of M show the digit d, then M = d × (1 + K + K × K + ...). So d divides M, and d is smaller than K.",
   "The part in brackets is larger than d, so d is at most the square root of M. That gives at most 1000000 values to try for d.",
   "For each d that divides M, let q = M / d. For 2 plates K is q - 1. For more plates, K must be the whole part of a root of q: the square root for 3 plates, the cube root for 4 plates, and so on. Check if the sum is exactly q.",
   "More plates mean a smaller K, so stop as soon as K is not larger than d.",
   "Keep the smallest K found. The numbers 1 and 2 are special: they need one plate, in base 2 and base 3."
  ],
  "complexity": "O(N · √M) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\n\ndef comfort(m):\n    if m <= 2:\n        return m + 1\n    best = m - 1\n    top = int(m ** 0.5) + 1\n    for d in [x for x in range(1, top + 1) if m % x == 0]:\n        q = m // d\n        if q - 1 > d and q - 1 < best:\n            best = q - 1\n        power = 2                      # three plates: 1 + K + K^2\n        while True:\n            k = int(q ** (1.0 / power)) + 1\n            while k ** power > q:\n                k -= 1\n            if k <= d or k < 2:\n                break\n            total = 1\n            for _ in range(power):\n                total = total * k + 1\n            if total == q and k < best:\n                best = k\n            power += 1\n    return best\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    print(sum(comfort(m) for m in data[1:data[0] + 1]))\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    static long repeat(long k, int power, long limit) {\n        long total = 1;\n        for (int i = 0; i < power; i++) {\n            total = total * k + 1;\n            if (total > limit) return limit + 1;\n        }\n        return total;\n    }\n\n    static boolean powerAbove(long k, int power, long q) {\n        long v = 1;\n        for (int i = 0; i < power; i++) {\n            v *= k;\n            if (v > q) return true;\n        }\n        return false;\n    }\n\n    static long comfort(long m) {\n        if (m <= 2) return m + 1;\n        long best = m - 1;\n        for (long d = 1; d * d <= m; d++) {\n            if (m % d != 0) continue;\n            long q = m / d;\n            if (q - 1 > d) best = Math.min(best, q - 1);\n            for (int power = 2; ; power++) {\n                long k = (long) Math.pow(q, 1.0 / power) + 1;\n                while (powerAbove(k, power, q)) k--;\n                if (k <= d || k < 2) break;\n                if (repeat(k, power, q) == q) best = Math.min(best, k);\n            }\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt();\n        long sum = 0;\n        for (int i = 0; i < n; i++) sum += comfort(in.nextLong());\n        System.out.println(sum);\n    }\n}"
  }
 },
 {
  "slug": "clearing-the-berth",
  "title": "Clearing the berth",
  "slot": "hard",
  "topic": "DP with a stack of heights",
  "statement": "At the port of Tuticorin, N stacks of boxes stand in one straight line on the berth. A new ship comes tomorrow, so all boxes must be gone tonight. Some stacks may already be empty. A stack never changes its place, and an empty stack stays in the line as an empty place.\n\nPonni can order two machines. The LONG ARM works on a run of stacks. A run is one or more stacks that stand next to each other in the line, with no place left out between them. The LONG ARM takes exactly one box from the top of every stack of the run. It cannot work if even one stack of the run is empty. One use of the LONG ARM costs X rupees, and the price is the same for a short run and a long run.\n\nThe SHORT ARM works on one single stack. It takes away all the boxes that are in this stack at that moment. One use of the SHORT ARM costs Y rupees, and it does not matter how many boxes were in the stack.\n\nPonni can use both machines as many times as she likes, in any order. She may choose a new run for every use of the LONG ARM. She may also use the SHORT ARM on a stack from which the LONG ARM has already taken some boxes. The boxes have different colours, but the ship company does not care. The WAGE of the night is the sum of the prices of all uses. Find the smallest possible WAGE after which every stack is empty.",
  "plain": "You have a row of N numbers and want all of them to become 0. Move one: choose neighbours that are all above 0 and subtract 1 from each of them, for X rupees. Move two: make one single number 0 at once, for Y rupees. Print the least total money.",
  "note": "The two machines can share one stack. It is often best to let the long arm go over a high stack a few times, and to clear only its rest with the short arm at the end. If you clear the high stack first, it becomes a hole and the long arm cannot pass over it.",
  "input": "Line 1: N, the number of stacks.\nLine 2: X, the price of one use of the LONG ARM.\nLine 3: Y, the price of one use of the SHORT ARM.\nNext N lines: one integer each, the number of boxes in a stack, in the order of the line.",
  "output": "One integer, the smallest possible WAGE.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ X, Y ≤ 1000000\n0 ≤ number of boxes in a stack ≤ 1000000000",
  "explain": "The stacks have 3, 9, 3, 0 and 1 boxes. The LONG ARM costs 2 and the SHORT ARM costs 5.\nUse the LONG ARM 3 times on stacks 1, 2 and 3. This costs 6 and leaves 0, 6, 0, 0, 1.\nUse the SHORT ARM on stack 2. This costs 5. The LONG ARM would need 6 more uses, which costs 12.\nUse the LONG ARM once on stack 5. This costs 2. The WAGE is 6 + 5 + 2 = 13.",
  "tests": [
   {
    "input": "5\n2\n5\n3\n9\n3\n0\n1",
    "output": "13"
   },
   {
    "input": "3\n1\n100\n2\n1\n2",
    "output": "3"
   }
  ],
  "approach": [
   "The order can be changed so that all short arm uses come last. Then for each stack only one thing matters: how many times the long arm goes over it. Call this the level of the stack.",
   "Without the short arm the level must be equal to the number of boxes. With the short arm (pay Y) it may be any smaller number too. Going from left to right, each step up of the level costs X, and a step down is free.",
   "Keep a list of pairs (level, least cost so far). For a new stack with A boxes and the short arm: every level above A falls to A, and all costs grow by Y. The growth can be kept in one common variable.",
   "For the new stack without the short arm: the level is A, and the cost is the smallest of (old cost + X × (A - old level)) for levels up to A, or just the old cost for levels above A.",
   "The levels in the list always go up, so only the end of the list changes. Store with each pair the smallest value of cost - X × level up to there, and each stack is quick. The answer is the smallest cost in the list at the end."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, x, y = data[0], data[1], data[2]\n    level = [0]\n    cost = [0]          # real cost = cost + add\n    low = [0]           # smallest cost - x * level up to this pair\n    add = 0\n    for a in data[3:3 + n]:\n        above = None\n        while level and level[-1] > a:\n            c = cost.pop()\n            level.pop()\n            low.pop()\n            if above is None or c < above:\n                above = c\n        keep = None\n        if low:\n            keep = low[-1] + x * a\n        if above is not None and (keep is None or above < keep):\n            keep = above\n        keep += add\n        # with the short arm all old pairs grow by y\n        add += y\n        here = keep - add\n        if above is not None and above < here:\n            here = above\n        if level and level[-1] == a:\n            c = cost.pop()\n            level.pop()\n            low.pop()\n            if c < here:\n                here = c\n        v = here - x * a\n        if low and low[-1] < v:\n            v = low[-1]\n        level.append(a)\n        cost.append(here)\n        low.append(v)\n    print(min(cost) + add)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = (int) next();\n        long x = next(), y = next();\n        long[] level = new long[n + 2], cost = new long[n + 2], low = new long[n + 2];\n        int size = 1;\n        long add = 0, none = Long.MAX_VALUE;\n        for (int i = 0; i < n; i++) {\n            long a = next();\n            long above = none;\n            while (size > 0 && level[size - 1] > a) {\n                above = Math.min(above, cost[size - 1]);\n                size--;\n            }\n            long keep = above;\n            if (size > 0) keep = Math.min(keep, low[size - 1] + x * a);\n            keep += add;\n            add += y;\n            long here = Math.min(keep - add, above);\n            if (size > 0 && level[size - 1] == a) {\n                here = Math.min(here, cost[size - 1]);\n                size--;\n            }\n            long v = here - x * a;\n            if (size > 0) v = Math.min(v, low[size - 1]);\n            level[size] = a;\n            cost[size] = here;\n            low[size] = v;\n            size++;\n        }\n        long best = none;\n        for (int i = 0; i < size; i++) best = Math.min(best, cost[i]);\n        System.out.println(best + add);\n    }\n}"
  }
 },
 {
  "slug": "scenes-before-the-interval",
  "title": "Scenes before the interval",
  "slot": "hard",
  "topic": "Split point with two heaps",
  "statement": "Latika has finished shooting a comedy film in Belagavi. She has 3 × N scenes, and they are already in the order of the story. For every scene a small test audience has given LAUGH points. A sad scene can have very few points, but never less than 1.\n\nThe film is too long. Exactly N scenes must be cut out and thrown away. Latika can choose any N scenes for this. They do not have to stand next to each other. The scenes that stay are called the PRINT. So the PRINT always has 2 × N scenes. They keep the order of the story, because nobody would understand the film in another order.\n\nEvery cinema stops the film once for tea. This is the interval, and it always comes exactly in the middle of the PRINT. The first N scenes of the PRINT are shown before the interval, and the other N scenes are shown after it. The scenes do not all have the same length, but the interval is fixed by the count of scenes and not by the minutes.\n\nThe producer has a strange belief. People should come to the tea stall in a good mood, and later they should go home and think. So he defines the LIFT of a PRINT: the sum of LAUGH points of all scenes before the interval, minus the sum of LAUGH points of all scenes after the interval. The LIFT can be below 0, and even then he wants the best one. Latika can choose which N scenes she cuts. Find the largest possible LIFT.",
  "plain": "You have 3N numbers in a fixed order. Remove exactly N of them, any you like. Of the 2N numbers that stay, add the first N and subtract the last N. Print the largest result you can get. It may be negative.",
  "note": "You cannot simply throw away the N smallest scenes. A small number is bad in the first half but good in the second half, and the middle of the film moves when you cut other scenes.",
  "input": "Line 1: N.\nNext 3 × N lines: one integer each, the LAUGH points of a scene, in the order of the story.",
  "output": "One integer, the largest possible LIFT.",
  "constraints": "1 ≤ N ≤ 50000\n1 ≤ LAUGH points ≤ 1000000000",
  "explain": "N is 2, so there are 6 scenes with points 5, 1, 8, 2, 9, 3, and 2 of them are cut.\nCut the scene with 1 and the scene with 9. The PRINT is 5, 8, 2, 3.\nBefore the interval there are 5 + 8 = 13 points, after it 2 + 3 = 5 points. The LIFT is 13 - 5 = 8.\nIf the two smallest scenes, 1 and 2, are cut, the PRINT is 5, 8, 9, 3 and the LIFT is only 1.\nNo other choice gives more than 8.",
  "tests": [
   {
    "input": "2\n5\n1\n8\n2\n9\n3",
    "output": "8"
   },
   {
    "input": "1\n1\n5\n9",
    "output": "-4"
   }
  ],
  "approach": [
   "Think of a border in the story: all scenes used before the interval stand left of the border, and all scenes used after it stand right of it. The border can be after scene N, N + 1, up to 2N.",
   "For a fixed border, take the N largest numbers on its left side and the N smallest numbers on its right side.",
   "Go from left to right and keep the N largest numbers seen so far in a min-heap. When a new number comes in, the smallest one goes out. Store the sum for every border.",
   "Go from right to left in the same way with the N smallest numbers.",
   "The answer is the largest (left sum - right sum) over all borders."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heapify, heappushpop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    a = data[1:3 * n + 1]\n    left = a[:n]\n    heapify(left)\n    s = sum(left)\n    big = [s]                       # border after n, n+1, ..., 2n scenes\n    for v in a[n:2 * n]:\n        s += v - heappushpop(left, v)\n        big.append(s)\n    right = [-v for v in a[2 * n:]]\n    heapify(right)\n    s = -sum(right)\n    best = big[n] - s\n    for i in range(n - 1, -1, -1):\n        v = a[n + i]\n        s += v + heappushpop(right, -v)\n        if big[i] - s > best:\n            best = big[i] - s\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] a = new int[3 * n];\n        for (int i = 0; i < 3 * n; i++) a[i] = next();\n        long[] big = new long[n + 1];\n        PriorityQueue<Integer> left = new PriorityQueue<>();\n        long s = 0;\n        for (int i = 0; i < 2 * n; i++) {\n            left.add(a[i]);\n            s += a[i];\n            if (left.size() > n) s -= left.poll();\n            if (i >= n - 1) big[i - n + 1] = s;\n        }\n        PriorityQueue<Integer> right = new PriorityQueue<>(Collections.reverseOrder());\n        s = 0;\n        long best = Long.MIN_VALUE;\n        for (int i = 3 * n - 1; i >= n; i--) {\n            right.add(a[i]);\n            s += a[i];\n            if (right.size() > n) s -= right.poll();\n            if (i <= 2 * n) best = Math.max(best, big[i - n] - s);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "one-run-for-the-truck",
  "title": "One run for the truck",
  "slot": "hard",
  "topic": "Try every run, swap worst with best",
  "statement": "In the yard of a courier firm at Jamnagar, N crates stand in one straight row. Bhavesh knows the VALUE of every crate, a whole number of rupees. The firm earns money with some crates. Other crates hold old goods that nobody wants, and the firm must pay to get rid of them, so the VALUE of a crate can also be below 0.\n\nA truck will take away some of the crates. It has one long fork, and the fork can lift only a RUN. A RUN is one or more crates that stand next to each other in the row, without leaving out a crate between them. The truck comes only once and takes exactly one RUN. The RUN may be short or it may be the whole row. The truck is strong, so the weight is never a problem.\n\nBefore the truck comes, Bhavesh may use the crane. One use of the crane exchanges the places of two crates. The two crates can be anywhere in the row, near or far from each other. The other crates do not move. The crane can be used at most K times, and it is also fine to use it fewer times or not at all. The same crate may be moved more than once. After the truck has come, the crane is locked.\n\nThe HAUL is the sum of the VALUES of all crates in the RUN that the truck takes. Bhavesh decides how to use the crane, and he also decides which RUN the truck takes. The truck can never leave with nothing, even if the HAUL is then below 0. Find the largest possible HAUL.",
  "plain": "You have a row of N numbers, some of them negative. You may exchange any two numbers, at most K times. After that choose one part of the row, with at least one number and without gaps. Make the sum of this part as large as possible and print it.",
  "note": "Do not first look for the best part in the old row and then improve it. A part that is weak now can become the best one after the exchanges. And you must take at least one number, so the answer can be negative.",
  "input": "Line 1: N, the number of crates.\nLine 2: K, the largest number of times the crane can be used.\nNext N lines: one integer each, the VALUE of a crate, in the order of the row.",
  "output": "One integer, the largest possible HAUL.",
  "constraints": "1 ≤ N ≤ 300\n0 ≤ K ≤ 300\n-1000000 ≤ VALUE ≤ 1000000",
  "explain": "The row is 6, -4, 5, -9, 7, 1 and the crane can be used once.\nWithout the crane the best RUN is the last two crates with 7 + 1 = 8.\nExchange -4 and 7: the row becomes 6, 7, 5, -9, -4, 1, and the first three crates give 18.\nExchange 6 and -9: the row becomes -9, -4, 5, 6, 7, 1, and the last four crates give 5 + 6 + 7 + 1 = 19.\nNothing gives more than 19.",
  "tests": [
   {
    "input": "6\n1\n6\n-4\n5\n-9\n7\n1",
    "output": "19"
   },
   {
    "input": "3\n2\n-4\n-2\n-7",
    "output": "-2"
   }
  ],
  "approach": [
   "Fix the places of the RUN first: a start and an end. There are only about N²/2 choices.",
   "For a fixed RUN an exchange helps only if it brings a crate from outside in, and a worse crate from inside out.",
   "So put the inside values in order from small to large, and the outside values from large to small. Exchange the first with the first, the second with the second, and so on, while the outside value is larger and at most K times.",
   "When the end moves one place to the right, one value goes from the outside list to the inside list. Both lists can be kept in order all the time, so there is no need to sort again.",
   "Print the best sum over all starts and ends."
  ],
  "complexity": "O(N³) time in the worst case with a small constant, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import insort, bisect_left\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + n]\n    order = sorted(a)\n    best = max(a)\n    for i in range(n):\n        inside = []\n        outside = order[:]\n        total = 0\n        for j in range(i, n):\n            v = a[j]\n            insort(inside, v)\n            del outside[bisect_left(outside, v)]\n            total += v\n            s = total\n            left = k\n            for small, large in zip(inside, reversed(outside)):\n                if left == 0 or large <= small:\n                    break\n                s += large - small\n                left -= 1\n            if s > best:\n                best = s\n    print(best)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), k = in.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = in.nextInt();\n        int[] order = a.clone();\n        Arrays.sort(order);\n        long best = Long.MIN_VALUE;\n        for (int i = 0; i < n; i++) {\n            int[] inside = new int[n], outside = order.clone();\n            int size = 0, rest = n;\n            long total = 0;\n            for (int j = i; j < n; j++) {\n                int v = a[j];\n                total += v;\n                int p = size++;\n                while (p > 0 && inside[p - 1] > v) {\n                    inside[p] = inside[p - 1];\n                    p--;\n                }\n                inside[p] = v;\n                int q = 0;\n                while (outside[q] != v) q++;\n                rest--;\n                for (; q < rest; q++) outside[q] = outside[q + 1];\n                long s = total;\n                for (int t = 0; t < k && t < size && t < rest; t++) {\n                    int gain = outside[rest - 1 - t] - inside[t];\n                    if (gain <= 0) break;\n                    s += gain;\n                }\n                best = Math.max(best, s);\n            }\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-vaccine-van",
  "title": "The vaccine van",
  "slot": "hard",
  "topic": "Shortest path with a budget",
  "statement": "A hospital in Palakkad must send a box of vaccine to a small health centre in the hills. There are N towns, numbered from 1 to N. The hospital is in town 1 and the health centre is in town N. Between the towns there are M roads. Each road joins two different towns and can be used in both directions.\n\nThe box is packed in ice, and ice does not wait. For every road the driver Irfan knows the TIME in minutes, which is the same in both directions. The van does not stop in the towns, so the time of a trip is the sum of the TIME of all roads it uses.\n\nEvery road also has a TOLL in rupees, and on some roads the TOLL is 0. The TOLL must be paid each time the van enters the road, again the same in both directions. The accounts office has given Irfan B rupees for the trip and not one rupee more. He may spend all of it. The fuel is already in the tank and costs him nothing.\n\nA trip is a way from town 1 to town N along the roads. A trip is ALLOWED if the sum of the TOLLS it pays is not more than B. An ALLOWED trip is called FRESH if no other ALLOWED trip takes less time. There can be several FRESH trips, and they do not always cost the same. The accounts office wants its money back, so Irfan takes a FRESH trip with the smallest sum of TOLLS.\n\nFind the time and the sum of TOLLS of the trip that Irfan takes. If no trip is ALLOWED, print -1.",
  "plain": "Towns are joined by two-way roads, and each road has a time and a price. Go from town 1 to town N and pay at most B in total. Among such trips take the least total time. If several trips have this same least time, take the cheapest of them. Print its time and its price, or -1 if you cannot arrive with B rupees.",
  "note": "The quickest way to a town in the middle is not always the right one. It may have used so much money that the rest of the trip cannot be paid.",
  "input": "Line 1: N, the number of towns.\nLine 2: M, the number of roads.\nLine 3: B, the money for the trip.\nNext M lines: four integers U, V, TIME and TOLL for a road that joins the towns U and V. Two towns can be joined by more than one road.",
  "output": "One line with two integers, the time and the sum of TOLLS, or only -1 if no trip is ALLOWED.",
  "constraints": "2 ≤ N ≤ 300, 1 ≤ M ≤ 1000, 0 ≤ B ≤ 500\n1 ≤ TIME ≤ 1000000, 0 ≤ TOLL ≤ 500",
  "explain": "There are 4 towns and B is 9.\nThe trip 1, 2, 4 takes only 4 minutes, but its TOLLS are 5 + 5 = 10. This is more than 9, so it is not ALLOWED.\nThe road from 1 straight to 4 takes 6 minutes and costs 7. The trip 1, 3, 4 also takes 3 + 3 = 6 minutes and costs 2 + 3 = 5.\nThe trips 1, 2, 3, 4 and 1, 3, 2, 4 take 6 minutes too, and they cost 9 and 8.\nNo ALLOWED trip is quicker than 6 minutes, so all four are FRESH. The cheapest one costs 5, and the answer is 6 5.",
  "tests": [
   {
    "input": "4\n6\n9\n1 2 2 5\n2 4 2 5\n1 3 3 2\n3 4 3 3\n1 4 6 7\n2 3 1 1",
    "output": "6 5"
   },
   {
    "input": "3\n2\n4\n1 2 1 3\n2 3 1 2",
    "output": "-1"
   }
  ],
  "approach": [
   "Only the place is not enough to describe the van. Describe it by (town, money already paid). There are at most N × (B + 1) such states.",
   "Keep the states in a heap, ordered by time first and then by money. Always take out the smallest one.",
   "When a town is taken out again with the same or more money than before, throw this state away: it is later and not cheaper, so it can never be better.",
   "From a state go over every road of the town, if the money still fits into B.",
   "The first time town N comes out of the heap, its time and money are the answer. If the heap gets empty before that, print -1."
  ],
  "complexity": "O(M · B · log(M · B)) time, O(M · B) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m, b = data[0], data[1], data[2]\n    roads = [[] for _ in range(n + 1)]\n    p = 3\n    for _ in range(m):\n        u, v, t, c = data[p:p + 4]\n        p += 4\n        roads[u].append((v, t, c))\n        roads[v].append((u, t, c))\n    paid = [b + 1] * (n + 1)       # least money with which a town came out\n    best = [[None] * (b + 1) for _ in range(n + 1)]\n    heap = [(0, 0, 1)]\n    while heap:\n        time, money, u = heappop(heap)\n        if money >= paid[u]:\n            continue\n        if u == n:\n            print(time, money)\n            return\n        paid[u] = money\n        for v, t, c in roads[u]:\n            c += money\n            if c < paid[v]:\n                t += time\n                old = best[v][c]\n                if old is None or t < old:\n                    best[v][c] = t\n                    heappush(heap, (t, c, v))\n    print(-1)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), m = in.nextInt(), b = in.nextInt();\n        List<List<int[]>> roads = new ArrayList<>();\n        for (int i = 0; i <= n; i++) roads.add(new ArrayList<>());\n        for (int i = 0; i < m; i++) {\n            int u = in.nextInt(), v = in.nextInt(), t = in.nextInt(), c = in.nextInt();\n            roads.get(u).add(new int[]{v, t, c});\n            roads.get(v).add(new int[]{u, t, c});\n        }\n        int[] paid = new int[n + 1];\n        Arrays.fill(paid, b + 1);\n        long[][] best = new long[n + 1][b + 1];\n        for (long[] row : best) Arrays.fill(row, Long.MAX_VALUE);\n        PriorityQueue<long[]> heap = new PriorityQueue<>(\n            (x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));\n        heap.add(new long[]{0, 0, 1});\n        while (!heap.isEmpty()) {\n            long[] s = heap.poll();\n            int money = (int) s[1], u = (int) s[2];\n            if (money >= paid[u]) continue;\n            if (u == n) {\n                System.out.println(s[0] + \" \" + money);\n                return;\n            }\n            paid[u] = money;\n            for (int[] e : roads.get(u)) {\n                int c = money + e[2];\n                long t = s[0] + e[1];\n                if (c < paid[e[0]] && t < best[e[0]][c]) {\n                    best[e[0]][c] = t;\n                    heap.add(new long[]{t, c, e[0]});\n                }\n            }\n        }\n        System.out.println(-1);\n    }\n}"
  }
 },
 {
  "slug": "the-register-of-lost-letters",
  "title": "The register of lost letters",
  "slot": "hard",
  "topic": "Topological order, smallest first",
  "statement": "A library in Dharwad has found an old register with N words, one word on each line. The writer used the same small letters a to z that we use today. But the words look mixed up, and the visitors laugh at the poor man. Mridula does not laugh. She thinks that he had his own alphabet, in which the letters stood in another order.\n\nAn ORDER is a row of letters. It has every letter that is somewhere in the register, each of them exactly once, and no other letters. Some letters that we know may be missing in the register, and then they are missing in the ORDER too.\n\nTake two different words and an ORDER. Read both words from the left and find the first place where they have different letters. The word whose letter stands earlier in the ORDER is the EARLIER word. If one word ends before any different letter is found, then the shorter word is the EARLIER word.\n\nAn ORDER is called FAITHFUL if for every two words on neighbouring lines of the register one of these is true: the two words are equal, or the word on the upper line is the EARLIER word. The register is very dusty and some lines are written in red ink, but the colour has no meaning.\n\nSometimes many ORDERS are FAITHFUL. Then Mridula takes the one that would come first in our own dictionary, which uses the usual a to z. Sometimes no ORDER is FAITHFUL, and then the writer simply made a mistake. Find the ORDER that Mridula takes, or print IMPOSSIBLE if no ORDER is FAITHFUL.",
  "plain": "The words are sorted, but by an unknown alphabet. Find this alphabet, using only the letters that appear in the words. If several alphabets fit, print the one that is first in our normal a to z order. If none fits, print IMPOSSIBLE.",
  "note": "Two neighbour words give only one fact, from the first place where they differ. All later letters say nothing. And a longer word that stands directly above its own beginning makes everything impossible.",
  "input": "Line 1: N, the number of words.\nNext N lines: one word each, small letters a to z only, from the top line to the bottom line.",
  "output": "One line: the letters of the ORDER written together without spaces, or the word IMPOSSIBLE.",
  "constraints": "1 ≤ N ≤ 10000\n1 ≤ length of a word ≤ 20",
  "explain": "The words are cb, cbd, ab and ad. The letters in use are a, b, c and d.\ncb and cbd: the first word ends, and it is the shorter one, so this is fine for every ORDER.\ncbd and ab: the first place is different, so c must stand before a.\nab and ad: the second place is different, so b must stand before d.\nOf all rows with c before a and b before d, the first one in our dictionary is bcad.",
  "tests": [
   {
    "input": "4\ncb\ncbd\nab\nad",
    "output": "bcad"
   },
   {
    "input": "2\nrama\nram",
    "output": "IMPOSSIBLE"
   }
  ],
  "approach": [
   "Look at each pair of neighbour words. Find the first place with different letters x and y, and write down the fact: x stands before y.",
   "If there is no such place and the upper word is longer, the answer is IMPOSSIBLE.",
   "For every letter count how many different letters must stand before it.",
   "Now build the row. In each step take the smallest letter in a to z order that is not used yet and has count 0. Write it down and lower the counts of the letters that must come after it.",
   "If letters are left but none of them has count 0, the facts run in a circle, so print IMPOSSIBLE."
  ],
  "complexity": "O(total number of letters) time, O(1) extra space for the 26 letters",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    words = sys.stdin.read().split()[1:]\n    letters = sorted(set(''.join(words)))\n    after = {c: set() for c in letters}\n    before = {c: 0 for c in letters}\n    for a, b in zip(words, words[1:]):\n        for x, y in zip(a, b):\n            if x != y:\n                if y not in after[x]:\n                    after[x].add(y)\n                    before[y] += 1\n                break\n        else:\n            if len(a) > len(b):\n                print('IMPOSSIBLE')\n                return\n    row = []\n    while letters:\n        for c in letters:\n            if before[c] == 0:\n                break\n        else:\n            print('IMPOSSIBLE')\n            return\n        letters.remove(c)\n        row.append(c)\n        for y in after[c]:\n            before[y] -= 1\n    print(''.join(row))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        boolean[] used = new boolean[26];\n        boolean[][] after = new boolean[26][26];\n        String up = \"\";\n        boolean ok = true;\n        for (int i = 0; i < n; i++) {\n            String w = in.readLine().trim();\n            for (char c : w.toCharArray()) used[c - 'a'] = true;\n            int p = 0;\n            while (p < up.length() && p < w.length() && up.charAt(p) == w.charAt(p)) p++;\n            if (p < up.length()) {\n                if (p == w.length()) ok = false;\n                else after[up.charAt(p) - 'a'][w.charAt(p) - 'a'] = true;\n            }\n            up = w;\n        }\n        int total = 0;\n        for (boolean u : used) if (u) total++;\n        StringBuilder row = new StringBuilder();\n        while (ok && row.length() < total) {\n            int pick = -1;\n            for (int c = 0; c < 26 && pick < 0; c++) {\n                if (!used[c]) continue;\n                boolean free = true;\n                for (int b = 0; b < 26; b++) if (used[b] && after[b][c]) free = false;\n                if (free) pick = c;\n            }\n            if (pick < 0) ok = false;\n            else {\n                used[pick] = false;\n                row.append((char) ('a' + pick));\n            }\n        }\n        System.out.println(ok ? row.toString() : \"IMPOSSIBLE\");\n    }\n}"
  }
 },
 {
  "slug": "chains-of-the-weather-office",
  "title": "Chains of the weather office",
  "slot": "hard",
  "topic": "Prefix sums on a tree",
  "statement": "The weather office has N stations, numbered from 1 to N. Station 1 is the main station in Bikaner. Every other station has exactly one HEAD, which is another station, and it sends its report only to its HEAD. If you go from any station to its HEAD, then to the HEAD of that one, and so on, you always reach station 1 in the end. One station can be the HEAD of many stations or of none.\n\nEvery morning each station measures how much the temperature has changed since yesterday. This number is called the CHANGE of the station. It is above 0 on a warmer day, below 0 on a colder day, and it can also be 0.\n\nVasudha studies how the weather moves through the office. She starts at any station she likes. From there she may step to a station whose HEAD is the station where she stands now, and from there again in the same way. She can stop at any time. The stations she has visited, from the first to the last, form a CHAIN. A CHAIN with only one station is also fine, and a CHAIN does not have to start at station 1. She never steps up to a HEAD, and she never steps sideways. The rain gauges of the stations are of three different makes, which does not matter today.\n\nThe DRIFT of a CHAIN is the sum of the CHANGES of all stations in it. A CHAIN is called PERFECT if its DRIFT is exactly S. Two CHAINS are different if they start at different stations or end at different stations. Find the number of PERFECT CHAINS.",
  "plain": "You have a tree with a number on every place. Place 1 is the top. Take any way that only goes down, from any place to any place below it, or just one single place. Count the ways whose numbers add up to exactly S.",
  "note": "Numbers can be 0 or negative. So you may not stop going down when the sum reaches S or becomes larger than S. A longer way can come back to S again.",
  "input": "Line 1: N, the number of stations.\nLine 2: S.\nNext N lines: one integer each, the CHANGE of station 1, station 2, and so on up to station N.\nNext N - 1 lines: one integer each, the HEAD of station 2, the HEAD of station 3, and so on up to station N.",
  "output": "One integer, the number of PERFECT CHAINS.",
  "constraints": "1 ≤ N ≤ 100000\n-1000000000 ≤ S ≤ 1000000000\n-1000000000 ≤ CHANGE ≤ 1000000000",
  "explain": "S is 3. Station 1 is the HEAD of 2 and 5, station 2 is the HEAD of 3 and 4, and station 3 is the HEAD of 6.\nThe CHANGES of stations 1 to 6 are 3, -1, 1, 4, 0, 3.\nStation 1 alone has DRIFT 3, and so has station 6 alone.\nThe CHAIN 1, 5 has 3 + 0 = 3. The CHAIN 1, 2, 3 has 3 - 1 + 1 = 3. The CHAIN 2, 4 has -1 + 4 = 3. The CHAIN 2, 3, 6 has -1 + 1 + 3 = 3.\nThese are all, so the answer is 6.",
  "tests": [
   {
    "input": "6\n3\n3\n-1\n1\n4\n0\n3\n1\n2\n2\n1\n3",
    "output": "6"
   },
   {
    "input": "3\n5\n2\n2\n2\n1\n1",
    "output": "0"
   }
  ],
  "approach": [
   "For each station let T be the sum of all CHANGES from station 1 down to this station.",
   "A CHAIN from station A down to station B has the DRIFT T(B) - T(HEAD of A). For A = 1 the second part is 0.",
   "So for each station B count the stations above it, and the 0 at the very top, whose T is equal to T(B) - S.",
   "Walk through the tree and keep a table: how often does each value of T appear on the way from the top to the station where we are now. Add a value when you go in, and take it out when you leave the station.",
   "Walk with your own list of open stations and not with a function that calls itself, because the tree can be 100000 stations deep."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, s = data[0], data[1]\n    change = [0] + data[2:2 + n]\n    under = [[] for _ in range(n + 1)]\n    for i, h in enumerate(data[2 + n:2 * n + 1], 2):\n        under[h].append(i)\n    total = [0] * (n + 1)\n    seen = {0: 1}\n    total[1] = change[1]\n    answer = 0\n    todo = [1]\n    while todo:\n        u = todo.pop()\n        if u < 0:                      # leave station -u\n            seen[total[-u]] -= 1\n            continue\n        t = total[u]\n        answer += seen.get(t - s, 0)\n        seen[t] = seen.get(t, 0) + 1\n        todo.append(-u)\n        for v in under[u]:\n            total[v] = t + change[v]\n            todo.append(v)\n    print(answer)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long s = next();\n        long[] total = new long[n + 1];\n        for (int i = 1; i <= n; i++) total[i] = next();\n        int[] first = new int[n + 1], nxt = new int[n + 1];\n        for (int i = 2; i <= n; i++) {\n            int h = next();\n            nxt[i] = first[h];\n            first[h] = i;\n        }\n        Map<Long, Integer> seen = new HashMap<>();\n        seen.put(0L, 1);\n        long answer = 0;\n        int[] todo = new int[2 * n + 2];\n        int size = 0;\n        todo[size++] = 1;\n        while (size > 0) {\n            int u = todo[--size];\n            if (u < 0) {\n                seen.merge(total[-u], -1, Integer::sum);\n                continue;\n            }\n            answer += seen.getOrDefault(total[u] - s, 0);\n            seen.merge(total[u], 1, Integer::sum);\n            todo[size++] = -u;\n            for (int v = first[u]; v != 0; v = nxt[v]) {\n                total[v] += total[u];\n                todo[size++] = v;\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "the-longest-equal-piece",
  "title": "The longest equal piece",
  "slot": "hard",
  "topic": "Counting by multiples, exact divisor",
  "statement": "A sports club in Karimnagar has N old wooden poles in its shed. The length of every pole is a whole number of centimetres. Two poles can have the same length, but they are still two different poles.\n\nThe coach Kishore wants to make small sticks for a children’s game. First he chooses a BUNDLE. A BUNDLE is one or more of the poles from the shed. It does not matter in which order he takes them out. Two BUNDLES are different if there is at least one pole that is in one of them and not in the other. The poles are painted in different colours, but the saw does not care about that.\n\nThen he saws every pole of the BUNDLE into sticks. There are two rules. All sticks that come from the BUNDLE must have the same length, and this length must be a whole number of centimetres. And no wood may be left over, so every pole of the BUNDLE must be used up completely. A pole that already has the right length is not sawn at all, and it counts as one stick.\n\nFor most BUNDLES more than one stick length follows these rules. The REACH of a BUNDLE is the longest stick length that follows them. For example, a BUNDLE with only one pole has a REACH equal to the length of this pole.\n\nThe rules of the game say that a stick must be exactly G centimetres long. So a BUNDLE is called FAIR if its REACH is exactly G. It is not enough that sticks of G centimetres are possible. Find the number of FAIR BUNDLES. This number can be huge, so print the remainder when it is divided by 1000000007.",
  "plain": "You have N numbers. Choose one or more of them. For each choice look at the largest whole number that divides all the chosen numbers. Count the choices where this number is exactly G. Equal numbers at different places count as different. Print the count modulo 1000000007.",
  "note": "If G divides every chosen number, the choice can still be wrong. The poles 4 and 8 can be cut into sticks of 2, but their REACH is 4 and not 2.",
  "input": "Line 1: N, the number of poles.\nLine 2: G.\nNext N lines: one integer each, the length of a pole.",
  "output": "One integer, the number of FAIR BUNDLES modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ G ≤ 300000, 1 ≤ length of a pole ≤ 300000",
  "explain": "G is 2. The poles have the lengths 4, 6, 8, 6 and 3.\nThe pole with 3 can never be used, because 3 cannot be cut into sticks of 2.\nWith 4 and 6 the REACH is 2, and with 6 and 8 too. With 4 and 8 the REACH is 4. With the two poles of 6 it is 6.\nA FAIR BUNDLE needs at least one pole of 6, and at least one of 4 and 8. The poles of 6 can be chosen in 3 ways, and 4 and 8 also in 3 ways.\nSo there are 3 × 3 = 9 FAIR BUNDLES.",
  "tests": [
   {
    "input": "5\n2\n4\n6\n8\n6\n3",
    "output": "9"
   },
   {
    "input": "3\n5\n10\n20\n30",
    "output": "0"
   }
  ],
  "approach": [
   "For a number D, let C(D) be how many poles have a length that D divides. From these poles we can make 2^C(D) - 1 choices, and in each of them D divides everything.",
   "But the largest common divisor can then be D, 2D, 3D and so on. So exact(D) = 2^C(D) - 1 - exact(2D) - exact(3D) - ...",
   "Start with the largest multiple of G and go down to G. Then all larger values are already known.",
   "Only the multiples of G are needed. Going over all multiples of all these numbers is quick, because the steps get longer and longer.",
   "Take the remainder after every step and print exact(G)."
  ],
  "complexity": "O(N + V log V) time, O(N + V) space, V = largest length",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, g = data[0], data[1]\n    mod = 10 ** 9 + 7\n    # divide everything by g, then the exact value must be 1\n    a = [x // g for x in data[2:2 + n] if x % g == 0]\n    if not a:\n        print(0)\n        return\n    top = max(a)\n    count = [0] * (top + 1)\n    for x in a:\n        count[x] += 1\n    power = [1] * (n + 1)\n    for i in range(1, n + 1):\n        power[i] = power[i - 1] * 2 % mod\n    exact = [0] * (top + 1)\n    for d in range(top, 0, -1):\n        c = sum(count[d::d])\n        if c:\n            exact[d] = (power[c] - 1 - sum(exact[2 * d::d])) % mod\n    print(exact[1])\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), g = next(), top = 300000;\n        long mod = 1000000007L;\n        int[] count = new int[top + 1];\n        for (int i = 0; i < n; i++) count[next()]++;\n        long[] power = new long[n + 1];\n        power[0] = 1;\n        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 2 % mod;\n        long[] exact = new long[top + 1];\n        for (int d = top / g * g; d >= g; d -= g) {\n            int c = 0;\n            long s = 0;\n            for (int m = d; m <= top; m += d) {\n                c += count[m];\n                s += exact[m];\n            }\n            exact[d] = ((power[c] - 1 - s) % mod + mod) % mod;\n        }\n        System.out.println(exact[g]);\n    }\n}"
  }
 },
 {
  "slug": "keys-on-one-ring",
  "title": "Keys on one ring",
  "slot": "hard",
  "topic": "Longest chain through prime factors",
  "statement": "A big hotel in Ajmer has a wooden board with N hooks in one line. On every hook hangs one key, and a number is cut into every key. The numbers are not room numbers. An old locksmith made them long ago, and two keys can have the same number.\n\nTwo keys are called FRIENDS if there is a whole number larger than 1 that divides both of their numbers. For example, 10 and 15 are FRIENDS because of 5, but 8 and 9 are not FRIENDS. Two keys with the same number are FRIENDS too, unless that number is 1, because no number larger than 1 divides 1.\n\nThe night manager Gauri has to put some of the keys on a long metal ring. She walks along the board once, from the first hook to the last, and she never walks back. At each hook she either takes the key or leaves it there. A key that she takes goes onto the ring behind the key she took before it. The keys she leaves on the board do not matter at all, and there can be many of them between two keys that she takes.\n\nThe ring makes a terrible noise if two keys that are next to each other on it do not fit together. So the ring is called SILENT if every key on it, except the first one, is a FRIEND of the key that was put on just before it. Keys that are not next to each other on the ring do not have to be FRIENDS. The ring is open, so the last key does not touch the first key. A ring with only one key is always SILENT, whatever its number is.\n\nFind the largest number of keys that a SILENT ring can have.",
  "plain": "You have a row of N numbers. Choose some of them and keep their order. Every chosen number and the chosen number just before it must have a common divisor larger than 1. Print how many numbers you can choose at most.",
  "note": "Not all chosen numbers need the same common divisor. In 6, 10, 15 the pairs use 2 and then 5, and there is no single number above 1 that divides all three.",
  "input": "Line 1: N, the number of keys.\nNext N lines: one integer each, the number on a key, from the first hook to the last.",
  "output": "One integer, the largest number of keys on a SILENT ring.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ number on a key ≤ 1000000",
  "explain": "The keys are 6, 10, 7, 15, 1 and 9.\nTake 6, 10, 15 and 9. 6 and 10 are both divided by 2, 10 and 15 by 5, and 15 and 9 by 3. The ring is SILENT with 4 keys.\nThe key 7 has no FRIEND here, and the key 1 can never have one. So 5 keys are not possible.\nThe answer is 4.",
  "tests": [
   {
    "input": "6\n6\n10\n7\n15\n1\n9",
    "output": "4"
   },
   {
    "input": "3\n1\n1\n1",
    "output": "1"
   }
  ],
  "approach": [
   "Two numbers have a common divisor above 1 exactly when some prime number divides both.",
   "For each prime P keep best[P]: the largest ring so far whose last key is divided by P.",
   "For a new key with the primes P1, P2 and so on, the longest ring that ends with it has 1 + the largest of best[P1], best[P2], ... keys. Then store this length for all of its primes.",
   "A key with the number 1 has no primes, so its ring has only 1 key.",
   "To find the primes quickly, prepare once a table with the smallest prime that divides each number up to 1000000. Then divide again and again by the prime from the table."
  ],
  "complexity": "O(V log log V + N log V) time, O(V) space, V = largest number",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    a = data[1:data[0] + 1]\n    top = max(a)\n    small = list(range(top + 1))        # smallest prime that divides x\n    root = int(top ** 0.5) + 1\n    for i in range(root, 1, -1):\n        if i * i <= top and all(i % j for j in range(2, int(i ** 0.5) + 1)):\n            small[i * i::i] = [i] * len(range(i * i, top + 1, i))\n    best = [0] * (top + 1)\n    answer = 1\n    for x in a:\n        primes = []\n        while x > 1:\n            q = small[x]\n            primes.append(q)\n            while x % q == 0:\n                x //= q\n        if primes:\n            length = 1 + max([best[q] for q in primes])\n            for q in primes:\n                best[q] = length\n            if length > answer:\n                answer = length\n    print(answer)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), top = 1000000;\n        int[] small = new int[top + 1];\n        for (int i = 2; i <= top; i++) {\n            if (small[i] != 0) continue;\n            for (int j = i; j <= top; j += i) if (small[j] == 0) small[j] = i;\n        }\n        int[] best = new int[top + 1];\n        int answer = 1;\n        for (int i = 0; i < n; i++) {\n            int x = next(), length = 0;\n            for (int y = x; y > 1; y /= small[y]) length = Math.max(length, best[small[y]]);\n            length++;\n            for (int y = x; y > 1; y /= small[y]) best[small[y]] = length;\n            answer = Math.max(answer, length);\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "shots-from-the-helicopter",
  "title": "Shots from the helicopter",
  "slot": "hard",
  "topic": "BFS and visiting order with bitmask DP",
  "statement": "A film crew works in the hills near Siliguri. On the map there are N villages, numbered from 1 to N, and M footpaths. Each footpath joins two different villages and can be walked in both directions. The director has marked K of the villages, because she wants one shot in each of them. The other villages are not marked, but the crew may walk through them.\n\nA helicopter brings the crew in the morning. It can put them down in any village, marked or not, and flying costs nothing. After that the crew has only its feet. In the evening the helicopter picks them up from the village where they are at that moment, and this can also be any village. It flies only these two times.\n\nSohail carries the camera, and he counts the STAGES. One STAGE is one walk along one footpath, from one end to the other. All footpaths count the same, even if one is steep and another one is flat. If the crew walks along the same footpath again, in the same or in the other direction, it is a new STAGE. The crew may also come to the same village many times.\n\nA shot in a marked village can be taken as soon as the crew is there. The village where the helicopter puts them down counts as visited too. The shots can be taken in any order, because the film is cut later in the studio.\n\nA TOUR is a choice of the first village and of all the walks after it, so that every marked village is visited at least once. Find the smallest number of STAGES in a TOUR. If no TOUR exists, print -1.",
  "plain": "You have places and two-way paths, and K places are marked. Start in any place you like and walk until you have been in every marked place. You can stop anywhere. Each use of a path costs 1. Print the smallest cost, or -1 if the marked places cannot all be reached in one walk.",
  "note": "You do not have to start in village 1, and you do not have to come back at the end. Also, always going to the nearest marked village next can give a longer walk than needed.",
  "input": "Line 1: N, the number of villages.\nLine 2: M, the number of footpaths.\nLine 3: K, the number of marked villages.\nNext K lines: one integer each, the number of a marked village. All K numbers are different.\nNext M lines: two integers U and V, the villages joined by a footpath. The same two villages can be joined by more than one footpath.",
  "output": "One integer, the smallest number of STAGES in a TOUR, or -1.",
  "constraints": "1 ≤ N ≤ 10000, 0 ≤ M ≤ 20000\n1 ≤ K ≤ 12, K ≤ N",
  "explain": "The marked villages are 2, 5 and 6. The footpaths are 1-2, 2-3, 3-4, 4-5 and 3-6.\nStart in village 2 and walk 2, 3, 6, 3, 4, 5. All marked villages are visited, and these are 5 STAGES.\nFrom 2 first to 5 and then to 6 would be 3 + 3 = 6 STAGES. A start in village 1 only adds one more.\nNo TOUR has fewer than 5 STAGES.",
  "tests": [
   {
    "input": "6\n5\n3\n2\n5\n6\n1 2\n2 3\n3 4\n4 5\n3 6",
    "output": "5"
   },
   {
    "input": "4\n2\n2\n1\n4\n1 2\n3 4",
    "output": "-1"
   }
  ],
  "approach": [
   "A best walk starts in a marked village and ends in a marked village. Everything before the first and after the last one is useless.",
   "Between two marked villages the crew takes a shortest way. So start one search from each marked village, step by step in rings, and note the distance to all other marked villages.",
   "Now only the order of the K villages is left. Let best[done][last] be the fewest STAGES when the set of villages in done is visited and the crew stands in last.",
   "To go on, add each village that is not in done, and add its distance from last. There are only 4096 sets for 12 villages.",
   "Print the smallest best value for the full set. If some marked village cannot be reached from another one, print -1."
  ],
  "complexity": "O(K · (N + M) + 2^K · K²) time, O(N + M + 2^K · K) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k = data[0], data[1], data[2]\n    marked = data[3:3 + k]\n    near = [[] for _ in range(n + 1)]\n    p = 3 + k\n    for _ in range(m):\n        u, v = data[p], data[p + 1]\n        p += 2\n        near[u].append(v)\n        near[v].append(u)\n    far = []\n    for s in marked:\n        dist = [-1] * (n + 1)\n        dist[s] = 0\n        order = [s]\n        for u in order:\n            d = dist[u] + 1\n            for v in near[u]:\n                if dist[v] < 0:\n                    dist[v] = d\n                    order.append(v)\n        row = [dist[t] for t in marked]\n        if min(row) < 0:\n            print(-1)\n            return\n        far.append(row)\n    none = 10 ** 9\n    full = (1 << k) - 1\n    best = [[none] * k for _ in range(full + 1)]\n    for i in range(k):\n        best[1 << i][i] = 0\n    for done in range(1, full):\n        for last in range(k):\n            c = best[done][last]\n            if c == none:\n                continue\n            row = far[last]\n            for t in range(k):\n                if not done >> t & 1:\n                    new = done | 1 << t\n                    if c + row[t] < best[new][t]:\n                        best[new][t] = c + row[t]\n    print(min(best[full]))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), k = next();\n        int[] marked = new int[k];\n        for (int i = 0; i < k; i++) marked[i] = next();\n        List<List<Integer>> near = new ArrayList<>();\n        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());\n        for (int i = 0; i < m; i++) {\n            int u = next(), v = next();\n            near.get(u).add(v);\n            near.get(v).add(u);\n        }\n        int[][] far = new int[k][k];\n        for (int i = 0; i < k; i++) {\n            int[] dist = new int[n + 1];\n            Arrays.fill(dist, -1);\n            ArrayDeque<Integer> queue = new ArrayDeque<>();\n            dist[marked[i]] = 0;\n            queue.add(marked[i]);\n            while (!queue.isEmpty()) {\n                int u = queue.poll();\n                for (int v : near.get(u)) {\n                    if (dist[v] < 0) {\n                        dist[v] = dist[u] + 1;\n                        queue.add(v);\n                    }\n                }\n            }\n            for (int j = 0; j < k; j++) {\n                far[i][j] = dist[marked[j]];\n                if (far[i][j] < 0) {\n                    System.out.println(-1);\n                    return;\n                }\n            }\n        }\n        int full = (1 << k) - 1, none = 1000000000;\n        int[][] best = new int[full + 1][k];\n        for (int[] row : best) Arrays.fill(row, none);\n        for (int i = 0; i < k; i++) best[1 << i][i] = 0;\n        for (int done = 1; done < full; done++)\n            for (int last = 0; last < k; last++) {\n                if (best[done][last] == none) continue;\n                for (int t = 0; t < k; t++) {\n                    if ((done >> t & 1) == 1) continue;\n                    int to = done | 1 << t;\n                    best[to][t] = Math.min(best[to][t], best[done][last] + far[last][t]);\n                }\n            }\n        int answer = none;\n        for (int v : best[full]) answer = Math.min(answer, v);\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "two-lighthouse-tapes",
  "title": "Two lighthouse tapes",
  "slot": "hard",
  "topic": "LCS with a third state for changes",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "Two lighthouses near the port of Kakinada listen to the same ship at night. Every sound is written down as one small letter from a to z on a paper tape. In the morning the harbour office has two tapes, the NORTH tape and the SOUTH tape. They should tell the same story, but the wind was strong, so both tapes have extra letters and wrong letters. The tapes can also have different lengths.\n\nHamid must compare them. A TRACE of a tape is what remains when some letters of the tape are removed and the others stay in their order without any change. He may remove no letter, some letters or all letters. For example, the word son is a TRACE of season, but the word nose is not.\n\nBefore he looks for TRACES, Hamid may repair the NORTH tape. In one repair he takes one letter of the NORTH tape and replaces it by any other small letter he likes. The letter stays at the same place, so the length of the tape does not change. He may do at most K repairs, and he may also do fewer or none. The SOUTH tape hangs behind glass, and nobody can repair it. The two tapes are of different makes, but the letters on both are easy to read.\n\nA word is called a COMMON TRACE if it is a TRACE of the NORTH tape after all repairs, and also a TRACE of the SOUTH tape. The PROOF of the night is the number of letters in the longest COMMON TRACE. If only the empty word is common, the PROOF is 0. Hamid chooses the repairs. Find the largest possible PROOF.",
  "plain": "You have two words. You may change at most K letters of the first word into any letters. Then delete letters from both words until the same word is left in both. The order of the letters may not change. Make this common word as long as possible and print its length.",
  "note": "The answer is not always the common length without repairs plus K. A repair can only help if there is a free letter at a fitting place in both tapes.",
  "input": "Line 1: the NORTH tape, a word of small letters.\nLine 2: the SOUTH tape, a word of small letters.\nLine 3: K, the largest number of repairs.",
  "output": "One integer, the largest possible PROOF.",
  "constraints": "1 ≤ length of each tape ≤ 200\n0 ≤ K ≤ 20",
  "explain": "The NORTH tape is stone, the SOUTH tape is shore, and one repair is allowed.\nWithout a repair the longest COMMON TRACE is soe, with 3 letters.\nRepair n to r: the NORTH tape is now store. Then sore is a TRACE of store and of shore, and it has 4 letters.\nFor 5 letters both tapes would have to be equal, and this needs two repairs. So the answer is 4.",
  "tests": [
   {
    "input": "stone\nshore\n1",
    "output": "4"
   },
   {
    "input": "rain\nrain\n3",
    "output": "4"
   }
  ],
  "approach": [
   "Compare the beginnings of the two tapes. Let best[c][i][j] be the longest COMMON TRACE of the first i letters of NORTH and the first j letters of SOUTH with at most c repairs.",
   "One choice is to remove the last letter of one beginning: best[c][i-1][j] or best[c][i][j-1].",
   "If the two last letters are equal, they can be used together: best[c][i-1][j-1] + 1.",
   "If they are different and c is at least 1, repair the NORTH letter and use both: best[c-1][i-1][j-1] + 1.",
   "Take the largest of these values. The answer is best[K] for the two full tapes."
  ],
  "complexity": "O(A · B · K) time, O(B · K) space, A and B = lengths of the tapes",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    a, b, k = sys.stdin.read().split()\n    k = int(k)\n    m = len(b)\n    # best[c][j] for the letters of a used so far\n    best = [[0] * (m + 1) for _ in range(k + 1)]\n    for x in a:\n        old_less = None                # old row for one repair less\n        for c in range(k + 1):\n            old = best[c]\n            row = [0]\n            v = 0\n            for j in range(m):\n                if old[j + 1] > v:\n                    v = old[j + 1]\n                if b[j] == x:\n                    w = old[j] + 1\n                elif c:\n                    w = old_less[j] + 1\n                else:\n                    w = 0\n                if w > v:\n                    v = w\n                row.append(v)\n            best[c] = row\n            old_less = old\n    print(best[k][m])\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        String a = in.next(), b = in.next();\n        int k = in.nextInt(), n = a.length(), m = b.length();\n        int[][][] best = new int[n + 1][m + 1][k + 1];\n        for (int i = 1; i <= n; i++)\n            for (int j = 1; j <= m; j++)\n                for (int c = 0; c <= k; c++) {\n                    int v = Math.max(best[i - 1][j][c], best[i][j - 1][c]);\n                    if (a.charAt(i - 1) == b.charAt(j - 1)) v = Math.max(v, best[i - 1][j - 1][c] + 1);\n                    else if (c > 0) v = Math.max(v, best[i - 1][j - 1][c - 1] + 1);\n                    best[i][j][c] = v;\n                }\n        System.out.println(best[n][m][k]);\n    }\n}"
  }
 },
 {
  "slug": "painters-in-fixed-order",
  "title": "Painters in fixed order",
  "slot": "hard",
  "topic": "DP over rooms and sources",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "A hotel in Nanded has N rooms along one corridor, numbered from 1 to N. All of them get new paint. The owner has decided on one WISH for every room. The WISH is a colour, written as a whole number.\n\nS painters have come and wait in a line outside. Each painter has brought paint of one colour only. Painters are of two kinds. A PLAIN painter can paint a room only if the WISH of the room is his own colour. A MASTER painter can also paint rooms with another WISH, because he knows how to mix paint. But then he asks P rupees extra for each room whose WISH is not his own colour. For a room with his own colour he asks nothing extra. The daily pay is fixed and is not part of our problem.\n\nThe corridor is narrow, so the work has strict rules. The rooms are painted in the order 1, 2, 3 up to N. Pravin calls the painters one by one in the order of the line. A painter who is called is either sent home without work, or he paints the next rooms that are not painted yet. If he works, he paints at least 1 room and at most M rooms, one after another without leaving out a room. Then he goes home and never comes back. Only after that is the next painter called. As soon as all rooms are painted, the painters who are still waiting go home without work.\n\nA PLAN tells for each painter whether he works, and how many rooms he paints. A PLAN is GOOD if every room gets painted. The LOSS of a PLAN is the sum of all extra rupees. Find the smallest LOSS of a GOOD PLAN, or print -1 if no PLAN is GOOD.",
  "plain": "You have a row of N wanted colours and a line of S painters. Go through the painters in order. Each painter is skipped or paints the next 1 to M rooms. A painter with flag 0 may only paint rooms that want his colour. A painter with flag 1 may paint any room, but each room with another wanted colour costs P. Paint all rooms as cheaply as possible and print the cost, or -1.",
  "note": "Do not let each painter paint as many rooms as he can. A painter who stops early can leave a room for a later painter who has exactly the right colour.",
  "input": "Line 1: N, the number of rooms.\nLine 2: S, the number of painters.\nLine 3: M, the largest number of rooms for one painter.\nLine 4: P, the extra rupees for one room.\nNext N lines: one integer each, the WISH of room 1, room 2, and so on up to room N.\nNext S lines: two integers C and F for one painter, in the order of the line. C is his colour. F is 0 for a PLAIN painter and 1 for a MASTER painter.",
  "output": "One integer, the smallest LOSS, or -1.",
  "constraints": "1 ≤ N, S ≤ 1000\n1 ≤ M ≤ N, 1 ≤ P ≤ 1000000\n1 ≤ WISH, C ≤ 1000000000",
  "explain": "The WISHES are 4, 4, 7, 4, 9. A painter can paint at most 3 rooms, and P is 10.\nPainter 1 is a MASTER with colour 4. He paints rooms 1 and 2 and stops. This costs nothing extra.\nPainter 2 is PLAIN with colour 7. He paints room 3.\nPainter 3 is a MASTER with colour 4. He paints rooms 4 and 5. Room 5 wants 9, so this costs 10.\nPainter 4 is PLAIN with colour 7 and is not needed. Nobody has colour 9, so room 5 always costs 10. The answer is 10.",
  "tests": [
   {
    "input": "5\n4\n3\n10\n4\n4\n7\n4\n9\n4 1\n7 0\n4 1\n7 0",
    "output": "10"
   },
   {
    "input": "4\n2\n2\n5\n1\n1\n1\n2\n1 0\n1 0",
    "output": "-1"
   }
  ],
  "approach": [
   "Let best[i] be the least LOSS when exactly the first i rooms are painted by the painters called so far. At the start best[0] = 0 and all others are impossible.",
   "A new painter can be sent home, so every best[i] can stay as it is. Or he paints the last L rooms of the first i, with L from 1 to M. Then the value is the old best[i - L] plus his cost for these rooms.",
   "For a MASTER with the colour C, let W[i] be how many of the first i rooms want another colour. His cost is P × (W[i] - W[i - L]). So we need the smallest old best[j] - P × W[j] for the last M values of j.",
   "A list that keeps only useful values of j, in growing order of this number, gives the smallest one at once for each i.",
   "For a PLAIN painter do the same with cost 0, but empty the list at each room that wants another colour. Print best[N] after the last painter."
  ],
  "complexity": "O(N · S) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, s, m, extra = data[:4]\n    wish = data[4:4 + n]\n    none = 10 ** 15\n    best = [0] + [none] * n\n    p = 4 + n\n    for _ in range(s):\n        colour, master = data[p], data[p + 1]\n        p += 2\n        if not master and colour not in wish:\n            continue\n        new = [0]\n        line = deque()             # pairs (value, place), values grow\n        off = 0                    # extra rupees for all rooms up to here\n        for i in range(n):\n            v = best[i]\n            if v < none:\n                v -= off\n                while line and line[-1][0] >= v:\n                    line.pop()\n                line.append((v, i))\n            if wish[i] != colour:\n                if master:\n                    off += extra\n                else:\n                    line.clear()\n            if line and line[0][1] < i + 1 - m:\n                line.popleft()\n            v = best[i + 1]\n            if line and line[0][0] + off < v:\n                v = line[0][0] + off\n            new.append(v)\n        best = new\n    print(best[n] if best[n] < none else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), s = next(), m = next();\n        long extra = next(), none = 1000000000000000L;\n        int[] wish = new int[n];\n        for (int i = 0; i < n; i++) wish[i] = next();\n        long[] best = new long[n + 1];\n        Arrays.fill(best, none);\n        best[0] = 0;\n        long[] value = new long[n];\n        int[] place = new int[n];\n        for (int q = 0; q < s; q++) {\n            int colour = next();\n            boolean master = next() == 1;\n            long[] now = best.clone();\n            int from = 0, to = 0;\n            long off = 0;\n            for (int i = 0; i < n; i++) {\n                if (best[i] < none) {\n                    long v = best[i] - off;\n                    while (to > from && value[to - 1] >= v) to--;\n                    value[to] = v;\n                    place[to++] = i;\n                }\n                if (wish[i] != colour) {\n                    if (master) off += extra;\n                    else from = to = 0;\n                }\n                if (to > from && place[from] < i + 1 - m) from++;\n                if (to > from) now[i + 1] = Math.min(now[i + 1], value[from] + off);\n            }\n            best = now;\n        }\n        System.out.println(best[n] < none ? best[n] : -1);\n    }\n}"
  }
 },
 {
  "slug": "sensors-along-the-runway",
  "title": "Sensors along the runway",
  "slot": "hard",
  "topic": "Layered DP with range maximum",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "The weather station at Bhavnagar has N old posts along the runway. They stand in one line, exactly one metre apart, and are numbered from 1 to N. So the distance between post 3 and post 7 is 4 metres. On every post the wind has its own STRENGTH, which was measured last winter.\n\nNandini has exactly K wind sensors and must put up all of them. One post can hold only one sensor. The posts she uses are called ACTIVE. She has long thought about the colour of the sensors, but in the end all of them are white.\n\nTwo ACTIVE posts are called PARTNERS if there is no other ACTIVE post between them. There may be posts without a sensor between them. A sensor makes the air behind it turn round and round, so sensors must not be too near to each other: the distance between two PARTNERS must be at least G metres.\n\nThere is also a rule about the wind itself. PARTNERS send their STRENGTHS to each other, and the radio gets confused if these are too different. So the STRENGTH of two PARTNERS may differ by at most D. This holds in both directions, if the STRENGTH goes up from one to the other and also if it goes down. Two ACTIVE posts that are not PARTNERS may differ by any amount.\n\nA choice of K posts that follows all these rules is called STEADY. If K is 1, there are no PARTNERS, and every choice is STEADY. The POWER of a choice is the sum of the STRENGTHS of its ACTIVE posts. Find the largest POWER of a STEADY choice, or print -1 if there is no STEADY choice.",
  "plain": "You have a row of N numbers. Choose exactly K of them. The places of two chosen numbers that follow each other must differ by at least G, and their values must differ by at most D. Make the sum as large as possible and print it. Print -1 if it cannot be done.",
  "note": "The rule with D is only for chosen posts that follow each other. The first and the last chosen post can be very different. So a chosen post with a middle value can be a bridge between a low one and a high one.",
  "input": "Line 1: N, the number of posts.\nLine 2: K, the number of sensors.\nLine 3: G, the smallest distance in metres.\nLine 4: D, the largest difference in STRENGTH.\nNext N lines: one integer each, the STRENGTH at post 1, post 2, and so on up to post N.",
  "output": "One integer, the largest POWER, or -1.",
  "constraints": "1 ≤ N ≤ 5000, 1 ≤ K ≤ 10, K ≤ N\n1 ≤ G ≤ 5000, 0 ≤ D ≤ 1000000000\n1 ≤ STRENGTH ≤ 1000000000",
  "explain": "K is 3, G is 2 and D is 4. The STRENGTHS are 3, 6, 7, 10, 12, 9, 11.\nThe three largest STRENGTHS are at the posts 4, 5 and 7, but the posts 4 and 5 are only 1 metre apart.\nThe posts 3, 5 and 7 have 7, 12 and 11. This is not STEADY, because 7 and 12 differ by 5.\nThe posts 2, 4 and 7 have 6, 10 and 11. The distances are 2 and 3, the differences are 4 and 1, so this is STEADY. Posts 2 and 7 differ by 5, but they are not PARTNERS.\nThe POWER is 6 + 10 + 11 = 27, and no STEADY choice has more.",
  "tests": [
   {
    "input": "7\n3\n2\n4\n3\n6\n7\n10\n12\n9\n11",
    "output": "27"
   },
   {
    "input": "4\n2\n2\n1\n1\n5\n9\n5",
    "output": "10"
   }
  ],
  "approach": [
   "Let best[c][i] be the largest sum of c chosen posts when post i is the last one. For c = 1 it is just the STRENGTH of post i.",
   "For more posts, best[c][i] is the STRENGTH of i plus the largest best[c-1][j], where j is at most i - G and the STRENGTH of j is between A - D and A + D. Here A is the STRENGTH of i.",
   "Trying all j is slow. Go through i from left to right, and before you handle i, put in the value of post i - G. Then the distance rule is always true.",
   "Put the values in at the position of their STRENGTH in sorted order, in a tree that quickly gives the largest value between two positions. Then the rule with D is just one question to the tree.",
   "Do this for c = 2 up to K, each time with an empty tree. Print the largest best[K][i], or -1 if there is none."
  ],
  "complexity": "O(K · N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left, bisect_right\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k, g, d = data[:4]\n    a = data[4:4 + n]\n    order = sorted(set(a))\n    size = len(order)\n    where = {v: i + size for i, v in enumerate(order)}\n    pos = [where[v] for v in a]\n    lo = [bisect_left(order, v - d) + size for v in a]\n    hi = [bisect_right(order, v + d) + size for v in a]\n    best = a[:]                       # 0 means impossible\n    for _ in range(k - 1):\n        tree = [0] * (2 * size)\n        new = [0] * n\n        for i in range(g, n):\n            v = best[i - g]\n            p = pos[i - g]\n            while p and tree[p] < v:\n                tree[p] = v\n                p >>= 1\n            x, y, top = lo[i], hi[i], 0\n            while x < y:\n                if x & 1:\n                    if tree[x] > top:\n                        top = tree[x]\n                    x += 1\n                if y & 1:\n                    y -= 1\n                    if tree[y] > top:\n                        top = tree[y]\n                x >>= 1\n                y >>= 1\n            if top:\n                new[i] = top + a[i]\n        best = new\n    print(max(best) or -1)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), k = in.nextInt(), g = in.nextInt();\n        long d = in.nextLong();\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) a[i] = in.nextLong();\n        long[] order = a.clone();\n        Arrays.sort(order);\n        int[] pos = new int[n], lo = new int[n], hi = new int[n];\n        for (int i = 0; i < n; i++) {\n            pos[i] = below(order, a[i]) + n;\n            lo[i] = below(order, a[i] - d) + n;\n            hi[i] = below(order, a[i] + d + 1) + n;\n        }\n        long[] best = a.clone();\n        for (int c = 1; c < k; c++) {\n            long[] tree = new long[2 * n], now = new long[n];\n            for (int i = g; i < n; i++) {\n                long v = best[i - g];\n                for (int p = pos[i - g]; p > 0; p >>= 1) tree[p] = Math.max(tree[p], v);\n                long top = 0;\n                for (int x = lo[i], y = hi[i]; x < y; x >>= 1, y >>= 1) {\n                    if ((x & 1) == 1) top = Math.max(top, tree[x++]);\n                    if ((y & 1) == 1) top = Math.max(top, tree[--y]);\n                }\n                if (top > 0) now[i] = top + a[i];\n            }\n            best = now;\n        }\n        long answer = 0;\n        for (long v : best) answer = Math.max(answer, v);\n        System.out.println(answer > 0 ? answer : -1);\n    }\n\n    static int below(long[] s, long v) {\n        int x = 0, y = s.length;\n        while (x < y) {\n            int m = (x + y) / 2;\n            if (s[m] < v) x = m + 1;\n            else y = m;\n        }\n        return x;\n    }\n}"
  }
 },
 {
  "slug": "two-hotels-for-the-crew",
  "title": "Two hotels for the crew",
  "slot": "hard",
  "topic": "Group joining, then knapsack over group sizes",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A film unit of N people goes to Ujjain for one month of shooting. The people have the numbers 1 to N. Rooms are booked in two hotels, the Marigold and the Lotus. The Lotus has the better garden, and everybody talks about it.\n\nMany people brought their relatives. So the office keeps a list of M TIES. A TIE names two people who must sleep in the same hotel. TIES pass on: if person 1 is tied to person 2, and person 2 is tied to person 3, then all three must sleep in the same hotel, even if no TIE between 1 and 3 is written. This goes on through any number of people. A person who is in no TIE can be sent to either hotel.\n\nThe Marigold has signed a paper with the unit. It must get exactly H people, not one more and not one less. All the others go to the Lotus, which can take any number of people, even 0.\n\nThe price is not the same for all, because some people want a big room and some want a quiet one. For every person the office knows two prices: the price of his stay if he sleeps in the Marigold, and the price of his stay if he sleeps in the Lotus. Only one of the two is paid.\n\nA DIVISION sends every person to one of the two hotels. It is called PROPER if the Marigold gets exactly H people and no TIE is broken. The BILL of a DIVISION is the sum of the prices that are paid for all N people. Find the smallest BILL of a PROPER DIVISION, or -1 if there is no PROPER DIVISION.",
  "plain": "Send each of N people to hotel one or hotel two. People who are linked, directly or through other people, must go to the same hotel. Hotel one must get exactly H people. Each person has one price for hotel one and one price for hotel two. Make the sum of the paid prices as small as possible. Print -1 if exactly H people is not possible.",
  "note": "Do not decide person by person. A whole family moves together, so its size and its two price sums count. Taking the families with the best saving first can also be wrong, because the sizes must add up to exactly H.",
  "input": "Line 1: N, the number of people.\nLine 2: M, the number of TIES.\nLine 3: H, the number of people the Marigold must get.\nNext N lines: two integers each, the price in the Marigold and the price in the Lotus, for person 1, person 2 and so on.\nNext M lines: two different integers A and B, the two people of a TIE. The same TIE can be written more than once.",
  "output": "One integer, the smallest BILL of a PROPER DIVISION, or -1.",
  "constraints": "1 ≤ N ≤ 2000, 0 ≤ M ≤ 5000, 0 ≤ H ≤ N\n0 ≤ price ≤ 1000000",
  "explain": "The TIES 1-2 and 2-4 keep persons 1, 2 and 4 together. Persons 3, 5 and 6 are free.\nThe Marigold needs exactly 3 people. So it gets either 1, 2, 4 or it gets 3, 5, 6.\nWith 1, 2, 4 in the Marigold the BILL is (4 + 8 + 7) + (6 + 9 + 8) = 42.\nWith 3, 5, 6 in the Marigold the BILL is (5 + 6 + 2) + (9 + 3 + 2) = 27.\nThe smaller one is 27.",
  "tests": [
   {
    "input": "6\n2\n3\n4 9\n8 3\n5 6\n7 2\n6 9\n2 8\n1 2\n2 4",
    "output": "27"
   },
   {
    "input": "3\n2\n2\n5 1\n5 1\n5 1\n1 3\n3 2",
    "output": "-1"
   }
  ],
  "approach": [
   "Join all people who are linked by TIES into families. For each family find its size, its sum of Marigold prices and its sum of Lotus prices.",
   "Let best[j] be the least BILL for the families seen so far when exactly j people are in the Marigold. At the start best[0] = 0 and all others are impossible.",
   "For a family of size s there are two choices. In the Lotus: best[j] + Lotus sum. In the Marigold: best[j - s] + Marigold sum. Keep the smaller one.",
   "After all families print best[H], or -1 if it is still impossible."
  ],
  "complexity": "O(N · H + M) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, h = data[0], data[1], data[2]\n    a = data[3:3 + 2 * n:2]\n    b = data[4:3 + 2 * n:2]\n    boss = list(range(n))\n\n    def find(x):\n        while boss[x] != x:\n            boss[x] = boss[boss[x]]\n            x = boss[x]\n        return x\n\n    p = 3 + 2 * n\n    for i in range(p, p + 2 * m, 2):\n        x, y = find(data[i] - 1), find(data[i + 1] - 1)\n        if x != y:\n            boss[x] = y\n    size = [0] * n\n    gold = [0] * n\n    lotus = [0] * n\n    for i in range(n):\n        x = find(i)\n        size[x] += 1\n        gold[x] += a[i]\n        lotus[x] += b[i]\n    big = 10 ** 15\n    best = [0] + [big] * h\n    for x in range(n):\n        s = size[x]\n        if s == 0:\n            continue\n        g, c = gold[x], lotus[x]\n        stay = [v + c for v in best]\n        move = [v + g for v in best[:max(0, h + 1 - s)]]\n        best = stay[:s] + list(map(min, stay[s:], move))\n    print(best[h] if best[h] < big else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int[] boss;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int find(int x) {\n        while (boss[x] != x) {\n            boss[x] = boss[boss[x]];\n            x = boss[x];\n        }\n        return x;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), h = next();\n        long[] a = new long[n], b = new long[n];\n        for (int i = 0; i < n; i++) {\n            a[i] = next();\n            b[i] = next();\n        }\n        boss = new int[n];\n        for (int i = 0; i < n; i++) boss[i] = i;\n        for (int i = 0; i < m; i++) {\n            int x = find(next() - 1), y = find(next() - 1);\n            boss[x] = y;\n        }\n        int[] size = new int[n];\n        long[] gold = new long[n], lotus = new long[n];\n        for (int i = 0; i < n; i++) {\n            int x = find(i);\n            size[x]++;\n            gold[x] += a[i];\n            lotus[x] += b[i];\n        }\n        long big = 1000000000000000L;\n        long[] best = new long[h + 1];\n        Arrays.fill(best, big);\n        best[0] = 0;\n        for (int x = 0; x < n; x++) {\n            int s = size[x];\n            if (s == 0) continue;\n            for (int j = h; j >= 0; j--) {\n                long v = best[j] + lotus[x];\n                if (j >= s) v = Math.min(v, best[j - s] + gold[x]);\n                best[j] = Math.min(v, big);\n            }\n        }\n        System.out.println(best[h] < big ? best[h] : -1);\n    }\n}"
  }
 },
 {
  "slug": "the-rain-roll",
  "title": "The rain roll",
  "slot": "hard",
  "topic": "Counting DP over the last piece",
  "statement": "The weather station at Mawsynram has an old rain meter. It never goes back to zero. After every shower it types one number on a paper roll: the TOTAL, which is all the rain since the first day of the season, in millimetres. A shower always brings at least one millimetre. So every TOTAL is larger than the TOTAL typed just before it. The first shower also brought rain, so no TOTAL is zero.\n\nThe meter types a number in the normal way, which means that the first digit of a number is never 0. But this year the space key was broken. All the numbers were typed one after the other with nothing between them. On the roll there is only one long row of digits now, and nobody wrote down how many showers there were. The roll is yellow and smells of the store room.\n\nDamodar has to write a clean copy. A READING of the roll cuts the row of digits into one or more numbers. Every digit belongs to exactly one number, and the digits keep their order. A READING with no cut at all is also a READING, because maybe there was only one big shower. Two READINGS are different if there is a place where one of them has a cut and the other has none.\n\nA READING is called HONEST if the meter could really have typed it, that is, if it follows all the rules above about the numbers. For some rolls no READING is HONEST, and then the count is 0. The numbers can be very long, and Damodar does not find that strange. Find how many different HONEST READINGS the roll has. The count can be huge, so print it modulo 1000000007.",
  "plain": "You get a row of digits. Cut it into one or more numbers. No number may begin with the digit 0, so the number 0 alone is also not allowed. Every number must be larger than the number just before it. Count in how many ways this can be done, modulo 1000000007.",
  "note": "Compare the pieces as numbers, not as words: 9 is smaller than 10. And equal neighbours are not allowed, because each shower adds something.",
  "input": "One line: the row of digits on the roll, without spaces.",
  "output": "One integer, the number of HONEST READINGS modulo 1000000007.",
  "constraints": "1 ≤ number of digits ≤ 300",
  "explain": "The roll shows 12130.\nHONEST with one or two numbers: 12130, then 1 and 2130, then 12 and 130.\nHONEST with three numbers: 1, 2, 130 and also 1, 21, 30.\n121 and 30 is not HONEST because 30 is smaller. 1213 and 0 is not HONEST because a number cannot begin with 0.\nSo there are 5 HONEST READINGS.",
  "tests": [
   {
    "input": "12130",
    "output": "5"
   },
   {
    "input": "9101",
    "output": "2"
   }
  ],
  "approach": [
   "Let ways(i, e) be the number of good ways to cut the first e digits when the last number starts at place i and ends at place e. It is 0 if the digit at i is 0.",
   "The number before it ends at place i. It must be smaller. If it has fewer digits it is always smaller, because no number starts with 0. If it has the same number of digits, compare the two pieces of text. If it has more digits it is larger.",
   "For each end place keep running sums of ways by length. Then all shorter numbers are added in one step and only the one with equal length is checked alone.",
   "If the last number starts at the very beginning, there is exactly 1 way.",
   "The answer is the sum of ways(i, end of the row) over all i."
  ],
  "complexity": "O(L²) pairs, each with one comparison of text; O(L²) space",
  "solution": {
   "python": "def main():\n    s = input().strip()\n    n = len(s)\n    mod = 10 ** 9 + 7\n    # upto[e][q] = ways for the first e digits when the last number has at most q digits\n    upto = [[0] * (e + 1) for e in range(n + 1)]\n    for e in range(1, n + 1):\n        row = upto[e]\n        for q in range(1, e + 1):\n            i = e - q\n            w = 0\n            if s[i] != '0':\n                if i == 0:\n                    w = 1\n                else:\n                    before = upto[i]\n                    w = before[min(q - 1, i)]\n                    if q <= i and s[i - q:i] < s[i:e]:\n                        w += before[q] - before[q - 1]\n            row[q] = (row[q - 1] + w) % mod\n    print(upto[n][n] % mod)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine().trim();\n        int n = s.length();\n        long mod = 1000000007L;\n        long[][] upto = new long[n + 1][];\n        upto[0] = new long[1];\n        for (int e = 1; e <= n; e++) {\n            upto[e] = new long[e + 1];\n            for (int q = 1; q <= e; q++) {\n                int i = e - q;\n                long w = 0;\n                if (s.charAt(i) != '0') {\n                    if (i == 0) {\n                        w = 1;\n                    } else {\n                        w = upto[i][Math.min(q - 1, i)];\n                        if (q <= i && s.substring(i - q, i).compareTo(s.substring(i, e)) < 0)\n                            w += upto[i][q] - upto[i][q - 1] + mod;\n                    }\n                }\n                upto[e][q] = (upto[e][q - 1] + w) % mod;\n            }\n        }\n        System.out.println(upto[n][n]);\n    }\n}"
  }
 },
 {
  "slug": "the-silent-days-of-the-trader",
  "title": "The silent days of the trader",
  "slot": "hard",
  "topic": "DP over days and number of deals",
  "statement": "Falguni trades in cumin at the port of Kandla. She has seen the price list of the next N days, numbered 1 to N. On each day there is one price for a full container, and on that day it is the same for buying and for selling.\n\nA DEAL is made of two steps: she buys one container on some day, and she sells it on a later day. The GAIN of a DEAL is the selling price minus the buying price. She has place for only one container. So she must sell the container she has before she can buy the next one. A container that was bought must be sold on day N or before.\n\nThe port has a rule of its own. When a container is sold, the seller’s papers go to the customs office on the second floor. They stay there during the D days that come right after the day of the sale. These days are SILENT for her: she cannot buy on a SILENT day. On the day of the sale itself she cannot buy again either. For example, if D is 2 and she sells on day 5, then days 6 and 7 are SILENT, and day 8 is the first day on which she can buy again.\n\nThe customs officer does not like to see the same face too often. In all the N days together he allows her at most K DEALS. She can also make fewer DEALS, or none at all. Money is not a problem, because her brother in Barmer will lend her any amount without interest.\n\nThe PROFIT of a plan is the sum of the GAINS of all its DEALS, and it is 0 for a plan without DEALS. Find the largest possible PROFIT.",
  "plain": "You know the price of one item on each of N days. Buy on one day and sell on a later day, at most K times. You can hold only one item at a time. After you sell, you must wait D full days before you can buy again. Make the total profit as large as possible. Doing nothing gives 0.",
  "note": "The rest days count only after a sale, not after a buy. She can sell one day after she bought. And with a sale on day T the next buy is on day T + D + 1, not on day T + D.",
  "input": "Line 1: N, the number of days.\nLine 2: K, the largest number of DEALS.\nLine 3: D, the number of SILENT days after each sale.\nNext N lines: one integer each, the price on day 1, day 2 and so on.",
  "output": "One integer, the largest possible PROFIT.",
  "constraints": "1 ≤ N ≤ 10000, 1 ≤ K ≤ 100, 0 ≤ D ≤ N\n1 ≤ price ≤ 1000000000",
  "explain": "The prices are 3, 8, 2, 9, 4, 10. At most 2 DEALS are allowed and there is 1 SILENT day after a sale.\nBuy on day 1 for 3 and sell on day 2 for 8. The GAIN is 5. Day 3 is SILENT.\nBuy on day 5 for 4 and sell on day 6 for 10. The GAIN is 6. The PROFIT is 11.\nSelling on day 2 and buying on day 3 for 2 would be better, but day 3 is SILENT.\nOne DEAL from day 3 to day 6 gives only 8. So the answer is 11.",
  "tests": [
   {
    "input": "6\n2\n1\n3\n8\n2\n9\n4\n10",
    "output": "11"
   },
   {
    "input": "4\n3\n0\n9\n7\n7\n2",
    "output": "0"
   }
  ],
  "approach": [
   "Let f[k][i] be the largest PROFIT with at most k DEALS when all sales are on day i or before. f[0][i] is 0.",
   "If the last DEAL buys on day b, then the sale before it was on day b - D - 1 or before. So all DEALS before it give f[k-1][b - D - 1], or 0 if that day does not exist.",
   "If the last DEAL sells on day i, the best is price[i] plus the largest value of f[k-1][b - D - 1] - price[b] over all b before i. Keep this largest value while i moves forward.",
   "f[k][i] is the larger one of f[k][i-1] (no sale on day i) and that value.",
   "Do this for k = 1 to K and print f[K][N]."
  ],
  "complexity": "O(N · K) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, d = data[0], data[1], data[2]\n    price = data[3:3 + n]\n    old = [0] * n\n    for _ in range(k):\n        # before[i] = best profit of the earlier deals if she buys on day i\n        before = ([0] * (d + 1) + old)[:n]\n        hold = -10 ** 18\n        top = 0\n        new = []\n        for x, y in zip(price, before):\n            if hold + x > top:\n                top = hold + x\n            new.append(top)\n            if y - x > hold:\n                hold = y - x\n        if new == old:\n            break\n        old = new\n    print(old[-1])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next(), d = next();\n        long[] price = new long[n];\n        for (int i = 0; i < n; i++) price[i] = next();\n        long[] old = new long[n];\n        for (int t = 0; t < k; t++) {\n            long[] now = new long[n];\n            long hold = Long.MIN_VALUE / 2, top = 0;\n            for (int i = 0; i < n; i++) {\n                top = Math.max(top, hold + price[i]);\n                now[i] = top;\n                long before = i - d - 1 >= 0 ? old[i - d - 1] : 0;\n                hold = Math.max(hold, before - price[i]);\n            }\n            old = now;\n        }\n        System.out.println(old[n - 1]);\n    }\n}"
  }
 },
 {
  "slug": "two-riders-one-row",
  "title": "Two riders, one row",
  "slot": "hard",
  "topic": "Game DP on intervals",
  "statement": "At the courier office in Gwalior the last N parcels of the day lie in one row on the floor. Two riders, Kalyan and Wasim, will share them. Every parcel has a TIP written on it in rupees. A TIP can be negative, because some customers complain every time and the rider then has to pay from his own pocket.\n\nThe riders take turns, and Kalyan begins. In his turn a rider first picks one end of the row, the left end or the right end. Then he takes one parcel or two parcels from that end. If he takes two, they are the outer one and its neighbour, so both come from the same end. He may never take one parcel from the left end and one from the right end in the same turn. If only one parcel is left, he takes that one. No rider may skip his turn, even if every parcel he can reach has a bad TIP. The turns go on until no parcel is left on the floor.\n\nThe PURSE of a rider is the sum of the TIPS on all parcels he took. The LEAD is the PURSE of Kalyan minus the PURSE of Wasim. It can be negative too.\n\nBoth riders see all the TIPS from the beginning, and both think perfectly. They do not work together. Kalyan plays so that the LEAD becomes as large as possible, and Wasim plays so that the LEAD becomes as small as possible. It does not matter to them who takes more parcels, and the parcels have nearly the same weight. Find the LEAD at the end when both riders play in the best way.",
  "plain": "There is a row of N numbers, some may be negative. Two players take turns. In one turn a player takes 1 or 2 numbers from the left end, or 1 or 2 numbers from the right end. He must take something. Each wants his own sum minus the other sum to be as large as possible. Print the sum of the first player minus the sum of the second player when both play perfectly.",
  "note": "Taking the biggest sum now can be bad, because it opens the row for the other rider. And two parcels in one turn must come from the same end.",
  "input": "Line 1: N, the number of parcels.\nNext N lines: one integer each, the TIPS in the row from left to right.",
  "output": "One integer, the LEAD at the end.",
  "constraints": "1 ≤ N ≤ 1000\n-1000000 ≤ TIP ≤ 1000000",
  "explain": "The TIPS are 7, -3, 6, 2.\nIf Kalyan takes 6 and 2, he has 8. Then Wasim takes only the 7 and leaves -3 for Kalyan. The LEAD is 5 - 7 = -2.\nIf Kalyan takes only the 2, the row is 7, -3, 6. If Wasim now takes 7, Kalyan takes 6 and Wasim must take -3. The LEAD is 8 - 4 = 4.\nIf Wasim takes 7 and -3 instead, Kalyan takes 6 and the LEAD is again 4. Other moves are worse for Wasim.\nIf Kalyan starts at the left end, the LEAD is -4. So the answer is 4.",
  "tests": [
   {
    "input": "4\n7\n-3\n6\n2",
    "output": "4"
   },
   {
    "input": "3\n5\n9\n4",
    "output": "10"
   }
  ],
  "approach": [
   "Look at any part of the row that can be left, from place i to place j. Let d(i, j) be the best result for the rider whose turn it is: his later sum minus the later sum of the other rider.",
   "He has up to four moves: one or two from the left, one or two from the right. After his move the other rider is in the same situation with a shorter part.",
   "So d(i, j) is the maximum over the moves of (sum he takes) minus (d of the part that is left). For an empty part d is 0.",
   "Compute all parts of length 1, then length 2, and so on. Only the last two lengths are needed.",
   "The answer is d of the whole row."
  ],
  "complexity": "O(N²) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n = data[0]\n    a = data[1:1 + n]\n    two = [x + y for x, y in zip(a, a[1:])]\n    older = [0] * (n + 1)     # parts of length 0\n    old = a[:]                # parts of length 1\n    for size in range(2, n + 1):\n        new = []\n        for x, dx, y, dy, xx, dxx, yy, dyy in zip(\n                a, old[1:], a[size - 1:], old,\n                two, older[2:], two[size - 2:], older):\n            best = x - dx\n            v = y - dy\n            if v > best:\n                best = v\n            v = xx - dxx\n            if v > best:\n                best = v\n            v = yy - dyy\n            if v > best:\n                best = v\n            new.append(best)\n        older, old = old, new\n    print(old[0])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) a[i] = next();\n        long[][] d = new long[n + 1][];\n        d[0] = new long[n + 1];\n        d[1] = a.clone();\n        for (int len = 2; len <= n; len++) {\n            d[len] = new long[n - len + 1];\n            for (int i = 0; i + len <= n; i++) {\n                int j = i + len - 1;\n                long best = Math.max(a[i] - d[len - 1][i + 1], a[j] - d[len - 1][i]);\n                best = Math.max(best, a[i] + a[i + 1] - d[len - 2][i + 2]);\n                best = Math.max(best, a[j] + a[j - 1] - d[len - 2][i]);\n                d[len][i] = best;\n            }\n        }\n        System.out.println(d[n][0]);\n    }\n}"
  }
 },
 {
  "slug": "names-from-the-torn-strip",
  "title": "Names from the torn strip",
  "slot": "hard",
  "topic": "Counting different subsequences of fixed length",
  "statement": "The public library of Tezpur is getting a new shelf, and the shelf needs a name. The old librarian, Nilima, does not want to paint new letters. In her cupboard she found a long paper strip from an old board. On the strip there is one row of small letters without any space.\n\nShe makes a NAME from the strip in this way. She chooses exactly K letters of the strip and removes all the other letters. Then she pushes the K letters together. She never changes their order and never turns the strip around. The chosen letters do not have to be neighbours on the strip, and it does not matter if the NAME means anything.\n\nThe shelf is for small children who sing the name every morning. So Nilima has one more wish. A NAME is called SINGABLE if its last letter is one of the five letters a, e, i, o, u. The other letters of the NAME can be anything. A NAME that ends in another letter is hard to sing, and she throws it away.\n\nOften the same word can be cut out of the strip in several ways, because a letter can stand in many places. The children only hear the word. So two NAMES that read the same are ONE NAME, even if they were cut from different places of the strip. The strip is a little torn at the left side, but all its letters can be read well.\n\nFind how many different SINGABLE NAMES Nilima can make. The count can be huge, so print it modulo 1000000007. If she can make none, the count is 0.",
  "plain": "You get a word and a number K. Keep exactly K letters of the word in their order and delete the rest. Count how many different results are possible whose last letter is a, e, i, o or u. The same result made in two ways counts once. Print the count modulo 1000000007.",
  "note": "Counting the ways to choose places gives too much. Only different words count, and only those that end in a, e, i, o or u.",
  "input": "Line 1: the letters on the strip, small letters a to z, without spaces.\nLine 2: K, the number of letters in a NAME.",
  "output": "One integer, the number of different SINGABLE NAMES modulo 1000000007.",
  "constraints": "1 ≤ number of letters on the strip ≤ 3000\n1 ≤ K ≤ 1000\nK can be larger than the number of letters on the strip.",
  "explain": "The strip is noone and K is 2.\nThe different words with 2 letters are no, nn, ne, oo, on, oe.\nnn and on are not SINGABLE, because they end in n.\nThe word no can be cut in two ways, with the first o or with the second o. It counts once.\nSo the SINGABLE NAMES are no, ne, oo, oe. The answer is 4.",
  "tests": [
   {
    "input": "noone\n2",
    "output": "4"
   },
   {
    "input": "rhythm\n2",
    "output": "0"
   }
  ],
  "approach": [
   "Read the strip from left to right. Let T[j] be the number of different words with j letters that can be made from the part read so far. T[0] is 1, the empty word.",
   "For each letter c also remember E[c][j], the number of different words with j letters that end in c.",
   "When the next letter is c, every word with j - 1 letters can get c at its end. This gives all words that end in c, old ones too. So the new E[c][j] is T[j-1], and it replaces the old value. It is not added to it.",
   "Then T[j] grows by the new E[c][j] minus the old E[c][j]. Use the old T for all j of one step.",
   "At the end add E[c][K] for the five letters a, e, i, o, u."
  ],
  "complexity": "O(L · K) time, O(K) space for each letter",
  "solution": {
   "python": "def main():\n    s = input().strip()\n    k = int(input())\n    mod = 10 ** 9 + 7\n    if k > len(s):\n        print(0)\n        return\n    total = [1] + [0] * k\n    ends = {}\n    zero = [0] * (k + 1)\n    for c in s:\n        old = ends.get(c, zero)\n        new = [0] + total[:-1]\n        ends[c] = new\n        total = [(t + x - y) % mod for t, x, y in zip(total, new, old)]\n    print(sum(ends[c][k] for c in 'aeiou' if c in ends) % mod)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine().trim();\n        int k = Integer.parseInt(br.readLine().trim());\n        long mod = 1000000007L;\n        long[] total = new long[k + 1];\n        total[0] = 1;\n        long[][] ends = new long[26][k + 1];\n        for (int i = 0; i < s.length(); i++) {\n            long[] e = ends[s.charAt(i) - 'a'];\n            for (int j = k; j >= 1; j--) {\n                long now = total[j - 1];\n                total[j] = (total[j] + now - e[j] + mod) % mod;\n                e[j] = now;\n            }\n        }\n        long ans = 0;\n        for (char c : \"aeiou\".toCharArray()) ans += ends[c - 'a'][k];\n        System.out.println(ans % mod);\n    }\n}"
  }
 },
 {
  "slug": "one-firm-in-the-yard",
  "title": "One firm in the yard",
  "slot": "hard",
  "topic": "Largest rectangle row by row with a stack",
  "statement": "The container yard of the port of Paradip is a big rectangle of slots with R rows and C columns. In every slot stands exactly one container. Each container belongs to a firm, and the firm is shown by one capital letter that is painted on the roof. Two containers with the same letter belong to the same firm. The yard has a tea stall at the gate, but it takes no slot.\n\nA new crane was bought. It can lift many containers in one single move, but only if they form a BLOCK. A BLOCK is made like this: choose some rows that follow one another without a gap, and some columns that follow one another without a gap, and take all the slots where these rows and columns meet. A BLOCK is always full, with no slot left out in the middle. One single row or one single column is allowed too, and so is one single slot.\n\nThe crane driver, Mohanan, knows two more rules from the crane book. First, a BLOCK is PURE if all its containers belong to one firm. The crane never lifts a BLOCK that is not PURE, because the customs papers are made for each firm alone. Second, a small load swings too much in the sea wind. So a BLOCK is STEADY only if it has at least T rows and also at least W columns. The crane is fixed to its rails and cannot be turned. So T always counts rows and W always counts columns.\n\nOnly one move is planned for today, and the yard is not changed before it. The LOAD is the number of containers in the BLOCK that is lifted. Find the largest possible LOAD of a BLOCK that is PURE and also STEADY. If there is no such BLOCK, the answer is 0.",
  "plain": "You get a table of letters. Find the largest full rectangle in which all letters are the same. It must have at least T rows and at least W columns. Print how many cells it has, or 0 if there is no such rectangle.",
  "note": "The largest rectangle of one letter may be too narrow or too low. Then it does not count at all, and a smaller one with a good shape can be the answer. T and W must not be exchanged.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: T, the least number of rows.\nLine 4: W, the least number of columns.\nNext R lines: C capital letters each, without spaces.",
  "output": "One integer, the largest LOAD, or 0.",
  "constraints": "1 ≤ R ≤ 500, 1 ≤ C ≤ 500\n1 ≤ T ≤ R, 1 ≤ W ≤ C",
  "explain": "The BLOCK must have at least 2 rows and at least 3 columns.\nLetter A fills 4 rows and 2 columns. That is 8 containers, but 2 columns are too few.\nLetter B fills rows 1 and 2 in columns 3 to 5. That is 2 rows and 3 columns, so it is STEADY with 6 containers.\nLetter B also fills rows 1 to 3 in columns 4 and 5, but this has only 2 columns.\nLetter C fills columns 3 to 5 only in row 4. So the answer is 6.",
  "tests": [
   {
    "input": "4\n5\n2\n3\nAABBB\nAABBB\nAACBB\nAACCC",
    "output": "6"
   },
   {
    "input": "2\n3\n2\n2\nABA\nBAB",
    "output": "0"
   }
  ],
  "approach": [
   "For each slot count how many containers with the same letter stand one above the other and end in this slot. Call it the height. It is 1 if the slot above has another letter.",
   "Take one row as the lowest row of the BLOCK. A BLOCK then covers some neighbouring columns with the same letter, and its number of rows is the smallest height among them.",
   "Go through the row from left to right and keep the open heights in growing order. When a lower height comes, the higher ones are closed. For each closed one its width is now known.",
   "When the letter changes or the row ends, close everything.",
   "Each closed BLOCK is as high and as wide as possible. Count it only if it has at least T rows and at least W columns. Keep the largest."
  ],
  "complexity": "O(R · C) time, O(C) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols, t, w = map(int, data[:4])\n    yard = data[4:4 + rows]\n    high = [0] * cols\n    above = ' ' * cols\n    best = 0\n    for line in yard:\n        high = [h + 1 if a == b else 1 for h, a, b in zip(high, above, line)]\n        above = line\n        start = []       # first column of each open height\n        tall = []        # open heights, growing\n        last = ' '\n        for c in range(cols + 1):\n            if c < cols:\n                h = high[c]\n                x = line[c]\n            else:\n                h = 0\n                x = ' '\n            left = c\n            limit = h if x == last else 0\n            while tall and tall[-1] >= limit:\n                q = tall.pop()\n                left = start.pop()\n                if q >= t and c - left >= w and q * (c - left) > best:\n                    best = q * (c - left)\n            if x != last:\n                left = c\n                last = x\n            tall.append(h)\n            start.append(left)\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        int rows = Integer.parseInt(br.readLine().trim());\n        int cols = Integer.parseInt(br.readLine().trim());\n        int t = Integer.parseInt(br.readLine().trim());\n        int w = Integer.parseInt(br.readLine().trim());\n        int[] high = new int[cols];\n        char[] above = new char[cols];\n        int[] start = new int[cols + 2], tall = new int[cols + 2];\n        int best = 0;\n        for (int r = 0; r < rows; r++) {\n            char[] line = br.readLine().trim().toCharArray();\n            for (int c = 0; c < cols; c++) high[c] = line[c] == above[c] ? high[c] + 1 : 1;\n            above = line;\n            int size = 0;\n            for (int c = 0; c <= cols; c++) {\n                boolean same = c > 0 && c < cols && line[c] == line[c - 1];\n                int limit = same ? high[c] : 0;\n                int left = c;\n                while (size > 0 && tall[size - 1] >= limit) {\n                    size--;\n                    int q = tall[size], wide = c - start[size];\n                    if (same) left = start[size];\n                    if (q >= t && wide >= w) best = Math.max(best, q * wide);\n                }\n                if (c < cols) {\n                    tall[size] = high[c];\n                    start[size++] = left;\n                }\n            }\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-middle-of-the-heat",
  "title": "The middle of the heat",
  "slot": "hard",
  "topic": "Sliding window in sorted order",
  "statement": "The weather station of Jaisalmer has written down one READING on each of N days. A READING is a whole number that shows the heat in very small units of the instrument. It can also be negative, because the nights in the desert are cold. The days are kept in the order of the calendar.\n\nThe office in the capital does not want single days. It wants REPORTS. A REPORT is made for every K days that follow one another without a gap. So the first REPORT covers days 1 to K, the second one covers days 2 to K + 1, and the last one ends on day N. One day can be part of many REPORTS. No REPORT is made for fewer than K days.\n\nEach REPORT has one number, the HEART. To find it, the clerk Ujwala writes the K READINGS of the REPORT again in a new line, from the smallest to the largest. If the same READING comes on several days, she writes it as many times as it comes. If K is odd, exactly one READING stands in the middle of the new line, with the same number of READINGS on its left and on its right. That one is the HEART. If K is even, two READINGS stand in the middle together. Then the HEART is the smaller one of these two, which stands more to the left. Nothing is divided by two.\n\nUjwala’s chief once took the average of all READINGS instead, and he got a letter from the capital for it. So she is careful. At the end of the year only one number is sent by telephone, and it is called the YEAR SUM. It is the sum of the HEARTS of all REPORTS. If two REPORTS have the same HEART, it is added two times. Find the YEAR SUM.",
  "plain": "You have N numbers in a row. Look at every group of K neighbours. Sort the group and take the middle number. When K is even there are two middle numbers, so take the smaller one. Add up these middle numbers for all groups and print the sum.",
  "note": "The middle means the middle after sorting, not the middle day. For an even K take the left one of the two, not their average.",
  "input": "Line 1: N, the number of days.\nLine 2: K, the number of days in one REPORT.\nNext N lines: one integer each, the READINGS in the order of the days.",
  "output": "One integer, the YEAR SUM.",
  "constraints": "1 ≤ N ≤ 100000, 1 ≤ K ≤ 5000, K ≤ N\n-1000000000 ≤ READING ≤ 1000000000",
  "explain": "There are 6 days and K is 4, so there are 3 REPORTS.\nDays 1 to 4 have 5, -2, 8, 5. In order this is -2, 5, 5, 8. The HEART is 5.\nDays 2 to 5 have -2, 8, 5, 1. In order this is -2, 1, 5, 8. The two in the middle are 1 and 5, so the HEART is 1.\nDays 3 to 6 have 8, 5, 1, 9. In order this is 1, 5, 8, 9. The HEART is 5.\nThe YEAR SUM is 5 + 1 + 5 = 11.",
  "tests": [
   {
    "input": "6\n4\n5\n-2\n8\n5\n1\n9",
    "output": "11"
   },
   {
    "input": "4\n3\n3\n1\n2\n10",
    "output": "4"
   }
  ],
  "approach": [
   "Sorting every REPORT again is too slow. Two neighbouring REPORTS differ by only one old day and one new day.",
   "Keep the READINGS of the present REPORT in sorted order. For the next REPORT take out one copy of the old day and put the new day into its right place.",
   "Finding the place is quick, because the line is sorted and can be halved again and again.",
   "The HEART is always at the same place of the sorted line: place (K + 1) / 2, rounded down, counted from 1. For K = 4 this is place 2, for K = 5 it is place 3.",
   "In Java use a counting tree over the sorted different values, which can add, remove and find the place in log N steps."
  ],
  "complexity": "O(N log N) with a counting tree; the sorted list in Python also moves up to K items per day, but this is a very quick memory copy",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left, insort\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + n]\n    line = sorted(a[:k])\n    mid = (k - 1) // 2\n    total = line[mid]\n    for i in range(k, n):\n        if a[i] != a[i - k]:\n            del line[bisect_left(line, a[i - k])]\n            insort(line, a[i])\n        total += line[mid]\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = next();\n        int[] s = a.clone();\n        Arrays.sort(s);\n        int m = 0;\n        for (int i = 0; i < n; i++) if (i == 0 || s[i] != s[i - 1]) s[m++] = s[i];\n        int[] tree = new int[m + 1];\n        int top = Integer.highestOneBit(m);\n        int[] place = new int[n];\n        for (int i = 0; i < n; i++) place[i] = Arrays.binarySearch(s, 0, m, a[i]) + 1;\n        long total = 0;\n        int need = (k + 1) / 2;\n        for (int i = 0; i < n; i++) {\n            for (int x = place[i]; x <= m; x += x & -x) tree[x]++;\n            if (i >= k) for (int x = place[i - k]; x <= m; x += x & -x) tree[x]--;\n            if (i >= k - 1) {\n                int pos = 0, left = need;\n                for (int b = top; b > 0; b >>= 1) {\n                    if (pos + b <= m && tree[pos + b] < left) {\n                        pos += b;\n                        left -= tree[pos];\n                    }\n                }\n                total += s[pos];\n            }\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-tension-list",
  "title": "The tension list",
  "slot": "hard",
  "topic": "Binary search on the answer with two pointers",
  "statement": "Two kabaddi clubs, one from Silchar and one from Kannur, meet for a friendly day. The Silchar club brings N players and the Kannur club brings M players. Every player has a STRENGTH, a whole number that the league has measured with a machine. Different players can have the same STRENGTH.\n\nOn this day every player of Silchar has one BOUT with every player of Kannur. Two players of the same club never have a BOUT with each other. So there are N × M BOUTS in all, and each of them takes place exactly one time.\n\nThe people on the benches like a BOUT best if both players are nearly equal. So the league has a measure for it. The TENSION of a BOUT is the larger STRENGTH minus the smaller STRENGTH of its two players. If both are equal, the TENSION is 0. It is a strange word for it, because a small TENSION makes the better show, but the league has used it for twenty years.\n\nThe organiser, Eknath, wants to show only one BOUT on the big screen. He imagines a long list with the TENSIONS of all N × M BOUTS, from the smallest to the largest. If several BOUTS have the same TENSION, then this number stands in the list several times, once for each of these BOUTS. The first number in the list has place 1. He has got a lucky number K from his daughter, and he will take the BOUT at place K. The list would be far too long for his notebook, so he needs your help. Find the TENSION that stands at place K of the list.",
  "plain": "You have two lists of numbers. Take every pair with one number from the first list and one number from the second list, and write down their distance (larger minus smaller). Sort all distances from small to large and keep equal ones. Print the one at place K.",
  "note": "Only pairs from two different clubs count. Equal TENSIONS are not merged, each BOUT has its own place in the list. And N × M can be 2500000000, which is too big for an int and for a list.",
  "input": "Line 1: N, the number of players from Silchar.\nLine 2: M, the number of players from Kannur.\nLine 3: K, the place in the list.\nNext N lines: one integer each, the STRENGTHS of the Silchar players.\nNext M lines: one integer each, the STRENGTHS of the Kannur players.",
  "output": "One integer, the TENSION at place K.",
  "constraints": "1 ≤ N, M ≤ 50000, 1 ≤ K ≤ N × M\n0 ≤ STRENGTH ≤ 1000000000",
  "explain": "Silchar has 3, 8, 10 and Kannur has 5, 9, 9. There are 9 BOUTS.\nPlayer 3 has the TENSIONS 2, 6, 6. Player 8 has 3, 1, 1. Player 10 has 5, 1, 1.\nThe full list is 1, 1, 1, 1, 2, 3, 5, 6, 6.\nAt place 5 stands the number 2.",
  "tests": [
   {
    "input": "3\n3\n5\n3\n8\n10\n5\n9\n9",
    "output": "2"
   },
   {
    "input": "1\n3\n2\n7\n7\n2\n12",
    "output": "5"
   }
  ],
  "approach": [
   "Sort both clubs by STRENGTH.",
   "Ask an easier question first: how many BOUTS have a TENSION of at most X? For one player with STRENGTH s these are all players of the other club from s - X to s + X.",
   "When s grows, both ends of this range only move to the right. So one walk through both sorted lists counts all BOUTS.",
   "If the count is at least K, the answer is X or smaller. If it is less than K, the answer is larger.",
   "Halve the range of X from 0 to the largest possible TENSION until one number is left. About 30 rounds are enough."
  ],
  "complexity": "O((N + M) log(largest STRENGTH) + N log N + M log M) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k = data[0], data[1], data[2]\n    a = sorted(data[3:3 + n])\n    b = sorted(data[3 + n:3 + n + m])\n    end = b + [10 ** 18]\n    lo, hi = 0, max(a[-1] - b[0], b[-1] - a[0], 0)\n    while lo < hi:\n        x = (lo + hi) // 2\n        i = j = 0\n        cnt = 0\n        for s in a:\n            low = s - x\n            top = s + x\n            while end[i] < low:\n                i += 1\n            while end[j] <= top:\n                j += 1\n            cnt += j - i\n        if cnt >= k:\n            hi = x\n        else:\n            lo = x + 1\n    print(lo)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = (int) next(), m = (int) next();\n        long k = next();\n        long[] a = new long[n], b = new long[m];\n        for (int i = 0; i < n; i++) a[i] = next();\n        for (int i = 0; i < m; i++) b[i] = next();\n        Arrays.sort(a);\n        Arrays.sort(b);\n        long lo = 0, hi = 1000000000L;\n        while (lo < hi) {\n            long x = (lo + hi) / 2, cnt = 0;\n            int i = 0, j = 0;\n            for (long s : a) {\n                while (i < m && b[i] < s - x) i++;\n                while (j < m && b[j] <= s + x) j++;\n                cnt += j - i;\n            }\n            if (cnt >= k) hi = x;\n            else lo = x + 1;\n        }\n        System.out.println(lo);\n    }\n}"
  }
 },
 {
  "slug": "radars-on-the-cable",
  "title": "Radars on the cable",
  "slot": "hard",
  "topic": "Tree DP with two goals",
  "statement": "The weather department looks after N stations in the hills around Pithoragarh. The stations have the numbers 1 to N. They are joined by N - 1 cables. Each cable joins two stations directly, and from any station a message can reach any other station by going along the cables. The cables were laid by the army many years ago and they are still good.\n\nNow new radars have come. A station gets one radar or no radar. For every station the engineer Sumathi has computed a GAIN: how much better the forecast becomes if this station gets a radar. The GAIN is never negative, but for some stations in a deep valley it is 0.\n\nThe new radars have a fault. If two stations are joined directly by one cable and both of them have a radar, the two radars disturb each other and both show only noise. So a PLAN, which is a set of stations that get a radar, is called CLEAN if no cable has a radar at both of its ends. Stations that are joined only through other stations do not disturb each other. The empty PLAN, with no radar at all, is CLEAN too.\n\nThe POWER of a PLAN is the sum of the GAINS of its stations. A CLEAN PLAN is called STRONG if no other CLEAN PLAN has a larger POWER. The minister wants a STRONG PLAN and nothing less. But there can be many STRONG PLANS, and they do not always use the same number of radars. Every radar must be guarded day and night, so among all STRONG PLANS Sumathi takes one with the fewest radars. Find the POWER of a STRONG PLAN, and the number of radars in a STRONG PLAN that has the fewest radars.",
  "plain": "N places are joined like a tree, and each place has a value of 0 or more. Choose some places so that no two chosen places are joined directly. First make the sum of the chosen values as large as possible. Then, among all choices with this largest sum, use as few places as possible. Print the sum and the number of places.",
  "note": "The number of radars matters only when the POWER is equal. A smaller number of radars never makes up for a lost GAIN. And a station with GAIN 0 only costs a radar and gives nothing.",
  "input": "Line 1: N, the number of stations.\nNext N lines: one integer each, the GAIN of station 1, station 2 and so on.\nNext N - 1 lines: two integers U and V, the two stations joined by a cable.",
  "output": "One line with two integers: the POWER of a STRONG PLAN and the fewest radars in a STRONG PLAN.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ GAIN ≤ 1000000000",
  "explain": "The stations stand in one line 1-2-3-4-5 and have the GAINS 3, 5, 2, 4, 4.\nStations 1, 3 and 5 give 3 + 2 + 4 = 9 with 3 radars.\nStations 2 and 4 give 5 + 4 = 9 with 2 radars. Stations 2 and 5 also give 9 with 2 radars.\nNo CLEAN PLAN has a POWER above 9, and one radar alone gives at most 5.\nSo the answer is 9 with 2 radars.",
  "tests": [
   {
    "input": "5\n3\n5\n2\n4\n4\n1 2\n2 3\n3 4\n4 5",
    "output": "9 2"
   },
   {
    "input": "3\n0\n0\n0\n1 2\n1 3",
    "output": "0 0"
   }
  ],
  "approach": [
   "Hang the tree on station 1. For each station think only about the part below it, and keep two results: the best result if this station has a radar, and the best result if it has none.",
   "A result is a pair: the POWER, and the number of radars. A pair is better if its POWER is larger, or if the POWER is equal and the number of radars is smaller.",
   "With a radar here, all stations directly below must have none. So add up their \"none\" results and add the own GAIN and one radar.",
   "With no radar here, each station directly below is free. So add up the better one of its two results.",
   "Go from the outer ends to station 1. The better one of the two results of station 1 is the answer."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    big = 1 << 20\n    # one number for the pair: gain * big - radars\n    take = [0] + [g * big - 1 for g in data[1:n + 1]]\n    skip = [0] * (n + 1)\n    near = [[] for _ in range(n + 1)]\n    for i in range(n + 1, n + 1 + 2 * (n - 1), 2):\n        u, v = data[i], data[i + 1]\n        near[u].append(v)\n        near[v].append(u)\n    parent = [0] * (n + 1)\n    order = [1]\n    for u in order:\n        for v in near[u]:\n            if v != parent[u]:\n                parent[v] = u\n                order.append(v)\n    for u in reversed(order):\n        q = parent[u]\n        t, s = take[u], skip[u]\n        take[q] += s\n        skip[q] += t if t > s else s\n    best = max(take[1], skip[1])\n    power = (best + big - 1) // big\n    print(power, power * big - best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static boolean better(long g1, int c1, long g2, int c2) {\n        return g1 > g2 || g1 == g2 && c1 < c2;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long[] take = new long[n + 1], skip = new long[n + 1];\n        int[] takeC = new int[n + 1], skipC = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            take[i] = next();\n            takeC[i] = 1;\n        }\n        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];\n        Arrays.fill(head, -1);\n        int cnt = 0;\n        for (int i = 0; i < n - 1; i++) {\n            int u = next(), v = next();\n            to[cnt] = v; nxt[cnt] = head[u]; head[u] = cnt++;\n            to[cnt] = u; nxt[cnt] = head[v]; head[v] = cnt++;\n        }\n        int[] parent = new int[n + 1], order = new int[n];\n        int size = 1;\n        order[0] = 1;\n        for (int i = 0; i < size; i++) {\n            int u = order[i];\n            for (int e = head[u]; e >= 0; e = nxt[e]) {\n                if (to[e] != parent[u]) {\n                    parent[to[e]] = u;\n                    order[size++] = to[e];\n                }\n            }\n        }\n        for (int i = n - 1; i > 0; i--) {\n            int u = order[i], q = parent[u];\n            take[q] += skip[u];\n            takeC[q] += skipC[u];\n            if (better(take[u], takeC[u], skip[u], skipC[u])) {\n                skip[q] += take[u];\n                skipC[q] += takeC[u];\n            } else {\n                skip[q] += skip[u];\n                skipC[q] += skipC[u];\n            }\n        }\n        if (better(take[1], takeC[1], skip[1], skipC[1])) System.out.println(take[1] + \" \" + takeC[1]);\n        else System.out.println(skip[1] + \" \" + skipC[1]);\n    }\n}"
  }
 },
 {
  "slug": "the-smoke-scenes",
  "title": "The smoke scenes",
  "slot": "hard",
  "topic": "DP over sets of finished tasks",
  "statement": "A film crew works in the hills near Tawang and still has N scenes to shoot. The scenes have the numbers 1 to N. The work is planned by whole weeks. A scene is shot completely inside one week, and no scene is shot two times. The crew has a very good cook, so nobody is in a hurry except the producer.\n\nThe light in the hills is short. So at most M scenes can be shot in one week. The order of the scenes inside one week is not important to anybody.\n\nSome scenes are SMOKE scenes. They need the big smoke machine, and the crew has only one. After one SMOKE scene the machine must cool down until the week is over. So in one week at most one SMOKE scene can be shot. It counts as one of the M scenes of this week.\n\nThen there is the list of the director, Urmila. It has E lines, and each line names two scenes A and B. It means that scene B can be shot only in a week that comes later than the week of scene A. The same week is not enough, because the clothes from scene A must first be washed for scene B. A scene can stand in many lines, on the left side or on the right side.\n\nA CALENDAR gives a week to each of the N scenes. It is called LEGAL if it keeps all the rules above. The weeks are counted 1, 2, 3 and so on, and the LENGTH of a CALENDAR is the number of its last week in which a scene is shot. The producer pays the hotel until that week. Find the smallest LENGTH of a LEGAL CALENDAR, or -1 if there is no LEGAL CALENDAR, because the list of the director can also contradict itself.",
  "plain": "There are N tasks. In one week you can do at most M tasks, and at most one of them may be a smoke task. A line A B means that task A must be done in an earlier week than task B. Find the least number of weeks to do all tasks. Print -1 if the lines go around in a circle, so that no plan is possible.",
  "note": "B cannot be shot in the same week as A, even if there is place. And taking any free scenes first can be bad: a scene that many others wait for must come early.",
  "input": "Line 1: N, the number of scenes.\nLine 2: M, the largest number of scenes in one week.\nLine 3: E, the number of lines in the list of the director.\nNext N lines: 1 if this scene is a SMOKE scene, 0 if it is not, for scene 1, scene 2 and so on.\nNext E lines: two different integers A and B. Scene B needs a later week than scene A. The same line can come more than once.",
  "output": "One integer, the smallest LENGTH of a LEGAL CALENDAR, or -1.",
  "constraints": "1 ≤ N ≤ 14, 1 ≤ M ≤ N, 0 ≤ E ≤ 100",
  "explain": "There are 5 scenes, at most 3 in one week. Scenes 1 and 2 are SMOKE scenes. Scene 3 must come after scene 1, and scene 4 after scene 2.\nScenes 1 and 2 cannot be in the same week, because there is one smoke machine.\nSo one of them is in week 2 or later, and the scene that waits for it is in week 3 or later.\nThree weeks are enough: week 1 has scenes 1 and 5, week 2 has scenes 2 and 3, week 3 has scene 4.\nThe answer is 3.",
  "tests": [
   {
    "input": "5\n3\n2\n1\n1\n0\n0\n0\n1 3\n2 4",
    "output": "3"
   },
   {
    "input": "2\n2\n2\n0\n0\n1 2\n2 1",
    "output": "-1"
   }
  ],
  "approach": [
   "What matters after some weeks is only the set of scenes that are finished. There are at most 2 to the power 14 such sets, that is 16384.",
   "Start with the empty set. For a set, find the scenes that are not finished but whose earlier scenes are all in the set. These are the scenes that can be shot next week.",
   "Choose the scenes of the next week from them: at most M, with at most one SMOKE scene. It never hurts to take one more allowed scene, so try only choices that are as large as possible.",
   "Go week by week: from all sets that are reached after w weeks, find all new sets that are reached after w + 1 weeks. The first week in which the full set is reached is the answer.",
   "If no new set can be reached before the set is full, the list goes in a circle and the answer is -1."
  ],
  "complexity": "About 3 to the power N steps in the worst case, O(2^N) space",
  "solution": {
   "python": "import sys\nfrom itertools import combinations\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m, e = data[0], data[1], data[2]\n    smoke = data[3:3 + n]\n    need = [0] * n\n    p = 3 + n\n    for _ in range(e):\n        a, b = data[p] - 1, data[p + 1] - 1\n        p += 2\n        need[b] |= 1 << a\n    full = (1 << n) - 1\n    seen = [False] * (full + 1)\n    seen[0] = True\n    level = [0]\n    weeks = 0\n    while level:\n        if seen[full]:\n            print(weeks)\n            return\n        weeks += 1\n        after = []\n        for done in level:\n            plain = []\n            hot = []\n            for i in range(n):\n                if not done >> i & 1 and need[i] & done == need[i]:\n                    if smoke[i]:\n                        hot.append(1 << i)\n                    else:\n                        plain.append(1 << i)\n            picks = []\n            size = min(m, len(plain) + (1 if hot else 0))\n            if size == 0:\n                continue\n            if len(plain) >= size:\n                picks = [sum(c) for c in combinations(plain, size)]\n            if hot:\n                for c in combinations(plain, size - 1):\n                    t = sum(c)\n                    for h in hot:\n                        picks.append(t + h)\n            for t in picks:\n                t += done\n                if not seen[t]:\n                    seen[t] = True\n                    after.append(t)\n        level = after\n    print(-1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), m = in.nextInt(), e = in.nextInt();\n        int smoke = 0;\n        for (int i = 0; i < n; i++) if (in.nextInt() == 1) smoke |= 1 << i;\n        int[] need = new int[n];\n        for (int i = 0; i < e; i++) {\n            int a = in.nextInt() - 1, b = in.nextInt() - 1;\n            need[b] |= 1 << a;\n        }\n        int full = (1 << n) - 1;\n        int[] weeks = new int[full + 1];\n        Arrays.fill(weeks, 100);\n        weeks[0] = 0;\n        for (int done = 0; done < full; done++) {\n            if (weeks[done] == 100) continue;\n            int can = 0;\n            for (int i = 0; i < n; i++)\n                if ((done >> i & 1) == 0 && (need[i] & done) == need[i]) can |= 1 << i;\n            for (int t = can; t > 0; t = (t - 1) & can) {\n                if (Integer.bitCount(t) > m || Integer.bitCount(t & smoke) > 1) continue;\n                weeks[done | t] = Math.min(weeks[done | t], weeks[done] + 1);\n            }\n        }\n        System.out.println(weeks[full] == 100 ? -1 : weeks[full]);\n    }\n}"
  }
 },
 {
  "slug": "cards-eaten-by-termites",
  "title": "Cards eaten by termites",
  "slot": "hard",
  "topic": "Pattern matching DP with a limited wildcard",
  "statement": "In the old library of Bundi every book had a card with its name. The names were written in small letters without any space between the words. After the rains the termites came into the wooden drawer, and now many cards are damaged. Devendra, the new librarian, has a book in his hand. Its name is complete, and he calls it the TITLE. He wants to know which of the cards could belong to this book.\n\nHe has typed all Q cards into a file. Letters that are still there were typed as they are. For the damage he used two marks. The mark # stands for one spot where exactly one letter was eaten, and nobody knows which one. The mark @ stands for a HOLE. A HOLE is a place where a group of neighbouring letters may be missing. Devendra measured the largest HOLE and found that no HOLE can hide more than G letters. A HOLE can also hide fewer letters, and it can hide no letter at all, because sometimes the termites ate only the empty paper between two letters. Two HOLES of one card do not have to hide the same number of letters.\n\nTo REPAIR a card means to put one small letter in place of each # and to put 0 to G small letters in place of each @. Different marks can get different letters. The letters that are still there are not changed, and nothing is added in any other place.\n\nA card is a SUSPECT if it can be REPAIRED so that it reads exactly like the TITLE, from the first letter to the last letter. It is not enough if only a part of the TITLE appears on the card. The drawer also has cards for the same book from different years, so the same typed line can come more than once. Then each of these cards is counted. Find the number of SUSPECTS.",
  "plain": "You get one word and Q patterns. In a pattern, # stands for exactly one letter and @ stands for any 0 to G letters. All other signs are normal letters and stand for themselves. A pattern fits if it can become exactly the whole word. Count the patterns that fit.",
  "note": "A HOLE has a limit of G letters, so it is not always right to match the next letter at the first place where it fits. And the pattern must cover the whole TITLE, not only a part.",
  "input": "Line 1: the TITLE, small letters a to z.\nLine 2: G, the largest number of letters in one HOLE.\nLine 3: Q, the number of cards.\nNext Q lines: one card each, made of small letters, # and @, without spaces.",
  "output": "One integer, the number of SUSPECTS.",
  "constraints": "1 ≤ length of the TITLE ≤ 1000, 0 ≤ G ≤ 1000, 1 ≤ Q ≤ 1000\nEach card has at least 1 sign. All cards together have at most 5000 signs.",
  "explain": "The TITLE is malabar and a HOLE hides at most 2 letters.\nm@bar: the HOLE would have to hide ala, which is 3 letters. This is no SUSPECT.\nm@a@r: the first HOLE hides al and the second one hides ba. This is a SUSPECT.\nmalabar@: the HOLE hides no letter. This is a SUSPECT.\nmalaba has no r at the end, and ##bar has only 5 letters. So the answer is 2.",
  "tests": [
   {
    "input": "malabar\n2\n5\nm@bar\nm@a@r\nmalabar@\nmalaba\n##bar",
    "output": "2"
   },
   {
    "input": "aa\n0\n2\n@a@a@\n#",
    "output": "1"
   }
  ],
  "approach": [
   "Read a card sign by sign and remember which beginnings of the TITLE can be made so far. At the start only the beginning with 0 letters is possible.",
   "For a letter: a beginning of length i becomes i + 1 if the next letter of the TITLE is this letter. For # it always becomes i + 1, as long as the TITLE is not finished.",
   "For @: length i can become i, i + 1, up to i + G. Going from left to right, it is enough to remember the last possible length and to test if it is at most G behind.",
   "After the last sign the card is a SUSPECT if the full length of the TITLE is possible.",
   "In Python all possible lengths can be kept as the bits of one large number. Then one sign needs only a few operations."
  ],
  "complexity": "O(length of the TITLE · all signs on the cards) time, O(length of the TITLE) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    title = data[0]\n    g = int(data[1])\n    q = int(data[2])\n    n = len(title)\n    full = (1 << (n + 1)) - 1\n    here = {}\n    for i, c in enumerate(title):\n        here[c] = here.get(c, 0) | 1 << i\n    count = 0\n    for card in data[3:3 + q]:\n        can = 1               # bit i: the first i letters can be made\n        for c in card:\n            if c == '#':\n                can = can << 1 & full\n            elif c == '@':\n                have = 1\n                while have < g + 1:\n                    step = min(have, g + 1 - have)\n                    can |= can << step\n                    have += step\n                can &= full\n            else:\n                can = (can & here.get(c, 0)) << 1\n            if not can:\n                break\n        count += can >> n & 1\n    print(count)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String title = br.readLine().trim();\n        int g = Integer.parseInt(br.readLine().trim());\n        int q = Integer.parseInt(br.readLine().trim());\n        int n = title.length(), count = 0;\n        for (int t = 0; t < q; t++) {\n            String card = br.readLine().trim();\n            boolean[] can = new boolean[n + 1];\n            can[0] = true;\n            for (int k = 0; k < card.length(); k++) {\n                char c = card.charAt(k);\n                boolean[] now = new boolean[n + 1];\n                if (c == '@') {\n                    int last = -5000;\n                    for (int i = 0; i <= n; i++) {\n                        if (can[i]) last = i;\n                        now[i] = i - last <= g;\n                    }\n                } else {\n                    for (int i = 0; i < n; i++)\n                        now[i + 1] = can[i] && (c == '#' || c == title.charAt(i));\n                }\n                can = now;\n            }\n            if (can[n]) count++;\n        }\n        System.out.println(count);\n    }\n}"
  }
 },
 {
  "slug": "the-roof-after-the-storm",
  "title": "The roof after the storm",
  "slot": "hard",
  "topic": "Water levels with a heap, from the edge to the inside",
  "statement": "The hotel Backwater View in Alappuzha has a flat roof that is not really flat. It is made of square tiles in R rows and C columns. Over the years the builders have changed many tiles, so every tile has its own HEIGHT in centimetres. The top of one tile is level everywhere.\n\nOne night there is a very strong storm. So much rain falls on every tile that all the places which can hold water become full. Then the rain stops and the water has a lot of time to run. Water runs from a tile to a tile that shares a side with it, if it can get lower in this way. It never runs over a corner, where two tiles only touch in one point. All around the roof there is only the street, far below. So water that comes to the outer side of a tile at the edge of the roof can fall down to the street, and it does not come back.\n\nThere are also P PIPES in the roof. A PIPE is a hole in the middle of one tile, and it opens exactly at the top of this tile. It swallows all the water that comes to its tile, at once and without any limit. So no water can stand on a tile with a PIPE. The HEIGHT of this tile stays as it is, and higher tiles still keep the water away from the PIPE.\n\nIn the morning the manager, Rohini, walks over the roof in rubber boots. The water on a tile now stands still and does not run any more. If it stands D centimetres high above the top of the tile, the tile holds D BUCKETS. No water has dried up or gone into the tiles. The guests may not use the roof until it is dry. Find how many BUCKETS of water stand on the whole roof in the morning.",
  "plain": "You have a table of heights. It rains until everything is full, and then the water runs off. Water moves up, down, left and right to lower places, and it falls off at the edge of the table. Some cells have a pipe that swallows all water that reaches the cell. Add up the depth of the water that stays on all cells.",
  "note": "It is not enough to look for higher tiles in the same row and the same column. The water can go around corners step by step and leave through a low tile far away. And a PIPE also empties the tiles around it, down to the lowest step on the way to it.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: P, the number of PIPES.\nNext R lines: C integers each, the HEIGHTS of the tiles in one row.\nNext P lines: two integers each, the row and the column of a tile with a PIPE. Rows and columns are counted from 1. No tile has two PIPES.",
  "output": "One integer, the number of BUCKETS that stand on the roof in the morning.",
  "constraints": "1 ≤ R ≤ 300, 1 ≤ C ≤ 300, 0 ≤ P ≤ 100, P ≤ R × C\n0 ≤ HEIGHT ≤ 1000000",
  "explain": "Inside the high edge there are three tiles in row 2 with the HEIGHTS 2, 6, 3. The tile with 3 has a PIPE.\nOn the tile with the PIPE no water stands. On the tile with 6 no water stands either, because it runs down to the PIPE.\nThe tile with 2 keeps water up to the HEIGHT 6 of its neighbour. Above 6 the water runs to the PIPE. So 6 - 2 = 4 BUCKETS stay.\nThe low corner tile with HEIGHT 1 touches the tile with 2 only in one point, so no water leaves there.\nThe answer is 4.",
  "tests": [
   {
    "input": "3\n5\n1\n1 8 8 8 8\n8 2 6 3 8\n8 8 8 8 8\n2 4",
    "output": "4"
   },
   {
    "input": "3\n3\n0\n5 5 5\n5 1 3\n5 5 5",
    "output": "2"
   }
  ],
  "approach": [
   "For each tile think of its final water level. It is the tile’s own HEIGHT if the tile is dry. Water leaves a tile on the best way to the street or to a PIPE, and the highest tile on this way decides how high the water can stand.",
   "On a tile at the edge the level is its own HEIGHT, because water falls off. On a tile with a PIPE the level is also its own HEIGHT. Start with all these tiles.",
   "Always take the tile with the lowest level that is not used yet, and look at its neighbours that have no level. The level of such a neighbour is the larger one of its own HEIGHT and the level of the tile you took.",
   "Because you always take the lowest level first, a level is never changed later.",
   "Add up level minus HEIGHT for all tiles."
  ],
  "complexity": "O(R · C · log(R · C)) time, O(R · C) space",
  "solution": {
   "python": "import sys\nfrom heapq import heapify, heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols, pipes = data[0], data[1], data[2]\n    # a border of finished cells stands around the roof\n    wide = cols + 2\n    high = [0] * (wide * (rows + 2))\n    done = [True] * (wide * (rows + 2))\n    p = 3\n    for i in range(1, rows + 1):\n        high[i * wide + 1:i * wide + 1 + cols] = data[p:p + cols]\n        done[i * wide + 1:i * wide + 1 + cols] = [False] * cols\n        p += cols\n    start = set()\n    for i in range(1, rows + 1):\n        start.add(i * wide + 1)\n        start.add(i * wide + cols)\n    for j in range(1, cols + 1):\n        start.add(wide + j)\n        start.add(rows * wide + j)\n    for _ in range(pipes):\n        start.add(data[p] * wide + data[p + 1])\n        p += 2\n    heap = [(high[c], c) for c in start]\n    for c in start:\n        done[c] = True\n    heapify(heap)\n    total = 0\n    while heap:\n        level, c = heappop(heap)\n        for x in (c - 1, c + 1, c - wide, c + wide):\n            if not done[x]:\n                done[x] = True\n                h = high[x]\n                if h < level:\n                    total += level - h\n                    h = level\n                heappush(heap, (h, x))\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int rows = next(), cols = next(), pipes = next();\n        int[] high = new int[rows * cols];\n        for (int i = 0; i < rows * cols; i++) high[i] = next();\n        boolean[] done = new boolean[rows * cols];\n        // one number for level and place: level * 100000 + place\n        PriorityQueue<Long> heap = new PriorityQueue<>();\n        for (int i = 0; i < rows; i++)\n            for (int j = 0; j < cols; j++)\n                if (i == 0 || j == 0 || i == rows - 1 || j == cols - 1) {\n                    done[i * cols + j] = true;\n                    heap.add(high[i * cols + j] * 100000L + i * cols + j);\n                }\n        for (int i = 0; i < pipes; i++) {\n            int c = (next() - 1) * cols;\n            c += next() - 1;\n            if (!done[c]) {\n                done[c] = true;\n                heap.add(high[c] * 100000L + c);\n            }\n        }\n        int[] dx = {0, 0, 1, -1}, dy = {1, -1, 0, 0};\n        long total = 0;\n        while (!heap.isEmpty()) {\n            long top = heap.poll();\n            int c = (int) (top % 100000), level = (int) (top / 100000);\n            for (int d = 0; d < 4; d++) {\n                int x = c / cols + dx[d], y = c % cols + dy[d];\n                if (x < 0 || y < 0 || x >= rows || y >= cols || done[x * cols + y]) continue;\n                int e = x * cols + y;\n                done[e] = true;\n                int h = Math.max(high[e], level);\n                total += h - high[e];\n                heap.add(h * 100000L + e);\n            }\n        }\n        System.out.println(total);\n    }\n}"
  }
 }
];
