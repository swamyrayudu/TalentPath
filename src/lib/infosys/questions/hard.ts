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
  "slug": "balance-of-the-great-dome",
  "title": "Balance of the great dome",
  "slot": "hard",
  "topic": "DP over the difference of two sides",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The observatory of Rangapur has a dome that weighs many tons. It can turn only because of an old balance under the floor. The balance has a LEFT ARM and a RIGHT ARM, and iron blocks hang on both of them.\n\nThis year all blocks were taken down and cleaned. Now N blocks lie on the floor in a row. Each block has a LOAD in kg. The engineer Parth must hang them up again. He hangs each block on the LEFT ARM or on the RIGHT ARM, or he leaves it on the floor. A block cannot be cut, and an arm can carry any number of blocks. The number of blocks does not have to be the same on both arms.\n\nThe balance is STEADY if the sum of the LOADS on the LEFT ARM is equal to the sum of the LOADS on the RIGHT ARM. With two empty arms both sums are 0, and it is STEADY too.\n\nIn the store room there is a second block for each of the N blocks. It was made in another factory, so its LOAD can be different. It is called the TWIN of the block. Parth may do one EXCHANGE: he takes one block away and puts its TWIN in its place. Then this TWIN can be hung on an arm or left on the floor like any other block, and the old block goes to the store room. He may do at most one EXCHANGE, because the store room must be locked soon. It is also fine to do none.\n\nThe dome turns best if the arms are heavy. Among all ways to make the balance STEADY, find the largest possible sum of the LOADS on the LEFT ARM.",
  "plain": "You have N blocks. Put some on the left side, some on the right side, and leave the others out. Both sides must have the same sum. Before this you may replace one block, but not more than one, by its TWIN with another LOAD. Make the sum of one side as large as possible and print it. If nothing is possible, the answer is 0.",
  "note": "The TWIN does not come as an extra block. If the TWIN of block 3 is used, block 3 itself is gone. And the blocks do not all have to be used.",
  "input": "Line 1: N, the number of blocks.\nNext N lines: two integers each, the LOAD of the block and the LOAD of its TWIN.",
  "output": "One integer, the largest possible sum on the LEFT ARM.",
  "constraints": "1 ≤ N ≤ 60\n1 ≤ every LOAD ≤ 100",
  "explain": "Without an EXCHANGE the LOADS are 3, 9, 4, 20 and 6. The best that is possible then is 9 on one arm and 3 + 6 on the other arm.\nNow take the TWIN of block 1. Its LOAD is 5, and the LOADS are 5, 9, 4, 20 and 6.\nHang the block with 20 on the LEFT ARM, and 5 + 9 + 6 = 20 on the RIGHT ARM. The block with 4 stays on the floor.\nAll five LOADS together are 44 now, so the only larger sums could be 21 and 22. The arm with the 20 would need 1 or 2 more, and no block is so light.\nThe TWIN of block 2 also gives 20, because 3 + 7 + 4 + 6 = 20. The other three TWINS give at most 15. The answer is 20.",
  "tests": [
   {
    "input": "5\n3 5\n9 7\n4 4\n20 11\n6 2",
    "output": "20"
   },
   {
    "input": "2\n5 8\n8 5",
    "output": "8"
   }
  ],
  "approach": [
   "Trying every block on the left, on the right or on the floor gives far too many ways. Go through the blocks one by one and ask what must be remembered.",
   "Only the difference between the two arms matters for the future. If two plans have the same difference, keep only the one with the heavier arms. So store for each difference the largest sum of both arms together.",
   "A new block has three choices: the difference stays, it gets larger by the LOAD, or it gets smaller by the LOAD. In the last two cases the sum grows by the LOAD. Left and right can change their names, so it is enough to keep the difference without a sign.",
   "For the EXCHANGE keep two such tables: one for plans in which no TWIN was used, and one for plans in which the EXCHANGE is done. A TWIN moves a plan from the first table to the second table.",
   "At the end look at the difference 0 in both tables. The larger sum divided by 2 is the answer."
  ],
  "complexity": "O(N · S) time, O(S) space, S = sum of all LOADS (at most 6000)",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n = data[0]\n    none = -10 ** 9\n    size = sum(max(data[i], data[i + 1]) for i in range(1, 2 * n, 2)) + 1\n\n    def hang(old, new, load):\n        # old[d]: largest sum of both arms if the difference is d\n        for d in range(size):\n            s = old[d]\n            if s < 0:\n                continue\n            s += load\n            if d + load < size and new[d + load] < s:\n                new[d + load] = s\n            e = d - load if d >= load else load - d\n            if new[e] < s:\n                new[e] = s\n\n    first = [none] * size         # no exchange until now\n    first[0] = 0\n    second = [none] * size        # the exchange is done\n    for i in range(1, 2 * n, 2):\n        load, twin = data[i], data[i + 1]\n        new_first = first[:]\n        hang(first, new_first, load)\n        new_second = second[:]\n        hang(second, new_second, load)\n        hang(first, new_second, twin)\n        first, second = new_first, new_second\n    print(max(first[0], second[0]) // 2)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    static int size;\n\n    static void hang(int[] old, int[] now, int load) {\n        for (int d = 0; d < size; d++) {\n            if (old[d] < 0) continue;\n            int s = old[d] + load;\n            if (d + load < size) now[d + load] = Math.max(now[d + load], s);\n            int e = Math.abs(d - load);\n            now[e] = Math.max(now[e], s);\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt();\n        int[] load = new int[n], twin = new int[n];\n        size = 1;\n        for (int i = 0; i < n; i++) {\n            load[i] = in.nextInt();\n            twin[i] = in.nextInt();\n            size += Math.max(load[i], twin[i]);\n        }\n        int[] first = new int[size], second = new int[size];\n        Arrays.fill(first, -1);\n        Arrays.fill(second, -1);\n        first[0] = 0;\n        for (int i = 0; i < n; i++) {\n            int[] a = first.clone(), b = second.clone();\n            hang(first, a, load[i]);\n            hang(second, b, load[i]);\n            hang(first, b, twin[i]);\n            first = a;\n            second = b;\n        }\n        System.out.println(Math.max(first[0], second[0]) / 2);\n    }\n}"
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
  "slug": "filters-for-the-new-telescope",
  "title": "Filters for the new telescope",
  "slot": "hard",
  "topic": "Knapsack in groups with a small counter",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "On the hill of Girawali a new telescope is almost ready. It still needs glass filters, one for each kind of light. Sarojini, who looks after the money of the observatory, may spend at most B rupees on them.\n\nN filters are offered, and they come from F makers. Each filter is offered once, so it can be bought once or not at all. It has a PRICE in rupees and a SCORE, which the astronomers gave to it. A high SCORE means that the filter is more useful to them.\n\nThe makers live far away, so each of them wants a DISPATCH FEE for his van. The FEE is not the same for all makers. It is asked only once for one maker, also if Sarojini buys many filters from him. A maker from whom she buys nothing gets no money at all.\n\nThere is one more line in the letter which all makers have signed. If Sarojini buys at least M filters from the same maker, this maker is called a FRIEND of the observatory. A FRIEND sends his van free, so his DISPATCH FEE is not asked. She pays only the PRICES of his filters. The number M is the same for all makers.\n\nThe filters travel in wooden boxes, and the boxes cost nothing. The VALUE of an order is the sum of the SCORES of all filters that Sarojini buys. All PRICES and all FEES that are asked must together be at most B. She may also buy nothing, and then the VALUE is 0. Find the largest possible VALUE of an order.",
  "plain": "Choose some of the N filters so that the sum of their SCORES is as large as possible. You pay the PRICE of each chosen filter. For each maker from whom you chose 1 filter or more, but fewer than M, you also pay his FEE once. For a maker from whom you chose M filters or more you pay no FEE. The whole payment must be at most B. If you can buy nothing, the answer is 0.",
  "note": "One more filter can make the whole order cheaper, because the FEE goes away. So a filter with a very small SCORE can still be a good choice.",
  "input": "Line 1: B, the money of the observatory.\nLine 2: M, the number of filters that makes a maker a FRIEND.\nLine 3: F, the number of makers.\nNext F lines: one integer each, the DISPATCH FEE of maker 1, 2, ..., F.\nNext line: N, the number of filters.\nNext N lines: three integers each, the number of the maker (1 to F), the PRICE and the SCORE of a filter.",
  "output": "One integer, the largest possible VALUE of an order.",
  "constraints": "1 ≤ B ≤ 5000, 2 ≤ M ≤ 4, 1 ≤ F ≤ 100, 1 ≤ N ≤ 400\n0 ≤ FEE ≤ 5000, 1 ≤ PRICE ≤ 5000, 1 ≤ SCORE ≤ 1000000",
  "explain": "There are 30 rupees, and 3 filters make a maker a FRIEND. The FEES are 9 and 4.\nSarojini buys the filters 1, 3 and 4 from maker 1. He is a FRIEND now, so she pays only 10 + 9 + 8 = 27 rupees. The VALUE is 20 + 2 + 15 = 37.\nThe filters 1 and 4 alone cost 10 + 8 + 9 = 27 rupees too, because the FEE is asked, and the VALUE is only 35.\nWith filters of both makers, the best order that she can pay is 1 and 5. It costs 10 + 9 + 6 + 4 = 29 rupees and has the VALUE 29.\nThe two filters of maker 2 cost 12 + 6 + 4 = 22 rupees and have the VALUE 25. So the answer is 37.",
  "tests": [
   {
    "input": "30\n3\n2\n9\n4\n5\n1 10 20\n2 12 16\n1 9 2\n1 8 15\n2 6 9",
    "output": "37"
   },
   {
    "input": "12\n2\n2\n5\n1\n4\n1 8 40\n2 6 11\n1 7 30\n2 5 7",
    "output": "30"
   }
  ],
  "approach": [
   "Take the makers one after another. Keep a list BEST: for each amount of money b, the largest VALUE with at most b rupees from the makers that are finished.",
   "For one maker the FEE depends only on how many filters are taken from him, and it is enough to know 0, 1, ..., M - 1 or \"M and more\". So make M + 1 lists for him, one for each of these counts. The list for 0 is BEST.",
   "Go through his filters. A filter moves a plan from the count c to the count c + 1, and from \"M and more\" to \"M and more\". Do this from the highest count and the highest amount down, so that no filter is taken twice.",
   "At the end close this maker. Plans with 1 to M - 1 filters now pay the FEE, so they are read at b - FEE. Plans with 0 filters or with M and more pay nothing extra. The best of all of them for each b is the new BEST.",
   "After the last maker the answer is BEST for the amount B."
  ],
  "complexity": "O(N · M · B) time, O(M · B) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    b, m, f = data[0], data[1], data[2]\n    fees = data[3:3 + f]\n    n = data[3 + f]\n    items = [[] for _ in range(f)]\n    at = 4 + f\n    for i in range(n):\n        maker, price, score = data[at], data[at + 1], data[at + 2]\n        at += 3\n        items[maker - 1].append((price, score))\n    none = -10 ** 12\n    best = [0] * (b + 1)\n    for fee, group in zip(fees, items):\n        if not group:\n            continue\n        # layer[c]: c filters of this maker are taken, layer[m]: m or more\n        layer = [best] + [[none] * (b + 1) for _ in range(m)]\n        for price, score in group:\n            if price > b:\n                continue\n            for c in range(m, 0, -1):\n                before = layer[c - 1]\n                if c == m:\n                    before = list(map(max, before, layer[m]))\n                now = layer[c]\n                now[price:] = [x if x > y + score else y + score\n                               for x, y in zip(now[price:], before)]\n        new = list(map(max, best, layer[m]))\n        if fee <= b:\n            for c in range(1, m):\n                new[fee:] = map(max, new[fee:], layer[c])\n        best = new\n    print(best[b])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int b = next(), m = next(), f = next();\n        int[] fee = new int[f];\n        for (int i = 0; i < f; i++) fee[i] = next();\n        int n = next();\n        List<List<int[]>> items = new ArrayList<>();\n        for (int i = 0; i < f; i++) items.add(new ArrayList<>());\n        for (int i = 0; i < n; i++) {\n            int maker = next() - 1;\n            items.get(maker).add(new int[]{next(), next()});\n        }\n        long none = -1000000000000L;\n        long[] best = new long[b + 1];\n        for (int g = 0; g < f; g++) {\n            long[][] layer = new long[m + 1][b + 1];\n            layer[0] = best.clone();\n            for (int c = 1; c <= m; c++) Arrays.fill(layer[c], none);\n            for (int[] it : items.get(g)) {\n                int price = it[0], score = it[1];\n                for (int x = b; x >= price; x--) {\n                    layer[m][x] = Math.max(layer[m][x], layer[m][x - price] + score);\n                    for (int c = m; c >= 1; c--) {\n                        layer[c][x] = Math.max(layer[c][x], layer[c - 1][x - price] + score);\n                    }\n                }\n            }\n            for (int x = 0; x <= b; x++) {\n                best[x] = Math.max(best[x], layer[m][x]);\n                for (int c = 1; c < m && x >= fee[g]; c++) {\n                    best[x] = Math.max(best[x], layer[c][x - fee[g]]);\n                }\n            }\n        }\n        System.out.println(best[b]);\n    }\n}"
  }
 },
 {
  "slug": "oil-for-the-last-lighthouse",
  "title": "Oil for the last lighthouse",
  "slot": "hard",
  "topic": "Shortest ways from both ends, overlapping pieces",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "The big lighthouse of Jakhau has the number N. It stands at the end of the land, and it burns a lot of oil. The oil comes in a truck from the harbour, which has the number 1. Between them there are villages with the numbers 2 to N - 1.\n\nM roads join these N places. Each road joins two different places directly, it has a length in km, and the truck can use it in both directions. Two places can also be joined by more than one road, and then these are different roads, even if they have the same length.\n\nPhilomena, the oil officer, always sends the truck on a SHORT route. A route from place 1 to place N is called SHORT if no other route from 1 to N has a smaller total length. There can be several SHORT routes with the same total length, and the driver may take the one that he likes. Philomena does not know which one he takes.\n\nThis makes her afraid of the rain. A road is called a KEY road if every SHORT route uses it. When a KEY road is under water, the truck can not come on a SHORT route any more. In the same way, a village is called a KEY village if every SHORT route goes through it. The places 1 and N are not villages, so they never count as KEY villages.\n\nShe wants to put a guard at each KEY road and a tent in each KEY village, so she needs both numbers. Find how many KEY roads and how many KEY villages there are. If there is no way at all from place 1 to place N, print only -1.",
  "plain": "You have places and two-way roads with lengths. Look at all shortest routes from place 1 to place N. First count the roads that are part of every one of these routes. Then count the places between 1 and N that lie on every one of these routes. Print both numbers, or only -1 if you can not come from 1 to N.",
  "note": "A village can be a KEY village although no road beside it is a KEY road, for example if two SHORT routes meet there and part again. So the second number does not follow from the first one.",
  "input": "Line 1: N and M, the number of places and the number of roads.\nNext M lines: three integers U, V and L, a road between U and V with the length L km.",
  "output": "Two integers on one line, the number of KEY roads and the number of KEY villages. Or only -1.",
  "constraints": "2 ≤ N ≤ 30000, 0 ≤ M ≤ 60000\n1 ≤ U, V ≤ N, U ≠ V, 1 ≤ L ≤ 1000000000",
  "explain": "The smallest length is 22 km, and there are four SHORT routes.\nEach of them begins with the road from 1 to 2 (4 km). Then it goes over village 3 (3 + 6 km) or over village 4 (5 + 4 km) to village 5.\nFrom 5 to 6 there are two different roads with 2 km, and each can be used. At the end comes the road from 6 to 8 with 7 km. The way over village 7 is no SHORT route, it has 23 km.\nEvery SHORT route uses the roads 1 to 2 and 6 to 8, so there are 2 KEY roads.\nEvery SHORT route goes through the villages 2, 5 and 6, so there are 3 KEY villages.",
  "tests": [
   {
    "input": "8 10\n1 2 4\n2 3 3\n2 4 5\n3 5 6\n4 5 4\n5 6 2\n5 6 2\n6 8 7\n5 7 5\n7 8 5",
    "output": "2 3"
   },
   {
    "input": "4 4\n1 2 5\n2 4 5\n1 3 6\n3 4 4",
    "output": "0 0"
   }
  ],
  "approach": [
   "Calculate the shortest distance FRONT from place 1 to every place, and the shortest distance BACK from place N to every place. Let S be the shortest distance from 1 to N.",
   "A road from U to V lies on some SHORT route exactly when FRONT(U) + L + BACK(V) = S. A village X lies on some SHORT route exactly when FRONT(X) + BACK(X) = S.",
   "Now think of the truck on a line from km 0 to km S. A road of a SHORT route covers the piece from FRONT(U) to FRONT(V). Every SHORT route covers the whole line with its roads, without a gap.",
   "So a road is a KEY road exactly when no other piece overlaps its own piece. Sort the pieces by their start. Then compare the start of a piece with the largest end of all pieces before it, and its end with the start of the next piece.",
   "A village X is a KEY village exactly when no piece goes over its point FRONT(X) (it begins before and ends after it), and no other village of a SHORT route has the same point."
  ],
  "complexity": "O((N + M) log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    us, vs, ls = data[2::3], data[3::3], data[4::3]\n    road = [[] for _ in range(n + 1)]\n    for u, v, w in zip(us, vs, ls):\n        road[u].append((v, w))\n        road[v].append((u, w))\n    far = 10 ** 18\n\n    def distances(start):\n        dist = [far] * (n + 1)\n        dist[start] = 0\n        heap = [(0, start)]\n        while heap:\n            d, x = heappop(heap)\n            if d > dist[x]:\n                continue\n            for y, w in road[x]:\n                e = d + w\n                if e < dist[y]:\n                    dist[y] = e\n                    heappush(heap, (e, y))\n        return dist\n\n    front = distances(1)\n    back = distances(n)\n    s = front[n]\n    if s == far:\n        print(-1)\n        return\n    pieces = []\n    for u, v, w in zip(us, vs, ls):\n        if front[u] + w + back[v] == s:\n            pieces.append((front[u], front[v]))\n        elif front[v] + w + back[u] == s:\n            pieces.append((front[v], front[u]))\n    pieces.sort()\n    roads = 0\n    reach = [0]                       # reach[i]: largest end of the first i pieces\n    for i, (a, b) in enumerate(pieces):\n        if reach[-1] <= a and (i + 1 == len(pieces) or pieces[i + 1][0] >= b):\n            roads += 1\n        reach.append(max(reach[-1], b))\n    points = {}\n    for x in range(2, n):\n        if front[x] + back[x] == s:\n            points[front[x]] = points.get(front[x], 0) + 1\n    starts = [a for a, b in pieces]\n    villages = 0\n    for f, copies in points.items():\n        if copies == 1 and reach[bisect_left(starts, f)] <= f:\n            villages += 1\n    print(roads, villages)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static final long FAR = Long.MAX_VALUE / 4;\n    static int n, m;\n    static int[] u, v, w, head, next;\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        n = (int) in.nval;\n        in.nextToken();\n        m = (int) in.nval;\n        u = new int[m];\n        v = new int[m];\n        w = new int[m];\n        head = new int[n + 1];\n        next = new int[2 * m];\n        Arrays.fill(head, -1);\n        for (int i = 0; i < m; i++) {\n            in.nextToken();\n            u[i] = (int) in.nval;\n            in.nextToken();\n            v[i] = (int) in.nval;\n            in.nextToken();\n            w[i] = (int) in.nval;\n            next[2 * i] = head[u[i]];\n            head[u[i]] = 2 * i;\n            next[2 * i + 1] = head[v[i]];\n            head[v[i]] = 2 * i + 1;\n        }\n        long[] front = distances(1), back = distances(n);\n        long s = front[n];\n        if (s >= FAR) {\n            System.out.println(-1);\n            return;\n        }\n        List<long[]> pieces = new ArrayList<>();\n        for (int i = 0; i < m; i++) {\n            if (front[u[i]] + w[i] + back[v[i]] == s) pieces.add(new long[]{front[u[i]], front[v[i]], 1});\n            else if (front[v[i]] + w[i] + back[u[i]] == s) pieces.add(new long[]{front[v[i]], front[u[i]], 1});\n        }\n        List<Long> points = new ArrayList<>();\n        for (int x = 2; x < n; x++) if (front[x] + back[x] == s) points.add(front[x]);\n        pieces.sort((x, y) -> Long.compare(x[0], y[0]));\n        Collections.sort(points);\n        int roads = 0, villages = 0, size = pieces.size(), p = 0;\n        long reach = 0;\n        for (int i = 0; i < size; i++) {\n            long a = pieces.get(i)[0], b = pieces.get(i)[1];\n            // points up to a: only the pieces before i can go over them\n            for (; p < points.size() && points.get(p) <= a; p++) villages += alone(points, p, reach);\n            if (reach <= a && (i + 1 == size || pieces.get(i + 1)[0] >= b)) roads++;\n            reach = Math.max(reach, b);\n        }\n        for (; p < points.size(); p++) villages += alone(points, p, reach);\n        System.out.println(roads + \" \" + villages);\n    }\n\n    static int alone(List<Long> points, int p, long reach) {\n        long f = points.get(p);\n        if (p > 0 && points.get(p - 1) == f) return 0;\n        if (p + 1 < points.size() && points.get(p + 1) == f) return 0;\n        return reach <= f ? 1 : 0;\n    }\n\n    static long[] distances(int start) {\n        long[] dist = new long[n + 1];\n        Arrays.fill(dist, FAR);\n        dist[start] = 0;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{0, start});\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            int x = (int) top[1];\n            if (top[0] > dist[x]) continue;\n            for (int e = head[x]; e >= 0; e = next[e]) {\n                int y = (e & 1) == 0 ? v[e / 2] : u[e / 2];\n                long d = top[0] + w[e / 2];\n                if (d < dist[y]) {\n                    dist[y] = d;\n                    heap.add(new long[]{d, y});\n                }\n            }\n        }\n        return dist;\n    }\n}"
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
  "slug": "buses-for-the-fan-clubs",
  "title": "Buses for the fan clubs",
  "slot": "hard",
  "topic": "Earliest end for each number of clubs",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "After the last match of the season N fan clubs want to go from the stadium of Jamshedpur to the airport. The clubs stand at the gate in one line and are numbered from 1 to N. Club i has P persons. On the road beside the gate there are B buses, one behind the other, numbered from 1 to B. The number of SEATS is known for each bus. All flights leave at midnight.\n\nVikrant works at the gate and gives buses to clubs. A club gets one GROUP of buses. A GROUP is one bus, or two or more buses that stand directly one behind the other on the road. The GROUP must have a SEAT for each person of the club, so the SEATS of its buses together must be at least P. Not all SEATS must be used.\n\nThe free SEATS in the GROUP go to the guards of the stadium. But the guards always work in pairs, and a pair never separates. So the rule of the stadium says: no SEAT may stay empty, and each free SEAT must be taken by a guard whose partner sits in the same GROUP. There are more than enough pairs of guards for all buses. A GROUP without any free SEAT is fine too.\n\nThe order must be kept. If a club with a smaller number and a club with a larger number both get buses, then all buses of the first one must have smaller numbers than all buses of the second one. Vikrant may leave out some clubs, and these clubs take the night train. He may also leave out some buses, and these drive away empty. No bus can be used by two clubs.\n\nFind the largest number of clubs that can get a GROUP.",
  "plain": "You have a list of needs and a list of bus sizes, both in fixed order. Give a need one run of neighbouring buses. The sum of the run must be at least the need, and the sum minus the need must be an even number. Runs may not overlap and must come in the same order as the needs. Needs and buses can be left out. Serve as many needs as possible.",
  "note": "When the SEATS are enough, but the number of free SEATS is odd, one more bus or another first bus can help. And the next club in the line is not always the right one to serve.",
  "input": "Line 1: N and B, the number of clubs and the number of buses.\nNext N lines: one integer each, the number P of persons of club 1, club 2, up to club N.\nNext B lines: one integer each, the SEATS of bus 1, bus 2, up to bus B.",
  "output": "One integer, the largest number of clubs that can get a GROUP.",
  "constraints": "1 ≤ N ≤ 2000, 1 ≤ B ≤ 2000\n1 ≤ P ≤ 1000000, 1 ≤ SEATS ≤ 1000000",
  "explain": "The clubs have 8, 6, 8, 3, 4 persons. The buses have 6, 7, 2, 6, 4, 6, 2 SEATS.\nClub 2 gets bus 1: 6 SEATS for 6 persons. Club 3 gets the buses 3 and 4: 2 + 6 = 8 SEATS for 8 persons. Club 5 gets bus 5: 4 SEATS for 4 persons. So 3 clubs are possible.\nClub 4 with 3 persons can only use a GROUP with bus 2, because 7 is the only odd number of SEATS. Then only bus 1 is left for the clubs 1, 2 and 3, so again at most 3 clubs get buses.\nWithout club 4, all other clubs would be needed for 4. Club 1 can not use bus 1 alone (6 SEATS), and with bus 2 one free SEAT has no pair. So its GROUP can begin at bus 3 at the earliest, and the first good one is the buses 3 and 4.\nThen at most 4 + 6 + 2 = 12 SEATS are left for 6 + 8 + 4 = 18 persons. The answer is 3.",
  "tests": [
   {
    "input": "5 7\n8\n6\n8\n3\n4\n6\n7\n2\n6\n4\n6\n2",
    "output": "3"
   },
   {
    "input": "2 3\n3\n5\n4\n2\n8",
    "output": "0"
   }
  ],
  "approach": [
   "Pairs of guards take the free SEATS, so the number of free SEATS must be even. The sum of a GROUP and the number of persons must both be even or both be odd.",
   "Take one club. For each first bus find the nearest last bus with enough SEATS and an even rest. Add up the SEATS from the front of the road. Then we look for the first sum that is large enough and that is even or odd as we need it. Two moving pointers, one for even and one for odd sums, do this for all first buses together.",
   "For this club and each place on the road we now know the earliest place where its GROUP can end, if it begins at this place or later.",
   "Go through the clubs. For each number J keep the smallest number of buses from the front that is enough to serve J of the clubs so far. A new club is left out, or it makes J + 1 out of J.",
   "The answer is the largest J that can be reached."
  ],
  "complexity": "O(N x B + N x N) time, O(N + B) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, b = data[0], data[1]\n    need = data[2:2 + n]\n    seat = data[2 + n:2 + n + b]\n    total = [0]\n    for x in seat:\n        total.append(total[-1] + x)\n    none = b + 1\n    places = [[i for i in range(b + 1) if total[i] % 2 == w] for w in (0, 1)]\n    sums = [[total[i] for i in places[w]] + [10 ** 18] for w in (0, 1)]\n    for w in (0, 1):\n        places[w].append(none)\n    use = [0]                        # use[j]: fewest buses from the front to serve j clubs\n    for x in need:\n        # end[s]: smallest end of a group that begins behind s buses or later\n        end = [none] * (b + 2)\n        at = [0, 0]\n        for s in range(b + 1):\n            goal = total[s] + x\n            w = goal & 1\n            row = sums[w]\n            i = at[w]\n            while row[i] < goal:\n                i += 1\n            at[w] = i\n            end[s] = places[w][i]\n        low = none\n        for s in range(b, -1, -1):\n            if end[s] < low:\n                low = end[s]\n            else:\n                end[s] = low\n        new = end[use[-1]]\n        for j in range(len(use) - 1, 0, -1):\n            e = end[use[j - 1]]\n            if e < use[j]:\n                use[j] = e\n        if new < none:\n            use.append(new)\n    print(len(use) - 1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int b = (int) in.nval;\n        long[] need = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            need[i] = (long) in.nval;\n        }\n        long[] total = new long[b + 1];\n        for (int i = 1; i <= b; i++) {\n            in.nextToken();\n            total[i] = total[i - 1] + (long) in.nval;\n        }\n        int none = b + 1;\n        int[] use = new int[n + 1];\n        Arrays.fill(use, none);\n        use[0] = 0;\n        int[] end = new int[b + 2];\n        end[none] = none;\n        for (int c = 0; c < n; c++) {\n            int[] at = {0, 0};\n            for (int s = 0; s <= b; s++) {\n                long goal = total[s] + need[c];\n                int w = (int) (goal & 1);\n                while (at[w] <= b && (total[at[w]] < goal || (total[at[w]] & 1) != w)) at[w]++;\n                end[s] = at[w];\n            }\n            for (int s = b - 1; s >= 0; s--) end[s] = Math.min(end[s], end[s + 1]);\n            for (int j = c + 1; j > 0; j--) use[j] = Math.min(use[j], end[use[j - 1]]);\n        }\n        int ans = n;\n        while (use[ans] == none) ans--;\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-second-cup-of-the-season",
  "title": "The second cup of the season",
  "slot": "hard",
  "topic": "Next two larger values, share of each element",
  "reported": {
   "when": "Interview, 9 May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The sports stadium of Jabalpur is open on N days of the season, numbered from 1 to N. On every day a different team plays there, and at the end of the day the judges write the POINTS of this team on a board. The points of day i stay on the board until the season is over.\n\nMythili is the manager of the stadium. She wants to sell the season in parts. A SERIES is a group of days that follow each other without a gap. It must have at least 2 days, because nobody comes to a SERIES with only one team, and it can have at most M days, because the hotel beside the stadium gives rooms for M days and not longer. Two SERIES are different if they begin or end on different days. They may have days in common.\n\nIn every SERIES there are two cups. The gold cup goes to the team with the most POINTS in this SERIES. The silver cup goes to the best of all the other teams of the SERIES. So when two or more teams share the highest POINTS, one of them gets the gold cup and another one of them gets the silver cup. The SILVER NUMBER of a SERIES is the number of POINTS of the team with the silver cup. The colour of the cups is only paint.\n\nMythili writes down the SILVER NUMBER of every possible SERIES. Find the sum of all these numbers.",
  "plain": "You have a row of N numbers. Look at every group of neighbours with at least 2 and at most M numbers. In each group take the second largest number. If the largest number is there two times, the second largest is the same number. Print the sum over all groups.",
  "note": "Equal POINTS count separately: in the SERIES 7, 7, 3 the SILVER NUMBER is 7 and not 3. And a SERIES longer than M days is not counted.",
  "input": "Line 1: N, the number of days.\nLine 2: M, the largest number of days in a SERIES.\nNext N lines: one integer each, the POINTS of day 1, day 2, up to day N.",
  "output": "One integer, the sum of the SILVER NUMBERS of all SERIES.",
  "constraints": "2 ≤ N ≤ 100000\n2 ≤ M ≤ N, 0 ≤ POINTS ≤ 1000000",
  "explain": "The POINTS are 4, 7, 7, 2, 5 and a SERIES has 2 or 3 days.\nSERIES with 2 days: (4, 7) gives 4, (7, 7) gives 7, (7, 2) gives 2, (2, 5) gives 2. Together 15.\nSERIES with 3 days: (4, 7, 7) gives 7, (7, 7, 2) gives 7, (7, 2, 5) gives 5. Together 19.\nThe sum is 15 + 19 = 34.",
  "tests": [
   {
    "input": "5\n3\n4\n7\n7\n2\n5",
    "output": "34"
   },
   {
    "input": "4\n4\n3\n9\n1\n6",
    "output": "20"
   }
  ],
  "approach": [
   "Ask for each day in how many SERIES it gives the SILVER NUMBER. For equal POINTS say that the later day is the larger one, so that exactly one day is counted.",
   "Day i has the silver cup if exactly one larger day is inside. This larger day is the nearest larger one on the left or the nearest larger one on the right. The second larger day on that side must stay outside.",
   "Find these four days with a chain of all days: go from the smallest day to the largest one, read the two neighbours on each side in the chain, then take the day out of the chain.",
   "Now the first day of the SERIES lies in one range and the last day in another range. Count the pairs with a length of at most M with the formula 1 + 2 + 3 + ... and take away the pairs that leave the ranges.",
   "Multiply each count by the POINTS and add up."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    a = [0] + data[2:2 + n]\n    prv = [i - 1 for i in range(n + 2)]\n    nxt = [i + 1 for i in range(n + 2)]\n    prv[0] = 0\n    nxt[n + 1] = n + 1\n\n    def pairs(x, y, t):\n        # u from 0 to x - 1, v from 0 to y - 1, u + v at most t\n        if t < 0 or x == 0 or y == 0:\n            return 0\n        res = (t + 1) * (t + 2)\n        if t >= x:\n            res -= (t - x + 1) * (t - x + 2)\n        if t >= y:\n            res -= (t - y + 1) * (t - y + 2)\n        if t >= x + y:\n            res += (t - x - y + 1) * (t - x - y + 2)\n        return res // 2\n\n    total = 0\n    for i in sorted(range(1, n + 1), key=a.__getitem__):\n        l1 = prv[i]\n        r1 = nxt[i]\n        ways = 0\n        if l1 > 0:\n            ways += pairs(l1 - prv[l1], r1 - i, m - (i - l1 + 1))\n        if r1 <= n:\n            ways += pairs(nxt[r1] - r1, i - l1, m - (r1 - i + 1))\n        total += ways * a[i]\n        nxt[l1] = r1\n        prv[r1] = l1\n        if l1 == 0:\n            prv[0] = 0\n        if r1 == n + 1:\n            nxt[n + 1] = n + 1\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static long tri(long t) {\n        return t < 0 ? 0 : (t + 1) * (t + 2) / 2;\n    }\n\n    static long pairs(long x, long y, long t) {\n        return tri(t) - tri(t - x) - tri(t - y) + tri(t - x - y);\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        long[] key = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            key[i] = (long) in.nval * 1000000L + i + 1;\n        }\n        Arrays.sort(key);\n        int[] prv = new int[n + 2], nxt = new int[n + 2];\n        for (int i = 0; i <= n + 1; i++) {\n            prv[i] = Math.max(0, i - 1);\n            nxt[i] = Math.min(n + 1, i + 1);\n        }\n        long total = 0;\n        for (long c : key) {\n            int i = (int) (c % 1000000L);\n            long value = c / 1000000L;\n            int l = prv[i], r = nxt[i];\n            long ways = 0;\n            if (l > 0) ways += pairs(l - prv[l], r - i, m - (i - l + 1));\n            if (r <= n) ways += pairs(nxt[r] - r, i - l, m - (r - i + 1));\n            total += ways * value;\n            nxt[l] = r;\n            prv[r] = l;\n        }\n        System.out.println(total);\n    }\n}"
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
  "slug": "old-coins-at-the-museum",
  "title": "Old coins at the museum",
  "slot": "hard",
  "topic": "Table over days, finished deals and three states",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Beside the museum of Bilaspur there is a small market for one kind of old silver coin. All these coins look the same, and nobody can say which one is which. Jitendra knows the PRICE of one coin for each of the next N days, numbered from 1 to N.\n\nHe earns money with DEALS, and there are two kinds of them. In a STRAIGHT DEAL he buys one coin on some day and sells it on a later day. He earns the second PRICE minus the first PRICE. In a BORROWED DEAL he has no coin at first. He borrows one coin from the museum and sells it on the same day. On a later day he buys one coin in the market and gives it back to the museum at once. He earns the PRICE of the day of the sale minus the PRICE of the day on which he buys. The museum also wants R rupees for every night between these two days.\n\nJitendra makes one DEAL after another. A new DEAL, of any kind, can begin only on a later day than the last day of the DEAL before it. After a BORROWED DEAL the museum checks the coin, and this takes G more days. So if a BORROWED DEAL ends on day E, the next DEAL can begin on day E + G + 1 or later. After a STRAIGHT DEAL there is no such check. The coins are kept in green boxes.\n\nHis market card is good for at most K DEALS. He may also make fewer, or none, and he can lose money in a DEAL. He always has enough money to buy a coin. A DEAL must be finished on day N at the latest, but the check after his last DEAL may take longer than day N. Find the largest amount of money that he can earn in total.",
  "plain": "You know the price of a thing for N days. A deal takes two different days. Either you buy first and sell later, or you sell first and buy back later. The second kind costs R for each night, and after it you must wait G days more. Deals may not overlap and may not share a day. Make at most K deals and earn as much as possible.",
  "note": "Two DEALS may not even share one day: a DEAL that ends on day 4 and a DEAL that begins on day 4 do not go together. The G days of waiting come only after a BORROWED DEAL.",
  "input": "Line 1: N, the number of days.\nLine 2: K, the largest number of DEALS.\nLine 3: R, the rupees per night for a borrowed coin.\nLine 4: G, the days that the museum needs to check a coin.\nNext N lines: one integer each, the PRICE on day 1, day 2, up to day N.",
  "output": "One integer, the largest amount of money that he can earn. It is 0 if no DEAL is good.",
  "constraints": "1 ≤ N ≤ 10000, 1 ≤ K ≤ 100\n0 ≤ R ≤ 1000000, 0 ≤ G ≤ N, 1 ≤ PRICE ≤ 1000000",
  "explain": "The PRICES are 5, 12, 14, 6, 3, 4, 9, 8. He may make 2 DEALS.\nSTRAIGHT DEAL: he buys on day 1 for 5 and sells on day 2 for 12. He earns 7.\nBORROWED DEAL: he sells on day 3 for 14 and buys on day 5 for 3. There are 2 nights for 1 rupee each. He earns 14 - 3 - 2 = 9.\nTogether this is 7 + 9 = 16.\nTo sell on day 3 for 14 in the first DEAL and also begin the second DEAL on day 3 would give 9 + 9 = 18, but two DEALS may not share a day. No allowed plan gives more than 16.",
  "tests": [
   {
    "input": "8\n2\n1\n1\n5\n12\n14\n6\n3\n4\n9\n8",
    "output": "16"
   },
   {
    "input": "6\n3\n0\n0\n2\n9\n9\n4\n8\n1",
    "output": "19"
   }
  ],
  "approach": [
   "Go through the days and keep three rows of numbers. For each count J of finished DEALS: the best money when he is FREE to begin, when he HOLDS a coin, and when he OWES a coin to the museum.",
   "On each day he can finish a STRAIGHT DEAL: HOLDS with J plus the PRICE. This makes him FREE with J + 1 from the next day.",
   "He can finish a BORROWED DEAL: OWES with J minus the PRICE and minus the nights. This result goes into a waiting list and comes into FREE only G days later.",
   "He can begin a DEAL only from the FREE value of this day, so a result of today must not be used today.",
   "For the nights, add R x day when the coin is borrowed and take away R x day when it is given back. So no second loop over days is needed."
  ],
  "complexity": "O(N x K) time, O(G x K) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, rent, g = data[:4]\n    price = data[4:4 + n]\n    k = min(k, n // 2)\n    low = -10 ** 15\n    free = [0] * (k + 1)          # at most j deals finished\n    hold = [low] * (k + 1)\n    owe = [low] * (k + 1)\n    later = []                    # results of borrowed deals, day by day\n    for d in range(n):\n        x = price[d]\n        y = x + rent * d\n        back = [low] + [v - y for v in owe]\n        later.append(back)\n        wait = None\n        if d >= g:\n            wait = later[d - g]\n            later[d - g] = None\n        # finish a straight deal today, free from tomorrow on\n        done = [low] + [v + x for v in hold]\n        hold = [a if a > b - x else b - x for a, b in zip(hold, free)]\n        owe = [a if a > b + y else b + y for a, b in zip(owe, free)]\n        free = [a if a > b else b for a, b in zip(free, done)]\n        if wait:\n            free = [a if a > b else b for a, b in zip(free, wait)]\n    ans = max(free)\n    for back in later:\n        if back:\n            ans = max(ans, max(back[:k + 1]))\n    print(ans)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        long rent = (long) in.nval;\n        in.nextToken();\n        int g = (int) in.nval;\n        long low = -1000000000000000L;\n        long[] free = new long[k + 1], hold = new long[k + 1], owe = new long[k + 1];\n        Arrays.fill(hold, low);\n        Arrays.fill(owe, low);\n        long[][] back = new long[n][k + 1];\n        long ans = 0;\n        for (int d = 0; d < n; d++) {\n            in.nextToken();\n            long x = (long) in.nval, y = x + rent * d;\n            back[d][0] = low;\n            for (int j = 0; j < k; j++) {\n                back[d][j + 1] = owe[j] - y;\n                ans = Math.max(ans, back[d][j + 1]);\n            }\n            for (int j = k; j >= 0; j--) {\n                long f = free[j];\n                if (j > 0) free[j] = Math.max(free[j], hold[j - 1] + x);\n                if (d >= g) free[j] = Math.max(free[j], back[d - g][j]);\n                ans = Math.max(ans, free[j]);\n                hold[j] = Math.max(hold[j], f - x);\n                owe[j] = Math.max(owe[j], f + y);\n            }\n        }\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "the-museum-with-closed-halls",
  "title": "The museum with closed halls",
  "slot": "hard",
  "topic": "Products around each part of a tree",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The new museum of Madikeri is built into a hill. It has N halls, numbered from 1 to N, and N - 1 doors. Each door joins two halls. From hall 1, where the visitors come in, there is exactly one way to each other hall if nobody goes through the same door twice. On this way, the hall directly before hall X is called the GATE HALL of X. Hall 1 has no GATE HALL.\n\nThe halls BEHIND X are X itself and all halls that a visitor can reach only by going through X.\n\nIn each hall there is a small box with a CODE, a whole number above 0. The guard, Mrs. Roopa, reads the CODES in the evening and calculates one number for the whole museum. The boxes were a gift of an old watch maker.\n\nSometimes one hall must be repaired. If hall X is under repair, X and all other halls BEHIND X are closed. The workers also put their machines into the GATE HALL of X, so the box there cannot be read. All other halls stay open, also the other halls that are joined to the GATE HALL. The SEAL of X is calculated from the open halls in which the box can be read. Mrs. Roopa multiplies the CODES of all these halls, divides the product by M and takes the remainder. If there is no such hall at all, the SEAL is 1.\n\nMrs. Roopa wants to be ready for each repair. Only one hall is under repair at a time, and hall 1 is never under repair. Find the sum of the SEALS of hall 2, hall 3, up to hall N. This sum itself is not divided by M.",
  "plain": "You have a tree with a number in each place, and place 1 is the top. For each place X except the top, multiply all numbers of the tree, but without X, without everything below X, and without the place directly above X. Take the remainder of this product by M. Add up these remainders for all X from 2 to N.",
  "note": "M does not have to be a prime number, and a CODE can have a common divisor with M. So you cannot take the product of everything and divide some CODES out again.",
  "input": "Line 1: N, the number of halls.\nLine 2: M, the number by which the products are divided.\nNext N lines: one integer each, the CODE of hall 1, hall 2, up to hall N.\nNext N - 1 lines: two integers A and B each, a door between hall A and hall B. The doors come in any order, and so do A and B.",
  "output": "One integer, the sum of the SEALS of the halls 2 to N.",
  "constraints": "2 ≤ N ≤ 100000\n2 ≤ M ≤ 1000000000, 1 ≤ CODE ≤ 1000000000",
  "explain": "Hall 1 is the GATE HALL of 2 and 3, hall 2 is the GATE HALL of 4 and 5, and hall 3 is the GATE HALL of 6. M is 10.\nHall 2: the halls 2, 4, 5 are closed and box 1 cannot be read. 7 x 6 = 42, the SEAL is 2.\nHall 3: the halls 3 and 6 are closed and box 1 cannot be read. 4 x 2 x 9 = 72, the SEAL is 2.\nHall 4: 3 x 7 x 9 x 6 = 1134 gives 4. Hall 5: 3 x 7 x 2 x 6 = 252 gives 2. Hall 6: 3 x 4 x 2 x 9 = 216 gives 6.\nThe sum is 2 + 2 + 4 + 2 + 6 = 16.",
  "tests": [
   {
    "input": "6\n10\n3\n4\n7\n2\n9\n6\n1 2\n3 1\n2 4\n5 2\n3 6",
    "output": "16"
   },
   {
    "input": "4\n6\n5\n2\n3\n4\n4 1\n4 3\n2 4",
    "output": "8"
   }
  ],
  "approach": [
   "Walk through the museum from hall 1 and write down the GATE HALL of each hall, and the order in which the halls are found.",
   "Go through this order from the back. For each hall calculate INSIDE, the product of all CODES BEHIND it.",
   "Now go from the front. OUTSIDE of a hall is the product of all CODES that are not BEHIND it. For hall 1 it is 1.",
   "The SEAL of X is the OUTSIDE of its GATE HALL times the INSIDE of all other halls with the same GATE HALL. The OUTSIDE of X is this SEAL times the CODE of the GATE HALL.",
   "Dividing is not allowed here. So for halls with the same GATE HALL, multiply once from the first to the last and once from the last to the first. Each hall takes the product before it and the product after it.",
   "Take the remainder by M after each multiplication."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    code = [0] + data[2:2 + n]\n    near = [[] for _ in range(n + 1)]\n    for i in range(2 + n, 2 + n + 2 * (n - 1), 2):\n        a, b = data[i], data[i + 1]\n        near[a].append(b)\n        near[b].append(a)\n    gate = [0] * (n + 1)\n    order = [1]\n    for x in order:\n        for y in near[x]:\n            if y != gate[x]:\n                gate[y] = x\n                order.append(y)\n    inside = [c % m for c in code]\n    front = [1] * (n + 1)            # product of the brothers before this hall\n    back = [1] * (n + 1)             # product of the brothers after it\n    run = [1] * (n + 1)\n    for i in range(n - 1, 0, -1):\n        x = order[i]\n        g = gate[x]\n        # everything behind x is ready, because it comes later in the order\n        v = inside[x] * run[x] % m\n        inside[x] = v\n        back[x] = run[g]\n        run[g] = run[g] * v % m\n    run = [1] * (n + 1)\n    outside = [1] * (n + 1)\n    total = 0\n    for i in range(1, n):\n        x = order[i]\n        g = gate[x]\n        seal = outside[g] * run[g] % m * back[x] % m\n        run[g] = run[g] * inside[x] % m\n        total += seal\n        outside[x] = seal * code[g] % m\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long m = (long) in.nval;\n        long[] code = new long[n + 1];\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            code[i] = (long) in.nval % m;\n        }\n        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];\n        int cnt = 0;\n        for (int i = 1; i < n; i++) {\n            in.nextToken();\n            int a = (int) in.nval;\n            in.nextToken();\n            int b = (int) in.nval;\n            to[++cnt] = b;\n            next[cnt] = head[a];\n            head[a] = cnt;\n            to[++cnt] = a;\n            next[cnt] = head[b];\n            head[b] = cnt;\n        }\n        int[] gate = new int[n + 1], order = new int[n];\n        order[0] = 1;\n        int size = 1;\n        for (int i = 0; i < size; i++) {\n            int x = order[i];\n            for (int e = head[x]; e > 0; e = next[e])\n                if (to[e] != gate[x]) {\n                    gate[to[e]] = x;\n                    order[size++] = to[e];\n                }\n        }\n        long[] inside = new long[n + 1], back = new long[n + 1], run = new long[n + 1], outside = new long[n + 1];\n        Arrays.fill(run, 1);\n        for (int i = n - 1; i > 0; i--) {\n            int x = order[i], g = gate[x];\n            inside[x] = code[x] * run[x] % m;\n            back[x] = run[g];\n            run[g] = run[g] * inside[x] % m;\n        }\n        Arrays.fill(run, 1);\n        outside[1] = 1;\n        long total = 0;\n        for (int i = 1; i < n; i++) {\n            int x = order[i], g = gate[x];\n            long seal = outside[g] * run[g] % m * back[x] % m;\n            run[g] = run[g] * inside[x] % m;\n            total += seal;\n            outside[x] = seal * code[g] % m;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-number-on-the-locker",
  "title": "The number on the locker",
  "slot": "hard",
  "topic": "Digit pairs from outside to inside, remainders",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Under the football stadium of Imphal there is a hall with a great many lockers. Each locker has a number with exactly L digits, and the first digit is never 0. Some of the lockers are very old. The hall was painted again last summer, and on the paper of the manager, Mr. Dhanush, some digits of a locker number can no longer be read. In the place of such a digit he writes a question mark.\n\nHe remembers what the builder told him about this locker. Its number is a MIRROR NUMBER: when it is read from right to left, it is the same number. It is also a FAIR NUMBER: when it is divided by M, nothing is left over.\n\nThere is one more thing. The digits are small wheels of metal, and the wheels that stand directly beside each other have a common spring. So the number is SOFT. This means that for every two digits that are direct neighbours, the difference between the larger digit and the smaller digit is at most D. For example, 4 and 4 have the difference 0, and 0 and 9 have the difference 9. The spring is made of steel.\n\nMr. Dhanush puts one digit from 0 to 9 in the place of each question mark. The digits that he can still read stay as they are. He wants to know how many different numbers are possible for this locker. A possible number follows everything that was said above: it does not begin with 0, it is a MIRROR NUMBER, it is a FAIR NUMBER, and it is SOFT. The number of possible numbers can be huge, so print the remainder after you divide it by 1000000007.",
  "plain": "You get a word of digits and question marks. Put a digit in place of each question mark. Count the results that do not begin with 0, read the same from both sides, can be divided by M, and in which two neighbouring digits never differ by more than D. Print the count modulo 1000000007.",
  "note": "A question mark is not free if the digit on the other side of the number can be read. And if L is odd, the digit in the middle stands there only once.",
  "input": "Line 1: M, the number by which the locker number is divided.\nLine 2: D, the largest difference between two neighbouring digits.\nLine 3: the locker number, L characters. Each one is a digit or the character ?.",
  "output": "One integer, the number of possible locker numbers modulo 1000000007.",
  "constraints": "1 ≤ L ≤ 1000\n1 ≤ M ≤ 60, 0 ≤ D ≤ 9",
  "explain": "The number has 6 digits and the second digit is 3. As a MIRROR NUMBER it looks like a 3 b b 3 a.\nIt must be SOFT with D = 2, so a and b are digits from 1 to 5. It must be a FAIR NUMBER for M = 6, so the last digit a is 2 or 4.\nWith a = 2 the possible numbers are 231132 = 6 x 38522 and 234432 = 6 x 39072.\nWith a = 4 they are 432234 = 6 x 72039 and 435534 = 6 x 72589.\nNumbers like 237732 can be divided by 6 too, but 3 and 7 have the difference 4. So the answer is 4.",
  "tests": [
   {
    "input": "6\n2\n?3????",
    "output": "4"
   },
   {
    "input": "4\n9\n??",
    "output": "2"
   }
  ],
  "approach": [
   "Digit number I from the left and digit number I from the right must be equal. So choose both at the same time, from the outside to the middle. If one of them can be read, or both, only this digit is possible.",
   "A chosen pair with the digit X adds X x (10^a + 10^b) to the number, where a and b are its two places. Only the remainder by M is important.",
   "Keep a table: for each last chosen digit and each remainder, in how many ways can we get there.",
   "For the next pair, the new digit may differ from the last digit by at most D. The first pair must not be 0.",
   "If L is odd, the last step is one single digit with 10^a only. At the end add the ways with remainder 0."
  ],
  "complexity": "O(L x M x 100) time, O(M x 10) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    m, d, s = int(data[0]), int(data[1]), data[2]\n    mod = 10 ** 9 + 7\n    n = len(s)\n    power = [1 % m] * n\n    for i in range(1, n):\n        power[i] = power[i - 1] * 10 % m\n    table = None\n    for i in range((n + 1) // 2):\n        j = n - 1 - i\n        weight = power[i] if i == j else power[i] + power[j]\n        new = [[0] * m for _ in range(10)]\n        for x in range(10):\n            c = str(x)\n            if s[i] != '?' and s[i] != c or s[j] != '?' and s[j] != c:\n                continue\n            add = x * weight % m\n            if i == 0:\n                if x:\n                    new[x][add] = 1\n                continue\n            rows = table[max(0, x - d):x + d + 1]\n            ways = [v % mod for v in map(sum, zip(*rows))]\n            # the way with remainder q goes to remainder q + add\n            new[x] = ways[m - add:] + ways[:m - add]\n        table = new\n    print(sum(row[0] for row in table) % mod)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int m = Integer.parseInt(in.readLine().trim());\n        int d = Integer.parseInt(in.readLine().trim());\n        String s = in.readLine().trim();\n        long mod = 1000000007L;\n        int n = s.length();\n        int[] power = new int[n];\n        power[0] = 1 % m;\n        for (int i = 1; i < n; i++) power[i] = power[i - 1] * 10 % m;\n        long[][] table = new long[10][m];\n        for (int i = 0; i < (n + 1) / 2; i++) {\n            int j = n - 1 - i;\n            int weight = i == j ? power[i] : power[i] + power[j];\n            long[][] now = new long[10][m];\n            for (int x = 0; x < 10; x++) {\n                char c = (char) ('0' + x);\n                if (s.charAt(i) != '?' && s.charAt(i) != c) continue;\n                if (s.charAt(j) != '?' && s.charAt(j) != c) continue;\n                int add = x * weight % m;\n                if (i == 0) {\n                    if (x > 0) now[x][add] = 1;\n                    continue;\n                }\n                for (int y = Math.max(0, x - d); y <= Math.min(9, x + d); y++)\n                    for (int q = 0; q < m; q++) {\n                        int t = q + add < m ? q + add : q + add - m;\n                        now[x][t] += table[y][q];\n                    }\n                for (int q = 0; q < m; q++) now[x][q] %= mod;\n            }\n            table = now;\n        }\n        long ans = 0;\n        for (int x = 0; x < 10; x++) ans += table[x][0];\n        System.out.println(ans % mod);\n    }\n}"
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
  "slug": "coins-over-the-counter",
  "title": "Coins over the counter",
  "slot": "hard",
  "topic": "Two coin tables, own coins and change",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Murli buys cardamom in a small spice store in the hills of Idukki. The price is T rupees. In this part of the country there are K kinds of old coins, and no two kinds have the same WORTH. Murli and the owner of the store, Malleswari, use only these coins. There are no paper notes and no other coins.\n\nMurli has only a small bag. For each kind he knows how many coins of this kind are in it. This number is the STOCK, and it can also be 0. He can give some of the coins from the bag to Malleswari, but of no kind more than his STOCK.\n\nIf he gives more than T rupees, Malleswari gives him back exactly the money that is too much. She also uses only coins of the K kinds, but she has a very large box below the counter. So she never has too few coins of any kind. First Murli gives all his coins at one time, and after that Malleswari gives all her coins at one time. She may give back a coin of a kind that he has just given to her.\n\nEvery coin that goes over the counter, in one direction or in the other direction, must be tested on an old scale, and this is slow. The TRAFFIC is the number of coins that Murli gives plus the number of coins that Malleswari gives back. At the end the store must have exactly T rupees more than before. Find the smallest possible TRAFFIC. If it is not possible to pay the price in this way, print -1.",
  "plain": "You must pay exactly T. You have some coins, and of each kind only a certain number. You may pay too much, and then you get change from the same kinds of coins. The shop has as many coins as it wants. Make the number of coins that you give plus the number of coins that you get back as small as possible. Print this number, or -1.",
  "note": "Paying exactly without change is not always the best way, also when it is possible. And only the coins of Murli are limited, not the coins of Malleswari.",
  "input": "Line 1: T, the price in rupees.\nLine 2: K, the number of kinds of coins.\nNext K lines: two integers each, the WORTH of a kind and the STOCK of this kind in the bag.",
  "output": "One integer, the smallest TRAFFIC, or -1.",
  "constraints": "1 ≤ T ≤ 10000, 1 ≤ K ≤ 50\n1 ≤ WORTH ≤ 100, 0 ≤ STOCK ≤ 1000\nAll WORTHS are different.",
  "explain": "The price is 37 rupees. Murli can pay it exactly with 20 + 9 + 5 + 3. These are 4 coins.\nBut he can also give 20 + 20 = 40 rupees, and Malleswari gives him one coin of 3 rupees back. The store has 37 rupees more, and the TRAFFIC is 2 + 1 = 3.\nA TRAFFIC of 2 would work with one coin of 40 and one coin of 3 back, but his STOCK of the 40 rupee coin is 0.\nThere is no coin of 37 rupees, so one coin is not enough. No other two coins make 37, not as a sum and not as money given minus money back. So the answer is 3.",
  "tests": [
   {
    "input": "37\n5\n3 2\n5 1\n9 1\n20 2\n40 0",
    "output": "3"
   },
   {
    "input": "11\n2\n4 9\n6 9",
    "output": "-1"
   }
  ],
  "approach": [
   "Let Murli give the sum X. Then the TRAFFIC is the fewest coins for X from the bag plus the fewest coins for X - T from the box. Try every X from T upwards.",
   "How large can X be? If the change is more than M · M, where M is the largest WORTH, then some coins that he gives and some coins that he gets have the same sum. Both can stay where they are. So X goes only up to T + M · M.",
   "For the box, make a table with the fewest coins for each sum. Each kind can be used again and again.",
   "For the bag, the number of coins is limited. Adding the coins of a kind one by one is too slow. Put them into packs of 1, 2, 4, 8 and so on, and one last pack with the rest. With these packs every number from 0 to STOCK can be built.",
   "Each pack is used one time or not at all, so go through its sums from large to small."
  ],
  "complexity": "O((T + M²) · K · log STOCK) time, O(T + M²) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    t, k = data[0], data[1]\n    kinds = [(data[i], data[i + 1]) for i in range(2, 2 + 2 * k, 2)]\n    big = max(w for w, h in kinds)\n    extra = big * big\n    size = t + extra\n    far = 10 ** 9\n    box = [far] * (extra + 1)\n    box[0] = 0\n    for w, h in kinds:\n        for x in range(w, extra + 1):\n            v = box[x - w] + 1\n            if v < box[x]:\n                box[x] = v\n    bag = [far] * (size + 1)\n    bag[0] = 0\n    for w, h in kinds:\n        h = min(h, size // w)\n        pack = 1\n        while h > 0:\n            c = min(pack, h)\n            h -= c\n            pack *= 2\n            s = c * w\n            if s <= size:\n                bag[s:] = [x if x <= y + c else y + c for x, y in zip(bag[s:], bag)]\n    best = min(x + y for x, y in zip(bag[t:], box))\n    print(best if best < far else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int t = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        int[] w = new int[k], h = new int[k];\n        int big = 0;\n        for (int i = 0; i < k; i++) {\n            in.nextToken();\n            w[i] = (int) in.nval;\n            in.nextToken();\n            h[i] = (int) in.nval;\n            big = Math.max(big, w[i]);\n        }\n        int extra = big * big, size = t + extra, far = 100000000;\n        int[] box = new int[extra + 1], bag = new int[size + 1];\n        Arrays.fill(box, far);\n        Arrays.fill(bag, far);\n        box[0] = 0;\n        bag[0] = 0;\n        for (int i = 0; i < k; i++) {\n            for (int x = w[i]; x <= extra; x++) box[x] = Math.min(box[x], box[x - w[i]] + 1);\n            int left = h[i];\n            for (int pack = 1; left > 0; pack *= 2) {\n                int c = Math.min(pack, left);\n                left -= c;\n                int s = c * w[i];\n                for (int x = size; x >= s; x--) bag[x] = Math.min(bag[x], bag[x - s] + c);\n            }\n        }\n        int best = far;\n        for (int x = 0; x <= extra; x++) best = Math.min(best, bag[t + x] + box[x]);\n        System.out.println(best < far ? best : -1);\n    }\n}"
  }
 },
 {
  "slug": "the-call-sign-in-the-noise",
  "title": "The call sign in the noise",
  "slot": "hard",
  "topic": "Common word from both ends, fixed middle",
  "reported": {
   "when": "2 August 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8436797/"
  },
  "statement": "A small radio station near Kasaragod sends a secret message every night. The MESSAGE is one word of small letters, without spaces. This night there is a thunderstorm, and the noise puts wrong letters between the right ones. The noise can only add letters. It never takes a letter away, and it never changes one.\n\nTwo men in two villages listen to the station, and each one writes down every letter that he hears. Achyut has the word S on his paper. Edathil has the word T. The noise was different in the two villages, so the two words are mostly different, and they can have different lengths too. A word is called POSSIBLE if it can be the MESSAGE for both men. This means that you can get it from S by crossing out some letters, and that you can also get it from T by crossing out some letters. Crossing out no letter at all is allowed too. The letters that are left always keep their order.\n\nThere is one more thing that they know for sure. The station puts its call sign P into every MESSAGE. In the MESSAGE the letters of P stand directly one after another, with no other letter between them. On some nights the call sign is sent from its last letter to its first letter, because the machine reads the tape from the wrong end. Then P stands in the MESSAGE backwards, also in one piece. Nobody knows which of the two it was this night. The rest of the MESSAGE can be anything, and there can be letters before the call sign and after it.\n\nA POSSIBLE word that has the call sign in one of these two ways is called TRUE. Find the number of letters of the longest TRUE word. If there is no TRUE word, print -1.",
  "plain": "You have two words S and T. Cross out letters in both, so that the same word is left in both. This common word must contain P, or P written backwards, as one piece without gaps. Make the common word as long as possible. Print its length, or -1 if it cannot be done.",
  "note": "The call sign must be one piece in the MESSAGE, not on the papers. On the papers there can be noise letters between its letters. And it does not help to find the longest common word first, because this one may not contain the call sign.",
  "input": "Line 1: S, the word of Achyut.\nLine 2: T, the word of Edathil.\nLine 3: P, the call sign.",
  "output": "One integer, the length of the longest TRUE word, or -1.",
  "constraints": "1 ≤ length of S and T ≤ 700, 1 ≤ length of P ≤ 60\nAll words have only the letters a to z.",
  "explain": "The word mokle has 5 letters and contains mok in one piece.\nAchyut has omolmkole. He crosses out o, then l and m, and then the o after k, and mokle is left.\nEdathil has amoolklem. He crosses out a, one o, one l and the last m, and mokle is left too.\nThe word molkle has 6 letters and is POSSIBLE for both men. But the l stands between mo and k, so it has neither mok nor kom in one piece, and it is not TRUE.\nNo TRUE word has more than 5 letters, so the answer is 5.",
  "tests": [
   {
    "input": "omolmkole\namoolklem\nmok",
    "output": "5"
   },
   {
    "input": "sea\nase\nas",
    "output": "-1"
   }
  ],
  "approach": [
   "Cut the common word into three parts: the part before the call sign, the call sign itself, and the part after it.",
   "Suppose that the first part uses only the first I letters of S and the first J letters of T. Its best length is the longest common word of these two beginnings. One table gives this number for all I and J.",
   "Then the call sign follows. Take its letters as early as possible in S after place I, and as early as possible in T after place J. This leaves the most letters for the last part. Calculate these ends once for every I in S and once for every J in T, not for every pair.",
   "Let the ends be X in S and Y in T. The last part has the longest common word of the letters after X and the letters after Y. A second table, filled from the back, gives this number for all X and Y.",
   "The best sum over all I and J is the answer for P. Do the same with P written backwards, and take the larger result. If the call sign never fits, print -1."
  ],
  "complexity": "O(N · M + N² + M²) time, O(N · M) space, N and M are the lengths of S and T",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    s, t, sign = sys.stdin.read().split()\n    n, m = len(s), len(t)\n\n    def table(a, b):\n        rows = [[0] * (len(b) + 1)]\n        for ch in a:\n            old = rows[-1]\n            new = [0]\n            left = 0\n            for j, x in enumerate(b):\n                if x == ch:\n                    left = old[j] + 1\n                elif old[j + 1] > left:\n                    left = old[j + 1]\n                new.append(left)\n            rows.append(new)\n        return rows\n\n    front = table(s, t)                         # front[i][j]: first i and first j letters\n    back = table(s[::-1], t[::-1])              # back[i][j]: last i and last j letters\n\n    def ends(word, p):\n        \"\"\"for each start: how many letters are left after p was taken, or -1\"\"\"\n        res = []\n        for i in range(len(word) + 1):\n            at = i\n            for ch in p:\n                at = word.find(ch, at) + 1\n                if at == 0:\n                    break\n            res.append(len(word) - at if at else -1)\n            if not at:\n                break\n        return res\n\n    best = -1\n    for p in (sign, sign[::-1]):\n        es, et = ends(s, p), ends(t, p)\n        for i, x in enumerate(es):\n            if x < 0:\n                continue\n            f, b = front[i], back[x]\n            for j, y in enumerate(et):\n                if y >= 0 and f[j] + b[y] + len(p) > best:\n                    best = f[j] + b[y] + len(p)\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int[][] table(String a, String b) {\n        int[][] d = new int[a.length() + 1][b.length() + 1];\n        for (int i = 1; i <= a.length(); i++)\n            for (int j = 1; j <= b.length(); j++)\n                d[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);\n        return d;\n    }\n\n    static String turn(String a) {\n        return new StringBuilder(a).reverse().toString();\n    }\n\n    // for each start: how many letters are left after p was taken, or -1\n    static int[] ends(String word, String p) {\n        int[] res = new int[word.length() + 1];\n        for (int i = 0; i <= word.length(); i++) {\n            int at = i;\n            for (int c = 0; c < p.length() && at >= 0; c++) {\n                at = word.indexOf(p.charAt(c), at);\n                if (at >= 0) at++;\n            }\n            res[i] = at < 0 ? -1 : word.length() - at;\n        }\n        return res;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim(), t = in.readLine().trim(), sign = in.readLine().trim();\n        int[][] front = table(s, t), back = table(turn(s), turn(t));\n        int best = -1;\n        for (String p : new String[]{sign, turn(sign)}) {\n            int[] es = ends(s, p), et = ends(t, p);\n            for (int i = 0; i <= s.length(); i++)\n                for (int j = 0; j <= t.length(); j++)\n                    if (es[i] >= 0 && et[j] >= 0)\n                        best = Math.max(best, front[i][j] + p.length() + back[es[i]][et[j]]);\n        }\n        System.out.println(best);\n    }\n}"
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
  "slug": "the-dancer-on-the-poles",
  "title": "The dancer on the poles",
  "slot": "hard",
  "topic": "Best chain by height, one free jump",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "For the opening of the new stadium of Panaji, N poles are put into the grass in one straight line. They are numbered from 1 to N, and pole i has the HEIGHT H of i metres. Shalini is a dancer. At night, with much light and music, she will fly from pole to pole on a rope.\n\nShe has two kinds of moves. The first one is a GLIDE. She can GLIDE from pole i to pole j if three things are true. The numbers i and j are different, and the difference between them is at most D. Pole j is really lower than pole i. And every pole that stands between them is really lower than pole i too, because the rope must not touch anything.\n\nThe second move is a SHOT. Under the ropes there is a small engine that can throw her through the air, high above all poles. With a SHOT she comes from pole i to any other pole j, if the difference between the numbers i and j is at most D. The HEIGHTS do not matter for a SHOT, also not the HEIGHTS of the poles between them. But the engine has only one bottle of gas, so she can make at most one SHOT in the whole show. She can make it at any time, or not at all.\n\nShalini can begin the show on any pole and end it on any pole. The show gets one point for the pole where she begins, and one more point after each move for the pole to which she comes. If she comes to the same pole for a second time, it gives a point again. The poles are painted blue and white. Find the largest number of points that the show can get.",
  "plain": "You have a row of N numbers. From place i you can jump at most D places to the left or right, but only to a smaller number, and all numbers in between must be smaller than the number at i too. One single time you may jump up to D places without these rules. Start where you want. Count the start and every landing. Find the largest count.",
  "note": "Equal HEIGHTS stop a GLIDE: a pole of the same HEIGHT is not lower. And after the SHOT she may come again to poles where she was before, and they give points again.",
  "input": "Line 1: N, the number of poles.\nLine 2: D, the largest difference of the pole numbers in one move.\nNext N lines: one integer each, the HEIGHT H of pole 1, pole 2, up to pole N.",
  "output": "One integer, the largest number of points.",
  "constraints": "1 ≤ D ≤ N ≤ 100000\n1 ≤ H ≤ 1000000000",
  "explain": "The HEIGHTS are 5, 3, 4, 9, 4, 8, 6, 7 and a move goes at most 2 poles far.\nShalini begins on pole 4 with HEIGHT 9. She GLIDES to pole 6 (8), then to pole 8 (7), then to pole 7 (6). These are 4 points.\nNow she makes the SHOT from pole 7 back to pole 6 (8). Then she GLIDES again to pole 8 (7) and to pole 7 (6). These are 3 more points.\nTogether this is 7 points. With GLIDES only, no show gets more than 4 points.\nFor 8 points she would need 4 points before the SHOT and 4 after it. Both parts must then begin on pole 4, but pole 7 is 3 poles away from it.",
  "tests": [
   {
    "input": "8\n2\n5\n3\n4\n9\n4\n8\n6\n7",
    "output": "7"
   },
   {
    "input": "5\n4\n6\n6\n6\n6\n6",
    "output": "2"
   }
  ],
  "approach": [
   "From a pole she can GLIDE to all poles in one range: to the left up to the next pole that is not lower, but at most D poles, and the same to the right. A stack finds these borders.",
   "First forget the SHOT. LAST of a pole is the most points from this pole on, when the gas is already used. It is 1 + the largest LAST in its range. Lower poles must be ready first, so go through the poles by growing HEIGHT.",
   "Now with the gas. FULL of a pole is 1 + the larger of two numbers: the largest FULL in its range, or the largest LAST among all other poles at most D away.",
   "Looking through a range each time is too slow. A segment tree gives the largest number of a range quickly.",
   "The answer is the largest FULL."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, d = data[0], data[1]\n    h = data[2:2 + n]\n    left = [0] * n               # first pole of the range\n    right = [0] * n              # one behind the last pole of the range\n    st = []\n    for i in range(n):\n        while st and h[st[-1]] < h[i]:\n            st.pop()\n        left[i] = max(i - d, st[-1] + 1 if st else 0)\n        st.append(i)\n    st = []\n    for i in range(n - 1, -1, -1):\n        while st and h[st[-1]] < h[i]:\n            st.pop()\n        right[i] = min(i + d + 1, st[-1] if st else n)\n        st.append(i)\n    order = sorted(range(n), key=h.__getitem__)\n\n    def ask(tree, a, b):\n        # largest value on the places a to b - 1\n        best = 0\n        a += n\n        b += n\n        while a < b:\n            if a & 1:\n                if tree[a] > best:\n                    best = tree[a]\n                a += 1\n            if b & 1:\n                b -= 1\n                if tree[b] > best:\n                    best = tree[b]\n            a >>= 1\n            b >>= 1\n        return best\n\n    def solve(first):\n        # first[i] is a value that pole i can always use\n        tree = [0] * (2 * n)\n        for i in order:\n            best = 1 + max(first[i], ask(tree, left[i], right[i]))\n            a = i + n\n            while a and tree[a] < best:\n                tree[a] = best\n                a >>= 1\n        return tree\n\n    last = solve([0] * n)\n    shot = [max(ask(last, max(0, i - d), i), ask(last, i + 1, min(n, i + d + 1))) for i in range(n)]\n    print(max(solve(shot)[n:]))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int n;\n    static int[] left, right;\n    static Integer[] order;\n\n    static int ask(int[] tree, int a, int b) {\n        int best = 0;\n        for (a += n, b += n; a < b; a >>= 1, b >>= 1) {\n            if ((a & 1) == 1) best = Math.max(best, tree[a++]);\n            if ((b & 1) == 1) best = Math.max(best, tree[--b]);\n        }\n        return best;\n    }\n\n    static int[] solve(int[] first) {\n        int[] tree = new int[2 * n];\n        for (int i : order) {\n            int v = 1 + Math.max(first[i], ask(tree, left[i], right[i]));\n            for (int a = i + n; a > 0; a >>= 1) tree[a] = Math.max(tree[a], v);\n        }\n        return tree;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        n = (int) in.nval;\n        in.nextToken();\n        int d = (int) in.nval;\n        int[] h = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            h[i] = (int) in.nval;\n        }\n        left = new int[n];\n        right = new int[n];\n        order = new Integer[n];\n        int[] st = new int[n];\n        int top = 0;\n        for (int i = 0; i < n; i++) {\n            order[i] = i;\n            while (top > 0 && h[st[top - 1]] < h[i]) top--;\n            left[i] = Math.max(i - d, top > 0 ? st[top - 1] + 1 : 0);\n            st[top++] = i;\n        }\n        top = 0;\n        for (int i = n - 1; i >= 0; i--) {\n            while (top > 0 && h[st[top - 1]] < h[i]) top--;\n            right[i] = Math.min(i + d + 1, top > 0 ? st[top - 1] : n);\n            st[top++] = i;\n        }\n        Arrays.sort(order, (a, b) -> Integer.compare(h[a], h[b]));\n        int[] last = solve(new int[n]);\n        int[] shot = new int[n];\n        for (int i = 0; i < n; i++)\n            shot[i] = Math.max(ask(last, Math.max(0, i - d), i), ask(last, i + 1, Math.min(n, i + d + 1)));\n        int[] full = solve(shot);\n        int ans = 0;\n        for (int i = 0; i < n; i++) ans = Math.max(ans, full[i + n]);\n        System.out.println(ans);\n    }\n}"
  }
 },
 {
  "slug": "friends-beside-the-pillar",
  "title": "Friends beside the pillar",
  "slot": "hard",
  "topic": "Middle value of shifted places, moving group",
  "reported": {
   "when": "Interview, 9 May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The old stadium of Rourkela has very long rows of seats. Bhupen has to look after one row with N seats, numbered from 1 to N. Every seat is taken. Some of the people are MEMBERS of his running club and wear a blue shirt. The others are guests and wear a white shirt.\n\nA thick pillar carries the roof. It stands between seat P and seat P + 1, so it takes no seat, but nobody can look around it. The pillar was painted last year.\n\nBhupen wants to take a photo. He needs a FRAME. A FRAME is a group of K seats with numbers that follow each other, and in all of these seats there is a MEMBER. All seats of the FRAME must be on the same side of the pillar. Other members may sit anywhere, also directly beside the FRAME.\n\nTo get a FRAME, Bhupen asks people to change places. In one CHANGE two people whose seat numbers differ by exactly 1 take the seat of each other. A CHANGE normally needs 1 minute. Only the CHANGE between seat P and seat P + 1 needs H minutes, because the two people have to walk around the pillar. The next CHANGE starts when the last one is finished, so two CHANGES never happen at the same time. The same two seats may be used again and again.\n\nFind the smallest number of minutes after which there is a FRAME, or -1 if there can never be one.",
  "plain": "You have a row of 0s and 1s, cut by a wall between place P and place P + 1. You may exchange two direct neighbours for 1 minute, or for H minutes if the wall is between them. At the end there must be K ones side by side, without the wall between them. Find the smallest total time, or print -1.",
  "note": "The cheapest group may lie across the pillar, and that is not a FRAME. Such a group must go completely to one side, and both sides must be tried. A side with fewer than K seats can not be used at all.",
  "input": "Line 1: N, the number of seats.\nLine 2: K, the number of seats in the FRAME.\nLine 3: P, the pillar stands between seat P and seat P + 1.\nLine 4: H, the minutes for a CHANGE around the pillar.\nNext N lines: one number each, 1 if a MEMBER sits in this seat and 0 if a guest sits there, from seat 1 to seat N.",
  "output": "One integer, the smallest number of minutes, or -1.",
  "constraints": "2 ≤ N ≤ 100000\n1 ≤ K ≤ N, 1 ≤ P < N, 1 ≤ H ≤ 1000000",
  "explain": "The members sit on the seats 1, 5, 6 and 8. The pillar stands between seat 5 and seat 6, and K is 3.\nA FRAME on the seats 6, 7, 8: the member of seat 6 goes to seat 7 (1 minute), then the member of seat 5 goes to seat 6 (3 minutes). This is 4 minutes.\nA FRAME on the seats 3, 4, 5: seat 1 to 3 (2 minutes), seat 5 to 4 (1 minute), seat 6 to 5 (3 minutes). This is 6 minutes.\nThe seats 5, 6, 7 would need only 1 minute, but the pillar stands between them, so this is not a FRAME.\nNo other way needs less than 4 minutes, so the answer is 4.",
  "tests": [
   {
    "input": "9\n3\n5\n3\n1\n0\n0\n0\n1\n1\n0\n1\n0",
    "output": "4"
   },
   {
    "input": "5\n3\n2\n4\n1\n1\n0\n0\n0",
    "output": "-1"
   }
  ],
  "approach": [
   "Members never have to pass each other, so the K members of the best FRAME are K members that follow each other in the row. Try every such group.",
   "Say the group goes to the seats S, S + 1, and so on. Take from the seat of each member his number inside the list of all members. Then all members of the group walk to the same number, and the cost is a sum of distances to one point.",
   "The best point is the middle value of the group. But the FRAME must fit on one side, so S has a smallest and a largest value. If the middle value is outside of them, take the nearest allowed value.",
   "Do this for the left side and for the right side. Every member who starts on the other side costs H - 1 minutes more.",
   "Sums from the front and a binary search give the cost of one group quickly."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_right\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, p, h = data[:4]\n    row = data[4:4 + n]\n    q = []                      # seat minus number in the list of members\n    left = 0\n    for i in range(n):\n        if row[i]:\n            q.append(i + 1 - len(q))\n            if i < p:\n                left += 1\n    m = len(q)\n    pre = [0] * (m + 1)\n    for i in range(m):\n        pre[i + 1] = pre[i] + q[i]\n    best = -1\n    # (smallest S, largest S, is it the left side)\n    for low, high, is_left in ((1, p - k + 1, True), (p + 1, n - k + 1, False)):\n        if low > high:\n            continue\n        for i in range(m - k + 1):\n            e = i + k\n            u = q[i + k // 2]\n            if u < low - i:\n                u = low - i\n            if u > high - i:\n                u = high - i\n            c = bisect_right(q, u, i, e)\n            cost = u * (c - i) - (pre[c] - pre[i]) + (pre[e] - pre[c]) - u * (e - c)\n            here = min(e, left) - i\n            if here < 0:\n                here = 0\n            cost += (h - 1) * (k - here if is_left else here)\n            if best < 0 or cost < best:\n                best = cost\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        int p = (int) in.nval;\n        in.nextToken();\n        long h = (long) in.nval;\n        long[] q = new long[n];\n        int m = 0, left = 0;\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            if (in.nval == 1) {\n                q[m] = i - m;\n                m++;\n                if (i <= p) left++;\n            }\n        }\n        long[] pre = new long[m + 1];\n        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + q[i];\n        long best = -1;\n        for (int side = 0; side < 2; side++) {\n            int low = side == 0 ? 1 : p + 1;\n            int high = side == 0 ? p - k + 1 : n - k + 1;\n            if (low > high) continue;\n            for (int i = 0; i + k <= m; i++) {\n                int e = i + k;\n                long u = Math.min(high - i, Math.max(low - i, q[i + k / 2]));\n                int a = i, b = e;\n                while (a < b) {\n                    int mid = (a + b) / 2;\n                    if (q[mid] <= u) a = mid + 1;\n                    else b = mid;\n                }\n                long cost = u * (a - i) - (pre[a] - pre[i]) + (pre[e] - pre[a]) - u * (e - a);\n                int here = Math.max(0, Math.min(e, left) - i);\n                cost += (h - 1) * (side == 0 ? k - here : here);\n                if (best < 0 || cost < best) best = cost;\n            }\n        }\n        System.out.println(best);\n    }\n}"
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
  "slug": "the-voice-turned-upside-down",
  "title": "The voice turned upside down",
  "slot": "hard",
  "topic": "Tree in visiting order, sorted questions, Fenwick tree",
  "reported": {
   "when": "4 January 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/7483679/"
  },
  "statement": "The radio of the Malvan coast has N stations with the numbers 1 to N. Station 1 is the main station. Every other station gets its signal by cable from exactly one other station, which is called its FEEDER. If you go from any station to its FEEDER, then to the FEEDER of that one, and so on, you always come to station 1.\n\nThe FAMILY of a station S is S itself, all stations that have S as their FEEDER, all stations that get the signal from those, and so on down to the last ones. Each station also has its own FREQUENCY, on which people can hear it. Some stations can have the same FREQUENCY.\n\nThe cables are very old, and they have a strange fault. When a signal goes through one cable, it is turned upside down, and then a voice sounds like a duck. When a signal that is upside down goes through one more cable, it is turned again, and now the voice is CLEAR like at the beginning. This happens at every cable.\n\nIn the evening Oviya makes Q tests. For a test she goes to one station S and speaks into the microphone there. At S itself her voice is CLEAR. The signal then runs through the cables down to the whole FAMILY of S, and nobody else gets it. She has a small radio that can hear only the FREQUENCIES from LOW to HIGH, both included. The RESULT of the test is the number of stations in the FAMILY of S that have a CLEAR voice and that her small radio can hear. Station S counts too if its FREQUENCY fits. Find the sum of the RESULTS of all Q tests.",
  "plain": "You have a tree with station 1 at the top, and each station has a number, its FREQUENCY. For each question (S, LOW, HIGH) look at S and everything below it. Count the stations there that are an even number of cables away from S (0, 2, 4 and so on) and whose number is from LOW to HIGH. Print the sum of all these counts.",
  "note": "The voice begins CLEAR at the station S of the test, not at station 1. So the same station can be CLEAR in one test and upside down in another test.",
  "input": "Line 1: N and Q, the number of stations and the number of tests.\nNext N lines: one integer each, the FREQUENCY of station 1, 2, up to N.\nNext N - 1 lines: one integer each, the FEEDER of station 2, 3, up to N.\nNext Q lines: three integers S, LOW and HIGH of a test.",
  "output": "One integer, the sum of the RESULTS of all tests.",
  "constraints": "1 ≤ N, Q ≤ 100000\n1 ≤ FREQUENCY ≤ 1000000000, 1 ≤ LOW ≤ HIGH ≤ 1000000000\nThe FEEDER of a station can have a larger number than the station.",
  "explain": "Test 1 begins at station 1 with 91 to 100. Station 1 is CLEAR but has 90. The stations 4, 5 and 6 are CLEAR after two cables and have 95, 101 and 93, so 4 and 6 count. The RESULT is 2.\nThe stations 3 and 7 have 98, but there the voice is upside down.\nTest 2 begins at station 2 with 95 to 104. Station 2 has 104 and station 7 has 98, and both are CLEAR. The stations 4 and 5 are upside down now. The RESULT is 2.\nTest 3 begins at station 3 with 98 to 120. Station 3 has 98 and station 8 has 110, and both are CLEAR. The RESULT is 2.\nThe sum is 2 + 2 + 2 = 6.",
  "tests": [
   {
    "input": "8 3\n90\n104\n98\n95\n101\n93\n98\n110\n1\n1\n2\n2\n3\n4\n6\n1 91 100\n2 95 104\n3 98 120",
    "output": "6"
   },
   {
    "input": "4 2\n7\n7\n7\n7\n1\n2\n3\n1 7 7\n2 1 9",
    "output": "4"
   }
  ],
  "approach": [
   "A station is CLEAR in a test of S if its distance from station 1 and the distance of S from station 1 are both even or both odd. So split the stations into two groups, EVEN and ODD.",
   "Visit the tree from the top so that every FAMILY is one unbroken piece of the visiting order. Do this with your own stack, because the tree can be a very long chain.",
   "Write all EVEN stations in visiting order, and after them all ODD stations in visiting order. In this new list, the CLEAR stations of a FAMILY are one unbroken piece too. Find its two ends by counting how many stations of the group were visited before S and before the end of its FAMILY.",
   "Now each test asks: how many numbers in this piece are from LOW to HIGH? This is the count of numbers up to HIGH minus the count of numbers up to LOW - 1.",
   "Sort these halves of the tests by their limit and the stations by FREQUENCY. Put the stations one after another into a Fenwick tree, and at each limit ask for the count inside the piece."
  ],
  "complexity": "O((N + Q) log (N + Q)) time, O(N + Q) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, q = data[0], data[1]\n    freq = [0] + data[2:2 + n]\n    below = [[] for _ in range(n + 1)]\n    at = 2 + n\n    for i in range(2, n + 1):\n        below[data[at + i - 2]].append(i)\n    at += n - 1\n    level = [0] * (n + 1)                 # 0 even, 1 odd\n    order = []\n    stack = [1]\n    while stack:\n        v = stack.pop()\n        order.append(v)\n        for c in below[v]:\n            level[c] = 1 - level[v]\n        stack.extend(below[v])\n    size = [1] * (n + 1)\n    feeder = [0, 0] + data[2 + n:at]\n    for v in reversed(order):\n        if v != 1:\n            size[feeder[v]] += size[v]\n    # seen[g][t]: stations of group g among the first t of the order\n    seen = [[0] * (n + 1), [0] * (n + 1)]\n    first = [0] * (n + 1)\n    for t, v in enumerate(order):\n        first[v] = t\n        seen[0][t + 1] = seen[0][t] + 1 - level[v]\n        seen[1][t + 1] = seen[1][t] + level[v]\n    start = [0, seen[0][n]]\n    place = [0] * (n + 1)\n    for v in order:\n        g = level[v]\n        place[v] = start[g] + seen[g][first[v]] + 1\n    asks = []\n    for i in range(at, at + 3 * q, 3):\n        s, low, high = data[i], data[i + 1], data[i + 2]\n        g = level[s]\n        a = start[g] + seen[g][first[s]]\n        b = start[g] + seen[g][first[s] + size[s]]\n        asks.append((low - 1, -1, a, b))\n        asks.append((high, 1, a, b))\n    asks.sort()\n    stations = sorted(range(1, n + 1), key=freq.__getitem__)\n    tree = [0] * (n + 1)\n    p = 0\n    total = 0\n    for limit, sign, a, b in asks:\n        while p < n and freq[stations[p]] <= limit:\n            i = place[stations[p]]\n            p += 1\n            while i <= n:\n                tree[i] += 1\n                i += i & -i\n        c = 0\n        while b > a:\n            c += tree[b]\n            b &= b - 1\n        while a > b:\n            c -= tree[a]\n            a &= a - 1\n        total += sign * c\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int sum(int[] tree, int i) {\n        int s = 0;\n        for (; i > 0; i &= i - 1) s += tree[i];\n        return s;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), q = next();\n        int[] freq = new int[n + 1], feeder = new int[n + 1], head = new int[n + 1], sister = new int[n + 1];\n        for (int i = 1; i <= n; i++) freq[i] = next();\n        for (int i = 2; i <= n; i++) {\n            feeder[i] = next();\n            sister[i] = head[feeder[i]];\n            head[feeder[i]] = i;\n        }\n        int[] order = new int[n], level = new int[n + 1], first = new int[n + 1], size = new int[n + 1], stack = new int[n + 1];\n        int top = 0, count = 0;\n        stack[top++] = 1;\n        while (top > 0) {\n            int v = stack[--top];\n            first[v] = count;\n            order[count++] = v;\n            for (int c = head[v]; c > 0; c = sister[c]) {\n                level[c] = 1 - level[v];\n                stack[top++] = c;\n            }\n        }\n        for (int t = n - 1; t >= 0; t--) {\n            int v = order[t];\n            size[v]++;\n            size[feeder[v]] += size[v];\n        }\n        // one Fenwick tree for each of the two groups, over the visiting order\n        int[][] tree = new int[2][n + 1];\n        long[][] asks = new long[2 * q][];\n        for (int i = 0; i < q; i++) {\n            int s = next(), low = next(), high = next();\n            asks[2 * i] = new long[]{low - 1, s, -1};\n            asks[2 * i + 1] = new long[]{high, s, 1};\n        }\n        Arrays.sort(asks, (x, y) -> Long.compare(x[0], y[0]));\n        Integer[] stations = new Integer[n];\n        for (int i = 0; i < n; i++) stations[i] = i + 1;\n        Arrays.sort(stations, (x, y) -> Integer.compare(freq[x], freq[y]));\n        int p = 0;\n        long total = 0;\n        for (long[] a : asks) {\n            while (p < n && freq[stations[p]] <= a[0]) {\n                int v = stations[p++];\n                for (int i = first[v] + 1; i <= n; i += i & -i) tree[level[v]][i]++;\n            }\n            int s = (int) a[1];\n            total += a[2] * (sum(tree[level[s]], first[s] + size[s]) - sum(tree[level[s]], first[s]));\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "one-free-tank-on-the-hill-line",
  "title": "One free tank on the hill line",
  "slot": "hard",
  "topic": "DP over the fuel in the tank, two layers",
  "reported": {
   "when": "September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The old hill railway from Barog goes D km up to the last station. Tsering must bring the small inspection car from km 0 to km D. The car runs on diesel and it needs exactly 1 litre for each km. It never turns back.\n\nThe tank of the car has room for at most C litres. At km 0 there are S litres in it. The paint of the car is new, and it is yellow.\n\nN sheds stand beside the track. Each shed has its place P in km and its own PRICE for one litre of diesel. The car may pass a shed without a stop, and this costs nothing. If Tsering buys diesel at a shed, he can buy 1 litre or more, but only whole litres, and never more than the tank can take. For this he pays the PRICE of each litre, and also G rupees to the watchman who opens the shed. These G rupees are asked once in each shed where he buys, and it does not matter how many litres he takes.\n\nThe head office has also sent him a BLUE CARD. He can show it in one shed of his choice, but only in one. There the tank is made completely full, and he pays nothing, also nothing to the watchman. After this the BLUE CARD is no longer valid. He does not have to use it.\n\nA tank that becomes empty exactly at a shed or exactly at km D is no problem. The diesel that is left at km D is worth nothing. Tsering wants to pay as few rupees as possible for the whole journey. Find this smallest number of rupees, or print -1 if the car cannot reach km D.",
  "plain": "Drive from km 0 to km D, 1 km costs 1 litre. The tank holds C litres and has S litres at the beginning. In a shed you can buy whole litres for the PRICE of this shed, and you pay G rupees extra for each shed where you buy. In one shed you may make the tank full for nothing. Find the smallest total payment, or -1 if you cannot arrive.",
  "note": "The G rupees change the plan. It can be better to buy more litres at a higher PRICE than to stop once more at a cheap shed. And the free filling is not always best in the shed with the highest PRICE.",
  "input": "Line 1: D, the length of the line.\nLine 2: C, the room in the tank.\nLine 3: S, the litres in the tank at km 0.\nLine 4: G, the rupees for the watchman.\nLine 5: N, the number of sheds.\nNext N lines: two integers each, the place P and the PRICE of a shed. The places are strictly increasing.",
  "output": "One integer, the smallest number of rupees, or -1.",
  "constraints": "1 ≤ D ≤ 1000000, 1 ≤ C ≤ 1000, 0 ≤ S ≤ C, 0 ≤ G ≤ 1000000\n0 ≤ N ≤ 600, 0 < P < D, 1 ≤ PRICE ≤ 10000",
  "explain": "The car has 5 litres at km 0 and comes to km 5 with an empty tank. There Tsering shows the BLUE CARD and has 8 litres.\nAt km 9 there are 4 litres left. He buys 3 litres and pays 10 + 3 · 4 = 22 rupees.\nWith 7 litres he comes exactly to km 16. He buys 4 litres there, pays 10 + 4 · 3 = 22 rupees and arrives at km 20.\nTogether this is 44 rupees. If he buys 4 litres at km 9 and 3 litres at km 16, he pays 26 + 19 = 45 rupees.\nWith the BLUE CARD in another shed the best plans cost 52 (km 3), 53 (km 9), 56 (km 12) and 72 (km 16). So the answer is 44.",
  "tests": [
   {
    "input": "20\n8\n5\n10\n5\n3 6\n5 9\n9 4\n12 7\n16 3",
    "output": "44"
   },
   {
    "input": "15\n6\n6\n0\n2\n5 4\n11 1",
    "output": "4"
   }
  ],
  "approach": [
   "At a shed only three things matter for the rest of the journey: the place, the litres in the tank, and if the BLUE CARD is still there. So keep two lists, one with the card and one without it. The number at place f is the smallest payment so far with f litres in the tank.",
   "Driving d km moves both lists by d places: f litres become f - d. Plans with fewer than d litres are lost.",
   "At a shed, leaving with g litres after arriving with f litres costs payment(f) + G + (g - f) · PRICE. To test all pairs f and g is too slow.",
   "But payment(f) - f · PRICE does not depend on g. Go through g from 0 to C and keep the smallest value of it for all f below g. Then each g needs only one step.",
   "The card: the smallest number of the list with the card is a new candidate for \"full tank, no card\". Do not forget the choice to pass the shed.",
   "At km D the answer is the smallest number in both lists, or -1 if there is none."
  ],
  "complexity": "O(N · C) time, O(C) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    d, c, s, g, n = data[:5]\n    far = 10 ** 15\n    card = [far] * (c + 1)       # card[f]: the blue card is still there\n    card[s] = 0\n    used = [far] * (c + 1)\n\n    def drive(cost, km):\n        if km > c:\n            return [far] * (c + 1)\n        return cost[km:] + [far] * km\n\n    def buy(cost, price):\n        out = []\n        low = far * 2            # smallest cost[f] - f * price so far\n        add = g\n        rest = 0\n        for x in cost:\n            y = low + add\n            out.append(x if x < y else y)\n            x -= rest\n            if x < low:\n                low = x\n            add += price\n            rest += price\n        return out\n\n    here = 0\n    for i in range(5, 5 + 2 * n, 2):\n        place, price = data[i], data[i + 1]\n        card = drive(card, place - here)\n        used = drive(used, place - here)\n        here = place\n        free = min(card)\n        card = buy(card, price)\n        used = buy(used, price)\n        if free < used[c]:\n            used[c] = free\n    best = min(min(drive(card, d - here)), min(drive(used, d - here)))\n    print(best if best < 10 ** 14 else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static final long FAR = 1000000000000000L;\n    static int c;\n    static long g;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static long[] drive(long[] cost, int km) {\n        long[] out = new long[c + 1];\n        Arrays.fill(out, FAR);\n        for (int f = km; f <= c; f++) out[f - km] = cost[f];\n        return out;\n    }\n\n    static long[] buy(long[] cost, long price) {\n        long[] out = new long[c + 1];\n        long low = 2 * FAR;\n        for (int f = 0; f <= c; f++) {\n            out[f] = Math.min(cost[f], low + g + f * price);\n            low = Math.min(low, cost[f] - f * price);\n        }\n        return out;\n    }\n\n    static long least(long[] cost) {\n        long best = Long.MAX_VALUE;\n        for (long x : cost) best = Math.min(best, x);\n        return best;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int d = next();\n        c = next();\n        int s = next();\n        g = next();\n        int n = next();\n        long[] card = new long[c + 1], used = new long[c + 1];\n        Arrays.fill(card, FAR);\n        Arrays.fill(used, FAR);\n        card[s] = 0;\n        int here = 0;\n        for (int i = 0; i < n; i++) {\n            int place = next(), price = next();\n            card = drive(card, place - here);\n            used = drive(used, place - here);\n            here = place;\n            long free = least(card);\n            card = buy(card, price);\n            used = buy(used, price);\n            used[c] = Math.min(used[c], free);\n        }\n        long best = Math.min(least(drive(card, d - here)), least(drive(used, d - here)));\n        System.out.println(best < FAR / 10 ? best : -1);\n    }\n}"
  }
 },
 {
  "slug": "two-trains-from-the-hill-junction",
  "title": "Two trains from the hill junction",
  "slot": "hard",
  "topic": "DP over blocks with a moving minimum",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Rain has closed the road, and 2 · N people wait at the small junction of Lumding. They stand in one long queue in front of the counter. Two hill trains are ready. The LAKE train goes to the town at the lake, and the RIDGE train goes to the town on the ridge. Each train has exactly N seats. All people must leave today, so N of them go with the LAKE train and N of them go with the RIDGE train.\n\nThe people do not care which town they reach, because buses go on from both. But the ticket has not the same price for everybody. For each person Sohan, the clerk, knows the LAKE price and the RIDGE price in rupees. The railway pays all tickets, so Sohan wants the total to be small.\n\nNobody may change his place in the queue. Sohan goes along the queue from the first person to the last and gives a LAKE ticket or a RIDGE ticket to each of them. The tickets are printed on thin green paper.\n\nSome people who stand directly one after another in the queue and all get a ticket for the same train form a CROWD. The steps of the trains are narrow, and a big CROWD would block them. So no CROWD may have more than K people. If somebody with a ticket for the other train stands between two people, these two are not in the same CROWD. A plan is SAFE if it follows this rule and if both trains are full. The TOTAL of a plan is the sum of the prices of all 2 · N tickets. Find the smallest TOTAL of a SAFE plan.",
  "plain": "2 · N people stand in a fixed order. Each one goes to LAKE or to RIDGE, and the two prices of each person are known. Exactly N people must go to each town. Never more than K people directly one after another may go to the same town. Find the smallest sum of all prices.",
  "note": "Taking the N people with the largest saving for one town can put too many of them side by side. Then somebody in the middle must go to the other town, and the numbers for both towns must still be equal.",
  "input": "Line 1: N, the number of seats in each train.\nLine 2: K, the largest size of a CROWD.\nNext 2 · N lines: two integers each, the LAKE price and the RIDGE price of a person, in the order of the queue.",
  "output": "One integer, the smallest TOTAL.",
  "constraints": "1 ≤ K ≤ N ≤ 500\n1 ≤ every price ≤ 1000000",
  "explain": "Each train has 3 seats, and a CROWD may have at most 2 people.\nWithout the rule for a CROWD the best TOTAL is 2 + 3 + 4 + 6 + 3 + 7 = 25, with the first three people in the LAKE train. But then there are two CROWDS with 3 people.\nNow give LAKE tickets to the persons 1, 2 and 4, and RIDGE tickets to the persons 3, 5 and 6.\nThe prices are 2 + 3 + 9 + 5 + 3 + 7 = 29. The CROWDS have 2, 1, 1 and 2 people, so the plan is SAFE.\nWith LAKE for the persons 1, 3 and 4 the TOTAL is also 29. All other SAFE plans cost 30 or more, so the answer is 29.",
  "tests": [
   {
    "input": "3\n2\n2 9\n3 8\n4 9\n5 6\n9 3\n7 7",
    "output": "29"
   },
   {
    "input": "2\n1\n5 1\n5 1\n1 5\n2 5",
    "output": "12"
   }
  ],
  "approach": [
   "After some people from the front of the queue, three things matter: how many went to LAKE (a), how many went to RIDGE (b), and how long the last CROWD is. Keeping its length as a third number makes too many states.",
   "So work with whole CROWDS. Let X(a, b) be the smallest cost for the first a + b people if the last CROWD goes to LAKE, and Y(a, b) the same if the last CROWD goes to RIDGE.",
   "If the last CROWD is for LAKE and has t people (1 to K), the plan before it ends with a CROWD for RIDGE. So X(a, b) is the smallest Y(a - t, b) plus the LAKE prices of the last t people. Running sums give these prices as a difference of two numbers, P(a + b) - P(a - t + b).",
   "So we need the smallest value of Y(c, b) - P(c + b) for c from a - K to a - 1. When a grows, this range only moves. Keep the useful candidates in a queue: throw away old ones at the front and worse ones at the back. Then each state needs only a few steps.",
   "Y works in the same way with the RIDGE prices. The answer is the smaller one of X(N, N) and Y(N, N)."
  ],
  "complexity": "O(N²) time and space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    lake, ridge = [0], [0]\n    for i in range(2, 2 + 4 * n, 2):\n        lake.append(lake[-1] + data[i])\n        ridge.append(ridge[-1] + data[i + 1])\n    far = 10 ** 15\n    # x[b], y[b]: a people went to the lake, b to the ridge,\n    # the last crowd goes to the lake (x) or to the ridge (y)\n    columns = [deque() for _ in range(n + 1)]      # one queue for each b\n    x = y = None\n    for a in range(n + 1):\n        new_x = [far] * (n + 1)\n        if a == 0:\n            new_x[0] = 0\n        else:\n            for b in range(n + 1):\n                col = columns[b]\n                v = y[b]\n                if v < far:\n                    v -= lake[a - 1 + b]\n                    while col and col[-1][0] >= v:\n                        col.pop()\n                    col.append((v, a - 1))\n                if col:\n                    if col[0][1] < a - k:\n                        col.popleft()\n                    if col:\n                        new_x[b] = col[0][0] + lake[a + b]\n        x = new_x\n        new_y = [far] * (n + 1)\n        if a == 0:\n            new_y[0] = 0\n        row = deque()\n        for b in range(1, n + 1):\n            v = x[b - 1]\n            if v < far:\n                v -= ridge[a + b - 1]\n                while row and row[-1][0] >= v:\n                    row.pop()\n                row.append((v, b - 1))\n            if row:\n                if row[0][1] < b - k:\n                    row.popleft()\n                if row:\n                    new_y[b] = row[0][0] + ridge[a + b]\n        y = new_y\n    print(min(x[n], y[n]))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        long[] lake = new long[2 * n + 1], ridge = new long[2 * n + 1];\n        for (int i = 1; i <= 2 * n; i++) {\n            lake[i] = lake[i - 1] + next();\n            ridge[i] = ridge[i - 1] + next();\n        }\n        long far = 1000000000000000L;\n        long[][] x = new long[n + 1][n + 1], y = new long[n + 1][n + 1];\n        for (int a = 0; a <= n; a++) {\n            Arrays.fill(x[a], far);\n            Arrays.fill(y[a], far);\n        }\n        x[0][0] = y[0][0] = 0;\n        // one queue of candidates for each column b, and one for the current row\n        int[][] col = new int[n + 1][n + 1];\n        int[] head = new int[n + 1], tail = new int[n + 1];\n        int[] row = new int[n + 1];\n        for (int a = 0; a <= n; a++) {\n            int rh = 0, rt = 0;\n            for (int b = 0; b <= n; b++) {\n                if (a > 0) {\n                    int[] q = col[b];\n                    if (y[a - 1][b] < far) {\n                        long v = y[a - 1][b] - lake[a - 1 + b];\n                        while (tail[b] > head[b] && y[q[tail[b] - 1]][b] - lake[q[tail[b] - 1] + b] >= v) tail[b]--;\n                        q[tail[b]++] = a - 1;\n                    }\n                    while (tail[b] > head[b] && q[head[b]] < a - k) head[b]++;\n                    if (tail[b] > head[b]) {\n                        int c = q[head[b]];\n                        x[a][b] = y[c][b] + lake[a + b] - lake[c + b];\n                    }\n                }\n                if (b > 0) {\n                    if (x[a][b - 1] < far) {\n                        long v = x[a][b - 1] - ridge[a + b - 1];\n                        while (rt > rh && x[a][row[rt - 1]] - ridge[a + row[rt - 1]] >= v) rt--;\n                        row[rt++] = b - 1;\n                    }\n                    while (rt > rh && row[rh] < b - k) rh++;\n                    if (rt > rh) {\n                        int c = row[rh];\n                        y[a][b] = x[a][c] + ridge[a + b] - ridge[a + c];\n                    }\n                }\n            }\n        }\n        System.out.println(Math.min(x[n][n], y[n][n]));\n    }\n}"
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
  "slug": "the-desk-of-busy-spices",
  "title": "The desk of busy spices",
  "slot": "hard",
  "topic": "Moving window with two sorted groups",
  "reported": {
   "when": "Interview, August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The big spice store of Kumily sends spices to the whole country. Each spice has a CODE, a whole number above 0. On the desk of Ambika lies a log with N entries. Each entry is the CODE of one spice that was ordered, and the entries stand in the order in which they came.\n\nAmbika must write a report about busy spices. A LOOK is a run of exactly W entries that stand directly one after another in the log. The first LOOK begins at entry 1, the next one begins at entry 2, and so on. The last LOOK ends at entry N. So there are N - W + 1 LOOKS.\n\nFor one LOOK she counts how many times each CODE comes in these W entries. This number is the HEAT of the CODE in this LOOK. Then she chooses the K codes with the largest HEAT. If two codes have the same HEAT, the larger CODE is chosen first. If a LOOK has fewer than K different codes, she takes all of them. A CODE that does not come in the LOOK is never chosen.\n\nFor each chosen CODE she multiplies the CODE by its HEAT, and she adds up these products. The result is the POWER of the LOOK. Codes that were not chosen add nothing to it. The store owner does not want to read thousands of numbers, he wants only one. Find the sum of the POWERS of all LOOKS.",
  "plain": "You have a list of N numbers. Look at every group of W neighbours. In each group find the K numbers that come most often. If two numbers come equally often, the larger number is better. Add up all copies of these K numbers in the group. Do this for every group, and print the sum of all results.",
  "note": "The HEAT decides first, and the size of the CODE only decides when two codes have the same HEAT. A large CODE that comes one time can lose against a small CODE that comes two times.",
  "input": "Line 1: N, the number of entries.\nLine 2: W, the number of entries in a LOOK.\nLine 3: K, the number of codes to choose.\nNext N lines: one integer each, the CODE of an entry.",
  "output": "One integer, the sum of the POWERS of all LOOKS.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ W ≤ N, 1 ≤ K ≤ N\n1 ≤ CODE ≤ 1000000000",
  "explain": "There are 7 entries and W = 5, so there are 3 LOOKS. In each LOOK 2 codes are chosen.\nLOOK 1 is 4, 9, 4, 2, 9. The codes 4 and 9 have the HEAT 2, and the POWER is 8 + 18 = 26.\nLOOK 2 is 9, 4, 2, 9, 2. The codes 9 and 2 have the HEAT 2, and the POWER is 18 + 4 = 22.\nLOOK 3 is 4, 2, 9, 2, 2. The CODE 2 has the HEAT 3. The codes 4 and 9 have the HEAT 1, so the larger one, 9, is chosen. The POWER is 6 + 9 = 15.\nThe sum is 26 + 22 + 15 = 63.",
  "tests": [
   {
    "input": "7\n5\n2\n4\n9\n4\n2\n9\n2\n2",
    "output": "63"
   },
   {
    "input": "4\n2\n3\n5\n5\n1\n8",
    "output": "25"
   }
  ],
  "approach": [
   "From one LOOK to the next one, only one entry leaves and one entry comes. So the HEAT of at most two codes changes, and we should not count everything again.",
   "Keep the codes of the LOOK in two groups: CHOSEN with the K best codes, and OTHERS with the rest. Both are sorted by HEAT and then by CODE. Also keep the POWER of the CHOSEN group.",
   "When the HEAT of a CODE changes, take it out of its group and put it back with the new HEAT, and correct the POWER.",
   "After that, repair the groups. If CHOSEN has fewer than K codes, move the best one of OTHERS into it. If the best one of OTHERS is better than the worst one of CHOSEN, exchange them. One change needs at most one such step.",
   "In Java two TreeSets do this. In Python use two heaps, and when an old entry comes to the top that is no longer true, throw it away."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, w, k = data[0], data[1], data[2]\n    a = data[3:3 + n]\n    shift = 30\n    one = 1 << shift\n    mask = one - 1\n    now = dict.fromkeys(a, 0)          # heat * 2^30 + code, or 0\n    chosen = dict.fromkeys(a, False)\n    low = []                           # chosen codes, worst first\n    high = []                          # other codes, best first (negative)\n    size = 0\n    power = 0\n    answer = 0\n    for i in range(n):\n        todo = [(a[i], one)]\n        if i >= w:\n            todo.append((a[i - w], -one))\n        for code, step in todo:\n            old = now[code]\n            new = old + step if old else one + code\n            if new < one:\n                new = 0                # not in the look any more\n            now[code] = new\n            if chosen[code]:\n                power += code if step > 0 else -code\n                if new:\n                    heappush(low, new)\n                else:\n                    chosen[code] = False\n                    size -= 1\n            elif new:\n                heappush(high, -new)\n            # throw away old entries\n            while high:\n                x = -high[0]\n                c = x & mask\n                if now[c] == x and not chosen[c]:\n                    break\n                heappop(high)\n            if not high:\n                continue\n            x = -high[0]\n            c = x & mask\n            if size < k:\n                size += 1\n            else:\n                while True:\n                    y = low[0]\n                    d = y & mask\n                    if now[d] == y and chosen[d]:\n                        break\n                    heappop(low)\n                if y > x:\n                    continue\n                heappop(low)\n                chosen[d] = False\n                heappush(high, -y)\n                power -= (y >> shift) * d\n            chosen[c] = True\n            heappush(low, x)\n            power += (x >> shift) * c\n        if i >= w - 1:\n            answer += power\n    print(answer)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static final int SHIFT = 30;\n    static final long MASK = (1L << SHIFT) - 1;\n    static TreeSet<Long> chosen = new TreeSet<>(), others = new TreeSet<>();\n    static HashMap<Integer, Integer> heat = new HashMap<>();\n    static long power = 0;\n    static int k;\n\n    static long worth(long x) {\n        return (x >> SHIFT) * (x & MASK);\n    }\n\n    static void change(int code, int step) {\n        int h = heat.getOrDefault(code, 0);\n        if (h > 0) {\n            long x = ((long) h << SHIFT) + code;\n            if (chosen.remove(x)) power -= worth(x);\n            else others.remove(x);\n        }\n        h += step;\n        if (h > 0) {\n            heat.put(code, h);\n            others.add(((long) h << SHIFT) + code);\n        } else heat.remove(code);\n        while (chosen.size() < k && !others.isEmpty()) {\n            long x = others.pollLast();\n            chosen.add(x);\n            power += worth(x);\n        }\n        while (!others.isEmpty() && others.last() > chosen.first()) {\n            long x = others.pollLast(), y = chosen.pollFirst();\n            chosen.add(x);\n            others.add(y);\n            power += worth(x) - worth(y);\n        }\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int w = (int) in.nval;\n        in.nextToken();\n        k = (int) in.nval;\n        int[] a = new int[n];\n        long answer = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n            change(a[i], 1);\n            if (i >= w) change(a[i - w], -1);\n            if (i >= w - 1) answer += power;\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "night-walk-under-the-cranes",
  "title": "Night walk under the cranes",
  "slot": "hard",
  "topic": "Breadth-first search with clock and rests",
  "reported": {
   "when": "1 November 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-specialist-programmer-digital-specialist-engineer-off-campus-retest-experience/"
  },
  "statement": "The shipyard of Pipavav works all night, because a big ship must be ready on Friday. Edwin has the night duty in the paint store. At minute 0 he stands in the store, and he must bring a key to the gate.\n\nThe yard is a table of R rows and C columns of squares. The store is the square in row 1 and column 1, and the gate is the square in row R and column C. A square with the sign . is always FREE. A square with the sign # is full of steel, and nobody can go there. Over the other squares hang cranes, and these squares have a digit from 1 to 9.\n\nThe cranes move by a clock. Divide the number of the present minute by P and take the remainder. A square with the digit X is FREE in this minute if the remainder is smaller than X. If not, a heavy load hangs over the square, and nobody may be there in this minute. So a digit that is equal to P or larger than P is never a problem.\n\nIn each minute Edwin does one of two things. He makes a STEP to a square that shares a side with his square, or he takes a REST and stays where he is. After this the minute number is larger by 1. He must be on a FREE square at every minute number, also when he takes a REST. He may leave a square just before a load comes, and he may meet other people anywhere.\n\nThe guards do not like people who stand around. So Edwin may take at most W RESTS on the whole walk. He may enter the same square many times. Find the smallest minute number at which he can be at the gate, or print -1 if he can never get there. If the first and the last square are the same, the answer is 0.",
  "plain": "Go from the top left square to the bottom right square of a table. One minute passes when you move to a neighbour square and also when you stay. You may stay at most W times. A digit X means: you can be on this square only at minutes whose remainder after dividing by P is smaller than X. You can never enter #. Print the smallest number of minutes, or -1.",
  "note": "The square must also be FREE while he takes a REST on it, not only when he enters it. And if no REST is left, he can still use up time by going to a neighbour square and back.",
  "input": "Line 1: R and C, the number of rows and columns.\nLine 2: P and W, the length of a round of the cranes and the largest number of RESTS.\nNext R lines: C signs without spaces, a row of the yard.",
  "output": "One integer, the smallest minute number, or -1.",
  "constraints": "1 ≤ R, C ≤ 40, 2 ≤ P ≤ 10, 0 ≤ W ≤ 8\nEach sign is . or # or a digit from 1 to 9. The first and the last square of the walk have the sign . in the table.",
  "explain": "A round has 4 minutes, and only one REST is allowed. Without loads the way would need 5 minutes.\nAt minute 1 Edwin can be on row 1, column 2. The next square is row 2, column 2 with the digit 2. At minute 2 the remainder is 2, so it is not FREE.\nHe goes back to the store at minute 2 and takes his REST there until minute 3. At minute 4 he is on row 1, column 2 again, and at minute 5 (remainder 1) he is on row 2, column 2.\nAt minute 6 he is on row 3, column 2. The digit 2 to the right is not FREE at minute 7, so he makes a STEP to the left and comes back at minute 8.\nAt minute 9 (remainder 1) he is on the digit 2, and at minute 10 he is at the gate.",
  "tests": [
   {
    "input": "3 4\n4 1\n.232\n#212\n..2.",
    "output": "10"
   },
   {
    "input": "1 3\n3 0\n.1.",
    "output": "-1"
   }
  ],
  "approach": [
   "The square alone does not say enough. Two visits of the same square are different if the clock of the cranes is different, or if a different number of RESTS is left.",
   "The cranes repeat after P minutes. So the state is: the row, the column, the remainder of the minute, and the number of RESTS used so far. This gives at most 40 · 40 · 10 · 9 = 144000 states.",
   "From a state there are at most five moves: four STEPS and one REST, if one is left. All of them take one minute. The new square must be FREE for the new remainder.",
   "All moves take the same time, so go through the states in waves: first all states of minute 0, then all new states of minute 1, and so on.",
   "The first time that the gate is reached, the minute number is the answer. If no new state appears before that, the answer is -1."
  ],
  "complexity": "O(R · C · P · W) time and space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols, p, w = map(int, data[:4])\n    width = cols + 2\n    yard = '#' * width + ''.join('#' + row + '#' for row in data[4:4 + rows]) + '#' * width\n    size = len(yard)\n    # free[t][square]: can he be there when the remainder is t\n    free = [[ch == '.' or (ch != '#' and t < int(ch)) for ch in yard] for t in range(p)]\n    start = width + 1\n    gate = rows * width + cols\n    # seen[t]: number = square + size * rests\n    seen = [bytearray(size * (w + 1)) for _ in range(p)]\n    seen[0][start] = 1\n    wave = [start]\n    minute = 0\n    while wave:\n        for s in wave:\n            if s % size == gate:\n                print(minute)\n                return\n        minute += 1\n        t = minute % p\n        ok = free[t]\n        old = seen[t]\n        new = []\n        last = size * w\n        for s in wave:\n            q = s % size\n            for d in (1, -1, width, -width):\n                if ok[q + d] and not old[s + d]:\n                    old[s + d] = 1\n                    new.append(s + d)\n            if s < last and ok[q] and not old[s + size]:\n                old[s + size] = 1\n                new.append(s + size)\n        wave = new\n    print(-1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        StringTokenizer st = new StringTokenizer(in.readLine());\n        int rows = Integer.parseInt(st.nextToken()), cols = Integer.parseInt(st.nextToken());\n        st = new StringTokenizer(in.readLine());\n        int p = Integer.parseInt(st.nextToken()), w = Integer.parseInt(st.nextToken());\n        char[][] yard = new char[rows][];\n        for (int i = 0; i < rows; i++) yard[i] = in.readLine().trim().toCharArray();\n        int[][][][] time = new int[rows][cols][p][w + 1];\n        for (int[][][] a : time) for (int[][] b : a) for (int[] c : b) Arrays.fill(c, -1);\n        ArrayDeque<int[]> queue = new ArrayDeque<>();\n        time[0][0][0][0] = 0;\n        queue.add(new int[]{0, 0, 0, 0});\n        int[] dr = {0, 1, -1, 0, 0}, dc = {0, 0, 0, 1, -1};\n        while (!queue.isEmpty()) {\n            int[] s = queue.poll();\n            int now = time[s[0]][s[1]][s[2]][s[3]];\n            if (s[0] == rows - 1 && s[1] == cols - 1) {\n                System.out.println(now);\n                return;\n            }\n            int t = (s[2] + 1) % p;\n            for (int e = 0; e < 5; e++) {\n                int r = s[0] + dr[e], c = s[1] + dc[e], used = s[3] + (e == 0 ? 1 : 0);\n                if (r < 0 || c < 0 || r >= rows || c >= cols || used > w) continue;\n                char ch = yard[r][c];\n                if (ch == '#' || (ch != '.' && t >= ch - '0')) continue;\n                if (time[r][c][t][used] >= 0) continue;\n                time[r][c][t][used] = now + 1;\n                queue.add(new int[]{r, c, t, used});\n            }\n        }\n        System.out.println(-1);\n    }\n}"
  }
 },
 {
  "slug": "one-queue-from-two-doors",
  "title": "One queue from two doors",
  "slot": "hard",
  "topic": "Joining two rows, table with counts kept ready",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Before the evening show, people wait in front of the old theatre of Sangamner. There are two doors, and in front of each door there is one queue. N people stand at the north door and M people stand at the south door. Every person holds a ticket with a number. A family has tickets with the same number, so a number can come more than once, in one queue or in both.\n\nTen minutes before the show the south door breaks. Now the gate man Eshwar must make one single queue out of the two queues. People get angry when somebody passes them. So the persons of the north queue must stay in their old order among themselves, and the same is true for the persons of the south queue. But he can mix the two queues as he likes. For example, two persons of the north queue can go first, then three of the south queue, and then again one of the north queue.\n\nInside, the seats are given by ticket number. So Eshwar would like small numbers in front and large numbers behind. An UPSET is a pair of persons in the single queue where the person nearer to the door has a larger number than the other one. The two persons of the pair do not have to stand directly one behind the other, and they can come from the same old queue or from different old queues. Two persons with equal numbers are never an UPSET.\n\nFind the smallest possible number of UPSETS in the single queue.",
  "plain": "You have two rows of numbers. Put them together into one row. The numbers of each old row must keep their old order. In the new row count all pairs in which the number that stands earlier is larger than the number that stands later. Make this count as small as possible and print it.",
  "note": "Taking the smaller one of the two front persons each time does not always give the smallest count. A small number can wait behind a large one. Also the pairs inside one old queue count, although they can never be changed.",
  "input": "Line 1: N, the number of persons in the north queue.\nLine 2: M, the number of persons in the south queue.\nNext N lines: one integer each, the ticket numbers of the north queue, beginning at the door.\nNext M lines: one integer each, the ticket numbers of the south queue, beginning at the door.",
  "output": "One integer, the smallest possible number of UPSETS.",
  "constraints": "1 ≤ N, M ≤ 1500\n1 ≤ ticket number ≤ 1000000000",
  "explain": "The north queue is 6, 1, 5 and the south queue is 7, 2, 2, 4.\nEshwar can make the single queue 6, 1, 7, 2, 2, 4, 5.\nThe number 6 stands in front of the smaller numbers 1, 2, 2, 4 and 5. These are 5 UPSETS.\nThe number 7 stands in front of the smaller numbers 2, 2, 4 and 5. These are 4 UPSETS. All other persons make none.\nIf he always lets the smaller one of the two front persons go first, he gets 6, 1, 5, 7, 2, 2, 4 with 11 UPSETS. No single queue has fewer than 9.",
  "tests": [
   {
    "input": "3\n4\n6\n1\n5\n7\n2\n2\n4",
    "output": "9"
   },
   {
    "input": "2\n2\n3\n3\n3\n3",
    "output": "0"
   }
  ],
  "approach": [
   "The UPSETS inside one old queue are always the same, because the order in it stays. Count them once and add them at the end.",
   "For the other pairs use a table. BEST[i][j] is the smallest number of mixed UPSETS when the first i persons of the north queue and the first j persons of the south queue are already placed.",
   "The last placed person is north person i or south person j. If it is north person i, he makes one UPSET with each of the first j south persons who has a larger number. For south person j it is the same with the first i north persons.",
   "Counting these persons again for each cell is too slow. When j grows by 1, the first count grows by 0 or 1. When i grows by 1, the second count grows by 0 or 1. So keep one running count for the row and one count for each column.",
   "The answer is BEST[N][M] plus the UPSETS inside the two old queues."
  ],
  "complexity": "O(N · M) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_right, insort\n\n\ndef inside(a):\n    seen = []\n    c = 0\n    for x in a:\n        c += len(seen) - bisect_right(seen, x)\n        insort(seen, x)\n    return c\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    a = data[2:2 + n]\n    b = data[2 + n:2 + n + m]\n    best = [0] * (m + 1)       # only south persons: no mixed upsets\n    larger = [0] * m           # north persons so far with a larger number than b[j]\n    for x in a:\n        now = best[0]\n        row = [now]\n        bigger = 0             # south persons so far with a larger number than x\n        fresh = []\n        for y, c, up in zip(b, larger, best[1:]):\n            if x > y:\n                c += 1\n            elif y > x:\n                bigger += 1\n            fresh.append(c)\n            now += c\n            up += bigger\n            if up < now:\n                now = up\n            row.append(now)\n        larger = fresh\n        best = row\n    print(best[m] + inside(a) + inside(b))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static long inside(int[] a) {\n        long c = 0;\n        for (int i = 0; i < a.length; i++)\n            for (int j = 0; j < i; j++) if (a[j] > a[i]) c++;\n        return c;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        int[] a = new int[n], b = new int[m];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        for (int j = 0; j < m; j++) {\n            in.nextToken();\n            b[j] = (int) in.nval;\n        }\n        long[] best = new long[m + 1];\n        int[] larger = new int[m];\n        for (int i = 0; i < n; i++) {\n            int bigger = 0;\n            for (int j = 0; j < m; j++) {\n                if (a[i] > b[j]) larger[j]++;\n                if (b[j] > a[i]) bigger++;\n                best[j + 1] = Math.min(best[j + 1] + bigger, best[j] + larger[j]);\n            }\n        }\n        System.out.println(best[m] + inside(a) + inside(b));\n    }\n}"
  }
 },
 {
  "slug": "acts-with-more-faces",
  "title": "Acts with more faces",
  "slot": "hard",
  "topic": "Counting cuts, running sums for each letter count",
  "reported": {
   "when": "17 September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A theatre group in Mananthavady has a new play with many short scenes. In every scene only one actor stands on the stage. The writer gave each actor one small letter, and then he wrote down the letters of all scenes, one after another. So the whole play is one long word S. If an actor plays in many scenes, his letter is in the word many times.\n\nThe director Subbaiah must cut the play into ACTS. An ACT is a run of one or more scenes that follow directly one after another. Every scene belongs to exactly one ACT, and the scenes stay in their old places. The play may also have only one ACT.\n\nThe FACES of an ACT is the number of different actors that stand on the stage in this ACT. An actor with many scenes in the same ACT is counted only once for it. If he comes again in another ACT, he is counted there again.\n\nSubbaiah knows that people fall asleep when they see fewer and fewer actors. So he has one rule for a CORRECT PLAN: when the play goes from one ACT to the next one, the FACES must never become smaller. The same number of FACES again is allowed.\n\nTwo plans are different if there is a place between two scenes where one plan has a cut and the other plan has none. Count the CORRECT PLANS and print the count modulo 1000000007.",
  "plain": "You have a word. Cut it into parts of neighbouring letters, or leave it whole. For each part count its different letters. From left to right these counts must never go down, but they may stay the same. Count in how many ways the word can be cut like this, modulo 1000000007.",
  "note": "The FACES are the different letters inside one ACT only, not the letters that are new in the play. A longer ACT can have fewer FACES than a short one.",
  "input": "Line 1: S, the word with the letters of all scenes. It has only small letters from a to z.",
  "output": "One integer, the number of CORRECT PLANS modulo 1000000007.",
  "constraints": "1 ≤ length of S ≤ 100000",
  "explain": "The play abbca can be cut at 4 places, so there are 16 plans.\nThe whole play as one ACT is CORRECT. With one cut these are CORRECT: a|bbca with 1 and 3 FACES, ab|bca with 2 and 3, and abb|ca with 2 and 2.\nWith more cuts these are CORRECT: a|b|bca, a|bb|ca, a|b|b|ca, a|bb|c|a and a|b|b|c|a.\nFor example abbc|a is not CORRECT, because its FACES are 3 and then 1.\nSo there are 1 + 3 + 5 = 9 CORRECT PLANS.",
  "tests": [
   {
    "input": "abbca",
    "output": "9"
   },
   {
    "input": "aab",
    "output": "4"
   }
  ],
  "approach": [
   "For each beginning of the word and each number D from 1 to 26, count the CORRECT PLANS in which the last ACT has exactly D FACES. Call this WAYS[i][D] for the first i scenes.",
   "The last ACT goes from some place j to i. Before it there must be a CORRECT PLAN of the first j scenes whose last ACT has at most D FACES. So we need UPTO[j][D], the sum of WAYS[j][1] to WAYS[j][D]. For j = 0 it is 1.",
   "Which places j give exactly D FACES? Look at the last place of each letter before i, and order these places from right to left. Between the D-th and the (D+1)-th of them, the number of FACES is always D. So the good places j are one run of neighbours.",
   "For each D keep the running sums of UPTO[j][D] over j. Then the sum over a run is one subtraction.",
   "After each scene move its letter to the front of the list of last places. There are at most 26 steps for each scene."
  ],
  "complexity": "O(26 · N) time, O(26 · N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    s = sys.stdin.readline().strip()\n    mod = 1000000007\n    kinds = len(set(s))\n    # run[d][j] = sum of UPTO[0..j-1][d]\n    run = [[0, 1] for _ in range(kinds + 1)]\n    letters = []             # letters by last place, newest first\n    last = {}\n    total = 0\n    for i, ch in enumerate(s):\n        if ch in last:\n            letters.remove(ch)\n        letters.insert(0, ch)\n        last[ch] = i\n        total = 0\n        d = 0\n        m = len(letters)\n        high = i + 1\n        for d in range(1, m + 1):\n            low = last[letters[d]] + 1 if d < m else 0\n            line = run[d]\n            total += line[high] - line[low]\n            line.append((line[-1] + total) % mod)\n            high = low\n        for d in range(m + 1, kinds + 1):\n            line = run[d]\n            line.append((line[-1] + total) % mod)\n    print(total % mod)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        int n = s.length();\n        long mod = 1000000007L;\n        long[][] run = new long[27][n + 2];\n        for (int d = 0; d <= 26; d++) run[d][1] = 1;\n        int[] letters = new int[27];\n        int[] last = new int[26];\n        int m = 0;\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            int ch = s.charAt(i) - 'a';\n            int at = 0;\n            while (at < m && letters[at] != ch) at++;\n            if (at == m) m++;\n            for (int x = at; x > 0; x--) letters[x] = letters[x - 1];\n            letters[0] = ch;\n            last[ch] = i;\n            total = 0;\n            int high = i + 1;\n            for (int d = 1; d <= 26; d++) {\n                if (d <= m) {\n                    int low = d < m ? last[letters[d]] + 1 : 0;\n                    total = (total + run[d][high] - run[d][low] + mod) % mod;\n                    high = low;\n                }\n                run[d][i + 2] = (run[d][i + 1] + total) % mod;\n            }\n        }\n        System.out.println(total);\n    }\n}"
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
  "slug": "boats-past-dark-lighthouses",
  "title": "Boats past dark lighthouses",
  "slot": "hard",
  "topic": "All shortest ways, growing day by day",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "The coast near Pulicat has N lighthouses with the numbers 1 to N, and all of them are dark today, because a storm has broken their lamps. Mechanics repair them one after another. Each lighthouse I has a number DAY. From the morning of this day on it is LIT, and it stays LIT for ever. Before this day it is DARK. Some lighthouses can have the same DAY.\n\nM sea lanes join the lighthouses. A lane joins two lighthouses directly, a boat can use it in both directions, and it needs a fixed number of hours.\n\nBhanumati sells boat trips. A trip begins at lighthouse A and ends at lighthouse B. The boat waits at A until it gets light and it drops its anchor at B, so it does not matter if A and B themselves are LIT or DARK. All other lighthouses on the way are called PASSED. At a DARK lighthouse the rocks are dangerous. An old pilot is on every boat, and he can bring it safely past one DARK lighthouse, but he is too tired to do it a second time. So a way is SAFE if at most one of the PASSED lighthouses is DARK on the day of the trip. Only the day of the trip counts. A lighthouse that is DARK on this day stays DARK for the whole trip, no matter how many hours the trip needs.\n\nBhanumati has a book with Q trips. For each trip it tells A, B and the day of the trip. The days in the book are not in order. The LENGTH of a trip is the smallest number of hours on a SAFE way from A to B on this day. If there is no SAFE way, the LENGTH is -1. Find the sum of the LENGTHS of all Q trips.",
  "plain": "You have a network of N places with lanes that need some hours. Each place becomes LIT on its own day and stays LIT. For each question (A, B, day) find the shortest way from A to B. On this way at most one place between A and B may still be DARK on this day. A and B can be DARK, they do not count. If there is no such way, take -1. Print the sum of all results.",
  "note": "A lighthouse is already LIT on its DAY itself. And the way with one DARK lighthouse is not only for the case that there is no other way. Take it always when it is shorter.",
  "input": "Line 1: N, M and Q, the number of lighthouses, lanes and trips.\nNext N lines: one integer each, the DAY of lighthouse 1, 2, up to N.\nNext M lines: three integers U, V and H, a lane between U and V that needs H hours.\nNext Q lines: three integers A, B and T, a trip from A to B on day T.",
  "output": "One integer, the sum of the LENGTHS of all trips.",
  "constraints": "2 ≤ N ≤ 150, 0 ≤ M ≤ N · (N - 1) / 2, 1 ≤ Q ≤ 20000\n1 ≤ DAY, T ≤ 1000000000, 1 ≤ H ≤ 1000000, U ≠ V, A ≠ B\nThere is at most one lane between the same two lighthouses.",
  "explain": "Trip 1 goes from 1 to 5 on day 3. The way 1, 2, 3, 5 needs only 9 hours, but the lighthouses 2 and 3 are both DARK on day 3. The way 1, 4, 5 is SAFE, because 4 is LIT from day 2 on. It needs 6 + 9 = 15 hours.\nTrip 2 has the same ends on day 4. Now 2 is LIT and only 3 is DARK. So the way 1, 2, 3, 5 is SAFE and needs 3 + 2 + 4 = 9 hours.\nTrip 3 goes from 5 to 2 on day 1. The way 5, 3, 2 passes one DARK lighthouse and needs 4 + 2 = 6 hours. This is shorter than the direct lane with 20 hours.\nThe sum is 15 + 9 + 6 = 30.",
  "tests": [
   {
    "input": "5 6 3\n9\n4\n6\n2\n7\n1 2 3\n2 3 2\n3 5 4\n1 4 6\n4 5 9\n2 5 20\n1 5 3\n1 5 4\n5 2 1",
    "output": "30"
   },
   {
    "input": "3 2 2\n5\n5\n5\n1 2 7\n2 3 1\n3 1 2\n1 3 5",
    "output": "16"
   }
  ],
  "approach": [
   "Sort the trips by their day and the lighthouses by their DAY. Go forward in time, and answer the trips of a day when all lighthouses with a smaller or equal DAY are LIT.",
   "Keep a table with the shortest way between every two places, where all places in between must be LIT. At the start it has only the lanes, and 0 from a place to itself.",
   "When a lighthouse C becomes LIT, go once through all pairs (I, J): the way from I to C and then from C to J can now be shorter than the old one. This takes N² steps, and it happens only N times.",
   "Now the pilot. If the way has one DARK place C, then the part from A to C and the part from C to B have only LIT places in between, so both are in the table. Try each C, and take the smallest sum of the two parts.",
   "For C = A this sum is the way without a DARK place. So one loop over all C gives the answer of a trip."
  ],
  "complexity": "O(N³ + Q · N + Q log Q) time, O(N² + Q) space",
  "solution": {
   "python": "import sys\nfrom operator import add\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, q = data[0], data[1], data[2]\n    day = data[3:3 + n]\n    far = 10 ** 12\n    dist = [[far] * n for _ in range(n)]\n    for i in range(n):\n        dist[i][i] = 0\n    at = 3 + n\n    for _ in range(m):\n        u, v, h = data[at] - 1, data[at + 1] - 1, data[at + 2]\n        dist[u][v] = dist[v][u] = h\n        at += 3\n    trips = sorted((data[at + 3 * i + 2], data[at + 3 * i] - 1, data[at + 3 * i + 1] - 1) for i in range(q))\n    order = sorted(range(n), key=day.__getitem__)\n    p = 0\n    total = 0\n    for t, a, b in trips:\n        while p < n and day[order[p]] <= t:\n            c = order[p]\n            p += 1\n            row = dist[c]\n            for i in range(n):\n                x = dist[i][c]\n                if x < far and i != c:\n                    dist[i] = [y if y < x + z else x + z for y, z in zip(dist[i], row)]\n        best = min(map(add, dist[a], dist[b]))\n        total += best if best < far else -1\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), q = next();\n        int[] day = new int[n];\n        for (int i = 0; i < n; i++) day[i] = next();\n        final long far = 1000000000000L;\n        long[][] dist = new long[n][n];\n        for (int i = 0; i < n; i++) {\n            Arrays.fill(dist[i], far);\n            dist[i][i] = 0;\n        }\n        for (int i = 0; i < m; i++) {\n            int u = next() - 1, v = next() - 1;\n            long h = next();\n            dist[u][v] = h;\n            dist[v][u] = h;\n        }\n        int[][] trips = new int[q][];\n        for (int i = 0; i < q; i++) trips[i] = new int[]{next() - 1, next() - 1, next()};\n        Arrays.sort(trips, (x, y) -> Integer.compare(x[2], y[2]));\n        Integer[] order = new Integer[n];\n        for (int i = 0; i < n; i++) order[i] = i;\n        Arrays.sort(order, (x, y) -> Integer.compare(day[x], day[y]));\n        int p = 0;\n        long total = 0;\n        for (int[] t : trips) {\n            while (p < n && day[order[p]] <= t[2]) {\n                int c = order[p++];\n                for (int i = 0; i < n; i++)\n                    for (int j = 0; j < n; j++)\n                        dist[i][j] = Math.min(dist[i][j], dist[i][c] + dist[c][j]);\n            }\n            long best = far;\n            for (int c = 0; c < n; c++) best = Math.min(best, dist[t[0]][c] + dist[c][t[1]]);\n            total += best < far ? best : -1;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "layers-of-the-old-stone-wall",
  "title": "Layers of the old stone wall",
  "slot": "hard",
  "topic": "Divide and conquer with running minimum and maximum",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Near Chunar there is a very old sandstone quarry. One side of it is a high wall, and in this wall you can see N layers of stone, one above the other. Subhadra has given each layer a HARDNESS, a whole number. She wrote the numbers into her notebook from the bottom to the top. Some layers can have the same HARDNESS.\n\nThe company wants to cut a SLAB out of the wall. A SLAB is made of one or more layers that lie directly above each other, and no layer between them may be left out. So a SLAB is fixed by its lowest layer and its highest layer. One single layer is a SLAB too, and so is the whole wall.\n\nA SLAB is hard to cut for two reasons. The saw must be strong enough for the hardest layer in it, and it must run slowly because of the softest layer in it. The PEAK of a SLAB is the largest HARDNESS in it. The BASE of a SLAB is the smallest HARDNESS in it, and it does not matter where this layer lies. The TOIL of a SLAB is its PEAK multiplied by its BASE. The colour of the stone changes from red to yellow at the top, but the saw does not care.\n\nBefore the company chooses a SLAB, it wants to know the TOIL of every one that can be chosen. Two SLABS with different places in the wall are different, also if the numbers in them are equal. Subhadra has to add up the TOIL of all possible SLABS. Find this sum modulo 1000000007.",
  "plain": "You have a row of N numbers. Look at every group of neighbours in the row, also the groups with only one number. For each group multiply its largest number by its smallest number. Add up all these products. Print the sum modulo 1000000007.",
  "note": "A SLAB with one layer counts too. Its largest and its smallest number are the same, so it adds the square of this number.",
  "input": "Line 1: N, the number of layers.\nNext N lines: one integer each, the HARDNESS of a layer, from the bottom to the top.",
  "output": "One integer, the sum of all TOILS modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 120000\n1 ≤ HARDNESS ≤ 1000000",
  "explain": "The layers have the HARDNESS 3, 1, 4 and 2.\nSLABS with one layer: 3 · 3 + 1 · 1 + 4 · 4 + 2 · 2 = 9 + 1 + 16 + 4 = 30.\nSLABS with two layers: (3, 1) gives 3 · 1 = 3, (1, 4) gives 4 · 1 = 4, and (4, 2) gives 4 · 2 = 8. Together 15.\nSLABS with three layers: (3, 1, 4) gives 4 · 1 = 4, and (1, 4, 2) gives 4 · 1 = 4. Together 8.\nThe whole wall gives 4 · 1 = 4. The sum is 30 + 15 + 8 + 4 = 57.",
  "tests": [
   {
    "input": "4\n3\n1\n4\n2",
    "output": "57"
   },
   {
    "input": "3\n5\n5\n5",
    "output": "150"
   }
  ],
  "approach": [
   "There are about N² / 2 groups, too many for N = 120000. For a sum of largest numbers alone we could count for each number where it is the largest. For a product this does not work, because both numbers change together.",
   "Cut the row in the middle. Groups that lie fully in the left half or fully in the right half are solved in the same way again. The new work is only for groups that go over the middle.",
   "Move the left end from the middle to the left, and keep the largest and the smallest number between it and the middle. For the right half, prepare running sums of three things: the smallest number from the middle up to each place, the largest number up to each place, and their product.",
   "For one left end the right ends fall into three parts. In the first part both numbers come from the left side. In the second part one of them comes from the left side and the other one from the right side. In the third part both come from the right side. The prepared sums give each part in one step.",
   "When the left end moves on, the borders of the parts only move to the right. So one level of cutting costs N steps, and there are about log N levels."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    a = data[1:n + 1]\n    total = sum(x * x for x in a)\n    parts = [(0, n)]\n    while parts:\n        left, right = parts.pop()\n        if right - left < 2:\n            continue\n        mid = (left + right) // 2\n        parts.append((left, mid))\n        parts.append((mid, right))\n        # running sums for the right half, index 0 means nothing yet\n        small, large, both = [0], [0], [0]\n        lo = hi = a[mid]\n        s1 = s2 = s3 = 0\n        for x in a[mid:right]:\n            if x < lo:\n                lo = x\n            elif x > hi:\n                hi = x\n            s1 += lo\n            s2 += hi\n            s3 += lo * hi\n            small.append(s1)\n            large.append(s2)\n            both.append(s3)\n        size = right - mid\n        p = q = 0            # right numbers before p are >= lo, before q are <= hi\n        lo = hi = a[mid - 1]\n        for i in range(mid - 1, left - 1, -1):\n            x = a[i]\n            if x < lo:\n                lo = x\n            elif x > hi:\n                hi = x\n            while p < size and a[mid + p] >= lo:\n                p += 1\n            while q < size and a[mid + q] <= hi:\n                q += 1\n            if p < q:\n                total += lo * hi * p + hi * (small[q] - small[p]) + s3 - both[q]\n            else:\n                total += lo * hi * q + lo * (large[p] - large[q]) + s3 - both[p]\n    print(total % 1000000007)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static final long MOD = 1000000007L;\n    static long[] a, small, large, both;\n\n    static long solve(int left, int right) {\n        if (right - left == 1) return a[left] * a[left] % MOD;\n        int mid = (left + right) / 2;\n        long total = solve(left, mid) + solve(mid, right);\n        long lo = a[mid], hi = a[mid];\n        // small[j], large[j], both[j]: sums over the right numbers mid .. j - 1\n        small[mid] = large[mid] = both[mid] = 0;\n        for (int j = mid; j < right; j++) {\n            lo = Math.min(lo, a[j]);\n            hi = Math.max(hi, a[j]);\n            small[j + 1] = small[j] + lo;\n            large[j + 1] = large[j] + hi;\n            both[j + 1] = both[j] + lo * hi;\n        }\n        int p = mid, q = mid;\n        lo = hi = a[mid - 1];\n        for (int i = mid - 1; i >= left; i--) {\n            lo = Math.min(lo, a[i]);\n            hi = Math.max(hi, a[i]);\n            while (p < right && a[p] >= lo) p++;\n            while (q < right && a[q] <= hi) q++;\n            int first = Math.min(p, q), last = Math.max(p, q);\n            long sum = lo * hi % MOD * (first - mid) % MOD;\n            if (p < q) sum += hi * (small[q] - small[p]) % MOD;\n            else sum += lo * (large[p] - large[q]) % MOD;\n            sum += (both[right] - both[last]) % MOD;\n            total = (total + sum) % MOD;\n        }\n        return total % MOD;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        a = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n        }\n        small = new long[n + 1];\n        large = new long[n + 1];\n        both = new long[n + 1];\n        System.out.println(solve(0, n));\n    }\n}"
  }
 },
 {
  "slug": "rolls-from-light-to-dark",
  "title": "Rolls from light to dark",
  "slot": "hard",
  "topic": "Cutting a row, best line for each value",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the silk mill of Dharmavaram, N rolls of silk stand on one long shelf, and nobody may change their places. Each roll has a SHADE, a whole number above 0. A small SHADE means light silk and a large SHADE means dark silk. The dyeing master wrote the numbers on the rolls from left to right.\n\nVasanti sells the rolls today. She must cut the whole row into BUNDLES. A BUNDLE is one or more rolls that stand directly side by side on the shelf. Every roll must be in exactly one BUNDLE. The buyers like silk that goes from light to dark, so inside a BUNDLE each roll must have a larger SHADE than the roll directly to its left. Two rolls with the same SHADE side by side can never be in the same BUNDLE. A BUNDLE with only one roll is always fine.\n\nThe buyers look only at the two ends of a BUNDLE. They pay the SHADE of its first roll multiplied by the SHADE of its last roll, in rupees. The rolls in the middle bring no money at all. If a BUNDLE has only one roll, this roll is the first one and also the last one.\n\nBetween every two BUNDLES that stand side by side on the shelf, Vasanti needs a wooden WALL, and each WALL costs F rupees. There is no WALL before the first BUNDLE and none after the last BUNDLE. The INCOME is the money from all BUNDLES minus the price of all WALLS. It can be smaller than 0, because some WALLS cannot be avoided. Find the largest possible INCOME.",
  "plain": "You have a row of N numbers. Cut it into groups of neighbours. In each group the numbers must go up from left to right, without equal neighbours. A group brings its first number times its last number. Each cut between two groups costs F. Make the total as large as possible and print it.",
  "note": "A row that goes up may still be cut at any place, so the longest possible BUNDLES are not always the best ones. And the answer can be below 0.",
  "input": "Line 1: N, the number of rolls.\nLine 2: F, the price of one WALL.\nNext N lines: one integer each, the SHADE of the rolls from left to right.",
  "output": "One integer, the largest possible INCOME.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ F ≤ 1000000000000 (10^12)\n1 ≤ SHADE ≤ 1000000",
  "explain": "The SHADES are 3, 5, 8, 10, 4, 6, 6 and a WALL costs 30.\nThere must be a WALL between 10 and 4, and another one between 6 and 6. So 3 BUNDLES are the smallest number: 3 × 10 + 4 × 6 + 6 × 6 - 2 × 30 = 30.\nWith the BUNDLES (3, 5), (8), (10), (4, 6) and (6) the buyers pay 15 + 64 + 100 + 24 + 36 = 239 rupees.\nThis needs 4 WALLS, so the INCOME is 239 - 120 = 119.\nOne more WALL between 3 and 5 gives 9 + 25 = 34 in place of 15, but it costs 30. One more WALL between 4 and 6 gives 52 in place of 24, but it also costs 30. No plan gives more than 119.",
  "tests": [
   {
    "input": "7\n30\n3\n5\n8\n10\n4\n6\n6",
    "output": "119"
   },
   {
    "input": "4\n2\n2\n3\n4\n5",
    "output": "48"
   }
  ],
  "approach": [
   "Let BEST[i] be the largest INCOME for the first i rolls. The last BUNDLE begins at some roll j, so BEST[i] is the largest value of BEST[j - 1] - F + SHADE[j] · SHADE[i]. Here j must be in the same rising piece of the row as i. (For the first BUNDLE there is no WALL, so start with BEST[0] = F.)",
   "Trying all j is too slow when one rising piece is very long. But for a fixed j the formula is a straight line: SHADE[j] tells how steep it is, and the SHADE of the last roll is the place where we read it.",
   "So for each rising piece keep a list of lines, and begin with an empty list when the row does not go up.",
   "Inside a piece, new lines are steeper and steeper, and the places where we read them are larger and larger. So a line that was passed by a steeper one never comes back. Store for each line the first place where it is better than the line before it, and remove lines that are never the best.",
   "Then one pointer that only moves forward finds the best line for each roll."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, f = data[0], data[1]\n    a = data[2:2 + n]\n    best = f                 # so the first bundle pays no wall\n    steep, base, start = [], [], []\n    at = 0\n    before = 1 << 60\n    for x in a:\n        if x <= before:      # a new rising piece\n            steep, base, start = [], [], []\n            at = 0\n        before = x\n        b = best - f\n        s = 0\n        while steep:\n            # first place where the new line is at least as good\n            s = -((b - base[-1]) // (x - steep[-1]))\n            if s <= start[-1]:\n                steep.pop()\n                base.pop()\n                start.pop()\n                s = 0\n            else:\n                break\n        steep.append(x)\n        base.append(b)\n        start.append(s)\n        if at >= len(steep):\n            at = len(steep) - 1\n        while at + 1 < len(steep) and start[at + 1] <= x:\n            at += 1\n        best = steep[at] * x + base[at]\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        long f = Long.parseLong(in.readLine().trim());\n        long[] steep = new long[n], base = new long[n], start = new long[n];\n        int size = 0, at = 0;\n        long best = f, before = Long.MAX_VALUE;\n        for (int i = 0; i < n; i++) {\n            long x = Long.parseLong(in.readLine().trim());\n            if (x <= before) {\n                size = 0;\n                at = 0;\n            }\n            before = x;\n            long b = best - f, s = 0;\n            while (size > 0) {\n                s = -Math.floorDiv(b - base[size - 1], x - steep[size - 1]);\n                if (s <= start[size - 1]) {\n                    size--;\n                    s = 0;\n                } else break;\n            }\n            steep[size] = x;\n            base[size] = b;\n            start[size] = s;\n            size++;\n            if (at >= size) at = size - 1;\n            while (at + 1 < size && start[at + 1] <= x) at++;\n            best = steep[at] * x + base[at];\n        }\n        System.out.println(best);\n    }\n}"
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
  "slug": "tools-of-the-big-hangar",
  "title": "Tools of the big hangar",
  "slot": "hard",
  "topic": "Keep what comes back soonest, heap",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the big hangar of the airport of Vadodara the mechanic Kasturi works on one plane the whole night. The plan of the night has N JOBS, and she does them in the order of the plan. Every JOB needs exactly one tool, and each tool has a number. The same tool can come many times in the plan. Kasturi can read the whole plan before she begins.\n\nBeside the plane stands a small trolley. It has room for C tools, and it is empty at the beginning. All tools are in the store, which is far away. If the tool of a JOB is on the trolley, Kasturi just takes it from there. If not, a helper must bring it from the store, and this is one FETCH. While Kasturi works, the tool of this JOB is in her hand and needs no room on the trolley. A tool is brought only for the JOB that comes now and never earlier.\n\nAfter a JOB is done, Kasturi decides about its tool. She can put it on the trolley if there is room, or it goes back to the store at once. She may also send any other tool from the trolley back to the store at that moment to make room. Sending tools back costs nothing.\n\nSome JOBS have a HOT mark in the plan. After a HOT JOB the tool is too hot for the store. So this tool must be put on the trolley, and it must stay there until the next JOB that needs the same tool. If no later JOB needs it, it stays there until the end of the night, so it needs room also after the last JOB. A JOB without the mark gives no such duty, also when the tool was hot before.\n\nFind the smallest number of FETCHES for the whole plan. If the plan cannot be done because the HOT tools do not all have room, print -1.",
  "plain": "A box has room for C things and is empty at first. N requests come one after another, and you know all of them. If the thing is in the box, it costs nothing, otherwise you fetch it for 1. After each request you may put this thing into the box, throw others out, or leave it outside. After a marked request the thing must go into the box and stay until it is asked again. Find the fewest fetches, or -1.",
  "note": "A tool does not have to go on the trolley after its JOB. Sometimes it is better to keep all the old tools there. And a HOT tool that never comes again still takes its room until the end.",
  "input": "Line 1: N, the number of JOBS.\nLine 2: C, the number of tools that have room on the trolley.\nNext N lines: two integers T and M for each JOB, in the order of the plan. T is the number of the tool. M is 1 if the JOB is HOT and 0 if it is not.",
  "output": "One integer, the smallest number of FETCHES, or -1.",
  "constraints": "1 ≤ C ≤ N ≤ 100000\n1 ≤ T ≤ 1000000000, M is 0 or 1",
  "explain": "JOBS 1, 2 and 3 need the tools 5, 3 and 9 for the first time, so there are 3 FETCHES. Tool 3 is HOT and stays on the trolley until JOB 6.\nBeside tool 3 there is room for only one more tool. Kasturi keeps tool 5 there and sends tool 9 back after JOB 3.\nJOB 4 finds tool 5 on the trolley. JOB 5 needs tool 9 again (FETCH 4). Now she keeps tool 9 and sends tool 5 back.\nJOBS 6 and 7 find the tools 3 and 9 on the trolley. JOB 8 needs tool 5 again (FETCH 5).\nWith room for only one of the tools 5 and 9 until JOB 6, there is no plan with 4 FETCHES. The answer is 5.",
  "tests": [
   {
    "input": "8\n2\n5 0\n3 1\n9 0\n5 0\n9 0\n3 0\n9 0\n5 0",
    "output": "5"
   },
   {
    "input": "4\n1\n4 1\n6 0\n4 0\n6 1",
    "output": "3"
   }
  ],
  "approach": [
   "Go through the plan from the back and write down for each JOB when its tool is needed again.",
   "Now go from the front. After each JOB, first put its tool on the trolley if it is HOT, or if it is needed again later.",
   "If there are now more than C tools, one must go. Among the tools that are not HOT, send back the one whose next JOB is the farthest away. This can be the tool of the present JOB too. If all tools are HOT, the answer is -1.",
   "A heap gives the tool with the farthest next JOB quickly. The HOT tools are only counted and never go into the heap.",
   "When the tool of a JOB is not on the trolley, count one FETCH."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, c = data[0], data[1]\n    tool = data[2::2]\n    hot = data[3::2]\n    never = n\n    nxt = [never] * n\n    seen = {}\n    for i in range(n - 1, -1, -1):\n        nxt[i] = seen.get(tool[i], never)\n        seen[tool[i]] = i\n    # state[j]: 0 the tool of job j is not on the trolley, 1 it is there, 2 it is there and hot\n    state = [0] * (n + 1)\n    heap = []\n    size = 0\n    fetches = 0\n    for i in range(n):\n        if state[i]:\n            size -= 1\n        else:\n            fetches += 1\n        j = nxt[i]\n        if hot[i]:\n            size += 1\n            if j < never:\n                state[j] = 2\n        elif j < never:\n            size += 1\n            state[j] = 1\n            heappush(heap, -j)\n        if size > c:\n            if not heap or -heap[0] <= i:\n                print(-1)\n                return\n            state[-heappop(heap)] = 0\n            size -= 1\n    print(fetches)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int c = (int) in.nval;\n        int[] tool = new int[n];\n        boolean[] hot = new boolean[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            tool[i] = (int) in.nval;\n            in.nextToken();\n            hot[i] = in.nval == 1;\n        }\n        int[] nxt = new int[n];\n        HashMap<Integer, Integer> seen = new HashMap<>();\n        for (int i = n - 1; i >= 0; i--) {\n            Integer j = seen.put(tool[i], i);\n            nxt[i] = j == null ? n : j;\n        }\n        boolean[] there = new boolean[n + 1];\n        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());\n        int size = 0, fetches = 0;\n        for (int i = 0; i < n; i++) {\n            if (there[i]) size--;\n            else fetches++;\n            int j = nxt[i];\n            if (hot[i]) {\n                size++;\n                if (j < n) there[j] = true;\n            } else if (j < n) {\n                size++;\n                there[j] = true;\n                heap.add(j);\n            }\n            if (size > c) {\n                if (heap.isEmpty() || heap.peek() <= i) {\n                    System.out.println(-1);\n                    return;\n                }\n                there[heap.poll()] = false;\n                size--;\n            }\n        }\n        System.out.println(fetches);\n    }\n}"
  }
 },
 {
  "slug": "valves-of-the-dry-dock",
  "title": "Valves of the dry dock",
  "slot": "hard",
  "topic": "Running XOR, moving window with counted beginnings",
  "reported": {
   "when": "Interview, 16 October 2026",
   "source": "takeUforward, interview experience",
   "url": "https://takeuforward.org/blogs/interview-experience/infosys-sp-dse-off-campus-interview-experience-fresher-2026-batch"
  },
  "statement": "In the shipyard of Beypore an old ship lies in the dry dock. Water comes into the dock through 17 valves in a row. The first valve is worth 1, the second one is worth 2, the third one is worth 4, and so on. Each valve is worth two times as much as the valve before it.\n\nThe valves are turned by a machine, and the machine reads a long tape with N numbers. For each number it finds the valves whose worths add up to this number. There is only one way to do this. Then it turns exactly these valves: a closed valve becomes open, and an open valve becomes closed. All the other valves stay as they are. If the number is 0, nothing happens. For example, 6 turns the valves that are worth 2 and 4.\n\nHusna is the engineer, and she wants to use only a piece of the tape. A PIECE is a group of numbers that stand next to each other on the tape. Before a PIECE begins, all 17 valves are closed. The machine then reads the PIECE from its first number to its last number. After that, the worths of all open valves are added up, and this sum is called the LEVEL of the PIECE. If no valve is open at the end, the LEVEL is 0.\n\nThe dock is safe if the LEVEL is smaller than K. A short PIECE does not clean the pipes, and a long PIECE makes the machine hot. So a PIECE is GOOD if it has at least A numbers and at most B numbers, and if its LEVEL is smaller than K. It does not matter how high the water stands while the machine is still reading. Two PIECES at different places are different, even if they have the same numbers. Find how many GOOD PIECES the tape has.",
  "plain": "You have a row of N numbers. Take a group of neighbours and calculate the XOR of all its numbers, this is the LEVEL. (XOR means: a binary digit of the result is 1 if an odd number of the values have a 1 at this place.) Count the groups that have from A to B numbers and whose LEVEL is smaller than K.",
  "note": "A valve that is turned two times is closed again, so the LEVEL is not the sum of the numbers. A longer PIECE can have a smaller LEVEL than a short one, so you can not stop when the LEVEL becomes too large.",
  "input": "Line 1: N, the number of numbers on the tape.\nLine 2: K, the LEVEL must be smaller than K.\nLine 3: A and B, the smallest and the largest length of a GOOD PIECE.\nNext N lines: one integer each, the numbers of the tape in their order.",
  "output": "One integer, the number of GOOD PIECES.",
  "constraints": "1 ≤ A ≤ B ≤ N ≤ 200000\n1 ≤ K ≤ 131072, 0 ≤ each number < 131072",
  "explain": "The LEVEL must be smaller than 5, and a PIECE has 2 to 4 numbers.\nThe PIECE 6, 3 opens the valves 2 and 4. Then 3 closes the valve 2 and opens the valve 1. The LEVEL is 4 + 1 = 5, and this is too much.\nWith one more number, 6, 3, 5 closes the valves 4 and 1 again, so the LEVEL is 0.\nThe GOOD PIECES are 6, 3, 5 with 0, then 6, 3, 5, 1 with 1, then 3, 5, 1, 7 with 0, then 5, 1 with 4, then 5, 1, 7 with 3, then 1, 7, 4 with 2, and 7, 4 with 3.\nThe PIECES 3, 5 and 1, 7 have the LEVEL 6, and 3, 5, 1 and 5, 1, 7, 4 have the LEVEL 7. So the answer is 7.",
  "tests": [
   {
    "input": "6\n5\n2 4\n6\n3\n5\n1\n7\n4",
    "output": "7"
   },
   {
    "input": "4\n1\n1 4\n9\n9\n0\n9",
    "output": "4"
   }
  ],
  "approach": [
   "Let X(I) be the XOR of the first I numbers, and X(0) = 0. The LEVEL of the PIECE from I + 1 to J is X(I) xor X(J). So we count pairs I, J with J - I from A to B.",
   "Go through all J from left to right and keep a box with the values X(I) that are allowed now. For each new J, the value X(J - A) comes into the box and X(J - B - 1) goes out.",
   "Now count the values in the box whose XOR with X(J) is smaller than K. A number is smaller than K if its first binary digits are the same as in K, and then K has a 1 where the number has a 0. After this place all digits are free.",
   "So look at each 1 in the binary form of K. It fixes the first digits of X(I) xor X(J), and with X(J) also the first digits of X(I). We only need to know how many values in the box begin with these digits.",
   "Keep a table for each of these places that counts the values in the box by their first digits. Every step then needs at most 17 look-ups."
  ],
  "complexity": "O(N · 17) time, O(N + 2^18) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, a, b = data[:4]\n    pre = [0] * (n + 1)\n    x = 0\n    for i in range(n):\n        x ^= data[4 + i]\n        pre[i + 1] = x\n    total = 0\n    for bit in range(18):\n        if not k >> bit & 1:\n            continue\n        front = [v >> bit for v in pre]\n        want = k >> bit ^ 1             # the first digits of a level below k\n        box = [0] * (1 << (18 - bit))\n        for j in range(a, n + 1):\n            box[front[j - a]] += 1\n            if j > b:\n                box[front[j - b - 1]] -= 1\n            total += box[front[j] ^ want]\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        int a = (int) in.nval;\n        in.nextToken();\n        int b = (int) in.nval;\n        int[] pre = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            pre[i] = pre[i - 1] ^ (int) in.nval;\n        }\n        // box[p]: how many values below the node p of the binary tree with 2^18 leaves\n        int top = 1 << 18;\n        int[] box = new int[2 * top];\n        long total = 0;\n        for (int j = a; j <= n; j++) {\n            for (int p = pre[j - a] + top; p > 0; p >>= 1) box[p]++;\n            if (j > b) for (int p = pre[j - b - 1] + top; p > 0; p >>= 1) box[p]--;\n            int end = (pre[j] ^ k) + top;\n            for (int bit = 0; bit < 18; bit++) if ((k >> bit & 1) == 1) total += box[end >> bit ^ 1];\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "timber-for-the-shipyard",
  "title": "Timber for the shipyard",
  "slot": "hard",
  "topic": "DP on a tree with the nearest mill below",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "The shipyard of Honnavar still builds wooden boats. It stands in the town at the sea, and this town has the number 0. In the hills there are N villages with the numbers 1 to N, and each village lies at a small river. From each village the water flows down to exactly one next place, which is another village or the town. All the water comes to the town at the end, so nobody can come back to a village by following the water.\n\nIn every village W tonnes of timber are cut in a year. The timber is thrown into the river, and it floats down with the water until it comes to the first place with a saw MILL. There it is taken out and cut into planks, and the planks go to the shipyard by bus for free. The town has a MILL already, and no village has one. If a village has its own MILL, the timber of this village does not float at all.\n\nWet timber becomes bad, and somebody must watch it. So one tonne of timber that floats one kilometre costs one rupee. The sum of this over all the timber of a year is the WATER BILL.\n\nGangadhar, the manager of the shipyard, may build new MILLS in at most K villages. A MILL in village I costs P rupees, and P can be different in each village. The TOTAL is the WATER BILL together with the prices of all new MILLS. He can also build fewer than K MILLS, or none. Find the smallest possible TOTAL.",
  "plain": "Villages lie on rivers that all flow down to town 0. The timber of each village floats down to the first place with a MILL, and each tonne costs 1 rupee for each km. If the MILL is in the village itself, this costs nothing. Town 0 has a MILL. You may build at most K more, each for the price of its village. Make the cost of the floating plus the prices of the new MILLS as small as possible.",
  "note": "A new MILL also stops the timber of all villages above it, not only that of its own village. But the timber never goes up the river, so a near MILL that is not on the way down is of no use.",
  "input": "Line 1: N, the number of villages.\nLine 2: K, the largest number of new MILLS.\nNext N lines: four integers W, NEXT, D and P for village 1, village 2, up to village N. W is the timber in tonnes, NEXT is the next place down the river (0 is the town), D is the distance to NEXT in km, and P is the price of a MILL there.",
  "output": "One integer, the smallest possible TOTAL.",
  "constraints": "1 ≤ N ≤ 120, 0 ≤ K ≤ 30, K ≤ N\n0 ≤ W ≤ 10000, 1 ≤ D ≤ 1000, 0 ≤ P ≤ 1000000000\nNEXT is not always smaller than the number of the village.",
  "explain": "Without new MILLS the villages 1 to 5 pay 36, 36, 12, 15 and 26. The TOTAL is 125.\nNow build MILLS in the villages 3 and 5. This costs 25 + 12 = 37.\nVillages 3 and 5 pay nothing more. The timber of village 1 floats 5 km to village 3 and costs 4 × 5 = 20. The timber of village 2 floats 2 km and costs 6 × 2 = 12.\nVillage 4 still pays 5 × 3 = 15, because its water goes straight to the town. The TOTAL is 37 + 20 + 12 + 15 = 84.\nOther pairs cost more, for example 105 for the villages 1 and 5. Only one MILL in village 3 gives 98.",
  "tests": [
   {
    "input": "5\n2\n4 3 5 30\n6 3 2 45\n3 0 4 25\n5 0 3 40\n2 4 10 12",
    "output": "84"
   },
   {
    "input": "3\n1\n1 0 10 100\n1 1 10 100\n1 2 10 100",
    "output": "60"
   }
  ],
  "approach": [
   "What a village pays depends on one thing below it: which place is the first one with a MILL. So for each village V, each place A on its way down, and each number J of new MILLS, keep the smallest cost of V and everything above V, if A is the first MILL below V.",
   "There are two choices for V. Without a MILL, V pays W times the distance to A, and the villages directly above V also have A as their first MILL. With a MILL, V pays P and uses one of the J, and for the villages above it the first MILL is now V.",
   "The villages directly above V share the J MILLS. Join them one after another: for each number of MILLS try all ways to split it between the villages joined so far and the new one.",
   "Work from the highest villages down to the town, so that everything above V is ready before V.",
   "The answer is the joined cost of all villages directly above the town, with at most K MILLS."
  ],
  "complexity": "O(N · H · K²) time, where H is the length of the longest way down in places, O(N · H · K) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, limit = data[0], data[1]\n    wood = [0] * (n + 1)\n    down = [0] * (n + 1)\n    dist = [0] * (n + 1)\n    price = [0] * (n + 1)\n    above = [[] for _ in range(n + 1)]\n    for i in range(1, n + 1):\n        wood[i], down[i], dist[i], price[i] = data[4 * i - 2:4 * i + 2]\n        above[down[i]].append(i)\n    order = [0]\n    way = [[] for _ in range(n + 1)]      # way[v]: pairs (place below v, distance)\n    for v in order:\n        for c in above[v]:\n            way[c] = [(v, dist[c])] + [(a, d + dist[c]) for a, d in way[v]]\n            order.append(c)\n\n    def join(x, y):\n        size = min(limit, len(x) + len(y) - 2) + 1\n        res = [10 ** 18] * size\n        for i, p in enumerate(x):\n            for j in range(min(len(y), size - i)):\n                if p + y[j] < res[i + j]:\n                    res[i + j] = p + y[j]\n        return res\n\n    cost = [None] * (n + 1)               # cost[v][a][j]\n    for v in reversed(order):\n        def together(a):\n            res = [0]\n            for c in above[v]:\n                res = join(res, cost[c][a])\n            return res\n\n        own = together(v)\n        if v == 0:\n            print(min(own))\n            return\n        cost[v] = {}\n        size = min(limit, len(own)) + 1\n        for a, d in way[v]:\n            rest = together(a)\n            res = [x + wood[v] * d for x in rest]\n            while len(res) < size:\n                res.append(res[-1])\n            for j in range(1, size):\n                if own[j - 1] + price[v] < res[j]:\n                    res[j] = own[j - 1] + price[v]\n            cost[v][a] = res\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static final long FAR = Long.MAX_VALUE / 4;\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        long[] wood = new long[n + 1], dist = new long[n + 1], price = new long[n + 1];\n        int[] down = new int[n + 1];\n        List<List<Integer>> above = new ArrayList<>();\n        for (int i = 0; i <= n; i++) above.add(new ArrayList<>());\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            wood[i] = (long) in.nval;\n            in.nextToken();\n            down[i] = (int) in.nval;\n            in.nextToken();\n            dist[i] = (long) in.nval;\n            in.nextToken();\n            price[i] = (long) in.nval;\n            above.get(down[i]).add(i);\n        }\n        List<Integer> order = new ArrayList<>();\n        order.add(0);\n        for (int i = 0; i < order.size(); i++) order.addAll(above.get(order.get(i)));\n        // cost[v][a][j]: v and all above it, first mill below v is a, at most j new mills\n        long[][][] cost = new long[n + 1][n + 1][];\n        // sum[a][j] for the villages above v that are joined so far\n        for (int t = n; t >= 0; t--) {\n            int v = order.get(t);\n            long[] own = together(above.get(v), cost, v, k);\n            if (v == 0) {\n                System.out.println(own[k]);\n                return;\n            }\n            long d = 0;\n            int a = v;\n            while (a != 0) {\n                d += dist[a];\n                a = down[a];\n                long[] res = together(above.get(v), cost, a, k);\n                for (int j = k; j >= 0; j--) {\n                    res[j] += wood[v] * d;\n                    if (j > 0) res[j] = Math.min(res[j], own[j - 1] + price[v]);\n                }\n                cost[v][a] = res;\n            }\n        }\n    }\n\n    static long[] together(List<Integer> list, long[][][] cost, int a, int k) {\n        long[] res = new long[k + 1];\n        for (int c : list) {\n            long[] y = cost[c][a], next = new long[k + 1];\n            Arrays.fill(next, FAR);\n            for (int i = 0; i <= k; i++)\n                for (int j = 0; i + j <= k; j++) next[i + j] = Math.min(next[i + j], res[i] + y[j]);\n            res = next;\n        }\n        return res;\n    }\n}"
  }
 },
 {
  "slug": "the-bill-in-full-notes",
  "title": "The bill in full notes",
  "slot": "hard",
  "topic": "Grid table with floor and remainder",
  "reported": {
   "when": "May 2026, HackWithInfy",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The old spice store of Unjha has two floors, the LOW floor and the HIGH floor. Each floor has R rows with C rooms in a row. The room in row r and column c of the HIGH floor lies exactly above the room in row r and column c of the LOW floor.\n\nDinkar is new here. He must carry a sack of cumin from the room in row 1 and column 1 to the room in row R and column C. He starts on the LOW floor, and he may finish on the LOW or on the HIGH floor. Through a door he can go to the next column of the same row, or to the next row of the same column, always on the same floor. There are no other doors, so he can never go back to an earlier row or column.\n\nEvery room has its own TOLL. Dinkar pays the TOLL of the room where he starts. After that he pays the TOLL of a room each time he comes into it through a door. In every room there is also a lift, which brings him to the room directly above or below. One RIDE with the lift costs S rupees. If he comes into a room with the lift, he does not pay the TOLL of this room. He may take the lift in any room, also in the first and the last one, and several times in the same room.\n\nAt the end Dinkar pays the BILL, which is all his TOLLS and all his RIDES together. The cashier takes only notes of M rupees and never gives money back. So the BILL must be divisible by M, and a BILL of 0 is also fine. Find the smallest BILL with which he can bring the sack to its place. If this is not possible, print -1.",
  "plain": "You have two tables of the same size. Go from the top left cell to the bottom right cell, only right or down. You begin in table 1. For each cell where you arrive you pay its number from the table where you are. In any cell you can change to the other table as often as you want, and each change costs S. The total must be divisible by M. Print the smallest such total, or -1.",
  "note": "The cheapest way to a room is often not the right one, because its sum may not fit to M at the end. And going up and directly down again is allowed. It costs 2 · S, but it can make the BILL divisible by M.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of rooms in each row.\nLine 3: S, the price of one RIDE.\nLine 4: M, the worth of one note.\nNext R lines: C integers each, the TOLLS of the LOW floor.\nNext R lines: C integers each, the TOLLS of the HIGH floor.",
  "output": "One integer, the smallest BILL that is divisible by M, or -1.",
  "constraints": "1 ≤ R, C ≤ 80, 1 ≤ M ≤ 20\n0 ≤ S ≤ 1000000, 0 ≤ TOLL ≤ 1000000",
  "explain": "Dinkar starts on the LOW floor and pays 3. He goes down through the door and pays 6. The sum is 9.\nNow he takes the lift for 2, which makes 11. On the HIGH floor he goes through two doors and pays 1 and 2. The BILL is 14, and 14 is divisible by 7.\nThere are cheaper ways. For example 3 + 1 on the LOW floor, a RIDE for 2, and then 1 + 2 on the HIGH floor make only 9. But 9 is not divisible by 7.\nNo way costs less than 9, so a BILL of 0 or 7 is not possible. The answer is 14.",
  "tests": [
   {
    "input": "2\n3\n2\n7\n3 1 4\n6 2 5\n1 5 1\n2 1 2",
    "output": "14"
   },
   {
    "input": "1\n2\n4\n6\n2 3\n8 1",
    "output": "-1"
   }
  ],
  "approach": [
   "For each room, each floor and each remainder from 0 to M - 1, keep the smallest sum with this remainder. The smallest sum alone is not enough, because the remainder decides at the end.",
   "Go through the rooms row by row. A room gets its sums from the room to the left and from the room above, on the same floor. Add the TOLL and move each sum to its new remainder.",
   "Then look at the lift. A RIDE changes the floor, adds S to the sum and adds S to the remainder. Taking it again and again brings us back to the same floor and remainder after at most 2 · M RIDES, so these states form circles.",
   "In each circle go around two times and take the smaller value each time. After this all useful numbers of RIDES in this room are included.",
   "The answer is the smaller one of the two sums with remainder 0 in the last room."
  ],
  "complexity": "O(R · C · M) time, O(C · M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols, s, m = data[0], data[1], data[2], data[3]\n    cells = rows * cols\n    toll = [data[4:4 + cols * rows], data[4 + cells:4 + 2 * cells]]\n    far = 1 << 60\n    # the rides, two times around every circle; state = floor * m + remainder\n    rides = []\n    seen = [False] * (2 * m)\n    for a in range(2 * m):\n        ring = []\n        while not seen[a]:\n            seen[a] = True\n            b = (1 - a // m) * m + (a % m + s) % m\n            ring.append((a, b))\n            a = b\n        rides += ring + ring\n    above = [None] * cols\n    for i in range(rows):\n        left = None\n        for j in range(cols):\n            if i == 0 and j == 0:\n                come = [far] * (2 * m)\n                come[0] = 0\n            elif i == 0:\n                come = left\n            elif j == 0:\n                come = above[0]\n            else:\n                come = [x if x < y else y for x, y in zip(left, above[j])]\n            if i == 0 and j == 0:\n                parts = [come[:m], [far] * m]\n            else:\n                parts = [come[:m], come[m:]]\n            now = []\n            for f in range(2):\n                t = toll[f][i * cols + j]\n                q = t % m\n                p = [x + t for x in parts[f]]\n                now += p[m - q:] + p[:m - q]\n            for a, b in rides:\n                v = now[a] + s\n                if v < now[b]:\n                    now[b] = v\n            above[j] = left = now\n    ans = min(left[0], left[m])\n    print(ans if ans < far else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int rows = (int) in.nval;\n        in.nextToken();\n        int cols = (int) in.nval;\n        in.nextToken();\n        int s = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        int[][][] toll = new int[2][rows][cols];\n        for (int f = 0; f < 2; f++)\n            for (int i = 0; i < rows; i++)\n                for (int j = 0; j < cols; j++) {\n                    in.nextToken();\n                    toll[f][i][j] = (int) in.nval;\n                }\n        long far = Long.MAX_VALUE / 4;\n        long[][][] best = new long[rows][cols][2 * m];\n        for (int i = 0; i < rows; i++) {\n            for (int j = 0; j < cols; j++) {\n                long[] now = best[i][j];\n                Arrays.fill(now, far);\n                for (int f = 0; f < 2; f++) {\n                    int t = toll[f][i][j];\n                    for (int q = 0; q < m; q++) {\n                        long v = far;\n                        if (i == 0 && j == 0 && f == 0 && q == 0) v = 0;\n                        if (i > 0) v = Math.min(v, best[i - 1][j][f * m + q]);\n                        if (j > 0) v = Math.min(v, best[i][j - 1][f * m + q]);\n                        if (v < far) now[f * m + (q + t) % m] = v + t;\n                    }\n                }\n                for (int a = 0; a < 2 * m; a++) {\n                    // walk from every state, at most 2 * m rides\n                    int x = a;\n                    long v = now[a];\n                    if (v >= far) continue;\n                    for (int c = 0; c < 2 * m; c++) {\n                        x = (1 - x / m) * m + (x % m + s) % m;\n                        v += s;\n                        if (v < now[x]) now[x] = v;\n                        else break;\n                    }\n                }\n            }\n        }\n        long ans = Math.min(best[rows - 1][cols - 1][0], best[rows - 1][cols - 1][m]);\n        System.out.println(ans < far ? ans : -1);\n    }\n}"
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
  "slug": "every-halt-exactly-once",
  "title": "Every halt exactly once",
  "slot": "hard",
  "topic": "DP over two paths that grow together",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The small blue train at Kurseong climbs up through the tea gardens. There are N HALTS beside the track, and HALT 1 is at the bottom and HALT N is at the top. The PLACE of a HALT is its distance in km from an old stone in the valley. The PLACES grow from HALT 1 to HALT N.\n\nOnce a year the inspector Pemba makes a ROUND with an empty train. The ROUND begins at HALT 1. First the train only goes up, until it stops at HALT N. Then it only goes down, until it stops at HALT 1 again. On its way it can pass some HALTS without a stop. But in the whole ROUND it must stop at each of the HALTS 2 to N - 1 exactly one time, either on the way up or on the way down. Pemba decides this for each of them. He may also give all of them to the same way.\n\nA LEAP is the ride from one stop to the next stop. A LEAP of X km costs X · X rupees for coal, in both directions.\n\nThen there is the money for the station master, who must open his office when the train stops. If the train stops at HALT J on the way up, he gets UP[J] rupees. If it stops there on the way down, he gets DOWN[J] rupees, because it is later in the day. The stop at HALT N belongs to the way up, and the last stop at HALT 1 belongs to the way down. The start at HALT 1 is no stop, so nothing is paid for it. The COST of a ROUND is the sum of all LEAPS and of all this money. Find the smallest possible COST.",
  "plain": "Go from the first HALT up to the last HALT and then back down to the first one. Each HALT in the middle must be visited exactly once, up or down, as you choose. A jump between two stops costs the distance squared. A stop on the way up at J costs UP[J], a stop on the way down at J costs DOWN[J]. UP[N] and DOWN[1] are always paid. Find the smallest total cost.",
  "note": "You cannot decide for each HALT alone which of UP[J] and DOWN[J] is smaller. The choice also changes the length of the LEAPS in both directions.",
  "input": "Line 1: N, the number of HALTS.\nNext N lines: three integers each, the PLACE, UP[J] and DOWN[J] of HALT J. The PLACES are strictly increasing.",
  "output": "One integer, the smallest possible COST of a ROUND.",
  "constraints": "2 ≤ N ≤ 2000\n0 ≤ PLACE ≤ 1000000\n0 ≤ UP[J], DOWN[J] ≤ 1000000000000",
  "explain": "The best ROUND stops at the HALTS 3 and 5 on the way up, and at the HALTS 4, 2 and 1 on the way down.\nThe PLACES on the way up are 0, 4, 10. The LEAPS cost 16 + 36 = 52, and the stops cost UP[3] + UP[5] = 9 + 5 = 14.\nThe PLACES on the way down are 10, 8, 3, 0. The LEAPS cost 4 + 25 + 9 = 38, and the stops cost 6 + 2 + 4 = 12.\nTogether this is 52 + 14 + 38 + 12 = 116.\nIf HALT 4 is on the way up, its stop costs only 5 in place of 6. But then the LEAPS cost 16 + 16 + 4 + 49 + 9 = 94 in place of 90, and the ROUND costs 119.",
  "tests": [
   {
    "input": "5\n0 7 4\n3 30 2\n4 9 20\n8 5 6\n10 5 8",
    "output": "116"
   },
   {
    "input": "2\n4 100 3\n9 1 100",
    "output": "54"
   }
  ],
  "approach": [
   "Think of the way down backwards. Then two trains start at HALT 1, both go up, and every HALT in the middle belongs to exactly one of them. Both end at HALT N.",
   "Give the HALTS out from the bottom to the top. When HALT K is given out, one train stands at K. For the future we only need to know which train this is, and where the other train stands now.",
   "So keep two lists. In the first list the way up has stopped at K, and there is one number for each place Q of the other train: the smallest cost so far. The second list is the same for the way down.",
   "HALT K + 1 can go to the train that stands at K. Then every number of the list grows by the same amount, and the place of the other train stays. Or it goes to the other train. Then K becomes the place of the train that waits, and we need the smallest value of cost(Q) + distance² over all Q. This makes one new number for the other list.",
   "So one HALT costs about 2 · K steps. HALT N is given to both trains, and the smallest total is the answer."
  ],
  "complexity": "O(N²) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    place = data[1::3]\n    up = data[2::3]\n    down = data[3::3]\n    # a[q]: the way up stands at the newest halt, the way down at halt q\n    # b[q]: the way down stands at the newest halt, the way up at halt q\n    # the real numbers are a[q] + adda and b[q] + addb\n    a, b = [0], []\n    adda = addb = 0\n    for t in range(1, n):\n        x = place[t]\n        step = (x - place[t - 1]) ** 2\n        from_a = min([c + (x - y) * (x - y) for c, y in zip(a, place)]) + adda\n        if b:\n            from_b = min([c + (x - y) * (x - y) for c, y in zip(b, place)]) + addb\n        else:\n            from_b = from_a\n        if t == n - 1:\n            print(min(from_a, from_b) + step + up[t] + down[0])\n            return\n        adda += step + up[t]\n        addb += step + down[t]\n        if b:\n            a.append(from_b + up[t] - adda)\n        b.append(from_a + down[t] - addb)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = (int) next();\n        long[] place = new long[n], up = new long[n], down = new long[n];\n        for (int i = 0; i < n; i++) {\n            place[i] = next();\n            up[i] = next();\n            down[i] = next();\n        }\n        long far = Long.MAX_VALUE / 4;\n        // a[q]: way up at the newest halt, way down at q. b[q]: the other way round\n        long[] a = new long[n], b = new long[n];\n        Arrays.fill(a, far);\n        Arrays.fill(b, far);\n        a[0] = 0;\n        for (int t = 1; t < n; t++) {\n            long fromA = far, fromB = far;\n            for (int q = 0; q < t; q++) {\n                long d = place[t] - place[q];\n                fromA = Math.min(fromA, a[q] + d * d);\n                fromB = Math.min(fromB, b[q] + d * d);\n            }\n            long s = place[t] - place[t - 1];\n            long step = s * s;\n            if (t == n - 1) {\n                System.out.println(Math.min(fromA, fromB) + step + up[t] + down[0]);\n                return;\n            }\n            for (int q = 0; q < t; q++) {\n                if (a[q] < far) a[q] += step + up[t];\n                if (b[q] < far) b[q] += step + down[t];\n            }\n            if (fromB < far) a[t - 1] = Math.min(a[t - 1], fromB + up[t]);\n            b[t - 1] = Math.min(b[t - 1], fromA + down[t]);\n        }\n    }\n}"
  }
 },
 {
  "slug": "songs-heard-twice",
  "title": "Songs heard twice",
  "slot": "hard",
  "topic": "Share of each value, counting pairs with a limit",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The small radio station of Vengurla plays only film songs. Damini has worked there for eleven years. Every evening she writes the numbers of all songs of the day into a list, in the order in which they were played. A song that was played again has the same number again. Today the list has N songs.\n\nThe owner of the station wants to know if the listeners get bored. A listener switches the radio on at some song, hears a few songs without a break, and switches it off. The songs that he heard are called a SITTING. So a SITTING is any group of songs that stand next to each other in the list, and it has at least one song. Nobody listens for too long, so a SITTING never has more than W songs. Two SITTINGS with different places in the list are different, even if the same songs were played in both.\n\nA song number is called an ECHO of a SITTING if it comes exactly two times in this SITTING. If it comes only one time, the listener does not notice anything. If it comes three times or more, he is angry, and that is written in another book. The BOREDOM of a SITTING is the number of different ECHOES that it has. It can be 0.\n\nDamini must take every possible SITTING of the day and add up the BOREDOM of all of them. Find this sum.",
  "plain": "You have a row of N numbers. Look at every group of neighbours that has from 1 to W numbers. In each group, count the different numbers that come exactly two times in this group. Add up these counts over all groups and print the sum. A SITTING is such a group, an ECHO is a number that comes exactly two times in it, and the BOREDOM is how many ECHOES there are.",
  "note": "An ECHO needs exactly two copies inside the SITTING. A third copy outside the SITTING does no harm, but a third copy inside it ends the ECHO. The two copies need not stand side by side.",
  "input": "Line 1: N, the number of songs in the list.\nLine 2: W, the largest number of songs in a SITTING.\nNext N lines: one integer each, the song numbers in the order of the list.",
  "output": "One integer, the sum of the BOREDOM of all SITTINGS.",
  "constraints": "1 ≤ W ≤ N ≤ 100000\n1 ≤ song number ≤ 1000000000",
  "explain": "The list is 4, 9, 4, 4, 9, 7, 9 and a SITTING has at most 5 songs.\nThe songs 2 to 5 are 9, 4, 4, 9. Both 9 and 4 come two times, so the BOREDOM is 2. The songs 2 to 6 and 3 to 7 also have the BOREDOM 2.\nThe songs 1 to 5 are 4, 9, 4, 4, 9. Here 4 comes three times, so only 9 is an ECHO and the BOREDOM is 1.\nThe BOREDOM is also 1 for the songs 1 to 3, 2 to 4, 3 to 4, 3 to 5, 3 to 6, 4 to 7 and 5 to 7. For all others it is 0.\nThe sum is 3 × 2 + 8 × 1 = 14.",
  "tests": [
   {
    "input": "7\n5\n4\n9\n4\n4\n9\n7\n9",
    "output": "14"
   },
   {
    "input": "4\n2\n6\n6\n6\n6",
    "output": "3"
   }
  ],
  "approach": [
   "Do not go through the groups. Go through the pairs of copies. In a group with exactly two copies of a number, these are two copies that follow each other in the list of places of this number.",
   "Write down the places of each number. Take two copies at the places B and C that follow each other. Let A be the place of the copy before B, and D the place of the copy after C. If there is none, take the place before the first song or after the last song.",
   "The group must begin after A and not after B, and end from C on but before D. So it can grow by X = 0 to B - A - 1 songs to the left and by Y = 0 to D - C - 1 songs to the right.",
   "Because of W, X + Y must be at most T = W - (C - B + 1). Going through all X is too slow, so count the pairs with a formula. Without upper ends there are (T + 1)(T + 2) / 2 pairs. Take away those with X too large and those with Y too large, and add back those where both are too large.",
   "Add up the results of all such pairs of copies."
  ],
  "complexity": "O(N) time with a hash map, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, w = data[0], data[1]\n    places = {}\n    for i in range(n):\n        x = data[2 + i]\n        if x in places:\n            places[x].append(i)\n        else:\n            places[x] = [-1, i]\n\n    def tri(t):\n        return (t + 1) * (t + 2) // 2 if t >= 0 else 0\n\n    total = 0\n    for p in places.values():\n        p.append(n)\n        for i in range(1, len(p) - 2):\n            t = w - (p[i + 1] - p[i] + 1)\n            if t < 0:\n                continue\n            left = p[i] - p[i - 1]\n            right = p[i + 2] - p[i + 1]\n            total += tri(t) - tri(t - left) - tri(t - right) + tri(t - left - right)\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static long tri(long t) {\n        return t >= 0 ? (t + 1) * (t + 2) / 2 : 0;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int w = (int) in.nval;\n        // before[i] and after[i]: place of the last and of the next copy of the same song\n        int[] before = new int[n], after = new int[n];\n        Map<Integer, Integer> last = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval;\n            after[i] = n;\n            Integer q = last.put(x, i);\n            before[i] = q == null ? -1 : q;\n            if (q != null) after[q] = i;\n        }\n        long total = 0;\n        for (int b = 0; b < n; b++) {\n            int c = after[b];\n            if (c == n) continue;\n            long t = w - (c - b + 1);\n            long left = b - before[b], right = after[c] - c;\n            total += tri(t) - tri(t - left) - tri(t - right) + tri(t - left - right);\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-black-and-white-scarf",
  "title": "The black and white scarf",
  "slot": "hard",
  "topic": "Pairs of rows, sorted running sums, moving window",
  "reported": {
   "when": "January 2026, on campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The silk mill of Sualkuchi has made one large cloth from small squares. The cloth has R rows, and each row has C squares side by side. A square is black or white. In the mill book a black square is written as 1 and a white square as 0.\n\nBhanu wants to cut a SCARF out of this cloth. A SCARF is a rectangle of whole squares, that means some rows directly one below the other, and in all of them the same columns directly side by side. It must have at least H rows and at least H columns, because nobody buys a smaller piece. It can also be the whole cloth. The SIZE of a SCARF is the number of its squares.\n\nA SCARF is LIGHT if it has exactly two times as many white squares as black squares. This is the pattern that the shop in the city has ordered, and more white than that is also wrong.\n\nBhanu has a small bottle of colour, and it is enough for at most K squares. With it she can make a white square black, or a black square white. She may do both kinds in the same SCARF, and she may also use less colour or no colour. She first cuts out the SCARF and then paints, so she paints only squares inside the SCARF. The colours in the rest of the cloth are not important.\n\nShe cuts out only one SCARF, and she never sews two pieces together. Find the largest SIZE of a SCARF that is LIGHT after she has painted. If she cannot get a LIGHT SCARF, print 0.",
  "plain": "You have a table of 0 and 1. Choose a rectangle with at least H rows and at least H columns. You may change at most K cells of this rectangle, from 0 to 1 or from 1 to 0. After that the rectangle must have exactly two times as many 0 as 1. Find the rectangle with the most cells for which this works, and print the number of its cells. Print 0 if no rectangle works.",
  "note": "Two times as many white squares does not mean that half of the squares are black. One of every three squares must be black, so a SIZE like 8 or 10 can never work, no matter how much colour there is.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of squares in each row.\nLine 3: H, the smallest number of rows and of columns of a SCARF.\nLine 4: K, the largest number of squares that can be painted.\nNext R lines: one word of C signs each, only 0 and 1.",
  "output": "One integer, the largest SIZE of a SCARF that can become LIGHT, or 0.",
  "constraints": "1 ≤ R ≤ 15, 1 ≤ C ≤ 30000\n1 ≤ H ≤ R, H ≤ C, 0 ≤ K ≤ 100000",
  "explain": "The cloth has 4 rows with 6 squares. A SCARF needs at least 3 rows and 3 columns, and Bhanu can paint at most 1 square.\nTake the rows 1 to 3 and the columns 1 to 3. These are the squares 011, 010 and 010, with 4 black and 5 white squares.\nAfter she makes one black square white, there are 3 black and 6 white squares. This SCARF is LIGHT, and its SIZE is 9.\nThe rows 2 and 3 of the whole cloth are 12 squares with 5 black ones, and one painted square would be enough. But this piece has only 2 rows, so it is not a SCARF.\nA LIGHT SCARF of the SIZE 12 has 4 black squares, but here every SCARF of the SIZE 12 has at least 6, and she can paint only 1. The larger ones also have too many black squares. So the answer is 9.",
  "tests": [
   {
    "input": "4\n6\n3\n1\n011111\n010110\n010010\n111111",
    "output": "9"
   },
   {
    "input": "3\n4\n1\n0\n0110\n1011\n1101",
    "output": "0"
   }
  ],
  "approach": [
   "Count a black square as +2 and a white square as -1. A LIGHT SCARF has the sum 0, and one painted square changes the sum by 3. So a SCARF is good if its SIZE is divisible by 3 and its sum is from -3 · K to 3 · K.",
   "Take every pair of a top row and a bottom row with at least H rows. Add up the rows between them, so each column becomes one number. Now only a row of C numbers is left, and we look for its longest run of neighbours with a sum in this range.",
   "Make the running sums P[0], P[1], up to P[C]. The run between i and j is good if P[i] and P[j] differ by at most 3 · K. If the number of rows is not divisible by 3, then j - i must be divisible by 3, so look at three groups of places alone.",
   "Comparing all i and j is too slow. Sort the places by their running sum. For each j, the good places i then stand together in the sorted list, and this window only moves to the right.",
   "Keep the smallest place inside the window with a queue from which useless places are removed. The width is j minus this place, and it counts only if it is at least H."
  ],
  "complexity": "O(R² · C · log C) time, O(R · C) space",
  "solution": {
   "python": "import sys\nfrom itertools import accumulate\nfrom operator import sub, add\n\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols, h, k = (int(x) for x in data[:4])\n    # down[i][c] = sum of column c in the first i rows\n    down = [[0] * cols]\n    for w in data[4:4 + rows]:\n        down.append(list(map(add, down[-1], [2 if ch == '1' else -1 for ch in w])))\n    d = 3 * k\n    best = 0\n    for high in range(rows, h - 1, -1):\n        if high * cols <= best:\n            break\n        for top in range(rows - high + 1):\n            wide = max(h - 1, best // high)          # only wider runs are interesting\n            if wide >= cols:\n                break\n            p = [0]\n            p.extend(accumulate(map(sub, down[top + high], down[top])))\n            step = 1 if high % 3 == 0 else 3\n            for first in range(min(step, cols + 1)):\n                order = sorted(range(first, cols + 1, step), key=p.__getitem__)\n                size = len(order)\n                vals = [p[i] for i in order]\n                vals.append(1 << 60)\n                queue = [0] * size                   # smallest place first\n                head = 0\n                tail = -1\n                right = 0\n                for j, v in zip(order, vals):\n                    end = v + d\n                    while vals[right] <= end:\n                        i = order[right]\n                        while tail >= head and queue[tail] > i:\n                            tail -= 1\n                        tail += 1\n                        queue[tail] = i\n                        right += 1\n                    while p[queue[head]] < v - d:\n                        head += 1\n                    if j - queue[head] > wide:\n                        wide = j - queue[head]\n                        best = wide * high\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int rows = Integer.parseInt(in.readLine().trim());\n        int cols = Integer.parseInt(in.readLine().trim());\n        int h = Integer.parseInt(in.readLine().trim());\n        int k = Integer.parseInt(in.readLine().trim());\n        String[] grid = new String[rows];\n        for (int i = 0; i < rows; i++) grid[i] = in.readLine().trim();\n        int d = 3 * k, best = 0;\n        long shift = 1 << 21;\n        for (int top = 0; top < rows; top++) {\n            int[] line = new int[cols];\n            for (int bottom = top; bottom < rows; bottom++) {\n                for (int c = 0; c < cols; c++) line[c] += grid[bottom].charAt(c) == '1' ? 2 : -1;\n                int high = bottom - top + 1;\n                if (high < h || high * cols <= best) continue;\n                int step = high % 3 == 0 ? 1 : 3;\n                int[] p = new int[cols + 1];\n                for (int c = 0; c < cols; c++) p[c + 1] = p[c] + line[c];\n                for (int first = 0; first < step && first <= cols; first++) {\n                    int size = (cols - first) / step + 1;\n                    long[] order = new long[size];\n                    for (int i = 0; i < size; i++) {\n                        int place = first + i * step;\n                        order[i] = (p[place] + shift) * 32768 + place;\n                    }\n                    Arrays.sort(order);\n                    int[] queue = new int[size];\n                    int head = 0, tail = 0, right = 0;\n                    for (int q = 0; q < size; q++) {\n                        int j = (int) (order[q] % 32768), v = p[j];\n                        while (right < size) {\n                            int i = (int) (order[right] % 32768);\n                            if (p[i] > v + d) break;\n                            while (tail > head && queue[tail - 1] > i) tail--;\n                            queue[tail++] = i;\n                            right++;\n                        }\n                        while (p[queue[head]] < v - d) head++;\n                        int wide = j - queue[head];\n                        if (wide >= h) best = Math.max(best, wide * high);\n                    }\n                }\n            }\n        }\n        System.out.println(best);\n    }\n}"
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
  "slug": "carts-behind-the-small-tractor",
  "title": "Carts behind the small tractor",
  "slot": "hard",
  "topic": "Two rounds as one move table, circles",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "On the airport of Agartala a small tractor pulls a long chain of N carts with bags. The places in the chain are numbered from 1 to N, and place 1 is directly behind the tractor. At the start cart number i is on place i, and its LOAD is known in kilograms. The LOAD of a cart never changes.\n\nA machine tests the chain with ROUNDS. After each ROUND all N carts are in the chain again, only their places are different. The ROUNDS are numbered 1, 2, 3 and so on, and there are two kinds.\n\nIn a ROUND with an odd number, first the carts on places 1 and 2 are exchanged, also those on places 3 and 4, those on places 5 and 6, and so on. If one cart is left alone at the end, it keeps its place. After that the first X carts of the chain are taken off together. The other carts move forward, and the X carts are put at the end of the chain. The X carts keep their order.\n\nIn a ROUND with an even number, first the carts on places 2 and 3 are exchanged, also those on places 4 and 5, those on places 6 and 7, and so on. The cart on place 1 keeps its place, and so does a cart that is left alone at the end. After that the last Y carts of the chain are taken off together. The other carts move back, and the Y carts are put at the front of the chain. They keep their order too.\n\nThe machine makes exactly T ROUNDS. It was built by Mr. Anirudh, who also painted it yellow. The STRESS of a cart is the number of its place multiplied by its LOAD. Find the sum of the STRESS of all carts after the last ROUND.",
  "plain": "You have a row of N numbers. In odd rounds, exchange the places (1,2), (3,4), and so on, then move the first X numbers to the end. In even rounds, exchange the places (2,3), (4,5), and so on, then move the last Y numbers to the front. After T rounds, multiply each number by its place and add everything up.",
  "note": "The exchange always comes before the X or Y carts are moved. T can be far too large to make the ROUNDS one by one, and when T is odd, the last ROUND is an odd one.",
  "input": "Line 1: N, the number of carts.\nLine 2: T, the number of ROUNDS.\nLine 3: X, the number of carts that go to the end in an odd ROUND.\nLine 4: Y, the number of carts that go to the front in an even ROUND.\nNext N lines: one integer each, the LOAD of cart 1, cart 2, up to cart N.",
  "output": "One integer, the sum of the STRESS of all carts after T ROUNDS.",
  "constraints": "2 ≤ N ≤ 100000, 0 ≤ T ≤ 1000000000000000000\n0 ≤ X < N, 0 ≤ Y < N, 1 ≤ LOAD ≤ 1000000",
  "explain": "The LOADS are 4, 9, 2, 7, 5 at the start.\nROUND 1 is odd. The exchange gives 9, 4, 7, 2, 5. Then the first cart goes to the end: 4, 7, 2, 5, 9.\nROUND 2 is even. The exchange gives 4, 2, 7, 9, 5. Then the last 2 carts go to the front: 9, 5, 4, 2, 7.\nROUND 3 is odd. The exchange gives 5, 9, 2, 4, 7. Then the first cart goes to the end: 9, 2, 4, 7, 5.\nThe sum is 1 x 9 + 2 x 2 + 3 x 4 + 4 x 7 + 5 x 5 = 78.",
  "tests": [
   {
    "input": "5\n3\n1\n2\n4\n9\n2\n7\n5",
    "output": "78"
   },
   {
    "input": "4\n100001\n1\n3\n10\n20\n30\n40",
    "output": "260"
   }
  ],
  "approach": [
   "One ROUND always moves the cart on a certain place to the same new place, whatever cart it is. But odd and even ROUNDS are different, so take one odd and one even ROUND together as one big step.",
   "Make this big step once with the numbers 1 to N. Now we know for each place from which old place its cart comes.",
   "Follow these places: from a place to the place before it, and so on. After some steps we are back at the beginning, so all places fall apart into circles.",
   "We need T / 2 big steps. In a circle with C places this is the same as the remainder of T / 2 by C. So for each place we find the right cart directly.",
   "If T is odd, make one more odd ROUND by hand. Then add up place x LOAD."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, t, x, y = data[:4]\n    load = data[4:4 + n]\n\n    def odd(row):\n        row = row[:]\n        e = n // 2 * 2\n        row[0:e:2], row[1:e:2] = row[1:e:2], row[0:e:2]\n        return row[x:] + row[:x]\n\n    def even(row):\n        row = row[:]\n        e = 1 + (n - 1) // 2 * 2\n        row[1:e:2], row[2:e:2] = row[2:e:2], row[1:e:2]\n        return row[n - y:] + row[:n - y]\n\n    come = even(odd(list(range(n))))     # the cart on place i comes from place come[i]\n    steps = t // 2\n    row = [0] * n\n    seen = [False] * n\n    for s in range(n):\n        if seen[s]:\n            continue\n        circle = []\n        i = s\n        while not seen[i]:\n            seen[i] = True\n            circle.append(i)\n            i = come[i]\n        k = steps % len(circle)\n        for a, b in zip(circle, circle[k:] + circle[:k]):\n            row[a] = load[b]\n    if t % 2:\n        row = odd(row)\n    print(sum(i * v for i, v in enumerate(row, 1)))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int n, x, y;\n\n    static int[] odd(int[] row) {\n        int[] a = row.clone(), b = new int[n];\n        for (int i = 0; i + 1 < n; i += 2) {\n            a[i] = row[i + 1];\n            a[i + 1] = row[i];\n        }\n        for (int i = 0; i < n; i++) b[i] = a[(i + x) % n];\n        return b;\n    }\n\n    static int[] even(int[] row) {\n        int[] a = row.clone(), b = new int[n];\n        for (int i = 1; i + 1 < n; i += 2) {\n            a[i] = row[i + 1];\n            a[i + 1] = row[i];\n        }\n        for (int i = 0; i < n; i++) b[(i + y) % n] = a[i];\n        return b;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        n = Integer.parseInt(in.readLine().trim());\n        long t = Long.parseLong(in.readLine().trim());\n        x = Integer.parseInt(in.readLine().trim());\n        y = Integer.parseInt(in.readLine().trim());\n        int[] load = new int[n], come = new int[n];\n        for (int i = 0; i < n; i++) {\n            load[i] = Integer.parseInt(in.readLine().trim());\n            come[i] = i;\n        }\n        come = even(odd(come));\n        int[] row = new int[n], circle = new int[n];\n        boolean[] seen = new boolean[n];\n        for (int s = 0; s < n; s++) {\n            int size = 0;\n            for (int i = s; !seen[i]; i = come[i]) {\n                seen[i] = true;\n                circle[size++] = i;\n            }\n            if (size == 0) continue;\n            int k = (int) (t / 2 % size);\n            for (int i = 0; i < size; i++) row[circle[i]] = load[circle[(i + k) % size]];\n        }\n        if (t % 2 == 1) row = odd(row);\n        long sum = 0;\n        for (int i = 0; i < n; i++) sum += (i + 1L) * row[i];\n        System.out.println(sum);\n    }\n}"
  }
 },
 {
  "slug": "pressed-blocks-of-the-quarry",
  "title": "Pressed blocks of the quarry",
  "slot": "hard",
  "topic": "Runs that become one block, then counting DP",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "At the marble quarry of Kishangarh nothing is thrown away. The stone dust is mixed with glue, and it becomes small blocks. N of these blocks lie in a row on a long belt. Each block has a GRADE, which is a whole number. A higher GRADE means a bigger block.\n\nKetan works at the PRESS. The PRESS can take two blocks that lie directly side by side on the belt, but only if both have the same GRADE x. It makes one new block with the GRADE x + 1 out of them. The new block lies at the place of the two old ones, and the belt closes the gap at once. So the new block now has the neighbours that the two old blocks had on their outer sides.\n\nThe crane at the end of the belt is old. It cannot lift a block with the GRADE K or more. So the PRESS may be used only if the new GRADE x + 1 is smaller than K. At the beginning all blocks have a GRADE smaller than K.\n\nKetan can use the PRESS as often as he wants, in any order, and he can stop at any time. He may also not use it at all, so the row at the beginning is a row that he can reach too. A new block can be pressed again. The blocks cannot be turned, and they cannot change their places in the row.\n\nA row is SHORT if no other row that Ketan can reach has fewer blocks. There can be more than one SHORT row. Two rows are different if they do not show the same GRADES in the same order from left to right. How Ketan made a row does not matter. Find the number of blocks in a SHORT row, and how many different SHORT rows he can reach, modulo 1000000007.",
  "plain": "You have a row of numbers. You may replace two equal neighbours x and x by one number x + 1, but only while x + 1 is smaller than K. Do this as often as you want. Make the row as short as possible and print this smallest length. Then count how many different rows with this length you can reach, and print this count modulo 1000000007.",
  "note": "Do not press the first pair that you see. With 1 1 1 2 the first pair gives 2 1 2, and then nothing more is possible. The second pair gives 1 2 2 and then 1 3, which is shorter.",
  "input": "Line 1: N, the number of blocks.\nLine 2: K, the first GRADE that is too heavy for the crane.\nNext N lines: one integer each, the GRADE of a block, from the left to the right.",
  "output": "Two integers: the number of blocks in a SHORT row, and the number of different SHORT rows modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 300, 2 ≤ K ≤ 1000\n1 ≤ GRADE < K",
  "explain": "The row is 2 2 2 1 1 2 3 3, and no block may get the GRADE 5.\nKetan can reach the row 4 2 4. The first five blocks 2 2 2 1 1 become 3 2 2, then 3 3, then 4. The next block 2 stays, and 3 3 becomes 4.\nHe can also reach 2 4 4. The first block stays, the next five blocks 2 2 1 1 2 become 3 2 2, then 3 3, then 4. And 3 3 becomes 4.\nIn 2 4 4 the two blocks with 4 cannot be pressed, because 5 is not smaller than K. With other orders he gets stuck at four blocks, for example at 3 2 4 3.\nNo row with fewer than 3 blocks can be reached, and only these two rows have 3 blocks. So the output is 3 2.",
  "tests": [
   {
    "input": "8\n5\n2\n2\n2\n1\n1\n2\n3\n3",
    "output": "3 2"
   },
   {
    "input": "4\n3\n1\n1\n1\n1",
    "output": "2 1"
   }
  ],
  "approach": [
   "At the end every block of the row was made from a run of neighbours of the old row. So we must know which runs can become one single block, and which GRADE it has.",
   "Fix the first place i of a run and the GRADE v that it should get. There is at most one place where such a run can end. If one run became v, a longer run with the same start has too much stone to become v as well.",
   "So let END[v][i] be the place directly after this run, or \"none\". If the block i itself has the GRADE v, then END[v][i] = i + 1. In all other cases the block with v was made from two blocks with v - 1. The first one starts at i, and the second one starts where the first one ends. So END[v][i] = END[v-1][ END[v-1][i] ].",
   "Calculate this for v = 1, 2, ..., K - 1. The limit of the crane is kept, because larger GRADES are never calculated.",
   "Now go from the right to the left. For the row from place i on, keep the smallest number of blocks and how many different rows have it. Try each v that has an END: the first block is v, and the rest is the row from END[v][i] on. If two values v give the same smallest number, add their counts. No row is counted twice, because another v is another first block."
  ],
  "complexity": "O(N · K) time and space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + n]\n    # runs[i]: pairs (v, e), the blocks i .. e - 1 can become one block v\n    runs = [[] for _ in range(n)]\n    end = [0] * n                 # for the grade v - 1, 0 means none\n    for v in range(1, k):\n        new = [0] * n\n        for i in range(n):\n            if a[i] == v:\n                new[i] = i + 1\n            else:\n                middle = end[i]\n                if 0 < middle < n:\n                    new[i] = end[middle]\n            if new[i]:\n                runs[i].append((v, new[i]))\n        end = new\n    size = [0] * (n + 1)          # fewest blocks for the row from i on\n    rows = [1] * (n + 1)          # how many different rows have this size\n    for i in range(n - 1, -1, -1):\n        size[i] = 1 + min(size[e] for v, e in runs[i])\n        rows[i] = sum(rows[e] for v, e in runs[i]\n                      if size[e] + 1 == size[i]) % 1000000007\n    print(size[0], rows[0])\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), k = in.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = in.nextInt();\n        // end[v][i]: the blocks i .. end - 1 can become one block v, 0 means none\n        int[][] end = new int[k][n + 1];\n        for (int v = 1; v < k; v++) {\n            for (int i = 0; i < n; i++) {\n                if (a[i] == v) end[v][i] = i + 1;\n                else if (end[v - 1][i] > 0) end[v][i] = end[v - 1][end[v - 1][i]];\n            }\n        }\n        int[] size = new int[n + 1];\n        long[] rows = new long[n + 1];\n        rows[n] = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            size[i] = Integer.MAX_VALUE;\n            for (int v = 1; v < k; v++) {\n                int e = end[v][i];\n                if (e == 0) continue;\n                if (size[e] + 1 < size[i]) {\n                    size[i] = size[e] + 1;\n                    rows[i] = 0;\n                }\n                if (size[e] + 1 == size[i]) rows[i] = (rows[i] + rows[e]) % 1000000007L;\n            }\n        }\n        System.out.println(size[0] + \" \" + rows[0]);\n    }\n}"
  }
 },
 {
  "slug": "one-new-letter-in-the-border",
  "title": "One new letter in the border",
  "slot": "hard",
  "topic": "Growing from each middle, loss and gain",
  "reported": {
   "when": "23 April 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The weavers of Maheshwar make silk saris with a border, and in every border there is a word of small letters from a to z. The word S of today was woven with an old card, and Rehana wants to change it a little before the next sari.\n\nShe takes a PIECE of the word, that is one or more letters that stand directly side by side. A PIECE is BALANCED if it is read the same from left to right and from right to left. A PIECE with only one letter is always BALANCED. The CHARM of a word is the number of its BALANCED PIECES. If two PIECES look the same but stand at different places of the word, they are counted as two.\n\nChanging the card is slow work. Rehana has time to change exactly one letter of S, and the new letter must really be another letter than the old one. It can be any other letter from a to z. The other letters stay as they are, and no letter is added or taken away. She may not leave the word unchanged, because the owner of the mill wants to see something new in the border.\n\nOf course a change can also destroy some BALANCED PIECES that were in the word before. Find the largest possible CHARM of the word after the change.",
  "plain": "You have a word. You must change exactly one letter into a different letter. After that, count all runs of neighbouring letters that read the same from both sides. Equal runs at different places count separately, and single letters count too. Print the largest count that you can get.",
  "note": "You must change a letter, even if every change makes the count smaller. And one change does both things at the same time: new BALANCED PIECES come and old ones go.",
  "input": "Line 1: S, the word in the border.",
  "output": "One integer, the largest possible CHARM after the change.",
  "constraints": "1 ≤ length of S ≤ 2000",
  "explain": "The word is abcacda. It has 7 single letters and the PIECE cac, so its CHARM is 8.\nRehana changes the letter d into b and gets abcacba.\nNow the BALANCED PIECES are the 7 single letters, cac, bcacb and abcacba. The CHARM is 10.\nAnother way is b into a. Then the word aacacda has the 7 single letters, aa, aca and cac, which is also 10.\nNo change gives more than 10.",
  "tests": [
   {
    "input": "abcacda",
    "output": "10"
   },
   {
    "input": "aaaa",
    "output": "7"
   }
  ],
  "approach": [
   "Every BALANCED PIECE has a middle, which is a letter or the space between two letters. For each middle grow to both sides while the letters are equal. This gives the CHARM of the old word.",
   "LOSS of a place: how many old BALANCED PIECES contain this place, but not as their middle letter. If this letter changes, all of them are gone. With a middle whose largest PIECE reaches K steps to each side, the letter D steps away from the middle is in K - D + 1 of them.",
   "GAIN of a place and a new letter: when the growing stops, the two letters at the ends are different. Change one of them into the other one, and this PIECE becomes BALANCED. Then go on growing behind it until the next pair that is different. Add the number of new PIECES to the GAIN of both possible changes.",
   "The result for a place and a letter is the old CHARM minus LOSS plus GAIN. Take the largest one over all places and all other letters."
  ],
  "complexity": "O(N²) time, O(26 · N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    s = sys.stdin.readline().strip()\n    n = len(s)\n    charm = 0\n    loss = [0] * n\n    gain = [{} for _ in range(n)]\n    for mid in range(2 * n - 1):\n        left = mid // 2\n        right = mid - left\n        if left == right:\n            charm += 1           # the single letter\n            left -= 1\n            right += 1\n        first = left\n        while left >= 0 and right < n and s[left] == s[right]:\n            left -= 1\n            right += 1\n        reach = first - left\n        charm += reach\n        # the nearest letters are in all \"reach\" pieces, the farthest in 1\n        a, b = left + 1, right - 1\n        for d in range(1, reach + 1):\n            loss[a] += d\n            loss[b] += d\n            a += 1\n            b -= 1\n        if left >= 0 and right < n:\n            x, y = left, right\n            left -= 1\n            right += 1\n            while left >= 0 and right < n and s[left] == s[right]:\n                left -= 1\n                right += 1\n            more = x - left\n            gain[x][s[y]] = gain[x].get(s[y], 0) + more\n            gain[y][s[x]] = gain[y].get(s[x], 0) + more\n    print(max(charm - loss[i] + max(gain[i].values(), default=0) for i in range(n)))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        int n = s.length();\n        long charm = 0;\n        long[] loss = new long[n];\n        long[][] gain = new long[n][26];\n        for (int mid = 0; mid < 2 * n - 1; mid++) {\n            int left = mid / 2, right = mid - left;\n            if (left == right) {\n                charm++;\n                left--;\n                right++;\n            }\n            int first = left;\n            while (left >= 0 && right < n && s.charAt(left) == s.charAt(right)) {\n                left--;\n                right++;\n            }\n            int reach = first - left;\n            charm += reach;\n            for (int d = 1; d <= reach; d++) {\n                loss[left + d] += d;\n                loss[right - d] += d;\n            }\n            if (left >= 0 && right < n) {\n                int x = left, y = right;\n                left--;\n                right++;\n                while (left >= 0 && right < n && s.charAt(left) == s.charAt(right)) {\n                    left--;\n                    right++;\n                }\n                gain[x][s.charAt(y) - 'a'] += x - left;\n                gain[y][s.charAt(x) - 'a'] += x - left;\n            }\n        }\n        long best = 0;\n        for (int i = 0; i < n; i++)\n            for (int c = 0; c < 26; c++)\n                if (c != s.charAt(i) - 'a') best = Math.max(best, charm - loss[i] + gain[i][c]);\n        System.out.println(best);\n    }\n}"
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
  "slug": "the-number-that-shrinks",
  "title": "The number that shrinks",
  "slot": "hard",
  "topic": "Digit DP on binary digits with a remainder",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "The lighthouse of Muttom has a second signal for the fishing boats. It is a long board with many lamps in one line. The first lamp is worth 1, the next one is worth 2, then 4, then 8, and so on. Each lamp is worth two times as much as the lamp before it, and the last lamp is worth more than any number that is needed here.\n\nThe board SHOWS a number if the worths of all lamps that are on add up to this number. For each number there is only one way to do it. For example, 13 is shown by the three lamps 8, 4 and 1.\n\nCyril is the keeper. At sunset he puts a START NUMBER on the board. Then the board begins to shrink it by itself. In one TURN it counts how many lamps are on, and then it SHOWS this count in place of the old number. So 13 becomes 3 after one TURN. The board does one TURN after another, and it stops when it SHOWS the number 1. If the START NUMBER is 1, the board stops at once and does no TURN at all.\n\nThe boats know what the number of TURNS means. K TURNS mean that the sea is calm. A START NUMBER is called CALM if the board needs exactly K TURNS until it stops.\n\nThe harbour office has some more rules. Cyril gets a list of Q evenings, and each evening has two numbers L and R. The START NUMBER of this evening must be from L to R, and both ends are allowed. On every evening it must also be divisible by D, because D boats wait outside and the number is used to give them their places.\n\nFor each evening count how many CALM START NUMBERS follow all these rules. Find the sum of these Q counts.",
  "plain": "One TURN replaces a number by the count of 1s in its binary form. Repeat this until the number is 1. For each of Q ranges, count the numbers from L to R that are divisible by D and that need exactly K TURNS. The number 1 needs 0 TURNS. Print the sum of all Q counts. A number that lies in two ranges counts in both.",
  "note": "R can be 1000000000000000, so you can not try all numbers. And the number 1 needs 0 TURNS, but the number 2 needs one TURN, because it is shown by one lamp only.",
  "input": "Line 1: Q, the number of evenings.\nLine 2: K, the wanted number of TURNS.\nLine 3: D, every START NUMBER must be divisible by D.\nNext Q lines: two integers L and R, the range of an evening.",
  "output": "One integer, the sum of the counts of all Q evenings.",
  "constraints": "1 ≤ Q ≤ 1000, 0 ≤ K ≤ 6, 1 ≤ D ≤ 60\n1 ≤ L ≤ R ≤ 1000000000000000",
  "explain": "On both evenings the number must be divisible by 3 and need exactly 2 TURNS.\nFrom 5 to 30 there are 6, 9, 12, 15, 18, 21, 24, 27 and 30. The number 6 is shown by two lamps, so it becomes 2 and then 1. This is 2 TURNS. The numbers 9, 12, 18 and 24 also have two lamps.\nThe numbers 15, 27 and 30 have four lamps. They become 4 and then 1, again 2 TURNS.\nBut 21 has the three lamps 16, 4 and 1. It becomes 3, then 2, then 1, and this is 3 TURNS. So the first evening has 8 numbers.\nFrom 20 to 26 there are 21 and 24, and only 24 is right. The sum is 8 + 1 = 9.",
  "tests": [
   {
    "input": "2\n2\n3\n5 30\n20 26",
    "output": "9"
   },
   {
    "input": "1\n1\n1\n1 8",
    "output": "3"
   }
  ],
  "approach": [
   "The first TURN makes every number very small: a number below 2 to the power 50 has at most 50 lamps on. So calculate the TURNS of 1 to 50 directly. A larger number needs one TURN more than its count of lamps. The number 1 is a special case, it needs 0 TURNS.",
   "The result for L to R is the count for all numbers below R + 1, minus the count for all numbers below L.",
   "First prepare a table for all evenings: with B lamps that are free to be on or off, in how many ways are exactly C of them on, and the remainder of their sum after dividing by D is M? The table for B + 1 lamps comes from the table for B lamps: the new lamp is off, or it is on and adds its worth to the remainder.",
   "Now count the numbers below Y. Go through the binary digits of Y from the largest. At each digit 1, a smaller number can have 0 at this place, and then all lower lamps are free. The lamps before this place are fixed, so we know their count and their remainder. The table gives the number of ways that bring the remainder to 0.",
   "Only add the ways whose complete count of lamps needs exactly K - 1 TURNS."
  ],
  "complexity": "O(B² · D + Q · B²) time with B = 50 binary digits, O(B² · D) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    q, k, d = data[:3]\n    turns = [0] * 64\n    for c in range(2, 64):\n        turns[c] = turns[bin(c).count('1')] + 1\n    size = 51\n    # ways[b][m][c]: b free lamps, remainder m, exactly c of them on\n    ways = [[[0] * (size + 1) for _ in range(d)]]\n    ways[0][0][0] = 1\n    worth = 1 % d\n    for b in range(size - 1):\n        old = ways[-1]\n        new = []\n        for m in range(d):\n            off = old[m]\n            on = old[(m - worth) % d]\n            new.append([off[0]] + [off[c] + on[c - 1] for c in range(1, size + 1)])\n        ways.append(new)\n        worth = worth * 2 % d\n    good = [c for c in range(1, size) if turns[c] == k - 1]\n\n    def below(y):\n        \"\"\"numbers from 1 to y - 1, divisible by d, with exactly k turns\"\"\"\n        if k == 0:\n            return 1 if d == 1 and y > 1 else 0\n        total = lamps = front = 0\n        for b in range(y.bit_length() - 1, -1, -1):\n            if y >> b & 1:\n                row = ways[b][-front % d]\n                for c in good:\n                    if lamps <= c <= lamps + b:\n                        total += row[c - lamps]\n                lamps += 1\n                front += 1 << b\n        if k == 1 and d == 1 and y > 1:\n            total -= 1                     # the number 1 needs no turn\n        return total\n\n    answer = 0\n    for i in range(q):\n        answer += below(data[4 + 2 * i] + 1) - below(data[3 + 2 * i])\n    print(answer)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static final int SIZE = 51;\n    static int k, d;\n    static int[] turns = new int[64];\n    static long[][][] ways;\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int q = Integer.parseInt(in.readLine().trim());\n        k = Integer.parseInt(in.readLine().trim());\n        d = Integer.parseInt(in.readLine().trim());\n        for (int c = 2; c < 64; c++) turns[c] = turns[Integer.bitCount(c)] + 1;\n        // ways[b][c][m]: b free lamps, exactly c of them on, remainder m\n        ways = new long[SIZE + 1][SIZE + 2][d];\n        ways[0][0][0] = 1;\n        long worth = 1 % d;\n        for (int b = 0; b < SIZE; b++) {\n            for (int c = 0; c <= b; c++)\n                for (int m = 0; m < d; m++) {\n                    long v = ways[b][c][m];\n                    if (v == 0) continue;\n                    ways[b + 1][c][m] += v;\n                    ways[b + 1][c + 1][(int) ((m + worth) % d)] += v;\n                }\n            worth = worth * 2 % d;\n        }\n        long answer = 0;\n        for (int i = 0; i < q; i++) {\n            StringTokenizer st = new StringTokenizer(in.readLine());\n            long low = Long.parseLong(st.nextToken()), high = Long.parseLong(st.nextToken());\n            answer += below(high + 1) - below(low);\n        }\n        System.out.println(answer);\n    }\n\n    // numbers from 1 to y - 1, divisible by d, with exactly k turns\n    static long below(long y) {\n        if (y <= 1) return 0;\n        if (k == 0) return d == 1 ? 1 : 0;\n        long total = 0, front = 0;\n        int lamps = 0;\n        for (int b = SIZE - 1; b >= 0; b--) {\n            if ((y >> b & 1) == 0) continue;\n            int need = (int) ((d - front % d) % d);\n            for (int c = 0; c <= b; c++) {\n                int all = c + lamps;\n                if (all > 0 && turns[all] == k - 1) total += ways[b][c][need];\n            }\n            lamps++;\n            front += 1L << b;\n        }\n        if (k == 1 && d == 1) total--;\n        return total;\n    }\n}"
  }
 },
 {
  "slug": "horn-signals-of-the-quarry",
  "title": "Horn signals of the quarry",
  "slot": "hard",
  "topic": "Count the endings, then build letter by letter",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The marble quarry near Makrana warns its workers with a horn before every blast. The horn has three tones, and they are written as the letters A, B and C. One SIGNAL is a row of exactly N letters, for example ABBC if N is 4.\n\nEach tone needs some compressed air. Tone A needs PA units, tone B needs PB units and tone C needs PC units. While a SIGNAL is played, a small meter on the wall adds up all units from the first letter on. The number on this meter is called the DRAW. Before the first letter the DRAW is 0. The horn was made in 1974, and nobody has repaired the meter since then.\n\nThe pump under the horn works in strokes of 4 units. If the DRAW can be divided by 4 directly after a letter, the pump is at REST at this moment. The number 0 can be divided by 4 too. Then the valve is stiff, so the next letter may not be the same letter as the one that was just played. At all other moments every letter may follow. For the first letter there is no rule, because nothing was played before it.\n\nA SIGNAL is VALID if it never breaks the rule of the valve, and if the pump is at REST after the last letter. Mahesh writes all VALID SIGNALS into a book, in the order of a dictionary. So the SIGNALS with A in front come first, then those with B, then those with C. If the first letters are equal, the second letters decide, and so on. Find the SIGNAL number K in this book, or print NONE if the book has fewer than K SIGNALS.",
  "plain": "Look at all words of N letters from A, B and C. Add up the units of the letters from left to right. Each time the sum can be divided by 4, the next letter must be different from the letter before it. The full sum of the word must also be divisible by 4. Sort all good words like in a dictionary and print the one at place K, counted from 1. Print NONE if there are not so many.",
  "note": "0 can be divided by 4 too. So a letter that needs 0 units can leave the pump at REST again. But the rule of the valve does not touch the first letter, because there is no letter before it.",
  "input": "Line 1: N, the number of letters in a SIGNAL.\nLine 2: three integers PA, PB and PC, the units for the tones A, B and C.\nLine 3: K, the place in the book, counted from 1.",
  "output": "One word of N letters, or NONE.",
  "constraints": "1 ≤ N ≤ 60, 0 ≤ PA, PB, PC ≤ 1000\n1 ≤ K ≤ 1000000000000000000",
  "explain": "The full sum must be 4, 8 or 12. The words with these sums, in the order of a dictionary, begin with AAAA, AACC, ABBC, ABCB, ACAC, ACBB, ACCA, BABC.\nIn AAAA the DRAW is 1, 2, 3, 4. It can be divided by 4 only at the end, so the word is VALID.\nIn ACCA the DRAW is 4 after the letters A and C. The next letter is C again, and this is not allowed. So ACCA is not in the book.\nIn ACAC the DRAW is also 4 after A and C, but then A follows. This is fine.\nIn BABC the DRAW is 2, 3, 5, 8. The word is VALID, and it is number 7 in the book.",
  "tests": [
   {
    "input": "4\n1 2 3\n7",
    "output": "BABC"
   },
   {
    "input": "3\n2 4 5\n6",
    "output": "CCA"
   }
  ],
  "approach": [
   "What may follow after some letters does not depend on all of them. Only three things matter: how many letters are still missing, the DRAW after division by 4 (the remainder), and the last letter.",
   "For each such state count in how many ways the word can be finished correctly. With 0 letters missing the count is 1 if the remainder is 0, else 0. With more letters missing, add the counts of all letters that are allowed next.",
   "Then build the word from the left. At each place try A, then B, then C. The count of the new state says how many words begin like this.",
   "If K is larger than this count, subtract the count from K and try the next letter. If not, this letter is right, go to the next place.",
   "If K is larger than the count of all words, print NONE. The counts can be larger than 64 bits, so in Java cut them off a little above the largest K."
  ],
  "complexity": "O(N) time and space (12 states for each place, 3 letters)",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[4]\n    need = [x % 4 for x in data[1:4]]\n    # ways[left][rest][last]: correct ways to add \"left\" more letters\n    # last = 3 means that no letter was played yet\n    ways = [[[0] * 4 for _ in range(4)] for _ in range(n + 1)]\n    ways[0][0] = [1, 1, 1, 1]\n    for left in range(1, n + 1):\n        for rest in range(4):\n            for last in range(4):\n                total = 0\n                for x in range(3):\n                    if rest == 0 and x == last:\n                        continue\n                    total += ways[left - 1][(rest + need[x]) % 4][x]\n                ways[left][rest][last] = total\n    if k > ways[n][0][3]:\n        print('NONE')\n        return\n    word = []\n    rest, last = 0, 3\n    for left in range(n - 1, -1, -1):\n        for x in range(3):\n            if rest == 0 and x == last:\n                continue\n            count = ways[left][(rest + need[x]) % 4][x]\n            if k <= count:\n                break\n            k -= count\n        word.append('ABC'[x])\n        rest = (rest + need[x]) % 4\n        last = x\n    print(''.join(word))\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt();\n        int[] need = new int[3];\n        for (int i = 0; i < 3; i++) need[i] = in.nextInt() % 4;\n        long k = in.nextLong();\n        long cap = 2000000000000000000L;\n        long[][][] ways = new long[n + 1][4][4];\n        Arrays.fill(ways[0][0], 1);\n        for (int left = 1; left <= n; left++) {\n            for (int rest = 0; rest < 4; rest++) {\n                for (int last = 0; last < 4; last++) {\n                    long total = 0;\n                    for (int x = 0; x < 3; x++) {\n                        if (rest == 0 && x == last) continue;\n                        total += ways[left - 1][(rest + need[x]) % 4][x];\n                    }\n                    ways[left][rest][last] = Math.min(cap, total);\n                }\n            }\n        }\n        if (k > ways[n][0][3]) {\n            System.out.println(\"NONE\");\n            return;\n        }\n        StringBuilder word = new StringBuilder();\n        int rest = 0, last = 3;\n        for (int left = n - 1; left >= 0; left--) {\n            for (int x = 0; x < 3; x++) {\n                if (rest == 0 && x == last) continue;\n                long count = ways[left][(rest + need[x]) % 4][x];\n                if (k <= count) {\n                    word.append(\"ABC\".charAt(x));\n                    rest = (rest + need[x]) % 4;\n                    last = x;\n                    break;\n                }\n                k -= count;\n            }\n        }\n        System.out.println(word);\n    }\n}"
  }
 },
 {
  "slug": "names-on-one-ribbon",
  "title": "Names on one ribbon",
  "slot": "hard",
  "topic": "Bitmask table over words with overlaps",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The theatre of Thalassery is 100 years old, and N plays were shown on its stage. For the birthday the painter Jatin will write the names of all these plays on one long RIBBON of thin cloth. Each name is one word of small letters from a to z.\n\nThe RIBBON is only one line of letters without spaces between them. It will hang in the middle of the hall, and the cloth is so thin that the people on both sides can read it. The people on the front side read the letters from left to right. The people on the back side read the same letters from right to left. The letters themselves look fine from both sides.\n\nA name is SHOWN if the people on at least one side can read it on the RIBBON as a run of letters directly side by side, without other letters between them. It is not needed that both sides can read it. So some names can be SHOWN to the front side and other names only to the back side.\n\nTwo names may use the same letters of the RIBBON. A name may also lie completely inside another name. Letters that belong to no name are allowed, but every letter costs gold colour, and gold colour is expensive. The names may come on the RIBBON in any order, and Jatin does not have to keep the order of the list.\n\nFind the smallest number of letters on a RIBBON on which all N names are SHOWN.",
  "plain": "You have N words. Find the shortest line of letters in which every word can be found as a piece without gaps. For each word it is also fine if you find the word written backwards. Words can share letters. Print the length of the shortest line.",
  "note": "Each name can be turned around alone, so one name can be read from the left and the next one from the right. Joining the two names with the largest common piece first is not always the best way.",
  "input": "Line 1: N, the number of names.\nNext N lines: one word each, the name of a play.",
  "output": "One integer, the smallest number of letters on the RIBBON.",
  "constraints": "1 ≤ N ≤ 12\n1 ≤ length of a name ≤ 40",
  "explain": "The names are nima, mina, mani and nani.\nTake the RIBBON nanimani with 8 letters. From the front side people read nani at the letters 1 to 4, nima at 3 to 6 and mani at 5 to 8.\nFrom the back side the RIBBON is inaminan. There the letters 4 to 7 are mina, so this name is SHOWN too.\nIf all names had to be read from the front side, 10 letters would be needed.\nThere is no RIBBON with 7 letters that shows all four names, so the answer is 8.",
  "tests": [
   {
    "input": "4\nnima\nmina\nmani\nnani",
    "output": "8"
   },
   {
    "input": "3\nabc\ncba\nbc",
    "output": "3"
   }
  ],
  "approach": [
   "First remove names that are not needed. If a name or its backward form lies inside another name, it is SHOWN together with this name. If two names are equal, or one is the other one backwards, keep only one of them.",
   "Now no name lies inside another one. Write the names one after another in some order, each one forwards or backwards, and let neighbours share as many letters as possible.",
   "For each two names and each direction, prepare the largest number of letters that the end of the first one and the beginning of the second one have in common.",
   "Trying all orders is too slow. Use a table: which names are already used, which name is the last one, and in which direction it is written. The value is the smallest length so far.",
   "To add a name that is not used yet, add its length minus the letters that it shares with the last name. The answer is the smallest value when all names are used."
  ],
  "complexity": "O(2^N · N²) time, O(2^N · N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    names = sorted(set(data[1:1 + int(data[0])]), key=len, reverse=True)\n    keep = []\n    for w in names:\n        if not any(w in x or w[::-1] in x for x in keep):\n            keep.append(w)\n    n = len(keep)\n    # form 2 * i is name i, form 2 * i + 1 is name i backwards\n    form = []\n    for w in keep:\n        form.append(w)\n        form.append(w[::-1])\n    total = 2 * n\n    add = [[0] * total for _ in range(total)]\n    for i in range(total):\n        for j in range(total):\n            if i // 2 != j // 2:\n                a, b = form[i], form[j]\n                c = min(len(a), len(b)) - 1\n                while c and a[-c:] != b[:c]:\n                    c -= 1\n                add[i][j] = len(b) - c\n    far = 10 ** 9\n    full = 1 << n\n    best = [[far] * total for _ in range(full)]\n    for i in range(total):\n        best[1 << (i // 2)][i] = len(form[i])\n    for used in range(1, full):\n        row = best[used]\n        last = [(row[i], add[i]) for i in range(total) if row[i] < far]\n        for j in range(n):\n            if not used >> j & 1:\n                to = best[used | 1 << j]\n                for f in (2 * j, 2 * j + 1):\n                    v = min([x + y[f] for x, y in last])\n                    if v < to[f]:\n                        to[f] = v\n    print(min(best[full - 1]))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int all = Integer.parseInt(in.readLine().trim());\n        String[] names = new String[all];\n        for (int i = 0; i < all; i++) names[i] = in.readLine().trim();\n        Arrays.sort(names, (a, b) -> b.length() - a.length());\n        List<String> form = new ArrayList<>();\n        for (String w : names) {\n            String back = new StringBuilder(w).reverse().toString();\n            boolean inside = false;\n            for (String x : form) if (x.contains(w)) inside = true;\n            if (!inside) {\n                form.add(w);\n                form.add(back);\n            }\n        }\n        int total = form.size(), n = total / 2;\n        int[][] add = new int[total][total];\n        for (int i = 0; i < total; i++)\n            for (int j = 0; j < total; j++) {\n                String a = form.get(i), b = form.get(j);\n                int c = Math.min(a.length(), b.length()) - 1;\n                while (c > 0 && !a.endsWith(b.substring(0, c))) c--;\n                add[i][j] = b.length() - c;\n            }\n        int far = 1000000000;\n        int[][] best = new int[1 << n][total];\n        for (int[] row : best) Arrays.fill(row, far);\n        for (int i = 0; i < total; i++) best[1 << (i / 2)][i] = form.get(i).length();\n        for (int used = 1; used < 1 << n; used++)\n            for (int i = 0; i < total; i++) {\n                if (best[used][i] >= far) continue;\n                for (int j = 0; j < total; j++) {\n                    if ((used >> (j / 2) & 1) == 1) continue;\n                    int to = used | 1 << (j / 2);\n                    best[to][j] = Math.min(best[to][j], best[used][i] + add[i][j]);\n                }\n            }\n        int answer = far;\n        for (int v : best[(1 << n) - 1]) answer = Math.min(answer, v);\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "the-torn-book-of-the-star-watchers",
  "title": "The torn book of the star watchers",
  "slot": "hard",
  "topic": "Each prime alone, inclusion and exclusion",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the observatory of Japal the star watchers wrote one number into a book each night. It was the number of stars that they had counted, so it was a whole number and at least 1. The book has N pages, one for each night, with one number on each page. Now Lalita wants to print the book again, but many pages were torn out by the wind.\n\nF pages are still there, and the numbers on them can be read. On all other pages the number is lost. Lalita knows only two more things. They stand on the hard cover of the book.\n\nThe first one is the GRAIN of the book. This is the largest whole number that divides all N numbers without a remainder. The GRAIN is G. The second one is the ROOF of the book. This is the smallest whole number, at least 1, that can be divided by each of the N numbers without a remainder. The ROOF is L. The cover is made of blue cloth, and it is in good condition.\n\nA FILLING gives one number to each lost page. The numbers on the F pages stay as they are. A FILLING is TRUE if the full book with its N numbers has exactly the GRAIN G and exactly the ROOF L. Two FILLINGS are different if at least one page has a different number, so the order of the pages matters. If no page is lost, there is only one FILLING, the empty one, and it is TRUE if the book fits the cover.\n\nIt is possible that somebody made a mistake on the cover, and then there may be no TRUE FILLING at all. Find how many TRUE FILLINGS there are, modulo 1000000007.",
  "plain": "Count the lists of N whole numbers for which two things are right. The largest number that divides all of them is exactly G, and the smallest number that all of them divide is exactly L. F places of the list are already given and cannot be changed. The order matters. Print the count modulo 1000000007. If it is impossible, print 0.",
  "note": "It is not enough that every number is a multiple of G and a divisor of L. All numbers together must really reach G and L. And the given numbers may already do a part of this work.",
  "input": "Line 1: N, the number of pages.\nLine 2: G, the GRAIN on the cover.\nLine 3: L, the ROOF on the cover.\nLine 4: F, the number of pages that can be read.\nNext F lines: two integers each, the page (1 to N) and the number on it. No page comes twice.",
  "output": "One integer, the number of TRUE FILLINGS modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 1000000000, 0 ≤ F ≤ 1000, F ≤ N\n1 ≤ G ≤ L ≤ 1000000000000, 1 ≤ every number on a page ≤ 1000000000000",
  "explain": "Page 2 has the number 4, and the pages 1 and 3 are lost. The GRAIN must be 2 and the ROOF must be 24.\nEvery number must be a multiple of 2 and must divide 24, so only 2, 4, 6, 8, 12 and 24 are possible.\nPage 1 and page 3 can be 2 and 24, 6 and 8, or 6 and 24. For example the book 6, 4, 8 has the GRAIN 2 and the ROOF 24.\nEach of these three pairs can also be written the other way round. This gives 6 TRUE FILLINGS.\nThe pair 8 and 12 is wrong, because 8, 4 and 12 can all be divided by 4. The pair 2 and 12 is wrong too, because 2, 4 and 12 all divide 12. So the answer is 6.",
  "tests": [
   {
    "input": "3\n2\n24\n1\n2 4",
    "output": "6"
   },
   {
    "input": "2\n3\n18\n2\n1 6\n2 9",
    "output": "1"
   }
  ],
  "approach": [
   "If L cannot be divided by G, the answer is 0. It is also 0 if a given number is not a multiple of G or does not divide L. If all is fine, divide every number by G. Now the GRAIN must be 1 and the ROOF must be Q = L / G.",
   "Split Q into primes. For one prime p that is in Q exactly e times, each number of the list has p between 0 and e times. The GRAIN is right if some number has it 0 times. The ROOF is right if some number has it e times. Different primes do not disturb each other, so multiply their counts.",
   "Let m = N - F be the number of free places. For one prime there are (e + 1)^m ways in total. Take away the ways in which no number has 0, these are e^m. Take away the ways in which no number has e, these are also e^m. The ways without both were taken away twice, so add (e - 1)^m.",
   "If a given number already has 0 of this prime, no way is without 0. Then the parts that belong to \"no 0\" are left out. In the same way leave out the parts of \"no e\" if a given number already has e.",
   "Q is at most 10^12, so testing divisors up to 10^6 finds all primes. The powers are calculated by squaring. The empty product 0^0 counts as 1."
  ],
  "complexity": "O(√L + F · P) time, where P is the number of different primes (at most 11)",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, g, top, f = data[:4]\n    mod = 1000000007\n    given = data[5:4 + 2 * f:2]\n    if top % g or any(x % g or top % x for x in given):\n        print(0)\n        return\n    given = [x // g for x in given]\n    free = n - f\n    q = top // g\n    primes = []\n    d = 2\n    while d * d <= q:\n        if q % d == 0:\n            e = 0\n            while q % d == 0:\n                q //= d\n                e += 1\n            primes.append((d, e))\n        d += 1 if d == 2 else 2\n    if q > 1:\n        primes.append((q, 1))\n    answer = 1\n    for d, e in primes:\n        full = d ** e\n        zero = any(x % d for x in given)            # a page has it 0 times\n        most = any(x % full == 0 for x in given)    # a page has it e times\n        ways = pow(e + 1, free, mod)\n        if not zero:\n            ways -= pow(e, free, mod)\n        if not most:\n            ways -= pow(e, free, mod)\n        if not zero and not most:\n            ways += pow(e - 1, free, mod)\n        answer = answer * ways % mod\n    print(answer)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    static final long MOD = 1000000007L;\n\n    static long power(long base, long times) {\n        long out = 1;\n        base %= MOD;\n        while (times > 0) {\n            if (times % 2 == 1) out = out * base % MOD;\n            base = base * base % MOD;\n            times /= 2;\n        }\n        return out;\n    }\n\n    static long[] given;\n    static long free;\n\n    static long count(long prime, int e) {\n        long full = 1;\n        for (int i = 0; i < e; i++) full *= prime;\n        boolean zero = false, most = false;\n        for (long x : given) {\n            if (x % prime != 0) zero = true;\n            if (x % full == 0) most = true;\n        }\n        long ways = power(e + 1, free);\n        if (!zero) ways -= power(e, free);\n        if (!most) ways -= power(e, free);\n        if (!zero && !most) ways += power(e - 1, free);\n        return ((ways % MOD) + MOD) % MOD;\n    }\n\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        long n = in.nextLong(), g = in.nextLong(), top = in.nextLong();\n        int f = in.nextInt();\n        given = new long[f];\n        boolean good = top % g == 0;\n        for (int i = 0; i < f; i++) {\n            in.nextLong();\n            long x = in.nextLong();\n            if (x % g != 0 || top % x != 0) good = false;\n            given[i] = x / g;\n        }\n        if (!good) {\n            System.out.println(0);\n            return;\n        }\n        free = n - f;\n        long q = top / g, answer = 1;\n        for (long d = 2; d * d <= q; d++) {\n            if (q % d != 0) continue;\n            int e = 0;\n            while (q % d == 0) {\n                q /= d;\n                e++;\n            }\n            answer = answer * count(d, e) % MOD;\n        }\n        if (q > 1) answer = answer * count(q, 1) % MOD;\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "silk-around-the-drum",
  "title": "Silk around the drum",
  "slot": "hard",
  "topic": "Table over how many of each colour are used",
  "reported": {
   "when": "Interview, August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In a silk mill at Bhagalpur, N rolls of silk lie in one row on a long table. Every roll has one of three colours. The clerk writes R for a red roll, G for a green roll and Y for a yellow roll, so the row is a word of N letters.\n\nTomorrow the machine master Trilok will sew the rolls together, end to end, in exactly the order in which they lie on the table. After that he also sews the end of the last roll to the beginning of the first roll. So he gets one closed BAND of silk without an end, and this BAND runs around the big drum.\n\nWhere two rolls are sewn together, their colours must be different, or the picture on the drum is wrong. A row is READY if this is true for all N places of the BAND where two rolls are sewn together. Today Trilok must bring the row into such an order.\n\nThe rolls are heavy. In one SWAP he takes two rolls that lie directly side by side on the table, and they change their places. The table is long and straight, so the first and the last roll do not lie side by side, and they cannot be changed in one SWAP. No roll is added and none is taken away. Find the smallest number of SWAPS after which the row is READY. If the row can never be READY, print -1.",
  "plain": "You have a word made of R, G and Y. In one step you exchange two letters that are direct neighbours in the word. At the end no two neighbours may be the same letter, and the first letter must also be different from the last letter. Find the smallest number of steps, or print -1 if it is impossible.",
  "note": "The first and the last roll must have different colours too, because the BAND is closed. But they are neighbours only in the BAND, not on the table, so a SWAP between them is not allowed.",
  "input": "Line 1: N, the number of rolls.\nLine 2: a word of N letters, only R, G and Y.",
  "output": "One integer, the smallest number of SWAPS, or -1.",
  "constraints": "2 ≤ N ≤ 180",
  "explain": "The row is RRGGYYR. In the BAND there are 4 wrong places: R next to R, G next to G, Y next to Y, and the last R next to the first R.\nTrilok changes the rolls 2 and 3 and gets RGRGYYR. Then he changes the rolls 6 and 7 and gets RGRGYRY.\nIn RGRGYRY no two neighbours have the same colour, and the last Y is next to the first R in the BAND. So the row is READY after 2 SWAPS.\nAfter only one SWAP at least one of the 4 wrong places is still there. So the answer is 2.",
  "tests": [
   {
    "input": "7\nRRGGYYR",
    "output": "2"
   },
   {
    "input": "4\nRRRG",
    "output": "-1"
   }
  ],
  "approach": [
   "Rolls of the same colour never need to pass each other. So the first red place in the new row gets the first red roll of the old row, the second one gets the second red roll, and so on.",
   "Build the new row from left to right. It is enough to know how many red, green and yellow rolls are already used, and the colour of the last one.",
   "When the next roll is taken, it must pass all rolls that lay before it and are not used yet. For each other colour, count how many rolls of this colour lay before it and subtract the used ones, but never below 0. This sum is the number of SWAPS for this roll.",
   "The next roll must have another colour than the last one. Keep the smallest number of SWAPS for each state.",
   "For the closed BAND, do all this three times, one time for each colour of the first roll. At the end the last roll must have a different colour than this first one."
  ],
  "complexity": "O(A · B · C) time and space, where A, B and C are the numbers of red, green and yellow rolls",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    word = data[1]\n    n = len(word)\n    where = [[i for i in range(n) if word[i] == ch] for ch in 'RGY']\n    a, b, c = (len(x) for x in where)\n    if 2 * max(a, b, c) > n:\n        print(-1)\n        return\n    # wait[x][y][k][u]: rolls of colour y that the k-th roll of colour x passes, if u are used\n    wait = [[None] * 3 for _ in range(3)]\n    for x in range(3):\n        for y in range(3):\n            if x != y:\n                rows = [None]\n                for p in where[x]:\n                    before = sum(1 for q in where[y] if q < p)\n                    rows.append([max(0, before - u) for u in range(len(where[y]) + 1)])\n                wait[x][y] = rows\n    far = 10 ** 9\n    best = far\n    for first in range(3):\n        if not where[first]:\n            continue\n        # tables for the previous number of red rolls, for each last colour\n        oldg = oldy = None\n        for i in range(a + 1):\n            nr = []\n            ng = []\n            ny = []\n            for j in range(b + 1):\n                r1 = wait[0][1][i][j] if i else 0\n                g1 = wait[1][0][j][i] if j else 0\n                y1 = [wait[2][0][k][i] + wait[2][1][k][j] for k in range(1, c + 1)]\n                lr = [far] * (c + 1)\n                lg = [far] * (c + 1)\n                ly = [far] * (c + 1)\n                if i:\n                    og, oy = oldg[j], oldy[j]\n                    w = wait[0][2][i]\n                    lr = [(p if p < q else q) + r1 + v for p, q, v in zip(og, oy, w)]\n                if j:\n                    pr, py = nr[j - 1], ny[j - 1]\n                    w = wait[1][2][j]\n                    lg = [(p if p < q else q) + g1 + v for p, q, v in zip(pr, py, w)]\n                if i + j < 2:\n                    # the very first roll\n                    if i == 1 and j == 0 and first == 0:\n                        lr[0] = r1 + wait[0][2][1][0]\n                    if j == 1 and i == 0 and first == 1:\n                        lg[0] = g1 + wait[1][2][1][0]\n                    if i == 0 and j == 0 and first == 2:\n                        ly[1] = y1[0]\n                if i + j:\n                    ly = [far] + [(p if p < q else q) + v for p, q, v in zip(lr, lg, y1)]\n                nr.append(lr)\n                ng.append(lg)\n                ny.append(ly)\n            oldg, oldy = ng, ny\n        ends = [nr[b][c], ng[b][c], ny[b][c]]\n        for last in range(3):\n            if last != first and ends[last] < best:\n                best = ends[last]\n    print(best if best < far else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        String word = in.readLine().trim();\n        int[][] where = new int[3][n + 1];\n        int[] all = new int[3];\n        int[][] before = new int[3][n + 1];\n        for (int i = 0; i < n; i++) {\n            int x = \"RGY\".indexOf(word.charAt(i));\n            where[x][++all[x]] = i;\n            for (int y = 0; y < 3; y++) before[y][i + 1] = before[y][i] + (x == y ? 1 : 0);\n        }\n        int far = 1000000000, best = far;\n        for (int first = 0; first < 3; first++) {\n            if (all[first] == 0) continue;\n            int[][][][] t = new int[all[0] + 1][all[1] + 1][all[2] + 1][3];\n            int[] u = new int[3];\n            for (u[0] = 0; u[0] <= all[0]; u[0]++)\n                for (u[1] = 0; u[1] <= all[1]; u[1]++)\n                    for (u[2] = 0; u[2] <= all[2]; u[2]++) {\n                        int[] cell = t[u[0]][u[1]][u[2]];\n                        for (int x = 0; x < 3; x++) {\n                            cell[x] = far;\n                            if (u[x] == 0) continue;\n                            int p = where[x][u[x]], cost = 0;\n                            for (int y = 0; y < 3; y++)\n                                if (y != x) cost += Math.max(0, before[y][p] - u[y]);\n                            if (u[0] + u[1] + u[2] == 1) {\n                                if (x == first) cell[x] = cost;\n                                continue;\n                            }\n                            int[] old = t[u[0] - (x == 0 ? 1 : 0)][u[1] - (x == 1 ? 1 : 0)][u[2] - (x == 2 ? 1 : 0)];\n                            for (int y = 0; y < 3; y++)\n                                if (y != x && old[y] < far) cell[x] = Math.min(cell[x], old[y] + cost);\n                        }\n                    }\n            for (int x = 0; x < 3; x++)\n                if (x != first) best = Math.min(best, t[all[0]][all[1]][all[2]][x]);\n        }\n        System.out.println(best < far ? best : -1);\n    }\n}"
  }
 }
];
