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
   },
   {
    "input": "3\n1\n1\n1\n1",
    "output": "3"
   },
   {
    "input": "5\n3\n3\n3\n3\n3\n3",
    "output": "5"
   },
   {
    "input": "60\n50\n0\n38\n17\n59\n42\n27\n14\n3\n55\n48\n43\n40\n39\n40\n43\n48\n55\n3\n14\n27\n42\n59\n17\n38\n0\n25\n52\n20\n51\n23\n58\n34\n12\n53\n35\n19\n5\n54\n44\n36\n30\n26\n24\n24\n26\n30\n36\n44\n54\n5\n19\n35\n53\n12\n34\n58\n23\n51\n20\n52",
    "output": "14"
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
   },
   {
    "input": "10\n10\n2\n3 5\n8 9",
    "output": "0"
   },
   {
    "input": "15\n5\n1\n5 5",
    "output": "1"
   },
   {
    "input": "1000\n40\n60\n5 9\n597 16\n229 23\n821 30\n453 14\n85 21\n677 28\n309 12\n901 19\n533 26\n165 10\n757 17\n389 24\n21 31\n613 15\n245 22\n837 29\n469 13\n101 20\n693 27\n325 11\n917 18\n549 25\n181 9\n773 16\n405 23\n37 30\n629 14\n261 21\n853 28\n485 12\n117 19\n709 26\n341 10\n933 17\n565 24\n197 31\n789 15\n421 22\n53 29\n645 13\n277 20\n869 27\n501 11\n133 18\n725 25\n357 9\n949 16\n581 23\n213 30\n805 14\n437 21\n69 28\n661 12\n293 19\n885 26\n517 10\n149 17\n741 24\n373 31",
    "output": "39"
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
   },
   {
    "input": "3\n1\n1\n1",
    "output": "3"
   },
   {
    "input": "2\n8\n4",
    "output": "1182"
   },
   {
    "input": "12\n100000000000000007\n200000000123456796\n300000000493827163\n400000001111111108\n500000001975308631\n600000003086419732\n700000004444444411\n800000006049382668\n900000007901234503\n100000009999999916\n200000012345678907\n300000014938271476",
    "output": "529165013"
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
   },
   {
    "input": "1\n1\n6 8",
    "output": "0"
   },
   {
    "input": "4\n4\n3 5\n3 5\n3 5\n3 5",
    "output": "5"
   },
   {
    "input": "50\n7\n0 10\n23 63\n29 19\n35 72\n41 28\n47 81\n70 37\n76 90\n82 46\n88 99\n94 55\n100 11\n123 64\n129 20\n135 73\n141 29\n147 82\n153 38\n176 91\n182 47\n188 100\n194 56\n200 12\n223 65\n229 21\n235 74\n241 30\n247 83\n253 39\n276 92\n282 48\n288 101\n294 57\n300 13\n306 66\n329 22\n335 75\n341 31\n347 84\n353 40\n376 93\n382 49\n388 102\n394 58\n400 14\n406 67\n429 23\n435 76\n441 32\n447 85",
    "output": "29186"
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
   },
   {
    "input": "1\n4\n1\n1\n0",
    "output": "4"
   },
   {
    "input": "2\n1\n0\n1\n0\n0",
    "output": "1"
   },
   {
    "input": "80\n20\n1\n50\n0\n0\n0\n0\n0\n12\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n12\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n12\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n12\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n12\n0\n0\n0\n0\n0\n0",
    "output": "407522457"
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
   },
   {
    "input": "q",
    "output": "1"
   },
   {
    "input": "abcabc",
    "output": "4"
   },
   {
    "input": "abeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddfdcdaffbfegcabdaabeddf",
    "output": "895675718"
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
   },
   {
    "input": "1\nlevel",
    "output": "0"
   },
   {
    "input": "4\nx\nxx\nxxx\nxxxx",
    "output": "12"
   },
   {
    "input": "199\na\nba\ncaa\nabaa\nbbaaa\nc\nac\nbca\nccaa\naabaa\nb\nca\nabb\nbbba\ncbbaa\nbc\nccb\naaca\nbacaa\nab\nbbc\ncbca\naccaa\ncc\naaa\nbaab\ncaaba\nbb\ncba\nacab\nbcaba\naa\nbab\ncabb\nabbba\ncb\nacb\nbcbb\nccbba\ncac\nabcb\nbbcba\nbcc\ncccb\naaaca\naba\nbbac\ncbaca\ncca\naabc\nbabca\nbbb\ncbbc\nacbca\naac\nbacc\ncacca\ncbc\naccc\nbccca\nbaa\ncaaa\nabaab\naca\nbcaa\nccaab\ncab\nabba\nbbbab\nbcb\nccba\naacab\nabc\nbbca\ncbcab\nccc\naaab\nbaabb\nbba\ncbab\nacabb\naab\nbabb\ncabbb\ncbb\nacbb\nbcbbb\nbac\ncacb\nabcbb\nacc\nbccb\ncccbb\nabac\nbbacb\nccac\naabcb\nbbbc\ncbbcb\naacc\nbaccb\ncbcc\nacccb\nbaaa\ncaaac\nacaa\nbcaac\ncaba\nabbac\nbcba\nccbac\nabca\nbbcac\nccca\naaabc\nbbab\ncbabc\naabb\nbabbc\ncbbb\nacbbc\nbacb\ncacbc\naccb\nbccbc\ncaac\nabacc\nbcac\nccacc\nabbc\nbbbcc\nccbc\naaccc\nbbcc\ncbccc\naaaa\nbaaaa\ncbaa\nacaaa\nbaba\ncabaa\nacba\nbcbaa\ncaca\nabcaa\nbcca\ncccaa\nabab\nbbaba\nccab\naabba\nbbbb\ncbbba\naacb\nbacba\ncbcb\naccba\nbaac\ncaaca\nacac\nbcaca\ncabc\nabbca\nbcbc\nccbca\nabcc\nbbcca\ncccc\naaaab\nbbaa\ncbaab\naaba\nbabab\ncbba\nacbab\nbaca\ncacab\nacca\nbccab\ncaab\nababb\nbcab\nccabb\nabbb\nbbbbb\nccbb\naacbb\nbbcb\ncbcbb\naaac\nbaacb\ncbac\nacacb\nbabc\ncabcb\nacbc\nbcbcb\ncacc\nabccb",
    "output": "751"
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
   },
   {
    "input": "1\n1\n5",
    "output": "1"
   },
   {
    "input": "5\n1\n1\n2\n1\n2\n1",
    "output": "2"
   },
   {
    "input": "80\n9\n1\n2\n5\n10\n17\n3\n14\n4\n19\n13\n9\n7\n7\n9\n13\n19\n4\n14\n3\n17\n10\n5\n2\n1\n2\n5\n10\n17\n3\n14\n4\n19\n13\n9\n7\n7\n9\n13\n19\n4\n14\n3\n17\n10\n5\n2\n1\n2\n5\n10\n17\n3\n14\n4\n19\n13\n9\n7\n7\n9\n13\n19\n4\n14\n3\n17\n10\n5\n2\n1\n2\n5\n10\n17\n3\n14\n4\n19\n13\n9",
    "output": "80"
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
   },
   {
    "input": "5\n1\n3\n5\n4\n2",
    "output": "0"
   },
   {
    "input": "4\n9\n7\n5\n3",
    "output": "1"
   },
   {
    "input": "90\n200\n204\n210\n218\n228\n221\n235\n232\n231\n232\n235\n240\n247\n256\n248\n261\n257\n255\n255\n257\n261\n267\n275\n285\n278\n292\n289\n288\n289\n292\n297\n304\n313\n305\n318\n314\n312\n312\n314\n318\n324\n332\n342\n335\n349\n346\n339\n334\n331\n330\n331\n334\n320\n327\n317\n309\n303\n299\n297\n297\n299\n303\n290\n298\n289\n282\n277\n274\n273\n274\n277\n263\n270\n260\n252\n246\n242\n240\n240\n242\n246\n233\n241\n232\n225\n220\n217\n216\n217\n220",
    "output": "35"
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
   },
   {
    "input": "1\n0\n0",
    "output": "0"
   },
   {
    "input": "2\n0\n1000000000000000000\n1000000000000000000",
    "output": "1000000000000000000"
   },
   {
    "input": "30\n987654321\n27648\n958501575557120\n128673520147456\n239577166409728\n403020909383680\n113560206544896\n248497577800704\n67882605494272\n214511934400512\n713929271726080\n974425387113472\n787038112636928\n325552342805504\n146500034560000\n189160207273984\n775558942757888\n610469385251840\n781411741429760\n758653280400384\n395208333704192\n926838295317504\n972051621646336\n532103831531520\n990997506249728\n115482289506304\n55054887444480\n341959068637184\n891185664092160\n472567249920\n350304733986816",
    "output": "1125899906340017"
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
   },
   {
    "input": "1\n9",
    "output": "0 0"
   },
   {
    "input": "4\n8\n3\n2\n0",
    "output": "0 11"
   },
   {
    "input": "70\n31\n7950\n31707\n71302\n26732\n98003\n85109\n88053\n6832\n41452\n91910\n58203\n40334\n38303\n52110\n81755\n27235\n88556\n65712\n58706\n67538\n92208\n32713\n89059\n61240\n49259\n53116\n72811\n8341\n59712\n26918\n9962\n8844\n23564\n54122\n515\n62749\n40818\n34725\n44470\n70053\n11471\n68730\n41824\n30756\n35526\n56134\n92580\n44861\n12980\n96940\n96735\n12365\n43836\n91145\n54289\n33271\n28091\n38749\n65245\n7576\n65748\n39755\n29600\n35283\n56804\n94163\n47357\n16389\n1259",
    "output": "1009 90112"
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
   },
   {
    "input": "1\n0",
    "output": "1"
   },
   {
    "input": "5\n1\n2\n4\n8\n16",
    "output": "5"
   },
   {
    "input": "80\n0\n77\n228\n453\n251\n624\n570\n590\n684\n852\n593\n909\n798\n761\n798\n909\n1094\n852\n1185\n1091\n1071\n1125\n1253\n954\n1230\n1079\n1503\n1500\n1571\n1215\n1434\n1727\n1593\n1533\n1547\n1635\n1797\n1532\n1842\n1725\n1682\n1713\n1818\n1997\n2250\n2076\n1976\n1950\n1998\n2120\n2316\n2085\n2429\n2346\n2337\n2402\n2541\n2754\n2540\n2400\n2835\n2843\n2925\n2580\n2810\n2613\n2991\n2942\n2967\n3066\n3239\n2985\n3306\n3200\n3168\n3210\n3326\n3516\n3279\n3617",
    "output": "7"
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
   },
   {
    "input": "1\n1\n10\nz\na",
    "output": "2"
   },
   {
    "input": "4\n9\n2\nsame\nsame",
    "output": "0"
   },
   {
    "input": "12\n15\n4\naekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscocskeayyaekscoc\nagoykyohbxvvxbiqamaqidzxxzdjscocskebzzbflteqeumgcbbdhnvfsgwoiecdfjpxhtiyqkgeehlrzjvjasmiggintblxlbuokiikovdnzndvqmkkmqwfpbpfxrommosygrdrhztp",
    "output": "1742"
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
   },
   {
    "input": "k\n2\nk 7\nm 1",
    "output": "0"
   },
   {
    "input": "aab\n2\nb 9\na 4",
    "output": "8"
   },
   {
    "input": "abedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabedecbcfeadcdaabede\n6\na 5\nb 8\nc 17\nd 18\ne 11\nf 10",
    "output": "697"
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
   },
   {
    "input": "1\n4\n1\n3 1 9",
    "output": "9"
   },
   {
    "input": "3\n200\n2\n1 1 5\n1 1 8\n1 1 6",
    "output": "14"
   },
   {
    "input": "40\n90\n80\n3 2 100\n10 7 137\n6 12 174\n13 4 120\n9 9 157\n5 14 103\n12 6 140\n8 11 177\n4 3 123\n11 8 160\n7 13 106\n3 5 143\n10 10 180\n6 2 126\n13 7 163\n9 12 109\n5 4 146\n12 9 183\n8 14 129\n4 6 166\n11 11 112\n7 3 149\n3 8 186\n10 13 132\n6 5 169\n13 10 115\n9 2 152\n5 7 189\n12 12 135\n8 4 172\n4 9 118\n11 14 155\n7 6 101\n3 11 138\n10 3 175\n6 8 121\n13 13 158\n9 5 104\n5 10 141\n12 2 178",
    "output": "2182"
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
   },
   {
    "input": "1\n1\n0\n7",
    "output": "7"
   },
   {
    "input": "2\n1\n0 1\n0 0\n0\n1",
    "output": "0"
   },
   {
    "input": "10\n30\n0 0 0 1 0 0 0 0 0 0\n0 0 0 0 0 0 0 0 1 0\n0 0 0 0 0 0 1 0 0 0\n0 0 0 0 1 0 0 0 0 0\n0 0 1 0 0 0 0 0 0 1\n1 0 0 0 0 0 0 1 0 0\n0 0 0 0 0 1 0 0 0 0\n0 0 0 1 0 0 0 0 0 0\n0 1 0 0 0 0 0 0 0 0\n0 0 0 0 0 0 1 0 0 0\n0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1\n1 3 7 5 5 7 3 1 1 3 7 5 5 7 3 1 1 3 7 5 5 7 3 1 1 3 7 5 5 7\n2 5 2 1 2 5 2 1 2 5 2 1 2 5 2 1 2 5 2 1 2 5 2 1 2 5 2 1 2 5\n3 7 5 5 7 3 1 1 3 7 5 5 7 3 1 1 3 7 5 5 7 3 1 1 3 7 5 5 7 3\n4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1\n5 3 3 5 1 7 7 1 5 3 3 5 1 7 7 1 5 3 3 5 1 7 7 1 5 3 3 5 1 7\n6 5 6 1 6 5 6 1 6 5 6 1 6 5 6 1 6 5 6 1 6 5 6 1 6 5 6 1 6 5\n7 7 1 5 3 3 5 1 7 7 1 5 3 3 5 1 7 7 1 5 3 3 5 1 7 7 1 5 3 3\n0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1 4 1 0 1\n1 3 7 5 5 7 3 1 1 3 7 5 5 7 3 1 1 3 7 5 5 7 3 1 1 3 7 5 5 7",
    "output": "140"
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
   },
   {
    "input": "1\n1000000000 1000000000 1000000000",
    "output": "2000000000"
   },
   {
    "input": "3\n3 3 7\n1 1 5\n2 2 5",
    "output": "24"
   },
   {
    "input": "70\n1 1 20\n54 61 51\n107 121 82\n160 162 30\n2 11 61\n55 71 92\n108 112 40\n161 172 71\n3 21 102\n56 62 50\n109 122 81\n162 163 29\n4 12 60\n57 72 91\n110 113 39\n163 173 70\n5 22 101\n58 63 49\n111 123 80\n164 164 28\n6 13 59\n59 73 90\n112 114 38\n165 174 69\n7 23 100\n60 64 48\n113 124 79\n166 184 27\n8 14 58\n61 74 89\n114 115 37\n167 175 68\n9 24 99\n62 65 47\n115 125 78\n168 185 26\n10 15 57\n63 75 88\n116 116 36\n169 176 67\n11 25 98\n64 66 46\n117 126 77\n170 186 25\n12 16 56\n65 76 87\n118 136 35\n171 177 66\n13 26 97\n66 67 45\n119 127 76\n172 187 24\n14 17 55\n67 77 86\n120 137 34\n173 178 65\n15 27 96\n68 68 44\n121 128 75\n174 188 23\n16 18 54\n69 78 85\n122 138 33\n175 179 64\n17 28 95\n70 88 43\n123 129 74\n176 189 22\n18 19 53\n71 79 84",
    "output": "980"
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
   },
   {
    "input": "2\n0\n1",
    "output": "-1"
   },
   {
    "input": "4\n3\n3\n1 2 1 4\n2 3 1 4\n3 4 1 4",
    "output": "12"
   },
   {
    "input": "30\n60\n2\n1 2 1 10\n2 3 1 6\n3 4 1 13\n4 5 1 9\n5 6 0 5\n6 7 1 12\n7 8 1 8\n8 9 1 4\n9 10 1 11\n10 11 0 7\n11 12 1 3\n12 13 1 10\n13 14 1 6\n14 15 1 13\n15 16 0 9\n16 17 1 5\n17 18 1 12\n18 19 1 8\n19 20 1 4\n20 21 0 11\n21 22 1 7\n22 23 1 3\n23 24 1 10\n24 25 1 6\n25 26 0 13\n26 27 1 9\n27 28 1 5\n28 29 1 12\n29 30 1 8\n1 3 0 9\n12 15 1 22\n23 27 1 18\n9 11 1 14\n20 23 0 10\n6 10 1 23\n17 19 1 19\n3 6 1 15\n14 18 0 11\n25 27 1 24\n11 14 1 20\n22 26 1 16\n8 10 0 12\n19 22 1 25\n5 9 1 21\n16 18 1 17\n2 5 0 13\n13 17 1 9\n24 26 1 22\n10 13 1 18\n21 25 0 14\n7 9 1 10\n18 21 1 23\n4 8 1 19\n15 17 0 15\n1 4 1 11\n12 16 1 24\n23 25 1 20\n9 12 0 16\n20 24 1 12\n6 8 1 25",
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
   },
   {
    "input": "1\n1\n0 5",
    "output": "5"
   },
   {
    "input": "3\n2\n0 7\n1 3\n2 4",
    "output": "3"
   },
   {
    "input": "90\n12\n0 900\n1 305\n1 298\n1 291\n1 284\n3 277\n2 270\n2 263\n4 256\n4 249\n3 283\n6 276\n5 269\n5 262\n7 255\n7 248\n6 241\n9 234\n8 227\n8 220\n10 254\n10 247\n9 240\n12 233\n11 226\n11 219\n13 212\n13 205\n12 198\n15 191\n14 225\n14 218\n16 211\n16 204\n15 197\n18 190\n17 183\n17 176\n19 169\n19 162\n18 155\n21 189\n20 182\n20 175\n22 168\n22 161\n21 154\n24 147\n23 140\n23 133\n25 126\n25 160\n24 153\n27 146\n26 139\n26 132\n28 125\n28 118\n27 111\n30 104\n29 97\n29 131\n31 124\n31 117\n30 110\n33 103\n32 96\n32 89\n34 82\n34 75\n33 68\n36 102\n35 95\n35 88\n37 81\n37 74\n36 67\n39 60\n38 53\n38 46\n40 39\n40 32\n39 66\n42 59\n41 52\n41 45\n43 38\n43 31\n42 24\n45 17",
    "output": "900"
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
   },
   {
    "input": "1\n1\n1\n1000000000",
    "output": "1"
   },
   {
    "input": "1\n5\n1\n1 2 3 4 5",
    "output": "5"
   },
   {
    "input": "14\n14\n9\n1 6 11 16 21 26 31 36 41 46 51 56 1 6\n8 14 20 26 32 38 44 50 56 2 8 3 9 15\n15 22 29 36 43 50 46 53 60 7 14 10 17 24\n22 30 38 46 43 51 59 7 4 12 20 17 25 33\n29 38 47 45 54 3 1 10 19 17 26 24 33 42\n36 46 56 55 5 4 14 13 23 22 32 31 41 51\n43 54 54 5 5 16 16 27 27 38 38 38 49 49\n50 2 3 15 16 17 29 30 31 43 44 45 57 58\n57 10 12 14 27 29 31 33 46 48 50 52 5 7\n4 18 21 24 27 30 44 47 50 53 56 59 13 16\n11 26 30 34 38 42 46 50 54 58 2 6 21 25\n18 23 28 33 38 43 48 53 58 3 8 13 18 23\n25 31 37 43 49 55 1 7 13 19 25 20 26 32\n32 39 46 53 60 7 3 10 17 24 31 27 34 41",
    "output": "13"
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
   },
   {
    "input": "4\n1\n1\n1\n1",
    "output": "8"
   },
   {
    "input": "5\n9\n1\n9\n1\n9",
    "output": "306"
   },
   {
    "input": "60\n1\n14\n53\n29\n31\n59\n24\n15\n32\n75\n55\n61\n4\n62\n57\n78\n36\n20\n30\n66\n39\n38\n63\n25\n13\n27\n67\n44\n47\n76\n42\n34\n52\n7\n77\n84\n28\n87\n83\n16\n64\n49\n60\n8\n71\n71\n8\n60\n49\n64\n16\n83\n87\n28\n84\n77\n7\n52\n34\n42",
    "output": "384029"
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
   },
   {
    "input": "2\n1\n1 2",
    "output": "0"
   },
   {
    "input": "7\n6\n1 2\n1 3\n1 4\n4 5\n3 6\n2 7",
    "output": "2"
   },
   {
    "input": "60\n62\n1 2\n1 3\n1 4\n2 7\n3 6\n4 5\n5 9\n5 40\n6 8\n7 12\n8 11\n9 10\n10 14\n11 13\n12 17\n12 20\n13 16\n14 15\n15 19\n16 18\n17 22\n18 21\n19 20\n20 24\n21 23\n22 27\n23 26\n24 25\n25 29\n26 28\n27 32\n28 31\n29 30\n30 34\n31 33\n32 37\n33 36\n33 50\n34 35\n35 39\n36 38\n37 42\n38 41\n39 40\n40 44\n41 43\n42 47\n43 46\n44 45\n45 49\n46 48\n47 52\n48 51\n49 50\n50 54\n51 53\n52 57\n53 56\n54 55\n55 59\n56 58\n59 60",
    "output": "4"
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
   },
   {
    "input": "1\n0\n7",
    "output": "3"
   },
   {
    "input": "3\n0\n4\n4\n4",
    "output": "4"
   },
   {
    "input": "50\n90\n3\n32\n24\n16\n8\n37\n29\n21\n13\n5\n34\n26\n18\n10\n39\n31\n23\n15\n7\n36\n28\n20\n12\n4\n33\n25\n17\n9\n38\n30\n22\n14\n6\n35\n27\n19\n11\n3\n32\n24\n16\n8\n37\n29\n21\n13\n5\n34\n26\n18\n1 2\n18 20\n35 38\n5 6\n22 24\n39 42\n9 10\n26 28\n43 46\n13 14\n30 32\n47 50\n17 18\n34 36\n4 7\n21 22\n38 40\n8 11\n25 26\n42 44\n12 15\n29 30\n46 48\n16 19\n33 34\n3 5\n20 23\n37 38\n7 9\n24 27\n41 42\n11 13\n28 31\n45 46\n15 17\n32 35\n2 3\n19 21\n36 39\n6 7\n23 25\n40 43\n10 11\n27 29\n44 47\n14 15\n31 33\n1 4\n18 19\n35 37\n5 8\n22 23\n39 41\n9 12\n26 27\n43 45\n13 16\n30 31\n47 49\n17 20\n34 35\n4 6\n21 24\n38 39\n8 10\n25 28\n42 43\n12 14\n29 32\n46 47\n16 18\n33 36\n3 4\n20 22\n37 40\n7 8\n24 26\n41 44\n11 12\n28 30\n45 48\n15 16\n32 34\n2 5\n19 20\n36 38\n6 9\n23 24\n40 42\n10 13",
    "output": "785"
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
   },
   {
    "input": "1\n0\n-7",
    "output": "0"
   },
   {
    "input": "4\n0\n1\n2\n4\n8",
    "output": "0"
   },
   {
    "input": "100\n3\n-40\n-9\n-13\n45\n-29\n56\n9\n24\n4\n46\n53\n25\n-38\n-39\n22\n48\n39\n-5\n13\n-4\n41\n51\n26\n-34\n-32\n32\n-36\n55\n14\n35\n21\n-28\n-15\n-37\n3\n8\n-22\n10\n7\n-31\n-7\n-18\n33\n49\n30\n-24\n-16\n54\n-8\n-8\n54\n-16\n-24\n30\n49\n33\n-18\n-7\n-31\n7\n10\n-22\n8\n3\n-37\n-15\n-28\n21\n35\n14\n55\n-36\n32\n-32\n-34\n26\n51\n41\n-4\n13\n-5\n39\n48\n22\n-39\n-38\n25\n53\n46\n4\n24\n9\n56\n-29\n45\n-13\n-9\n-40\n-9\n-13",
    "output": "2286"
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
   },
   {
    "input": "1\n5\n-3",
    "output": "-3"
   },
   {
    "input": "5\n2\n1\n1\n1\n1\n1",
    "output": "3"
   },
   {
    "input": "90\n4\n-38\n-21\n-31\n-7\n-10\n21\n-36\n2\n13\n-3\n15\n6\n-30\n-32\n0\n5\n-17\n-5\n-20\n-1\n-9\n17\n16\n-12\n-6\n-27\n-14\n-28\n-8\n-15\n12\n12\n-15\n-8\n-28\n-14\n-27\n-6\n-12\n16\n17\n-9\n-1\n-20\n-5\n-17\n5\n0\n-32\n-30\n6\n15\n-3\n13\n2\n-36\n21\n-10\n-7\n-31\n-21\n-38\n-21\n-31\n-7\n-10\n21\n-36\n2\n13\n-3\n15\n6\n-30\n-32\n0\n5\n-17\n-5\n-20\n-1\n-9\n17\n16\n-12\n-6\n-27\n-14\n-28\n-8",
    "output": "139"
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
 }
];
