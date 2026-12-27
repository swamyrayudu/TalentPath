import type { InfyQuestion } from '../types';

/** Our own wording and numbers. Every answer was produced by running the solutions. */
export const EASY: InfyQuestion[] = [
 {
  "slug": "the-silver-stall",
  "title": "The silver stall",
  "slot": "easy",
  "topic": "One pass, two best values",
  "reported": {
   "when": "2022–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "The night market at Karaikudi has N stalls in one long row. After closing time the market office writes down the sale of every stall, in the order of the row. Some stalls sell exactly the same amount, and that is normal here, because many of them buy from the same supplier.\n\nThe office uses two words that new clerks always mix up. A stall is called a CROWN stall if no stall in the market sold more than it did. A stall is called a SILVER stall if it is not a CROWN stall, and every stall that sold more than it is a CROWN stall.\n\nThe market has a small custom. The office does not give a prize to the CROWN stalls, because they already earn enough. It gives a prize to every SILVER stall instead, and the prize of one SILVER stall is equal to its own sale of that night. The place of the stall in the row does not matter for the prize.\n\nBhavani joined the office today. She sorted the sales, took the second paper from the top, and was told that she was wrong. The clerk before her had made the same mistake.\n\nSome nights there is no SILVER stall at all. On such a night the office writes -1 in the prize book. Find the prize that one SILVER stall receives tonight, or -1 if there is no SILVER stall.",
  "plain": "Find the second largest different sale amount. The CROWN stalls are all the stalls with the highest sale, and there can be many of them. The SILVER stalls have the next lower amount. If every stall sold the same amount, print -1.",
  "note": "The second number after sorting can be equal to the highest one. You need the highest value that is smaller than the maximum, not the second item in the sorted list.",
  "input": "Line 1: N, the number of stalls.\nNext N lines: one integer each, the sale of a stall, in the order of the row.",
  "output": "One integer, the prize of one SILVER stall, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ sale ≤ 1000000000",
  "explain": "The highest sale is 90, and two stalls have it, so both are CROWN stalls.\nThe next lower sale is 70. Only CROWN stalls sold more than 70.\nSo the stall with 70 is a SILVER stall and its prize is 70.\nTaking the second paper after sorting gives 90, which is wrong.",
  "tests": [
   {
    "input": "6\n40\n90\n70\n90\n15\n40",
    "output": "70"
   },
   {
    "input": "3\n25\n25\n25",
    "output": "-1"
   }
  ],
  "approach": [
   "Keep two values: the best sale so far, and the best sale that is smaller than it.",
   "When a sale is larger than the best, the old best becomes the second value.",
   "When a sale is between the two, it becomes the second value. Ignore a sale equal to the best.",
   "If the second value was never set, print -1."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nbest = second = -1\nfor sale in data[1:data[0] + 1]:\n    if sale > best:\n        second = best\n        best = sale\n    elif second < sale < best:\n        second = sale\nprint(second)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int best = -1, second = -1;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int sale = (int) in.nval;\n            if (sale > best) {\n                second = best;\n                best = sale;\n            } else if (sale > second && sale < best) {\n                second = sale;\n            }\n        }\n        System.out.println(second);\n    }\n}"
  }
 },
 {
  "slug": "the-tilted-rope",
  "title": "The tilted rope",
  "slot": "easy",
  "topic": "Alternate positions, counted from the end",
  "reported": {
   "when": "2025",
   "source": "Title from a community list on GitHub",
   "url": "https://github.com/bhasidhshaik/Infosys-SP-DSE-resources"
  },
  "statement": "The school at Kumbakonam plays a rope pulling game on its sports day. N children stand one behind the other in a single line. Each child has a PULL, a whole number written on a paper and pinned on the shirt. Two children may have the same PULL. The teacher copied the PULL values into her notebook, starting from the child at the front of the line and going to the back.\n\nThe rope, however, is tied at the back. So every child also gets a HOLD NUMBER. The child at the back has HOLD NUMBER 1, the child just in front of that one has HOLD NUMBER 2, and it goes on like this up to the child at the front. The HOLD NUMBER is not written in the notebook.\n\nA child is WARM if the HOLD NUMBER leaves the remainder 1 when it is divided by 2. Every child who is not WARM is COOL. The WARM children stand on the left side of the rope and the COOL children stand on the right side. The rope is 40 metres long, and this has never changed.\n\nThe LOAD of a side is the total PULL of the children on that side, and the LOAD of a side without children is 0. The TILT is the LOAD of the left side minus the LOAD of the right side. The judge wants the TILT with its sign, so a TILT below zero is written with a minus sign. Nandhini worked it out from the notebook, and on some days her answer had the correct size but the wrong sign. Find the TILT of the rope.",
  "plain": "Add the values at positions 1, 3, 5... and subtract the values at positions 2, 4, 6... The positions are counted from the end of the list, not from the start. WARM means odd position from the end, COOL means even position from the end. Print the result with its sign.",
  "note": "The input starts at the front, but HOLD NUMBER 1 is the last child. When N is even, counting from the front gives the opposite sign.",
  "input": "Line 1: N, the number of children.\nNext N lines: one integer each, the PULL of a child, from the front of the line to the back.",
  "output": "One integer, the TILT of the rope.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ PULL ≤ 1000000000",
  "explain": "From the back, the PULL values are 2, 8, 3, 5 with HOLD NUMBERS 1, 2, 3, 4.\nHOLD NUMBERS 1 and 3 are WARM, so the left LOAD is 2 + 3 = 5.\nHOLD NUMBERS 2 and 4 are COOL, so the right LOAD is 8 + 5 = 13.\nThe TILT is 5 - 13 = -8. Counting from the front gives 8, which is wrong.",
  "tests": [
   {
    "input": "4\n5\n3\n8\n2",
    "output": "-8"
   },
   {
    "input": "3\n10\n4\n1",
    "output": "7"
   }
  ],
  "approach": [
   "Read all the values into a list and start from the last one.",
   "Keep a sign that begins as plus.",
   "Add the value with the sign, then change the sign, and go one child forward.",
   "The total can be large, so use a 64-bit number in Java."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\npull = data[1:data[0] + 1]\npull.reverse()\nprint(sum(pull[0::2]) - sum(pull[1::2]))",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n        }\n        long tilt = 0;\n        int sign = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            tilt += sign * a[i];\n            sign = -sign;\n        }\n        System.out.println(tilt);\n    }\n}"
  }
 },
 {
  "slug": "lonely-labels",
  "title": "Lonely labels",
  "slot": "easy",
  "topic": "Counting how often each value appears",
  "reported": {
   "when": "2023–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "Every morning N sacks of vegetables reach the wholesale market at Mettupalayam. Each sack has one label, and a label is just a number that stands for the kind of vegetable inside. The helper writes the labels in the order in which the sacks come down from the lorry. He also writes the time and the number of the lorry, but nobody ever reads these.\n\nRaghav checks the list with the words of the old manager. A sack is called ALONE if no other sack of this morning has the same label. A label is called LONELY if it is written on an ALONE sack. A label is called BUSY if it is written on at least one sack of this morning and it is not LONELY. A label that is on no sack today is neither LONELY nor BUSY, even if it was seen yesterday.\n\nRaghav must send a short note to the office with two numbers. The first number is how many different LONELY labels there are. The second number is how many different BUSY labels there are. The office does not ask about sacks, it asks about labels, so a BUSY label adds only 1 to the second number, no matter if it is on two sacks or on twenty.\n\nYesterday Raghav added up the sacks that were not ALONE, sent that as the second number, and the note came back. Find the two numbers for this morning, first the LONELY labels and then the BUSY labels.",
  "plain": "Count how many different values appear exactly one time in the list. Then count how many different values appear two or more times. A LONELY label is a value that appears once. A BUSY label is a value that appears at least twice, and it counts as one label however many sacks have it.",
  "note": "The second number counts different labels, not sacks. A label that is on three sacks adds 1, not 3 and not 2.",
  "input": "Line 1: N, the number of sacks.\nNext N lines: one integer each, the label of a sack, in the order of arrival.",
  "output": "Two integers on one line with a space between them, the number of LONELY labels and the number of BUSY labels.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ label ≤ 1000000000",
  "explain": "Label 4 is on 3 sacks and label 9 is on 2 sacks, so both are BUSY.\nLabels 7, 2 and 5 are on one sack each, so these three are LONELY.\nThe note is 3 2.\nThere are 5 sacks that are not ALONE, but they have only 2 different labels.",
  "tests": [
   {
    "input": "8\n4\n9\n4\n7\n4\n2\n9\n5",
    "output": "3 2"
   },
   {
    "input": "3\n6\n6\n6",
    "output": "0 1"
   }
  ],
  "approach": [
   "Go through the list once and keep a count for every label.",
   "Then look at every different label one time.",
   "If its count is 1, add one to the first answer.",
   "If its count is 2 or more, add one to the second answer."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import Counter\n\ndata = sys.stdin.read().split()\nn = int(data[0])\ncount = Counter(data[1:n + 1])\nlonely = sum(1 for c in count.values() if c == 1)\nprint(lonely, len(count) - lonely)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        HashMap<Integer, Integer> count = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            count.merge((int) in.nval, 1, Integer::sum);\n        }\n        int lonely = 0, busy = 0;\n        for (int c : count.values()) {\n            if (c == 1) lonely++;\n            else busy++;\n        }\n        System.out.println(lonely + \" \" + busy);\n    }\n}"
  }
 },
 {
  "slug": "sweets-that-do-not-shake",
  "title": "Sweets that do not shake",
  "slot": "easy",
  "topic": "Rounding up to a power of two",
  "reported": {
   "when": "2023–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "Selvi has a small sweet shop in Thanjavur. Her boxes come from one factory. The smallest box of the factory has place for exactly 1 laddu. The next size has place for double of that, the next size has double again, and the sizes go on in this way without an end. The factory makes no other size. Selvi has as many boxes of every size as she needs, and a big box costs her the same as a small one.\n\nToday she has N orders. An order is a number of laddus. An order always goes into one single box, and two orders are never put into the same box. A box is GOOD for an order if all the laddus of the order have a place in it. It is fine if no place is left over. A box is RIGHT for an order if it is GOOD for the order and no smaller box is GOOD for it. Selvi always uses the RIGHT box.\n\nA box that is not full shakes on the bus and the laddus break. So she puts one free cashew sweet into every place that no laddu has taken. The free sweets are not part of the order and the customer never pays for them.\n\nThe kitchen must know this number before the packing starts, because the cashew sweets are made only once a day. Find the total number of free cashew sweets that Selvi needs for all the orders of today.",
  "plain": "The box sizes are 1, 2, 4, 8, 16 and so on. For every order take the smallest box size that is equal to or larger than the order. The free sweets for this order are the box size minus the order. Print the total over all orders.",
  "note": "An order that is already 1, 2, 4, 8... fits its box exactly and needs 0 free sweets. Do not move it to the next size.",
  "input": "Line 1: N, the number of orders.\nNext N lines: one integer each, the number of laddus in an order.",
  "output": "One integer, the total number of free cashew sweets.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ laddus in an order ≤ 1000000000",
  "explain": "The order of 5 needs the box of 8, so 3 places are free.\nThe order of 8 fits the box of 8 and the order of 1 fits the box of 1, so 0 places are free.\nThe order of 12 needs the box of 16, so 4 places are free.\nThe order of 3 needs the box of 4, so 1 place is free.\nThe total is 3 + 0 + 0 + 4 + 1 = 8.",
  "tests": [
   {
    "input": "5\n5\n8\n1\n12\n3",
    "output": "8"
   },
   {
    "input": "2\n16\n1",
    "output": "0"
   }
  ],
  "approach": [
   "For one order, start with the box size 1.",
   "Double the size while it is smaller than the order. This takes at most 30 steps.",
   "Add size minus order to the total.",
   "The total can pass the range of a 32-bit number, so use long in Java."
  ],
  "complexity": "O(N log V) time where V is the largest order, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\ntotal = 0\nfor x in data[1:data[0] + 1]:\n    total += (1 << (x - 1).bit_length()) - x\nprint(total)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            long x = (long) in.nval;\n            long box = 1;\n            while (box < x) box *= 2;\n            total += box - x;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-quiet-house",
  "title": "The quiet house",
  "slot": "easy",
  "topic": "Letter counts, then one more pass",
  "reported": {
   "when": "2021–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "A school in Udupi has 26 houses, and every house has its own letter of the English alphabet. In the morning the children walk through the gate one after the other. For each child the guard writes one letter in the gate register, the letter of the house of that child. So at the end of the morning the register is one long word without spaces.\n\nThere are two guards and they write in different ways. One guard likes capital letters, the other likes small letters, and they change places many times in a morning. A capital letter and the small form of the same letter mean the same house.\n\nA house is called QUIET if exactly one child of that house came through the gate this morning. A house from which nobody came is not QUIET. A child is called a BEARER if the house of the child is QUIET. There can be many BEARERS, but the school has only one flag. The flag goes to the BEARER who came through the gate before all the other BEARERS.\n\nFarhan has to tell the sports teacher which letter in the register belongs to the child with the flag. He must give the letter in the same form in which the guard wrote it, capital or small. If there is no BEARER this morning, the flag stays in the office and Farhan gives the sign # instead. Find what Farhan has to give.",
  "plain": "Find the first letter in the word that appears only once in the whole word. A capital letter and its small form count as the same letter. Print the letter exactly as it is written in the word. If every letter appears two or more times, print #.",
  "note": "Capital and small forms belong to the same house when you count, but the answer keeps the form from the register.",
  "input": "Line 1: the gate register, one word of English letters, capital or small.",
  "output": "One character, the letter of the child with the flag as it is written in the register, or #.",
  "constraints": "1 ≤ length of the register ≤ 100000",
  "explain": "The register is aBbACdD. The house of A has two children, a and A.\nThe house of B has two children, B and b, and the house of D has two, d and D.\nOnly the house of C has exactly one child, so that child gets the flag.\nThe guard wrote it as a capital letter, so the answer is C.",
  "tests": [
   {
    "input": "aBbACdD",
    "output": "C"
   },
   {
    "input": "xX",
    "output": "#"
   }
  ],
  "approach": [
   "Change every letter to the small form and count how many times each one appears.",
   "Go through the register again from the left.",
   "Stop at the first letter whose small form has the count 1 and print it as it is written.",
   "If no such letter is found, print #."
  ],
  "complexity": "O(L) time where L is the length of the register, O(1) extra space for 26 counts",
  "solution": {
   "python": "import sys\nfrom collections import Counter\n\ns = sys.stdin.readline().strip()\ncount = Counter(s.lower())\nanswer = '#'\nfor ch in s:\n    if count[ch.lower()] == 1:\n        answer = ch\n        break\nprint(answer)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            count[Character.toLowerCase(s.charAt(i)) - 'a']++;\n        }\n        char answer = '#';\n        for (int i = 0; i < s.length(); i++) {\n            if (count[Character.toLowerCase(s.charAt(i)) - 'a'] == 1) {\n                answer = s.charAt(i);\n                break;\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "one-bale-in-the-shed",
  "title": "One bale in the shed",
  "slot": "easy",
  "topic": "DP over days with a few states",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The cotton market at Adilabad is open on N days, day 1 to day N. For every day the office writes two numbers in a book. The first is the PRICE of one bale on that day, for buyers and for sellers. The second is the GATE FEE of that day. The whole book is already known at the beginning.\n\nRevathi has a small shed near the market. There is room for only one bale in it, so she can never own two bales at the same time. In the beginning the shed is empty. On each day she can do one thing only: buy one bale, or sell the bale that is in the shed, or do nothing. She always has enough money to buy.\n\nWhen she buys, she pays the PRICE of that day. She pays no GATE FEE then. When she sells, she gets the PRICE of that day, but she must pay the GATE FEE of that same day at the gate. The GATE FEE can be larger than the PRICE. A bale can wait in the shed for any number of days, and waiting costs nothing. A bale that is still in the shed after day N is spoiled by the rain and gives no money.\n\nAt the opening of the season Revathi won a green card. She can show it at the gate on one selling day of her choice, and then she pays no GATE FEE for that sale. The card is taken away when it is used, so it helps one time only. She can also keep it and never use it.\n\nHer PROFIT is all the money she gets minus all the money she pays in the N days. She may buy and sell as many times as the rules allow. Find the largest PROFIT that Revathi can have.",
  "plain": "Each day has a price and a fee. You can buy and sell one bale again and again, but you never have two bales, and you do only one thing on a day. For each sale you pay the fee of the selling day. One sale of your choice can be free of its fee. Find the largest total profit. It is 0 if no trade is good.",
  "note": "Do not first plan the best trades with all fees and then remove the largest fee. The card can make a completely different plan the best one, for example a sale on a day with a very high GATE FEE.",
  "input": "Line 1: N, the number of days.\nNext N lines: two integers each, the PRICE and the GATE FEE of that day, from day 1 to day N.",
  "output": "One integer, the largest PROFIT.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ PRICE ≤ 1000000000, 0 ≤ GATE FEE ≤ 1000000000",
  "explain": "Buy on day 2 for 7 and sell on day 3 for 15. The GATE FEE is 8, but Revathi shows the card. This gives 15 - 7 = 8.\nBuy on day 4 for 8 and sell on day 5 for 13. Now she pays the GATE FEE 2. This gives 13 - 8 - 2 = 3.\nThe PROFIT is 8 + 3 = 11.\nWithout the card her best plan would be to buy on day 2 and sell on day 5, for 13 - 7 - 2 = 4. The card changes the whole plan.",
  "tests": [
   {
    "input": "6\n18 6\n7 1\n15 8\n8 7\n13 2\n5 7",
    "output": "11"
   },
   {
    "input": "4\n9 1\n7 3\n7 0\n2 5",
    "output": "0"
   }
  ],
  "approach": [
   "On every evening only two things matter: is there a bale in the shed, and is the green card still there. This gives 4 situations.",
   "For each situation keep the most money that is possible on this evening. Money can be below 0 after buying.",
   "On a new day, go from the old values: do nothing, buy (an empty shed becomes full), sell and pay the fee, or sell with the card.",
   "Use only the values of the evening before, so that two things never happen on one day.",
   "At the end take the better one of the two situations with an empty shed."
  ],
  "complexity": "O(N) time, O(N) space for reading the input",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    low = -10 ** 18\n    empty_card, full_card = 0, low\n    empty_none, full_none = low, low\n    for i in range(1, 2 * n + 1, 2):\n        price, fee = data[i], data[i + 1]\n        a = max(empty_card, full_card + price - fee)\n        b = max(full_card, empty_card - price)\n        c = max(empty_none, full_none + price - fee, full_card + price)\n        d = max(full_none, empty_none - price)\n        empty_card, full_card, empty_none, full_none = a, b, c, d\n    print(max(empty_card, empty_none))\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long low = -1000000000000000000L;\n        long emptyCard = 0, fullCard = low, emptyNone = low, fullNone = low;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            long price = (long) in.nval;\n            in.nextToken();\n            long fee = (long) in.nval;\n            long a = Math.max(emptyCard, fullCard + price - fee);\n            long b = Math.max(fullCard, emptyCard - price);\n            long c = Math.max(emptyNone, Math.max(fullNone + price - fee, fullCard + price));\n            long d = Math.max(fullNone, emptyNone - price);\n            emptyCard = a;\n            fullCard = b;\n            emptyNone = c;\n            fullNone = d;\n        }\n        System.out.println(Math.max(emptyCard, emptyNone));\n    }\n}"
  }
 },
 {
  "slug": "one-order-for-the-cousin",
  "title": "One order for the cousin",
  "slot": "easy",
  "topic": "Sort by due time, best from the left and the right",
  "reported": {
   "when": "5 September 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8503419/"
  },
  "statement": "Nazir is a tailor in Pollachi and has only one sewing machine. This morning N orders lie on his table. For order number i he knows two numbers: T, the minutes that he needs to sew it, and D, the minute at which the customer comes to take it. All minutes are counted from now, so now is minute 0. The first order can begin at minute 0.\n\nNazir sews one order after another, in any sequence he likes. When he has begun an order he finishes it before he takes the next one, and the thread is always ready. He has no other work today, and the shop stays open until the last order is finished, even if this is deep in the night.\n\nIf an order is finished at minute F and F is larger than D, then its customer has to wait F - D minutes in the shop. If F is equal to D or smaller, this customer does not wait at all, and the WAIT is 0. The ANGER of the day is the largest WAIT among all the orders that Nazir sews himself. He does not add the WAITS, because the customers do not come together, and he only fears the most angry one.\n\nIn the next street lives his cousin, who also has a machine. The cousin can take one order from Nazir, whichever Nazir chooses, but not more than one. This order leaves the table before Nazir begins, and it is always ready in time, so its customer never waits. If the cousin takes the only order, the ANGER is 0. Nazir may also sew everything himself.\n\nFind the smallest possible ANGER of the day.",
  "plain": "One machine must do N jobs, each with a time T and a due time D. The WAIT of a job is how many minutes it is finished after its due time, or 0. You may remove one job, and you choose the sequence of the others. Make the largest WAIT as small as possible and print it.",
  "note": "Do not simply remove the longest order or the order with the largest WAIT. The longest one may be sewn last, where it disturbs nobody. A smaller one near the beginning can help all orders behind it.",
  "input": "Line 1: N, the number of orders.\nNext N lines: two integers T and D each, the sewing time and the minute at which the customer comes.",
  "output": "One integer, the smallest possible ANGER.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ T ≤ 1000000\n1 ≤ D ≤ 100000000000",
  "explain": "Suppose Nazir sews the orders (T, D) in the sequence (3, 2), (6, 6), (5, 10), (9, 15).\nWithout help they are finished at 3, 9, 14 and 23. The WAITS are 1, 3, 4 and 8.\nGive away (6, 6): the others are finished at 3, 8 and 17, and the WAITS are 1, 0 and 2. The ANGER is 2.\nIf he gives away another order, or none, the ANGER is more than 2 in every sequence. So the answer is 2.",
  "tests": [
   {
    "input": "4\n5 10\n3 2\n9 15\n6 6",
    "output": "2"
   },
   {
    "input": "3\n4 9\n2 3\n4 5",
    "output": "0"
   }
  ],
  "approach": [
   "First forget the cousin. The best sequence is by due time, the earliest first. If two neighbours stand the other way round, exchanging them never makes the larger of their WAITS bigger.",
   "This stays true after one order is gone. So sort once and write down F - D for each order.",
   "If order i is given away, the orders before it do not change, and every order after it is finished T(i) minutes earlier.",
   "So the result for i is the largest of three numbers: 0, the largest F - D before i, and the largest F - D after i minus T(i).",
   "Calculate the largest values from the left and from the right in advance. Then every i takes one step, and you keep the smallest result."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    orders = sorted(zip(data[2:2 * n + 1:2], data[1:2 * n + 1:2]))\n    late = []\n    now = 0\n    for d, t in orders:\n        now += t\n        late.append(now - d)\n    low = -10 ** 18\n    after = [low] * (n + 1)          # largest value from i to the end\n    for i in range(n - 1, -1, -1):\n        after[i] = max(after[i + 1], late[i])\n    best = max(0, after[0])\n    before = 0\n    for i in range(n):\n        best = min(best, max(before, after[i + 1] - orders[i][1]))\n        before = max(before, late[i])\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[][] orders = new long[n][2];\n        for (long[] o : orders) {\n            in.nextToken();\n            o[0] = (long) in.nval;\n            in.nextToken();\n            o[1] = (long) in.nval;\n        }\n        Arrays.sort(orders, (x, y) -> Long.compare(x[1], y[1]));\n        long low = Long.MIN_VALUE / 4;\n        long[] late = new long[n], after = new long[n + 1];\n        long now = 0;\n        for (int i = 0; i < n; i++) {\n            now += orders[i][0];\n            late[i] = now - orders[i][1];\n        }\n        after[n] = low;\n        for (int i = n - 1; i >= 0; i--) after[i] = Math.max(after[i + 1], late[i]);\n        long best = Math.max(0, after[0]), before = 0;\n        for (int i = 0; i < n; i++) {\n            best = Math.min(best, Math.max(before, after[i + 1] - orders[i][0]));\n            before = Math.max(before, late[i]);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "numbers-on-the-playground",
  "title": "Numbers on the playground",
  "slot": "easy",
  "topic": "Backward search from all goals",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "On the last school day before the holidays the teacher Sulochana draws a long row of N squares on the playground of a school in Khammam. The squares have the places 1 to N from left to right. Inside every square she writes one whole number with chalk. The chalk is yellow, because the white one was lost.\n\nA child begins the game on one square and looks at the number written there. If the number is X, the child has to jump exactly X places. The child may choose the direction, to the left or to the right, but not the distance. So in a long row, from place 6 with the number 4 only the places 2 and 10 are possible. A jump that would leave the row is not allowed. After the jump the child reads the number of the new square, and the game goes on in the same way.\n\nIf the number is 0, the child rings a small bell and the game is won. If the number is not 0 and both jumps would leave the row, the child is stuck and the game is lost. The number of jumps is not limited, and a child may come to the same square again. A child who begins on a square with the number 0 wins at once.\n\nSulochana calls a place LUCKY if a child who begins there can win, provided that this child chooses all directions in the best way. There can be several squares with the number 0, or none at all. The prize for every winner is a pencil.\n\nThere are more children than squares, so every place will be used as a start. Find the number of LUCKY places.",
  "plain": "You have a row of numbers. From place i you can jump exactly A[i] places to the left or to the right, but you must stay in the row. Count the places from which you can come to a place with the number 0. Such a place is LUCKY. The places with 0 count too.",
  "note": "You always jump exactly the number of the square where you stand, not up to it. So a jump that works in one direction often does not work back. Trying the whole game again for every start is too slow for a long row.",
  "input": "Line 1: N, the number of squares.\nNext N lines: one integer each, the numbers in the squares from place 1 to place N.",
  "output": "One integer, the number of LUCKY places.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ number in a square ≤ 100000",
  "explain": "The numbers are 3, 3, 0, 1, 3, 4, 1, 2, 6. Only place 3 has the number 0.\nPlace 4 jumps 1 to the left and is at place 3. Place 9 jumps 6 to the left and is at place 3.\nPlace 1 jumps 3 to the right to place 4, and from there to place 3.\nPlace 2 can only go to 5, 5 to 2 or 8, 6 to 2, 7 to 6 or 8, and 8 to 6. These five places never come out of their own group.\nThe LUCKY places are 1, 3, 4 and 9, so the answer is 4.",
  "tests": [
   {
    "input": "9\n3\n3\n0\n1\n3\n4\n1\n2\n6",
    "output": "4"
   },
   {
    "input": "5\n1\n0\n4\n0\n3",
    "output": "4"
   }
  ],
  "approach": [
   "Turn the question round. Do not ask where a child can go, ask from which places a square can be reached.",
   "For every place i write i into the lists of i - A[i] and i + A[i], if they are inside the row.",
   "Put all places with the number 0 into a queue. They are LUCKY.",
   "Take a place out of the queue. Every place in its list can jump to it, so it is LUCKY too. If it is new, put it into the queue.",
   "Every place enters the queue at most once. At the end count the LUCKY places."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    a = data[1:n + 1]\n    come = [[] for _ in range(n)]\n    for i in range(n):\n        x = a[i]\n        if x:\n            if i - x >= 0:\n                come[i - x].append(i)\n            if i + x < n:\n                come[i + x].append(i)\n    lucky = [x == 0 for x in a]\n    queue = [i for i in range(n) if a[i] == 0]\n    for place in queue:\n        for i in come[place]:\n            if not lucky[i]:\n                lucky[i] = True\n                queue.append(i)\n    print(len(queue))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int n, used = 1;\n    static int[] head, link, from;\n\n    static void add(int to, int i) {\n        if (to < 0 || to >= n) return;\n        from[used] = i;\n        link[used] = head[to];\n        head[to] = used++;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        n = (int) in.nval;\n        head = new int[n];\n        link = new int[2 * n + 1];\n        from = new int[2 * n + 1];\n        boolean[] lucky = new boolean[n];\n        int[] queue = new int[n];\n        int size = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval;\n            if (x == 0) {\n                lucky[i] = true;\n                queue[size++] = i;\n            } else {\n                add(i - x, i);\n                add(i + x, i);\n            }\n        }\n        for (int q = 0; q < size; q++) {\n            for (int e = head[queue[q]]; e != 0; e = link[e]) {\n                int i = from[e];\n                if (!lucky[i]) {\n                    lucky[i] = true;\n                    queue[size++] = i;\n                }\n            }\n        }\n        System.out.println(size);\n    }\n}"
  }
 },
 {
  "slug": "the-snack-on-the-board",
  "title": "The snack on the board",
  "slot": "easy",
  "topic": "Sliding window with counts and a heap",
  "reported": {
   "when": "Interview, August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A snack shop on the railway platform at Gaya sells more than a hundred kinds of food, and every kind has its own number, called its CODE. When something is sold, the CODE is written into the shop log, one entry below the other. One entry always means one sold piece. In the evening the log has N entries.\n\nAbove the counter hangs an electric board that shows one CODE in big red digits. The owner Arvind wants the board to show what people like at this moment, not what they liked in the morning. So the board looks only at the RECENT entries. These are the last W entries of the log, the newest one included. As long as the log has fewer than W entries, all entries in it are RECENT.\n\nAfter every new entry the board counts how often each CODE stands in the RECENT entries, and then it shows the CODE that stands there most often. If several CODES stand there equally often and no other CODE stands there more often, the board shows the smallest CODE of them. The board stays as it is until the next entry comes.\n\nArvind’s nephew sits on a bench opposite the shop and is bored, because his train is late. After every new entry he reads the CODE on the board and adds it to a sum in his notebook, which was 0 in the morning. He does this also when the board shows the same CODE as before. In the evening he has added exactly N numbers.\n\nFind the sum in the notebook in the evening.",
  "plain": "Numbers come one after another. After each new number look at the last W numbers, or at all of them if there are fewer. Find the number that comes most often there, and the smallest one if several come equally often. Add up these results for all N steps and print the total.",
  "note": "When a new entry comes, an old entry can stop being RECENT. Then the leader can lose its place although nobody bought anything else more often. Counting the whole window again after each entry is too slow.",
  "input": "Line 1: N, the number of entries.\nLine 2: W, the largest number of RECENT entries.\nNext N lines: one integer each, the CODES in the order of the log.",
  "output": "One integer, the sum in the notebook.",
  "constraints": "1 ≤ W ≤ N ≤ 100000\n1 ≤ CODE ≤ 1000000000",
  "explain": "The log is 5, 3, 3, 5, 5, 2, 7 and W is 3.\nAfter entry 1 the board shows 5. After entry 2 the CODES 5 and 3 stand there once each, so it shows the smaller one, 3.\nAfter entries 3 and 4 it shows 3, because the RECENT entries are 5, 3, 3 and then 3, 3, 5.\nAfter entries 5 and 6 it shows 5. After entry 7 the RECENT entries are 5, 2, 7, all once, so it shows 2.\nThe sum is 5 + 3 + 3 + 3 + 5 + 5 + 2 = 26.",
  "tests": [
   {
    "input": "7\n3\n5\n3\n3\n5\n5\n2\n7",
    "output": "26"
   },
   {
    "input": "5\n5\n9\n4\n4\n9\n9",
    "output": "30"
   }
  ],
  "approach": [
   "Keep the count of every CODE in the RECENT entries. A new entry adds 1 to one CODE, and the entry that leaves takes 1 away from another one.",
   "To find the best CODE quickly, use a heap ordered by count, largest first, and then by CODE, smallest first.",
   "Every time a count changes, put a new note (count, CODE) into the heap. Do not look for the old notes, just leave them there.",
   "When you need the best CODE, look at the top note. If its count is not the count of this CODE now, the note is old, so throw it away and look again.",
   "There are at most 2 new notes for each entry, and every note is thrown away at most once."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, w = data[0], data[1]\n    log = data[2:2 + n]\n    count = dict.fromkeys(log, 0)\n    heap = []\n    answer = 0\n    for i in range(n):\n        x = log[i]\n        count[x] += 1\n        heappush(heap, (-count[x], x))\n        if i >= w:\n            y = log[i - w]\n            count[y] -= 1\n            heappush(heap, (-count[y], y))\n        while -heap[0][0] != count[heap[0][1]]:\n            heappop(heap)\n        answer += heap[0][1]\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int w = (int) in.nval;\n        int[] log = new int[n];\n        Map<Integer, Integer> count = new HashMap<>();\n        PriorityQueue<int[]> heap = new PriorityQueue<>(\n            (p, q) -> p[0] != q[0] ? Integer.compare(q[0], p[0]) : Integer.compare(p[1], q[1]));\n        long answer = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval;\n            log[i] = x;\n            heap.add(new int[]{count.merge(x, 1, Integer::sum), x});\n            if (i >= w) {\n                int y = log[i - w], c = count.get(y) - 1;\n                count.put(y, c);\n                heap.add(new int[]{c, y});\n            }\n            while (heap.peek()[0] != count.get(heap.peek()[1])) heap.poll();\n            answer += heap.peek()[1];\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "one-page-torn-out",
  "title": "One page torn out",
  "slot": "easy",
  "topic": "DP over neighbours, one skip",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The students of a school at Latur run a small canteen in the lunch break. Swati writes the account book. Each working day has one page in the book, and on this page there is only one whole number, the RESULT of the day. If the canteen earned money, the RESULT is more than 0. If it lost money, the RESULT is less than 0. It can also be exactly 0. The book has N pages, page 1 to page N, and the pages are in the order of the days.\n\nThe headmaster wants to see a part of the book. Swati must give him a STRETCH. A STRETCH is one page or more pages that follow each other directly in the book, and it can also be the whole book. She can choose freely where the STRETCH begins and where it ends.\n\nBefore she gives the STRETCH away, she is allowed to tear out at most one page of it. The two pages beside the torn page are then neighbours, as if the torn page had never been there. She does not have to tear out a page. At least one page must be left in the STRETCH after this.\n\nThe headmaster likes only progress. The pages that he gets are called RISING if the RESULT of every page is larger than the RESULT of the page just before it. Two neighbouring pages with the same RESULT are not RISING. A single page is always RISING.\n\nThe GLORY of the pages that he gets is the sum of their RESULTS. A torn page does not count for the GLORY. A page with a loss counts too, and makes the GLORY smaller. Swati must hand over RISING pages, even if every day of the year was a loss.\n\nFind the largest GLORY that she can reach.",
  "plain": "You have a list of N numbers, some can be negative. Choose a group of neighbouring numbers and delete at most one number from it. What is left must not be empty, and each number must be larger than the one before it. Find the largest possible sum of the numbers that are left. This sum is the GLORY, and RISING means strictly increasing.",
  "note": "After tearing out a page, the pages on its two sides must also rise. And the answer can be negative, because at least one page must be given.",
  "input": "Line 1: N, the number of pages.\nNext N lines: one integer each, the RESULT of page 1, page 2, up to page N.",
  "output": "One integer, the largest GLORY.",
  "constraints": "1 ≤ N ≤ 100000\n-1000000000 ≤ RESULT ≤ 1000000000",
  "explain": "Take the pages 1 to 4 with the RESULTS 3, 8, 8, 9. They are not RISING, because 8 comes two times.\nTear out page 3. The pages 3, 8, 9 are left. They are RISING, and the GLORY is 3 + 8 + 9 = 20.\nWithout tearing, the best STRETCH is 8, 9 with the GLORY 17.\nAt the end, 2, -6, 14 without the page -6 gives only 2 + 14 = 16.\nThe answer is 20.",
  "tests": [
   {
    "input": "9\n3\n8\n8\n9\n4\n5\n2\n-6\n14",
    "output": "20"
   },
   {
    "input": "5\n-7\n-2\n-2\n-9\n-5",
    "output": "-2"
   }
  ],
  "approach": [
   "For each page, find the best sum of RISING pages that end exactly with this page. Keep two values: no page was torn out yet, and one page was torn out.",
   "Nothing torn out: take the page alone, or join it to the value of the page before, if the RESULT rises.",
   "One torn out, first way: the page before already has a torn page in its sum. Join it if the RESULT rises.",
   "One torn out, second way: the page before is the torn one. Join the page to the value of the page two places before, if the RESULT rises from there.",
   "The answer is the largest of all these values. Start it with the first RESULT and not with 0."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    a = data[1:data[0] + 1]\n    low = -10 ** 18\n    best = a[0]\n    whole, whole_before = a[0], low\n    torn = low\n    for i in range(1, len(a)):\n        v = a[i]\n        new_whole = v\n        new_torn = low\n        if v > a[i - 1]:\n            new_whole = max(v, whole + v)\n            new_torn = torn + v\n        if i >= 2 and v > a[i - 2]:\n            new_torn = max(new_torn, whole_before + v)\n        whole_before, whole, torn = whole, new_whole, new_torn\n        best = max(best, whole, torn)\n    print(best)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n        }\n        long low = -1000000000000000000L;\n        long best = a[0], whole = a[0], wholeBefore = low, torn = low;\n        for (int i = 1; i < n; i++) {\n            long v = a[i], newWhole = v, newTorn = low;\n            if (v > a[i - 1]) {\n                newWhole = Math.max(v, whole + v);\n                newTorn = torn + v;\n            }\n            if (i >= 2 && v > a[i - 2]) newTorn = Math.max(newTorn, wholeBefore + v);\n            wholeBefore = whole;\n            whole = newWhole;\n            torn = newTorn;\n            best = Math.max(best, Math.max(whole, torn));\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "metal-letters-of-the-old-press",
  "title": "Metal letters of the old press",
  "slot": "easy",
  "topic": "Sliding window, count the letters over their limit",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "An old printing press in Kollam still works with small metal letters. To print a text, a worker puts the metal letters side by side into an iron frame, one metal letter for each letter of the text. One metal letter can be used only once in the same frame. After the printing, all metal letters go back into the box, so every new frame can use the full box again.\n\nThe box has 26 parts, one for each letter from a to z. The number of metal letters in a part is called its STOCK. The STOCK can be different for each letter, and it can also be 0, because many metal letters were lost over the years.\n\nGirija, who runs the press, has one long word S of small letters. It is the name of a new kind of thread, and nobody can speak it. She wants to print a STRIP. A STRIP is a piece of S made of letters that follow each other in S without a gap. It has at least one letter, and it can also be the whole word S. The STRIP is printed with one single frame.\n\nBiju has another press on the same road, and he wants to help. Girija can name one letter of the alphabet, and then he gives her as many metal letters of this letter as she needs. He does this for one letter only, not for two. For all other letters she has only the STOCK of her own box. She chooses the letter and the STRIP together, so that both fit well.\n\nA STRIP is POSSIBLE if she can print it in this way. Find the number of letters in the longest POSSIBLE STRIP.",
  "plain": "You have a word S and a limit for each letter from a to z (the STOCK). Find the longest run of neighbouring letters in S in which no letter comes more often than its limit. But for one letter of your choice there is no limit (this is the help from Biju). Print the length of this run.",
  "note": "You do not know the best letter for the help before you look at the pieces. The letter that comes most often in S, or the letter with the smallest STOCK, can be the wrong choice.",
  "input": "Line 1: the word S, only small letters a to z.\nNext 26 lines: one integer each, the STOCK of a, of b, and so on up to z.",
  "output": "One integer, the number of letters in the longest POSSIBLE STRIP.",
  "constraints": "1 ≤ number of letters in S ≤ 100000\n0 ≤ STOCK ≤ 100000",
  "explain": "The word is bbbaaaabdbd. The STOCK is 1 for a, 2 for b, 0 for c and 2 for d.\nIf Biju gives the letter a, the last eight letters aaaabdbd are POSSIBLE. They need 4 a from Biju, 2 b and 2 d.\nOne more letter on the left would be a third b, so this STRIP cannot be longer.\nThe letter b comes most often in the word, but with b from Biju two a are still too many. Then the longest STRIP is abdbd with 5 letters.\nThe answer is 8.",
  "tests": [
   {
    "input": "bbbaaaabdbd\n1\n2\n0\n2\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0",
    "output": "8"
   },
   {
    "input": "rail\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0",
    "output": "1"
   }
  ],
  "approach": [
   "Turn the question around: a STRIP is POSSIBLE exactly when at most one letter comes more often than its STOCK. That letter is the one to take from Biju.",
   "Keep a piece with a left end and a right end. Count each letter inside it, and also count how many different letters are over their STOCK.",
   "Move the right end one step. If the count of the new letter is now STOCK + 1, one more letter is over.",
   "While two letters are over, move the left end one step. If the count of a letter falls back to its STOCK, one letter fewer is over.",
   "After each step the piece is the longest POSSIBLE one for this right end. Remember the largest length."
  ],
  "complexity": "O(L) time, O(1) extra space, where L is the number of letters in S",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    s = data[0]\n    room = {chr(97 + i): int(data[1 + i]) for i in range(26)}\n    # room[c] = how many more of c fit; below 0 means c is over its stock\n    over = 0\n    left = 0\n    best = 0\n    for right, c in enumerate(s):\n        room[c] -= 1\n        if room[c] == -1:\n            over += 1\n            while over > 1:\n                d = s[left]\n                left += 1\n                room[d] += 1\n                if room[d] == 0:\n                    over -= 1\n        if right - left >= best:\n            best = right - left + 1\n    print(best)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        int[] room = new int[26];\n        for (int i = 0; i < 26; i++) room[i] = Integer.parseInt(in.readLine().trim());\n        int over = 0, left = 0, best = 0;\n        for (int right = 0; right < s.length(); right++) {\n            if (--room[s.charAt(right) - 'a'] == -1) over++;\n            while (over > 1) {\n                if (++room[s.charAt(left) - 'a'] == 0) over--;\n                left++;\n            }\n            best = Math.max(best, right - left + 1);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "two-halls-of-the-tool-fair",
  "title": "Two halls of the tool fair",
  "slot": "easy",
  "topic": "Greedy with a proof, prefix sums",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Gokul has a small repair shop, and today he visits the yearly tool fair in Yadgir. The fair has two halls. In hall 1 and hall 2 together there are N tools for sale. For each tool he knows the hall and the price in rupees. There is only one piece of every tool, so he can buy it once or not at all.\n\nHall 1 is open for everybody. At the door of hall 2 stands a man who wants an entrance fee of C rupees. Whoever has paid it can go in and out of hall 2 the whole day and does not pay it again. Nobody has to visit hall 2, and a visitor who does not go there does not pay the fee. A tool from hall 2 can only be bought by somebody who has paid the fee.\n\nAt the main gate every visitor gets K coupons as a gift. One coupon can be used for one tool, from any of the two halls. The visitor then pays only half of the price of this tool. If half of the price is not a whole number, it is rounded down, so a tool for 7 rupees costs 3 with a coupon. Only one coupon can be used for the same tool. The coupons are not good for the entrance fee, and it is allowed to take some of them home.\n\nGokul has B rupees in his pocket for the fee and the tools together, and he can spend all of it. He says that every tool will be useful one day, so he does not care which tools he brings home. He only wants to carry home as many of them as possible. The bus back is free for him.\n\nFind the largest number of tools that Gokul can buy.",
  "plain": "You have B rupees and a list of items of two kinds. Items of kind 2 can be bought only after you pay C once. For at most K items of your choice you pay only half, rounded down. Buy as many items as possible and print how many. Each item can be bought once.",
  "note": "Do not use the coupons on the cheapest tools. A coupon saves the most on the most expensive tool that you really buy. Also look at both plans, with the fee and without it. The fee is paid from the same B rupees.",
  "input": "Line 1: N, the number of tools.\nLine 2: B, the money of Gokul.\nLine 3: C, the entrance fee of hall 2.\nLine 4: K, the number of coupons.\nNext N lines: two integers H and P each, the hall of a tool (1 or 2) and its price.",
  "output": "One integer, the largest number of tools that Gokul can buy.",
  "constraints": "1 ≤ N ≤ 50000, 0 ≤ K ≤ N\n0 ≤ B, C ≤ 1000000000000\n1 ≤ P ≤ 1000000000",
  "explain": "Gokul has 22 rupees, the fee is 6, and there is 1 coupon. Hall 1 has the prices 12, 7, 10 and hall 2 has 4, 5, 4.\nWithout the fee: 7 + 10 = 17 is fine, with a coupon even less. All three cost 7 + 10 + 6 = 23, which is too much. So he gets 2 tools.\nWith the fee 16 rupees are left. He can take the tools for 4, 4, 5 and 7.\nWith the coupon on the 7 they cost 4 + 4 + 5 + 3 = 16, which is just enough.\nFor five tools he would also need the tool for 10. Even with the coupon on it they cost 4 + 4 + 5 + 7 + 5 = 25, which is too much. So the answer is 4.",
  "tests": [
   {
    "input": "6\n22\n6\n1\n1 12\n2 4\n1 7\n2 5\n1 10\n2 4",
    "output": "4"
   },
   {
    "input": "4\n9\n5\n0\n2 1\n2 2\n1 3\n1 6",
    "output": "2"
   }
  ],
  "approach": [
   "There are only two plans: buy in hall 1 with B rupees, or buy in both halls with B - C rupees (only if C is not more than B). Solve both and take the better one.",
   "In one plan suppose he buys X tools. Changing a tool for a cheaper one never costs more, with or without a coupon. So the X cheapest tools are the best choice.",
   "A coupon saves half of the price, rounded up. This is never less for a more expensive tool. So the coupons go to the K most expensive of the X tools.",
   "Sort the prices. The cost for X tools is the full price of the first X - K tools and the half price of the next K tools. Two rows of running sums give it at once.",
   "Try every X from 0 up and keep the largest one that can be paid."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef most(prices, money, k):\n    if money < 0:\n        return 0\n    prices.sort()\n    full = [0]\n    half = [0]\n    for p in prices:\n        full.append(full[-1] + p)\n        half.append(half[-1] + p // 2)\n    best = 0\n    for x in range(1, len(prices) + 1):\n        cut = max(0, x - k)\n        if full[cut] + half[x] - half[cut] <= money:\n            best = x\n    return best\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, b, c, k = data[:4]\n    halls = data[4:4 + 2 * n:2]\n    prices = data[5:4 + 2 * n:2]\n    first = [p for h, p in zip(halls, prices) if h == 1]\n    print(max(most(first, b, k), most(prices, b - c, k)))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static int most(List<Integer> prices, long money, int k) {\n        if (money < 0) return 0;\n        Collections.sort(prices);\n        int n = prices.size(), best = 0;\n        long[] full = new long[n + 1], half = new long[n + 1];\n        for (int i = 0; i < n; i++) {\n            full[i + 1] = full[i] + prices.get(i);\n            half[i + 1] = half[i] + prices.get(i) / 2;\n        }\n        for (int x = 1; x <= n; x++) {\n            int cut = Math.max(0, x - k);\n            if (full[cut] + half[x] - half[cut] <= money) best = x;\n        }\n        return best;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        long b = Long.parseLong(in.readLine().trim());\n        long c = Long.parseLong(in.readLine().trim());\n        int k = Integer.parseInt(in.readLine().trim());\n        List<Integer> first = new ArrayList<>(), all = new ArrayList<>();\n        for (int i = 0; i < n; i++) {\n            StringTokenizer st = new StringTokenizer(in.readLine());\n            int h = Integer.parseInt(st.nextToken()), p = Integer.parseInt(st.nextToken());\n            if (h == 1) first.add(p);\n            all.add(p);\n        }\n        System.out.println(Math.max(most(first, b, k), most(all, b - c, k)));\n    }\n}"
  }
 },
 {
  "slug": "the-forest-pass",
  "title": "The forest pass",
  "slot": "easy",
  "topic": "Shortest path with two states per town",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "Nitin drives a small bus in the hills. There are N towns with the numbers 1 to N, and M roads between them. Each road joins two towns, and the bus can use it in both directions. For each road we know the MINUTES that the bus needs from one end to the other. Between the same two towns there can be more than one road.\n\nSome roads go through the forest. The forest guards have closed them for everybody who has no PASS. All other roads are always open for all. A road is always a forest road from one end to the other, so there is no half forest road, and nobody can turn back in the middle of a road.\n\nA PASS can be made only in a town with a bus depot. There are K depots, all of them in different towns. The clerk of a depot needs some time to fill the form, and this time is called the DELAY of the depot. If Nitin wants a PASS there, he has to wait in this town for the whole DELAY, counted from the moment when he asks for it. If he only drives through the town, he does not lose any time. It is his own choice at every depot. One PASS is enough for all forest roads, and it is good until the end of the trip. It does not matter which depot has made it, and the PASS itself is free.\n\nNitin starts now in town 1. He has no PASS yet. He wants to be in town N as early as possible, and the tea shops on the way do not interest him. He can come through the same town and use the same road more than once.\n\nFind the number of minutes until he arrives in town N. If he can never arrive there, print -1.",
  "plain": "Find the quickest way from town 1 to town N. Roads work in both directions. Some roads (type 1) can only be used after you got a PASS. You get the PASS at any depot town, but it costs the waiting time of that depot (the DELAY). You need it only once. If there is no way, print -1.",
  "note": "It can be right to drive away from town N first, to a depot, and then to come back through the same towns. So a town that was already visited without a PASS must be allowed again with a PASS.",
  "input": "Line 1: N, the number of towns.\nLine 2: M, the number of roads.\nLine 3: K, the number of depots.\nNext M lines: four integers A, B, MINUTES and TYPE. The road joins the towns A and B. TYPE is 1 for a forest road and 0 for any other road.\nNext K lines: two integers each, the town of a depot and its DELAY.",
  "output": "One integer, the smallest number of minutes, or -1.",
  "constraints": "2 ≤ N ≤ 20000, 1 ≤ M ≤ 20000, 1 ≤ K ≤ N\n1 ≤ MINUTES ≤ 1000000, 0 ≤ DELAY ≤ 1000000, A and B are different",
  "explain": "The open way 1, 4, 5 needs 1 + 20 = 21 minutes. The short road from 2 to 5 is a forest road, so a PASS is needed.\nNitin drives from 1 to 2 (4 minutes) and on to the depot in town 3 (2 minutes). There he waits 1 minute for the PASS.\nThen he drives back to town 2 (2 minutes) and takes the forest road to town 5 (3 minutes).\nThis is 4 + 2 + 1 + 2 + 3 = 12 minutes.\nThe forest road from 3 to 5 needs 9 minutes, so that way takes 4 + 2 + 1 + 9 = 16. The answer is 12.",
  "tests": [
   {
    "input": "5\n6\n2\n1 2 4 0\n2 5 3 1\n2 3 2 0\n1 4 1 0\n4 5 20 0\n3 5 9 1\n3 1\n4 11",
    "output": "12"
   },
   {
    "input": "3\n2\n1\n1 2 5 0\n2 3 5 1\n3 0",
    "output": "-1"
   }
  ],
  "approach": [
   "Where the bus is does not tell everything. It also matters if there is already a PASS. So make two copies of every town: without a PASS and with a PASS.",
   "In the first copy only the open roads exist. In the second copy all roads exist.",
   "In a depot town there is one more way: from the first copy to the second copy of the same town. It costs the DELAY.",
   "Now this is a normal quickest way question. Always take the reached copy with the smallest time from a heap and go on from there.",
   "The answer is the smaller time of the two copies of town N."
  ],
  "complexity": "O((N + M) log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k = data[0], data[1], data[2]\n    roads = [[] for _ in range(n + 1)]\n    pos = 3\n    for _ in range(m):\n        a, b, t, forest = data[pos:pos + 4]\n        pos += 4\n        roads[a].append((b, t, forest))\n        roads[b].append((a, t, forest))\n    delay = {}\n    for _ in range(k):\n        delay[data[pos]] = data[pos + 1]\n        pos += 2\n    far = 10 ** 18\n    # state = 2 * town + (1 if the pass is there)\n    best = [far] * (2 * n + 2)\n    best[2] = 0\n    heap = [(0, 2)]\n    answer = -1\n    while heap:\n        d, state = heappop(heap)\n        if d > best[state]:\n            continue\n        town, has = state >> 1, state & 1\n        if town == n:\n            answer = d\n            break\n        if not has and town in delay:\n            e = d + delay[town]\n            if e < best[state + 1]:\n                best[state + 1] = e\n                heappush(heap, (e, state + 1))\n        for b, t, forest in roads[town]:\n            if forest and not has:\n                continue\n            e = d + t\n            to = 2 * b + has\n            if e < best[to]:\n                best[to] = e\n                heappush(heap, (e, to))\n    print(answer)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), k = next();\n        List<List<int[]>> roads = new ArrayList<>();\n        for (int i = 0; i <= n; i++) roads.add(new ArrayList<>());\n        for (int i = 0; i < m; i++) {\n            int a = next(), b = next(), t = next(), forest = next();\n            roads.get(a).add(new int[]{b, t, forest});\n            roads.get(b).add(new int[]{a, t, forest});\n        }\n        int[] delay = new int[n + 1];\n        Arrays.fill(delay, -1);\n        for (int i = 0; i < k; i++) {\n            int town = next();\n            delay[town] = next();\n        }\n        long[] best = new long[2 * n + 2];\n        Arrays.fill(best, Long.MAX_VALUE);\n        best[2] = 0;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{0, 2});\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            long d = top[0];\n            int state = (int) top[1];\n            if (d > best[state]) continue;\n            int town = state / 2, has = state % 2;\n            if (has == 0 && delay[town] >= 0 && d + delay[town] < best[state + 1]) {\n                best[state + 1] = d + delay[town];\n                heap.add(new long[]{best[state + 1], state + 1});\n            }\n            for (int[] r : roads.get(town)) {\n                if (r[2] == 1 && has == 0) continue;\n                int to = 2 * r[0] + has;\n                if (d + r[1] < best[to]) {\n                    best[to] = d + r[1];\n                    heap.add(new long[]{best[to], to});\n                }\n            }\n        }\n        long answer = Math.min(best[2 * n], best[2 * n + 1]);\n        System.out.println(answer == Long.MAX_VALUE ? -1 : answer);\n    }\n}"
  }
 },
 {
  "slug": "the-gap-in-the-metal-line",
  "title": "The gap in the metal line",
  "slot": "easy",
  "topic": "Knapsack with limited copies",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Sharad works in an old printing press at Amravati. He puts small metal letters side by side in a frame, line by line. When the words of a line are finished, there is nearly always a GAP at the end. Today the GAP is T points wide. A point is the small unit that printers use.\n\nThe GAP must be filled with thin metal strips, or the letters will move while the machine is running. The strips lie in a wooden case. There are M kinds of strips. All strips of one kind have the same THICKNESS, and two different kinds never have the same THICKNESS. For every kind Sharad knows how many strips of it are in the case this morning. He puts the strips into the GAP one beside the other. A strip cannot be cut, and it cannot be turned or pressed to make it thinner.\n\nA set of strips is called TIGHT if the THICKNESS of all its strips together is exactly T points. If they are thinner than the GAP, the line shakes. If they are thicker, they do not go in.\n\nThe owner has one more rule. Every evening he opens the case and wants to see all M kinds in it. So at least one strip of every kind has to stay in the case, also of a kind that Sharad would like to use. The strips that go into the GAP do not come back before the evening.\n\nEach strip makes one more place where the line can open, so Sharad wants a TIGHT set with as few strips as possible. Find the number of strips in this set. If the rules do not allow any TIGHT set, the answer is -1.",
  "plain": "You must make the sum T with metal strips. For each kind you know the thickness and how many strips there are. You may use at most (count - 1) strips of each kind, because one must stay in the case. Find the smallest number of strips that gives exactly T, or -1. A TIGHT set is a set with the exact sum.",
  "note": "Taking the thickest strips first goes wrong: it can use too many strips, or it can miss the exact sum. And a kind with only one strip in the case cannot be used at all.",
  "input": "Line 1: T, the width of the GAP in points.\nLine 2: M, the number of kinds.\nNext M lines: two integers each, the THICKNESS of a kind and the number of its strips in the case.",
  "output": "One integer, the smallest number of strips in a TIGHT set, or -1.",
  "constraints": "1 ≤ T ≤ 10000, 1 ≤ M ≤ 50\n1 ≤ THICKNESS ≤ 10000, 1 ≤ number of strips of a kind ≤ 10000",
  "explain": "One strip of each kind stays in the case. Sharad can use no strip of 13, two strips of 5, three strips of 2 and two strips of 6.\nAll these strips together are 10 + 6 + 12 = 28 points thick. This is 5 points too much for the GAP of 23.\nThe only way to take away exactly 5 points is to leave out one strip of 5.\nSo the only TIGHT set is 5 + 2 + 2 + 2 + 6 + 6 = 23, and it has 6 strips.",
  "tests": [
   {
    "input": "23\n4\n13 1\n5 3\n2 4\n6 3",
    "output": "6"
   },
   {
    "input": "11\n3\n4 3\n6 2\n2 1",
    "output": "-1"
   }
  ],
  "approach": [
   "Make a table: for each width from 0 to T, the fewest strips that give exactly this width. In the beginning only width 0 is possible, with 0 strips.",
   "Take away one strip of each kind, because it must stay. Then add the kinds to the table one after another.",
   "Adding the strips of a kind one by one is too slow when there are thousands. Tie them into bundles of 1, 2, 4, 8 and so on, and put the rest into a last bundle.",
   "With these bundles you can take any number of strips of the kind, and there are only about 13 bundles per kind.",
   "Each bundle is used or not used: go through the widths from T down, and see if the bundle makes the number of strips smaller."
  ],
  "complexity": "O(M · T · log T) time, O(T) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    t, m = data[0], data[1]\n    big = 10 ** 9\n    best = [0] + [big] * t\n    for i in range(m):\n        thick, count = data[2 + 2 * i], data[3 + 2 * i]\n        left = min(count - 1, t // thick)\n        size = 1\n        while left > 0:\n            take = min(size, left)\n            left -= take\n            size *= 2\n            width = take * thick\n            moved = [x + take for x in best[:t + 1 - width]]\n            best[width:] = [x if x < y else y for x, y in zip(best[width:], moved)]\n    print(best[t] if best[t] < big else -1)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int t = in.nextInt(), m = in.nextInt();\n        int big = 1000000000;\n        int[] best = new int[t + 1];\n        Arrays.fill(best, big);\n        best[0] = 0;\n        for (int i = 0; i < m; i++) {\n            int thick = in.nextInt(), count = in.nextInt();\n            int left = Math.min(count - 1, t / thick);\n            for (int size = 1; left > 0; size *= 2) {\n                int take = Math.min(size, left);\n                left -= take;\n                int width = take * thick;\n                for (int w = t; w >= width; w--)\n                    if (best[w - width] + take < best[w]) best[w] = best[w - width] + take;\n            }\n        }\n        System.out.println(best[t] < big ? best[t] : -1);\n    }\n}"
  }
 },
 {
  "slug": "side-by-side-at-the-depot",
  "title": "Side by side at the depot",
  "slot": "easy",
  "topic": "Weighted median of shifted places",
  "reported": {
   "when": "9 May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the waiting hall of the bus depot at Karur there is one long row of N iron seats. The seats have the numbers 1 to N from the door to the wall, and one seat has room for one person only. Some seats are taken by the players of a kabaddi team, and all other seats are empty. Nobody else is in the hall.\n\nEvery player has at least one bag with him, and he does not let anybody else touch his bags. A player can change only to the seat directly beside him, on the left or on the right, and only if that seat is empty at this moment. He takes all his bags along. One such change is called a SHIFT. The players move one after the other, never two at the same time, and nobody leaves the row.\n\nThe TOIL of a SHIFT is the number of bags of the player who makes it. The same player can make many SHIFTS, and then the TOIL is counted every time. The bags are of different colours, but all of them are equally heavy.\n\nThe team manager Muthu wants to take a photo. He calls the row CLOSED if there is no empty seat between any two players. It does not matter in which part of the hall the players sit then, and empty seats before the first player and after the last player are fine.\n\nMuthu tells the players which SHIFTS to make until the row is CLOSED. Maybe no SHIFT is needed at all. Find the smallest possible sum of the TOIL of all SHIFTS.",
  "plain": "There is a row of seats, and some have a person with some bags. In one SHIFT a person goes to the empty seat beside him, and this costs as much as the number of his bags (this is the TOIL). At the end all people must sit next to each other without a gap, anywhere in the row (this is CLOSED). Print the smallest total cost.",
  "note": "Do not count only the number of SHIFTS. A player with many bags should move little, even if then more players have to move. The group does not have to sit in the middle of the hall.",
  "input": "Line 1: N, the number of seats.\nNext N lines: one integer each, for seat 1 to seat N. 0 means that the seat is empty. Any other number is the number of bags of the player on this seat.",
  "output": "One integer, the smallest possible sum of TOIL.",
  "constraints": "1 ≤ N ≤ 100000, there is at least one player\n0 ≤ each number ≤ 1000",
  "explain": "The players sit on seats 1, 4, 6 and 7 and have 5, 1, 2 and 1 bags.\nLet the player on seat 1 stay. The group then takes seats 1 to 4.\nThe others go from 4 to 2, from 6 to 3 and from 7 to 4. The TOIL is 2 x 1 + 3 x 2 + 3 x 1 = 11.\nWith seats 3 to 6 there are only 4 SHIFTS, but the first player carries 5 bags two times: 10 + 0 + 2 + 1 = 13.\nThe smallest sum is 11.",
  "tests": [
   {
    "input": "8\n5\n0\n0\n1\n0\n2\n1\n0",
    "output": "11"
   },
   {
    "input": "6\n0\n1\n0\n0\n1\n1",
    "output": "2"
   }
  ],
  "approach": [
   "Nobody can pass another player, so the order of the players never changes.",
   "If the group starts at seat S, then player number 0 goes to S, player number 1 to S + 1, player number i to S + i.",
   "So for each player write down the number (his seat - i). The player has to move as many seats as the distance between this number and S.",
   "Now we need one S with the smallest sum of bags x distance. If more bags are on the right of S than on the left, moving S to the right is cheaper. So the best S is where the bags on both sides are balanced: the first number at which half of all bags is reached.",
   "The numbers are already sorted, so go through them once, find S, and add up the cost."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    place = []\n    bags = []\n    for seat in range(1, n + 1):\n        if data[seat]:\n            place.append(seat - len(place))\n            bags.append(data[seat])\n    total = sum(bags)\n    have = 0\n    start = 0\n    for p, b in zip(place, bags):\n        have += b\n        if 2 * have >= total:\n            start = p\n            break\n    print(sum(abs(p - start) * b for p, b in zip(place, bags)))\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] place = new int[n], bags = new int[n];\n        int m = 0;\n        long total = 0;\n        for (int seat = 1; seat <= n; seat++) {\n            in.nextToken();\n            int b = (int) in.nval;\n            if (b > 0) {\n                place[m] = seat - m;\n                bags[m] = b;\n                m++;\n                total += b;\n            }\n        }\n        long have = 0;\n        int start = 0;\n        for (int i = 0; i < m; i++) {\n            have += bags[i];\n            if (2 * have >= total) {\n                start = place[i];\n                break;\n            }\n        }\n        long sum = 0;\n        for (int i = 0; i < m; i++) sum += (long) Math.abs(place[i] - start) * bags[i];\n        System.out.println(sum);\n    }\n}"
  }
 },
 {
  "slug": "the-board-with-two-keys",
  "title": "The board with two keys",
  "slot": "easy",
  "topic": "Shortest path over numbers (BFS)",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "In the booking hall of the railway station at Etawah an electric board shows the number of the token whose turn it is. After a storm only two of its keys still work, a round one and a square one. Now the board shows 0, and Madhavi must bring it to the number T before the counter opens.\n\nThe round key halves the number on the board. If the half is not a whole number, the board drops the part after the point, so 9 becomes 4 and 1 becomes 0. If the board shows 0, it stays 0.\n\nThe square key makes the number larger, but not always by the same amount. Inside the board every number is written the way a computer does it, with the digits 1 and 0 only. The LIGHT of a number says how many times the digit 1 comes there. For example 6 is written as 110, so its LIGHT is 2, and the LIGHT of 0 is 0. The square key adds the LIGHT of the number that is on the board now, and then 1 more. So 6 becomes 9.\n\nThere are two dangers. The board burns if it shows a number larger than H. The number H itself is still allowed. The board also burns if it shows one of the M DARK numbers. Madhavi has a list of the DARK numbers. 0 is never in this list, but T can be in it. A key press that would burn the board is never allowed.\n\nShe can press the two keys in any order and as many times as she wants. If T is 0, no key press is needed. Find the smallest number of times that she must press a key until the board shows T. If T cannot be reached without burning the board, the answer is -1.",
  "plain": "You start with the number 0. In one step you can halve the number (rounded down), or add (number of 1s in its binary form) + 1. You may never go above H, and you may never stand on a DARK number. Find the fewest steps to reach exactly T, or -1. The LIGHT of a number is the number of 1s in its binary form.",
  "note": "It is not always possible to come to T by only going up. Often you must go above T first and then halve, so do not stop at numbers larger than T.",
  "input": "Line 1: T, the number that the board must show.\nLine 2: H, the largest number that is allowed.\nLine 3: M, how many DARK numbers there are.\nNext M lines: one integer each, a DARK number. No number comes two times.",
  "output": "One integer, the smallest number of key presses, or -1.",
  "constraints": "0 ≤ T ≤ H ≤ 200000, 0 ≤ M ≤ 1000\n1 ≤ DARK number ≤ 200000",
  "explain": "The number 11 can come from 7 with the square key, because 7 is 111 and 7 + 3 + 1 = 11. No other number gives 11 with the square key, but 7 is a DARK number.\nSo 11 must come from 22 or 23 with the round key.\nMadhavi presses the square key eight times: 0, 1, 3, 6, 9, 12, 15, 20, 23.\nThen she presses the round key once, and 23 becomes 11.\nThese are 8 + 1 = 9 presses, and there is no shorter way.",
  "tests": [
   {
    "input": "11\n33\n2\n7\n26",
    "output": "9"
   },
   {
    "input": "5\n9\n0",
    "output": "-1"
   }
  ],
  "approach": [
   "Think of every number from 0 to H as a place. From each place there are at most two steps, one for each key.",
   "Start at 0 with 0 presses. First visit all numbers that need 1 press, then all numbers that need 2 presses, and so on.",
   "A number that was visited before is never visited again, because the first visit already had the fewest presses.",
   "Never go to a number above H or to a DARK number. A simple way is to mark the DARK numbers as visited before you begin.",
   "When T is visited, its number of presses is the answer. If no new number can be visited and T was not found, the answer is -1."
  ],
  "complexity": "O(H) time, O(H) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    t, h = int(data[0]), int(data[1])\n    presses = [-1] * (h + 1)\n    dark = {int(x) for x in data[3:]}\n    presses[0] = 0\n    line = [0]\n    for x in line:\n        if x == t:\n            break\n        for y in (x // 2, x + bin(x).count('1') + 1):\n            if y <= h and presses[y] < 0 and y not in dark:\n                presses[y] = presses[x] + 1\n                line.append(y)\n    print(presses[t])\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int t = in.nextInt(), h = in.nextInt(), m = in.nextInt();\n        boolean[] dark = new boolean[200001];\n        for (int i = 0; i < m; i++) dark[in.nextInt()] = true;\n        int[] presses = new int[h + 1], line = new int[h + 1];\n        Arrays.fill(presses, -1);\n        presses[0] = 0;\n        int size = 1;\n        for (int i = 0; i < size; i++) {\n            int x = line[i];\n            int[] next = {x / 2, x + Integer.bitCount(x) + 1};\n            for (int y : next) {\n                if (y <= h && !dark[y] && presses[y] < 0) {\n                    presses[y] = presses[x] + 1;\n                    line[size++] = y;\n                }\n            }\n        }\n        System.out.println(presses[t]);\n    }\n}"
  }
 },
 {
  "slug": "the-ice-cart",
  "title": "The ice cart",
  "slot": "easy",
  "topic": "DP with a sliding window minimum",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A long market road in Chiplun has N corners, numbered from 1 to N in the order in which they stand on the road. Early in the morning Snehal waits at corner 1 with a heavy cart full of ice blocks. She must bring the cart to corner N, and she only ever pushes it forward, to corners with larger numbers.\n\nThe cart is hard to start. Each time it starts to roll, two porters must push it, and together they get F rupees for this one start. The cart then rolls over some corners without stopping and stands still at a later corner. This is called a ROLL. The LENGTH of a ROLL is the number of the corner where it ends minus the number of the corner where it began. After D corners the porters are too tired, so the LENGTH of a ROLL is never more than D. The porters rest at every stop, and then they are as strong as before.\n\nEvery corner has a number B in the book of the market office. When a ROLL ends at a corner, Snehal pays the B of that corner. At some corners B is negative. There a fish seller waits for ice, and Snehal does not pay but gets money. If B is -4, she gets 4 rupees. The corners that the cart only passes cost nothing and give nothing. She does not end a ROLL at corner 1, so the B of corner 1 is in the book but it is never used. Corner N is the end of a ROLL like every other stop.\n\nThe BILL of the morning is all the money that Snehal pays, for the starts and for the corners, minus all the money that she gets. The BILL can be less than 0. She may choose her stops freely.\n\nFind the smallest possible BILL.",
  "plain": "Go from place 1 to place N with jumps to the right of length 1 to D. Every jump costs F, and landing on a place costs its number B, which can be negative. Find the least total cost. A ROLL is one jump, and the BILL is the total cost. The B of place 1 is never paid.",
  "note": "It is wrong to always go to the cheapest corner in reach. A slightly more expensive stop can bring you near a much better one. Also do not forget F for every ROLL, and do not add the B of corner 1.",
  "input": "Line 1: N, the number of corners.\nLine 2: D, the largest LENGTH of a ROLL.\nLine 3: F, the money for one start.\nNext N lines: one integer each, the number B of corner 1, of corner 2, up to corner N.",
  "output": "One integer, the smallest possible BILL.",
  "constraints": "2 ≤ N ≤ 100000, 1 ≤ D ≤ N\n0 ≤ F ≤ 1000000, -1000000 ≤ B ≤ 1000000",
  "explain": "There are 8 corners, D = 3 and F = 2. The numbers B are 9, 5, 1, 2, 9, 8, -4, 3.\nRoll from 1 to 4: 2 + 2 = 4. Roll from 4 to 7: 2 - 4 = -2. Roll from 7 to 8: 2 + 3 = 5.\nThe BILL is 4 - 2 + 5 = 7.\nCorner 3 is cheaper than corner 4, but from corner 3 the cart cannot reach corner 7 in one ROLL.\nNo other choice of stops is below 7, so the answer is 7.",
  "tests": [
   {
    "input": "8\n3\n2\n9\n5\n1\n2\n9\n8\n-4\n3",
    "output": "7"
   },
   {
    "input": "5\n2\n1\n4\n-3\n6\n-2\n0",
    "output": "-2"
   }
  ],
  "approach": [
   "Let best(j) be the smallest BILL when the cart stands at corner j. Then best(1) = 0.",
   "The last ROLL to j began at one of the D corners before it. So best(j) = F + B(j) + the smallest best(i) for i from j - D to j - 1.",
   "Looking at D corners for every j is too slow. Keep a list of corners that can still be the smallest one.",
   "Before you add a new corner at the end, throw away from the end all corners whose value is not smaller. They are older and not better, so they are never needed again.",
   "Remove the first corner when it is more than D behind. Then the first corner of the list is always the smallest."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, d, f = data[0], data[1], data[2]\n    b = data[3:3 + n]\n    best = [0] * n\n    line = deque([0])\n    for j in range(1, n):\n        if line[0] < j - d:\n            line.popleft()\n        now = best[line[0]] + f + b[j]\n        best[j] = now\n        while line and best[line[-1]] >= now:\n            line.pop()\n        line.append(j)\n    print(best[n - 1])\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int d = (int) in.nval;\n        in.nextToken();\n        long f = (long) in.nval;\n        in.nextToken();\n        long[] best = new long[n];\n        int[] line = new int[n];\n        int first = 0, last = 1;\n        for (int j = 1; j < n; j++) {\n            in.nextToken();\n            long b = (long) in.nval;\n            if (line[first] < j - d) first++;\n            best[j] = best[line[first]] + f + b;\n            while (last > first && best[line[last - 1]] >= best[j]) last--;\n            line[last++] = j;\n        }\n        System.out.println(best[n - 1]);\n    }\n}"
  }
 },
 {
  "slug": "plots-of-the-weekly-market",
  "title": "Plots of the weekly market",
  "slot": "easy",
  "topic": "Two groups, sorting and a heap",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Every Thursday there is a big market on the dry river ground at Parbhani. This week N traders have asked for a place, and the ground is divided into M plots. All plots have the same depth, so only their length in metres matters. A plot can be given to at most one trader, and a trader can get at most one plot. A plot is never cut and two plots are never joined.\n\nTrader number i needs a table that is exactly A metres long, and he offers a rent of V rupees. He sets the table at the left end of his plot. If the plot is longer than the table, the rest of the length has to be closed with cloth walls, so that no cow walks in. The market office has as many cloth walls as anybody could need, but each of them is exactly 2 metres long. They cannot be cut or folded, they stand one beside the other, and nothing may stick out of the plot or stay open. If the table has the same length as the plot, no wall is needed.\n\nA trader is HAPPY if he gets a plot in which his table fits and the rest can be closed in this way. A HAPPY trader pays his rent V, no matter how long his plot is. A trader who gets no plot, or a plot that is not good for him, pays nothing.\n\nJyoti from the market office gives out the plots. Some traders will go home angry, and some plots can stay empty. She does not care how many traders are HAPPY. She wants the sum of all rents that are paid to be as large as possible.\n\nFind this largest sum.",
  "plain": "Give plots to traders, at most one each. A plot of length P is good for a trader with a table of length A if P is at least A and P - A is an even number. Each trader who gets a good plot pays V. Find the largest total payment.",
  "note": "The walls are 2 metres long, so the rest must be 0, 2, 4 and so on. A plot that is 3 metres too long is as useless as a plot that is too short. Also, do not give a long plot to a trader who could take a short one.",
  "input": "Line 1: N, the number of traders.\nLine 2: M, the number of plots.\nNext N lines: two integers A and V each, the length of the table and the rent of a trader.\nNext M lines: one integer each, the length of a plot.",
  "output": "One integer, the largest possible sum of rents.",
  "constraints": "1 ≤ N, M ≤ 50000\n1 ≤ A, V, length of a plot ≤ 1000000000",
  "explain": "The tables are 4, 6, 3, 5, 4 with the rents 50, 40, 70, 60, 30. The plots are 8, 4 and 5.\nPlot 8 cannot be used for table 3 or table 5, because 5 or 3 metres would stay open, and walls of 2 metres cannot close that. Plot 4 cannot be used for table 3, because 1 metre would stay open.\nPlot 4 goes to the trader with table 4 and rent 50. Plot 8 goes to table 6 with rent 40 and 1 wall. This gives 90.\nPlot 5 is good for table 3 (rent 70, 1 wall) and for table 5 (rent 60). Take 70.\nThe sum is 90 + 70 = 160.",
  "tests": [
   {
    "input": "5\n3\n4 50\n6 40\n3 70\n5 60\n4 30\n8\n4\n5",
    "output": "160"
   },
   {
    "input": "2\n3\n7 100\n2 5\n6\n10\n5",
    "output": "5"
   }
  ],
  "approach": [
   "The rest is even only if table and plot are both even or both odd. So solve the even ones and the odd ones separately and add the two results.",
   "In one group sort the traders by the length of the table and the plots by their length. Go through the plots from the shortest to the longest.",
   "For each plot put all traders whose table fits into a heap that gives the largest rent first. Then give the plot to the trader on top of the heap.",
   "This is safe. Everybody who fits into this plot also fits into all later plots of the group. So if the best rent were served later by another plot, the two traders could simply exchange their plots."
  ],
  "complexity": "O((N + M) log (N + M)) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    end = 2 + 2 * n\n    traders = sorted(zip(data[2:end:2], data[3:end:2]))\n    plots = sorted(data[end:end + m])\n    answer = 0\n    for odd in (0, 1):\n        people = [t for t in traders if t[0] % 2 == odd]\n        heap = []\n        i = 0\n        for p in plots:\n            if p % 2 != odd:\n                continue\n            while i < len(people) and people[i][0] <= p:\n                heappush(heap, -people[i][1])\n                i += 1\n            if heap:\n                answer -= heappop(heap)\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        int[][] traders = new int[n][2];\n        for (int[] t : traders) {\n            t[0] = next();\n            t[1] = next();\n        }\n        Integer[] plots = new Integer[m];\n        for (int i = 0; i < m; i++) plots[i] = next();\n        Arrays.sort(traders, (x, y) -> Integer.compare(x[0], y[0]));\n        Arrays.sort(plots);\n        long answer = 0;\n        for (int odd = 0; odd < 2; odd++) {\n            PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());\n            int i = 0;\n            for (int p : plots) {\n                if (p % 2 != odd) continue;\n                while (i < n && traders[i][0] <= p) {\n                    if (traders[i][0] % 2 == odd) heap.add(traders[i][1]);\n                    i++;\n                }\n                if (!heap.isEmpty()) answer += heap.poll();\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "two-gears-in-the-mud",
  "title": "Two gears in the mud",
  "slot": "easy",
  "topic": "Shortest path with two layers of a grid",
  "reported": {
   "when": "May 2026, HackWithInfy",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "After three days of rain the big field of a farm near Chalisgaon is full of mud. The field is divided into squares, with R rows and C columns. A tractor stands in the first square of the first row. It is needed in the last square of the last row, where a pump must be pulled out.\n\nThe tractor can go from a square to the square directly above, below, on the left or on the right. It cannot go to a square across a corner, and it cannot leave the field. The driver Prakash may come through the same square more than once.\n\nThe tractor has two gears, LOW and HIGH. In some squares the LOW gear burns less diesel, and in others the HIGH gear. The farmer has made two tables for the field. The first table says how many litres the tractor burns when it comes into a square in the LOW gear. The second table says the same for the HIGH gear. The diesel is burned each time when a square is entered.\n\nAt the beginning the tractor stands in the first square in the LOW gear. It is already there, so it has not entered this square, and nothing is burned for it at the start. Prakash can change the gear only while the tractor stands in a square. Every change of the gear, from LOW to HIGH or from HIGH to LOW, burns S litres. A change of the gear does not move the tractor, so no square is entered by it. He can do it in any square and as many times as he likes. At the end it does not matter in which gear the tractor is.\n\nDiesel is expensive this year, but time is not a problem. Find the smallest number of litres that the tractor burns until it stands in the last square of the last row.",
  "plain": "You have two tables of the same size, one for each gear. Go from the top left square to the bottom right square, up, down, left or right. Each time you enter a square you pay its number from the table of your present gear. You start in LOW, and the start square is free at the beginning. Changing the gear in a square costs S. Print the smallest total.",
  "note": "Moving only right and down is not enough, because a way around deep mud can go up or left. And do not pay the number of the square again when only the gear is changed.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: S, the litres for one change of the gear.\nNext R lines: C integers each, the table for the LOW gear.\nNext R lines: C integers each, the table for the HIGH gear.",
  "output": "One integer, the smallest number of litres.",
  "constraints": "1 ≤ R, C ≤ 100\n0 ≤ S ≤ 1000000\n1 ≤ each number in the tables ≤ 1000000",
  "explain": "In the LOW gear the tractor goes down two times (1 + 2), right two times (1 + 1) and up two times (1 + 1). It stands in row 1, column 3 now, and 7 litres are burned.\nHere Prakash changes to the HIGH gear for 4 litres. That makes 11.\nIn the HIGH gear it goes right two times (1 + 2) and down two times (1 + 2). The total is 11 + 6 = 17.\nGoing along the last row looks shorter: 1 + 2 + 1 + 1 in LOW, the change for 4, and then 9 + 2 in HIGH. But this is 20.\nThe answer is 17.",
  "tests": [
   {
    "input": "3\n5\n4\n5 9 1 8 8\n1 9 1 9 8\n2 1 1 9 8\n7 9 6 1 2\n6 9 5 9 1\n7 8 8 9 2",
    "output": "17"
   },
   {
    "input": "1\n3\n10\n1 6 6\n1 2 2",
    "output": "12"
   }
  ],
  "approach": [
   "The square alone does not tell everything. The gear matters too, because the next square costs something else in the other gear. So think of 2 x R x C situations: a square together with a gear.",
   "From one situation there are at most 5 ways: four moves in the same gear, which cost the number of the new square, and one change of the gear, which costs S.",
   "All costs are at least 0, so always go on from the reached situation with the smallest total. A heap finds it quickly.",
   "When a cheaper total for a situation is found, store it and put it into the heap.",
   "The answer is the smaller total of the two situations in the last square."
  ],
  "complexity": "O(R · C · log(R · C)) time, O(R · C) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols, s = data[0], data[1], data[2]\n    size = rows * cols\n    cost = data[3:3 + 2 * size]\n    # situation = gear * size + row * cols + column\n    best = [10 ** 18] * (2 * size)\n    best[0] = 0\n    heap = [(0, 0)]\n    while heap:\n        d, x = heappop(heap)\n        if d > best[x]:\n            continue\n        cell = x % size\n        if cell == size - 1:\n            print(d)\n            return\n        col = cell % cols\n        other = x + size if x < size else x - size\n        if d + s < best[other]:\n            best[other] = d + s\n            heappush(heap, (d + s, other))\n        ways = []\n        if col > 0:\n            ways.append(x - 1)\n        if col < cols - 1:\n            ways.append(x + 1)\n        if cell >= cols:\n            ways.append(x - cols)\n        if cell < size - cols:\n            ways.append(x + cols)\n        for y in ways:\n            e = d + cost[y]\n            if e < best[y]:\n                best[y] = e\n                heappush(heap, (e, y))\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int rows = next(), cols = next(), s = next();\n        int size = rows * cols;\n        int[] cost = new int[2 * size];\n        for (int i = 0; i < 2 * size; i++) cost[i] = next();\n        long[] best = new long[2 * size];\n        Arrays.fill(best, Long.MAX_VALUE);\n        best[0] = 0;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{0, 0});\n        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            long d = top[0];\n            int x = (int) top[1];\n            if (d > best[x]) continue;\n            int gear = x / size, r = x % size / cols, c = x % size % cols;\n            int other = (1 - gear) * size + r * cols + c;\n            if (d + s < best[other]) {\n                best[other] = d + s;\n                heap.add(new long[]{d + s, other});\n            }\n            for (int k = 0; k < 4; k++) {\n                int a = r + dr[k], b = c + dc[k];\n                if (a < 0 || b < 0 || a >= rows || b >= cols) continue;\n                int y = gear * size + a * cols + b;\n                if (d + cost[y] < best[y]) {\n                    best[y] = d + cost[y];\n                    heap.add(new long[]{best[y], y});\n                }\n            }\n        }\n        System.out.println(Math.min(best[size - 1], best[2 * size - 1]));\n    }\n}"
  }
 },
 {
  "slug": "the-same-word-on-both-boards",
  "title": "The same word on both boards",
  "slot": "easy",
  "topic": "Longest common subsequence with a counter",
  "reported": {
   "when": "2 August 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8436797/"
  },
  "statement": "Two old boards hang at the gate of the bus depot in Tenali, one on the left side and one on the right side. On each board there is one long line of small English letters without spaces.\n\nThe depot manager wants both boards to show the same word. So the painter Dinesh comes with a pot of white paint. He can cover any letters that he wants, on the left board, on the right board or on both. A covered letter cannot be seen any more. He cannot add a letter, he cannot change a letter into another one, and he cannot move a letter to a different place.\n\nThe word on a board is made of all its letters that can still be seen, read from the left to the right. Empty white places between the letters are not important for the reading. The two words must have the same letters in the same order, but the letters do not have to be at the same places on the boards.\n\nThe drivers will shout the new word all day long, and a word without a, e, i, o or u is hard to shout. These five letters are called OPEN letters. The manager calls the new word LOUD if it has at least K OPEN letters. If the same OPEN letter comes several times in the word, it is counted each time. If K is 0, every word is LOUD, and even the empty word is allowed. The empty word has 0 letters.\n\nEach letter that stays saves some paint, so Dinesh wants the LOUD word to be as long as possible. Find the number of letters in the longest LOUD word that can be shown on both boards. If no LOUD word is possible, the answer is -1.",
  "plain": "You have two lines of letters. Delete letters from both, so that the same word is left in both. This word must have at least K vowels (a, e, i, o, u). Find the largest possible length of the word, or -1 if you cannot reach K vowels. OPEN letters are the vowels, LOUD means at least K of them.",
  "note": "The longest common word can have too few vowels. Then a shorter word with more vowels is the right one, so it is not enough to find the longest word and count its vowels.",
  "input": "Line 1: K, the smallest number of OPEN letters.\nLine 2: the line of letters on the left board.\nLine 3: the line of letters on the right board.",
  "output": "One integer, the number of letters in the longest LOUD word, or -1.",
  "constraints": "1 ≤ number of letters on each board ≤ 200\n0 ≤ K ≤ 30",
  "explain": "The new word needs at least 2 OPEN letters.\nThe longest word that can be shown on both boards has 4 letters, for example adld. It has only one OPEN letter, so it is not LOUD.\nOn the left board the letters a, d, a can stay in this order, and on the right board too.\nThe word ada has 3 letters and 2 OPEN letters, so it is LOUD. No LOUD word has 4 letters.",
  "tests": [
   {
    "input": "2\naondoald\nadldaenn",
    "output": "3"
   },
   {
    "input": "2\nbanglor\nbrinjal",
    "output": "-1"
   }
  ],
  "approach": [
   "Look at the first i letters of the left board and the first j letters of the right board. For each such pair and for each number v from 0 to K, keep the longest common word with at least v vowels.",
   "If the two last letters are different, one of them is covered. Take the better one of the two smaller pairs.",
   "If they are the same, keep them both. The word becomes one letter longer.",
   "If this letter is a vowel, the word before it needs only v - 1 vowels. If it is another letter, the word before it still needs v.",
   "A pair where v vowels are impossible gets a very small number. At the end look at the full boards with v = K."
  ],
  "complexity": "O(L · M · K) time, O(M · K) space, where L and M are the numbers of letters on the boards",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    k, s, t = int(data[0]), data[1], data[2]\n    low = -10 ** 9\n    start = [0] + [low] * k\n    row = [start] * (len(t) + 1)\n    for a in s:\n        new = [start]\n        vowel = a in 'aeiou'\n        for j, b in enumerate(t):\n            if a == b:\n                old = row[j]\n                if vowel:\n                    old = old[:1] + old[:k]\n                new.append([x + 1 for x in old])\n            else:\n                new.append(list(map(max, new[j], row[j + 1])))\n        row = new\n    print(row[-1][k] if row[-1][k] >= 0 else -1)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int k = in.nextInt();\n        String s = in.next(), t = in.next();\n        int n = s.length(), m = t.length(), low = -1000000000;\n        int[][][] best = new int[n + 1][m + 1][k + 1];\n        for (int i = 0; i <= n; i++)\n            for (int j = 0; j <= m; j++)\n                for (int v = 0; v <= k; v++) {\n                    if (i == 0 || j == 0) {\n                        best[i][j][v] = v == 0 ? 0 : low;\n                    } else if (s.charAt(i - 1) == t.charAt(j - 1)) {\n                        boolean vowel = \"aeiou\".indexOf(s.charAt(i - 1)) >= 0;\n                        int need = vowel ? Math.max(0, v - 1) : v;\n                        best[i][j][v] = best[i - 1][j - 1][need] + 1;\n                    } else {\n                        best[i][j][v] = Math.max(best[i - 1][j][v], best[i][j - 1][v]);\n                    }\n                }\n        System.out.println(best[n][m][k] >= 0 ? best[n][m][k] : -1);\n    }\n}"
  }
 },
 {
  "slug": "bundles-for-three-machines",
  "title": "Bundles for three machines",
  "slot": "easy",
  "topic": "Counting pairs in the wrong order, trying all orders of three colours",
  "reported": {
   "when": "6 August 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8444640/"
  },
  "statement": "A printing press at Bidar got a load of coloured paper in the night. The bundles lie in one long row on the floor of the hall. Each bundle has one of three colours: red (R), white (W) or yellow (Y). In the morning three machines will start, and each machine eats paper of one colour only. The hall is 40 metres long and has a new roof.\n\nA row is called TIDY if all bundles of the same colour stand side by side, with no bundle of another colour between them. Nobody has fixed which colour comes first, which one stands in the middle and which one comes last. Any order of the colours is fine. If a colour is not in the row at all, it gives no trouble.\n\nSharada has one helper with a small lift. The only thing that the lift can do is a SWITCH: two bundles that stand directly next to each other change places. No bundle can be taken out of the row, and every change of the row is made by SWITCHES only.\n\nThe helper is paid for each SWITCH, and the pay depends on the colours of the two bundles. A SWITCH of a red and a white bundle costs A rupees. A SWITCH of a red and a yellow bundle costs B rupees. A SWITCH of a white and a yellow bundle costs C rupees. Two bundles of the same colour are never switched, because this changes nothing.\n\nSharada wants a TIDY row before the machines start, and she wants to pay as little as possible. If the row is TIDY already, she pays 0. Find the smallest number of rupees that she has to pay.",
  "plain": "You have a string of the letters R, W and Y. You may only exchange two letters that are direct neighbours, and the price depends on which two colours are exchanged. At the end, all equal letters must stand together (this is TIDY). You choose which colour is first, second and third. Print the smallest total price.",
  "note": "The order with the fewest SWITCHES is not always the cheapest, because the three prices are different. You must also look at all orders of the colours, not only R, W, Y.",
  "input": "Line 1: three integers A, B and C, the prices for red with white, red with yellow, and white with yellow.\nLine 2: the row of bundles from left to right, only the letters R, W and Y, without spaces.",
  "output": "One integer, the smallest number of rupees for a TIDY row.",
  "constraints": "1 ≤ number of bundles ≤ 100000\n1 ≤ A, B, C ≤ 1000",
  "explain": "The row is WYYRRWWY and the prices are A = 5, B = 2, C = 6.\nOne cheapest way ends with the row RRWWWYYY. It needs 2 SWITCHES of red and white (10 rupees), 4 of red and yellow (8 rupees) and 4 of white and yellow (24 rupees).\nTogether this is 42.\nThe row YYYRRWWW can be reached with only 9 SWITCHES and not 10, but it costs 44.",
  "tests": [
   {
    "input": "5 2 6\nWYYRRWWY",
    "output": "42"
   },
   {
    "input": "3 1 4\nRYRYW",
    "output": "1"
   }
  ],
  "approach": [
   "Fix the final order of the colours, for example red, white, yellow. There are only 6 such orders.",
   "Two bundles of different colours that stand the wrong way round must be switched with each other at least once. Two bundles that stand the right way round never have to be.",
   "As long as the row is not ready, some direct neighbours stand the wrong way round. Switching them repairs exactly one wrong pair, so the number of wrong pairs is really enough.",
   "In one walk over the row, count for every two colours x and y how many pairs have x somewhere before y. For this you only need to know how many bundles of each colour you have already seen.",
   "For each of the 6 orders, multiply the wrong pairs by their prices, add them up, and keep the smallest total."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\nfrom itertools import permutations\n\ndef main():\n    data = sys.stdin.read().split()\n    a, b, c = int(data[0]), int(data[1]), int(data[2])\n    row = data[3]\n    price = {'RW': a, 'WR': a, 'RY': b, 'YR': b, 'WY': c, 'YW': c}\n    before = {k: 0 for k in price}\n    seen = {'R': 0, 'W': 0, 'Y': 0}\n    others = {'R': 'WY', 'W': 'RY', 'Y': 'RW'}\n    for ch in row:\n        for o in others[ch]:\n            before[o + ch] += seen[o]\n        seen[ch] += 1\n    best = None\n    for x, y, z in permutations('RWY'):\n        total = 0\n        for wrong in (y + x, z + x, z + y):\n            total += before[wrong] * price[wrong]\n        if best is None or total < best:\n            best = total\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        StringTokenizer st = new StringTokenizer(in.readLine());\n        long a = Long.parseLong(st.nextToken());\n        long b = Long.parseLong(st.nextToken());\n        long c = Long.parseLong(st.nextToken());\n        String row = in.readLine().trim();\n        long[][] price = {{0, a, b}, {a, 0, c}, {b, c, 0}};\n        long[][] before = new long[3][3];\n        long[] seen = new long[3];\n        for (int i = 0; i < row.length(); i++) {\n            int x = \"RWY\".indexOf(row.charAt(i));\n            for (int o = 0; o < 3; o++) before[o][x] += seen[o];\n            seen[x]++;\n        }\n        long best = Long.MAX_VALUE;\n        for (int x = 0; x < 3; x++) {\n            for (int y = 0; y < 3; y++) {\n                if (x == y) continue;\n                int z = 3 - x - y;\n                long total = before[y][x] * price[y][x] + before[z][x] * price[z][x] + before[z][y] * price[z][y];\n                best = Math.min(best, total);\n            }\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "coconuts-in-threes",
  "title": "Coconuts in threes",
  "slot": "easy",
  "topic": "DP with the remainder of the sum",
  "reported": {
   "when": "10 February 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/7567629/"
  },
  "statement": "On a farm near Theni there is a straight road with N coconut trees beside it, tree 1 to tree N. For each tree the number of ripe nuts is known.\n\nGopal is the climber. He walks along the road one time, from tree 1 to tree N, and never turns back. At each tree he can climb up or walk past. When he climbs a tree, he takes all its ripe nuts.\n\nAfter climbing, he ties the nuts of this tree in bundles of three, and he never mixes them with the nuts of other trees. The nuts of this tree that do not fill a bundle are called LOOSE nuts. So there are 0, 1 or 2 LOOSE nuts. Gopal has to carry the LOOSE nuts in his hands for a while, and he cannot climb with nuts in his hands. With 1 LOOSE nut he must walk past the next tree. With 2 LOOSE nuts he must walk past the next two trees. After that he puts them on the cart that drives behind him, and his hands are free again. With 0 LOOSE nuts he may climb the very next tree. If the road ends earlier, this is no problem, and the LOOSE nuts go on the cart there.\n\nAll nuts from all climbed trees, the LOOSE nuts too, are sold together to a trader. The trader fills boxes with three nuts each, and nuts from different trees can be in one box. He buys only if no nut is left when all his boxes are full. So the total number of nuts must be a multiple of three. A total of 0 is also allowed.\n\nFind the largest total number of nuts that Gopal can sell to this trader.",
  "plain": "You go through a row of numbers from left to right and pick some of them. After you pick a number v, you must skip the next (v mod 3) numbers. The sum of all picked numbers must be divisible by 3. Find the largest possible sum. LOOSE nuts are the remainder of one tree when you divide by 3.",
  "note": "There are two different rules with three. The LOOSE nuts of one tree only decide how many trees he must walk past. The trader looks at the total of all trees, so trees with LOOSE nuts can still fit together.",
  "input": "Line 1: N, the number of trees.\nNext N lines: one integer each, the number of ripe nuts on tree 1, tree 2, up to tree N.",
  "output": "One integer, the largest total that Gopal can sell.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ nuts on one tree ≤ 1000000000",
  "explain": "Gopal walks past tree 1. He climbs the trees 2, 3 and 5 with 6, 18 and 18 nuts, and walks past tree 4. These three trees give no LOOSE nuts.\nHe climbs tree 6 with 19 nuts. There is 1 LOOSE nut, so he must walk past tree 7. Then he climbs tree 8 with 20 nuts.\nThe total is 6 + 18 + 18 + 19 + 20 = 81, and 81 = 27 x 3.\nWith tree 1 in place of tree 2 he would have 91 nuts. But one nut is left when 90 nuts are in boxes, so the trader does not buy.",
  "tests": [
   {
    "input": "8\n16\n6\n18\n2\n18\n19\n17\n20",
    "output": "81"
   },
   {
    "input": "4\n5\n6\n9\n4",
    "output": "15"
   }
  ],
  "approach": [
   "Go through the road from the last tree to the first. For each tree keep three values: the largest total from here to the end with remainder 0, 1 and 2 when you divide it by 3.",
   "Behind the last tree the total is 0. So remainder 0 is possible there, and 1 and 2 are not.",
   "If he walks past a tree, the three values are the same as for the next tree.",
   "If he climbs a tree with v nuts, jump over v mod 3 trees and add v to the three values that you find there. The remainder changes by v mod 3.",
   "Take the better of both for each remainder. The answer is the value of tree 1 with remainder 0."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    low = -10 ** 18\n    end = (0, low, low)\n    one = two = three = end\n    for i in range(n, 0, -1):\n        v = data[i]\n        m = v % 3\n        a, b, c = one\n        if m == 0:\n            x, y, z = one\n        elif m == 1:\n            z, x, y = two\n            x, y, z = y, z, x\n        else:\n            x, y, z = three\n            x, y, z = y, z, x\n        now = (max(a, x + v), max(b, y + v), max(c, z + v))\n        one, two, three = now, one, two\n    print(one[0])\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        long[] nuts = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            nuts[i] = (long) in.nval;\n        }\n        long low = -1000000000000000000L;\n        long[][] best = new long[n + 3][3];\n        for (int i = n; i < n + 3; i++) {\n            best[i][1] = low;\n            best[i][2] = low;\n        }\n        for (int i = n - 1; i >= 0; i--) {\n            int m = (int) (nuts[i] % 3);\n            for (int q = 0; q < 3; q++) {\n                long climb = best[i + 1 + m][(q - m + 3) % 3] + nuts[i];\n                best[i][q] = Math.max(best[i + 1][q], climb);\n            }\n        }\n        System.out.println(best[0][0]);\n    }\n}"
  }
 },
 {
  "slug": "one-club-stays-home",
  "title": "One club stays home",
  "slot": "easy",
  "topic": "Sorting all values, sliding window over groups",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The town of Karnal holds a show run on its sports day. M clubs want to take part, and every club has exactly K runners. For each runner the trainer knows the time for one round of the track, in seconds. Every club sent one line with the times of its K runners, from the fastest runner to the slowest one. Two runners can have the same time, in one club or in different clubs. The track was painted new last month.\n\nThe show run is not a race. People like it when all runners stay close together. So Hitesh, who plans the day, builds a SQUAD in this way. First he decides which clubs may come. He can take all M clubs, or he can ask exactly one club of his choice to stay home. He cannot send two or more clubs home. Then he takes exactly one runner from every club that comes.\n\nThe STRETCH of a SQUAD is the time of its slowest runner minus the time of its fastest runner. The runners in between do not change the STRETCH. If all runners of a SQUAD have the same time, the STRETCH is 0. A SQUAD in which all the runners are slow is as good as a SQUAD in which all of them are fast, if the two have the same STRETCH.\n\nHitesh is free to choose the club that stays home and the runner of every other club. Find the smallest STRETCH that a SQUAD can have.",
  "plain": "There are M sorted lists with K numbers each. Take one number from each list, but you may skip one list completely. The STRETCH is the largest taken number minus the smallest taken number. Print the smallest possible STRETCH. A SQUAD is just the group of numbers that you took.",
  "note": "Only one club can stay home, and you do not know in advance which one. It is also wrong to first find the best SQUAD with all clubs and then send one runner of it away.",
  "input": "Line 1: two integers M and K, the number of clubs and the number of runners in each club.\nNext M lines: K integers each, the times of one club, never falling from left to right.",
  "output": "One integer, the smallest possible STRETCH.",
  "constraints": "3 ≤ M ≤ 100000, 1 ≤ K, M x K ≤ 100000\n1 ≤ time ≤ 1000000000",
  "explain": "There are 4 clubs with 2 runners each: (50, 80), (10, 52), (57, 90) and (20, 110).\nWith all clubs the best SQUAD is 50, 52, 57 and 20. Its STRETCH is 57 - 20 = 37.\nIf club 4 stays home, the runners 50, 52 and 57 are left. The STRETCH is 57 - 50 = 7.\nIf another club stays home, the STRETCH is at least 30.\nSo the answer is 7.",
  "tests": [
   {
    "input": "4 2\n50 80\n10 52\n57 90\n20 110",
    "output": "7"
   },
   {
    "input": "3 3\n10 40 90\n25 60 95\n2 47 130",
    "output": "5"
   }
  ],
  "approach": [
   "Sending a club home never makes the STRETCH larger. So you need one runner from each of M - 1 different clubs.",
   "Write all runners as pairs (time, club) in one list and sort it by time.",
   "A SQUAD with fastest time x and slowest time y exists if at least M - 1 different clubs have a runner between x and y.",
   "Move a right end over the sorted list and count for each club how many of its runners are inside the part. Also count how many clubs are inside.",
   "While M - 1 or more clubs are inside, note the last time minus the first time, and move the left end one step forward."
  ],
  "complexity": "O(T log T) time, O(T) space, where T = M x K",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    m, k = data[0], data[1]\n    times = data[2:2 + m * k]\n    order = sorted(range(m * k), key=times.__getitem__)\n    inside = [0] * m\n    clubs = 0\n    left = 0\n    best = 10 ** 18\n    for i in order:\n        c = i // k\n        if inside[c] == 0:\n            clubs += 1\n        inside[c] += 1\n        while clubs >= m - 1:\n            j = order[left]\n            if times[i] - times[j] < best:\n                best = times[i] - times[j]\n            left += 1\n            inside[j // k] -= 1\n            if inside[j // k] == 0:\n                clubs -= 1\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int m = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        long[] all = new long[m * k];\n        for (int i = 0; i < m * k; i++) {\n            in.nextToken();\n            all[i] = (long) in.nval * 1000000L + i / k;\n        }\n        Arrays.sort(all);\n        int[] inside = new int[m];\n        int clubs = 0, left = 0;\n        long best = Long.MAX_VALUE;\n        for (int right = 0; right < all.length; right++) {\n            if (inside[(int) (all[right] % 1000000L)]++ == 0) clubs++;\n            while (clubs >= m - 1) {\n                best = Math.min(best, all[right] / 1000000L - all[left] / 1000000L);\n                if (--inside[(int) (all[left] % 1000000L)] == 0) clubs--;\n                left++;\n            }\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "a-coupon-from-the-bus-club",
  "title": "A coupon from the bus club",
  "slot": "easy",
  "topic": "Shortest paths from both ends, try every edge",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "There are N towns with the numbers 1 to N, and M bus lines. A bus line goes from one town A to one town B without a stop, and it goes in this direction only. If there is a bus back from B to A, it is another line, and it can have another price. There can also be several lines from A to B, because many families own a bus. For every ride on a line you buy one ticket at the PRICE of that line.\n\nHeena lives in town 1 and wants to visit her sister in town N. She has a lot of time, so it does not matter how many buses she takes and how long she sits in them. Only the money is important. She pays for the tickets one by one on the way.\n\nThe bus club has sent her one COUPON for her birthday. With the COUPON one single ticket of the trip becomes cheaper. She pays only half of its PRICE, and if the half is not a whole number, it is rounded down. So a ticket for 9 rupees costs 4 rupees with the COUPON. She can choose freely for which ticket she uses it, but the club has one condition: the PRICE of this ticket must be at least Q rupees. Cheaper tickets are always paid in full. The COUPON works one time and then it is gone. She does not have to use the COUPON.\n\nThe buses are old, but they are always on time. Find the smallest number of rupees that Heena must pay to go from town 1 to town N. If there is no way to get there by bus, print -1.",
  "plain": "Towns are joined by one-way bus lines with prices. Go from town 1 to town N as cheaply as possible. One ticket of your choice costs only half (rounded down), but only a ticket with a price of at least Q can be chosen. The COUPON does not have to be used. Print the smallest total, or -1 if town N cannot be reached.",
  "note": "It is wrong to find the cheapest trip first and then to halve its most expensive ticket. A trip that is more expensive without the COUPON can be the cheapest one with it.",
  "input": "Line 1: N, the number of towns.\nLine 2: M, the number of bus lines.\nLine 3: Q, the smallest PRICE for which the COUPON works.\nNext M lines: three integers A, B and PRICE for a line from town A to town B.",
  "output": "One integer, the smallest number of rupees, or -1.",
  "constraints": "2 ≤ N ≤ 20000, 1 ≤ M ≤ 20000\n1 ≤ PRICE, Q ≤ 1000000000, A and B are different",
  "explain": "The COUPON works only for a PRICE of 8 or more.\nThe trip 1, 2, 5 costs 4 + 7 = 11. It is the cheapest trip without the COUPON, but both tickets are below 8, so it stays 11.\nThe trip 1, 3, 4, 5 costs 3 + 5 + 6 = 14, and the COUPON cannot be used there.\nThe trip 1, 3, 5 costs 3 + 15 = 18. With the COUPON the second ticket costs 7, so this trip costs 3 + 7 = 10.\nThe answer is 10.",
  "tests": [
   {
    "input": "5\n7\n8\n1 2 4\n2 5 7\n1 3 3\n3 5 15\n3 4 5\n4 5 6\n5 1 1",
    "output": "10"
   },
   {
    "input": "3\n2\n1\n2 1 5\n2 3 5",
    "output": "-1"
   }
  ],
  "approach": [
   "Suppose the COUPON is used on the line from A to B. Then the best trip is: the cheapest way from 1 to A, this line at half price, the cheapest way from B to N.",
   "So we need the cheapest way from town 1 to every town. Find it with a heap: always go on from the town with the smallest amount so far.",
   "We also need the cheapest way from every town to town N. Turn all lines around and do the same from town N.",
   "Now go once through all lines with a PRICE of at least Q and calculate the three parts together.",
   "Compare the smallest of these with the cheapest trip without the COUPON. If nothing is reachable, print -1."
  ],
  "complexity": "O((N + M) log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\nFAR = 10 ** 18\n\n\ndef cheapest(lines, start):\n    best = [FAR] * len(lines)\n    best[start] = 0\n    heap = [(0, start)]\n    while heap:\n        d, a = heappop(heap)\n        if d > best[a]:\n            continue\n        for b, price in lines[a]:\n            if d + price < best[b]:\n                best[b] = d + price\n                heappush(heap, (d + price, b))\n    return best\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, q = data[0], data[1], data[2]\n    go = [[] for _ in range(n + 1)]\n    back = [[] for _ in range(n + 1)]\n    for i in range(3, 3 + 3 * m, 3):\n        a, b, price = data[i], data[i + 1], data[i + 2]\n        go[a].append((b, price))\n        back[b].append((a, price))\n    first = cheapest(go, 1)\n    rest = cheapest(back, n)\n    answer = first[n]\n    for i in range(3, 3 + 3 * m, 3):\n        price = data[i + 2]\n        if price >= q:\n            total = first[data[i]] + price // 2 + rest[data[i + 1]]\n            if total < answer:\n                answer = total\n    print(answer if answer < FAR else -1)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static final long FAR = 1000000000000000000L;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static long[] cheapest(int n, int m, int[] from, int[] to, int[] price, int start) {\n        int[] head = new int[n + 1], link = new int[m];\n        Arrays.fill(head, -1);\n        for (int i = 0; i < m; i++) {\n            link[i] = head[from[i]];\n            head[from[i]] = i;\n        }\n        long[] best = new long[n + 1];\n        Arrays.fill(best, FAR);\n        best[start] = 0;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{0, start});\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            int a = (int) top[1];\n            if (top[0] > best[a]) continue;\n            for (int e = head[a]; e >= 0; e = link[e]) {\n                long d = top[0] + price[e];\n                if (d < best[to[e]]) {\n                    best[to[e]] = d;\n                    heap.add(new long[]{d, to[e]});\n                }\n            }\n        }\n        return best;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next(), q = next();\n        int[] a = new int[m], b = new int[m], price = new int[m];\n        for (int i = 0; i < m; i++) {\n            a[i] = next();\n            b[i] = next();\n            price[i] = next();\n        }\n        long[] first = cheapest(n, m, a, b, price, 1);\n        long[] rest = cheapest(n, m, b, a, price, n);\n        long answer = first[n];\n        for (int i = 0; i < m; i++) {\n            if (price[i] >= q) answer = Math.min(answer, first[a[i]] + price[i] / 2 + rest[b[i]]);\n        }\n        System.out.println(answer < FAR ? answer : -1);\n    }\n}"
  }
 },
 {
  "slug": "smooth-metres-of-the-track",
  "title": "Smooth metres of the track",
  "slot": "easy",
  "topic": "Two moving ends with largest and smallest value",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The railway wants to run a faster train between two small stations near Jalgaon. Before that, the engineer Preethi checks the old track. A small wagon with a measuring machine has rolled over it one time, very slowly. For every metre of the track, from metre 1 to metre N, the machine has written the HEIGHT of the left rail in millimetres above a fixed mark. The right rail was measured last year and is fine.\n\nA STRETCH is a part of the track without gaps. It begins at some metre and ends at the same or a later metre, and all metres between them belong to it. The BUMP of a STRETCH is the largest HEIGHT in it minus the smallest HEIGHT in it. It is not important where in the STRETCH these two metres are, or which of them comes first. If all metres have the same HEIGHT, the BUMP is 0.\n\nThe new train is long and does not feel a STRETCH that is too short. So Preethi looks only at STRETCHES that have at least M metres. She calls such a STRETCH SMOOTH if its BUMP is not larger than D millimetres. A STRETCH with a BUMP of exactly D is still SMOOTH.\n\nTwo STRETCHES are different if they do not begin at the same metre or do not end at the same metre. They may have many metres in common, and one can even lie completely inside the other. All of them are written into the report, each one on its own line, because the head office pays for reports by their weight.\n\nFind the number of SMOOTH STRETCHES of the track.",
  "plain": "You have N numbers in a row. Count the groups of neighbours that have at least M numbers and in which the largest number minus the smallest number is at most D. Groups at different places are different, even if they overlap.",
  "note": "The BUMP is not the difference between two neighbours or between the first and the last metre. Many small steps up can make a large BUMP. The answer can be about 5000000000, which is too large for an int.",
  "input": "Line 1: N, the number of metres.\nLine 2: M, the smallest number of metres in a SMOOTH STRETCH.\nLine 3: D, the largest BUMP that is allowed.\nNext N lines: one integer each, the HEIGHT of metre 1, metre 2, up to metre N.",
  "output": "One integer, the number of SMOOTH STRETCHES.",
  "constraints": "1 ≤ M ≤ N ≤ 100000\n0 ≤ D ≤ 1000000000\n0 ≤ HEIGHT ≤ 1000000000",
  "explain": "The HEIGHTS are 5, 6, 8, 7, 7, 4, with M = 2 and D = 2.\nWith 2 metres four STRETCHES are SMOOTH: 5 6, then 6 8, then 8 7, then 7 7. The last one, 7 4, has the BUMP 3.\nWith 3 metres 6 8 7 and 8 7 7 are SMOOTH. The STRETCH 5 6 8 has the BUMP 3, and so has 7 7 4.\nWith 4 metres only 6 8 7 7 is SMOOTH, and no longer STRETCH is.\nThe answer is 4 + 2 + 1 = 7.",
  "tests": [
   {
    "input": "6\n2\n2\n5\n6\n8\n7\n7\n4",
    "output": "7"
   },
   {
    "input": "5\n1\n0\n4\n4\n4\n9\n4",
    "output": "8"
   }
  ],
  "approach": [
   "Fix the last metre of a STRETCH. If the BUMP of a STRETCH is at most D, the same is true for every shorter one with the same end. So we only need the farthest possible first metre.",
   "When the end moves forward, this first metre never moves back. So use two ends that only move forward.",
   "You need the largest value between the two ends. Keep a list of places whose values go down. A new value removes all smaller or equal values from the end of the list. The first place in it is the largest.",
   "Keep a second list in the same way for the smallest value. When largest minus smallest is more than D, move the first metre one place, and remove places that are now outside.",
   "If the longest STRETCH with this end has X metres, it gives X - M + 1 new STRETCHES when X is at least M."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom collections import deque\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, d = data[0], data[1], data[2]\n    h = data[3:3 + n]\n    high = deque()\n    low = deque()\n    first = answer = 0\n    for i in range(n):\n        x = h[i]\n        while high and h[high[-1]] <= x:\n            high.pop()\n        high.append(i)\n        while low and h[low[-1]] >= x:\n            low.pop()\n        low.append(i)\n        while h[high[0]] - h[low[0]] > d:\n            first += 1\n            if high[0] < first:\n                high.popleft()\n            if low[0] < first:\n                low.popleft()\n        metres = i - first + 1\n        if metres >= m:\n            answer += metres - m + 1\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int m = (int) in.nval;\n        in.nextToken();\n        int d = (int) in.nval;\n        int[] h = new int[n];\n        ArrayDeque<Integer> high = new ArrayDeque<>(), low = new ArrayDeque<>();\n        int first = 0;\n        long answer = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            h[i] = (int) in.nval;\n            while (!high.isEmpty() && h[high.peekLast()] <= h[i]) high.pollLast();\n            high.addLast(i);\n            while (!low.isEmpty() && h[low.peekLast()] >= h[i]) low.pollLast();\n            low.addLast(i);\n            while (h[high.peekFirst()] - h[low.peekFirst()] > d) {\n                first++;\n                if (high.peekFirst() < first) high.pollFirst();\n                if (low.peekFirst() < first) low.pollFirst();\n            }\n            int metres = i - first + 1;\n            if (metres >= m) answer += metres - m + 1;\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "two-threads-for-one-seam",
  "title": "Two threads for one seam",
  "slot": "easy",
  "topic": "Grid DP with a counter",
  "reported": {
   "when": "May 2026, HackWithInfy",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Rafiq is a tailor in Meerut. A customer wants a decorative seam on a large piece of cloth. The cloth is divided into squares by thin chalk lines, R rows of squares and C squares in each row.\n\nThe seam begins in the first square of the first row and ends in the last square of the last row. From one square it can go on only to the next square on the right or to the square directly below. Rafiq chooses the way of the seam himself. All squares on this way are SEWN, the first and the last one too, and no other square is touched.\n\nEvery SEWN square is made with one thread from its beginning to its end, the cotton thread or the silk thread. The two threads need a different number of stitches, and the cloth is not the same everywhere. So there are two charts, one for cotton and one for silk. Each chart has a number for every square: the minutes that Rafiq needs to sew this square with this thread. In one square cotton can be the faster thread, and in the next square silk.\n\nWhen he sits down in the morning, the cotton thread is in the needle. A SWITCH means that he takes out the thread that is in the needle and puts in the other one. He can do this before a square is begun, also before the very first square. A SWITCH adds no minutes, but it is bad for the old needle. So he may make at most K SWITCHES in the whole work. It is not important which thread is in the needle at the end.\n\nThe customer drinks tea and waits. Find the smallest number of minutes in which the whole seam can be SEWN.",
  "plain": "You have two tables of the same size. Go from the top left square to the bottom right square, only right or down. In each square you pay the number from table 1 (cotton) or from table 2 (silk). You begin with cotton, and you can change the table at most K times. Find the smallest total.",
  "note": "Silk in the first square already needs one SWITCH. And you cannot simply take the smaller number in every square, because then you may need more than K SWITCHES.",
  "input": "Line 1: three integers R, C and K.\nNext R lines: C integers each, the cotton chart, row by row.\nNext R lines: C integers each, the silk chart, row by row.",
  "output": "One integer, the smallest number of minutes.",
  "constraints": "1 ≤ R, C ≤ 60, 0 ≤ K ≤ 20\n1 ≤ minutes for one square ≤ 1000000",
  "explain": "The best seam goes right, right, down, down.\nCotton is in the needle, so the first row is SEWN with cotton: 6 + 7 + 1 = 14 minutes.\nFirst SWITCH: the last square of row 2 is SEWN with silk in 2 minutes.\nSecond SWITCH: the last square of row 3 is SEWN with cotton in 2 minutes. The total is 14 + 2 + 2 = 18.\nThe faster thread in each square of this way gives 6 + 1 + 1 + 2 + 2 = 12, but this needs 4 SWITCHES and only 2 are allowed.",
  "tests": [
   {
    "input": "3 3 2\n6 7 1\n2 8 9\n9 8 2\n7 1 9\n4 8 2\n8 4 5",
    "output": "18"
   },
   {
    "input": "2 3 0\n4 8 1\n2 5 6\n1 1 1\n1 1 1",
    "output": "17"
   }
  ],
  "approach": [
   "The number of ways through the cloth is far too large to try them all. But the rest of the work depends only on the square, the thread in the needle and the number of SWITCHES made so far.",
   "For each square, each thread and each number of SWITCHES, keep the smallest time in which this square is finished.",
   "You come from the left or from above. Take the better one with the same thread and the same number of SWITCHES, or with the other thread and one SWITCH less.",
   "Before the first square there is only one situation: cotton, 0 SWITCHES, 0 minutes.",
   "The answer is the smallest value in the last square, for both threads and all numbers of SWITCHES up to K."
  ],
  "complexity": "O(R · C · K) time, O(C · K) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    rows, cols, k = data[0], data[1], data[2]\n    far = 10 ** 15\n    cotton = data[3:3 + rows * cols]\n    silk = data[3 + rows * cols:]\n    none = [far] * (k + 1)\n    above = [(none, none)] * cols\n    for i in range(rows):\n        left = (none, none)\n        for j in range(cols):\n            if i == 0 and j == 0:\n                old = ([0] + [far] * k, none)\n            else:\n                up = above[j]\n                old = (list(map(min, left[0], up[0])), list(map(min, left[1], up[1])))\n            a = cotton[i * cols + j]\n            b = silk[i * cols + j]\n            c0, s0 = old\n            left = ([min(x, y) + a for x, y in zip(c0, [far] + s0)],\n                    [min(x, y) + b for x, y in zip(s0, [far] + c0)])\n            above[j] = left\n    print(min(left[0] + left[1]))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int rows = (int) in.nval;\n        in.nextToken();\n        int cols = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        int[][][] cost = new int[2][rows][cols];\n        for (int t = 0; t < 2; t++)\n            for (int i = 0; i < rows; i++)\n                for (int j = 0; j < cols; j++) {\n                    in.nextToken();\n                    cost[t][i][j] = (int) in.nval;\n                }\n        long far = 1000000000000000L, best = far;\n        long[][][][] time = new long[rows][cols][2][k + 1];\n        for (int i = 0; i < rows; i++)\n            for (int j = 0; j < cols; j++) {\n                long[][] old = new long[2][k + 1];\n                for (int t = 0; t < 2; t++)\n                    for (int s = 0; s <= k; s++) {\n                        long x = far;\n                        if (i == 0 && j == 0 && t == 0 && s == 0) x = 0;\n                        if (i > 0) x = Math.min(x, time[i - 1][j][t][s]);\n                        if (j > 0) x = Math.min(x, time[i][j - 1][t][s]);\n                        old[t][s] = x;\n                    }\n                for (int t = 0; t < 2; t++)\n                    for (int s = 0; s <= k; s++) {\n                        long x = old[t][s];\n                        if (s > 0) x = Math.min(x, old[1 - t][s - 1]);\n                        time[i][j][t][s] = x + cost[t][i][j];\n                    }\n            }\n        for (int t = 0; t < 2; t++)\n            for (int s = 0; s <= k; s++)\n                best = Math.min(best, time[rows - 1][cols - 1][t][s]);\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-growing-word-wall",
  "title": "The growing word wall",
  "slot": "easy",
  "topic": "DP over words sorted by length, hash map",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A school in Nandurbar has a long white wall beside the library. Padma, the language teacher, has a box with N word cards. Every card has one word in small letters, and all words are different. Many of the words are only made for the game and mean nothing.\n\nThe children hang some of the cards on the wall, one after the other, from left to right. A word V can FOLLOW a word U if you get V when you put exactly one letter into U. This letter can go to the beginning, to the end, or to any place between two letters. The other letters keep their order, and nothing is taken away. So “cart” can FOLLOW “cat”, but “tack” cannot FOLLOW “cat”. The letter that was put in is called the NEW LETTER of this step.\n\nA row of cards on the wall is a LADDER if every card except the first one can FOLLOW the card directly before it. The first card can be any card of the box, short or long. A single card is a LADDER too. The children use blue pins for the cards.\n\nIn the first week the children made it too easy for themselves and always put in the same letter. So Padma added a rule. A LADDER is FAIR if two steps that come directly one after the other never have the same NEW LETTER. The same NEW LETTER can come again later, if there is a step with a different NEW LETTER between them. A LADDER with one or two cards is always FAIR.\n\nThe children want to hang the longest FAIR LADDER that they can make with the cards of the box. Find the number of cards in it.",
  "plain": "You have N different words. Make a chain in which each word is the word before it plus exactly one letter at any place. The letter added in one step must be different from the letter added in the step directly before. The chain can start with any word. Print the largest number of words in such a chain.",
  "note": "It is not enough to remember only the longest chain that ends at a word. If its last added letter is the one you want to add now, you may need a chain with another last letter.",
  "input": "Line 1: N, the number of cards.\nNext N lines: one word each, only small letters a to z.",
  "output": "One integer, the number of cards in the longest FAIR LADDER.",
  "constraints": "1 ≤ N ≤ 20000\n1 ≤ length of a word ≤ 16",
  "explain": "The words are a, b, ab, abb, abbc and cabbc.\nStart with b. Put in a and get ab. Put in b and get abb. Put in c and get abbc. These are 4 cards, and the NEW LETTERS are a, b, c.\nFrom abbc you could go on to cabbc, but the NEW LETTER is c again, directly after c. This is not allowed.\nStarting with a does not help: a to ab puts in b, and ab to abb puts in b again.\nNo FAIR LADDER has 5 cards, so the answer is 4.",
  "tests": [
   {
    "input": "6\nabbc\na\nab\ncabbc\nb\nabb",
    "output": "4"
   },
   {
    "input": "7\ncat\ncart\nat\ncarts\nchart\ncharts\ndog",
    "output": "5"
   }
  ],
  "approach": [
   "Sort the words by length. The word before V in a chain is always V without one letter, so it is shorter and already done.",
   "For each word, take out each letter in turn and look in a hash table if the rest is one of the cards. This is at most 16 looks, and not N.",
   "For each word, keep the longest chain that ends there, together with its last NEW LETTER. Also keep the longest chain that ends there with a different last NEW LETTER.",
   "If you put in letter x, use the first of the two chains when its last letter is not x, and the second one when it is x.",
   "A word alone is a chain with 1 card and no last letter. The largest value of all words is the answer."
  ],
  "complexity": "O(N log N + N x L²) time, O(N x L) space, where L is the largest length of a word",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    words = sorted(data[1:1 + int(data[0])], key=len)\n    # word -> (longest chain, its last new letter, longest chain with another last new letter)\n    best = {}\n    answer = 1\n    for v in words:\n        first, letter, second = 1, '', 1\n        for i in range(len(v)):\n            x = v[i]\n            if i and v[i - 1] == x:\n                continue\n            u = best.get(v[:i] + v[i + 1:])\n            if u is None:\n                continue\n            now = (u[0] if u[1] != x else u[2]) + 1\n            if x == letter:\n                if now > first:\n                    first = now\n            elif now > first:\n                first, letter, second = now, x, first\n            elif now > second:\n                second = now\n        best[v] = (first, letter, second)\n        if first > answer:\n            answer = first\n    print(answer)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        String[] words = new String[n];\n        for (int i = 0; i < n; i++) words[i] = in.readLine().trim();\n        Arrays.sort(words, Comparator.comparingInt(String::length));\n        Map<String, int[]> best = new HashMap<>();\n        int answer = 1;\n        for (String v : words) {\n            int first = 1, letter = 0, second = 1;\n            for (int i = 0; i < v.length(); i++) {\n                int x = v.charAt(i);\n                if (i > 0 && v.charAt(i - 1) == x) continue;\n                int[] u = best.get(v.substring(0, i) + v.substring(i + 1));\n                if (u == null) continue;\n                int now = (u[1] != x ? u[0] : u[2]) + 1;\n                if (x == letter) {\n                    first = Math.max(first, now);\n                } else if (now > first) {\n                    second = first;\n                    first = now;\n                    letter = x;\n                } else {\n                    second = Math.max(second, now);\n                }\n            }\n            best.put(v, new int[]{first, letter, second});\n            answer = Math.max(answer, first);\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "the-brother-at-the-machine",
  "title": "The brother at the machine",
  "slot": "easy",
  "topic": "Sort by a ratio, then prefix sums",
  "reported": {
   "when": "1 November 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-specialist-programmer-digital-specialist-engineer-off-campus-retest-experience/"
  },
  "statement": "Sudha has a tailor shop in Dindigul with only one stitching machine. Before the festival week she has N orders on her list. All customers have already given their cloth. For each order she knows its TIME, that is how many minutes the machine needs for it. The orders have the numbers 1 to N, but she does not have to follow these numbers. She decides which one is stitched first, which one second, and so on.\n\nThe machine works on one order at a time. When an order is begun, it is finished before the next one begins. There is no break between two orders. The shop opens in the morning, at minute 0, and then the machine starts at once.\n\nEvery customer waits in the shop from the opening until his own order is ready. Waiting people get angry, so Sudha pays them for it. Each order has a RATE, the number of rupees that she pays for each minute from the opening until this order is ready. The time of the stitching itself is part of this waiting, because the customer does not go home before. This payment is called the FINE of the order. The cost of the thread is not part of it.\n\nThis time Sudha has one more help. In the night before the opening her brother Yogesh can use the machine, but he is tired after his own work, so he takes exactly one order. She chooses which one. It is ready when the shop opens, so its FINE is 0, and in the day the machine does not need any time for it. All other orders are stitched in the day.\n\nSudha now chooses the one for the night, and also which one comes first, second and so on in the day. Find the smallest possible sum of all FINES in rupees.",
  "plain": "There are N jobs for one machine, each with a TIME and a RATE. A job that is ready at minute T costs T x RATE (this is its FINE). You choose which job comes first, second and so on. Before that, you may take out exactly one job, and this job costs nothing and needs no time. Print the smallest possible total cost.",
  "note": "The best job for the night is not always the one with the largest FINE. When a job is taken out, all jobs after it are ready earlier too, and this can save more.",
  "input": "Line 1: N, the number of orders.\nNext N lines: two integers each, the TIME and the RATE of an order.",
  "output": "One integer, the smallest possible sum of all FINES.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ TIME, RATE ≤ 1000",
  "explain": "Yogesh stitches order 3 (TIME 6, RATE 4) in the night, so its FINE is 0.\nIn the day Sudha takes order 4, then order 2, then order 1. They are ready at the minutes 3, 10 and 18.\nThe FINES are 3 x 9 = 27, 10 x 2 = 20 and 18 x 2 = 36, together 83.\nGiving order 1 to Yogesh, because it has the longest TIME, is not so good. Then the best sum for the day is 27 + 36 + 32 = 95.\nNo other choice is better, so the answer is 83.",
  "tests": [
   {
    "input": "4\n8 2\n7 2\n6 4\n3 9",
    "output": "83"
   },
   {
    "input": "3\n5 5\n5 5\n5 5",
    "output": "75"
   }
  ],
  "approach": [
   "First forget the night. Take two orders that stand side by side. If the first has the TIME t1 and the RATE r1 and the second has t2 and r2, then changing their places is better exactly when t1 x r2 is larger than t2 x r1. So sort by TIME / RATE, the smallest first.",
   "If one order is taken out, the others still stand in this sorted order, so they do not have to be sorted again.",
   "Taking out an order saves two things: its own FINE, and its TIME for every order that comes later, that is TIME x (sum of the RATES of all later orders).",
   "Go through the sorted list, keep the time until now and the sum of the later RATES, and calculate this saving for each order in one step.",
   "The answer is the full sum of the FINES minus the largest saving."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    orders = list(zip(data[1:2 * n:2], data[2:2 * n + 1:2]))\n    orders.sort(key=lambda o: o[0] / o[1])\n    later = sum(rate for time, rate in orders)\n    now = 0\n    total = 0\n    best = 0\n    for time, rate in orders:\n        now += time\n        later -= rate\n        fine = now * rate\n        total += fine\n        saving = fine + time * later\n        if saving > best:\n            best = saving\n    print(total - best)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[][] orders = new int[n][2];\n        long later = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            orders[i][0] = (int) in.nval;\n            in.nextToken();\n            orders[i][1] = (int) in.nval;\n            later += orders[i][1];\n        }\n        Arrays.sort(orders, (a, b) -> Integer.compare(a[0] * b[1], b[0] * a[1]));\n        long now = 0, total = 0, best = 0;\n        for (int[] o : orders) {\n            now += o[0];\n            later -= o[1];\n            long fine = now * o[1];\n            total += fine;\n            best = Math.max(best, fine + o[0] * later);\n        }\n        System.out.println(total - best);\n    }\n}"
  }
 },
 {
  "slug": "the-robot-in-the-old-mill",
  "title": "The robot in the old mill",
  "slot": "easy",
  "topic": "Breadth-first search with walls used as a state",
  "reported": {
   "when": "1 November 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-specialist-programmer-digital-specialist-engineer-off-campus-retest-experience/"
  },
  "statement": "An old cotton mill in Yavatmal is full of walls that nobody needs any more. The floor of the mill is divided into cells, with R rows and C columns. Mukta, the owner, has a small robot that must bring a new lamp from the first cell of the first row to the last cell of the last row.\n\nOn the plan of the mill every cell has one sign. A dot (.) is a free cell, and the robot can go in. The sign # is a brick wall, and it fills the whole cell. The robot has a hammer, so it can BREAK a brick wall that is directly beside it and go into this cell. From then on the cell is a free cell. The sign X is a steel wall. The hammer can do nothing against steel, so the robot can never go into a cell with X.\n\nIn one STEP the robot goes to the cell directly above, below, on the left or on the right. It cannot go across a corner or leave the plan. To BREAK a wall and to go into its cell is together only one STEP, so it is as fast as going into a free cell. But the hammer gets old, and after K walls it falls apart. So the robot can BREAK at most K brick walls on its whole way.\n\nMukta wants the lamp quickly. A way of the robot is called SHARP if no other possible way has fewer STEPS. Some SHARP ways can BREAK more walls than others. She wants to save the hammer, so among all SHARP ways she takes one with the fewest broken walls. The new lamp is green.\n\nFind the number of STEPS of a SHARP way, and the number of walls that are broken on the way that Mukta takes. If there is no possible way at all, print only -1.",
  "plain": "Go from the top left cell to the bottom right cell of a grid, up, down, left or right. You may go through at most K cells with #, and never through a cell with X. First find the smallest number of STEPS (this is SHARP). Then, among all ways with this number of STEPS, find the smallest number of # cells on the way. Print both numbers, or only -1 if there is no way.",
  "note": "It is wrong to mark a cell as finished when the robot comes there for the first time. A slower way to the same cell can have broken fewer walls, and later only this way can go on.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: K, the largest number of brick walls that can be broken.\nNext R lines: C signs each, without spaces. Each sign is a dot, # or X. The first cell and the last cell are always free.",
  "output": "One line with two integers: the STEPS of a SHARP way and the fewest walls broken on such a way. Or only -1.",
  "constraints": "2 ≤ R, C ≤ 60\n0 ≤ K ≤ 20",
  "explain": "From the first cell only the cell on the right is possible, because X is below. From there every way on is a brick wall, so at least one wall must be broken.\nThe last cell is 4 rows and 4 columns away, so no way has fewer than 8 STEPS.\nThis way has 8 STEPS and breaks 1 wall: right, down (BREAK), right, down, right, down, down, right.\nAnother SHARP way is right, down (BREAK), right, down, right, right, down (BREAK), down. It breaks 2 walls, so Mukta does not take it.\nThe answer is 8 1.",
  "tests": [
   {
    "input": "5\n5\n2\n..#X.\nX#.##\n#....\n.#..#\n.##..",
    "output": "8 1"
   },
   {
    "input": "3\n3\n1\n.#.\nX##\n.#.",
    "output": "-1"
   }
  ],
  "approach": [
   "The cell alone does not tell everything. With the same cell it matters how many walls are already broken. So a situation is: row, column, broken walls.",
   "Go through the situations in rounds. Round 0 has only the start cell with 0 broken walls. Round 1 has everything that can be reached with one STEP, and so on.",
   "Going into a brick cell adds 1 broken wall, and this is allowed only up to K. A cell with X is never entered. Each situation is used only the first time.",
   "The first round in which the last cell appears gives the STEPS.",
   "In this round the last cell can appear with different numbers of broken walls. Take the smallest one."
  ],
  "complexity": "O(R · C · K) time and space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = sys.stdin.read().split()\n    rows, cols, k = int(data[0]), int(data[1]), int(data[2])\n    # a border of steel around the plan, all in one row\n    w = cols + 2\n    plan = 'X' * w + ''.join('X' + s + 'X' for s in data[3:3 + rows]) + 'X' * w\n    goal = rows * w + cols\n    layers = k + 1\n    # situation = cell * layers + broken walls\n    seen = bytearray(len(plan) * layers)\n    now = [(w + 1) * layers]\n    seen[now[0]] = 1\n    steps = 0\n    while now:\n        found = [x % layers for x in now if x // layers == goal]\n        if found:\n            print(steps, min(found))\n            return\n        nxt = []\n        for x in now:\n            cell, broken = divmod(x, layers)\n            for c in (cell + 1, cell - 1, cell + w, cell - w):\n                sign = plan[c]\n                if sign == 'X':\n                    continue\n                y = c * layers + broken\n                if sign == '#':\n                    if broken == k:\n                        continue\n                    y += 1\n                if not seen[y]:\n                    seen[y] = 1\n                    nxt.append(y)\n        now = nxt\n        steps += 1\n    print(-1)\n\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int rows = in.nextInt(), cols = in.nextInt(), k = in.nextInt();\n        String[] plan = new String[rows];\n        for (int i = 0; i < rows; i++) plan[i] = in.next();\n        int[][][] steps = new int[rows][cols][k + 1];\n        for (int[][] a : steps) for (int[] b : a) Arrays.fill(b, -1);\n        ArrayDeque<int[]> queue = new ArrayDeque<>();\n        steps[0][0][0] = 0;\n        queue.add(new int[]{0, 0, 0});\n        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};\n        while (!queue.isEmpty()) {\n            int[] x = queue.poll();\n            for (int d = 0; d < 4; d++) {\n                int r = x[0] + dr[d], c = x[1] + dc[d];\n                if (r < 0 || c < 0 || r >= rows || c >= cols || plan[r].charAt(c) == 'X') continue;\n                int broken = x[2] + (plan[r].charAt(c) == '#' ? 1 : 0);\n                if (broken > k || steps[r][c][broken] >= 0) continue;\n                steps[r][c][broken] = steps[x[0]][x[1]][x[2]] + 1;\n                queue.add(new int[]{r, c, broken});\n            }\n        }\n        int best = -1, walls = 0;\n        for (int b = 0; b <= k; b++) {\n            int s = steps[rows - 1][cols - 1][b];\n            if (s >= 0 && (best < 0 || s < best)) {\n                best = s;\n                walls = b;\n            }\n        }\n        System.out.println(best < 0 ? \"-1\" : best + \" \" + walls);\n    }\n}"
  }
 },
 {
  "slug": "the-tank-above-the-hostel",
  "title": "The tank above the hostel",
  "slot": "easy",
  "topic": "DP over hours, level, number of starts and the last letter",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "On the roof of a school hostel in Tumakuru there is a water tank. The water in it is measured in marks. Mark 0 means that the tank is empty, and mark L means that it is full. The water can never be below mark 0 or above mark L. When the night begins, the tank is empty.\n\nThe night has N hours. In every hour exactly one of three things happens, and the watchman Hemant writes one letter for it. He writes R if the pump runs and the water is one mark higher at the end of the hour. He writes F if the taps are used and the water is one mark lower at the end of the hour. He writes S if the water is at the same mark at the end of the hour as at the start. The pump runs only in the hours with the letter R.\n\nThe office sends a CHART, a row of N characters for the N hours in order. The character 1 means that there is electricity in this hour, and 0 means that there is none. Without electricity the letter cannot be R.\n\nThe pump is old. It must be STARTED in every hour with the letter R that is the first hour of the night or comes directly after an hour with another letter. If it already ran in the hour before, it simply goes on. In one night it can be STARTED at most K times.\n\nIf the tank is full at the start of an hour, the letter of this hour cannot be S, because a full tank must be used at once.\n\nThe N letters of a night, written one after another, make a REPORT. A REPORT is TRUE if it breaks none of these rules and the water is exactly at mark E when the night ends.\n\nFind how many different TRUE REPORTS there are, and print this number modulo 1000000007.",
  "plain": "Count the words of N letters made of R, F and S. The level starts at 0. R makes it 1 higher, F makes it 1 lower, S keeps it. The level must always stay from 0 to L and must be E at the end. R is only allowed in hours where the chart has 1. S is not allowed when the level is L. The letters R stand in the word in groups of neighbours, and there may be at most K such groups.",
  "note": "K does not limit the number of letters R, it limits the number of groups of R that stand together. And S is forbidden only when the tank is full at the start of the hour. It is fine to reach the full mark with R, even in the last hour.",
  "input": "Line 1: N, the number of hours.\nLine 2: L, the mark of the full tank.\nLine 3: E, the mark at the end of the night.\nLine 4: K, the largest number of times that the pump can be STARTED.\nLine 5: the CHART, N characters 0 or 1 without spaces.",
  "output": "One integer, the number of TRUE REPORTS modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 2000\n1 ≤ L ≤ 30, 0 ≤ E ≤ L, 0 ≤ K ≤ 20",
  "explain": "The night has 5 hours, L = 3, E = 2, K = 1, and the CHART is 11101. There is no electricity in hour 4.\nThe pump can be STARTED only once, so all letters R must stand together.\nWith two letters R and no F the water ends at mark 2. The two R can be in the hours 1, 2 or 2, 3. This gives RRSSS and SRRSS.\nWith three letters R one F is needed. The R must be in the hours 1, 2, 3. Then the tank is full, so hour 4 cannot be S. This gives only RRRFS.\nA REPORT like RSRSS is not TRUE, because the pump is STARTED two times. So the answer is 3.",
  "tests": [
   {
    "input": "5\n3\n2\n1\n11101",
    "output": "3"
   },
   {
    "input": "5\n1\n0\n2\n11011",
    "output": "6"
   }
  ],
  "approach": [
   "Think about what you must know after some hours to continue: the mark of the water, how often the pump was STARTED, and if the last letter was R.",
   "Keep one table for “the last letter was R” and one for “the last letter was not R”. Each has an entry for every number of starts and every mark. At the start only 0 starts and mark 0 have 1 way, with no R before.",
   "The letters F and S lead to the table “not R” with the same number of starts. F takes the ways from the mark above, S from the same mark, but not for mark L.",
   "The letter R needs electricity and takes the ways from the mark below. After another R the number of starts stays the same. After F, S or at the beginning it grows by 1.",
   "After N hours add the entries of mark E for all numbers of starts from 0 to K, in both tables, and take the remainder."
  ],
  "complexity": "O(N · L · K) time, O(L · K) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    n, top, end, k = map(int, data[:4])\n    chart = data[4]\n    mod = 1000000007\n    zero = [0] * (top + 1)\n    run = [zero] * (k + 1)                  # the last letter was R\n    rest = [zero] * (k + 1)                 # it was not R\n    rest[0] = [1] + [0] * top\n    for c in chart:\n        new_run = [zero] * (k + 1)\n        new_rest = []\n        for s in range(k + 1):\n            a, b = run[s], rest[s]\n            both = [x + y for x, y in zip(a, b)]\n            row = [(x + y) % mod for x, y in zip(both, both[1:])]     # S and F\n            row.append(0)\n            new_rest.append(row)\n            if c == '1' and s:\n                old = rest[s - 1]\n                new_run[s] = [0] + [(x + y) % mod for x, y in zip(a[:top], old)]\n        run, rest = new_run, new_rest\n    print(sum(run[s][end] + rest[s][end] for s in range(k + 1)) % mod)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), top = in.nextInt(), end = in.nextInt(), k = in.nextInt();\n        String chart = in.next();\n        long mod = 1000000007L;\n        long[][] run = new long[k + 1][top + 1], rest = new long[k + 1][top + 1];\n        rest[0][0] = 1;\n        for (int h = 0; h < n; h++) {\n            long[][] newRun = new long[k + 1][top + 1], newRest = new long[k + 1][top + 1];\n            for (int s = 0; s <= k; s++) {\n                for (int x = 0; x <= top; x++) {\n                    if (x < top)\n                        newRest[s][x] = (run[s][x] + rest[s][x] + run[s][x + 1] + rest[s][x + 1]) % mod;\n                    if (x > 0 && s > 0 && chart.charAt(h) == '1')\n                        newRun[s][x] = (run[s][x - 1] + rest[s - 1][x - 1]) % mod;\n                }\n            }\n            run = newRun;\n            rest = newRest;\n        }\n        long answer = 0;\n        for (int s = 0; s <= k; s++) answer += run[s][end] + rest[s][end];\n        System.out.println(answer % mod);\n    }\n}"
  }
 },
 {
  "slug": "paint-on-the-round-tank",
  "title": "Paint on the round tank",
  "slot": "easy",
  "topic": "Difference array in two dimensions",
  "reported": {
   "when": "4 January 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/7483679/"
  },
  "statement": "A small factory in Haldia builds a round water tank. Its wall stands like a tall drum and is made of steel plates. The plates lie in R rows, one above the other, and each row has C plates around the tank. So the plates of a row form a circle: the columns have the numbers 1 to C, and to the right of column C comes column 1 again. The rows do not form a circle. Row 1 is at the top and row R is at the bottom.\n\nIn the office Ramesh keeps a table with one number for each plate, the LAYER of the plate. At the beginning every LAYER is 0. The workers do Q jobs, one after the other. A job is written as five numbers A, B, P, E and V. It touches the rows from A to B, both included. In each of these rows the worker starts at column P and goes to the right, plate by plate, until he has done column E, which is included. If P is larger than E, he passes column C on his way and goes on with column 1. If P and E are equal, he does only this one column. He never does a plate two times in the same job.\n\nFor every plate that a job touches, the number V is added to its LAYER. For painting V is larger than 0. For grinding V is smaller than 0, so the LAYER gets smaller. Ramesh does not check if the numbers make sense, so a LAYER in the table can also fall below 0. The paint is grey and dries in two hours.\n\nAfter the last job Ramesh looks for the largest LAYER in the whole table. Plates that were never touched are in the table too. Find the largest LAYER and the number of plates that have it.",
  "plain": "You have a table with R rows and C columns, full of zeros. The left and the right side are joined, like on a tube. Each job adds V to all cells of a rectangle, and the rectangle can go over the right edge and continue at column 1. After all jobs, print the largest value in the table and how many cells have it.",
  "note": "If P is larger than E, the job covers the columns P to C and also 1 to E, and not the columns between E and P. The largest LAYER can be 0 or even below 0.",
  "input": "Line 1: three integers R, C and Q.\nNext Q lines: five integers A, B, P, E and V each, one line for each job.",
  "output": "Two integers on one line with a space between them: the largest LAYER and the number of plates that have it.",
  "constraints": "1 ≤ R, C ≤ 500, 1 ≤ Q ≤ 200000\n1 ≤ A ≤ B ≤ R, 1 ≤ P, E ≤ C\n-1000 ≤ V ≤ 1000, V is not 0",
  "explain": "The tank has 3 rows and 4 columns, and there are 3 jobs.\nJob 1 adds 2 in the rows 1 and 2, in the columns 3, 4 and 1. Job 2 adds 3 in the rows 2 and 3, in the columns 1, 2 and 3.\nJob 3 adds 2 in row 3, in the columns 4, 1 and 2.\nThe table is now 2 0 2 2 in row 1, then 5 3 5 2 in row 2, then 5 5 3 2 in row 3.\nThe largest LAYER is 5, and 4 plates have it. The output is 5 4.",
  "tests": [
   {
    "input": "3 4 3\n1 2 3 1 2\n2 3 1 3 3\n3 3 4 2 2",
    "output": "5 4"
   },
   {
    "input": "2 5 3\n1 1 4 2 6\n1 2 5 1 -2\n2 2 1 5 3",
    "output": "6 2"
   }
  ],
  "approach": [
   "Changing every plate of every job is too slow: 200000 jobs with up to 250000 plates each.",
   "A job that goes over the edge is the same as two normal rectangles: columns P to C, and columns 1 to E.",
   "For a normal rectangle write only four numbers into a help table: +V where it begins, -V one column behind its right end, -V one row below its lower end, and +V where these two meet.",
   "After all jobs, add up the help table along each row from left to right, and then along each column from top to bottom. Now every cell has its real LAYER.",
   "Look at all cells once, find the largest number and count it."
  ],
  "complexity": "O(Q + R x C) time, O(R x C) space",
  "solution": {
   "python": "import sys\nfrom itertools import accumulate\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    rows, cols, q = data[0], data[1], data[2]\n    d = [[0] * (cols + 2) for _ in range(rows + 2)]\n    for i in range(3, 3 + 5 * q, 5):\n        a, b, p, e, v = data[i:i + 5]\n        top, low = d[a], d[b + 1]\n        top[p] += v\n        top[e + 1] -= v\n        low[p] -= v\n        low[e + 1] += v\n        if p > e:\n            top[1] += v\n            top[cols + 1] -= v\n            low[1] -= v\n            low[cols + 1] += v\n    now = [0] * cols\n    best, count = -10 ** 18, 0\n    for i in range(1, rows + 1):\n        change = accumulate(d[i][1:cols + 1])\n        now = [x + y for x, y in zip(now, change)]\n        m = max(now)\n        if m > best:\n            best, count = m, 0\n        if m == best:\n            count += now.count(m)\n    print(best, count)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static int[][] d;\n\n    static void add(int a, int b, int p, int e, int v) {\n        d[a][p] += v;\n        d[a][e + 1] -= v;\n        d[b + 1][p] -= v;\n        d[b + 1][e + 1] += v;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        int[] x = new int[5];\n        for (int i = 0; i < 3; i++) {\n            in.nextToken();\n            x[i] = (int) in.nval;\n        }\n        int rows = x[0], cols = x[1], q = x[2];\n        d = new int[rows + 2][cols + 2];\n        while (q-- > 0) {\n            for (int i = 0; i < 5; i++) {\n                in.nextToken();\n                x[i] = (int) in.nval;\n            }\n            if (x[2] <= x[3]) {\n                add(x[0], x[1], x[2], x[3], x[4]);\n            } else {\n                add(x[0], x[1], x[2], cols, x[4]);\n                add(x[0], x[1], 1, x[3], x[4]);\n            }\n        }\n        int best = Integer.MIN_VALUE, count = 0;\n        for (int i = 1; i <= rows; i++) {\n            for (int j = 1; j <= cols; j++) {\n                d[i][j] += d[i - 1][j] + d[i][j - 1] - d[i - 1][j - 1];\n                if (d[i][j] > best) {\n                    best = d[i][j];\n                    count = 0;\n                }\n                if (d[i][j] == best) count++;\n            }\n        }\n        System.out.println(best + \" \" + count);\n    }\n}"
  }
 },
 {
  "slug": "umpires-for-three-grounds",
  "title": "Umpires for three grounds",
  "slot": "easy",
  "topic": "DP over how many were sent",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A sports club in Kota has three grounds, the NORTH ground, the LAKE ground and the FORT ground. On the first Sunday of the month there are cricket matches on all three grounds, and N umpires have promised to come. The NORTH ground needs exactly A umpires, the LAKE ground exactly B umpires and the FORT ground exactly C umpires. The club has invited just the right number of people, so A + B + C is equal to N.\n\nEach umpire travels from his own home. Vikram is the secretary of the club. For every umpire he has a line with three bus fares in rupees: the fare to the NORTH ground, the fare to the LAKE ground and the fare to the FORT ground. For some homes there is no bus to a ground. Then the number -1 stands in the line instead of the fare, and this umpire cannot be sent to that ground at all. This -1 is only a sign and not a fare, so it never makes the BILL smaller. A fare of 0 is possible, for a man who lives beside the ground.\n\nA PLAN says for every umpire to which one of the three grounds he goes. An umpire goes to one ground only and stays there the whole day. A PLAN is COMPLETE if every ground gets exactly the number of umpires that it needs, and if no umpire is sent to a ground without a bus for him.\n\nThe club pays for each umpire the fare to the ground where he is sent, and nothing else. The BILL of a COMPLETE PLAN is the sum of these N fares. Vikram first tried to send each man to his cheapest ground, but then one ground had too many umpires.\n\nFind the smallest BILL of a COMPLETE PLAN. If there is no COMPLETE PLAN, the answer is -1.",
  "plain": "There are N people and three places. Exactly A people must go to the first place, B to the second and C to the third. For each person you know the price for each place, and -1 means that he cannot go there. Find the smallest total price, or -1 if it cannot be done.",
  "note": "-1 is not a price. If you add it like a number, the total becomes too small. And sending everybody to his cheapest place and repairing it later in a simple way does not always give the smallest BILL.",
  "input": "Line 1: three integers A, B and C. The number of umpires is N = A + B + C.\nNext N lines: three integers each, the fares of one umpire to the NORTH, the LAKE and the FORT ground, or -1 where there is no bus.",
  "output": "One integer, the smallest BILL, or -1.",
  "constraints": "0 ≤ A, B, C and 1 ≤ N ≤ 60\n0 ≤ fare ≤ 1000000",
  "explain": "The cheapest ground for each umpire is NORTH, LAKE, FORT, LAKE, NORTH. Then LAKE has 2 umpires and FORT has only 1, so this PLAN is not COMPLETE.\nSend the umpires 1 and 5 to NORTH for 15 + 5 = 20.\nSend umpire 4 to LAKE for 5, and send the umpires 2 and 3 to FORT for 44 + 13 = 57.\nThe BILL is 20 + 5 + 57 = 82, and no COMPLETE PLAN is cheaper.",
  "tests": [
   {
    "input": "2 1 2\n15 53 56\n-1 13 44\n44 33 13\n13 5 60\n5 18 54",
    "output": "82"
   },
   {
    "input": "1 1 1\n5 -1 -1\n-1 7 3\n9 -1 -1",
    "output": "-1"
   }
  ],
  "approach": [
   "Trying all plans is impossible, because each umpire has 3 choices and there are up to 60 umpires.",
   "Take the umpires in the order of the list. After the first i of them, it is only important how many went to NORTH and how many to LAKE. All others went to FORT.",
   "Keep a table: for each pair (sent to NORTH, sent to LAKE), the smallest total fare up to now.",
   "The next umpire can go to each of the three grounds where he has a bus and where a place is still free. Update the table with the cheaper total.",
   "After the last umpire, look at the pair (A, B). If it was never reached, the answer is -1."
  ],
  "complexity": "O(N · A · B) time, O(A · B) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    a, b, c = data[0], data[1], data[2]\n    n = a + b + c\n    table = {(0, 0): 0}\n    for i in range(n):\n        north, lake, fort = data[3 + 3 * i:6 + 3 * i]\n        new = {}\n        for (x, y), cost in table.items():\n            z = i - x - y\n            options = []\n            if north >= 0 and x < a:\n                options.append(((x + 1, y), cost + north))\n            if lake >= 0 and y < b:\n                options.append(((x, y + 1), cost + lake))\n            if fort >= 0 and z < c:\n                options.append(((x, y), cost + fort))\n            for key, total in options:\n                if key not in new or total < new[key]:\n                    new[key] = total\n        table = new\n    print(table.get((a, b), -1))\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();\n        int n = a + b + c;\n        long none = Long.MAX_VALUE / 4;\n        long[][] table = new long[a + 1][b + 1];\n        for (long[] row : table) Arrays.fill(row, none);\n        table[0][0] = 0;\n        for (int i = 0; i < n; i++) {\n            long north = in.nextLong(), lake = in.nextLong(), fort = in.nextLong();\n            long[][] next = new long[a + 1][b + 1];\n            for (long[] row : next) Arrays.fill(row, none);\n            for (int x = 0; x <= a; x++)\n                for (int y = 0; y <= b && x + y <= i; y++) {\n                    long cost = table[x][y];\n                    if (cost == none) continue;\n                    if (north >= 0 && x < a) next[x + 1][y] = Math.min(next[x + 1][y], cost + north);\n                    if (lake >= 0 && y < b) next[x][y + 1] = Math.min(next[x][y + 1], cost + lake);\n                    if (fort >= 0 && i - x - y < c) next[x][y] = Math.min(next[x][y], cost + fort);\n                }\n            table = next;\n        }\n        System.out.println(table[a][b] == none ? -1 : table[a][b]);\n    }\n}"
  }
 },
 {
  "slug": "stalls-around-the-pond",
  "title": "Stalls around the pond",
  "slot": "easy",
  "topic": "Products from the front and from the back, remainders",
  "reported": {
   "when": "9 September 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8512263/"
  },
  "statement": "Every winter a market opens around the round pond of Alwar. The N stalls stand in a circle and have the numbers 1 to N in this order. After stall N comes stall 1 again, so every stall has exactly two neighbours, and stall 1 and stall N are neighbours. The water of the pond is cold and green.\n\nStall i sells A[i] different things. No thing is sold at two stalls. A BASKET is made by taking exactly one thing from every stall that is open on that day. Two BASKETS are different if at least one thing in them is different. So the number of different BASKETS of a day is found by multiplying the numbers of things of all open stalls.\n\nThe market runs for N days. On day i, stall i is painted. The smell of the paint is strong, so the two neighbours of stall i are closed on this day as well. All other stalls are open. On the next day the three stalls are dry, and they open again if the paint of that day does not close them.\n\nNandini writes one number for each day into her book, the NOTE of the day. The number of different BASKETS can be very long, so she divides it by M and writes only the remainder as the NOTE. The number M is printed on the cover of her book, and it is the same for all days. M is not always a prime number.\n\nAfter the last day Nandini looks for the smallest NOTE in the book. She also wants to know how many days have this smallest NOTE. Find these two numbers.",
  "plain": "N numbers stand in a circle. For each place i, multiply all numbers except the one at place i and its two neighbours, and take the remainder after dividing by M. This remainder is the NOTE of day i. Print the smallest NOTE and how many places have it.",
  "note": "You cannot multiply everything and then divide by the three closed stalls, because dividing does not work with remainders when M is not prime. Also, the stalls 1 and N are neighbours.",
  "input": "Line 1: N, the number of stalls.\nLine 2: M, the number on the cover of the book.\nNext N lines: one integer each, the numbers A[1], A[2], up to A[N].",
  "output": "Two integers on one line with a space between them: the smallest NOTE and the number of days that have it.",
  "constraints": "4 ≤ N ≤ 100000\n1 ≤ M ≤ 1000000000\n1 ≤ A[i] ≤ 1000000",
  "explain": "There are 5 stalls with 2, 3, 4, 5 and 6 things, and M = 12.\nOn day 1 the stalls 5, 1 and 2 are closed. The open ones give 4 x 5 = 20, and the NOTE is 8.\nDay 2: 5 x 6 = 30, NOTE 6. Day 3: 2 x 6 = 12, NOTE 0.\nDay 4: 2 x 3 = 6, NOTE 6. Day 5: 3 x 4 = 12, NOTE 0.\nThe smallest NOTE is 0, and two days have it. The output is 0 2.",
  "tests": [
   {
    "input": "5\n12\n2\n3\n4\n5\n6",
    "output": "0 2"
   },
   {
    "input": "6\n10\n3\n7\n1\n9\n3\n7",
    "output": "1 1"
   }
  ],
  "approach": [
   "On a day in the middle, the open stalls are a front part (1 to i - 2) and a back part (i + 2 to N).",
   "Walk once from the front and store the product of the first j stalls for every j, always as a remainder by M.",
   "Walk once from the back and store the product of the stalls from j to N in the same way.",
   "The NOTE of day i is front part times back part, and again the remainder. An empty part counts as 1.",
   "Day 1 and day N are special: on day 1 the open stalls are 3 to N - 1, and on day N they are 2 to N - 2. Multiply these two directly."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef product(part, m):\n    x = 1 % m\n    for v in part:\n        x = x * v % m\n    return x\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m = data[0], data[1]\n    a = data[2:2 + n]\n    front = [1 % m] * (n + 1)\n    for i in range(n):\n        front[i + 1] = front[i] * a[i] % m\n    back = [1 % m] * (n + 2)\n    for i in range(n - 1, -1, -1):\n        back[i] = back[i + 1] * a[i] % m\n    notes = [product(a[2:n - 1], m), product(a[1:n - 2], m)]\n    for i in range(1, n - 1):\n        notes.append(front[i - 1] * back[i + 2] % m)\n    low = min(notes)\n    print(low, notes.count(low))\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long m = (long) in.nval;\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n        }\n        long[] front = new long[n + 1], back = new long[n + 2];\n        front[0] = 1 % m;\n        for (int i = 0; i < n; i++) front[i + 1] = front[i] * a[i] % m;\n        back[n] = 1 % m;\n        back[n + 1] = 1 % m;\n        for (int i = n - 1; i >= 0; i--) back[i] = back[i + 1] * a[i] % m;\n        long low = Long.MAX_VALUE;\n        int days = 0;\n        for (int i = 0; i < n; i++) {\n            long note;\n            if (i == 0 || i == n - 1) {\n                note = 1 % m;\n                int from = i == 0 ? 2 : 1;\n                int to = i == 0 ? n - 2 : n - 3;\n                for (int j = from; j <= to; j++) note = note * a[j] % m;\n            } else {\n                note = front[i - 1] * back[i + 2] % m;\n            }\n            if (note < low) {\n                low = note;\n                days = 0;\n            }\n            if (note == low) days++;\n        }\n        System.out.println(low + \" \" + days);\n    }\n}"
  }
 },
 {
  "slug": "golden-tickets-on-the-rolls",
  "title": "Golden tickets on the rolls",
  "slot": "easy",
  "topic": "Build palindromes from their first half, binary search",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A small printing press at Sangli prints tickets for village fairs. The tickets come on long paper rolls, and every ticket has one whole number on it. For each roll the owner Harshad writes two numbers L and R in his book. The machine starts this roll with the number L, goes up by 1 each time, and stops after the number R has been printed. So every whole number from L to R is on exactly one ticket of this roll. The machine never prints a zero in front of a number.\n\nHarshad wants to give prizes, but he does not want to choose the winners by luck. He takes a ticket and reads its digits from the last one to the first one. If this gives the same row of digits as reading from the first one to the last one, he calls the ticket a MIRROR ticket. A ticket with only one digit is always a MIRROR ticket.\n\nThis would give too many prizes. So he also uses the LOAD of a ticket. It is the sum of all digits on the ticket. A digit that is there more than once is added every time that it is there. The thickness of the paper has nothing to do with the LOAD.\n\nA ticket is called GOLDEN if it is a MIRROR ticket and its LOAD can be divided by K without a remainder. The number K is the same for all rolls of this year. Different rolls can have some numbers in common, because they go to different villages. Then these are different tickets, and each of them can win.\n\nThe rolls are already packed, so nobody wants to look at the tickets one by one. Find how many GOLDEN tickets there are on all N rolls together.",
  "plain": "You get N ranges of numbers from L to R (both included). In each range, count the numbers that read the same from both sides (MIRROR) and have a digit sum (LOAD) that can be divided by K. Such a number is GOLDEN. Add the counts of all ranges and print the total. If a number is in two ranges, it counts two times.",
  "note": "Going through all numbers from L to R is far too slow, because R can be 1000000000000. And when the number of digits is odd, the digit in the middle is there only once, so do not add it two times.",
  "input": "Line 1: N, the number of rolls.\nLine 2: K, the number for the LOAD test.\nNext N lines: two integers L and R each, the first and the last number of a roll.",
  "output": "One integer, the number of GOLDEN tickets on all rolls together.",
  "constraints": "1 ≤ N ≤ 10000, 1 ≤ K ≤ 100\n1 ≤ L ≤ R ≤ 1000000000000",
  "explain": "K is 4. The MIRROR tickets of the first roll (120 to 215) are 121, 131, 141, 151, 161, 171, 181, 191, 202 and 212.\nTheir LOADS are 4, 5, 6, 7, 8, 9, 10, 11, 4 and 5. Only 121, 161 and 202 are GOLDEN, so this roll has 3.\nThe MIRROR tickets of the second roll (180 to 250) are 181, 191, 202, 212, 222, 232 and 242.\nTheir LOADS are 10, 11, 4, 5, 6, 7 and 8. Only 202 and 242 are GOLDEN, so this roll has 2.\nThere are two tickets with the number 202, one on each roll, and both count. The answer is 3 + 2 = 5.",
  "tests": [
   {
    "input": "2\n4\n120 215\n180 250",
    "output": "5"
   },
   {
    "input": "3\n3\n1 9\n10 40\n5 5",
    "output": "4"
   }
  ],
  "approach": [
   "The first half of a MIRROR number decides the whole number: 123 gives 123321 with 6 digits and 12321 with 5 digits.",
   "A number below 1000000000000 has at most 12 digits, so a half has at most 6 digits. That makes only about 2000000 MIRROR numbers in total. Build all of them, length by length, and they come out already sorted.",
   "The LOAD is two times the digit sum of the half. If the length is odd, take away the last digit of the half once, because it is the middle digit.",
   "Keep only the GOLDEN numbers in one sorted list.",
   "For a roll, find with binary search how many numbers of the list are at most R and how many are smaller than L. The difference is the count for this roll."
  ],
  "complexity": "O(√M + N log M) time, O(√M) space, where M is the largest R",
  "solution": {
   "python": "import sys\nfrom bisect import bisect_left, bisect_right\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    top = max(data[2:2 + 2 * n])\n    golden = []\n    for length in range(1, min(12, len(str(top))) + 1):\n        h = (length + 1) // 2\n        odd = length % 2\n        # all halves with h digits, and the digit sum of each\n        digits = [0]\n        for i in range(h):\n            digits = [a + b for a in range(10) for b in digits]\n        for x in range(10 ** (h - 1), 10 ** h):\n            if odd:\n                if (2 * digits[x] - x % 10) % k == 0:\n                    s = str(x)\n                    golden.append(int(s + s[:-1][::-1]))\n            elif 2 * digits[x] % k == 0:\n                s = str(x)\n                golden.append(int(s + s[::-1]))\n    total = 0\n    for i in range(2, 2 + 2 * n, 2):\n        total += bisect_right(golden, data[i + 1]) - bisect_left(golden, data[i])\n    print(total)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static long[] golden = new long[2000000];\n    static int size = 0;\n\n    static int below(long x) {\n        int lo = 0, hi = size;\n        while (lo < hi) {\n            int mid = (lo + hi) / 2;\n            if (golden[mid] < x) lo = mid + 1;\n            else hi = mid;\n        }\n        return lo;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        int k = Integer.parseInt(in.readLine().trim());\n        int first = 1;\n        for (int h = 1; h <= 6; h++) {\n            for (int odd = 1; odd >= 0; odd--) {\n                for (int half = first; half < first * 10; half++) {\n                    long value = half;\n                    int rest = odd == 1 ? half / 10 : half;\n                    int load = odd == 1 ? half % 10 : 0;\n                    while (rest > 0) {\n                        int d = rest % 10;\n                        value = value * 10 + d;\n                        load += 2 * d;\n                        rest /= 10;\n                    }\n                    if (load % k == 0) golden[size++] = value;\n                }\n            }\n            first *= 10;\n        }\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            StringTokenizer st = new StringTokenizer(in.readLine());\n            long low = Long.parseLong(st.nextToken());\n            long high = Long.parseLong(st.nextToken());\n            total += below(high + 1) - below(low);\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "happy-tokens-of-the-fair",
  "title": "Happy tokens of the fair",
  "slot": "easy",
  "topic": "Prefix counts of equal values, prime numbers, XOR",
  "reported": {
   "when": "16 October 2026",
   "source": "takeUforward, interview experience",
   "url": "https://takeuforward.org/blogs/interview-experience/infosys-sp-dse-off-campus-interview-experience-fresher-2026-batch"
  },
  "statement": "At the gate of the village fair near Virudhunagar every visitor gets a metal token. A number is cut into each token. The machine that cuts the numbers is old, so many tokens have the same number. In the evening N visitors stand in one queue in front of the stage, each with one token, and Sudhir calls out the prizes. The first visitor of the queue stands at place 1 and the last one at place N. The prizes are steel cups.\n\nA prize is always for two different visitors together. To see if two visitors win, Sudhir looks at the numbers x and y on their tokens and makes a third number, the MIX of x and y. He writes x and y in the binary system, one below the other, and puts zeros in front of the shorter one until both have the same length. Below each column he writes 1 if the two digits are different, and 0 if they are equal. The digits that he wrote are the MIX, again in the binary system. For example, 6 is 110 and 3 is 011, so the MIX is 101, which is 5. The MIX of two equal numbers is 0. In most programming languages this is the XOR of x and y.\n\nTwo visitors are a HAPPY PAIR if all three of these things are true. The MIX of their numbers is smaller than K. The sum of their numbers is a prime number, which is a whole number larger than 1 that can be divided only by 1 and by itself. And because friends often stand close together, the difference between their two places in the queue is at least G.\n\nOne visitor can be in many HAPPY PAIRS, but the same two visitors count only once, in whatever order you name them. Two visitors with equal numbers are still two visitors. Nobody leaves the queue or changes places.\n\nFind the number of HAPPY PAIRS.",
  "plain": "You have a list of N numbers. Count the pairs of places in the list that are at least G apart, where the XOR of the two numbers is smaller than K and their sum is prime. The MIX is the XOR, and a HAPPY PAIR is a pair that you count.",
  "note": "It is not enough to know how often each number comes, because the places decide too. Two tokens with the number 1 can be a HAPPY PAIR, because the MIX is 0 and 1 + 1 = 2 is prime.",
  "input": "Line 1: N, the number of visitors.\nLine 2: K, the number from the rule about the MIX.\nLine 3: G, the smallest difference between the two places.\nNext N lines: one integer each, the numbers on the tokens from place 1 to place N.",
  "output": "One integer, the number of HAPPY PAIRS.",
  "constraints": "1 ≤ G ≤ N ≤ 100000\n1 ≤ K ≤ 1024\n1 ≤ number on a token ≤ 1000",
  "explain": "The tokens are 1, 2, 6, 1, 4, 3 with K = 4 and G = 2.\nPlaces 1 and 4 have the numbers 1 and 1. The MIX is 0 and the sum 2 is prime. Places 2 and 4 have 2 and 1. The MIX is 3 and the sum is 3.\nPlaces 2 and 6 have 2 and 3. The MIX is 1 and the sum is 5.\nPlaces 1 and 2 have 1 and 2, but the places differ only by 1. The numbers 4 and 3 have the prime sum 7, but their MIX is 7, and this is not smaller than 4.\nNo other pair fits, so the answer is 3.",
  "tests": [
   {
    "input": "6\n4\n2\n1\n2\n6\n1\n4\n3",
    "output": "3"
   },
   {
    "input": "5\n16\n1\n10\n9\n10\n1\n7",
    "output": "6"
   }
  ],
  "approach": [
   "Trying all pairs of visitors is too slow. But there are only 1000 different numbers on the tokens.",
   "Before you look at the queue, write for each number x the list of its partners: all y with x XOR y smaller than K and x + y prime. No list is longer than a few hundred numbers.",
   "Walk along the queue. When you are at place j, the visitors at the places 1 to j - G are far enough away.",
   "Keep a count for each number, but only of these visitors. When you go one place forward, exactly one more visitor is far enough away, so add this one to the count.",
   "At place j, add up the counts of all partners of the number there. Each pair is found once, at its later place."
  ],
  "complexity": "O(V² + N x P) time, O(V²) space at most, where V = 1000 is the largest number and P is the longest list of partners",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, g = data[0], data[1], data[2]\n    a = data[3:3 + n]\n    prime = [True] * 2001\n    prime[0] = prime[1] = False\n    for i in range(2, 45):\n        if prime[i]:\n            for j in range(i * i, 2001, i):\n                prime[j] = False\n    have = sorted(set(a))\n    partners = {x: [y for y in have if prime[x + y] and x ^ y < k] for x in have}\n    count = [0] * 1001\n    get = count.__getitem__\n    total = 0\n    for j in range(g, n):\n        count[a[j - g]] += 1\n        total += sum(map(get, partners[a[j]]))\n    print(total)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static boolean prime(int s) {\n        if (s < 2) return false;\n        for (int d = 2; d * d <= s; d++) if (s % d == 0) return false;\n        return true;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        int g = (int) in.nval;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        int[][] partners = new int[1001][];\n        for (int x = 1; x <= 1000; x++) {\n            int[] list = new int[1000];\n            int size = 0;\n            for (int y = 1; y <= 1000; y++) {\n                if ((x ^ y) < k && prime(x + y)) list[size++] = y;\n            }\n            partners[x] = java.util.Arrays.copyOf(list, size);\n        }\n        int[] count = new int[1001];\n        long total = 0;\n        for (int j = g; j < n; j++) {\n            count[a[j - g]]++;\n            for (int y : partners[a[j]]) total += count[y];\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-ladder-of-the-climbing-club",
  "title": "The ladder of the climbing club",
  "slot": "easy",
  "topic": "Counting DP that remembers the last stride",
  "reported": {
   "when": "May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A climbing club in Sikar has a tall rope ladder in its hall. The ladder has N rungs, numbered from 1 at the bottom to N at the top. A climber begins on the floor, below rung 1, and the climb is over when the climber stands on rung N. The rungs are thin and stand very close together.\n\nThe ladder is climbed with PULLS. In one PULL of size X the climber goes up by exactly X rungs. From the floor a PULL of size X ends on rung X. The size of a PULL is a whole number from 1 to K, because nobody in the club can pull higher. The climber never goes down, and the last PULL must end exactly on rung N, not above it.\n\nLast winter M rungs were damaged. No PULL may end on a damaged rung, but it is fine to go over it. Rung N is always whole.\n\nThe trainer Ketaki has seen that lazy climbers always use the same muscles. So she made a rule of her own: two PULLS that come directly one after the other must not have the same size. The same size may come again later, if there is at least one other PULL between them.\n\nA PLAN is the list of the sizes of all PULLS from the floor to rung N, in the order in which they are made. A PLAN is called STRONG if it follows all these rules. Two PLANS with the same sizes in another order are two different PLANS. Ketaki wants to give every climber of the club a different STRONG PLAN.\n\nFind the number of STRONG PLANS, and print it modulo 1000000007.",
  "plain": "Count the ways to go from step 0 to step N with strides from 1 to K. Some steps are broken and you must not stand on them. You must not use the same stride two times directly in a row. The order of the strides matters. A PULL is one stride, and a STRONG PLAN is one correct way.",
  "note": "It is not enough to know how many ways lead to a rung. You also have to know the size of the last PULL, because it is forbidden for the next one. But trying every last size with every next size is too slow when K is 1000.",
  "input": "Line 1: N, the number of rungs.\nLine 2: K, the largest size of a PULL.\nLine 3: M, the number of damaged rungs.\nNext M lines: one integer each, the number of a damaged rung. All these numbers are different.",
  "output": "One integer, the number of STRONG PLANS modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 5000, 1 ≤ K ≤ 1000, 0 ≤ M ≤ N - 1\n1 ≤ number of a damaged rung ≤ N - 1",
  "explain": "There are 6 rungs, the largest PULL is 4, and rung 3 is damaged.\nWith two PULLS: 2, 4 and 4, 2 work. The PLAN 3, 3 is wrong, because it stands on rung 3 and has the same size twice.\nWith three PULLS: 1, 4, 1 and 1, 3, 2 and 2, 3, 1 work. For example 1, 3, 2 stands on the rungs 1, 4 and 6.\nThe PLAN 1, 2, 3 stands on rung 3, and 2, 2, 2 has the same size again and again.\nLonger PLANS do not work, so the answer is 5.",
  "tests": [
   {
    "input": "6\n4\n1\n3",
    "output": "5"
   },
   {
    "input": "7\n3\n2\n5\n1",
    "output": "3"
   }
  ],
  "approach": [
   "For every rung i and every size s count the PLANS that stand on i and had s as the last PULL.",
   "Such a PLAN comes from rung i - s, and its last PULL there was not s. So the count is all(i - s) minus the count of (i - s, s). This is one step, you do not have to add up all the other sizes.",
   "Here all(i) is the sum of the counts of rung i over all sizes. The floor has all = 1 and no last PULL.",
   "A damaged rung has the count 0 for every size.",
   "Go from the bottom to the top and take the remainder. The answer is all(N)."
  ],
  "complexity": "O(N · K) time, O(K²) space, because only the last K rungs are needed",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, k, m = data[0], data[1], data[2]\n    damaged = set(data[3:3 + m])\n    mod = 1000000007\n    none = [0] * (k + 1)\n    last = [none] * (n + 1)          # last[i][s]: PLANS that stand on i, last size s\n    total = [0] * (n + 1)\n    total[0] = 1\n    for i in range(1, n + 1):\n        if i not in damaged:\n            row = [0] + [(total[i - s] - last[i - s][s]) % mod for s in range(1, min(i, k) + 1)]\n            total[i] = sum(row) % mod\n            row += [0] * (k + 1 - len(row))\n            last[i] = row\n        if i > k:\n            last[i - k] = none       # too far below, never needed again\n    print(total[n])\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();\n        boolean[] damaged = new boolean[n + 1];\n        for (int i = 0; i < m; i++) damaged[in.nextInt()] = true;\n        int mod = 1000000007;\n        int[][] last = new int[n + 1][k + 1];\n        int[] total = new int[n + 1];\n        total[0] = 1;\n        for (int i = 1; i <= n; i++) {\n            if (damaged[i]) continue;\n            long sum = 0;\n            for (int s = 1; s <= k && s <= i; s++) {\n                int ways = total[i - s] - last[i - s][s];\n                if (ways < 0) ways += mod;\n                last[i][s] = ways;\n                sum += ways;\n            }\n            total[i] = (int) (sum % mod);\n        }\n        System.out.println(total[n]);\n    }\n}"
  }
 },
 {
  "slug": "rolls-in-the-tailors-cupboard",
  "title": "Rolls in the tailor’s cupboard",
  "slot": "easy",
  "topic": "Heap with old entries (least often used leaves)",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Zarina has a busy tailor shop in Tiruppur. She owns a very large number of cloth rolls, and each roll has its own number. All rolls are kept in a store behind the bus stop. In the shop there is only one small cupboard with C places, and one place holds one roll. In the morning the cupboard is empty.\n\nDuring the day N orders come, one after the other. Each order needs cloth from exactly one roll. If this roll is in the cupboard, Zarina cuts the cloth and puts the roll back in the cupboard. If it is not there, her helper must run to the store and bring it. This is called a FETCH. After a FETCH the roll gets a place in the cupboard too, even if it is never needed again.\n\nIt can happen that the cupboard is full when a FETCH is made. Then, before the new roll goes in, one roll of the cupboard is sent back to the store. The FAME of a roll is the number of orders of this day that have already needed it. The FAME of a roll never becomes smaller and never starts again from 0. If a roll goes back to the store and comes again later, all its earlier orders of the day still count. The colour of the cloth does not matter for the FAME.\n\nThe roll that must leave is always the one with the smallest FAME among the rolls that are in the cupboard. If several of them have this smallest FAME, then the one leaves whose last order was the longest time ago.\n\nThe helper wants more money, because he runs so often. Find the number of FETCHES of the whole day.",
  "plain": "A cupboard has room for C rolls and is empty at the start. N orders come, each needs one roll number. If the roll is not in the cupboard, it must be brought, and this is one FETCH. If the cupboard is full, first the roll with the smallest number of orders so far today (its FAME) goes out. If there is a tie, the one whose last order is the oldest goes out. Print the number of FETCHES.",
  "note": "The FAME is not lost when a roll goes back to the store. A roll that was needed three times and comes back has FAME 4 with the new order, not 1.",
  "input": "Line 1: N, the number of orders.\nLine 2: C, the number of places in the cupboard.\nNext N lines: one integer each, the number of the roll that this order needs, in the order of the day.",
  "output": "One integer, the number of FETCHES.",
  "constraints": "1 ≤ C ≤ N ≤ 200000\n1 ≤ number of a roll ≤ 1000000000",
  "explain": "The orders need the rolls 2, 4, 7, 2, 7, 9, 2, 9, 9, 2. There are 2 places. Rolls 2, 4 and 7 make 3 FETCHES. For roll 7 one must leave: 2 and 4 both have FAME 1, and roll 2 was used longer ago, so 2 leaves.\nOrder 4 needs roll 2 again, FETCH number 4. Rolls 4 and 7 both have FAME 1, and 4 is the older one, so 4 leaves. Roll 7 is inside for order 5.\nOrder 6 needs roll 9, FETCH number 5. Rolls 2 and 7 both have FAME 2 now, because roll 2 did not lose its first order. Roll 2 is the older one and leaves.\nOrder 7 needs roll 2, FETCH number 6, and roll 9 with FAME 1 leaves. Order 8 needs roll 9, FETCH number 7, and roll 7 with FAME 2 leaves, because roll 2 has FAME 3.\nThe last two orders find 9 and 2 in the cupboard. The answer is 7.",
  "tests": [
   {
    "input": "10\n2\n2\n4\n7\n2\n7\n9\n2\n9\n9\n2",
    "output": "7"
   },
   {
    "input": "4\n1\n5\n5\n6\n5",
    "output": "3"
   }
  ],
  "approach": [
   "Remember for each roll its FAME and the time of its last order. Also remember which rolls are in the cupboard.",
   "Looking at the whole cupboard for every FETCH is too slow. Use a heap that gives the roll with the smallest pair (FAME, time of the last order).",
   "Do not try to change old entries in the heap. After every order just push a new entry for the roll.",
   "When a roll must leave, take the smallest entry. If its time is not the last order time of that roll any more, it is an old entry. Throw it away and take the next one.",
   "Every order pushes one entry and every entry is taken at most once, so the work stays small."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, c = data[0], data[1]\n    fame = {}\n    last = {}\n    inside = set()\n    heap = []\n    fetches = 0\n    for time in range(n):\n        roll = data[2 + time]\n        if roll not in inside:\n            fetches += 1\n            if len(inside) == c:\n                while True:\n                    f, t, old = heappop(heap)\n                    if last[old] == t:\n                        break\n                inside.remove(old)\n            inside.add(roll)\n        fame[roll] = fame.get(roll, 0) + 1\n        last[roll] = time\n        heappush(heap, (fame[roll], time, roll))\n    print(fetches)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int c = (int) in.nval;\n        Map<Integer, Integer> fame = new HashMap<>(), last = new HashMap<>();\n        Set<Integer> inside = new HashSet<>();\n        PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));\n        int fetches = 0;\n        for (int time = 0; time < n; time++) {\n            in.nextToken();\n            int roll = (int) in.nval;\n            if (!inside.contains(roll)) {\n                fetches++;\n                if (inside.size() == c) {\n                    int[] e = heap.poll();\n                    while (last.get(e[2]) != e[1]) e = heap.poll();\n                    inside.remove(e[2]);\n                }\n                inside.add(roll);\n            }\n            int f = fame.merge(roll, 1, Integer::sum);\n            last.put(roll, time);\n            heap.add(new int[]{f, time, roll});\n        }\n        System.out.println(fetches);\n    }\n}"
  }
 },
 {
  "slug": "cloth-letters-in-pairs",
  "title": "Cloth letters in pairs",
  "slot": "easy",
  "topic": "Bitmask of odd letters, counting in a hash map",
  "reported": {
   "when": "23 April 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A tailor shop in Solapur sews names on school bags. Each order is one word in small letters, and for each letter of the word a piece of cloth in the shape of this letter is cut. The N orders of today hang on a line, and each has its own hook. The same word can hang on several hooks, and these are different orders. The cloth is dark green.\n\nSome customers never come back, so Jaya has an idea. She takes the letters of two orders that hang on different hooks and mixes them on her table. Then she tries to put all these letters into one line, so that the line reads the same from left to right and from right to left. She must use every letter of both orders, and she cannot add any other letter. The letters can stand in any order. The order that they had in the two words is not important any more. A line with this property is called a MIRROR.\n\nShe likes some surprise in her work, so she never puts two orders together that begin with the same letter. Two orders are called a MATCH if their first letters are different and a MIRROR can be made from all their letters together. For example, “abc” and “cab” are a MATCH, because “abccba” uses all six letters and reads the same both ways. The words “ab” and “aab” are not a MATCH. Their letters could make “ababa”, but both words begin with the letter a.\n\nIt does not matter which of the two orders she takes first, so two orders make at most one MATCH. One order can be in many MATCHES, because Jaya only counts them today and sews tomorrow.\n\nFind the number of MATCHES among the N orders.",
  "plain": "You have N words. Count the pairs of different positions where the two words begin with different letters, and where all the letters of both words together can be arranged into a palindrome. A palindrome reads the same from both sides, and here it is called a MIRROR.",
  "note": "It does not matter if the words themselves read the same both ways, or if the words joined one behind the other do. Only the letters count. One kind of letter, but not more than one, may come an odd number of times.",
  "input": "Line 1: N, the number of orders.\nNext N lines: one word each, only small letters a to z.",
  "output": "One integer, the number of MATCHES.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ length of a word, total length of all words ≤ 500000",
  "explain": "The orders are abc, cab, ba, bab and a.\nabc and cab make abccba. abc and ba make abcba. cab and ba make abcba too. ba and a make aba. bab and a make baab.\nba and bab could make babab, but both begin with b, so they are not a MATCH.\nNo MIRROR can be made from any other pair. For example, abc and bab give the letters a, a, b, b, b, c, and no line of all six reads the same both ways.\nThe answer is 5.",
  "tests": [
   {
    "input": "5\nabc\ncab\nba\nbab\na",
    "output": "5"
   },
   {
    "input": "4\nmoon\nnoon\non\nx",
    "output": "1"
   }
  ],
  "approach": [
   "A line can be a MIRROR only if every letter has a partner on the other side. At most one letter, the one in the middle, can be without a partner.",
   "So for each word you need only the set of letters that come an odd number of times. Store it as a number with 26 bits.",
   "Two words fit if their numbers are equal, or if they differ in exactly one bit.",
   "Walk over the words. A hash table tells how often each number came before. Look up the number itself and the 26 numbers with one bit changed.",
   "Count all pairs like this. Then count in the same way only the pairs with the same first letter, and take them away."
  ],
  "complexity": "O(T + 26 x N) time, O(N) space, where T is the total length of all words",
  "solution": {
   "python": "import sys\n\ndef pairs(keys):\n    count = {}\n    for x in keys:\n        count[x] = count.get(x, 0) + 1\n    total = 0\n    bits = [1 << b for b in range(26)]\n    get = count.get\n    for x, c in count.items():\n        total += c * (c - 1) // 2\n        for b in bits:\n            if not x & b:\n                d = get(x | b)\n                if d:\n                    total += c * d\n    return total\n\ndef main():\n    data = sys.stdin.read().split()\n    n = int(data[0])\n    bit = {chr(97 + i): 1 << i for i in range(26)}\n    keys = []\n    first = []\n    for w in data[1:1 + n]:\n        x = 0\n        for ch in w:\n            x ^= bit[ch]\n        keys.append(x)\n        first.append((ord(w[0]) - 96) << 26 | x)\n    print(pairs(keys) - pairs(first))\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static long pairs(long[] keys) {\n        Map<Long, Integer> count = new HashMap<>();\n        long total = 0;\n        for (long x : keys) {\n            total += count.getOrDefault(x, 0);\n            for (int b = 0; b < 26; b++) total += count.getOrDefault(x ^ (1L << b), 0);\n            count.merge(x, 1, Integer::sum);\n        }\n        return total;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        long[] keys = new long[n], first = new long[n];\n        for (int i = 0; i < n; i++) {\n            String w = in.readLine().trim();\n            long x = 0;\n            for (int j = 0; j < w.length(); j++) x ^= 1L << (w.charAt(j) - 'a');\n            keys[i] = x;\n            first[i] = ((long) (w.charAt(0) - 'a') << 26) | x;\n        }\n        System.out.println(pairs(keys) - pairs(first));\n    }\n}"
  }
 },
 {
  "slug": "the-onion-board",
  "title": "The onion board",
  "slot": "easy",
  "topic": "Sliding window with counts in a hash map",
  "reported": {
   "when": "9 September 2026",
   "source": "LeetCode Discuss",
   "url": "https://leetcode.com/discuss/post/8512263/"
  },
  "statement": "In the market yard of Morena hangs a board for the onion trade. It has one line for each of the last N days, from the oldest day at the top to the newest day at the bottom. On a day when the yard was OPEN, the line shows the price of one sack in rupees, which is at least 1. On a day when the yard was closed, the line shows 0. The board does not say why the yard was closed.\n\nVinod has a theory about these prices. He says that a price often comes back a little later with a fixed step, up or down. To test it, he chose two numbers, D and K. The number D is the step, and it can also be 0. The number K tells how long he wants to wait.\n\nHe takes two different OPEN days. The WAIT between them is counted only in OPEN days: the next OPEN day after the earlier day has the WAIT 1, the OPEN day after that has the WAIT 2, and so on. Closed days between them are not counted, so they do not make the WAIT longer. Vinod drinks his tea without sugar.\n\nTwo OPEN days are an ECHO if two things are true. The WAIT from the earlier day to the later day is at most K. The prices of the two days differ by exactly D rupees, and it does not matter which of the two prices is higher. If D is 0, the two prices must be equal. A closed day is never part of an ECHO. One OPEN day can be part of many ECHOES, and each ECHO is counted once.\n\nFind the number of ECHOES on the board.",
  "plain": "First throw away all zeros from the list. Then count the pairs of places that are at most K apart and whose numbers differ by exactly D. An ECHO is such a pair, and the WAIT is the distance between the two places after the zeros are gone.",
  "note": "Closed days do not count for the distance, so two days can be far from each other on the board and still have a small WAIT. If D is 0, do not count a pair two times.",
  "input": "Line 1: N, the number of days on the board.\nLine 2: K, the longest WAIT that is allowed.\nLine 3: D, the step between the two prices.\nNext N lines: one integer each, the lines of the board from the oldest day to the newest day.",
  "output": "One integer, the number of ECHOES.",
  "constraints": "1 ≤ K ≤ N ≤ 100000\n0 ≤ D ≤ 1000000000\n0 ≤ number on the board ≤ 1000000000",
  "explain": "The board shows 10, 0, 13, 0, 0, 10, 16, 13 with K = 2 and D = 3. The OPEN days show 10, 13, 10, 16, 13.\nWAIT 1: the prices 10 and 13, then 13 and 10, then 16 and 13 differ by 3. These are 3 ECHOES. The prices 10 and 16 differ by 6.\nWAIT 2: the first 13 and the 16 differ by 3, and so do the second 10 and the last 13. These are 2 more.\nThe first 10 and the last 13 also differ by 3, but the WAIT is 4, and this is too long.\nThe answer is 3 + 2 = 5.",
  "tests": [
   {
    "input": "8\n2\n3\n10\n0\n13\n0\n0\n10\n16\n13",
    "output": "5"
   },
   {
    "input": "6\n3\n0\n4\n4\n0\n4\n9\n4",
    "output": "5"
   }
  ],
  "approach": [
   "Remove the closed days. Now the WAIT between two days is simply the difference of their places in the new list.",
   "Walk over the list. For each day, only the K days before it can be its partner.",
   "Keep a hash table that tells how often each price comes in these last K days.",
   "For the price p of today, add the count of p - D and the count of p + D. If D is 0, these two are the same, so add only one of them.",
   "Then put today into the table, and take out the day that is now too old."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, d = data[0], data[1], data[2]\n    price = [x for x in data[3:3 + n] if x]\n    count = {}\n    total = 0\n    for i, x in enumerate(price):\n        if i > k:\n            count[price[i - k - 1]] -= 1\n        total += count.get(x - d, 0)\n        if d:\n            total += count.get(x + d, 0)\n        count[x] = count.get(x, 0) + 1\n    print(total)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int k = (int) in.nval;\n        in.nextToken();\n        int d = (int) in.nval;\n        int[] price = new int[n];\n        int m = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval;\n            if (x != 0) price[m++] = x;\n        }\n        Map<Integer, Integer> count = new HashMap<>();\n        long total = 0;\n        for (int i = 0; i < m; i++) {\n            if (i > k) count.merge(price[i - k - 1], -1, Integer::sum);\n            total += count.getOrDefault(price[i] - d, 0);\n            if (d != 0) total += count.getOrDefault(price[i] + d, 0);\n            count.merge(price[i], 1, Integer::sum);\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-flag-rope-of-the-fair",
  "title": "The flag rope of the fair",
  "slot": "easy",
  "topic": "Sliding window",
  "reported": {
   "when": "January 2026, on campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Every year in January there is a big fair in a village near Palani. This year a long rope with flags lies in the store room. The flags hang side by side, and each flag is red or yellow. In the list of the store keeper the rope is written as a word of the letters R and Y, from the left end to the right end.\n\nKusum has to decorate the gate. She will cut out one PIECE of the rope and hang it there. A PIECE is a group of flags that hang side by side on the rope without any flag missing between them. It can also be the whole rope. The order of the flags in the PIECE stays as it is, and only one PIECE is used.\n\nThe village has an old custom about colours. A PIECE is called LIVELY if no two neighbouring flags in it have the same colour. A PIECE is called FAIR if the number of red flags in it is the same as the number of yellow flags. Kusum can hang only a PIECE that is LIVELY and also FAIR. The first flag can be red or yellow, nobody minds.\n\nThere is a pot with colour in the store room. With it Kusum can paint a red flag yellow or a yellow flag red. There is enough colour to paint at most K flags. She may paint flags before or after she cuts the rope, this makes no difference, and only the flags of the PIECE are important in the end. The wind on that day is strong, but the rope is good.\n\nFind the largest number of flags in a PIECE that Kusum can hang at the gate. If no PIECE can be used, the answer is 0.",
  "plain": "You have a word of R and Y. Choose some neighbouring letters. You may change at most K of them, R to Y or Y to R. After that the letters must alternate, like RYRY or YRYR, with as many R as Y. Find the length of the longest group for which this is possible. LIVELY means alternating, FAIR means equally many of both colours.",
  "note": "A LIVELY PIECE with an odd number of flags is not FAIR. Also, there are two possible patterns, one that starts with R and one that starts with Y, and you must look at both.",
  "input": "Line 1: K, the largest number of flags that can be painted.\nLine 2: the rope, a word of the letters R and Y, without spaces.",
  "output": "One integer, the largest number of flags in the PIECE, or 0.",
  "constraints": "1 ≤ number of flags on the rope ≤ 100000\n0 ≤ K ≤ 100000",
  "explain": "Kusum can paint 2 flags. Take the flags 4 to 9: R Y R R R R.\nPaint the flags 7 and 9 yellow. Now the PIECE is R Y R Y R Y. It is LIVELY, and it is FAIR with 3 red and 3 yellow flags.\nThe flags 4 to 10 can also be made LIVELY with the same 2 flags. But then there are 4 red and 3 yellow flags, so this PIECE is not FAIR.\nNo group of 8 flags can be made LIVELY with 2 painted flags. The answer is 6.",
  "tests": [
   {
    "input": "2\nRYRRYRRRRRRR",
    "output": "6"
   },
   {
    "input": "0\nRRYYRR",
    "output": "2"
   }
  ],
  "approach": [
   "Write the pattern RYRYRY... under the whole rope. A PIECE follows this pattern, or it follows the opposite pattern YRYRYR...",
   "For one pattern, mark every flag that is different from it. These flags must be painted.",
   "Now find the longest group of neighbours with at most K marked flags. Move the right end forward, and move the left end only when there are more than K marks inside.",
   "Do this for both patterns and take the longer group.",
   "If its length is odd, leave out one flag at the end. Then both colours come equally often. An alternating group of even length is always FAIR."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef longest(marks, k):\n    left = inside = best = 0\n    for right, m in enumerate(marks):\n        inside += m\n        while inside > k:\n            inside -= marks[left]\n            left += 1\n        if right - left + 1 > best:\n            best = right - left + 1\n    return best\n\ndef main():\n    data = sys.stdin.read().split()\n    k, rope = int(data[0]), data[1]\n    first = [int(c != 'RY'[i % 2]) for i, c in enumerate(rope)]\n    second = [1 - m for m in first]\n    best = max(longest(first, k), longest(second, k))\n    print(best - best % 2)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static int longest(String rope, int k, int shift) {\n        int left = 0, inside = 0, best = 0;\n        for (int right = 0; right < rope.length(); right++) {\n            if (rope.charAt(right) != \"RY\".charAt((right + shift) % 2)) inside++;\n            while (inside > k) {\n                if (rope.charAt(left) != \"RY\".charAt((left + shift) % 2)) inside--;\n                left++;\n            }\n            best = Math.max(best, right - left + 1);\n        }\n        return best;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int k = Integer.parseInt(in.readLine().trim());\n        String rope = in.readLine().trim();\n        int best = Math.max(longest(rope, k, 0), longest(rope, k, 1));\n        System.out.println(best - best % 2);\n    }\n}"
  }
 },
 {
  "slug": "the-train-that-was-cut",
  "title": "The train that was cut",
  "slot": "easy",
  "topic": "Finding the cut, two pointers on two sorted parts",
  "reported": {
   "when": "5 May 2026",
   "source": "GeeksforGeeks, interview experience",
   "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
  },
  "statement": "A goods train with N wagons stood in the yard of Katni. All wagons had different weights, and they stood in rising order: the lightest wagon was the first one behind the engine, and every wagon was heavier than the one before it.\n\nIn the night a new driver needed free space at the gate. He cut the row of wagons at one place, so there were two pieces, and each piece had at least one wagon. Then he pushed the back piece to the front, directly behind the engine, and joined the front piece to its end. Inside each piece the wagons kept their old order. Firoz, the yard master, sees the row only now, in the morning. Nobody wrote down where the cut was made. The rain has stopped, and the rails are still wet.\n\nFiroz must test the new scale of the yard. For one test he puts exactly two wagons on the scale. Because of the long cable of the scale, one of them must come from the piece that was pushed to the front, and the other one from the piece that was joined to its end. Two wagons of the same piece are not possible in one test.\n\nA test is called USEFUL if the weights of the two wagons together are at least L and at most R. Lighter pairs do not move the needle, and heavier pairs can break the scale. Two tests are different if at least one of the two wagons is different. It does not matter which wagon rolls onto the scale first, so the same two wagons are only one test.\n\nFind the number of different USEFUL tests that Firoz can do.",
  "plain": "A strictly rising list was cut into two pieces and the pieces changed places. You get the list after this. Count the pairs with one number from each piece whose sum is from L to R, both ends included. You have to find the place of the cut by yourself.",
  "note": "Two wagons of the same piece never count, even if their sum fits. The sums L and R themselves are fine.",
  "input": "Line 1: N, the number of wagons.\nLine 2: two integers L and R.\nNext N lines: one integer each, the weights of the wagons as they stand now, beginning directly behind the engine.",
  "output": "One integer, the number of different USEFUL tests.",
  "constraints": "2 ≤ N ≤ 100000\n1 ≤ L ≤ R ≤ 2000000000\n1 ≤ weight ≤ 1000000000",
  "explain": "The row is 40, 55, 70, 10, 25, 30 with L = 50 and R = 80. The pieces are 40, 55, 70 and 10, 25, 30.\nThe wagon 40 fits with 10, 25 and 30. The sums are 50, 65 and 70.\nThe wagon 55 fits with 10 and 25. The sums are 65 and 80. With 30 the sum is 85, and this is too much.\nThe wagon 70 fits only with 10. The sum is 80.\nTogether 3 + 2 + 1 = 6. The pair 25 and 30 has the sum 55, but both wagons are from the same piece.",
  "tests": [
   {
    "input": "6\n50 80\n40\n55\n70\n10\n25\n30",
    "output": "6"
   },
   {
    "input": "5\n30 41\n21\n1\n9\n14\n20",
    "output": "3"
   }
  ],
  "approach": [
   "The old row was rising, so there is exactly one place where a wagon is lighter than the wagon before it. This is where the two pieces meet.",
   "Both pieces are rising. Count the pairs with a sum of at most R, and take away the pairs with a sum of at most L - 1.",
   "To count the pairs with a sum of at most X, go through the first piece from light to heavy.",
   "When this wagon gets heavier, the heaviest partner that still fits in the second piece can only get lighter. So one pointer walks backwards through the second piece and never turns round.",
   "For each wagon of the first piece, add the number of partners up to the pointer."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, low, high = data[0], data[1], data[2]\n    a = data[3:3 + n]\n    cut = 1\n    while a[cut] > a[cut - 1]:\n        cut += 1\n    first, second = a[:cut], a[cut:]\n\n    def up_to(x):\n        total = 0\n        j = len(second)\n        for w in first:\n            while j and second[j - 1] + w > x:\n                j -= 1\n            if j == 0:\n                break\n            total += j\n        return total\n\n    print(up_to(high) - up_to(low - 1))\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static int n, cut;\n    static long[] a;\n\n    static long upTo(long x) {\n        long total = 0;\n        int j = n;\n        for (int i = 0; i < cut; i++) {\n            while (j > cut && a[j - 1] + a[i] > x) j--;\n            total += j - cut;\n        }\n        return total;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        n = (int) in.nval;\n        in.nextToken();\n        long low = (long) in.nval;\n        in.nextToken();\n        long high = (long) in.nval;\n        a = new long[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n        }\n        cut = 1;\n        while (a[cut] > a[cut - 1]) cut++;\n        System.out.println(upTo(high) - upTo(low - 1));\n    }\n}"
  }
 },
 {
  "slug": "rings-on-the-drill-ground",
  "title": "Rings on the drill ground",
  "slot": "easy",
  "topic": "Turning the rings of a grid, remainder of the steps",
  "reported": {
   "when": "23 April 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "On the sports ground of a school in Bathinda, N x N children stand in a square with N rows and N columns. On the plan of the teacher, row 1 is at the top, next to the stage, and column 1 is at the left end. Every child wears a shirt with a number, and the same number can come on many shirts. The band plays a slow march.\n\nThe drill teacher sees the square as RINGS that lie inside each other. RING 1 is made of all places at the outer edge of the square. If you take RING 1 away, a smaller square is left, and the places at its edge are RING 2. It goes on like this until no place is left. If N is odd, the last RING is the single place in the middle.\n\nFor each RING r the teacher calls a number T[r]. Then the children of this RING make T[r] STEPS along the RING. In one STEP every child of the RING moves to the next place of the same RING, all at the same moment, so no place is ever empty. The RINGS with odd numbers (1, 3, 5 and so on) go clockwise on the plan. The RINGS with even numbers go anticlockwise, which is the opposite direction. The child in a RING with only one place makes its STEPS on the spot. The numbers T[r] can be very large, but the teacher has a lot of patience.\n\nWhen all RINGS are finished, the LOAD of a column is the sum of the shirt numbers of the N children who stand in it now. Find the column with the largest LOAD and also its LOAD. If several columns share the largest LOAD, take the one with the smallest column number.",
  "plain": "You have an N x N table made of square rings, one inside the other. Turn ring r by T[r] places: odd rings clockwise, even rings the other way. After that, add up each column. Print the number of the column with the largest sum (the leftmost one if there is a tie) and this sum.",
  "note": "T[r] can be up to 1000000000, so you cannot make every STEP. A RING is back in its old position after as many STEPS as it has places. The direction changes from one RING to the next.",
  "input": "Line 1: N, the number of rows and columns.\nLine 2: G, the number of RINGS. This is N / 2 if N is even, and (N + 1) / 2 if N is odd.\nNext G lines: one integer each, the numbers T[1], T[2], up to T[G], from the outer RING to the inner one.\nNext N lines: N integers each, the shirt numbers of one row from left to right, beginning with row 1.",
  "output": "Two integers on one line with a space between them: the number of the column (counted from 1) and its LOAD.",
  "constraints": "1 ≤ N ≤ 200, G is half of N, rounded up\n0 ≤ T[r] ≤ 1000000000\n1 ≤ shirt number ≤ 1000000",
  "explain": "The square is 4 x 4 with the numbers 1 to 16, so G = 2. RING 1 makes 2 STEPS clockwise, and RING 2 makes 1 STEP anticlockwise.\nRING 1, read clockwise from the top left corner, is 1 2 3 4 8 12 16 15 14 13 9 5. After 2 STEPS it is 9 5 1 2 3 4 8 12 16 15 14 13.\nRING 2 is 6 7 11 10. After 1 STEP anticlockwise it is 7 11 10 6.\nThe rows are now 9 5 1 2, then 13 7 11 3, then 14 6 10 4, then 15 16 12 8.\nThe LOADS of the columns are 51, 34, 34 and 17. So the output is 1 51.",
  "tests": [
   {
    "input": "4\n2\n2\n1\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
    "output": "1 51"
   },
   {
    "input": "3\n2\n9\n5\n1 1 8\n1 2 8\n1 1 8",
    "output": "3 17"
   }
  ],
  "approach": [
   "Work on one RING at a time. Write down its places in clockwise order, beginning at its top left corner.",
   "Let the RING have C places. After C STEPS everything is as before, so only the remainder of T[r] divided by C counts.",
   "For a clockwise RING, the child at position i of the list goes to position i + T[r]. For the other direction it goes to i - T[r]. If you leave the list on one side, you go on at the other side, again with the remainder by C.",
   "Put the numbers into a new table, so that no old number is lost before it is used.",
   "At the end add up each column and take the first one with the largest sum."
  ],
  "complexity": "O(N²) time, O(N²) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    rings = data[1]\n    steps = data[2:2 + rings]\n    a = [data[2 + rings + i * n:2 + rings + (i + 1) * n] for i in range(n)]\n    load = [0] * n\n    for r in range(rings):\n        lo, hi = r, n - 1 - r\n        if lo == hi:\n            load[lo] += a[lo][lo]\n            continue\n        places = [(lo, c) for c in range(lo, hi)]\n        places += [(x, hi) for x in range(lo, hi)]\n        places += [(hi, c) for c in range(hi, lo, -1)]\n        places += [(x, lo) for x in range(hi, lo, -1)]\n        size = len(places)\n        move = steps[r] % size\n        if r % 2:\n            move = -move\n        for i, (x, y) in enumerate(places):\n            load[places[(i + move) % size][1]] += a[x][y]\n    best = max(load)\n    print(load.index(best) + 1, best)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        int rings = (int) in.nval;\n        int[] steps = new int[rings];\n        for (int r = 0; r < rings; r++) {\n            in.nextToken();\n            steps[r] = (int) in.nval;\n        }\n        int[][] a = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                in.nextToken();\n                a[i][j] = (int) in.nval;\n            }\n        }\n        long[] load = new long[n];\n        for (int r = 0; r < rings; r++) {\n            int lo = r, hi = n - 1 - r;\n            if (lo == hi) {\n                load[lo] += a[lo][lo];\n                continue;\n            }\n            int size = 4 * (hi - lo), k = 0;\n            int[] value = new int[size], column = new int[size];\n            for (int c = lo; c < hi; c++) { value[k] = a[lo][c]; column[k++] = c; }\n            for (int x = lo; x < hi; x++) { value[k] = a[x][hi]; column[k++] = hi; }\n            for (int c = hi; c > lo; c--) { value[k] = a[hi][c]; column[k++] = c; }\n            for (int x = hi; x > lo; x--) { value[k] = a[x][lo]; column[k++] = lo; }\n            int move = steps[r] % size;\n            if (r % 2 == 1) move = (size - move) % size;\n            for (int i = 0; i < size; i++) load[column[(i + move) % size]] += value[i];\n        }\n        int best = 0;\n        for (int c = 1; c < n; c++) if (load[c] > load[best]) best = c;\n        System.out.println((best + 1) + \" \" + load[best]);\n    }\n}"
  }
 },
 {
  "slug": "the-train-in-the-turning-yard",
  "title": "The train in the turning yard",
  "slot": "easy",
  "topic": "Reverse blocks of a linked list, best block to skip",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "In the railway yard at Itarsi there are N goods wagons with the numbers 1 to N. Every wagon has a small plate. On the plate is the number of the wagon that comes directly behind it. The number 0 means that nothing comes behind. The engine pulls wagon H, and from there you follow the plates until you come to a 0. The wagons that you meet are the TRAIN, and no wagon is met two times.\n\nThe TRAIN does not always have all N wagons. The other wagons stand on side tracks. Their plates are old and can show anything, even a wagon of the TRAIN, and nobody cares about them.\n\nThe yard has a turning machine that takes exactly K wagons at once. The foreman Latif starts at the engine. The first K wagons of the TRAIN are the first BLOCK, the next K wagons are the second BLOCK, and so on. If fewer than K wagons are left at the end, they are not a BLOCK, and they stay as they are. When a BLOCK is turned, its K wagons stand in the opposite order, but the BLOCK keeps its position in the TRAIN. The rule of the yard is that every BLOCK must be turned. Only one exception is allowed: Latif may choose at most one BLOCK and leave it as it is.\n\nAfter the work the wagons of the TRAIN have the PLACES 1, 2, 3 and so on, counted from the engine. Every wagon has a LOAD in tonnes. The STRAIN of a wagon is its PLACE multiplied by its LOAD, and the STRAIN of the TRAIN is the sum over all its wagons.\n\nLatif is paid by the hour, so he does not mind the work. Find the smallest STRAIN that the TRAIN can have after the work.",
  "plain": "Wagons form a chain: each one tells the number of the next one. Start at wagon H and follow the chain to get the TRAIN. Cut it into BLOCKS of K wagons from the front and turn each BLOCK around, but a shorter rest at the end stays. You may leave one BLOCK not turned. Then add PLACE x LOAD over all wagons of the TRAIN. Print the smallest possible sum.",
  "note": "The wagons do not stand in the order 1 to N, and some wagons are not in the TRAIN at all, so N is not the length of the TRAIN. Leaving a BLOCK as it is can also make the STRAIN larger, and then you do not use the exception.",
  "input": "Line 1: N, the number of wagons in the yard.\nLine 2: K, the number of wagons in a BLOCK.\nLine 3: H, the number of the first wagon of the TRAIN.\nNext N lines: two integers each, for wagon 1 to wagon N: its LOAD and the number on its plate.",
  "output": "One integer, the smallest possible STRAIN of the TRAIN.",
  "constraints": "1 ≤ K ≤ N ≤ 100000, 1 ≤ H ≤ N\n1 ≤ LOAD ≤ 1000000, 0 ≤ number on a plate ≤ N",
  "explain": "From wagon 4 the plates give the TRAIN 4, 1, 9, 5, 3, 7, 2, 10 with the LOADS 2, 9, 4, 7, 1, 5, 6, 3. Wagons 6 and 8 are not in it.\nThe last two wagons are no BLOCK and stay as they are.\nIf both BLOCKS are turned, the LOADS are 4, 9, 2, 5, 1, 7, 6, 3 and the STRAIN is 161.\nIf only BLOCK 1 is left as it is, the STRAIN is 165.\nIf only BLOCK 2 is left as it is, the LOADS are 4, 9, 2, 7, 1, 5, 6, 3 and the STRAIN is 157. This is the smallest.",
  "tests": [
   {
    "input": "10\n3\n4\n9 9\n6 10\n1 7\n2 1\n7 3\n8 4\n5 2\n3 2\n4 5\n3 0",
    "output": "157"
   },
   {
    "input": "4\n2\n1\n5 2\n1 3\n1 4\n5 0",
    "output": "26"
   }
  ],
  "approach": [
   "First follow the plates from H and write the LOADS in a list. After this the chain is not needed any more, only the list.",
   "Each BLOCK covers fixed PLACES, so its STRAIN does not depend on what happens with the other BLOCKS.",
   "For each BLOCK calculate two sums: PLACE x LOAD if it is turned, and PLACE x LOAD if it stays.",
   "Turn all BLOCKS first, and add the rest at the end without turning.",
   "For each BLOCK the exception saves (turned sum - staying sum). Take the largest saving, but only if it is more than 0."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k, wagon = data[0], data[1], data[2]\n    train = []\n    while wagon:\n        train.append(data[1 + 2 * wagon])\n        wagon = data[2 + 2 * wagon]\n    total = 0\n    saving = 0\n    blocks = len(train) // k\n    for b in range(blocks):\n        a = b * k\n        turned = stay = 0\n        for i in range(k):\n            load = train[a + i]\n            stay += (a + i + 1) * load\n            turned += (a + k - i) * load\n        total += turned\n        if turned - stay > saving:\n            saving = turned - stay\n    for i in range(blocks * k, len(train)):\n        total += (i + 1) * train[i]\n    print(total - saving)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next(), wagon = next();\n        int[] load = new int[n + 1], behind = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            load[i] = next();\n            behind[i] = next();\n        }\n        int[] train = new int[n];\n        int m = 0;\n        while (wagon != 0) {\n            train[m++] = load[wagon];\n            wagon = behind[wagon];\n        }\n        long total = 0, saving = 0;\n        int full = m / k * k;\n        for (int a = 0; a < full; a += k) {\n            long turned = 0, stay = 0;\n            for (int i = 0; i < k; i++) {\n                stay += (long) (a + i + 1) * train[a + i];\n                turned += (long) (a + k - i) * train[a + i];\n            }\n            total += turned;\n            saving = Math.max(saving, turned - stay);\n        }\n        for (int i = full; i < m; i++) total += (long) (i + 1) * train[i];\n        System.out.println(total - saving);\n    }\n}"
  }
 },
 {
  "slug": "cuts-in-the-bead-string",
  "title": "Cuts in the bead string",
  "slot": "easy",
  "topic": "DP with a moving left end",
  "reported": {
   "when": "17 September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A small factory in Bharuch makes bead necklaces. In the morning a machine puts beads on one very long string. There are at most 26 shapes of beads, and each shape has its own small English letter. So the whole string is written in the order book as one long word, from the first bead to the last bead. The same shape can come many times and at any place.\n\nIn the next room Pallavi cuts the long string into PARTS. She cuts only between two beads, never through a bead. Every bead belongs to exactly one PART in the end, nothing is thrown away, and the beads keep their places. She can also leave the string as it is. Then there is only one PART, the whole string.\n\nAfter that each PART goes to a sorting table where the beads get their colour. The table has K bowls. All beads of one shape go together into one bowl, and a bowl can never have beads of two shapes. A bowl has room for any number of beads. The bowls are washed after every PART, so each PART begins with K empty bowls. A PART is called NEAT if K bowls are enough for it. Some bowls may stay empty.\n\nThe clip that closes a necklace needs two ends. A PART with only one bead has no room for the clip, so it is not allowed.\n\nA way of cutting is called CORRECT if all PARTS are NEAT and every PART has two or more beads. Two ways of cutting are different if there is a place between two beads where one of them has a cut and the other one has no cut.\n\nFind the number of CORRECT ways of cutting the string. This number can be very large, so print the remainder when it is divided by 1000000007.",
  "plain": "You have a word. Cut it into parts of neighbouring letters. Every part must have at least 2 letters and at most K different letters. Count the ways to do this, modulo 1000000007. Leaving the word whole is also a way, if it follows the rules. NEAT means at most K different letters in the part.",
  "note": "The bowls are for the shapes, not for the beads. A PART can be very long if it has only a few shapes. And the last PART also needs at least two beads.",
  "input": "Line 1: K, the number of bowls.\nLine 2: the string of beads, a word of small English letters.",
  "output": "One integer, the number of CORRECT ways modulo 1000000007.",
  "constraints": "1 ≤ number of beads ≤ 100000\n1 ≤ K ≤ 26",
  "explain": "The beads are a c b a b b a b and there are 2 bowls.\nThe first PART must have two or more beads. But a c b already has 3 shapes, so the first PART can only be a c.\nThe other 6 beads have only the shapes a and b, so every PART of them is NEAT. Only the number of beads is important.\n6 beads can be cut into 6, or 4 + 2, or 2 + 4, or 3 + 3, or 2 + 2 + 2. A PART with 1 bead is not allowed.\nSo there are 5 CORRECT ways.",
  "tests": [
   {
    "input": "2\nacbabbab",
    "output": "5"
   },
   {
    "input": "1\neeeeaaa",
    "output": "2"
   }
  ],
  "approach": [
   "Let ways[i] be the number of CORRECT ways for the first i beads. For 0 beads there is one way.",
   "The last PART ends at bead i. It can begin at different places, but the farther left it begins, the more shapes it has. So there is a border: from the border on, every beginning is NEAT.",
   "When i becomes larger, the border never moves back to the left. Keep the count of every shape in the PART and move the border forward while there are more than K shapes.",
   "ways[i] is the sum of ways[j] for all j from the border up to i - 2, because the last PART needs two beads.",
   "Keep a running sum of the ways, so that each of these sums is one subtraction."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    k, s = int(data[0]), data[1]\n    n = len(s)\n    mod = 1000000007\n    run = [0] * (n + 2)\n    run[1] = 1\n    count = {}\n    left = 0\n    ways = 1\n    for i in range(1, n + 1):\n        c = s[i - 1]\n        count[c] = count.get(c, 0) + 1\n        while len(count) > k:\n            q = s[left]\n            left += 1\n            if count[q] == 1:\n                del count[q]\n            else:\n                count[q] -= 1\n        ways = (run[i - 1] - run[left]) % mod if left <= i - 2 else 0\n        run[i + 1] = (run[i] + ways) % mod\n    print(ways)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int k = Integer.parseInt(in.readLine().trim());\n        String s = in.readLine().trim();\n        int n = s.length();\n        long mod = 1000000007L, ways = 1;\n        long[] run = new long[n + 2];\n        run[1] = 1;\n        int[] count = new int[26];\n        int kinds = 0, left = 0;\n        for (int i = 1; i <= n; i++) {\n            if (count[s.charAt(i - 1) - 'a']++ == 0) kinds++;\n            while (kinds > k) {\n                if (--count[s.charAt(left) - 'a'] == 0) kinds--;\n                left++;\n            }\n            ways = 0;\n            if (left <= i - 2) ways = (run[i - 1] - run[left] + mod) % mod;\n            run[i + 1] = (run[i] + ways) % mod;\n        }\n        System.out.println(ways);\n    }\n}"
  }
 },
 {
  "slug": "the-ring-of-flower-beds",
  "title": "The ring of flower beds",
  "slot": "easy",
  "topic": "Circular greedy, a few good starts",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Behind a school in Sirsi there is a round pond. Around the pond lie N flower beds in one closed ring, numbered from 1 to N in the direction of the clock. Bed 1 and bed N are neighbours too. A signboard stands beside bed 1, but it only shows the way to the library.\n\nEvery bed needs a certain number of minutes of work each Sunday. The headmistress Parvathi wants to pay helpers for this work. The helpers do not like to run around with heavy cans. So the beds of one helper must lie side by side in the ring, without a bed of another helper between them. A helper can also have only one bed, or all the beds of the ring. Every bed belongs to exactly one helper, because two people at one bed only disturb each other.\n\nNo helper works more than K minutes on a Sunday, and the time of a helper is the sum of the minutes of all his beds. The time for walking is so short that nobody counts it. All helpers may work at the same time.\n\nA way to give all N beds to helpers by these rules is called a FAIR RING. Each helper of a FAIR RING gets the same money, even if he has much less than K minutes of work. So Parvathi wants a FAIR RING with as few helpers as possible. She is free to choose where in the ring the part of the first helper begins.\n\nFind the smallest number of helpers in a FAIR RING. If there is no FAIR RING at all, print -1.",
  "plain": "Numbers stand in a circle. Cut the circle into groups of neighbours so that the sum of every group is at most K. Use as few groups as possible and print their number. The last number and the first number are neighbours, so a group may go over this place. Print -1 if it is impossible.",
  "note": "It is not always good to begin the first group at bed 1. A group with the last beds and the first beds together can save one helper.",
  "input": "Line 1: N, the number of flower beds.\nLine 2: K, the largest number of minutes for one helper.\nNext N lines: one integer each, the minutes of work for bed 1, bed 2, up to bed N.",
  "output": "One integer, the smallest number of helpers, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ K ≤ 1000000000\n1 ≤ minutes of one bed ≤ 1000000000",
  "explain": "The beds need 3, 8, 2, 5, 5, 6 minutes, and K is 10.\nIf the first helper begins at bed 1, the groups are 3, then 8 + 2, then 5 + 5, then 6. These are 4 helpers.\nNow begin at bed 2: 8 + 2 = 10, then 5 + 5 = 10, then bed 6 and bed 1 with 6 + 3 = 9. These are 3 helpers.\nAll beds together need 29 minutes. Two helpers can do at most 20, so 3 is the smallest number.",
  "tests": [
   {
    "input": "6\n10\n3\n8\n2\n5\n5\n6",
    "output": "3"
   },
   {
    "input": "4\n9\n4\n10\n2\n1",
    "output": "-1"
   }
  ],
  "approach": [
   "If one bed needs more than K, print -1. If all beds together need at most K, print 1.",
   "When the start is fixed, the best way is simple: give every helper as many beds as possible. Two moving ends give for each bed the number of beds that a helper can take from there.",
   "Find the bed where this number is smallest. Call the number W. These W beds and the next one do not fit into one group, so a new group must begin at one of the W beds after the first of them.",
   "Try only these W starts and take the best.",
   "Every group now has at least W beds, so one try needs at most about N / W steps. All tries together need about N steps."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, k = data[0], data[1]\n    a = data[2:2 + n]\n    if max(a) > k:\n        print(-1)\n        return\n    if sum(a) <= k:\n        print(1)\n        return\n    take = [0] * n           # how many beds fit into one group from here\n    end = total = 0\n    for i in range(n):\n        while total + a[end % n] <= k:\n            total += a[end % n]\n            end += 1\n        take[i] = end - i\n        total -= a[i]\n    w = min(take)\n    p = take.index(w)\n    best = n\n    for start in range(p + 1, p + w + 1):\n        done = groups = 0\n        while done < n:\n            done += take[(start + done) % n]\n            groups += 1\n        if groups < best:\n            best = groups\n    print(best)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        in.nextToken();\n        long k = (long) in.nval, all = 0;\n        long[] a = new long[n];\n        boolean possible = true;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (long) in.nval;\n            all += a[i];\n            if (a[i] > k) possible = false;\n        }\n        if (!possible) {\n            System.out.println(-1);\n            return;\n        }\n        if (all <= k) {\n            System.out.println(1);\n            return;\n        }\n        int[] take = new int[n];\n        int end = 0, p = 0;\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            while (total + a[end % n] <= k) total += a[end++ % n];\n            take[i] = end - i;\n            total -= a[i];\n            if (take[i] < take[p]) p = i;\n        }\n        int best = n;\n        for (int start = p + 1; start <= p + take[p]; start++) {\n            int done = 0, groups = 0;\n            while (done < n) {\n                done += take[(start + done) % n];\n                groups++;\n            }\n            best = Math.min(best, groups);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "chargers-on-the-highland-road",
  "title": "Chargers on the highland road",
  "slot": "easy",
  "topic": "Shortest paths from each charger, then fewest hops",
  "reported": {
   "when": "September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The bus depot of Hassan has bought its first electric bus. Tomorrow it makes its first trip, from town 1 to town N. There are N towns and M roads. Each road joins two towns, it can be used in both directions, and its length is given in kilometres. Two towns can be joined by more than one road.\n\nThe battery is good for exactly R kilometres when it is full, and it can never hold more than this. Each kilometre of driving takes one kilometre from the battery. The bus stands still if the battery is empty in the middle of a road, and this must not happen. But it is fine if the bus comes into a town with exactly 0 kilometres left.\n\nOnly K of the towns have a CHARGER. When the bus is in such a town, the driver can stop at the CHARGER, and then he always waits until the battery is full again. This is called a HALT. The driver can also go through a town with a CHARGER without a HALT. He can come through the same town more than once, and if he charges there again, it is another HALT.\n\nThe mechanics have tested the bus the whole day, so in the morning the battery is not always full. When the bus leaves the depot in town 1, the battery has only B kilometres left. If town 1 is one of the towns with a CHARGER, the driver can make a HALT there too, already before he starts, and this HALT counts like all others.\n\nThe passengers do not care how long the way is, but they hate to wait. Find the smallest number of HALTS that the bus needs to come to town N. If it cannot come there at all, print -1.",
  "plain": "A bus goes from town 1 to town N on roads with lengths. It starts with a battery for B km. A full battery is good for R km. In a town with a CHARGER it can fill the battery completely (this is a HALT). Between two HALTS it cannot drive more than the battery allows. Print the smallest number of HALTS, or -1 if town N cannot be reached.",
  "note": "The shortest way to town N is often not the one with the fewest HALTS. Also, the first part of the trip has only B kilometres, not R.",
  "input": "Line 1: N, the number of towns.\nLine 2: M, the number of roads.\nLine 3: K, the number of towns with a CHARGER.\nLine 4: R, the kilometres of a full battery.\nLine 5: B, the kilometres in the battery at the start.\nNext M lines: three integers U, V and LENGTH, a road between the towns U and V.\nNext K lines: one integer each, a town with a CHARGER. All K towns are different.",
  "output": "One integer, the smallest number of HALTS, or -1.",
  "constraints": "2 ≤ N ≤ 300, 1 ≤ M ≤ 2000, 1 ≤ K ≤ N\n0 ≤ B ≤ R, 1 ≤ R ≤ 1000000000\n1 ≤ LENGTH ≤ 1000000000, U and V are different",
  "explain": "The battery starts with 6 km. Without a HALT the bus can reach only the towns 2, 3 and 5. So at least one HALT is needed.\nThe shortest way is 1, 2, 4, 6 with 2 + 5 + 7 = 14 km. After a HALT in town 2 the bus has 10 km, but 4 and 6 need 12 km more. So this way needs two HALTS.\nThe way 1, 2, 3, 6 has 15 km. The bus comes to town 3 with exactly 0 km left.\nIt makes a HALT there, has 10 km again, and drives the 9 km to town 6.\nThe answer is 1.",
  "tests": [
   {
    "input": "6\n7\n4\n10\n6\n1 2 2\n2 3 4\n3 6 9\n2 4 5\n4 6 7\n1 5 6\n5 4 4\n2\n3\n4\n5",
    "output": "1"
   },
   {
    "input": "3\n2\n1\n5\n4\n1 2 4\n2 3 1\n3",
    "output": "-1"
   }
  ],
  "approach": [
   "Only the HALTS are interesting. After a HALT the battery is always full, so it does not matter how the bus came there.",
   "From one town find the shortest way to all other towns (always go on from the nearest town, with a heap). The bus can reach exactly the towns whose shortest way is not longer than the battery.",
   "Do this from town 1 with B kilometres. All towns with a CHARGER in reach can be the first HALT. If town N is in reach, the answer is 0.",
   "Then do the same from each of these towns with R kilometres. New towns with a CHARGER can be the second HALT, and so on, round by round.",
   "In the first round in which town N is in reach, the number of the round is the answer. Each CHARGER is handled only once, so this is fast enough."
  ],
  "complexity": "O(K · M log N) time, O(N + M) space",
  "solution": {
   "python": "import sys\nfrom heapq import heappush, heappop\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n, m, k, full, start = data[:5]\n    roads = [[] for _ in range(n + 1)]\n    pos = 5\n    for _ in range(m):\n        u, v, w = data[pos:pos + 3]\n        pos += 3\n        roads[u].append((v, w))\n        roads[v].append((u, w))\n    charger = set(data[pos:pos + k])\n\n    def reach(town, battery):\n        best = {town: 0}\n        heap = [(0, town)]\n        while heap:\n            d, a = heappop(heap)\n            if d > best[a]:\n                continue\n            for b, w in roads[a]:\n                e = d + w\n                if e <= battery and e < best.get(b, battery + 1):\n                    best[b] = e\n                    heappush(heap, (e, b))\n        return best\n\n    now = reach(1, start)\n    halts = 0\n    todo = set(charger)\n    while n not in now:\n        stops = [t for t in now if t in todo]\n        if not stops:\n            print(-1)\n            return\n        todo.difference_update(stops)\n        halts += 1\n        now = set()\n        for t in stops:\n            now.update(reach(t, full))\n    print(halts)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int n;\n    static List<List<int[]>> roads = new ArrayList<>();\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static long[] shortest(int town) {\n        long[] best = new long[n + 1];\n        Arrays.fill(best, Long.MAX_VALUE);\n        best[town] = 0;\n        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));\n        heap.add(new long[]{0, town});\n        while (!heap.isEmpty()) {\n            long[] top = heap.poll();\n            int a = (int) top[1];\n            if (top[0] > best[a]) continue;\n            for (int[] r : roads.get(a)) {\n                long e = top[0] + r[1];\n                if (e < best[r[0]]) {\n                    best[r[0]] = e;\n                    heap.add(new long[]{e, r[0]});\n                }\n            }\n        }\n        return best;\n    }\n\n    public static void main(String[] args) throws IOException {\n        n = next();\n        int m = next(), k = next();\n        long full = next(), start = next();\n        for (int i = 0; i <= n; i++) roads.add(new ArrayList<>());\n        for (int i = 0; i < m; i++) {\n            int u = next(), v = next(), w = next();\n            roads.get(u).add(new int[]{v, w});\n            roads.get(v).add(new int[]{u, w});\n        }\n        boolean[] charger = new boolean[n + 1];\n        for (int i = 0; i < k; i++) charger[next()] = true;\n        // halts[t] = fewest halts when the bus charges in town t (this halt included)\n        int[] halts = new int[n + 1];\n        long[] way = shortest(1);\n        if (way[n] <= start) {\n            System.out.println(0);\n            return;\n        }\n        ArrayDeque<Integer> queue = new ArrayDeque<>();\n        for (int t = 1; t <= n; t++) {\n            if (charger[t] && way[t] <= start) {\n                halts[t] = 1;\n                queue.add(t);\n            }\n        }\n        while (!queue.isEmpty()) {\n            int a = queue.poll();\n            way = shortest(a);\n            if (way[n] <= full) {\n                System.out.println(halts[a]);\n                return;\n            }\n            for (int t = 1; t <= n; t++) {\n                if (charger[t] && halts[t] == 0 && way[t] <= full) {\n                    halts[t] = halts[a] + 1;\n                    queue.add(t);\n                }\n            }\n        }\n        System.out.println(-1);\n    }\n}"
  }
 },
 {
  "slug": "the-fence-with-two-rules",
  "title": "The fence with two rules",
  "slot": "easy",
  "topic": "DP with running sums",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Leela has a farm near Chikmagalur, and she wants a new fence along the road. The fence has N wooden posts in one line, post 1 to post N. The wood seller can cut a post to any whole height from 1 foot to M feet, and many posts can have the same height.\n\nSome posts of the old fence are still standing at the right places. They stay there. A list has one number for every post. If the number is 0, the post is new and Leela can choose its height. If the number is not 0, there is an old post at this place and the number is its height.\n\nBetween two neighbouring posts there is a GAP. GAP 1 is between post 1 and post 2, GAP 2 is between post 2 and post 3, and so on.\n\nIn the GAPS with an odd number hangs a slanting net. There the heights of the two posts beside the GAP must differ by at least D feet. In the GAPS with an even number lies a long wooden plank for the flower pots. There the heights of the two posts can differ by at most E feet, and they can also be equal. For both rules it does not matter which of the two posts is the taller one, the left or the right.\n\nA list of N heights, from post 1 to post N, is called a DESIGN if it keeps the height of every old post and if the rule of every GAP is kept. Two DESIGNS are different if at least one post has a different height in them.\n\nLeela wants to know how much choice she has. Find the number of DESIGNS. It can be very large, so print the remainder when it is divided by 1000000007.",
  "plain": "Count the lists of N whole numbers from 1 to M. The first and the second number must differ by at least D, the second and the third by at most E, the third and the fourth again by at least D, and so on in turns. Some of the numbers are already fixed. Print the count modulo 1000000007. A GAP is a pair of neighbours, and a DESIGN is a good list.",
  "note": "The odd and even numbers belong to the GAPS, not to the posts or to the heights. And if two old posts beside a GAP break its rule, there is no DESIGN at all and the answer is 0.",
  "input": "Line 1: four integers N, M, D and E.\nNext N lines: one integer each, for post 1 to post N, 0 for a new post or the height of the old post.",
  "output": "One integer, the number of DESIGNS modulo 1000000007.",
  "constraints": "1 ≤ N, M ≤ 2000\n1 ≤ D ≤ M, 0 ≤ E ≤ M\n0 ≤ number in the list ≤ M",
  "explain": "Post 4 is an old post with the height 5. GAP 3 is odd, so post 3 must differ from it by at least 3. Post 3 can be 1 or 2.\nGAP 2 is even and E is 0, so post 2 has the same height as post 3.\nGAP 1 is odd again. If post 2 is 1, post 1 can be 4 or 5. If post 2 is 2, post 1 can only be 5.\nThe DESIGNS are 4 1 1 5, then 5 1 1 5, and 5 2 2 5. These are 3.",
  "tests": [
   {
    "input": "4 5 3 0\n0\n0\n0\n5",
    "output": "3"
   },
   {
    "input": "3 3 1 0\n0\n0\n0",
    "output": "6"
   }
  ],
  "approach": [
   "For each height h, count the good lists for the posts so far whose last post has the height h. For one post this count is 1 for every h.",
   "For the next post with height h, add up the counts of all heights that are allowed before it.",
   "In an odd GAP these are the heights up to h - D and the heights from h + D. In an even GAP they are the heights from h - E to h + E.",
   "Adding them one by one for each h is too slow. Make a running sum of all counts once per post. Then the sum of any block of heights is one subtraction.",
   "If the post is an old one, set the counts of all other heights to 0. At the end add the counts of all heights. Use the remainder at every step."
  ],
  "complexity": "O(N · M) time, O(M) space",
  "solution": {
   "python": "import sys\nfrom itertools import accumulate\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, m, d, e = data[:4]\n    old = data[4:]\n    mod = 1000000007\n    far_low = [max(0, h - d) for h in range(1, m + 1)]\n    far_high = [min(m, h + d - 1) for h in range(1, m + 1)]\n    near_low = [max(0, h - e - 1) for h in range(1, m + 1)]\n    near_high = [min(m, h + e) for h in range(1, m + 1)]\n    ways = [1] * m\n    if old[0]:\n        ways = [0] * m\n        ways[old[0] - 1] = 1\n    for gap in range(1, n):\n        run = [0] + list(accumulate(ways))\n        if gap % 2 == 1:\n            total = run[m]\n            ways = [(run[a] + total - run[b]) % mod for a, b in zip(far_low, far_high)]\n        else:\n            ways = [(run[b] - run[a]) % mod for a, b in zip(near_low, near_high)]\n        if old[gap]:\n            keep = ways[old[gap] - 1]\n            ways = [0] * m\n            ways[old[gap] - 1] = keep\n    print(sum(ways) % mod)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt(), e = in.nextInt();\n        long mod = 1000000007L;\n        long[] ways = new long[m + 1];\n        int first = in.nextInt();\n        for (int h = 1; h <= m; h++) ways[h] = first == 0 || first == h ? 1 : 0;\n        for (int gap = 1; gap < n; gap++) {\n            int old = in.nextInt();\n            long[] run = new long[m + 1];\n            for (int h = 1; h <= m; h++) run[h] = run[h - 1] + ways[h];\n            for (int h = 1; h <= m; h++) {\n                if (gap % 2 == 1) {\n                    long low = run[Math.max(0, h - d)];\n                    long high = run[m] - run[Math.min(m, h + d - 1)];\n                    ways[h] = (low + high) % mod;\n                } else {\n                    ways[h] = (run[Math.min(m, h + e)] - run[Math.max(0, h - e - 1)]) % mod;\n                }\n                if (old != 0 && old != h) ways[h] = 0;\n            }\n        }\n        long total = 0;\n        for (int h = 1; h <= m; h++) total += ways[h];\n        System.out.println(total % mod);\n    }\n}"
  }
 },
 {
  "slug": "fresh-letters-from-the-head-office",
  "title": "Fresh letters from the head office",
  "slot": "easy",
  "topic": "Tree walk, repeat only the changed part",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "A milk union near Satara has N offices with the numbers 1 to N. Office 1 is the head office. Every other office has exactly one CHIEF, which is another office, and if you go from an office to its CHIEF, then to the CHIEF of that office and so on, you always come to office 1. This never takes more than 40 steps.\n\nOne morning the new milk price must be told to all offices. Office 1 writes a letter. A letter that has just been written has 0 stamps on it. When an office has its letter, it sends one copy to each office whose CHIEF it is. A copy gets all the stamps of the letter that it was made from, and one stamp more for the way.\n\nEvery office has a DOUBT, a whole number that is not negative. When a copy arrives, the office counts the stamps on it, the new one too. If this number is larger than the DOUBT of the office, the office TRUSTS the copy and keeps it as its letter. If the number is equal to the DOUBT or smaller, the copy is thrown away. Then the office must write its own letter, and this letter again has 0 stamps. No DOUBT is asked for a letter that an office has written itself. After that the office sends copies of its letter in the same way. The price is the same in all letters.\n\nWriting is slow work, and copies cost nothing. Before the morning starts, Vasudha may visit one office of her choice and talk to the people there. After her visit this office TRUSTS every copy, with any number of stamps. The DOUBT of all other offices stays as it is.\n\nVasudha chooses the office so that as few letters as possible are written. Find this smallest number of written letters, with the letter of office 1.",
  "plain": "Offices form a tree with office 1 at the top. Office 1 writes a letter with number 0. Each step down makes the number larger by 1. An office accepts the letter if this number is larger than its own limit (the DOUBT). If not, it writes a new letter with number 0, and that one goes further down. You may choose one office that accepts everything. Print the smallest possible count of written letters.",
  "note": "The help is not only for the chosen office. Its letter now has more stamps, so offices below it can start to TRUST too. That is why the office that saves the most is not easy to see.",
  "input": "Line 1: N, the number of offices.\nNext N lines: two integers each, for office 1 to office N: its DOUBT and the number of its CHIEF. Office 1 has no CHIEF, and 0 is written there.",
  "output": "One integer, the smallest possible number of written letters.",
  "constraints": "1 ≤ N ≤ 50000\n0 ≤ DOUBT ≤ 50000\nAt most 40 steps from any office to office 1",
  "explain": "Without a visit, office 1 writes. The offices 2, 3, 4, 5 and 6 get copies with 1 stamp, and their DOUBTS are 1, 2, 1, 1 and 3, so all of them write too. Offices 7 and 8 TRUST. That makes 6 letters.\nNow Vasudha visits office 2. It TRUSTS the copy with 1 stamp, and the copies that it sends have 2 stamps.\nOffices 4 and 5 have the DOUBT 1, so they TRUST now. Office 3 has the DOUBT 2, and 2 is not larger than 2, so it still writes.\nOffice 6 gets a copy with 3 stamps from office 4, but its DOUBT is 3, so it writes. Offices 7 and 8 TRUST as before.\nOnly the offices 1, 3 and 6 write. No other visit is better, so the answer is 3.",
  "tests": [
   {
    "input": "8\n4 0\n1 1\n2 2\n1 2\n1 2\n3 4\n0 5\n1 7",
    "output": "3"
   },
   {
    "input": "4\n5 0\n1 1\n1 1\n9 1",
    "output": "3"
   }
  ],
  "approach": [
   "First do the morning without a visit. Go from office 1 down and write for each office the number of stamps on its letter, and whether it had to write.",
   "A visit helps only at an office that had to write. Its letter then has the stamps of its CHIEF + 1 instead of 0.",
   "More stamps are never bad, so below this office nobody writes who did not write before. Some offices that wrote before may TRUST now.",
   "For each such office walk down with the new numbers and count the letters that are saved. Stop at an office that still has to write, because below it nothing changes.",
   "An office is walked over at most once for each office above it. There are at most 40 of them, so all walks together are at most 40 x N steps."
  ],
  "complexity": "O(N · H) time, O(N) space, where H is the largest number of steps to office 1",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    doubt = [0] + data[1:2 * n:2]\n    chief = [0] + data[2:2 * n + 1:2]\n    below = [[] for _ in range(n + 1)]\n    for v in range(2, n + 1):\n        below[chief[v]].append(v)\n    stamps = [0] * (n + 1)\n    wrote = [False] * (n + 1)\n    wrote[1] = True\n    order = [1]\n    for v in order:\n        s = stamps[v] + 1\n        for c in below[v]:\n            if s > doubt[c]:\n                stamps[c] = s\n            else:\n                wrote[c] = True\n            order.append(c)\n    best = 0\n    for v in range(2, n + 1):\n        if not wrote[v]:\n            continue\n        saved = 1\n        layer = [v]\n        s = stamps[chief[v]] + 1\n        while layer:\n            s += 1\n            nxt = []\n            for x in layer:\n                for c in below[x]:\n                    if wrote[c]:\n                        if s <= doubt[c]:\n                            continue\n                        saved += 1\n                    nxt.append(c)\n            layer = nxt\n        if saved > best:\n            best = saved\n    print(sum(wrote) - best)\n\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] doubt = new int[n + 1], chief = new int[n + 1], head = new int[n + 1], link = new int[n + 1];\n        for (int v = 1; v <= n; v++) {\n            doubt[v] = next();\n            chief[v] = next();\n            if (v > 1) {\n                link[v] = head[chief[v]];\n                head[chief[v]] = v;\n            }\n        }\n        int[] stamps = new int[n + 1], order = new int[n + 1], now = new int[n + 1];\n        boolean[] wrote = new boolean[n + 1];\n        wrote[1] = true;\n        order[0] = 1;\n        int size = 1, letters = 1;\n        for (int i = 0; i < size; i++) {\n            int v = order[i];\n            for (int c = head[v]; c != 0; c = link[c]) {\n                if (stamps[v] + 1 > doubt[c]) stamps[c] = stamps[v] + 1;\n                else {\n                    wrote[c] = true;\n                    letters++;\n                }\n                order[size++] = c;\n            }\n        }\n        int best = 0;\n        for (int v = 2; v <= n; v++) {\n            if (!wrote[v]) continue;\n            int saved = 1;\n            size = 1;\n            order[0] = v;\n            now[v] = stamps[chief[v]] + 1;\n            for (int i = 0; i < size; i++) {\n                int x = order[i];\n                for (int c = head[x]; c != 0; c = link[c]) {\n                    if (wrote[c]) {\n                        if (now[x] + 1 <= doubt[c]) continue;\n                        saved++;\n                    }\n                    now[c] = now[x] + 1;\n                    order[size++] = c;\n                }\n            }\n            best = Math.max(best, saved);\n        }\n        System.out.println(letters - best);\n    }\n}"
  }
 },
 {
  "slug": "the-iron-ring-of-the-wheel",
  "title": "The iron ring of the wheel",
  "slot": "easy",
  "topic": "Knapsack with an exact sum around a circle",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Balu repairs the big wooden wheels of bullock carts in a village near Akola. The outside of such a wheel is made of N curved pieces of wood, which stand one behind the other and form a closed circle. They are numbered from 1 to N around the wheel. The LENGTH of a wheel is the sum of the lengths of its N pieces, in centimetres. At the end a hot iron ring is put around the wheel, and when it becomes cold it holds everything together.\n\nToday the ring for a wheel has already come from the smith. It fits only if the LENGTH of the wheel is exactly T. The ring itself cannot be changed, because the smith has gone to a wedding.\n\nFor every piece of the wheel there is one spare piece in the shop. It was made for this one place and cannot be used at any other place. It can be shorter or longer than the old piece, or have the same length. Balu can take out an old piece and put its own spare piece there. For this work the owner pays P rupees, and P can be different for every place. A place that keeps its old piece costs nothing. No piece can be cut or stretched.\n\nFresh glue is weak, so two spare pieces may never be NEIGHBOURS. Pieces with numbers that follow each other are NEIGHBOURS, and piece N and piece 1 are NEIGHBOURS too. If the wheel has only two pieces, they are NEIGHBOURS. If it has only one piece, this piece has no NEIGHBOUR and may be exchanged.\n\nA wheel is READY if at each of its places there is either the old piece or its spare piece, the rule of the glue is kept, and its LENGTH is T.\n\nFind the smallest sum of rupees for which the owner can have a READY wheel. If the wheel can never become READY, print -1.",
  "plain": "There are N places in a circle. At each place you choose between a piece of length A for free and a piece of length S for P rupees. Two places side by side may not both have the paid piece, and the last place is beside the first one. The sum of all chosen lengths must be exactly T. Find the lowest price, or print -1 if it is impossible.",
  "note": "The wheel is closed, so the pieces 1 and N may not both be exchanged. This is easy to forget when you go through the pieces from 1 to N. Also, taking the exchanges with the best price first is wrong, because the sum must be exactly T.",
  "input": "Line 1: N, the number of places.\nLine 2: T, the LENGTH that the ring needs.\nNext N lines: three integers A, S and P each, the length of the old piece, the length of its spare piece and the price of this exchange.",
  "output": "One integer, the smallest sum of rupees, or -1.",
  "constraints": "1 ≤ N ≤ 100, 1 ≤ T ≤ 5000\n1 ≤ A, S ≤ 5000\n1 ≤ P ≤ 1000000",
  "explain": "The old lengths are 10, 8, 9 and 7. The sum is 34, but the ring needs 33, so the change must be -1.\nThe exchanges change the sum by +2 (price 5), -3 (price 3), +1 (price 4) and +2 (price 6). No single one gives -1.\nThe exchanges 1 and 2 give 2 - 3 = -1 for 8 rupees, but the pieces 1 and 2 are NEIGHBOURS.\nThe exchanges 2 and 4 also give -3 + 2 = -1. The pieces 2 and 4 are not NEIGHBOURS, and the price is 3 + 6 = 9.\nThe only other allowed pair is 1 and 3, which gives +3. So the answer is 9.",
  "tests": [
   {
    "input": "4\n33\n10 12 5\n8 5 3\n9 10 4\n7 9 6",
    "output": "9"
   },
   {
    "input": "4\n23\n5 6 2\n5 9 1\n5 5 1\n5 7 3",
    "output": "-1"
   }
  ],
  "approach": [
   "For the places that are done, only three things are important: the sum of the lengths, the price, and if the last place was exchanged.",
   "Keep two tables with the lowest price for each sum from 0 to T: one for “the last place is old” and one for “the last place is new”.",
   "At the next place an old piece can follow both tables, but a new piece can only follow the table “old”.",
   "The circle joins the last place with the first one. So do the whole work two times: once with an old first piece, where the last one is free, and once with a new first piece, where the last one must be old.",
   "Take the smaller price for the sum T of the two rounds. If N is 1, the last piece is the first piece, so a new one is allowed."
  ],
  "complexity": "O(N · T) time, O(T) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    data = list(map(int, sys.stdin.read().split()))\n    n, t = data[0], data[1]\n    w = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]\n    big = 10 ** 15\n    best = big\n    for first in (0, 1):             # 0: the first piece stays, 1: it is exchanged\n        old = [big] * (t + 1)\n        new = [big] * (t + 1)\n        a, s, p = w[0]\n        if first == 0 and a <= t:\n            old[a] = 0\n        if first == 1 and s <= t:\n            new[s] = p\n        for a, s, p in w[1:]:\n            both = [x if x < y else y for x, y in zip(old, new)]\n            new = ([big] * s + [x + p for x in old])[:t + 1]\n            old = ([big] * a + both)[:t + 1]\n        best = min(best, old[t])\n        if first == 0 or n == 1:\n            best = min(best, new[t])\n    print(best if best < big else -1)\n\nmain()",
   "java": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int n = in.nextInt(), t = in.nextInt();\n        int[] a = new int[n], s = new int[n], p = new int[n];\n        for (int i = 0; i < n; i++) {\n            a[i] = in.nextInt();\n            s[i] = in.nextInt();\n            p[i] = in.nextInt();\n        }\n        long big = 1000000000000000L, best = big;\n        for (int first = 0; first < 2; first++) {\n            long[] old = new long[t + 1], fresh = new long[t + 1];\n            Arrays.fill(old, big);\n            Arrays.fill(fresh, big);\n            if (first == 0 && a[0] <= t) old[a[0]] = 0;\n            if (first == 1 && s[0] <= t) fresh[s[0]] = p[0];\n            for (int i = 1; i < n; i++) {\n                long[] nextOld = new long[t + 1], nextFresh = new long[t + 1];\n                for (int x = 0; x <= t; x++) {\n                    nextOld[x] = x >= a[i] ? Math.min(old[x - a[i]], fresh[x - a[i]]) : big;\n                    nextFresh[x] = x >= s[i] ? old[x - s[i]] + p[i] : big;\n                }\n                old = nextOld;\n                fresh = nextFresh;\n            }\n            best = Math.min(best, old[t]);\n            if (first == 0 || n == 1) best = Math.min(best, fresh[t]);\n        }\n        System.out.println(best < big ? best : -1);\n    }\n}"
  }
 },
 {
  "slug": "readings-of-the-fair-board",
  "title": "Readings of the fair board",
  "slot": "easy",
  "topic": "Repeating part of a circular word, pattern search",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "At the fair of Sonepur stands a round wooden board that turns like a wheel. Around its edge N small letters are painted, all at the same distance from each other. They are always read clockwise. A fixed arrow at the top points to exactly one letter. Kamala looks after the board and oils it every evening.\n\nA player pushes the board, and it turns until it stops. It always stops so that some letter is exactly at the arrow, and every one of the N letters can end up there. Then the player reads aloud. She begins with the letter at the arrow, goes on clockwise, and stops after exactly N letters, so that every painted letter was read once. The word that she says is called a READING. A READING has a first and a last letter. It does not go on from the last letter to the first one.\n\nThere is a prize word T. A READING is LUCKY if T stands in it without a gap, which means that the letters of T are next to each other in the READING, in the same order. T can stand at the beginning, in the middle or at the end. It is enough if T is there once.\n\nLetters can be repeated on the board, so it can happen that the board stops at two different places and the player says exactly the same word. For the list of prizes, two equal words are only one READING, no matter how many places of the board give it.\n\nYou get the letters of the board, read clockwise from the place where it stands now, and the prize word T. Find the number of different LUCKY READINGS.",
  "plain": "You have a word S. Turn it around its circle in every possible way, so you get N words. Equal words count only once. Count how many of these different words contain T as a piece without gaps.",
  "note": "Different places of the board can give the same word, and this word counts only once. Also, T must be inside the READING itself: it is not enough that T stands somewhere on the circle, because the start of the READING can cut it in two.",
  "input": "Line 1: the letters of the board, clockwise, only small letters a to z.\nLine 2: the prize word T, only small letters a to z.",
  "output": "One integer, the number of different LUCKY READINGS.",
  "constraints": "1 ≤ length of T ≤ number of letters on the board ≤ 100000",
  "explain": "The board is abaaba and T is aabaa. The board can stop at 6 places.\nThese places give only 3 different READINGS: abaaba, baabaa and aabaab. Each of them comes two times.\nabaaba does not have aabaa inside.\nbaabaa has it at the end, and aabaab has it at the beginning.\nSo there are 2 different LUCKY READINGS.",
  "tests": [
   {
    "input": "abaaba\naabaa",
    "output": "2"
   },
   {
    "input": "mango\ngom",
    "output": "3"
   }
  ],
  "approach": [
   "Find the smallest number of steps p after which the turned board reads the same again. Only the first p starting places give different words. The failure table of the KMP method gives p for the word S: with b as the longest border, p is N - b if this divides N, and N if not.",
   "Write S two times in a row. The READING from place i is the piece of N letters that begins at i.",
   "Search T in this double word with KMP and mark every place where T begins.",
   "From right to left, store for each place the next marked place at it or after it.",
   "The READING from i is LUCKY if the next marked place is not after i + N - length of T. Count such i among the first p places."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef table(w):\n    f = [0] * len(w)\n    k = 0\n    for i in range(1, len(w)):\n        while k and w[i] != w[k]:\n            k = f[k - 1]\n        if w[i] == w[k]:\n            k += 1\n        f[i] = k\n    return f\n\ndef main():\n    data = sys.stdin.read().split()\n    s, t = data[0], data[1]\n    n, m = len(s), len(t)\n    p = n - table(s)[-1]\n    if n % p:\n        p = n\n    f = table(t)\n    double = s + s\n    starts = [False] * (2 * n)\n    k = 0\n    for i, ch in enumerate(double):\n        if k == m:\n            k = f[k - 1]\n        while k and ch != t[k]:\n            k = f[k - 1]\n        if ch == t[k]:\n            k += 1\n        if k == m:\n            starts[i - m + 1] = True\n    nxt = 10 ** 9\n    total = 0\n    for i in range(2 * n - 1, -1, -1):\n        if starts[i]:\n            nxt = i\n        if i < p and nxt <= i + n - m:\n            total += 1\n    print(total)\n\nmain()",
   "java": "import java.io.*;\n\npublic class Main {\n    static int[] table(String w) {\n        int[] f = new int[w.length()];\n        int k = 0;\n        for (int i = 1; i < w.length(); i++) {\n            while (k > 0 && w.charAt(i) != w.charAt(k)) k = f[k - 1];\n            if (w.charAt(i) == w.charAt(k)) k++;\n            f[i] = k;\n        }\n        return f;\n    }\n\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim(), t = in.readLine().trim();\n        int n = s.length(), m = t.length();\n        int p = n - table(s)[n - 1];\n        if (n % p != 0) p = n;\n        int[] f = table(t);\n        String twice = s + s;\n        boolean[] starts = new boolean[2 * n];\n        int k = 0;\n        for (int i = 0; i < 2 * n; i++) {\n            char c = twice.charAt(i);\n            if (k == m) k = f[k - 1];\n            while (k > 0 && c != t.charAt(k)) k = f[k - 1];\n            if (c == t.charAt(k)) k++;\n            if (k == m) starts[i - m + 1] = true;\n        }\n        int next = Integer.MAX_VALUE, total = 0;\n        for (int i = 2 * n - 1; i >= 0; i--) {\n            if (starts[i]) next = i;\n            if (i < p && next <= i + n - m) total++;\n        }\n        System.out.println(total);\n    }\n}"
  }
 }
];
