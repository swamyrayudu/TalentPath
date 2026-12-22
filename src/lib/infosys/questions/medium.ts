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
   },
   {
    "input": "1\n4\n4\n2\n1 4\n1 8",
    "output": "0"
   },
   {
    "input": "4\n1\n6\n10\n15\n30\n5\n4 1000000\n4 999999\n1 7\n2 7\n3 7",
    "output": "4"
   },
   {
    "input": "40\n3\n60\n264\n192\n120\n324\n252\n180\n108\n312\n240\n168\n96\n300\n228\n156\n84\n288\n216\n144\n72\n276\n204\n132\n60\n264\n192\n120\n324\n252\n180\n108\n312\n240\n168\n96\n300\n228\n156\n84\n288\n40\n1 15\n8 84\n15 36\n22 48\n29 54\n36 120\n3 84\n10 24\n17 90\n24 123\n31 108\n38 60\n5 156\n12 78\n19 30\n26 192\n33 48\n40 114\n7 231\n14 18\n21 84\n28 264\n35 102\n2 54\n9 300\n16 72\n23 24\n30 339\n37 42\n4 108\n11 372\n18 126\n25 78\n32 408\n39 96\n6 48\n13 447\n20 66\n27 18\n34 480",
    "output": "40"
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
   },
   {
    "input": "1\n9",
    "output": "0"
   },
   {
    "input": "5\n1000000000\n0\n1000000000\n0\n1000000000",
    "output": "10000000000"
   },
   {
    "input": "80\n0\n856\n703\n550\n397\n244\n91\n947\n794\n641\n488\n335\n182\n29\n885\n732\n579\n426\n273\n120\n976\n823\n670\n517\n364\n211\n58\n914\n761\n608\n455\n302\n149\n1005\n852\n699\n546\n393\n240\n87\n943\n790\n637\n484\n331\n178\n25\n881\n728\n575\n422\n269\n116\n972\n819\n666\n513\n360\n207\n54\n910\n757\n604\n451\n298\n145\n1001\n848\n695\n542\n389\n236\n83\n939\n786\n633\n480\n327\n174\n21",
    "output": "2875081"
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
   },
   {
    "input": "5\n1",
    "output": "0"
   },
   {
    "input": "2\n0000000100",
    "output": "6"
   },
   {
    "input": "9\n111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110011111001111100111110",
    "output": "46"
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
   },
   {
    "input": "1 1 3\n7\n2",
    "output": "7"
   },
   {
    "input": "1 5 1\n1 50 50 50 1\n50 1 1 1 50",
    "output": "107"
   },
   {
    "input": "12 14 15\n1 18 69 65 6 70 79 33 21 43 10 11 46 26\n32 50 13 10 41 17 27 71 60 83 51 53 89 70\n63 82 46 44 76 53 64 20 10 34 3 6 43 25\n5 25 79 78 22 89 12 58 49 74 44 48 86 69\n36 57 23 23 57 36 49 7 88 25 85 1 40 24\n67 89 56 57 3 72 86 45 38 65 37 43 83 68\n9 32 89 2 38 19 34 83 77 16 78 85 37 23\n40 64 33 36 73 55 71 32 27 56 30 38 80 67\n71 7 66 70 19 2 19 70 66 7 71 80 34 22\n13 39 10 15 54 38 56 19 16 47 23 33 77 66\n44 71 43 49 89 74 4 57 55 87 64 75 31 21\n75 14 76 83 35 21 41 6 5 38 16 28 74 65\n17 46 20 28 70 57 78 44 44 78 57 70 28 20\n48 78 53 62 16 4 26 82 83 29 9 23 71 64\n79 21 86 7 51 40 63 31 33 69 50 65 25 19\n21 53 30 41 86 76 11 69 72 20 2 18 68 63\n52 85 63 75 32 23 48 18 22 60 43 60 22 18\n83 28 7 20 67 59 85 56 61 11 84 13 65 62\n25 60 40 54 13 6 33 5 11 51 36 55 19 17\n56 3 73 88 48 42 70 43 50 2 77 8 62 61\n87 35 17 33 83 78 18 81 89 42 29 50 16 16\n29 67 50 67 29 25 55 30 39 82 70 3 59 60\n60 10 83 12 64 61 3 68 78 33 22 45 13 15\n2 42 27 46 10 8 40 17 28 73 63 87 56 59",
    "output": "724"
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
   },
   {
    "input": "1\n0",
    "output": "1"
   },
   {
    "input": "6\n1\n3\n2\n7\n0\n5",
    "output": "18"
   },
   {
    "input": "100\n20\n33\n46\n22\n35\n48\n24\n37\n50\n26\n39\n52\n28\n41\n54\n30\n43\n56\n32\n45\n21\n34\n47\n23\n36\n49\n25\n38\n51\n27\n40\n53\n29\n42\n55\n31\n44\n20\n33\n46\n22\n35\n48\n24\n37\n50\n26\n39\n52\n28\n41\n54\n30\n43\n56\n32\n45\n21\n34\n47\n23\n36\n49\n25\n38\n51\n27\n40\n53\n29\n42\n55\n31\n44\n20\n33\n46\n22\n35\n48\n24\n37\n50\n26\n39\n52\n28\n41\n54\n30\n43\n56\n32\n45\n21\n34\n47\n23\n36\n49",
    "output": "421066171"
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
   },
   {
    "input": "1\n0\n9",
    "output": "9"
   },
   {
    "input": "4\n5000\n0\n1000000000\n1\n0",
    "output": "1000018977"
   },
   {
    "input": "60\n700000\n331\n105060\n209789\n314518\n419247\n523976\n628705\n733434\n838163\n942892\n47618\n152347\n257076\n361805\n466534\n571263\n675992\n780721\n885450\n990179\n94905\n199634\n304363\n409092\n513821\n618550\n723279\n828008\n932737\n37463\n142192\n246921\n351650\n456379\n561108\n665837\n770566\n875295\n980024\n84750\n189479\n294208\n398937\n503666\n608395\n713124\n817853\n922582\n27308\n132037\n236766\n341495\n446224\n550953\n655682\n760411\n865140\n969869\n74595\n179324",
    "output": "33005754"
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
   },
   {
    "input": "1\n1\n3\n0\n4",
    "output": "0"
   },
   {
    "input": "3\n2\n0\n7\n7\n8\n8\n7",
    "output": "2"
   },
   {
    "input": "40\n45\n11\n0\n389\n778\n154\n543\n932\n308\n697\n73\n462\n851\n227\n616\n1005\n381\n770\n146\n535\n924\n300\n689\n65\n454\n843\n219\n608\n997\n373\n762\n138\n527\n916\n292\n681\n57\n446\n835\n211\n600\n989\n7\n578\n136\n707\n265\n836\n394\n965\n523\n81\n652\n210\n781\n339\n910\n468\n26\n597\n155\n726\n284\n855\n413\n984\n542\n100\n671\n229\n800\n358\n929\n487\n45\n616\n174\n745\n303\n874\n432\n1003\n561\n119\n690\n248\n819",
    "output": "24"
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
   },
   {
    "input": "1 1 0\n101",
    "output": "101"
   },
   {
    "input": "1 100 250\n1111100",
    "output": "0000111"
   },
   {
    "input": "3 7 260\n110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001110111011000001",
    "output": "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111"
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
   },
   {
    "input": "3\n3\n100\n8\n2\n5",
    "output": "8"
   },
   {
    "input": "6\n2\n0\n5\n5\n5\n5\n5\n5",
    "output": "15"
   },
   {
    "input": "70\n9\n13\n1\n54\n10\n63\n19\n72\n28\n81\n37\n90\n46\n2\n55\n11\n64\n20\n73\n29\n82\n38\n91\n47\n3\n56\n12\n65\n21\n74\n30\n83\n39\n92\n48\n4\n57\n13\n66\n22\n75\n31\n84\n40\n93\n49\n5\n58\n14\n67\n23\n76\n32\n85\n41\n94\n50\n6\n59\n15\n68\n24\n77\n33\n86\n42\n95\n51\n7\n60\n16\n69",
    "output": "494"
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
   },
   {
    "input": "2\n3\n1\n2",
    "output": "0"
   },
   {
    "input": "1\n2\n17",
    "output": "5"
   },
   {
    "input": "50\n180\n1\n7718\n5462\n3206\n950\n8667\n6411\n4155\n1899\n9616\n7360\n5104\n2848\n592\n8309\n6053\n3797\n1541\n9258\n7002\n4746\n2490\n234\n7951\n5695\n3439\n1183\n8900\n6644\n4388\n2132\n9849\n7593\n5337\n3081\n825\n8542\n6286\n4030\n1774\n9491\n7235\n4979\n2723\n467\n8184\n5928\n3672\n1416\n9133",
    "output": "1220"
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
   },
   {
    "input": "1\n8 0",
    "output": "0"
   },
   {
    "input": "4\n6 5\n6 -5\n0 3\n1000000000 -3",
    "output": "3000000000"
   },
   {
    "input": "60\n0 -1\n677 1\n345 -38\n13 38\n690 -25\n358 25\n26 -12\n703 12\n371 -49\n39 49\n716 -36\n384 36\n52 -23\n729 23\n397 -10\n65 10\n742 -47\n410 47\n78 -34\n755 34\n423 -21\n91 21\n768 -8\n436 8\n104 -45\n781 45\n449 -32\n117 32\n794 -19\n462 19\n130 -6\n807 6\n475 -43\n143 43\n820 -30\n488 30\n156 -17\n833 17\n501 -4\n169 4\n846 -41\n514 41\n182 -28\n859 28\n527 -15\n195 15\n872 -2\n540 2\n208 -39\n885 39\n553 -26\n221 26\n898 -13\n566 13\n234 -50\n911 50\n579 -37\n247 37\n924 -24\n592 24",
    "output": "26015"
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
   },
   {
    "input": "1\n1\n7",
    "output": "1"
   },
   {
    "input": "40\n3\n20\n9\n1",
    "output": "2"
   },
   {
    "input": "9871\n45\n60\n67\n74\n81\n88\n95\n102\n109\n116\n123\n130\n137\n144\n151\n158\n165\n172\n179\n186\n193\n200\n207\n214\n221\n228\n235\n242\n249\n256\n263\n270\n277\n284\n291\n298\n305\n312\n319\n326\n333\n340\n347\n354\n361\n368",
    "output": "15"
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
   },
   {
    "input": "1\nxyz\nzyx",
    "output": "1"
   },
   {
    "input": "3\na\naa\naaa\naaaaaaa",
    "output": "3"
   },
   {
    "input": "6\nab\ncab\nbbca\ncc\nacbacb\nb\nabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacbabcabbbcabcacccabbacb",
    "output": "96"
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
   },
   {
    "input": "1\n4\n8",
    "output": "0"
   },
   {
    "input": "2\n5\n9\n12",
    "output": "9"
   },
   {
    "input": "60\n6001\n400\n789\n677\n565\n453\n842\n730\n618\n506\n895\n783\n671\n559\n447\n836\n724\n612\n500\n889\n777\n665\n553\n441\n830\n718\n606\n494\n883\n771\n659\n547\n435\n824\n712\n600\n488\n877\n765\n653\n541\n429\n818\n706\n594\n482\n871\n759\n647\n535\n423\n812\n700\n588\n476\n865\n753\n641\n529\n417\n806",
    "output": "6001"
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
   },
   {
    "input": "5\n1\n0\n0\n0\n0\n0",
    "output": "5"
   },
   {
    "input": "4\n1\n6\n6\n6\n6",
    "output": "1"
   },
   {
    "input": "200\n3\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180\n30\n130\n20\n160\n90\n40\n10\n0\n10\n40\n90\n160\n20\n130\n30\n180\n120\n80\n60\n60\n80\n120\n180",
    "output": "35"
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
   },
   {
    "input": "1\n1 1000000000",
    "output": "1"
   },
   {
    "input": "4\n7 1\n2 6\n5 3\n4 4",
    "output": "1"
   },
   {
    "input": "90\n0 0\n62 44\n124 88\n186 132\n37 176\n99 23\n161 67\n12 111\n74 155\n136 199\n198 46\n49 90\n111 134\n173 178\n24 25\n86 69\n148 113\n210 157\n61 201\n123 48\n185 92\n36 136\n98 180\n160 27\n222 71\n73 115\n135 159\n197 203\n48 50\n110 94\n172 138\n234 182\n85 226\n147 73\n209 117\n60 161\n122 205\n184 52\n246 96\n97 140\n159 184\n221 228\n72 75\n134 119\n196 163\n47 207\n109 54\n171 98\n233 142\n84 186\n146 230\n208 77\n59 121\n121 165\n183 209\n245 56\n96 100\n158 144\n220 188\n71 232\n133 79\n195 123\n257 167\n108 211\n170 255\n232 102\n83 146\n145 190\n207 234\n269 81\n120 125\n182 169\n244 213\n95 257\n157 104\n219 148\n281 192\n132 236\n194 83\n256 127\n107 171\n169 215\n231 259\n293 106\n144 150\n206 194\n268 238\n119 282\n181 129\n243 173",
    "output": "20"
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
   },
   {
    "input": "1\n1\n1000000000",
    "output": "1000000000"
   },
   {
    "input": "7\n2\n8\n8\n8\n8\n3\n3\n3",
    "output": "8 3"
   },
   {
    "input": "150\n6\n100\n100\n101\n103\n105\n108\n112\n116\n104\n110\n116\n106\n114\n105\n114\n107\n100\n111\n106\n101\n114\n111\n108\n106\n105\n104\n104\n105\n106\n108\n111\n114\n101\n106\n111\n100\n107\n114\n105\n114\n106\n116\n110\n104\n116\n112\n108\n105\n103\n101\n100\n100\n100\n101\n103\n105\n108\n112\n116\n104\n110\n116\n106\n114\n105\n114\n107\n100\n111\n106\n101\n114\n111\n108\n106\n105\n104\n104\n105\n106\n108\n111\n114\n101\n106\n111\n100\n107\n114\n105\n114\n106\n116\n110\n104\n116\n112\n108\n105\n103\n101\n100\n100\n100\n101\n103\n105\n108\n112\n116\n104\n110\n116\n106\n114\n105\n114\n107\n100\n111\n106\n101\n114\n111\n108\n106\n105\n104\n104\n105\n106\n108\n111\n114\n101\n106\n111\n100\n107\n114\n105\n114\n106\n116\n110\n104\n116\n112\n108\n105",
    "output": "105 106 114 108 116 111"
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
   },
   {
    "input": "1\n1\n0",
    "output": "0"
   },
   {
    "input": "6\n1\n1\n4\n1\n1\n0\n0",
    "output": "2"
   },
   {
    "input": "200\n4\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9\n5\n12\n8\n4\n11\n7\n3\n10\n6\n2\n9",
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
   },
   {
    "input": "1\n1000000000000",
    "output": "999999999999"
   },
   {
    "input": "5\n101\n11\n9\n1991\n1000",
    "output": "3117"
   },
   {
    "input": "80\n6\n97\n248\n9199\n8150\n757101\n6106052\n5455003\n634803954\n7464152905\n8293501856\n9122850807\n8\n9\n660\n6611\n95562\n944513\n8293464\n57642415\n586991366\n7416340317\n18245689268\n19075038219\n10\n21\n72\n4023\n82974\n131925\n480876\n9829827\n539178778\n7368527729\n28197876680\n29027225631\n2\n33\n484\n1435\n70386\n319337\n2668288\n62017239\n491366190\n7320715141\n38150064092\n38979413043\n4\n45\n896\n8847\n57798\n506749\n4855700\n14204651\n443553602\n7272902553\n48102251504\n48931600455\n6\n57\n308\n6259\n45210\n694161\n7043112\n66392063\n395741014\n7225089965\n58054438916\n58883787867\n8\n69\n720\n3671\n32622\n881573\n9230524\n18579475",
    "output": "450500590579"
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
   },
   {
    "input": "1\n2\n9\n4",
    "output": "2"
   },
   {
    "input": "10\n3\n8\n12\n4",
    "output": "8119"
   },
   {
    "input": "120\n80\n1\n6\n12\n18\n9\n30\n36\n42\n17\n54\n60\n66\n25\n78\n84\n90\n33\n102\n108\n114\n41\n126\n132\n138\n49\n150\n156\n162\n57\n174\n180\n186\n65\n198\n204\n210\n73\n222\n228\n234\n81\n246\n252\n258\n89\n270\n276\n282\n97\n294\n300\n306\n105\n318\n324\n330\n113\n342\n348\n354\n121\n366\n372\n378\n129\n390\n396\n402\n137\n414\n420\n426\n145\n438\n444\n450\n153\n462\n468\n474",
    "output": "470120185"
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
   },
   {
    "input": "3\n3\n7\n-7\n-7\n0",
    "output": "1"
   },
   {
    "input": "4\n2\n1\n-1000000000\n1000000000\n-1000000000\n5",
    "output": "6"
   },
   {
    "input": "120\n4\n11\n-26\n5\n-17\n14\n-8\n23\n1\n-21\n10\n-12\n19\n-3\n-25\n6\n-16\n15\n-7\n24\n2\n-20\n11\n-11\n20\n-2\n-24\n7\n-15\n16\n-6\n25\n3\n-19\n12\n-10\n21\n-1\n-23\n8\n-14\n17\n-5\n26\n4\n-18\n13\n-9\n22\n0\n-22\n9\n-13\n18\n-4\n-26\n5\n-17\n14\n-8\n23\n1\n-21\n10\n-12\n19\n-3\n-25\n6\n-16\n15\n-7\n24\n2\n-20\n11\n-11\n20\n-2\n-24\n7\n-15\n16\n-6\n25\n3\n-19\n12\n-10\n21\n-1\n-23\n8\n-14\n17\n-5\n26\n4\n-18\n13\n-9\n22\n0\n-22\n9\n-13\n18\n-4\n-26\n5\n-17\n14\n-8\n23\n1\n-21\n10\n-12\n19\n-3\n-25\n6",
    "output": "678"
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
   },
   {
    "input": "1 3\nXWX",
    "output": "0"
   },
   {
    "input": "2 2\nDX\nXT",
    "output": "-1"
   },
   {
    "input": "20 30\nWDTDDDDDDDDDDXDDDDDTDDDDDDXDDD\nDDDDDDDDDXDTDDDDDDDDDDXDDDDDTD\nDDDTDXDDDDDDDDDDDDXDTDDDDDDDDD\nDXDDDDDDDDDDTDXDDDDDDDDDDDDXDT\nDDDDTDDDDDXDDDDDDDDDDTDXDDDDDD\nDDDDDDXDDDDDDTDDDDDXDDDDDDDDDD\nDDXDDTDDDDDDDDDXDDDDDDTDDDDDXD\nDDDDDDDDDDDXDDTDDDDDDDDDXDDDDD\nDDDDDDTXDDDDDDDDDDDDXDDTDDDDDD\nDDDXDDDDDDDDDDDTXDDDDDDDDDDDDX\nDDDDDDDTDDDDXDDDDDDDDDDDTXDDDD\nDDDDDDDDXDDDDDDDTDDDDXDDDDDDDD\nDDDDXDDDTDDDDDDDDXDDDWDDDTDDDD\nXDDDDDDDDDDDDXDDDTDDDDDDDDXDDD\nDDDDDDDDDXDDDDDDDDDDDDXDDDTDDD\nDTDDDXDDDDDDDDDDDDXDDDDDDDDDDD\nDXDDDDDDDDTDDDXDDDDDDDDDDDDXDD\nDDTDDDDDDDXDDDDDDDDTDDDXDDDDDD\nDDDDDDXDDDDTDDDDDDDXDDDDDDDDTD\nDDXTDDDDDDDDDDDXDDDDTDDDDDDDXD",
    "output": "23"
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
   },
   {
    "input": "1\n10",
    "output": "10"
   },
   {
    "input": "4\n4\n3\n2\n1",
    "output": "30"
   },
   {
    "input": "120\n1\n98\n195\n81\n178\n64\n161\n47\n144\n30\n127\n13\n110\n207\n93\n190\n76\n173\n59\n156\n42\n139\n25\n122\n8\n105\n202\n88\n185\n71\n168\n54\n151\n37\n134\n20\n117\n3\n100\n197\n83\n180\n66\n163\n49\n146\n32\n129\n15\n112\n209\n95\n192\n78\n175\n61\n158\n44\n141\n27\n124\n10\n107\n204\n90\n187\n73\n170\n56\n153\n39\n136\n22\n119\n5\n102\n199\n85\n182\n68\n165\n51\n148\n34\n131\n17\n114\n211\n97\n194\n80\n177\n63\n160\n46\n143\n29\n126\n12\n109\n206\n92\n189\n75\n172\n58\n155\n41\n138\n24\n121\n7\n104\n201\n87\n184\n70\n167\n53\n150",
    "output": "120484"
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
   },
   {
    "input": "1\n1\n1\n1",
    "output": "1"
   },
   {
    "input": "5\n1\n3\n1\n1\n0\n1\n1",
    "output": "4"
   },
   {
    "input": "150\n5\n3\n2\n4\n1\n5\n0\n1\n4\n0\n0\n0\n1\n5\n2\n1\n3\n0\n2\n0\n0\n3\n0\n4\n3\n4\n0\n4\n2\n2\n4\n0\n0\n5\n0\n0\n0\n4\n4\n0\n1\n0\n0\n0\n2\n0\n0\n0\n0\n3\n0\n0\n1\n4\n0\n0\n0\n1\n5\n2\n1\n3\n0\n2\n0\n0\n3\n0\n4\n3\n4\n0\n4\n2\n2\n4\n0\n0\n5\n0\n0\n0\n4\n4\n0\n1\n0\n0\n0\n2\n0\n0\n0\n0\n3\n0\n0\n1\n4\n0\n0\n0\n1\n5\n2\n1\n3\n0\n2\n0\n0\n3\n0\n4\n3\n4\n0\n4\n2\n2\n4\n0\n0\n5\n0\n0\n0\n4\n4\n0\n1\n0\n0\n0\n2\n0\n0\n0\n0\n3\n0\n0\n1\n4\n0\n0\n0\n1\n5\n2\n1\n3\n0\n2\n0\n0",
    "output": "91"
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
   },
   {
    "input": "2\n0\n60 1000000000\n1 1000000000",
    "output": "2000000000"
   },
   {
    "input": "3\n0\n1 5\n1 9\n1 7",
    "output": "9"
   },
   {
    "input": "50\n12\n2\n5\n8\n11\n14\n17\n20\n23\n26\n29\n32\n35\n1 1\n18 264\n35 527\n11 790\n28 56\n4 319\n21 582\n38 845\n14 111\n31 374\n7 637\n24 900\n41 166\n17 429\n34 692\n10 955\n27 221\n3 484\n20 747\n37 13\n13 276\n30 539\n6 802\n23 68\n40 331\n16 594\n33 857\n9 123\n26 386\n2 649\n19 912\n36 178\n12 441\n29 704\n5 967\n22 233\n39 496\n15 759\n32 25\n8 288\n25 551\n1 814\n18 80\n35 343\n11 606\n28 869\n4 135\n21 398\n38 661\n14 924",
    "output": "19232"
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
 }
];
