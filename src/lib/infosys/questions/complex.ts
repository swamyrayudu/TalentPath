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
   },
   {
    "input": "1\n0",
    "output": "0 0"
   },
   {
    "input": "5\n0\n0\n0\n0\n0\n1 2\n1 3\n1 4\n1 5",
    "output": "2 1"
   },
   {
    "input": "40\n1\n0\n0\n1\n0\n0\n1\n0\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n0\n1 2\n1 3\n3 4\n3 5\n5 6\n5 7\n7 8\n7 9\n9 10\n9 11\n11 12\n11 13\n13 14\n13 15\n15 16\n15 17\n17 18\n17 19\n19 20\n19 21\n21 22\n21 23\n23 24\n23 25\n25 26\n25 27\n27 28\n27 29\n29 30\n29 31\n31 32\n31 33\n33 34\n33 35\n35 36\n35 37\n37 38\n37 39\n39 40",
    "output": "28 8"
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
   },
   {
    "input": "1\n500",
    "output": "0 1"
   },
   {
    "input": "3\n0\n0\n0\n3 2 7\n2 1 9",
    "output": "0 1"
   },
   {
    "input": "40\n0\n37\n74\n10\n47\n84\n20\n57\n94\n30\n67\n3\n40\n77\n13\n50\n87\n23\n60\n97\n33\n70\n6\n43\n80\n16\n53\n90\n26\n63\n100\n36\n73\n9\n46\n83\n19\n56\n93\n29\n2 1 10\n3 2 6\n4 2 2\n5 3 15\n6 5 11\n7 5 7\n8 6 3\n9 8 16\n10 8 12\n11 9 8\n12 11 4\n13 11 17\n14 12 13\n15 14 9\n16 14 5\n17 15 1\n18 17 14\n19 17 10\n20 18 6\n21 20 2\n22 20 15\n23 21 11\n24 23 7\n25 23 3\n26 24 16\n27 26 12\n28 26 8\n29 27 4\n30 29 17\n31 29 13\n32 30 9\n33 32 5\n34 32 1\n35 33 14\n36 35 10\n37 35 6\n38 36 2\n39 38 15\n40 38 11",
    "output": "237232 20"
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
   },
   {
    "input": "4\n0\n5 5 5 5\n5 5 5 5\n5 5 5 5\n5 5 5 5",
    "output": "20"
   },
   {
    "input": "4\n10000\n0 9 0 9\n9 9 0 9\n9 0 9 9\n9 9 9 0",
    "output": "18"
   },
   {
    "input": "12\n40\n0 17 34 51 68 85 5 22 39 56 73 90\n31 55 79 6 30 54 78 5 29 53 77 4\n62 93 27 58 89 23 54 85 19 50 81 15\n93 34 72 13 51 89 30 68 9 47 85 26\n27 72 20 65 13 58 6 51 96 44 89 37\n58 13 65 20 72 27 79 34 86 41 93 48\n89 51 13 72 34 93 55 17 76 38 0 59\n23 89 58 27 93 62 31 0 66 35 4 70\n54 30 6 79 55 31 7 80 56 32 8 81\n85 68 51 34 17 0 80 63 46 29 12 92\n19 9 96 86 76 66 56 46 36 26 16 6\n50 47 44 41 38 35 32 29 26 23 20 17",
    "output": "196"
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
   },
   {
    "input": "11\n11\n2",
    "output": "0"
   },
   {
    "input": "99\n1100\n1",
    "output": "810"
   },
   {
    "input": "                                                            123456789012345\n                                                            987654321098765432\n13",
    "output": "12966686977563310"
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
   },
   {
    "input": "1\n0\n2\n1 0\n1 5",
    "output": "5"
   },
   {
    "input": "3\n10000\n-10000\n10000\n2\n2 -10000\n2 10000",
    "output": "20000"
   },
   {
    "input": "60\n-45\n-8\n29\n-17\n20\n-26\n11\n-35\n2\n-44\n-7\n30\n-16\n21\n-25\n12\n-34\n3\n-43\n-6\n31\n-15\n22\n-24\n13\n-33\n4\n-42\n-5\n32\n-14\n23\n-23\n14\n-32\n5\n-41\n-4\n33\n-13\n24\n-22\n15\n-31\n6\n-40\n-3\n34\n-12\n25\n-21\n16\n-30\n7\n-39\n-2\n35\n-11\n26\n-20\n40\n1 -30\n24 -1\n47 28\n10 -4\n33 25\n56 -7\n19 22\n42 -10\n5 19\n28 -13\n51 16\n14 -16\n37 13\n60 -19\n23 10\n46 -22\n9 7\n32 -25\n55 4\n18 -28\n41 1\n4 30\n27 -2\n50 27\n13 -5\n36 24\n59 -8\n22 21\n45 -11\n8 18\n31 -14\n54 15\n17 -17\n40 12\n3 -20\n26 9\n49 -23\n12 6\n35 -26\n58 3",
    "output": "3533"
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
   },
   {
    "input": "2\n1\n9\n1 2\n0\n0\n1 2",
    "output": "1"
   },
   {
    "input": "2\n1\n10\n1 1\n1\n1\n2 1",
    "output": "512"
   },
   {
    "input": "20\n34\n123456789012345678\n3 17\n1\n0\n0\n0\n0\n0\n1\n0\n0\n0\n0\n0\n1\n0\n0\n0\n0\n0\n1\n0\n1 2\n2 3\n3 4\n4 5\n5 6\n6 7\n7 8\n8 9\n9 10\n10 11\n11 12\n12 13\n13 14\n14 15\n15 16\n16 17\n17 18\n18 19\n19 20\n1 6\n2 7\n3 8\n4 9\n5 10\n6 11\n7 12\n8 13\n9 14\n10 15\n11 16\n12 17\n13 18\n14 19\n15 20",
    "output": "620608632"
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
   },
   {
    "input": "1\n0\n8",
    "output": "8"
   },
   {
    "input": "4\n4\n1000000000\n1000000000\n1000000000\n1000000000\n1 2\n2 3\n3 4\n4 1",
    "output": "4000000000"
   },
   {
    "input": "40\n53\n1\n42\n83\n27\n68\n12\n53\n94\n38\n79\n23\n64\n8\n49\n90\n34\n75\n19\n60\n4\n45\n86\n30\n71\n15\n56\n97\n41\n82\n26\n67\n11\n52\n93\n37\n78\n22\n63\n7\n48\n1 18\n2 35\n3 12\n22 3\n4 29\n5 6\n6 23\n3 6\n7 40\n8 17\n9 34\n24 9\n10 11\n11 28\n12 5\n5 12\n13 22\n14 39\n15 16\n26 15\n16 33\n17 10\n18 27\n7 18\n19 4\n20 21\n21 38\n28 21\n22 15\n23 32\n24 9\n9 24\n25 26\n26 3\n27 20\n30 27\n28 37\n29 14\n30 31\n11 30\n31 8\n32 25\n33 2\n32 33\n34 19\n35 36\n36 13\n13 36\n37 30\n38 7\n39 24\n34 39\n40 1",
    "output": "766"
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
   },
   {
    "input": "2\n0\n1000000000\n1\n2 1",
    "output": "0"
   },
   {
    "input": "3\n2\n1\n1 2 1000\n2 3 999\n2\n1 3\n3 1",
    "output": "1996"
   },
   {
    "input": "40\n60\n15\n1 4 5\n2 11 58\n3 18 111\n4 25 164\n5 32 17\n6 39 70\n7 6 123\n8 13 176\n9 20 29\n10 27 82\n11 34 135\n12 1 188\n13 8 41\n14 15 94\n15 22 147\n16 29 200\n17 36 53\n18 3 106\n19 10 159\n20 17 12\n21 24 65\n22 31 118\n23 38 171\n24 5 24\n25 12 77\n26 19 130\n27 26 183\n28 33 36\n29 40 89\n30 7 142\n31 14 195\n32 21 48\n33 28 101\n34 35 154\n35 2 7\n36 9 60\n37 16 113\n38 23 166\n39 30 19\n40 37 72\n1 4 125\n2 11 178\n3 18 31\n4 25 84\n5 32 137\n6 39 190\n7 6 43\n8 13 96\n9 20 149\n10 27 202\n11 34 55\n12 1 108\n13 8 161\n14 15 14\n15 22 67\n16 29 120\n17 36 173\n18 3 26\n19 10 79\n20 17 132\n30\n1 40\n2 3\n3 5\n4 7\n5 9\n6 11\n7 13\n8 15\n9 17\n10 19\n11 40\n12 13\n13 15\n14 17\n15 19\n16 21\n17 23\n18 25\n19 27\n20 29\n21 40\n22 23\n23 25\n24 27\n25 29\n26 31\n27 33\n28 35\n29 37\n30 39",
    "output": "611"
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
   },
   {
    "input": "1\n0\n1000000000\n1\n1 1 1",
    "output": "1"
   },
   {
    "input": "2\n1\n0\n1 2 0\n2\n1 2 1\n2 1 1",
    "output": "2"
   },
   {
    "input": "40\n55\n7\n1 5 0\n2 14 47\n3 23 94\n4 32 41\n5 1 88\n6 10 35\n7 19 82\n8 28 29\n9 37 76\n10 6 23\n11 15 70\n12 24 17\n13 33 64\n14 2 11\n15 11 58\n16 20 5\n17 29 52\n18 38 99\n19 7 46\n20 16 93\n21 25 40\n22 34 87\n23 3 34\n24 12 81\n25 21 28\n26 30 75\n27 39 22\n28 8 69\n29 17 16\n30 26 63\n31 35 10\n32 4 57\n33 13 4\n34 22 51\n35 31 98\n36 40 45\n37 9 92\n38 18 39\n39 27 86\n40 36 33\n1 5 80\n2 14 27\n3 23 74\n4 32 21\n5 1 68\n6 10 15\n7 19 62\n8 28 9\n9 37 56\n10 6 3\n11 15 50\n12 24 97\n13 33 44\n14 2 91\n15 11 38\n40\n1 6 10\n2 19 41\n3 32 72\n4 5 103\n5 18 34\n6 31 65\n7 4 96\n8 17 27\n9 30 58\n10 3 89\n11 16 20\n12 29 51\n13 2 82\n14 15 13\n15 28 44\n16 1 75\n17 14 106\n18 27 37\n19 40 68\n20 13 99\n21 26 30\n22 39 61\n23 12 92\n24 25 23\n25 38 54\n26 11 85\n27 24 16\n28 37 47\n29 10 78\n30 23 109\n31 36 40\n32 9 71\n33 22 102\n34 35 33\n35 8 64\n36 21 95\n37 34 26\n38 7 57\n39 20 88\n40 33 19",
    "output": "0"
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
   },
   {
    "input": "1\n150\n100000\n77",
    "output": "0"
   },
   {
    "input": "5\n3\n0\n10\n1\n1\n1\n10",
    "output": "26"
   },
   {
    "input": "61\n4\n250\n100\n137\n248\n433\n692\n114\n521\n1002\n646\n364\n156\n933\n873\n887\n975\n226\n462\n772\n245\n703\n324\n930\n699\n542\n459\n450\n515\n654\n867\n243\n604\n128\n637\n309\n966\n786\n680\n648\n690\n806\n996\n349\n687\n188\n674\n323\n957\n754\n625\n570\n589\n682\n849\n179\n494\n883\n435\n972\n672\n446\n294",
    "output": "109052"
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
   },
   {
    "input": "1\n1\n6",
    "output": "6"
   },
   {
    "input": "2\n4\n0 0 0 0\n0 -1 -1 0",
    "output": "0"
   },
   {
    "input": "14\n12\n0 59 18 77 36 95 54 13 72 31 90 49\n37 97 -1 17 77 37 97 57 17 77 37 97\n74 35 96 57 -1 79 40 1 62 23 84 45\n11 73 35 97 59 21 -1 45 7 69 31 93\n48 11 74 37 0 63 26 89 -1 15 78 41\n85 49 13 77 41 5 69 33 97 61 -1 89\n22 -1 52 17 82 47 12 77 42 7 72 37\n59 25 91 -1 23 89 55 21 87 53 19 85\n96 63 30 97 64 -1 98 65 32 99 66 33\n33 1 69 37 5 73 41 -1 77 45 13 81\n70 39 8 77 46 15 84 53 22 -1 60 29\n-1 77 47 17 87 57 27 97 67 37 7 -1\n44 15 -1 57 28 99 70 41 12 83 54 25\n81 53 25 97 -1 41 13 85 57 29 1 73",
    "output": "2170"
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
   },
   {
    "input": "1\n2\n0\n*@",
    "output": "1"
   },
   {
    "input": "1\n4\n1\n@*a.",
    "output": "3"
   },
   {
    "input": "13\n15\n2\n@....#.........\n.###.#.#####.#.\n.#...#.#a..#.#.\n.#.###.###.#.#.\n.#.....#...#.#.\n.#####.#.###.#.\n.....#.#.....#.\n####.#.#######.\nb..#.#.......A.\n.#.#.#######.##\n.#...........B.\n.#############.\n...c.........#*",
    "output": "52"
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
   },
   {
    "input": "2\n1\n4\n1 2 1\n1 2 1\n1 2 1\n1 2 1",
    "output": "1"
   },
   {
    "input": "4\n1000000000\n4\n1 4 1000000000\n1 2 1\n2 3 1\n3 4 1",
    "output": "1"
   },
   {
    "input": "40\n60\n80\n1 2 1\n18 26 24\n35 38 18\n13 23 12\n30 35 6\n8 20 29\n25 32 23\n3 5 17\n20 29 11\n37 40 5\n15 26 28\n32 38 22\n10 11 16\n27 35 10\n5 8 4\n22 32 27\n39 40 21\n17 29 15\n34 40 9\n12 14 3\n29 38 26\n7 11 20\n24 35 14\n2 8 8\n19 20 2\n36 40 25\n14 17 19\n31 40 13\n9 14 7\n26 38 1\n4 11 24\n21 23 18\n38 40 12\n16 20 6\n33 40 29\n11 17 23\n28 29 17\n6 14 11\n23 26 5\n1 11 28\n18 23 22\n35 40 16\n13 20 10\n30 32 4\n8 17 27\n25 29 21\n3 14 15\n20 26 9\n37 38 3\n15 23 26\n32 35 20\n10 20 14\n27 32 8\n5 17 2\n22 29 25\n39 40 19\n17 26 13\n34 38 7\n12 23 1\n29 35 24\n7 8 18\n24 32 12\n2 5 6\n19 29 29\n36 40 23\n14 26 17\n31 38 11\n9 11 5\n26 35 28\n4 8 22\n21 32 16\n38 40 10\n16 17 4\n33 40 27\n11 14 21\n28 38 15\n6 11 9\n23 35 3\n1 8 26\n18 20 20",
    "output": "32"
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
   },
   {
    "input": "1\n1000000000",
    "output": "1"
   },
   {
    "input": "5\n9\n8\n7\n6\n5",
    "output": "5"
   },
   {
    "input": "120\n2\n2\n3\n1\n6\n6\n4\n5\n10\n7\n8\n9\n11\n11\n12\n10\n15\n15\n13\n14\n19\n16\n17\n18\n20\n20\n21\n19\n24\n24\n22\n23\n28\n25\n26\n27\n29\n29\n30\n28\n33\n33\n31\n32\n37\n34\n35\n36\n38\n38\n39\n37\n42\n42\n40\n41\n46\n43\n44\n45\n47\n47\n48\n46\n51\n51\n49\n50\n55\n52\n53\n54\n56\n56\n57\n55\n60\n60\n58\n59\n64\n61\n62\n63\n65\n65\n66\n64\n69\n69\n67\n68\n73\n70\n71\n72\n74\n74\n75\n73\n78\n78\n76\n77\n82\n79\n80\n81\n83\n83\n84\n82\n87\n87\n85\n86\n91\n88\n89\n90",
    "output": "1024"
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
   },
   {
    "input": "1\n1\n-1000000",
    "output": "-1000000"
   },
   {
    "input": "4\n2\n0\n0\n0\n0\n1 0\n1 0\n2 9",
    "output": "0"
   },
   {
    "input": "60\n25\n-45\n-8\n29\n-35\n2\n39\n-25\n12\n49\n-15\n22\n-42\n-5\n32\n-32\n5\n42\n-22\n15\n52\n-12\n25\n-39\n-2\n35\n-29\n8\n45\n-19\n18\n55\n-9\n28\n-36\n1\n38\n-26\n11\n48\n-16\n21\n-43\n-6\n31\n-33\n4\n41\n-23\n14\n51\n-13\n24\n-40\n-3\n34\n-30\n7\n44\n-20\n17\n1 9\n1 7\n2 5\n4 3\n4 1\n2 12\n3 10\n7 8\n9 6\n9 4\n7 2\n8 0\n12 11\n14 9\n14 7\n12 5\n13 3\n17 1\n19 12\n19 10\n17 8\n18 6\n22 4\n24 2\n24 0\n22 11\n23 9\n27 7\n29 5\n29 3\n27 1\n28 12\n32 10\n34 8\n34 6\n32 4\n33 2\n37 0\n39 11\n39 9\n37 7\n38 5\n42 3\n44 1\n44 12\n42 10\n43 8\n47 6\n49 4\n49 2\n47 0\n48 11\n52 9\n54 7\n54 5\n52 3\n53 1\n57 12\n59 10",
    "output": "199"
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
   },
   {
    "input": "1\n1\n.",
    "output": "0"
   },
   {
    "input": "2\n2\n##\n##",
    "output": "1"
   },
   {
    "input": "9\n40\n............#...........................\n........................................\n.......##...............................\n........................................\n........................................\n....................#...................\n..............................#.........\n........................................\n.......................................#",
    "output": "976799601"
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
   },
   {
    "input": "1\n0\n10000",
    "output": "100000000"
   },
   {
    "input": "3\n0\n5\n5\n5",
    "output": "75"
   },
   {
    "input": "200\n700\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4\n18\n9\n23\n14\n5\n19\n10\n1\n15\n6\n20\n11\n2\n16\n7\n21\n12\n3\n17\n8\n22\n13\n4",
    "output": "128484"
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
   },
   {
    "input": "1\n5\n0",
    "output": "5"
   },
   {
    "input": "3\n3\n9\n1 1\n1 2\n1 3\n2 1\n2 2\n2 3\n3 1\n3 2\n3 3",
    "output": "0"
   },
   {
    "input": "40\n45\n89\n1 1\n1 18\n1 19\n2 5\n2 29\n2 34\n3 4\n3 11\n3 15\n4 18\n4 19\n4 35\n5 20\n5 29\n5 34\n6 4\n6 7\n6 15\n7 18\n7 33\n7 35\n8 20\n8 24\n8 34\n9 7\n9 15\n9 17\n10 12\n10 33\n10 35\n11 20\n11 24\n12 7\n12 17\n13 12\n13 33\n14 9\n14 24\n15 8\n15 17\n16 9\n16 12\n17 9\n17 12\n18 8\n18 17\n19 9\n19 24\n20 12\n20 33\n21 7\n21 17\n22 20\n22 24\n23 33\n23 35\n24 7\n24 15\n25 20\n25 34\n26 18\n26 35\n27 4\n27 15\n28 29\n28 34\n29 18\n29 19\n30 4\n30 11\n31 5\n31 29\n32 1\n32 19\n33 11\n33 36\n34 5\n34 36\n35 1\n36 5\n36 36\n37 11\n37 36\n38 1\n38 19\n39 5\n39 29\n40 4\n40 11",
    "output": "26"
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
   },
   {
    "input": "4\n1\na",
    "output": "0"
   },
   {
    "input": "4\n10\nj",
    "output": "6561"
   },
   {
    "input": "1000\n5\nabcabdabcabeabcabdabcababcabdabcabeabcabdabcababcabdabcabeabcabdabcab                                                                                ",
    "output": "987042295"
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
   },
   {
    "input": "2\n1\n1000000\n1000000",
    "output": "0"
   },
   {
    "input": "1\n1\n0",
    "output": "-1"
   },
   {
    "input": "150\n90\n0\n7919\n31676\n71271\n126704\n197975\n285084\n388031\n506816\n641439\n791900\n958199\n140335\n338310\n552123\n781774\n27262\n288589\n565754\n858757\n167597\n492276\n832793\n189147\n561340\n949371\n353239\n772946\n208490\n659873\n127093\n610152\n109048\n623783\n154355\n700766\n263014\n841101\n435025\n44787\n670388\n311826\n969103\n642217\n331169\n35959\n756588\n493054\n245358\n13500\n797481\n597299\n412955\n244449\n91781\n954952\n833960\n728806\n639490\n566012\n508372\n466570\n440606\n430480\n436192\n457742\n495130\n548356\n617420\n702322\n803062\n919640\n52055\n200309\n364401\n544331\n740099\n951705\n179148\n422430\n681550\n956508\n247303\n553937\n876409\n214718\n568866\n938852\n324675\n726337\n143836\n577174\n26349\n491363\n972215\n468904\n981432\n509797\n54000\n614042\n189921\n781639\n389194\n12587\n651819\n306888\n977796\n664541\n367124\n85545\n819805\n569902\n335837\n117610\n915222\n728671\n557958\n403083\n264046\n140847\n33486\n941964\n866279\n806432\n762423\n734252\n721919\n725424\n744767\n779948\n830967\n897824\n980519\n79051\n193422\n323631\n469678\n631563\n809286\n2846\n212245\n437482\n678557\n935470\n208220\n496809\n801236\n121500\n457603\n809544",
    "output": "1048035"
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
   },
   {
    "input": "1\n0 5",
    "output": "0"
   },
   {
    "input": "1\n9 1000000000",
    "output": "1"
   },
   {
    "input": "100\n1000 20\n3916 633\n1829 1246\n4745 359\n2658 972\n5574 85\n3487 698\n1400 1311\n4316 424\n2229 1037\n5145 150\n3058 763\n5974 1376\n3887 489\n1800 1102\n4716 215\n2629 828\n5545 1441\n3458 554\n1371 1167\n4287 280\n2200 893\n5116 1506\n3029 619\n5945 1232\n3858 345\n1771 958\n4687 71\n2600 684\n5516 1297\n3429 410\n1342 1023\n4258 136\n2171 749\n5087 1362\n3000 475\n5916 1088\n3829 201\n1742 814\n4658 1427\n2571 540\n5487 1153\n3400 266\n1313 879\n4229 1492\n2142 605\n5058 1218\n2971 331\n5887 944\n3800 57\n1713 670\n4629 1283\n2542 396\n5458 1009\n3371 122\n1284 735\n4200 1348\n2113 461\n5029 1074\n2942 187\n5858 800\n3771 1413\n1684 526\n4600 1139\n2513 252\n5429 865\n3342 1478\n1255 591\n4171 1204\n2084 317\n5000 930\n2913 43\n5829 656\n3742 1269\n1655 382\n4571 995\n2484 108\n5400 721\n3313 1334\n1226 447\n4142 1060\n2055 173\n4971 786\n2884 1399\n5800 512\n3713 1125\n1626 238\n4542 851\n2455 1464\n5371 577\n3284 1190\n1197 303\n4113 916\n2026 29\n4942 642\n2855 1255\n5771 368\n3684 981\n1597 94\n4513 707",
    "output": "11"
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
   },
   {
    "input": "1\n1\n1\n1 100000",
    "output": "1"
   },
   {
    "input": "4\n4\n4\n4\n3\n3\n1 2\n2 3\n4 1000",
    "output": "10"
   },
   {
    "input": "60\n4\n12\n22\n34\n48\n4\n22\n42\n4\n28\n54\n22\n52\n24\n58\n34\n12\n52\n34\n18\n4\n52\n42\n34\n28\n24\n22\n22\n24\n28\n34\n42\n52\n4\n18\n34\n52\n12\n34\n58\n24\n52\n22\n54\n28\n4\n42\n22\n4\n48\n34\n22\n12\n4\n58\n54\n52\n52\n54\n58\n40\n1 1000000000000000000\n8 999876543210987655\n15 999753086421975310\n22 999629629632962965\n29 999506172843950620\n36 999382716054938275\n43 999259259265925930\n50 999135802476913585\n57 999012345687901240\n4 998888888898888895\n11 998765432109876550\n18 998641975320864205\n25 998518518531851860\n32 998395061742839515\n39 998271604953827170\n46 998148148164814825\n53 998024691375802480\n60 997901234586790135\n7 997777777797777790\n14 997654321008765445\n21 997530864219753100\n28 997407407430740755\n35 997283950641728410\n42 997160493852716065\n49 997037037063703720\n56 996913580274691375\n3 996790123485679030\n10 996666666696666685\n17 996543209907654340\n24 996419753118641995\n31 996296296329629650\n38 996172839540617305\n45 996049382751604960\n52 995925925962592615\n59 995802469173580270\n6 995679012384567925\n13 995555555595555580\n20 995432098806543235\n27 995308642017530890\n34 995185185228518545",
    "output": "1192"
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
   },
   {
    "input": "1\n7\n7",
    "output": "0"
   },
   {
    "input": "3\n9\n9\n9\n9",
    "output": "3"
   },
   {
    "input": "200\n3\n1\n294\n585\n876\n58\n465\n756\n54\n115\n636\n927\n225\n172\n807\n105\n396\n229\n978\n276\n567\n286\n156\n447\n738\n12\n327\n618\n909\n69\n498\n789\n87\n126\n669\n960\n258\n183\n840\n138\n429\n240\n18\n309\n600\n297\n189\n480\n771\n23\n360\n651\n942\n80\n531\n822\n120\n137\n702\n993\n291\n194\n873\n171\n462\n251\n51\n342\n633\n308\n222\n513\n804\n34\n393\n684\n975\n91\n564\n855\n153\n148\n735\n33\n324\n205\n906\n204\n495\n262\n84\n375\n666\n319\n255\n546\n837\n45\n426\n717\n15\n102\n597\n888\n186\n159\n768\n66\n357\n216\n939\n237\n528\n273\n117\n408\n699\n330\n288\n579\n870\n56\n459\n750\n48\n113\n630\n921\n219\n170\n801\n99\n390\n227\n972\n270\n561\n284\n150\n441\n732\n10\n321\n612\n903\n67\n492\n783\n81\n124\n663\n954\n252\n181\n834\n132\n423\n238\n12\n303\n594\n295\n183\n474\n765\n21\n354\n645\n936\n78\n525\n816\n114\n135\n696\n987\n285\n192\n867\n165\n456\n249\n45\n336\n627\n306\n216\n507\n798\n32\n387\n678\n969\n89\n558\n849\n147\n146\n729\n27\n318",
    "output": "8563"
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
   },
   {
    "input": "1\n0\n1\n1",
    "output": "0"
   },
   {
    "input": "4\n2\n2\n2\n2\n4\n2\n1\n2\n1\n3",
    "output": "2"
   },
   {
    "input": "60\n0\n1\n4\n9\n16\n2\n13\n3\n18\n12\n8\n6\n6\n8\n12\n18\n3\n13\n2\n16\n9\n4\n1\n0\n1\n4\n9\n16\n2\n13\n3\n18\n12\n8\n6\n6\n8\n12\n18\n3\n13\n2\n16\n9\n4\n1\n0\n1\n4\n9\n16\n2\n13\n3\n18\n12\n8\n6\n6\n8\n1\n1\n3\n1\n3\n5\n7\n5\n7\n9\n11\n9\n11\n13\n15\n13\n15\n17\n19\n17\n19\n21\n23\n21\n23\n25\n27\n25\n27\n29\n31\n29\n31\n33\n35\n33\n35\n37\n39\n37\n39\n41\n43\n41\n43\n45\n47\n45\n47\n49\n51\n49\n51\n53\n55\n53\n55\n57\n59\n50\n1\n18\n35\n52\n9\n26\n43\n60\n17\n34\n51\n8\n25\n42\n59\n16\n33\n50\n7\n24\n41\n58\n15\n32\n49\n6\n23\n40\n57\n14\n31\n48\n5\n22\n39\n56\n13\n30\n47\n4\n21\n38\n55\n12\n29\n46\n3\n20\n37\n54",
    "output": "188"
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
   },
   {
    "input": "1\n1\n1000000\n-1000000",
    "output": "-1000000"
   },
   {
    "input": "4\n1\n0\n7\n7\n7\n7",
    "output": "14"
   },
   {
    "input": "200\n9\n15\n-20\n17\n54\n-10\n27\n64\n0\n37\n74\n10\n47\n-17\n20\n57\n-7\n30\n67\n3\n40\n77\n13\n50\n-14\n23\n60\n-4\n33\n70\n6\n43\n80\n16\n53\n-11\n26\n63\n-1\n36\n73\n9\n46\n-18\n19\n56\n-8\n29\n66\n2\n39\n76\n12\n49\n-15\n22\n59\n-5\n32\n69\n5\n42\n79\n15\n52\n-12\n25\n62\n-2\n35\n72\n8\n45\n-19\n18\n55\n-9\n28\n65\n1\n38\n75\n11\n48\n-16\n21\n58\n-6\n31\n68\n4\n41\n78\n14\n51\n-13\n24\n61\n-3\n34\n71\n7\n44\n-20\n17\n54\n-10\n27\n64\n0\n37\n74\n10\n47\n-17\n20\n57\n-7\n30\n67\n3\n40\n77\n13\n50\n-14\n23\n60\n-4\n33\n70\n6\n43\n80\n16\n53\n-11\n26\n63\n-1\n36\n73\n9\n46\n-18\n19\n56\n-8\n29\n66\n2\n39\n76\n12\n49\n-15\n22\n59\n-5\n32\n69\n5\n42\n79\n15\n52\n-12\n25\n62\n-2\n35\n72\n8\n45\n-19\n18\n55\n-9\n28\n65\n1\n38\n75\n11\n48\n-16\n21\n58\n-6\n31\n68\n4\n41\n78\n14\n51\n-13\n24\n61\n-3\n34\n71",
    "output": "5907"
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
 }
];
