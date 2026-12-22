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
  "slug": "one-sack-of-turmeric",
  "title": "One sack of turmeric",
  "slot": "easy",
  "topic": "Lowest price so far",
  "reported": {
   "when": "Interview, May 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The turmeric market at Erode opens on N days in a season, day 1 to day N. On each morning one price is written on the board. It is the price of one sack on that day, and it is the same for a buyer and for a seller. The price can go up or down in any way.\n\nKathiravan is new in this trade. His store room is small, so he can make at most one DEAL in the whole season. A DEAL means that he buys one sack on some day and sells that same sack on a day that comes later. He may wait as many days in between as he likes, and keeping the sack costs him nothing. He has enough money for any price on the board.\n\nThe market office wants its part. When a sack is sold, the office takes F rupees from the seller. It takes nothing when a sack is bought. The office does not care if the seller had a good day or a bad day, F is always the same.\n\nThe GAIN of a DEAL is the money that Kathiravan has after it minus the money that he had before it. A DEAL is WISE if its GAIN is more than 0. If no DEAL of the season is WISE, he makes no DEAL at all and his result is 0. If there are WISE DEALS, his result is the largest GAIN among them. His uncle looked only at the highest and the lowest price of the season and promised him a number that nobody could reach. Find the result of Kathiravan.",
  "plain": "Choose one day to buy and one later day to sell. The GAIN is the selling price minus the buying price minus the fee F. The fee is paid only once. Print the largest possible GAIN, or 0 if no choice gives more than 0.",
  "note": "The lowest price of the season can come after the highest price. You cannot sell before you buy, so highest minus lowest is not always possible.",
  "input": "Line 1: N, the number of days.\nLine 2: F, the money the office takes for a sale.\nNext N lines: one integer each, the price on day 1, day 2, up to day N.",
  "output": "One integer, the result of Kathiravan.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ F ≤ 1000000000, 1 ≤ price ≤ 1000000000",
  "explain": "The highest price 30 is on day 1, so nobody can buy before it.\nBuying at 14 on day 2 and selling at 25 on day 4 gives 25 - 14 - 3 = 8.\nBuying at 12 on day 5 and selling at 17 on day 6 gives only 17 - 12 - 3 = 2.\nThe largest GAIN is 8.",
  "tests": [
   {
    "input": "6\n3\n30\n14\n19\n25\n12\n17",
    "output": "8"
   },
   {
    "input": "4\n5\n9\n8\n12\n13",
    "output": "0"
   }
  ],
  "approach": [
   "Go through the days in order and remember the lowest price seen so far.",
   "Treat today as the selling day. The best buying day for it is the day with that lowest price.",
   "Work out today minus lowest minus F, and keep the largest result.",
   "Start the result at 0, so a season without a WISE DEAL gives 0."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, fee = data[0], data[1]\nbest = 0\nlow = data[2]\nfor price in data[2:n + 2]:\n    if price < low:\n        low = price\n    elif price - low - fee > best:\n        best = price - low - fee\nprint(best)",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = (int) next();\n        long fee = next();\n        long low = Long.MAX_VALUE, best = 0;\n        for (int i = 0; i < n; i++) {\n            long price = next();\n            low = Math.min(low, price);\n            best = Math.max(best, price - low - fee);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-order-of-the-chits",
  "title": "The order of the chits",
  "slot": "easy",
  "topic": "Sorting with two rules",
  "reported": {
   "when": "Interview, 21 January 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A school in Vellore holds a spelling contest. Before the contest every teacher writes one word on a chit and drops the chit into a box. There are N chits. All words are written in small English letters. The teachers do not talk to each other, so the same word can be on more than one chit.\n\nLavanya has to make the CALL LIST from the box. First she looks for chits with the same word. She keeps one of them and throws the others away, so every word is in the CALL LIST exactly once. The colour of the chit is not important.\n\nThen she puts the words in order. The word A is LIGHTER than the word B if A has fewer letters than B. If A and B have the same number of letters, then A is LIGHTER than B if A comes earlier in the dictionary, which means that at the first place where the two words differ, A has the letter that comes earlier in the alphabet. If one word is LIGHTER than another, it stands before the other one in the CALL LIST.\n\nThe words of the list are numbered 1, 2, 3 and so on. The final round uses only one word, the word with the number K. The head of the school chooses K before anybody has seen the box, so it can happen that the CALL LIST does not have so many words. Then there is no final round, and Lavanya writes -1. Find the word of the final round, or -1 if there is no final round.",
  "plain": "Take the different words from the list, each one only once. Sort them so that shorter words come first, and words of the same length are in alphabetical order. Print the K-th word, counting from 1. If there are fewer than K different words, print -1.",
  "note": "Remove the repeated words before you count to K. Also, plain alphabetical order is wrong, because the length comes first.",
  "input": "Line 1: N, the number of chits.\nLine 2: K, the number that the head has chosen.\nNext N lines: one word each.",
  "output": "One line, the word of the final round, or -1.",
  "constraints": "1 ≤ N ≤ 50000, 1 ≤ K ≤ 50000\n1 ≤ letters in a word ≤ 15",
  "explain": "The word dal is on two chits, so one of them is thrown away.\nThe words with 3 letters are dal and oil. The words with 4 letters are rice and salt. The word apple has 5 letters.\nThe CALL LIST is dal, oil, rice, salt, apple.\nWord number 4 is salt. If both chits with dal stay, you get rice, which is wrong.",
  "tests": [
   {
    "input": "6\n4\nrice\ndal\nsalt\ndal\noil\napple",
    "output": "salt"
   },
   {
    "input": "3\n3\nsun\nsun\nmoon",
    "output": "-1"
   }
  ],
  "approach": [
   "Put all words into a set, so that every word stays only once.",
   "Sort the words by the pair (length, word).",
   "If the list has fewer than K words, print -1.",
   "Else print the word at place K, which is index K - 1 in the program."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = sys.stdin.read().split()\nn, k = int(data[0]), int(data[1])\nwords = sorted(set(data[2:n + 2]), key=lambda w: (len(w), w))\nprint(words[k - 1] if k <= len(words) else -1)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        int k = Integer.parseInt(in.readLine().trim());\n        HashSet<String> set = new HashSet<>();\n        for (int i = 0; i < n; i++) set.add(in.readLine().trim());\n        List<String> words = new ArrayList<>(set);\n        words.sort((a, b) -> a.length() != b.length() ? a.length() - b.length() : a.compareTo(b));\n        System.out.println(k <= words.size() ? words.get(k - 1) : \"-1\");\n    }\n}"
  }
 },
 {
  "slug": "the-broken-tile",
  "title": "The broken tile",
  "slot": "easy",
  "topic": "Greedy on digits",
  "reported": {
   "when": "2023–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "The cricket ground at Nagercoil has an old score board. A score is shown with metal tiles in one row, and every tile has one digit from 1 to 9. The digit 0 was lost years ago, so it is never on the board. The board can hold a very long row of tiles, much longer than any real score.\n\nLast week a bad lot of tiles came from the painter. All the tiles of the bad lot show the same digit, D. One tile of the bad lot is enough for a test, so the ground sends exactly one tile with the digit D back to the painter. It may be any tile on the board that shows D. A tile with another digit can not be sent.\n\nWhen a tile is taken out, all the tiles to the right of it slide one place to the left, so there is no hole in the row. The order of the tiles that stay is not changed. The number that you now read from left to right is called the FACE of the board. If D is on the board more than once, different choices can give different FACES. A FACE is PROUD if no other choice gives a larger FACE.\n\nJoseph works at the ground and wants the people in the stand to be happy, so he makes his choice in such a way that the FACE is PROUD. If the digit D is not on the board at all, he sends nothing and writes -1 in his diary. Find the PROUD FACE of the board, or -1 if no tile shows D.",
  "plain": "You get a number and a digit D. Remove exactly one D from the number, and keep the other digits in the same order. Choose the D so that the number left is as large as possible, and print it. If the number has no D, print -1.",
  "note": "Taking out the first D or the last D is not always right. It is best to remove a D when the digit after it is larger than D.",
  "input": "Line 1: the number on the board, a row of digits from 1 to 9 without spaces.\nLine 2: D, one digit.",
  "output": "One line, the PROUD FACE of the board, or -1.",
  "constraints": "2 ≤ digits on the board ≤ 100000\n1 ≤ D ≤ 9",
  "explain": "The board shows 525751 and D is 5, so there are three choices.\nWithout the first 5 the FACE is 25751. Without the second 5 it is 52751.\nWithout the third 5 the FACE is 52571.\nThe largest of these is 52751.",
  "tests": [
   {
    "input": "525751\n5",
    "output": "52751"
   },
   {
    "input": "3312\n5",
    "output": "-1"
   }
  ],
  "approach": [
   "All the results have the same number of digits, so the first place where two results differ decides.",
   "Removing a D puts the next digit into its place. This is good when the next digit is larger than D.",
   "Go from the left and remove the first D that has a larger digit right after it.",
   "If there is no such D, every removal makes a place smaller or equal, so do it as late as possible and remove the last D.",
   "If D never appears, print -1."
  ],
  "complexity": "O(L) time where L is the number of digits, O(L) space",
  "solution": {
   "python": "import sys\n\ndata = sys.stdin.read().split()\ns, d = data[0], data[1]\npos = -1\nfor i in range(len(s)):\n    if s[i] == d:\n        pos = i\n        if i + 1 < len(s) and s[i + 1] > d:\n            break\nprint(s[:pos] + s[pos + 1:] if pos >= 0 else -1)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        char d = in.readLine().trim().charAt(0);\n        int pos = -1;\n        for (int i = 0; i < s.length(); i++) {\n            if (s.charAt(i) == d) {\n                pos = i;\n                if (i + 1 < s.length() && s.charAt(i + 1) > d) break;\n            }\n        }\n        System.out.println(pos < 0 ? \"-1\" : s.substring(0, pos) + s.substring(pos + 1));\n    }\n}"
  }
 },
 {
  "slug": "cards-on-sports-day",
  "title": "Cards on sports day",
  "slot": "easy",
  "topic": "Sorting with a pair test",
  "reported": {
   "when": "2025",
   "source": "Title from a community list on GitHub",
   "url": "https://github.com/bhasidhshaik/Infosys-SP-DSE-resources"
  },
  "statement": "On sports day in a school at Guntur, N children walk onto the ground, and each child holds one card. On every card there is a whole number, and it is written without extra zeros in front. The same number can be on more than one card.\n\nThe children stand in one row, shoulder to shoulder, and the visitors read all the cards from left to right without a gap. What they read is one long number, and it is called the BANNER. All N children must be in the row, no card may be cut into pieces, and no card may be turned upside down, so a 6 stays a 6. The only thing that can be changed is the order of the children.\n\nHarika, the school captain, calls a row GRAND if no other order of the same children gives a BANNER of larger value. Last year she put the child with the largest number on the left, then the next largest, and so on. The visitors clapped, but the maths teacher did not, because the row was not GRAND. The band played for one hour, as in every year.\n\nThe BANNER is also shown on the electric board near the gate. The board shows it as a normal number is written, so when the value of the BANNER is zero, the board shows only one 0, no matter how many children are in the row. Find what the electric board shows when the row is GRAND.",
  "plain": "Put the numbers next to each other in some order so that they make one long number. Choose the order that makes this long number as large as possible, and use every number exactly once. Print the long number. If all the numbers are 0, print a single 0.",
  "note": "Sorting by size is wrong. The card 8 must stand before the card 80, because 880 is larger than 808.",
  "input": "Line 1: N, the number of children.\nNext N lines: one integer each, the number on a card.",
  "output": "One line, the number on the electric board.",
  "constraints": "1 ≤ N ≤ 20000\n0 ≤ number on a card ≤ 1000000000",
  "explain": "The cards are 8, 80, 87 and 5.\nThe row 8, 87, 80, 5 gives the BANNER 887805, and no other order gives a larger one.\nFrom largest to smallest the row would be 878085, which is less.",
  "tests": [
   {
    "input": "4\n8\n80\n87\n5",
    "output": "887805"
   },
   {
    "input": "3\n0\n0\n0",
    "output": "0"
   }
  ],
  "approach": [
   "Look at only two cards A and B, written as text.",
   "If A joined with B is larger than B joined with A, then A must stand to the left of B.",
   "Sort all the cards with this test and join them.",
   "If the first card after sorting is 0, then all cards are 0, so print one 0."
  ],
  "complexity": "O(N log N) comparisons of short texts, O(N) space",
  "solution": {
   "python": "import sys\nfrom functools import cmp_to_key\n\ndata = sys.stdin.read().split()\ncards = data[1:int(data[0]) + 1]\n\n\ndef compare(a, b):\n    x, y = a + b, b + a\n    if x > y:\n        return -1\n    if x < y:\n        return 1\n    return 0\n\n\ncards.sort(key=cmp_to_key(compare))\nprint('0' if cards[0] == '0' else ''.join(cards))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(in.readLine().trim());\n        String[] cards = new String[n];\n        for (int i = 0; i < n; i++) cards[i] = in.readLine().trim();\n        Arrays.sort(cards, (a, b) -> (b + a).compareTo(a + b));\n        if (cards[0].equals(\"0\")) {\n            System.out.println(\"0\");\n            return;\n        }\n        StringBuilder out = new StringBuilder();\n        for (String c : cards) out.append(c);\n        System.out.println(out);\n    }\n}"
  }
 },
 {
  "slug": "pads-in-the-helmet",
  "title": "Pads in the helmet",
  "slot": "easy",
  "topic": "Split by even and odd, then match greedily",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A cycling club in Mysuru takes N children on a ride. No child may ride without a helmet. The club has M helmets in its store. The size of a head and the size of a helmet are both whole numbers in centimetres, and a helmet is never cut or changed.\n\nA helmet that is smaller than the head can not be used by that child. If the size of the helmet is larger than the size of the head, some space stays free. The free space is the size of the helmet minus the size of the head. It is filled with foam pads. Every pad is exactly 1 centimetre thick, and a pad is never cut. The club has more pads than it can ever use, in three colours.\n\nChandru, the coach, has two rules for the pads. A helmet is CALM on a head if the pads fill all the free space and nothing is left free. When there is no free space, no pads are needed and the helmet is CALM too. A helmet is SAFE on a head if it is CALM and the number of pads on the left side is the same as the number of pads on the right side. Pads can only be put on these two sides.\n\nA child can ride only with a helmet that is SAFE on the head of that child. One helmet can be given to at most one child, and a child wears one helmet. The coach may give out the helmets in any way he likes, and some helmets may stay in the store. Find the largest number of children who can ride.",
  "plain": "Give helmets to children so that as many children as possible get one. A child can use a helmet if the helmet size is at least the head size and the difference is an even number: 0, 2, 4 and so on. The difference must be even because the left side and the right side get the same number of 1 cm pads. Each helmet goes to at most one child.",
  "note": "It is easy to check only that the helmet is large enough. The free space must also be an even number, so an even head never goes with an odd helmet.",
  "input": "Line 1: N, the number of children.\nNext N lines: one integer each, the size of a head.\nNext line: M, the number of helmets.\nNext M lines: one integer each, the size of a helmet.",
  "output": "One integer, the largest number of children who can ride.",
  "constraints": "1 ≤ N ≤ 100000, 1 ≤ M ≤ 100000\n1 ≤ size ≤ 1000000000",
  "explain": "Head 50 with helmet 54 needs 4 pads, 2 on each side. Head 52 with helmet 56 also needs 4 pads.\nHead 53 with helmet 53 needs no pads.\nFor head 55 only the helmet 51 is left, and it is too small.\nSo 3 children can ride. If you look only at the size, you get 4, which is wrong.",
  "tests": [
   {
    "input": "4\n52\n53\n50\n55\n4\n53\n56\n54\n51",
    "output": "3"
   },
   {
    "input": "2\n50\n51\n2\n49\n60",
    "output": "1"
   }
  ],
  "approach": [
   "The difference is even only when both numbers are even or both are odd. So split the work into two separate groups.",
   "Inside one group sort the heads and sort the helmets.",
   "Go through the helmets from small to large. If the helmet is large enough for the smallest head that still waits, give it to that child.",
   "If it is too small, no waiting child can use it, so leave it.",
   "Add the results of the two groups."
  ],
  "complexity": "O(N log N + M log M) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\nheads = sorted(data[1:n + 1])\nm = data[n + 1]\nhelmets = sorted(data[n + 2:n + 2 + m])\nserved = 0\nfor parity in (0, 1):\n    need = [x for x in heads if x % 2 == parity]\n    i = 0\n    for size in helmets:\n        if size % 2 == parity and i < len(need) and size >= need[i]:\n            i += 1\n    served += i\nprint(served)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static ArrayList<Integer>[] read() throws IOException {\n        @SuppressWarnings(\"unchecked\")\n        ArrayList<Integer>[] g = new ArrayList[]{new ArrayList<Integer>(), new ArrayList<Integer>()};\n        in.nextToken();\n        int n = (int) in.nval;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            int x = (int) in.nval;\n            g[x % 2].add(x);\n        }\n        Collections.sort(g[0]);\n        Collections.sort(g[1]);\n        return g;\n    }\n\n    public static void main(String[] args) throws IOException {\n        ArrayList<Integer>[] heads = read();\n        ArrayList<Integer>[] helmets = read();\n        int served = 0;\n        for (int p = 0; p < 2; p++) {\n            int i = 0;\n            for (int size : helmets[p]) {\n                if (i < heads[p].size() && size >= heads[p].get(i)) i++;\n            }\n            served += i;\n        }\n        System.out.println(served);\n    }\n}"
  }
 },
 {
  "slug": "the-wheel-that-greets",
  "title": "The wheel that greets",
  "slot": "easy",
  "topic": "Text search in a doubled string",
  "reported": {
   "when": "Interview, September 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A travelling fair has come to Salem, and its best part is the giant wheel. The wheel has some cabins around it, and one small English letter is painted on each cabin. Different cabins can have the same letter. At any time exactly one cabin stands at the gate.\n\nThe READING of the wheel is a word. You start with the letter of the cabin at the gate, then you take the letter of the next cabin, then the one after it, and you go on until you have taken every cabin exactly once. The READING when the fair opens is given to you.\n\nThe wheel has an old motor. One PUSH of the button moves the wheel by one cabin, so the cabin that was at the gate becomes the last one in the READING, and every other cabin comes one place earlier. The motor can not run the other way. There are lamps on the wheel too, but only half of them work.\n\nIlango, the owner, has a GREETING. It is a word that is not longer than the READING. The wheel is FRIENDLY if the READING begins with the GREETING, so its first letters are the letters of the GREETING in the same order. The letters after that can be anything. The guests are let in only when the wheel is FRIENDLY.\n\nA PUSH costs diesel, so Ilango wants as few of them as possible. If the wheel is FRIENDLY from the start, he needs 0. If the wheel can never become FRIENDLY, he writes -1 and paints it again. Find the smallest number of PUSHES that makes the wheel FRIENDLY, or -1.",
  "plain": "You get two words. In one move you take the first letter of the first word and put it at the end. Find the smallest number of moves after which the first word starts with the second word. Print 0 if it already does, and -1 if it never happens.",
  "note": "The GREETING can begin near the end of the first READING and go on at its start. If you search only inside the given word, you miss this case.",
  "input": "Line 1: the READING of the wheel when the fair opens, one word of small letters.\nLine 2: the GREETING, one word of small letters.",
  "output": "One integer, the smallest number of PUSHES, or -1.",
  "constraints": "1 ≤ length of the READING ≤ 100000\n1 ≤ length of the GREETING ≤ length of the READING",
  "explain": "The READING is lemsa and the GREETING is sale.\nAfter 1 PUSH the READING is emsal, and after 2 PUSHES it is msale.\nAfter 3 PUSHES it is salem, and this begins with sale.\nSo the answer is 3. The word sale is not inside lemsa itself, but the wheel is round.",
  "tests": [
   {
    "input": "lemsa\nsale",
    "output": "3"
   },
   {
    "input": "aabb\nbab",
    "output": "-1"
   }
  ],
  "approach": [
   "After R moves, the READING starts at place R of the first word and goes around.",
   "Write the first word two times in a row. Now every READING is a normal piece of this long word.",
   "Search the GREETING in the long word. The first place where it is found, counted from 0, is the answer.",
   "Use a search that never goes back in the long word (KMP), because a simple check can be too slow for words like aaaa...ab."
  ],
  "complexity": "O(L) time and O(L) space, where L is the length of the READING",
  "solution": {
   "python": "import sys\n\ndata = sys.stdin.read().split()\ns, t = data[0], data[1]\nm = len(t)\nback = [0] * m\nk = 0\nfor i in range(1, m):\n    while k and t[i] != t[k]:\n        k = back[k - 1]\n    if t[i] == t[k]:\n        k += 1\n    back[i] = k\ntext = s + s[:m - 1]\nk = 0\nanswer = -1\nfor i, ch in enumerate(text):\n    while k and ch != t[k]:\n        k = back[k - 1]\n    if ch == t[k]:\n        k += 1\n    if k == m:\n        answer = i - m + 1\n        break\nprint(answer)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String s = in.readLine().trim();\n        String t = in.readLine().trim();\n        int m = t.length();\n        int[] back = new int[m];\n        for (int i = 1, k = 0; i < m; i++) {\n            while (k > 0 && t.charAt(i) != t.charAt(k)) k = back[k - 1];\n            if (t.charAt(i) == t.charAt(k)) k++;\n            back[i] = k;\n        }\n        String text = s + s.substring(0, m - 1);\n        int answer = -1;\n        for (int i = 0, k = 0; i < text.length(); i++) {\n            while (k > 0 && text.charAt(i) != t.charAt(k)) k = back[k - 1];\n            if (text.charAt(i) == t.charAt(k)) k++;\n            if (k == m) {\n                answer = i - m + 1;\n                break;\n            }\n        }\n        System.out.println(answer);\n    }\n}"
  }
 },
 {
  "slug": "the-locked-counters",
  "title": "The locked counters",
  "slot": "easy",
  "topic": "Two cases, cheapest first",
  "reported": {
   "when": "August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The winter fair at Warangal has two kinds of counters. At an OPEN counter anybody can buy. At a LOCKED counter you can buy only after you have a gold PASS. There are N OPEN counters and M LOCKED counters. Every counter sells exactly one toy, there is only one piece of it, and its price is written on a board that everybody can read, even without a PASS.\n\nThe PASS is sold at the main gate for F rupees. One PASS is enough for all the LOCKED counters and for the whole evening, so nobody ever pays for it more than once. You do not have to buy it. The PASS is only a card, it is not a toy. It has a nice picture of a peacock.\n\nPranavi came with B rupees. She does not care which toys she gets or how much money goes home with her. A PLAN is a set of toys that she can really bring home. The money for all its toys, and for the PASS if at least one of the toys is from a LOCKED counter, is not more than B rupees. The JOY of a PLAN is the number of toys in it, and a PLAN with no toy has a JOY of 0.\n\nHer brother said that the PASS is a waste of money. Her sister said that it is always worth it. Both were wrong on some evening. Find the largest JOY that a PLAN of Pranavi can have.",
  "plain": "You have B rupees and want as many toys as possible. The toys of the first list can always be bought. The toys of the second list can be bought only if you also pay F one time. Each toy can be bought once. Print the largest number of toys.",
  "note": "After the PASS is paid, the OPEN toys are still for sale. Take the cheapest toys from both lists together, and compare this with not buying the PASS at all.",
  "input": "Line 1: N, the number of OPEN counters.\nLine 2: M, the number of LOCKED counters.\nLine 3: B, the money of Pranavi.\nLine 4: F, the price of the PASS.\nNext N lines: one integer each, the price of the toy at an OPEN counter.\nNext M lines: one integer each, the price of the toy at a LOCKED counter.",
  "output": "One integer, the largest JOY.",
  "constraints": "1 ≤ N ≤ 100000, 1 ≤ M ≤ 100000\n1 ≤ B ≤ 1000000000, 1 ≤ F ≤ 1000000000, 1 ≤ price ≤ 1000000000",
  "explain": "Without the PASS she can buy the toys for 4, 6 and 9 rupees. They cost 19, so the JOY is 3.\nWith the PASS she has 20 - 5 = 15 rupees for toys.\nThe cheapest toys of both kinds cost 2, 3, 4 and 5, together 14, so the JOY is 4.\nThe better one is 4.",
  "tests": [
   {
    "input": "4\n3\n20\n5\n6\n9\n4\n12\n2\n3\n5",
    "output": "4"
   },
   {
    "input": "2\n2\n10\n8\n3\n7\n1\n2",
    "output": "2"
   }
  ],
  "approach": [
   "To get the most toys, always buy the cheapest ones first.",
   "Case 1, no PASS: sort the OPEN prices and buy from the cheapest while the money B is enough.",
   "Case 2, with the PASS: this works only if B is at least F. Put both lists together, sort, and buy with B - F.",
   "Print the larger count."
  ],
  "complexity": "O((N + M) log (N + M)) time, O(N + M) space",
  "solution": {
   "python": "import sys\n\n\ndef most(prices, money):\n    count = 0\n    for p in sorted(prices):\n        if p > money:\n            break\n        money -= p\n        count += 1\n    return count\n\n\ndata = list(map(int, sys.stdin.read().split()))\nn, m, b, f = data[:4]\nfree = data[4:4 + n]\nlocked = data[4 + n:4 + n + m]\nprint(max(most(free, b), most(free + locked, b - f)))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static int most(List<Integer> prices, long money) {\n        Collections.sort(prices);\n        int count = 0;\n        for (int p : prices) {\n            if (p > money) break;\n            money -= p;\n            count++;\n        }\n        return count;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        long b = next(), f = next();\n        List<Integer> open = new ArrayList<>(), all = new ArrayList<>();\n        for (int i = 0; i < n; i++) {\n            int p = next();\n            open.add(p);\n            all.add(p);\n        }\n        for (int i = 0; i < m; i++) all.add(next());\n        System.out.println(Math.max(most(open, b), most(all, b - f)));\n    }\n}"
  }
 },
 {
  "slug": "the-painted-wheel",
  "title": "The painted wheel",
  "slot": "easy",
  "topic": "Only one new size is possible per place",
  "reported": {
   "when": "September 2026, off campus",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Unni paints wooden wheels for the village games near Thrissur. A wheel is made of N flat pieces that are fixed around one centre, one after the other. Each piece has an ARC, a whole number of degrees that is at least 1. All the pieces of one wheel can have different colours, but the colours do not matter for the price.\n\nA wheel is TRUE if its ARCS together make exactly one full circle of 360 degrees, not less and not more. The pieces for the new wheel were cut by a boy in a hurry. So the total of the ARCS may be right, too small or too large.\n\nWhen a wheel is not TRUE, the carpenter does a REPAIR. In a REPAIR he takes out exactly one piece and puts exactly one new piece in the same place. The new piece must also have an ARC that is a whole number of degrees and at least 1, and after the REPAIR the wheel must be TRUE. He never changes a second piece, and he never leaves a place empty.\n\nThe BEND of a REPAIR is the difference between the ARC of the new piece and the ARC of the piece that was taken out, always written without a minus sign. Every place on the wheel has its own RATE in rupees, because some places are hard to reach. The price of a REPAIR is its BEND multiplied by the RATE of the place where the piece was changed.\n\nA wheel that is already TRUE needs no REPAIR, and Unni pays 0. If no REPAIR is possible, the wheel is thrown away and he writes -1. Find the least money that Unni has to pay, or -1.",
  "plain": "The numbers in the list should have the total 360. If they already do, print 0. If not, change exactly one number to another whole number of at least 1 so that the total becomes 360. The cost is the size of the change multiplied by the RATE of that number. Print the smallest cost, or -1 if it is not possible.",
  "note": "When the total is too large, a small piece can not be used, because its new ARC would be 0 or less. The place with the lowest RATE is not always allowed.",
  "input": "Line 1: N, the number of pieces.\nNext N lines: two integers each, the ARC of the piece and the RATE of its place.",
  "output": "One integer, the least money to pay, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ ARC ≤ 360, 1 ≤ RATE ≤ 1000000",
  "explain": "The total is 100 + 20 + 150 + 130 = 400, so one piece must become 40 degrees smaller.\nThe piece with ARC 20 has the lowest RATE, but 20 - 40 is less than 1, so it can not be used.\nThe other prices are 40 x 5 = 200, 40 x 4 = 160 and 40 x 3 = 120.\nThe least money is 120.",
  "tests": [
   {
    "input": "4\n100 5\n20 1\n150 4\n130 3",
    "output": "120"
   },
   {
    "input": "2\n180 7\n180 9",
    "output": "0"
   }
  ],
  "approach": [
   "Add all the ARCS. If the total is 360, print 0.",
   "Else let G be 360 minus the total. Whichever piece you change, its new ARC must be the old ARC plus G.",
   "So the BEND is the same for every piece. Only the RATE is different.",
   "Among the pieces with old ARC plus G at least 1, find the lowest RATE.",
   "Print the BEND times this RATE, or -1 if there is no such piece."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\narcs = data[1:2 * n + 1:2]\nrates = data[2:2 * n + 1:2]\ngap = 360 - sum(arcs)\nif gap == 0:\n    print(0)\nelse:\n    allowed = [rate for arc, rate in zip(arcs, rates) if arc + gap >= 1]\n    print(abs(gap) * min(allowed) if allowed else -1)",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] arc = new int[n];\n        long[] rate = new long[n];\n        long gap = 360;\n        for (int i = 0; i < n; i++) {\n            arc[i] = next();\n            rate[i] = next();\n            gap -= arc[i];\n        }\n        if (gap == 0) {\n            System.out.println(0);\n            return;\n        }\n        long best = -1;\n        for (int i = 0; i < n; i++) {\n            if (arc[i] + gap >= 1 && (best < 0 || rate[i] < best)) best = rate[i];\n        }\n        System.out.println(best < 0 ? -1 : best * Math.abs(gap));\n    }\n}"
  }
 },
 {
  "slug": "heaps-beside-the-road",
  "title": "Heaps beside the road",
  "slot": "easy",
  "topic": "Fill each group as far as it goes",
  "reported": {
   "when": "February 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "After the harvest the farmers of a village near Kolhapur put their paddy in N heaps beside the road. The heaps stand in one straight line. The weight of each heap is a whole number of kilograms and is at least 1. The heaps can not be moved to another place in the line, because every heap lies on its own mat.\n\nGuarding many heaps at night is hard work. So the village lets Sanjana join heaps with her small cart. In one JOIN she takes two heaps that stand next to each other, with no other heap between them, and makes them one heap. The new heap has the weight of both together and stands where the two heaps stood. After that it is a heap like any other, and it can be part of another JOIN.\n\nThe cart is old, so there is one rule. A JOIN is ALLOWED only if the weight of the new heap is less than K kilograms. A heap that weighs K kilograms or more from the beginning is no problem. It just stays where it is, and it still has to be guarded.\n\nSanjana can do as many JOINS as she wants, in any order, also none. When she stops, the line is called a REST LINE. The weights in the REST LINE and the diesel in the cart do not matter for the guard. He is paid for each heap that is still there. Find the smallest number of heaps that a REST LINE can have.",
  "plain": "You have a row of numbers. You may replace two neighbours by their sum, but only if the sum is less than K. You can do this again and again. Find the smallest number of numbers that can be left at the end.",
  "note": "The new weight must be less than K, so a JOIN that gives exactly K is not ALLOWED. A single heap that is already K or more is allowed to stay and counts as one heap.",
  "input": "Line 1: N, the number of heaps.\nLine 2: K, the limit of the cart.\nNext N lines: one integer each, the weight of a heap, in the order of the line.",
  "output": "One integer, the smallest number of heaps in a REST LINE.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ K ≤ 1000000000, 1 ≤ weight ≤ 1000000000",
  "explain": "The heaps are 4, 6, 3, 2, 11, 5 and K is 10.\n4 and 6 make exactly 10, so this JOIN is not ALLOWED. 6 and 3 make 9, which is fine.\n9 and 2 make 11, so 2 stays alone. 11 is too heavy to join, and so 5 stays alone too.\nThe line is 4, 9, 2, 11, 5, so 5 heaps are left. No other way leaves fewer.",
  "tests": [
   {
    "input": "6\n10\n4\n6\n3\n2\n11\n5",
    "output": "5"
   },
   {
    "input": "4\n100\n5\n5\n5\n5",
    "output": "1"
   }
  ],
  "approach": [
   "At the end every heap is a group of neighbours of the first line. A group with two or more heaps must weigh less than K.",
   "Go from left to right and keep the weight of the group that is open now.",
   "If the next heap can be added and the weight is still less than K, add it.",
   "If not, close the group and start a new one with this heap.",
   "Making each group as long as possible leaves the fewest heaps for the rest, so the number of groups is the answer."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, k = data[0], data[1]\ngroups = 0\nweight = k\nfor x in data[2:n + 2]:\n    if weight + x < k:\n        weight += x\n    else:\n        groups += 1\n        weight = x\nprint(groups)",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = (int) next();\n        long k = next();\n        long weight = k;\n        int groups = 0;\n        for (int i = 0; i < n; i++) {\n            long x = next();\n            if (weight + x < k) {\n                weight += x;\n            } else {\n                groups++;\n                weight = x;\n            }\n        }\n        System.out.println(groups);\n    }\n}"
  }
 },
 {
  "slug": "proud-mango-trees",
  "title": "Proud mango trees",
  "slot": "easy",
  "topic": "Walking a grid from the outside to the inside",
  "reported": {
   "when": "23 April 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "Omkar looks after a mango garden near Ratnagiri. The trees stand in R rows with C trees in each row. In the morning his father walked through the garden and wrote for every tree how many ripe mangoes it has. These numbers are correct for the whole day. Omkar starts at the first tree of the first row.\n\nHis walk always follows the same way. He goes along the top row to its right end, then down the right side to the bottom, then along the bottom row back to the left end, and then up the left side until the next tree is one he has already visited. The trees that he has not visited yet make a smaller garden in the middle, and there he does the same again, beginning at its top left tree. He never visits a tree two times. If a garden has only one row or only one column left, he simply walks along it to its end.\n\nThe sun gets strong, so Omkar stops when he has visited exactly K trees. The first tree counts as a visited tree.\n\nA tree is PROUD if it is the first tree of the walk, or if its number is larger than the number of the tree that he visited just before it. It does not matter whether that earlier tree was PROUD. From a PROUD tree Omkar picks all the mangoes. From any other tree he picks nothing, even if his basket is empty. His basket is made of bamboo and is large enough for everything. Find how many mangoes are in the basket when he stops.",
  "plain": "Walk through the grid in circles from the outside to the inside, clockwise, starting at the top left corner. Stop after K cells. Add the number of the first cell. For every other visited cell, add its number only if it is larger than the number of the cell visited just before it. Print the total.",
  "note": "Compare a tree with the tree visited just before it, not with the last tree from which mangoes were picked. The stop after K trees counts every visited tree, also the ones where nothing is picked.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of trees in each row.\nLine 3: K, the number of trees that Omkar visits.\nNext R lines: C integers with spaces between them, the numbers of one row from left to right. The top row comes first.",
  "output": "One integer, the number of mangoes in the basket.",
  "constraints": "1 ≤ R ≤ 500, 1 ≤ C ≤ 500, 1 ≤ K ≤ R x C\n0 ≤ mangoes on a tree ≤ 1000000",
  "explain": "The first 11 trees of the walk have 5, 8, 2, 6, 4, 7, 2, 6, 1, 7, 3 mangoes.\n5 is the first tree. The trees with 8, 6, 7, 6 and 7 have more than the tree just before them.\nThe trees with 2, 4, 2, 1 and 3 are not PROUD, so nothing is picked there.\nThe basket has 5 + 8 + 6 + 7 + 6 + 7 = 39 mangoes.",
  "tests": [
   {
    "input": "3\n4\n11\n5 8 2 6\n7 3 9 4\n1 6 2 7",
    "output": "39"
   },
   {
    "input": "1\n3\n2\n4 4 9",
    "output": "4"
   }
  ],
  "approach": [
   "Keep four borders: top, bottom, left and right of the part that is not visited yet.",
   "Walk the top row, then the right side, then the bottom row, then the left side, and move the borders inside.",
   "Before the bottom row and the left side, check that such a row or column is still there. If not, you would visit trees twice.",
   "Write the numbers into one list in the order of the walk and cut it after K numbers.",
   "Add the first number and every number that is larger than the one before it."
  ],
  "complexity": "O(R x C) time, O(R x C) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nrows, cols, k = data[:3]\ng = [data[3 + i * cols:3 + (i + 1) * cols] for i in range(rows)]\nwalk = []\ntop, bottom, left, right = 0, rows - 1, 0, cols - 1\nwhile top <= bottom and left <= right:\n    walk += g[top][left:right + 1]\n    top += 1\n    for i in range(top, bottom + 1):\n        walk.append(g[i][right])\n    right -= 1\n    if top <= bottom:\n        for j in range(right, left - 1, -1):\n            walk.append(g[bottom][j])\n        bottom -= 1\n    if left <= right:\n        for i in range(bottom, top - 1, -1):\n            walk.append(g[i][left])\n        left += 1\ntotal = walk[0]\nfor i in range(1, k):\n    if walk[i] > walk[i - 1]:\n        total += walk[i]\nprint(total)",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n    static int seen = 0, k, before = -1;\n    static long total = 0;\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    static void visit(int x) {\n        if (seen == k) return;\n        seen++;\n        if (x > before) total += x;\n        before = x;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int rows = next(), cols = next();\n        k = next();\n        int[][] g = new int[rows][cols];\n        for (int i = 0; i < rows; i++)\n            for (int j = 0; j < cols; j++) g[i][j] = next();\n        int top = 0, bottom = rows - 1, left = 0, right = cols - 1;\n        while (top <= bottom && left <= right) {\n            for (int j = left; j <= right; j++) visit(g[top][j]);\n            top++;\n            for (int i = top; i <= bottom; i++) visit(g[i][right]);\n            right--;\n            if (top <= bottom) {\n                for (int j = right; j >= left; j--) visit(g[bottom][j]);\n                bottom--;\n            }\n            if (left <= right) {\n                for (int i = bottom; i >= top; i--) visit(g[i][left]);\n                left++;\n            }\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "the-long-arm",
  "title": "The long arm",
  "slot": "easy",
  "topic": "Weakest opponent first",
  "reported": {
   "when": "2021–23",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "On the last day of the village games near Rohtak there is an open arm wrestling table. Manpreet sits at the table and N players from other villages wait for her. In these games every person has a FORCE, which is a whole number. The FORCE of Manpreet at the beginning is S.\n\nShe calls the players to the table one at a time. She alone decides who comes next, and a player who has been at the table once does not come back. A match is a WIN for her if her FORCE at that moment is more than the FORCE of the player, and in no other case. If the two are equal, the judge calls it a tie, and a tie is not a WIN.\n\nEvery player carries a BONUS, a whole number that can also be 0. After a WIN the crowd shouts, and the FORCE of Manpreet grows by the BONUS of the player she has just beaten. It stays like this for all her later matches. She never becomes tired, and the size of the table is the same for everybody.\n\nThe first match that is not a WIN ends her day, and she can not call anybody after it. She may also stop before that whenever she wants, even without calling anybody. Her STREAK is the number of WINS on that day. Before the first match she can read the FORCE and the BONUS of every player on a list, so she can plan everything. Find the largest STREAK that Manpreet can have.",
  "plain": "You start with strength S. You can beat a player only if your strength is strictly more than the strength of that player. After you beat a player, your strength grows by the BONUS of that player. Each player can be played once, in any order you like. Print the largest number of players you can beat.",
  "note": "Equal FORCE is not a WIN. Also, a big BONUS does not help you decide the order, because the weakest player is always the safest next match.",
  "input": "Line 1: N, the number of players.\nLine 2: S, the FORCE of Manpreet at the beginning.\nNext N lines: two integers each, the FORCE and the BONUS of a player.",
  "output": "One integer, the largest STREAK.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ S ≤ 1000000000, 1 ≤ FORCE of a player ≤ 1000000000, 0 ≤ BONUS ≤ 1000000000",
  "explain": "Manpreet has FORCE 10. She beats the player with FORCE 9 and BONUS 3, and has 13.\nShe beats the other player with FORCE 9 and BONUS 0, and still has 13.\nThe next player also has FORCE 13. This is a tie and not a WIN.\nThe player with FORCE 17 is too strong as well, so the largest STREAK is 2.",
  "tests": [
   {
    "input": "4\n10\n13 5\n9 3\n9 0\n17 1",
    "output": "2"
   },
   {
    "input": "2\n5\n5 9\n6 1",
    "output": "0"
   }
  ],
  "approach": [
   "Her FORCE never goes down, so a player she can beat now can also be beaten later.",
   "A win never hurts, so meet the weakest player who is left.",
   "Sort the players by FORCE and go from the weakest to the strongest.",
   "Add the BONUS after every WIN and stop at the first player who is not weaker than her."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, force = data[0], data[1]\nplayers = sorted(zip(data[2:2 * n + 2:2], data[3:2 * n + 2:2]))\nwins = 0\nfor p, bonus in players:\n    if force <= p:\n        break\n    force += bonus\n    wins += 1\nprint(wins)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static long next() throws IOException {\n        in.nextToken();\n        return (long) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = (int) next();\n        long force = next();\n        long[][] p = new long[n][2];\n        for (int i = 0; i < n; i++) {\n            p[i][0] = next();\n            p[i][1] = next();\n        }\n        Arrays.sort(p, (a, b) -> Long.compare(a[0], b[0]));\n        int wins = 0;\n        for (long[] x : p) {\n            if (force <= x[0]) break;\n            force += x[1];\n            wins++;\n        }\n        System.out.println(wins);\n    }\n}"
  }
 },
 {
  "slug": "spots-for-the-carts",
  "title": "Spots for the carts",
  "slot": "easy",
  "topic": "Counting how many are present at once",
  "reported": {
   "when": "2025",
   "source": "Title from a community list on GitHub",
   "url": "https://github.com/bhasidhshaik/Infosys-SP-DSE-resources"
  },
  "statement": "The weekly market at Hubballi runs from midnight to midnight. The minutes of the day are numbered from 0 to 1439. N carts come to the market, and for every cart Shivappa knows two numbers in advance: the minute A in which it arrives and the minute D in which it leaves. A cart can be so quick that both are the same minute.\n\nA cart must stand on a SPOT. A SPOT is a square of paint on the ground, and there is place for one cart on it. A cart takes a SPOT when it arrives and stays on this SPOT until it leaves. It can not wait outside and it can not change to another SPOT in between.\n\nA minute is BLOCKED for a SPOT if a cart is on that SPOT for any part of the minute. The minute of arrival and the minute of leaving are both BLOCKED, and so is every minute between them. Two carts must never make the same minute BLOCKED on the same SPOT. When no cart needs it any more, a SPOT can be given to another cart, as often as you like.\n\nThe paint is yellow, and the market pays 85 rupees for each SPOT. Shivappa must paint all the SPOTS on the evening before, when no cart is there. All the SPOTS that he paints that evening together are called the PAINTING. A PAINTING is ENOUGH if every cart of the day can be given a SPOT under these rules. Find the smallest number of SPOTS in a PAINTING that is ENOUGH.",
  "plain": "Every cart is in the market from minute A to minute D, and both of these minutes count. Two carts that are there in the same minute need two different SPOTS. Find the smallest number of SPOTS that is enough for all carts. This is the largest number of carts that are present in one minute.",
  "note": "When one cart leaves in minute 20 and another arrives in minute 20, they can not use the same SPOT. The next cart can come only from minute 21.",
  "input": "Line 1: N, the number of carts.\nNext N lines: two integers each, A and D of a cart. The carts are in no special order.",
  "output": "One integer, the smallest number of SPOTS.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ A ≤ D ≤ 1439",
  "explain": "In minute 20 the cart 10 to 20 is still there, because the minute of leaving is BLOCKED.\nIn the same minute the cart 20 to 30 arrives, and the cart 15 to 25 is also there.\nSo minute 20 needs 3 SPOTS, and no other minute needs more.\nIf a SPOT could be used again in the same minute, 2 SPOTS would be enough, but this is not the rule.",
  "tests": [
   {
    "input": "4\n10 20\n20 30\n15 25\n5 12",
    "output": "3"
   },
   {
    "input": "3\n0 5\n6 9\n10 10",
    "output": "1"
   }
  ],
  "approach": [
   "The number of SPOTS needed is the largest number of carts present in the same minute.",
   "Make a list with one place for each minute. Write +1 at minute A, when a cart comes.",
   "Write -1 at minute D + 1, because the SPOT is free only after minute D.",
   "Go through the minutes in order, add up these numbers, and keep the largest total."
  ],
  "complexity": "O(N + T) time and O(T) space, where T is the 1440 minutes of the day",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\nchange = [0] * 1442\nfor a in data[1:2 * n + 1:2]:\n    change[a] += 1\nfor d in data[2:2 * n + 1:2]:\n    change[d + 1] -= 1\nbest = now = 0\nfor c in change:\n    now += c\n    if now > best:\n        best = now\nprint(best)",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] change = new int[1442];\n        for (int i = 0; i < n; i++) {\n            change[next()]++;\n            change[next() + 1]--;\n        }\n        int now = 0, best = 0;\n        for (int c : change) {\n            now += c;\n            best = Math.max(best, now);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "the-long-break",
  "title": "The long break",
  "slot": "easy",
  "topic": "Moving window with a limited count",
  "reported": {
   "when": "2025",
   "source": "Title from a community list on GitHub",
   "url": "https://github.com/bhasidhshaik/Infosys-SP-DSE-resources"
  },
  "statement": "Devika teaches in a hill school near Shimla. In April she receives the diary of the new school year. The diary has one letter for each day, and the days follow one another without a gap. H is a holiday. W is a working day. E is an exam day. The diary also has a page for phone numbers, but she never uses it.\n\nEvery teacher has K LEAVES for the year. One LEAVE turns one W day into a FREE day. The principal signs every LEAVE for a W day without a question. For an E day he never signs, so an E day can not become FREE in any way. An H day is FREE from the start and needs no LEAVE. A LEAVE that is not used by the end of the year is simply lost, and nobody has to use all of them.\n\nA BREAK is a group of one or more days that follow one another directly in the diary, and every day in the group is FREE. The LENGTH of a BREAK is the number of its days, with the holidays and the days of LEAVE both counted.\n\nDevika wants to visit her sister, who lives very far away. One long BREAK is better for her than many short ones, so only the longest BREAK of the year is important to her. She can place her LEAVES in the diary as she likes before the year begins. If no BREAK is possible at all, the LENGTH is 0. Find the LENGTH of the longest BREAK that she can make.",
  "plain": "You have a word with the letters H, W and E. Find the longest piece of neighbouring letters that has no E in it and at most K letters W. Print its length. A LEAVE changes one W into a free day, but it can not change an E.",
  "note": "An exam day is not a working day that needs a LEAVE. It cuts the year, and no BREAK can go over it.",
  "input": "Line 1: K, the number of LEAVES.\nLine 2: the diary, one word with the letters H, W and E.",
  "output": "One integer, the LENGTH of the longest BREAK.",
  "constraints": "0 ≤ K ≤ 100000\n1 ≤ days in the diary ≤ 100000",
  "explain": "The diary is HHWEHHWWH and K is 2.\nBefore the exam day there are 3 days, HHW, and one LEAVE makes them a BREAK of 3.\nAfter the exam day there are 5 days, HHWWH, and two LEAVES make them a BREAK of 5.\nThe answer is 5. A piece such as HHWEHH has 6 days, but the exam day is inside it.",
  "tests": [
   {
    "input": "2\nHHWEHHWWH",
    "output": "5"
   },
   {
    "input": "0\nEWWE",
    "output": "0"
   }
  ],
  "approach": [
   "Keep a piece of the diary with a left end and a right end, and count the W days in it.",
   "Move the right end one day at a time.",
   "If the new day is E, start again with an empty piece after it and set the count to 0.",
   "If the count of W is larger than K, move the left end to the right until the count is K again.",
   "After every step the piece can be made FREE, so keep the largest length."
  ],
  "complexity": "O(L) time where L is the number of days, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = sys.stdin.read().split()\nk, diary = int(data[0]), data[1]\nleft = work = best = 0\nfor i, day in enumerate(diary):\n    if day == 'E':\n        left = i + 1\n        work = 0\n        continue\n    if day == 'W':\n        work += 1\n    while work > k:\n        if diary[left] == 'W':\n            work -= 1\n        left += 1\n    if i - left + 1 > best:\n        best = i - left + 1\nprint(best)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        int k = Integer.parseInt(in.readLine().trim());\n        String s = in.readLine().trim();\n        int left = 0, work = 0, best = 0;\n        for (int i = 0; i < s.length(); i++) {\n            char day = s.charAt(i);\n            if (day == 'E') {\n                left = i + 1;\n                work = 0;\n                continue;\n            }\n            if (day == 'W') work++;\n            while (work > k) {\n                if (s.charAt(left) == 'W') work--;\n                left++;\n            }\n            best = Math.max(best, i - left + 1);\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "two-training-camps",
  "title": "Two training camps",
  "slot": "easy",
  "topic": "Sorting by the difference of two costs",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "A hockey club in Ranchi has 2N players. Before the season it sends them to two training camps, the CITY camp and the LAKE camp. The camps are on the same days, so one player can be in only one of them. The food is better at the LAKE camp, but the club has decided that wishes do not count.\n\nEach camp has exactly N beds. Two players never share a bed, and every player of the club must have a bed in one of the two camps. Because of this no bed stays empty in the end.\n\nThe players come from different villages, and each one travels from home. For every player the office knows two bus fares in rupees, the fare to the CITY camp and the fare to the LAKE camp. The club pays the fare of the camp to which the player is really sent, and it pays nothing for the other one.\n\nA LIST says for every player to which camp he goes. A LIST is FAIR if both camps get as many players as they have beds. The BILL of a FAIR LIST is the total of all the fares that the club pays. Sushma, who keeps the money, first sent every player to the camp with the lower fare. Her BILL was very small, but one camp had too many players and the coach tore up the LIST. She then moved some players who were easy to find on the paper, and the BILL was larger than needed. Find the smallest BILL that a FAIR LIST can have.",
  "plain": "There are 2N people and two camps. Exactly N people must go to the first camp and the other N to the second one. Each person has one price for each camp. Choose who goes where so that the total price is as small as possible, and print this total.",
  "note": "You can not send everybody to the cheaper camp, because each camp must get exactly N players. What matters is the difference between the two fares of a player, not how low one fare is.",
  "input": "Line 1: N, the number of beds in each camp.\nNext 2N lines: two integers each, the fare to the CITY camp and the fare to the LAKE camp for one player.",
  "output": "One integer, the smallest BILL.",
  "constraints": "1 ≤ N ≤ 50000\n1 ≤ fare ≤ 1000000000",
  "explain": "For every player the LAKE camp is cheaper, but only 2 players can go there.\nSend players 1 and 3 to the CITY camp for 30 + 40 = 70.\nSend players 2 and 4 to the LAKE camp for 10 + 45 = 55.\nThe BILL is 70 + 55 = 125. No other FAIR LIST has a smaller BILL.",
  "tests": [
   {
    "input": "2\n30 20\n50 10\n40 35\n60 45",
    "output": "125"
   },
   {
    "input": "1\n7 7\n3 9",
    "output": "10"
   }
  ],
  "approach": [
   "First send everybody to the LAKE camp and add these fares.",
   "Now N players must move to the CITY camp. Moving one player changes the BILL by CITY fare minus LAKE fare.",
   "This change does not depend on the other players, so work it out for each one and sort the changes.",
   "Add the N smallest changes to the total. A change can be below zero, and this is fine."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\ncity = data[1:4 * n + 1:2]\nlake = data[2:4 * n + 1:2]\nchange = sorted(c - l for c, l in zip(city, lake))\nprint(sum(lake) + sum(change[:n]))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        Integer[] change = new Integer[2 * n];\n        long bill = 0;\n        for (int i = 0; i < 2 * n; i++) {\n            int city = next(), lake = next();\n            bill += lake;\n            change[i] = city - lake;\n        }\n        Arrays.sort(change);\n        for (int i = 0; i < n; i++) bill += change[i];\n        System.out.println(bill);\n    }\n}"
  }
 },
 {
  "slug": "climbs-at-the-carrom-club",
  "title": "Climbs at the carrom club",
  "slot": "easy",
  "topic": "Short rising groups, try every piece",
  "reported": {
   "when": "2 August 2026",
   "source": "Let’s Code, reported by candidates",
   "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
  },
  "statement": "The carrom club in Kochi has its own way of counting. In each round a player gets a POINT, a whole number from -9 to 9. A POINT below zero means that the player lost coins in the round, and a POINT of 0 means that nothing happened. Anjali has played N rounds this year, and all her POINTS are in the club book in the order in which she played.\n\nThe club looks for CLIMBS in the book. Take one or more rounds that were played directly one after the other, with no round left out between the first and the last of them. These rounds are a CLIMB if in every round, except the first one of the group, the POINT is larger than the POINT of the round just before it. A single round is always a CLIMB, because there is nothing to compare. Two equal POINTS next to each other can not be in the same CLIMB. A part of a long CLIMB can also be taken as a CLIMB of its own.\n\nThe GLORY of a CLIMB is what you get when you multiply all the POINTS in it. For a CLIMB of one round, the GLORY is the POINT of this round. Two POINTS below zero give a positive number when they are multiplied, as in school. The GLORY of a CLIMB can be below zero too.\n\nThe best player of the club gets a new striker, a towel and a cup of tea. For that the club needs one number from every player. Find the largest GLORY among all the CLIMBS in the book of Anjali.",
  "plain": "Take a piece of neighbouring numbers in which every number is larger than the one before it. Multiply all numbers of the piece. Find the largest result over all such pieces. A piece can also be only one number long.",
  "note": "The longest CLIMB is not always the best one. You may have to leave out rounds at its beginning or its end, for example to have an even count of numbers below zero.",
  "input": "Line 1: N, the number of rounds.\nNext N lines: one integer each, the POINT of a round, in the order of play.",
  "output": "One integer, the largest GLORY.",
  "constraints": "1 ≤ N ≤ 100000\n-9 ≤ POINT ≤ 9",
  "explain": "The rounds -5, -3, -1, 4 are the longest CLIMB, but their GLORY is -60.\nThe part -5, -3 is also a CLIMB, and its GLORY is 15.\nThe part -3, -1, 4 gives 12, and the round 4 alone gives 4.\nThe two rounds with 4 next to each other are not one CLIMB, so 16 is not possible.\nThe largest GLORY is 15.",
  "tests": [
   {
    "input": "7\n3\n-5\n-3\n-1\n4\n4\n2",
    "output": "15"
   },
   {
    "input": "2\n-3\n-6",
    "output": "-3"
   }
  ],
  "approach": [
   "There are only 19 different POINTS from -9 to 9, so a CLIMB can never have more than 19 rounds.",
   "Take every round as the first round of a CLIMB.",
   "Go to the right while the POINTS become larger, and multiply step by step.",
   "After every step compare the product with the best one so far.",
   "This is at most 19 steps for each round, so it is fast enough."
  ],
  "complexity": "O(19 x N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\na = data[1:data[0] + 1]\nn = len(a)\nbest = -10\nfor i in range(n):\n    glory = last = a[i]\n    if glory > best:\n        best = glory\n    j = i + 1\n    while j < n and a[j] > last:\n        last = a[j]\n        glory *= last\n        if glory > best:\n            best = glory\n        j += 1\nprint(best)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            a[i] = (int) in.nval;\n        }\n        long best = Long.MIN_VALUE;\n        for (int i = 0; i < n; i++) {\n            long glory = a[i];\n            best = Math.max(best, glory);\n            for (int j = i + 1; j < n && a[j] > a[j - 1]; j++) {\n                glory *= a[j];\n                best = Math.max(best, glory);\n            }\n        }\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "shade-over-the-street",
  "title": "Shade over the street",
  "slot": "easy",
  "topic": "Sorting and joining intervals",
  "reported": {
   "when": "2022–25",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "In summer the shop owners of a long straight street in Jaipur hang cloths over it. Every point of the street has a DISTANCE in metres from the old gate. A cloth covers the street from the DISTANCE S to the DISTANCE E, both end points included, and E is always larger than S. There are N cloths. They hang at different heights, so one cloth can be partly or fully above another.\n\nTwo cloths are FRIENDS if there is at least one point of the street that is covered by both of them. A single common point is enough, even if it is only an end point.\n\nTwo cloths belong to the same ROOF if they are FRIENDS, or if you can go from one to the other in some steps, where each step goes from a cloth to one of its FRIENDS. A cloth without any FRIENDS is a ROOF by itself. So every cloth belongs to exactly one ROOF, and two cloths of the same ROOF do not have to be FRIENDS.\n\nThe SPAN of a ROOF is the largest E of its cloths minus the smallest S of its cloths. Rukhsana paid for the cloths and thinks that the length of the shade is the total length of all the cloths. She is wrong, because shade over shade does not help anybody, and red cloths fade first anyway.\n\nThe town wants to print two numbers in the newspaper. Find the number of ROOFS and the total of all their SPANS.",
  "plain": "Each cloth is a piece of a line from S to E. Pieces that overlap, or that touch at an end point, are joined into one bigger piece. Print how many pieces you have after all the joining, and the total length of these pieces.",
  "note": "A cloth can lie completely inside another one. When you join them, the end of the ROOF is the larger of the two ends, not the end of the last cloth.",
  "input": "Line 1: N, the number of cloths.\nNext N lines: two integers each, S and E of a cloth. The cloths are in no special order.",
  "output": "Two integers on one line with a space between them, the number of ROOFS and the total of their SPANS.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ S < E ≤ 1000000000",
  "explain": "The cloths 1 to 4 and 4 to 6 share the point 4, so they are one ROOF from 1 to 6 with the SPAN 5.\nThe cloth 10 to 11 lies inside the cloth 9 to 12, so they are one ROOF with the SPAN 3.\nThe cloth 14 to 15 has no FRIENDS, and its SPAN is 1.\nThere are 3 ROOFS and the total is 5 + 3 + 1 = 9.",
  "tests": [
   {
    "input": "5\n4 6\n9 12\n1 4\n14 15\n10 11",
    "output": "3 9"
   },
   {
    "input": "2\n0 10\n2 3",
    "output": "1 10"
   }
  ],
  "approach": [
   "Sort the cloths by S, so that they come from left to right.",
   "Keep the start and the end of the ROOF that is open now.",
   "If the next cloth starts at or before this end, it belongs to the ROOF. The new end is the larger of both ends.",
   "If it starts after the end, close the ROOF, add its SPAN, and open a new one.",
   "Do not forget to close the last ROOF."
  ],
  "complexity": "O(N log N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\ncloths = sorted(zip(data[1:2 * n + 1:2], data[2:2 * n + 1:2]))\nroofs = total = 0\nend = -1\nfor s, e in cloths:\n    if s > end:\n        roofs += 1\n        total += e - s\n        end = e\n    elif e > end:\n        total += e - end\n        end = e\nprint(roofs, total)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[][] c = new int[n][2];\n        for (int i = 0; i < n; i++) {\n            c[i][0] = next();\n            c[i][1] = next();\n        }\n        Arrays.sort(c, (a, b) -> Integer.compare(a[0], b[0]));\n        long total = 0;\n        int roofs = 0, end = -1;\n        for (int[] x : c) {\n            if (x[0] > end) {\n                roofs++;\n                total += x[1] - x[0];\n                end = x[1];\n            } else if (x[1] > end) {\n                total += x[1] - end;\n                end = x[1];\n            }\n        }\n        System.out.println(roofs + \" \" + total);\n    }\n}"
  }
 },
 {
  "slug": "the-honest-register",
  "title": "The honest register",
  "slot": "easy",
  "topic": "Balance of two signs",
  "reported": {
   "when": "2021–26",
   "source": "CampusMonk list",
   "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
  },
  "statement": "The village library near Mangaluru owns many copies of only one book, a very popular school guide. Vinay sits at the desk and keeps the register of the day. When a copy goes out he writes T, and when a copy comes back he writes R. He writes the letters in one row, in the order in which things happen. There are always more copies on the shelf than people in the village, so a copy can go out at any time.\n\nIn the morning all the copies are on the shelf, and in the evening, when the door is closed, all of them are on the shelf again. So a true register has two marks. At no point of the day have more copies come back than have gone out. And over the whole day the number of copies that came back is the same as the number that went out. A register is called HONEST if it has both marks. An empty register is HONEST too.\n\nVinay talks a lot and sometimes forgets to write a letter, so his register is not always HONEST. The rules of the library do not let him rub out a letter, change it, or move it. He may only add new letters. Each new letter is a T or an R, and he can put it at any place in the row, before the first letter, between two letters, or after the last one. A letter that he adds this way is called a PATCH.\n\nThe head of the library counts the PATCHES at the end of each month. Find the smallest number of PATCHES that makes the register HONEST.",
  "plain": "You have a row of the letters T and R. In every beginning part of the row there must be at least as many T as R, and in the whole row both counts must be equal. You may add letters anywhere. Print the fewest letters you must add. If the row is already fine, print 0.",
  "note": "It is not enough to compare the number of T with the number of R. The row RT has one of each, but it still needs two PATCHES.",
  "input": "Line 1: the register, one word with the letters T and R.",
  "output": "One integer, the smallest number of PATCHES.",
  "constraints": "1 ≤ letters in the register ≤ 100000",
  "explain": "The register is RTTRRRT.\nWith 3 new letters it can become TRTTRRTRTR, which is HONEST. Fewer than 3 new letters are not enough.\nThe counts are 3 T and 4 R, so comparing them would give only 1, which is wrong.",
  "tests": [
   {
    "input": "RTTRRRT",
    "output": "3"
   },
   {
    "input": "TTRR",
    "output": "0"
   }
  ],
  "approach": [
   "Read the letters from the left and keep the number of copies that are outside.",
   "For T, add 1 to this number.",
   "For R, take 1 away. If the number is already 0, a T is missing, so count one PATCH and leave the number at 0.",
   "At the end each copy that is still outside needs one R, so add this number to the PATCHES."
  ],
  "complexity": "O(L) time where L is the number of letters, O(1) extra space",
  "solution": {
   "python": "import sys\n\nrow = sys.stdin.readline().strip()\noutside = patches = 0\nfor ch in row:\n    if ch == 'T':\n        outside += 1\n    elif outside > 0:\n        outside -= 1\n    else:\n        patches += 1\nprint(patches + outside)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        String row = in.readLine().trim();\n        int outside = 0, patches = 0;\n        for (int i = 0; i < row.length(); i++) {\n            if (row.charAt(i) == 'T') outside++;\n            else if (outside > 0) outside--;\n            else patches++;\n        }\n        System.out.println(patches + outside);\n    }\n}"
  }
 },
 {
  "slug": "horns-in-the-hills",
  "title": "Horns in the hills",
  "slot": "easy",
  "topic": "Passing a value from parent to child",
  "reported": {
   "when": "6 December 2026",
   "source": "FastPrep, reported by a candidate",
   "url": "https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk"
  },
  "statement": "A village in the hills of Madikeri has N houses with the numbers 1 to N. House 1 is at the top. Every other house has exactly one UPPER house, and the number of the UPPER house is always smaller than its own number. When there is news, it starts at house 1 and travels down. Each house shouts it once, and the shout goes to all the houses that have this house as their UPPER house.\n\nEvery house has a VOICE while the news is on its way, and also a NOISE. The NOISE is fixed and comes from the river and the coffee machines near the house. The VOICE is found with the rules below.\n\nThe village can give horns to some houses. A house with a horn always has the VOICE L, whatever its NOISE is and whatever comes from above. House 1 always gets a horn. For every other house, look at the VOICE of its UPPER house and take away 1, because a shout becomes weaker on the way. What is left is called the ECHO of the house. If the ECHO is more than the NOISE of the house, the house has understood the news, it gets no horn, and its VOICE is equal to its ECHO. If the ECHO is not more than the NOISE, the house has understood nothing, so it gets a horn.\n\nPonnappa has to buy the horns before the rains, and each horn costs the same. The number of goats in the village is larger than the number of houses. Find the total number of horns that the village gives, with the horn of house 1 counted too.",
  "plain": "House 1 has the value L and one horn. For every other house take the value of its UPPER house minus 1. If this is strictly more than the NOISE of the house, the house keeps this value and needs no horn. If not, the house gets a horn and its value is L again. Print the number of horns.",
  "note": "An ECHO that is equal to the NOISE is not enough. Also, a house with a horn starts again with the full VOICE L, and this helps all the houses below it.",
  "input": "Line 1: N, the number of houses.\nLine 2: L, the VOICE of a house with a horn.\nNext N - 1 lines: one integer each, the UPPER house of house 2, of house 3, up to house N.\nNext N lines: one integer each, the NOISE of house 1, of house 2, up to house N.",
  "output": "One integer, the number of horns.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ L ≤ 1000000000, 0 ≤ NOISE ≤ 1000000000",
  "explain": "House 1 has a horn and the VOICE 5. The ECHO of house 2 is 4, more than 3, so its VOICE is 4.\nThe ECHO of house 3 is also 4, but its NOISE is 4, so house 3 gets a horn.\nHouse 4 has the ECHO 3, more than 1. House 5 has the ECHO 3 and the NOISE 3, so it gets a horn and the VOICE 5.\nHouse 6 is below house 5, its ECHO is 4 and more than 3, so it needs no horn.\nHouses 1, 3 and 5 have horns, so the answer is 3.",
  "tests": [
   {
    "input": "6\n5\n1\n1\n2\n2\n5\n9\n3\n4\n1\n3\n3",
    "output": "3"
   },
   {
    "input": "3\n1\n1\n1\n0\n0\n0",
    "output": "3"
   }
  ],
  "approach": [
   "The UPPER house always has a smaller number, so its VOICE is known when you go through the houses from 1 to N.",
   "Give house 1 the VOICE L and count one horn.",
   "For each next house work out the ECHO, which is the VOICE of its UPPER house minus 1.",
   "If the ECHO is larger than the NOISE, save it as the VOICE. If not, count a horn and save L."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, full = data[0], data[1]\nupper = [0, 0] + data[2:n + 1]\nnoise = [0] + data[n + 1:2 * n + 1]\nvoice = [0] * (n + 1)\nvoice[1] = full\nhorns = 1\nfor i in range(2, n + 1):\n    echo = voice[upper[i]] - 1\n    if echo > noise[i]:\n        voice[i] = echo\n    else:\n        voice[i] = full\n        horns += 1\nprint(horns)",
   "java": "import java.io.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), full = next();\n        int[] upper = new int[n + 1];\n        int[] voice = new int[n + 1];\n        for (int i = 2; i <= n; i++) upper[i] = next();\n        next();\n        voice[1] = full;\n        int horns = 1;\n        for (int i = 2; i <= n; i++) {\n            int noise = next();\n            int echo = voice[upper[i]] - 1;\n            if (echo > noise) {\n                voice[i] = echo;\n            } else {\n                voice[i] = full;\n                horns++;\n            }\n        }\n        System.out.println(horns);\n    }\n}"
  }
 },
 {
  "slug": "the-school-photo",
  "title": "The school photo",
  "slot": "easy",
  "topic": "Next item that is at least as tall",
  "statement": "A photographer comes to a school in Nashik once a year. N children stand in one row from the left to the right, and the teacher has written down the height of each child in this order. Some children have the same height. The photographer needs time for his camera, so he gives the children a small task.\n\nOn his call all the children turn to the right. Now each child looks along the row at the children who stand on his or her right side, first at the nearest one, then at the next one, and so on. A child who is shorter than the one who looks does not stop the look, because it can pass over the head. A child who is taller than the one who looks, or has the same height, is called a WALL for that look. The look ends at the first WALL. If there is no WALL, the look goes on to the last child of the row.\n\nThe VIEW of a child is the number of children that the look has met. All the shorter children on the way are counted, and if the look ended at a WALL, this WALL is counted as well. The children behind the WALL are not counted, even if they are very tall. The last child in the row has nobody on the right side, so the VIEW of that child is 0.\n\nTejas has the camera ready before the counting is finished, and the photo is taken with everybody still looking to the right. The task goes on after it. Every child calls out his or her VIEW, and the teacher adds up all of them on the board. Find the number that the teacher gets.",
  "plain": "For each number in the row, go to the right and count the numbers one by one. Stop after you have counted the first number that is equal or larger. If there is no such number, count up to the end of the row. Add the counts of all positions and print the total.",
  "note": "A child of the same height is also a WALL, so the look stops there. The WALL itself is counted once in the VIEW.",
  "input": "Line 1: N, the number of children.\nNext N lines: one integer each, the height of a child, from the left to the right.",
  "output": "One integer, the total of all VIEWS.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ height ≤ 1000000000",
  "explain": "The heights are 5, 3, 4, 5, 2, 6. The first child looks at 3 and 4 and stops at the next 5, so the VIEW is 3.\nThe child with 3 stops at 4, and the child with 4 stops at 5, so both have the VIEW 1.\nThe second child with 5 looks at 2 and stops at 6, so the VIEW is 2.\nThe child with 2 has the VIEW 1 and the last child has 0.\nThe total is 3 + 1 + 1 + 2 + 1 + 0 = 8.",
  "tests": [
   {
    "input": "6\n5\n3\n4\n5\n2\n6",
    "output": "8"
   },
   {
    "input": "3\n7\n6\n5",
    "output": "3"
   }
  ],
  "approach": [
   "Checking every child to the right for each child is too slow when the row is long.",
   "Go from left to right and keep a pile of the children who have not met a WALL yet. Their heights become smaller towards the top of the pile.",
   "When a new child comes, take away from the top every child who is not taller than the new one. The new child is the WALL, and the VIEW is the difference of the two places.",
   "Then put the new child on the pile.",
   "Children who stay on the pile at the end see everybody up to the last place."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\nh = data[1:n + 1]\npile = []\ntotal = 0\nfor i, x in enumerate(h):\n    while pile and h[pile[-1]] <= x:\n        total += i - pile.pop()\n    pile.append(i)\nfor i in pile:\n    total += n - 1 - i\nprint(total)",
   "java": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n        in.nextToken();\n        int n = (int) in.nval;\n        int[] h = new int[n];\n        int[] pile = new int[n];\n        int size = 0;\n        long total = 0;\n        for (int i = 0; i < n; i++) {\n            in.nextToken();\n            h[i] = (int) in.nval;\n            while (size > 0 && h[pile[size - 1]] <= h[i]) {\n                total += i - pile[--size];\n            }\n            pile[size++] = i;\n        }\n        while (size > 0) total += n - 1 - pile[--size];\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "tanks-and-pipes",
  "title": "Tanks and pipes",
  "slot": "easy",
  "topic": "Square-free part, merging counts up a tree",
  "reported": {
   "when": "Infosys sample paper",
   "source": "Infosys sample paper",
   "url": "https://rec-test.infosys.com/iwa-web/public/instructions/Sample_Test_SP_DSE.pdf"
  },
  "statement": "A village near Anantapur has N water tanks with the numbers 1 to N. Tank 1 is the main tank on the hill. The tanks are joined by N - 1 pipes, and from tank 1 you can reach every other tank through the pipes in exactly one way if you never use a pipe twice. The list of pipes says only which two tanks a pipe joins. It does not say in which direction the water flows, but the water always flows away from tank 1.\n\nEach tank has a CODE painted on it, a whole number that is at least 1. Different tanks can have the same CODE. The paint is always blue.\n\nThe ZONE of a tank is the tank itself together with all the tanks whose water must flow through it on the way from tank 1. So the ZONE of tank 1 is the whole village, and a tank from which no water flows on has only itself in its ZONE.\n\nTwo different tanks are a TWIN PAIR if the CODE of the first multiplied by the CODE of the second gives a number that you can also get by multiplying some whole number by itself. The order of the two tanks is not important, so the same two tanks are never counted as two TWIN PAIRS. The BEAUTY of a tank is the number of TWIN PAIRS in which both tanks are in the ZONE of this tank. If there is no such pair, the BEAUTY is 0.\n\nYamini has to write the BEAUTY of every tank from 1 to N on one sheet and add all of them. The total can be very large, so she writes only what is left after dividing it by 1000000007. Find the number that Yamini writes.",
  "plain": "You have a tree with the root 1, and each node has a number. For every node, look at the part of the tree below it, with the node itself. Count the pairs of different nodes there whose numbers multiply to a perfect square. Add these counts over all nodes and print the total modulo 1000000007.",
  "note": "One pair is counted many times, once for every tank that has both of them in its ZONE. Also, two CODES can make a square together even if neither of them is a square, for example 2 and 8. This one is long for Question 1, but the Infosys sample paper really has this type as its Easy question.",
  "input": "Line 1: N, the number of tanks.\nNext N lines: one integer each, the CODE of tank 1, of tank 2, up to tank N.\nNext N - 1 lines: two integers each, the numbers of the two tanks that a pipe joins.",
  "output": "One integer, the total of all BEAUTY values modulo 1000000007.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ CODE ≤ 1000000",
  "explain": "The CODES are 2, 8, 3, 12, 18. In the ZONE of tank 1 four pairs work:\n2 x 8 = 4 x 4, 2 x 18 = 6 x 6, 8 x 18 = 12 x 12 and 3 x 12 = 6 x 6. So the BEAUTY of tank 1 is 4.\nThe ZONE of tank 3 has the CODES 3, 12 and 18. Only 3 x 12 = 6 x 6 works, so its BEAUTY is 1.\nTanks 2, 4 and 5 are alone in their ZONES and have the BEAUTY 0.\nThe total is 4 + 1 = 5.",
  "tests": [
   {
    "input": "5\n2\n8\n3\n12\n18\n1 2\n1 3\n3 4\n5 3",
    "output": "5"
   },
   {
    "input": "3\n1\n4\n9\n2 1\n3 2",
    "output": "4"
   }
  ],
  "approach": [
   "Divide each CODE by the largest square that divides it. What is left is its core. Two CODES make a square together exactly when their cores are equal.",
   "So for each tank you need the count of every core in its ZONE.",
   "Work from the lowest tanks up to tank 1. Join the counts of a child into the counts of its parent.",
   "When a core comes c times from one side and d times from the other, this makes c x d new pairs.",
   "Always move the smaller table into the larger one. Then no core is moved more than about log N times."
  ],
  "complexity": "O(N log N) time for joining the tables, O(N + V) space, where V is the largest possible CODE",
  "solution": {
   "python": "import sys\n\n\ndef main():\n    data = list(map(int, sys.stdin.buffer.read().split()))\n    n = data[0]\n    code = [0] + data[1:n + 1]\n    top = max(code)\n    core = list(range(top + 1))\n    j = 2\n    while j * j <= top:\n        q = j * j\n        core[q::q] = range(1, top // q + 1)\n        j += 1\n    near = [[] for _ in range(n + 1)]\n    for i in range(n + 1, 3 * n - 1, 2):\n        a, b = data[i], data[i + 1]\n        near[a].append(b)\n        near[b].append(a)\n    parent = [0] * (n + 1)\n    order = [1]\n    for x in order:\n        for y in near[x]:\n            if y != parent[x]:\n                parent[y] = x\n                order.append(y)\n    table = [None] * (n + 1)\n    pairs = [0] * (n + 1)\n    total = 0\n    for x in reversed(order):\n        c = core[code[x]]\n        big = table[x]\n        if big is None:\n            big = {c: 1}\n        else:\n            old = big.get(c, 0)\n            pairs[x] += old\n            big[c] = old + 1\n        total += pairs[x]\n        p = parent[x]\n        if p:\n            other = table[p]\n            pairs[p] += pairs[x]\n            if other is None:\n                table[p] = big\n            else:\n                if len(other) < len(big):\n                    other, big = big, other\n                more = 0\n                for key, cnt in big.items():\n                    old = other.get(key, 0)\n                    more += old * cnt\n                    other[key] = old + cnt\n                pairs[p] += more\n                table[p] = other\n        table[x] = None\n    print(total % 1000000007)\n\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));\n\n    static int next() throws IOException {\n        in.nextToken();\n        return (int) in.nval;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int top = 1000000;\n        int[] core = new int[top + 1];\n        for (int i = 1; i <= top; i++) core[i] = i;\n        for (int j = 2; j * j <= top; j++)\n            for (int q = j * j, k = 1; q * k <= top; k++) core[q * k] = k;\n        int[] code = new int[n + 1];\n        for (int i = 1; i <= n; i++) code[i] = core[next()];\n        int[] head = new int[n + 1], link = new int[2 * n], to = new int[2 * n];\n        int used = 1;\n        for (int i = 1; i < n; i++) {\n            int a = next(), b = next();\n            to[used] = b;\n            link[used] = head[a];\n            head[a] = used++;\n            to[used] = a;\n            link[used] = head[b];\n            head[b] = used++;\n        }\n        int[] parent = new int[n + 1], order = new int[n];\n        order[0] = 1;\n        int size = 1;\n        for (int i = 0; i < size; i++) {\n            int x = order[i];\n            for (int e = head[x]; e != 0; e = link[e]) {\n                if (to[e] != parent[x]) {\n                    parent[to[e]] = x;\n                    order[size++] = to[e];\n                }\n            }\n        }\n        @SuppressWarnings(\"unchecked\")\n        HashMap<Integer, Integer>[] table = new HashMap[n + 1];\n        long[] pairs = new long[n + 1];\n        long mod = 1000000007L, total = 0;\n        for (int i = n - 1; i >= 0; i--) {\n            int x = order[i];\n            if (table[x] == null) table[x] = new HashMap<>(4);\n            int old = table[x].getOrDefault(code[x], 0);\n            pairs[x] += old;\n            table[x].put(code[x], old + 1);\n            total = (total + pairs[x]) % mod;\n            int p = parent[x];\n            if (p != 0) {\n                pairs[p] += pairs[x];\n                HashMap<Integer, Integer> large = table[p], small = table[x];\n                if (large == null) {\n                    table[p] = small;\n                } else {\n                    if (large.size() < small.size()) {\n                        HashMap<Integer, Integer> t = large;\n                        large = small;\n                        small = t;\n                    }\n                    for (Map.Entry<Integer, Integer> e : small.entrySet()) {\n                        int have = large.getOrDefault(e.getKey(), 0);\n                        pairs[p] += (long) have * e.getValue();\n                        large.put(e.getKey(), have + e.getValue());\n                    }\n                    table[p] = large;\n                }\n            }\n            table[x] = null;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "ropes-between-the-poles",
  "title": "Ropes between the poles",
  "slot": "easy",
  "topic": "Monotonic stack over visible pairs",
  "asked": [
   {
    "when": "18 December 2025",
    "role": "DSE and SP online test, on campus (IIT Patna, NIT Patna, IIIT Bhagalpur)",
    "what": "Easy question: count the pairs of places that reach the highest value",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-oa-experience-for-specialist-programmer/"
   }
  ],
  "statement": "The temple street in Madurai has N poles in one straight row, 1 metre from each pole to the next. The poles have different ages, so their heights differ a lot. For the festival, Kavin wants to hang one rope with flower chains between two poles.\n\nA rope from one pole to another is FREE if every pole that stands between them is lower than both of them. A pole between them that is as high as one of the two already stops the rope. Two poles next to each other have nothing between them, so a rope between them is always FREE.\n\nThe rope is tied to both poles at the height of the lower one. The BEAUTY of a FREE rope is the height of its lower pole multiplied by the distance between the two poles in metres. The colour of the flowers changes the price but not the BEAUTY.\n\nKavin looks for the FREE rope with the highest BEAUTY. The street committee also asks how many different pairs of poles reach this highest BEAUTY, because they want to choose one of them by lot. Find both numbers.",
  "plain": "Look at pairs of positions i < j where every number strictly between them is smaller than both numbers. The value of such a pair is min(A[i], A[j]) × (j − i). Print the highest value and how many pairs have it.",
  "note": "A pole of the same height between the two blocks the rope. Only strictly lower poles may stand between them.",
  "input": "Line 1: N, the number of poles.\nNext N lines: one integer each, the height of a pole, from left to right.",
  "output": "Two integers on one line with a space between them, the highest BEAUTY and the number of pairs that reach it.",
  "constraints": "2 ≤ N ≤ 100000\n1 ≤ height ≤ 1000000000",
  "explain": "Poles 1 and 4 have the heights 6 and 5, and between them are only 2 and 3. The rope is FREE and its BEAUTY is 5 × 3 = 15.\nPoles 4 and 5 are neighbours with the heights 5 and 8. Their BEAUTY is 5.\nPoles 1 and 5 have the heights 6 and 8, and all poles between them are lower than 6. The BEAUTY is 6 × 4 = 24.\nNo other pair reaches 24, so the answer is 24 1.",
  "tests": [
   {
    "input": "5\n6\n2\n3\n5\n8",
    "output": "24 1"
   },
   {
    "input": "3\n4\n4\n4",
    "output": "4 2"
   }
  ],
  "approach": [
   "Go from left to right and keep a stack of poles that can still be seen, highest at the bottom.",
   "A new pole forms a FREE pair with every lower pole on top of the stack. Take each of them off, because the new pole hides it from now on.",
   "After that, the pole on top is as high or higher. It also forms a FREE pair with the new one. If it has the same height, take it off too.",
   "Each pole goes on and off the stack once, so there are fewer than 2N pairs to check."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndef main():\n    h = list(map(int, sys.stdin.read().split()))[1:]\n    best = count = 0\n    stack = []\n\n    def check(i, j):\n        nonlocal best, count\n        value = min(h[i], h[j]) * (j - i)\n        if value > best:\n            best, count = value, 1\n        elif value == best:\n            count += 1\n\n    for j in range(len(h)):\n        while stack and h[stack[-1]] < h[j]:\n            check(stack.pop(), j)\n        if stack:\n            check(stack[-1], j)\n            if h[stack[-1]] == h[j]:\n                stack.pop()\n        stack.append(j)\n    print(best, count)\n\nmain()",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    static long[] h;\n    static long best = 0, count = 0;\n\n    static void check(int i, int j) {\n        long value = Math.min(h[i], h[j]) * (j - i);\n        if (value > best) {\n            best = value;\n            count = 1;\n        } else if (value == best) {\n            count++;\n        }\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        h = new long[n];\n        int[] stack = new int[n];\n        int size = 0;\n        for (int j = 0; j < n; j++) {\n            h[j] = next();\n            while (size > 0 && h[stack[size - 1]] < h[j]) check(stack[--size], j);\n            if (size > 0) {\n                check(stack[size - 1], j);\n                if (h[stack[size - 1]] == h[j]) size--;\n            }\n            stack[size++] = j;\n        }\n        System.out.println(best + \" \" + count);\n    }\n}"
  }
 },
 {
  "slug": "one-stroke-of-the-painter",
  "title": "One stroke of the painter",
  "slot": "easy",
  "topic": "Greedy on digits, one piece",
  "asked": [
   {
    "when": "7 May 2021",
    "role": "InfyTQ Advantage round",
    "what": "Change the digits of one piece of a number to make it as large as possible",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1195692/"
   }
  ],
  "statement": "A shop in Kochi has a long lucky number painted above the door. It has only the digits 1 to 9 and never a 0. Joseph, the painter, was called to make the number LARGER. He owns a card that says for every digit from 1 to 9 into which digit he can repaint it. Some digits stay the same on the card, and some would even become smaller.\n\nThe owner gives Joseph one condition. He may paint only ONE STROKE. A stroke starts at some digit, goes to the right without a gap, and ends at some digit. Every digit under the stroke must be repainted as the card says. Digits outside the stroke stay as they are. Joseph can also decide not to paint at all, and then the number stays the same. He gets 900 rupees in both cases.\n\nFind the largest number that can stand above the door in the end.",
  "plain": "You have a string of digits 1 to 9 and a table that maps each digit to another digit. You may choose one continuous piece, or none, and replace every digit in it by its table value. Print the largest number you can get.",
  "note": "A digit that stays the same on the card does not end the stroke. The stroke must end only before a digit that would become smaller.",
  "input": "Line 1: the number above the door, one word of digits from 1 to 9.\nNext 9 lines: one integer each, the digit into which the digits 1, 2, 3, ..., 9 are repainted, in this order.",
  "output": "One line, the largest number that can stand above the door.",
  "constraints": "1 ≤ digits in the number ≤ 100000\n1 ≤ digit on the card ≤ 9",
  "explain": "The card turns 1 into 4, 2 into 2, 3 into 1, 5 into 8, and the other digits stay the same.\nThe first digit 3 would become 1, so the stroke does not start there.\nIt starts at the digit 5, which becomes 8. The digit 2 stays 2, and the digit 1 becomes 4.\nThe next digit 3 would become smaller, so the stroke ends before it. The number is now 382435.",
  "tests": [
   {
    "input": "352135\n4\n2\n1\n4\n8\n6\n7\n8\n9",
    "output": "382435"
   },
   {
    "input": "987\n1\n1\n1\n1\n1\n1\n1\n1\n1",
    "output": "987"
   }
  ],
  "approach": [
   "The digits on the left matter most, so start the stroke at the first digit that really becomes larger.",
   "Go on to the right while the new digit is larger or the same.",
   "Stop at the first digit that would become smaller.",
   "If no digit becomes larger, do not paint."
  ],
  "complexity": "O(L) time for L digits, O(L) space",
  "solution": {
   "python": "import sys\n\ndata = sys.stdin.read().split()\nboard, card = data[0], [''] + data[1:10]\ni = 0\nwhile i < len(board) and card[int(board[i])] <= board[i]:\n    i += 1\nj = i\nwhile j < len(board) and card[int(board[j])] >= board[j]:\n    j += 1\nprint(board[:i] + ''.join(card[int(c)] for c in board[i:j]) + board[j:])",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        char[] board = word().toCharArray();\n        char[] card = new char[10];\n        for (int d = 1; d <= 9; d++) card[d] = word().charAt(0);\n        int i = 0;\n        while (i < board.length && card[board[i] - '0'] <= board[i]) i++;\n        while (i < board.length && card[board[i] - '0'] >= board[i]) {\n            board[i] = card[board[i] - '0'];\n            i++;\n        }\n        System.out.println(new String(board));\n    }\n}"
  }
 },
 {
  "slug": "two-bags-of-tokens",
  "title": "Two bags of tokens",
  "slot": "easy",
  "topic": "Sum formula, then take the largest first",
  "asked": [
   {
    "when": "7 May 2021",
    "role": "InfyTQ Advantage round",
    "what": "Numbers 1 to N were put into two bags with the sums X and Y. Find the fewest numbers in the first bag",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1195692/"
   }
  ],
  "statement": "At a school fair in Nashik there is a game with round tokens. Before the game starts, Sunita prepares a full SET. A SET has the tokens with the numbers 1, 2, 3 and so on up to some last number N, and every number is there exactly once. She tells nobody how large N is.\n\nThen she puts every token of the SET into one of two bags, the red bag or the blue bag. She can divide them in any way she likes, and the bags are closed. On the red bag she writes the sum X of all numbers inside it, and on the blue bag she writes the sum Y of all numbers inside it. The bags are heavy, because the tokens are made of brass.\n\nA visitor now has to say how FEW tokens can be in the red bag if both sums are true. Sunita sometimes makes a mistake when she adds, and then there is no SET at all that fits to the two sums. In this case the right answer is -1.\n\nFind the number that the visitor has to say.",
  "plain": "The numbers 1 to N were split into two groups with the sums X and Y. N is not given. Print the smallest possible count of numbers in the group with the sum X, or -1 if no N fits.",
  "note": "X + Y must be exactly 1 + 2 + ... + N for some N. If it is not, no way of dividing the tokens can help.",
  "input": "Line 1: X, the sum written on the red bag.\nLine 2: Y, the sum written on the blue bag.",
  "output": "One integer, the smallest possible number of tokens in the red bag, or -1.",
  "constraints": "1 ≤ X ≤ 1000000000\n1 ≤ Y ≤ 1000000000",
  "explain": "X + Y = 15 and 1 + 2 + 3 + 4 + 5 = 15, so the SET has the tokens 1 to 5.\nOne token is at most 5 and two tokens are at most 5 + 4 = 9, so two tokens are not enough for 11.\nThree tokens work, for example 5 + 4 + 2 = 11.\nThe answer is 3.",
  "tests": [
   {
    "input": "11\n4",
    "output": "3"
   },
   {
    "input": "5\n7",
    "output": "-1"
   }
  ],
  "approach": [
   "Add 1, 2, 3, ... until the sum is at least X + Y. If it is not equal to X + Y, print -1.",
   "Now N is known. Take the largest tokens first: N, N - 1, N - 2 and so on.",
   "Stop as soon as their sum is at least X. That many tokens are needed.",
   "If the sum is too large, one of the tokens can be replaced by a smaller one, so the exact sum X is always possible."
  ],
  "complexity": "O(√(X + Y)) time, O(1) space",
  "solution": {
   "python": "x = int(input())\ny = int(input())\nn = total = 0\nwhile total < x + y:\n    n += 1\n    total += n\nif total != x + y:\n    print(-1)\nelse:\n    count = 0\n    while x > 0:\n        x -= n\n        n -= 1\n        count += 1\n    print(count)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        long x = next(), y = next();\n        long n = 0, total = 0;\n        while (total < x + y) total += ++n;\n        int count = -1;\n        if (total == x + y) {\n            count = 0;\n            while (x > 0) {\n                x -= n--;\n                count++;\n            }\n        }\n        System.out.println(count);\n    }\n}"
  }
 },
 {
  "slug": "switches-of-the-long-hall",
  "title": "Switches of the long hall",
  "slot": "easy",
  "topic": "Count the changes from left to right",
  "asked": [
   {
    "when": "6 March 2022",
    "role": "HackWithInfy 2022, round 1",
    "what": "Flip the bits from some place to the end until all bits are 1, in as few moves as possible",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1825509/"
   }
  ],
  "statement": "A wedding hall in Coimbatore has a row of lamps from the door to the stage. Each lamp is on or off, and each lamp has its own switch under it. The electrician, Mr Basha, made a mistake with the wires. If somebody presses the switch of a lamp, this lamp changes, and ALL lamps after it up to the stage change too. A lamp that was on goes off, and a lamp that was off goes on. The lamps before it stay as they are.\n\nThere is no time to repair the wires before the evening. The bride has drawn a picture that shows for every lamp whether it should be on or off. In the picture 1 means on and 0 means off. The row as it is now is written in the same way, starting at the door.\n\nPressing a switch makes a loud noise, so Mr Basha wants to do it as few times as possible. He may use the same switch again, and he may press the switches in any order.\n\nFind the smallest number of presses after which the row looks like the picture.",
  "plain": "You have two strings of 0 and 1 with the same length. One move flips all characters from some position to the end of the first string. Find the fewest moves that make the first string equal to the second.",
  "note": "The answer does not count the lamps that are wrong. One press can repair many of them.",
  "input": "Line 1: the row as it is now, one word of 0 and 1, starting at the door.\nLine 2: the picture, one word of 0 and 1 with the same length.",
  "output": "One integer, the smallest number of presses.",
  "constraints": "1 ≤ number of lamps ≤ 100000",
  "explain": "Now 10010 and wanted 11110. The lamps 2 and 3 are wrong.\nPress the switch of lamp 2. All lamps from 2 to 5 change and the row is 11101.\nNow lamps 4 and 5 are wrong. Press the switch of lamp 4 and the row is 11110.\nOne press is not enough, so the answer is 2.",
  "tests": [
   {
    "input": "10010\n11110",
    "output": "2"
   },
   {
    "input": "0101\n0101",
    "output": "0"
   }
  ],
  "approach": [
   "A lamp can be changed only by its own switch and by switches before it.",
   "Go from left to right and remember if the number of presses so far is odd. If it is odd, every later lamp is turned around.",
   "If the lamp is wrong now, its own switch must be pressed. Nothing after it can help.",
   "So there is never a choice, and the count of these presses is the smallest one."
  ],
  "complexity": "O(L) time for L lamps, O(1) extra space",
  "solution": {
   "python": "now = input().strip()\nwish = input().strip()\npresses = 0\nturned = False\nfor a, b in zip(now, wish):\n    if (a != b) != turned:\n        presses += 1\n        turned = not turned\nprint(presses)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        String now = word(), wish = word();\n        int presses = 0;\n        boolean turned = false;\n        for (int i = 0; i < now.length(); i++) {\n            if ((now.charAt(i) != wish.charAt(i)) != turned) {\n                presses++;\n                turned = !turned;\n            }\n        }\n        System.out.println(presses);\n    }\n}"
  }
 },
 {
  "slug": "shirts-in-the-right-order",
  "title": "Shirts in the right order",
  "slot": "easy",
  "topic": "Greedy, wait for the next number",
  "asked": [
   {
    "when": "15 March 2022",
    "role": "Power Programmer online round",
    "what": "Remove as few numbers as possible so that A[i] = i for every place",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1851043/"
   }
  ],
  "statement": "The parade of a sports school in Rohtak starts in ten minutes. N children already stand in a row behind each other. Everybody has a number on the shirt, but the shirts were given out in a hurry. Some numbers are there two or more times, and some are missing.\n\nThe coach, Deepa, wants a TRUE ROW. In a TRUE ROW the first child has the number 1 on the shirt, the second child has the number 2, the third child has the number 3, and so on until the last child of the row. A row with only one child is a TRUE ROW if this child has the number 1.\n\nThere is no time to change shirts or places. Deepa can only ask some children to step out and sit in the shade with a glass of buttermilk. The others close the gaps and stay in the same order. At least one child must stay, because a parade without children is no parade.\n\nDeepa wants to send out as few children as possible. Find this number. If she cannot get a TRUE ROW in any way, the answer is -1.",
  "plain": "Remove as few numbers as possible from the list, but not all of them, so that the first number left is 1, the second is 2, the third is 3 and so on. Print how many you remove, or -1 if it is impossible.",
  "note": "What counts is the place after the others have left, not the place at the beginning.",
  "input": "Line 1: N, the number of children.\nNext N lines: one integer each, the number on a shirt, from the first child to the last.",
  "output": "One integer, the smallest number of children that must step out, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ number on a shirt ≤ 100000",
  "explain": "The row is 3, 1, 1, 2, 4, 3.\nThe child with 3 at the front steps out, and one of the two children with 1 steps out.\nThen come 2 and later 3. The child with 4 stands before that 3 and must step out.\nThe row 1, 2, 3 is left, so 3 children step out.",
  "tests": [
   {
    "input": "6\n3\n1\n1\n2\n4\n3",
    "output": "3"
   },
   {
    "input": "2\n2\n2",
    "output": "-1"
   }
  ],
  "approach": [
   "Keep the number that you need next. It starts with 1.",
   "Go through the row. If the child has the number that you need, the child stays and you need the next number.",
   "Taking the first child that fits is always right, because it leaves the most children for the later numbers.",
   "If nobody stayed, print -1. Otherwise print N minus the number of children that stayed."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nstay = 0\nfor x in data[1:]:\n    if x == stay + 1:\n        stay += 1\nprint(data[0] - stay if stay else -1)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), stay = 0;\n        for (int i = 0; i < n; i++) {\n            if (next() == stay + 1) stay++;\n        }\n        System.out.println(stay == 0 ? -1 : n - stay);\n    }\n}"
  }
 },
 {
  "slug": "the-counting-lamps",
  "title": "The counting lamps",
  "slot": "easy",
  "topic": "Bits, neighbours must differ",
  "asked": [
   {
    "when": "August 2024",
    "role": "SP on-site interview after the on-campus test, VIT Vellore",
    "what": "Bulbs that follow the binary form of the number of switch presses, glowing in turns",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-full-time-on-campus-2025-batch/"
   }
  ],
  "statement": "In a science museum in Bengaluru there is a wall with a very long row of lamps and one big button. In the morning all lamps are off. Every press of the button changes the first lamp on the right side. Whenever a lamp goes from on to off, it changes the next lamp on its left, and so on. So after 1 press only the first lamp is on. After 2 presses only the second lamp is on. After 3 presses the first and the second lamp are on, and after 4 presses only the third one is on.\n\nThe guide, Lakshmi, calls the wall STRIPED if at least one lamp is on, and if from the leftmost lamp that is on down to the first lamp on the right side the lamps are on, off, on, off and so on, always in turns. The dark lamps on the left of the leftmost lamp that is on do not matter.\n\nOn N days Lakshmi wrote down how many times the button was pressed until the evening. The lamps are red on some days and green on others, but that depends only on the season. Find on how many of these days the wall was STRIPED in the evening.",
  "plain": "You get N numbers. Count the numbers that have a binary form in which two neighbouring digits are never equal, like 1, 10, 101 and 1010.",
  "note": "The number 1 has only one binary digit, so it counts. The numbers can be larger than 32 bits.",
  "input": "Line 1: N, the number of days.\nNext N lines: one integer each, the number of presses on a day.",
  "output": "One integer, the number of days with a STRIPED wall.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ presses on a day ≤ 1000000000000000000",
  "explain": "After 5 presses the lamps are on, off, on. This is STRIPED.\nAfter 6 presses they are on, on, off. Two lamps that are on stand side by side, so this is not STRIPED.\nAfter 10 presses they are on, off, on, off. This is STRIPED.\nAfter 1 press only one lamp counts and it is on. This is STRIPED too, so the answer is 3.",
  "tests": [
   {
    "input": "4\n5\n6\n10\n1",
    "output": "3"
   },
   {
    "input": "3\n3\n4\n9",
    "output": "0"
   }
  ],
  "approach": [
   "The lamps show the number of presses in binary.",
   "Compare the number x with x shifted by one place to the right. With XOR you get a 1 at every place where two neighbours differ.",
   "For a STRIPED wall all places are 1, so the result y looks like 111...1.",
   "This is true exactly when y AND (y + 1) is 0."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nstriped = 0\nfor x in data[1:]:\n    y = x ^ (x >> 1)\n    if y & (y + 1) == 0:\n        striped += 1\nprint(striped)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), striped = 0;\n        for (int i = 0; i < n; i++) {\n            long x = Long.parseLong(word());\n            long y = x ^ (x >> 1);\n            if ((y & (y + 1)) == 0) striped++;\n        }\n        System.out.println(striped);\n    }\n}"
  }
 },
 {
  "slug": "three-colours-of-crates",
  "title": "Three colours of crates",
  "slot": "easy",
  "topic": "Count the wrong places, repair pairs first",
  "asked": [
   {
    "when": "6 August 2026",
    "role": "SP L3 interview after HackWithInfy 2026, code on paper",
    "what": "Sort Colors: put a list of 0s, 1s and 2s in order in one pass",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/8444640/"
   }
  ],
  "statement": "A fruit packer in Nagpur has one long row of crates. Every crate has one of three colours. R is a red crate, G is a green crate and B is a blue crate. The lorry driver takes the crates from the left end, and he has three stops. So all red crates must stand first, then all green crates, and then all blue crates.\n\nThe crates are heavy, and the only machine in the hall is a small crane with two arms. In one MOVE the crane lifts any two crates of the row and puts each of them at the place of the other one. The two crates do not have to be neighbours. Every MOVE costs the same, no matter how far the crates are apart. A crate that is already well placed may stay where it is.\n\nHarpreet runs the crane and is paid by the hour, but the packer pays for the diesel. So the packer wants as few MOVES as possible. Find the smallest number of MOVES after which the row has the right order.",
  "plain": "You get a string of the letters R, G and B. In one move you exchange any two letters. Find the fewest moves after which all R come first, then all G, then all B.",
  "note": "If two crates each stand in the place of the other, one MOVE repairs both. If three crates stand in a circle of wrong places, two MOVES are needed.",
  "input": "Line 1: the row of crates from left to right, one word of the letters R, G and B.",
  "output": "One integer, the smallest number of MOVES.",
  "constraints": "1 ≤ number of crates ≤ 100000",
  "explain": "The row BGRRG has 2 red, 2 green and 1 blue crate, so it must become RRGGB.\nExchange the first crate B with the last crate G. The row is GGRRB.\nExchange crate 1 with crate 3, and then crate 2 with crate 4. The row is RRGGB.\nWith 2 MOVES it is not possible, so the answer is 3.",
  "tests": [
   {
    "input": "BGRRG",
    "output": "3"
   },
   {
    "input": "RRGB",
    "output": "0"
   }
  ],
  "approach": [
   "Count the letters. Then you know which places belong to R, to G and to B.",
   "For every pair of colours count how many crates of one colour stand in the area of the other colour.",
   "If an R stands in the area of G and a G stands in the area of R, one MOVE repairs both. Do this for all three pairs of colours.",
   "What is left are circles of three crates, and each circle needs 2 MOVES."
  ],
  "complexity": "O(L) time for L crates, O(1) extra space",
  "solution": {
   "python": "row = input().strip()\ngoal = 'R' * row.count('R') + 'G' * row.count('G') + 'B' * row.count('B')\nwrong = {a + b: 0 for a in 'RGB' for b in 'RGB'}\nfor a, b in zip(row, goal):\n    wrong[a + b] += 1\nmoves = left = 0\nfor a, b in ('RG', 'RB', 'GB'):\n    pairs = min(wrong[a + b], wrong[b + a])\n    moves += pairs\n    left += max(wrong[a + b], wrong[b + a]) - pairs\nprint(moves + left // 3 * 2)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        String row = word();\n        int n = row.length();\n        int[] count = new int[3];\n        for (int i = 0; i < n; i++) count[\"RGB\".indexOf(row.charAt(i))]++;\n        int[][] wrong = new int[3][3];\n        for (int i = 0; i < n; i++) {\n            int goal = i < count[0] ? 0 : i < count[0] + count[1] ? 1 : 2;\n            wrong[\"RGB\".indexOf(row.charAt(i))][goal]++;\n        }\n        int moves = 0, left = 0;\n        for (int a = 0; a < 3; a++) {\n            for (int b = a + 1; b < 3; b++) {\n                int pairs = Math.min(wrong[a][b], wrong[b][a]);\n                moves += pairs;\n                left += Math.max(wrong[a][b], wrong[b][a]) - pairs;\n            }\n        }\n        System.out.println(moves + left / 3 * 2);\n    }\n}"
  }
 },
 {
  "slug": "empty-plates-to-one-end",
  "title": "Empty plates to one end",
  "slot": "easy",
  "topic": "Count the zeros that must be passed",
  "asked": [
   {
    "when": "9 May 2026",
    "role": "DSE interview, code on paper",
    "what": "Move Zeroes: move all zeros to one end. The interviewer did not say which end",
    "source": "Let’s Code",
    "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
   }
  ],
  "statement": "In a hostel kitchen in Hyderabad the plates stand in one long row on a narrow table. Each plate has some idlis on it, and some plates are EMPTY. The number on the list is the number of idlis, so an EMPTY plate has the number 0.\n\nBefore lunch the cook, Imran, wants all EMPTY plates together at one end of the table. It can be the left end or the right end. He does not care which one it is. But the plates with idlis belong to students who are waiting in a queue, so the plates with idlis must keep their order. The first full plate must stay the first full plate, and so on.\n\nThe table is so narrow that Imran can only exchange two plates that stand next to each other. This is one STEP. The steam from the pots makes the work slow, so he wants as few STEPS as possible.\n\nFind the smallest number of STEPS that Imran needs if he chooses the better end.",
  "plain": "You have a list with some zeros. In one step you exchange two neighbours. All zeros must go to one end of the list, left or right, and the other numbers must keep their order. Print the fewest steps for the better end.",
  "note": "The answer can be larger than 2147483647, so a 32-bit number is not enough.",
  "input": "Line 1: N, the number of plates.\nNext N lines: one integer each, the number of idlis on a plate, from left to right.",
  "output": "One integer, the smallest number of STEPS.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ idlis on a plate ≤ 1000",
  "explain": "The row is 4, 0, 2, 0, 0, 3.\nRight end: the plate with 2 must pass one EMPTY plate and the plate with 3 must pass three. These are 4 STEPS.\nLeft end: the plate with 4 must pass three EMPTY plates and the plate with 2 must pass two. These are 5 STEPS.\nThe right end is better, so the answer is 4.",
  "tests": [
   {
    "input": "6\n4\n0\n2\n0\n0\n3",
    "output": "4"
   },
   {
    "input": "3\n0\n0\n0",
    "output": "0"
   }
  ],
  "approach": [
   "If the zeros go to the right end, every full plate must pass all zeros that stand before it. One step passes one zero.",
   "So add up, for every full plate, the number of zeros before it.",
   "For the left end add up the number of zeros after each full plate. This is all zeros minus the zeros before it.",
   "Print the smaller of the two sums."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\nplates = sys.stdin.read().split()[1:]\nzeros = plates.count('0')\nbefore = right = left = 0\nfor x in plates:\n    if x == '0':\n        before += 1\n    else:\n        right += before\n        left += zeros - before\nprint(min(left, right))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] plates = new int[n];\n        long zeros = 0, before = 0, right = 0, left = 0;\n        for (int i = 0; i < n; i++) {\n            plates[i] = next();\n            if (plates[i] == 0) zeros++;\n        }\n        for (int x : plates) {\n            if (x == 0) {\n                before++;\n            } else {\n                right += before;\n                left += zeros - before;\n            }\n        }\n        System.out.println(Math.min(left, right));\n    }\n}"
  }
 },
 {
  "slug": "steps-with-wet-paint",
  "title": "Steps with wet paint",
  "slot": "easy",
  "topic": "Dynamic programming on stairs",
  "asked": [
   {
    "when": "May 2026",
    "role": "DSE on-site interview after HackWithInfy, Noida",
    "what": "Fibonacci series, together with a sorting question",
    "source": "Let’s Code",
    "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
   },
   {
    "when": "29 September 2025",
    "role": "SP interview after HackWithInfy",
    "what": "Climbing Stairs with 1 or 2 steps. Other candidates of the day got the Fibonacci series",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/7233305/"
   },
   {
    "when": "March 2025",
    "role": "SP on-site interview, Noida",
    "what": "Write a recursive Fibonacci function and explain its running time",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/6567886/"
   },
   {
    "when": "2021–23",
    "role": "SE",
    "what": "Fibonacci series",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   }
  ],
  "statement": "The lighthouse of Mahabalipuram has a staircase with N steps. The steps have the numbers 1 to N from the bottom to the top. Anjali stands on the ground in front of step 1 and wants to stand on step N, where one can see the sea.\n\nWith one MOVE Anjali goes up by exactly 1 step or by exactly 2 steps. She never goes down. A ROUTE is the list of the steps on which she puts her feet, from the first MOVE until she stands on step N. Two ROUTES are different if at least one step is on one of the lists and not on the other.\n\nThis morning M of the steps were painted yellow, and the paint is still WET. Anjali has new shoes, so she must not put her feet on a WET step. She can go over it with a MOVE of 2 steps. The top step N is never WET. The entry ticket costs 25 rupees and is good for the whole day, so she has time to try many ROUTES.\n\nFind how many different ROUTES there are. The number can be very large, so print the remainder when it is divided by 1000000007.",
  "plain": "You climb N stairs with 1 or 2 steps at a time and must not stand on M given steps. Count the different ways to reach step N, modulo 1000000007.",
  "note": "If two WET steps are next to each other, nobody can pass them, and the answer is 0.",
  "input": "Line 1: N, the number of steps.\nLine 2: M, the number of WET steps.\nNext M lines: one integer each, the number of a WET step.",
  "output": "One integer, the number of ROUTES, modulo 1000000007.",
  "constraints": "2 ≤ N ≤ 100000\n0 ≤ M < N\n1 ≤ number of a WET step ≤ N - 1\nAll WET steps are different.",
  "explain": "There are 5 steps and step 3 is WET.\nAnjali must stand on step 2 and then go to step 4, because this is the only way over step 3.\nShe can reach step 2 in two ways: 1, 2 or directly 2.\nFrom step 4 she goes to step 5. So there are 2 ROUTES.",
  "tests": [
   {
    "input": "5\n1\n3",
    "output": "2"
   },
   {
    "input": "4\n0",
    "output": "5"
   }
  ],
  "approach": [
   "The number of ways to stand on step i is the ways for step i - 1 plus the ways for step i - 2.",
   "For a WET step the number is 0.",
   "Start with 1 way for the ground. Only the last two numbers are needed.",
   "Take the remainder after every addition."
  ],
  "complexity": "O(N) time, O(N) space for the marks",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\nwet = set(data[2:])\nbefore, here = 0, 1\nfor step in range(1, n + 1):\n    ways = 0 if step in wet else (before + here) % 1000000007\n    before, here = here, ways\nprint(here)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        boolean[] wet = new boolean[n + 1];\n        for (int i = 0; i < m; i++) wet[next()] = true;\n        long before = 0, here = 1;\n        for (int step = 1; step <= n; step++) {\n            long ways = wet[step] ? 0 : (before + here) % 1000000007;\n            before = here;\n            here = ways;\n        }\n        System.out.println(here);\n    }\n}"
  }
 },
 {
  "slug": "two-sorted-racks",
  "title": "Two sorted racks",
  "slot": "easy",
  "topic": "Two pointers from the middle",
  "asked": [
   {
    "when": "21 January 2026",
    "role": "SP L3 interview, on campus",
    "what": "Merge two sorted arrays without extra space",
    "source": "Let’s Code",
    "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
   }
  ],
  "statement": "The office of a land survey in Ranchi keeps its files on two racks. Every file has a year on its back. The first rack has exactly N places and the second rack has exactly M places, and all places are full. On both racks the years never go down from left to right.\n\nThe new officer, Mr Toppo, has a rule. After the work no file on the first rack may have a later year than any file on the second rack. Both racks must again be sorted. The number of places does not change, so the first rack must still hold N files and the second rack must still hold M files.\n\nSorting inside one rack is easy, because the files only slide on the wood. But a file that goes from one rack to the other must be carried across the wet garden in a plastic cover. Mr Toppo has only a few plastic covers. If two files have the same year, it does not matter which one of them is on the first rack.\n\nFind the smallest number of files that must be carried FROM the first rack TO the second rack. The same number of files comes back the other way.",
  "plain": "You have two sorted lists with N and M numbers. The first list must end up with the N smallest numbers of all. Print how many numbers of the first list must move to the second list. Equal numbers do not have to move.",
  "note": "Do not carry two files with the same year in both directions. That would be work for nothing.",
  "input": "Line 1: N, the number of places on the first rack.\nLine 2: M, the number of places on the second rack.\nNext N lines: one integer each, the years on the first rack, from left to right.\nNext M lines: one integer each, the years on the second rack, from left to right.",
  "output": "One integer, the smallest number of files that go from the first rack to the second rack.",
  "constraints": "1 ≤ N, M ≤ 100000\n1 ≤ year ≤ 1000000000",
  "explain": "The first rack is 2, 5, 8, 9 and the second rack is 3, 5, 6.\nExchange 9 with 3. The racks then hold 2, 5, 8, 3 and 9, 5, 6.\nThe 8 is later than 5, so exchange 8 with 5. Now the first rack holds 2, 3, 5, 5 and the second holds 6, 8, 9.\nEverything is right, so 2 files were carried.",
  "tests": [
   {
    "input": "4\n3\n2\n5\n8\n9\n3\n5\n6",
    "output": "2"
   },
   {
    "input": "2\n2\n1\n4\n4\n7",
    "output": "0"
   }
  ],
  "approach": [
   "The files that leave the first rack are its largest ones, and the files that come are the smallest ones of the second rack.",
   "Compare the largest file of the first rack with the smallest file of the second rack. If it is strictly larger, they must be exchanged.",
   "Then compare the second largest with the second smallest, and so on.",
   "Stop at the first pair that is not wrong. The number of exchanged pairs is the answer."
  ],
  "complexity": "O(N + M) time for reading, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, m = data[0], data[1]\nfirst = data[2:n + 2]\nsecond = data[n + 2:]\nmoved = 0\nwhile moved < min(n, m) and first[n - 1 - moved] > second[moved]:\n    moved += 1\nprint(moved)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), m = next();\n        int[] first = new int[n], second = new int[m];\n        for (int i = 0; i < n; i++) first[i] = next();\n        for (int i = 0; i < m; i++) second[i] = next();\n        int moved = 0;\n        while (moved < Math.min(n, m) && first[n - 1 - moved] > second[moved]) moved++;\n        System.out.println(moved);\n    }\n}"
  }
 },
 {
  "slug": "one-machine-rests",
  "title": "One machine rests",
  "slot": "easy",
  "topic": "Products from the left and from the right",
  "asked": [
   {
    "when": "9 September 2026",
    "role": "DSE and SP interview, on campus",
    "what": "Product of Array Except Self, without division",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/8512263/"
   }
  ],
  "statement": "A factory in Rajkot makes small steel balls. The balls run through a line of N machines, one after the other. Every machine has a FACTOR. A machine with the FACTOR 3 cuts every ball into 3 balls. A machine with the FACTOR 1 only polishes. An old machine can also have the FACTOR 0, and then nothing comes out of it, because it breaks every ball.\n\nIf one single ball goes into the line, the number of balls that come out is the product of all FACTORS. But every day exactly one machine rests and is oiled, and on that day the balls roll past it without any change. On day 1 machine 1 rests, on day 2 machine 2 rests, and so on until day N.\n\nOn each of the N days the manager, Mehul, puts exactly one ball into the line. The balls have a diameter of 6 millimetres. The balls that come out are collected in one large box over all N days.\n\nFind how many balls are in the box in the end. This number can be very large, so print the remainder when it is divided by 1000000007.",
  "plain": "For every position i multiply all numbers of the list except the one at position i. Add up these N products and print the sum modulo 1000000007.",
  "note": "With one FACTOR 0 in the list only one day gives balls. You cannot divide the whole product by 0.",
  "input": "Line 1: N, the number of machines.\nNext N lines: one integer each, the FACTOR of a machine, in the order of the line.",
  "output": "One integer, the number of balls in the box, modulo 1000000007.",
  "constraints": "2 ≤ N ≤ 100000\n0 ≤ FACTOR ≤ 1000000000",
  "explain": "The FACTORS are 2, 3 and 5.\nOn day 1 machine 1 rests and 3 × 5 = 15 balls come out.\nOn day 2 it is 2 × 5 = 10 and on day 3 it is 2 × 3 = 6.\nIn the box are 15 + 10 + 6 = 31 balls.",
  "tests": [
   {
    "input": "3\n2\n3\n5",
    "output": "31"
   },
   {
    "input": "4\n4\n0\n1\n6",
    "output": "24"
   }
  ],
  "approach": [
   "The result for day i is the product of everything on the left of i, multiplied by the product of everything on the right of i.",
   "Go from left to right and store the product of all FACTORS before each place.",
   "Then go from right to left with a second product and multiply it with the stored one.",
   "Take the remainder after every multiplication. There is no division, so a 0 makes no trouble."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\nMOD = 1000000007\na = list(map(int, sys.stdin.read().split()))[1:]\nleft = [1]\nfor x in a:\n    left.append(left[-1] * x % MOD)\ntotal = 0\nright = 1\nfor i in range(len(a) - 1, -1, -1):\n    total += left[i] * right\n    right = right * a[i] % MOD\nprint(total % MOD)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        long mod = 1000000007;\n        int n = next();\n        long[] a = new long[n], left = new long[n + 1];\n        left[0] = 1;\n        for (int i = 0; i < n; i++) {\n            a[i] = next();\n            left[i + 1] = left[i] * a[i] % mod;\n        }\n        long total = 0, right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            total = (total + left[i] * right) % mod;\n            right = right * a[i] % mod;\n        }\n        System.out.println(total);\n    }\n}"
  }
 },
 {
  "slug": "same-bus-same-stop",
  "title": "The same bus again",
  "slot": "easy",
  "topic": "Moving window with a count per value",
  "asked": [
   {
    "when": "9 September 2026",
    "role": "DSE and SP coding round on a laptop, on campus",
    "what": "Count the pairs i < j with the same code and j - i at most K",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/8512263/"
   }
  ],
  "statement": "Yusuf sells tea at a bus stop in Lucknow. Every minute exactly one bus stops there. He has nothing to do between two customers, so he writes the number of each bus into a small book, one bus per minute, for N minutes.\n\nIn the evening he looks for ECHOES. An ECHO is a pair of two different minutes in which the same bus number was at the stop, and between the first and the second minute not more than K minutes went by. If a bus came in minute 4 and again in minute 9, then 5 minutes went by.\n\nOne bus number can be part of many ECHOES. If the same bus number came in minutes 1, 2 and 3, and K is large enough, then there are three ECHOES: 1 with 2, 1 with 3, and 2 with 3. The colour of the bus is also in the book, but Yusuf does not use it.\n\nFind the number of ECHOES in the book.",
  "plain": "Count the pairs of positions i < j where the two numbers are equal and j − i is at most K.",
  "note": "The number of pairs can be larger than 2147483647, so a 32-bit number is not enough.",
  "input": "Line 1: N, the number of minutes.\nLine 2: K, the largest number of minutes that may go by.\nNext N lines: one integer each, the number of the bus in a minute, in the order of time.",
  "output": "One integer, the number of ECHOES.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ K ≤ 100000\n1 ≤ number of a bus ≤ 1000000000",
  "explain": "The buses are 7, 3, 7, 7, 3 and K is 2.\nBus 7 came in minutes 1, 3 and 4. The pairs 1 with 3 and 3 with 4 are ECHOES. Between 1 and 4 there are 3 minutes, which is too long.\nBus 3 came in minutes 2 and 5, and 3 minutes are too long as well.\nThere are 2 ECHOES.",
  "tests": [
   {
    "input": "5\n2\n7\n3\n7\n7\n3",
    "output": "2"
   },
   {
    "input": "3\n5\n9\n9\n9",
    "output": "3"
   }
  ],
  "approach": [
   "Go through the minutes and keep a count for each bus number, but only for the last K minutes.",
   "Before you look at minute j, take the bus of minute j - K - 1 out of the counts, because it is too old now.",
   "The count of the bus of minute j is the number of new ECHOES. Add it to the answer.",
   "Then add the bus of minute j to the counts."
  ],
  "complexity": "O(N) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nk = data[1]\nbus = data[2:]\ncount = {}\nechoes = 0\nfor j, x in enumerate(bus):\n    if j > k:\n        count[bus[j - k - 1]] -= 1\n    seen = count.get(x, 0)\n    echoes += seen\n    count[x] = seen + 1\nprint(echoes)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), k = next();\n        int[] bus = new int[n];\n        HashMap<Integer, Integer> count = new HashMap<>();\n        long echoes = 0;\n        for (int j = 0; j < n; j++) {\n            bus[j] = next();\n            if (j > k) count.merge(bus[j - k - 1], -1, Integer::sum);\n            int seen = count.getOrDefault(bus[j], 0);\n            echoes += seen;\n            count.put(bus[j], seen + 1);\n        }\n        System.out.println(echoes);\n    }\n}"
  }
 },
 {
  "slug": "the-turned-price-board",
  "title": "The turned price board",
  "slot": "easy",
  "topic": "Two pointers on a circle",
  "asked": [
   {
    "when": "5 May 2026",
    "role": "DSE and SP online test",
    "what": "Find a pair with a given sum in a sorted list that was turned",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-specialist-programmer-sp-digital-specialist-engineer-dse-2026/"
   }
  ],
  "statement": "A sweet shop in Agra has a round price board. The prices of N boxes of petha are written around the edge. They are all different, and they were written from the cheapest to the most expensive. After the most expensive one the circle starts again with the cheapest.\n\nDuring the night a cat turned the board. In the morning Rekha reads the prices from the top, clockwise, and starts now somewhere in the middle. So the list goes up, then it can fall one time from the most expensive price to the cheapest, and then it goes up again. If the cat turned the board by a full circle, the list simply goes up.\n\nA customer has a voucher of exactly S rupees. It must be used for exactly two DIFFERENT boxes, and the two prices together must be exactly S. The shop gives no money back and takes no extra money. The boxes weigh half a kilogram each. Buying box A and box B is the same choice as buying box B and box A.\n\nFind how many different choices the customer has.",
  "plain": "You get a sorted list of N different numbers that was rotated by an unknown amount. Count the pairs of two different positions whose sum is exactly S.",
  "note": "Two boxes of the same kind are not allowed. If S is 10, the box for 5 rupees cannot be bought twice.",
  "input": "Line 1: N, the number of prices.\nLine 2: S, the value of the voucher.\nNext N lines: one integer each, the prices in the order in which Rekha reads them.",
  "output": "One integer, the number of different choices.",
  "constraints": "2 ≤ N ≤ 100000\n1 ≤ price ≤ 1000000000\n1 ≤ S ≤ 2000000000\nAll prices are different.",
  "explain": "The prices are 40, 55, 70, 10, 25, 30 and S is 80.\n10 + 70 = 80 and 25 + 55 = 80, so these are two choices.\n40 + 40 would also be 80, but it is only one box.\nThe answer is 2.",
  "tests": [
   {
    "input": "6\n80\n40\n55\n70\n10\n25\n30",
    "output": "2"
   },
   {
    "input": "2\n5\n4\n3",
    "output": "0"
   }
  ],
  "approach": [
   "Find the place where the price falls. The cheapest price is right after it and the most expensive one is right before it.",
   "Put one finger on the cheapest price and one finger on the most expensive price.",
   "If the sum is too small, move the first finger to the next larger price. If it is too large, move the second finger to the next smaller price. On the circle this is one step with the remainder modulo N.",
   "If the sum fits, count one choice and move both fingers. Stop when the fingers meet."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, s = data[0], data[1]\na = data[2:]\nstart = a.index(min(a))\nlow, high = 0, n - 1\nchoices = 0\nwhile low < high:\n    total = a[(start + low) % n] + a[(start + high) % n]\n    if total == s:\n        choices += 1\n    if total <= s:\n        low += 1\n    if total >= s:\n        high -= 1\nprint(choices)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long s = next();\n        long[] a = new long[n];\n        int start = 0;\n        for (int i = 0; i < n; i++) {\n            a[i] = next();\n            if (a[i] < a[start]) start = i;\n        }\n        int low = 0, high = n - 1, choices = 0;\n        while (low < high) {\n            long total = a[(start + low) % n] + a[(start + high) % n];\n            if (total == s) choices++;\n            if (total <= s) low++;\n            if (total >= s) high--;\n        }\n        System.out.println(choices);\n    }\n}"
  }
 },
 {
  "slug": "shelters-on-the-ghat-road",
  "title": "Shelters on the ghat road",
  "slot": "easy",
  "topic": "Greedy, farthest place so far",
  "asked": [
   {
    "when": "May 2026",
    "role": "SP L3 interview, off campus",
    "what": "Jump Game: each number is the longest jump from its place. Can you reach the end?",
    "source": "Let’s Code",
    "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
   }
  ],
  "statement": "A road with many bends goes up to a hill station near Munnar. Along the road there are N shelters with the numbers 1 to N from the bottom to the top. In the rainy season nobody walks between the shelters, because the road is slippery. People only take the small jeeps.\n\nIn every shelter a jeep driver sells a ticket. The ticket of shelter i has a number T on it. With this ticket you can go UP to any shelter that is at most T shelters away. You can leave the jeep earlier if you want. A ticket with T = 0 is only good for a cup of tea in the shelter. Jeeps never take anybody down, and the ticket of one shelter cannot be used in another one.\n\nMeena starts in shelter 1 and has enough money for as many tickets as she likes. She has a green umbrella and wants to take photos in the shelters. She can come up as often as she wants, so on every trip she can choose different shelters.\n\nFind how many of the N shelters Meena can NEVER reach.",
  "plain": "You stand on the first place of a list. From place i you can go forward by at most A[i] places. Print how many places can never be reached.",
  "note": "A ticket with a large number does not help if Meena cannot reach the shelter where it is sold.",
  "input": "Line 1: N, the number of shelters.\nNext N lines: one integer each, the number T on the ticket of a shelter, from shelter 1 to shelter N.",
  "output": "One integer, the number of shelters that Meena can never reach.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ T ≤ 1000000000",
  "explain": "From shelter 1 Meena can reach the shelters 2 and 3.\nThe ticket of shelter 2 is good for 2 shelters, so she can reach shelter 4.\nThe tickets of the shelters 3 and 4 are good for 1 and 0 shelters. Nobody gets higher than shelter 4.\nThe ticket with 5 is sold in shelter 5, which she cannot reach. The shelters 5, 6 and 7 are left, so the answer is 3.",
  "tests": [
   {
    "input": "7\n2\n2\n1\n0\n5\n1\n1",
    "output": "3"
   },
   {
    "input": "3\n1\n9\n0",
    "output": "0"
   }
  ],
  "approach": [
   "Keep the highest shelter that can be reached so far. At the start this is shelter 1.",
   "Go through the shelters from the bottom. If a shelter is higher than this mark, stop.",
   "Otherwise its ticket can move the mark up to i + T.",
   "All shelters up to the mark can be reached, because you can always leave the jeep earlier. The answer is N minus the mark."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ntickets = list(map(int, sys.stdin.read().split()))[1:]\nn = len(tickets)\ntop = 0\nfor i, t in enumerate(tickets):\n    if i > top:\n        break\n    top = max(top, i + t)\nprint(max(0, n - 1 - top))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long top = 0;\n        for (int i = 0; i < n && i <= top; i++) top = Math.max(top, i + (long) next());\n        System.out.println(Math.max(0, n - 1 - top));\n    }\n}"
  }
 },
 {
  "slug": "house-numbers-of-the-new-street",
  "title": "House numbers of the new street",
  "slot": "easy",
  "topic": "Digit sums, count by sum",
  "asked": [
   {
    "when": "14 July 2019",
    "role": "HackWithInfy 2019 online test",
    "what": "Playing with Prime: count the pairs x, y from 0 to N where the two digit sums add up to a prime. The original N could have 50 digits",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/335000/"
   }
  ],
  "statement": "A new street in Jaipur gets house numbers from 0 to N. The number 0 is for the small temple at the corner. Every number is used exactly once. The town pays a sign maker for the numbers, and the sign maker, Bhanwar, is a friend of old number games.\n\nFor every house number Bhanwar adds its digits and calls the result the WEIGHT of the number. The house 305 has the WEIGHT 3 + 0 + 5 = 8, and the temple has the WEIGHT 0.\n\nHe calls two house numbers a LUCKY PAIR if their two WEIGHTS together are a prime number. A prime number is a whole number larger than 1 that can be divided only by 1 and by itself. A house number can also be a LUCKY PAIR with itself, because Bhanwar often paints the same sign two times. The pair 4 and 7 is the same as the pair 7 and 4 and is counted once. The paint is dark blue for all signs.\n\nFind the number of LUCKY PAIRS among the house numbers from 0 to N.",
  "plain": "Count the pairs x ≤ y with both numbers from 0 to N, where digit sum of x plus digit sum of y is a prime number.",
  "note": "A pair of a number with itself is allowed. For example 1 with 1 gives 2, and 2 is a prime number.",
  "input": "Line 1: N, the largest house number.",
  "output": "One integer, the number of LUCKY PAIRS.",
  "constraints": "1 ≤ N ≤ 1000000",
  "explain": "The house numbers are 0, 1, 2, 3 and 4, and each WEIGHT is the number itself.\nThe sum 2 comes from 0 with 2 and from 1 with 1.\nThe sum 3 comes from 0 with 3 and from 1 with 2.\nThe sum 5 comes from 1 with 4 and from 2 with 3. The sum 7 comes from 3 with 4.\nThese are 2 + 2 + 2 + 1 = 7 pairs.",
  "tests": [
   {
    "input": "4",
    "output": "7"
   },
   {
    "input": "1",
    "output": "1"
   }
  ],
  "approach": [
   "There are up to 1000001 numbers, so you cannot try all pairs. But a WEIGHT is never larger than 54.",
   "Count how many numbers have each WEIGHT.",
   "For two different WEIGHTS a < b with a prime sum, add count[a] × count[b].",
   "For a WEIGHT with itself, the sum 2a is prime only for a = 1. Then add c × (c + 1) / 2, because a number may be paired with itself."
  ],
  "complexity": "O(N) time, O(N) space or less",
  "solution": {
   "python": "n = int(input())\nweight = [0] * (n + 1)\nfor x in range(1, n + 1):\n    weight[x] = weight[x // 10] + x % 10\ncount = [0] * 60\nfor w in weight:\n    count[w] += 1\n\ndef is_prime(x):\n    return x > 1 and all(x % d for d in range(2, x))\n\npairs = 0\nfor a in range(60):\n    for b in range(a, 60):\n        if is_prime(a + b):\n            pairs += count[a] * count[b] if a < b else count[a] * (count[a] + 1) // 2\nprint(pairs)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    static boolean isPrime(int x) {\n        for (int d = 2; d < x; d++) if (x % d == 0) return false;\n        return x > 1;\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long[] count = new long[60];\n        for (int x = 0; x <= n; x++) {\n            int w = 0;\n            for (int y = x; y > 0; y /= 10) w += y % 10;\n            count[w]++;\n        }\n        long pairs = 0;\n        for (int a = 0; a < 60; a++) {\n            for (int b = a; b < 60; b++) {\n                if (isPrime(a + b)) pairs += a < b ? count[a] * count[b] : count[a] * (count[a] + 1) / 2;\n            }\n        }\n        System.out.println(pairs);\n    }\n}"
  }
 },
 {
  "slug": "half-of-the-colour-code",
  "title": "Half of the colour code",
  "slot": "easy",
  "topic": "Greedy, make the two halves equal as long as possible",
  "asked": [
   {
    "when": "3 March 2022",
    "role": "InfyTQ Advantage round",
    "what": "TOR: split a number of the digits 0, 1, 2 into two such numbers so that the larger one is as small as possible",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/1816044/"
   }
  ],
  "statement": "A weaving mill in Bhagalpur dyes silk with a long COLOUR CODE. The code is a row of digits, and every digit is 0, 1 or 2. The first digit is never 0. Two workers, Asha and Bilal, mix the colours together. Each of them gets a card with a row of digits, again only 0, 1 and 2, and both cards are exactly as long as the code. The first digit on a card is never 0 either.\n\nThe machine reads both cards from left to right. At every place it adds the digit of Asha and the digit of Bilal. If the sum is 3 it uses 0 instead, and if the sum is 4 it uses 1 instead. The results must be exactly the digits of the COLOUR CODE.\n\nRead as a normal number, the card with the larger number decides how much dye is ordered. If both cards have the same number, it is this number. Dye costs a lot, so the mill wants the larger of the two numbers to be as small as possible. The mill works in two shifts of eight hours.\n\nFind this number. It is as long as the code, so print it digit by digit.",
  "plain": "You get a number c of the digits 0, 1, 2. Find two numbers a and b of the same length with the digits 0, 1, 2, both without a 0 at the front, so that at every place (a + b) modulo 3 is the digit of c. Make the larger of a and b as small as possible and print it.",
  "note": "The first digit is special. If the code starts with 1, both cards must start with 2, because 0 and 1 is not allowed there.",
  "input": "Line 1: the COLOUR CODE, one word of the digits 0, 1 and 2. The first digit is 1 or 2.",
  "output": "One line, the smallest possible value of the larger card, with all its digits.",
  "constraints": "1 ≤ digits in the code ≤ 100000",
  "explain": "The code is 20212. At the first place both cards get 1, because 1 + 1 = 2.\nAt the second place both get 0, and at the third place both get 1. The cards are still equal.\nAt the fourth place the code has 1. One card gets 1 and the other gets 0. From now on the first card is the larger one.\nAt the last place the larger card gets 0 and the smaller one gets 2. The cards are 10110 and 10102, so the answer is 10110.",
  "tests": [
   {
    "input": "20212",
    "output": "10110"
   },
   {
    "input": "102",
    "output": "201"
   }
  ],
  "approach": [
   "As long as both cards are equal, give both the same digit if it is possible: 0 for a 0, and 1 and 1 for a 2.",
   "For a 1 the digits are 1 and 0, or 2 and 2. The larger digit is smaller with 1 and 0, so take these. The card with the 1 is now the larger one for ever.",
   "After that, the larger card gets 0 at every place, and the other card gets the digit of the code.",
   "The first place cannot use 0. For a 2 both get 1, and for a 1 both get 2."
  ],
  "complexity": "O(L) time for L digits, O(L) space",
  "solution": {
   "python": "code = input().strip()\ncard = ['1' if code[0] == '2' else '2']\nequal = True\nfor c in code[1:]:\n    if not equal or c == '0':\n        card.append('0')\n    elif c == '2':\n        card.append('1')\n    else:\n        card.append('1')\n        equal = False\nprint(''.join(card))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        String code = word();\n        StringBuilder card = new StringBuilder(code.charAt(0) == '2' ? \"1\" : \"2\");\n        boolean equal = true;\n        for (int i = 1; i < code.length(); i++) {\n            char c = code.charAt(i);\n            card.append(equal && c != '0' ? '1' : '0');\n            if (c == '1') equal = false;\n        }\n        System.out.println(card);\n    }\n}"
  }
 },
 {
  "slug": "rounds-of-the-drill-teacher",
  "title": "Rounds of the drill teacher",
  "slot": "easy",
  "topic": "Bubble sort, step by step",
  "asked": [
   {
    "when": "May 2026",
    "role": "DSE on-site interview after HackWithInfy, Noida",
    "what": "Bubble sort on paper, together with the Fibonacci series",
    "source": "Let’s Code",
    "url": "https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/"
   },
   {
    "when": "26 October 2025",
    "role": "SP on-site interview",
    "what": "Pseudo code for bubble sort and quick sort",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/company-name-interview-experience-for-job-title-31/"
   },
   {
    "when": "2021–23",
    "role": "SE",
    "what": "Bubble sort",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   }
  ],
  "statement": "At a school in Shimla N children stand in a line behind each other. The drill teacher, Mr Negi, wants them in the order of their heights, the shortest child at the front. He has his own way of doing this, and he has never changed it in thirty years.\n\nHe starts at the front of the line and looks at the first two children. If the child in front is TALLER than the child behind, the two change places. Then he goes one step back and looks at the second and the third place, then at the third and the fourth place, and so on until the end of the line. One such walk from the front to the end is called a ROUND. After a ROUND he goes to the front again and starts the next one.\n\nIf two children have the same height, they do not change places. When Mr Negi has made a ROUND in which nobody had to change places, he blows his brass whistle and the drill begins.\n\nThe children want to know how long they must wait. Find the number of ROUNDS that Mr Negi walks, including the last one in which nothing happens, and the number of times that two children change places.",
  "plain": "Sort the list with bubble sort. Print how many passes are made, including the last pass without any exchange, and how many exchanges are made in total.",
  "note": "If the line is already in order, Mr Negi still walks one ROUND before he can be sure.",
  "input": "Line 1: N, the number of children.\nNext N lines: one integer each, the height of a child in millimetres, from the front to the end.",
  "output": "Two integers on one line with a space between them, the number of ROUNDS and the number of changes.",
  "constraints": "1 ≤ N ≤ 2000\n1 ≤ height ≤ 1000000",
  "explain": "The line is 5, 1, 4, 2.\nROUND 1: the 5 changes with 1, then with 4, then with 2. The line is 1, 4, 2, 5 after 3 changes.\nROUND 2: the 4 changes with 2. The line is 1, 2, 4, 5 after 1 change.\nROUND 3: nothing happens, and the whistle blows. So there are 3 ROUNDS and 4 changes.",
  "tests": [
   {
    "input": "4\n5\n1\n4\n2",
    "output": "3 4"
   },
   {
    "input": "3\n2\n2\n9",
    "output": "1 0"
   }
  ],
  "approach": [
   "Do exactly what Mr Negi does, with one loop for the ROUNDS and one loop for the places.",
   "Count every change. Keep a mark that says if something changed in this ROUND.",
   "Stop after the first ROUND without a change, and count this ROUND too.",
   "After every ROUND the tallest child of the rest is at the right place, so each ROUND can end one place earlier."
  ],
  "complexity": "O(N²) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\nline = list(map(int, sys.stdin.read().split()))[1:]\nrounds = changes = 0\nend = len(line)\nwhile True:\n    rounds += 1\n    changed = False\n    for i in range(1, end):\n        if line[i - 1] > line[i]:\n            line[i - 1], line[i] = line[i], line[i - 1]\n            changes += 1\n            changed = True\n    end -= 1\n    if not changed:\n        break\nprint(rounds, changes)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        int[] row = new int[n];\n        for (int i = 0; i < n; i++) row[i] = next();\n        int rounds = 0, changes = 0;\n        boolean changed = true;\n        while (changed) {\n            changed = false;\n            rounds++;\n            for (int i = 1; i <= n - rounds; i++) {\n                if (row[i - 1] > row[i]) {\n                    int t = row[i];\n                    row[i] = row[i - 1];\n                    row[i - 1] = t;\n                    changes++;\n                    changed = true;\n                }\n            }\n        }\n        System.out.println(rounds + \" \" + changes);\n    }\n}"
  }
 },
 {
  "slug": "winning-tickets-of-the-fair",
  "title": "Winning tickets of the fair",
  "slot": "easy",
  "topic": "Sieve for prime numbers",
  "asked": [
   {
    "when": "2021–25",
    "role": "SE and DSE",
    "what": "Prime number check",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   },
   {
    "when": "8 March 2022",
    "role": "DSE interview, off campus",
    "what": "Say for some given numbers if they are prime",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-dse-4/"
   }
  ],
  "statement": "The spring fair in Imphal sells small paper tickets, and every ticket has a whole number on it. In the evening the fair director reads the rule for the prizes from the stage. A ticket WINS if its number is larger than 1 and if no whole number except 1 and the number itself divides it.\n\nThis year the printing shop made a mistake, and some numbers were printed on two or more tickets. The director does not want to pay the same number twice. If several visitors come with the same number, only the first of them gets a prize, and the others get a free balloon.\n\nA prize is not always the same. The first WINNER gets 1 kilogram of rice, the second WINNER gets 2 kilograms, the third gets 3 kilograms, and so on. A balloon does not count as a prize. Visitors without a winning number get nothing.\n\nN visitors come to the stage one after the other, and Thoibi reads their numbers. Find how many kilograms of rice the fair needs for all prizes together.",
  "plain": "Count how many different prime numbers are in the list. If there are c of them, print 1 + 2 + ... + c.",
  "note": "The number 1 does not win, and the number 2 wins. A number that wins two times gives only one prize.",
  "input": "Line 1: N, the number of visitors.\nNext N lines: one integer each, the number on a ticket, in the order of the visitors.",
  "output": "One integer, the kilograms of rice for all prizes.",
  "constraints": "1 ≤ N ≤ 100000\n1 ≤ number on a ticket ≤ 1000000",
  "explain": "The number 7 wins, and its visitor gets 1 kilogram.\nThe number 9 can be divided by 3, and the number 1 never wins.\nThe number 2 wins, and its visitor gets 2 kilograms. The second 7 gets only a balloon.\nThe number 11 wins and gets 3 kilograms. Together these are 1 + 2 + 3 = 6 kilograms.",
  "tests": [
   {
    "input": "6\n7\n9\n1\n2\n7\n11",
    "output": "6"
   },
   {
    "input": "3\n1\n4\n6",
    "output": "0"
   }
  ],
  "approach": [
   "Testing each number by division is slow for 100000 tickets, so first find all prime numbers up to 1000000.",
   "Start with a list where every number from 2 on is marked as prime.",
   "For each prime d take the marks away from d × d, d × d + d, and so on. This is called a sieve.",
   "Count the different tickets that still have a mark. For c prizes the rice is c × (c + 1) / 2."
  ],
  "complexity": "O(M log log M + N) time for the largest number M, O(M) space",
  "solution": {
   "python": "import sys\n\ntickets = set(map(int, sys.stdin.read().split()[1:]))\ntop = 1000000\nprime = bytearray([1]) * (top + 1)\nprime[0] = prime[1] = 0\nfor d in range(2, 1001):\n    if prime[d]:\n        prime[d * d::d] = bytes(len(range(d * d, top + 1, d)))\nc = sum(prime[x] for x in tickets)\nprint(c * (c + 1) // 2)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int top = 1000000;\n        boolean[] no = new boolean[top + 1];\n        no[0] = no[1] = true;\n        for (int d = 2; d * d <= top; d++) {\n            if (!no[d]) for (int x = d * d; x <= top; x += d) no[x] = true;\n        }\n        int n = next();\n        long prizes = 0, rice = 0;\n        for (int i = 0; i < n; i++) {\n            int x = next();\n            if (!no[x]) {\n                no[x] = true;\n                prizes++;\n                rice += prizes;\n            }\n        }\n        System.out.println(rice);\n    }\n}"
  }
 },
 {
  "slug": "the-round-table-of-thali",
  "title": "The round table of thalis",
  "slot": "easy",
  "topic": "Add up the turns, then use the remainder",
  "asked": [
   {
    "when": "2026",
    "role": "DSE and SP, preparation list",
    "what": "Rotate an array by K places",
    "source": "Great Learning list",
    "url": "https://www.mygreatlearning.com/blog/infosys-sp-dse-coding-questions-with-answers-2026/"
   },
   {
    "when": "2021–25",
    "role": "SE and DSE",
    "what": "Rotate an array by K places",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   }
  ],
  "statement": "In a restaurant in Udaipur there is a round table with a top that can be turned. N plates stand on it in a circle, one in front of each of the N chairs. The chairs have the numbers 1 to N clockwise. At the beginning plate 1 of the list stands in front of chair 1, plate 2 in front of chair 2, and so on. Every plate has a number that says which dish is on it.\n\nDuring the evening the guests turn the table D times. Each turn is written as a whole number. A turn of 3 means that every plate moves clockwise by 3 chairs. A plate that goes past chair N comes to chair 1 again. A turn of -2 means that every plate moves by 2 chairs in the other direction. Some children turn the table many full circles, so the numbers can be very large. Nobody takes a plate away and nobody changes the chair.\n\nThe food critic sits on chair P and does not take part in the turning. After the last turn the critic finally starts to eat.\n\nFind the number of the dish that stands in front of chair P then.",
  "plain": "A list of N numbers is rotated D times. A positive turn moves every number to the right, a negative turn moves it to the left, both in a circle. Print the number that is at place P in the end.",
  "note": "Do not turn the list step by step. In many languages the remainder of a negative number is negative, so be careful with it.",
  "input": "Line 1: N, the number of plates.\nLine 2: D, the number of turns.\nLine 3: P, the chair of the critic.\nNext N lines: one integer each, the dish on a plate, from chair 1 to chair N.\nNext D lines: one integer each, the turns in the order of the evening.",
  "output": "One integer, the dish in front of chair P after the last turn.",
  "constraints": "1 ≤ N, D ≤ 100000\n1 ≤ P ≤ N\n1 ≤ number of a dish ≤ 1000000000\n-1000000000 ≤ turn ≤ 1000000000",
  "explain": "The plates are 11, 22, 33, 44 and 55, and the turns are 7, -3 and 2.\nTogether the table turns by 7 - 3 + 2 = 6 chairs. This is one full circle and 1 more chair.\nEvery plate moves by 1 chair. The plate from chair 1 now stands in front of chair 2.\nSo the critic on chair 2 gets the dish 11.",
  "tests": [
   {
    "input": "5\n3\n2\n11\n22\n33\n44\n55\n7\n-3\n2",
    "output": "11"
   },
   {
    "input": "3\n1\n1\n6\n7\n8\n-1",
    "output": "7"
   }
  ],
  "approach": [
   "All turns can be put together into one turn, the sum of them.",
   "Only the remainder after division by N matters, because a full circle changes nothing.",
   "The plate that is now in front of chair P came from chair P minus the turn.",
   "Bring this number into the range from 1 to N and print the plate that stood there at the beginning."
  ],
  "complexity": "O(N + D) time, O(N) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))\nn, d, p = data[:3]\nplates = data[3:n + 3]\nturn = sum(data[n + 3:])\nprint(plates[(p - 1 - turn) % n])",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), d = next(), p = next();\n        int[] plates = new int[n];\n        for (int i = 0; i < n; i++) plates[i] = next();\n        long turn = 0;\n        for (int i = 0; i < d; i++) turn += next();\n        System.out.println(plates[(int) Math.floorMod(p - 1 - turn, (long) n)]);\n    }\n}"
  }
 },
 {
  "slug": "the-absent-roll-number",
  "title": "The absent roll number",
  "slot": "easy",
  "topic": "Compare the sum with the full sum",
  "asked": [
   {
    "when": "2021–26",
    "role": "SE and DSE",
    "what": "Missing number in a list",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   }
  ],
  "statement": "A school trip from Warangal goes to a dam. The children of one class have roll numbers that follow each other without a gap. In one class these can be the numbers 1 to 40, in another class they can be 212 to 260, because the school counts all children together. The bus has 52 seats and a blue roof.\n\nAfter lunch exactly ONE child of the class does not come back to the bus, because the child is still looking at the water. The other N children run to the bus in any order, and the teacher, Mrs Reddy, writes down their roll numbers in the order in which they come in.\n\nShe knows that the child with the smallest roll number of the class is in the bus, and that the child with the largest roll number of the class is in the bus too. These two always sit next to the driver. But she does not remember what these numbers are, and the class list is at home on her desk.\n\nFind the roll number of the child that is still at the dam.",
  "plain": "The list has all numbers from some start to some end in mixed order, but one number between them is missing. The start and the end are in the list. Print the missing number.",
  "note": "The numbers do not have to start with 1. First find the smallest and the largest number.",
  "input": "Line 1: N, the number of children in the bus.\nNext N lines: one integer each, the roll numbers in the order in which the children come in.",
  "output": "One integer, the roll number of the missing child.",
  "constraints": "2 ≤ N ≤ 100000\n1 ≤ roll number ≤ 1000000000\nAll roll numbers are different, and exactly one number between the smallest and the largest one is missing.",
  "explain": "The smallest roll number is 14 and the largest is 19.\nThe numbers from 14 to 19 are 14, 15, 16, 17, 18 and 19.\nAll of them are in the list, but 17 is not.\nSo the child with the number 17 is still at the dam.",
  "tests": [
   {
    "input": "5\n18\n14\n16\n19\n15",
    "output": "17"
   },
   {
    "input": "2\n9\n7",
    "output": "8"
   }
  ],
  "approach": [
   "Go through the list once. Find the smallest number, the largest number and the sum of all numbers.",
   "If nobody was missing, the sum would be (smallest + largest) × (N + 1) / 2.",
   "The difference between this full sum and the real sum is the missing number.",
   "The sums can be larger than 32 bits, so use long in Java."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\nrolls = list(map(int, sys.stdin.read().split()))[1:]\nfull = (min(rolls) + max(rolls)) * (len(rolls) + 1) // 2\nprint(full - sum(rolls))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long low = Long.MAX_VALUE, high = 0, sum = 0;\n        for (int i = 0; i < n; i++) {\n            long x = next();\n            low = Math.min(low, x);\n            high = Math.max(high, x);\n            sum += x;\n        }\n        System.out.println((low + high) * (n + 1) / 2 - sum);\n    }\n}"
  }
 },
 {
  "slug": "words-from-the-same-tiles",
  "title": "Words from the same tiles",
  "slot": "easy",
  "topic": "Sorted letters as a key",
  "asked": [
   {
    "when": "2021–25",
    "role": "SE and DSE",
    "what": "Check if two words are anagrams",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   }
  ],
  "statement": "In a children's club in Pune there is a big box with wooden letter tiles. N children play a game on the floor. Each child takes some tiles and puts one word on the carpet. The word does not have to mean anything.\n\nThen the club leader, Varsha, looks for TWIN WORDS. The words of two children are TWIN WORDS if one word can be made from the tiles of the other word, so that no tile is left over and no tile is missing. Only the order of the tiles may be different. If two children have put exactly the same word on the carpet, these are TWIN WORDS as well.\n\nFor every two children with TWIN WORDS, Varsha gives one ribbon that ties their hands together for the next game. A child can have many ribbons at the same time. The tiles are painted in six colours, but nobody looks at the colours in this game.\n\nFind how many ribbons Varsha needs.",
  "plain": "You get N words. Count the pairs of words that are made of exactly the same letters, each letter the same number of times. Equal words count too.",
  "note": "The words \"aab\" and \"abb\" use the same kinds of letters but not the same number of tiles. They are not TWIN WORDS.",
  "input": "Line 1: N, the number of children.\nNext N lines: one word each, the word of a child in small letters.",
  "output": "One integer, the number of ribbons.",
  "constraints": "1 ≤ N ≤ 50000\n1 ≤ letters in a word ≤ 10",
  "explain": "The words tar, rat and art are made of the same three tiles. They give the pairs tar with rat, tar with art, and rat with art.\nThe words tool and loot are made of the same four tiles and give one more pair.\nThe word lot has only one o, so it is not a twin of tool.\nVarsha needs 3 + 1 = 4 ribbons.",
  "tests": [
   {
    "input": "6\ntar\ntool\nrat\nlot\nart\nloot",
    "output": "4"
   },
   {
    "input": "2\naab\nabb",
    "output": "0"
   }
  ],
  "approach": [
   "Two words are TWIN WORDS exactly if they are equal after you sort their letters.",
   "So sort the letters of every word and use the result as a key.",
   "Keep a count for each key in a hash map.",
   "When a word comes, add the count of its key to the answer and then raise the count by 1."
  ],
  "complexity": "O(N × L log L) time for words of L letters, O(N × L) space",
  "solution": {
   "python": "import sys\n\nwords = sys.stdin.read().split()[1:]\ncount = {}\nribbons = 0\nfor w in words:\n    key = ''.join(sorted(w))\n    seen = count.get(key, 0)\n    ribbons += seen\n    count[key] = seen + 1\nprint(ribbons)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        HashMap<String, Integer> count = new HashMap<>();\n        long ribbons = 0;\n        for (int i = 0; i < n; i++) {\n            char[] w = word().toCharArray();\n            Arrays.sort(w);\n            String key = new String(w);\n            int seen = count.getOrDefault(key, 0);\n            ribbons += seen;\n            count.put(key, seen + 1);\n        }\n        System.out.println(ribbons);\n    }\n}"
  }
 },
 {
  "slug": "tiles-on-both-diagonals",
  "title": "Tiles on both diagonals",
  "slot": "easy",
  "topic": "Walking the diagonals of a square",
  "asked": [
   {
    "when": "2022–24",
    "role": "SE and DSE",
    "what": "Sum of the diagonals of a square matrix",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   }
  ],
  "statement": "The floor of an old palace room in Mysuru is a square with N rows and N columns of stone tiles. For every tile the restorer, Gowda, knows the price of a new one. Some old tiles are so rare that a museum buys them. For these tiles Gowda even gets money, so their price is a number below 0.\n\nThe king who built the room loved the form of an X. Gowda therefore wants to put new tiles on the two DIAGONALS of the floor. The first DIAGONAL goes from the top left corner to the bottom right corner. The second one goes from the top right corner to the bottom left corner. All other tiles stay as they are. A tile that lies on both DIAGONALS is still only one tile, and it is changed only once.\n\nThe stone shop has an offer this month. The one tile with the HIGHEST price among all tiles that Gowda changes is free. If several tiles have the same highest price, only one of them is free. The offer must be used, and it cannot be used for a tile outside the X. The room is 4 metres high.\n\nFind the total price of the work.",
  "plain": "Add up all numbers on the two diagonals of an N × N table. Count the middle only once if N is odd. Then subtract the largest number that you added.",
  "note": "If N is odd, both DIAGONALS cross in the middle tile. If N is even, they do not share a tile.",
  "input": "Line 1: N, the number of rows and of columns.\nNext N lines: N integers each, the prices of the tiles in a row, from left to right.",
  "output": "One integer, the total price. It can be below 0.",
  "constraints": "1 ≤ N ≤ 300\n-1000000 ≤ price ≤ 1000000",
  "explain": "The first DIAGONAL has the prices 4, 6 and 5. The second one has 2, 6 and 8.\nThe middle tile with the price 6 is on both, so it counts once.\nThe sum is 4 + 6 + 5 + 2 + 8 = 25.\nThe tile with the highest price costs 8 and is free, so the total is 25 - 8 = 17.",
  "tests": [
   {
    "input": "3\n4 9 2\n1 6 7\n8 3 5",
    "output": "17"
   },
   {
    "input": "2\n-1 -4\n-2 -3",
    "output": "-9"
   }
  ],
  "approach": [
   "In row i the first DIAGONAL is at column i, and the second one is at column N - 1 - i, if you count from 0.",
   "Go through the rows and add both tiles. If the two columns are the same, add the tile only once.",
   "Keep the largest price that you have added. Start this value with a very small number, because all prices can be below 0.",
   "Subtract the largest price at the end."
  ],
  "complexity": "O(N²) time for reading, O(1) extra space",
  "solution": {
   "python": "n = int(input())\ntotal = 0\nhighest = -10 ** 9\nfor i in range(n):\n    row = list(map(int, input().split()))\n    for j in {i, n - 1 - i}:\n        total += row[j]\n        highest = max(highest, row[j])\nprint(total - highest)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next();\n        long total = 0, highest = Long.MIN_VALUE;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                int x = next();\n                if (j == i || j == n - 1 - i) {\n                    total += x;\n                    highest = Math.max(highest, x);\n                }\n            }\n        }\n        System.out.println(total - highest);\n    }\n}"
  }
 },
 {
  "slug": "the-sign-in-the-mirror",
  "title": "The sign that reads both ways",
  "slot": "easy",
  "topic": "Two pointers with one mistake allowed",
  "asked": [
   {
    "when": "2021–26",
    "role": "SE, DSE and SP",
    "what": "Check if a text is a palindrome",
    "source": "CampusMonk list",
    "url": "https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/"
   }
  ],
  "statement": "A toy shop in Panaji orders a neon sign with a long text for the front window. The owner, Fernandes, wants a text that reads the same from the left and from the right. Then it looks nice from the street and also in the large mirror on the other side.\n\nWhen Fernandes reads the text, only the LETTERS count. Digits and signs such as - ! ? . and _ are only small lights without a meaning, so they are left out. A capital letter and its small form are the same LETTER.\n\nThe neon tubes were already bent, so no LETTER can be added and no two LETTERS can change places. But the electrician can switch off tubes. A LETTER that is switched off is dark, and the reader goes on with the next one as if it was not there. The electrician has time to switch off at most ONE LETTER before the shop opens at nine.\n\nFind the smallest number of LETTERS that must be switched off so that the text reads the same from both sides. This is 0 or 1. If one LETTER is not enough, the answer is -1.",
  "plain": "Take only the letters of the text and ignore capital and small. Print 0 if it is a palindrome, 1 if it becomes a palindrome after removing exactly one letter, and -1 if not.",
  "note": "When the two sides differ for the first time, the left letter or the right letter can be the wrong one. You must try both.",
  "input": "Line 1: the text of the sign, one word without spaces. It has letters, digits and the signs - ! ? . _",
  "output": "One integer, 0, 1 or -1.",
  "constraints": "1 ≤ characters in the text ≤ 100000",
  "explain": "The letters of the text are n, o, x, o, m, n.\nThe first n and the last n are equal. Then o and m are different.\nIf the o is switched off, x and m are left over at the ends, and they are different.\nIf the m is switched off, the letters are n, o, x, o, n. This reads the same from both sides, so the answer is 1.",
  "tests": [
   {
    "input": "No-xo!mN",
    "output": "1"
   },
   {
    "input": "Was-it_a-car",
    "output": "-1"
   }
  ],
  "approach": [
   "First keep only the letters and make them all small.",
   "Put one finger on the first letter and one on the last letter, and move both to the middle while the letters are equal.",
   "If the fingers meet, the answer is 0.",
   "At the first difference one of these two letters must go. Leave out the left one or the right one, and check if the rest between the fingers is a palindrome."
  ],
  "complexity": "O(L) time for L characters, O(L) space",
  "solution": {
   "python": "text = [c.lower() for c in input() if c.isalpha()]\ni, j = 0, len(text) - 1\nwhile i < j and text[i] == text[j]:\n    i += 1\n    j -= 1\nif i >= j:\n    print(0)\nelse:\n    a = text[i + 1:j + 1]\n    b = text[i:j]\n    print(1 if a == a[::-1] or b == b[::-1] else -1)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    static boolean same(String text, int i, int j) {\n        while (i < j) if (text.charAt(i++) != text.charAt(j--)) return false;\n        return true;\n    }\n\n    public static void main(String[] args) throws IOException {\n        StringBuilder letters = new StringBuilder();\n        for (char c : word().toCharArray()) if (Character.isLetter(c)) letters.append(Character.toLowerCase(c));\n        String text = letters.toString();\n        int i = 0, j = text.length() - 1;\n        while (i < j && text.charAt(i) == text.charAt(j)) {\n            i++;\n            j--;\n        }\n        if (i >= j) System.out.println(0);\n        else System.out.println(same(text, i + 1, j) || same(text, i, j - 1) ? 1 : -1);\n    }\n}"
  }
 },
 {
  "slug": "orders-for-the-seed-trays",
  "title": "Orders for the seed trays",
  "slot": "easy",
  "topic": "Keep totals for rows and columns",
  "asked": [
   {
    "when": "4 January 2026",
    "role": "DSE and SP off-campus test, second slot",
    "what": "Easy question: queries that change a 2D list, inside a very long story",
    "source": "LeetCode Discuss",
    "url": "https://leetcode.com/discuss/post/7483679/"
   }
  ],
  "statement": "A plant nursery in Ooty grows seeds in R rows and C columns of trays. For every tray there is a number that says how many seeds are in it. All day long the owner, Selvam, sends short orders to the workers, and each order has three numbers: TYPE, X and V.\n\nAn order of TYPE 1 means that V seeds are added to EVERY tray of row X. An order of TYPE 2 means that V seeds are added to EVERY tray of column X. An order of TYPE 3 means that row X and row V change places. All trays of these two rows are carried to the other row, together with the seeds that are in them. If X and V are the same row, nothing moves.\n\nRows have the numbers 1 to R and columns have the numbers 1 to C. These numbers belong to the places in the garden and not to the trays. So after an order of TYPE 3, an order for row X is about the trays that stand there now. It rains twice on this day, but the trays are covered.\n\nIn the evening Selvam wants to know which tray is the fullest. Find the number of seeds in this tray after all orders were done.",
  "plain": "You get a table and Q changes: add V to a row, add V to a column, or exchange two rows. Print the largest number in the table at the end.",
  "note": "Do not touch every tray for every order. With 100000 orders and 300 trays in a row this is too slow in some languages.",
  "input": "Line 1: R, the number of rows.\nLine 2: C, the number of columns.\nLine 3: Q, the number of orders.\nNext R lines: C integers each, the seeds in the trays of a row at the beginning.\nNext Q lines: three integers each, the orders in the order of the day.",
  "output": "One integer, the number of seeds in the fullest tray.",
  "constraints": "1 ≤ R, C ≤ 300\n1 ≤ Q ≤ 100000\n0 ≤ seeds in a tray at the beginning ≤ 1000\nTYPE is 1, 2 or 3. For TYPE 1 and 2, 1 ≤ V ≤ 1000. For TYPE 3, V is a row.",
  "explain": "At the beginning row 1 is 5 1 and row 2 is 2 4.\nThe first order adds 10 to row 1. It is now 15 11.\nThe second order exchanges the rows. Row 1 is now 2 4 and row 2 is 15 11.\nThe third order adds 3 to row 1, so it is 5 7. The last order adds 6 to column 2, so the rows are 5 13 and 15 17.\nThe fullest tray has 17 seeds.",
  "tests": [
   {
    "input": "2\n2\n4\n5 1\n2 4\n1 1 10\n3 1 2\n1 1 3\n2 2 6",
    "output": "17"
   },
   {
    "input": "1\n1\n1\n0\n2 1 9",
    "output": "9"
   }
  ],
  "approach": [
   "Do not change the trays. Keep one number for each row and one for each column that says how many seeds were added to all of its trays.",
   "For TYPE 1 raise the number of the row, and for TYPE 2 raise the number of the column.",
   "For TYPE 3 exchange the two rows together with their two numbers. The columns do not change.",
   "At the end the seeds in a tray are its first number plus the number of its row plus the number of its column. Take the largest result."
  ],
  "complexity": "O(R × C + Q) time, O(R × C) space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.buffer.read().split()))\nr, c, q = data[:3]\nat = 3\ntrays = []\nfor _ in range(r):\n    trays.append(data[at:at + c])\n    at += c\nrow = [0] * r\ncol = [0] * c\nfor i in range(at, at + 3 * q, 3):\n    kind, x, v = data[i], data[i + 1] - 1, data[i + 2]\n    if kind == 1:\n        row[x] += v\n    elif kind == 2:\n        col[x] += v\n    else:\n        v -= 1\n        trays[x], trays[v] = trays[v], trays[x]\n        row[x], row[v] = row[v], row[x]\nprint(max(row[i] + max(a + b for a, b in zip(trays[i], col)) for i in range(r)))",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int r = next(), c = next(), q = next();\n        int[][] trays = new int[r][c];\n        for (int[] line : trays) for (int j = 0; j < c; j++) line[j] = next();\n        long[] row = new long[r], col = new long[c];\n        while (q-- > 0) {\n            int kind = next(), x = next() - 1, v = next();\n            if (kind == 1) {\n                row[x] += v;\n            } else if (kind == 2) {\n                col[x] += v;\n            } else {\n                int[] t = trays[x];\n                trays[x] = trays[v - 1];\n                trays[v - 1] = t;\n                long s = row[x];\n                row[x] = row[v - 1];\n                row[v - 1] = s;\n            }\n        }\n        long best = 0;\n        for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) best = Math.max(best, trays[i][j] + row[i] + col[j]);\n        System.out.println(best);\n    }\n}"
  }
 },
 {
  "slug": "once-around-the-lake",
  "title": "Once around the lake",
  "slot": "easy",
  "topic": "Greedy, start again after a failure",
  "asked": [
   {
    "when": "September 2025",
    "role": "SP final interview after HackWithInfy, on campus",
    "what": "Gas Station: find a station from which you can drive one full circle",
    "source": "GeeksforGeeks",
    "url": "https://www.geeksforgeeks.org/interview-experiences/infosys-hackwithinfy-specialit-programmer-role/"
   }
  ],
  "statement": "A road goes around a large lake near Bhopal. On the road there are N petrol pumps with the numbers 1 to N clockwise, and after pump N comes pump 1 again. Because of a strike, every pump can give each motorbike only a small fixed number of litres.\n\nZoya wants to ride ONE FULL CIRCLE around the lake on an old motorbike, always clockwise. She chooses one pump as the start. At the beginning the tank is empty. At the start pump and at every other pump that she comes to, she takes all the litres that she can get there. The tank is so large that it is never full. For the road from each pump to the next one she needs a certain number of litres. If the tank has fewer litres than she needs, the motorbike stops on the road and the trip has failed. If the tank is exactly empty when she arrives at a pump, everything is fine.\n\nThe circle is complete when she arrives at the start pump again. The view is best in the morning.\n\nFind the pump from which Zoya can ride the full circle. If there are several such pumps, take the one with the smallest number. If there is none, the answer is -1.",
  "plain": "N stations stand in a circle. Station i gives F litres, and the way to the next one needs C litres. Find the smallest station from which you can drive once around with an empty tank at the start, or print -1.",
  "note": "The road from pump N back to pump 1 also needs petrol.",
  "input": "Line 1: N, the number of pumps.\nNext N lines: two integers each, LITRES and NEED, the litres that the pump gives and the litres for the road to the next pump.",
  "output": "One integer, the number of the start pump, or -1.",
  "constraints": "1 ≤ N ≤ 100000\n0 ≤ LITRES, NEED ≤ 1000000000",
  "explain": "From pump 1 Zoya gets 2 litres but needs 3. From pump 2 she gets 3 but needs 4.\nFrom pump 3 she gets 6 and needs 2, so 4 are left. At pump 4 she gets 1 and needs 3, so 2 are left.\nAt pump 1 she gets 2 and needs 3, so 1 is left. At pump 2 she gets 3 and needs 4, so 0 are left.\nShe is back at pump 3, so the answer is 3.",
  "tests": [
   {
    "input": "4\n2 3\n3 4\n6 2\n1 3",
    "output": "3"
   },
   {
    "input": "2\n1 2\n3 3",
    "output": "-1"
   }
  ],
  "approach": [
   "If all pumps together give less than all roads need, no start is possible.",
   "Otherwise start at pump 1 and add LITRES minus NEED at every pump.",
   "If the tank falls below 0 on the way after pump i, no pump from your start up to i can be the right one. Each of them would reach pump i with the same or less petrol.",
   "So start again at pump i + 1 with an empty tank. The last start that you choose is the answer."
  ],
  "complexity": "O(N) time, O(1) extra space",
  "solution": {
   "python": "import sys\n\ndata = list(map(int, sys.stdin.read().split()))[1:]\ntotal = tank = 0\nstart = 1\nfor i in range(0, len(data), 2):\n    change = data[i] - data[i + 1]\n    total += change\n    tank += change\n    if tank < 0:\n        tank = 0\n        start = i // 2 + 2\nprint(start if total >= 0 else -1)",
   "java": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n    static StringTokenizer line = new StringTokenizer(\"\");\n\n    static String word() throws IOException {\n        while (!line.hasMoreTokens()) line = new StringTokenizer(in.readLine());\n        return line.nextToken();\n    }\n\n    static int next() throws IOException {\n        return Integer.parseInt(word());\n    }\n\n    public static void main(String[] args) throws IOException {\n        int n = next(), start = 1;\n        long total = 0, tank = 0;\n        for (int i = 1; i <= n; i++) {\n            int change = next() - next();\n            total += change;\n            tank += change;\n            if (tank < 0) {\n                tank = 0;\n                start = i + 1;\n            }\n        }\n        System.out.println(total >= 0 ? start : -1);\n    }\n}"
  }
 }
];
