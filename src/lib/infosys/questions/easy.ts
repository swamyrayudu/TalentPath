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
   },
   {
    "input": "1\n7",
    "output": "-1"
   },
   {
    "input": "2\n1000000000\n999999999",
    "output": "999999999"
   },
   {
    "input": "60\n500\n870\n830\n790\n750\n710\n670\n630\n590\n550\n510\n880\n840\n800\n760\n720\n680\n640\n600\n560\n520\n890\n850\n810\n770\n730\n690\n650\n610\n570\n530\n900\n860\n820\n780\n740\n700\n660\n620\n580\n540\n500\n870\n830\n790\n750\n710\n670\n630\n590\n550\n510\n880\n840\n800\n760\n720\n680\n640\n600",
    "output": "890"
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
   },
   {
    "input": "1\n6",
    "output": "6"
   },
   {
    "input": "2\n7\n7",
    "output": "0"
   },
   {
    "input": "60\n100\n153\n109\n162\n118\n171\n127\n180\n136\n189\n145\n101\n154\n110\n163\n119\n172\n128\n181\n137\n190\n146\n102\n155\n111\n164\n120\n173\n129\n182\n138\n191\n147\n103\n156\n112\n165\n121\n174\n130\n183\n139\n192\n148\n104\n157\n113\n166\n122\n175\n131\n184\n140\n193\n149\n105\n158\n114\n167\n123",
    "output": "135"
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
   },
   {
    "input": "1\n8",
    "output": "1 0"
   },
   {
    "input": "4\n1\n2\n3\n4",
    "output": "4 0"
   },
   {
    "input": "80\n1\n9\n31\n67\n34\n15\n10\n19\n42\n79\n47\n29\n25\n35\n59\n14\n66\n49\n46\n57\n82\n38\n8\n75\n73\n2\n28\n68\n39\n24\n23\n36\n63\n21\n76\n62\n62\n76\n21\n63\n36\n23\n24\n39\n68\n28\n2\n73\n75\n8\n38\n82\n57\n46\n49\n66\n14\n59\n35\n25\n29\n47\n79\n42\n19\n10\n15\n34\n67\n31\n9\n1\n7\n27\n61\n26\n5\n81\n5\n26",
    "output": "4 38"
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
   },
   {
    "input": "1\n1000000000",
    "output": "73741824"
   },
   {
    "input": "3\n3\n3\n9",
    "output": "9"
   },
   {
    "input": "70\n6\n37\n130\n285\n502\n781\n1122\n1525\n1990\n2517\n3106\n3757\n371\n1146\n1983\n2882\n3843\n767\n1852\n2999\n109\n1380\n2713\n9\n1466\n2985\n467\n2110\n3815\n1483\n3312\n1104\n3057\n973\n3050\n1090\n3291\n1455\n3780\n2068\n418\n2929\n1403\n4038\n2636\n1296\n18\n2901\n1747\n655\n3724\n2756\n1850\n1006\n224\n3603\n2945\n2349\n1815\n1343\n933\n585\n299\n75\n4012\n3912\n3874\n3898\n3984\n33",
    "output": "38357"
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
   },
   {
    "input": "k",
    "output": "k"
   },
   {
    "input": "TeaEtMa",
    "output": "M"
   },
   {
    "input": "abcdefghijklmnoprstuvwxyzabcdefghijklmnoprstuvwxyzabcdefghijklmnoprstuvwxyzabcdefghijklmnoprstuvwxyzabcdefghijklmnoprstuvwxyzabcdefghijklmnoprstuvwxyzQABCDEFGHIJKLMNOPRSTUVWXYZABCDEFGHIJKLMNOPRSTUVWXYZABCDEFGHIJKLMNOPRSTUVWXYZ",
    "output": "Q"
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
   },
   {
    "input": "1\n0\n50",
    "output": "0"
   },
   {
    "input": "3\n0\n5\n4\n9",
    "output": "5"
   },
   {
    "input": "60\n17\n900\n1039\n966\n893\n1032\n959\n886\n1025\n952\n879\n1018\n945\n872\n799\n938\n865\n792\n931\n858\n785\n924\n851\n778\n705\n844\n771\n698\n837\n764\n691\n830\n757\n684\n611\n750\n677\n604\n743\n670\n597\n736\n663\n590\n517\n656\n583\n510\n649\n576\n503\n642\n569\n496\n423\n562\n489\n416\n555\n482\n409",
    "output": "122"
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
   },
   {
    "input": "1\n1\na",
    "output": "a"
   },
   {
    "input": "4\n2\nb\nab\na\naa",
    "output": "b"
   },
   {
    "input": "60\n23\nkta\nsm\nakta\nktra\nsmra\nism\ntra\nra\nista\ntrra\nram\nmia\nam\nraia\nmita\namra\nkkm\nsta\nia\nkkta\nstra\niam\ntsm\nrra\niaia\ntsta\nrrra\nmkm\naia\nkm\nmkta\naita\nkmra\nssm\nita\nta\nssta\nitra\ntam\nria\nmra\ntaia\nrita\nmrra\nakm\nkta\nsm\nakta\nktra\nsmra\nism\ntra\nra\nista\ntrra\nram\nmia\nam\nraia\nmita",
    "output": "tra"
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
   },
   {
    "input": "77\n7",
    "output": "7"
   },
   {
    "input": "9189\n9",
    "output": "918"
   },
   {
    "input": "17271551727155172715517271551727155172715517271551727155172715517271551727155172715517271551727155172715517271551727155172715517271551727155172715517278147362514736251473625147362514736251473625147362514736251473625147362514736251473625147362514736251473625147362514736251473625147362514736251473625147\n7",
    "output": "1727155172715517271551727155172715517271551727155172715517271551727155172715517271551727155172715517271551727155172715517271551727155172715517271551728147362514736251473625147362514736251473625147362514736251473625147362514736251473625147362514736251473625147362514736251473625147362514736251473625147"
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
   },
   {
    "input": "1\n40",
    "output": "40"
   },
   {
    "input": "3\n12\n121\n1",
    "output": "121211"
   },
   {
    "input": "60\n7\n36\n123\n268\n1\n32\n51\n1428\n3\n56\n907\n3516\n3\n8\n691\n6532\n1\n88\n403\n476\n7\n96\n43\n5348\n1\n32\n611\n1148\n3\n96\n107\n7876\n3\n88\n531\n5532\n1\n8\n883\n4116\n7\n56\n163\n3628\n1\n32\n371\n4068\n3\n36\n507\n5436\n3\n68\n571\n7732\n1\n28\n563\n956",
    "output": "96969569078888888837876777773269168653261157156565635532543653485315150747643411640684033713636362835163333333232322826816314281231148111111107"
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
   },
   {
    "input": "1\n50\n1\n51",
    "output": "0"
   },
   {
    "input": "3\n52\n52\n52\n2\n52\n54",
    "output": "2"
   },
   {
    "input": "45\n48\n65\n59\n53\n70\n64\n58\n52\n69\n63\n57\n51\n68\n62\n56\n50\n67\n61\n55\n49\n66\n60\n54\n48\n65\n59\n53\n70\n64\n58\n52\n69\n63\n57\n51\n68\n62\n56\n50\n67\n61\n55\n49\n66\n60\n40\n45\n56\n67\n49\n60\n71\n53\n64\n46\n57\n68\n50\n61\n72\n54\n65\n47\n58\n69\n51\n62\n73\n55\n66\n48\n59\n70\n52\n63\n45\n56\n67\n49\n60\n71\n53\n64\n46\n57\n68",
    "output": "35"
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
   },
   {
    "input": "a\na",
    "output": "0"
   },
   {
    "input": "abab\nab",
    "output": "0"
   },
   {
    "input": "abbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccxabcababcababcababcababcababcababcababcab\nabcababcababcababcababcababcababbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabbaccbccbcacaacaaabbabba",
    "output": "191"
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
   },
   {
    "input": "1\n1\n3\n5\n4\n1",
    "output": "0"
   },
   {
    "input": "1\n2\n10\n8\n11\n1\n1",
    "output": "2"
   },
   {
    "input": "40\n35\n900\n120\n20\n39\n58\n77\n25\n44\n63\n82\n30\n49\n68\n87\n35\n54\n73\n21\n40\n59\n78\n26\n45\n64\n83\n31\n50\n69\n88\n36\n55\n74\n22\n41\n60\n79\n27\n46\n65\n84\n32\n51\n9\n32\n18\n41\n27\n13\n36\n22\n45\n31\n17\n40\n26\n12\n35\n21\n44\n30\n16\n39\n25\n11\n34\n20\n43\n29\n15\n38\n24\n10\n33\n19\n42\n28\n14",
    "output": "34"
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
   },
   {
    "input": "4\n120 1\n120 2\n120 3\n120 4",
    "output": "-1"
   },
   {
    "input": "1\n359 1000000",
    "output": "1000000"
   },
   {
    "input": "40\n1 900\n8 859\n15 818\n3 777\n22 736\n17 695\n5 654\n12 613\n19 572\n7 531\n14 891\n2 850\n9 809\n28 768\n4 727\n11 686\n18 645\n6 604\n13 563\n1 522\n8 882\n15 841\n15 800\n10 759\n17 718\n5 677\n12 636\n19 595\n7 554\n14 513\n2 873\n21 832\n16 791\n4 750\n11 709\n18 668\n6 627\n13 586\n1 545\n8 504",
    "output": "-1"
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
   },
   {
    "input": "1\n1\n1",
    "output": "1"
   },
   {
    "input": "3\n2\n1\n1\n1",
    "output": "3"
   },
   {
    "input": "70\n100\n5\n34\n20\n6\n35\n111\n7\n36\n22\n8\n37\n23\n9\n38\n24\n10\n39\n25\n11\n40\n26\n12\n131\n27\n13\n42\n28\n14\n43\n29\n15\n44\n30\n16\n45\n31\n17\n46\n32\n108\n47\n33\n19\n5\n34\n20\n6\n35\n21\n7\n36\n22\n8\n37\n23\n9\n128\n24\n10\n39\n25\n11\n40\n26\n12\n41\n27\n13\n42\n28",
    "output": "25"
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
   },
   {
    "input": "1\n1\n1\n0",
    "output": "0"
   },
   {
    "input": "3\n1\n3\n1\n2\n3",
    "output": "6"
   },
   {
    "input": "9\n12\n97\n3 10 31 66 26 0 77 79 6 36 80 49\n34 41 62 8 57 31 19 21 37 67 22 80\n65 72 4 39 88 62 50 52 68 9 53 22\n7 14 35 70 30 4 81 83 10 40 84 53\n38 45 66 12 61 35 23 25 41 71 26 84\n69 76 8 43 3 66 54 56 72 13 57 26\n11 18 39 74 34 8 85 87 14 44 88 57\n42 49 70 16 65 39 27 29 45 75 30 88\n73 80 12 47 7 70 58 60 76 17 61 30",
    "output": "3114"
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
   },
   {
    "input": "1\n2\n1 0",
    "output": "1"
   },
   {
    "input": "3\n5\n6 1\n4 2\n7 1",
    "output": "3"
   },
   {
    "input": "60\n12\n5 1\n428 3\n302 5\n176 7\n50 9\n473 11\n347 2\n221 4\n95 6\n518 8\n392 10\n266 1\n140 3\n14 5\n437 7\n311 9\n185 11\n59 2\n482 4\n356 6\n230 8\n104 10\n527 1\n401 3\n275 5\n149 7\n23 9\n446 11\n320 2\n194 4\n68 6\n491 8\n365 10\n239 1\n113 3\n536 5\n410 7\n284 9\n158 11\n32 2\n455 4\n329 6\n203 8\n77 10\n500 1\n374 3\n248 5\n122 7\n545 9\n419 11\n293 2\n167 4\n41 6\n464 8\n338 10\n212 1\n86 3\n509 5\n383 7\n257 9",
    "output": "1"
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
   },
   {
    "input": "1\n0 1439",
    "output": "1"
   },
   {
    "input": "4\n7 7\n7 7\n7 7\n7 7",
    "output": "4"
   },
   {
    "input": "60\n0 0\n277 330\n554 660\n831 853\n1108 1183\n85 213\n362 406\n639 736\n916 929\n1193 1259\n170 289\n447 482\n724 812\n1001 1005\n1278 1335\n255 365\n532 558\n809 888\n1086 1218\n63 111\n340 441\n617 634\n894 964\n1171 1294\n148 187\n425 517\n702 710\n979 1040\n1256 1370\n233 263\n510 593\n787 923\n1064 1116\n41 146\n318 339\n595 669\n872 999\n1149 1192\n126 222\n403 415\n680 745\n957 1075\n1234 1268\n211 298\n488 491\n765 821\n1042 1151\n19 44\n296 374\n573 704\n850 897\n1127 1227\n104 120\n381 450\n658 780\n935 973\n1212 1303\n189 196\n466 526\n743 856",
    "output": "5"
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
   },
   {
    "input": "1\nW",
    "output": "1"
   },
   {
    "input": "0\nHHHH",
    "output": "4"
   },
   {
    "input": "9\nHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWEWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWEHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWEHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHEWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHHHWWHWWHWWWHWHHH",
    "output": "21"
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
   },
   {
    "input": "1\n1 1\n1 1",
    "output": "2"
   },
   {
    "input": "2\n1 100\n1 100\n1 100\n1 100",
    "output": "202"
   },
   {
    "input": "30\n100 80\n137 139\n174 198\n211 257\n248 123\n285 182\n111 241\n148 107\n185 166\n222 225\n259 91\n296 150\n122 209\n159 268\n196 134\n233 193\n270 252\n307 118\n133 177\n170 236\n207 102\n244 161\n281 220\n107 86\n144 145\n181 204\n218 263\n255 129\n292 188\n118 247\n155 113\n192 172\n229 231\n266 97\n303 156\n129 215\n166 81\n203 140\n240 199\n277 258\n103 124\n140 183\n177 242\n214 108\n251 167\n288 226\n114 92\n151 151\n188 210\n225 269\n262 135\n299 194\n125 253\n162 119\n199 178\n236 237\n273 103\n310 162\n136 221\n173 87",
    "output": "9325"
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
   },
   {
    "input": "1\n0",
    "output": "0"
   },
   {
    "input": "4\n0\n1\n2\n3",
    "output": "6"
   },
   {
    "input": "90\n-9\n-5\n-1\n3\n7\n1\n5\n-9\n-5\n0\n-6\n-1\n3\n8\n-7\n7\n-7\n-2\n3\n8\n3\n8\n-6\n-1\n4\n-1\n4\n-9\n-4\n2\n-3\n3\n8\n-5\n0\n-4\n2\n8\n-5\n1\n-3\n3\n9\n-4\n2\n-2\n4\n-8\n-2\n5\n1\n8\n-5\n2\n8\n5\n-7\n0\n7\n-5\n-8\n-1\n6\n-6\n1\n-2\n5\n-6\n1\n9\n6\n-5\n2\n-9\n-2\n-4\n4\n-7\n1\n9\n7\n-4\n4\n-7\n1\n-1\n7\n-3\n5\n-5",
    "output": "336"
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
   },
   {
    "input": "1\n5 6",
    "output": "1 1"
   },
   {
    "input": "3\n1 2\n3 4\n5 6",
    "output": "3 3"
   },
   {
    "input": "60\n0 1\n173 180\n346 359\n519 538\n692 694\n865 873\n41 55\n214 234\n387 390\n560 569\n733 748\n906 927\n82 86\n255 265\n428 444\n601 623\n774 779\n947 958\n123 140\n296 319\n469 475\n642 654\n815 833\n988 989\n164 171\n337 350\n510 529\n683 685\n856 864\n32 46\n205 225\n378 381\n551 560\n724 739\n897 918\n73 77\n246 256\n419 435\n592 614\n765 770\n938 949\n114 131\n287 310\n460 466\n633 645\n806 824\n979 980\n155 162\n328 341\n501 520\n674 676\n847 855\n23 37\n196 216\n369 372\n542 551\n715 730\n888 909\n64 68\n237 247",
    "output": "37 544"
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
   },
   {
    "input": "R",
    "output": "1"
   },
   {
    "input": "TTTT",
    "output": "4"
   },
   {
    "input": "TRTRRTRTTTRTRRRRTTRRRTRTRRRRRRRRRRTTRRTTTRTRRTRTTTRTRRRRTTRRRTRTRRRRRRRRRRTTRRTTTRTRRTRTTTRTRRRRTTRRRTRTRRRRRRRRRRTTRRTTTRTRRTRTTTRTRRRRTTRRRTRTRRRRRRRRRRTTRRTTTRTRRTRTTTRTRRRRTTRRRTRTRRRRRRRRRRTTRRTTTRTRRTRTTTRTRRRRTTRRRTRTRRRRRRRRRRTTRRTTTRTRRTRTTTRTRRRRTTRRTTRTTTTRTTTTRTTTTRTTTTRTTTTRTT",
    "output": "80"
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
   },
   {
    "input": "1\n4\n7",
    "output": "1"
   },
   {
    "input": "4\n10\n1\n2\n3\n0\n0\n0\n0",
    "output": "1"
   },
   {
    "input": "60\n9\n1\n2\n2\n2\n5\n5\n5\n8\n8\n8\n11\n11\n11\n14\n14\n14\n17\n17\n17\n20\n20\n20\n23\n23\n23\n26\n26\n26\n29\n29\n29\n32\n32\n32\n35\n35\n35\n38\n38\n38\n41\n41\n41\n44\n44\n44\n47\n47\n47\n50\n50\n50\n53\n53\n53\n56\n56\n56\n59\n0\n3\n6\n1\n4\n7\n2\n5\n0\n3\n6\n1\n4\n7\n2\n5\n0\n3\n6\n1\n4\n7\n2\n5\n0\n3\n6\n1\n4\n7\n2\n5\n0\n3\n6\n1\n4\n7\n2\n5\n0\n3\n6\n1\n4\n7\n2\n5\n0\n3\n6\n1\n4\n7\n2\n5\n0\n3\n6\n1",
    "output": "13"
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
   },
   {
    "input": "1\n9",
    "output": "0"
   },
   {
    "input": "4\n3\n3\n3\n3",
    "output": "3"
   },
   {
    "input": "80\n180\n210\n193\n223\n206\n189\n219\n202\n185\n215\n198\n181\n211\n194\n177\n207\n190\n173\n203\n186\n169\n199\n182\n165\n195\n178\n161\n191\n174\n157\n187\n170\n153\n183\n166\n149\n179\n162\n145\n175\n158\n141\n171\n154\n137\n167\n150\n133\n163\n146\n176\n159\n142\n172\n155\n138\n168\n151\n134\n164\n147\n130\n160\n143\n126\n156\n139\n122\n152\n135\n118\n148\n131\n114\n144\n127\n110\n140\n123\n106",
    "output": "973"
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
   },
   {
    "input": "1\n7",
    "output": "0"
   },
   {
    "input": "4\n6\n6\n5\n6\n1 2\n1 3\n4 1",
    "output": "3"
   },
   {
    "input": "60\n2\n45\n25\n147\n486\n8\n80\n36\n192\n6\n18\n125\n49\n243\n24\n32\n180\n64\n3\n54\n50\n245\n81\n12\n96\n72\n320\n1\n27\n150\n98\n405\n4\n48\n216\n128\n5\n9\n75\n294\n162\n20\n16\n108\n384\n2\n45\n25\n147\n486\n8\n80\n36\n192\n6\n18\n125\n49\n243\n24\n2 1\n3 1\n4 1\n5 1\n6 3\n7 1\n8 3\n9 4\n10 3\n11 4\n12 6\n13 4\n14 6\n15 7\n16 6\n17 7\n18 9\n19 7\n20 9\n21 10\n22 9\n23 10\n24 12\n25 10\n26 12\n27 13\n28 12\n29 13\n30 15\n31 13\n32 15\n33 16\n34 15\n35 16\n36 18\n37 16\n38 18\n39 19\n40 18\n41 19\n42 21\n43 19\n44 21\n45 22\n46 21\n47 22\n48 24\n49 22\n50 24\n51 25\n52 24\n53 25\n54 27\n55 25\n56 27\n57 28\n58 27\n59 28\n60 30",
    "output": "475"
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
 }
];
