import type { CodingProblem } from './types';

const PDI_4_MARCH = {
  when: 'March 2026 drive',
  source: 'PlacementDriveInsta, compiled from candidates',
  url: 'https://placementdriveinsta.in/tcs-nqt-coding-questions-2026-most-asked-solutions-java-python/',
};
const PDI_20_MARCH = {
  when: '20–21 March 2026',
  source: 'PlacementDriveInsta, compiled from candidates',
  url: 'https://placementdriveinsta.in/?p=10539',
};
const UNSTOP = {
  when: 'Date not given',
  source: 'Unstop',
  url: 'https://unstop.com/blog/tcs-nqt-coding-questions',
};
const letsCode = (when: string) => ({
  when,
  source: 'Let’s Code, reported by candidates',
  url: 'https://www.lets-code.co.in/previousyearcodingquestion/tcspyq/',
});
const APRIL_2026 = letsCode('1 April 2026');
const JULY_2026 = letsCode('7 July 2026');
const AUGUST_2026 = letsCode('9 August 2026');
const SEPT_2026 = letsCode('Posted September 2026');

/**
 * Problem statements are our own wording. `reported` marks a problem *type* that
 * candidates say appeared; TCS does not publish its papers, so none of these are
 * official. Expected outputs are checked by running both solutions.
 */
export const CODING_PROBLEMS: CodingProblem[] = [
  // ── Question 1 ─────────────────────────────────────────────
  {
    slug: 'sign-count',
    title: 'The tea stall diary',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Array traversal',
    reported: PDI_4_MARCH,
    statement: 'Meena runs a tea stall outside a railway station. Every night she writes one number in her diary: the money in the cash box at closing time, minus the money that was in it that morning. She never writes whether the day was good or bad.\n\nAt the end of the season her brother wants to become a partner. Meena starts telling him how much she earned, but he stops her. He does not care about the amounts. He wants to know on how many nights the box had grown, on how many it had shrunk, and on how many it was exactly as she had left it in the morning.\n\nRead the diary and answer him.',
    plain: 'A shop records its result for each day: a positive number is a profit, a negative number is a loss and 0 means it broke even. Count each kind of day.',
    input: 'Line 1: N, the number of nights.\nLine 2: N integers, the diary entries in order.',
    output: 'Three integers on one line, in the order her brother asked.',
    constraints: '1 ≤ N ≤ 100000',
    explain: 'The box grew on two nights (120 and 75), shrank on two (−40 and −10) and stayed the same on two.',
    tests: [
      { input: '6\n120 -40 0 75 -10 0', output: '2 2 2' },
      { input: '3\n5 6 7', output: '3 0 0' },
      { input: '1\n0', output: '0 0 1' },
      { input: '5\n-1 -2 -3 -4 9', output: '1 4 0' },
    ],
    approach: ['Keep three counters.', 'Go through the numbers once and increase the matching counter.'],
    complexity: 'O(N) time, O(1) extra space',
    solution: {
      python: `n = int(input())
days = list(map(int, input().split()))
profit = sum(1 for d in days if d > 0)
loss = sum(1 for d in days if d < 0)
print(profit, loss, n - profit - loss)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int profit = 0, loss = 0, even = 0;
        for (int i = 0; i < n; i++) {
            int d = sc.nextInt();
            if (d > 0) profit++;
            else if (d < 0) loss++;
            else even++;
        }
        System.out.println(profit + " " + loss + " " + even);
    }
}`,
    },
  },
  {
    slug: 'reverse-signed-number',
    title: 'The faulty display',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Digits',
    reported: PDI_4_MARCH,
    statement: 'A cold storage plant has a display that shows the temperature sent by a machine. After a repair, the digits were wired the wrong way round: the digit that should light up last now lights up first.\n\nThe minus lamp is a separate part, fixed at the far left, and it still works correctly. The display also saves power by keeping any zeros at the left end of a number dark. The only time a zero stands alone is when the reading itself is 0.\n\nThe machine sends a number. What do the workers see?',
    plain: 'Reverse the digits of an integer. Keep its sign, and drop any zeros that end up at the front.',
    input: 'One integer, the number sent by the machine.',
    output: 'The number shown on the display.',
    constraints: '−10⁹ ≤ N ≤ 10⁹',
    explain: 'The digits 1230 light up as 0321. The zero at the left stays dark and the minus lamp is unaffected, so the workers see −321.',
    tests: [
      { input: '-1230', output: '-321' },
      { input: '4567', output: '7654' },
      { input: '0', output: '0' },
      { input: '1000000009', output: '9000000001' },
    ],
    note: 'The reversed value can be larger than a 32-bit int. Use long in Java and C++.',
    approach: ['Save the sign and work with the absolute value.', 'Take the last digit with % 10, add it to the result × 10, then divide by 10.', 'Put the sign back.'],
    complexity: 'O(number of digits)',
    solution: {
      python: `n = int(input())
sign = -1 if n < 0 else 1
n = abs(n)
result = 0
while n:
    result = result * 10 + n % 10
    n //= 10
print(sign * result)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        long sign = n < 0 ? -1 : 1;
        n = Math.abs(n);
        long result = 0;
        while (n > 0) {
            result = result * 10 + n % 10;
            n /= 10;
        }
        System.out.println(sign * result);
    }
}`,
    },
    videoUrl: 'https://youtu.be/1xNbjMdbjug?t=930',
  },
  {
    slug: 'runner-up-score',
    title: 'The silver certificate',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Arrays',
    reported: PDI_4_MARCH,
    statement: 'A sports club holds a quiz for its N members. The rule book says that everyone who reaches the top score is a winner, and all winners receive gold. There is no limit on the number of gold medals.\n\nSilver goes to the best performance among the people who did not receive gold. The secretary has printed a fine silver certificate with one blank on it, for the score, and the ceremony starts in five minutes.\n\nWhich score should be written in the blank? If nobody is left to receive silver, the secretary writes -1.',
    plain: 'Given the scores of N players, print the second highest different score. If every player has the same score, print -1.',
    input: 'Line 1: N, the number of members.\nLine 2: N integers, their scores.',
    output: 'The score for the silver certificate, or -1.',
    constraints: '1 ≤ N ≤ 100000, scores are 0 or more',
    explain: 'Both members with 90 receive gold. Among the others, the best score is 75.',
    tests: [
      { input: '5\n40 90 75 90 60', output: '75' },
      { input: '3\n8 8 8', output: '-1' },
      { input: '2\n0 5', output: '0' },
      { input: '1\n12', output: '-1' },
    ],
    note: 'The usual mistake is printing 90 for the first sample. Duplicates of the highest do not count.',
    approach: ['Track the highest and second highest in one pass.', 'If a score beats the highest, the old highest becomes second.', 'If it lies strictly between the two, it becomes second.'],
    complexity: 'O(N) time, O(1) extra space',
    solution: {
      python: `n = int(input())
scores = list(map(int, input().split()))
first = second = -1
for s in scores:
    if s > first:
        first, second = s, first
    elif second < s < first:
        second = s
print(second)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int first = -1, second = -1;
        for (int i = 0; i < n; i++) {
            int s = sc.nextInt();
            if (s > first) {
                second = first;
                first = s;
            } else if (s < first && s > second) {
                second = s;
            }
        }
        System.out.println(second);
    }
}`,
    },
    videoUrl: 'https://youtu.be/37E9ckMDdTk?t=810',
  },
  {
    slug: 'clean-palindrome',
    title: 'Two friends and a banner',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Strings',
    reported: PDI_4_MARCH,
    statement: 'A long banner hangs across a street. Asha stands at its left end and Imran at its right end. They walk towards the opposite ends at the same speed, and each calls out every character they pass.\n\nThey call out only letters and digits. Spaces and punctuation marks have no sound, so both friends skip them. A capital letter and a small letter sound the same.\n\nA shopkeeper sitting inside hears both lists but cannot see the banner. Will the two lists sound exactly the same to him?',
    plain: 'Check whether a line of text reads the same forwards and backwards. Ignore spaces, punctuation and upper or lower case.',
    input: 'One line of text, the writing on the banner.',
    output: 'YES or NO.',
    constraints: '1 ≤ length ≤ 100000. The line has at least one letter or digit.',
    explain: 'From either end, the friends call out n e v e r o d d o r e v e n.',
    tests: [
      { input: 'Never odd or even!', output: 'YES' },
      { input: 'TCS NQT', output: 'NO' },
      { input: 'A', output: 'YES' },
      { input: '1a2,A1', output: 'YES' },
    ],
    approach: ['Keep only letters and digits, in lower case.', 'Compare from both ends moving inwards.'],
    complexity: 'O(length)',
    solution: {
      python: `text = input()
clean = [c.lower() for c in text if c.isalnum()]
print("YES" if clean == clean[::-1] else "NO")`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().toLowerCase().replaceAll("[^a-z0-9]", "");
        int i = 0, j = s.length() - 1;
        while (i < j && s.charAt(i) == s.charAt(j)) {
            i++;
            j--;
        }
        System.out.println(i >= j ? "YES" : "NO");
    }
}`,
    },
    videoUrl: 'https://youtu.be/1xNbjMdbjug?t=1230',
  },
  {
    slug: 'star-triangle',
    title: 'Lamps on the stage wall',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Patterns',
    reported: PDI_4_MARCH,
    statement: 'A decorator has N evenings to cover a stage wall with lamps before a wedding. On the first evening he fixes one lamp at the top left corner of the wall.\n\nOn every evening after that he adds a new row just below the last one. It starts from the same left edge and has one lamp more than the row above it. He never touches the rows he has already finished.\n\nThe bride’s family asks for a picture of the finished wall. Draw it, using * for each lamp.',
    plain: 'Print a right-angled triangle of stars with N rows. Row i has i stars with no spaces.',
    input: 'One integer N, the number of evenings.',
    output: 'The wall, one row on each line. Do not print spaces.',
    constraints: '1 ≤ N ≤ 100',
    explain: 'After four evenings the wall has rows of 1, 2, 3 and 4 lamps.',
    tests: [
      { input: '4', output: '*\n**\n***\n****' },
      { input: '1', output: '*' },
      { input: '6', output: '*\n**\n***\n****\n*****\n******' },
    ],
    approach: ['The outer loop picks the row.', 'The inner loop, or string repetition, prints that many stars.'],
    complexity: 'O(N²)',
    solution: {
      python: `n = int(input())
for i in range(1, n + 1):
    print("*" * i)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            StringBuilder row = new StringBuilder();
            for (int j = 0; j < i; j++) row.append('*');
            System.out.println(row);
        }
    }
}`,
    },
    videoUrl: 'https://www.youtube.com/watch?v=tNm_NNSB3_w',
  },
  {
    slug: 'gym-plan-fee',
    title: 'First day at the gym desk',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Conditions',
    reported: PDI_20_MARCH,
    statement: 'It is Rohit’s first day at a gym reception. The manager leaves him a note: “One month is ₹1500. We also sell three months for ₹4000, six months for ₹7500 and a full year for ₹13000. Never join two plans together to make up another length. If we do not sell it, the screen must say NO PLAN.”\n\nVisitors type the number of months they want on a small keypad. Some type 0 because they only came to look around, and they owe nothing. The keypad also has a minus key, which children love to press. For anything below zero, the screen must say INVALID.\n\nWhat should the screen show?',
    plain: 'A gym sells plans for 1, 3, 6 and 12 months at ₹1500, ₹4000, ₹7500 and ₹13000. Given the number of months, print the fee. Print 0 for 0 months, INVALID for a negative number and NO PLAN for any other value.',
    input: 'One integer, the number typed by the visitor.',
    output: 'The amount in rupees, INVALID or NO PLAN.',
    constraints: '−1000 ≤ months ≤ 1000',
    explain: 'The visitor wants six months, which the gym sells for ₹7500.',
    tests: [
      { input: '6', output: '7500' },
      { input: '-2', output: 'INVALID' },
      { input: '0', output: '0' },
      { input: '5', output: 'NO PLAN' },
    ],
    note: 'Almost all the marks here are in the edge cases. Copy the output text exactly.',
    approach: ['Handle the negative case first.', 'Look the value up in a map or an if–else ladder.', 'Everything else is NO PLAN.'],
    complexity: 'O(1)',
    solution: {
      python: `months = int(input())
fees = {0: 0, 1: 1500, 3: 4000, 6: 7500, 12: 13000}
if months < 0:
    print("INVALID")
else:
    print(fees.get(months, "NO PLAN"))`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int months = sc.nextInt();
        if (months < 0) System.out.println("INVALID");
        else if (months == 0) System.out.println(0);
        else if (months == 1) System.out.println(1500);
        else if (months == 3) System.out.println(4000);
        else if (months == 6) System.out.println(7500);
        else if (months == 12) System.out.println(13000);
        else System.out.println("NO PLAN");
    }
}`,
    },
  },
  {
    slug: 'store-discount',
    title: 'The festival bill',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Conditions',
    reported: PDI_20_MARCH,
    statement: 'During the festival week a store prints its offer on a board: “Small bill or big bill, everyone saves!” The small print says that every customer gets 5% off. Once a bill reaches ₹1000 the discount becomes 10% instead, and once it reaches ₹5000 it becomes 15% instead. Only one discount is used, and it applies to the whole bill.\n\nFarhan is at the counter with a full trolley and 340 loyalty points. The cashier tells him that points cannot be used during the festival.\n\nGiven his bill, how much does Farhan pay?',
    plain: 'A store gives 5% off bills below ₹1000, 10% off bills from ₹1000 up to but not including ₹5000, and 15% off bills of ₹5000 or more. Print the amount to pay.',
    input: 'One integer, the bill in rupees before any discount.',
    output: 'The amount he pays, with exactly 2 digits after the decimal point.',
    constraints: '0 ≤ bill ≤ 10⁷',
    explain: 'A bill of 999 has not reached 1000, so 5% comes off: 999 − 49.95 = 949.05.',
    tests: [
      { input: '999', output: '949.05' },
      { input: '1000', output: '900.00' },
      { input: '5000', output: '4250.00' },
      { input: '0', output: '0.00' },
    ],
    note: 'Test the boundaries 999, 1000, 4999 and 5000 yourself. Hidden tests usually do.',
    approach: ['Pick the rate from the slab.', 'Multiply and format to 2 decimals.'],
    complexity: 'O(1)',
    solution: {
      python: `bill = int(input())
if bill < 1000:
    rate = 5
elif bill < 5000:
    rate = 10
else:
    rate = 15
print(f"{bill * (100 - rate) / 100:.2f}")`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long bill = sc.nextLong();
        int rate = bill < 1000 ? 5 : bill < 5000 ? 10 : 15;
        System.out.printf("%.2f%n", bill * (100 - rate) / 100.0);
    }
}`,
    },
  },
  {
    slug: 'parking-fee',
    title: 'The mall parking gate',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Conditions and validation',
    reported: PDI_20_MARCH,
    statement: 'A mall wants people to shop quickly and leave, but it also does not want to scare away those who stay for a film. So each of the first 2 hours costs ₹100, each of the next 3 hours costs ₹50, and every hour after that costs only ₹20.\n\nThe machine at the exit gate is broken, so a guard types the number of hours by hand. He is often in a hurry. Sometimes he types 2.5, sometimes -3 and once he typed his own name. The gate must never guess what he meant. Unless he typed a whole number that is 0 or more, it must show ERROR.\n\nWhat does the gate show?',
    plain: 'A mall charges ₹100 an hour for the first 2 hours, ₹50 an hour for hours 3 to 5 and ₹20 for every hour after that. Print the total fee. If the input is not a whole number of 0 or more, print ERROR.',
    input: 'One line, exactly as the guard typed it.',
    output: 'The total fee in rupees, or ERROR.',
    constraints: 'A valid number is at most 10000',
    explain: 'Two hours at ₹100 and two more at ₹50 make ₹300.',
    tests: [
      { input: '4', output: '300' },
      { input: '7', output: '390' },
      { input: '2.5', output: 'ERROR' },
      { input: '0', output: '0' },
    ],
    note: 'Read the line as text first. Reading straight into an int crashes on “2.5”.',
    approach: ['Check that every character is a digit.', 'Add up each slab: min(h, 2), then the next 3 hours, then the rest.'],
    complexity: 'O(1)',
    solution: {
      python: `text = input().strip()
if not text.isdigit():
    print("ERROR")
else:
    h = int(text)
    fee = min(h, 2) * 100
    fee += max(0, min(h, 5) - 2) * 50
    fee += max(0, h - 5) * 20
    print(fee)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.nextLine().trim();
        if (!text.matches("[0-9]+")) {
            System.out.println("ERROR");
            return;
        }
        int h = Integer.parseInt(text);
        int fee = Math.min(h, 2) * 100;
        fee += Math.max(0, Math.min(h, 5) - 2) * 50;
        fee += Math.max(0, h - 5) * 20;
        System.out.println(fee);
    }
}`,
    },
  },
  {
    slug: 'full-alphabet',
    title: 'The keyboard repair shop',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Strings and hashing',
    reported: UNSTOP,
    statement: 'A shop repairs old keyboards. Before a keyboard goes back to its owner, a tester types one line on it. The line can be anything: a poem, a complaint or complete nonsense.\n\nThe owner of the shop looks only at the printed line. She lets the keyboard go if the line proves that no letter key was left untried. The Caps Lock on these keyboards switches by itself, so she ignores whether a letter is big or small. Spaces, digits and other signs may appear, but they prove nothing.\n\nDoes this line prove enough?',
    plain: 'A keyboard tester types one line. Print True if every letter from a to z appears at least once, otherwise print False. Upper and lower case count as the same letter.',
    input: 'One line of text, as printed.',
    output: 'True if the keyboard can go, otherwise False.',
    constraints: '1 ≤ length ≤ 100000',
    explain: 'Every letter key was pressed at least once while typing this line.',
    tests: [
      { input: 'Pack my box with five dozen liquor jugs', output: 'True' },
      { input: 'Hello world', output: 'False' },
      { input: 'abcdefghijklmnopqrstuvwxyz', output: 'True' },
      { input: 'abcdefghijklmnopqrstuvwxy', output: 'False' },
    ],
    approach: ['Put every letter into a set in lower case.', 'The answer is True when the set has 26 items.'],
    complexity: 'O(length)',
    solution: {
      python: `text = input().lower()
letters = {c for c in text if "a" <= c <= "z"}
print(len(letters) == 26)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.nextLine().toLowerCase();
        Set<Character> seen = new HashSet<>();
        for (char c : text.toCharArray()) {
            if (c >= 'a' && c <= 'z') seen.add(c);
        }
        System.out.println(seen.size() == 26 ? "True" : "False");
    }
}`,
    },
  },
  {
    slug: 'repeated-ids',
    title: 'Trouble at the cinema gate',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Hashing',
    statement: 'The ticket printer at a cinema jammed in the morning, and some people were given tickets with the same number. Nobody noticed until the evening show, when arguments over seats began.\n\nThe guard at the gate writes down the number on every ticket in the order people arrive. Counter tickets have numbers from 0 upwards, and online tickets have numbers below zero.\n\nThe manager does not want the whole list. He wants only the numbers that caused an argument, each written once, starting from the smallest. If every person has their own number, print -1.',
    plain: 'Given N ticket numbers, print every number that appears more than once, in increasing order. Print -1 if there are none.',
    input: 'Line 1: N, the number of tickets.\nLine 2: N integers, the ticket numbers in order of arrival.',
    output: 'The troublesome numbers separated by spaces, or -1.',
    constraints: '1 ≤ N ≤ 100000. No ticket has the number -1.',
    explain: 'Three people hold number 2 and two people hold number 4. Each is written once, smallest first.',
    tests: [
      { input: '7\n4 2 9 4 2 2 7', output: '2 4' },
      { input: '3\n1 2 3', output: '-1' },
      { input: '4\n5 5 5 5', output: '5' },
      { input: '6\n10 -3 10 -3 0 1', output: '-3 10' },
    ],
    approach: ['Count each number with a map.', 'Collect the ones with a count above 1 and sort them.'],
    complexity: 'O(N log N)',
    solution: {
      python: `from collections import Counter

n = int(input())
count = Counter(map(int, input().split()))
repeated = sorted(x for x, c in count.items() if c > 1)
print(*repeated if repeated else [-1])`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        TreeMap<Integer, Integer> count = new TreeMap<>();
        for (int i = 0; i < n; i++) count.merge(sc.nextInt(), 1, Integer::sum);
        StringJoiner out = new StringJoiner(" ");
        for (Map.Entry<Integer, Integer> e : count.entrySet()) {
            if (e.getValue() > 1) out.add(String.valueOf(e.getKey()));
        }
        System.out.println(out.length() == 0 ? "-1" : out.toString());
    }
}`,
    },
    videoUrl: 'https://www.youtube.com/watch?v=KEs5UyBJ39g',
  },
  {
    slug: 'base-17',
    title: 'The island of Septa',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Number bases',
    statement: 'The people of Septa count in their own way. We run out of symbols after 9, but they carry on: after 9 they write A, then B, and so on up to G. Only after G do they need a second symbol. So the number we call 17 is written 10 on the island, and the number we call 18 is written 11.\n\nA trader from Septa sends a bill to a shop in Chennai. The accountant laughs at the letters in the amount, until she finds out that it has to be paid today.\n\nWhat is the amount in our own numbers?',
    plain: 'Base 17 uses the digits 0 to 9 and the letters A to G, where A is 10 and G is 16. Convert a base 17 number to decimal.',
    input: 'One number as written on the island. Letters may be big or small.',
    output: 'The same amount in ordinary decimal numbers.',
    constraints: '1 to 12 digits',
    explain: 'F stands for 15 and G for 16. The bill 23GF comes to 10980 in our numbers.',
    tests: [
      { input: '23GF', output: '10980' },
      { input: 'g', output: '16' },
      { input: '10', output: '17' },
      { input: 'GGGGGGGGGGGG', output: '582622237229760' },
    ],
    note: 'Twelve digits do not fit in an int. Use long in Java and C++.',
    approach: ['Start at 0.', 'For each digit from the left, multiply the result by 17 and add the digit’s value.'],
    complexity: 'O(number of digits)',
    solution: {
      python: `print(int(input().strip(), 17))`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(Long.parseLong(sc.next(), 17));
    }
}`,
    },
  },

  // ── Question 2 ─────────────────────────────────────────────
  {
    slug: 'best-trading-streak',
    title: 'A stall at the fair',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Kadane’s algorithm',
    reported: PDI_4_MARCH,
    statement: 'A fair runs for N days. The organisers have studied past years and give Arjun a list that says how much a food stall will gain or lose on each day.\n\nArjun may choose the day he opens and the day he closes. Between those two days the stall must stay open every day, even on days when he knows he will lose money. Once he closes, his place is given to someone else and he cannot come back. He has already signed the contract, so he has to open for at least one day.\n\nIf he chooses well, how much money does he take home?',
    plain: 'You are given the daily profit or loss for N days. Choose one or more days in a row so that the total is as large as possible, and print that total.',
    input: 'Line 1: N, the number of days.\nLine 2: N integers, the gain or loss on each day.',
    output: 'The best result Arjun can get. It may be negative.',
    constraints: '1 ≤ N ≤ 200000, −10⁹ ≤ value ≤ 10⁹',
    explain: 'He opens on day 2 and closes on day 4: 5 − 1 + 4 = 8.',
    tests: [
      { input: '8\n-2 5 -1 4 -9 6 1 -3', output: '8' },
      { input: '3\n-7 -2 -5', output: '-2' },
      { input: '1\n4', output: '4' },
      { input: '5\n1000000000 1000000000 1000000000 -1 1000000000', output: '3999999999' },
    ],
    note: 'When every value is negative the answer is the largest single value, not 0.',
    approach: ['At each day, either extend the current run or start again: run = max(x, run + x).', 'Remember the best run seen so far.', 'Start both with the first value, so all-negative input works.'],
    complexity: 'O(N) time, O(1) extra space',
    solution: {
      python: `n = int(input())
a = list(map(int, input().split()))
run = best = a[0]
for x in a[1:]:
    run = max(x, run + x)
    best = max(best, run)
print(best)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long run = sc.nextLong(), best = run;
        for (int i = 1; i < n; i++) {
            long x = sc.nextLong();
            run = Math.max(x, run + x);
            best = Math.max(best, run);
        }
        System.out.println(best);
    }
}`,
    },
    videoUrl: 'https://youtu.be/AHZpyENo7k4',
  },
  {
    slug: 'transaction-check',
    title: 'The night auditor',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Hash set and scan',
    reported: PDI_20_MARCH,
    statement: 'Priya checks the money transfers a bank made during the night. The log shows the sender, the receiver, the time in seconds and the amount. Her manager has left two instructions.\n\n“First, if any person sent money to the same person again during the night, mark the whole night DUPLICATE, whatever else you find. Money coming back the other way is a different matter and is fine.\n\nIf the night is clean on that count, look for silence. Our system is never quiet for more than 60 seconds. If there is a longer silence between one transfer and the next, somebody switched it off, so write FRAUD. If you find nothing, write VALID.”\n\nWhat does Priya write?',
    plain: 'A bank checks N transactions in the order given. Each has a sender, a receiver, a time in seconds and an amount.\n\n1. If the same sender and receiver pair appears more than once, print DUPLICATE.\n2. Otherwise, if any transaction comes more than 60 seconds after the one before it, print FRAUD.\n3. Otherwise print VALID.',
    input: 'Line 1: N, the number of transfers.\nNext N lines: sender receiver time amount. Times never decrease.',
    output: 'DUPLICATE, FRAUD or VALID.',
    constraints: '1 ≤ N ≤ 100000. Names have no spaces.',
    explain: 'Nobody paid the same person twice, and the silences last 40 and 50 seconds.',
    tests: [
      { input: '3\namit neha 10 500\nneha ravi 50 200\nravi amit 100 50', output: 'VALID' },
      { input: '3\namit neha 10 500\nneha ravi 90 200\namit neha 95 700', output: 'DUPLICATE' },
      { input: '2\na b 0 5\nb a 61 5', output: 'FRAUD' },
      { input: '2\na b 0 5\nb a 60 5', output: 'VALID' },
    ],
    note: 'DUPLICATE has priority, so do not stop at the first long gap. Also, “a b” and “b a” are different pairs.',
    approach: ['Store each sender–receiver pair in a set. A repeat means DUPLICATE.', 'Keep a flag for any gap above 60 seconds.', 'Decide only after reading everything.'],
    complexity: 'O(N)',
    solution: {
      python: `n = int(input())
seen = set()
duplicate = gap = False
previous = None
for _ in range(n):
    sender, receiver, time, amount = input().split()
    time = int(time)
    if (sender, receiver) in seen:
        duplicate = True
    seen.add((sender, receiver))
    if previous is not None and time - previous > 60:
        gap = True
    previous = time
print("DUPLICATE" if duplicate else "FRAUD" if gap else "VALID")`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<String> seen = new HashSet<>();
        boolean duplicate = false, gap = false;
        long previous = 0;
        for (int i = 0; i < n; i++) {
            String pair = sc.next() + " " + sc.next();
            long time = sc.nextLong();
            sc.nextLong();
            if (!seen.add(pair)) duplicate = true;
            if (i > 0 && time - previous > 60) gap = true;
            previous = time;
        }
        System.out.println(duplicate ? "DUPLICATE" : gap ? "FRAUD" : "VALID");
    }
}`,
    },
    videoUrl: 'https://www.youtube.com/watch?v=KEs5UyBJ39g',
  },
  {
    slug: 'guard-line',
    title: 'The king who hated matching',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Dynamic programming',
    reported: PDI_20_MARCH,
    statement: 'N guards stand in one row from the palace gate to the throne. The store room has uniforms in R colours, numbered 1 to R, with more than enough of each. By tradition the guard at the gate wears colour 1 and the guard at the throne wears colour E. If there is only one guard, he stands at both places.\n\nThe king gets angry if two guards standing next to each other wear the same colour. He also gets bored, so the captain must never repeat an arrangement he has used before.\n\nThe captain changes the arrangement every morning. On how many mornings can he please the king before he runs out of new ones? The number can be huge, so give the remainder when it is divided by 1000000007.',
    plain: 'Count the sequences of N numbers from 1 to R that start with 1, end with E and never have two equal numbers side by side. Print the count modulo 1000000007.',
    input: 'One line: N R E.',
    output: 'The number of mornings, modulo 1000000007.',
    constraints: '1 ≤ N ≤ 100000, 1 ≤ R ≤ 100000, 1 ≤ E ≤ R',
    explain: 'With 4 guards, 3 colours and colour 2 at the throne, the rows are 1 2 1 2, 1 2 3 2 and 1 3 1 2.',
    tests: [
      { input: '4 3 2', output: '3' },
      { input: '3 3 1', output: '2' },
      { input: '1 5 1', output: '1' },
      { input: '50 7 4', output: '798138862' },
    ],
    approach: [
      'You only need two counts: rows that end in colour 1, and rows that end in one particular other colour.',
      'Let same = rows ending in colour 1, and other = rows ending in one specific colour that is not 1. Start with same = 1, other = 0.',
      'For each new guard: same = other × (R − 1), and other = same + other × (R − 2), using the old values on the right.',
      'The answer is same if E is 1, otherwise other.',
    ],
    complexity: 'O(N) time, O(1) space',
    solution: {
      python: `n, r, e = map(int, input().split())
MOD = 10**9 + 7
same, other = 1, 0
for _ in range(n - 1):
    same, other = other * (r - 1) % MOD, (same + other * (r - 2)) % MOD
print(same if e == 1 else other)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long r = sc.nextLong(), e = sc.nextLong();
        long mod = 1_000_000_007L, same = 1, other = 0;
        for (int i = 1; i < n; i++) {
            long nextSame = other * (r - 1) % mod;
            long nextOther = (same + other * Math.max(0, r - 2)) % mod;
            same = nextSame;
            other = nextOther;
        }
        System.out.println(e == 1 ? same : other);
    }
}`,
    },
    videoUrl: 'https://youtu.be/mLfjzJsN8us',
  },
  {
    slug: 'balloon-ride',
    title: 'The last balloon of the day',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Greedy and sorting',
    reported: PDI_20_MARCH,
    statement: 'The sun is setting and a balloon pilot has time for one more flight. N people are still waiting. Every ticket costs the same, whether the passenger is a child or a wrestler.\n\nThe balloon will not leave the ground if the people inside weigh more than W kg together. The pilot has a weighing machine and knows everyone’s weight. He does not have to follow the order of the queue, and nobody minds travelling without their friends.\n\nHow many tickets can he sell for this flight at most?',
    plain: 'A hot-air balloon can carry at most W kg. Given the weights of N people waiting, print the largest number of people who can ride together.',
    input: 'Line 1: N W, the number of people and the weight limit.\nLine 2: N integers, the weights in the order of the queue.',
    output: 'The largest number of tickets.',
    constraints: '1 ≤ N ≤ 100000, 1 ≤ W ≤ 10⁹',
    explain: 'He can take the people weighing 50, 60 and 70 kg, which is 180 kg. No group of four stays within 200 kg.',
    tests: [
      { input: '5 200\n80 60 70 50 90', output: '3' },
      { input: '2 40\n50 60', output: '0' },
      { input: '4 1000\n50 60 70 80', output: '4' },
      { input: '3 100\n50 50 1', output: '2' },
    ],
    approach: ['Sort the weights.', 'Add people from the lightest until the next one would break the limit.', 'This is safe because replacing a light person with a heavier one never makes room for more people.'],
    complexity: 'O(N log N)',
    solution: {
      python: `n, limit = map(int, input().split())
weights = sorted(map(int, input().split()))
count = 0
for w in weights:
    if w > limit:
        break
    limit -= w
    count += 1
print(count)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long limit = sc.nextLong();
        List<Integer> weights = new ArrayList<>();
        for (int i = 0; i < n; i++) weights.add(sc.nextInt());
        Collections.sort(weights);
        int count = 0;
        for (int w : weights) {
            if (w > limit) break;
            limit -= w;
            count++;
        }
        System.out.println(count);
    }
}`,
    },
    videoUrl: 'https://youtu.be/DIX2p7vb9co',
  },
  {
    slug: 'budget-shopping',
    title: 'The voucher that expires tonight',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Subset sum (DP)',
    reported: PDI_20_MARCH,
    statement: 'Kavya finds an old gift voucher worth K rupees in her drawer. It expires tonight. She runs to the shop, where only N items are left on the shelf, one piece of each.\n\nThe rules on the back of the voucher are strict. It can be used in one visit only. She cannot add her own cash, and whatever is left on the voucher is lost for ever. Kavya does not care what she takes home or how many things she gets. She only hates waste.\n\nHow much of the voucher can she put to use?',
    plain: 'You have a gift voucher worth K rupees and a list of N items, each of which can be bought once. Print the largest total you can spend without going over K.',
    input: 'Line 1: N K, the number of items and the value of the voucher.\nLine 2: N integers, the price of each item.',
    output: 'The amount used, in rupees.',
    constraints: '1 ≤ N ≤ 100, 0 ≤ K ≤ 10000, prices are 1 or more',
    explain: 'The item for 8 is her best choice. 3 + 4 uses only 7, while 3 + 8 and 4 + 8 cost more than 10.',
    tests: [
      { input: '4 10\n3 34 4 8', output: '8' },
      { input: '3 15\n4 6 5', output: '15' },
      { input: '2 3\n5 9', output: '0' },
      { input: '5 24\n7 7 7 13 10', output: '24' },
    ],
    note: 'Taking the biggest item first fails: with prices 8, 5, 5 and K = 10, greedy gives 8 but the answer is 10.',
    approach: ['Keep an array can[s] that says whether a total of s is possible.', 'For each price p, go from K down to p and mark can[s] if can[s − p] is true. Going downwards stops an item being used twice.', 'Print the largest possible s.'],
    complexity: 'O(N × K)',
    solution: {
      python: `n, k = map(int, input().split())
prices = list(map(int, input().split()))
can = [True] + [False] * k
for p in prices:
    for s in range(k, p - 1, -1):
        if can[s - p]:
            can[s] = True
print(max(s for s in range(k + 1) if can[s]))`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        boolean[] can = new boolean[k + 1];
        can[0] = true;
        for (int i = 0; i < n; i++) {
            int p = sc.nextInt();
            for (int s = k; s >= p; s--) {
                if (can[s - p]) can[s] = true;
            }
        }
        int best = k;
        while (!can[best]) best--;
        System.out.println(best);
    }
}`,
    },
    videoUrl: 'https://www.youtube.com/watch?v=fWX9xDmIzRI',
  },
  {
    slug: 'cheapest-network',
    title: 'After the flood',
    slot: 'q2',
    difficulty: 'hard',
    topic: 'Minimum spanning tree',
    reported: PDI_20_MARCH,
    statement: 'A flood has washed away every cable between the N offices of a company. The offices are numbered 0 to N − 1. A contractor visits the area and hands over a list of M cables he is able to lay, each between two offices and each with its price.\n\nThe director does not need a direct cable between every two offices. A message may pass through as many other offices as it likes, as long as every office can reach every other one. She will not pay for anything beyond that.\n\nWhat is the smallest amount she has to pay? If some office would stay cut off even after buying the whole list, print -1.',
    plain: 'N offices are numbered 0 to N − 1. You are given M cables that could be laid, each joining two offices at a cost. Print the lowest total cost that connects every office, directly or through others. Print -1 if it is not possible.',
    input: 'Line 1: N M, the number of offices and of possible cables.\nNext M lines: u v cost.',
    output: 'The smallest amount, or -1.',
    constraints: '1 ≤ N ≤ 10000, 0 ≤ M ≤ 100000, 1 ≤ cost ≤ 10⁶',
    explain: 'She buys the cables 2–3 for 4, 0–3 for 5 and 0–1 for 10, which is 19 in all.',
    tests: [
      { input: '4 5\n0 1 10\n0 2 6\n0 3 5\n1 3 15\n2 3 4', output: '19' },
      { input: '3 1\n0 1 7', output: '-1' },
      { input: '1 0', output: '0' },
      { input: '5 7\n0 1 2\n1 2 3\n0 2 1\n2 3 8\n3 4 1\n2 4 5\n1 4 9', output: '9' },
    ],
    approach: ['Sort the cables by cost.', 'Take a cable only if it joins two groups that are not yet connected. Union–find answers that quickly.', 'Stop after N − 1 cables. With fewer, the answer is -1.'],
    complexity: 'O(M log M)',
    solution: {
      python: `import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
edges = sorted((data[i + 2], data[i], data[i + 1]) for i in range(2, 2 + 3 * m, 3))
parent = list(range(n))

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

total = used = 0
for cost, u, v in edges:
    a, b = find(u), find(v)
    if a != b:
        parent[a] = b
        total += cost
        used += 1
print(total if used == n - 1 else -1)`,
      java: `import java.util.*;

public class Main {
    static int[] parent;

    static int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        int[][] edges = new int[m][3];
        for (int[] e : edges) {
            e[0] = sc.nextInt();
            e[1] = sc.nextInt();
            e[2] = sc.nextInt();
        }
        Arrays.sort(edges, (a, b) -> Integer.compare(a[2], b[2]));
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        long total = 0;
        int used = 0;
        for (int[] e : edges) {
            int a = find(e[0]), b = find(e[1]);
            if (a != b) {
                parent[a] = b;
                total += e[2];
                used++;
            }
        }
        System.out.println(used == n - 1 ? total : -1);
    }
}`,
    },
  },
  {
    slug: 'backspace-text',
    title: 'Two clerks, one letter',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Stack',
    reported: UNSTOP,
    statement: 'Two clerks were told to type the same word. Their computers have since been switched off, so nobody can see what was on the screens. All that is left is a record of the keys each clerk pressed, in order.\n\nMost of the keys are ordinary letters. The key marked # is different: it wipes out the letter just before the cursor. If the screen is already empty, pressing it does nothing. Both clerks started with an empty screen.\n\nThe clerks may have pressed very different keys. Did both screens show the same thing at the end?',
    plain: 'Two people type a line each. The key # deletes the letter before it, and does nothing if there is no letter. Print YES if both screens show the same text at the end, otherwise NO.',
    input: 'Line 1: the keys pressed by the first clerk.\nLine 2: the keys pressed by the second clerk.\nOnly small letters and # are used.',
    output: 'YES or NO.',
    constraints: '1 ≤ length ≤ 100000',
    explain: 'Each clerk wiped out the second letter, so both screens show ac.',
    tests: [
      { input: 'ab#c\nad#c', output: 'YES' },
      { input: 'a#c\nb', output: 'NO' },
      { input: '##a\na', output: 'YES' },
      { input: 'xy##\n#', output: 'YES' },
    ],
    approach: ['Build the final text with a stack.', 'A letter is pushed. A # pops if the stack is not empty.', 'Compare the two results.'],
    complexity: 'O(total length)',
    solution: {
      python: `def final(keys):
    stack = []
    for c in keys:
        if c != "#":
            stack.append(c)
        elif stack:
            stack.pop()
    return stack

print("YES" if final(input().strip()) == final(input().strip()) else "NO")`,
      java: `import java.util.*;

public class Main {
    static String finalText(String keys) {
        StringBuilder sb = new StringBuilder();
        for (char c : keys.toCharArray()) {
            if (c != '#') sb.append(c);
            else if (sb.length() > 0) sb.deleteCharAt(sb.length() - 1);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = finalText(sc.next());
        String b = finalText(sc.next());
        System.out.println(a.equals(b) ? "YES" : "NO");
    }
}`,
    },
  },
  {
    slug: 'pair-up-factor',
    title: 'The jeweller’s matching stones',
    slot: 'q2',
    difficulty: 'hard',
    topic: 'Greedy with a frequency map',
    reported: UNSTOP,
    statement: 'A jeweller has a box of N stones. Her customers follow an odd fashion: they buy stones only in twos, and in each set one stone must weigh exactly X times as much as the other.\n\nShe wants to sell the box completely, with no stone left behind. A supplier in Surat can send her a stone of any whole weight, but he charges the same high price for each one, so she wants to order as few as she can. The stones she orders must also be sold.\n\nHow many stones does she order?',
    plain: 'You have N positive integers and a number X. You may add any positive integers. After that, all the numbers must split into pairs (a, a × X). Print the fewest numbers you need to add.',
    input: 'Line 1: N X.\nLine 2: N integers, the weights of the stones in the box.',
    output: 'The smallest number of stones to order.',
    constraints: '1 ≤ N ≤ 200000, 1 ≤ X ≤ 10⁶, 1 ≤ value ≤ 10⁶',
    explain: '1 goes with 2, and 4 goes with 8. The stone weighing 3 has no partner, so she orders one weighing 6.',
    tests: [
      { input: '5 2\n1 2 4 8 3', output: '1' },
      { input: '3 1\n5 5 5', output: '1' },
      { input: '3 3\n2 4 5', output: '3' },
      { input: '6 2\n1 1 2 4 4 8', output: '2' },
    ],
    approach: ['Sort the numbers and count them.', 'The smallest unused number a can only be the first of a pair, so match it with a × X if one is left.', 'If not, one number has to be added.', 'X = 1 needs care: a number pairs with another copy of itself.'],
    complexity: 'O(N log N)',
    solution: {
      python: `from collections import Counter

n, x = map(int, input().split())
a = sorted(map(int, input().split()))
left = Counter(a)
added = 0
for v in a:
    if left[v] == 0:
        continue
    left[v] -= 1
    if left[v * x] > 0:
        left[v * x] -= 1
    else:
        added += 1
print(added)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long x = sc.nextLong();
        List<Long> a = new ArrayList<>();
        Map<Long, Integer> left = new HashMap<>();
        for (int i = 0; i < n; i++) {
            long v = sc.nextLong();
            a.add(v);
            left.merge(v, 1, Integer::sum);
        }
        Collections.sort(a);
        int added = 0;
        for (long v : a) {
            if (left.get(v) == 0) continue;
            left.merge(v, -1, Integer::sum);
            if (left.getOrDefault(v * x, 0) > 0) left.merge(v * x, -1, Integer::sum);
            else added++;
        }
        System.out.println(added);
    }
}`,
    },
  },
  {
    slug: 'warehouse-robot',
    title: 'The robot with a weak battery',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'BFS on a grid',
    statement: 'A small robot works in a warehouse at night. The floor is a grid of squares. The robot sleeps on the top left square, and the parcel it has to collect lies on the bottom right square.\n\nMoving to the square in front, behind, left or right uses one unit of battery. The robot cannot move diagonally, cannot leave the floor and cannot pass through a shelf. The day staff are careless and may leave a shelf on any square, even the first or the last one. In that case the trip is impossible.\n\nThe battery is old, so the manager wants to charge it with only what is needed to reach the parcel. How many units is that? Print -1 if the robot can never get there.',
    plain: 'A robot starts at the top-left cell of a grid and must reach the bottom-right cell. It moves up, down, left or right through open cells (.) and cannot enter shelves (#). Print the fewest moves, or -1 if it cannot get there.',
    input: 'Line 1: R C, the number of rows and columns.\nNext R lines: C characters, where . is open floor and # is a shelf.',
    output: 'The number of battery units, or -1.',
    constraints: '1 ≤ R, C ≤ 500',
    explain: 'The robot goes down twice and then right three times.',
    tests: [
      { input: '3 4\n..#.\n.#..\n....', output: '5' },
      { input: '2 2\n.#\n#.', output: '-1' },
      { input: '1 1\n.', output: '0' },
      { input: '3 3\n.##\n...\n##.', output: '4' },
    ],
    note: 'The start or end cell may itself be a shelf. Check that first.',
    approach: ['Breadth-first search explores cells in order of distance, so the first visit is the shortest.', 'Keep a distance table. −1 means not visited.'],
    complexity: 'O(R × C)',
    solution: {
      python: `from collections import deque

r, c = map(int, input().split())
grid = [input().strip() for _ in range(r)]
dist = [[-1] * c for _ in range(r)]
queue = deque()
if grid[0][0] == ".":
    dist[0][0] = 0
    queue.append((0, 0))
while queue:
    i, j = queue.popleft()
    for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
        if 0 <= x < r and 0 <= y < c and grid[x][y] == "." and dist[x][y] < 0:
            dist[x][y] = dist[i][j] + 1
            queue.append((x, y))
print(dist[r - 1][c - 1])`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = sc.next();
        int[][] dist = new int[r][c];
        for (int[] row : dist) Arrays.fill(row, -1);
        ArrayDeque<int[]> queue = new ArrayDeque<>();
        if (grid[0].charAt(0) == '.') {
            dist[0][0] = 0;
            queue.add(new int[]{0, 0});
        }
        int[] dx = {1, -1, 0, 0}, dy = {0, 0, 1, -1};
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            for (int d = 0; d < 4; d++) {
                int x = cell[0] + dx[d], y = cell[1] + dy[d];
                if (x < 0 || y < 0 || x >= r || y >= c) continue;
                if (grid[x].charAt(y) != '.' || dist[x][y] >= 0) continue;
                dist[x][y] = dist[cell[0]][cell[1]] + 1;
                queue.add(new int[]{x, y});
            }
        }
        System.out.println(dist[r - 1][c - 1]);
    }
}`,
    },
  },
  {
    slug: 'unique-playlist',
    title: 'The radio station’s claim',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Sliding window',
    statement: 'A radio station wants to print a new poster: “We once played ___ songs in a row and you never heard the same one twice!” The owner wants the biggest number that is still true, because a rival station will certainly check.\n\nThe studio has a record of the N songs it played, in order, with each song written as a number. A song may come back later in the day. That is allowed, as long as it does not come back inside the part of the day the poster is talking about.\n\nWhich number goes in the blank?',
    plain: 'A playlist shows N song numbers in the order they were played. Print the length of the longest continuous stretch in which no song repeats.',
    input: 'Line 1: N, the number of songs played.\nLine 2: N integers, the song numbers in order.',
    output: 'The number for the poster.',
    constraints: '1 ≤ N ≤ 200000',
    explain: 'The station played 1 3 2 7 4 one after another, which is 5 different songs.',
    tests: [
      { input: '8\n1 2 1 3 2 7 4 2', output: '5' },
      { input: '4\n9 9 9 9', output: '1' },
      { input: '5\n1 2 3 4 5', output: '5' },
      { input: '6\n1 2 2 1 3 4', output: '4' },
    ],
    note: 'When a repeat is found, the window start must only move forward, never back.',
    approach: ['Remember the last position of each song.', 'If a song was last seen inside the window, move the start just past that position.', 'Update the longest length at every step.'],
    complexity: 'O(N)',
    solution: {
      python: `n = int(input())
songs = input().split()
last = {}
start = best = 0
for i, s in enumerate(songs):
    if s in last and last[s] >= start:
        start = last[s] + 1
    last[s] = i
    best = max(best, i - start + 1)
print(best)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Map<Integer, Integer> last = new HashMap<>();
        int start = 0, best = 0;
        for (int i = 0; i < n; i++) {
            int s = sc.nextInt();
            Integer seen = last.put(s, i);
            if (seen != null && seen >= start) start = seen + 1;
            best = Math.max(best, i - start + 1);
        }
        System.out.println(best);
    }
}`,
    },
  },
  {
    slug: 'merge-bookings',
    title: 'Who left the lights on?',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Intervals',
    statement: 'A community hall takes bookings from many groups, and it is large enough for several groups at once. The caretaker switches the lights on when a group arrives in the empty hall, and switches them off when the last group leaves. If a new group starts at the very moment another one ends, he does not touch the switch.\n\nAt the end of the month the electricity bill looks too high. The committee has the list of N bookings, in no special order, and wants to know exactly when the lights were on.\n\nWrite down each period from the moment the lights went on to the moment they went off.',
    plain: 'A meeting room has N bookings, each with a start and end time. Bookings that overlap or touch are merged into one. Print the merged bookings in order of start time.',
    input: 'Line 1: N, the number of bookings.\nNext N lines: start end.',
    output: 'One period on each line, on-time and off-time, earliest first.',
    constraints: '1 ≤ N ≤ 100000, start < end',
    explain: 'The groups at 1–3 and 2–6 share the hall for a while, so the lights stay on from 1 to 6.',
    tests: [
      { input: '4\n1 3\n8 10\n2 6\n15 18', output: '1 6\n8 10\n15 18' },
      { input: '2\n1 4\n4 5', output: '1 5' },
      { input: '1\n3 9', output: '3 9' },
      { input: '3\n1 10\n2 3\n4 5', output: '1 10' },
    ],
    note: 'Use the larger end time when merging. A short booking can sit fully inside a long one.',
    approach: ['Sort by start time.', 'If the next booking starts before or when the current one ends, extend the current one.', 'Otherwise save the current one and begin a new one.'],
    complexity: 'O(N log N)',
    solution: {
      python: `n = int(input())
bookings = sorted(tuple(map(int, input().split())) for _ in range(n))
merged = []
for start, end in bookings:
    if merged and start <= merged[-1][1]:
        merged[-1][1] = max(merged[-1][1], end)
    else:
        merged.append([start, end])
for start, end in merged:
    print(start, end)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] b = new int[n][2];
        for (int[] x : b) {
            x[0] = sc.nextInt();
            x[1] = sc.nextInt();
        }
        Arrays.sort(b, (p, q) -> Integer.compare(p[0], q[0]));
        int start = b[0][0], end = b[0][1];
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < n; i++) {
            if (b[i][0] <= end) {
                end = Math.max(end, b[i][1]);
            } else {
                out.append(start).append(' ').append(end).append('\\n');
                start = b[i][0];
                end = b[i][1];
            }
        }
        out.append(start).append(' ').append(end);
        System.out.println(out);
    }
}`,
    },
    videoUrl: 'https://www.youtube.com/watch?v=2JzRBPFYbKE',
  },
  {
    slug: 'fewest-notes',
    title: 'The slow cash machine',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Coin change (DP)',
    statement: 'A small country prints notes in unusual values. Its only cash machine holds all N kinds of note and never runs out of any of them. It is also very slow: it takes one full second to push out each note, whatever the note is worth.\n\nA traveller wants exactly A in cash, because the bus driver gives no change. The bus leaves soon, and the machine lets her decide which notes she receives.\n\nIf she decides wisely, how many seconds does the machine take? Print -1 if it cannot give her that exact amount.',
    plain: 'A machine has unlimited notes of N different values. Print the fewest notes that add up to exactly A, or -1 if that is not possible.',
    input: 'Line 1: N A, the number of kinds of note and the amount.\nLine 2: N integers, the note values.',
    output: 'The smallest number of seconds, or -1.',
    constraints: '1 ≤ N ≤ 20, 0 ≤ A ≤ 10000',
    explain: 'Two notes of 6 take 2 seconds. Starting with the 10 would need 10 + 1 + 1, which takes 3.',
    tests: [
      { input: '3 12\n1 6 10', output: '2' },
      { input: '2 7\n2 4', output: '-1' },
      { input: '1 0\n5', output: '0' },
      { input: '3 63\n1 9 21', output: '3' },
    ],
    note: 'Always taking the largest note is wrong. The first sample would give 10 + 1 + 1 instead of 6 + 6.',
    approach: ['Let best[s] be the fewest notes for s, with best[0] = 0.', 'For each s, try every note v: best[s] = min(best[s − v] + 1).', 'If best[A] was never reached, print -1.'],
    complexity: 'O(N × A)',
    solution: {
      python: `n, amount = map(int, input().split())
notes = list(map(int, input().split()))
INF = float("inf")
best = [0] + [INF] * amount
for s in range(1, amount + 1):
    for v in notes:
        if v <= s and best[s - v] + 1 < best[s]:
            best[s] = best[s - v] + 1
print(best[amount] if best[amount] < INF else -1)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), amount = sc.nextInt();
        int[] notes = new int[n];
        for (int i = 0; i < n; i++) notes[i] = sc.nextInt();
        int inf = Integer.MAX_VALUE / 2;
        int[] best = new int[amount + 1];
        Arrays.fill(best, inf);
        best[0] = 0;
        for (int s = 1; s <= amount; s++) {
            for (int v : notes) {
                if (v <= s) best[s] = Math.min(best[s], best[s - v] + 1);
            }
        }
        System.out.println(best[amount] >= inf ? -1 : best[amount]);
    }
}`,
    },
  },

  // ── Reported from April to September 2026 ──────────────────
  {
    slug: 'painted-line',
    title: 'The painted line',
    slot: 'q1',
    difficulty: 'easy',
    topic: 'Array traversal',
    reported: APRIL_2026,
    statement: 'A fair has a fast ride with one safety rule. The operator has painted a red line on the wall at a height of H cm. A child stands against the wall. If the top of the head is below the line, the child goes home sad. Otherwise the child gets a seat.\n\nN children are in the queue. Some are with their parents and some have already paid, but the wall does not care about that. There are enough rides for everyone who is allowed.\n\nHow many seats will be used?',
    plain: 'Count how many of the N heights are greater than or equal to H.',
    input: 'Line 1: N H, the number of children and the height of the line.\nLine 2: N integers, the heights in cm.',
    output: 'The number of children who get a seat.',
    constraints: '1 ≤ N ≤ 100000, 1 ≤ H ≤ 300',
    explain: 'The children who are 120, 135 and 140 cm tall can ride. The one who is exactly 120 cm touches the line, so that child is allowed.',
    tests: [
      { input: '5 120\n110 120 135 99 140', output: '3' },
      { input: '3 150\n120 130 149', output: '0' },
      { input: '1 100\n100', output: '1' },
      { input: '6 90\n90 90 89 91 10 200', output: '4' },
    ],
    note: 'The whole question is one sign: “below the line goes home” means equal is allowed, so use ≥ and not >.',
    approach: ['Start a counter at 0.', 'Read each height and add 1 when it is at least H.', 'Print the counter, even when it is 0.'],
    complexity: 'O(N)',
    solution: {
      python: `n, line = map(int, input().split())
heights = map(int, input().split())
print(sum(1 for h in heights if h >= line))`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int line = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (sc.nextInt() >= line) count++;
        }
        System.out.println(count);
    }
}`,
    },
  },
  {
    slug: 'shared-ranks',
    title: 'The sports day board',
    slot: 'q1',
    difficulty: 'medium',
    topic: 'Sorting and a map',
    reported: JULY_2026,
    statement: 'A school runs one race with N children. The timekeeper writes down each finishing time in the order of the roll numbers. Now the board outside the office must show a position next to each roll number.\n\nThe fastest child is first. The head teacher has two wishes. Children with the same time must share the same position. And no position may be left empty: if three children share position 1, the next child is number 2, not number 4.\n\nWrite the positions in the order of the roll numbers.',
    plain: 'Replace each number with its rank among the different values. The smallest value has rank 1, equal values share a rank, and ranks have no gaps.',
    input: 'Line 1: N, the number of children.\nLine 2: N integers, the times in seconds, by roll number.',
    output: 'N positions separated by spaces, in the same order.',
    constraints: '1 ≤ N ≤ 100000, 1 ≤ time ≤ 10⁹',
    explain: 'The different times are 12, 15 and 20, so they get positions 1, 2 and 3. Both children with 12 seconds are first.',
    tests: [
      { input: '5\n15 12 20 12 15', output: '2 1 3 1 2' },
      { input: '4\n40 30 20 10', output: '4 3 2 1' },
      { input: '1\n9', output: '1' },
      { input: '3\n7 7 7', output: '1 1 1' },
      { input: '6\n100 5 100 6 5 1000000000', output: '3 1 3 2 1 4' },
    ],
    note: 'Do not use the place in the sorted list as the rank. That leaves gaps after equal times.',
    approach: ['Take the different times and sort them.', 'Give 1 to the smallest, 2 to the next, and keep these in a map.', 'Go through the original list and print the position of each time.'],
    complexity: 'O(N log N)',
    solution: {
      python: `n = int(input())
times = list(map(int, input().split()))
position = {t: i + 1 for i, t in enumerate(sorted(set(times)))}
print(*[position[t] for t in times])`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] times = new int[n];
        TreeMap<Integer, Integer> position = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            times[i] = sc.nextInt();
            position.put(times[i], 0);
        }
        int next = 1;
        for (Map.Entry<Integer, Integer> e : position.entrySet()) e.setValue(next++);
        StringBuilder out = new StringBuilder();
        for (int t : times) out.append(position.get(t)).append(' ');
        System.out.println(out.toString().trim());
    }
}`,
    },
  },
  {
    slug: 'two-villages',
    title: 'Two villages and a bridge',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Simulation',
    reported: APRIL_2026,
    statement: 'A new bridge joins the villages of Aru and Bela. Every year, on the same morning, people cross it to start a new life on the other side. P percent of the people living in Aru walk to Bela, and at the same moment Q percent of the people living in Bela walk to Aru.\n\nThe two groups pass each other in the middle of the bridge. Someone who has just arrived does not turn around and leave again that year. A percentage may not give a whole number. Nobody can send a part of a person, so any part is ignored.\n\nNobody is born, dies or moves anywhere else. The minister will visit after this has happened 4 times. How many people will live in each village?',
    plain: 'Repeat 4 times: moveA = A × P ÷ 100 and moveB = B × Q ÷ 100, both rounded down and both worked out from the old values. Then A = A − moveA + moveB and B = B − moveB + moveA. Print A and B.',
    input: 'One line: A B P Q, the people in Aru, the people in Bela and the two percentages.',
    output: 'The people in Aru and the people in Bela, separated by a space.',
    constraints: '0 ≤ A, B ≤ 10⁹, 0 ≤ P, Q ≤ 100',
    explain: 'In the first year 100 people leave Aru and 100 leave Bela, so nothing changes. The same happens every year.',
    tests: [
      { input: '1000 500 10 20', output: '1000 500' },
      { input: '1000 0 10 0', output: '657 343' },
      { input: '5 3 50 50', output: '4 4' },
      { input: '0 0 30 40', output: '0 0' },
      { input: '1000000000 999999999 37 61', output: '1244897920 755102079' },
      { input: '7 9 100 100', output: '7 9' },
    ],
    note: 'If you change A first and then use the new A for Bela, you get a wrong answer. Work out both groups before you change anything. Use long in Java and C++.',
    approach: ['Work out both moving groups from the numbers at the start of the year.', 'Round each one down with whole-number division.', 'Update both villages together, and repeat 4 times.'],
    complexity: 'O(1)',
    solution: {
      python: `a, b, p, q = map(int, input().split())
for _ in range(4):
    from_a = a * p // 100
    from_b = b * q // 100
    a += from_b - from_a
    b += from_a - from_b
print(a, b)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong(), b = sc.nextLong();
        long p = sc.nextLong(), q = sc.nextLong();
        for (int year = 0; year < 4; year++) {
            long fromA = a * p / 100;
            long fromB = b * q / 100;
            a += fromB - fromA;
            b += fromA - fromB;
        }
        System.out.println(a + " " + b);
    }
}`,
    },
  },
  {
    slug: 'wrong-order-pairs',
    title: 'The school photo',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Merge sort (counting inversions)',
    reported: AUGUST_2026,
    statement: 'A photographer wants the children of a class in one line, shortest on the left. They have lined up in any order they like, so the photographer starts to complain.\n\nThe photographer looks at every possible pair of children, not only the ones standing next to each other. If the child further to the left is taller than the child further to the right, that is one complaint. Two children of the same height are fine.\n\nThe photographer never moves anyone. How many complaints will there be?',
    plain: 'Count the inversions: pairs of positions i < j where height[i] > height[j].',
    input: 'Line 1: N, the number of children.\nLine 2: N integers, the heights from left to right.',
    output: 'The number of complaints.',
    constraints: '1 ≤ N ≤ 100000, 1 ≤ height ≤ 10⁹',
    explain: 'The pairs are (140, 120), (140, 130) and (150, 130). That makes 3 complaints.',
    tests: [
      { input: '4\n140 120 150 130', output: '3' },
      { input: '3\n100 110 120', output: '0' },
      { input: '5\n5 4 3 2 1', output: '10' },
      { input: '4\n7 7 7 7', output: '0' },
      { input: '8\n3 1 4 1 5 9 2 6', output: '8' },
    ],
    note: 'Two loops are correct but too slow for 100000 children. The answer can also be about 5 × 10⁹, which does not fit in an int.',
    approach: ['Sort with merge sort, and count while you merge.', 'When a value from the right half goes first, it is smaller than everything still waiting in the left half. Add that many.', 'Equal values take the left one first, so they add nothing.'],
    complexity: 'O(N log N)',
    solution: {
      python: `def sort_count(a):
    if len(a) < 2:
        return a, 0
    mid = len(a) // 2
    left, x = sort_count(a[:mid])
    right, y = sort_count(a[mid:])
    merged, total, i, j = [], x + y, 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
            total += len(left) - i
    return merged + left[i:] + right[j:], total

n = int(input())
print(sort_count(list(map(int, input().split())))[1])`,
      java: `import java.util.*;

public class Main {
    static long sortCount(int[] a, int[] temp, int lo, int hi) {
        if (hi - lo < 2) return 0;
        int mid = (lo + hi) / 2;
        long total = sortCount(a, temp, lo, mid) + sortCount(a, temp, mid, hi);
        int i = lo, j = mid;
        for (int k = lo; k < hi; k++) {
            if (j >= hi || (i < mid && a[i] <= a[j])) {
                temp[k] = a[i++];
            } else {
                temp[k] = a[j++];
                total += mid - i;
            }
        }
        System.arraycopy(temp, lo, a, lo, hi - lo);
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(sortCount(a, new int[n], 0, n));
    }
}`,
    },
  },
  {
    slug: 'longest-dark-stretch',
    title: 'The longest dark stretch',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Sorting',
    reported: SEPT_2026,
    statement: 'A village road is straight and very long. Over the years different people have put up lamps, and the electrician has a notebook with the distance of each lamp from the bus stop. The lamps were written down in the year they were built, not in the order you meet them on the road.\n\nPeople are afraid to walk where it is dark. The council has money for one new lamp and wants to put it in the longest stretch between one lamp and the next lamp on the road. What lies before the first lamp and after the last lamp is not their problem.\n\nHow long is that stretch? If there is only one lamp, there is no stretch, so write 0.',
    plain: 'Sort the numbers and print the largest difference between two neighbours. Print 0 if there is only one number.',
    input: 'Line 1: N, the number of lamps.\nLine 2: N integers, the distances in metres from the notebook.',
    output: 'The length of the longest stretch in metres.',
    constraints: '1 ≤ N ≤ 100000, 0 ≤ distance ≤ 10⁹',
    explain: 'On the road the lamps are at 10, 20, 50 and 60 metres. The longest stretch is from 20 to 50.',
    tests: [
      { input: '4\n50 10 60 20', output: '30' },
      { input: '1\n500', output: '0' },
      { input: '3\n8 8 8', output: '0' },
      { input: '5\n1000000000 0 3 7 400000000', output: '600000000' },
      { input: '2\n9 4', output: '5' },
    ],
    note: 'The notebook order is a trap. Comparing numbers that are next to each other in the input gives a wrong answer.',
    approach: ['Sort the distances to get the real order on the road.', 'Compare each lamp with the one before it.', 'Keep the largest difference, starting from 0.'],
    complexity: 'O(N log N)',
    solution: {
      python: `n = int(input())
lamps = sorted(map(int, input().split()))
print(max((b - a for a, b in zip(lamps, lamps[1:])), default=0))`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> lamps = new ArrayList<>();
        for (int i = 0; i < n; i++) lamps.add(sc.nextInt());
        Collections.sort(lamps);
        int longest = 0;
        for (int i = 1; i < n; i++) {
            longest = Math.max(longest, lamps.get(i) - lamps.get(i - 1));
        }
        System.out.println(longest);
    }
}`,
    },
  },
  {
    slug: 'night-charging',
    title: 'The bus that must leave at six',
    slot: 'q2',
    difficulty: 'medium',
    topic: 'Greedy and sorting',
    reported: SEPT_2026,
    statement: 'An electric bus comes back to the depot in the evening and should take in E units of power before it leaves at six in the morning. The night has N hours. In each hour a unit of power has its own price, and the wires can give only a certain number of units in that hour. The driver may take any whole number of units up to that limit, or nothing at all.\n\nIf the bus leaves with less than E units, nobody stops it. The company simply buys the missing units on the road and pays a fine of F rupees for each of them. There is no other punishment.\n\nThe manager does not care whether the bus is full. The manager only wants the smallest total bill. What is it?',
    plain: 'You need E units in total. Hour i sells up to limit[i] units at price[i] each, and any missing unit costs F. Print the lowest total cost.',
    input: 'Line 1: E N F, the units needed, the number of hours and the fine for each missing unit.\nNext N lines: the price of one unit and the most units you can take in that hour.',
    output: 'The smallest total bill in rupees.',
    constraints: '0 ≤ E ≤ 10⁹, 1 ≤ N ≤ 100000, 1 ≤ price, F ≤ 10⁶, 0 ≤ units ≤ 10⁹',
    explain: 'Take 4 units at ₹5 and 5 units at ₹8, which costs ₹60. The last unit costs ₹20 in the third hour but only ₹12 as a fine, so pay the fine. The total is ₹72.',
    tests: [
      { input: '10 3 12\n8 5\n5 4\n20 10', output: '72' },
      { input: '6 2 50\n10 3\n7 2', output: '94' },
      { input: '5 2 3\n4 10\n9 10', output: '15' },
      { input: '0 1 10\n5 5', output: '0' },
      { input: '1000000000 2 1000000\n999999 400000000\n1000000 100', output: '999999600000000' },
      { input: '7 3 9\n9 2\n1 3\n6 1', output: '36' },
    ],
    note: 'Two traps: a unit that costs more than the fine is never worth buying, and the total needs long in Java and C++.',
    approach: ['Sort the hours by price, cheapest first.', 'Take as many units as you can from each hour, but stop when the price reaches the fine or you have enough.', 'Pay the fine for whatever is still missing.'],
    complexity: 'O(N log N)',
    solution: {
      python: `need, n, fine = map(int, input().split())
hours = sorted(tuple(map(int, input().split())) for _ in range(n))
bill = 0
for price, limit in hours:
    if need == 0 or price >= fine:
        break
    units = min(need, limit)
    bill += units * price
    need -= units
print(bill + need * fine)`,
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long need = sc.nextLong();
        int n = sc.nextInt();
        long fine = sc.nextLong();
        long[][] hours = new long[n][2];
        for (int i = 0; i < n; i++) {
            hours[i][0] = sc.nextLong();
            hours[i][1] = sc.nextLong();
        }
        Arrays.sort(hours, (x, y) -> Long.compare(x[0], y[0]));
        long bill = 0;
        for (long[] hour : hours) {
            if (need == 0 || hour[0] >= fine) break;
            long units = Math.min(need, hour[1]);
            bill += units * hour[0];
            need -= units;
        }
        System.out.println(bill + need * fine);
    }
}`,
    },
  },
];

export function getCodingProblem(slug: string) {
  return CODING_PROBLEMS.find((p) => p.slug === slug);
}
