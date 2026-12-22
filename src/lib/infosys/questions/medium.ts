import type { InfyQuestion } from '../types';

/** Our own wording and numbers. Every answer was produced by running the solutions. */
export const MEDIUM: InfyQuestion[] = [
 {
  "slug": "the-gear-room-at-hosur",
  "title": "The gear room at Hosur",
  "slot": "medium",
  "topic": "Segment tree of gcds",
  "reported": {
   "when": "Infosys sample paper",
   "source": "Infosys sample paper",
   "url": "https://rec-test.infosys.com/iwa-web/public/instructions/Sample_Test_SP_DSE.pdf"
  },
  "statement": "A factory at Hosur keeps N gears on a wall, on hooks numbered 1 to N. Every gear has a number of teeth. Two gears on the wall can have the same number of teeth. The wall was painted green last year, and the hooks are never moved.\n\nThe engineer Lokesh uses his own words for this wall. A CREW is a choice of one or more hooks, but a choice of all N hooks together is not a CREW. The SHADOW of a CREW is the largest whole number that divides the teeth of every gear in that CREW without leaving anything over. If a CREW has only one gear, its SHADOW is simply the teeth of that gear.\n\nThe big press in the next room works with only one number, P. A CREW is called FIT if its SHADOW is exactly P. A SHADOW that is a multiple of P, or that is larger than P, does not make a CREW FIT. For Q days the same thing happens every morning. One gear is taken away from its hook and thrown out, and a new gear is hung on the same hook. The new gear can have the same teeth as the old one. The new gear stays there on the following days too, until that hook is changed again.\n\nAfter the change of each morning, Lokesh looks at the wall as it is now. If at least one FIT CREW exists on that day, he writes the word GREEN in his book, and otherwise he writes nothing. He looks only after a change, never before the first one.\n\nFind how many times the word GREEN is written in the book after all Q days.",
  "plain": "After every replacement, check if you can pick some gears, but not all of them, so that their greatest common divisor is exactly P. Count the days on which you can. A CREW is any non-empty pick that leaves out at least one hook. The SHADOW is the greatest common divisor of the picked gears. FIT means that the SHADOW is equal to P. All replacements stay.",
  "note": "The full wall is not a CREW. Sometimes all N gears together give P, but as soon as you leave one out the result is larger than P, and then the day is not GREEN.",
  "input": "Line 1: N, the number of hooks.\nLine 2: P, the number of the press.\nNext N lines: one integer each, the teeth of the gear on hook 1, 2, ..., N at the start.\nNext line: Q, the number of days.\nNext Q lines: two integers H and T, the hook changed on that day and the teeth of the new gear.",
  "output": "One integer, the number of days on which GREEN is written.",
  "constraints": "1 ≤ N, Q ≤ 50000, 1 ≤ H ≤ N\n1 ≤ P, teeth ≤ 1000000",
  "explain": "Day 1 the wall is 12, 20, 30 and P = 2. The pairs give 4, 6 and 10. Only all three together give 2, and that is not a CREW.\nDay 2 the wall is 8, 20, 30. The gears 8 and 30 give exactly 2, so the day is GREEN.\nDay 3 the wall is 8, 7, 30. The gears 8 and 30 still give 2, so the day is GREEN.\nDay 4 the wall is 8, 7, 16. The gears 8 and 16 give 8, and with 7 every result is 1 or 7.\nGREEN is written 2 times.",
  "tests": [
   {
    "input": "3\n2\n12\n20\n9\n4\n3 30\n1 8\n2 7\n3 16",
    "output": "2"
   },
   {
    "input": "2\n5\n10\n10\n3\n1 5\n2 5\n1 7",
    "output": "3"
   }
  ],
  "approach": [
   "Only gears whose teeth are a multiple of P can help. Divide those by P and write 0 for all the others. Now we need a common divisor of exactly 1.",
   "Taking more of the useful gears can only make the common divisor smaller, so take all of them. Keep this value in a tree of halves, where one change repairs only about log N places.",
   "If at least one gear is not useful, the choice already leaves out a hook, so the check is finished.",
   "If all N gears are useful, one must be left out. A number up to 1000000 has at most 7 different prime factors, so 8 gears are always enough. For N of 9 or more nothing changes.",
   "For N of 8 or less, try leaving out each hook, one after another."
  ],
  "complexity": "O((N + Q) log N) gcd steps, O(N) space",
  "solution": {
   "python": "import sys\nfrom math import gcd\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, p = data[0], data[1]\n    size = 1\n    while size < n:\n        size *= 2\n    tree = [0] * (2 * size)\n    useful = 0\n    for i in range(n):\n        v = data[2 + i]\n        if v % p == 0:\n            tree[size + i] = v // p\n            useful += 1\n    for i in range(size - 1, 0, -1):\n        tree[i] = gcd(tree[2 * i], tree[2 * i + 1])\n    q = data[2 + n]\n    at = 3 + n\n    green = 0\n    for _ in range(q):\n        i = data[at] - 1 + size\n        v = data[at + 1]\n        at += 2\n        new = v // p if v % p == 0 else 0\n        useful += (new > 0) - (tree[i] > 0)\n        tree[i] = new\n        i //= 2\n        while i:\n            tree[i] = gcd(tree[2 * i], tree[2 * i + 1])\n            i //= 2\n        if tree[1] != 1 and size > 1:\n            continue\n        if n == 1:\n            continue\n        if useful < n or n > 8:\n            green += 1\n            continue\n        for skip in range(n):\n            g = 0\n            for j in range(n):\n                if j != skip:\n                    g = gcd(g, tree[size + j])\n            if g == 1:\n                green += 1\n                break\n    print(green)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static int gcd(int a, int b) {\n        while (b != 0) {\n            int t = a % b;\n            a = b;\n            b = t;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int p = (int) in.nval;\n        int size = 1;\n        while (size < n) size *= 2;\n        int[] tree = new int[2 * size];\n        int useful = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int v = (int) in.nval;\n            if (v % p == 0) {\n                tree[size + i] = v / p;\n                useful++;\n            }\n        }\n        for (int i = size - 1; i > 0; i--) tree[i] = gcd(tree[2 * i], tree[2 * i + 1]);\n        in.nextToken();\n        int q = (int) in.nval;\n        int green = 0;\n        while (q-- > 0) {\n            in.nextToken();\n            int i = (int) in.nval - 1 + size;\n            in.nextToken();\n            int v = (int) in.nval;\n            int now = v % p == 0 ? v / p : 0;\n            if (tree[i] > 0) useful--;\n            if (now > 0) useful++;\n            tree[i] = now;\n            for (i /= 2; i > 0; i /= 2) tree[i] = gcd(tree[2 * i], tree[2 * i + 1]);\n            if (n == 1 || tree[1] != 1) continue;\n            if (useful < n || n > 8) {\n                green++;\n                continue;\n            }\n            for (int skip = 0; skip < n; skip++) {\n                int g = 0;\n                for (int j = 0; j < n; j++) if (j != skip) g = gcd(g, tree[size + j]);\n                if (g == 1) {\n                    green++;\n                    break;\n                }\n            }\n        }\n        System.out.println(green);\n    }\n}"
  }
 },
 {
  "slug": "unrest-at-the-depot",
  "title": "Unrest at the depot",
  "slot": "medium",
  "topic": "Monotonic stack, share of each element",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The bus depot at Nagpur keeps a paper file for the last N days. For each day the file has one number, the count of buses that came back late. The numbers are written in the order of the days. A number can be zero, and the same number can come again on other days.\n\nSunitha has to write a report about this file. She was given three words. A STRETCH is one day or several days that follow each other in the file, with no day left out in between. The PEAK of a STRETCH is the highest number in it, and the FLOOR of a STRETCH is the lowest number in it. The UNREST of a STRETCH tells how much its PEAK is above its FLOOR.\n\nTwo STRETCHES are different if they begin on different days or end on different days. They stay different even when the numbers inside them look exactly the same. So a file of 3 days has 6 different STRETCHES, and the full file is also one of them.\n\nSunitha first compared only days that stand next to each other, and her report was sent back. The head of the depot does not want one STRETCH, and he does not want only the worst STRETCH. He takes every STRETCH that the file has, finds the UNREST of each one separately, and adds all of them into a single number. He calls this number the WEIGHT of the file. The colour of the file and the name of the driver have no effect on it.\n\nFind the WEIGHT of the file.",
  "plain": "For every group of neighbouring days, take the largest number minus the smallest number. Add this up over all the groups. A STRETCH is a group of neighbouring days, PEAK is its largest number, FLOOR is its smallest number, and UNREST is the difference. One single day has UNREST 0.",
  "note": "Equal numbers must be handled with care. If a STRETCH has its highest number twice, it must still be counted only once. The answer is also too large for a 32-bit integer.",
  "input": "Line 1: N, the number of days.\nNext N lines: one integer each, the count of late buses, in the order of the days.",
  "output": "One integer, the WEIGHT of the file.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ count ≤ 1000000000",
  "explain": "The numbers are 3, 1, 4, 1. The 4 single days have UNREST 0.\nThe STRETCHES of 2 days give 2, 3 and 3, together 8.\nThe STRETCHES of 3 days are 3, 1, 4 and 1, 4, 1. They give 3 and 3, together 6.\nThe full file gives 4 - 1 = 3.\nThe WEIGHT is 8 + 6 + 3 = 17.",
  "tests": [
   {
    "input": "4\n3\n1\n4\n1",
    "output": "17"
   },
   {
    "input": "3\n5\n5\n5",
    "output": "0"
   }
  ],
  "approach": [
   "The answer is the sum of all PEAKS minus the sum of all FLOORS. Find the two sums separately.",
   "Go through the days. For each day keep the sum of the PEAKS of all STRETCHES that end on this day.",
   "Store the days whose number is still the PEAK of some of these STRETCHES, with the count of STRETCHES for each.",
   "When a new number comes, it takes over the STRETCHES of all stored numbers that are not larger than it. Correct the sum while removing them.",
   "Do the same with the smallest numbers, and add the difference of the two sums for every day."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef total_of_peaks(a):\n    stack = []\n    now = total = 0\n    for v in a:\n        count = 1\n        while stack and stack[-1][0] <= v:\n            w, c = stack.pop()\n            now -= w * c\n            count += c\n        stack.append((v, count))\n        now += v * count\n        total += now\n    return total\n\ndata = list(map(int, sys.stdin.buffer.read().split()))\na = data[1:data[0] + 1]\nprint(total_of_peaks(a) + total_of_peaks([-v for v in a]))",
   "java": "import java.io.*;\n\npublic class Main {\n    static long peaks(long[] a) {\n        int n = a.length, top = 0;\n        long[] value = new long[n], count = new long[n];\n        long now = 0, total = 0;\n        for (long v : a) {\n            long c = 1;\n            while (top > 0 && value[top - 1] <= v) {\n                top--;\n                now -= value[top] * count[top];\n                c += count[top];\n            }\n            value[top] = v;\n            count[top++] = c;\n            now += v * c;\n            total += now;\n        }\n        return total;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] a = new long[n], b = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n            b[i] = -a[i];\n        }\n        System.out.println(peaks(a) + peaks(b));\n    }\n}"
  }
 },
 {
  "slug": "lamps-of-the-long-corridor",
  "title": "Lamps of the long corridor",
  "slot": "medium",
  "topic": "Prefix difference, first position of each value",
  "reported": {
   "when": "January 2026, on campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A student hostel at Tirunelveli has one very long corridor. Each room has one lamp above its door. The night guard writes the lamps as one line of characters, from the gate to the kitchen. He writes 1 for a lamp that is on and 0 for a lamp that is off. All lamps look the same and use the same power.\n\nThe warden Harini wants to show a part of this corridor to some visitors. A SECTION is a group of rooms that stand next to each other, with no room skipped. The visitors like balance, so a SECTION is called EVEN if the number of lamps that are on in it is the same as the number of lamps that are off in it. A SECTION with no rooms cannot be shown.\n\nThe lamps cannot be moved from door to door, but the guard has a stick with which he can press the switch of a lamp. One press changes one lamp, from on to off or from off to on. He is an old man, so he will do at most K presses in the whole night. He can also do fewer presses, or none.\n\nHarini chooses only one SECTION for the visit, and all the presses are done before the visitors come. What happens to the lamps outside her SECTION is not important. She looks at the line of characters as it was written before any press, and calls a SECTION POSSIBLE if the guard can make it EVEN without breaking his limit.\n\nFind the number of rooms in the longest POSSIBLE SECTION, or 0 if there is no POSSIBLE SECTION.",
  "plain": "You may change at most K characters of a string of 0s and 1s. Find the longest group of neighbouring characters that can then have as many 0s as 1s. EVEN means the same number of 0s and 1s. POSSIBLE means that at most K changes are enough to make the group EVEN. Print the length, or 0.",
  "note": "One press changes the difference between on and off by 2, not by 1, because one side loses a lamp and the other side gets it. So a difference of up to 2 times K can be repaired.",
  "input": "Line 1: K, the largest number of presses.\nLine 2: the line of characters, only 0 and 1, without spaces.",
  "output": "One integer, the number of rooms in the longest POSSIBLE SECTION, or 0.",
  "constraints": "1 ≤ length of the line ≤ 200000\n0 ≤ K ≤ 200000",
  "explain": "The line is 1111011 and K = 1.\nThe SECTION 1101 has 3 lamps on and 1 off. One press on a lit lamp makes it 2 and 2, so 4 rooms are POSSIBLE.\nA SECTION with 6 rooms is 111101 or 111011. Both have 5 on and 1 off, and need 2 presses.\nA SECTION with an odd number of rooms can never be EVEN.\nThe answer is 4.",
  "tests": [
   {
    "input": "1\n1111011",
    "output": "4"
   },
   {
    "input": "0\n000",
    "output": "0"
   }
  ],
  "approach": [
   "Count +1 for a lamp that is on and -1 for a lamp that is off, and keep the running total after each room.",
   "A SECTION between two points has a difference equal to the two running totals subtracted. It is POSSIBLE if its length is even and this difference is between -2K and 2K.",
   "For each end point we want the earliest start point. The total moves by 1 each time, so values nearer to 0 are always reached earlier.",
   "If the total at the end is above 2K, the best start is the first place where the total was 2K less. Below -2K it is the same in the other direction.",
   "Otherwise the start is the gate, or one room after the gate if the length would be odd."
  ],
  "complexity": "O(L) time and space, where L is the length of the line",
  "solution": {
   "python": "import sys\n\ndata = sys.stdin.read().split()\nk = int(data[0])\ns = data[1]\nfirst = {0: 0}\ntotal = 0\nbest = 0\nreach = 2 * k\nfor end, ch in enumerate(s, 1):\n    total += 1 if ch == '1' else -1\n    if total not in first:\n        first[total] = end\n    if total > reach:\n        start = first[total - reach]\n    elif total < -reach:\n        start = first[total + reach]\n    else:\n        start = end % 2\n    if end - start > best:\n        best = end - start\nprint(best)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int k = Integer.parseInt(in.readLine().trim());\n        String s = in.readLine().trim();\n        int n = s.length();\n        int[] first = new int[2 * n + 1];\n        Arrays.fill(first, -1);\n        first[n] = 0;\n        int total = 0, best = 0, reach = 2 * k;\n        for (int end = 1; end <= n; end++) {\n            total += s.charAt(end - 1) == '1' ? 1 : -1;\n            if (first[total + n] < 0) first[total + n] = end;\n            int start;\n            if (total > reach) start = first[total - reach + n];\n            else if (total < -reach) start = first[total + reach + n];\n            else start = end % 2;\n            best = Math.max(best, end - start);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "two-floors-of-the-parcel-yard",
  "title": "Two floors of the parcel yard",
  "slot": "medium",
  "topic": "Grid dynamic programming with two layers",
  "reported": {
   "when": "May 2026, HackWithInfy",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A parcel yard near Vapi has two floors, one exactly above the other. Both floors are divided into the same table of squares, with R rows and C columns. So every square of the lower floor has a TWIN, the square just above it in the same row and the same column. The TWIN of a square of the upper floor is the square just below it.\n\nImran drives a small electric cart. He begins on the lower floor, in the first square of the first row. The exit is also on the lower floor, in the last square of the last row. On both floors the cart can go only one square to the right or one square down in the table. It can never go left or up, and it can never leave the table.\n\nEvery square has a number called its RENT. The RENT of a square is paid each time the cart comes into that square. For the first square of the lower floor, the RENT is paid at the beginning, when the cart is put there. The two floors have different owners, so a square and its TWIN can have different RENT.\n\nIn every square there is also a lift. The lift takes the cart from a square to its TWIN and to no other place. One ride of the lift costs S rupees. After the ride the cart has come into the TWIN, and so the rule about RENT is true for the TWIN also. Imran can use lifts as many times as he wants, or never. The old lifts make a loud noise, but this does not cost anything.\n\nFind the smallest number of rupees that Imran must pay in total, for RENT and for lifts, to bring the cart to the exit.",
  "plain": "Find the cheapest way from the top left square to the bottom right square, both on the lower floor, going only right or down. There is a second table of the same size. At any square you can change to the other table for S rupees, and you also pay the RENT of the square you arrive in. The TWIN is the square at the same place on the other floor.",
  "note": "A lift ride costs S and also the RENT of the TWIN, because the cart comes into a new square. Also, the cart must finish on the lower floor, so ending in the last square of the upper floor is not enough.",
  "input": "Line 1: three integers R, C and S.\nNext R lines: C integers each, the RENT of the squares of the lower floor.\nNext R lines: C integers each, the RENT of the squares of the upper floor.",
  "output": "One integer, the smallest total number of rupees.",
  "constraints": "1 ≤ R, C ≤ 300\n1 ≤ RENT, S ≤ 1000000",
  "explain": "Imran pays 1 for the first square. He takes the lift there and pays 1 + 1, so the total is 3.\nOn the upper floor he goes right twice and pays 1 + 1, so the total is 5.\nIn the last column he takes the lift down and pays 1 + 2, so the total is 8.\nHe goes down one square and pays 1. The total is 9.\nStaying on the lower floor all the time costs at least 12.",
  "tests": [
   {
    "input": "2 3 1\n1 9 2\n1 9 1\n1 1 1\n9 1 9",
    "output": "9"
   },
   {
    "input": "2 2 5\n1 2\n3 4\n1 1\n1 1",
    "output": "7"
   }
  ],
  "approach": [
   "For every square keep two numbers: the least money to stand there on the lower floor, and the least money to stand there on the upper floor.",
   "Without a lift, each number is the smaller one of the square above and the square to the left on the same floor, plus the RENT here.",
   "Then try the lift once in each direction: the number of the other floor, plus S, plus the RENT here.",
   "Using the lift twice in the same square never helps, so one try in each direction is enough.",
   "The answer is the lower floor number of the last square."
  ],
  "complexity": "O(R × C) time, O(C) extra space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols, s = data[0], data[1], data[2]\n    big = 1 << 60\n    low = [big] * (cols + 1)\n    up = [big] * (cols + 1)\n    at = 3\n    second = 3 + rows * cols\n    for i in range(rows):\n        left_low = left_up = big\n        for j in range(cols):\n            a = data[at]\n            b = data[second]\n            at += 1\n            second += 1\n            x = low[j]\n            if left_low < x:\n                x = left_low\n            y = up[j]\n            if left_up < y:\n                y = left_up\n            x += a\n            y += b\n            if i == 0 and j == 0:\n                x = a\n            if y + s + a < x:\n                x = y + s + a\n            elif x + s + b < y:\n                y = x + s + b\n            low[j] = left_low = x\n            up[j] = left_up = y\n    print(low[cols - 1])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int rows = (int) in.nval;\n        in.nextToken();\n        int cols = (int) in.nval;\n        in.nextToken();\n        long s = (long) in.nval;\n        long[][][] rent = new long[2][rows][cols];\n        for (int f = 0; f < 2; f++)\n            for (int i = 0; i < rows; i++)\n                for (int j = 0; j < cols; j++) {\n                    in.nextToken();\n                    rent[f][i][j] = (long) in.nval;\n                }\n        long big = 1L << 60;\n        long[] low = new long[cols], up = new long[cols];\n        Arrays.fill(low, big);\n        Arrays.fill(up, big);\n        for (int i = 0; i < rows; i++) {\n            for (int j = 0; j < cols; j++) {\n                long a = rent[0][i][j], b = rent[1][i][j];\n                long x = low[j], y = up[j];\n                if (j > 0) {\n                    x = Math.min(x, low[j - 1]);\n                    y = Math.min(y, up[j - 1]);\n                }\n                if (i == 0 && j == 0) x = 0;\n                x += a;\n                y += b;\n                long nx = Math.min(x, y + s + a);\n                long ny = Math.min(y, x + s + b);\n                low[j] = nx;\n                up[j] = ny;\n            }\n        }\n        System.out.println(low[cols - 1]);\n    }\n}"
  }
 },
 {
  "slug": "the-counting-panel",
  "title": "The counting panel",
  "slot": "medium",
  "topic": "Dynamic programming over the shown number",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "A packing machine in a factory at Coimbatore has a small panel. The panel always shows one whole number, and in the morning it shows 0. The machine has two buttons, a white button and a black button.\n\nThe BRIGHTNESS of a number is found like this. Write the number using only the digits 0 and 1, the way a computer does, and count how many times the digit 1 comes. So the BRIGHTNESS of 0 is 0, the BRIGHTNESS of 4 is 1, and the BRIGHTNESS of 7 is 3.\n\nWhen the white button is pressed, the number on the panel is cut to its half. If the half is not a whole number, the part after the point is thrown away. When the black button is pressed, the number on the panel grows. It grows by one more than the BRIGHTNESS that it had just before this press.\n\nVasanthi must press exactly N times during her shift, and each time she is free to press the white or the black button. The machine becomes older during the shift, so every press has its own limit. Directly after press number i the panel must not show more than C[i]. Showing exactly C[i] is safe. If this is broken even once, the machine stops and the shift is spoiled, even if a later press would bring the number down again. A PLAN is a list of N presses, in order, that says white or black for every press. Two PLANS are different if they say a different button for at least one press number. A PLAN is CLEAN if the shift is not spoiled.\n\nFind the number of CLEAN PLANS. The number can be very large, so print the remainder when it is divided by 1000000007.",
  "plain": "You start with 0 and do exactly N steps. A white step halves the number and drops the fraction. A black step adds (number of 1 digits in binary) + 1. After step i the number must be at most C[i]. Count the lists of steps that never break a limit. BRIGHTNESS is the number of 1 digits in the binary form, and a CLEAN PLAN is a list that never breaks a limit.",
  "note": "Two different lists of presses can show the same number at the end, and both must be counted. We count the lists and not the numbers. The BRIGHTNESS is also taken before the press, not after it.",
  "input": "Line 1: N, the number of presses.\nNext N lines: one integer each, the limits C[1], C[2], ..., C[N].",
  "output": "One integer, the number of CLEAN PLANS modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 1000\n0 ≤ C[i] ≤ 1000",
  "explain": "After press 1 the panel shows 0 or 1. Both are within the limit 1.\nAfter press 2: from 0 we get 0 or 1, and from 1 we get 0 or 1 + 1 + 1 = 3. All are within the limit 3.\nSo 2 PLANS show 0, one PLAN shows 1 and one PLAN shows 3.\nPress 3 has the limit 2. From 0 both buttons are safe, which gives 4 PLANS. From 1 only white is safe, because black gives 3. From 3 only white is safe, because black gives 6.\nThe answer is 4 + 1 + 1 = 6.",
  "tests": [
   {
    "input": "3\n1\n3\n2",
    "output": "6"
   },
   {
    "input": "4\n100\n100\n100\n100",
    "output": "16"
   }
  ],
  "approach": [
   "The past does not matter. Only the number on the panel now decides what can happen next.",
   "Keep a table: for each number, how many PLANS show it at this moment and have been safe until now.",
   "For the next press, send every count to two places: half of the number, and the number plus BRIGHTNESS plus 1.",
   "Drop every place that is above the limit of this press.",
   "At the end add up the full table."
  ],
  "complexity": "O(N × C) time, O(C) space, where C is the largest limit",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    mod = 1000000007\n    limits = data[1:data[0] + 1]\n    top = max(limits)\n    grow = [x + bin(x).count('1') + 1 for x in range(top + 1)]\n    ways = [0] * (top + 1)\n    ways[0] = 1\n    for c in limits:\n        new = [0] * (top + 1)\n        for x, w in enumerate(ways):\n            if w:\n                if x >> 1 <= c:\n                    new[x >> 1] += w\n                y = grow[x]\n                if y <= c:\n                    new[y] += w\n        ways = [w % mod for w in new]\n    print(sum(ways) % mod)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt();\n        int top = 1000;\n        long mod = 1000000007L;\n        long[] ways = new long[top + 1];\n        ways[0] = 1;\n        for (int i = 0; i < n; i++) {\n            int c = in.nextInt();\n            long[] now = new long[top + 1];\n            for (int x = 0; x <= top; x++) {\n                if (ways[x] == 0) continue;\n                int half = x / 2, more = x + Integer.bitCount(x) + 1;\n                if (half <= c) now[half] = (now[half] + ways[x]) % mod;\n                if (more <= c) now[more] = (now[more] + ways[x]) % mod;\n            }\n            ways = now;\n        }\n        long sum = 0;\n        for (long w : ways) sum += w;\n        System.out.println(sum % mod);\n    }\n}"
  }
 },
 {
  "slug": "one-key-for-all-machines",
  "title": "One key for all machines",
  "slot": "medium",
  "topic": "Bits, all numbers below a limit",
  "reported": {
   "when": "2022–24",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "An old thread factory at Erode has N machines. Every machine has a CODE, a whole number that is 0 or more. Some machines have the same CODE. Each morning Girish sets one number, called the KEY, and all the machines get this same KEY. A machine cannot get a KEY of its own.\n\nA machine turns the KEY into heat in a strange way. It writes its CODE and the KEY one below the other, using only the digits 0 and 1, the way a computer writes numbers. If one of them is shorter, zeros are put in front of it. The last place is worth 1, the place before it is worth 2, then 4, then 8, and so on. The machine looks at every place. If the two digits in a place are different, the machine adds the worth of that place to its heat. If they are the same, it adds nothing, even if both digits are 1.\n\nFor example, CODE 5 is 101 and KEY 3 is 011. The digits are different in the places worth 4 and 2, so the heat is 6. The heat does not depend on the age of the machine.\n\nGirish wants the factory to be warm, because the winter is cold this year. The WARMTH of the factory is the heat of all N machines added together. But the KEY has a limit. It must be a whole number from 0 to K, and both 0 and K are allowed. A bigger KEY does not always give more WARMTH, and the best KEY is not the same every day, because the CODES change.\n\nFind the largest WARMTH that Girish can get today with one allowed KEY. He wants the WARMTH, not the KEY.",
  "plain": "Choose one number X from 0 to K. For every CODE compute CODE XOR X, and add all the results. Make this sum as large as possible and print the sum. The KEY is X, the heat of one machine is CODE XOR KEY, and the WARMTH is the sum.",
  "note": "Taking the highest good place first is not always best. When the KEY uses its highest place, the limit K can stop it from using the lower places, and these can be worth more together because all the machines are added.",
  "input": "Line 1: N, the number of machines.\nLine 2: K, the largest allowed KEY.\nNext N lines: one integer each, the CODE of a machine.",
  "output": "One integer, the largest possible WARMTH.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ K, CODE ≤ 1000000000",
  "explain": "The CODES are 5, 0, 0 and K = 4, so the KEY can be 0, 1, 2, 3 or 4.\nKEY 0 gives 5. KEY 1 gives 4 + 1 + 1 = 6. KEY 2 gives 7 + 2 + 2 = 11.\nKEY 3 gives 6 + 3 + 3 = 12.\nKEY 4 gives 1 + 4 + 4 = 9.\nThe largest WARMTH is 12, and it does not come from the largest KEY.",
  "tests": [
   {
    "input": "3\n4\n5\n0\n0",
    "output": "12"
   },
   {
    "input": "2\n10\n7\n7",
    "output": "30"
   }
  ],
  "approach": [
   "Every place works alone. If Z machines have a 0 there and W machines have a 1, then a KEY with 1 in this place changes the sum by (Z - W) times the worth of the place.",
   "Without a limit we would put 1 in every place where Z is larger than W.",
   "A KEY below K is equal to K in the first places, then has 0 where K has 1, and after that it is completely free.",
   "So there are only about 30 cases, one for each 1 digit of K, and also the KEY K itself.",
   "For every case add the changes of the fixed places and the positive changes of the free places, and keep the best."
  ],
  "complexity": "O(30 × N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.buffer.read().split()))\nn, k = data[0], data[1]\na = data[2:2 + n]\ngain = []\nfor b in range(30):\n    ones = sum([x >> b & 1 for x in a])\n    gain.append((n - 2 * ones) << b)\nfree = [0] * 31\nfor b in range(30):\n    free[b + 1] = free[b] + max(0, gain[b])\nfixed = 0\nbest = None\nfor b in range(29, -1, -1):\n    if k >> b & 1:\n        value = fixed + free[b]\n        if best is None or value > best:\n            best = value\n        fixed += gain[b]\nif best is None or fixed > best:\n    best = fixed\nprint(sum(a) + best)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        long sum = 0;\n        long[] ones = new long[30];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval;\n            sum += x;\n            for (int b = 0; b < 30; b++) ones[b] += x >> b & 1;\n        }\n        long[] gain = new long[30], free = new long[31];\n        for (int b = 0; b < 30; b++) {\n            gain[b] = (n - 2 * ones[b]) << b;\n            free[b + 1] = free[b] + Math.max(0, gain[b]);\n        }\n        long fixed = 0, best = Long.MIN_VALUE;\n        for (int b = 29; b >= 0; b--) {\n            if ((k >> b & 1) == 1) {\n                best = Math.max(best, fixed + free[b]);\n                fixed += gain[b];\n            }\n        }\n        best = Math.max(best, fixed);\n        System.out.println(sum + best);\n    }\n}"
  }
 },
 {
  "slug": "riders-on-one-road",
  "title": "Riders on one road",
  "slot": "medium",
  "topic": "Sorting and two pointers",
  "reported": {
   "when": "2022–24",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "A food delivery office at Warangal works on one straight road only. Every place on this road has a number, which is its distance in metres from the clock tower. All places are on the same side of the tower. It is nine at night, and the last hour of work has started.\n\nThere are N riders waiting on the road and M parcels lying at shops on the same road. The place of each rider and the place of each parcel is known. Several riders can stand at the same place, several parcels can lie at the same place, and a rider can also stand exactly where a parcel is. The lists are written in the order in which people phoned, and not in the order of the road.\n\nThe riders are tired. A rider agrees to take a parcel only if he has to move K metres or less from his place to reach it. The direction does not matter to him. After this he goes home, so nobody takes a second parcel. One parcel also cannot be shared by two riders.\n\nPranav makes the list for the night. A list of rider and parcel pairs is called FAIR if every pair in it follows the rules above. For example, a list with no pairs is FAIR. A FAIR list is called FULL if no other FAIR list has more pairs. Pranav always gave each rider the parcel that was nearest to him, and the owner told him that his list was FAIR but not FULL. The length of the way is not important for the owner, only the number of pairs is.\n\nFind the number of pairs in a FULL list.",
  "plain": "You have places of riders and places of parcels on a line. A rider and a parcel can be a pair if the distance between them is at most K. Each rider and each parcel can be used once. Find the largest number of pairs. FAIR means that the rules are kept, and FULL means that no better list exists.",
  "note": "Giving every rider his nearest parcel can waste a parcel that another rider needed. A distance of exactly K is allowed.",
  "input": "Line 1: N, the number of riders.\nLine 2: M, the number of parcels.\nLine 3: K, the largest distance a rider agrees to.\nNext N lines: one integer each, the place of a rider.\nNext M lines: one integer each, the place of a parcel.",
  "output": "One integer, the number of pairs in a FULL list.",
  "constraints": "1 ≤ N, M ≤ 100000\n0 ≤ K, place ≤ 1000000000",
  "explain": "K = 2. The riders are at 4, 10 and 2, and the parcels are at 4, 13 and 6.\nIf the rider at 4 takes the parcel at 4, the rider at 2 gets nothing, and the list has only 1 pair.\nBetter: the rider at 2 takes the parcel at 4 (distance 2), and the rider at 4 takes the parcel at 6 (distance 2).\nThe rider at 10 is 3 metres away from 13 and 4 metres away from 6, so he gets nothing.\nThe answer is 2.",
  "tests": [
   {
    "input": "3\n3\n2\n4\n10\n2\n4\n13\n6",
    "output": "2"
   },
   {
    "input": "2\n3\n0\n5\n5\n5\n6\n4",
    "output": "1"
   }
  ],
  "approach": [
   "Sort the riders and the parcels by their place.",
   "Look at the first rider and the first parcel that are still free.",
   "If they are near enough, make a pair. Nobody later can use them in a better way.",
   "If the parcel is too far behind the rider, it is also too far behind all later riders, so drop the parcel. If the rider is too far behind, drop the rider.",
   "Go on until one list is empty."
  ],
  "complexity": "O(N log N + M log M) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k = data[:3]\n    riders = sorted(data[3:3 + n])\n    parcels = sorted(data[3 + n:3 + n + m])\n    i = j = pairs = 0\n    while i < n and j < m:\n        gap = parcels[j] - riders[i]\n        if gap > k:\n            i += 1\n        elif gap < -k:\n            j += 1\n        else:\n            pairs += 1\n            i += 1\n            j += 1\n    print(pairs)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int[] read(StreamTokenizer in, int n) throws IOException {\n        Integer[] a = new Integer[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        Arrays.sort(a);\n        int[] b = new int[n];\n        for (int i = 0; i < n; i++) b[i] = a[i];\n        return b;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        int[] riders = read(in, n), parcels = read(in, m);\n        int i = 0, j = 0, pairs = 0;\n        while (i < n && j < m) {\n            int gap = parcels[j] - riders[i];\n            if (gap > k) i++;\n            else if (gap < -k) j++;\n            else {\n                pairs++;\n                i++;\n                j++;\n            }\n        }\n        System.out.println(pairs);\n    }\n}"
  }
 },
 {
  "slug": "the-office-door-code",
  "title": "The office door code",
  "slot": "medium",
  "topic": "Greedy, try every number of flips",
  "reported": {
   "when": "2023–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "A bank office at Mysuru has a metal strip on its door. On the strip there is a row of small tiles, and each tile shows 0 or 1. The whole row is read from left to right as one number written with only the digits 0 and 1, the way a computer writes numbers. Zeros at the beginning are normal and stay on the strip. The number of tiles never changes.\n\nNalini wants the number on the strip to be as small as possible, because small numbers are easy to remember. There are two kinds of work that she can order from the mechanic. In a CHANGE, two tiles at any two places exchange their places, and they do not have to be neighbours. One CHANGE costs A rupees, for tiles that are near and for tiles that are far. In a TURN, one tile is turned over, so a 0 becomes 1 or a 1 becomes 0. One TURN costs B rupees. The two prices are fixed by the mechanic, and either of them can be the cheaper one.\n\nThe mechanic can do the works in any order, as many times as Nalini wants, and the same tile can be touched again. She has C rupees and cannot spend more than this. Money that is not spent has no use for her, but it is also not a mistake to keep some of it. She can also order nothing at all.\n\nA row of tiles is called OPEN if the mechanic can make it from the row of today with C rupees or less. The row of today itself is always OPEN.\n\nFind the OPEN row that is the smallest number, and print all of its tiles from left to right, with the zeros at the beginning.",
  "plain": "You have a string of 0s and 1s. Exchanging any two characters costs A, and changing one character costs B. You can spend at most C. Make the string the smallest possible binary number and print it with the same length. A CHANGE is the exchange, a TURN is the flip, and OPEN means that you can pay for it.",
  "note": "The cheaper work is not always the better one. A CHANGE only moves a 1 to the right, but a TURN removes it, so often a mix of the two is needed. A greedy choice between the two prices goes wrong.",
  "input": "Line 1: three integers A, B and C.\nLine 2: the row of tiles, only 0 and 1, without spaces.",
  "output": "One line, the smallest OPEN row, with the same number of tiles.",
  "constraints": "1 ≤ number of tiles ≤ 2000\n1 ≤ A, B ≤ 1000000, 0 ≤ C ≤ 1000000000",
  "explain": "The row is 11010 with A = 2, B = 3 and C = 5.\nTwo CHANGES cost 4. They can give 00111, but not anything smaller.\nOne TURN costs 3 and gives 01010. The 2 rupees left are enough for one CHANGE.\nExchange the first 1 of 01010 with the last 0. This gives 00011 for 5 rupees in total.\n00011 is smaller than 00111, so it is the answer.",
  "tests": [
   {
    "input": "2 3 5\n11010",
    "output": "00011"
   },
   {
    "input": "5 2 4\n10110",
    "output": "00010"
   }
  ],
  "approach": [
   "The first tiles decide the size of the number, so always work on the leftmost 1.",
   "Fix how many TURNS we buy. Use them on the leftmost 1s, because those are the most expensive places.",
   "Spend the rest of the money on CHANGES: exchange the next leftmost 1 with the rightmost 0, as long as the 1 stands to the left of that 0.",
   "Do this for every possible number of TURNS, and keep the smallest row. All rows have the same length, so comparing them as text is enough."
  ],
  "complexity": "O(L²) time, O(L) space, where L is the number of tiles",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    a, b, c = int(data[0]), int(data[1]), int(data[2])\n    s = data[3]\n    ones = [i for i, ch in enumerate(s) if ch == '1']\n    zeros = [i for i, ch in enumerate(s) if ch == '0'][::-1]\n    best = s\n    for turns in range(len(ones) + 1):\n        if turns * b > c:\n            break\n        changes = (c - turns * b) // a\n        row = list(s)\n        for p in ones[:turns]:\n            row[p] = '0'\n        for p, q in zip(ones[turns:turns + changes], zeros):\n            if p > q:\n                break\n            row[p] = '0'\n            row[q] = '1'\n        row = ''.join(row)\n        if row < best:\n            best = row\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        StringTokenizer st = new StringTokenizer(in.readLine());\n        long a = Long.parseLong(st.nextToken());\n        long b = Long.parseLong(st.nextToken());\n        long c = Long.parseLong(st.nextToken());\n        String s = in.readLine().trim();\n        int n = s.length();\n        int[] ones = new int[n], zeros = new int[n];\n        int x = 0, y = 0;\n        for (int i = 0; i < n; i++) if (s.charAt(i) == '1') ones[x++] = i;\n        for (int i = n - 1; i >= 0; i--) if (s.charAt(i) == '0') zeros[y++] = i;\n        String best = s;\n        for (int turns = 0; turns <= x && turns * b <= c; turns++) {\n            long changes = (c - turns * b) / a;\n            char[] row = s.toCharArray();\n            for (int i = 0; i < turns; i++) row[ones[i]] = '0';\n            for (int i = 0; i < changes && turns + i < x && i < y; i++) {\n                int p = ones[turns + i], q = zeros[i];\n                if (p > q) break;\n                row[p] = '0';\n                row[q] = '1';\n            }\n            String now = new String(row);\n            if (now.compareTo(best) < 0) best = now;\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "pickers-of-the-guava-rows",
  "title": "Pickers of the guava rows",
  "slot": "medium",
  "topic": "Binary search on the answer",
  "reported": {
   "when": "2022–24",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "Rukmini has a guava farm outside Nashik. The trees stand in N rows, one behind the other, and the rows are numbered 1 to N from the well to the fence. Some rows have big trees and some have small trees, so she knows for every row how many minutes one person needs to pick it.\n\nToday exactly K pickers have come. They are equally fast. Rukmini makes a DIVISION of the farm. In a DIVISION every picker gets some rows, and each row goes to exactly one picker. The rows of one picker must stand directly one behind the other, with no row of another picker in between. Nobody may be sent home without work, so each picker gets at least one row.\n\nA picker works alone on his rows, in order, and never helps another picker. When he has finished one of his rows, he needs G minutes to carry his basket and ladder to the next one of his rows. He does not need this time before his first row and not after his last row. All K pickers begin at six in the morning at the first of their own rows. The well is repaired on the same day, but this does not stop anybody.\n\nThe END of a DIVISION is the number of minutes from six in the morning until the last picker is finished. A DIVISION is called SMART if no other DIVISION has a smaller END. There can be many SMART DIVISIONS, and Rukmini does not care which one of them she uses.\n\nFind the END of a SMART DIVISION.",
  "plain": "Cut a row of N numbers into exactly K groups of neighbours, no group empty. The time of a group is the sum of its numbers plus G for every step from one row to the next row inside the group. Make the largest group time as small as possible and print it. The END is this largest group time, and SMART means that it cannot be made smaller.",
  "note": "A picker with 3 rows walks only 2 times, not 3 times. If you add G for every row, or forget G, the best place to cut can change.",
  "input": "Line 1: N, the number of rows.\nLine 2: K, the number of pickers.\nLine 3: G, the minutes to go to the next row.\nNext N lines: one integer each, the minutes for row 1, 2, ..., N.",
  "output": "One integer, the END of a SMART DIVISION.",
  "constraints": "1 ≤ K ≤ N ≤ 100000\n0 ≤ G ≤ 10000, 1 ≤ minutes of a row ≤ 10000",
  "explain": "The rows need 4, 3, 5, 6 and 1 minutes, K = 3 and G = 2.\nGive rows 1 and 2 to the first picker: 4 + 2 + 3 = 9.\nGive row 3 to the second picker: 5.\nGive rows 4 and 5 to the third picker: 6 + 2 + 1 = 9.\nThe last picker is finished after 9 minutes, and no DIVISION is faster.",
  "tests": [
   {
    "input": "5\n3\n2\n4\n3\n5\n6\n1",
    "output": "9"
   },
   {
    "input": "4\n1\n10\n1\n1\n1\n1",
    "output": "34"
   }
  ],
  "approach": [
   "Guess an END and ask only one thing: are K pickers enough for it?",
   "To check, give rows to the first picker as long as he stays within the guess, then go on with the next picker, and count the pickers.",
   "If the count is K or less, the guess is possible. Pickers without work are no problem, because a group can always be cut again and this never makes the END larger.",
   "A larger guess never needs more pickers, so halve the range of guesses again and again.",
   "The smallest guess is the longest row, and the largest guess is one picker for the whole farm."
  ],
  "complexity": "O(N log(total time)) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, g = data[:3]\n    a = data[3:3 + n]\n    lo = max(a)\n    hi = sum(a) + g * (n - 1)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        used = 1\n        now = -g\n        for t in a:\n            now += g + t\n            if now > mid:\n                used += 1\n                now = t\n        if used <= k:\n            hi = mid\n        else:\n            lo = mid + 1\n    print(lo)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        long g = (long) in.nval;\n        long[] a = new long[n];\n        long lo = 0, hi = g * (n - 1);\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n            lo = Math.max(lo, a[i]);\n            hi += a[i];\n        }\n        while (lo < hi) {\n            long mid = (lo + hi) / 2;\n            int used = 1;\n            long now = -g;\n            for (long t : a) {\n                now += g + t;\n                if (now > mid) {\n                    used++;\n                    now = t;\n                }\n            }\n            if (used <= k) hi = mid;\n            else lo = mid + 1;\n        }\n        System.out.println(lo);\n    }\n}"
  }
 },
 {
  "slug": "the-saw-that-eats-a-metre",
  "title": "The saw that eats a metre",
  "slot": "medium",
  "topic": "Binary search with a counting formula",
  "reported": {
   "when": "2023–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "In the yard of a steel factory at Salem there are N iron rods on the ground. The length of every rod is a whole number of metres. Long rods are a problem for the trucks, and the safety officer Joseph has to fix this before the evening. He has one big saw. The saw is old and very loud, and its blade is extremely thick.\n\nIn one CUT, Joseph takes one rod from the yard and saws it at one place. The saw turns exactly one metre of the rod into dust, and this metre is lost. What stands on the left of the lost metre and what stands on the right of it are now two rods, and both go back to the yard. Their lengths are again whole numbers. It is also allowed to saw at the very end of a rod. Then one side has length 0, and a rod of length 0 is not a rod at all, so only the other side goes back. If a rod of 1 metre is sawn, nothing goes back. The new rods can be used for later CUTS just like the old ones.\n\nJoseph can do at most K CUTS today, and he can do fewer. He may not join rods, and he may not take a rod out of the yard in any other way.\n\nThe RISK of the yard is the length of the longest rod that lies there when he stops. If no rod is left in the yard, the RISK is 0. The number of rods in the yard has no effect on the RISK, and the dust also has no effect.\n\nFind the smallest RISK that Joseph can reach today.",
  "plain": "You have N lengths and at most K cuts. A cut takes one length L and gives two whole lengths that add up to L - 1, and one of them can be 0. Make the largest remaining length as small as possible and print it. The RISK is this largest length, or 0 if nothing is left.",
  "note": "One metre is lost in every CUT, so the pieces of a rod do not add up to the old length. Halving the longest rod again and again is also wrong, because for 3 pieces a rod should not be halved first.",
  "input": "Line 1: N, the number of rods.\nLine 2: K, the largest number of CUTS.\nNext N lines: one integer each, the length of a rod.",
  "output": "One integer, the smallest possible RISK.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ K ≤ 1000000000, 1 ≤ length ≤ 1000000000",
  "explain": "The rods are 7 and 5, and K = 3.\nSaw the rod of 7 into 2 and 4. Saw the rod of 4 into 2 and 1. These are 2 CUTS.\nSaw the rod of 5 into 2 and 2. This is the third CUT, and no rod is longer than 2 now.\nFor a RISK of 1, the rod of 7 needs 3 CUTS and the rod of 5 needs 2 CUTS. This is 5 in total and too many.\nThe answer is 2.",
  "tests": [
   {
    "input": "2\n3\n7\n5",
    "output": "2"
   },
   {
    "input": "3\n0\n4\n9\n2",
    "output": "9"
   }
  ],
  "approach": [
   "Guess a RISK of m and count how many CUTS are needed for it.",
   "With c CUTS a rod of length L loses c metres and gives at most c + 1 pieces. So we need L - c to be at most (c + 1) × m.",
   "This gives the smallest c: (L - m) divided by (m + 1), rounded up. It is the same as L divided by (m + 1), rounded down.",
   "Add this for all rods. If the sum is at most K, the guess m is possible.",
   "A larger m never needs more CUTS, so halve the range of guesses until one value is left."
  ],
  "complexity": "O(N log(longest rod)) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + n]\n    lo, hi = 0, max(a)\n    while lo < hi:\n        m = (lo + hi) // 2\n        w = m + 1\n        need = sum([x // w for x in a])\n        if need <= k:\n            hi = m\n        else:\n            lo = m + 1\n    print(lo)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long k = (long) in.nval;\n        long[] a = new long[n];\n        long lo = 0, hi = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n            hi = Math.max(hi, a[i]);\n        }\n        while (lo < hi) {\n            long m = (lo + hi) / 2, need = 0;\n            for (long x : a) need += x / (m + 1);\n            if (need <= k) hi = m;\n            else lo = m + 1;\n        }\n        System.out.println(lo);\n    }\n}"
  }
 },
 {
  "slug": "cans-on-the-milk-road",
  "title": "Cans on the milk road",
  "slot": "medium",
  "topic": "Sorting and running balance",
  "reported": {
   "when": "2025",
   "source": "Title from a community list on GitHub",
   "url": "https://github.com/bhasidhshaik/Infosys-SP-DSE-resources"
  },
  "statement": "Along one straight road near Anand there are N milk farms. The place of a farm is its distance in kilometres from the railway crossing, and all farms are on the same side of the crossing. It can happen that two farms stand at the same place, one on each side of the road. The farm list was made by the oldest farmer, so the farms are not written in the order of the road.\n\nIn the evening every farm sends one number, its BALANCE. If the BALANCE is above zero, the farm has this many full cans too many. If the BALANCE is below zero, the farm still needs this many full cans. If it is zero, the farm is happy and wants nothing. All cans are the same, so a farm does not care from where its cans come. When all the BALANCES of one evening are added together, the result is always 0.\n\nDhanraj has a van that can carry any number of cans, but he is not paid by the trip. He is paid for each single can. If one can is carried from a farm to another farm, he gets as many rupees as the number of kilometres between the two places. So 3 cans that are moved over 4 kilometres cost 12 rupees. The cans of one farm can go to different farms, and one farm can get cans from different farms, but a can is never opened or divided.\n\nThe milk office pays Dhanraj. An evening is called CLOSED when every farm has its BALANCE at zero. There are many ways to reach a CLOSED evening, and the BILL of a way is all the rupees that the office must pay for it.\n\nFind the smallest BILL that brings a CLOSED evening.",
  "plain": "Some farms on a line have extra cans and some need cans, and the totals match. Moving one can over one kilometre costs 1 rupee. Bring every farm to zero with the least money, and print the money. BALANCE is the number of extra cans, or missing cans if it is negative. CLOSED means that all are zero.",
  "note": "The farms are not given in the order of the road, so they must be sorted first. The kilometres between two farms next to each other are also not always 1.",
  "input": "Line 1: N, the number of farms.\nNext N lines: two integers X and B, the place of a farm and its BALANCE.",
  "output": "One integer, the smallest BILL in rupees.",
  "constraints": "1 ≤ N ≤ 100000, 0 ≤ X ≤ 1000000000\n-10000 ≤ B ≤ 10000, and the sum of all B is 0",
  "explain": "The farms at 4 and 10 have 3 cans too many each. The farm at 2 needs 2 cans and the farm at 7 needs 4 cans.\nThe farm at 4 gives 2 cans to the farm at 2: 2 × 2 = 4 rupees.\nThe farm at 4 gives 1 can to the farm at 7: 1 × 3 = 3 rupees.\nThe farm at 10 gives 3 cans to the farm at 7: 3 × 3 = 9 rupees.\nThe BILL is 4 + 3 + 9 = 16, and no other way costs less.",
  "tests": [
   {
    "input": "4\n10 3\n2 -2\n7 -4\n4 3",
    "output": "16"
   },
   {
    "input": "3\n5 0\n1 2\n8 -2",
    "output": "14"
   }
  ],
  "approach": [
   "Sort the farms by their place.",
   "Look at the piece of road between two farms next to each other. Everything on the left of it has some total BALANCE.",
   "If this total is +5, then at least 5 cans must cross this piece to the right. If it is -5, at least 5 must come to the left.",
   "It is possible to have no more than that on every piece at the same time, so this is the best.",
   "Add up: size of the total on the left, without its sign, times the length of the piece."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    farms = sorted(zip(data[1:2 * n + 1:2], data[2:2 * n + 2:2]))\n    bill = left = 0\n    before = farms[0][0]\n    for x, b in farms:\n        bill += abs(left) * (x - before)\n        left += b\n        before = x\n    print(bill)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[][] farms = new long[n][2];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            farms[i][0] = (long) in.nval;\n            in.nextToken();\n            farms[i][1] = (long) in.nval;\n        }\n        Arrays.sort(farms, (p, q) -> Long.compare(p[0], q[0]));\n        long bill = 0, left = 0, before = farms[0][0];\n        for (long[] f : farms) {\n            bill += Math.abs(left) * (f[0] - before);\n            left += f[1];\n            before = f[0];\n        }\n        System.out.println(bill);\n    }\n}"
  }
 },
 {
  "slug": "the-half-stamp",
  "title": "The half stamp",
  "slot": "medium",
  "topic": "Coin change with one extra state",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The city buses of Bhopal have a payment box near the door. When Shabana gets in, the screen of the box shows the FARE of her way in rupees. Behind the screen there is a slot for tokens. The bus company sells N kinds of tokens. All tokens of one kind have the same worth, and it is written on them. Shabana has bought a lot, so she never runs out of any kind, and she can use the same kind again and again. The tokens are made of brass.\n\nThe screen shows what is still to pay. When she drops a token, the number on the screen goes down by the worth of that token. The box does not give money back, so it does not take a token that is worth more than the number on the screen at that moment.\n\nThe box has also a HALF STAMP. If she uses it, the number on the screen becomes half of what it was, and if this is not a whole number, it is made smaller to the next whole number. So 9 becomes 4, and 1 becomes 0. The HALF STAMP works at any moment while the number on the screen is above 0, before the first token, between two tokens or after some tokens. But in one ride it works only one time. She can also leave it alone.\n\nOne ACTION is to drop one token or to use the HALF STAMP. The door opens as soon as the screen shows exactly 0. The people behind her are in a hurry, so she wants to do as few ACTIONS as possible.\n\nFind the smallest number of ACTIONS that opens the door, or -1 if the door cannot be opened.",
  "plain": "Bring the number FARE to exactly 0. One step subtracts the worth of a token, but never below 0, and every kind can be used many times. One time only, a step may halve the number and drop the fraction. Print the fewest steps, or -1. An ACTION is one step, and the HALF STAMP is the halving step.",
  "note": "The HALF STAMP is not always best at the beginning. The moment matters because of the number that is on the screen, and using it also counts as one ACTION.",
  "input": "Line 1: FARE, the number on the screen at the beginning.\nLine 2: N, the number of kinds of tokens.\nNext N lines: one integer each, the worth of one kind of token.",
  "output": "One integer, the smallest number of ACTIONS, or -1.",
  "constraints": "1 ≤ FARE ≤ 10000\n1 ≤ N ≤ 50, 1 ≤ worth ≤ 10000",
  "explain": "The FARE is 17 and the tokens are worth 3 and 10.\nDrop a token of 10. The screen shows 7.\nUse the HALF STAMP. Half of 7 is 3 and a half, so the screen shows 3.\nDrop a token of 3. The screen shows 0, and this took 3 ACTIONS.\nWithout the HALF STAMP, 17 cannot be paid. With the HALF STAMP and only one token, in any order, the screen never shows 0. So 2 ACTIONS are not enough.",
  "tests": [
   {
    "input": "17\n2\n3\n10",
    "output": "3"
   },
   {
    "input": "8\n1\n5",
    "output": "-1"
   }
  ],
  "approach": [
   "Let P(x) be the fewest tokens for the number x without the HALF STAMP. P(0) is 0.",
   "P(x) is 1 more than the smallest P(x - w), for every worth w that is not larger than x.",
   "Let H(x) be the fewest ACTIONS for x when the HALF STAMP can still be used.",
   "H(x) is the smallest of three things: P(x), or 1 + P(half of x), or 1 + H(x - w) for a token w.",
   "Fill both tables from small numbers to large numbers. H(FARE) is the answer."
  ],
  "complexity": "O(FARE × N) time, O(FARE) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    fare, n = data[0], data[1]\n    worth = sorted(set(w for w in data[2:2 + n] if w <= fare))\n    big = 10 ** 9\n    plain = [0] * (fare + 1)\n    half = [0] * (fare + 1)\n    for x in range(1, fare + 1):\n        p = h = big\n        for w in worth:\n            if w > x:\n                break\n            v = plain[x - w]\n            if v < p:\n                p = v\n            v = half[x - w]\n            if v < h:\n                h = v\n        p += 1\n        plain[x] = p\n        half[x] = min(p, h + 1, plain[x // 2] + 1)\n    print(half[fare] if half[fare] < big else -1)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int fare = in.nextInt(), n = in.nextInt();\n        int[] worth = new int[n];\n        for (int i = 0; i < n; i++) worth[i] = in.nextInt();\n        int big = 1000000;\n        int[] plain = new int[fare + 1], half = new int[fare + 1];\n        for (int x = 1; x <= fare; x++) {\n            int p = big, h = big;\n            for (int w : worth) {\n                if (w > x) continue;\n                p = Math.min(p, plain[x - w] + 1);\n                h = Math.min(h, half[x - w] + 1);\n            }\n            plain[x] = p;\n            half[x] = Math.min(Math.min(p, h), plain[x / 2] + 1);\n        }\n        System.out.println(half[fare] < big ? half[fare] : -1);\n    }\n}"
  }
 },
 {
  "slug": "the-long-label-strip",
  "title": "The long label strip",
  "slot": "medium",
  "topic": "Shortest split of a string",
  "reported": {
   "when": "2022–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "A packing house at Guntur prints the codes of all its boxes on one long paper strip, without any space between them. The strip is a line of small English letters. The printer has a fault that nobody could repair, and now Tarun must cut the strip into labels by hand.\n\nHe has a bundle of M cards. On each card there is one word made of small English letters. Two cards can have the same word. A piece of the strip is called a LABEL if there is a card in the bundle that shows the same letters in the same order as the piece. But the printer sometimes pulls the paper from the wrong end. So a piece is also a LABEL if a card shows the same letters as the piece when the piece is read from its right end to its left end. A card is only looked at and never used up, so the same card can help for many pieces.\n\nWhen Tarun cuts the strip, he may cut only between two letters. He may not throw away any letter, not even one, and he may not change the order of the pieces or glue pieces together. If the whole strip is already a LABEL, he does not need the scissors at all.\n\nA cutting is called CORRECT if every piece that comes out of it is a LABEL. Every piece will be stuck on a separate box, and boxes cost money, so Tarun does not want more pieces than necessary.\n\nFind the smallest number of pieces in a CORRECT cutting, or -1 if there is no CORRECT cutting.",
  "plain": "Split a string into pieces. Every piece must be equal to a word from the list, or equal to such a word written backwards. Words can be used many times. Print the fewest pieces, or -1 if it is not possible. A LABEL is a piece that is allowed, and a CORRECT cutting has only such pieces.",
  "note": "Cutting off the longest possible LABEL first can lead to a dead end, or to too many pieces. Do not forget the words read backwards.",
  "input": "Line 1: M, the number of cards.\nNext M lines: one word each, the word on a card.\nLast line: the strip, one line of letters.",
  "output": "One integer, the smallest number of pieces, or -1.",
  "constraints": "1 ≤ M ≤ 2000, 1 ≤ length of a word ≤ 20\n1 ≤ length of the strip ≤ 20000",
  "explain": "The strip is cbaabd and the cards are abc, ba, d and cbaa.\nThe piece cba is the card abc read from the other end.\nThe piece ab is the card ba read from the other end. The piece d is a card itself.\nThis is a CORRECT cutting with 3 pieces.\nWith 2 pieces, the first piece must be cba or cbaa. Then the rest is abd or bd, and neither of them is a LABEL. The whole strip is not a LABEL either. So the answer is 3.",
  "tests": [
   {
    "input": "4\nabc\nba\nd\ncbaa\ncbaabd",
    "output": "3"
   },
   {
    "input": "2\naa\nb\naabaaab",
    "output": "-1"
   }
  ],
  "approach": [
   "Put all words and all words written backwards into one set, so that a piece can be checked quickly.",
   "Let best(i) be the fewest pieces for the first i letters of the strip. best(0) is 0.",
   "The last piece has at most 20 letters. Try every length for it.",
   "If this last piece is in the set, then best(i) can be 1 + best(where the last piece begins).",
   "The answer is best(length of the strip). If it was never reached, print -1."
  ],
  "complexity": "O(L × 20 × 20) time for a strip of L letters, O(L + M × 20) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    m = int(data[0])\n    words = set(data[1:m + 1])\n    words |= set(w[::-1] for w in words)\n    sizes = sorted(set(map(len, words)))\n    s = data[m + 1]\n    big = 10 ** 9\n    best = [0] + [big] * len(s)\n    for i in range(1, len(s) + 1):\n        b = big\n        for size in sizes:\n            if size > i:\n                break\n            v = best[i - size]\n            if v + 1 < b and s[i - size:i] in words:\n                b = v + 1\n        best[i] = b\n    print(best[-1] if best[-1] < big else -1)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int m = Integer.parseInt(in.readLine().trim());\n        Set<String> words = new HashSet<>();\n        int longest = 0;\n        for (int i = 0; i < m; i++) {\n            String w = in.readLine().trim();\n            words.add(w);\n            words.add(new StringBuilder(w).reverse().toString());\n            longest = Math.max(longest, w.length());\n        }\n        String s = in.readLine().trim();\n        int big = 1000000000, n = s.length();\n        int[] best = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            best[i] = big;\n            for (int len = 1; len <= longest && len <= i; len++) {\n                if (best[i - len] + 1 < best[i] && words.contains(s.substring(i - len, i)))\n                    best[i] = best[i - len] + 1;\n            }\n        }\n        System.out.println(best[n] < big ? best[n] : -1);\n    }\n}"
  }
 },
 {
  "slug": "the-weighbridge-target",
  "title": "The weighbridge target",
  "slot": "medium",
  "topic": "Subset sums",
  "reported": {
   "when": "2021–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "Behind a paint factory at Ankleshwar there is a store with N crates. Each crate has its weight in kilograms written on it, and two crates can have the same weight. In the evening one lorry comes. The lorry has to pass over a weighbridge, and the weighbridge man has a list with the TARGET of the day, S kilograms. The weight of the empty lorry is already taken away by the machine, so only the crates count.\n\nMeenal decides which crates go into the lorry. A crate goes in as a whole or it stays in the store, and it can go in only once. The lorry is strong enough for all crates together. It is also possible that no crate goes in. The LOAD is the weight of all crates in the lorry together, and the LOAD of a lorry with no crates is 0.\n\nThe weighbridge man does not like a LOAD that is not equal to the TARGET, and it is the same to him if it is too heavy or too light. The FAULT of a LOAD tells how many kilograms it is away from the TARGET, in either direction. He first looks at the FAULT, and a smaller FAULT is always better for him. Only if two LOADS have the same FAULT, the lighter LOAD is better, because it saves diesel. The number of crates in the lorry does not matter.\n\nA LOAD that Meenal can make with the crates of the store is called FINAL if no other LOAD that she can make is better for the weighbridge man.\n\nFind the FINAL LOAD in kilograms.",
  "plain": "You can pick any of the N weights, each at most once, or none. Find the total that is nearest to S. If one total below S and one total above S are equally near, take the lower one. The LOAD is the total weight, the FAULT is the distance to S, and the FINAL LOAD is the best total. Print the total, not the distance.",
  "note": "The total may be larger than S. This is not a bag with a limit. Also, on equal distance the smaller total wins.",
  "input": "Line 1: N, the number of crates.\nLine 2: S, the TARGET.\nNext N lines: one integer each, the weight of a crate.",
  "output": "One integer, the FINAL LOAD.",
  "constraints": "1 ≤ N ≤ 200, 1 ≤ weight ≤ 1000\n1 ≤ S ≤ 200000",
  "explain": "The weights are 5, 9 and 8, and the TARGET is 11.\nPossible LOADS are 0, 5, 8, 9, 13, 14, 17 and 22.\nThe LOAD 9 has the FAULT 2. The LOAD 13 also has the FAULT 2. All other LOADS are farther away.\nThe FAULT is equal, so the lighter LOAD is better. The answer is 9.",
  "tests": [
   {
    "input": "3\n11\n5\n9\n8",
    "output": "9"
   },
   {
    "input": "4\n100\n10\n10\n20\n30",
    "output": "70"
   }
  ],
  "approach": [
   "Trying all choices is hopeless, but there are not many different totals. The largest one is 200 × 1000.",
   "Keep a list that says yes or no for every total. At the beginning only the total 0 is possible.",
   "For every crate, each possible total T also makes T + weight possible. Go from large totals to small ones, so that a crate is used once.",
   "At the end, look at the distances 0, 1, 2, ... around S. For each distance check S - distance first, then S + distance.",
   "The first possible total is the answer."
  ],
  "complexity": "O(N × total weight) simple steps, O(total weight) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, s = data[0], data[1]\npossible = 1\nfor w in data[2:2 + n]:\n    possible |= possible << w\nmarks = bin(possible)[2:][::-1]\nbest = 0\nfor load, mark in enumerate(marks):\n    if mark == '1' and abs(load - s) < abs(best - s):\n        best = load\nprint(best)",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), s = in.nextInt();\n        boolean[] possible = new boolean[200001];\n        possible[0] = true;\n        int sum = 0;\n        for (int i = 0; i < n; i++) {\n            int w = in.nextInt();\n            sum += w;\n            for (int t = sum; t >= w; t--) if (possible[t - w]) possible[t] = true;\n        }\n        int best = 0;\n        for (int t = 0; t <= sum; t++)\n            if (possible[t] && Math.abs(t - s) < Math.abs(best - s)) best = t;\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "gate-book-of-the-stand",
  "title": "Gate book of the stand",
  "slot": "medium",
  "topic": "Sliding window with counts",
  "reported": {
   "when": "2021–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "At the gate of the bus stand in Thanjavur there is a thick book. Every minute the gate clerk writes one number in it, one below the other. If a bus goes through the gate in that minute, he writes the number of the bus. Never more than one bus goes through in one minute. If no bus goes through, he writes 0. No bus has the number 0. The same bus can go through the gate many times in a day, because it comes back.\n\nKavitha studies the book of one day, which has N numbers. She calls some minutes that follow each other without a gap a SPAN. A SPAN has at least one minute, and it can also be the whole day. A bus is a PEST of a SPAN if its number is written more than M times inside that SPAN. If a number is written exactly M times, the bus is not a PEST. What the bus does before the SPAN or after the SPAN does not matter.\n\nA SPAN is called QUIET if it has no PEST. The empty minutes are never a problem. They make a SPAN longer like all other minutes, and there can be as many of them as you like. The clerk writes with a blue pen, and on some days with a black one.\n\nThe bus stand will get a new gate, and the workers need a long QUIET SPAN for their tests. Kavitha looks at all QUIET SPANS of the day and takes the one with the most minutes. If several have the same number of minutes, she takes any of them.\n\nFind the number of minutes in the SPAN that Kavitha takes.",
  "plain": "Find the longest group of neighbouring numbers in which no bus number comes more than M times. The number 0 means an empty minute. It may come any number of times, but it counts for the length. A PEST is a bus that comes more than M times in the group, and QUIET means that there is no such bus.",
  "note": "The 0 is not a bus. If you count it like the other numbers, your group becomes too short. Exactly M times is still fine.",
  "input": "Line 1: N, the number of minutes.\nLine 2: M, the largest number of times that is fine for one bus.\nNext N lines: one integer each, the numbers in the book from the first minute to the last.",
  "output": "One integer, the number of minutes in the longest QUIET SPAN.",
  "constraints": "1 ≤ M ≤ N ≤ 100000\n0 ≤ number in the book ≤ 1000000000",
  "explain": "The book is 3, 0, 0, 5, 3, 0, 7, 5 and M = 1.\nThe first five minutes have bus 3 two times, so bus 3 is a PEST there.\nTake the minutes 2 to 7: 0, 0, 5, 3, 0, 7. Every bus comes once, and the three empty minutes are fine.\nThere are only two SPANS of 7 minutes. The first has bus 3 two times and the second has bus 5 two times. The whole day has both.\nThe answer is 6 minutes.",
  "tests": [
   {
    "input": "8\n1\n3\n0\n0\n5\n3\n0\n7\n5",
    "output": "6"
   },
   {
    "input": "7\n2\n4\n4\n9\n4\n9\n9\n4",
    "output": "4"
   }
  ],
  "approach": [
   "Keep a group with a left end and a right end, and count how often each bus is inside it.",
   "Move the right end one minute forward and count the new number, but skip the counting for 0.",
   "If the new bus now comes more than M times, move the left end forward until it comes M times again.",
   "After each step the group is QUIET and as long as possible for this right end.",
   "Remember the largest length. Both ends only move forward, so the work is small."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    book = data[2:2 + n]\n    count = {}\n    left = best = 0\n    for right, bus in enumerate(book):\n        if bus:\n            c = count.get(bus, 0) + 1\n            while c > m:\n                out = book[left]\n                left += 1\n                if out == bus:\n                    c -= 1\n                elif out:\n                    count[out] -= 1\n            count[bus] = c\n        if right - left + 1 > best:\n            best = right - left + 1\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        int[] book = new int[n];\n        Map<Integer, Integer> count = new HashMap<>();\n        int left = 0, best = 0;\n        for (int right = 0; right < n; right++) {\n            in.nextToken();\n            int bus = (int) in.nval;\n            book[right] = bus;\n            if (bus != 0) {\n                count.merge(bus, 1, Integer::sum);\n                while (count.get(bus) > m) {\n                    int out = book[left++];\n                    if (out != 0) count.merge(out, -1, Integer::sum);\n                }\n            }\n            best = Math.max(best, right - left + 1);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "trays-inside-trays",
  "title": "Trays inside trays",
  "slot": "medium",
  "topic": "Longest increasing subsequence after sorting",
  "reported": {
   "when": "2021–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "A plastic factory at Rajkot makes trays for shops. Each tray has a flat bottom with four corners, and the bottom has a length and a breadth in centimetres. The height of all trays is the same, so nobody writes it down. At the end of the month N trays are left over, and some of them can have exactly the same length and breadth.\n\nBhaskar has to send them to the buyer, and air is expensive. One tray can be put into another tray. We say that a tray P SITS IN a tray Q if the length of P is less than the length of Q, and the breadth of P is less than the breadth of Q. If a side of P is exactly as long as that side of Q, the tray gets stuck, and this is not SITTING. The workers can also turn a tray on the table by a quarter of a circle before they put it in. Then its length and its breadth exchange their names. A tray can be turned or not turned, as they like, and each tray is decided separately. Standing a tray on its side is not possible.\n\nA NEST is a line of one or more different trays in which every tray SITS IN the next tray of the line, after the turning. The trays may be taken from the store in any order, and the order of the list has no meaning. The trays that are not in the NEST go to another buyer by train. The SIZE of a NEST is the number of trays in it. The biggest tray on the outside is counted too.\n\nFind the SIZE of the largest NEST that Bhaskar can make.",
  "plain": "You have N rectangles, and each can be turned by 90 degrees. One rectangle goes into another only if both of its sides are strictly smaller. Find the longest chain of rectangles, each inside the next. SITS IN means that both sides are smaller, a NEST is such a chain, and SIZE is the number of rectangles in it.",
  "note": "Turning matters, so a tray of 8 by 3 is the same as a tray of 3 by 8. Also, trays with one equal side do not fit into each other, even if the other side is smaller.",
  "input": "Line 1: N, the number of trays.\nNext N lines: two integers each, the length and the breadth of a tray.",
  "output": "One integer, the SIZE of the largest NEST.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ length, breadth ≤ 1000000000",
  "explain": "Turn only the tray 8 3, so that it becomes 3 8.\n2 2 SITS IN 3 8. 3 8 SITS IN 4 9. 4 9 SITS IN 5 10. This NEST has 4 trays.\nThe trays 9 5 and 5 10 can never be in the same NEST. Turned or not, neither of them SITS IN the other.\nSo all 5 trays together are not possible, and the answer is 4.\nWithout turning, the largest NEST would have only 3 trays.",
  "tests": [
   {
    "input": "5\n4 9\n8 3\n5 10\n9 5\n2 2",
    "output": "4"
   },
   {
    "input": "3\n6 6\n6 6\n6 6",
    "output": "1"
   }
  ],
  "approach": [
   "Turn every tray so that its short side comes first. If a tray fits in any way, it also fits in this way.",
   "Sort the trays by the short side. For equal short sides, put the larger long side first, so that two such trays can never both be taken.",
   "Now only the long sides matter: choose as many as possible from left to right, each larger than the one before.",
   "Keep a list where place i has the smallest possible last value of a chain with i trays.",
   "For each new value, find by halving the first place that is not smaller, and put the value there. The length of the list is the answer."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    trays = []\n    for i in range(n):\n        a, b = data[2 * i + 1], data[2 * i + 2]\n        trays.append((a, -b) if a < b else (b, -a))\n    trays.sort()\n    last = []\n    for _, b in trays:\n        b = -b\n        at = bisect_left(last, b)\n        if at == len(last):\n            last.append(b)\n        else:\n            last[at] = b\n    print(len(last))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[][] t = new int[n][2];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int a = (int) in.nval;\n            in.nextToken();\n            int b = (int) in.nval;\n            t[i][0] = Math.min(a, b);\n            t[i][1] = Math.max(a, b);\n        }\n        Arrays.sort(t, (p, q) -> p[0] != q[0] ? Integer.compare(p[0], q[0]) : Integer.compare(q[1], p[1]));\n        int[] last = new int[n];\n        int size = 0;\n        for (int[] x : t) {\n            int at = Arrays.binarySearch(last, 0, size, x[1]);\n            if (at < 0) at = -at - 1;\n            last[at] = x[1];\n            if (at == size) size++;\n        }\n        System.out.println(size);\n    }\n}"
  }
 },
 {
  "slug": "busy-areas-of-the-courier",
  "title": "Busy areas of the courier",
  "slot": "medium",
  "topic": "Counting and sorting with a tie rule",
  "reported": {
   "when": "Interview, August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A courier office at Kanpur has a small machine at the front desk. When a parcel is accepted, the clerk types the area number of the parcel, and the machine prints it on a long roll of paper, one number below the other. At night the roll has N lines. The first line is the oldest one. An area number is only a name, so area 900 is not better or bigger than area 12.\n\nThe keys of the machine are worn out. Sometimes one press prints the same number two or more times. The office cannot find out what really happened, so it made a strict rule. A line is called an ECHO if the line directly above it has the same number. Every ECHO is ignored, as if it was not on the roll at all. All the other lines are called TRUE lines. The very first line of the roll is always a TRUE line.\n\nFarida must tell the drivers which areas are busy. The LOAD of an area is the number of TRUE lines that show its number. She compares two areas like this. The area with the higher LOAD is BUSIER. If both have the same LOAD, then the area whose number appears first on the roll, seen from the top, is BUSIER. In this way there is never a doubt between two different areas.\n\nThere are K drivers tonight. The first driver goes to the area that is BUSIER than all others. The second driver goes to the area that is BUSIER than all areas except the first one, and so on. Two drivers never get the same area, and drivers are paid equally.\n\nPrint the area numbers of the K drivers, from the first driver to the last driver, on one line.",
  "plain": "Remove every number that is the same as the number just before it. Then count how often each number is left. Print the K numbers with the highest counts, highest count first. If two counts are equal, the number that appears earlier in the list comes first. An ECHO is a repeated line that is removed, and LOAD is the count of the lines that stay.",
  "note": "Three equal lines in a row count only once, but the same number later in the roll counts again. On equal counts the smaller number does not win, the earlier one does.",
  "input": "Line 1: N, the number of lines on the roll.\nLine 2: K, the number of drivers.\nNext N lines: one integer each, the area numbers from the top of the roll to the bottom.",
  "output": "One line with K integers, separated by single spaces.",
  "constraints": "1 ≤ N ≤ 100000, 1 ≤ K ≤ 20, 1 ≤ area number ≤ 1000000000\nThe roll always has at least K different area numbers.",
  "explain": "The roll is 7, 7, 7, 5, 4, 5, 4, 9 and K = 2.\nThe second and the third 7 are ECHO lines. The TRUE lines are 7, 5, 4, 5, 4, 9.\nThe LOAD of 5 is 2 and the LOAD of 4 is 2. The LOAD of 7 and of 9 is 1.\nThe areas 5 and 4 have the same LOAD, but 5 appears earlier on the roll, so 5 is BUSIER.\nThe answer is 5 4.",
  "tests": [
   {
    "input": "8\n2\n7\n7\n7\n5\n4\n5\n4\n9",
    "output": "5 4"
   },
   {
    "input": "6\n3\n30\n20\n20\n10\n20\n10",
    "output": "20 10 30"
   }
  ],
  "approach": [
   "Go down the roll and skip each number that is equal to the number directly above it.",
   "For the others, add 1 to the count of the number. When a number is seen for the first time, also store its place.",
   "Sort the different numbers by count from high to low, and for equal counts by first place from low to high.",
   "Print the first K numbers."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.buffer.read().split()))\nn, k = data[0], data[1]\nload = {}\nbefore = None\nfor area in data[2:2 + n]:\n    if area != before:\n        load[area] = load.get(area, 0) + 1\n    before = area\n# a dict keeps the order of first appearance and sorting is stable\norder = sorted(load, key=lambda area: -load[area])\nprint(*order[:k])",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        // LinkedHashMap keeps the order of first appearance and the list sort is stable\n        Map<Integer, Integer> load = new LinkedHashMap<>();\n        int before = -1;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int area = (int) in.nval;\n            if (area != before) load.merge(area, 1, Integer::sum);\n            before = area;\n        }\n        List<Integer> order = new ArrayList<>(load.keySet());\n        order.sort((p, q) -> load.get(q) - load.get(p));\n        StringBuilder out = new StringBuilder();\n        for (int i = 0; i < k; i++) {\n            if (i > 0) out.append(' ');\n            out.append(order.get(i));\n        }\n        System.out.println(out);\n    }\n}"
  }
 },
 {
  "slug": "the-express-with-slips",
  "title": "The express with slips",
  "slot": "medium",
  "topic": "Dynamic programming with a heap",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A long road in Kerala has N bus stops. They are numbered 1 to N from the harbour to the hills, and the way from one stop to the next always takes the same time. A special express bus begins at stop 1, and it has to come to stop N. The driver, Naveen, never drives back in the direction of the harbour.\n\nAt every stop there is a box with a printed slip, and the slip shows one number. When the express stands at a stop, only the slip of this stop is valid. The number on the slip says how far the bus may go before it must stop again. If the slip of stop i shows A[i], then the next halt cannot be more than A[i] stops ahead of stop i. An old slip cannot be kept for later.\n\nThe company has one more rule, because an express must not behave like a town bus. Between a halt and the next halt the number of the stop must grow by M or more. This rule has no exception, not even for the last piece of the road. A slip can show a number that is smaller than M. If the express halts at such a stop, it cannot move any more on that day.\n\nOne RIDE is the way from one halt to the next halt, and the stops that the bus passes in between do not count as halts. The bus must halt exactly at stop N, and it cannot pass beyond it. The passengers want to stand up and sit down as few times as possible. The colour of the bus is red.\n\nFind the smallest number of RIDES that brings the express from stop 1 to stop N, or -1 if this cannot be done.",
  "plain": "You stand at position 1 and want to reach position N. From position i you can go forward by any number of positions from M up to A[i]. If A[i] is smaller than M, you are stuck there. Print the fewest moves, or -1. One RIDE is one move.",
  "note": "Going as far as possible each time does not work here. A far stop can have a bad slip. A halt that is nearer than M is also not allowed, even when stop N is close.",
  "input": "Line 1: N, the number of stops.\nLine 2: M, the smallest step of the express.\nNext N lines: one integer each, A[1], A[2], ..., A[N].",
  "output": "One integer, the smallest number of RIDES, or -1.",
  "constraints": "1 ≤ M ≤ N ≤ 100000\n0 ≤ A[i] ≤ 100000\nIf N = 1 the express is already there and needs 0 RIDES.",
  "explain": "There are 7 stops, M = 2, and the slips are 3, 5, 2, 2, 2, 1, 1.\nFrom stop 1 the bus can go 2 or 3 stops ahead, so to stop 3 or to stop 4. Stop 2 is too near.\nStop 4 is farther, but from there only stop 6 is possible, and the slip 1 of stop 6 is smaller than M.\nFrom stop 3 the bus goes to stop 5, and from stop 5 it goes to stop 7.\nThe way 1, 3, 5, 7 has 3 RIDES, and no shorter way exists.",
  "tests": [
   {
    "input": "7\n2\n3\n5\n2\n2\n2\n1\n1",
    "output": "3"
   },
   {
    "input": "4\n3\n2\n9\n9\n9",
    "output": "-1"
   }
  ],
  "approach": [
   "Let D(j) be the fewest RIDES to halt at stop j. D(1) is 0.",
   "The halt before j must be a stop i with i ≤ j - M and i + A[i] ≥ j. We want the smallest D(i) among them.",
   "Go through j from left to right. When j grows by one, exactly one new stop i = j - M becomes far enough behind, so add it to a heap ordered by D.",
   "Look at the best stop in the heap. If its slip does not reach j, it will not reach any later stop, so throw it away and look at the next one.",
   "The first one that reaches j gives D(j) = D(i) + 1. If the heap is empty, stop j cannot be reached."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    a = [0] + data[2:2 + n]\n    rides = [-1] * (n + 1)\n    rides[1] = 0\n    heap = []\n    for j in range(m + 1, n + 1):\n        i = j - m\n        if rides[i] >= 0:\n            heappush(heap, (rides[i], i))\n        while heap and heap[0][1] + a[heap[0][1]] < j:\n            heappop(heap)\n        if heap:\n            rides[j] = heap[0][0] + 1\n    print(rides[n])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        int[] a = new int[n + 1], rides = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        Arrays.fill(rides, -1);\n        rides[1] = 0;\n        PriorityQueue<int[]> heap = new PriorityQueue<>((p, q) -> Integer.compare(p[0], q[0]));\n        for (int j = m + 1; j <= n; j++) {\n            int i = j - m;\n            if (rides[i] >= 0) heap.add(new int[]{rides[i], i + a[i]});\n            while (!heap.isEmpty() && heap.peek()[1] < j) heap.poll();\n            if (!heap.isEmpty()) rides[j] = heap.peek()[0] + 1;\n        }\n        System.out.println(rides[n]);\n    }\n}"
  }
 },
 {
  "slug": "number-plates-in-the-mirror",
  "title": "Number plates in the mirror",
  "slot": "medium",
  "topic": "Building palindromes from half of the digits",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A transport company in Indore has T vehicles, and every vehicle has a number painted on its back door. The owner has read a book about luck. Now he wants to paint new numbers on all doors, and he gives the work to Chitra. He tells her his own rules, and he does not like questions.\n\nA whole number is called a MIRROR if its digits are the same when they are read from left to right and from right to left. The number is written in the normal way, without extra zeros at the beginning. So 7, 44 and 3003 are MIRRORS, but 10 is not a MIRROR, and nobody may write it as 010. The number 0 is also a MIRROR. Numbers below zero cannot be painted on a door.\n\nFor each vehicle Chitra looks at the old number. The new number must be a MIRROR, and it must not be equal to the old number, even if the old number is already a MIRROR. The STEP of a new number is how far it is from the old number, up or down. The owner wants the new number with the smallest STEP. If there are two such numbers, he wants the smaller one of them. The new number can have fewer digits or more digits than the old one.\n\nEvery vehicle is handled separately. Two vehicles can have the same old number, and also two vehicles can get the same new number. The police have already agreed to this. The painter asks for one check number, the TOTAL, so that no paper is lost. The TOTAL is the sum of the new numbers of all T vehicles.\n\nFind the TOTAL.",
  "plain": "For each given number find the nearest palindrome that is not the number itself. If two are equally near, take the smaller one. Add up all these palindromes and print the sum. A MIRROR is a palindrome, and the STEP is the distance to the old number.",
  "note": "A number that is already a MIRROR must still be changed. Numbers like 10, 99, 101 and 1000 need care, because the nearest MIRROR can have another number of digits.",
  "input": "Line 1: T, the number of vehicles.\nNext T lines: one integer each, the old number of a vehicle.",
  "output": "One integer, the TOTAL.",
  "constraints": "1 ≤ T ≤ 20000\n1 ≤ old number ≤ 1000000000000",
  "explain": "For 123 the nearest MIRROR is 121, with STEP 2. The next one above is 131, which is farther.\nFor 88 the number itself is not allowed. 77 and 99 both have STEP 11, so the smaller one, 77, is taken.\nFor 10 the numbers 9 and 11 both have STEP 1, so 9 is taken.\nThe TOTAL is 121 + 77 + 9 = 207.",
  "tests": [
   {
    "input": "3\n123\n88\n10",
    "output": "207"
   },
   {
    "input": "2\n99\n1",
    "output": "101"
   }
  ],
  "approach": [
   "The nearest MIRROR nearly always has the same first half as the old number.",
   "So take the first half (with the middle digit) and make three numbers: from the half minus 1, the half itself, and the half plus 1. Write the half backwards behind itself.",
   "Add two special numbers for a change of length: with D digits these are 10^(D-1) - 1, like 99, and 10^D + 1, like 1001.",
   "From these five numbers remove the old number, and take the one with the smallest distance, the smaller one if equal.",
   "Add the results of all vehicles."
  ],
  "complexity": "O(T × number of digits) time, O(T) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    total = 0\n    for s in data[1:int(data[0]) + 1]:\n        old = int(s)\n        d = len(s)\n        half = int(s[:(d + 1) // 2])\n        options = [10 ** (d - 1) - 1, 10 ** d + 1]\n        for h in (half - 1, half, half + 1):\n            t = str(h)\n            options.append(int(t + (t[-2::-1] if d % 2 and len(t) > 1 else '' if d % 2 else t[::-1])))\n        best = None\n        for x in options:\n            if x == old:\n                continue\n            key = (abs(x - old), x)\n            if best is None or key < best:\n                best = key\n        total += best[1]\n    print(total)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int t = Integer.parseInt(in.readLine().trim());\n        long total = 0;\n        while (t-- > 0) {\n            long old = Long.parseLong(in.readLine().trim());\n            String s = Long.toString(old);\n            int d = s.length();\n            long half = Long.parseLong(s.substring(0, (d + 1) / 2));\n            long power = 1;\n            for (int i = 1; i < d; i++) power *= 10;\n            long[] options = {power - 1, power * 10 + 1, make(half - 1, d), make(half, d), make(half + 1, d)};\n            long best = -1;\n            for (long x : options) {\n                if (x == old) continue;\n                long a = Math.abs(x - old), b = Math.abs(best - old);\n                if (best < 0 || a < b || (a == b && x < best)) best = x;\n            }\n            total += best;\n        }\n        System.out.println(total);\n    }\n\n    static long make(long h, int d) {\n        long x = h, rest = d % 2 == 1 ? h / 10 : h;\n        if (h == 0 && d % 2 == 0) return 0;\n        while (rest > 0) {\n            x = x * 10 + rest % 10;\n            rest /= 10;\n        }\n        return x;\n    }\n}"
  }
 },
 {
  "slug": "a-shaft-of-wheels",
  "title": "A shaft of wheels",
  "slot": "medium",
  "topic": "Dynamic programming over neighbours",
  "reported": {
   "when": "2025",
   "source": "Title from a community list on GitHub",
   "url": "https://github.com/bhasidhshaik/Infosys-SP-DSE-resources"
  },
  "statement": "A workshop in Ludhiana builds machines for bakeries. The heart of such a machine is a long steel shaft with exactly L places for wheels, from the left end to the right end. On every place one wheel must sit, and no place can stay empty. The shaft always lies with its painted end on the left, so left and right can never be mixed up.\n\nThe store has wheels of N different sizes, and the size of a wheel is a whole number. There are more than enough wheels of every size, so the same size can be used on many places of the shaft, also on places next to each other. Wheels of the same size cannot be told apart. It is not necessary to use every size.\n\nArvind knows that two wheels next to each other rub, and that some of them make a terrible noise. A size x CARRIES a size y if y can be divided by x without any remainder. So every size CARRIES itself. Two neighbouring wheels are FRIENDS if one of them CARRIES the other one. It does not matter if the left wheel CARRIES the right one or the right wheel CARRIES the left one.\n\nA shaft is called SILENT if all pairs of neighbouring wheels on it are FRIENDS. A shaft with only one wheel is always SILENT. Wheels that are not neighbours do not touch, so nobody asks about them. Two shafts are different if there is at least one place where they have wheels of different sizes.\n\nFind the number of different SILENT shafts. This can be a very large number, so print its remainder when it is divided by 1000000007.",
  "plain": "You have N different numbers. Count the lists of length L made from these numbers, where numbers can repeat, so that for every two neighbours in the list one of them divides the other. Print the count modulo 1000000007. CARRIES means divides, FRIENDS means that one divides the other, and SILENT means that all neighbours are FRIENDS.",
  "note": "Only neighbours must be FRIENDS. In 2, 6, 3 the numbers 2 and 3 do not divide each other, but the shaft is still SILENT. Also, 2, 6 and 6, 2 are different shafts.",
  "input": "Line 1: L, the number of places on the shaft.\nLine 2: N, the number of sizes in the store.\nNext N lines: one integer each, a size. All sizes are different.",
  "output": "One integer, the number of SILENT shafts modulo 1000000007.",
  "constraints": "1 ≤ L ≤ 200, 1 ≤ N ≤ 1000\n1 ≤ size ≤ 100000",
  "explain": "L = 3 and the sizes are 2, 3 and 6.\nThe FRIENDS of 2 are 2 and 6. The FRIENDS of 3 are 3 and 6. The FRIENDS of 6 are 2, 3 and 6.\nLook at the wheel in the middle. Its left and right neighbour can be any of its FRIENDS.\nWith 2 in the middle there are 2 × 2 = 4 shafts, with 3 also 4, and with 6 there are 3 × 3 = 9.\nTogether this is 4 + 4 + 9 = 17.",
  "tests": [
   {
    "input": "3\n3\n2\n3\n6",
    "output": "17"
   },
   {
    "input": "2\n4\n5\n1\n7\n10",
    "output": "12"
   }
  ],
  "approach": [
   "Which wheel can come next depends only on the last wheel, not on the wheels before it.",
   "First make a list of FRIENDS for every size by checking all pairs.",
   "Let W(x) be the number of SILENT rows that end with the size x. For rows with one wheel, W(x) is 1.",
   "To make the rows one wheel longer, the new W(x) is the sum of the old W(y) for all FRIENDS y of x.",
   "Do this L - 1 times, keep the remainder each time, and add up all W(x) at the end."
  ],
  "complexity": "O(N² + L × F) time, where F is the number of FRIEND pairs, O(N + F) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    mod = 1000000007\n    length, n = data[0], data[1]\n    sizes = sorted(data[2:2 + n])\n    friends = [[i] for i in range(n)]\n    for i in range(n):\n        x = sizes[i]\n        for j in range(i + 1, n):\n            if sizes[j] % x == 0:\n                friends[i].append(j)\n                friends[j].append(i)\n    ways = [1] * n\n    for _ in range(length - 1):\n        get = ways.__getitem__\n        ways = [sum(map(get, f)) % mod for f in friends]\n    print(sum(ways) % mod)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int length = in.nextInt(), n = in.nextInt();\n        int[] s = new int[n];\n        for (int i = 0; i < n; i++) s[i] = in.nextInt();\n        int[][] friends = new int[n][];\n        for (int i = 0; i < n; i++) {\n            int[] f = new int[n];\n            int c = 0;\n            for (int j = 0; j < n; j++) if (s[i] % s[j] == 0 || s[j] % s[i] == 0) f[c++] = j;\n            friends[i] = Arrays.copyOf(f, c);\n        }\n        long mod = 1000000007L;\n        long[] ways = new long[n];\n        Arrays.fill(ways, 1);\n        for (int step = 1; step < length; step++) {\n            long[] now = new long[n];\n            for (int i = 0; i < n; i++) {\n                long sum = 0;\n                for (int j : friends[i]) sum += ways[j];\n                now[i] = sum % mod;\n            }\n            ways = now;\n        }\n        long total = 0;\n        for (long w : ways) total += w;\n        System.out.println(total % mod);\n    }\n}"
  }
 },
 {
  "slug": "rice-bags-of-the-mess",
  "title": "Rice bags of the mess",
  "slot": "medium",
  "topic": "Prefix sums and remainders",
  "statement": "The kitchen of a big hostel at Vellore has a store room for rice. Padma keeps a diary for this room. For each of N days she writes one number, the CHANGE of that day. If more bags came in than were cooked, the CHANGE is above zero. If more bags were cooked than came in, it is below zero. It is 0 when both are equal.\n\nThe cook is paid for PERIODS. A PERIOD is a part of the diary that begins on some day and ends on the same day or on a later day, and it takes all the days in between. If a PERIOD has fewer than M days, the office does not look at it. So the office looks only at a PERIOD that has M days or more.\n\nThe SUM of a PERIOD is what you get when all its CHANGES are added, with their signs. The office packs bags on boards, and K bags fit on one board. A PERIOD that the office looks at is called NEAT if its SUM can be divided by K with nothing left over. A SUM can be negative, and then the sign is not important for this. For example, with K = 3 the SUM -6 is fine and the SUM -4 is not. A SUM of 0 can be divided by every K.\n\nTwo PERIODS are different if their first days are different or their last days are different. They can cover some of the same days, and both are counted. The price of rice went up in the middle of the diary, but the cook gets one coin for each NEAT PERIOD, on cheap days and on costly days.\n\nFind how many coins the cook gets.",
  "plain": "Count the groups of neighbouring numbers that have at least M numbers and a sum that is divisible by K. The numbers can be negative, and a sum of 0 counts as divisible. A PERIOD is such a group of days, and NEAT means that it is long enough and its sum is divisible by K.",
  "note": "Many programming languages give a negative remainder for a negative sum, and then equal remainders look different. Short groups must also be left out, even if their sum is fine.",
  "input": "Line 1: N, the number of days.\nLine 2: M, the smallest number of days.\nLine 3: K, the number of bags on one board.\nNext N lines: one integer each, the CHANGE of a day.",
  "output": "One integer, the number of NEAT PERIODS.",
  "constraints": "1 ≤ M ≤ N ≤ 100000, 1 ≤ K ≤ 1000000000\n-1000000000 ≤ CHANGE ≤ 1000000000",
  "explain": "The CHANGES are 3, -1, 4, -3, 0, with M = 2 and K = 3.\nBeginning on day 1: the SUMS up to the days 3, 4 and 5 are 6, 3 and 3. These are 3 NEAT PERIODS.\nBeginning on day 2: the SUMS up to the days 3, 4 and 5 are 3, 0 and 0. These are 3 more.\nBeginning on day 4: the days 4 and 5 give -3. This is 1 more.\nThe single days with 3, -3 and 0 are too short. The answer is 7.",
  "tests": [
   {
    "input": "5\n2\n3\n3\n-1\n4\n-3\n0",
    "output": "7"
   },
   {
    "input": "4\n1\n5\n1\n2\n3\n1",
    "output": "1"
   }
  ],
  "approach": [
   "Let P(i) be the sum of the first i numbers, and P(0) = 0. A group from day i + 1 to day j has the sum P(j) - P(i).",
   "This is divisible by K exactly when P(i) and P(j) have the same remainder.",
   "Go through j from left to right. Before using j, put the remainder of P(j - M) into a table of counts. So the table has only starts that are far enough away.",
   "Add the count of the remainder of P(j) to the answer.",
   "Make every remainder a number from 0 to K - 1."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k = data[:3]\n    left = [0]\n    now = 0\n    for v in data[3:3 + n]:\n        now = (now + v) % k\n        left.append(now)\n    count = {}\n    coins = 0\n    for j in range(m, n + 1):\n        x = left[j - m]\n        count[x] = count.get(x, 0) + 1\n        coins += count.get(left[j], 0)\n    print(coins)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        in.nextToken();\n        long k = (long) in.nval;\n        long[] left = new long[n + 1];\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            left[i] = Math.floorMod(left[i - 1] + (long) in.nval, k);\n        }\n        Map<Long, Integer> count = new HashMap<>();\n        long coins = 0;\n        for (int j = m; j <= n; j++) {\n            count.merge(left[j - m], 1, Integer::sum);\n            coins += count.getOrDefault(left[j], 0);\n        }\n        System.out.println(coins);\n    }\n}"
  }
 },
 {
  "slug": "water-over-the-paddy",
  "title": "Water over the paddy",
  "slot": "medium",
  "topic": "Breadth first search from many starts",
  "statement": "Yamuna has a paddy field near Mandya. Her map of it is a table with R rows and C columns of square plots. Each plot has one letter on the map. W is a plot that has WATER already. D is a dry plot. T is a dry plot with a big tree in it. X is a rock. The pump house and the road are not on the map.\n\nTwo plots TOUCH if they have a common side. Plots that meet only at a corner do not TOUCH. At minute 0 she opens all the small gates, and from then on the water moves by itself. In every minute it goes on by one plot in this way. A plot without water gets water in a minute if it TOUCHED at least one GIVER at the end of the previous minute.\n\nA GIVER is a plot with water that has no tree in it. The roots of a tree drink so much that a tree plot can get water like any dry plot, but it never gives water to another plot, also not later. A plot that has water once has it for ever. A rock never gets water, and so it can never become a GIVER.\n\nThe field is called DONE when there is no plot on the map any more that is dry, with a tree or without a tree. The rocks do not count, because rice does not grow on them. If nothing is dry at minute 0, the field is DONE at minute 0. The birds come later.\n\nFind the minute at which the field becomes DONE, or -1 if it never becomes DONE.",
  "plain": "Water starts in all W cells and spreads each minute to the neighbours above, below, left and right. It cannot enter X. It can enter T, but it does not go on from T. Print the number of minutes until every D and every T has water, or -1 if some of them never get it. A GIVER is a wet cell that is not a tree.",
  "note": "Water stops at a tree plot, but the tree plot itself must also get water. If you let water pass through T, the time is too small.",
  "input": "Line 1: two integers R and C.\nNext R lines: C letters each, without spaces. Every letter is W, D, T or X.",
  "output": "One integer, the minute at which the field is DONE, or -1.",
  "constraints": "1 ≤ R, C ≤ 500",
  "explain": "The map is WDDD, XTXD, DDDD. In row 1 the water goes from the W to the right, and the plots get it in the minutes 1, 2 and 3.\nThe tree in row 2 gets water in minute 2, but it gives nothing to row 3.\nSo the water goes down on the right side. Row 2 gets it in minute 4, and row 3 from right to left in the minutes 5, 6, 7 and 8.\nThe field is DONE at minute 8.",
  "tests": [
   {
    "input": "3 4\nWDDD\nXTXD\nDDDD",
    "output": "8"
   },
   {
    "input": "2 3\nWTD\nXXX",
    "output": "-1"
   }
  ],
  "approach": [
   "Put all W plots into a list. They have the minute 0.",
   "Take the plots from the list in order. For each one look at its 4 neighbours.",
   "A neighbour that is D or T and has no water yet gets the minute of this plot plus 1.",
   "If it is D, put it at the end of the list. If it is T, do not put it there, because it gives nothing.",
   "Count the plots that get water. If some D or T is left over, print -1. If not, print the last minute that was given."
  ],
  "complexity": "O(R × C) time and space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols = int(data[0]), int(data[1])\n    wide = cols + 1\n    field = list('X' * wide + 'X'.join(data[2:2 + rows]) + 'X' * (wide + 1))\n    dry = field.count('D') + field.count('T')\n    now = [i for i, ch in enumerate(field) if ch == 'W']\n    minute = 0\n    while now and dry:\n        nxt = []\n        got = 0\n        for p in now:\n            for q in (p - 1, p + 1, p - wide, p + wide):\n                ch = field[q]\n                if ch == 'D':\n                    field[q] = 'W'\n                    got += 1\n                    nxt.append(q)\n                elif ch == 'T':\n                    field[q] = 'X'\n                    got += 1\n        if got == 0:\n            break\n        dry -= got\n        minute += 1\n        now = nxt\n    print(-1 if dry else minute)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        StringTokenizer st = new StringTokenizer(in.readLine());\n        int rows = Integer.parseInt(st.nextToken()), cols = Integer.parseInt(st.nextToken());\n        char[][] f = new char[rows][];\n        int[] list = new int[rows * cols];\n        int[][] time = new int[rows][cols];\n        int head = 0, tail = 0, dry = 0, last = 0;\n        for (int i = 0; i < rows; i++) {\n            f[i] = in.readLine().trim().toCharArray();\n            for (int j = 0; j < cols; j++) {\n                if (f[i][j] == 'W') list[tail++] = i * cols + j;\n                else if (f[i][j] != 'X') dry++;\n            }\n        }\n        int[] dx = {0, 0, 1, -1}, dy = {1, -1, 0, 0};\n        while (head < tail) {\n            int p = list[head++], x = p / cols, y = p % cols;\n            for (int d = 0; d < 4; d++) {\n                int a = x + dx[d], b = y + dy[d];\n                if (a < 0 || b < 0 || a >= rows || b >= cols) continue;\n                if (f[a][b] != 'D' && f[a][b] != 'T') continue;\n                time[a][b] = time[x][y] + 1;\n                last = time[a][b];\n                dry--;\n                if (f[a][b] == 'D') list[tail++] = a * cols + b;\n                f[a][b] = 'X';\n            }\n        }\n        System.out.println(dry > 0 ? -1 : last);\n    }\n}"
  }
 },
 {
  "slug": "bundles-around-the-table",
  "title": "Bundles around the table",
  "slot": "medium",
  "topic": "Monotonic stack on a circle",
  "statement": "In a tax office at Patna there is a very large round table. N clerks sit around it, and their chairs are numbered 1 to N in the direction in which a clock runs. So after chair 1 comes chair 2, and after chair N comes chair 1 again. In front of every clerk there is a bundle of files, and the weight of each bundle in kilograms is known. Different clerks can have bundles of the same weight.\n\nThe officer Gopinath wants to test the health of the clerks. They are tested one by one, so only one clerk walks at a time. The clerk who is tested takes his own bundle and walks around the table, always in the direction of the clock. At each chair that he comes to, he compares his bundle with the bundle on the table there. If the bundle on the table is heavier than his own, his walk is over. If it is lighter or if it has the same weight, he goes on to the next chair. If he finds no heavier bundle on the whole way, his walk is over when he comes back to his own chair. In this case he has walked exactly N PACES, also when N is 1.\n\nAfter the walk he brings his bundle back to his own place, and only then the next clerk begins. This way back is not a part of the test, and nobody measures it. So every clerk finds the table exactly as it was in the beginning.\n\nTo go from one chair to the next one is one PACE. The LABOUR of a clerk is the number of PACES of his walk multiplied by the weight of the bundle that he carries. The tea is free on this day.\n\nFind the LABOUR of all N clerks added together.",
  "plain": "Numbers stand in a circle. For each number go forward until you meet a strictly larger number, and count the steps. If there is no larger number, the count is N, the full circle. Multiply the count by the number itself and add everything up. A PACE is one step, and the LABOUR is steps times weight.",
  "note": "An equal bundle does not stop the clerk. The clerk with the heaviest bundle walks the full circle of N PACES, not 0. After chair N the walk goes on at chair 1.",
  "input": "Line 1: N, the number of clerks.\nNext N lines: one integer each, the weight of the bundle at chair 1, 2, ..., N.",
  "output": "One integer, the total LABOUR.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ weight ≤ 1000000",
  "explain": "The bundles are 8, 3, 5, 8, 4.\nNothing is heavier than 8, so the clerks on chair 1 and chair 4 both walk 5 PACES: 5 × 8 = 40 each.\nFrom 3 the next bundle 5 is heavier: 1 × 3 = 3. From 5 the next bundle 8 is heavier: 1 × 5 = 5.\nFrom 4 on chair 5 the next chair is chair 1 with 8: 1 × 4 = 4.\nThe total is 40 + 3 + 5 + 40 + 4 = 92.",
  "tests": [
   {
    "input": "5\n8\n3\n5\n8\n4",
    "output": "92"
   },
   {
    "input": "3\n6\n6\n6",
    "output": "54"
   }
  ],
  "approach": [
   "Write the circle two times behind each other. Then a walk past chair N is only a walk to the right.",
   "Go from left to right and keep a list of the clerks who have not found a heavier bundle yet. Their weights never go up along this list.",
   "When a new bundle comes, it stops all clerks at the end of the list whose bundle is lighter. Their number of PACES is the difference of the places.",
   "Only the clerks of the first copy are put into the list, but the second copy can also stop them.",
   "Whoever is still in the list at the end walks N PACES."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    a = data[1:1 + n]\n    waiting = []\n    total = 0\n    for i, w in enumerate(a + a):\n        while waiting and a[waiting[-1]] < w:\n            j = waiting.pop()\n            total += (i - j) * a[j]\n        if i < n:\n            waiting.append(i)\n    for j in waiting:\n        total += n * a[j]\n    print(total)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n        }\n        int[] waiting = new int[n];\n        int top = 0;\n        long total = 0;\n        for (int i = 0; i < 2 * n; i++) {\n            long w = a[i % n];\n            while (top > 0 && a[waiting[top - 1]] < w) {\n                int j = waiting[--top];\n                total += (i - j) * a[j];\n            }\n            if (i < n) waiting[top++] = i;\n        }\n        while (top > 0) total += n * a[waiting[--top]];\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "a-full-kit-from-the-belt",
  "title": "A full kit from the belt",
  "slot": "medium",
  "topic": "Sliding window with needs",
  "statement": "A factory at Pune packs repair kits for bicycles. The parts hang on a belt, and the belt has N hooks in one line. There are K kinds of parts, and the kinds are numbered 1 to K. On each hook hangs one part, and the paper of the belt shows its kind. Some hooks have lost their part on the way, and for such a hook the paper shows 0.\n\nThe kit has a RECIPE. The RECIPE says for every kind how many parts of this kind the kit needs, and it needs at least one part of each kind. A kit with too many parts is not a problem, because the customer can keep them. A kit with too few parts of even one kind comes back to the factory.\n\nRevathi does not pick parts one by one. She has a long tray, and she holds it under some hooks that are next to each other. Then she shakes the belt, and all the parts above the tray fall into it. She cannot leave out a hook in the middle, and she can do this only one time for the kit. We say that a tray is GOOD if, after the shaking, the parts in it are enough for the RECIPE. The WIDTH of a tray is the number of hooks above it, and the empty hooks are hooks too.\n\nA wide tray is heavy, and the room is narrow. So she asks the carpenter for a GOOD tray, but he must not make it wider than necessary. She can hold the tray at any place of the belt, and she knows the paper before she orders. The wood is from an old door.\n\nFind the smallest WIDTH of a GOOD tray, or -1 if no tray is GOOD.",
  "plain": "You have a row of N numbers from 0 to K and a needed count for each of the kinds 1 to K. Find the shortest group of neighbours that has at least the needed count of every kind. Print its length, or -1. The RECIPE is the list of needed counts, and GOOD means that all needs are met.",
  "note": "It is not enough to have each kind once. You need the count of the RECIPE for each kind. Empty hooks help nobody, but they still make the tray wider.",
  "input": "Line 1: N, the number of hooks.\nLine 2: K, the number of kinds.\nNext K lines: one integer each, the needed parts of kind 1, 2, ..., K.\nNext N lines: one integer each, the kind on each hook in the order of the belt, or 0.",
  "output": "One integer, the smallest WIDTH, or -1.",
  "constraints": "1 ≤ N, K ≤ 100000\n1 ≤ needed parts ≤ 100000",
  "explain": "The RECIPE needs 2 parts of kind 1 and 1 part of kind 2. The belt is 1, 2, 0, 1, 2, 1, 1.\nThe hooks 1 to 4 have the parts 1, 2, 1. This is GOOD with WIDTH 4, because the empty hook counts too.\nThe hooks 4 to 6 have the parts 1, 2, 1. This is GOOD with WIDTH 3.\nA tray with WIDTH 2 has at most 2 parts, but the kit needs 3 parts.\nThe answer is 3.",
  "tests": [
   {
    "input": "7\n2\n2\n1\n1\n2\n0\n1\n2\n1\n1",
    "output": "3"
   },
   {
    "input": "4\n2\n1\n2\n2\n0\n1\n0",
    "output": "-1"
   }
  ],
  "approach": [
   "Count how many parts are still missing in total. At the beginning this is the sum of the RECIPE.",
   "Move the right end of the tray one hook forward each time. If the kind of the new part is still needed, one part less is missing.",
   "When nothing is missing, the tray is GOOD. Now move the left end forward as long as it stays GOOD, and remember the smallest WIDTH.",
   "If a part that leaves on the left is needed, one part is missing again, and the right end must go on.",
   "If the tray was never GOOD, print -1."
  ],
  "complexity": "O(N + K) time, O(N + K) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    need = [0] + data[2:2 + k]\n    belt = data[2 + k:2 + k + n]\n    missing = sum(need)\n    left = 0\n    best = n + 1\n    for right, kind in enumerate(belt):\n        if kind:\n            if need[kind] > 0:\n                missing -= 1\n            need[kind] -= 1\n        while missing == 0:\n            if right - left + 1 < best:\n                best = right - left + 1\n            out = belt[left]\n            left += 1\n            if out:\n                need[out] += 1\n                if need[out] > 0:\n                    missing += 1\n    print(best if best <= n else -1)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        int[] need = new int[k + 1], belt = new int[n];\n        long missing = 0;\n        for (int i = 1; i <= k; i++) {\n            in.nextToken();\n            need[i] = (int) in.nval;\n            missing += need[i];\n        }\n        int left = 0, best = n + 1;\n        for (int right = 0; right < n; right++) {\n            in.nextToken();\n            int kind = belt[right] = (int) in.nval;\n            if (kind > 0 && need[kind]-- > 0) missing--;\n            while (missing == 0) {\n                best = Math.min(best, right - left + 1);\n                int out = belt[left++];\n                if (out > 0 && ++need[out] > 0) missing++;\n            }\n        }\n        System.out.println(best <= n ? best : -1);\n    }\n}"
  }
 },
 {
  "slug": "repairs-before-the-date",
  "title": "Repairs before the date",
  "slot": "medium",
  "topic": "Greedy with a heap",
  "statement": "Manoj has a small repair shop for water pumps at Hubballi. On one evening N pumps are standing in his shop, and nothing will be added later. The days are numbered, and tomorrow is day 1. For every pump the farmer has written two numbers on a card, a DATE and a REWARD. A DATE is the number of a day.\n\nManoj works alone. The repair of one pump takes one full day, from the morning to the night, for every pump. He cannot work on two pumps on the same day, and he cannot do half of a repair on one day and the other half on another day. If the repair of a pump is done on the day of its DATE or on any day before it, the farmer pays the REWARD in full. If this does not happen, the farmer takes the pump away and pays nothing. There is no fine for that, so Manoj can send a pump home without touching it.\n\nThe electricity office has sent him a letter. On H days there will be no power in his street, and on such a CLOSED day he can do nothing in the shop. The letter has the numbers of all the CLOSED days. The DATE of a pump can also be a CLOSED day, and then the repair must be done before that day. The letter has a blue stamp.\n\nA CHOICE of pumps is called REAL if Manoj can find a working day for each pump of the CHOICE, so that every one of these farmers pays. The INCOME of a CHOICE is the sum of the REWARDS of its pumps.\n\nFind the largest INCOME of a REAL CHOICE.",
  "plain": "You have N jobs. Each one takes one full day and must be done on or before its last day. Only one job fits into a day, and on some given days no work is possible. Choose the jobs that bring the most money in total. DATE is the last day of a job, a CLOSED day is a day without work, and INCOME is the money of the chosen jobs.",
  "note": "A CLOSED day takes away a place for all pumps with this DATE or a later one. Doing only the pump with the earliest DATE first, without looking at the REWARDS, is also wrong.",
  "input": "Line 1: N, the number of pumps.\nLine 2: H, the number of CLOSED days.\nNext H lines: one integer each, a CLOSED day. All of them are different, and they can be in any order.\nNext N lines: two integers each, the DATE and the REWARD of a pump.",
  "output": "One integer, the largest INCOME.",
  "constraints": "1 ≤ N ≤ 100000, 0 ≤ H ≤ 100000\n1 ≤ DATE, CLOSED day ≤ 1000000000, 1 ≤ REWARD ≤ 1000000000",
  "explain": "Day 2 is CLOSED. The pumps are (DATE 2, REWARD 40), (3, 50), (3, 30) and (1, 20).\nAll DATES are 3 or less, so the only useful working days are day 1 and day 3. At most 2 pumps can be repaired.\nRepair the pump with 40 on day 1 and the pump with 50 on day 3.\nThe INCOME is 40 + 50 = 90.",
  "tests": [
   {
    "input": "4\n1\n2\n2 40\n3 50\n3 30\n1 20",
    "output": "90"
   },
   {
    "input": "3\n2\n2\n1\n2 100\n1 70\n2 5",
    "output": "0"
   }
  ],
  "approach": [
   "Sort the pumps by DATE, and look at them from the earliest DATE to the latest.",
   "For a DATE d, the number of possible repairs up to this day is d minus the number of CLOSED days up to d.",
   "Put the REWARD of each pump into a heap of chosen pumps, where the smallest REWARD is on top.",
   "If now more pumps are chosen than there are working days up to this DATE, throw out the smallest REWARD.",
   "At the end, add up all REWARDS that are still in the heap."
  ],
  "complexity": "O(N log N + H log H) time, O(N + H) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_right\nfrom heapq import heappush, heappop\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, h = data[0], data[1]\n    closed = sorted(data[2:2 + h])\n    rest = data[2 + h:2 + h + 2 * n]\n    pumps = sorted(zip(rest[::2], rest[1::2]))\n    chosen = []\n    for date, reward in pumps:\n        heappush(chosen, reward)\n        if len(chosen) > date - bisect_right(closed, date):\n            heappop(chosen)\n    print(sum(chosen))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int h = (int) in.nval;\n        Integer[] closed = new Integer[h];\n        for (int i = 0; i < h; i++) {\n            in.nextToken();\n            closed[i] = (int) in.nval;\n        }\n        Arrays.sort(closed);\n        int[][] pumps = new int[n][2];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            pumps[i][0] = (int) in.nval;\n            in.nextToken();\n            pumps[i][1] = (int) in.nval;\n        }\n        Arrays.sort(pumps, (p, q) -> Integer.compare(p[0], q[0]));\n        PriorityQueue<Integer> chosen = new PriorityQueue<>();\n        long income = 0;\n        int past = 0;\n        for (int[] p : pumps) {\n            while (past < h && closed[past] <= p[0]) past++;\n            chosen.add(p[1]);\n            income += p[1];\n            if (chosen.size() > p[0] - past) income -= chosen.poll();\n        }\n        System.out.println(income);\n    }\n}"
  }
 },
 {
  "slug": "one-fan-for-the-wet-walls",
  "title": "One fan for the wet walls",
  "slot": "medium",
  "topic": "Binary search on the time",
  "asked": [
   {
    "when": "17 February 2023",
    "role": "Power Programmer online test",
    "what": "N painted walls dry by themselves, and one machine makes one wall dry faster. Find the shortest time",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/3196203/"
   }
  ],
  "statement": "A new school in Raipur was painted yesterday, and N walls are still wet. For each wall the painter, Dilip, knows its WETNESS, a whole number. A wall is dry when its WETNESS is 0. In every minute the WETNESS of each wall goes down by 1 by itself, because all windows are open.\n\nDilip also has ONE strong fan. At the beginning of a minute he puts it in front of one wall, and it stays there for the whole minute. In this minute the WETNESS of this wall goes down by K MORE, so by 1 + K together. After the minute he can carry the fan to another wall, or leave it where it is. Carrying it takes no time. A WETNESS never goes below 0, so a part of the wind can be wasted.\n\nThe fan cannot dry two walls in the same minute, and it always works for full minutes. The walls are white, and the doors will be green. The furniture can come only when ALL walls are dry.\n\nFind the smallest number of minutes after which all walls can be dry.",
  "plain": "N numbers all go down by 1 per minute. In each minute you can choose one number that goes down by K more. Find the fewest minutes until no number is above 0.",
  "note": "In the same minute the wall with the fan also dries by itself. So it loses 1 + K, not K.",
  "input": "Line 1: N, the number of walls.\nLine 2: K, the WETNESS that the fan takes away in one minute.\nNext N lines: one integer each, the WETNESS of a wall.",
  "output": "One integer, the smallest number of minutes.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ K ≤ 1000000000\n1 ≤ WETNESS ≤ 1000000000",
  "explain": "Try 4 minutes. By themselves the walls lose 4, so the walls with 3 and 4 are dry without the fan.\nThe wall with 9 has 5 left. The fan takes 2 per minute, so it needs 3 minutes there.\nThe wall with 6 has 2 left and needs the fan for 1 minute.\nTogether these are 4 minutes of the fan, and there are 4 minutes. With 3 minutes it is not possible, so the answer is 4.",
  "tests": [
   {
    "input": "4\n2\n3\n9\n6\n4",
    "output": "4"
   },
   {
    "input": "2\n5\n1\n1",
    "output": "1"
   }
  ],
  "approach": [
   "If T minutes are enough, every longer time is enough too. So search for the smallest T with binary search.",
   "To test T, look at each wall. By itself it loses T. What is left must be dried by the fan.",
   "For a rest of x the fan is needed for x / K minutes, rounded up.",
   "T is enough if all these minutes together are at most T, because the fan works for one wall per minute."
  ],
  "complexity": "O(N log W) time for the largest WETNESS W, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nk = data[1]\nwalls = data[2:]\nlow, high = 1, max(walls)\nwhile low < high:\n    t = (low + high) // 2\n    need = sum((w - t + k - 1) // k for w in walls if w > t)\n    if need <= t:\n        high = t\n    else:\n        low = t + 1\nprint(low)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long k = next();\n        long[] walls = new long[n];\n        long low = 1, high = 1;\n        for (int i = 0; i < n; i++) {\n            walls[i] = next();\n            high = Math.max(high, walls[i]);\n        }\n        while (low < high) {\n            long t = (low + high) / 2, need = 0;\n            for (long w : walls) if (w > t) need += (w - t + k - 1) / k;\n            if (need <= t) high = t;\n            else low = t + 1;\n        }\n        System.out.println(low);\n    }\n}"
  }
 },
 {
  "slug": "bundles-of-three-cards",
  "title": "Bundles of three cards",
  "slot": "medium",
  "topic": "Dynamic programming over the values",
  "asked": [
   {
    "when": "7 May 2021",
    "role": "InfyTQ Advantage round",
    "what": "Make as many triplets as possible. A triplet has three equal or three consecutive numbers",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1195692/"
   },
   {
    "when": "May 2021",
    "role": "HackWithInfy 2021 online test",
    "what": "The same triplet question, given to another group of candidates",
    "source": "Codeforces blog",
    "url": "https://codeforces.com/blog/entry/90569"
   }
  ],
  "statement": "In a tea shop in Kolkata some old friends play a card game of their own. The cards have only numbers, and the largest number on a card is M. In the middle of the table lie N open cards. Some numbers can be there many times, and some can be missing.\n\nBimal takes cards from the table and makes BUNDLES. A BUNDLE always has exactly three cards. There are only two kinds. In a SAME BUNDLE all three cards have the same number, for example 4, 4, 4. In a RUN BUNDLE the three numbers follow each other, for example 4, 5, 6. The order in which the cards lie on the table does not matter, so Bimal can take any three cards.\n\nA card can be part of only one BUNDLE. Cards that are left over stay on the table and give no points. Every BUNDLE gives one point, and both kinds are worth the same. The loser pays for the tea, which costs 12 rupees per cup.\n\nFind the largest number of BUNDLES that Bimal can make.",
  "plain": "You have N numbers from 1 to M. Make as many groups of three as possible. A group is three equal numbers or three consecutive numbers, and every number is used at most once.",
  "note": "Taking all SAME BUNDLES first is not always best, and taking all RUN BUNDLES first is not always best either.",
  "input": "Line 1: N, the number of cards.\nLine 2: M, the largest number that a card can have.\nNext N lines: one integer each, the number on a card.",
  "output": "One integer, the largest number of BUNDLES.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ M ≤ 10000\n1 ≤ number on a card ≤ M",
  "explain": "The cards are 2, 2, 2, 3, 3, 4, 4 and 5.\nTake the RUN BUNDLES 2, 3, 4 and 2, 3, 4. Then 2 and 5 are left over, and there are 2 BUNDLES.\nIf you take 2, 2, 2 first, then 3, 4, 5 is the only other BUNDLE. This is also 2.\nThere are 8 cards, so 3 BUNDLES are not possible. The answer is 2.",
  "tests": [
   {
    "input": "8\n5\n2\n2\n2\n3\n3\n4\n4\n5",
    "output": "2"
   },
   {
    "input": "4\n9\n1\n2\n4\n5",
    "output": "0"
   }
  ],
  "approach": [
   "Count how many cards have each number.",
   "You never need three RUN BUNDLES that start at the same number, because they can be changed into three SAME BUNDLES. So 0, 1 or 2 of them are enough.",
   "Go through the numbers. The state is (a, b), where a RUN BUNDLES started two numbers before and b started one number before.",
   "At number x choose c, the RUN BUNDLES that start here. They use a + b + c cards of x. The rest gives SAME BUNDLES, the rest divided by 3.",
   "At the end no RUN BUNDLE may still be open, so read the state (0, 0)."
  ],
  "complexity": "O(N + 27 M) time, O(M) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nm = data[1]\ncount = [0] * (m + 3)\nfor x in data[2:]:\n    count[x] += 1\nbest = {(0, 0): 0}\nfor x in range(1, m + 3):\n    new = {}\n    for (a, b), bundles in best.items():\n        rest = count[x] - a - b\n        for c in range(min(2, rest) + 1):\n            value = bundles + a + (rest - c) // 3\n            if value > new.get((b, c), -1):\n                new[b, c] = value\n    best = new\nprint(best[0, 0])",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        int[] count = new int[m + 3];\n        for (int i = 0; i < n; i++) count[next()]++;\n        int[][] best = new int[3][3];\n        for (int[] line : best) Arrays.fill(line, -1);\n        best[0][0] = 0;\n        for (int x = 1; x <= m + 2; x++) {\n            int[][] made = new int[3][3];\n            for (int[] line : made) Arrays.fill(line, -1);\n            for (int a = 0; a < 3; a++) {\n                for (int b = 0; b < 3; b++) {\n                    if (best[a][b] < 0) continue;\n                    int rest = count[x] - a - b;\n                    for (int c = 0; c <= Math.min(2, rest); c++)\n                        made[b][c] = Math.max(made[b][c], best[a][b] + a + (rest - c) / 3);\n                }\n            }\n            best = made;\n        }\n        System.out.println(best[0][0]);\n    }\n}"
  }
 },
 {
  "slug": "exactly-k-gift-boxes",
  "title": "Exactly K gift boxes",
  "slot": "medium",
  "topic": "Counting knapsack with an exact number of items",
  "asked": [
   {
    "when": "6 March 2022",
    "role": "HackWithInfy 2022, round 1",
    "what": "Count the ways to choose exactly K numbers, with repeats, so that the sum is at most M",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1825509/"
   }
  ],
  "statement": "The sweet shop of Mrs Pillai in Thrissur has N kinds of gift boxes for Onam. The boxes of one kind all look the same, and there are more than enough of each kind. Two different kinds can have the same price, but they are still different kinds, because they have different sweets inside.\n\nA company wants to give a present to exactly K workers, so it must buy exactly K boxes. It can take several boxes of the same kind, and it does not have to take every kind. All K boxes together may cost at most M rupees. A shop assistant puts them into one large basket, so the order in which they are taken does not matter.\n\nA PLAN says how many boxes of each kind are bought. Two PLANS are different if the number of boxes is different for at least one kind. The company does not have to spend all of its money. The baskets are made of cane and are free.\n\nFind how many different PLANS there are. The number can be very large, so print the remainder when it is divided by 1000000007.",
  "plain": "You have N prices and can take each one any number of times. Count the ways to take exactly K items with a total of at most M, modulo 1000000007. The order does not matter.",
  "note": "Kinds with the same price are different kinds. With two kinds for 5 rupees and K = 1 there are two PLANS.",
  "input": "Line 1: N, the number of kinds.\nLine 2: K, the number of boxes to buy.\nLine 3: M, the money in rupees.\nNext N lines: one integer each, the price of one box of a kind.",
  "output": "One integer, the number of PLANS, modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 50\n1 ≤ K ≤ 50\n1 ≤ M ≤ 500\n1 ≤ price ≤ 500",
  "explain": "There are three kinds with the prices 2, 3 and 3. The company buys 2 boxes and has 5 rupees.\nTwo boxes of the first kind cost 4 rupees.\nOne box of the first kind and one of the second kind cost 5 rupees.\nOne box of the first kind and one of the third kind also cost 5 rupees.\nTwo boxes for 3 rupees cost 6, which is too much. There are 3 PLANS.",
  "tests": [
   {
    "input": "3\n2\n5\n2\n3\n3",
    "output": "3"
   },
   {
    "input": "2\n3\n8\n4\n5",
    "output": "0"
   }
  ],
  "approach": [
   "Let ways[j][s] be the number of ways to take exactly j boxes that cost s rupees together.",
   "At the start only ways[0][0] is 1.",
   "Go through the kinds one after the other. For a kind with the price c add ways[j - 1][s - c] to ways[j][s], with j going up. So the same kind can be used many times.",
   "Because the kinds are done one after the other, each PLAN is counted only once.",
   "The answer is the sum of ways[K][s] for all s up to M."
  ],
  "complexity": "O(N × K × M) time, O(K × M) space",
  "solution": {
   "python": "import sys\n\nMOD = 1000000007\nn, k, m, *prices = map(int, sys.stdin.read().split())\nways = [[0] * (m + 1) for _ in range(k + 1)]\nways[0][0] = 1\nfor c in prices:\n    for j in range(1, k + 1):\n        before, now = ways[j - 1], ways[j]\n        for s in range(c, m + 1):\n            if before[s - c]:\n                now[s] = (now[s] + before[s - c]) % MOD\nprint(sum(ways[k]) % MOD)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next(), m = next();\n        long mod = 1000000007;\n        long[][] ways = new long[k + 1][m + 1];\n        ways[0][0] = 1;\n        while (n-- > 0) {\n            int c = next();\n            for (int j = 1; j <= k; j++)\n                for (int s = c; s <= m; s++)\n                    ways[j][s] = (ways[j][s] + ways[j - 1][s - c]) % mod;\n        }\n        long total = 0;\n        for (long w : ways[k]) total += w;\n        System.out.println(total % mod);\n    }\n}"
  }
 },
 {
  "slug": "glue-for-the-number-strip",
  "title": "Glue for the number strip",
  "slot": "medium",
  "topic": "Partition DP, few different OR values",
  "asked": [
   {
    "when": "8 March 2022",
    "role": "HackWithInfy 2022 online test",
    "what": "Split Array: cut a list into parts of at most M numbers so that the sum of the bitwise ORs is as small as possible",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1831475/"
   }
  ],
  "statement": "A printing house in Sivakasi makes long paper strips with N whole numbers in a row. For the parcels each strip must be cut into PARTS. A PART is a piece of neighbouring numbers, and every number is in exactly one PART. The numbers keep their order. The parcel boxes are short, so a PART can have at most M numbers. A PART with only one number is fine.\n\nThe back of every PART gets glue, and an old machine decides how much. The machine reads the numbers of the PART in BINARY form. At each binary place it looks if at least one of the numbers has a 1 there. If yes, the result has a 1 at this place, otherwise it has a 0. This result is the BITWISE OR of the numbers. For the numbers 5 (101) and 3 (011) it is 7 (111). The machine uses as many drops of glue as this result says.\n\nCutting itself costs nothing, and the paper is yellow. The owner, Murugan, wants to use as little glue as possible for the whole strip.\n\nFind the smallest number of drops.",
  "plain": "Cut a list into groups of neighbours with at most M numbers each. The cost of a group is the bitwise OR of its numbers. Make the sum of the costs as small as possible.",
  "note": "The answer can be larger than 2147483647, so a 32-bit number is not enough.",
  "input": "Line 1: N, the number of numbers on the strip.\nLine 2: M, the largest number of numbers in one PART.\nNext N lines: one integer each, the numbers on the strip, from left to right.",
  "output": "One integer, the smallest number of drops of glue.",
  "constraints": "1 ≤ N ≤ 30000\n1 ≤ M ≤ N\n0 ≤ number on the strip ≤ 1000000000",
  "explain": "The strip is 4, 4, 1, 8, 9 and a PART can have at most 2 numbers.\nTake 4 and 4 together. This costs 4 drops.\nTake 1 alone. This costs 1 drop.\nTake 8 and 9 together. This costs 9 drops.\nTogether these are 14 drops. No other way of cutting is cheaper.",
  "tests": [
   {
    "input": "5\n2\n4\n4\n1\n8\n9",
    "output": "14"
   },
   {
    "input": "3\n1\n2\n2\n2",
    "output": "6"
   }
  ],
  "approach": [
   "Let best[i] be the fewest drops for the first i numbers. The last PART ends at i and starts somewhere in the last M places.",
   "More numbers never need less glue, so best never goes down. If several starts give the same OR, the leftmost of them is the best one.",
   "If you go to the left from i, the OR can only get new 1s. So there are at most 31 different OR values.",
   "Keep a short list of these values, each with its leftmost start. For the next number, OR it into all values and join the equal ones.",
   "For each value test its leftmost start that is still inside the last M places."
  ],
  "complexity": "O(N × 31) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m = data[0], data[1]\n    best = [0] * (n + 1)\n    groups = []\n    for i in range(1, n + 1):\n        x = data[i + 1]\n        first = i - m + 1\n        new = []\n        last = -1\n        for value, start in groups:\n            value |= x\n            if value != last:\n                new.append((value, start))\n                last = value\n        if x != last:\n            new.append((x, i))\n        while len(new) > 1 and new[1][1] <= first:\n            new.pop(0)\n        if new[0][1] < first:\n            new[0] = (new[0][0], first)\n        groups = new\n        best[i] = min(value + best[start - 1] for value, start in new)\n    print(best[n])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        long[] best = new long[n + 1];\n        int[] value = new int[40], start = new int[40];\n        int size = 0;\n        for (int i = 1; i <= n; i++) {\n            int x = next(), first = i - m + 1, kept = 0;\n            value[size] = 0;\n            start[size++] = i;\n            for (int g = 0; g < size; g++) {\n                int v = value[g] | x;\n                if (kept > 0 && value[kept - 1] == v) continue;\n                value[kept] = v;\n                start[kept++] = start[g];\n            }\n            size = kept;\n            int drop = 0;\n            while (drop + 1 < size && start[drop + 1] <= first) drop++;\n            size -= drop;\n            System.arraycopy(value, drop, value, 0, size);\n            System.arraycopy(start, drop, start, 0, size);\n            start[0] = Math.max(start[0], first);\n            best[i] = Long.MAX_VALUE;\n            for (int g = 0; g < size; g++) best[i] = Math.min(best[i], value[g] + best[start[g] - 1]);\n        }\n        System.out.println(best[n]);\n    }\n}"
  }
 },
 {
  "slug": "engines-of-the-parade-clock",
  "title": "Engines of the parade clock",
  "slot": "medium",
  "topic": "Prime powers as bits, set cover",
  "asked": [
   {
    "when": "26 October 2025",
    "role": "SP on-site coding round",
    "what": "Find the fewest numbers whose LCM is the LCM of the whole list",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/company-name-interview-experience-for-job-title-31/"
   },
   {
    "when": "29 September 2025",
    "role": "SP on-site coding round after HackWithInfy",
    "what": "Shortest subsequence with the same LCM as the whole list, N up to 50",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-specialist-programmer-sp-role/"
   }
  ],
  "statement": "For the Dussehra parade in Mysuru there is a tall wooden clock with N small engines behind it. Each engine has a PERIOD, a whole number of seconds. An engine with the PERIOD 6 rings its bell after 6 seconds, after 12 seconds, after 18 seconds, and so on. All engines are started in the same moment.\n\nThe first moment after the start in which ALL engines ring together is called the GREAT BELL. The people love the GREAT BELL, and the parade starts with it. The clock weighs more than two elephants.\n\nThis year there is not enough diesel for all engines. The clock master, Raghavendra, wants to start only some of the engines and to leave the others silent. But nobody should hear a difference in the time of the GREAT BELL. So the first moment in which all STARTED engines ring together must be the same as with all N engines. At least one engine must be started.\n\nFind the smallest number of engines that Raghavendra must start.",
  "plain": "You get N numbers from 1 to 40. Choose as few of them as possible so that the least common multiple of the chosen numbers is the least common multiple of all numbers.",
  "note": "Taking the engine that helps most at the moment does not always give the smallest number.",
  "input": "Line 1: N, the number of engines.\nNext N lines: one integer each, the PERIOD of an engine in seconds.",
  "output": "One integer, the smallest number of engines.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ PERIOD ≤ 40",
  "explain": "The PERIODS are 4, 6, 10, 15, 12 and 5. All engines ring together after 60 seconds.\nThe engine with 12 alone rings after 12 seconds, and no single engine reaches 60.\nWith 12 and 10 the first common moment is after 60 seconds.\nSo 2 engines are enough.",
  "tests": [
   {
    "input": "6\n4\n6\n10\n15\n12\n5",
    "output": "2"
   },
   {
    "input": "3\n1\n1\n1",
    "output": "1"
   }
  ],
  "approach": [
   "The least common multiple needs, for each prime, the highest power of this prime in any of the numbers.",
   "There are at most 12 primes up to 40. Give each of these highest powers one bit.",
   "A number covers a bit if it can be divided by this highest power. So each number becomes a set of bits, and there are at most 40 different sets.",
   "Let best[mask] be the fewest engines that cover the bits of mask. From each mask try every different set.",
   "If all PERIODS are 1, there are no bits, but one engine must still be started."
  ],
  "complexity": "O(N + 2^P × 40) time for P primes, O(2^P) space",
  "solution": {
   "python": "import sys\n\nperiods = set(map(int, sys.stdin.read().split()[1:]))\npowers = []\nfor p in range(2, 41):\n    if all(p % d for d in range(2, p)):\n        top = 1\n        for x in periods:\n            while x % (top * p) == 0:\n                top *= p\n        if top > 1:\n            powers.append(top)\nsets = {sum(1 << i for i, q in enumerate(powers) if x % q == 0) for x in periods}\nfull = (1 << len(powers)) - 1\nseen = {0}\nlevel = {0}\ncount = 0\nwhile full not in seen:\n    count += 1\n    level = {m | s for m in level for s in sets} - seen\n    seen |= level\nprint(max(1, count))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        boolean[] there = new boolean[41];\n        for (int i = 0; i < n; i++) there[next()] = true;\n        int[] powers = new int[12];\n        int size = 0;\n        for (int p = 2; p <= 40; p++) {\n            boolean prime = true;\n            for (int d = 2; d < p; d++) if (p % d == 0) prime = false;\n            int top = 1;\n            for (int x = 1; x <= 40 && prime; x++) while (there[x] && x % (top * p) == 0) top *= p;\n            if (top > 1) powers[size++] = top;\n        }\n        int full = (1 << size) - 1;\n        int[] best = new int[full + 1];\n        Arrays.fill(best, 99);\n        best[0] = 0;\n        for (int mask = 0; mask <= full; mask++) {\n            for (int x = 1; x <= 40; x++) {\n                if (!there[x]) continue;\n                int to = mask;\n                for (int i = 0; i < size; i++) if (x % powers[i] == 0) to |= 1 << i;\n                best[to] = Math.min(best[to], best[mask] + 1);\n            }\n        }\n        System.out.println(Math.max(1, best[full]));\n    }\n}"
  }
 },
 {
  "slug": "ships-in-the-open-sea",
  "title": "Ships in the open sea",
  "slot": "medium",
  "topic": "Flood fill, with a rule for the border",
  "asked": [
   {
    "when": "2026",
    "role": "DSE and SP, preparation list",
    "what": "Number of Islands",
    "source": "Great Learning list",
    "url": "https://www.mygreatlearning.com/blog/infosys-sp-dse-coding-questions-with-answers-2026/"
   },
   {
    "when": "August 2024",
    "role": "SP on-site interview after the on-campus test, VIT Vellore",
    "what": "Count the groups of warships on a grid, like Number of Islands",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-full-time-on-campus-2025-batch/"
   }
  ],
  "statement": "A coast guard station near Visakhapatnam gets a picture of the sea from a satellite. The picture has R rows and C columns of small squares. A square with 1 shows a piece of a ship, and a square with 0 shows only water.\n\nTwo squares with 1 belong to the same SHIP if one of them is directly above, below, left or right of the other. If a third square touches the second one in the same way, it also belongs to this SHIP, and so on. Squares that touch only at a corner do not belong together because of this corner. The ships have very strange forms, because many of them pull nets.\n\nIf at least one square of a SHIP lies in the first row, the last row, the first column or the last column, the picture may have cut the SHIP. Then nobody can say how large it really is. The officer, Lieutenant Das, ignores such a SHIP completely. All others are called FULL SHIPS. The picture was taken at 6 in the morning.\n\nFind the number of FULL SHIPS and the number of squares of the largest FULL SHIP. If there is no FULL SHIP, both numbers are 0.",
  "plain": "On a grid of 0 and 1, look at the groups of 1s that are connected up, down, left and right. Ignore every group that touches the border of the grid. Print how many groups are left and the size of the largest one.",
  "note": "A SHIP that touches the border with only one square is ignored with all of its squares.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nNext R lines: one word each, C characters 0 or 1, a row of the picture.",
  "output": "Two integers on one line with a space between them, the number of FULL SHIPS and the squares of the largest one.",
  "constraints": "1 ≤ R, C ≤ 300",
  "explain": "The SHIP at the top left has a square in the first row, so it is ignored.\nIn row 3 there are two squares side by side in the columns 4 and 5, and one more below them in row 4, column 4. This is a FULL SHIP with 3 squares.\nThe square in row 4, column 2 touches no other square with 1 and is a FULL SHIP with 1 square.\nThe answer is 2 3.",
  "tests": [
   {
    "input": "5\n6\n110000\n010000\n000110\n010100\n000000",
    "output": "2 3"
   },
   {
    "input": "2\n2\n11\n01",
    "output": "0 0"
   }
  ],
  "approach": [
   "Go through all squares. When you find a 1 that was not visited, start a search from there.",
   "The search goes to all neighbours up, down, left and right that are 1, and marks each of them as visited.",
   "On the way count the squares, and remember if one of them lies on the border.",
   "If none does, count one FULL SHIP and compare its size with the largest one.",
   "Use a list or a queue for the search. A very long SHIP can be too deep for recursion."
  ],
  "complexity": "O(R × C) time and space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    r, c = int(data[0]), int(data[1])\n    sea = [list(row) for row in data[2:]]\n    ships = largest = 0\n    for i in range(r):\n        for j in range(c):\n            if sea[i][j] == '0':\n                continue\n            sea[i][j] = '0'\n            todo = [(i, j)]\n            cut = False\n            for x, y in todo:\n                if x == 0 or y == 0 or x == r - 1 or y == c - 1:\n                    cut = True\n                for a, b in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):\n                    if 0 <= a < r and 0 <= b < c and sea[a][b] == '1':\n                        sea[a][b] = '0'\n                        todo.append((a, b))\n            if not cut:\n                ships += 1\n                largest = max(largest, len(todo))\n    print(ships, largest)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int r = next(), c = next();\n        char[][] sea = new char[r][];\n        for (int i = 0; i < r; i++) sea[i] = word().toCharArray();\n        int[] todo = new int[r * c];\n        int[] dx = {-1, 1, 0, 0}, dy = {0, 0, -1, 1};\n        int ships = 0, largest = 0;\n        for (int s = 0; s < r * c; s++) {\n            if (sea[s / c][s % c] == '0') continue;\n            sea[s / c][s % c] = '0';\n            todo[0] = s;\n            int size = 1;\n            boolean cut = false;\n            for (int at = 0; at < size; at++) {\n                int x = todo[at] / c, y = todo[at] % c;\n                if (x == 0 || y == 0 || x == r - 1 || y == c - 1) cut = true;\n                for (int d = 0; d < 4; d++) {\n                    int a = x + dx[d], b = y + dy[d];\n                    if (a < 0 || b < 0 || a >= r || b >= c || sea[a][b] == '0') continue;\n                    sea[a][b] = '0';\n                    todo[size++] = a * c + b;\n                }\n            }\n            if (!cut) {\n                ships++;\n                largest = Math.max(largest, size);\n            }\n        }\n        System.out.println(ships + \" \" + largest);\n    }\n}"
  }
 },
 {
  "slug": "the-book-of-temple-steps",
  "title": "The book of temple steps",
  "slot": "medium",
  "topic": "Count the patterns, then build the answer",
  "asked": [
   {
    "when": "September 2025",
    "role": "SP final interview after HackWithInfy, on campus",
    "what": "Generate all valid strings of N pairs of brackets",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-hackwithinfy-specialit-programmer-role/"
   }
  ],
  "statement": "In front of an old temple near Hampi the walkway goes up and down over many small steps. A dancer from the village, Kaveri, walks there in the evening. She writes every walk as a row of brackets. The sign ( means one step UP, and the sign ) means one step DOWN.\n\nA walk is GOOD if it has exactly N steps UP and exactly N steps DOWN, and if Kaveri never goes lower than the place where she started. So in every beginning part of the row there are at least as many ( as ). At the end she is again at the height where she started. All steps are 18 centimetres high.\n\nShe has a thick book with all GOOD walks for this N, one walk on each page. The walks are sorted like words in a dictionary, and the sign ( comes before the sign ). So the first page has the walk that starts with N steps UP and then has N steps DOWN.\n\nLast night the wind took one page out of the book. The numbers of the pages can still be read, and page K is missing. Find the walk that was on page K.",
  "plain": "Look at all correct strings with N pairs of brackets, sorted so that ( comes before ). Print the string number K.",
  "note": "For N = 30 the book has more than 3000000000000000 pages. You cannot write all walks and count them.",
  "input": "Line 1: N, the number of steps UP.\nLine 2: K, the number of the missing page. The first page has the number 1.",
  "output": "One line, the walk on page K.",
  "constraints": "1 ≤ N ≤ 30\n1 ≤ K ≤ number of pages in the book",
  "explain": "For N = 3 there are five GOOD walks.\nIn the order of the book they are ((())), (()()), (())(), ()(()) and ()()().\nPage 4 has the walk ()(()).",
  "tests": [
   {
    "input": "3\n4",
    "output": "()(())"
   },
   {
    "input": "2\n1",
    "output": "(())"
   }
  ],
  "approach": [
   "Let count[left][h] be the number of ways to finish a walk if there are still left steps and you are h steps above the start.",
   "From height h one step goes to h + 1 or, if h is more than 0, to h - 1. With 0 steps left only the height 0 is good.",
   "Build the walk sign by sign. First think of a ( at the next place and look how many walks start in this way.",
   "If K is not larger than this number, take the (. Otherwise subtract the number from K and take the )."
  ],
  "complexity": "O(N²) time and space",
  "solution": {
   "python": "n = int(input())\nk = int(input())\nsize = 2 * n\ncount = [[0] * (size + 2) for _ in range(size + 1)]\ncount[0][0] = 1\nfor left in range(1, size + 1):\n    for h in range(size + 1):\n        count[left][h] = count[left - 1][h + 1] + (count[left - 1][h - 1] if h else 0)\nwalk = ''\nh = 0\nfor left in range(size - 1, -1, -1):\n    ways = count[left][h + 1]\n    if k <= ways:\n        walk += '('\n        h += 1\n    else:\n        k -= ways\n        walk += ')'\n        h -= 1\nprint(walk)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int size = 2 * next();\n        long k = Long.parseLong(word());\n        long[][] count = new long[size + 1][size + 2];\n        count[0][0] = 1;\n        for (int left = 1; left <= size; left++)\n            for (int h = 0; h <= size; h++)\n                count[left][h] = count[left - 1][h + 1] + (h > 0 ? count[left - 1][h - 1] : 0);\n        StringBuilder walk = new StringBuilder();\n        int h = 0;\n        for (int left = size - 1; left >= 0; left--) {\n            long ways = count[left][h + 1];\n            if (k <= ways) {\n                walk.append('(');\n                h++;\n            } else {\n                k -= ways;\n                walk.append(')');\n                h--;\n            }\n        }\n        System.out.println(walk);\n    }\n}"
  }
 },
 {
  "slug": "the-next-lucky-number",
  "title": "The next lucky number",
  "slot": "medium",
  "topic": "Next permutation, several times",
  "asked": [
   {
    "when": "2022–25",
    "role": "DSE and SP",
    "what": "Next permutation",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   },
   {
    "when": "30 September 2024",
    "role": "SP interview in the office after HackWithInfy",
    "what": "Find the smallest larger number that can be made from the same digits",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-specialist-programmer-role/"
   }
  ],
  "statement": "A small bank in Guwahati gives every locker a long number made of brass digits. The digits hang on hooks beside each other on the door. When a customer gives a locker back, the bank does not buy new digits. The locksmith, Pranjal, takes the old digits off the door and hangs all of them up again in a different order.\n\nThe bank has a fixed rule for this. The new number must be the NEXT NUMBER. This is the smallest number that is larger than the old one and that has exactly the same digits, each of them the same number of times. Not one digit may be left over. The brass is cleaned with lemon juice.\n\nA locker was given back K times since the door was made. Each time Pranjal hung up the NEXT NUMBER of the number that was on the door at that time. If there is no NEXT NUMBER at some time, because the digits already show the largest number that is possible, the door must be thrown away, and no number is left.\n\nFind the number on the door after K changes. If the door was thrown away, the answer is -1.",
  "plain": "You get a number as a string. Replace it K times by the next larger number that has the same digits. Print the result, or -1 if at some time there is no larger number.",
  "note": "The number can have 1000 digits, so it does not fit into a normal number type. Work with the digits.",
  "input": "Line 1: the first number on the door, one word of digits. It does not start with 0.\nLine 2: K, the number of changes.",
  "output": "One line, the number on the door after K changes, or -1.",
  "constraints": "1 ≤ digits in the number ≤ 1000\n1 ≤ K ≤ 1000",
  "explain": "The first number is 2431.\nThe next larger number with the digits 1, 2, 3 and 4 is 3124.\nThe one after it is 3142.\nAfter 2 changes the door shows 3142.",
  "tests": [
   {
    "input": "2431\n2",
    "output": "3142"
   },
   {
    "input": "551\n1",
    "output": "-1"
   }
  ],
  "approach": [
   "From the right end, find the first digit that is smaller than the digit after it. Everything behind this place goes down, so it cannot become larger.",
   "If there is no such digit, the number is already the largest one. Print -1.",
   "Exchange this digit with the smallest larger digit behind it. This is the first larger one from the right.",
   "Turn the part behind the place around, so that it goes up. Now it is as small as possible.",
   "Do all of this K times."
  ],
  "complexity": "O(K × L) time for L digits, O(L) space",
  "solution": {
   "python": "digits = list(input().strip())\nk = int(input())\nfor _ in range(k):\n    i = len(digits) - 2\n    while i >= 0 and digits[i] >= digits[i + 1]:\n        i -= 1\n    if i < 0:\n        digits = ['-1']\n        break\n    j = len(digits) - 1\n    while digits[j] <= digits[i]:\n        j -= 1\n    digits[i], digits[j] = digits[j], digits[i]\n    digits[i + 1:] = digits[:i:-1]\nprint(''.join(digits))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    static void swap(char[] d, int i, int j) {\n        char t = d[i];\n        d[i] = d[j];\n        d[j] = t;\n    }\n\n    public static void main(String[] args) throws IOException {\n        char[] digits = word().toCharArray();\n        int k = next(), n = digits.length;\n        while (k-- > 0) {\n            int i = n - 2;\n            while (i >= 0 && digits[i] >= digits[i + 1]) i--;\n            if (i < 0) {\n                System.out.println(-1);\n                return;\n            }\n            int j = n - 1;\n            while (digits[j] <= digits[i]) j--;\n            swap(digits, i, j);\n            for (int a = i + 1, b = n - 1; a < b; a++, b--) swap(digits, a, b);\n        }\n        System.out.println(new String(digits));\n    }\n}"
  }
 },
 {
  "slug": "one-song-from-two-singers",
  "title": "One song from two singers",
  "slot": "medium",
  "topic": "Longest common subsequence with weights",
  "asked": [
   {
    "when": "2 August 2026",
    "role": "DSE and SP online test",
    "what": "Longest Common Subsequence of two strings, with some more conditions",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/8436797/"
   },
   {
    "when": "2026",
    "role": "DSE and SP, preparation list",
    "what": "Longest Common Subsequence",
    "source": "Great Learning list",
    "url": "https://www.mygreatlearning.com/blog/infosys-sp-dse-coding-questions-with-answers-2026/"
   },
   {
    "when": "September 2025",
    "role": "SP interviews after HackWithInfy",
    "what": "Longest Common Subsequence, asked to other candidates of the day",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/7233305/"
   },
   {
    "when": "17 November 2022",
    "role": "SP interview after HackWithInfy 2022",
    "what": "Make two strings equal with the fewest deletions, which needs the same table",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/2822960/"
   },
   {
    "when": "8 March 2022",
    "role": "DSE interview, off campus",
    "what": "Length of the Longest Common Subsequence, code on paper",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-dse-4/"
   }
  ],
  "statement": "Two old singers near Jodhpur, Bhuri and Kanha, both know a very old song, but each of them remembers it a little differently. A music student wrote both versions down. Every sound of the song is one small letter, so each version is one long word.\n\nThe student wants to find the CORE of the song. A CORE is a row of letters that can be found in both versions in the same order. Between two letters of the CORE there can be other letters in both versions, and these are simply left out. No letter may be used twice, and the order must never be changed.\n\nNot all sounds are equal. The sounds a, e, i, o and u are sung long, and each of them has a VALUE of 2. All other letters are short and have a VALUE of 1. The VALUE of a CORE is the sum over all of its letters. The recording was made with an old tape machine.\n\nThere can be many different COREs. Find the largest VALUE that a CORE can have. If the two versions have no letter in common, the answer is 0.",
  "plain": "Find a common subsequence of two strings. Each vowel in it is worth 2 and every other letter is worth 1. Print the largest total worth.",
  "note": "The CORE with the most letters is not always the one with the largest VALUE.",
  "input": "Line 1: the version of Bhuri, one word of small letters.\nLine 2: the version of Kanha, one word of small letters.",
  "output": "One integer, the largest VALUE of a CORE.",
  "constraints": "1 ≤ letters in each version ≤ 1500",
  "explain": "The versions are mandir and nadi.\nThe letters a, d, i stand in this order in both versions. Their VALUE is 2 + 1 + 2 = 5.\nThe letter n comes before a in the second version. In the first version it comes after a, so it cannot be used together with a.\nWith n, d, i the VALUE is only 4. The answer is 5.",
  "tests": [
   {
    "input": "mandir\nnadi",
    "output": "5"
   },
   {
    "input": "pqr\nxyz",
    "output": "0"
   }
  ],
  "approach": [
   "Let best[i][j] be the largest VALUE for the first i letters of one version and the first j letters of the other one.",
   "If the last two letters are equal, use them: best[i - 1][j - 1] plus the VALUE of this letter.",
   "Otherwise leave out one of them: the larger one of best[i - 1][j] and best[i][j - 1].",
   "Each row needs only the row before it, so two rows are enough."
  ],
  "complexity": "O(L × M) time for the two lengths, O(M) space",
  "solution": {
   "python": "def main():\n    first = input().strip()\n    second = input().strip()\n    best = [0] * (len(second) + 1)\n    for a in first:\n        value = 2 if a in 'aeiou' else 1\n        corner = left = 0\n        new = [0]\n        for b, up in zip(second, best[1:]):\n            if a == b:\n                left = corner + value\n            elif up > left:\n                left = up\n            new.append(left)\n            corner = up\n        best = new\n    print(best[-1])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        char[] first = word().toCharArray(), second = word().toCharArray();\n        int[] best = new int[second.length + 1];\n        for (char a : first) {\n            int value = \"aeiou\".indexOf(a) >= 0 ? 2 : 1;\n            int[] now = new int[second.length + 1];\n            for (int j = 1; j <= second.length; j++)\n                now[j] = a == second[j - 1] ? best[j - 1] + value : Math.max(best[j], now[j - 1]);\n            best = now;\n        }\n        System.out.println(best[second.length]);\n    }\n}"
  }
 },
 {
  "slug": "the-shelf-behind-the-counter",
  "title": "The shelf behind the counter",
  "slot": "medium",
  "topic": "LRU cache",
  "asked": [
   {
    "when": "May 2026",
    "role": "SP L3 interview, off campus",
    "what": "Write an LRU Cache with get and put",
    "source": "Let’s Code",
    "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
   },
   {
    "when": "2021–24",
    "role": "DSE and SP",
    "what": "LRU Cache",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   },
   {
    "when": "2 January 2023",
    "role": "SP interview after HackWithInfy 2022",
    "what": "LRU Cache, the first question after the introduction",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/2987311/"
   }
  ],
  "statement": "The medicine shop of Dr Thomas in Kottayam has a small shelf behind the counter. The shelf has place for the price cards of exactly C medicines. All other cards are in a cellar, and going down there takes a long time. In the morning the shelf is empty.\n\nDuring the day there are N VISITS at the counter, one after the other. A VISIT of TYPE 1 comes from a salesman. He tells the PRICE of the medicine with the number CODE. If the card of this medicine is on the shelf, the new PRICE is written on it. If not, a new card with this PRICE is put on the shelf. A VISIT of TYPE 2 comes from a customer who asks for the PRICE of the medicine CODE. For these VISITS the third number is always 0. If the card is on the shelf, Dr Thomas reads the PRICE from it. If not, the visit is a MISS, and the shelf stays as it is.\n\nEach time a card is written, put on the shelf or read, it counts as USED. If a new card must go on a full shelf, Dr Thomas first throws away the card that was not USED for the longest time. The shop also sells umbrellas.\n\nFind the sum of all PRICES that were read from the shelf, and the number of MISSES.",
  "plain": "Simulate a cache with place for C entries that removes the least recently used one. TYPE 1 writes a value, TYPE 2 reads it. Print the sum of all values that were read and the number of failed reads.",
  "note": "Writing a new PRICE on a card that is already there also counts as USED, and no other card is thrown away.",
  "input": "Line 1: C, the number of cards that have place on the shelf.\nLine 2: N, the number of VISITS.\nNext N lines: three integers each, the VISITS in the order of the day.",
  "output": "Two integers on one line with a space between them, the sum of the PRICES that were read and the number of MISSES.",
  "constraints": "1 ≤ C ≤ 100000\n1 ≤ N ≤ 100000\n1 ≤ CODE ≤ 1000000000\n1 ≤ PRICE ≤ 1000000 for TYPE 1",
  "explain": "The shelf has place for 2 cards. The cards 7 with the PRICE 50 and 8 with the PRICE 20 are put on it.\nThe customer asks for 7 and reads 50. Now card 8 is the one that was not USED for the longest time.\nThe salesman brings card 9. The shelf is full, so card 8 is thrown away.\nThe next customer asks for 8, and this is a MISS. The last one asks for 7 and reads 50 again.\nThe sum is 100 and there is 1 MISS.",
  "tests": [
   {
    "input": "2\n6\n1 7 50\n1 8 20\n2 7 0\n1 9 30\n2 8 0\n2 7 0",
    "output": "100 1"
   },
   {
    "input": "1\n3\n1 4 10\n1 4 15\n2 4 0",
    "output": "15 0"
   }
  ],
  "approach": [
   "You must find a card by its CODE quickly, and you must know which card is the oldest.",
   "A hash map finds the card. A list that is linked in both directions keeps the order of use.",
   "When a card is USED, take it out of the list and put it at the end. This takes only a few steps.",
   "When the shelf is full, remove the card at the front of the list.",
   "Python has OrderedDict and Java has LinkedHashMap for exactly this. In an interview, be ready to write the linked list yourself."
  ],
  "complexity": "O(N) time, O(C) space",
  "solution": {
   "python": "import sys\nfrom collections import OrderedDict\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    places = data[0]\n    shelf = OrderedDict()\n    total = misses = 0\n    for i in range(2, len(data), 3):\n        kind, code, price = data[i:i + 3]\n        if code in shelf:\n            shelf.move_to_end(code)\n            if kind == 1:\n                shelf[code] = price\n            else:\n                total += shelf[code]\n        elif kind == 2:\n            misses += 1\n        else:\n            if len(shelf) == places:\n                shelf.popitem(last=False)\n            shelf[code] = price\n    print(total, misses)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int places = next(), n = next();\n        LinkedHashMap<Integer, Integer> shelf = new LinkedHashMap<>(16, 0.75f, true);\n        long total = 0, misses = 0;\n        while (n-- > 0) {\n            int kind = next(), code = next(), price = next();\n            if (kind == 1) {\n                shelf.put(code, price);\n                if (shelf.size() > places) shelf.remove(shelf.keySet().iterator().next());\n            } else {\n                Integer found = shelf.get(code);\n                if (found == null) misses++;\n                else total += found;\n            }\n        }\n        System.out.println(total + \" \" + misses);\n    }\n}"
  }
 },
 {
  "slug": "friendly-days-of-the-calendar",
  "title": "Friendly days of the calendar",
  "slot": "medium",
  "topic": "Counting DP with even and odd",
  "asked": [
   {
    "when": "4 August 2024",
    "role": "Online test",
    "what": "K-Perfectly Even Arrays: count the lists with exactly K good pairs of neighbours",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/5585661/"
   }
  ],
  "statement": "A school in Shillong hangs a new calendar on the wall every term. It has N days in a row, and for each day the art teacher, Banri, paints one whole number from 1 to M on it. The same number can be painted on many days.\n\nFor two days that follow each other, Banri does a small calculation with their numbers A and B. She takes the product A × B, subtracts A, and then subtracts B. If the result is an EVEN number, the two days are a FRIENDLY PAIR. The result can be 0 or below 0. The numbers 0, -2 and -4 are EVEN too, and -1 is not.\n\nThe headmaster wants a calendar with exactly K FRIENDLY PAIRS, not more and not less. Three days in a row can give two FRIENDLY PAIRS, the first day with the second and the second day with the third. The numbers are painted in gold.\n\nFind how many different calendars Banri can paint. Two calendars are different if at least one day has a different number. The result can be very large, so print the remainder when it is divided by 1000000007.",
  "plain": "Count the lists of N numbers from 1 to M in which exactly K pairs of neighbours (A, B) have an even value A × B − A − B. Print the count modulo 1000000007.",
  "note": "Test the four cases of even and odd. Only one of them gives an EVEN result.",
  "input": "Line 1: N, the number of days.\nLine 2: M, the largest number that can be painted.\nLine 3: K, the number of FRIENDLY PAIRS that the headmaster wants.",
  "output": "One integer, the number of different calendars, modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 1000\n1 ≤ M ≤ 1000000000\n0 ≤ K < N",
  "explain": "There are 3 days, the numbers go from 1 to 3, and exactly 1 FRIENDLY PAIR is wanted.\n2 with 2 gives 4 - 2 - 2 = 0, which is EVEN. All pairs with a 1 or a 3 give an odd result.\nSo exactly two days that follow each other must have the number 2.\nThe calendars are 2 2 1, 2 2 3, 1 2 2 and 3 2 2. The answer is 4.",
  "tests": [
   {
    "input": "3\n3\n1",
    "output": "4"
   },
   {
    "input": "2\n1\n1",
    "output": "0"
   }
  ],
  "approach": [
   "If both numbers are even, the result is even. If one is odd or both are odd, the result is odd. So a FRIENDLY PAIR is two even numbers side by side.",
   "There are M / 2 even numbers, rounded down, and the rest are odd.",
   "Go day by day. For each number j of FRIENDLY PAIRS keep the ways that end with an even number and the ways that end with an odd number.",
   "An odd number can follow both, and j stays the same. An even number after an odd one keeps j, and an even number after an even one makes j larger by 1."
  ],
  "complexity": "O(N × K) time, O(K) space",
  "solution": {
   "python": "MOD = 1000000007\nn = int(input())\nm = int(input())\nk = int(input())\nevens = m // 2\nodds = m - evens\neven = [evens] + [0] * k\nodd = [odds] + [0] * k\nfor _ in range(n - 1):\n    new_even = [(o + e) * evens % MOD for o, e in zip(odd, [0] + even)]\n    odd = [(o + e) * odds % MOD for o, e in zip(odd, even)]\n    even = new_even\nprint((even[k] + odd[k]) % MOD)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), k = next();\n        long mod = 1000000007, evens = m / 2, odds = m - evens;\n        long[] even = new long[k + 1], odd = new long[k + 1];\n        even[0] = evens;\n        odd[0] = odds;\n        for (int day = 1; day < n; day++) {\n            for (int j = k; j >= 0; j--) {\n                long e = (odd[j] + (j > 0 ? even[j - 1] : 0)) * evens % mod;\n                odd[j] = (odd[j] + even[j]) * odds % mod;\n                even[j] = e;\n            }\n        }\n        System.out.println((even[k] + odd[k]) % mod);\n    }\n}"
  }
 },
 {
  "slug": "one-exchange-on-the-letter-round",
  "title": "One exchange on the letter round",
  "slot": "medium",
  "topic": "Cycles of a permutation",
  "asked": [
   {
    "when": "4 August 2024",
    "role": "Online test",
    "what": "Permutation Swaps: count the swaps that make the longest path in the arrow graph as long as possible",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/5585661/"
   }
  ],
  "statement": "In a village in Sikkim there are N houses with the numbers 1 to N. At the door of every house hangs an arrow with the number of one house. No two arrows have the same number, so each house is on exactly one arrow. An arrow can also show its own house.\n\nThe children play a game with a letter. The letter starts in any house that they choose. Then it is carried to the house on the arrow, from there to the house on the next arrow, and so on. The letter must not come into a house where it was before, so at some time the game ends. The LENGTH of a game is the number of different houses in which the letter was, including the first one.\n\nBefore the game starts, the children must exchange the arrows of exactly ONE pair of two different houses. After that they start in the best house. The snow is already half a metre deep.\n\nThey want the LENGTH of the longest game to be as large as possible. Find this LENGTH, and find how many different pairs of houses can be chosen for the exchange so that it is reached.",
  "plain": "You get a permutation P. Swap exactly two of its entries so that the longest cycle becomes as long as possible. Print the length of this cycle and the number of pairs (i, j) with i < j that reach it.",
  "note": "The exchange is not a choice. Even if one large circle has all houses already, two arrows must be exchanged.",
  "input": "Line 1: N, the number of houses.\nNext N lines: one integer each, the house on the arrow of the houses 1, 2, 3, ..., N, in this order.",
  "output": "Two integers on one line with a space between them, the largest LENGTH and the number of pairs that reach it.",
  "constraints": "2 ≤ N ≤ 100000\n1 ≤ number on an arrow ≤ N\nAll arrows have different numbers.",
  "explain": "The arrows are 2, 1, 4, 3 and 5. The houses 1 and 2 form a circle, the houses 3 and 4 form a circle, and house 5 is alone.\nIf one arrow of the first circle is exchanged with one arrow of the second circle, both become one circle of 4 houses.\nThere are 2 × 2 = 4 such pairs. With house 5 only a circle of 3 is possible.\nThe answer is 4 4.",
  "tests": [
   {
    "input": "5\n2\n1\n4\n3\n5",
    "output": "4 4"
   },
   {
    "input": "3\n2\n3\n1",
    "output": "2 3"
   }
  ],
  "approach": [
   "The arrows form circles, and the longest game goes once around the largest circle.",
   "Exchanging two arrows of different circles joins the two circles. Exchanging two arrows of the same circle cuts it into two.",
   "If there are two or more circles, join the two largest ones. If several circles have the largest size L, there are c × (c - 1) / 2 × L × L pairs. If only one has it, multiply its size by the size and the number of the second largest circles.",
   "If there is only one circle, it must be cut. The best cut leaves N - 1 houses in one circle. This works for N pairs, but for N = 2 there is only 1 pair."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import Counter\n\narrows = [0] + list(map(int, sys.stdin.read().split()))[1:]\nn = len(arrows) - 1\nseen = [False] * (n + 1)\nsizes = Counter()\nfor i in range(1, n + 1):\n    size = 0\n    while not seen[i]:\n        seen[i] = True\n        size += 1\n        i = arrows[i]\n    if size:\n        sizes[size] += 1\nif n in sizes:\n    print(n - 1, n if n > 2 else 1)\nelse:\n    order = sorted(sizes, reverse=True)\n    a = order[0]\n    if sizes[a] > 1:\n        print(2 * a, sizes[a] * (sizes[a] - 1) // 2 * a * a)\n    else:\n        b = order[1]\n        print(a + b, a * b * sizes[b])",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] arrows = new int[n + 1];\n        for (int i = 1; i <= n; i++) arrows[i] = next();\n        boolean[] seen = new boolean[n + 1];\n        long[] sizes = new long[n + 1];\n        for (int s = 1; s <= n; s++) {\n            int size = 0;\n            for (int i = s; !seen[i]; i = arrows[i]) {\n                seen[i] = true;\n                size++;\n            }\n            if (size > 0) sizes[size]++;\n        }\n        if (sizes[n] == 1) {\n            System.out.println((n - 1) + \" \" + (n > 2 ? n : 1));\n            return;\n        }\n        int a = n;\n        while (sizes[a] == 0) a--;\n        long pairs = sizes[a] * (sizes[a] - 1) / 2 * a * a;\n        int b = a;\n        if (sizes[a] == 1) {\n            b--;\n            while (sizes[b] == 0) b--;\n            pairs = sizes[b] * a * b;\n        }\n        System.out.println((a + b) + \" \" + pairs);\n    }\n}"
  }
 },
 {
  "slug": "four-baskets-from-one-row",
  "title": "Four baskets from one row",
  "slot": "medium",
  "topic": "Fix the middle cut, move the other two",
  "asked": [
   {
    "when": "May 2021",
    "role": "HackWithInfy 2021 online test",
    "what": "Cut a list into four parts with three cuts so that the largest and the smallest sum are as close as possible",
    "source": "Codeforces blog",
    "url": "https://codeforces.com/blog/entry/90569"
   }
  ],
  "statement": "A mango farmer near Ratnagiri has put N heaps of fruit in one long row beside the road. For every heap the farmer, Sawant, knows the weight in kilograms. Four daughters with four baskets are waiting to carry the fruit to the ferry.\n\nThe path is narrow, so everything must be done in a simple way. The row is divided by exactly THREE CUTS. A CUT is made between two neighbouring heaps. The first basket gets all heaps before the first CUT, the second basket gets the heaps between the first and the second CUT, and so on. A heap is never divided, and each basket must get at least one heap.\n\nThe daughters are all equally strong. They do not want one of them to carry much more than another one. So Sawant looks at the heaviest basket and at the lightest basket of the four. The difference between their weights is called the QUARREL. The ferry leaves in two hours.\n\nFind the smallest QUARREL that is possible.",
  "plain": "Cut a list into four groups of neighbours, none of them empty. Make the difference between the largest and the smallest group sum as small as possible and print it.",
  "note": "With 100000 heaps you cannot try all places for three CUTS. Not even two of them can be tried in all ways.",
  "input": "Line 1: N, the number of heaps.\nNext N lines: one integer each, the weight of a heap, in the order of the row.",
  "output": "One integer, the smallest possible QUARREL.",
  "constraints": "4 ≤ N ≤ 100000\n1 ≤ weight ≤ 10000",
  "explain": "The row is 3, 2, 4, 1, 2 and 6.\nCut it into 3 + 2 = 5, then 4, then 1 + 2 = 3, and then 6.\nThe heaviest basket has 6 kilograms and the lightest one has 3, so the QUARREL is 3.\nCutting it into 3, 2 + 4 = 6, 1 + 2 = 3 and 6 also gives 3. Nothing is better than 3.",
  "tests": [
   {
    "input": "6\n3\n2\n4\n1\n2\n6",
    "output": "3"
   },
   {
    "input": "4\n5\n5\n5\n5",
    "output": "0"
   }
  ],
  "approach": [
   "Fix the middle CUT. Then the left side must be cut into two baskets and the right side must be cut into two baskets.",
   "For each side the best CUT makes its two sums as equal as possible. This is the best for the heaviest and for the lightest basket.",
   "If the middle CUT moves to the right, the best CUTS on both sides can only move to the right too.",
   "So use three fingers that never go back. Get the four sums from prefix sums and keep the smallest difference."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom itertools import accumulate\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n = data[0]\n    s = [0] + list(accumulate(data[1:]))\n    a, c = 1, 3\n    best = s[n]\n    for b in range(2, n - 1):\n        while a + 1 < b and abs(s[b] - 2 * s[a + 1]) <= abs(s[b] - 2 * s[a]):\n            a += 1\n        c = max(c, b + 1)\n        whole = s[n] + s[b]\n        while c + 1 < n and abs(whole - 2 * s[c + 1]) <= abs(whole - 2 * s[c]):\n            c += 1\n        sums = (s[a], s[b] - s[a], s[c] - s[b], s[n] - s[c])\n        best = min(best, max(sums) - min(sums))\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long[] s = new long[n + 1];\n        for (int i = 1; i <= n; i++) s[i] = s[i - 1] + next();\n        int a = 1, c = 3;\n        long best = s[n];\n        for (int b = 2; b < n - 1; b++) {\n            while (a + 1 < b && Math.abs(s[b] - 2 * s[a + 1]) <= Math.abs(s[b] - 2 * s[a])) a++;\n            c = Math.max(c, b + 1);\n            long whole = s[n] + s[b];\n            while (c + 1 < n && Math.abs(whole - 2 * s[c + 1]) <= Math.abs(whole - 2 * s[c])) c++;\n            long p = s[a], q = s[b] - s[a], u = s[c] - s[b], v = s[n] - s[c];\n            best = Math.min(best, Math.max(Math.max(p, q), Math.max(u, v)) - Math.min(Math.min(p, q), Math.min(u, v)));\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "always-in-the-same-order",
  "title": "Always in the same order",
  "slot": "medium",
  "topic": "Longest chain that fits every list",
  "asked": [
   {
    "when": "May 2021",
    "role": "HackWithInfy 2021 online test",
    "what": "People come to a theatre in a different order each day. Find the largest group that always comes in the same order",
    "source": "Codeforces blog",
    "url": "https://codeforces.com/blog/entry/90569"
   }
  ],
  "statement": "A small cinema in Thanjavur shows one film on K days. The same N visitors come on every day, because the film is so good. Each visitor has a number from 1 to N on the season ticket, and the numbers are all different. There is only one door, so the visitors come in one after the other. The guard writes down the order of the numbers for each day.\n\nThe owner, Meenakshi, wants to give a prize to a GROUP. A GROUP is a set of visitors that came through the door in the SAME ORDER on all K days. If visitor 4 came before visitor 2 on the first day and both are in the GROUP, then 4 must have come before 2 on every other day as well. This must be true for every two visitors of the GROUP. Other visitors may come between them, and it can be a different number of them on each day.\n\nA single visitor is also a GROUP, because there is nobody to compare with. The popcorn is free on the last day.\n\nFind the number of visitors in the largest GROUP.",
  "plain": "You get K lists, and each one has the numbers 1 to N in some order. Find the length of the longest row of numbers that appears in every list in the same order.",
  "note": "It is not enough to compare each day with the day before. Every two visitors of the GROUP must have the same order on all days.",
  "input": "Line 1: N, the number of visitors.\nLine 2: K, the number of days.\nNext K lines: N integers each, the numbers of the visitors in the order in which they came on this day.",
  "output": "One integer, the number of visitors in the largest GROUP.",
  "constraints": "1 ≤ N ≤ 600\n1 ≤ K ≤ 8",
  "explain": "On the three days the orders are 2 5 1 3 4, then 5 2 3 1 4, and then 2 3 5 4 1.\nVisitor 2 came before 3 on all days, and visitor 3 came before 4 on all days.\nSo 2, 3 and 4 are a GROUP.\nThe visitors 2 and 5 changed their order, and so did 1 and 3, and 1 and 4. A GROUP of 4 is not possible, so the answer is 3.",
  "tests": [
   {
    "input": "5\n3\n2 5 1 3 4\n5 2 3 1 4\n2 3 5 4 1",
    "output": "3"
   },
   {
    "input": "2\n2\n1 2\n2 1",
    "output": "1"
   }
  ],
  "approach": [
   "For each day store the place of every visitor. Then you can compare two visitors quickly.",
   "Visitor a can stand before visitor b in a GROUP if a came earlier than b on every day.",
   "Go through the visitors in the order of the first day. Let best[b] be the size of the largest GROUP that ends with b.",
   "It is 1 plus the largest best[a] of all earlier visitors a that can stand before b.",
   "The largest value of best is the answer."
  ],
  "complexity": "O(N² × K) time, O(N × K) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    place = [[0] * k for _ in range(n + 1)]\n    for d in range(k):\n        for i in range(n):\n            place[data[2 + d * n + i]][d] = i\n    order = data[2:n + 2]\n    done = []\n    for b in order:\n        mine = place[b]\n        best = 0\n        for size, other in done:\n            if size > best and all(x < y for x, y in zip(other, mine)):\n                best = size\n        done.append((best + 1, mine))\n    print(max(size for size, _ in done))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[][] place = new int[n + 1][k];\n        int[] order = new int[n];\n        for (int d = 0; d < k; d++) {\n            for (int i = 0; i < n; i++) {\n                int x = next();\n                place[x][d] = i;\n                if (d == 0) order[i] = x;\n            }\n        }\n        int[] best = new int[n];\n        int answer = 0;\n        for (int j = 0; j < n; j++) {\n            for (int i = 0; i < j; i++) {\n                if (best[i] <= best[j]) continue;\n                boolean before = true;\n                for (int d = 1; d < k && before; d++) before = place[order[i]][d] < place[order[j]][d];\n                if (before) best[j] = best[i];\n            }\n            best[j]++;\n            answer = Math.max(answer, best[j]);\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "guides-on-duty-together",
  "title": "Guides on duty together",
  "slot": "medium",
  "topic": "Sort by start, keep the latest ends in a heap",
  "asked": [
   {
    "when": "8 August 2021",
    "role": "Online assessment",
    "what": "Choose exactly M of N intervals so that their common part is as long as possible",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1390884/"
   }
  ],
  "statement": "The great caves of Ellora have N guides. The office numbers the minutes of the day, starting with 1. Each guide has one duty. A duty goes from the minute FROM to the minute TO, and both of these minutes belong to it. A guide with the duty 5 to 5 works for exactly one minute.\n\nA film team wants to make a film about the caves. For the film exactly M guides must stand in front of the camera together, all in their red coats. The team can film in every minute in which ALL of these M guides are on duty. Such minutes are called FILM MINUTES. Other guides may be on duty at the same time, and they simply stay out of the picture.\n\nThe team must choose the M guides before the day begins and cannot change them later. The camera has three batteries, so there is enough power for the whole day.\n\nFind the largest number of FILM MINUTES that the team can get if it chooses the M guides in the best way. If any M guides have no common minute, the answer is 0.",
  "plain": "Choose exactly M of the N intervals. Count the whole numbers that lie in all of the chosen intervals. Print the largest possible count.",
  "note": "Both ends belong to the duty. The duties 2 to 6 and 4 to 9 have the three minutes 4, 5 and 6 in common.",
  "input": "Line 1: N, the number of guides.\nLine 2: M, the number of guides that the film needs.\nNext N lines: two integers each, FROM and TO, the first and the last minute of a duty.",
  "output": "One integer, the largest number of FILM MINUTES.",
  "constraints": "1 ≤ M ≤ N ≤ 100000\n1 ≤ FROM ≤ TO ≤ 1000000",
  "explain": "The duties are 1 to 8, 3 to 5, 4 to 12 and 6 to 9, and two guides are needed.\nThe first guide with the third one gives the minutes 4 to 8, which are 5 minutes.\nThe third guide with the fourth one gives 6 to 9, which are 4 minutes.\nAll other pairs give 3 minutes or less, so the answer is 5.",
  "tests": [
   {
    "input": "4\n2\n1 8\n3 5\n4 12\n6 9",
    "output": "5"
   },
   {
    "input": "2\n2\n1 3\n4 7",
    "output": "0"
   }
  ],
  "approach": [
   "The common part starts at the latest FROM and ends at the earliest TO of the chosen guides.",
   "Sort the duties by FROM and go through them. The current duty has the latest FROM so far.",
   "Of all duties so far you want the M with the latest TO. Keep them in a heap with the smallest TO on top, and throw the smallest one away if there are more than M.",
   "If the heap has M duties, the smallest TO minus the current FROM plus 1 is a possible answer. If the current duty was thrown away, this value is not too large, because M duties from before still contain it."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\ndata = list(map(int, sys.stdin.read().split()))\nm = data[1]\nduties = sorted(zip(data[2::2], data[3::2]))\nends = []\nbest = 0\nfor start, end in duties:\n    heappush(ends, end)\n    if len(ends) > m:\n        heappop(ends)\n    if len(ends) == m:\n        best = max(best, ends[0] - start + 1)\nprint(best)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        int[][] duties = new int[n][];\n        for (int i = 0; i < n; i++) duties[i] = new int[]{next(), next()};\n        Arrays.sort(duties, (p, q) -> Integer.compare(p[0], q[0]));\n        PriorityQueue<Integer> ends = new PriorityQueue<>();\n        int best = 0;\n        for (int[] duty : duties) {\n            ends.add(duty[1]);\n            if (ends.size() > m) ends.poll();\n            if (ends.size() == m) best = Math.max(best, ends.peek() - duty[0] + 1);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "stones-that-lose-their-power",
  "title": "Stones that lose their power",
  "slot": "medium",
  "topic": "Simulation with a difference array",
  "asked": [
   {
    "when": "8 August 2021",
    "role": "On-campus online assessment, first round",
    "what": "A ball in box i jumps to i + S[i] and makes S[i] smaller by 1. Find the fewest balls until all are 1",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1390904/"
   }
  ],
  "statement": "In a fairy tale park in Kerala N magic stones lie in a straight line. They have the numbers 1 to N from left to right. Each stone has a POWER, a whole number that is at least 1. The guard of the park, Unni, has a sack full of rubber balls.\n\nUnni drops a ball on any stone that he likes. If a ball falls on stone i and this stone has the POWER P, the ball jumps to the right and falls on stone i + P. If there is no stone with this number, the ball flies out of the park and is lost. After the jump the stone is a little tired. Its POWER becomes smaller by 1, but it never becomes smaller than 1. A stone with the POWER 1 keeps its POWER and always sends the ball to the next stone.\n\nThe ball goes on jumping in this way until it leaves the park. Then Unni can drop the next ball, on the same stone or on another one. The balls are orange and cost 4 rupees each.\n\nIn the evening ALL stones must have the POWER 1, because then they sleep. Find the smallest number of balls that Unni must drop.",
  "plain": "A ball on place i jumps to i + S[i], and then S[i] goes down by 1 but not below 1. This goes on until the ball leaves the list. Find the fewest balls so that all numbers are 1 at the end.",
  "note": "A ball that comes from a stone on the left also makes the next stone tired. Count these balls before you drop new ones.",
  "input": "Line 1: N, the number of stones.\nNext N lines: one integer each, the POWER of a stone at the beginning, from left to right.",
  "output": "One integer, the smallest number of balls.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ POWER ≤ 1000000000",
  "explain": "The stones have the POWERS 3, 1, 2 and 2.\nStone 1 needs two balls. The first one jumps by 3 to stone 4. Stone 4 throws it out of the park and has the POWER 1 now.\nThe second ball jumps by 2 to stone 3. Stone 3 throws it out and has the POWER 1 now.\nAll stones have the POWER 1, so 2 balls are enough.",
  "tests": [
   {
    "input": "4\n3\n1\n2\n2",
    "output": "2"
   },
   {
    "input": "3\n1\n1\n1",
    "output": "0"
   }
  ],
  "approach": [
   "Balls only jump to the right, so go through the stones from left to right. When you are at stone i, you know how many balls come to it from the left.",
   "A stone with the POWER P must be hit P - 1 times before it sleeps. If fewer balls come, Unni must drop the missing ones here.",
   "The hits with the POWERS P, P - 1, ..., 2 send one ball each to the stones i + P, i + P - 1, ..., i + 2. This is one ball for every stone of a whole piece.",
   "Adding 1 to a whole piece is fast with a difference array: +1 at its start and -1 after its end.",
   "All further balls go to stone i + 1."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\npower = list(map(int, sys.stdin.read().split()))[1:]\nn = len(power)\nchange = [0] * (n + 3)\nextra = [0] * (n + 2)\nflying = total = 0\nfor i, p in enumerate(power):\n    flying += change[i]\n    balls = flying + extra[i]\n    if balls < p - 1:\n        total += p - 1 - balls\n        balls = p - 1\n    if p > 1:\n        change[min(n, i + 2)] += 1\n        change[min(n, i + p) + 1] -= 1\n    extra[i + 1] += balls - (p - 1)\nprint(total)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long[] change = new long[n + 3], extra = new long[n + 2];\n        long flying = 0, total = 0;\n        for (int i = 0; i < n; i++) {\n            long p = next();\n            flying += change[i];\n            long balls = flying + extra[i];\n            if (balls < p - 1) {\n                total += p - 1 - balls;\n                balls = p - 1;\n            }\n            if (p > 1) {\n                change[Math.min(n, i + 2)]++;\n                change[(int) Math.min(n, i + p) + 1]--;\n            }\n            extra[i + 1] += balls - (p - 1);\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-game-of-the-golden-divider",
  "title": "The game of the golden divider",
  "slot": "medium",
  "topic": "Nim with prime factors",
  "asked": [
   {
    "when": "9 August 2021",
    "role": "Online coding round, 3 questions",
    "what": "Golden Divisor: two players replace a number by a smaller one with the same largest proper divisor",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1392804/"
   }
  ],
  "statement": "On the long train ride from Delhi to Chennai two friends, Ishaan and Tara, play a game with N cards. Each card has a whole number on it that is at least 2.\n\nThe GOLDEN DIVIDER of a number is the largest whole number that divides it and is smaller than the number itself. The number 12 has the GOLDEN DIVIDER 6, the number 15 has 5, and the number 7 has 1.\n\nThe friends move in turns, and Ishaan begins. In one MOVE the player takes one card, crosses out its number X and writes a SMALLER number Y on it. Y must be at least 2, and it must have the SAME GOLDEN DIVIDER as X. Cards that cannot be changed any more stay on the table. A player who cannot make any MOVE loses the game, and the other one gets the window seat. The train is forty minutes late.\n\nBoth friends know the game very well, so they always play in the best way. Ishaan now thinks about the first MOVE. A first MOVE is SAFE if Ishaan will surely win after it, no matter what Tara does. Two MOVES are different if they use different cards or write different numbers.\n\nFind how many SAFE first MOVES there are. If Ishaan cannot win at all, the answer is 0.",
  "plain": "There are N piles, and each is a number of at least 2. A move replaces one number X by a smaller Y ≥ 2 that has the same largest proper divisor. Who cannot move loses. Count the first moves that win.",
  "note": "A card with an even number can never be changed. Check this with 4, 6 and 10.",
  "input": "Line 1: N, the number of cards.\nNext N lines: one integer each, the number on a card.",
  "output": "One integer, the number of SAFE first MOVES.",
  "constraints": "1 ≤ N ≤ 100000\n2 ≤ number on a card ≤ 1000000",
  "explain": "The cards are 5, 9 and 8. The 5 has the GOLDEN DIVIDER 1 and can become 3 or 2.\nThe 9 has the GOLDEN DIVIDER 3 and can become 6, because 6 also has 3. The 8 can never be changed.\nIf Ishaan changes 5 to 3, each of the cards 3 and 9 has exactly one MOVE left. Tara makes one, Ishaan makes the last one and wins.\nIf he starts with 5 to 2 or with 9 to 6, Tara can make the last MOVE. So there is 1 SAFE MOVE.",
  "tests": [
   {
    "input": "3\n5\n9\n8",
    "output": "1"
   },
   {
    "input": "2\n3\n9",
    "output": "0"
   }
  ],
  "approach": [
   "Let p be the smallest prime that divides X. The GOLDEN DIVIDER is X / p.",
   "A number with the same GOLDEN DIVIDER g is g × q for a prime q that is not larger than p. So a MOVE exchanges p for a smaller prime.",
   "If p is the prime number k in the row 2, 3, 5, 7, ... counted from 0, the card is like a pile of k stones. A MOVE makes the pile smaller. This is the game Nim.",
   "XOR all pile sizes. If the result T is 0, the player who begins loses.",
   "Otherwise a pile of size k has exactly one SAFE MOVE if (k XOR T) is smaller than k. Count these piles."
  ],
  "complexity": "O(M log log M + N) time for the largest number M, O(M) space",
  "solution": {
   "python": "import sys\n\ncards = list(map(int, sys.stdin.read().split()))[1:]\ntop = max(cards)\npile = [-1] * (top + 1)\nk = 0\nfor d in range(2, top + 1):\n    if pile[d] < 0:\n        pile[d] = k\n        if d * d <= top:\n            for x in range(d * d, top + 1, d):\n                if pile[x] < 0:\n                    pile[x] = k\n        k += 1\ntotal = 0\nfor x in cards:\n    total ^= pile[x]\nprint(sum(1 for x in cards if pile[x] ^ total < pile[x]))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int top = 1000000;\n        int[] pile = new int[top + 1];\n        Arrays.fill(pile, -1);\n        int k = 0;\n        for (int d = 2; d <= top; d++) {\n            if (pile[d] >= 0) continue;\n            pile[d] = k;\n            for (long x = (long) d * d; x <= top; x += d) if (pile[(int) x] < 0) pile[(int) x] = k;\n            k++;\n        }\n        int n = next(), total = 0;\n        int[] cards = new int[n];\n        for (int i = 0; i < n; i++) {\n            cards[i] = pile[next()];\n            total ^= cards[i];\n        }\n        int safe = 0;\n        for (int c : cards) if ((c ^ total) < c) safe++;\n        System.out.println(safe);\n    }\n}"
  }
 },
 {
  "slug": "three-workers-and-one-shelf",
  "title": "Three workers and one shelf",
  "slot": "medium",
  "topic": "Which items never move, and a longest rising row",
  "asked": [
   {
    "when": "9 August 2021",
    "role": "Online coding round, 3 questions",
    "what": "Alice takes from the front, Bob from the end, Carol from anywhere. Add up the fewest moves of the three",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1392804/"
   }
  ],
  "statement": "A bookshop in Coimbatore gets a new manager, and she wants the N books on a shelf in a new order. Every book has a different number. She has one list with the order as it is NOW and one list with the order that she WANTS. Both lists have the same books.\n\nShe wants to test three new workers. Each of them gets an own shelf with the same books in the order NOW, so nobody disturbs the others. In one MOVE a worker takes one book out of the shelf and puts it back at any place of the shelf that he or she likes. But there is a difference.\n\nANIL may only take the FIRST book of the shelf. BINA may only take the LAST book of the shelf. CHARU may take ANY book. All of them can put the book back anywhere, also between two other books or at one of the ends. After the MOVE the other books close the gap. The shelf is made of teak wood.\n\nEach worker makes as few MOVES as possible until the shelf has the order that the manager WANTS. Find the total number of MOVES of all three workers.",
  "plain": "You have two orders of the same N different numbers. A move takes out one number and puts it in again anywhere. Find the fewest moves if you may take only the first number, only the last number, or any number. Print the sum of the three results.",
  "note": "A book that is never taken out keeps its order with all other books that are never taken out. Look for the largest group of such books.",
  "input": "Line 1: N, the number of books.\nNext N lines: one integer each, the books in the order NOW.\nNext N lines: one integer each, the books in the order that the manager WANTS.",
  "output": "One integer, the MOVES of all three workers together.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ number of a book ≤ 1000000000\nAll numbers on a list are different, and both lists have the same numbers.",
  "explain": "NOW the order is 4, 1, 3, 2 and the manager WANTS 1, 2, 3, 4.\nANIL can leave only books at the end. The books 3 and 2 are in the wrong order, so only 2 can stay. He needs 3 MOVES.\nBINA can leave only books at the front. The books 4 and 1 are in the wrong order, so only 4 can stay. She needs 3 MOVES.\nCHARU can leave 1 and 3, and moves 4 and 2. This takes 2 MOVES. The total is 3 + 3 + 2 = 8.",
  "tests": [
   {
    "input": "4\n4\n1\n3\n2\n1\n2\n3\n4",
    "output": "8"
   },
   {
    "input": "3\n5\n6\n9\n5\n6\n9",
    "output": "0"
   }
  ],
  "approach": [
   "Replace each book in the order NOW by its place in the order that is wanted. Then the goal is a rising row.",
   "The books that are never taken out must already be a rising row.",
   "ANIL works from the front, so his untouched books are the end of the shelf. Find the longest rising end.",
   "BINA's untouched books are the front of the shelf. Find the longest rising front.",
   "CHARU's untouched books can be anywhere. This is the longest increasing subsequence, found with binary search.",
   "Each worker needs N minus the number of untouched books."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\nplace = {book: i for i, book in enumerate(data[n + 1:])}\nrow = [place[book] for book in data[1:n + 1]]\nend = 1\nwhile end < n and row[n - end - 1] < row[n - end]:\n    end += 1\nfront = 1\nwhile front < n and row[front - 1] < row[front]:\n    front += 1\nrising = []\nfor x in row:\n    at = bisect_left(rising, x)\n    if at == len(rising):\n        rising.append(x)\n    else:\n        rising[at] = x\nprint(3 * n - end - front - len(rising))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] row = new int[n];\n        for (int i = 0; i < n; i++) row[i] = next();\n        HashMap<Integer, Integer> place = new HashMap<>();\n        for (int i = 0; i < n; i++) place.put(next(), i);\n        for (int i = 0; i < n; i++) row[i] = place.get(row[i]);\n        int end = 1, front = 1, size = 0;\n        while (end < n && row[n - end - 1] < row[n - end]) end++;\n        while (front < n && row[front - 1] < row[front]) front++;\n        int[] rising = new int[n];\n        for (int x : row) {\n            int at = Arrays.binarySearch(rising, 0, size, x);\n            at = -at - 1;\n            rising[at] = x;\n            if (at == size) size++;\n        }\n        System.out.println(3L * n - end - front - size);\n    }\n}"
  }
 },
 {
  "slug": "the-vine-with-two-leaves",
  "title": "The vine with two kinds of pieces",
  "slot": "medium",
  "topic": "Prefix function, how often a pattern repeats",
  "asked": [
   {
    "when": "13 July 2025",
    "role": "DSE and SP online assessment",
    "what": "Magical vine: count the prefixes of the form P Q P Q ... P with K + 1 times P and K times Q",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/6954222/"
   }
  ],
  "statement": "In a garden near Kodaikanal a strange plant grows along a rope. Every day it gets one new leaf at its end. The gardener, Arul, writes one small letter for each leaf, so after N days there is a word with N letters. After day d the plant is the first d letters of this word.\n\nArul believes that the plant grows by a secret rule. On some days the plant is LUCKY. This is the case if its letters can be cut into pieces in the following way. First comes a piece P, then a piece Q, then P again, then Q again, and so on, always in turns. The piece P is there exactly K + 1 times and the piece Q is there exactly K times. So the row starts with P and ends with P. All pieces P must be the same row of letters, and all pieces Q must be the same row of letters.\n\nP and Q can be different from each other or equal. One of them can also be EMPTY, which means that it has no letters at all. The cutting is only done on paper, and the plant is never hurt. It gets water twice a week.\n\nFind on how many of the N days the plant is LUCKY.",
  "plain": "Count the beginnings of a string that can be written as P Q P Q ... Q P, with K + 1 copies of P and K copies of Q. P or Q may be empty.",
  "note": "If P is EMPTY, the plant is only K copies of Q. If Q is EMPTY, it is K + 1 copies of P.",
  "input": "Line 1: N, the number of days.\nLine 2: K, the number of times that Q is there.\nLine 3: the word with the leaves, N small letters.",
  "output": "One integer, the number of LUCKY days.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ K ≤ 100000",
  "explain": "The word is abaabaab and K is 2, so the form is P Q P Q P.\nAfter 6 days the plant is abaaba. With P EMPTY and Q = aba this is Q Q.\nAfter 7 days it is abaabaa. With P = a and Q = ba this is a, ba, a, ba, a.\nAfter 8 days it is abaabaab. With P = ab and Q = a this is ab, a, ab, a, ab.\nNo other day is LUCKY, so the answer is 3.",
  "tests": [
   {
    "input": "8\n2\nabaabaab",
    "output": "3"
   },
   {
    "input": "5\n3\nabcde",
    "output": "0"
   }
  ],
  "approach": [
   "Join P and Q to one block B. The plant is then K times B and after that P, which is the beginning of B or all of it.",
   "The prefix function gives, for every beginning of length i, the smallest length p after which its letters repeat.",
   "Every useful block has the length m × p. If i is not a multiple of p, this is the only kind of length that is possible as well.",
   "Let c be the number of full periods, i / p rounded down. If i is a multiple of p, the day is LUCKY when c / K (rounded down) is at least the remainder of c by K.",
   "If i is not a multiple of p, there is one more unfinished period, so c / K must be strictly larger than the remainder."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    n, k, vine = sys.stdin.read().split()\n    n, k = int(n), int(k)\n    fit = [0] * (n + 1)\n    lucky = 0\n    j = 0\n    for i in range(1, n + 1):\n        if i > 1:\n            c = vine[i - 1]\n            while j and vine[j] != c:\n                j = fit[j]\n            if vine[j] == c:\n                j += 1\n            fit[i] = j\n        period = i - j\n        block, rest = divmod(i // period, k)\n        if block > rest or (block == rest and i % period == 0):\n            lucky += 1\n    print(lucky)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        String vine = word();\n        int[] fit = new int[n + 1];\n        int lucky = 0;\n        for (int i = 1, j = 0; i <= n; i++) {\n            if (i > 1) {\n                char c = vine.charAt(i - 1);\n                while (j > 0 && vine.charAt(j) != c) j = fit[j];\n                if (vine.charAt(j) == c) j++;\n                fit[i] = j;\n            }\n            int period = i - j, times = i / period;\n            int block = times / k, rest = times % k;\n            if (block > rest || (block == rest && i % period == 0)) lucky++;\n        }\n        System.out.println(lucky);\n    }\n}"
  }
 },
 {
  "slug": "odd-crates-need-a-rest",
  "title": "Odd crates need a rest",
  "slot": "medium",
  "topic": "Dynamic programming on even and odd sums",
  "asked": [
   {
    "when": "10 February 2026",
    "role": "SP online assessment",
    "what": "Medium question: take elements for the largest even sum. After element i you go on at i + (A[i] % 2) + 1",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/7567629/"
   }
  ],
  "statement": "In the harbour of Mangaluru N crates move slowly past a crane on a belt, one after the other. Each crate has a weight, a whole number of kilograms. The crane driver, Shetty, sees every crate only once. When a crate is in front of the crane, Shetty takes it or lets it go by.\n\nThe crane is old and has a strange fault. If Shetty takes a crate with an ODD weight, the arm shakes, and the next crate on the belt goes by before the arm is still again. So the crate directly after a taken ODD crate can never be taken. After a crate with an EVEN weight there is no such trouble, and the next crate can be taken at once. A crate that is not taken gives the arm no trouble at all, no matter how heavy it is.\n\nAll taken crates go into one ship. The ship has two tanks that must be balanced, so the total weight of the taken crates must be EVEN at the end. Shetty can also take nothing, and then the total is 0. The sea is calm today.\n\nFind the largest EVEN total weight that Shetty can take.",
  "plain": "Choose numbers from a list from left to right. If you take an odd number, you cannot take the number directly after it. The sum of the chosen numbers must be even. Print the largest possible sum.",
  "note": "Only a TAKEN odd crate blocks the next one. The answer can be larger than 2147483647.",
  "input": "Line 1: N, the number of crates.\nNext N lines: one integer each, the weight of a crate, in the order of the belt.",
  "output": "One integer, the largest EVEN total weight.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ weight ≤ 1000000000",
  "explain": "The crates are 7, 9, 4, 5 and 8.\nShetty lets the 7 go by and takes the 9. Then the 4 goes by because the arm shakes.\nShetty takes the 5, and the 8 goes by. The total is 9 + 5 = 14, which is EVEN.\nBut 7, 4 and 5 are better: the 9 goes by after the 7, and the 8 goes by after the 5. The total is 16.\nNo EVEN total is larger, so the answer is 16.",
  "tests": [
   {
    "input": "5\n7\n9\n4\n5\n8",
    "output": "16"
   },
   {
    "input": "1\n3",
    "output": "0"
   }
  ],
  "approach": [
   "Keep the best total for even and for odd sums, because at the end the sum must be even but on the way it can be odd.",
   "You also need to know if the crane is ready. Use two states: the arm is still, or the arm shakes. A taken EVEN crate needs a still arm and leaves it still. A taken ODD crate also needs a still arm, but then the arm shakes. The next crate brings the arm back to \"still\" without being taken."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\nNO = -10 ** 18\ncrates = list(map(int, sys.stdin.read().split()))[1:]\nstill = [0, NO]\nshakes = [NO, NO]\nfor w in crates:\n    free = [max(still[0], shakes[0]), max(still[1], shakes[1])]\n    if w % 2 == 0:\n        free = [max(free[0], still[0] + w), max(free[1], still[1] + w)]\n        shakes = [NO, NO]\n    else:\n        shakes = [still[1] + w, still[0] + w]\n    still = free\nprint(max(still[0], shakes[0]))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long no = Long.MIN_VALUE / 4;\n        long[] still = {0, no}, shakes = {no, no};\n        while (n-- > 0) {\n            long w = next();\n            long[] free = {Math.max(still[0], shakes[0]), Math.max(still[1], shakes[1])};\n            if (w % 2 == 0) {\n                free[0] = Math.max(free[0], still[0] + w);\n                free[1] = Math.max(free[1], still[1] + w);\n                shakes = new long[]{no, no};\n            } else {\n                shakes = new long[]{still[1] + w, still[0] + w};\n            }\n            still = free;\n        }\n        System.out.println(Math.max(still[0], shakes[0]));\n    }\n}"
  }
 },
 {
  "slug": "one-cut-in-the-parade-row",
  "title": "One cut in the parade row",
  "slot": "medium",
  "topic": "Moving window with a Fenwick tree",
  "asked": [
   {
    "when": "18 December 2025",
    "role": "DSE and SP online test, on campus (IIT Patna, NIT Patna, IIIT Bhagalpur)",
    "what": "Medium question: delete one piece of at most k numbers from a permutation so that the fewest inversions are left",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-oa-experience-for-specialist-programmer/"
   }
  ],
  "statement": "For a parade in Patna N musicians stand in one row. Each of them has a rank from 1 to N, and no two have the same rank. In a perfect row the rank 1 stands at the front, then rank 2, then rank 3, and so on. But the musicians came late and just stood anywhere.\n\nThe general sits on the stage and looks for MISTAKES. A MISTAKE is a pair of two musicians in which the one who stands nearer to the front has the LARGER rank. The two do not have to be neighbours. If there are many MISTAKES, the general becomes angry.\n\nThere is no time to change places. The leader of the band, Sinha, can do only one thing. He can send away ONE GROUP of musicians who stand directly behind each other. The group can have at most K musicians. The others close the gap and keep their order. Sinha can also send nobody away. The musicians who leave get their money anyway.\n\nAfter that the general counts the MISTAKES among the musicians who are left. Find the smallest number of MISTAKES that is possible.",
  "plain": "You get a permutation of 1 to N. Remove one group of at most K neighbours. Count the inversions that are left, which are pairs with a larger number before a smaller one. Print the smallest possible count.",
  "note": "A pair with one musician in the group and one outside is gone too. Do not subtract a pair twice if both of them are in the group.",
  "input": "Line 1: N, the number of musicians.\nLine 2: K, the largest number of musicians in the group.\nNext N lines: one integer each, the rank of a musician, from the front to the end.",
  "output": "One integer, the smallest number of MISTAKES that are left.",
  "constraints": "1 ≤ N ≤ 30000\n1 ≤ K ≤ N",
  "explain": "The row is 2, 5, 4, 1, 3. The MISTAKES are 2 1, 5 4, 5 1, 5 3, 4 1 and 4 3. These are 6.\nSinha can send away at most 2 musicians.\nIf 5 and 4 leave, the row is 2, 1, 3 and only the pair 2 1 is left.\nNo other group is better, so the answer is 1.",
  "tests": [
   {
    "input": "5\n2\n2\n5\n4\n1\n3",
    "output": "1"
   },
   {
    "input": "3\n1\n1\n2\n3",
    "output": "0"
   }
  ],
  "approach": [
   "Sending away more musicians never makes new MISTAKES. So always send away exactly K.",
   "For every musician count the MISTAKES that he is part of: larger ranks before him and smaller ranks behind him. A Fenwick tree does this quickly.",
   "For a group, add these counts of all its musicians. Pairs inside the group are then counted twice, so subtract the MISTAKES inside the group once.",
   "Move the group along the row by one place. Keep a second Fenwick tree with the ranks in the group. It tells you how many inside MISTAKES come with the new musician and how many go with the old one.",
   "The answer is all MISTAKES minus the best value of a group."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    row = data[2:]\n    part = [0] * n\n    tree = [0] * (n + 1)\n    total = 0\n    for i, x in enumerate(row):\n        smaller = 0\n        j = x\n        while j:\n            smaller += tree[j]\n            j &= j - 1\n        before = i - smaller\n        total += before\n        part[i] = before + x - 1 - smaller\n        j = x\n        while j <= n:\n            tree[j] += 1\n            j += j & -j\n    tree = [0] * (n + 1)\n    outside = inside = best = 0\n    for i, x in enumerate(row):\n        size = min(i, k)\n        if i >= k:\n            old = row[i - k]\n            outside -= part[i - k]\n            j = old\n            while j <= n:\n                tree[j] -= 1\n                j += j & -j\n            j = old\n            while j:\n                inside -= tree[j]\n                j &= j - 1\n            size = k - 1\n        inside += size\n        j = x\n        while j:\n            inside -= tree[j]\n            j &= j - 1\n        j = x\n        while j <= n:\n            tree[j] += 1\n            j += j & -j\n        outside += part[i]\n        best = max(best, outside - inside)\n    print(total - best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    static void add(int[] tree, int i, int v) {\n        for (; i < tree.length; i += i & -i) tree[i] += v;\n    }\n\n    static int sum(int[] tree, int i) {\n        int s = 0;\n        for (; i > 0; i &= i - 1) s += tree[i];\n        return s;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[] row = new int[n];\n        long[] part = new long[n];\n        int[] tree = new int[n + 1];\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            row[i] = next();\n            int smaller = sum(tree, row[i]);\n            total += i - smaller;\n            part[i] = i - smaller + row[i] - 1 - smaller;\n            add(tree, row[i], 1);\n        }\n        tree = new int[n + 1];\n        long outside = 0, inside = 0, best = 0;\n        for (int i = 0; i < n; i++) {\n            if (i >= k) {\n                int old = row[i - k];\n                add(tree, old, -1);\n                outside -= part[i - k];\n                inside -= sum(tree, old);\n            }\n            inside += Math.min(i, k - 1) - sum(tree, row[i]);\n            add(tree, row[i], 1);\n            outside += part[i];\n            best = Math.max(best, outside - inside);\n        }\n        System.out.println(total - best);\n    }\n}"
  }
 },
 {
  "slug": "jumping-chairs-at-the-round-table",
  "title": "Jumping chairs at the round table",
  "slot": "medium",
  "topic": "Breadth first search on a circle",
  "asked": [
   {
    "when": "4 August 2024",
    "role": "SP online test, on campus, Visakhapatnam",
    "what": "Circular Table Jumping Game: from chair i jump A[i] chairs to the left or right. Find the fewest jumps from X to Y",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-specialist-programmer-6/"
   }
  ],
  "statement": "At a birthday party in Vijayawada N chairs stand around a large round table. They have the numbers 1 to N clockwise, and after chair N comes chair 1 again. On the back of each chair is a paper with a whole number, the REACH of the chair.\n\nBobby sits on chair X. Behind chair Y there is a door that leads to the ice cream. The rules of the game are strict. If Bobby sits on a chair with the REACH 3, the next chair must be exactly 3 chairs further clockwise or exactly 3 chairs further in the other direction. Nothing between is allowed. This is one JUMP. On the new chair the REACH of the new chair is used. Bobby may come to the same chair more than once.\n\nA REACH can be larger than N. Then Bobby goes around the table, maybe several times, and counts every chair on the way. This is still only one JUMP. If the REACH is a multiple of N, Bobby lands on the same chair again. The other children sing and clap.\n\nFind the smallest number of JUMPS after which Bobby sits on chair Y. If this is impossible, the answer is -1. If X and Y are the same chair, the answer is 0.",
  "plain": "From chair i on a circle of N chairs you can go exactly A[i] chairs forward or exactly A[i] chairs back. Find the fewest moves from chair X to chair Y, or print -1.",
  "note": "The way back is not always possible. From chair 1 you may reach chair 4, but chair 4 can have a different REACH.",
  "input": "Line 1: N, the number of chairs.\nLine 2: X, the chair on which Bobby sits at the beginning.\nLine 3: Y, the chair in front of the door.\nNext N lines: one integer each, the REACH of the chairs 1 to N, in this order.",
  "output": "One integer, the smallest number of JUMPS, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ X, Y ≤ N\n1 ≤ REACH ≤ 1000000000",
  "explain": "There are 6 chairs with the REACH 2, 1, 4, 3, 1 and 2. Bobby is on chair 1 and wants to go to chair 6.\nFrom chair 1 the REACH is 2, so Bobby can go to chair 3 or to chair 5.\nFrom chair 3 the REACH is 4, and from there he comes only to the chairs 1 and 5.\nFrom chair 5 the REACH is 1, so he can go to chair 6 or to chair 4.\nThe way 1, 5, 6 has 2 JUMPS.",
  "tests": [
   {
    "input": "6\n1\n6\n2\n1\n4\n3\n1\n2",
    "output": "2"
   },
   {
    "input": "4\n1\n2\n2\n1\n2\n1",
    "output": "-1"
   }
  ],
  "approach": [
   "Think of every chair as a point with two arrows, one for each direction. All JUMPS cost the same, so breadth first search finds the shortest way.",
   "Start with chair X and the number 0.",
   "Take the chairs from the queue one by one. Their two goals are i + A[i] and i - A[i], both with the remainder by N.",
   "If a goal has no number yet, it gets the number of the current chair plus 1 and goes into the queue.",
   "If chair Y never gets a number, print -1."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, x, y = data[0], data[1] - 1, data[2] - 1\njump = data[3:]\nsteps = [-1] * n\nsteps[x] = 0\nqueue = [x]\nfor i in queue:\n    for to in ((i + jump[i]) % n, (i - jump[i]) % n):\n        if steps[to] < 0:\n            steps[to] = steps[i] + 1\n            queue.append(to)\nprint(steps[y])",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), x = next() - 1, y = next() - 1;\n        int[] jump = new int[n], steps = new int[n], queue = new int[n];\n        for (int i = 0; i < n; i++) jump[i] = next() % n;\n        Arrays.fill(steps, -1);\n        steps[x] = 0;\n        queue[0] = x;\n        int size = 1;\n        for (int at = 0; at < size; at++) {\n            int i = queue[at];\n            for (int to : new int[]{(i + jump[i]) % n, (i - jump[i] + n) % n}) {\n                if (steps[to] < 0) {\n                    steps[to] = steps[i] + 1;\n                    queue[size++] = to;\n                }\n            }\n        }\n        System.out.println(steps[y]);\n    }\n}"
  }
 },
 {
  "slug": "stains-on-the-old-map",
  "title": "Stains on the old map",
  "slot": "medium",
  "topic": "Counting DP with two neighbours",
  "asked": [
   {
    "when": "7 May 2021",
    "role": "HackWithInfy 2021, round 1",
    "what": "A one-line minesweeper with question marks. Count the ways to fill them, up to 100000 characters",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1198775/"
   }
  ],
  "statement": "Near Jhansi a treasure hunter, Rani, has found a very old map of a straight road. The road has cells in one line, and each cell has one sign. The sign * means that there is a hidden WELL in this cell. A digit means that there is no WELL in the cell, and it says how many of its direct neighbours are WELLS. The direct neighbours are the cell on the left and the cell on the right. The first and the last cell have only one neighbour. So the digit can only be 0, 1 or 2.\n\nRain has made some stains on the map. In a cell with a stain nothing can be read any more, and Rani writes the sign ? there. Under a stain there was a * or one of the digits 0, 1 or 2. The signs without a stain are certainly right. The map is drawn on goat skin.\n\nA COMPLETE MAP has a * or a digit in every cell, it has the same signs as the old map wherever no stain is, and every digit on it is true.\n\nFind how many different COMPLETE MAPS are possible. The number can be very large, so print the remainder when it is divided by 1000000007. If a sign on the old map can never be true, the answer is 0.",
  "plain": "A string has the characters *, 0, 1, 2 and ?. A digit must be the number of * directly beside it. Count the ways to replace every ? by *, 0, 1 or 2 so that all digits are true, modulo 1000000007.",
  "note": "The answer can be 0. In the map 2? the first cell has only one neighbour, so the 2 can never be true.",
  "input": "Line 1: the old map, one word of the signs *, 0, 1, 2 and ?.",
  "output": "One integer, the number of COMPLETE MAPS, modulo 1000000007.",
  "constraints": "1 ≤ cells ≤ 100000",
  "explain": "The map is ?1?. The cell in the middle has a 1, so exactly one of its two neighbours is a WELL.\nIf the left cell is the WELL, the right cell has no WELL beside it and gets a 0. The map is *10.\nIf the right cell is the WELL, the map is 01*.\nThere are 2 COMPLETE MAPS.",
  "tests": [
   {
    "input": "?1?",
    "output": "2"
   },
   {
    "input": "2?",
    "output": "0"
   }
  ],
  "approach": [
   "If you know in which cells the WELLS are, all digits are fixed. So count the ways to place the WELLS.",
   "Go from left to right. The state is two bits: is there a WELL in the cell before, and is there a WELL in the current cell?",
   "Now choose if the next cell has a WELL. Then all neighbours of the current cell are known, and you can check its sign.",
   "A * or ? fits a cell with a WELL. A ? or the right digit fits a cell without a WELL.",
   "Outside the map there are no WELLS, so start and end with an empty cell."
  ],
  "complexity": "O(L) time for L cells, O(1) extra space",
  "solution": {
   "python": "def main():\n    MOD = 1000000007\n    road = input().strip()\n    ways = {(0, 0): 1, (0, 1): 1}\n    for at, sign in enumerate(road):\n        new = {}\n        for (before, here), count in ways.items():\n            for after in (0, 1) if at < len(road) - 1 else (0,):\n                true = '*' if here else str(before + after)\n                if sign == '?' or sign == true:\n                    new[here, after] = (new.get((here, after), 0) + count) % MOD\n        ways = new\n    print(sum(ways.values()) % MOD)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        String road = word();\n        long mod = 1000000007;\n        long[][] ways = {{1, 1}, {0, 0}};\n        for (int at = 0; at < road.length(); at++) {\n            char sign = road.charAt(at);\n            long[][] made = new long[2][2];\n            int last = at < road.length() - 1 ? 1 : 0;\n            for (int before = 0; before < 2; before++) {\n                for (int here = 0; here < 2; here++) {\n                    for (int after = 0; after <= last; after++) {\n                        char right = here == 1 ? '*' : (char) ('0' + before + after);\n                        if (sign == '?' || sign == right)\n                            made[here][after] = (made[here][after] + ways[before][here]) % mod;\n                    }\n                }\n            }\n            ways = made;\n        }\n        System.out.println((ways[0][0] + ways[1][0]) % mod);\n    }\n}"
  }
 },
 {
  "slug": "wash-iron-and-one-free-coupon",
  "title": "Wash, iron and one free coupon",
  "slot": "medium",
  "topic": "Best order for two machines, then prefix maximums",
  "asked": [
   {
    "when": "5 September 2026",
    "role": "DSE and SP on-site test, off campus, problem 2 of 4",
    "what": "Two stations and jobs with two times. Choose the order and erase exactly one second time. Johnson’s Rule was named in the question",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/8503419/"
   }
  ],
  "statement": "A small laundry in Surat has one washing machine and one ironing table. N orders are waiting. Every order must first be washed and then be ironed. For each order it is known how many minutes it needs in the machine (WASH) and how many minutes it needs on the table (IRON).\n\nThe machine can wash only one order at a time, and on the table only one order can be ironed at a time. But while one order is on the table, another one can be in the machine. An order that has started is never stopped. A washed order can wait in a basket as long as needed before it is ironed. The owner, Hetal, can choose the order of the work freely.\n\nHetal has ONE COUPON from the hotel next door. The hotel irons exactly one of the orders for free with its own machine. For this order the IRON time is simply gone. It is finished as soon as it is washed, and it never needs the table. The coupon must be used today, for one order that Hetal can choose. The soap smells of roses.\n\nThe work starts at minute 0. It ends when all orders are finished. Find the smallest number of minutes after which all N orders can be finished.",
  "plain": "N jobs go through machine 1 and then machine 2, with the times A and B. You choose the order. For exactly one job of your choice B becomes 0. Find the smallest time after which all jobs are done.",
  "note": "The coupon is not always best for the order with the longest IRON time. It depends on where the table must work without a break.",
  "input": "Line 1: N, the number of orders.\nNext N lines: two integers each, WASH and IRON, the minutes in the machine and on the table.",
  "output": "One integer, the smallest number of minutes.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ WASH, IRON ≤ 1000000000",
  "explain": "The orders are (3, 6), (5, 2) and (4, 7).\nUse the coupon for the third order. Then the table needs only 6 + 2 = 8 minutes.\nWash the first order from 0 to 3, and iron it from 3 to 9. Wash the second order from 3 to 8, and iron it from 9 to 11.\nWash the third order from 8 to 12, and then it is finished.\nThe machine alone needs 3 + 5 + 4 = 12 minutes, so nothing can be faster than 12.",
  "tests": [
   {
    "input": "3\n3 6\n5 2\n4 7",
    "output": "12"
   },
   {
    "input": "2\n1 10\n1 9",
    "output": "10"
   }
  ],
  "approach": [
   "First think about the work without a coupon. There is a known best order, called Johnson's Rule. First come the orders with WASH < IRON, sorted by WASH going up. Then come the others, sorted by IRON going down.",
   "For a fixed order the end time is the largest value of (WASH times of the orders 1 to j) + (IRON times of the orders j to N), over all j.",
   "An order with the coupon has IRON 0, so it moves to the very end. The other orders keep their places.",
   "If order i gets the coupon, every value with j < i loses the IRON time of i, and every value with j > i loses the WASH time of i. The last place gives the sum of all WASH times.",
   "Prepare the largest value from the front and from the back. Then each i can be tested in one step."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    jobs = list(zip(data[1::2], data[2::2]))\n    jobs = sorted(j for j in jobs if j[0] < j[1]) + sorted((j for j in jobs if j[0] >= j[1]), key=lambda j: -j[1])\n    n = len(jobs)\n    washed = 0\n    iron = sum(b for _, b in jobs)\n    value = []\n    for a, b in jobs:\n        washed += a\n        value.append(washed + iron)\n        iron -= b\n    back = [0] * (n + 1)\n    for i in range(n - 1, -1, -1):\n        back[i] = max(back[i + 1], value[i])\n    best = 10 ** 18\n    front = 0\n    for i, (a, b) in enumerate(jobs):\n        best = min(best, max(washed, front - b, back[i + 1] - a))\n        front = max(front, value[i])\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[][] jobs = new int[n][];\n        long washed = 0, iron = 0;\n        for (int i = 0; i < n; i++) {\n            jobs[i] = new int[]{next(), next()};\n            iron += jobs[i][1];\n        }\n        Arrays.sort(jobs, (p, q) -> {\n            boolean x = p[0] < p[1], y = q[0] < q[1];\n            if (x != y) return x ? -1 : 1;\n            return x ? Integer.compare(p[0], q[0]) : Integer.compare(q[1], p[1]);\n        });\n        long[] value = new long[n], back = new long[n + 1];\n        for (int i = 0; i < n; i++) {\n            washed += jobs[i][0];\n            value[i] = washed + iron;\n            iron -= jobs[i][1];\n        }\n        for (int i = n - 1; i >= 0; i--) back[i] = Math.max(back[i + 1], value[i]);\n        long best = Long.MAX_VALUE, front = 0;\n        for (int i = 0; i < n; i++) {\n            best = Math.min(best, Math.max(washed, Math.max(front - jobs[i][1], back[i + 1] - jobs[i][0])));\n            front = Math.max(front, value[i]);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "empty-the-water-towers",
  "title": "Empty the water towers",
  "slot": "medium",
  "topic": "Dynamic programming over heights",
  "asked": [
   {
    "when": "1 December 2025",
    "role": "SP, preparation site",
    "what": "The same question with N up to 100000",
    "source": "PrepInsta",
    "url": "https://prepinsta.com/infosys-sp-and-dse/specialist-programmer/coding-questions/"
   },
   {
    "when": "9 August 2021",
    "role": "Online coding round, 3 questions",
    "what": "Make all numbers 0: subtract 1 from a whole piece for the cost X, or set one number to 0 for the cost Y",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1392804/"
   }
  ],
  "statement": "Along a canal in Punjab stand N water tanks in one row. In each tank the water has a certain height, a whole number of centimetres. The canal will be cleaned, so ALL tanks must be EMPTY in the evening. The engineer, Gurpreet, has two tools.\n\nThe first tool is a LONG PIPE. Gurpreet chooses some tanks that stand directly beside each other, without a gap, and connects them. It can also be only one tank. Then the water in EACH of these tanks goes down by exactly 1 centimetre. This costs X rupees, no matter how many tanks are connected. The pipe cannot be used if one of the connected tanks is already EMPTY, because then it would suck in air and break.\n\nThe second tool is a BIG PUMP. It empties ONE tank completely, no matter how much water is in it. This costs Y rupees for each tank. Both tools can be used as often as needed and in any order. The water goes to the fields of a farmer who is very happy about it.\n\nFind the smallest number of rupees that is enough to empty all tanks.",
  "plain": "Make all numbers of a list 0. You can subtract 1 from every number of a group of neighbours for the cost X, but only if all of them are above 0. You can also set one number to 0 for the cost Y. Print the smallest total cost.",
  "note": "A high tank between low ones can first be used with the LONG PIPE together with its neighbours, and get the BIG PUMP at the end.",
  "input": "Line 1: N, the number of tanks.\nLine 2: X, the cost of using the LONG PIPE once.\nLine 3: Y, the cost of using the BIG PUMP once.\nNext N lines: one integer each, the height of the water in a tank, in the order of the row.",
  "output": "One integer, the smallest number of rupees.",
  "constraints": "1 ≤ N ≤ 3000\n1 ≤ X ≤ 1000\n1 ≤ Y ≤ 100000\n0 ≤ height ≤ 100",
  "explain": "The heights are 2, 9, 2 and 1. The pipe costs 3 and the pump costs 5.\nUse the pipe for all four tanks. The heights are 1, 8, 1 and 0, and this costs 3.\nUse the pipe for the first three tanks. The heights are 0, 7, 0 and 0, and this costs 3 again.\nThen empty the second tank with the pump for 5 rupees.\nThe total is 3 + 3 + 5 = 11.",
  "tests": [
   {
    "input": "4\n3\n5\n2\n9\n2\n1",
    "output": "11"
   },
   {
    "input": "2\n10\n1\n4\n0",
    "output": "1"
   }
  ],
  "approach": [
   "For each tank choose how many times the pipe is used on it. Call this number c. It can be at most the height of the tank.",
   "If c is equal to the height, the tank is empty. If c is smaller, the pump must do the rest for Y rupees.",
   "If the tank before has the number d, then only the part of c that is larger than d needs new pipe uses. The others can simply be made longer. So the cost is X for every step up from d to c, and going down is free.",
   "Let best[c] be the smallest cost up to this tank with the number c.",
   "For the next tank take the smallest value from above, or go up from below with X per step. Two passes over the heights are enough."
  ],
  "complexity": "O(N × H) time for the largest height H, O(H) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    x, y = data[1], data[2]\n    best = [0]\n    for height in data[3:]:\n        if len(best) <= height:\n            best += [best[-1] + x * (i + 1) for i in range(height + 1 - len(best))]\n        for c in range(len(best) - 2, -1, -1):\n            if best[c + 1] < best[c]:\n                best[c] = best[c + 1]\n        for c in range(1, height + 1):\n            if best[c - 1] + x < best[c]:\n                best[c] = best[c - 1] + x\n        best = [b + y for b in best[:height]] + [best[height]]\n    print(min(best))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long x = next(), y = next();\n        long big = Long.MAX_VALUE / 4;\n        long[] best = new long[101];\n        Arrays.fill(best, big);\n        best[0] = 0;\n        while (n-- > 0) {\n            int height = next();\n            for (int c = 99; c >= 0; c--) best[c] = Math.min(best[c], best[c + 1]);\n            for (int c = 1; c <= 100; c++) best[c] = Math.min(best[c], best[c - 1] + x);\n            for (int c = 0; c < height; c++) best[c] += y;\n            for (int c = height + 1; c <= 100; c++) best[c] = big;\n        }\n        long answer = big;\n        for (long b : best) answer = Math.min(answer, b);\n        System.out.println(answer);\n    }\n}"
  }
 }
];
