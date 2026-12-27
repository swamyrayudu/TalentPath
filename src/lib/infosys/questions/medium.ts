import type { InfyQuestion } from '../types';

/** Our own wording and numbers. Every answer was produced by running the solutions. */
export const MEDIUM: InfyQuestion[] = [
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
  "slug": "deep-stations-of-the-metro",
  "title": "Deep stations of the metro",
  "slot": "medium",
  "topic": "Next higher value with a stack, equal values",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A new metro line in Jabalpur has N stations. They lie one after another below a long road and have the numbers 1 to N. The builders could not dig everywhere in the same way, because there is hard rock in many places. So every station has its own DEPTH, a whole number of centimetres below the road. Many stations can have the same DEPTH.\n\nThe engineer Keerthana has to test the air pipes. She always tests a STRETCH. This is a group of two or more stations that follow each other on the line, without leaving out a station between them. So a STRETCH has a first station and a last station, and these are two different stations. The whole line is a STRETCH too, if it has at least two stations. The first metro train will be painted blue.\n\nThe big fan for a test is heavy and needs a lift shaft. It can only stand at one of the two ends of the STRETCH, in the first station or in the last station. The air is cold and heavy, so the fan must stand as deep as possible. No station of the STRETCH may have a greater DEPTH than the station with the fan. It does not matter if other stations have the same DEPTH as the station with the fan.\n\nA STRETCH is called READY if the fan can stand in its first station or in its last station by this rule. If both ends are possible, the STRETCH is still only one READY STRETCH. Two STRETCHES are different if they have a different first station or a different last station.\n\nFind the number of READY STRETCHES on the line.",
  "plain": "You have a row of N numbers. Look at every group of at least two neighbouring numbers. The group is READY if its largest number stands at the first place or at the last place of the group. The same largest number can also stand at other places of the group. Count the READY groups. A group counts once, also if both ends are fine.",
  "note": "If the largest number stands at both ends, the group still counts only once. And it is fine if the same largest number stands in the middle too.",
  "input": "Line 1: N, the number of stations.\nNext N lines: one integer each, the DEPTH of station 1, station 2, up to station N.",
  "output": "One integer, the number of READY STRETCHES.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ DEPTH ≤ 1000000000",
  "explain": "The DEPTHS are 3, 5, 2, 5, 1. There are 10 STRETCHES.\nAll 4 STRETCHES with two stations are READY.\nWith three stations: 5 2 5 is READY. 3 5 2 and 2 5 1 have the 5 in the middle, so they are not READY.\nWith four stations: 3 5 2 5 has a 5 at the last place, and 5 2 5 1 has a 5 at the first place. Both are READY.\nThe whole line 3 5 2 5 1 is not READY. The answer is 4 + 1 + 2 = 7.",
  "tests": [
   {
    "input": "5\n3\n5\n2\n5\n1",
    "output": "7"
   },
   {
    "input": "4\n2\n9\n9\n4",
    "output": "5"
   }
  ],
  "approach": [
   "Count three things: the groups with a largest number at the first place, the groups with a largest number at the last place, and the groups with a largest number at both places. The answer is the first plus the second minus the third.",
   "For the first count, find for each station the next station to the right that is really deeper. All groups that begin here and end before that station are fine. The second count is the same from the other side.",
   "For the third count, the two ends have the same DEPTH and no station between them is deeper.",
   "Go from left to right and keep only the stations that no later station has beaten yet. Their depths never go up. Put equal depths together with their number.",
   "A new station first throws out all smaller depths. If the same depth is then at the end of the list, each station in it makes one group for the third count."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    a = data[1:1 + n]\n    total = 0\n    stack = []               # places, their depths never go up\n    for i in range(n):\n        while stack and a[stack[-1]] < a[i]:\n            j = stack.pop()\n            total += i - j - 1          # groups that begin at j\n        stack.append(i)\n    for j in stack:\n        total += n - j - 1\n    depth = []\n    many = []\n    place = []               # place of the newest station with this depth\n    for i in range(n):\n        v = a[i]\n        while depth and depth[-1] < v:\n            depth.pop()\n            many.pop()\n            place.pop()\n        if depth and depth[-1] == v:\n            total -= many[-1]           # both ends have the same depth\n            many[-1] += 1\n            left = place[-2] if len(place) > 1 else -1\n        else:\n            left = place[-1] if place else -1\n            depth.append(v)\n            many.append(1)\n            place.append(i)\n        place[-1] = i\n        total += i - left - 1           # groups that end at i\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        long total = 0;\n        int[] stack = new int[n];\n        int size = 0;\n        // groups with a largest number at the first place\n        for (int i = n - 1; i >= 0; i--) {\n            while (size > 0 && a[stack[size - 1]] <= a[i]) size--;\n            int right = size > 0 ? stack[size - 1] : n;\n            total += right - i - 1;\n            stack[size++] = i;\n        }\n        // groups with a largest number at the last place\n        size = 0;\n        for (int i = 0; i < n; i++) {\n            while (size > 0 && a[stack[size - 1]] <= a[i]) size--;\n            int left = size > 0 ? stack[size - 1] : -1;\n            total += i - left - 1;\n            stack[size++] = i;\n        }\n        // groups with a largest number at both places were counted two times\n        int[] many = new int[n];\n        size = 0;\n        for (int i = 0; i < n; i++) {\n            while (size > 0 && a[stack[size - 1]] < a[i]) size--;\n            if (size > 0 && a[stack[size - 1]] == a[i]) {\n                total -= many[size - 1]++;\n            } else {\n                stack[size] = i;\n                many[size++] = 1;\n            }\n        }\n        System.out.println(total);\n    }\n}"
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
  "slug": "slices-of-the-tea-belt",
  "title": "Slices of the tea belt",
  "slot": "medium",
  "topic": "Moving window, exactly K different values",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the auction hall of Valparai, N chests of tea stand in one row on a long belt. Every chest has a GARDEN NUMBER on its side. Chests with the same GARDEN NUMBER come from the same garden, and they can stand far apart in the row. The hall also has a scale, but the weight of the chests is not important today.\n\nA buyer never takes single chests from here and there. He takes a SLICE. A SLICE is one or more chests that stand next to each other in the row, without leaving out a chest between them. One chest alone is a SLICE, and the whole row is a SLICE too.\n\nTwo wishes come from Farzana, the most careful buyer in the hall. She wants to mix her own tea, and her recipe needs chests from exactly K different gardens, not fewer and not more. It does not matter how many chests come from each of these gardens. A SLICE with this property is called BLENDED.\n\nHer second wish is about her home. Her family lives beside garden X, and she never buys tea without something from there. A BLENDED SLICE that has at least one chest with the GARDEN NUMBER X is called DEAR. Garden X is then one of the K gardens of the SLICE.\n\nTwo SLICES are different if they begin at different places or end at different places, even if the GARDEN NUMBERS in them look the same. Find the number of different DEAR SLICES in the row.",
  "plain": "You have a row of N numbers. Count the groups of neighbours that have exactly K different numbers in them and in which the number X comes at least once. Groups at different places count separately, even if they look the same.",
  "note": "X is one of the K different numbers, not an extra one. And exactly K means that a group with fewer different numbers does not count.",
  "input": "Line 1: N, the number of chests.\nLine 2: K, the number of different gardens in the recipe.\nLine 3: X, the GARDEN NUMBER that must be there.\nNext N lines: one integer each, the GARDEN NUMBER of a chest, in the order of the row.",
  "output": "One integer, the number of DEAR SLICES.",
  "constraints": "1 ≤ K ≤ N ≤ 100000\n1 ≤ X ≤ 1000000000\n1 ≤ GARDEN NUMBER ≤ 1000000000",
  "explain": "The row is 5, 3, 5, 5, 8, 3, 3 with K = 2 and X = 5.\nFrom place 1 the DEAR SLICES end at places 2, 3 and 4. From place 2 they end at places 3 and 4. All of them have the gardens 5 and 3.\nFrom place 3 and from place 4 there is one each, both end at place 5 and have the gardens 5 and 8.\nThe SLICES from place 5 to 6 and from place 5 to 7 are BLENDED, but garden 5 is missing.\nSo the answer is 3 + 2 + 1 + 1 = 7.",
  "tests": [
   {
    "input": "7\n2\n5\n5\n3\n5\n5\n8\n3\n3",
    "output": "7"
   },
   {
    "input": "4\n1\n9\n9\n9\n2\n9",
    "output": "4"
   }
  ],
  "approach": [
   "Fix the last chest of the SLICE. When the first chest moves to the left, the number of different gardens can only stay or grow. So the good first chests for exactly K gardens stand side by side.",
   "Find two places for each last chest: the first place from which there are at most K gardens, and the first place from which there are at most K - 1 gardens. The first chests between these two places give exactly K.",
   "Both places only move to the right when the last chest moves to the right. Keep for each of them a table with the count of every garden in its part.",
   "Now the second wish: remember the last place where X stood. The first chest may not stand after this place, so cut the group of good first chests there.",
   "Add up the sizes for all last chests. Do not count single SLICES one by one, there can be billions."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, x = data[:3]\n    a = data[3:3 + n]\n    many = {}\n    few = {}\n    lo = hi = 0          # at most k gardens from lo, at most k - 1 from hi\n    last = -1\n    total = 0\n    for i, v in enumerate(a):\n        many[v] = many.get(v, 0) + 1\n        few[v] = few.get(v, 0) + 1\n        while len(many) > k:\n            w = a[lo]\n            lo += 1\n            if many[w] == 1:\n                del many[w]\n            else:\n                many[w] -= 1\n        while len(few) > k - 1:\n            w = a[hi]\n            hi += 1\n            if few[w] == 1:\n                del few[w]\n            else:\n                few[w] -= 1\n        if v == x:\n            last = i\n        end = min(hi, last + 1)\n        if end > lo:\n            total += end - lo\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        int x = (int) in.nval;\n        int[] a = new int[n];\n        int[] garden = new int[n];\n        HashMap<Integer, Integer> name = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            garden[i] = (int) in.nval;\n            Integer id = name.get(garden[i]);\n            if (id == null) {\n                id = name.size();\n                name.put(garden[i], id);\n            }\n            a[i] = id;\n        }\n        int[] many = new int[n], few = new int[n];\n        int manyKinds = 0, fewKinds = 0, lo = 0, hi = 0, last = -1;\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            if (many[a[i]]++ == 0) manyKinds++;\n            if (few[a[i]]++ == 0) fewKinds++;\n            while (manyKinds > k) if (--many[a[lo++]] == 0) manyKinds--;\n            while (fewKinds > k - 1) if (--few[a[hi++]] == 0) fewKinds--;\n            if (garden[i] == x) last = i;\n            int end = Math.min(hi, last + 1);\n            if (end > lo) total += end - lo;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "costumes-for-the-spring-dance",
  "title": "Costumes for the spring dance",
  "slot": "medium",
  "topic": "Count the wrong places by kind",
  "reported": {
   "when": "6 August 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8444640/"
  },
  "statement": "A dance school in Bolpur shows its spring dance tonight. N dancers stand in one row on the stage, on the places 1 to N. Each dancer wears one of three costumes: A is the amber one, B is the blue one and C is the crimson one. The PRESENT ROW is written as a line of N letters, one letter for each place.\n\nThe teacher Oindrila has drawn another line of N letters. This is the WISHED ROW. For every place it says which costume must be seen there. Both lines have the same number of letters A, the same number of letters B and the same number of letters C. She does not care which dancer stands where. Only the letters are important.\n\nThe dancers keep their costumes on, so they have to change their places. The school helper allows only two kinds of moves. In a SWAP two dancers on any two places exchange their places. A SWAP costs P coins. In a ROUND three dancers on any three places move in a circle: the first one goes to the place of the second one, the second one goes to the place of the third one, and the third one goes to the place of the first one. A ROUND costs Q coins. The two prices are chosen so that two ROUNDS never cost less than three SWAPS. The coins go into a box for new drums.\n\nThe places of the dancers in one move can be far apart. All dancers who are not part of the move stay where they are. The same dancer can be part of more than one move. The moves are made one after another, and there is no limit for their number.\n\nThe BILL is the sum of the coins of all moves. Find the smallest BILL with which the PRESENT ROW can become the WISHED ROW.",
  "plain": "You have two lines of the letters A, B and C, with the same number of each letter in both lines. Change the first line into the second line. You can exchange any two letters for P coins. You can also take three letters and move them in a circle for Q coins. Pay as few coins as possible in total.",
  "note": "Three wrong places can sometimes be repaired with only two SWAPS. One ROUND can be cheaper for them, but not always, because Q can be larger than 2 × P.",
  "input": "Line 1: N, the number of dancers.\nLine 2: P, the coins for one SWAP.\nLine 3: Q, the coins for one ROUND.\nLine 4: the PRESENT ROW, N letters.\nLine 5: the WISHED ROW, N letters.",
  "output": "One integer, the smallest BILL.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ P, Q ≤ 1000000, and 3 × P ≤ 2 × Q",
  "explain": "The PRESENT ROW is ABCAB, the WISHED ROW is BAABC. A SWAP costs 4 and a ROUND costs 6.\nA SWAP of the places 1 and 2 gives BACAB. Now these two places are right. This costs 4.\nPlaces 3, 4 and 5 show C, A, B, but they should show A, B, C. One ROUND can do this for 6 coins: the C goes to place 5, the B goes to place 4 and the A goes to place 3.\nThe BILL is 4 + 6 = 10. With SWAPS alone it would be 3 × 4 = 12.\nNo other list of moves costs less than 10.",
  "tests": [
   {
    "input": "5\n4\n6\nABCAB\nBAABC",
    "output": "10"
   },
   {
    "input": "6\n5\n13\nAABBCC\nBCCAAB",
    "output": "15"
   }
  ],
  "approach": [
   "Look only at the wrong places. Each one has a kind, for example AB: it shows A but should show B. Count the six kinds.",
   "One place of the kind AB and one of the kind BA are repaired together by one SWAP. Make as many such pairs as possible: the smaller one of the two counts, for A and B, for A and C, and for B and C.",
   "This is right because of the prices: three pairs AB and BA, BC and CB, CA and AC could also be repaired by two ROUNDS, but that is never cheaper.",
   "After this, for each two letters only one direction is left. Because both rows have the same letters, the rest must be groups of three: AB, BC and CA, or all of them the other way round.",
   "Each group of three can be repaired with two SWAPS or with one ROUND. Take the cheaper one of 2 × P and Q. Add the coins of the pairs and of the groups."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import Counter\n\n\ndef main():\n    data = sys.stdin.read().split()\n    p, q = int(data[1]), int(data[2])\n    kinds = Counter(zip(data[3], data[4]))\n    bill = 0\n    wrong = 0\n    for x, y in (('A', 'B'), ('A', 'C'), ('B', 'C')):\n        one, two = kinds[(x, y)], kinds[(y, x)]\n        bill += min(one, two) * p\n        wrong += abs(one - two)\n    bill += wrong // 3 * min(2 * p, q)\n    print(bill)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        long p = Long.parseLong(in.readLine().trim());\n        long q = Long.parseLong(in.readLine().trim());\n        String now = in.readLine().trim(), wish = in.readLine().trim();\n        long[][] kinds = new long[3][3];\n        for (int i = 0; i < n; i++) kinds[now.charAt(i) - 'A'][wish.charAt(i) - 'A']++;\n        long bill = 0, wrong = 0;\n        for (int x = 0; x < 3; x++) {\n            for (int y = x + 1; y < 3; y++) {\n                bill += Math.min(kinds[x][y], kinds[y][x]) * p;\n                wrong += Math.abs(kinds[x][y] - kinds[y][x]);\n            }\n        }\n        bill += wrong / 3 * Math.min(2 * p, q);\n        System.out.println(bill);\n    }\n}"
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
  "slug": "masts-in-the-round-field",
  "title": "Masts in the round field",
  "slot": "medium",
  "topic": "Two stacks, twice around the ring",
  "reported": {
   "when": "9 May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The solar plant of Pokaran has a round field. N steel masts stand along its edge in one closed ring, and they have the numbers 1 to N in the direction of the clock. After mast N comes mast 1 again. Each mast has a HEIGHT in centimetres, and more than one mast can have the same HEIGHT. The mirrors in the middle of the field turn slowly with the sun.\n\nBirds like to sit on the masts, and they make the lamps dirty. So the engineer Tasneem wants to watch every mast from another mast that is taller. A camera on the nearest taller mast is no good, because the shadow of that mast disturbs the picture. So she has made a longer rule.\n\nShe starts at a mast M and walks along the edge in the direction of the clock. She goes around once, so she comes to each of the other N - 1 masts exactly one time, and she stops before she is at M again. On this walk she writes down each mast whose HEIGHT is larger than the HEIGHT of M. A mast with the same HEIGHT as M is not written down. The first mast on her list is called the BLOCKER of M, and the second mast on her list is called the GUARD of M. The GUARD can be taller than the BLOCKER, or smaller, or both can have the same HEIGHT.\n\nIf her list has fewer than two masts, M has no GUARD, and then its PRICE is 0. Else the PRICE of M is the HEIGHT of its GUARD, because the cable must go up to the top.\n\nTasneem does this walk for each of the N masts. The BUDGET is the sum of all N PRICES. Find the BUDGET.",
  "plain": "N numbers stand in a circle. For each number go forward around the circle, once, and look for numbers that are strictly larger than it. Skip the first one that you find and take the second one. If there is no second one, take 0. Add up what you took for all N numbers and print the sum.",
  "note": "The GUARD is the second mast on the way that is taller than M. It need not be taller than the BLOCKER. And for the last masts the walk goes on at mast 1.",
  "input": "Line 1: N, the number of masts.\nNext N lines: one integer each, the HEIGHT of mast 1, mast 2, up to mast N.",
  "output": "One integer, the BUDGET.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ HEIGHT ≤ 1000000000",
  "explain": "The HEIGHTS are 4, 2, 5, 3 and 6.\nMast 1 (4): the taller masts on the way are 5 and 6. The GUARD has the HEIGHT 6.\nMast 2 (2): the list is 5, 3, 6, 4. The second one is 3, so the PRICE is 3.\nMast 3 (5): only 6 is taller. The PRICE is 0. Mast 4 (3): after 6 comes mast 1 with 4, so the PRICE is 4.\nMast 5 (6): no mast is taller. The BUDGET is 6 + 3 + 0 + 4 + 0 = 13.",
  "tests": [
   {
    "input": "5\n4\n2\n5\n3\n6",
    "output": "13"
   },
   {
    "input": "6\n3\n3\n7\n3\n7\n1",
    "output": "24"
   }
  ],
  "approach": [
   "Write the ring two times in one row. For mast I only the places before I + N are allowed.",
   "Go through this long row. Keep a stack ONE with the masts that have not met a taller mast yet, and a stack TWO with the masts that have met exactly one.",
   "When a new mast comes, first look at the top of TWO. All masts there that are smaller than the new one have now found their GUARD, so take them away. Add the HEIGHT of the new mast if it is not too far away.",
   "Then take the smaller masts from the top of ONE and put them on TWO, in the same order as they were in ONE. At last put the new mast on ONE.",
   "In both stacks the HEIGHTS never get larger towards the top, so you can stop at the first mast that is not smaller. Each mast is moved only a few times."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    h = data[1:1 + n]\n    row = h + h\n    one = []\n    two = []\n    budget = 0\n    for j, x in enumerate(row):\n        while two and row[two[-1]] < x:\n            i = two.pop()\n            if i < n and j < i + n:\n                budget += x\n        cut = len(one)\n        while cut and row[one[cut - 1]] < x:\n            cut -= 1\n        two.extend(one[cut:])\n        del one[cut:]\n        one.append(j)\n    print(budget)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] h = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            h[i] = (int) in.nval;\n        }\n        int[] one = new int[2 * n], two = new int[2 * n];\n        int a = 0, b = 0;\n        long budget = 0;\n        for (int j = 0; j < 2 * n; j++) {\n            int x = h[j % n];\n            while (b > 0 && h[two[b - 1] % n] < x) {\n                int i = two[--b];\n                if (i < n && j < i + n) budget += x;\n            }\n            int cut = a;\n            while (cut > 0 && h[one[cut - 1] % n] < x) cut--;\n            for (int i = cut; i < a; i++) two[b++] = one[i];\n            a = cut;\n            one[a++] = j;\n        }\n        System.out.println(budget);\n    }\n}"
  }
 },
 {
  "slug": "the-rail-of-the-reading-rooms",
  "title": "The rail of the reading rooms",
  "slot": "medium",
  "topic": "Breadth-first search, every group opened once",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The old library of Tirur has N reading rooms in one long row, numbered from 1 to N. Next to each door hangs a metal plate with a whole number, the CODE of the room. Nobody knows any more who made the plates. Many rooms can have the same CODE.\n\nSindhu must bring the visitor book from room 1 to room N. In one MOVE she can walk through a side door into a room directly beside her, so from room i to room i - 1 or to room i + 1, if there is such a room.\n\nThere is also a small rail under the floor with a cart for books and people. The rail is a strange thing. If Sindhu sits down in the cart in a room with the CODE x, the cart can bring her to any other room with the same CODE x. It can also bring her to any room with the CODE x + D, where D is a fixed number for the whole library. She chooses the room herself. The cart is ready for her in every room, also after she has walked. The cart cannot go from the CODE x to the CODE x - D, because the rail has a slope there.\n\nOne ride with the cart is also one MOVE, and it does not matter how far the two rooms are from each other. Sindhu can walk and ride in any order. She can ride as often as she likes, also many times directly one after another, and she can go to the left or to the right.\n\nThe visitor book is thick, but Sindhu is used to it. Find the smallest number of MOVES that she needs to come from room 1 to room N. If there is only one room, the answer is 0.",
  "plain": "You have a row of N places, and each place has a number. In one move you go one place to the left or to the right, or you jump to any place with the same number, or you jump to any place whose number is larger by exactly D. Find the fewest moves from the first place to the last place.",
  "note": "The cart goes from x to x + D, but not back from x + D to x. And a move to the left can be useful, for example to reach a room with a good CODE.",
  "input": "Line 1: N, the number of rooms.\nLine 2: D, the fixed number of the rail.\nNext N lines: one integer each, the CODE of room 1, room 2, up to room N.",
  "output": "One integer, the smallest number of MOVES.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ D ≤ 1000000000\n1 ≤ CODE ≤ 1000000000",
  "explain": "The codes are 5, 9, 8, 2, 7, 4, 11, 1, 6 and D is 3.\nRoom 1 has the CODE 5, so the cart can bring Sindhu to room 3 with the CODE 8.\nFrom there the cart goes to room 7 with the CODE 11. Then she walks to room 8 and to room 9. These are 4 MOVES.\nNo room has the CODE 3, and no other room has the CODE 6. So room 9 can be reached only by walking from room 8. In the same way room 8 can be reached only from its neighbours, and room 7 needs 2 MOVES. So fewer than 4 MOVES are not possible.\nThe cart cannot go from room 2 with the CODE 9 to room 9 with the CODE 6, because 6 is smaller.",
  "tests": [
   {
    "input": "9\n3\n5\n9\n8\n2\n7\n4\n11\n1\n6",
    "output": "4"
   },
   {
    "input": "5\n2\n7\n1\n1\n5\n7",
    "output": "1"
   }
  ],
  "approach": [
   "Look at the rooms in rounds: first room 1, then all rooms that need 1 MOVE, then all that need 2 MOVES, and so on. The first time a room is seen gives its smallest number of MOVES.",
   "Before the start, make a list of the rooms for each CODE.",
   "For a room with the CODE x look at its two neighbours, at the list of x and at the list of x + D. Every room that was not seen before belongs to the next round.",
   "If all codes are equal, looking at the same list again and again is far too slow. But after a list was opened once, all its rooms are seen. So empty the list after the first use.",
   "Now every room stands in a list that is read only once, and the whole search is short."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, d = data[0], data[1]\n    code = data[2:2 + n]\n    rooms = {}\n    for i, x in enumerate(code):\n        rooms.setdefault(x, []).append(i)\n    moves = [-1] * n\n    moves[0] = 0\n    queue = [0]\n    for i in queue:\n        if i == n - 1:\n            break\n        x = code[i]\n        step = moves[i] + 1\n        reach = rooms.pop(x, []) + rooms.pop(x + d, [])\n        if i > 0:\n            reach.append(i - 1)\n        reach.append(i + 1)\n        for j in reach:\n            if moves[j] < 0:\n                moves[j] = step\n                queue.append(j)\n    print(moves[n - 1])\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int[] moves, queue;\n    static int size = 0;\n\n    static void see(int room, int step) {\n        if (moves[room] < 0) {\n            moves[room] = step;\n            queue[size++] = room;\n        }\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int d = (int) in.nval;\n        int[] code = new int[n];\n        Map<Integer, List<Integer>> rooms = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            code[i] = (int) in.nval;\n            rooms.computeIfAbsent(code[i], x -> new ArrayList<>()).add(i);\n        }\n        moves = new int[n];\n        queue = new int[n];\n        Arrays.fill(moves, -1);\n        see(0, 0);\n        for (int q = 0; q < size; q++) {\n            int i = queue[q], step = moves[i] + 1;\n            for (int x : new int[]{code[i], code[i] + d}) {\n                List<Integer> list = rooms.remove(x);\n                if (list != null) for (int j : list) see(j, step);\n            }\n            if (i > 0) see(i - 1, step);\n            if (i < n - 1) see(i + 1, step);\n        }\n        System.out.println(moves[n - 1]);\n    }\n}"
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
  "slug": "cleaning-the-great-solar-field",
  "title": "Cleaning the great solar field",
  "slot": "medium",
  "topic": "Counting whole rings with a formula",
  "reported": {
   "when": "23 April 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Near Pavagada there is a solar plant that is so large that nobody can see its end. The panels stand close together in R rows with C panels in each row. Row 1 is in the north, and row R is in the south. In each row, panel 1 is in the west, and panel C is in the east. So every panel has a PLACE with two numbers, the row and the panel in this row.\n\nDust lies on the panels, and a small robot cleans them. It cleans exactly one panel in each minute and then goes on to the next one without a pause. In minute 1 it cleans the panel in the south west corner, which is row R, panel 1. From there it goes to the east, along the southern edge of the field. The robot is yellow and has two spare batteries.\n\nThe robot always goes straight on as long as it can. It must turn when it comes to the edge of the field, or when the next panel is already clean. Then it turns to its left side by a quarter circle and goes straight on again. In this way it goes first to the east, then to the north, then to the west, then to the south, then to the east again, and so on. It comes nearer and nearer to the middle of the field. It stops when all panels are clean.\n\nThe TIME of a panel is the number of the minute in which the robot cleans it. The engineer Lalitha has a list with Q PLACES, because these panels gave little power. The same PLACE can be on the list more than once, and then it counts each time.\n\nAdd up the TIMES of all Q PLACES on the list. Find this sum modulo 1000000007.",
  "plain": "A table has R rows and C columns. Fill it with 1, 2, 3 and so on, along a spiral. The spiral begins in the bottom left corner, goes right, then up, then left, then down, and so on to the inside. You get Q cells. Add up the numbers that stand in these cells and print the sum modulo 1000000007.",
  "note": "Row 1 is at the top, but the robot begins at the bottom, in row R. And the table is much too large to walk through it.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of panels in each row.\nLine 3: Q, the number of PLACES on the list.\nNext Q lines: two integers, the row and the panel in this row.",
  "output": "One integer, the sum of the TIMES modulo 1000000007.",
  "constraints": "1 ≤ R ≤ 1000000000, 1 ≤ C ≤ 1000000000\n1 ≤ Q ≤ 100000\n1 ≤ row ≤ R, 1 ≤ panel ≤ C",
  "explain": "The field has 3 rows with 4 panels each. The robot goes along row 3 to the east and cleans its panels in the minutes 1, 2, 3, 4.\nThen it goes north and cleans panel 4 of row 2 in minute 5 and panel 4 of row 1 in minute 6.\nThen it goes west along row 1 with the minutes 7, 8, 9, and then south to row 2, panel 1, in minute 10.\nRow 3 is clean already, so it turns to the east. Row 2, panel 2 gets minute 11, and row 2, panel 3 gets minute 12.\nThe PLACES on the list are (1, 1) with 9, (2, 3) with 12 and (3, 2) with 2. The sum is 9 + 12 + 2 = 23.",
  "tests": [
   {
    "input": "3\n4\n3\n1 1\n2 3\n3 2",
    "output": "23"
   },
   {
    "input": "5\n1\n2\n1 1\n4 1",
    "output": "7"
   }
  ],
  "approach": [
   "Look at the field as rings, one inside the other. The robot cleans one ring completely before it starts with the next one.",
   "A cell with the distances a, b, c, d to the four edges lies inside exactly min(a, b, c, d) complete rings. Call this number k.",
   "Without these k rings, a smaller field with R - 2k rows and C - 2k panels is left. So R × C - (R - 2k) × (C - 2k) panels were cleaned before the ring of our cell begins.",
   "Now only the way along this one ring is missing. Find out on which of the four sides the cell lies, and count the steps from the south west corner of the ring.",
   "Check the sides in the same order as the robot goes: south, east, north, west. Then a ring that is only one row or one column is right too."
  ],
  "complexity": "O(Q) time, O(1) space without the list",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols, q = data[:3]\n    answer = 0\n    for i in range(3, 3 + 2 * q, 2):\n        up = rows - data[i]              # steps from the south edge\n        right = data[i + 1] - 1          # steps from the west edge\n        k = min(up, right, rows - 1 - up, cols - 1 - right)\n        h = rows - 2 * k\n        w = cols - 2 * k\n        y = up - k\n        x = right - k\n        turn = rows * cols - h * w\n        if y == 0:\n            turn += x + 1\n        elif x == w - 1:\n            turn += w + y\n        elif y == h - 1:\n            turn += w + h - 1 + (w - 1 - x)\n        else:\n            turn += 2 * w + h - 2 + (h - 1 - y)\n        answer += turn\n    print(answer % 1000000007)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        long rows = next(), cols = next(), q = next(), answer = 0;\n        while (q-- > 0) {\n            long up = rows - next(), right = next() - 1;\n            long k = Math.min(Math.min(up, right), Math.min(rows - 1 - up, cols - 1 - right));\n            long h = rows - 2 * k, w = cols - 2 * k, y = up - k, x = right - k;\n            long turn = rows * cols - h * w;\n            if (y == 0) turn += x + 1;\n            else if (x == w - 1) turn += w + y;\n            else if (y == h - 1) turn += w + h - 1 + (w - 1 - x);\n            else turn += 2 * w + h - 2 + (h - 1 - y);\n            answer = (answer + turn) % 1000000007L;\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "jackets-for-the-harbour-trip",
  "title": "Jackets for the harbour trip",
  "slot": "medium",
  "topic": "Sort, heap, always the person with the smallest upper size",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the port of Mundra a big white boat takes visitors on a trip around the harbour. This afternoon N PASSENGERS stand in the queue. The trip takes 50 minutes, and at the end everybody gets a cup of tea.\n\nNobody may come on the boat without a life jacket. The jackets have a size, which is a whole number. The guard Zeenat asks every PASSENGER for two numbers, LOW and HIGH. A jacket is GOOD for this PASSENGER if its size is at least LOW and at most HIGH. In a smaller jacket he can not breathe, and he can fall out of a larger one. He does not care which of the GOOD jackets he gets.\n\nThe jackets lie in M boxes. All jackets in one box have the same size, and this size stands on the box together with COUNT, the number of jackets in it. Two boxes can have the same size. Zeenat may take as many jackets out of a box as she wants, up to its COUNT. She may also leave a box closed or half full.\n\nA jacket can be given to only one PASSENGER, and each PASSENGER gets at most one jacket. The place in the queue is not important, because Zeenat can choose freely who gets which jacket. The boat itself has room for all.\n\nEverybody who has a GOOD jacket can go on the trip, and all others must stay at the port. Find the largest number of PASSENGERS who can go on the trip.",
  "plain": "There are N persons, and each one accepts sizes from LOW to HIGH, both included. There are M boxes, each with one size and a number of jackets. Give each person at most one jacket of a size that he accepts. Each jacket can be used once. Print how many persons can get a jacket at most.",
  "note": "If you give a jacket to the first person who can wear it, you may take it away from another person who can wear only this size.",
  "input": "Line 1: N, the number of PASSENGERS.\nLine 2: M, the number of boxes.\nNext N lines: two integers LOW and HIGH for one PASSENGER.\nNext M lines: two integers SIZE and COUNT for one box.",
  "output": "One integer, the largest number of PASSENGERS who can go on the trip.",
  "constraints": "1 ≤ N ≤ 200000, 1 ≤ M ≤ 200000\n1 ≤ LOW ≤ HIGH ≤ 1000000000\n1 ≤ SIZE ≤ 1000000000, 1 ≤ COUNT ≤ 1000000000",
  "explain": "There are 2 jackets of size 36, 1 jacket of size 40 and 1 jacket of size 44. That is 4 jackets, so more than 4 PASSENGERS are not possible.\nPASSENGER 3 (36 to 36) can wear only size 36, and PASSENGER 5 (30 to 37) also has only this size. They get the two jackets of size 36.\nPASSENGER 1 (34 to 40) gets the size 40, and PASSENGER 2 (30 to 44) gets the size 44.\nPASSENGER 4 (41 to 45) could wear only size 44, which is gone now. For PASSENGER 6 (46 to 50) there is no GOOD jacket at all.\nSo 4 PASSENGERS can go. If the first two in the queue took the size 36, only 3 could go.",
  "tests": [
   {
    "input": "6\n3\n34 40\n30 44\n36 36\n41 45\n30 37\n46 50\n36 2\n44 1\n40 1",
    "output": "4"
   },
   {
    "input": "3\n2\n10 12\n20 25\n11 13\n13 1\n19 5",
    "output": "1"
   }
  ],
  "approach": [
   "Put the boxes in the order of their size, from small to large. Put the persons in the order of LOW.",
   "Go through the boxes. For a box with the size S, first add all persons with LOW of at most S to the group of waiting persons.",
   "Then remove all waiting persons whose HIGH is smaller than S. All later boxes are at least as large, so these persons can never get a jacket.",
   "Every person who still waits can wear the size S. Give the jackets to the persons with the smallest HIGH first, because the others have more chances in the later boxes.",
   "A heap that is ordered by HIGH gives the right person quickly. Stop with this box when it is empty or when nobody waits. Each person goes into the heap once and out once, so a very large COUNT does not matter."
  ],
  "complexity": "O(N log N + M log M) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    end = 2 + 2 * n\n    people = sorted(zip(data[2:end:2], data[3:end:2]))\n    boxes = sorted(zip(data[end:end + 2 * m:2], data[end + 1:end + 2 * m:2]))\n    heap = []\n    p = 0\n    served = 0\n    for size, count in boxes:\n        while p < n and people[p][0] <= size:\n            heappush(heap, people[p][1])\n            p += 1\n        while heap and heap[0] < size:\n            heappop(heap)\n        while heap and count > 0:\n            heappop(heap)\n            count -= 1\n            served += 1\n    print(served)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int[][] read(int n) throws IOException {\n        int[][] t = new int[n][2];\n        for (int[] x : t) {\n            in.nextToken();\n            x[0] = (int) in.nval;\n            in.nextToken();\n            x[1] = (int) in.nval;\n        }\n        Arrays.sort(t, (x, y) -> Integer.compare(x[0], y[0]));\n        return t;\n    }\n\n    public static void main(String[] args) throws IOException {\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        int[][] people = read(n), boxes = read(m);\n        PriorityQueue<Integer> heap = new PriorityQueue<>();\n        int p = 0, served = 0;\n        for (int[] box : boxes) {\n            while (p < n && people[p][0] <= box[0]) heap.add(people[p++][1]);\n            while (!heap.isEmpty() && heap.peek() < box[0]) heap.poll();\n            for (int left = box[1]; left > 0 && !heap.isEmpty(); left--) {\n                heap.poll();\n                served++;\n            }\n        }\n        System.out.println(served);\n    }\n}"
  }
 },
 {
  "slug": "brass-dials-at-the-harbour",
  "title": "Brass dials at the harbour",
  "slot": "medium",
  "topic": "Pattern search in a doubled word, both ways round",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The old signal room in the port of Mangrol has two brass dials on one wall. Each dial is a round plate with N small letters on its edge, at equal distances. Above each dial there is a red mark on the wall. The WORD of a dial is what you read when you begin at the letter under the red mark and go once around the plate in the direction of the clock. So each WORD has N letters.\n\nThe dial on the right side is fixed with a screw, and nobody can move it. Its WORD is T. The dial on the left side can be moved, and in the morning its WORD is S. The room also has a big window to the sea, but the window is not needed here.\n\nCharu, the new signal officer, knows two ways to move the left dial. A NUDGE turns the plate by exactly one letter, to the left or to the right. After a NUDGE, either the first letter of the WORD has become the last one, or the last letter has become the first one, and all other letters have kept their order. One NUDGE takes 1 second.\n\nA FLIP takes the plate off the wall and puts it back with the other side to the front. The letters are cut through the metal, so they can be read from both sides. She puts it back so that the old last letter is under the red mark. So after a FLIP the WORD is the old WORD read from its last letter to its first letter. One FLIP takes F seconds.\n\nCharu can make as many NUDGES and FLIPS as she wants, in any order. The dials are EQUAL when both WORDS are the same. Find the smallest number of seconds after which the dials can be EQUAL. If they can never be EQUAL, print -1.",
  "plain": "You have two words S and T of the same length. In 1 second you can move the first letter of S to its end, or the last letter of S to its front. In F seconds you can write the whole word S backwards. Make S the same as T in as few seconds as possible. Print the seconds, or -1 if it is impossible.",
  "note": "You can turn to both sides, so 5 steps to the left can be the same as 2 steps to the right. Also, S can become T in more than one way when it has letters that repeat, and the first way you find need not be the quickest one.",
  "input": "Line 1: N, the number of letters on each dial.\nLine 2: F, the seconds for one FLIP.\nLine 3: S, the WORD of the left dial, N small letters.\nLine 4: T, the WORD of the right dial, N small letters.",
  "output": "One integer, the smallest number of seconds, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ F ≤ 1000000000\nS and T have only the letters a to z",
  "explain": "S is cdcbaab, T is aabcdcb, and a FLIP takes 1 second.\nWithout a FLIP, three NUDGES are needed: cdcbaab, bcdcbaa, abcdcba, aabcdcb. This takes 3 seconds.\nWith a FLIP first, the WORD becomes baabcdc after 1 second.\nThen one NUDGE moves the b from the front to the end, and the WORD is aabcdcb. This takes 1 + 1 = 2 seconds.\nOne second is not enough: one NUDGE gives dcbaabc or bcdcbaa, and one FLIP gives baabcdc. So the answer is 2.",
  "tests": [
   {
    "input": "7\n1\ncdcbaab\naabcdcb",
    "output": "2"
   },
   {
    "input": "5\n9\nabcde\ndeabc",
    "output": "2"
   }
  ],
  "approach": [
   "Two FLIPS cancel each other. A NUDGE before a FLIP is the same as a NUDGE to the other side after it. So it is enough to look at zero FLIPS or one FLIP at the start.",
   "After K steps to the left the WORD is the piece of S + S that begins at place K. So search for T in S + S.",
   "Turning K places to the left is the same as turning N - K places to the right. One hit at place K costs the smaller one of K and N - K.",
   "Look at all hits, not only the first one, and keep the cheapest. A search that never goes back in the text (KMP) finds all hits in O(N).",
   "Do the same with S written backwards and add F. Print the better result, or -1 if there is no hit at all."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    n, f = int(data[0]), int(data[1])\n    s, t = data[2], data[3]\n    # back[i] = longest border of the first i letters of t\n    back = [0] * (n + 1)\n    j = 0\n    for i in range(1, n):\n        while j and t[i] != t[j]:\n            j = back[j]\n        if t[i] == t[j]:\n            j += 1\n        back[i + 1] = j\n\n    def turns(word):\n        best = -1\n        j = 0\n        text = word + word[:-1]\n        for i, c in enumerate(text):\n            while j and (j == n or t[j] != c):\n                j = back[j]\n            if j < n and t[j] == c:\n                j += 1\n            if j == n:\n                k = i - n + 1\n                k = min(k, n - k)\n                if best < 0 or k < best:\n                    best = k\n        return best\n\n    a = turns(s)\n    b = turns(s[::-1])\n    if b >= 0 and (a < 0 or b + f < a):\n        a = b + f\n    print(a)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static int n;\n    static String t;\n    static int[] back;\n\n    static long turns(String word) {\n        long best = -1;\n        int j = 0;\n        for (int i = 0; i < 2 * n - 1; i++) {\n            char c = word.charAt(i % n);\n            while (j > 0 && (j == n || t.charAt(j) != c)) j = back[j];\n            if (j < n && t.charAt(j) == c) j++;\n            if (j == n) {\n                int k = i - n + 1;\n                k = Math.min(k, n - k);\n                if (best < 0 || k < best) best = k;\n            }\n        }\n        return best;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        n = Integer.parseInt(in.readLine().trim());\n        long f = Long.parseLong(in.readLine().trim());\n        String s = in.readLine().trim();\n        t = in.readLine().trim();\n        back = new int[n + 1];\n        int j = 0;\n        for (int i = 1; i < n; i++) {\n            while (j > 0 && t.charAt(i) != t.charAt(j)) j = back[j];\n            if (t.charAt(i) == t.charAt(j)) j++;\n            back[i + 1] = j;\n        }\n        long a = turns(s);\n        long b = turns(new StringBuilder(s).reverse().toString());\n        if (b >= 0 && (a < 0 || b + f < a)) a = b + f;\n        System.out.println(a);\n    }\n}"
  }
 },
 {
  "slug": "one-roll-a-day",
  "title": "One roll a day",
  "slot": "medium",
  "topic": "Greedy with a heap that can undo a sale",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Dhiren has rented a big shed at the port of Mandvi. He trades with rolls of coir rope, and all rolls are of the same kind. The port has told him the PRICE of one roll for each of the next N days. On one day the PRICE is the same for a buyer and for a seller.\n\nThe gate of the port opens only once a day, and only for a small cart. So on each day Dhiren does exactly one of three things. He buys one roll, or he sells one roll that is in his shed, or he does nothing. He can never do two of these things on the same day, and he can never buy or sell two rolls on one day.\n\nThe shed is empty before day 1. There is room for as many rolls as he wants, and a roll can stay in the shed for any number of days. The roof was painted last year. Dhiren always has enough money to buy.\n\nThe port office wants its share too. For every roll that he sells, Dhiren pays a CUT of C rupees to the office. The CUT is the same on every day. There is no CUT when he buys.\n\nAfter day N the shed is closed. A roll that is still inside has no worth any more, but the money that was paid for it is gone. The GAIN is all the money from his sales, minus all the money for the rolls he bought, minus all the CUTS. Find the largest possible GAIN. If no trade is good for him, he can do nothing on all days, and the GAIN is 0.",
  "plain": "You know the price of an item for each of N days. Each day you can buy one item, or sell one item that you have, or do nothing. You may have many items at the same time. For every sale you pay C rupees (the CUT). Items that are left at the end are worth nothing. Find the largest total profit (the GAIN).",
  "note": "Dhiren can have many rolls in the shed at the same time. And it is not always good to sell on the first day with a profit, because that day is then used and the roll is gone before a better day.",
  "input": "Line 1: N, the number of days.\nLine 2: C, the CUT for each sale.\nNext N lines: one integer each, the PRICE on day 1, day 2, up to day N.",
  "output": "One integer, the largest possible GAIN.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ C ≤ 1000000000\n1 ≤ PRICE ≤ 1000000000",
  "explain": "The prices are 4, 6, 14, 7, 13, 9 and the CUT is 1.\nDhiren buys on the days 1, 2 and 4 and pays 4 + 6 + 7 = 17.\nHe sells on the days 3, 5 and 6 and gets 14 + 13 + 9 = 36. The three CUTS cost 3.\nThe GAIN is 36 - 17 - 3 = 16.\nWith only two sales the best is 14 + 13 - 4 - 6 - 2 = 15, and more than three sales are not possible in 6 days. So the answer is 16.",
  "tests": [
   {
    "input": "6\n1\n4\n6\n14\n7\n13\n9",
    "output": "16"
   },
   {
    "input": "4\n5\n8\n12\n10\n13",
    "output": "0"
   }
  ],
  "approach": [
   "Go through the days and keep a heap of offers. The smallest offer is the cheapest way to have one more roll to sell today.",
   "Every day gives the offer PRICE + C: buy a roll on this day, and pay the CUT for it already now.",
   "If the smallest offer is below the PRICE of today, sell today. Add PRICE minus offer to the GAIN and take the offer out of the heap.",
   "This sale may be too early. So put today's PRICE without C into the heap as a second offer. If a later day takes it, today's sale is taken back and the roll is sold on the later day instead. The GAIN then grows by the difference of the two prices, which is right.",
   "After such a change today is a free day again, and the offer PRICE + C of today is still in the heap, so Dhiren can even buy today."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, cut = data[0], data[1]\n    offers = []\n    gain = 0\n    for price in data[2:2 + n]:\n        if offers and offers[0] < price:\n            gain += price - heappop(offers)\n            heappush(offers, price)      # take this sale back later\n        heappush(offers, price + cut)    # buy on this day\n    print(gain)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long cut = (long) in.nval;\n        PriorityQueue<Long> offers = new PriorityQueue<>();\n        long gain = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            long price = (long) in.nval;\n            if (!offers.isEmpty() && offers.peek() < price) {\n                gain += price - offers.poll();\n                offers.add(price);      // take this sale back later\n            }\n            offers.add(price + cut);    // buy on this day\n        }\n        System.out.println(gain);\n    }\n}"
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
  "slug": "tiles-over-the-library-door",
  "title": "Tiles over the library door",
  "slot": "medium",
  "topic": "Matching reversed words, best values first",
  "reported": {
   "when": "23 April 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The old library of Bhuj gets a new door, and above it there will be a long LINE of clay tiles. The potter Hamsa has made N tiles. On every tile there is a word of small letters, and all these words have exactly L letters. The words do not need to have a meaning. The same word can stand on more than one tile. The door itself is painted green.\n\nEvery tile also has a WORTH, a number of rupees, because some of them are painted with real gold. Two tiles with the same word can have a different WORTH.\n\nTo make a LINE, Hamsa takes one tile or more and puts them side by side in any order she likes. She does not have to use all tiles, and she can use each tile only once. A tile can not be cut, and it can not be turned upside down, so its word is always read from left to right as it was painted. The letters of all tiles in the LINE together make one long word.\n\nSome children come through the door from the wrong side and read everything backwards. So the librarian wants a LINE that is TRUE. A LINE is TRUE if its long word is the same when you read it from the last letter to the first letter. For a LINE with only one tile the rule is the same.\n\nThe WORTH of a LINE is the sum of the WORTH of all its tiles. Find the largest WORTH that a TRUE LINE can have. If it is not possible to make any TRUE LINE, print 0.",
  "plain": "You have N words of the same length, and each word has a value. Choose some of them and put them side by side in any order, each one at most once. The long word must read the same from both ends, then the LINE is TRUE. The WORTH is the sum of the values. Make it as large as possible and print it, or print 0 if no TRUE LINE exists.",
  "note": "Only one tile can stand in the middle. With two different words like aba and cdc, each three times, you can not use all six tiles.",
  "input": "Line 1: N, the number of tiles.\nLine 2: L, the number of letters on each tile.\nNext N lines: one word each, the word on tile 1, tile 2, up to tile N.\nNext N lines: one integer each, the WORTH of tile 1, tile 2, up to tile N.",
  "output": "One integer, the largest WORTH of a TRUE LINE, or 0.",
  "constraints": "1 ≤ N ≤ 100000, 1 ≤ L ≤ 10\n1 ≤ WORTH ≤ 1000000000\nAll words have only the letters a to z.",
  "explain": "The tiles are ab 4, ba 7, ab 9, cc 5, cc 8, cc 3 and dd 6.\nOne LINE is ab cc dd cc ba, with the tiles worth 9, 8, 6, 5 and 7. Its long word is abccddccba. It is the same when you read it backwards, so the LINE is TRUE. Its WORTH is 9 + 8 + 6 + 5 + 7 = 35.\nOnly the tiles ab with 4 and cc with 3 are left over. If you add one of them or both, no order of the tiles gives a TRUE LINE. No other TRUE LINE has a larger WORTH. The answer is 35.",
  "tests": [
   {
    "input": "7\n2\nab\nba\nab\ncc\ncc\ncc\ndd\n4\n7\n9\n5\n8\n3\n6",
    "output": "35"
   },
   {
    "input": "2\n3\nabc\nbca\n10\n20",
    "output": "0"
   }
  ],
  "approach": [
   "All words have the same length. So the first tile and the last tile must be the reverse of each other, then the second and the last but one, and so on. Only a tile in the middle has no partner, and its word must read the same from both ends.",
   "Put the tiles with the same word into one list, and order every list from the largest WORTH to the smallest.",
   "For a word that is different from its reverse, let x be the size of its list and y the size of the list of the reverse. Take the best min(x, y) tiles from both lists.",
   "For a word that is equal to its reverse, the tiles make pairs with each other. If the list has an even size, take all of it. If the size is odd, take all but the last one.",
   "Each of these tiles that were left out could stand in the middle. Take the one with the largest WORTH."
  ],
  "complexity": "O(N · L + N log N) time, O(N · L) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    n = int(data[0])\n    words = data[2:2 + n]\n    worth = data[2 + n:2 + 2 * n]\n    lists = {}\n    for w, v in zip(words, worth):\n        if w in lists:\n            lists[w].append(int(v))\n        else:\n            lists[w] = [int(v)]\n    for t in lists.values():\n        t.sort(reverse=True)\n    total = 0\n    middle = 0\n    for w, t in lists.items():\n        back = w[::-1]\n        if back == w:\n            total += sum(t)\n            if len(t) % 2 == 1:\n                total -= t[-1]\n                if t[-1] > middle:\n                    middle = t[-1]\n        elif w < back and back in lists:\n            other = lists[back]\n            k = min(len(t), len(other))\n            total += sum(t[:k]) + sum(other[:k])\n    print(total + middle)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        in.readLine();\n        String[] words = new String[n];\n        for (int i = 0; i < n; i++) words[i] = in.readLine().trim();\n        Map<String, List<Integer>> lists = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            int v = Integer.parseInt(in.readLine().trim());\n            lists.computeIfAbsent(words[i], x -> new ArrayList<>()).add(v);\n        }\n        for (List<Integer> t : lists.values()) t.sort(Collections.reverseOrder());\n        long total = 0, middle = 0;\n        for (Map.Entry<String, List<Integer>> e : lists.entrySet()) {\n            String w = e.getKey(), back = new StringBuilder(w).reverse().toString();\n            List<Integer> t = e.getValue();\n            if (w.equals(back)) {\n                int used = t.size() / 2 * 2;\n                for (int i = 0; i < used; i++) total += t.get(i);\n                if (used < t.size()) middle = Math.max(middle, t.get(used));\n            } else if (w.compareTo(back) < 0 && lists.containsKey(back)) {\n                List<Integer> other = lists.get(back);\n                for (int i = 0; i < t.size() && i < other.size(); i++) total += t.get(i) + (long) other.get(i);\n            }\n        }\n        System.out.println(total + middle);\n    }\n}"
  }
 },
 {
  "slug": "numbers-on-the-dance-shirts",
  "title": "Numbers on the dance shirts",
  "slot": "medium",
  "topic": "Best chain for each last value, primes",
  "reported": {
   "when": "16 October 2026",
   "source": "takeUforward, interview experience",
   "url": "https://takeuforward.org/blogs/interview-experience/infosys-sp-dse-off-campus-interview-experience-fresher-2026-batch"
  },
  "statement": "N children stand in one line in the yard of a dance school in Kohima. Each child wears a shirt with a number on its back. The numbers come from an old football club, so the same number can be on more than one shirt, and the numbers in the line have no order.\n\nThe dance master Vikheho wants to call some of the children to the stage. The other children go home and get a mango. The called children walk to the stage one behind the other, and they keep the order of the line. A child who stood in front of another child in the line is also in front of him on the stage. This group on the stage is called the CHAIN. A CHAIN can have only one child, but it is never empty.\n\nTwo children of the CHAIN are PARTNERS if one of them stands directly behind the other on the stage. Between them in the old line there can be other children who were not called. For the dance the two numbers of every two PARTNERS are added. The CHAIN is LUCKY if each of these sums is a prime number. A prime number is a whole number larger than 1 that can be divided only by 1 and by itself. A CHAIN with one child has no PARTNERS, and it is always LUCKY.\n\nVikheho wants as many children as possible on the stage. So he looks only at the LUCKY CHAINS with the largest number of children. Among these he takes a CHAIN whose shirt numbers have the largest total, because he thinks that large numbers look better from far away.\n\nFind the number of children in this CHAIN and the total of their shirt numbers.",
  "plain": "You have a row of N numbers. Choose some of them and keep their order. The sum of every two chosen numbers that follow each other must be a prime number. Choose as many numbers as possible. If there is more than one way to do this, take the way with the largest total. Print how many numbers you chose, and their total.",
  "note": "PARTNERS are neighbours on the stage, not in the old line. And the number of children comes first: a shorter CHAIN with a larger total is not better.",
  "input": "Line 1: N, the number of children.\nNext N lines: one integer each, the shirt number of a child, in the order of the line.",
  "output": "Two integers on one line: the number of children in the CHAIN and the total of their shirt numbers.",
  "constraints": "1 ≤ N ≤ 50000\n1 ≤ shirt number ≤ 1000",
  "explain": "The line is 8, 3, 9, 2, 4, 1, 6.\nAll seven children together are not LUCKY, because 3 + 9 = 12 is not a prime number. Also 2 + 4 = 6 is not one.\nSo one of 3 and 9 must stay out, and one of 2 and 4 too. At most five children can be called.\nThe CHAIN 8, 3, 2, 1, 6 is LUCKY with the sums 11, 5, 3 and 7. Its total is 20.\nThe CHAIN 8, 9, 4, 1, 6 is LUCKY with the sums 17, 13, 5 and 7. Its total is 28. No LUCKY CHAIN with five children has more, so the answer is 5 28.",
  "tests": [
   {
    "input": "7\n8\n3\n9\n2\n4\n1\n6",
    "output": "5 28"
   },
   {
    "input": "4\n10\n4\n6\n8",
    "output": "1 10"
   }
  ],
  "approach": [
   "Go through the line from front to back. For each child ask: what is the best LUCKY CHAIN that ends with this child?",
   "The child can come behind each CHAIN whose last number makes a prime sum with his number. Trying all children before him is too slow for 50000 children.",
   "But only the last number of a CHAIN is important, and there are only 1000 different numbers. So keep for each number V the best CHAIN that ends with V.",
   "For a number X there are at most about 170 numbers V up to 1000 for which X + V is prime. Write down these lists once. Then each child needs only one look at his list.",
   "Best means more children first, then the larger total. You can put both into one value: children × 100000000 + total, because the total is never larger than 50000000."
  ],
  "complexity": "O(N · 170) time, O(1000 · 170) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    a = data[1:1 + data[0]]\n    prime = [True] * 2001\n    prime[0] = prime[1] = False\n    for p in range(2, 45):\n        if prime[p]:\n            for x in range(p * p, 2001, p):\n                prime[x] = False\n    values = sorted(set(a))\n    mates = {x: [v for v in values if prime[x + v]] for x in values}\n    one = 100000000              # one more child is worth more than any total\n    best = [0] * 1001            # best chain with this last number\n    look = best.__getitem__\n    for x in a:\n        c = max(map(look, mates[x]), default=0) + one + x\n        if c > best[x]:\n            best[x] = c\n    print(*divmod(max(best), one))\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        boolean[] bad = new boolean[2001];\n        for (int p = 2; p <= 2000; p++) for (int x = 2 * p; x <= 2000; x += p) bad[x] = true;\n        int[] primes = new int[2001];\n        int size = 0;\n        for (int p = 2; p <= 2000; p++) if (!bad[p]) primes[size++] = p;\n        int[] count = new int[1001];\n        long[] total = new long[1001];\n        int bestCount = 0;\n        long bestTotal = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval, c = 0;\n            long t = 0;\n            for (int j = 0; j < size; j++) {\n                int v = primes[j] - x;\n                if (v < 1) continue;\n                if (v > 1000) break;\n                if (count[v] > c || count[v] == c && total[v] > t) {\n                    c = count[v];\n                    t = total[v];\n                }\n            }\n            c++;\n            t += x;\n            if (c > count[x] || c == count[x] && t > total[x]) {\n                count[x] = c;\n                total[x] = t;\n            }\n            if (c > bestCount || c == bestCount && t > bestTotal) {\n                bestCount = c;\n                bestTotal = t;\n            }\n        }\n        System.out.println(bestCount + \" \" + bestTotal);\n    }\n}"
  }
 },
 {
  "slug": "panels-around-the-lake",
  "title": "Panels around the lake",
  "slot": "medium",
  "topic": "Stack of smaller values on a ring",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Near Charanka there is a small round lake, and a solar plant was built around it. N panels stand on the shore in one closed ring. They are numbered from 1 to N in the direction of the clock, so panel N and panel 1 stand next to each other too. The water keeps the panels cool, and in the evening many birds come.\n\nThe engineer Bhuvan has measured the POWER of every panel. It is a whole number and can also be 0, because some panels are broken.\n\nA buyer from the city wants to rent a part of the plant. He takes a BLOCK. A BLOCK is one or more panels that stand next to each other in the ring, without leaving out a panel between them. A BLOCK can go over the place where panel N meets panel 1. A BLOCK can also be the whole ring, but no panel is ever counted two times.\n\nAll panels of a BLOCK are joined by one cable. The weakest panel slows down all the others. So Bhuvan uses this rule for the money. The WEAK POINT of a BLOCK is the smallest POWER in it. The SUM of a BLOCK is all its POWERS added together. The RENT of the BLOCK is the WEAK POINT multiplied by the SUM.\n\nA long BLOCK has a large SUM, but often a poor WEAK POINT. The buyer does not care which BLOCK he gets, so Bhuvan can choose it. Find the largest possible RENT.",
  "plain": "N numbers stand in a circle. Choose some neighbours in the circle, at least one, and use no place twice. Multiply the smallest chosen number by the sum of all chosen numbers. This product is the RENT. Make it as large as possible and print it.",
  "note": "The panels stand in a ring, so the last panels and the first panels can be in one BLOCK. But a BLOCK never has more than N panels.",
  "input": "Line 1: N, the number of panels.\nNext N lines: one integer each, the POWER of panel 1, panel 2, up to panel N.",
  "output": "One integer, the largest possible RENT.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ POWER ≤ 1000000",
  "explain": "The powers in the ring are 6, 5, 1, 4, 2, 5.\nTake the panels 6, 1 and 2 with the powers 5, 6 and 5. They stand next to each other, because panel 6 is beside panel 1.\nThe WEAK POINT is 5 and the SUM is 16, so the RENT is 5 × 16 = 80.\nThe panels 1 and 2 alone give only 5 × 11 = 55. If panel 5 and panel 4 come in too, the RENT is 2 × 22 = 44.\nThe whole ring gives 1 × 23 = 23. The answer is 80.",
  "tests": [
   {
    "input": "6\n6\n5\n1\n4\n2\n5",
    "output": "80"
   },
   {
    "input": "3\n3\n3\n3",
    "output": "27"
   }
  ],
  "approach": [
   "No POWER is below 0. So for a fixed WEAK POINT a longer BLOCK is never worse. For every panel, make the widest BLOCK in which this panel is the smallest.",
   "First handle the ring. Find a panel with the smallest POWER of all. Any BLOCK that has this panel in it has this WEAK POINT, so the whole ring is the best of them.",
   "All other BLOCKS do not touch this panel. So cut the ring there and begin the row with this panel. Now it is a normal row.",
   "Go through the row with a stack of panels whose powers go up. When a smaller POWER comes, the panels on the stack with a larger POWER have found their right end, and the panel below them on the stack is their left end.",
   "Running sums give the SUM of each BLOCK at once. Take the largest product."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    a = data[1:1 + n]\n    cut = a.index(min(a))\n    a = a[cut:] + a[:cut]\n    sums = [0]\n    for x in a:\n        sums.append(sums[-1] + x)\n    best = a[0] * sums[n]\n    a.append(-1)\n    stack = []\n    for i, x in enumerate(a):\n        while stack and a[stack[-1]] >= x:\n            weak = a[stack.pop()]\n            left = stack[-1] + 1 if stack else 0\n            rent = weak * (sums[i] - sums[left])\n            if rent > best:\n                best = rent\n        stack.append(i)\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval, cut = 0;\n        long[] power = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            power[i] = (long) in.nval;\n            if (power[i] < power[cut]) cut = i;\n        }\n        long[] a = new long[n + 1], sums = new long[n + 1];\n        for (int i = 0; i < n; i++) {\n            a[i] = power[(cut + i) % n];\n            sums[i + 1] = sums[i] + a[i];\n        }\n        a[n] = -1;\n        long best = 0;\n        int[] stack = new int[n + 1];\n        int size = 0;\n        for (int i = 0; i <= n; i++) {\n            while (size > 0 && a[stack[size - 1]] >= a[i]) {\n                long weak = a[stack[--size]];\n                int left = size > 0 ? stack[size - 1] + 1 : 0;\n                best = Math.max(best, weak * (sums[i] - sums[left]));\n            }\n            stack[size++] = i;\n        }\n        System.out.println(best);\n    }\n}"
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
  "slug": "the-tired-actors",
  "title": "The tired actors",
  "slot": "medium",
  "topic": "Counts, a formula for the busiest codes",
  "reported": {
   "when": "Interview, August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A film with N scenes is made in a studio near Rajahmundry. Each scene belongs to one actor, and the call sheet gives for each scene the CODE of its actor. Scenes with the same CODE belong to the same actor. The call sheet has no fixed order. The director Vaidehi can film the scenes in any order she likes.\n\nThe day is divided into SLOTS with the numbers 1, 2, 3 and so on. In one SLOT the team films exactly one scene, or it films nothing. A SLOT without a scene is called EMPTY. The lights stay on in an EMPTY SLOT too, so Vaidehi does not like them, but they are allowed.\n\nThe actors get tired. If an actor plays in SLOT A and later again in SLOT B, then B - A must be at least D. This rule holds for any two scenes that the same actor plays himself. Two different actors do not disturb each other.\n\nThere is also a DOUBLE, a young man named Jeevan. With the right mask he looks like any actor of the film. Vaidehi can give him scenes of any actors, but not more than K scenes in total, because he is new. A scene of the DOUBLE does not count as a scene of the actor any more. Jeevan himself never gets tired, so he can play in SLOTS directly one after another. Vaidehi chooses which scenes he gets, and she can also give him fewer than K scenes.\n\nThe LENGTH of the plan is the number of the last SLOT in which a scene is filmed. All N scenes must be filmed. Find the smallest possible LENGTH.",
  "plain": "You have N jobs, each with a code. Put them into places 1, 2, 3 and so on, in any order, at most one job in each place. Two jobs with the same code must be at least D places apart. For at most K jobs of your choice this rule does not hold at all. Places can stay empty. Make the number of the last used place as small as possible.",
  "note": "The K free scenes need not all come from one actor. When one actor is no longer the busiest, the next free scene can be better used for another one.",
  "input": "Line 1: N, the number of scenes.\nLine 2: K, the largest number of scenes for the DOUBLE.\nLine 3: D, the smallest distance between two SLOTS of the same actor.\nNext N lines: one integer each, the CODE of the actor of a scene.",
  "output": "One integer, the smallest possible LENGTH.",
  "constraints": "1 ≤ N ≤ 100000, 0 ≤ K ≤ N\n1 ≤ D ≤ 1000000000\n1 ≤ CODE ≤ 1000000000",
  "explain": "Actor 7 has four scenes, actor 4 has two scenes, D is 3, and the DOUBLE can take one scene.\nWithout the DOUBLE, actor 7 needs the SLOTS 1, 4, 7 and 10, so the LENGTH is at least 10.\nThe DOUBLE takes one scene of actor 7. A plan is then: 7, 4, DOUBLE, 7, 4, EMPTY, 7. Its LENGTH is 7.\nSix SLOTS are not enough. Actor 7 plays at least three scenes himself, and the last of them is in SLOT 7 or later.\nSo the answer is 7.",
  "tests": [
   {
    "input": "6\n1\n3\n7\n4\n7\n7\n4\n7",
    "output": "7"
   },
   {
    "input": "8\n3\n4\n2\n2\n2\n5\n5\n5\n5\n9",
    "output": "8"
   }
  ],
  "approach": [
   "First think without the DOUBLE. Let M be the largest number of scenes of one actor, and let C be the number of actors who have M scenes. The first and the last scene of such an actor are at least (M - 1) × D apart, and all C actors need their own last SLOT. So the LENGTH is at least (M - 1) × D + C. It is also at least N.",
   "The larger one of these two numbers can always be reached: put the busiest actors into rounds of D places and fill the others into the free places, one round after the other. If a round gets full, make the rounds longer.",
   "Scenes of the DOUBLE fit into any place. So he only makes the first number smaller, the N stays.",
   "That number gets smaller only when the busiest actors lose scenes. So give the DOUBLE K times one scene of an actor who has the most scenes at that moment.",
   "Keep a table that says how many actors have exactly 1, 2, 3 ... scenes. Then each of the K steps is one small change in the table."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import Counter\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, d = data[:3]\n    scenes = Counter(data[3:3 + n])\n    actors = [0] * (n + 1)      # actors[c] = how many actors have c scenes\n    for c in scenes.values():\n        actors[c] += 1\n    top = max(scenes.values())\n    while k > 0 and top > 0:\n        # all busiest actors give one scene, or as many of them as possible\n        give = min(k, actors[top])\n        actors[top] -= give\n        actors[top - 1] += give\n        k -= give\n        if actors[top] == 0:\n            top -= 1\n    if top == 0:\n        print(n)\n    else:\n        print(max(n, (top - 1) * d + actors[top]))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        long d = (long) in.nval;\n        HashMap<Integer, Integer> scenes = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            scenes.merge((int) in.nval, 1, Integer::sum);\n        }\n        PriorityQueue<Integer> busy = new PriorityQueue<>(Collections.reverseOrder());\n        busy.addAll(scenes.values());\n        while (k > 0 && !busy.isEmpty()) {\n            int c = busy.poll();\n            if (c > 1) busy.add(c - 1);\n            k--;\n        }\n        long best = n;\n        if (!busy.isEmpty()) {\n            long top = busy.peek(), same = 0;\n            for (int c : busy) if (c == top) same++;\n            best = Math.max(best, (top - 1) * d + same);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-camera-cart-on-the-hill",
  "title": "The camera cart on the hill",
  "slot": "medium",
  "topic": "Smoothest way first, then breadth-first search",
  "reported": {
   "when": "May 2026, HackWithInfy",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A film team works on a rocky hill near Hospet. The floor for the next scene is built from square stone blocks. They stand close together in R rows with C blocks in each row. Every block has its own height in centimetres, and the top of each block is flat. The hero of the film is afraid of horses, but in this scene he only walks.\n\nA cart with the camera stands on the first block of the first row. It has to come to the last block of the last row. In one MOVE the cart goes from its block to a block that touches it with one full side. So it can go up, down, left or right in the plan, but never across a corner, and it always stays on the R x C blocks. The cart may go in all four directions, not only towards the goal.\n\nWhen the heights of the two blocks of a MOVE are different, the camera gets a hit. The HIT of a MOVE is the difference of the two heights, always counted as a positive number or 0. It makes no difference if the cart goes to a higher block or to a lower block.\n\nThe SHOCK of a way is the largest HIT of all its MOVES. A way without any MOVE has the SHOCK 0. The camera man Balwant first wants the SHOCK to be as small as possible, because the lens is expensive. A way with this smallest possible SHOCK is called SOFT. There can be many SOFT ways, and he then wants one that is as short as possible.\n\nFind the smallest possible SHOCK, and the smallest number of MOVES of a SOFT way.",
  "plain": "You have a table of heights. Go from the top left cell to the bottom right cell, up, down, left or right. The SHOCK of a way is the largest height difference between two cells that follow each other on the way. First make the SHOCK as small as possible. Then, among the ways with this smallest SHOCK, find the one with the fewest MOVES. Print both numbers.",
  "note": "The HITS are not added up, only the largest one counts. And the way with the smallest SHOCK may have to go back up or to the left, so it can have more than R + C - 2 MOVES.",
  "input": "Line 1: two integers R and C, the number of rows and the number of blocks in each row.\nNext R lines: C integers each, the heights of the blocks of this row.",
  "output": "Two integers with a space between them: the smallest SHOCK and the fewest MOVES of a SOFT way.",
  "constraints": "1 ≤ R ≤ 200, 1 ≤ C ≤ 200\n1 ≤ height ≤ 1000000000",
  "explain": "The last block has the height 18. It touches only the blocks with 13 and 7, so the last HIT is at least 18 - 13 = 5. No way can have a SHOCK under 5.\nThe way 5, 3, 1, 5, 10, 15, 13, 18 has the HITS 2, 2, 4, 5, 5, 2, 5. Its SHOCK is 5, so it is SOFT. It has 7 MOVES and goes up one time, from the 5 in row 2 to the 10 in row 1.\nWays with only 5 MOVES exist, for example 5, 3, 1, 5, 13, 18. But here one HIT is 13 - 5 = 8, so they are not SOFT.\nAnother SOFT way is 5, 3, 1, 2, 7, 5, 10, 15, 13, 18, but it has 9 MOVES.\nThe answer is 5 7.",
  "tests": [
   {
    "input": "3 4\n5 13 10 15\n3 1 5 13\n20 2 7 18",
    "output": "5 7"
   },
   {
    "input": "2 2\n5 9\n1 5",
    "output": "4 2"
   }
  ],
  "approach": [
   "First find only the smallest SHOCK. Start on the first block and always go on with the block that can be reached with the smallest SHOCK so far. A heap gives this block quickly.",
   "When you go from a block to its neighbour, the new SHOCK is the larger one of the old SHOCK and the HIT of this MOVE.",
   "When the last block comes out of the heap, its SHOCK is the smallest possible one. Call it S.",
   "The fewest MOVES can not be read from this search, because it did not look at the length of the way.",
   "So search a second time, now round by round from the first block, and use only MOVES with a HIT of at most S. The round in which the last block is reached is the number of MOVES."
  ],
  "complexity": "O(R · C · log(R · C)) time, O(R · C) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols = data[0], data[1]\n    wide = cols + 2          # a border of walls around the table\n    h = [-1] * wide\n    pos = 2\n    for _ in range(rows):\n        h.append(-1)\n        h.extend(data[pos:pos + cols])\n        h.append(-1)\n        pos += cols\n    h.extend([-1] * wide)\n    start = wide + 1\n    goal = rows * wide + cols\n    around = (1, -1, wide, -wide)\n\n    big = 1 << 60\n    best = [big] * len(h)\n    best[start] = 0\n    heap = [(0, start)]\n    while heap:\n        d, a = heappop(heap)\n        if a == goal:\n            break\n        if d > best[a]:\n            continue\n        for step in around:\n            b = a + step\n            if h[b] < 0:\n                continue\n            e = abs(h[a] - h[b])\n            if e < d:\n                e = d\n            if e < best[b]:\n                best[b] = e\n                heappush(heap, (e, b))\n    shock = best[goal]\n\n    seen = [False] * len(h)\n    seen[start] = True\n    now = [start]\n    moves = 0\n    while not seen[goal]:\n        moves += 1\n        after = []\n        for a in now:\n            for step in around:\n                b = a + step\n                if h[b] >= 0 and not seen[b] and abs(h[a] - h[b]) <= shock:\n                    seen[b] = True\n                    after.append(b)\n        now = after\n    print(shock, moves)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int rows, cols;\n    static int[][] h;\n    static int[] dr = {0, 0, 1, -1}, dc = {1, -1, 0, 0};\n\n    // fewest moves with hits of at most limit, or -1\n    static int moves(int limit) {\n        int[] far = new int[rows * cols];\n        Arrays.fill(far, -1);\n        far[0] = 0;\n        int[] queue = new int[rows * cols];\n        int head = 0, tail = 1;\n        while (head < tail) {\n            int a = queue[head++], x = a / cols, y = a % cols;\n            for (int d = 0; d < 4; d++) {\n                int u = x + dr[d], v = y + dc[d];\n                if (u < 0 || v < 0 || u >= rows || v >= cols) continue;\n                int b = u * cols + v;\n                if (far[b] < 0 && Math.abs(h[x][y] - h[u][v]) <= limit) {\n                    far[b] = far[a] + 1;\n                    queue[tail++] = b;\n                }\n            }\n        }\n        return far[rows * cols - 1];\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        rows = (int) in.nval;\n        in.nextToken();\n        cols = (int) in.nval;\n        h = new int[rows][cols];\n        for (int i = 0; i < rows; i++) {\n            for (int j = 0; j < cols; j++) {\n                in.nextToken();\n                h[i][j] = (int) in.nval;\n            }\n        }\n        int low = 0, high = 1000000000;\n        while (low < high) {\n            int middle = (low + high) / 2;\n            if (moves(middle) >= 0) high = middle;\n            else low = middle + 1;\n        }\n        System.out.println(low + \" \" + moves(low));\n    }\n}"
  }
 },
 {
  "slug": "pumps-in-the-tea-garden",
  "title": "Pumps in the tea garden",
  "slot": "medium",
  "topic": "Greedy on a tree from the bottom",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "A tea garden above Munnar gets its water from one tank at the top of the hill. From the tank the water runs down through pipes. The pipes join N POINTS, numbered from 1 to N. POINT 1 is directly at the tank. Every other POINT gets its water through exactly one pipe, and this pipe comes from the POINT that is called its SOURCE. If you go from any POINT to its SOURCE, then to the SOURCE of this one, and so on, you always come to POINT 1 at the end. The numbers of the POINTS say nothing about their height on the hill.\n\nThe water becomes weaker with every pipe. Rohit can put PUMPS into some of the POINTS, at most one PUMP into each. The water that leaves a PUMP is strong again, but only downwards. A PUMP never helps a POINT that lies above it or beside it. The tank itself gives no strength at all, because it is old and low.\n\nThe plants are of different kinds, so every POINT has its own LIMIT. A POINT is HAPPY if there is a PUMP in the POINT itself, or if you can come to a PUMP by going from this POINT to its SOURCE again and again, with at most LIMIT such steps. A POINT with LIMIT 0 needs a PUMP in the POINT itself. It does not matter how many other POINTS are served by the same PUMP, and other PUMPS do not disturb.\n\nEvery PUMP costs the same money, and the tea is picked only in dry weather. Rohit wants all N POINTS to be HAPPY. Find the smallest number of PUMPS that he needs.",
  "plain": "You have a tree with place 1 at the top. Choose some places for a PUMP. For every place there must be a PUMP in the place itself or in one of the places above it on the way to the top, at most LIMIT steps away. Each place has its own LIMIT. Print the smallest number of PUMPS.",
  "note": "A PUMP helps only downwards. So a PUMP in one branch does nothing for another branch, and POINT 1 always needs its own PUMP.",
  "input": "Line 1: N, the number of POINTS.\nNext N lines: two integers SOURCE and LIMIT, for POINT 1, POINT 2, up to POINT N. The SOURCE of POINT 1 is written as 0.",
  "output": "One integer, the smallest number of PUMPS.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ LIMIT ≤ 100000",
  "explain": "POINT 1 has nothing above it, so it needs its own PUMP. POINT 6 has LIMIT 0, so it needs its own PUMP too.\nPOINT 5 has LIMIT 1 and SOURCE 2, so there must be a PUMP in 5 or in 2.\nPOINT 7 has LIMIT 1 and SOURCE 4, so there must be a PUMP in 7 or in 4. These are four different PUMPS.\nFour are also possible, in the POINTS 1, 2, 4 and 6. POINT 3 is one step below 1, and POINT 8 is one step below 4.\nThe answer is 4.",
  "tests": [
   {
    "input": "8\n0 3\n1 1\n1 2\n2 2\n2 1\n3 0\n4 1\n4 3",
    "output": "4"
   },
   {
    "input": "5\n0 0\n3 1\n1 5\n2 2\n4 1",
    "output": "3"
   }
  ],
  "approach": [
   "Begin at the bottom of the tree. A PUMP that is higher helps more POINTS, so put each PUMP as high as the POINTS below still allow.",
   "For every POINT keep one number, the REST: how many steps the next PUMP above may still be away. At first this is its own LIMIT.",
   "A POINT below that has no PUMP gives its REST minus 1 to its SOURCE. The SOURCE keeps the smallest of all these numbers and its own LIMIT.",
   "If the REST of a POINT is 0, the PUMP must be here. Count it. This POINT gives nothing to its SOURCE, because everything below is served.",
   "POINT 1 always gets a PUMP. To have every POINT after all POINTS below it, write the POINTS down level by level from the top and go through this list backwards."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    source = [0] + data[1:2 * n + 1:2]\n    rest = [0] + data[2:2 * n + 1:2]\n    below = [[] for _ in range(n + 1)]\n    for i in range(2, n + 1):\n        below[source[i]].append(i)\n    order = [1]\n    for a in order:\n        order.extend(below[a])\n    pumps = 1                    # the pump in point 1\n    for a in reversed(order):\n        if a == 1:\n            break\n        if rest[a] == 0:\n            pumps += 1\n        else:\n            s = source[a]\n            if rest[a] - 1 < rest[s]:\n                rest[s] = rest[a] - 1\n    print(pumps)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] source = new int[n + 1], rest = new int[n + 1], open = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            source[i] = next();\n            rest[i] = next();\n            open[source[i]]++;\n        }\n        // take a point when all points directly below it are done\n        int[] queue = new int[n];\n        int head = 0, tail = 0, pumps = 0;\n        for (int i = 1; i <= n; i++) if (open[i] == 0) queue[tail++] = i;\n        while (head < tail) {\n            int a = queue[head++], s = source[a];\n            if (a == 1 || rest[a] == 0) pumps++;\n            else rest[s] = Math.min(rest[s], rest[a] - 1);\n            if (s > 0 && --open[s] == 0) queue[tail++] = s;\n        }\n        System.out.println(pumps);\n    }\n}"
  }
 },
 {
  "slug": "the-cold-box-of-the-ward",
  "title": "The cold box of the ward",
  "slot": "medium",
  "topic": "Oldest use first, heap for the end times",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A ward of a big hospital in Davangere has a small COLD BOX for medicine. All packs in it together may weigh at most W grams. There are M kinds of medicine, kind 1 to kind M. A pack of a kind always has the same weight, and it stays good only for a certain LIFE after it was brought. In the evening the COLD BOX is empty.\n\nDuring the night there are Q CALLS. In each CALL a doctor asks for one kind at a certain minute. The nurse Nirupama does everything for a CALL in this same minute. First she throws away all SPOILED packs from the COLD BOX. If a pack was brought at minute A and its kind has the LIFE B, the pack is still good at minute A + B. From minute A + B + 1 on it is SPOILED.\n\nIf a pack of the kind is now in the COLD BOX, she takes a little from it and puts it back. A pack is never empty, and its use does not make its LIFE longer. If there is no pack of this kind, she must bring a new pack from the cellar. This is called a TRIP. The new pack always goes into the COLD BOX.\n\nBefore a new pack goes in, there must be room for it. As long as the weight would be more than W with the new pack, Nirupama throws away the good pack whose last use was the longest time ago. She does this again and again until the new pack fits. Bringing a new pack also counts as a use of it at this minute. A good pack that is thrown away for room is called a LOSS. SPOILED packs are not a LOSS.\n\nFind the number of TRIPS and the number of LOSSES of the night.",
  "plain": "A box holds packs with a total weight of at most W. For each request (minute, kind): first throw out the packs whose time is over. If the kind is in the box, it is only used. If not, bring a new pack, this is a TRIP. When there is not enough room for it, throw out the pack whose last use is the longest ago, again and again until the new pack fits. Each of these is a LOSS. Print the number of TRIPS and of LOSSES.",
  "note": "A use changes the order in which packs leave for room, but it does not change the minute in which a pack is SPOILED. And SPOILED packs must go out first, because they make room without a LOSS.",
  "input": "Line 1: W, the largest weight in the COLD BOX.\nLine 2: M, the number of kinds.\nLine 3: Q, the number of CALLS.\nNext M lines: two integers WEIGHT and LIFE, the grams and the minutes for kind 1, kind 2, up to kind M.\nNext Q lines: two integers MINUTE and KIND, in the order of the night. Each MINUTE is larger than the one before.",
  "output": "Two integers with a space between them: the number of TRIPS and the number of LOSSES.",
  "constraints": "1 ≤ M ≤ 200000, 1 ≤ Q ≤ 200000\n1 ≤ WEIGHT ≤ W ≤ 1000000000\n1 ≤ LIFE ≤ 1000000000, 1 ≤ MINUTE ≤ 1000000000",
  "explain": "W is 10. At the minutes 1 and 2 the kinds 1 and 2 are brought, together 4 + 3 = 7 grams. At minute 3 kind 1 is only used.\nMinute 5: kind 3 weighs 5, and 7 + 5 is too much. Kind 2 was used at minute 2 and kind 1 at minute 3, so kind 2 goes out. This is LOSS 1. Now 4 + 5 = 9 grams are inside. At minute 7 kind 3 is used.\nMinute 8: the pack of kind 1 was good until minute 1 + 6 = 7, so it is SPOILED and goes out. A new pack is brought, 5 + 4 = 9 grams.\nMinute 9: kind 4 weighs 6. The oldest use is now kind 3 at minute 7, so it goes out. This is LOSS 2, and 4 + 6 = 10 grams fit.\nThe TRIPS were at the minutes 1, 2, 5, 8 and 9. The answer is 5 2.",
  "tests": [
   {
    "input": "10\n4\n7\n4 6\n3 20\n5 20\n6 20\n1 1\n2 2\n3 1\n5 3\n7 3\n8 1\n9 4",
    "output": "5 2"
   },
   {
    "input": "5\n2\n4\n5 2\n5 9\n1 1\n3 1\n4 1\n6 2",
    "output": "3 1"
   }
  ],
  "approach": [
   "Two orders are needed for the packs in the box: who was used the longest time ago, and who is SPOILED first.",
   "For the first order use a hash map that also remembers the order of its entries. After each use, move the pack to the end. Then the pack at the front is the next one to leave for room.",
   "For the second order put (last good minute, kind) into a heap when a pack is brought. At each CALL take out all entries whose minute is over.",
   "A pack that left for room still has its old entry in the heap. So check first if the pack in the box really has this last good minute. If not, forget the entry.",
   "Keep the total weight all the time. Every pack goes in once and out at most once, so all CALLS together are fast."
  ],
  "complexity": "O(Q log Q + M) time, O(Q + M) space",
  "solution": {
   "python": "import sys\nfrom collections import OrderedDict\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    limit, m, q = data[:3]\n    weight = [0] + data[3:3 + 2 * m:2]\n    life = [0] + data[4:4 + 2 * m:2]\n    calls = data[3 + 2 * m:3 + 2 * m + 2 * q]\n    box = OrderedDict()      # kind -> last good minute, oldest use in front\n    ends = []\n    load = trips = losses = 0\n    for i in range(0, 2 * q, 2):\n        now = calls[i]\n        kind = calls[i + 1]\n        while ends and ends[0][0] < now:\n            end, old = heappop(ends)\n            if box.get(old) == end:\n                del box[old]\n                load -= weight[old]\n        if kind in box:\n            box.move_to_end(kind)\n            continue\n        trips += 1\n        while load + weight[kind] > limit:\n            old, end = box.popitem(last=False)\n            load -= weight[old]\n            losses += 1\n        load += weight[kind]\n        box[kind] = now + life[kind]\n        heappush(ends, (now + life[kind], kind))\n    print(trips, losses)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        long limit = next();\n        int m = next(), q = next();\n        long[] weight = new long[m + 1], life = new long[m + 1];\n        for (int i = 1; i <= m; i++) {\n            weight[i] = next();\n            life[i] = next();\n        }\n        // kind -> last good minute, the oldest use stands in front\n        LinkedHashMap<Integer, Long> box = new LinkedHashMap<>();\n        PriorityQueue<long[]> ends = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        long load = 0;\n        int trips = 0, losses = 0;\n        while (q-- > 0) {\n            long now = next();\n            int kind = next();\n            while (!ends.isEmpty() && ends.peek()[0] < now) {\n                long[] top = ends.poll();\n                int old = (int) top[1];\n                Long end = box.get(old);\n                if (end != null && end == top[0]) {\n                    box.remove(old);\n                    load -= weight[old];\n                }\n            }\n            Long good = box.remove(kind);\n            if (good != null) {\n                box.put(kind, good);\n                continue;\n            }\n            trips++;\n            while (load + weight[kind] > limit) {\n                int old = box.keySet().iterator().next();\n                box.remove(old);\n                load -= weight[old];\n                losses++;\n            }\n            load += weight[kind];\n            box.put(kind, now + life[kind]);\n            ends.add(new long[]{now + life[kind], kind});\n        }\n        System.out.println(trips + \" \" + losses);\n    }\n}"
  }
 },
 {
  "slug": "lamps-at-the-edge-of-the-stage",
  "title": "Lamps at the edge of the stage",
  "slot": "medium",
  "topic": "Forced moves from the left, two targets",
  "reported": {
   "when": "January 2026, on campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Tonight the dance school of Kalady shows its summer program. At the front edge of the stage N lamps stand in one row, numbered from 1 to N from the left. Each lamp is either ON or OFF. Somebody has played with them, so now some lamps are ON and some are OFF without any order.\n\nThe teacher Vidya cannot switch one lamp alone. She has a long wooden bar for this. She puts the bar on exactly K lamps that stand next to each other and pushes once. Every lamp under the bar changes: a lamp that is ON goes OFF, and a lamp that is OFF goes ON. This is one PUSH. The bar must always lie on K lamps, so no part of it may stick out over the left or the right end of the row. The bar can be put on the same place again later.\n\nOn the right side a heavy curtain hangs in front of the last T lamps. The people in the hall cannot see these T lamps, so it does not matter which of them are ON or OFF at the end. The bar can also lie on lamps behind the curtain. It can even lie partly before the curtain and partly behind it.\n\nThe stage is CALM if all lamps that the people can see are the same. This means that all of them are ON, or all of them are OFF. Vidya does not mind which of the two it is. The music starts in a few minutes. Find the smallest number of PUSHES that makes the stage CALM. If this is not possible, print -1.",
  "plain": "You have a row of N numbers, each is 0 or 1. In one move you choose exactly K neighbours and change each of them from 0 to 1 or from 1 to 0. At the end the first N - T numbers must all be equal, either all 0 or all 1. The last T numbers can be anything. Find the fewest moves, or print -1 if it is impossible.",
  "note": "Both ends are fine: all visible lamps ON, or all visible lamps OFF. You have to check both. And the bar can go behind the curtain, but not over the end of the row.",
  "input": "Line 1: N, the number of lamps.\nLine 2: K, the number of lamps under the bar.\nLine 3: T, the number of lamps behind the curtain.\nNext N lines: one number each, for lamp 1, lamp 2, up to lamp N. 1 means ON, 0 means OFF.",
  "output": "One integer, the smallest number of PUSHES, or -1.",
  "constraints": "1 ≤ N ≤ 1000000, 1 ≤ K ≤ N\n0 ≤ T ≤ N - 1",
  "explain": "There are 8 lamps, the bar covers 3 lamps, and the lamps 7 and 8 are behind the curtain. The row is 0 1 1 1 0 1 1 0.\nThe first PUSH is on the lamps 2, 3 and 4. The row becomes 0 0 0 0 0 1 1 0.\nThe second PUSH is on the lamps 6, 7 and 8. The row becomes 0 0 0 0 0 0 0 1.\nThe lamps 1 to 6 are all OFF. Lamp 8 is ON, but nobody can see it. So 2 PUSHES are enough.\nOne PUSH is not enough, and to get all visible lamps ON Vidya needs 4 PUSHES. The answer is 2.",
  "tests": [
   {
    "input": "8\n3\n2\n0\n1\n1\n1\n0\n1\n1\n0",
    "output": "2"
   },
   {
    "input": "5\n4\n0\n1\n0\n1\n0\n1",
    "output": "-1"
   }
  ],
  "approach": [
   "First choose the target, for example all ON. The sequence of the pushes does not matter, and pushing twice at the same place is the same as doing nothing.",
   "Look at lamp 1. Only a bar that begins at lamp 1 can change it. So if lamp 1 is wrong, this push must be done. After that lamp 1 is finished, and the same is true for lamp 2, lamp 3 and so on. There is never a choice.",
   "If a visible lamp is wrong, but a bar that begins there would go over the end of the row, this target is impossible.",
   "Do not really change K lamps for each push, that is too slow. Keep the number of pushes that cover the present lamp. It gets 1 larger when a push begins and 1 smaller K lamps later. If it is odd, the lamp is changed.",
   "Do this for all ON and for all OFF, and print the smaller number, or -1 if both are impossible."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, t = data[0], data[1], data[2]\n    lamp = data[3:3 + n]\n    best = -1\n    for target in (0, 1):\n        begin = [0] * n        # 1 if a push begins at this lamp\n        odd = 0                # 1 if an odd number of pushes covers the lamp\n        pushes = 0\n        for i in range(n - t):\n            if i >= k:\n                odd ^= begin[i - k]\n            if lamp[i] ^ odd != target:\n                if i + k > n:\n                    pushes = -1\n                    break\n                begin[i] = 1\n                odd ^= 1\n                pushes += 1\n        if pushes >= 0 and (best < 0 or pushes < best):\n            best = pushes\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int pushes(int[] lamp, int n, int k, int t, int target) {\n        int[] begin = new int[n];    // 1 if a push begins at this lamp\n        int odd = 0, count = 0;\n        for (int i = 0; i < n - t; i++) {\n            if (i >= k) odd ^= begin[i - k];\n            if ((lamp[i] ^ odd) != target) {\n                if (i + k > n) return -1;\n                begin[i] = 1;\n                odd ^= 1;\n                count++;\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        int t = (int) in.nval;\n        int[] lamp = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            lamp[i] = (int) in.nval;\n        }\n        int off = pushes(lamp, n, k, t, 0), on = pushes(lamp, n, k, t, 1);\n        System.out.println(off < 0 ? on : on < 0 ? off : Math.min(on, off));\n    }\n}"
  }
 },
 {
  "slug": "groups-of-the-dance-school",
  "title": "Groups of the dance school",
  "slot": "medium",
  "topic": "Sorting, then DP with a sliding minimum",
  "reported": {
   "when": "1 November 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-specialist-programmer-digital-specialist-engineer-off-campus-retest-experience/"
  },
  "statement": "The dance school of Kartik in Ongole has N new students. For each student he has written down one number, the LEVEL, after a short test. A student with a high LEVEL has danced before, and a student with a low LEVEL is a beginner. Two students can have the same LEVEL.\n\nKartik has to put all students into CLASSES. Every student goes into exactly one CLASS, and nobody can be sent home. A CLASS must have at least K students, because a dance with fewer people looks empty. It can have at most M students, because the room is not bigger. There can be as many CLASSES as he likes. The students stand in the list in the order in which they came to the office, but a CLASS can be made of any students from the list. They do not have to be neighbours in it.\n\nIt is hard to teach a CLASS in which the students are very different. The STRAIN of a CLASS is the largest LEVEL in it minus the smallest LEVEL in it. If all students of a CLASS have the same LEVEL, or if the CLASS has only one student, its STRAIN is 0. Every CLASS also needs its own teacher, and each teacher costs FEE points, always the same number.\n\nThe PRICE of a CLASS is its STRAIN plus the FEE. The lessons are in the evening, so all CLASSES can use the same music. Kartik adds up the PRICES of all CLASSES and wants this total to be as small as possible.\n\nFind the smallest possible total. If the students cannot be put into CLASSES by these rules, print -1.",
  "plain": "Put N numbers into groups. Each number is in exactly one group, and each group has from K to M numbers. A group costs its largest number minus its smallest number, plus FEE. You can choose any numbers for a group, not only neighbours in the list. Make the total cost as small as possible, or print -1 if it cannot be done.",
  "note": "More groups make the differences smaller, but each group costs the FEE again. Also, it can be impossible: 5 students cannot be put into groups of exactly 3.",
  "input": "Line 1: N, the number of students.\nLine 2: K, the smallest size of a CLASS.\nLine 3: M, the largest size of a CLASS.\nLine 4: FEE, the points for one teacher.\nNext N lines: one integer each, the LEVEL of a student.",
  "output": "One integer, the smallest possible total, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ K ≤ M ≤ N\n0 ≤ FEE ≤ 1000000000\n0 ≤ LEVEL ≤ 1000000000",
  "explain": "Put the students with 11, 12, 14 into one CLASS. The STRAIN is 3 and the PRICE is 3 + 3 = 6.\nThe students with 19, 20, 21 are the second CLASS, with the PRICE 2 + 3 = 5.\nThe students with 30 and 33 are the third CLASS, with the PRICE 3 + 3 = 6. The total is 6 + 5 + 6 = 17.\nWith four CLASSES of two students the best total is 22, and with two CLASSES of four students it is 27.\nNothing gives less than 17.",
  "tests": [
   {
    "input": "8\n2\n4\n3\n12\n30\n14\n20\n33\n21\n19\n11",
    "output": "17"
   },
   {
    "input": "5\n3\n3\n4\n7\n7\n1\n9\n2",
    "output": "-1"
   }
  ],
  "approach": [
   "Sort the LEVELS. There is always a best plan in which every CLASS is a block of neighbours in the sorted list. If two CLASSES mix, you can exchange students without making the total larger.",
   "Let cost[i] be the smallest total for the first i students of the sorted list. cost[0] is 0.",
   "The last CLASS begins after some place j, and i - j is from K to M. Then cost[i] = cost[j] - level[j + 1] + level[i] + FEE.",
   "Only the part cost[j] - level[j + 1] depends on j. So for each i you need the smallest such value for j from i - M to i - K.",
   "Both ends of this range move to the right by one each time. Keep a line of candidates: remove a value from the back if the new one is not larger, and from the front if it is too far away."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, m, fee = data[:4]\n    a = sorted(data[4:4 + n])\n    far = 10 ** 18\n    cost = [far] * (n + 1)\n    cost[0] = 0\n    line = deque()           # pairs (cost[j] - a[j], j), smallest in front\n    for i in range(k, n + 1):\n        j = i - k\n        if cost[j] < far:\n            v = cost[j] - a[j]\n            while line and line[-1][0] >= v:\n                line.pop()\n            line.append((v, j))\n        while line and line[0][1] < i - m:\n            line.popleft()\n        if line:\n            cost[i] = line[0][0] + a[i - 1] + fee\n    print(cost[n] if cost[n] < far else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next(), m = next();\n        long fee = next(), far = Long.MAX_VALUE;\n        Integer[] a = new Integer[n];\n        for (int i = 0; i < n; i++) a[i] = next();\n        Arrays.sort(a);\n        long[] cost = new long[n + 1];\n        Arrays.fill(cost, far);\n        cost[0] = 0;\n        ArrayDeque<Integer> line = new ArrayDeque<>();\n        for (int i = k; i <= n; i++) {\n            int j = i - k;\n            if (cost[j] < far) {\n                long v = cost[j] - a[j];\n                while (!line.isEmpty() && cost[line.peekLast()] - a[line.peekLast()] >= v) line.pollLast();\n                line.addLast(j);\n            }\n            while (!line.isEmpty() && line.peekFirst() < i - m) line.pollFirst();\n            if (!line.isEmpty()) {\n                int f = line.peekFirst();\n                cost[i] = cost[f] - a[f] + a[i - 1] + fee;\n            }\n        }\n        System.out.println(cost[n] < far ? cost[n] : -1);\n    }\n}"
  }
 },
 {
  "slug": "the-loop-of-film",
  "title": "The loop of film",
  "slot": "medium",
  "topic": "Moving window with boxes of values",
  "reported": {
   "when": "9 September 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8512263/"
  },
  "statement": "The film museum of Kolhapur has a very old projector. It does not use a normal roll. It uses a LOOP, which is a strip of film whose two ends are glued together. The LOOP has N pictures, numbered from 1 to N in the order in which the lamp shows them. After picture N the lamp shows picture 1 again. The projector is painted green and still has its first lamp.\n\nVaishali repairs the LOOP. With a small meter she has measured one whole number for every picture, its BRIGHTNESS. Two different pictures are called TWINS if their BRIGHTNESS values differ by at most D. Two pictures with the same BRIGHTNESS are TWINS too.\n\nOne STEP goes from a picture to the picture directly beside it on the LOOP, forwards or backwards. Because the strip is closed, there are always two ways to come from one picture to another picture, one in each direction. The REACH of two pictures is the number of STEPS on the shorter of these two ways. If both ways have the same number of STEPS, the REACH is this number.\n\nWhen TWINS are too near to each other, the eye sees an ugly flicker. Before she cuts anything, Vaishali wants to know how bad it is.\n\nLook at all pairs of TWINS on the LOOP and find the smallest REACH. If there are no TWINS at all, print -1.",
  "plain": "Numbers stand in a circle. Find two different places whose numbers differ by at most D and which are as near to each other as possible. TWINS are such a pair. REACH is the distance of the two places, counted the shorter way around the circle. Print the smallest distance, or -1 if no two numbers are so close.",
  "note": "Picture N and picture 1 are neighbours. A pair with one picture near the end of the list and one near the beginning can have a very small REACH.",
  "input": "Line 1: N, the number of pictures.\nLine 2: D, the largest difference of two TWINS.\nNext N lines: one integer each, the BRIGHTNESS of picture 1, picture 2, up to picture N.",
  "output": "One integer, the smallest REACH of two TWINS, or -1.",
  "constraints": "2 ≤ N ≤ 100000\n0 ≤ D ≤ 1000000000\n0 ≤ BRIGHTNESS ≤ 1000000000",
  "explain": "D is 2. The BRIGHTNESS values are 10, 40, 21, 60, 38, 80, 12, 95.\nPictures 2 and 5 have 40 and 38, so they are TWINS. Their REACH is 3.\nPictures 1 and 7 have 10 and 12, so they are TWINS too. One way has 6 STEPS, the other way goes 7, 8, 1 and has 2 STEPS. Their REACH is 2.\nAll other pairs differ by more than 2, so the answer is 2.",
  "tests": [
   {
    "input": "8\n2\n10\n40\n21\n60\n38\n80\n12\n95",
    "output": "2"
   },
   {
    "input": "4\n3\n5\n20\n9\n13",
    "output": "-1"
   }
  ],
  "approach": [
   "Write the list two times, one after the other. Then a way over the end of the LOOP is a normal way in this long list. Only distances up to N / 2 are interesting.",
   "Go through the long list and remember only the last few places: those that are nearer than the best REACH found until now. So the window can only get smaller.",
   "No two numbers in this window are TWINS, or the best REACH would already be smaller.",
   "Put each number of the window into a box with the number value / (D + 1), rounded down. Numbers in one box are always TWINS, so a box never holds more than one number.",
   "For a new number only its own box and the two boxes beside it can hold a TWIN. Look at these three, take the nearest place, and make the window smaller."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, d = data[0], data[1]\n    a = data[2:2 + n]\n    half = n // 2\n    a += a[:half]\n    width = d + 1\n    best = half + 1          # only a distance below best is interesting\n    box = {}                 # number of the box -> place in the long list\n    left = 0\n    for j, x in enumerate(a):\n        while left <= j - best:\n            del box[a[left] // width]\n            left += 1\n        b = x // width\n        near = box.get(b, -1)\n        i = box.get(b - 1, -1)\n        if i > near and x - a[i] <= d:\n            near = i\n        i = box.get(b + 1, -1)\n        if i > near and a[i] - x <= d:\n            near = i\n        if near >= 0:\n            best = j - near\n            while left <= near:\n                del box[a[left] // width]\n                left += 1\n        box[b] = j\n    print(best if best <= half else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int d = (int) in.nval;\n        int half = n / 2, size = n + half;\n        int[] a = new int[size];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        for (int i = n; i < size; i++) a[i] = a[i - n];\n        int width = d + 1, best = half + 1, left = 0;\n        HashMap<Integer, Integer> box = new HashMap<>();\n        for (int j = 0; j < size; j++) {\n            while (left <= j - best) box.remove(a[left++] / width);\n            int b = a[j] / width, near = -1;\n            for (int c = b - 1; c <= b + 1; c++) {\n                Integer i = box.get(c);\n                if (i != null && i > near && Math.abs(a[i] - a[j]) <= d) near = i;\n            }\n            if (near >= 0) {\n                best = j - near;\n                while (left <= near) box.remove(a[left++] / width);\n            }\n            box.put(b, j);\n        }\n        System.out.println(best <= half ? best : -1);\n    }\n}"
  }
 },
 {
  "slug": "the-chart-of-the-metro-drivers",
  "title": "The chart of the metro drivers",
  "slot": "medium",
  "topic": "Counting DP with moving sums over days",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A new metro line has opened in Thane, and Gayatri writes the work charts for its drivers. A chart is for one driver and for N days. It is a word with N letters, one letter for each day, and the first letter is for day 1. The letter A means that the driver is at home. B means that he drives in the daytime, and C means that he drives at night. No other letters are used in a finished chart.\n\nThe company has two rules. The letter A may stand at most X times in the whole chart, because there are not enough drivers. And night work makes people tired. So there may never be more than Y letters C directly one after another. An A or a B between them is enough, and then the driver can work at night again.\n\nFor the next N days the office has already sent a sheet, and it is not empty. For some days the letter is already written on it, and Gayatri must not change it. On all other days there is a question mark. She replaces each question mark by one of the letters A, B or C. The letters that were already on the sheet follow no plan of their own. They count for the two rules in the same way as the letters that she writes.\n\nA chart is FAIR if it comes from the sheet in this way and follows both rules. Two charts are different if at least one day has a different letter. Find the number of different FAIR charts. If the sheet itself already breaks a rule, the number is 0. The number can be very large, so print it modulo 1000000007.",
  "plain": "You get a word made of A, B, C and question marks. Replace each question mark by A, B or C. At the end there may be at most X letters A in the whole word, and never more than Y letters C directly side by side. Count the different words that you can get, and print the count modulo 1000000007.",
  "note": "The limit for A is for the whole chart, but the limit for C is only for letters that stand directly side by side. The letters that are already on the sheet count too.",
  "input": "Line 1: X, the largest number of letters A in the chart.\nLine 2: Y, the largest number of letters C directly one after another.\nLine 3: the sheet, a word with N signs. Each sign is A, B, C or ?.",
  "output": "One integer, the number of FAIR charts modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 2000\n0 ≤ X ≤ 100, 1 ≤ Y ≤ 20",
  "explain": "The sheet is ?C??, with X = 1 and Y = 2. Day 2 is already C.\nWithout any A there are 5 FAIR charts: BCBB, BCBC, BCCB, CCBB, CCBC. The charts CCCB, CCCC and BCCC have three C side by side, so they are not FAIR.\nWith A on day 1 there are 3: ACBB, ACBC, ACCB. With A on day 3 there are 4: BCAB, BCAC, CCAB, CCAC.\nWith A on day 4 there are 3: BCBA, BCCA, CCBA.\nTogether these are 5 + 3 + 4 + 3 = 15.",
  "tests": [
   {
    "input": "1\n2\n?C??",
    "output": "15"
   },
   {
    "input": "0\n1\n????",
    "output": "8"
   }
  ],
  "approach": [
   "Go through the days and keep for each number a of letters A: how many beginnings of the chart are possible (ALL), and how many of them do not end with C (OPEN). The empty beginning counts as OPEN.",
   "If the day may be B, every beginning can go on with B. If the day may be A, every beginning with a - 1 letters A can go on with A. Both give the new OPEN.",
   "A beginning that ends with C has a last row of 1 to Y letters C, and before this row stands an OPEN beginning. So the number of these beginnings is the sum of the last Y values of OPEN.",
   "Do not add these Y values again each day. Add the newest value and take away the one that is too old.",
   "If a day cannot be C, the row of C ends there, and this sum starts again from 0. The answer is the sum of ALL for a from 0 to X after the last day."
  ],
  "complexity": "O(N · X) time, O(X · Y) space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\n\ndef main():\n    data = sys.stdin.read().split()\n    x, y, sheet = int(data[0]), int(data[1]), data[2]\n    mod = 1000000007\n    every = [1] + [0] * x         # all beginnings, by the number of A\n    not_c = every[:]              # beginnings that do not end with C\n    zero = [0] * (x + 1)\n    window = zero[:]              # sum of the lists in row\n    row = deque()\n    for sign in sheet:\n        if sign in 'C?':\n            row.append(not_c)\n            window = [p + q for p, q in zip(window, not_c)]\n            if len(row) > y:\n                window = [p - q for p, q in zip(window, row.popleft())]\n            window = [p % mod for p in window]\n        else:\n            row.clear()\n            window = zero[:]\n        not_c = every[:] if sign in 'B?' else zero[:]\n        if sign in 'A?':\n            for a in range(1, x + 1):\n                not_c[a] += every[a - 1]\n        every = [(p + q) % mod for p, q in zip(not_c, window)]\n        not_c = [p % mod for p in not_c]\n    print(sum(every) % mod)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int x = in.nextInt(), y = in.nextInt();\n        String sheet = in.next();\n        long mod = 1000000007L;\n        // count[a][c] = beginnings with a letters A that end with exactly c letters C\n        long[][] count = new long[x + 1][y + 1];\n        count[0][0] = 1;\n        for (char sign : sheet.toCharArray()) {\n            long[][] next = new long[x + 1][y + 1];\n            for (int a = 0; a <= x; a++) {\n                long all = 0;\n                for (int c = 0; c <= y; c++) {\n                    all += count[a][c];\n                    if (c < y && (sign == 'C' || sign == '?')) next[a][c + 1] = count[a][c];\n                }\n                all %= mod;\n                if (sign == 'B' || sign == '?') next[a][0] = (next[a][0] + all) % mod;\n                if (a < x && (sign == 'A' || sign == '?')) next[a + 1][0] = (next[a + 1][0] + all) % mod;\n            }\n            count = next;\n        }\n        long answer = 0;\n        for (long[] line : count) for (long v : line) answer += v;\n        System.out.println(answer % mod);\n    }\n}"
  }
 },
 {
  "slug": "cables-between-the-libraries",
  "title": "Cables between the libraries",
  "slot": "medium",
  "topic": "Going backwards in time, joining groups",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "In the district of Nizamabad there are N libraries, numbered from 1 to N. Between them lie M cables, numbered from 1 to M in the order of the list. Each cable joins two libraries, and messages can go through it in both directions. Two libraries can be joined by more than one cable. A message can also travel through other libraries on its way.\n\nSome libraries together are called a TEAM if messages can go from each of them to each other one of them, directly or through other libraries, and if no further library can be reached from them. A library that has no working cable is a TEAM alone. So at every moment each library belongs to exactly one TEAM.\n\nThe state wants to show one common list of books on the screens. For this a TEAM needs enough computers, and every library has exactly one. So a TEAM is called USEFUL if it has at least S libraries. A smaller TEAM is not USEFUL and shows an empty screen. It does not matter how the cables lie inside a TEAM.\n\nThe cables are old. In the rainy season K of them break, one after the other, and a cable that is broken is never repaired. The librarian Jayesh has written down the numbers of the broken cables in the order in which they broke. No cable is on his list twice, and the cables that are not on the list work until the end.\n\nAfter each break Jayesh counts the USEFUL TEAMS that exist at this moment and writes the count into a book. He does not count before the first break. So at the end there are K counts in the book. Find the sum of these K counts.",
  "plain": "You have a network of N places and M links. K of the links break, one after the other, in a given order. After each break look at the groups of places that are still joined. Count the groups with at least S places. Add up these K counts and print the sum.",
  "note": "When a cable breaks, the TEAM does not always fall into two parts, because there can be another way around. And one break can also make two USEFUL TEAMS out of one, so the count can go up and down.",
  "input": "Line 1: N, the number of libraries.\nLine 2: M, the number of cables.\nLine 3: K, the number of cables that break.\nLine 4: S, the smallest size of a USEFUL TEAM.\nNext M lines: two integers A and B, a cable between the libraries A and B, for cable 1, cable 2, up to cable M.\nNext K lines: one integer each, the number of a cable that breaks, in the order of the breaks.",
  "output": "One integer, the sum of the K counts.",
  "constraints": "2 ≤ N ≤ 100000, 1 ≤ K ≤ M ≤ 100000\n1 ≤ S ≤ N, A and B are different",
  "explain": "S is 3. The cables 4, 1, 5 and 2 break in this order.\nAfter cable 4 the TEAMS are (1 2 3) and (4 5 6). Both are USEFUL, so the count is 2.\nAfter cable 1 the libraries 1 and 2 are still joined through library 3. The count is 2 again.\nAfter cable 5 the TEAMS are (1 2 3), (4) and (5 6). The count is 1.\nAfter cable 2 the TEAMS are (1 3), (2), (4) and (5 6). The count is 0. The sum is 2 + 2 + 1 + 0 = 5.",
  "tests": [
   {
    "input": "6\n6\n4\n3\n1 2\n2 3\n1 3\n3 4\n4 5\n5 6\n4\n1\n5\n2",
    "output": "5"
   },
   {
    "input": "4\n3\n3\n2\n1 2\n2 3\n3 4\n2\n1\n3",
    "output": "3"
   }
  ],
  "approach": [
   "It is hard to see what falls apart when a cable breaks. It is easy to see what comes together when a cable is added. So go backwards in time.",
   "Begin with the state after the last break: put in only the cables that never break. Every library starts as a TEAM alone, and each cable joins two TEAMS if they are different.",
   "To join quickly, every TEAM has one leader. Each library points to another one on the way to its leader, and these ways are made shorter again and again.",
   "Keep the size at the leader and the number of USEFUL TEAMS. When two TEAMS join, take away the USEFUL ones among the two, and add 1 if the new TEAM is USEFUL.",
   "Add the present count to the sum, then put back the cable that broke last. Go on until all K counts are added."
  ],
  "complexity": "O((N + M) log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k, s = data[:4]\n    a = data[4:4 + 2 * m:2]\n    b = data[5:5 + 2 * m:2]\n    broken = data[4 + 2 * m:4 + 2 * m + k]\n    leader = list(range(n + 1))\n    size = [1] * (n + 1)\n    useful = n if s == 1 else 0\n\n    def find(x):\n        while leader[x] != x:\n            leader[x] = leader[leader[x]]\n            x = leader[x]\n        return x\n\n    def join(i):\n        nonlocal useful\n        x, y = find(a[i]), find(b[i])\n        if x == y:\n            return\n        if size[x] < size[y]:\n            x, y = y, x\n        useful -= (size[x] >= s) + (size[y] >= s)\n        leader[y] = x\n        size[x] += size[y]\n        useful += size[x] >= s\n\n    out = set(broken)\n    for i in range(m):\n        if i + 1 not in out:\n            join(i)\n    total = 0\n    for c in reversed(broken):\n        total += useful\n        join(c - 1)\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int[] leader, size;\n    static int s, useful;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int find(int x) {\n        while (leader[x] != x) {\n            leader[x] = leader[leader[x]];\n            x = leader[x];\n        }\n        return x;\n    }\n\n    static void join(int a, int b) {\n        int x = find(a), y = find(b);\n        if (x == y) return;\n        if (size[x] < size[y]) {\n            int t = x;\n            x = y;\n            y = t;\n        }\n        if (size[x] >= s) useful--;\n        if (size[y] >= s) useful--;\n        leader[y] = x;\n        size[x] += size[y];\n        if (size[x] >= s) useful++;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), k = next();\n        s = next();\n        leader = new int[n + 1];\n        size = new int[n + 1];\n        for (int i = 0; i <= n; i++) {\n            leader[i] = i;\n            size[i] = 1;\n        }\n        useful = s == 1 ? n : 0;\n        int[] a = new int[m + 1], b = new int[m + 1], order = new int[k];\n        for (int i = 1; i <= m; i++) {\n            a[i] = next();\n            b[i] = next();\n        }\n        boolean[] broken = new boolean[m + 1];\n        for (int i = 0; i < k; i++) {\n            order[i] = next();\n            broken[order[i]] = true;\n        }\n        for (int i = 1; i <= m; i++) if (!broken[i]) join(a[i], b[i]);\n        long total = 0;\n        for (int i = k - 1; i >= 0; i--) {\n            total += useful;\n            join(a[order[i]], b[order[i]]);\n        }\n        System.out.println(total);\n    }\n}"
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
  "slug": "the-rusty-number-wheels",
  "title": "The rusty number wheels",
  "slot": "medium",
  "topic": "Needed changes first, then the best digits",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the hall of the main post office of Ratlam stands an old counting machine. On its front there is one row of N metal wheels, wheel 1 on the left side to wheel N on the right side. Each wheel shows one digit from 0 to 9. The digits of all wheels, read from left to right, make a long NUMBER. This NUMBER may also begin with 0. The machine is older than the building.\n\nSome wheels are FREE. The post master Sudarshan can turn a FREE wheel so that it shows any other digit he likes. This is called one CHANGE, and it does not matter how far the wheel is turned. The other wheels are full of rust and can never be moved. A line of N signs tells which wheels are FREE: sign number i belongs to wheel i, 1 means that the wheel is FREE, and 0 means that it is rusty.\n\nFor a photo in the newspaper the NUMBER must be FAIR. It is FAIR if it is the same when you read the digits from right to left. Sudarshan has little time, so he can make at most K CHANGES. He may also make fewer, or none.\n\nAmong all FAIR NUMBERS that he can get in this way, he wants the largest one. All these NUMBERS have N digits, so the usual comparison of numbers is meant. The largest one is called the PHOTO NUMBER.\n\nFind the sum of the digits of the PHOTO NUMBER, and the number of wheels that show another digit in it than at the beginning. If he can not get any FAIR NUMBER, print the word IMPOSSIBLE.",
  "plain": "You have a row of N digits. You may change at most K of them, but only at places where the second line has a 1. After that the row must read the same from both ends. Make it as large as possible as a number. Print the sum of its digits and how many digits are different from the old row. Print IMPOSSIBLE if it can not be done.",
  "note": "Do not spend all CHANGES on the first digits. Some of them are needed to make the other places FAIR. And a rusty wheel decides also the digit of the wheel opposite to it.",
  "input": "Line 1: N, the number of wheels.\nLine 2: K, the largest number of CHANGES.\nLine 3: N digits without spaces, the NUMBER at the beginning.\nLine 4: N signs 0 or 1 without spaces, 1 for a FREE wheel and 0 for a rusty wheel.",
  "output": "Two integers with a space between them, the sum of the digits and the number of changed wheels, or the word IMPOSSIBLE.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ K ≤ N",
  "explain": "The NUMBER is 3 8 1 4 5 7 3, and the signs are 1 1 0 1 1 1 1. Only wheel 3 with the digit 1 is rusty. At most 4 CHANGES are allowed.\nThe NUMBER 9 8 1 4 1 8 9 is FAIR. Wheels 1, 5, 6 and 7 show another digit than before, so it needs 4 CHANGES. The rusty wheel 3 still shows 1.\nLarger FAIR NUMBERS with a 1 on wheel 3 need too many CHANGES. For example, 9 8 1 9 1 8 9 needs 5, and 9 9 1 4 1 9 9 needs 5 too.\nSo the PHOTO NUMBER is 9 8 1 4 1 8 9. Its digits have the sum 40, and 4 wheels show another digit. The answer is 40 4.",
  "tests": [
   {
    "input": "7\n4\n3814573\n1101111",
    "output": "40 4"
   },
   {
    "input": "4\n4\n1231\n1001",
    "output": "IMPOSSIBLE"
   }
  ],
  "approach": [
   "Look at the wheels in pairs: the first and the last, the second and the last but one, and so on.",
   "First count only the CHANGES that are needed. A pair with two different digits needs one CHANGE. If both wheels of such a pair are rusty, or if more than K CHANGES are needed in total, the answer is IMPOSSIBLE.",
   "The rest of K is free for making digits larger. The digits on the left are the most important, so go through the pairs from the outside to the inside.",
   "If one wheel of a pair is rusty, both wheels must show its digit, nothing can be improved.",
   "If both are FREE, look how many CHANGES the digit 9 on both wheels needs, and how many more this is than what was already counted. If the rest is enough, do it. If not, equal digits stay, and of two different digits the larger one is taken.",
   "At the end, a FREE wheel in the middle can become 9 if one CHANGE is left."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    n, k = int(data[0]), int(data[1])\n    d = list(map(int, data[2]))\n    free = data[3]\n    half = n // 2\n    need = 0\n    for i in range(half):\n        j = n - 1 - i\n        if d[i] != d[j]:\n            need += 1\n            if free[i] == '0' and free[j] == '0':\n                print('IMPOSSIBLE')\n                return\n    if need > k:\n        print('IMPOSSIBLE')\n        return\n    rest = k - need\n    total = 0\n    for i in range(half):\n        j = n - 1 - i\n        a, b = d[i], d[j]\n        if free[i] == '0':\n            digit = a\n        elif free[j] == '0':\n            digit = b\n        else:\n            more = (a != 9) + (b != 9) - (a != b)\n            if more <= rest:\n                rest -= more\n                digit = 9\n            else:\n                digit = max(a, b)\n        total += 2 * digit\n    if n % 2 == 1:\n        digit = d[half]\n        if free[half] == '1' and digit != 9 and rest > 0:\n            digit = 9\n            rest -= 1\n        total += digit\n    print(total, k - rest)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        int k = Integer.parseInt(in.readLine().trim());\n        char[] old = in.readLine().trim().toCharArray();\n        char[] free = in.readLine().trim().toCharArray();\n        char[] now = old.clone();\n        int used = 0;\n        // needed changes: write the digit that must be there, or the larger one\n        for (int i = 0, j = n - 1; i < j; i++, j--) {\n            if (old[i] == old[j]) continue;\n            used++;\n            if (free[i] == '0' && free[j] == '0') used = n + 1;\n            if (used > k) {\n                System.out.println(\"IMPOSSIBLE\");\n                return;\n            }\n            char c = (char) Math.max(old[i], old[j]);\n            if (free[i] == '0') c = old[i];\n            if (free[j] == '0') c = old[j];\n            now[i] = now[j] = c;\n        }\n        // use the rest from the outside to the inside\n        for (int i = 0, j = n - 1; i <= j; i++, j--) {\n            if (free[i] == '0' || free[j] == '0' || now[i] == '9') continue;\n            int more;\n            if (i == j) more = 1;\n            else more = old[i] == old[j] ? 2 : 1;\n            if (used + more <= k) {\n                used += more;\n                now[i] = now[j] = '9';\n            }\n        }\n        long sum = 0;\n        for (char c : now) sum += c - '0';\n        System.out.println(sum + \" \" + used);\n    }\n}"
  }
 },
 {
  "slug": "cakes-for-two-ovens",
  "title": "Cakes for two ovens",
  "slot": "medium",
  "topic": "Knapsack with the load of one machine",
  "reported": {
   "when": "5 September 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8503419/"
  },
  "statement": "The bakery of Balram in Rourkela has two ovens. The old one is heated with wood, the new one with electricity. In the evening there are N orders for the next morning, and each order is for one kind of cake.\n\nAn order is never divided, so all its cakes go into the same oven. The same order does not need the same time in both ovens. For every order Balram knows two numbers: WOOD is the number of minutes in the old oven, and POWER is the number of minutes in the new oven. Some cakes are faster in the old oven, some in the new one, and some need the same time in both. Balram is free to choose the oven for each order.\n\nAn oven bakes only one order at a time. When one order is ready, the next one can go in at once, without any break. Both ovens start at minute 0 and work side by side, each with its own orders. It can also happen that one oven gets no order at all.\n\nBalram has a good friend, Shalini, who has her own bakery in the next street. She will take at most K of the N orders and bake them in her own oven. Balram decides which orders she gets, and he can also give her fewer than K orders or none. These orders cost no time in his two ovens, and he does not wait for them.\n\nBalram can go home when both of his ovens are finished with all the orders that he kept. This minute is called the CLOSING. If he kept no order at all, the CLOSING is 0. Find the smallest possible CLOSING.",
  "plain": "There are N jobs and two machines that work at the same time. Each job has one time for machine 1 and another time for machine 2. You may throw away at most K jobs. Every other job goes to one of the two machines. The CLOSING is the larger one of the two total times. Make it as small as possible and print it.",
  "note": "It is not always right to give away the order with the longest times, and it is not always right to put an order into the oven where it is faster.",
  "input": "Line 1: N, the number of orders.\nLine 2: K, the largest number of orders that Shalini takes.\nNext N lines: two integers WOOD and POWER, the minutes of one order in the old oven and in the new oven.",
  "output": "One integer, the smallest possible CLOSING.",
  "constraints": "1 ≤ N ≤ 100, 0 ≤ K ≤ 5\n1 ≤ WOOD, 1 ≤ POWER\nThe sum of all WOOD is at most 10000, and the sum of all POWER is at most 10000.",
  "explain": "Balram gives the order 8 11 to Shalini.\nThe orders 7 3 and 4 7 go into the old oven, which needs 7 + 4 = 11 minutes.\nThe orders 12 8 and 9 3 go into the new oven, which needs 8 + 3 = 11 minutes. So the CLOSING is 11.\nIf he gives away the order 12 8 instead, which has the largest sum of both times, the best CLOSING is 12.\nNo other plan is better than 11, so the answer is 11.",
  "tests": [
   {
    "input": "5\n1\n12 8\n8 11\n9 3\n7 3\n4 7",
    "output": "11"
   },
   {
    "input": "3\n0\n5 6\n5 6\n5 6",
    "output": "10"
   }
  ],
  "approach": [
   "Trying all ways is impossible, because every order has two or three choices. But many ways are the same for the future.",
   "Go through the orders one by one. Remember only two things about the past: how many orders were given away, and the total minutes X of the old oven.",
   "For each such pair keep one number: the smallest possible total minutes of the new oven. A larger one can never be better.",
   "A new order has three choices: X grows by WOOD, or the kept number grows by POWER, or the count of orders given away grows by 1.",
   "At the end look at all pairs. The CLOSING of a pair is the larger one of X and the kept number. Print the smallest."
  ],
  "complexity": "O(N · K · S) time, O(K · S) space, where S is the sum of all WOOD",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k = data[0], data[1]\n    far = 10 ** 9\n    # best[g][x]: smallest minutes of the new oven, g orders given away,\n    # x minutes in the old oven\n    best = [[0]] + [[far] for _ in range(k)]\n    for i in range(n):\n        wood, power = data[2 + 2 * i], data[3 + 2 * i]\n        gap = [far] * wood\n        new = []\n        for g in range(k + 1):\n            old = best[g]\n            to_new = [v + power for v in old] + gap\n            to_old = gap + old\n            if g:\n                new.append(list(map(min, to_new, to_old, best[g - 1] + gap)))\n            else:\n                new.append(list(map(min, to_new, to_old)))\n        best = new\n    print(min(max(x, v) for row in best for x, v in enumerate(row)))\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), k = in.nextInt();\n        int size = 10001, far = 1000000000;\n        int[][] best = new int[k + 1][size];\n        for (int[] row : best) Arrays.fill(row, far);\n        best[0][0] = 0;\n        for (int i = 0; i < n; i++) {\n            int wood = in.nextInt(), power = in.nextInt();\n            for (int g = k; g >= 0; g--) {\n                for (int x = size - 1; x >= 0; x--) {\n                    int v = Math.min(far, best[g][x] + power);\n                    if (x >= wood) v = Math.min(v, best[g][x - wood]);\n                    if (g > 0) v = Math.min(v, best[g - 1][x]);\n                    best[g][x] = v;\n                }\n            }\n        }\n        int answer = far;\n        for (int[] row : best)\n            for (int x = 0; x < size; x++) answer = Math.min(answer, Math.max(x, row[x]));\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "one-rate-for-the-ship",
  "title": "One rate for the ship",
  "slot": "medium",
  "topic": "Sort by smallest rate, heap of points",
  "reported": {
   "when": "1 November 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-specialist-programmer-digital-specialist-engineer-off-campus-retest-experience/"
  },
  "statement": "A ship full of cement has come to the port of Machilipatnam, and it must be empty before the evening. The port officer Nirmala needs a TEAM of exactly K workers for this. N workers stand at the gate this morning. She writes down three numbers for each of them.\n\nThe first number is his POINTS. It tells how strong and how quick he is. The second number is his FLOOR. This is the smallest number of rupees for which he works on this day. If he would get less than his FLOOR, he does not come. The third number tells if he may drive the crane. It is 1 if he has a crane card and 0 if he has none.\n\nThe port wants no fights about money, so the pay in a TEAM is fair. Nirmala chooses one RATE for the whole TEAM. The RATE is a whole number of rupees, and it is the same for all workers of the TEAM. Each worker of the TEAM then gets the RATE multiplied by his POINTS. He gets exactly this, also if it is much more than his FLOOR.\n\nTwo things must be true, or the ship cannot be emptied. Every worker of the TEAM gets at least his own FLOOR. And at least one worker of the TEAM has a crane card, because the bags are lifted by the crane. More than one crane card in the TEAM is fine too. The workers who are not chosen get nothing, and they go to the next ship.\n\nThe BILL is the money that all workers of the TEAM get together. Nirmala chooses the TEAM and the RATE. Find the smallest possible BILL. If no TEAM is possible, print -1.",
  "plain": "Choose exactly K of N workers, at least one of them with a crane card. Choose one whole number, the RATE. Each chosen worker is paid RATE times his POINTS, and this must be at least his FLOOR. Make the sum of all payments as small as possible and print it. Print -1 if there is no worker with a crane card.",
  "note": "The RATE is the same for the whole TEAM. So one worker with a high FLOOR and few POINTS makes all the others more expensive. The RATE must also be a whole number, so 11.5 rupees for one point is not possible.",
  "input": "Line 1: N, the number of workers at the gate.\nLine 2: K, the exact number of workers in the TEAM.\nNext N lines: three integers each, the POINTS, the FLOOR and the crane card (1 or 0) of a worker.",
  "output": "One integer, the smallest possible BILL, or -1.",
  "constraints": "1 ≤ N ≤ 100000, 1 ≤ K ≤ N\n1 ≤ POINTS ≤ 10000, 1 ≤ FLOOR ≤ 1000000000",
  "explain": "The TEAM needs 3 workers. Only worker 1 has a crane card, so he must be in it.\nWorker 1 has 4 POINTS and wants at least 46 rupees. The RATE 11 gives only 44, so the RATE must be at least 12.\nTake the workers 1, 2 and 5 with the RATE 12. They get 48, 72 and 72 rupees, and they want 46, 33 and 50. The BILL is 192.\nWith worker 4 in place of worker 2 or 5 the BILL is 12 × 18 = 216. Worker 3 needs the RATE 19, and then the BILL is at least 19 × 12 = 228.\nThe workers 2, 4 and 5 would cost only 9 × 20 = 180, but none of them has a crane card. The answer is 192.",
  "tests": [
   {
    "input": "5\n3\n4 46 1\n6 33 0\n2 38 0\n8 30 0\n6 50 0",
    "output": "192"
   },
   {
    "input": "3\n2\n5 20 0\n7 21 0\n1 9 0",
    "output": "-1"
   }
  ],
  "approach": [
   "For each worker calculate the smallest RATE that he accepts: his FLOOR divided by his POINTS, rounded up. The RATE of a TEAM is the largest of these numbers.",
   "Sort the workers by this number and go through them from small to large. At each worker, use his number as the RATE. Everybody seen so far accepts it.",
   "With a fixed RATE the BILL is smallest if the sum of the POINTS is smallest. So keep the K smallest POINTS seen so far in a heap with the largest on top, and also keep their sum.",
   "Now the crane card. Remember the smallest POINTS of all workers with a card seen so far. If this number is larger than the largest in the heap, nobody in the heap has a card. Then put this worker in the place of the largest one.",
   "If the heap has K workers and a card was seen, RATE times this sum is a possible BILL. Take the smallest of all."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappushpop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    workers = []\n    for i in range(2, 2 + 3 * n, 3):\n        points, floor, card = data[i], data[i + 1], data[i + 2]\n        workers.append(((floor + points - 1) // points, points, card))\n    workers.sort()\n    heap = []             # the k smallest points, as negative numbers\n    total = 0\n    driver = None         # smallest points of a worker with a card\n    best = -1\n    for rate, points, card in workers:\n        total += points\n        if len(heap) < k:\n            heappush(heap, -points)\n        else:\n            total += heappushpop(heap, -points)\n        if card and (driver is None or points < driver):\n            driver = points\n        if len(heap) == k and driver is not None:\n            largest = -heap[0]\n            team = total\n            if driver > largest:\n                team += driver - largest\n            bill = rate * team\n            if best < 0 or bill < best:\n                best = bill\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        long[][] workers = new long[n][3];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            long points = (long) in.nval;\n            in.nextToken();\n            long floor = (long) in.nval;\n            in.nextToken();\n            workers[i][0] = (floor + points - 1) / points;\n            workers[i][1] = points;\n            workers[i][2] = (long) in.nval;\n        }\n        Arrays.sort(workers, (p, q) -> Long.compare(p[0], q[0]));\n        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());\n        long total = 0, driver = Long.MAX_VALUE, best = -1;\n        for (long[] w : workers) {\n            total += w[1];\n            heap.add(w[1]);\n            if (heap.size() > k) total -= heap.poll();\n            if (w[2] == 1) driver = Math.min(driver, w[1]);\n            if (heap.size() == k && driver < Long.MAX_VALUE) {\n                long team = total + Math.max(0, driver - heap.peek());\n                long bill = w[0] * team;\n                if (best < 0 || bill < best) best = bill;\n            }\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-machine-in-the-tea-garden",
  "title": "The machine in the tea garden",
  "slot": "medium",
  "topic": "Rising choice with best sum, two states",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A path goes up through a tea garden in Kotagiri, and N fields lie along it, numbered from 1 to N. Lakhan walks this path only once, from field 1 to field N, and he never goes back. For each field he knows the WORTH of its leaves in rupees, a whole number above 0.\n\nAt each field Lakhan can pick all the leaves of this field, or he can walk past and pick nothing there. When he picks, he puts the leaves into a small machine that he carries on his back. The machine is a gift from his uncle, and it has a strange rule. It takes the leaves of a field only if their WORTH is really larger than the WORTH of the leaves that it took directly before. Leaves with the same WORTH are not taken. The very first leaves are always taken.\n\nThe machine has a red button. After Lakhan presses it, the machine forgets everything that it took before. So the next leaves can have any WORTH, small, equal or large. After that the old rule holds again. Lakhan can press the button at any time on the path, but it needs a new battery for this. The battery costs C rupees, and he has only one with him. So he can press the button at most once, and he pays the C rupees only if he presses it.\n\nLakhan may pick only leaves that the machine takes. The PROFIT is the WORTH of all fields where he picked, added together, minus C if he pressed the button. Find the largest possible PROFIT.",
  "plain": "You have a row of N numbers. Choose some of them from left to right. Each chosen number must be larger than the chosen number before it. One time you may break this rule, and then the next chosen number can be anything, but this costs C. Make the sum of the chosen numbers, minus C if you broke the rule, as large as possible.",
  "note": "The button can be pressed after any field, not only when the first rising row is as long as possible. And it is not always worth its price, so also check the choice without the button.",
  "input": "Line 1: N, the number of fields.\nLine 2: C, the price for pressing the button.\nNext N lines: one integer each, the WORTH of field 1, field 2, up to field N.",
  "output": "One integer, the largest possible PROFIT.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ C ≤ 1000000000\n1 ≤ WORTH ≤ 1000000000",
  "explain": "The fields are worth 6, 11, 4, 7, 5, 9, 8 and the button costs 3.\nLakhan picks 6 and 11. Then he presses the button and picks 4, 7 and 9.\nThe PROFIT is 6 + 11 + 4 + 7 + 9 - 3 = 34.\nWithout the button the best is 6 + 7 + 9 = 22.\nWith 4, 5, 9 or 4, 5, 8 after the button he gets less than with 4, 7, 9. No other choice gives more than 34.",
  "tests": [
   {
    "input": "7\n3\n6\n11\n4\n7\n5\n9\n8",
    "output": "34"
   },
   {
    "input": "3\n2\n5\n5\n5",
    "output": "8"
   }
  ],
  "approach": [
   "For each field keep two numbers. FIRST is the best sum of a choice that ends with this field, without the button. SECOND is the same, but the button was already pressed.",
   "FIRST is the WORTH plus the largest FIRST of an earlier field with a smaller WORTH, or plus 0.",
   "SECOND is the WORTH plus the larger of two numbers: the largest SECOND of an earlier field with a smaller WORTH, or the largest FIRST of any earlier field minus C.",
   "Looking at all earlier fields each time is too slow. Give the different WORTHS places in sorted order, and use a Fenwick tree that answers: what is the largest number at the places below this one. One tree for FIRST, one for SECOND.",
   "The answer is the largest FIRST or SECOND of all fields."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, c = data[0], data[1]\n    a = data[2:2 + n]\n    place = {x: i + 1 for i, x in enumerate(sorted(set(a)))}\n    size = len(place)\n    low = -10 ** 18\n    tree1 = [0] * (size + 1)\n    tree2 = [low] * (size + 1)\n    best1 = 0            # largest FIRST so far\n    best2 = 0\n    for x in a:\n        p = place[x]\n        f = 0\n        s = best1 - c\n        i = p - 1\n        while i:\n            if tree1[i] > f:\n                f = tree1[i]\n            if tree2[i] > s:\n                s = tree2[i]\n            i &= i - 1\n        f += x\n        s += x\n        i = p\n        while i <= size:\n            if tree1[i] < f:\n                tree1[i] = f\n            if tree2[i] < s:\n                tree2[i] = s\n            i += i & -i\n        if f > best1:\n            best1 = f\n        if s > best2:\n            best2 = s\n    print(max(best1, best2))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long c = (long) in.nval;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        int[] sorted = a.clone();\n        Arrays.sort(sorted);\n        int size = 0;\n        for (int i = 0; i < n; i++) if (i == 0 || sorted[i] != sorted[i - 1]) sorted[size++] = sorted[i];\n        long[] tree1 = new long[size + 1], tree2 = new long[size + 1];\n        Arrays.fill(tree2, Long.MIN_VALUE / 2);\n        long best1 = 0, best2 = 0;\n        for (int x : a) {\n            int p = Arrays.binarySearch(sorted, 0, size, x) + 1;\n            long f = 0, s = best1 - c;\n            for (int i = p - 1; i > 0; i &= i - 1) {\n                f = Math.max(f, tree1[i]);\n                s = Math.max(s, tree2[i]);\n            }\n            f += x;\n            s += x;\n            for (int i = p; i <= size; i += i & -i) {\n                tree1[i] = Math.max(tree1[i], f);\n                tree2[i] = Math.max(tree2[i], s);\n            }\n            best1 = Math.max(best1, f);\n            best2 = Math.max(best2, s);\n        }\n        System.out.println(Math.max(best1, best2));\n    }\n}"
  }
 },
 {
  "slug": "vans-that-keep-the-clock",
  "title": "Vans that keep the clock",
  "slot": "medium",
  "topic": "Shortest path where waiting depends on the clock",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "In the hills around Coonoor there are N post offices, numbered from 1 to N. Between them drive M post vans. Every van has its own line with four numbers U, V, EVERY and DRIVE. The van line goes only from office U to office V. The way back is not allowed, but there can be another line for it. There can also be more than one line from the same U to the same V.\n\nA van line keeps the clock. Its vans leave office U at minute 0 and then again after each EVERY minutes, so at the minutes 0, EVERY, 2 · EVERY, 3 · EVERY and so on. At other minutes no van of this line leaves. The drive to office V takes DRIVE minutes. But the roads are closed late at night. No van of any line leaves after minute LAST. A van that leaves exactly at minute LAST still goes, and a van that is already on the road always drives to the end of its line.\n\nLavanya brings an important parcel to office 1 at minute START. There it is ready at once, so it can also go with a van that leaves exactly at minute START. In every other office where the parcel changes from one van to the next, a clerk first writes it into a book. This takes exactly ENTRY minutes from the arrival. After that the parcel can take any van that leaves at this minute or later. The parcel is small, so every van has space for it, and it can wait in an office as long as needed.\n\nIn office N nothing is written, because the parcel is given out at the door. The clock counts the minutes on and on and never goes back to 0. Find the earliest minute at which the parcel can arrive at office N. If it cannot arrive there at all, print -1.",
  "plain": "A parcel goes from office 1 to office N with vans. The vans of a line leave only at the minutes 0, EVERY, 2 · EVERY and so on, and never after minute LAST. In each office in between, the parcel must first stay ENTRY minutes before it can take the next van. It begins in office 1 at minute START. Print the earliest arrival at office N, or -1.",
  "note": "The ENTRY minutes are needed in the offices in between, but not in office 1 and not in office N. And the way with the shortest drives can be bad because of the waiting.",
  "input": "Line 1: N, the number of offices.\nLine 2: M, the number of van lines.\nLine 3: START, the minute when the parcel is ready in office 1.\nLine 4: ENTRY, the minutes for the book in each office in between.\nLine 5: LAST, the last minute at which vans can leave.\nNext M lines: four integers U, V, EVERY and DRIVE, one van line.",
  "output": "One integer, the earliest minute of arrival at office N, or -1.",
  "constraints": "2 ≤ N ≤ 100000, 1 ≤ M ≤ 100000\n0 ≤ START, ENTRY, LAST ≤ 1000000000\n1 ≤ EVERY, DRIVE ≤ 1000000, U and V are different",
  "explain": "The parcel is ready in office 1 at minute 3.\nThe line from 1 to 4 leaves at 0, 25, 50. The parcel would leave at 25 and arrive at 29.\nOver office 2: leave at 10, arrive at 15, ready at 17, leave at 30, arrive at 40.\nOver office 3: leave at 4, arrive at 11, ready at 13, leave at 18, arrive at 27.\nThe earliest arrival is 27.",
  "tests": [
   {
    "input": "4\n5\n3\n2\n60\n1 2 10 5\n2 4 15 10\n1 3 4 7\n3 4 6 9\n1 4 25 4",
    "output": "27"
   },
   {
    "input": "3\n2\n1\n5\n20\n1 2 6 4\n2 3 8 1",
    "output": "17"
   }
  ],
  "approach": [
   "If the parcel is in an office earlier, it can do everything that a later parcel can do, because it can wait. So only the earliest arrival in each office is important.",
   "Begin with office 1. Always go on from the office with the earliest arrival among those not finished yet. A heap gives this office quickly.",
   "From this office look at all its lines. The parcel is ready at the arrival plus ENTRY (in office 1 at START).",
   "The next van leaves at the first multiple of EVERY that is not before this minute. If this is after LAST, the line is of no use.",
   "Otherwise add DRIVE and keep the result if it is earlier than the known arrival. The arrival of office N is the answer."
  ],
  "complexity": "O((N + M) log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, start, entry, last = data[:5]\n    lines = [[] for _ in range(n + 1)]\n    it = iter(data[5:5 + 4 * m])\n    for u, v, every, drive in zip(it, it, it, it):\n        lines[u].append((v, every, drive))\n    best = [float('inf')] * (n + 1)\n    best[1] = start\n    heap = [(start, 1)]\n    while heap:\n        t, u = heappop(heap)\n        if t > best[u]:\n            continue\n        if u == n:\n            print(t)\n            return\n        ready = t if u == 1 else t + entry\n        for v, every, drive in lines[u]:\n            leave = (ready + every - 1) // every * every\n            if leave <= last and leave + drive < best[v]:\n                best[v] = leave + drive\n                heappush(heap, (best[v], v))\n    print(-1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        long start = next(), entry = next(), last = next();\n        List<List<int[]>> lines = new ArrayList<>();\n        for (int i = 0; i <= n; i++) lines.add(new ArrayList<>());\n        for (int i = 0; i < m; i++) {\n            int u = next();\n            lines.get(u).add(new int[]{next(), next(), next()});\n        }\n        long[] best = new long[n + 1];\n        Arrays.fill(best, Long.MAX_VALUE);\n        best[1] = start;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{start, 1});\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            int u = (int) top[1];\n            if (top[0] > best[u]) continue;\n            long ready = u == 1 ? start : top[0] + entry;\n            for (int[] line : lines.get(u)) {\n                long leave = (ready + line[1] - 1) / line[1] * line[1];\n                if (leave <= last && leave + line[2] < best[line[0]]) {\n                    best[line[0]] = leave + line[2];\n                    heap.add(new long[]{best[line[0]], line[0]});\n                }\n            }\n        }\n        System.out.println(best[n] == Long.MAX_VALUE ? -1 : best[n]);\n    }\n}"
  }
 },
 {
  "slug": "stamps-on-the-heavy-parcel",
  "title": "Stamps on the heavy parcel",
  "slot": "medium",
  "topic": "Counting knapsack with moving sums",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A farmer has brought a very heavy parcel to the post office of Mahoba. The parcel needs stamps for exactly T rupees, not one rupee more and not one rupee less. Savita works at the window, and she is alone because it is a holiday in the next town.\n\nIn her drawer there are stamps of K kinds. We call them kind 1, kind 2, up to kind K. For each kind she knows the VALUE of one stamp in rupees, and the STOCK, which is the number of stamps of this kind in the drawer. She cannot use more stamps than the STOCK. Two kinds can have the same VALUE. They still are two different kinds, because they show different pictures.\n\nThe head of the office does not like a stamp that stands alone. So there is one more rule for the parcel. If Savita uses a kind at all, she must use at least 2 stamps of this kind. It is also fine to leave out a kind completely.\n\nA COVER tells for each kind how many of its stamps go on the parcel, and it follows all these rules and has the exact sum T. It does not matter at which place of the parcel a stamp is, and stamps of the same kind all look the same. So two COVERS are different only if there is a kind of which they use a different number of stamps.\n\nSavita has time, and she wonders how many different COVERS there are. This number can be very large. Print it modulo 1000000007.",
  "plain": "You have K kinds of stamps. For each kind you know the worth of one stamp and how many stamps there are. Count the ways to reach exactly the sum T. The order of the stamps does not matter. From each kind you take either 0 stamps or at least 2 stamps, but not more than there are. Two kinds with the same worth are still different kinds. Print the count modulo 1000000007.",
  "note": "Taking exactly one stamp of a kind is forbidden. And two kinds with the same VALUE are counted separately, so 2 stamps of kind 1 and 2 stamps of kind 3 are different COVERS.",
  "input": "Line 1: K, the number of kinds.\nLine 2: T, the sum that the parcel needs.\nNext K lines: two integers each, the VALUE and the STOCK of a kind.",
  "output": "One integer, the number of COVERS modulo 1000000007.",
  "constraints": "1 ≤ K ≤ 100, 1 ≤ T ≤ 10000\n1 ≤ VALUE ≤ 10000, 1 ≤ STOCK ≤ 10000",
  "explain": "The parcel needs 12 rupees. Kind 1 has 4 stamps of 2, kind 2 has 5 stamps of 3, kind 3 has 3 stamps of 2, kind 4 has 2 stamps of 5.\nFour stamps of kind 2 give 4 × 3 = 12.\nTwo stamps of kind 2 give 6. The other 6 rupees are 3 stamps of kind 1 or 3 stamps of kind 3. These are 2 COVERS.\nKinds 1 and 3 together need 6 stamps: 4 and 2, or 3 and 3. These are 2 more COVERS.\nTwo stamps of kind 4 give 10, and then one stamp of 2 would stand alone, which is forbidden. So the answer is 1 + 2 + 2 = 5.",
  "tests": [
   {
    "input": "4\n12\n2 4\n3 5\n2 3\n5 2",
    "output": "5"
   },
   {
    "input": "2\n10\n5 1\n3 9",
    "output": "0"
   }
  ],
  "approach": [
   "Let ways[s] be the number of ways to reach the sum s with the kinds seen so far. At the start only ways[0] = 1.",
   "For a new kind with VALUE v and STOCK c, the new count for s is ways[s] (kind left out) plus ways[s - 2v] + ways[s - 3v] + ... + ways[s - cv].",
   "Adding this long row again for every s is too slow. But the row for s and the row for s - v are almost the same.",
   "Row(s) = Row(s - v) + ways[s - 2v] - ways[s - (c + 1)v]. So each sum needs only a few steps.",
   "Always read from the old list and write into a new one, so that a kind is not used twice. The answer is ways[T]."
  ],
  "complexity": "O(K · T) time, O(T) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    k, t = data[0], data[1]\n    mod = 1000000007\n    ways = [0] * (t + 1)\n    ways[0] = 1\n    for i in range(k):\n        v, c = data[2 + 2 * i], data[3 + 2 * i]\n        if c < 2:\n            continue\n        new = ways[:]\n        row = [0] * (t + 1)\n        out = (c + 1) * v\n        for s in range(2 * v, t + 1):\n            x = row[s - v] + ways[s - 2 * v]\n            if s >= out:\n                x -= ways[s - out]\n            x %= mod\n            row[s] = x\n            new[s] = (ways[s] + x) % mod\n        ways = new\n    print(ways[t])\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int k = in.nextInt(), t = in.nextInt();\n        long mod = 1000000007L;\n        long[] ways = new long[t + 1];\n        ways[0] = 1;\n        for (int i = 0; i < k; i++) {\n            int v = in.nextInt(), c = in.nextInt();\n            if (c < 2) continue;\n            long[] next = ways.clone();\n            long[] row = new long[t + 1];\n            long out = (long) (c + 1) * v;\n            for (int s = 2 * v; s <= t; s++) {\n                long x = row[s - v] + ways[s - 2 * v];\n                if (s >= out) x += mod - ways[(int) (s - out)];\n                row[s] = x % mod;\n                next[s] = (ways[s] + row[s]) % mod;\n            }\n            ways = next;\n        }\n        System.out.println(ways[t]);\n    }\n}"
  }
 },
 {
  "slug": "arrows-in-the-hospital-lanes",
  "title": "Arrows in the hospital lanes",
  "slot": "medium",
  "topic": "Shortest path with two costs",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "The new hospital in Bilaspur is as big as a small town. It has N buildings, numbered from 1 to N, and M lanes between them. Every lane is so narrow that cars can drive in one direction only. A lane with the numbers U and V has an arrow on the ground that points from U to V, and nobody may drive against the arrow. Two buildings can be joined by more than one lane.\n\nBuilding 1 is the gate and building N is the emergency room. The ambulances must be able to drive from building 1 to building N. Today this is perhaps impossible, because the arrows were painted by people who only go on foot.\n\nDoctor Sameera may change some arrows. To TURN a lane means to paint its arrow in the other direction. After that the lane can only be used from V to U. The lanes are of two kinds. The arrow of a SOFT lane is made of paint, and such a lane can be TURNED. The arrow of a HARD lane is made of stone, and such a lane can never be TURNED. All changes are done at night, before the first ambulance comes. The trees beside the lanes stay where they are.\n\nPaint is expensive. So first of all the number of TURNED lanes must be as small as possible. There may be different ways to choose this smallest number of lanes. Among all of them Sameera takes one that gives the shortest TRIP. The TRIP is the way of an ambulance from building 1 to building N on which it drives through as few lanes as possible.\n\nPrint the smallest number of TURNED lanes and then the number of lanes of the TRIP. If no change of SOFT lanes makes the way possible, print only -1.",
  "plain": "You have one-way roads. A road of kind 0 may be turned around, a road of kind 1 may not. You want to drive from place 1 to place N. First turn as few roads as possible. Then, with this smallest number, make the way from 1 to N as short as possible, counted in roads. Print both numbers, or only -1 if it cannot be done.",
  "note": "The two goals are not equal. A shorter way that needs one more TURNED lane is worse. And do not forget that a HARD lane can still be used in the direction of its arrow.",
  "input": "Line 1: N, the number of buildings.\nLine 2: M, the number of lanes.\nNext M lines: three integers U, V and KIND. The arrow points from U to V. KIND is 0 for a SOFT lane and 1 for a HARD lane.",
  "output": "Two integers on one line, the number of TURNED lanes and the number of lanes of the TRIP, or only -1.",
  "constraints": "2 ≤ N ≤ 50000, 1 ≤ M ≤ 50000\nU and V are different",
  "explain": "Without a change an ambulance can reach only the buildings 2 and 5, so at least one lane must be TURNED.\nTURN the lane from 3 to 2. Now the way 1, 2, 3, 6 is open. It has 3 lanes.\nTURN the lane from 3 to 5 instead. Then the way is 1, 2, 5, 3, 6 with 4 lanes, which is longer.\nThe way 1, 4, 6 has only 2 lanes, but two lanes must be TURNED for it. The lane from 6 to 1 is HARD, so it does not help.\nThe answer is 1 3.",
  "tests": [
   {
    "input": "6\n8\n1 2 0\n3 2 0\n3 6 0\n6 1 1\n4 1 0\n6 4 0\n2 5 0\n3 5 0",
    "output": "1 3"
   },
   {
    "input": "3\n3\n1 2 0\n3 2 1\n3 1 1",
    "output": "-1"
   }
  ],
  "approach": [
   "Look only at the way of one ambulance. It pays 0 for a lane in the direction of the arrow and 1 for a SOFT lane against the arrow. Lanes that are not on the way never need to be TURNED.",
   "So add for each SOFT lane a second road from V to U with price 1.",
   "The cost of a way has two parts: the price and the number of lanes. Compare the price first, and the number of lanes only when the price is equal.",
   "This works like one normal number, for example price · 1000000 + lanes.",
   "Now find the cheapest way from building 1: always go on from the building with the smallest cost, with the help of a heap."
  ],
  "complexity": "O((N + M) log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    big = 1000000\n    roads = [[] for _ in range(n + 1)]\n    it = iter(data[2:2 + 3 * m])\n    for u, v, kind in zip(it, it, it):\n        roads[u].append((v, 1))\n        if kind == 0:\n            roads[v].append((u, big + 1))\n    best = [big * big] * (n + 1)\n    best[1] = 0\n    heap = [(0, 1)]\n    while heap:\n        d, a = heappop(heap)\n        if d > best[a]:\n            continue\n        if a == n:\n            print(d // big, d % big)\n            return\n        for b, w in roads[a]:\n            if d + w < best[b]:\n                best[b] = d + w\n                heappush(heap, (d + w, b))\n    print(-1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        long big = 1000000;\n        List<List<long[]>> roads = new ArrayList<>();\n        for (int i = 0; i <= n; i++) roads.add(new ArrayList<>());\n        for (int i = 0; i < m; i++) {\n            int u = next(), v = next(), kind = next();\n            roads.get(u).add(new long[]{v, 1});\n            if (kind == 0) roads.get(v).add(new long[]{u, big + 1});\n        }\n        long[] best = new long[n + 1];\n        Arrays.fill(best, Long.MAX_VALUE);\n        best[1] = 0;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{0, 1});\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            int a = (int) top[1];\n            if (top[0] > best[a]) continue;\n            for (long[] r : roads.get(a)) {\n                int b = (int) r[0];\n                long d = top[0] + r[1];\n                if (d < best[b]) {\n                    best[b] = d;\n                    heap.add(new long[]{d, b});\n                }\n            }\n        }\n        if (best[n] == Long.MAX_VALUE) System.out.println(-1);\n        else System.out.println(best[n] / big + \" \" + best[n] % big);\n    }\n}"
  }
 },
 {
  "slug": "colours-of-the-metro",
  "title": "Colours of the metro",
  "slot": "medium",
  "topic": "Longest way in a tree, with counting",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "The metro of a new city in the south has N stations, numbered from 1 to N. They are joined by N - 1 tunnels. A train can go through a tunnel in both directions. From every station you can come to every other station, and the network has no circles, so there is exactly one way between two stations if you never go back. Every tunnel has a LENGTH in metres.\n\nThe painter Bhargavi has painted each station in one colour. The colours are written as numbers, and many stations can have the same number. Station 1 is the oldest one, but the painter did not know this.\n\nA company wants to make an advertisement in the metro. A train starts in one station and stops in another one, and a camera looks out of the window. The director says that the colour must change every time. So a RIDE is a way between two different stations, without going back, on which any two stations that come directly one after the other have different colours. The same colour may come again later on the RIDE, only not in the very next station. The first and the last station of the RIDE belong to it too.\n\nThe LENGTH of a RIDE is the sum of the LENGTHS of all its tunnels. A RIDE from station A to station B and the RIDE from B to A are the same RIDE and count only once. The director wants a LONG RIDE. This is a RIDE for which no other RIDE has a larger LENGTH, so there can be more than one LONG RIDE.\n\nPrint the LENGTH of a LONG RIDE and then the number of LONG RIDES. If there is no RIDE at all, print 0 0.",
  "plain": "You have a tree. Each place has a colour and each edge has a length. Look only at ways on which two places that are joined directly never have the same colour. Find the largest total length of such a way. Then count how many ways have this largest length. A way and the same way backwards count once.",
  "note": "The rule is only about stations that are directly joined on the way. The first and the third station may have the same colour. And the longest way does not have to go through station 1.",
  "input": "Line 1: N, the number of stations.\nNext N lines: one integer each, the colour of station 1, station 2, up to station N.\nNext N - 1 lines: three integers A, B and LENGTH, a tunnel between the stations A and B.",
  "output": "Two integers on one line, the largest LENGTH of a RIDE and the number of RIDES with this LENGTH. Print 0 0 if there is no RIDE.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ colour ≤ 1000000000\n1 ≤ LENGTH ≤ 1000000000",
  "explain": "The tunnel between 5 and 6 is 9 metres long, but both stations have colour 3. So no RIDE can use it.\nThe way 1, 2, 3, 4, 7 has the colours 3, 5, 3, 5, 8, so it is a RIDE. Its LENGTH is 4 + 2 + 5 + 1 = 12.\nThe way 5, 2, 3, 4, 7 has the colours 3, 5, 3, 5, 8 too, and its LENGTH is 4 + 2 + 5 + 1 = 12.\nNo RIDE is longer, and no other RIDE has 12 metres. So the output is 12 2.",
  "tests": [
   {
    "input": "7\n3\n5\n3\n5\n3\n3\n8\n1 2 4\n2 3 2\n3 4 5\n2 5 4\n5 6 9\n4 7 1",
    "output": "12 2"
   },
   {
    "input": "4\n1\n2\n2\n2\n2 1 5\n3 1 5\n1 4 5",
    "output": "10 3"
   }
  ],
  "approach": [
   "A tunnel between two stations of the same colour can never be used, so act as if it is not there.",
   "Choose station 1 as the top. For every station keep two numbers about the ways that begin there and go only down: the largest LENGTH, and how many ways have it. At first these are 0 and 1, the way that stays in the station.",
   "Work from the bottom to the top. When you add a station below, its best way becomes longer by the tunnel between them.",
   "Before you change the two numbers of the upper station, put its best way and the new way together. This is a RIDE with its highest point here. The number of such RIDES is the product of the two counts.",
   "Compare this LENGTH with the best one of all. If it is larger, begin a new count, and if it is equal, add to the count."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    colour = [0] + data[1:n + 1]\n    near = [[] for _ in range(n + 1)]\n    it = iter(data[n + 1:n + 1 + 3 * (n - 1)])\n    for a, b, w in zip(it, it, it):\n        near[a].append((b, w))\n        near[b].append((a, w))\n    up = [0] * (n + 1)\n    cable = [0] * (n + 1)\n    order = [1]\n    for a in order:\n        for b, w in near[a]:\n            if b != up[a]:\n                up[b] = a\n                cable[b] = w\n                order.append(b)\n    deep = [0] * (n + 1)\n    ways = [1] * (n + 1)\n    best = count = 0\n    for i in range(n - 1, 0, -1):\n        b = order[i]\n        a = up[b]\n        if colour[a] == colour[b]:\n            continue\n        d = deep[b] + cable[b]\n        total = deep[a] + d\n        if total > best:\n            best = total\n            count = ways[a] * ways[b]\n        elif total == best:\n            count += ways[a] * ways[b]\n        if d > deep[a]:\n            deep[a] = d\n            ways[a] = ways[b]\n        elif d == deep[a]:\n            ways[a] += ways[b]\n    print(best, count)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] colour = new int[n + 1];\n        for (int i = 1; i <= n; i++) colour[i] = next();\n        int[] head = new int[n + 1], go = new int[2 * n], to = new int[2 * n], len = new int[2 * n];\n        Arrays.fill(head, -1);\n        int e = 0;\n        for (int i = 1; i < n; i++) {\n            int a = next(), b = next(), w = next();\n            to[e] = b; len[e] = w; go[e] = head[a]; head[a] = e++;\n            to[e] = a; len[e] = w; go[e] = head[b]; head[b] = e++;\n        }\n        int[] up = new int[n + 1], order = new int[n];\n        long[] tunnel = new long[n + 1], deep = new long[n + 1], ways = new long[n + 1];\n        int size = 1;\n        order[0] = 1;\n        for (int i = 0; i < size; i++) {\n            int a = order[i];\n            ways[a] = 1;\n            for (int x = head[a]; x >= 0; x = go[x]) {\n                if (to[x] == up[a]) continue;\n                up[to[x]] = a;\n                tunnel[to[x]] = len[x];\n                order[size++] = to[x];\n            }\n        }\n        long best = 0, count = 0;\n        for (int i = n - 1; i > 0; i--) {\n            int b = order[i], a = up[b];\n            if (colour[a] == colour[b]) continue;\n            long d = deep[b] + tunnel[b], total = deep[a] + d;\n            if (total > best) {\n                best = total;\n                count = 0;\n            }\n            if (total == best) count += ways[a] * ways[b];\n            if (d > deep[a]) {\n                deep[a] = d;\n                ways[a] = 0;\n            }\n            if (d == deep[a]) ways[a] += ways[b];\n        }\n        System.out.println(best + \" \" + count);\n    }\n}"
  }
 },
 {
  "slug": "two-notebooks-of-the-night-nurse",
  "title": "Two notebooks of the night nurse",
  "slot": "medium",
  "topic": "Table over two rows, blocks of equal numbers",
  "reported": {
   "when": "2 August 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8436797/"
  },
  "statement": "In the hospital of Bongaigaon two machines measure the pulse of the same patient through the whole night. Each machine writes its numbers into its own notebook, one after another. Notebook 1 has N numbers and notebook 2 has M numbers. The machines are old. Sometimes they leave out a number, and sometimes they write nonsense. The night nurse Jonali has a red pen, and the doctor wants to know which parts of the two notebooks are the same.\n\nJonali marks BLOCKS. For one BLOCK she chooses some places that stand directly next to each other in notebook 1, and the same number of places that stand directly next to each other in notebook 2. The numbers must be the same in both notebooks, in the same order from left to right. The SIZE of the BLOCK is the number of its places in one notebook. A small BLOCK can be pure luck, so the SIZE of each BLOCK must be at least K.\n\nShe can mark more than one BLOCK. But no place of a notebook can belong to two BLOCKS. And the order must be the same in both notebooks: if one BLOCK stands to the left of another BLOCK in notebook 1, it also stands to the left of it in notebook 2. Two BLOCKS may touch each other, so it is allowed that there is no free place between them.\n\nThe MATCH is the sum of the SIZES of all BLOCKS that she marks. She wants the largest possible MATCH. The doctor does not like many red lines. So if the largest MATCH can be reached in more than one way, she uses as few BLOCKS as possible for it.\n\nFind the largest MATCH, and the smallest number of BLOCKS with which it can be reached. If she cannot mark any BLOCK, both numbers are 0.",
  "plain": "You have two rows of numbers. A BLOCK is a piece of at least K neighbours that is the same in both rows. Choose BLOCKS that do not overlap and that come in the same order in both rows. The sum of their lengths should be as large as possible. Print this sum, and then the smallest number of BLOCKS that gives this sum.",
  "note": "A number that is the same in both rows does not help if it stands alone. And the longest BLOCK is not always a part of the best choice.",
  "input": "Line 1: N, the number of numbers in notebook 1.\nLine 2: M, the number of numbers in notebook 2.\nLine 3: K, the smallest SIZE of a BLOCK.\nNext N lines: one integer each, the numbers of notebook 1.\nNext M lines: one integer each, the numbers of notebook 2.",
  "output": "Two integers on one line: the largest MATCH and the smallest number of BLOCKS for it.",
  "constraints": "1 ≤ N, M ≤ 1500\n1 ≤ K ≤ 1500\n1 ≤ each number ≤ 1000",
  "explain": "Notebook 1 is 5, 7, 7, 2, 9, 4, 3, 8. Notebook 2 is 7, 2, 5, 7, 7, 9, 4, 8. K is 2.\nThe BLOCK 5, 7, 7 is on the places 1 to 3 of notebook 1 and on the places 3 to 5 of notebook 2.\nThe BLOCK 9, 4 is on the places 5 and 6 of notebook 1 and on the places 6 and 7 of notebook 2.\nThe 8 comes after them in both notebooks, but it would be a BLOCK of SIZE 1, and this is not allowed.\nThe BLOCK 7, 2 cannot be used together with 5, 7, 7. So the largest MATCH is 3 + 2 = 5 with 2 BLOCKS.",
  "tests": [
   {
    "input": "8\n8\n2\n5\n7\n7\n2\n9\n4\n3\n8\n7\n2\n5\n7\n7\n9\n4\n8",
    "output": "5 2"
   },
   {
    "input": "5\n4\n2\n1\n1\n1\n1\n1\n1\n1\n1\n1",
    "output": "4 1"
   }
  ],
  "approach": [
   "Make a table: BEST for the first I numbers of notebook 1 and the first J numbers of notebook 2. It holds the largest MATCH, and for this MATCH the smallest number of BLOCKS.",
   "Keep a second table RUN: how many numbers are the same when you go left from I and J together.",
   "If no BLOCK ends at I and J together, the last number of one notebook is not needed. So take the better one of BEST(I - 1, J) and BEST(I, J - 1).",
   "If RUN is at least K, a BLOCK can end here. Keep this value in a third table END. It is either a new BLOCK of SIZE K behind BEST(I - K, J - K), or the BLOCK that ended at I - 1 and J - 1 gets one number longer.",
   "So it is not necessary to try all SIZES at each place. The number of BLOCKS goes up only when a new BLOCK begins."
  ],
  "complexity": "O(N · M) time, O(N · M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k = data[:3]\n    a = data[3:3 + n]\n    b = data[3 + n:3 + n + m]\n    one = 10000                     # value = match * 10000 - blocks\n    low = -10 ** 9\n    best = [[0] * (m + 1)]\n    run = [0] * (m + 1)\n    end = [low] * (m + 1)\n    for i in range(1, n + 1):\n        x = a[i - 1]\n        up = best[-1]\n        old = best[i - k] if i >= k else None\n        now = [0] * (m + 1)\n        run2 = [0] * (m + 1)\n        end2 = [low] * (m + 1)\n        for j in range(1, m + 1):\n            v = up[j] if up[j] > now[j - 1] else now[j - 1]\n            if b[j - 1] == x:\n                c = run2[j] = run[j - 1] + 1\n                if c >= k:\n                    e = old[j - k] + k * one - 1\n                    if end[j - 1] + one > e:\n                        e = end[j - 1] + one\n                    end2[j] = e\n                    if e > v:\n                        v = e\n            now[j] = v\n        best.append(now)\n        if i >= k:\n            best[i - k] = None      # not needed any more\n        run = run2\n        end = end2\n    v = best[n][m]\n    match = (v + one - 1) // one\n    print(match, match * one - v)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static boolean better(int size, int blocks, int size2, int blocks2) {\n        return size > size2 || size == size2 && blocks < blocks2;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        int[] a = new int[n + 1], b = new int[m + 1];\n        for (int i = 1; i <= n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        for (int j = 1; j <= m; j++) {\n            in.nextToken();\n            b[j] = (int) in.nval;\n        }\n        int[][] size = new int[n + 1][m + 1], blocks = new int[n + 1][m + 1], run = new int[n + 1][m + 1];\n        int[][] endSize = new int[n + 1][m + 1], endBlocks = new int[n + 1][m + 1];\n        for (int i = 1; i <= n; i++) {\n            for (int j = 1; j <= m; j++) {\n                int s = size[i - 1][j], c = blocks[i - 1][j];\n                if (better(size[i][j - 1], blocks[i][j - 1], s, c)) {\n                    s = size[i][j - 1];\n                    c = blocks[i][j - 1];\n                }\n                if (a[i] == b[j]) {\n                    run[i][j] = run[i - 1][j - 1] + 1;\n                    if (run[i][j] >= k) {\n                        int es = size[i - k][j - k] + k, ec = blocks[i - k][j - k] + 1;\n                        if (run[i][j] > k && better(endSize[i - 1][j - 1] + 1, endBlocks[i - 1][j - 1], es, ec)) {\n                            es = endSize[i - 1][j - 1] + 1;\n                            ec = endBlocks[i - 1][j - 1];\n                        }\n                        endSize[i][j] = es;\n                        endBlocks[i][j] = ec;\n                        if (better(es, ec, s, c)) {\n                            s = es;\n                            c = ec;\n                        }\n                    }\n                }\n                size[i][j] = s;\n                blocks[i][j] = c;\n            }\n        }\n        System.out.println(size[n][m] + \" \" + blocks[n][m]);\n    }\n}"
  }
 },
 {
  "slug": "banners-of-the-mirror-scene",
  "title": "Banners of the mirror scene",
  "slot": "medium",
  "topic": "Cutting DP with prepared costs of parts",
  "reported": {
   "when": "17 September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A film is made in an old palace near Bhimavaram. For one scene the painters have written a long row of small letters on a strip of white cloth. The row has no spaces and no meaning, the director only liked the look of it.\n\nKalpana is responsible for the banners. She must cut the strip into exactly K pieces. Every cut goes between two neighbouring letters. The whole strip is used, nothing is thrown away, and she cannot change the places of the letters. Each piece must have at least L letters, because a shorter banner looks silly beside the high doors.\n\nIn the scene the actors walk past a wall of mirrors. The camera sees some banners directly and some of them in the mirror. So a banner must be TRUE. A banner is TRUE if it is the same word when you read it from left to right and when you read it from right to left. For example, level and noon are TRUE, but table is not.\n\nMost pieces are not TRUE at first. For this Kalpana has a pot of paint and a brush. With one STROKE she can change one letter into any other letter from a to z. She can do this with as many letters as she likes, before or after the cutting. The paint dries fast.\n\nShe can choose the places of the cuts, but in the end there must be exactly K banners, all with at least L letters, and all of them must be TRUE. Find the smallest number of STROKES. If the strip is too short to be cut in this way, print -1.",
  "plain": "You have a word. Cut it into exactly K parts of neighbouring letters. Every part must have at least L letters. Then change letters until each part reads the same from both sides. One STROKE changes one letter into any other letter. Choose the cuts so that you need the fewest STROKES, and print this number. Print -1 if the word is too short for K parts with L letters.",
  "note": "More cuts are not allowed, and fewer cuts are not allowed either. It must be exactly K pieces. And very short pieces that need no paint are only fine if they have at least L letters.",
  "input": "Line 1: K, the number of pieces.\nLine 2: L, the smallest number of letters in a piece.\nLine 3: the word on the strip, small letters from a to z.",
  "output": "One integer, the smallest number of STROKES, or -1.",
  "constraints": "1 ≤ length of the word ≤ 200\n1 ≤ K ≤ 200, 1 ≤ L ≤ 200",
  "explain": "The strip is eeacbbcdec with 10 letters. It must become 3 pieces with at least 3 letters each.\nWith the cuts eea, cbbc and dec, the word cbbc is TRUE already. One STROKE makes eee from eea, and one STROKE makes ded from dec. These are 2 STROKES.\nThe cuts eea, cbb, cdec need 3 STROKES, and the cuts eeac, bbc, dec need 4.\nThe cuts e, eacbbcde, c would need only 1 STROKE, but the pieces e and c are too short.\nSo the answer is 2.",
  "tests": [
   {
    "input": "3\n3\neeacbbcdec",
    "output": "2"
   },
   {
    "input": "2\n3\nnoonx",
    "output": "-1"
   }
  ],
  "approach": [
   "For one part the number of STROKES is easy. Compare the first letter with the last, the second with the one before the last, and so on. Each pair with two different letters needs exactly one STROKE.",
   "Prepare this number for every part from letter i to letter j. The part from i to j needs as many as the part from i + 1 to j - 1, plus 1 if the two end letters are different.",
   "Let best[p][j] be the fewest STROKES to cut the first j letters into p pieces.",
   "For best[p][j] try every place i for the last cut, so that the last piece has at least L letters. The value is best[p - 1][i] plus the prepared number of the part after i.",
   "The answer is best[K] for the whole word. If no cut was possible, print -1."
  ],
  "complexity": "O(K · N²) time, O(N²) space for a word with N letters",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    k, least, s = int(data[0]), int(data[1]), data[2]\n    n = len(s)\n    if k * least > n:\n        print(-1)\n        return\n    # cost[j][i] = strokes for the part s[i:j]\n    cost = [[0] * (n + 1) for _ in range(n + 1)]\n    for size in range(2, n + 1):\n        for i in range(n - size + 1):\n            j = i + size\n            cost[j][i] = cost[j - 1][i + 1] + (s[i] != s[j - 1])\n    big = 10 ** 9\n    best = [0] + [big] * n\n    for _ in range(k):\n        new = [big] * (n + 1)\n        for j in range(least, n + 1):\n            line = cost[j]\n            new[j] = min([best[i] + line[i] for i in range(j - least + 1)])\n        best = new\n    print(best[n])\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int k = in.nextInt(), least = in.nextInt();\n        String s = in.next();\n        int n = s.length();\n        if (k * least > n) {\n            System.out.println(-1);\n            return;\n        }\n        // cost[i][j] = strokes for the part from i to j - 1\n        int[][] cost = new int[n + 2][n + 2];\n        for (int size = 2; size <= n; size++) {\n            for (int i = 0; i + size <= n; i++) {\n                int j = i + size;\n                cost[i][j] = cost[i + 1][j - 1] + (s.charAt(i) != s.charAt(j - 1) ? 1 : 0);\n            }\n        }\n        int big = 1000000000;\n        int[] best = new int[n + 1];\n        Arrays.fill(best, big);\n        best[0] = 0;\n        for (int p = 0; p < k; p++) {\n            int[] next = new int[n + 1];\n            Arrays.fill(next, big);\n            for (int j = least; j <= n; j++)\n                for (int i = 0; i + least <= j; i++)\n                    if (best[i] < big) next[j] = Math.min(next[j], best[i] + cost[i][j]);\n            best = next;\n        }\n        System.out.println(best[n]);\n    }\n}"
  }
 },
 {
  "slug": "flour-from-many-mills",
  "title": "Flour from many mills",
  "slot": "medium",
  "topic": "Binary search on the highest price paid",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Faizan has a bakery in Miraj, and the wedding season is near. He wants to fill his store with sacks of flour. All sacks have the same size and the same flour, so he does not care from which mill a sack comes. He goes out with B rupees in his bag.\n\nThere are N mills around the town. Every mill has its own way to ask for money. The first sack from a mill costs P rupees. Each next sack from the same mill costs D rupees more than the sack before it. So the second sack costs P + D, the third one costs P + 2 · D, and so on. If D is 0, all sacks of this mill cost the same.\n\nA mill has only S sacks ready, and Faizan cannot buy more than this from it. The numbers P, D and S can be different from mill to mill. He can buy from as many mills as he likes, and he can also buy nothing from a mill. What he buys from one mill does not change the prices of the other mills. The roads are dry, so the way costs nothing.\n\nA PLAN tells how many sacks he buys from each mill. He pays for the whole PLAN from his bag, so it may cost at most B rupees. A PLAN is GRAND if no other PLAN has more sacks. Perhaps there is more than one GRAND PLAN. Then Faizan takes one that costs the least, because he needs the rest of the money for sugar.\n\nFind the number of sacks that he buys, and the number of rupees that are left in his bag.",
  "plain": "You have B rupees and N sellers. The first piece of a seller costs P, each next piece from him costs D more than the piece before, and he has only S pieces. Buy as many pieces as possible. If there are several ways to buy this many pieces, use the cheapest way. Print the number of pieces and the money that is left.",
  "note": "The price goes up only at the mill where he buys, not at the others. And the number of sacks can be very large, so buying them one by one takes too long.",
  "input": "Line 1: N, the number of mills.\nLine 2: B, the rupees in the bag.\nNext N lines: three integers each, P, D and S of a mill.",
  "output": "Two integers on one line: the number of sacks and the rupees that are left.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ B ≤ 1000000000000000 (10^15)\n1 ≤ P ≤ 1000000, 0 ≤ D ≤ 10000, 1 ≤ S ≤ 100000",
  "explain": "The bag has 65 rupees.\nThe sacks of mill 1 cost 10, 13, 16, 19. The sacks of mill 2 cost 8, 14, 20. The sacks of mill 3 cost 15 and 15.\nFaizan buys two sacks from mill 1, two from mill 2 and one from mill 3. This costs 10 + 13 + 8 + 14 + 15 = 60.\nSix sacks cost at least 75 rupees, which is too much. And five sacks cannot cost less than 60.\nSo he buys 5 sacks and has 65 - 60 = 5 rupees left.",
  "tests": [
   {
    "input": "3\n65\n10 3 4\n8 6 3\n15 0 2",
    "output": "5 5"
   },
   {
    "input": "2\n100\n5 1 3\n7 0 2",
    "output": "5 68"
   }
  ],
  "approach": [
   "The best plan takes the cheapest sacks of all mills together. In one mill the prices never go down, so the sacks before a chosen sack are always chosen too.",
   "Think of a highest price X: Faizan buys every sack that costs at most X. For one mill, the number of these sacks and their sum can be calculated directly, without a loop over the sacks.",
   "If X grows, the total cost never gets smaller. So search for the largest X whose total cost is at most B, by halving the range again and again.",
   "Not all sacks with the price X + 1 can be paid now. Buy as many of them as the rest of the money allows, which is the rest divided by X + 1.",
   "If even the highest price of all mills is possible, he buys all sacks."
  ],
  "complexity": "O(N log V) time where V is the highest price of a sack, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, b = data[0], data[1]\n    mills = sorted(zip(data[2::3], data[3::3], data[4::3]))\n\n    def buy(x):\n        \"\"\"number and cost of all sacks with a price of at most x\"\"\"\n        count = cost = 0\n        for p, d, s in mills:\n            if p > x:\n                break\n            if d:\n                k = (x - p) // d + 1\n                if k > s:\n                    k = s\n                cost += k * p + d * (k * (k - 1) // 2)\n            else:\n                k = s\n                cost += k * p\n            count += k\n            if cost > b:\n                break\n        return count, cost\n\n    top = max(p + d * (s - 1) for p, d, s in mills)\n    low, high = 0, min(top, b)\n    while low < high:\n        x = (low + high + 1) // 2\n        if buy(x)[1] <= b:\n            low = x\n        else:\n            high = x - 1\n    count, cost = buy(low)\n    left = b - cost\n    if low < top:\n        more = left // (low + 1)\n        count += more\n        left -= more * (low + 1)\n    print(count, left)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int n;\n    static long b, count, cost;\n    static long[] p, d, s;\n\n    // number and cost of all sacks with a price of at most x\n    static void buy(long x) {\n        count = 0;\n        cost = 0;\n        for (int i = 0; i < n && cost <= b; i++) {\n            if (p[i] > x) continue;\n            long k = d[i] == 0 ? s[i] : Math.min(s[i], (x - p[i]) / d[i] + 1);\n            count += k;\n            cost += k * p[i] + d[i] * (k * (k - 1) / 2);\n        }\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        n = (int) in.nval;\n        in.nextToken();\n        b = (long) in.nval;\n        p = new long[n];\n        d = new long[n];\n        s = new long[n];\n        long top = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            p[i] = (long) in.nval;\n            in.nextToken();\n            d[i] = (long) in.nval;\n            in.nextToken();\n            s[i] = (long) in.nval;\n            top = Math.max(top, p[i] + d[i] * (s[i] - 1));\n        }\n        long low = 0, high = Math.min(top, b);\n        while (low < high) {\n            long x = (low + high + 1) / 2;\n            buy(x);\n            if (cost <= b) low = x;\n            else high = x - 1;\n        }\n        buy(low);\n        long left = b - cost;\n        if (low < top) {\n            long more = left / (low + 1);\n            count += more;\n            left -= more * (low + 1);\n        }\n        System.out.println(count + \" \" + left);\n    }\n}"
  }
 },
 {
  "slug": "the-robot-at-the-solar-plant",
  "title": "The robot at the solar plant",
  "slot": "medium",
  "topic": "Breadth-first search inside a binary search",
  "reported": {
   "when": "1 November 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-specialist-programmer-digital-specialist-engineer-off-campus-retest-experience/"
  },
  "statement": "A solar plant near Anantapur is drawn as a grid with R rows and C columns. A cleaning robot called Chintu stands in one cell. In another cell there is the DOOR. The panels are blue, and nobody else is inside the plant.\n\nIt is summer, and at minute 0 the dry grass burns in some of the cells. The fire SPREADS. At every full minute it goes from each burning cell to the cells directly above, below, left and right of it. A cell that burns once never stops burning. The fire can go into every GRASS cell, and also into the first cell of the robot and into the DOOR cell, because dry grass grows there too. It can never go into a WALL or into a WET cell.\n\nThe robot moves in the same four directions, one cell per minute. It can go through GRASS cells and also through WET cells, but not through a WALL. When it starts to move, it goes on without a stop until it is at the DOOR. At no minute may the robot be in a cell that burns at this minute, and this is also true for the cell where it waits at the start and for the DOOR in the minute of the arrival.\n\nThe engineer Ashwin wants to finish the update of the robot first. The PAUSE is the number of full minutes that the robot stays in its first cell before it moves. With a PAUSE of P it leaves at minute P and is in the next cell at minute P + 1. The smallest PAUSE is 0.\n\nFind the longest PAUSE with which the robot can still come to the DOOR. If the robot cannot do it even with a PAUSE of 0, print the word NEVER. If every PAUSE is possible, no matter how long, print the word FOREVER.",
  "plain": "There is a grid with walls, wet cells and grass. Fire spreads by one cell each minute, but not into walls and not into wet cells. A robot wants to walk to the DOOR. It may use wet cells. It must never be in a cell that already burns. Find how many minutes it can wait before it starts. Print NEVER if it cannot come to the DOOR at all, and FOREVER if the fire can never stop it.",
  "note": "It is not enough to compare the time of the fire at the DOOR with the time of the robot at the DOOR. The robot can use WET cells and the fire cannot, so the fire can close the way of the robot in the middle long before it comes to the DOOR.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nNext R lines: a word of C signs, one row of the grid. The sign # is a WALL, W is a WET cell, F is a cell that burns at minute 0, S is the cell where the robot starts, D is the DOOR, and a point is a GRASS cell. S and D come exactly once. There can be no F at all.",
  "output": "One integer, the longest PAUSE, or the word NEVER or the word FOREVER.",
  "constraints": "1 ≤ R, C ≤ 300\nR · C ≥ 2",
  "explain": "The fire goes right from its first cell, then up, and then left through the first row. It cannot go down, because the cell there is WET.\nIt burns in row 1, column 2 from minute 8 on, and in the first cell of the robot from minute 9 on. It never comes to the DOOR.\nThe robot goes one cell right, then four cells down and one cell left.\nWith a PAUSE of 6 it is in row 1, column 2 at minute 7. This is before the fire, and behind this cell the way is always free.\nWith a PAUSE of 7 it would be there at minute 8, when the cell burns. So the answer is 6.",
  "tests": [
   {
    "input": "5\n7\nS.....#\n#W###.#\n..#F..#\n#W###W#\nD......",
    "output": "6"
   },
   {
    "input": "2\n5\nS.#W.\nF.W.D",
    "output": "NEVER"
   }
  ],
  "approach": [
   "First find for every cell the minute at which it begins to burn. Start from all burning cells together and go outwards, one ring per minute. Cells that never burn get a very large number.",
   "Now test one fixed PAUSE. Walk from the start in rings too. A cell may be entered only if the robot comes there before the minute at which it begins to burn.",
   "If a PAUSE is possible, every shorter PAUSE is possible too, because the robot is then in every cell earlier.",
   "So search for the border: test the middle value, and then go on only in the lower or in the upper half.",
   "Test 0 first. Also test a PAUSE that is longer than the fire can go on spreading. If this works, the answer is FOREVER."
  ],
  "complexity": "O(R · C · log(R · C)) time, O(R · C) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols = int(data[0]), int(data[1])\n    w = cols + 1\n    # one long line with a wall behind each row, above and below\n    line = '#' * w + '#'.join(data[2:2 + rows]) + '#' * (w + 1)\n    size = len(line)\n    never = 10 ** 9\n    burn = [0 if ch in '#F' else never for ch in line]\n    ring = [i for i in range(size) if line[i] == 'F']\n    minute = 0\n    while ring:\n        minute += 1\n        new = []\n        for i in ring:\n            for j in (i - 1, i + 1, i - w, i + w):\n                if burn[j] == never and line[j] != 'W':\n                    burn[j] = minute\n                    new.append(j)\n        ring = new\n    start = line.index('S')\n    door = line.index('D')\n\n    def works(pause):\n        if burn[start] <= pause:\n            return False\n        limit = burn[:]            # 0 means: do not enter (again)\n        limit[start] = 0\n        ring = [start]\n        t = pause\n        while ring:\n            t += 1\n            new = []\n            for i in ring:\n                for j in (i - 1, i + 1, i - w, i + w):\n                    if limit[j] > t:\n                        limit[j] = 0\n                        new.append(j)\n            if limit[door] == 0:\n                return burn[door] > t\n            ring = new\n        return False\n\n    if not works(0):\n        print('NEVER')\n        return\n    low, high = 0, minute + 1\n    if works(high):\n        print('FOREVER')\n        return\n    while high - low > 1:\n        mid = (low + high) // 2\n        if works(mid):\n            low = mid\n        else:\n            high = mid\n    print(low)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int rows, cols, start, door;\n    static char[] cell;\n    static int[] burn;\n    static final int NEVER = 1000000000;\n\n    // cells around i, or -1\n    static int side(int i, int d) {\n        int r = i / cols, c = i % cols;\n        if (d == 0) return r > 0 ? i - cols : -1;\n        if (d == 1) return r < rows - 1 ? i + cols : -1;\n        if (d == 2) return c > 0 ? i - 1 : -1;\n        return c < cols - 1 ? i + 1 : -1;\n    }\n\n    static boolean works(int pause) {\n        if (burn[start] <= pause) return false;\n        int[] at = new int[cell.length];\n        Arrays.fill(at, -1);\n        at[start] = pause;\n        int[] queue = new int[cell.length];\n        int head = 0, tail = 0;\n        queue[tail++] = start;\n        while (head < tail) {\n            int i = queue[head++];\n            for (int d = 0; d < 4; d++) {\n                int j = side(i, d);\n                if (j < 0 || cell[j] == '#' || at[j] >= 0 || burn[j] <= at[i] + 1) continue;\n                at[j] = at[i] + 1;\n                queue[tail++] = j;\n            }\n        }\n        return at[door] >= 0;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        rows = Integer.parseInt(in.readLine().trim());\n        cols = Integer.parseInt(in.readLine().trim());\n        StringBuilder all = new StringBuilder();\n        for (int i = 0; i < rows; i++) all.append(in.readLine().trim());\n        cell = all.toString().toCharArray();\n        burn = new int[cell.length];\n        Arrays.fill(burn, NEVER);\n        int[] queue = new int[cell.length];\n        int head = 0, tail = 0;\n        for (int i = 0; i < cell.length; i++) {\n            if (cell[i] == 'S') start = i;\n            if (cell[i] == 'D') door = i;\n            if (cell[i] == 'F') {\n                burn[i] = 0;\n                queue[tail++] = i;\n            }\n        }\n        while (head < tail) {\n            int i = queue[head++];\n            for (int d = 0; d < 4; d++) {\n                int j = side(i, d);\n                if (j < 0 || cell[j] == '#' || cell[j] == 'W' || burn[j] != NEVER) continue;\n                burn[j] = burn[i] + 1;\n                queue[tail++] = j;\n            }\n        }\n        if (!works(0)) {\n            System.out.println(\"NEVER\");\n            return;\n        }\n        int low = 0, high = cell.length + 1;\n        if (works(high)) {\n            System.out.println(\"FOREVER\");\n            return;\n        }\n        while (high - low > 1) {\n            int mid = (low + high) / 2;\n            if (works(mid)) low = mid;\n            else high = mid;\n        }\n        System.out.println(low);\n    }\n}"
  }
 },
 {
  "slug": "the-search-desk",
  "title": "The search desk",
  "slot": "medium",
  "topic": "Write down every beginning in a hash map",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The district library of Aizawl has a new search desk. A reader can type the beginning of a title there, and the desk tells him how many titles fit. The librarian Lalrina has typed in the whole card box, one card after another. There are N cards, and on each card there is one title. In this library a title is always one single word of small letters.\n\nPopular books stand on the shelf more than once, so the same title can be on more than one card. For the desk such cards are only one title. The desk is painted green, and children like to sit under it.\n\nNow Q readers come to the desk. Reader number J types a BEGINNING P and two numbers LOW and HIGH. P is made of small letters and at most one question mark. P can also be only a question mark. Some readers use the question mark because they have forgotten one letter.\n\nA title FITS this reader if three things are true. The title has at least as many letters as P has signs (the question mark counts as one sign). Each letter of P is equal to the letter at the same place of the title, counted from the front, and the question mark can stand for any one letter. And the number of letters in the whole title is at least LOW and at most HIGH. After the part that belongs to P, the title can end or go on with any letters.\n\nThe REPLY to a reader is the number of different titles that FIT him. If no title FITS, the REPLY is 0. More than one reader may type exactly the same things, and then each of them gets the same REPLY.\n\nAt the end of the day Lalrina adds up the REPLIES to all Q readers. Find this sum.",
  "plain": "You have N words, and some of them can be there more than once. Each different word counts only one time. For each of Q questions you get a beginning P and two numbers LOW and HIGH. One sign of P can be a question mark, which is good for any one letter. Count the different words that begin with P and have from LOW to HIGH letters. Add up all these counts and print the sum.",
  "note": "LOW and HIGH are for the whole title, not for the letters that come after P. And the question mark always needs one letter at its place: the BEGINNING te? does not fit the title te.",
  "input": "Line 1: N, the number of cards.\nLine 2: Q, the number of readers.\nNext N lines: one word each, the title on a card.\nNext Q lines: one word each, small letters and at most one question mark, the BEGINNING P of reader 1, reader 2, up to reader Q.\nNext Q lines: two integers LOW and HIGH each, for reader 1, reader 2, up to reader Q.",
  "output": "One integer, the sum of all REPLIES.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ Q ≤ 50000\nEvery title has 1 to 10 letters from a to z.\nEvery BEGINNING has 1 to 10 signs. 1 ≤ LOW ≤ HIGH ≤ 10",
  "explain": "The cards are tea, teak, team, tea, temple, ten and teapot. The title tea is there two times, so there are 6 different titles.\nReader 1 types tea with 4 to 6 letters: teak, team and teapot FIT. The REPLY is 3.\nReader 2 types te? with 3 to 4 letters: tea, teak, team and ten FIT. The REPLY is 4.\nReader 3 types t?m with 1 to 9 letters: only temple FITS, with e at the place of the question mark. The REPLY is 1.\nReader 4 types team? with 1 to 9 letters. The title team has no fifth letter, so the REPLY is 0. The sum is 3 + 4 + 1 + 0 = 8.",
  "tests": [
   {
    "input": "7\n4\ntea\nteak\nteam\ntea\ntemple\nten\nteapot\ntea\nte?\nt?m\nteam?\n4 6\n3 4\n1 9\n1 9",
    "output": "8"
   },
   {
    "input": "3\n3\nrain\nrainy\ntrain\n?rain\nrain\nain\n5 9\n1 10\n1 10",
    "output": "3"
   }
  ],
  "approach": [
   "Going through all titles for each reader needs up to 50000 × 50000 steps. That is too slow. So turn the question around: which BEGINNINGS does one title fit?",
   "A title is short. With 10 letters it has 10 beginnings without a question mark. In a beginning with E letters the question mark can stand at E places, so there are 1 + 2 + ... + 10 = 55 more. That is only 65 for one title.",
   "First throw away the copies of the titles. Put each BEGINNING that a reader has typed into a hash map, with a small table for the lengths 1 to 10.",
   "Then go through the titles. Make all beginnings of the title, and for each one that is in the hash map add 1 in its table at the length of the title.",
   "For a reader take the table of his P and add the numbers from LOW to HIGH. More than one reader with the same P can use the same table."
  ],
  "complexity": "O(N · 65 + Q · 10) steps with short words, O(N + Q) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    n, q = int(data[0]), int(data[1])\n    titles = set(data[2:2 + n])\n    asked = data[2 + n:2 + n + q]\n    nums = list(map(int, data[2 + n + q:]))\n    table = {p: [0] * 11 for p in asked}\n    # shapes[e] = places of the question mark in the asked beginnings with e signs, -1 = no mark\n    shapes = [set() for _ in range(11)]\n    for p in table:\n        shapes[len(p)].add(p.find('?'))\n    for t in titles:\n        size = len(t)\n        for e in range(1, size + 1):\n            p = t[:e]\n            for i in shapes[e]:\n                w = p if i < 0 else p[:i] + '?' + p[i + 1:]\n                if w in table:\n                    table[w][size] += 1\n    total = 0\n    for i in range(q):\n        total += sum(table[asked[i]][nums[2 * i]:nums[2 * i + 1] + 1])\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static HashMap<String, int[]> table = new HashMap<>();\n\n    static void add(String p, int size) {\n        int[] row = table.get(p);\n        if (row != null) row[size]++;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        int q = Integer.parseInt(in.readLine().trim());\n        HashSet<String> titles = new HashSet<>();\n        for (int i = 0; i < n; i++) titles.add(in.readLine().trim());\n        String[] asked = new String[q];\n        for (int i = 0; i < q; i++) {\n            asked[i] = in.readLine().trim();\n            if (!table.containsKey(asked[i])) table.put(asked[i], new int[11]);\n        }\n        for (String t : titles) {\n            char[] c = t.toCharArray();\n            for (int i = -1; i < c.length; i++) {\n                char old = i < 0 ? ' ' : c[i];\n                if (i >= 0) c[i] = '?';\n                for (int e = Math.max(1, i + 1); e <= c.length; e++) add(new String(c, 0, e), c.length);\n                if (i >= 0) c[i] = old;\n            }\n        }\n        long total = 0;\n        for (int i = 0; i < q; i++) {\n            StringTokenizer st = new StringTokenizer(in.readLine());\n            int low = Integer.parseInt(st.nextToken()), high = Integer.parseInt(st.nextToken());\n            int[] row = table.get(asked[i]);\n            for (int x = low; x <= high; x++) total += row[x];\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "flags-along-the-quay",
  "title": "Flags along the quay",
  "slot": "medium",
  "topic": "Binary search on the gap, greedy check",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "The port of Veraval has a long straight quay, and N iron posts stand along it. The place of a post is its distance in metres from the lighthouse at the west end. No two posts have the same place. The list of the posts was made by different people, so it is not in the order of the places.\n\nFor the day of the port some posts will carry lamps. Every post is either RED or WHITE. A RED post also has a flag at its top. The wind always blows from the west, so the flag of a RED post hangs over the quay from the place of the post to exactly W metres east of it. A WHITE post has no flag.\n\nTejas must choose exactly K posts for the lamps. Look at the chosen posts from west to east. Two chosen posts are NEIGHBOURS if there is no other chosen post between them. Two NEIGHBOURS must always have different colours. The posts that are not chosen are not used at all, their flags are taken down, and they do not disturb anybody.\n\nThe SPACE between two NEIGHBOURS is the free part of the quay between them. If the western one of the two is WHITE, the SPACE is just the distance of the two posts. If the western one is RED, the SPACE is this distance minus W, because the flag takes W metres. A flag may end exactly at the next chosen post, and then the SPACE is 0. But a flag may never hang over the next chosen post and beyond it, so a SPACE below 0 is not allowed. The flag of the last chosen post is always fine.\n\nPeople should walk easily between the lamps. The COMFORT of a choice is the smallest SPACE between any two NEIGHBOURS. Find the largest possible COMFORT. If no choice of K posts follows all the rules, print -1.",
  "plain": "There are N posts on a line, each has a place and a colour (1 or 2). Choose exactly K of them, so that from left to right the colours always change. The SPACE after a post of colour 1 is the distance to the next chosen post minus W. The SPACE after a post of colour 2 is just the distance. No SPACE may be below 0. Make the smallest SPACE as large as possible and print it, or print -1 if it is impossible.",
  "note": "It is not always good to begin with the first post from the west. Sometimes it must be left out, because the other colour is the better start.",
  "input": "Line 1: N, the number of posts.\nLine 2: K, the number of posts to choose.\nLine 3: W, the metres that the flag of a RED post takes.\nNext N lines: two integers PLACE and COLOUR, one post. COLOUR is 1 for a RED post and 2 for a WHITE post.",
  "output": "One integer, the largest possible COMFORT, or -1.",
  "constraints": "2 ≤ K ≤ N ≤ 100000\n0 ≤ W ≤ 1000000000\n0 ≤ PLACE ≤ 1000000000",
  "explain": "From west to east the posts are 2 RED, 4 RED, 8 WHITE, 14 RED, 19 WHITE, 22 WHITE and 27 RED. W is 3 and K is 4.\nChoose 8 WHITE, 14 RED, 22 WHITE and 27 RED. The colours always change.\nThe SPACES are 14 - 8 = 6, then 22 - 14 - 3 = 5, then 27 - 22 = 5. So the COMFORT is 5.\nIf the post at 2 is chosen, the best COMFORT is only 3, for example with 2, 8, 14 and 22.\nNo choice gives more than 5.",
  "tests": [
   {
    "input": "7\n4\n3\n22 2\n2 1\n14 1\n8 2\n27 1\n4 1\n19 2",
    "output": "5"
   },
   {
    "input": "4\n3\n2\n5 1\n9 1\n1 1\n7 2",
    "output": "2"
   }
  ],
  "approach": [
   "Sort the posts by place. Then turn the question around: for a fixed number X, can you choose K posts so that every SPACE is at least X?",
   "For a fixed X and a fixed colour of the first post, always take the first post that is possible: it has the needed colour and it is far enough from the last one. An earlier post is never worse, because it leaves more room for the rest.",
   "After a RED post the next one must be at least X + W metres away, after a WHITE post at least X metres.",
   "Do this two times, once beginning with RED and once beginning with WHITE. If one of the two gives K posts or more, X is possible.",
   "If X is possible, every smaller number is possible too. So test the middle of the range again and again, and go on in the upper or in the lower half. If even 0 is not possible, print -1."
  ],
  "complexity": "O(N log N + N log P) time, O(N) space, where P is the largest place",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, w = data[:3]\n    posts = sorted(zip(data[3:3 + 2 * n:2], data[4:4 + 2 * n:2]))\n\n    def possible(x):\n        for want in (1, 2):\n            count = 0\n            free = 0             # the next post must be here or further east\n            for place, colour in posts:\n                if colour == want and place >= free:\n                    count += 1\n                    if colour == 1:\n                        free = place + x + w\n                        want = 2\n                    else:\n                        free = place + x\n                        want = 1\n            if count >= k:\n                return True\n        return False\n\n    if not possible(0):\n        print(-1)\n        return\n    low = 0\n    high = (posts[-1][0] - posts[0][0]) // (k - 1) + 1\n    while high - low > 1:\n        mid = (low + high) // 2\n        if possible(mid):\n            low = mid\n        else:\n            high = mid\n    print(low)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int n, k;\n    static long w;\n    static long[] post;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static boolean possible(long x) {\n        for (int first = 0; first < 2; first++) {\n            long want = first, free = 0;\n            int count = 0;\n            for (long p : post) {\n                if (p % 2 == want && p / 2 >= free) {\n                    count++;\n                    free = p / 2 + x + (want == 0 ? w : 0);\n                    want = 1 - want;\n                }\n            }\n            if (count >= k) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) throws IOException {\n        n = next();\n        k = next();\n        w = next();\n        post = new long[n];\n        // place * 2, plus 1 for a white post\n        for (int i = 0; i < n; i++) post[i] = 2L * next() + next() - 1;\n        Arrays.sort(post);\n        long low = -1, high = 1000000001L;\n        while (high - low > 1) {\n            long mid = (low + high) / 2;\n            if (possible(mid)) low = mid;\n            else high = mid;\n        }\n        System.out.println(low);\n    }\n}"
  }
 },
 {
  "slug": "dancers-from-scene-to-scene",
  "title": "Dancers from scene to scene",
  "slot": "medium",
  "topic": "Counting growing chains, then choosing the places",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A dance school in Kozhikode has M dancers and gives a show on Q evenings. Every evening has a new show. A show with N scenes has scene 1 to scene N, and they are danced one after another without a break. In every scene at least 1 and at most M dancers are on the stage. The hall has a new wooden floor, but nobody talks about that any more.\n\nThe teacher Anuradha has a strict rule for the numbers. The number of dancers in a scene must be a multiple of the number of dancers in the scene directly before it. The same number again is also a multiple. For scene 1 of an evening there is no such rule.\n\nA PLAN for an evening is a list of N numbers, the number of dancers for scene 1, scene 2 and so on, that follows all these rules. Only the numbers are important. Which dancers are on the stage is decided much later, so it does not make a new PLAN. Two PLANS are different if at least one scene has a different number in them.\n\nThe parents like it when the stage becomes fuller. A scene is called a LIFT if it has more dancers than the scene directly before it. Scene 1 is never a LIFT. For each evening the school gives two numbers N and K. A PLAN for this evening is called GRAND if it has K LIFTS or more.\n\nFor each evening count the different GRAND PLANS. Then add up the counts of all Q evenings. Find this sum modulo 1000000007.",
  "plain": "For each evening you get N and K. Count the lists of N whole numbers from 1 to M in which each number is a multiple of the number directly before it. The same number again is allowed. A LIFT is a place where the number is larger than the one before, and the list must have at least K LIFTS. Add up the counts of all evenings and print the sum modulo 1000000007.",
  "note": "K is the smallest number of LIFTS, not the exact number. And a scene with the same number as the scene before is allowed, but it is not a LIFT.",
  "input": "Line 1: M, the number of dancers.\nLine 2: Q, the number of evenings.\nNext Q lines: two integers N and K, the number of scenes and the smallest number of LIFTS for this evening.",
  "output": "One integer, the sum of the counts of all evenings modulo 1000000007.",
  "constraints": "1 ≤ M ≤ 50000, 1 ≤ Q ≤ 50000\n1 ≤ N ≤ 100000, 0 ≤ K ≤ 100000",
  "explain": "M is 4. Evening 1 has 3 scenes and needs at least 1 LIFT. The GRAND PLANS are 1 1 2, 1 2 2, 1 1 3, 1 3 3, 1 1 4, 1 4 4, 2 2 4, 2 4 4 and 1 2 4. These are 9. The PLAN 2 2 2 has no LIFT, so it is not GRAND.\nEvening 2 has 2 scenes and needs no LIFT: 1 1, 1 2, 1 3, 1 4, 2 2, 2 4, 3 3 and 4 4 are 8 GRAND PLANS.\nThe sum is 9 + 8 = 17.",
  "tests": [
   {
    "input": "4\n2\n3 1\n2 0",
    "output": "17"
   },
   {
    "input": "8\n3\n4 2\n1 0\n2 2",
    "output": "27"
   }
  ],
  "approach": [
   "Each LIFT makes the number at least two times as large. M is at most 50000, so a PLAN can have at most 15 LIFTS, even if N is very large.",
   "First forget the scenes with equal numbers and count only the growing lists. For each number v keep how many growing lists with j LIFTS end with v. From v go to 2v, 3v, 4v and so on, up to M, to get the lists with j + 1 LIFTS.",
   "Add this up over all v. Now you know G[j], the number of growing lists with j LIFTS. It is the same for all evenings, so do it only once.",
   "A growing list becomes a PLAN when you choose which j of the N - 1 later scenes are the LIFTS. There are C(N - 1, j) ways for that. Prepare the factorials and their inverses to get C quickly.",
   "For each evening add up G[j] × C(N - 1, j) for every j from K to 15."
  ],
  "complexity": "O(M log² M + N + Q log M) time, O(M + N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    m, q = data[0], data[1]\n    mod = 1000000007\n    lists = []               # lists[j] = growing lists with j lifts\n    now = [0] + [1] * m      # growing lists that end with v\n    total = m\n    while total:\n        lists.append(total % mod)\n        after = [0] * (m + 1)\n        for v in range(1, m // 2 + 1):\n            c = now[v]\n            if c:\n                for w in range(2 * v, m + 1, v):\n                    after[w] += c\n        now = after\n        total = sum(now)\n    top = 100000\n    fact = [1] * (top + 1)\n    for i in range(1, top + 1):\n        fact[i] = fact[i - 1] * i % mod\n    inv = [1] * (top + 1)\n    inv[top] = pow(fact[top], mod - 2, mod)\n    for i in range(top, 0, -1):\n        inv[i - 1] = inv[i] * i % mod\n    part = [g * inv[j] % mod for j, g in enumerate(lists)]\n    answer = 0\n    for i in range(2, 2 + 2 * q, 2):\n        n = data[i] - 1\n        s = 0\n        for j in range(data[i + 1], min(n + 1, len(part))):\n            s += part[j] * inv[n - j] % mod\n        answer += s * fact[n] % mod\n    print(answer % mod)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int m = next(), q = next();\n        long mod = 1000000007L;\n        List<Long> lists = new ArrayList<>();\n        long[] now = new long[m + 1];\n        for (int v = 1; v <= m; v++) now[v] = 1;\n        while (true) {\n            long total = 0;\n            boolean any = false;\n            for (int v = 1; v <= m; v++) {\n                if (now[v] > 0) any = true;\n                total = (total + now[v]) % mod;\n            }\n            if (!any) break;\n            lists.add(total);\n            long[] after = new long[m + 1];\n            for (int v = 1; 2 * v <= m; v++) {\n                if (now[v] == 0) continue;\n                for (int w = 2 * v; w <= m; w += v) after[w] += now[v];\n            }\n            now = after;\n        }\n        int top = 100000;\n        long[] fact = new long[top + 1], inv = new long[top + 1];\n        fact[0] = 1;\n        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % mod;\n        long base = fact[top], power = 1;\n        for (long e = mod - 2; e > 0; e >>= 1) {\n            if ((e & 1) == 1) power = power * base % mod;\n            base = base * base % mod;\n        }\n        inv[top] = power;\n        for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % mod;\n        long answer = 0;\n        while (q-- > 0) {\n            int n = next() - 1, k = next();\n            for (int j = k; j <= n && j < lists.size(); j++) {\n                long c = fact[n] * inv[j] % mod * inv[n - j] % mod;\n                answer = (answer + c * lists.get(j)) % mod;\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "tar-on-the-port-yard",
  "title": "Tar on the port yard",
  "slot": "medium",
  "topic": "Adding rectangles by corners, then largest square",
  "reported": {
   "when": "4 January 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/7483679/"
  },
  "statement": "The port of Porbandar gets a new yard for containers. The engineer Yamini has drawn it as a table with R rows and C columns of equal cells. Row 1 is at the side of the sea, and column 1 is at the side of the gate.\n\nAt the start the ground is bare. A tar machine makes M DRIVES. In one DRIVE it puts exactly one layer of tar on every cell of one rectangle of the table. The other cells get nothing from this DRIVE. The rectangles can cover each other in part or completely, and the same rectangle can come more than once. The number of layers on a cell only grows, and it is never taken away.\n\nAfter the last DRIVE Yamini looks at every cell. With too little tar the ground breaks under the wheels, and with too much tar it stays soft in summer. So a cell is called FIRM if it has at least LOW and at most HIGH layers.\n\nA crane needs a PLATFORM. A PLATFORM is a square part of the table, with as many rows as columns, in which all cells are FIRM. One FIRM cell alone is also a PLATFORM, with side 1. The crane is heavy, so Yamini wants the side to be as large as possible.\n\nFind the largest side of a PLATFORM, and also the number of different places in the table where a PLATFORM with this side can lie. Two places are different if at least one cell is different, so PLATFORMS that cover each other in part are counted separately. If no cell is FIRM, print 0 0.",
  "plain": "You have a table full of zeros. Each DRIVE adds 1 to all cells of a rectangle. After all DRIVES a cell is FIRM if its number is from LOW to HIGH. Find the largest square that has only FIRM cells. Print its side and how many squares of this side there are.",
  "note": "A cell with more than HIGH layers is as bad as a cell with too few. So you can decide which cells are FIRM only after all DRIVES are done.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: M, the number of DRIVES.\nLine 4: LOW, the smallest good number of layers.\nLine 5: HIGH, the largest good number of layers.\nNext M lines: four integers R1, C1, R2, C2. The DRIVE covers all cells from row R1 to row R2 and from column C1 to column C2, both ends included.",
  "output": "Two integers on one line, the largest side and the number of places. Print 0 0 if no cell is FIRM.",
  "constraints": "1 ≤ R, C ≤ 500, 1 ≤ M ≤ 50000\n1 ≤ LOW ≤ HIGH ≤ M\n1 ≤ R1 ≤ R2 ≤ R, 1 ≤ C1 ≤ C2 ≤ C",
  "explain": "After the 4 DRIVES the rows have these layers: 1 1 1 1 0 0, then 1 2 2 3 1 1, then 1 2 2 3 1 1, then 1 1 1 1 1 1.\nLOW is 1 and HIGH is 2. So the two cells with 3 layers and the two cells with 0 layers are not FIRM.\nThe square with the rows 1 to 3 and the columns 1 to 3 has only FIRM cells. The square with the rows 2 to 4 and the columns 1 to 3 too.\nEvery other square with side 3 has a cell with 3 layers in it. Every square with side 4 has one too.\nSo the largest side is 3, there are 2 places, and the output is 3 2.",
  "tests": [
   {
    "input": "4\n6\n4\n1\n2\n1 1 3 4\n2 2 4 6\n2 4 3 4\n4 1 4 1",
    "output": "3 2"
   },
   {
    "input": "2\n3\n2\n2\n2\n1 1 2 1\n1 2 2 3",
    "output": "0 0"
   }
  ],
  "approach": [
   "Adding 1 to every cell for each DRIVE is too slow. Write only at four corners in a second table: +1 where the rectangle begins, -1 behind its right side, -1 below its lower side, and +1 where both ends meet.",
   "Add up this second table along the rows and then along the columns. Now every cell has its true number of layers, and you know which cells are FIRM.",
   "For each cell find the largest PLATFORM that has this cell as its lower right corner. If the cell is not FIRM, it is 0.",
   "If it is FIRM, take the smallest value of the cells above, to the left, and above to the left, and add 1.",
   "The largest value is the side. Each cell with this value is the corner of one PLATFORM of this side, so count these cells."
  ],
  "complexity": "O(R · C + M) time, O(R · C) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols, m, low, high = data[:5]\n    add = [[0] * (cols + 1) for _ in range(rows + 1)]\n    it = iter(data[5:5 + 4 * m])\n    for r1, c1, r2, c2 in zip(it, it, it, it):\n        add[r1 - 1][c1 - 1] += 1\n        add[r1 - 1][c2] -= 1\n        add[r2][c1 - 1] -= 1\n        add[r2][c2] += 1\n    layers = [0] * cols\n    side = [0] * (cols + 1)\n    best = places = 0\n    for i in range(rows):\n        row = add[i]\n        run = 0\n        new = [0] * (cols + 1)\n        left = 0\n        for j in range(cols):\n            run += row[j]\n            layers[j] += run\n            if low <= layers[j] <= high:\n                s = side[j]\n                if side[j + 1] < s:\n                    s = side[j + 1]\n                if left < s:\n                    s = left\n                left = s + 1\n                new[j + 1] = left\n                if left > best:\n                    best = left\n                    places = 1\n                elif left == best:\n                    places += 1\n            else:\n                left = 0\n        side = new\n    print(best, places)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int rows = next(), cols = next(), m = next(), low = next(), high = next();\n        int[][] t = new int[rows + 2][cols + 2];\n        for (int i = 0; i < m; i++) {\n            int r1 = next(), c1 = next(), r2 = next(), c2 = next();\n            t[r1][c1]++;\n            t[r1][c2 + 1]--;\n            t[r2 + 1][c1]--;\n            t[r2 + 1][c2 + 1]++;\n        }\n        int[][] side = new int[rows + 1][cols + 1];\n        int best = 0, places = 0;\n        for (int i = 1; i <= rows; i++) {\n            for (int j = 1; j <= cols; j++) {\n                t[i][j] += t[i - 1][j] + t[i][j - 1] - t[i - 1][j - 1];\n                if (t[i][j] < low || t[i][j] > high) continue;\n                int s = 1 + Math.min(side[i - 1][j - 1], Math.min(side[i - 1][j], side[i][j - 1]));\n                side[i][j] = s;\n                if (s > best) {\n                    best = s;\n                    places = 0;\n                }\n                if (s == best) places++;\n            }\n        }\n        System.out.println(best + \" \" + places);\n    }\n}"
  }
 },
 {
  "slug": "lumps-of-dough-in-a-row",
  "title": "Lumps of dough in a row",
  "slot": "medium",
  "topic": "DP with the smallest possible last part",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Early in the morning N lumps of dough lie in one row on the long table of a bakery in Dewas. Each lump has its own weight in grams. The baker Yunus started in this bakery as a small boy, and he still likes to do everything with his hands.\n\nThe lumps will go into the oven through a narrow door, one after another from left to right. The bread becomes good only if the oven gets no lighter lump after a heavier one. So the row must be CALM. A row is CALM if no lump is lighter than the lump directly to its left. Lumps with equal weight are fine. A row with only one lump is always CALM.\n\nYunus must not change the places of the lumps, and he must not cut them. He can only do a JOIN. For a JOIN he takes two lumps that lie directly side by side at this moment, puts T grams of butter between them and presses them together. The new lump lies at the same place in the row. Its weight is the sum of the two old weights plus the T grams of butter. A lump that was made by a JOIN can be used for another JOIN later, and then T grams of new butter are needed again.\n\nButter costs money and pressing is hard work, so Yunus wants to do as little as possible. Find the smallest number of JOINS after which the row is CALM. If the row is already CALM at the beginning, the answer is 0.",
  "plain": "You have a row of N numbers. In one step you replace two neighbours by one number: their sum plus T. Go on until no number is smaller than the number directly to its left. Print the smallest number of steps.",
  "note": "It is not always good to make the first lumps of the row as light as possible one by one. You have to look at the whole row. And do not forget the butter: it makes the new lump heavier.",
  "input": "Line 1: N, the number of lumps.\nLine 2: T, the grams of butter for one JOIN.\nNext N lines: one integer each, the weights of the lumps from left to right.",
  "output": "One integer, the smallest number of JOINS.",
  "constraints": "1 ≤ N ≤ 5000\n0 ≤ T ≤ 1000000\n1 ≤ weight ≤ 1000000",
  "explain": "The weights are 5, 2, 9, 3, 1, 1 and each JOIN needs 2 grams of butter.\n2 is lighter than 5, so at least one JOIN is needed there. 5 and 2 make 5 + 2 + 2 = 9.\nThe lump that holds the old 9 weighs at least 9, so every lump after it must weigh at least 9 too. 3 and 1 make 6, then 6 and 1 make 6 + 1 + 2 = 9. These are 2 JOINS, and fewer are not enough.\nThe row is now 9, 9, 9, which is CALM. The answer is 3.\nIf you join 2 and 9 first, you get 5, 13, 3, 1, 1. The last three lumps can only make 9, which is lighter than 13, so this way needs 4 JOINS.",
  "tests": [
   {
    "input": "6\n2\n5\n2\n9\n3\n1\n1",
    "output": "3"
   },
   {
    "input": "4\n3\n2\n2\n5\n9",
    "output": "0"
   }
  ],
  "approach": [
   "At the end every lump is a group of neighbours of the old row. A group of x lumps needs x - 1 JOINS. So N minus the number of groups is the number of JOINS, and you want as many groups as possible.",
   "A group with the sum S and x lumps weighs S + (x - 1) × T. Add T to every weight first. Then all groups are heavier by the same T, and you can compare simple sums.",
   "Look at the first i lumps only. Among all correct ways to group them, one way has the most groups and at the same time the lightest last group. It is the way in which the last group is as short as possible.",
   "So for each i let the last group begin at i, then at i - 1, and so on. Stop as soon as its sum is not smaller than the last group that was stored for the lumps before it.",
   "Store the number of groups and the sum of the last group for i. The answer is N minus the number of groups for the whole row."
  ],
  "complexity": "O(N²) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, t = data[0], data[1]\n    a = [v + t for v in data[2:2 + n]]\n    groups = [0] * (n + 1)\n    last = [0] * (n + 1)     # sum of the last group for the first i lumps\n    for i in range(1, n + 1):\n        s = 0\n        j = i\n        while True:\n            j -= 1\n            s += a[j]\n            if s >= last[j]:\n                break\n        groups[i] = groups[j] + 1\n        last[i] = s\n    print(n - groups[n])\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt();\n        long t = in.nextLong();\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) a[i] = in.nextLong() + t;\n        int[] groups = new int[n + 1];\n        long[] last = new long[n + 1];\n        for (int i = 1; i <= n; i++) {\n            long s = 0;\n            int j = i;\n            do {\n                j--;\n                s += a[j];\n            } while (s < last[j]);\n            groups[i] = groups[j] + 1;\n            last[i] = s;\n        }\n        System.out.println(n - groups[n]);\n    }\n}"
  }
 },
 {
  "slug": "gardens-around-the-round-hill",
  "title": "Gardens around the round hill",
  "slot": "medium",
  "topic": "Running sums and a hash map on a ring",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Near Yercaud there is a round hill, and N small tea gardens lie around it in one closed ring. They have the numbers 1 to N in the direction of the clock, so garden N and garden 1 are neighbours too. For each garden the old book shows its CROP, the kilograms of tea leaves that it gives in one month. A CROP can be 0, because some gardens were planted only this year. From the top of the hill you can see a lake.\n\nThe owner Mrs. Fernandes wants to give all gardens to exactly K families. The gardens of one family must lie side by side in the ring, without a garden of another family between them. Every family gets at least one garden, and every garden belongs to exactly one family. All families must have the same total CROP, or there will be a quarrel. This total can also be 0.\n\nWhere two neighbouring gardens belong to different families, a FENCE is built between them. Because K is at least 2, there are always exactly K FENCES. This holds for two gardens in a ring as well: they touch at two places, once between garden 1 and garden 2, and once between garden 2 and garden 1.\n\nA SPLIT is a choice of the K places for the FENCES that follows all these rules. It is not important which family gets which part, so this does not make a new SPLIT. Two SPLITS are different only if at least one FENCE stands at a different place.\n\nFind the number of different SPLITS. It can be very large, so print it modulo 1000000007.",
  "plain": "N numbers of 0 or more stand in a circle. Cut the circle at exactly K places, so that you get K groups of neighbours. Every group must have at least one number, and all groups must have the same sum. Count in how many ways the K places can be chosen, modulo 1000000007.",
  "note": "A cut between the last number and the first number is possible, but it is not a must. And a garden with CROP 0 can belong to the group before it or to the group after it, and this gives different SPLITS.",
  "input": "Line 1: N, the number of gardens.\nLine 2: K, the number of families.\nNext N lines: one integer each, the CROP of garden 1, garden 2, up to garden N.",
  "output": "One integer, the number of SPLITS modulo 1000000007.",
  "constraints": "2 ≤ K ≤ N ≤ 100000\n0 ≤ CROP ≤ 1000000000",
  "explain": "The CROPS are 1, 3, 0, 2, 2, 4 and there are 3 families. The sum is 12, so every family needs 4.\nIf garden 6 is alone, gardens 1 and 2 make 1 + 3 = 4 and gardens 4 and 5 make 2 + 2 = 4.\nGarden 3 has the CROP 0. It can go to gardens 1 and 2 or to gardens 4 and 5. It can not be alone, because then its family has only 0. These are 2 SPLITS.\nGardens 5 and 6 have 2 + 4 = 6, and gardens 6 and 1 have 4 + 1 = 5. Both are too much, so garden 6 is always alone.\nThe answer is 2.",
  "tests": [
   {
    "input": "6\n3\n1\n3\n0\n2\n2\n4",
    "output": "2"
   },
   {
    "input": "4\n3\n0\n0\n0\n0",
    "output": "4"
   }
  ],
  "approach": [
   "Let S be the sum of all numbers. If S can not be divided by K, the answer is 0. Else each group needs S / K. Call this number G.",
   "Walk around the ring from garden 1 and note the running sum at each of the N places where a cut is possible. The place between garden N and garden 1 has the running sum 0.",
   "Two cuts that follow each other must have running sums with the difference G. So the K cuts have the running sums v, v + G, v + 2G and so on, for one start value v smaller than G.",
   "Count in a hash map how many places have each running sum. For each v multiply the K counts, and add up these products. Stop as soon as a count is 0. So all work together is about N steps.",
   "If S is 0, every choice of K places is right, so the answer is C(N, K)."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + n]\n    mod = 1000000007\n    total = sum(a)\n    if total == 0:\n        up = down = 1\n        for i in range(k):\n            up = up * (n - i) % mod\n            down = down * (i + 1) % mod\n        print(up * pow(down, mod - 2, mod) % mod)\n        return\n    if total % k:\n        print(0)\n        return\n    part = total // k\n    count = {}\n    s = 0\n    for v in a:\n        s += v\n        x = s % total        # after the last garden we are at 0 again\n        count[x] = count.get(x, 0) + 1\n    answer = 0\n    for v in list(count):\n        if v >= part:\n            continue\n        ways = 1\n        for x in range(v, total, part):\n            c = count.get(x, 0)\n            if c == 0:\n                ways = 0\n                break\n            ways = ways * c % mod\n        answer += ways\n    print(answer % mod)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static final long MOD = 1000000007L;\n\n    static long power(long b, long e) {\n        long x = 1;\n        for (b %= MOD; e > 0; e >>= 1) {\n            if ((e & 1) == 1) x = x * b % MOD;\n            b = b * b % MOD;\n        }\n        return x;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        long[] a = new long[n];\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n            total += a[i];\n        }\n        if (total == 0) {\n            long up = 1, down = 1;\n            for (int i = 0; i < k; i++) {\n                up = up * (n - i) % MOD;\n                down = down * (i + 1) % MOD;\n            }\n            System.out.println(up * power(down, MOD - 2) % MOD);\n            return;\n        }\n        if (total % k != 0) {\n            System.out.println(0);\n            return;\n        }\n        long part = total / k, s = 0, answer = 0;\n        Map<Long, Integer> count = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            s += a[i];\n            count.merge(s % total, 1, Integer::sum);\n        }\n        for (long v : count.keySet()) {\n            if (v >= part) continue;\n            long ways = 1;\n            for (long x = v; x < total && ways > 0; x += part) {\n                ways = ways * count.getOrDefault(x, 0) % MOD;\n            }\n            answer += ways;\n        }\n        System.out.println(answer % MOD);\n    }\n}"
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
  "slug": "the-letter-machine",
  "title": "The letter machine",
  "slot": "medium",
  "topic": "Search on the machine size, joining smallest first",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the main post office of Nadiad, M stacks of letters lie on the tables every evening. Inside each stack the letters are already in the order of their pin codes. During the night all stacks must become ONE STACK, which is again in the order of the pin codes. The postman of the morning brings tea at six, and then the work must be done.\n\nThe office wants to rent a machine for this. In one PASS the machine takes some stacks from the tables and makes one new stack out of them, in the correct order. The new stack goes back to the tables and can be used in a later PASS like any other stack. The PASSES are made one after another.\n\nSuch machines are built in different sizes. A machine of SIZE K can take at most K stacks in one PASS. It can also take fewer, but at least two. SIZE can be any whole number from 2 upwards. The number of letters in a stack is never a problem for the machine.\n\nA PASS takes one second for each letter in the new stack. So a letter that goes through the machine in three PASSES needs three seconds in total. Putting the stacks into the machine takes no time.\n\nThe night has B seconds. Hiralal plans the PASSES as well as possible, and he may choose for each PASS which stacks he puts into the machine. A SIZE is called ENOUGH if all stacks can become ONE STACK in at most B seconds with a machine of this SIZE. If there is only one stack in the evening, nothing has to be done, and each SIZE is ENOUGH.\n\nA larger machine costs more rent. Find the smallest SIZE that is ENOUGH. If no SIZE is ENOUGH, print -1.",
  "plain": "You have M piles. In one step you join at least 2 and at most K piles into one pile, and you pay the size of the new pile. Go on until one pile is left. The total payment must be at most B. Find the smallest K, from 2 upwards, with which this is possible. Print -1 if no K works.",
  "note": "The machine need not be full in every PASS. It makes a difference in which PASS it is not full.",
  "input": "Line 1: M, the number of stacks.\nLine 2: B, the number of seconds in the night.\nNext M lines: one integer each, the number of letters in a stack.",
  "output": "One integer, the smallest SIZE that is ENOUGH, or -1.",
  "constraints": "1 ≤ M ≤ 50000\n1 ≤ B ≤ 1000000000000000\n1 ≤ letters in one stack ≤ 1000000",
  "explain": "The stacks have 1, 2, 3, 4, 5 and 6 letters, and the night has 36 seconds.\nWith SIZE 2 five PASSES are needed. The best plan makes stacks of 3, 6, 9, 12 and 21 letters. This is 51 seconds, too long.\nWith SIZE 3 join 2 + 3 = 5, then 1 + 4 + 5 = 10, then 5 + 6 + 10 = 21.\nThis is 5 + 10 + 21 = 36 seconds, and 36 is not more than 36.\nSo the answer is 3.",
  "tests": [
   {
    "input": "6\n36\n1\n2\n3\n4\n5\n6",
    "output": "3"
   },
   {
    "input": "5\n14\n2\n2\n2\n2\n7",
    "output": "-1"
   }
  ],
  "approach": [
   "If a SIZE is ENOUGH, each larger SIZE is ENOUGH too. So search for the smallest SIZE by halving the range from 2 to M.",
   "For one fixed SIZE K find the least number of seconds. Small stacks should go through the machine more often than large ones, so always join the smallest stacks.",
   "Each full PASS makes the number of stacks smaller by K - 1. If M - 1 cannot be divided by K - 1, one PASS is not full. It must be the first one, because the stacks are still small there. An easy way is to add empty stacks with 0 letters until it fits.",
   "No heap is needed: the stacks are sorted once, and the new stacks appear in rising order. So the smallest one is always at the front of one of two lists.",
   "With SIZE M one PASS with all letters is enough. If even this is more than B, print -1."
  ],
  "complexity": "O(M log M) time, O(M) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    m, b = data[0], data[1]\n    a = sorted(data[2:2 + m])\n    if m == 1:\n        print(2)\n        return\n    if sum(a) > b:\n        print(-1)\n        return\n    end = 1 << 60\n\n    def seconds(k):\n        fill = -(m - 1) % (k - 1)          # empty stacks\n        old = a + [end]\n        new = []\n        i = j = 0\n        total = 0\n        passes = (m - 1 + fill) // (k - 1)\n        take = k - fill\n        for _ in range(passes):\n            s = 0\n            for _ in range(take):\n                x = old[i]\n                if j < len(new) and new[j] < x:\n                    s += new[j]\n                    j += 1\n                else:\n                    s += x\n                    i += 1\n            take = k\n            new.append(s)\n            total += s\n            if total > b:\n                return total\n        return total\n\n    lo, hi = 2, m\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if seconds(mid) <= b:\n            hi = mid\n        else:\n            lo = mid + 1\n    print(lo)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int m;\n    static long[] a;\n\n    static long seconds(int k) {\n        PriorityQueue<Long> heap = new PriorityQueue<>();\n        for (long x : a) heap.add(x);\n        while ((heap.size() - 1) % (k - 1) != 0) heap.add(0L);\n        long total = 0;\n        while (heap.size() > 1) {\n            long s = 0;\n            for (int i = 0; i < k; i++) s += heap.poll();\n            total += s;\n            heap.add(s);\n        }\n        return total;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        m = Integer.parseInt(in.readLine().trim());\n        long b = Long.parseLong(in.readLine().trim());\n        a = new long[m];\n        long sum = 0;\n        for (int i = 0; i < m; i++) {\n            a[i] = Long.parseLong(in.readLine().trim());\n            sum += a[i];\n        }\n        if (m == 1) {\n            System.out.println(2);\n            return;\n        }\n        if (sum > b) {\n            System.out.println(-1);\n            return;\n        }\n        int lo = 2, hi = m;\n        while (lo < hi) {\n            int mid = (lo + hi) / 2;\n            if (seconds(mid) <= b) hi = mid;\n            else lo = mid + 1;\n        }\n        System.out.println(lo);\n    }\n}"
  }
 },
 {
  "slug": "tickets-of-the-long-metro",
  "title": "Tickets of the long metro",
  "slot": "medium",
  "topic": "Prime factors and moving left ends",
  "reported": {
   "when": "9 September 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8512263/"
  },
  "statement": "The new metro line of Sambalpur has N stations in one row, with the numbers 1 to N. The trains run only in one direction, from station 1 to station N. At every station there is a small machine with a rubber wheel. The machine of each station has its own STAMP, which is a whole number.\n\nA passenger who gets in at station I and gets out at station J makes a TRIP. J is never smaller than I. I and J can also be the same station, because some people only want to go through the gate and drink a coffee inside. The ticket gets a STAMP at every station of the TRIP, also at station I and at station J. For a TRIP with I and J equal the ticket gets only one STAMP.\n\nThe CODE of a ticket is the product of all STAMPS on it. Nobody prints this number, because it can have thousands of digits.\n\nMrs Chaudhuri from the control room has two whole numbers, A and B. A ticket is VALID if its CODE can be divided by A without a remainder. A VALID ticket is OLD if its CODE can also be divided by B without a remainder. OLD tickets have not been accepted since last winter. A VALID ticket that is not OLD is called GREEN.\n\nEach pair of stations I and J with I ≤ J gives exactly one TRIP and one ticket. TRIPS with different pairs are counted separately, even if their tickets have the same CODE. Find the number of TRIPS whose ticket is GREEN.",
  "plain": "You have a row of N numbers. For each group of neighbours, also for a group with only one number, multiply all its numbers. Count the groups whose product can be divided by A but cannot be divided by B.",
  "note": "The product is far too large to store, also in a long variable. Its remainder for A alone does not help either when you want to take a number away again.",
  "input": "Line 1: N, the number of stations.\nLine 2: A.\nLine 3: B.\nNext N lines: one integer each, the STAMP of station 1, station 2, up to station N.",
  "output": "One integer, the number of TRIPS with a GREEN ticket.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ A ≤ 1000000000, 2 ≤ B ≤ 1000000000\n1 ≤ STAMP ≤ 1000000000",
  "explain": "The STAMPS are 2, 6, 3, 4 and 5, with A = 12 and B = 8.\nFrom station 1: to station 2 the CODE is 12, to station 3 it is 36. Both are GREEN. To station 4 it is 144 and to station 5 it is 720. Both can be divided by 8, so they are OLD.\nFrom station 2: 72 and 360 (to the stations 4 and 5) are VALID, but they are OLD too.\nFrom station 3: 3 × 4 = 12 and 3 × 4 × 5 = 60 are GREEN. From the stations 4 and 5 nothing is VALID.\nThe answer is 2 + 2 = 4.",
  "tests": [
   {
    "input": "5\n12\n8\n2\n6\n3\n4\n5",
    "output": "4"
   },
   {
    "input": "4\n1\n6\n2\n2\n3\n5",
    "output": "6"
   }
  ],
  "approach": [
   "Split A and B into prime factors. A product can be divided by A if it has each prime of A often enough. For A = 12 it needs the 2 two times and the 3 one time.",
   "Fix the last station J. If the first station moves to the left, the product only gets more factors. So there is a place LA: the product can be divided by A exactly when the first station is at LA or before it. In the same way there is a place LB for B.",
   "The GREEN trips with last station J begin after LB and not after LA. These are LA - LB trips if LA is larger, else none.",
   "To find LA, keep for each prime its own left end. Move it to the right as long as the factors from there to J are still enough. LA is the smallest of these left ends.",
   "The left ends never go back. A number up to 1000000000 has at most 9 different primes, so there is little work for each station."
  ],
  "complexity": "O(√A + √B + N · (primes of A and B)) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef primes(x):\n    out = []\n    p = 2\n    while p * p <= x:\n        if x % p == 0:\n            e = 0\n            while x % p == 0:\n                x //= p\n                e += 1\n            out.append((p, e))\n        p += 1\n    if x > 1:\n        out.append((x, 1))\n    return out\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, a, b = data[:3]\n    s = data[3:3 + n]\n\n    def last_start(x):\n        # place[j] = number of good first stations for the last station j\n        place = list(range(1, n + 1))\n        for p, need in primes(x):\n            power = []\n            for v in s:\n                e = 0\n                while v % p == 0:\n                    v //= p\n                    e += 1\n                power.append(e)\n            left = have = 0\n            for j in range(n):\n                have += power[j]\n                while have - power[left] >= need and left < j:\n                    have -= power[left]\n                    left += 1\n                good = left + 1 if have >= need else 0\n                if good < place[j]:\n                    place[j] = good\n        return place\n\n    print(sum(x - y for x, y in zip(last_start(a), last_start(b)) if x > y))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int n;\n    static int[] s;\n\n    static int[] lastStart(int x) {\n        int[] place = new int[n];\n        for (int j = 0; j < n; j++) place[j] = j + 1;\n        for (int p = 2; x > 1; p++) {\n            if ((long) p * p > x) p = x;\n            int need = 0;\n            while (x % p == 0) {\n                x /= p;\n                need++;\n            }\n            if (need == 0) continue;\n            int[] power = new int[n];\n            for (int j = 0; j < n; j++) {\n                int v = s[j];\n                while (v % p == 0) {\n                    v /= p;\n                    power[j]++;\n                }\n            }\n            int left = 0, have = 0;\n            for (int j = 0; j < n; j++) {\n                have += power[j];\n                while (left < j && have - power[left] >= need) have -= power[left++];\n                place[j] = Math.min(place[j], have >= need ? left + 1 : 0);\n            }\n        }\n        return place;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        n = (int) in.nval;\n        in.nextToken();\n        int a = (int) in.nval;\n        in.nextToken();\n        int b = (int) in.nval;\n        s = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            s[i] = (int) in.nval;\n        }\n        int[] la = lastStart(a), lb = lastStart(b);\n        long total = 0;\n        for (int j = 0; j < n; j++) if (la[j] > lb[j]) total += la[j] - lb[j];\n        System.out.println(total);\n    }\n}"
  }
 },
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
 }
];
