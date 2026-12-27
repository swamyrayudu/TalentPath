import { mc } from './helpers';
import type { NqtChart, NqtTable, RawSubtopic } from './types';

const TABLE_1: NqtTable = {
  caption: 'Laptops sold by branch',
  head: ['Branch', '2022', '2023', '2024'],
  rows: [
    ['Pune', '400', '480', '600'],
    ['Delhi', '500', '450', '540'],
    ['Kochi', '250', '300', '360'],
  ],
};

const TABLE_2: NqtTable = {
  caption: 'Candidates who took and passed a test',
  head: ['City', 'Took 2023', 'Passed 2023', 'Took 2024', 'Passed 2024'],
  rows: [
    ['Pune', '800', '480', '1,000', '650'],
    ['Chennai', '1,200', '780', '1,500', '900'],
    ['Kolkata', '500', '350', '600', '450'],
    ['Jaipur', '900', '450', '800', '520'],
  ],
};

const CHART_1: NqtChart = {
  kind: 'bar',
  caption: 'Company figures (₹ crore)',
  unit: '',
  labels: ['2020', '2021', '2022', '2023', '2024'],
  series: [
    { name: 'Revenue', values: [200, 250, 300, 270, 324] },
    { name: 'Expenses', values: [160, 200, 225, 216, 243] },
  ],
};

const CHART_2: NqtChart = {
  kind: 'line',
  caption: 'Phones sold (in thousands)',
  unit: '',
  labels: ['2020', '2021', '2022', '2023', '2024'],
  series: [
    { name: 'Company A', values: [40, 50, 60, 54, 81] },
    { name: 'Company B', values: [80, 84, 63, 84, 105] },
  ],
};

const CHART_3: NqtChart = {
  kind: 'pie',
  caption: 'Monthly budget by angle (income ₹60,000)',
  unit: '°',
  labels: ['Rent', 'Food', 'Travel', 'Savings', 'Other'],
  series: [{ name: 'Budget', values: [90, 108, 54, 72, 36] }],
};

const CHART_4: NqtChart = {
  kind: 'pie',
  caption: '7,200 employees by department (angles)',
  unit: '°',
  labels: ['HR', 'Sales', 'IT', 'Finance', 'Operations'],
  series: [{ name: 'Employees', values: [40, 120, 90, 50, 60] }],
};

const TABLE_6: NqtTable = {
  caption: 'Share of women in each department',
  head: ['Department', 'Women'],
  rows: [
    ['HR', '60%'],
    ['Sales', '40%'],
    ['IT', '30%'],
    ['Finance', '45%'],
    ['Operations', '25%'],
  ],
};

const TABLE_7: NqtTable = {
  caption: 'Test results',
  head: ['Section', 'Students', 'Average marks'],
  rows: [
    ['A', '40', '65'],
    ['B', '50', '70'],
    ['C', '60', '75'],
  ],
};

const TABLE_8: NqtTable = {
  caption: 'Workers in four shops',
  head: ['Shop', 'Workers', 'Average daily wage (₹)'],
  rows: [
    ['P', '20', '500'],
    ['Q', '30', '600'],
    ['R', '50', '450'],
    ['S', '25', '800'],
  ],
};

const PASSAGE_1 =
  'A college has 600 students, and 45% of them are girls. Two-thirds of the boys and 40% of the girls live in the hostel. The others live at home. A quarter of the hostel boys and half of the hostel girls play a sport.';

const PASSAGE_2 =
  '200 people were asked about three newspapers, A, B and C. 110 of them read A, 90 read B and 70 read C. 40 read both A and B, 30 read both B and C, and 35 read both A and C. These numbers include the 15 people who read all three.';

/** The small topics inside each numerical topic, in learning order. */
export const NUMERICAL_SUBTOPICS: Record<string, RawSubtopic[]> = {
  'number-system': [
    {
      slug: 'primes',
      title: 'Prime numbers',
      formulas: [
        { label: 'Prime', text: 'Exactly two factors: 1 and itself. 1 is not prime, 2 is the only even prime' },
        { label: 'Prime test for n', text: 'Divide by the primes up to √n. If none divides, n is prime' },
        { label: 'Co-prime', text: 'Two numbers whose HCF is 1, such as 8 and 15' },
        { label: 'Primes below 100', text: 'There are 25 primes below 100' },
        { label: 'Square of a prime', text: 'p² has exactly three factors: 1, p and p²' },
      ],
      example: {
        question: 'How many prime numbers are there between 10 and 30?',
        steps: [
          'Leave out the even numbers and multiples of 3 and 5.',
          '11, 13, 17, 19, 23 and 29 are left: 6 primes.',
        ],
        answer: '6',
      },
      questions: [
        mc(
          'What is the sum of the first five prime numbers?',
          ['28', '18', '26', '39'],
          0,
          '2 + 3 + 5 + 7 + 11 = 28. Remember that 1 is not a prime.'
        ),
        mc(
          'Which of these numbers is prime?',
          ['89', '91', '87', '93'],
          0,
          '91 = 7 × 13, 87 = 3 × 29 and 93 = 3 × 31. Only 89 has no factors.'
        ),
        mc(
          'To test whether 211 is prime, what is the largest prime you need to divide by?',
          ['13', '11', '17', '19'],
          0,
          '√211 is a little over 14.5, so primes up to 13 are enough.'
        ),
        mc(
          'The product of two prime numbers is 143. What is their sum?',
          ['24', '22', '26', '30'],
          0,
          '143 = 11 × 13, and 11 + 13 = 24.'
        ),
        mc(
          'Ravi locks his phone with a two-digit prime number. If he types the digits in the opposite order, he gets another prime number, different from the first. How many such numbers could he be using?',
          ['8', '4', '9', '10'],
          0,
          'The pairs are 13 and 31, 17 and 71, 37 and 73, 79 and 97. That makes 8. 11 does not count because it does not change.',
          { level: 'exam' }
        ),
        mc(
          'Three prime numbers add up to exactly 100, and one of them is 36 more than another. What is the largest of the three?',
          ['67', '31', '61', '79'],
          0,
          'Three odd numbers cannot add up to 100, so one of them is 2. The other two add up to 98 and differ by 36: 31 and 67. The largest is 67.',
          { level: 'exam' }
        ),
        mc(
          'For a puzzle, Neha needs a prime number p below 100 such that p + 10 and p + 14 are also prime. How many values of p can she choose from?',
          ['1', '0', '2', '4'],
          0,
          'One of p, p + 10 and p + 14 is always divisible by 3. That works only when p itself is 3, giving 3, 13 and 17. So there is 1 value.',
          { level: 'exam' }
        ),
        mc(
          'A shop numbers its gift boxes from 1 to 50. It puts a pen in every box with a prime number, and a chocolate in every box whose number is exactly one more than a prime. How many boxes have at least one gift?',
          ['29', '15', '28', '30'],
          0,
          'There are 15 primes up to 50, so 15 boxes get a pen and 15 get a chocolate. Box 3 gets both. 15 + 15 − 1 = 29.',
          { level: 'exam' }
        ),
        mc(
          'The ages of three cousins are whole numbers greater than 1, and their product is 1,001. What is the sum of their ages?',
          ['31', '29', '33', '41'],
          0,
          '1,001 = 7 × 11 × 13, and all three are prime. 7 + 11 + 13 = 31.',
          { level: 'exam' }
        ),
        mc(
          'A digital lock opens only with a number from 1 to 100 that has exactly three factors. How many numbers can open it?',
          ['4', '3', '5', '10'],
          0,
          'Only the square of a prime has exactly three factors: 4, 9, 25 and 49. So there are 4.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'divisibility',
      title: 'Divisibility rules',
      formulas: [
        { label: 'Divisible by 2, 4 or 8', text: 'Last 1, 2 or 3 digits are divisible by 2, 4 or 8' },
        { label: 'Divisible by 3 or 9', text: 'The sum of the digits is divisible by 3 or 9' },
        { label: 'Divisible by 11', text: 'Alternating digit sum is 0 or a multiple of 11' },
        { label: 'Divisible by 6, 12 or 72', text: 'Split into co-prime parts: 6 = 2 × 3, 12 = 3 × 4, 72 = 8 × 9' },
        { label: 'Largest multiple below N', text: 'N − (remainder when N is divided by the number)' },
        { label: 'Divisible by several numbers', text: 'The number must be a multiple of their LCM' },
      ],
      example: {
        question: 'Which digit d makes 4d73 divisible by 11?',
        steps: [
          'Alternating sum from the right: 3 − 7 + d − 4 = d − 8.',
          'This must be 0, so d = 8.',
        ],
        answer: '8',
      },
      questions: [
        mc(
          'Which of these numbers is divisible by 8?',
          ['5,432', '5,434', '5,436', '5,438'],
          0,
          'Check the last three digits: 432 ÷ 8 = 54, so 5,432 works.'
        ),
        mc(
          'What is the least number that must be added to 1,234 to make it divisible by 9?',
          ['8', '1', '5', '7'],
          0,
          'The digits add up to 10. The next multiple of 9 is 18, so add 8.'
        ),
        mc(
          'The three-digit number 6d4 is divisible by 3. How many values can d take?',
          ['3', '2', '4', '5'],
          0,
          '6 + 4 + d = 10 + d is divisible by 3 for d = 2, 5 and 8, so 3 values.'
        ),
        mc(
          'What is the largest four-digit number divisible by 88?',
          ['9,944', '9,988', '9,968', '9,900'],
          0,
          '9,999 ÷ 88 leaves 55, so the number is 9,999 − 55 = 9,944.'
        ),
        mc(
          'The six-digit number 4x573y, where x and y are digits, is divisible by 72. What is the value of x + y?',
          ['8', '6', '9', '12'],
          0,
          'For 8, the last three digits 73y must divide by 8, so y = 6. For 9, the digits add up to 25 + x, so x = 2. 2 + 6 = 8.',
          { level: 'exam' }
        ),
        mc(
          'An old bill reads “72 calculators: ₹_679_”. The first and last digits of the five-digit total have faded. If every calculator cost the same whole number of rupees, what was the price of one?',
          ['₹511', '₹501', '₹521', '₹611'],
          0,
          'The total divides by 8 and 9. 79_ must be 792, and the first digit must be 3. 36,792 ÷ 72 = 511.',
          { level: 'exam' }
        ),
        mc(
          'Tickets numbered 100 to 500 are sold at a fair. A ticket wins if its number is divisible by 4 but not by 6. How many tickets win?',
          ['68', '34', '67', '101'],
          0,
          '101 numbers are divisible by 4. Those also divisible by 6 are multiples of 12, and there are 33. 101 − 33 = 68.',
          { level: 'exam' }
        ),
        mc(
          'Bus passes have four-digit numbers of the form 5ab5, where a and b can be any digits. How many such passes have a number divisible by 11?',
          ['10', '9', '11', '20'],
          0,
          'The alternating sum is 5 − b + a − 5 = a − b. It must be 0, so a = b, and there are 10 choices.',
          { level: 'exam' }
        ),
        mc(
          'Priya thinks of a three-digit number. It can be divided exactly by 5, 7 and 9, and its digits add up to 18. What is her number?',
          ['945', '315', '630', '990'],
          0,
          'It is a multiple of 5 × 7 × 9 = 315, so 315, 630 or 945. Only 945 has digits that add up to 18.',
          { level: 'exam' }
        ),
        mc(
          'A company has exactly 1,00,000 leaflets. It wants to use as many as possible so that the bundle can be shared equally among 12, 15 or 18 schools. How many leaflets must it leave out?',
          ['100', '60', '80', '120'],
          0,
          'The LCM of 12, 15 and 18 is 180. 180 × 555 = 99,900, so it leaves out 100.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'unit-digits',
      title: 'Unit digits',
      formulas: [
        { label: 'Cycle of 4', text: '2: 2, 4, 8, 6 · 3: 3, 9, 7, 1 · 7: 7, 9, 3, 1 · 8: 8, 4, 2, 6' },
        { label: 'Cycle of 2', text: '4: 4, 6 · 9: 9, 1' },
        { label: 'Never change', text: '0, 1, 5 and 6' },
        { label: 'Place in the cycle', text: 'Divide the power by 4 and use the remainder. Remainder 0 means the 4th value' },
        { label: 'Factorials', text: '5!, 6!, 7! and all later factorials end in 0' },
      ],
      example: {
        question: 'What is the unit digit of 3⁴⁷?',
        steps: [
          '47 ÷ 4 leaves remainder 3.',
          'The 3rd value in the cycle 3, 9, 7, 1 is 7.',
        ],
        answer: '7',
      },
      questions: [
        mc(
          'What is the unit digit of 2⁵¹?',
          ['8', '2', '4', '6'],
          0,
          '51 ÷ 4 leaves 3, and the 3rd value of 2, 4, 8, 6 is 8.'
        ),
        mc(
          'What is the unit digit of 264¹⁰² + 264¹⁰³?',
          ['0', '4', '6', '8'],
          0,
          '4 to an even power ends in 6 and to an odd power ends in 4. 6 + 4 = 10, so the digit is 0.'
        ),
        mc(
          'What is the unit digit of 1! + 2! + 3! + … + 50! ?',
          ['3', '0', '1', '9'],
          0,
          'From 5! onwards every factorial ends in 0. 1 + 2 + 6 + 24 = 33, so the digit is 3.'
        ),
        mc(
          'What is the unit digit of 7¹²³ × 8⁴⁵?',
          ['4', '2', '6', '8'],
          0,
          '7¹²³ ends in 3 (remainder 3) and 8⁴⁵ ends in 8 (remainder 1). 3 × 8 = 24, so the digit is 4.'
        ),
        mc(
          'Each of the numbers from 1 to 9 is raised to the power 5, and the nine results are added. What is the last digit of the total?',
          ['5', '0', '1', '9'],
          0,
          'A number raised to the power 5 ends in the same digit it started with. So the last digit is that of 1 + 2 + … + 9 = 45, which is 5.',
          { level: 'exam' }
        ),
        mc(
          'Meera’s broken calculator shows only the last digit of any result. She finds 3²⁰²⁵ and 7²⁰²⁵ correctly and adds the two full numbers. What does the calculator show?',
          ['0', '4', '6', '8'],
          0,
          '2,025 ÷ 4 leaves 1, so the numbers end in 3 and 7. 3 + 7 = 10, so it shows 0.',
          { level: 'exam' }
        ),
        mc(
          'All the odd numbers from 1 to 99 are multiplied together. What is the last digit of the product?',
          ['5', '0', '1', '9'],
          0,
          'The product includes 5 and has no even number. An odd multiple of 5 always ends in 5.',
          { level: 'exam' }
        ),
        mc(
          'For how many whole numbers n from 1 to 40 does 2ⁿ end in 6?',
          ['10', '8', '9', '20'],
          0,
          '2ⁿ ends in 6 only when n is a multiple of 4. There are 40 ÷ 4 = 10 of them.',
          { level: 'exam' }
        ),
        mc(
          'What is the unit digit of 347²³ × 4⁵⁶ − 2⁴¹?',
          ['6', '2', '4', '8'],
          0,
          '347²³ ends in 3 and 4⁵⁶ ends in 6, so the product ends in 8. 2⁴¹ ends in 2. 8 − 2 = 6.',
          { level: 'exam' }
        ),
        mc(
          'A number is made by raising 7 to a power, and that power is itself 3⁵. What is the unit digit of the number?',
          ['3', '1', '7', '9'],
          0,
          '3⁵ = 243, and 243 ÷ 4 leaves 3. The 3rd value in 7, 9, 3, 1 is 3.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'remainders',
      title: 'Remainders',
      formulas: [
        { label: 'Remainder of a product', text: 'Replace each number by its remainder, multiply, and divide again' },
        { label: 'One more than n', text: '(n + 1)ᵏ leaves remainder 1 when divided by n' },
        { label: 'One less than n', text: '(n − 1)ᵏ leaves 1 when k is even and n − 1 when k is odd' },
        { label: 'Fermat', text: 'aᵖ⁻¹ leaves 1 when divided by a prime p that does not divide a' },
        { label: 'Division rule', text: 'Number = divisor × quotient + remainder' },
        { label: 'Factorial sums', text: 'Once a factorial contains the divisor, it and all later ones leave 0' },
      ],
      example: {
        question: 'What is the remainder when 5¹⁰¹ is divided by 6?',
        steps: [
          '5 is one less than 6, so treat it as −1.',
          '(−1)¹⁰¹ = −1, and −1 + 6 = 5.',
        ],
        answer: '5',
      },
      questions: [
        mc(
          'What is the remainder when 47 × 53 × 61 is divided by 9?',
          ['4', '2', '5', '7'],
          0,
          'The remainders are 2, 8 and 7. 2 × 8 × 7 = 112, which leaves 4.'
        ),
        mc(
          'What is the remainder when 7⁸⁴ is divided by 8?',
          ['1', '3', '5', '7'],
          0,
          '7 is one less than 8 and the power is even, so the remainder is 1.'
        ),
        mc(
          'A number leaves remainder 29 when divided by 56. What remainder does it leave when divided by 8?',
          ['5', '3', '1', '7'],
          0,
          '56 is a multiple of 8, so only 29 matters. 29 ÷ 8 leaves 5.'
        ),
        mc(
          'What is the remainder when 3⁵⁰ is divided by 7?',
          ['2', '1', '3', '5'],
          0,
          '3⁶ leaves 1. 50 = 6 × 8 + 2, so use 3² = 9, which leaves 2.'
        ),
        mc(
          'A baker has between 60 and 100 buns. Packed 5 to a box, 3 are left over. Packed 7 to a box, 4 are left over. How many buns does he have?',
          ['88', '67', '78', '93'],
          0,
          'Numbers that leave 4 when divided by 7 are 60, 67, 74, 81, 88 and 95. Only 88 leaves 3 when divided by 5.',
          { level: 'exam' }
        ),
        mc(
          'In a long division sum, the divisor is 12 times the quotient and 5 times the remainder. The remainder is 48. What number was being divided?',
          ['4,848', '4,800', '5,088', '2,448'],
          0,
          'Divisor = 5 × 48 = 240. Quotient = 240 ÷ 12 = 20. The number is 240 × 20 + 48 = 4,848.',
          { level: 'exam' }
        ),
        mc(
          'Every number from 1 to 100 has its factorial written down, and all the factorials are added. What is the remainder when the total is divided by 12?',
          ['9', '0', '3', '6'],
          0,
          'From 4! = 24 onwards, every factorial is divisible by 12. Only 1 + 2 + 6 = 9 matters.',
          { level: 'exam' }
        ),
        mc(
          'A number leaves remainder 19 when divided by 36. The number is doubled and then divided by 12. What is the new remainder?',
          ['2', '7', '1', '10'],
          0,
          'Twice 36 is a multiple of 12, so only 2 × 19 = 38 matters. 38 ÷ 12 leaves 2.',
          { level: 'exam' }
        ),
        mc(
          'A machine is started at 10 am and runs for exactly 3⁵⁰ hours without stopping. At what time of day does it stop?',
          ['7 pm', '1 pm', '10 am', '5 am'],
          0,
          'Powers of 3 divided by 24 leave 3, 9, 3, 9, … An even power leaves 9. Nine hours after 10 am is 7 pm.',
          { level: 'exam' }
        ),
        mc(
          'Today is Monday. What day of the week will it be after 2⁶⁰ days?',
          ['Tuesday', 'Monday', 'Wednesday', 'Thursday'],
          0,
          '2³ = 8 leaves 1 when divided by 7, so 2⁶⁰ = (2³)²⁰ also leaves 1. One day after Monday is Tuesday.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'factors',
      title: 'Counting factors',
      formulas: [
        { label: 'Number of factors', text: 'N = aˣ·bʸ·cᶻ (a, b, c prime) has (x+1)(y+1)(z+1) factors' },
        { label: 'Odd factors', text: 'Leave out the power of 2 and count the rest' },
        { label: 'Sum of factors', text: 'Multiply (1 + a + a² + … + aˣ) for each prime' },
        { label: 'Perfect squares', text: 'Every prime has an even power, so the number of factors is odd' },
      ],
      example: {
        question: 'How many factors does 360 have?',
        steps: [
          '360 = 2³ × 3² × 5¹.',
          '(3 + 1)(2 + 1)(1 + 1) = 24.',
        ],
        answer: '24',
      },
      questions: [
        mc(
          'How many factors does 144 have?',
          ['15', '12', '14', '18'],
          0,
          '144 = 2⁴ × 3², so (4 + 1)(2 + 1) = 15.'
        ),
        mc(
          'How many odd factors does 240 have?',
          ['4', '5', '8', '16'],
          0,
          '240 = 2⁴ × 3 × 5. Without the 2s: (1 + 1)(1 + 1) = 4.'
        ),
        mc(
          'What is the sum of all the factors of 28?',
          ['56', '28', '48', '54'],
          0,
          '1 + 2 + 4 + 7 + 14 + 28 = 56.'
        ),
        mc(
          'What is the smallest number that 72 must be multiplied by to make a perfect square?',
          ['2', '3', '6', '8'],
          0,
          '72 = 2³ × 3². The power of 2 is odd, so one more 2 is needed.'
        ),
        mc(
          'How many factors of 1,080 are themselves divisible by 6?',
          ['18', '14', '16', '32'],
          0,
          '1,080 = 2³ × 3³ × 5. A multiple of 6 needs at least one 2 and one 3, so 3 × 3 × 2 = 18.',
          { level: 'exam' }
        ),
        mc(
          'A corridor has 100 closed lockers. Student 1 changes every locker, student 2 every 2nd locker, student 3 every 3rd, and so on up to student 100. “Change” means open a closed locker or close an open one. How many lockers are open at the end?',
          ['10', '9', '25', '50'],
          0,
          'A locker changes once for each factor of its number. It ends open if the number of factors is odd, which happens only for perfect squares. There are 10 squares up to 100.',
          { level: 'exam' }
        ),
        mc(
          '120 chairs must be placed in equal rows, with at least 2 rows and at least 2 chairs in each row. Two rows of 60 and sixty rows of 2 count as different plans. How many plans are possible?',
          ['14', '7', '15', '16'],
          0,
          '120 = 2³ × 3 × 5 has 4 × 2 × 2 = 16 factors. Leaving out 1 row and 120 rows gives 14.',
          { level: 'exam' }
        ),
        mc(
          'What is the smallest whole number that has exactly 12 factors?',
          ['60', '48', '72', '96'],
          0,
          '60 = 2² × 3 × 5 has 3 × 2 × 2 = 12 factors, and no smaller number has 12.',
          { level: 'exam' }
        ),
        mc(
          'How many factors of 3,600 are perfect squares?',
          ['12', '9', '8', '15'],
          0,
          '3,600 = 2⁴ × 3² × 5². Use only even powers: 3 choices for 2, 2 for 3 and 2 for 5. 3 × 2 × 2 = 12.',
          { level: 'exam' }
        ),
        mc(
          'Kiran’s roll number has exactly three factors, and the three factors add up to 57. What is the roll number?',
          ['49', '25', '36', '56'],
          0,
          'Such a number is the square of a prime p, and 1 + p + p² = 57. That gives p = 7, so the number is 49.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'factorial-zeros',
      title: 'Zeros in a factorial',
      formulas: [
        { label: 'Trailing zeros in n!', text: '⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …' },
        { label: 'Power of a prime p in n!', text: '⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + …' },
        { label: 'Why 5?', text: 'A zero needs 2 × 5, and there are always fewer 5s than 2s' },
      ],
      example: {
        question: 'How many zeros are there at the end of 60! ?',
        steps: [
          '60 ÷ 5 = 12 and 60 ÷ 25 = 2 (drop the decimals).',
          '12 + 2 = 14.',
        ],
        answer: '14',
      },
      questions: [
        mc(
          'How many zeros are there at the end of 100! ?',
          ['24', '20', '21', '25'],
          0,
          '100 ÷ 5 = 20 and 100 ÷ 25 = 4, so 24 zeros.'
        ),
        mc(
          'What is the highest power of 3 that divides 30! ?',
          ['14', '10', '13', '15'],
          0,
          '10 + 3 + 1 = 14.'
        ),
        mc(
          'What is the highest power of 7 that divides 100! ?',
          ['16', '14', '15', '18'],
          0,
          '100 ÷ 7 gives 14 and 100 ÷ 49 gives 2 (drop the decimals). 14 + 2 = 16.'
        ),
        mc(
          'What is the smallest n for which n! ends in exactly 6 zeros?',
          ['25', '24', '30', '26'],
          0,
          '24! has 4 zeros. 25 brings in two 5s at once, so 25! has 6.'
        ),
        mc(
          'A programmer prints the value of 200! in full. Before the first non-zero digit from the right, how many zeros will appear?',
          ['49', '40', '48', '50'],
          0,
          '200 ÷ 5 = 40, 200 ÷ 25 = 8 and 200 ÷ 125 gives 1. 40 + 8 + 1 = 49.',
          { level: 'exam' }
        ),
        mc(
          'The multiples of 5 from 5 to 100 are multiplied together: 5 × 10 × 15 × … × 100. How many zeros does the product end with?',
          ['18', '24', '20', '21'],
          0,
          'The product is 5²⁰ × 20!. This time the 2s run out first. 20! has 10 + 5 + 2 + 1 = 18 twos, so there are 18 zeros.',
          { level: 'exam' }
        ),
        mc(
          'What is the largest power of 12 that divides 50! exactly?',
          ['22', '23', '47', '25'],
          0,
          '12 = 2² × 3. 50! has 47 twos, enough for 23. It has 16 + 5 + 1 = 22 threes. The smaller number decides: 22.',
          { level: 'exam' }
        ),
        mc(
          'For how many different values of n does n! end in exactly 8 zeros?',
          ['5', '1', '4', '10'],
          0,
          '35! has 7 + 1 = 8 zeros, and the number does not change until 40!. So n can be 35, 36, 37, 38 or 39: 5 values.',
          { level: 'exam' }
        ),
        mc(
          'When n! is written out, it ends in exactly 13 zeros. What is the largest value n can have?',
          ['59', '55', '54', '60'],
          0,
          '55! has 11 + 2 = 13 zeros. The next zero comes at 60!, so n can go up to 59.',
          { level: 'exam' }
        ),
        mc(
          'Four students each claim to have found a factorial that ends in the number of zeros they name. Whose claim is impossible?',
          ['5 zeros', '4 zeros', '6 zeros', '7 zeros'],
          0,
          '24! ends in 4 zeros, but 25! brings in two 5s at once and ends in 6. No factorial ends in 5 zeros.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'number-bases',
      title: 'Number bases',
      formulas: [
        { label: 'To decimal', text: '(abc) in base x = a·x² + b·x + c' },
        { label: 'From decimal', text: 'Divide again and again by the base, then read the remainders upwards' },
        { label: 'Base 16', text: 'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15' },
        { label: 'Digits allowed', text: 'Base x uses only the digits 0 to x − 1' },
      ],
      example: {
        question: 'What is (1011) in base 2 as a decimal number?',
        steps: [
          'Place values are 8, 4, 2 and 1.',
          '8 + 0 + 2 + 1 = 11.',
        ],
        answer: '11',
      },
      questions: [
        mc(
          'What is 45 in binary?',
          ['101101', '101011', '110101', '101110'],
          0,
          '45 = 32 + 8 + 4 + 1, which is 101101.'
        ),
        mc(
          'What is (2A) in base 16 as a decimal number?',
          ['42', '26', '32', '210'],
          0,
          '2 × 16 + 10 = 42.'
        ),
        mc(
          'What is (345) in base 7 as a decimal number?',
          ['180', '173', '187', '245'],
          0,
          '3 × 49 + 4 × 7 + 5 = 147 + 28 + 5 = 180.'
        ),
        mc(
          'What is 100 written in base 8?',
          ['144', '124', '154', '141'],
          0,
          '100 = 1 × 64 + 4 × 8 + 4, which is 144.'
        ),
        mc(
          'On an island, people count in a different base. They write our number 25 as 31. How would they write our number 40?',
          ['50', '46', '48', '52'],
          0,
          '3 × base + 1 = 25, so the base is 8. 40 = 5 × 8 + 0, which is written 50.',
          { level: 'exam' }
        ),
        mc(
          'A machine adds the binary numbers 1101 and 111 and shows the total in binary. What does it show?',
          ['10100', '1212', '10010', '11100'],
          0,
          '1101 is 13 and 111 is 7. The total is 20 = 16 + 4, which is 10100.',
          { level: 'exam' }
        ),
        mc(
          'In some base x, the number written as 123 equals 38 in our decimal system. What is x?',
          ['5', '4', '6', '7'],
          0,
          'x² + 2x + 3 = 38, so x² + 2x = 35. x = 5 fits, because 25 + 10 = 35.',
          { level: 'exam' }
        ),
        mc(
          'An old computer writes file sizes in base 16. A file is listed as 3F8 bytes. What is its size in decimal?',
          ['1,016 bytes', '968 bytes', '1,008 bytes', '1,240 bytes'],
          0,
          '3 × 256 + 15 × 16 + 8 = 768 + 240 + 8 = 1,016.',
          { level: 'exam' }
        ),
        mc(
          'How many digits are needed to write the decimal number 1,000 in binary?',
          ['10', '9', '11', '8'],
          0,
          '2⁹ = 512 and 2¹⁰ = 1,024. 1,000 lies between them, so it needs 10 digits.',
          { level: 'exam' }
        ),
        mc(
          'In a certain base x, doubling the number written as 25 gives the number written as 52. What is x?',
          ['8', '7', '9', '10'],
          0,
          '2 × (2x + 5) = 5x + 2, so 4x + 10 = 5x + 2 and x = 8.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'digit-puzzles',
      title: 'Two-digit number puzzles',
      formulas: [
        { label: 'Write it as', text: '10a + b, where a and b are the digits' },
        { label: 'Number − reverse', text: '9 × (a − b)' },
        { label: 'Number + reverse', text: '11 × (a + b)' },
      ],
      example: {
        question: 'The digits of a two-digit number add up to 9. Reversing them increases it by 27. What is the number?',
        steps: [
          '9 × (b − a) = 27, so b − a = 3.',
          'With a + b = 9, the digits are 3 and 6, so the number is 36.',
        ],
        answer: '36',
      },
      questions: [
        mc(
          'The digits of a two-digit number add up to 12. Reversing them reduces it by 36. What is the number?',
          ['84', '93', '75', '48'],
          0,
          '9 × (a − b) = 36, so a − b = 4. With a + b = 12, the number is 84.'
        ),
        mc(
          'A two-digit number and its reverse differ by 45. What is the difference between its digits?',
          ['5', '4', '6', '9'],
          0,
          '9 × difference = 45, so the difference is 5.'
        ),
        mc(
          'How many two-digit numbers increase by 18 when their digits are reversed?',
          ['7', '6', '8', '9'],
          0,
          'b − a = 2. The first digit can be 1 to 7, so there are 7 numbers.'
        ),
        mc(
          'A two-digit number is 4 times the sum of its digits. Adding 18 to it reverses the digits. What is the number?',
          ['24', '36', '48', '12'],
          0,
          '4 × (2 + 4) = 24, and 24 + 18 = 42.'
        ),
        mc(
          'In a three-digit number, the digits add up to 17. The hundreds digit is 2 more than the units digit, and the tens digit is 1 more than the sum of the other two. What is the number?',
          ['593', '395', '674', '863'],
          0,
          'The tens digit is 9 and the other two add up to 8. With a difference of 2, they are 5 and 3. The number is 593.',
          { level: 'exam' }
        ),
        mc(
          'A cashier typed a two-digit price with its digits swapped and charged ₹36 too much. The digits of the price add up to 10. What was the correct price?',
          ['₹37', '₹73', '₹46', '₹28'],
          0,
          '9 × (difference of digits) = 36, so the digits differ by 4. They add up to 10, so they are 3 and 7. The correct price was 37.',
          { level: 'exam' }
        ),
        mc(
          'A father’s age and his son’s age use the same two digits in opposite order. The father is 27 years older, and their ages add up to 99. How old is the father?',
          ['63', '72', '54', '81'],
          0,
          'The digits add up to 99 ÷ 11 = 9 and differ by 27 ÷ 9 = 3. They are 6 and 3, so the father is 63.',
          { level: 'exam' }
        ),
        mc(
          'Driving at a steady speed, Asha passes a milestone with a two-digit number. An hour later she passes one with the same two digits reversed. After another hour the milestone shows the first two digits again, in the original order, with a 0 between them. What is her speed in km/h?',
          ['45 km/h', '36 km/h', '54 km/h', '60 km/h'],
          0,
          'The milestones are 16, 61 and 106. 61 − 16 = 45 and 106 − 61 = 45, so the speed is 45.',
          { level: 'exam' }
        ),
        mc(
          'How many two-digit numbers are exactly 7 times the sum of their digits?',
          ['4', '3', '5', '7'],
          0,
          '10a + b = 7a + 7b gives a = 2b. The numbers are 21, 42, 63 and 84, so there are 4.',
          { level: 'exam' }
        ),
        mc(
          'A two-digit number divided by the sum of its digits gives quotient 4 and remainder 3. Divided by the product of its digits, it gives quotient 3 and remainder 5. What is the number?',
          ['23', '35', '47', '59'],
          0,
          'Try 23: 23 = 4 × 5 + 3 and 23 = 3 × 6 + 5. Both conditions fit.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'hcf-lcm': [
    {
      slug: 'finding',
      title: 'Finding HCF and LCM',
      formulas: [
        { label: 'HCF', text: 'Lowest power of each common prime' },
        { label: 'LCM', text: 'Highest power of every prime' },
        { label: 'Quick HCF', text: 'HCF of two numbers also divides their difference' },
        { label: 'Division method', text: 'Divide the bigger by the smaller, then divide by each remainder until nothing is left' },
        { label: 'Quick check', text: 'The LCM is always a multiple of the HCF' },
      ],
      example: {
        question: 'What is the HCF of 24 and 36?',
        steps: [
          '24 = 2³ × 3 and 36 = 2² × 3².',
          'Lowest powers: 2² × 3 = 12.',
        ],
        answer: '12',
      },
      questions: [
        mc(
          'What is the HCF of 84 and 126?',
          ['42', '14', '21', '28'],
          0,
          'The difference is 42, and 42 divides both numbers.'
        ),
        mc(
          'What is the LCM of 15, 20 and 24?',
          ['120', '60', '240', '180'],
          0,
          '15 = 3 × 5, 20 = 2² × 5, 24 = 2³ × 3. LCM = 2³ × 3 × 5 = 120.'
        ),
        mc(
          'What is the HCF of 2³ × 3² × 5 and 2² × 3³ × 7?',
          ['36', '72', '12', '216'],
          0,
          'Take the lowest powers of the common primes: 2² × 3² = 36.'
        ),
        mc(
          'What is the LCM of 12, 18 and 30?',
          ['180', '90', '360', '120'],
          0,
          'Highest powers: 2² × 3² × 5 = 180.'
        ),
        mc(
          'Three numbers are in the ratio 1 : 2 : 3 and their HCF is 12. What is the sum of the three numbers?',
          ['72', '36', '48', '144'],
          0,
          'The numbers are 12, 24 and 36. 12 + 24 + 36 = 72.',
          { level: 'exam' }
        ),
        mc(
          'Sana picks a number. The HCF of her number and 18 is 6, and their LCM is 90. What is her number?',
          ['30', '24', '45', '60'],
          0,
          'Number × 18 = 6 × 90 = 540, so the number is 540 ÷ 18 = 30.',
          { level: 'exam' }
        ),
        mc(
          'While finding the HCF of two numbers by repeated division, the quotients are 1, 11 and 2 in that order, and the last divisor is 17. What is the larger number?',
          ['425', '391', '408', '442'],
          0,
          'Work backwards. 17 × 2 = 34. 34 × 11 + 17 = 391. 391 × 1 + 34 = 425.',
          { level: 'exam' }
        ),
        mc(
          'Houses on a road are numbered 200 to 600. Letters go to every house whose number is divisible by 4, 5 and 6. How many houses get a letter?',
          ['7', '6', '8', '10'],
          0,
          'The LCM of 4, 5 and 6 is 60. The multiples are 240, 300, …, 600, which is 7 houses.',
          { level: 'exam' }
        ),
        mc(
          'The HCF of two numbers is 8. Which of these can never be their LCM?',
          ['60', '24', '48', '56'],
          0,
          'The LCM is always a multiple of the HCF. 60 is not a multiple of 8.',
          { level: 'exam' }
        ),
        mc(
          'A teacher wants the smallest number of toffees that can be shared equally among any group of 1, 2, 3, … up to 10 children. How many toffees does she need?',
          ['2,520', '1,260', '5,040', '3,600'],
          0,
          'The LCM of 1 to 10 is 2³ × 3² × 5 × 7 = 2,520.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'product-rule',
      title: 'The product rule',
      formulas: [
        { label: 'Two numbers', text: 'HCF × LCM = product of the two numbers' },
        { label: 'Numbers in ratio a : b', text: 'The numbers are aH and bH, and the LCM is abH (H is the HCF, ratio in lowest terms)' },
      ],
      example: {
        question: 'Two numbers are in the ratio 3 : 4 and their HCF is 5. What is their LCM?',
        steps: [
          'The numbers are 15 and 20.',
          'LCM = 3 × 4 × 5 = 60.',
        ],
        answer: '60',
      },
      questions: [
        mc(
          'The product of two numbers is 2,160 and their HCF is 12. What is their LCM?',
          ['180', '120', '160', '240'],
          0,
          'LCM = 2,160 ÷ 12 = 180.'
        ),
        mc(
          'Two numbers are in the ratio 2 : 3 and their LCM is 48. What is their sum?',
          ['40', '24', '28', '48'],
          0,
          '6H = 48, so H = 8. The numbers are 16 and 24, and their sum is 40.'
        ),
        mc(
          'The product of two numbers is 4,107 and their HCF is 37. What is the larger number?',
          ['111', '74', '107', '185'],
          0,
          '4,107 = 37 × 37 × 3, so the numbers are 37 and 111.'
        ),
        mc(
          'The LCM of two numbers is 14 times their HCF, and the LCM and HCF add up to 600. One number is 280. What is the other?',
          ['80', '40', '60', '100'],
          0,
          'HCF = 600 ÷ 15 = 40 and LCM = 560. Other number = 40 × 560 ÷ 280 = 80.'
        ),
        mc(
          'Two numbers add up to 528 and their HCF is 33. How many such pairs of numbers are possible?',
          ['4', '3', '6', '8'],
          0,
          'The numbers are 33a and 33b with a + b = 16 and no common factor: (1, 15), (3, 13), (5, 11) and (7, 9). That is 4 pairs.',
          { level: 'exam' }
        ),
        mc(
          'Two numbers add up to 100. Their HCF is 5 and their LCM is 495. What is the difference between them?',
          ['10', '5', '20', '30'],
          0,
          'Their product is 5 × 495 = 2,475. 45 × 55 = 2,475 and 45 + 55 = 100. The difference is 10.',
          { level: 'exam' }
        ),
        mc(
          'Three numbers are in the ratio 3 : 4 : 5 and their LCM is 2,400. What is their HCF?',
          ['40', '60', '80', '120'],
          0,
          'The LCM is 60 times the HCF. 2,400 ÷ 60 = 40.',
          { level: 'exam' }
        ),
        mc(
          'The difference between two numbers is 14, which is also their HCF. Their LCM is 280. What is the larger number?',
          ['70', '56', '84', '140'],
          0,
          'The numbers are 14a and 14(a + 1), so a(a + 1) = 280 ÷ 14 = 20. a = 4, and the larger number is 14 × 5 = 70.',
          { level: 'exam' }
        ),
        mc(
          'Two numbers, both with two digits, have HCF 16 and LCM 480. What is their sum?',
          ['176', '208', '128', '192'],
          0,
          'The numbers are 16a and 16b with ab = 30. Only 5 and 6 keep both numbers below 100: 80 + 96 = 176.',
          { level: 'exam' }
        ),
        mc(
          'Rahul says, “HCF × LCM is always equal to the product of the numbers.” He tests it on the three numbers 4, 6 and 8. By how much do the two results differ?',
          ['144', '0', '48', '192'],
          0,
          'The rule works only for two numbers. The product is 192. HCF × LCM = 2 × 24 = 48. 192 − 48 = 144.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'same-remainder',
      title: 'Remainder questions',
      formulas: [
        { label: 'Smallest number leaving r', text: 'LCM of the divisors + r' },
        { label: 'Remainder always k less than the divisor', text: 'LCM − k' },
        { label: 'Greatest divisor, remainder r', text: 'HCF of (a − r), (b − r), …' },
        { label: 'Greatest divisor, same unknown remainder', text: 'HCF of the differences' },
      ],
      example: {
        question: 'What is the greatest number that leaves the same remainder when it divides 62, 132 and 237?',
        steps: [
          'Differences: 70, 105 and 175.',
          'HCF of 70, 105 and 175 is 35.',
        ],
        answer: '35',
      },
      questions: [
        mc(
          'What is the smallest number above 3 that leaves remainder 3 when divided by 4, 5 and 6?',
          ['63', '33', '57', '123'],
          0,
          'LCM of 4, 5 and 6 is 60, and 60 + 3 = 63.'
        ),
        mc(
          'What is the smallest number that leaves remainders 10, 13 and 18 when divided by 12, 15 and 20?',
          ['58', '62', '118', '48'],
          0,
          'Each remainder is 2 less than its divisor, so LCM − 2 = 60 − 2 = 58.'
        ),
        mc(
          'What is the greatest number that leaves the same remainder when it divides 43, 91 and 183?',
          ['4', '2', '8', '12'],
          0,
          'The differences are 48, 92 and 140, and their HCF is 4.'
        ),
        mc(
          'What is the largest four-digit number divisible by 12, 15 and 18?',
          ['9,900', '9,990', '9,720', '9,960'],
          0,
          'LCM is 180. 9,999 ÷ 180 = 55 and a bit, and 55 × 180 = 9,900.'
        ),
        mc(
          'A farmer counts his eggs in groups of 2, 3, 4, 5 and 6, and one egg is always left over. When he counts in groups of 7, none are left. What is the smallest number of eggs he can have?',
          ['301', '61', '181', '121'],
          0,
          'He has a multiple of 60 plus 1: 61, 121, 181, 241, 301. The first one divisible by 7 is 301.',
          { level: 'exam' }
        ),
        mc(
          'What is the greatest number that divides 1,657 leaving remainder 6 and divides 2,037 leaving remainder 5?',
          ['127', '123', '253', '305'],
          0,
          '1,657 − 6 = 1,651 and 2,037 − 5 = 2,032. 1,651 = 127 × 13 and 2,032 = 127 × 16, so the HCF is 127.',
          { level: 'exam' }
        ),
        mc(
          'What is the largest four-digit number that leaves remainder 3 when divided by 12, 15 and 20?',
          ['9,963', '9,960', '9,957', '9,993'],
          0,
          'The LCM is 60. The largest four-digit multiple is 60 × 166 = 9,960. Add 3 to get 9,963.',
          { level: 'exam' }
        ),
        mc(
          'How many numbers between 10 and 500 leave remainder 4 when divided by 6, by 8 and by 9?',
          ['6', '5', '7', '8'],
          0,
          'The LCM is 72. The numbers are 76, 148, 220, 292, 364 and 436, so there are 6.',
          { level: 'exam' }
        ),
        mc(
          'A box holds more than 100 marbles. Taken out 3 at a time, 1 is left. Taken 4 at a time, 2 are left. Taken 5 at a time, 3 are left. What is the smallest number of marbles in the box?',
          ['118', '122', '178', '158'],
          0,
          'Each remainder is 2 less than the group size, so the number is a multiple of 60 minus 2. 60 − 2 = 58 is too small, so it is 120 − 2 = 118.',
          { level: 'exam' }
        ),
        mc(
          'Rods of 400 cm, 435 cm and 541 cm are cut into equal pieces of the longest possible length. The wasted ends measure 9 cm, 10 cm and 14 cm. How long is each piece?',
          ['17 cm', '19 cm', '23 cm', '34 cm'],
          0,
          'The used lengths are 391, 425 and 527. 391 = 17 × 23, 425 = 17 × 25 and 527 = 17 × 31. The piece is 17 cm.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'word-problems',
      title: 'Bells, tiles and rows',
      formulas: [
        { label: 'Meet again, ring together', text: 'Use the LCM' },
        { label: 'Largest size, fewest pieces', text: 'Use the HCF' },
        { label: 'Number of pieces', text: 'Total ÷ HCF' },
      ],
      example: {
        question: 'Ropes of 16 m, 24 m and 40 m are cut into equal pieces with nothing left over. What is the longest possible piece?',
        steps: [
          'Longest equal piece means HCF.',
          'HCF of 16, 24 and 40 is 8.',
        ],
        answer: '8 m',
      },
      questions: [
        mc(
          'Three lights blink every 20, 30 and 45 seconds. They blink together now. After how many seconds do they next blink together?',
          ['180', '90', '120', '360'],
          0,
          'LCM of 20, 30 and 45 = 180.'
        ),
        mc(
          'Three runners take 48, 64 and 72 seconds for a lap. They start together. After how many seconds are they together at the start again?',
          ['576', '288', '192', '1,152'],
          0,
          '48 = 2⁴ × 3, 64 = 2⁶, 72 = 2³ × 3². LCM = 2⁶ × 3² = 576.'
        ),
        mc(
          'Three cans hold 403, 434 and 465 litres. What is the largest measure that can empty each can exactly?',
          ['31 litres', '13 litres', '15 litres', '62 litres'],
          0,
          'The differences are 31 and 31, and 31 divides all three: 31 × 13, 31 × 14, 31 × 15.'
        ),
        mc(
          '84 boys and 60 girls stand in rows of equal size. Each row has only boys or only girls. What is the fewest number of rows?',
          ['12', '24', '10', '14'],
          0,
          'The largest row is HCF = 12. Rows = 7 + 5 = 12.'
        ),
        mc(
          'Three traffic lights change every 48, 72 and 108 seconds. They all change together at 8:20:00 am. At what time will they next change together?',
          ['8:27:12 am', '8:23:36 am', '8:24:12 am', '8:34:24 am'],
          0,
          'The LCM of 48, 72 and 108 is 432 seconds, which is 7 minutes 12 seconds. The time is 8:27:12 am.',
          { level: 'exam' }
        ),
        mc(
          'The floor of a hall is 15 m 17 cm long and 9 m 2 cm wide. It is to be covered with identical square tiles, with no cutting. What is the least number of tiles needed?',
          ['814', '407', '820', '902'],
          0,
          'The HCF of 1,517 and 902 is 41, so the tile is 41 cm wide. 37 × 22 = 814.',
          { level: 'exam' }
        ),
        mc(
          'A dealer has 45 kg, 60 kg and 75 kg of three kinds of rice. He packs them, without mixing, into bags of equal weight with nothing left over. What is the least number of bags he needs?',
          ['12', '9', '15', '18'],
          0,
          'The largest bag is the HCF, 15 kg. 3 + 4 + 5 = 12.',
          { level: 'exam' }
        ),
        mc(
          'Two toothed wheels turn against each other. The small one has 24 teeth and the large one has 36. A mark on each wheel is lined up at the start. How many full turns must the small wheel make before the marks line up again?',
          ['3', '2', '6', '4'],
          0,
          'The marks meet after 72 teeth, the LCM of 24 and 36. The small wheel makes 72 ÷ 24 = 3 turns.',
          { level: 'exam' }
        ),
        mc(
          'Six bells start ringing together and then ring every 2, 4, 6, 8, 10 and 12 seconds. In 30 minutes, how many times do they ring together, counting the start?',
          ['16', '15', '14', '30'],
          0,
          'The LCM is 120 seconds, or 2 minutes. 30 ÷ 2 = 15 times after the start, plus the start itself: 16.',
          { level: 'exam' }
        ),
        mc(
          'Three friends walk together with steps of 70 cm, 75 cm and 80 cm. What is the shortest distance each must walk so that all three cover it in a whole number of steps?',
          ['84 m', '42 m', '56 m', '168 m'],
          0,
          'The LCM of 70, 75 and 80 is 8,400 cm, which is 84 m.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'fractions',
      title: 'HCF and LCM of fractions',
      formulas: [
        { label: 'HCF of fractions', text: 'HCF of numerators ÷ LCM of denominators' },
        { label: 'LCM of fractions', text: 'LCM of numerators ÷ HCF of denominators' },
        { label: 'Simplify first', text: 'Write each fraction in its lowest terms' },
        { label: 'HCF and LCM of decimals', text: 'Move the decimal point the same number of places in all, find the HCF or LCM, then move it back' },
      ],
      example: {
        question: 'What is the HCF of 2/3 and 4/9?',
        steps: [
          'HCF of 2 and 4 is 2. LCM of 3 and 9 is 9.',
          'HCF = 2/9.',
        ],
        answer: '2/9',
      },
      questions: [
        mc(
          'What is the LCM of 2/3 and 4/9?',
          ['4/3', '2/9', '8/9', '8/27'],
          0,
          'LCM of 2 and 4 is 4. HCF of 3 and 9 is 3. LCM = 4/3.'
        ),
        mc(
          'What is the HCF of 9/10 and 12/25?',
          ['3/50', '3/5', '36/5', '3/25'],
          0,
          'HCF of 9 and 12 is 3. LCM of 10 and 25 is 50. HCF = 3/50.'
        ),
        mc(
          'What is the LCM of 1/2, 3/4 and 5/6?',
          ['15/2', '15/4', '5/4', '1/12'],
          0,
          'LCM of 1, 3 and 5 is 15. HCF of 2, 4 and 6 is 2. LCM = 15/2.'
        ),
        mc(
          'What is the HCF of 0.6 and 1.5?',
          ['0.3', '0.03', '3', '0.1'],
          0,
          'HCF of 6 and 15 is 3. Put the decimal place back: 0.3.'
        ),
        mc(
          'Three jars hold 3/4 litre, 9/8 litre and 15/16 litre of oil. What is the largest cup that can measure all three exactly?',
          ['3/16 litre', '3/4 litre', '3/8 litre', '1/16 litre'],
          0,
          'HCF of 3, 9 and 15 is 3. LCM of 4, 8 and 16 is 16. The cup is 3/16 litre.',
          { level: 'exam' }
        ),
        mc(
          'Three runners take 5/2, 10/3 and 15/4 minutes to complete one lap. They start together. After how many minutes are they together at the start again?',
          ['30', '15', '20', '60'],
          0,
          'LCM of 5, 10 and 15 is 30. HCF of 2, 3 and 4 is 1. They meet after 30 minutes.',
          { level: 'exam' }
        ),
        mc(
          'Ribbons of 1 1/2 m, 2 1/4 m and 3 3/4 m are cut into equal pieces, as long as possible, with nothing wasted. How many pieces are there in all?',
          ['10', '5', '8', '15'],
          0,
          'The lengths are 6/4, 9/4 and 15/4, so each piece is 3/4 m. 2 + 3 + 5 = 10.',
          { level: 'exam' }
        ),
        mc(
          'What is the LCM of 1.2, 0.8 and 2?',
          ['12', '24', '6', '120'],
          0,
          'Write them as 12, 8 and 20 tenths. Their LCM is 120 tenths, which is 12.',
          { level: 'exam' }
        ),
        mc(
          'A student multiplies the HCF of 3/4 and 5/6 by their LCM. What should the result be?',
          ['5/8', '15/2', '1/12', '4/5'],
          0,
          'For two numbers, HCF × LCM is their product. 3/4 × 5/6 = 15/24 = 5/8.',
          { level: 'exam' }
        ),
        mc(
          'Two lamps blink every 3/4 minute and every 5/6 minute. They blink together at noon. How many more times do they blink together by 1 pm?',
          ['8', '4', '9', '6'],
          0,
          'LCM of 3 and 5 is 15, and HCF of 4 and 6 is 2, so they meet every 7.5 minutes. 60 ÷ 7.5 = 8.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'percentages': [
    {
      slug: 'basics',
      title: 'Percentage basics',
      formulas: [
        { label: 'x% of y', text: 'x × y ÷ 100. It equals y% of x' },
        { label: 'What percent is a of b?', text: 'a ÷ b × 100' },
        { label: 'Find the whole', text: 'If p% is n, the whole is n × 100 ÷ p' },
        { label: 'Fractions to know', text: '1/3 = 33.33%, 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%' },
      ],
      example: {
        question: 'What is 35% of 480?',
        steps: [
          '10% is 48, so 30% is 144 and 5% is 24.',
          '144 + 24 = 168.',
        ],
        answer: '168',
      },
      questions: [
        mc(
          '15 is what percent of 60?',
          ['25%', '15%', '20%', '40%'],
          0,
          '15 ÷ 60 = 1/4 = 25%.'
        ),
        mc(
          '30% of a number is 84. What is the number?',
          ['280', '252', '260', '320'],
          0,
          '84 × 100 ÷ 30 = 280.'
        ),
        mc(
          'What is 40% of 25% of 900?',
          ['90', '100', '225', '360'],
          0,
          '25% of 900 is 225, and 40% of 225 is 90.'
        ),
        mc(
          'A earns 25% more than B. By what percent does B earn less than A?',
          ['20%', '25%', '22%', '15%'],
          0,
          'If B earns 100, A earns 125. 25 ÷ 125 = 20%.'
        ),
        mc(
          'In a library, 40% of the books are in English. Of the remaining books, 25% are in Hindi, and the other 1,350 are in Telugu. How many books does the library have?',
          ['3,000', '2,250', '2,700', '3,857'],
          0,
          '60% are not in English, and 75% of those are in Telugu. 0.6 × 0.75 = 0.45. 1,350 ÷ 0.45 = 3,000.',
          { level: 'exam' }
        ),
        mc(
          '20% of a is equal to 35% of b, and a is 90 more than b. What is b?',
          ['120', '90', '150', '210'],
          0,
          'a = 1.75 × b, so 0.75 × b = 90 and b = 120.',
          { level: 'exam' }
        ),
        mc(
          'Anil spends 30% of his salary on rent. He spends 40% of what remains on food and half of what is then left on travel. He saves the last ₹8,400. What is his salary?',
          ['₹40,000', '₹28,000', '₹42,000', '₹36,000'],
          0,
          'He saves 0.7 × 0.6 × 0.5 = 0.21 of his salary. 8,400 ÷ 0.21 = 40,000.',
          { level: 'exam' }
        ),
        mc(
          'Fresh grapes are 68% water and dry grapes are 20% water. How many kilograms of dry grapes can be made from 100 kg of fresh grapes?',
          ['40 kg', '32 kg', '48 kg', '52 kg'],
          0,
          'Only the water changes. The solid part is 32 kg, and it is 80% of the dry grapes. 32 ÷ 0.8 = 40.',
          { level: 'exam' }
        ),
        mc(
          '5% of A’s income plus 4% of B’s income is two-thirds of the total of 6% of A’s income and 8% of B’s income. What is the ratio of A’s income to B’s income?',
          ['4 : 3', '3 : 4', '5 : 4', '3 : 2'],
          0,
          '5A + 4B = 4A + 16B/3, so A = 4B/3. The ratio is 4 : 3.',
          { level: 'exam' }
        ),
        mc(
          'In a village, 55% of the people are men and 80% of the men can read. Overall, 62% of the village can read. What percent of the women can read?',
          ['40%', '18%', '44%', '36%'],
          0,
          'Men who can read are 0.55 × 80 = 44% of the village. That leaves 62 − 44 = 18%. Women are 45% of the village, and 18 ÷ 45 = 40%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'change',
      title: 'Percentage increase and decrease',
      formulas: [
        { label: 'Percentage change', text: '(new − old) ÷ old × 100' },
        { label: 'After an increase of r%', text: 'New = old × (100 + r)/100' },
        { label: 'Value before the change', text: 'Old = new × 100/(100 + r)' },
        { label: 'Percentage error', text: 'error ÷ correct value × 100' },
        { label: 'Percent and percentage points', text: 'From 8% to 10% is a rise of 2 points, but of 25 percent' },
      ],
      example: {
        question: 'A price rises from ₹80 to ₹100. What is the percentage increase?',
        steps: [
          'The rise is 20.',
          '20 ÷ 80 × 100 = 25%. Always divide by the old value.',
        ],
        answer: '25%',
      },
      questions: [
        mc(
          'Sales grow from 450 to 540 units. What is the percentage increase?',
          ['20%', '15%', '18%', '25%'],
          0,
          '90 ÷ 450 × 100 = 20%.'
        ),
        mc(
          'After a 12% rise a salary is ₹28,000. What was it before?',
          ['₹25,000', '₹24,640', '₹25,500', '₹26,000'],
          0,
          '28,000 × 100 ÷ 112 = 25,000.'
        ),
        mc(
          'A student should have multiplied a number by 5 but divided it by 5. What is the percentage error?',
          ['96%', '80%', '90%', '24%'],
          0,
          'With 5, the right answer is 25 and the wrong one is 1. 24 ÷ 25 = 96%.'
        ),
        mc(
          'A earns 40% less than B. By what percent does B earn more than A?',
          ['66.67%', '40%', '60%', '33.33%'],
          0,
          'If B earns 100, A earns 60. 40 ÷ 60 = 66.67%.'
        ),
        mc(
          'A theatre raises its ticket price by 25%, and the crowd falls so much that it wants to go back to the old price. By what percent must it cut the new price?',
          ['20%', '25%', '15%', '30%'],
          0,
          'If the old price is 100, the new one is 125. 25 ÷ 125 = 20%.',
          { level: 'exam' }
        ),
        mc(
          'When the numerator of a fraction is increased by 20% and its denominator is decreased by 20%, the fraction becomes 3/4. What was the original fraction?',
          ['1/2', '3/5', '9/8', '2/3'],
          0,
          'The change multiplies the fraction by 1.2 ÷ 0.8 = 1.5. 3/4 ÷ 3/2 = 1/2.',
          { level: 'exam' }
        ),
        mc(
          'A college had 1,200 students last year and has 1,380 this year. The number of boys rose by 10% and the number of girls by 20%. How many boys were there last year?',
          ['600', '500', '660', '720'],
          0,
          'If all were girls, the rise would be 240. It was 180, which is 60 less. Each boy accounts for 0.1 less, so 60 ÷ 0.1 = 600.',
          { level: 'exam' }
        ),
        mc(
          'While copying marks, a clerk writes 54 as 45. What is the percentage error in the entry?',
          ['16.67%', '20%', '9%', '17.5%'],
          0,
          'The error is 9, compared with the correct value 54. 9 ÷ 54 = 16.67%.',
          { level: 'exam' }
        ),
        mc(
          'A shop cuts the price of a lamp by 10%, and weekly sales rise from 400 to 500 lamps. How does its weekly income from lamps change?',
          ['Up by 12.5%', 'Up by 15%', 'Up by 25%', 'Up by 2.5%'],
          0,
          'Sales rise by 25%. 0.9 × 1.25 = 1.125, so income goes up by 12.5%.',
          { level: 'exam' }
        ),
        mc(
          'A bank raises its yearly interest rate from 8% to 10%. By what percent does the interest earned on the same deposit increase?',
          ['25%', '2%', '20%', '10%'],
          0,
          'Interest on ₹100 goes from ₹8 to ₹10. 2 ÷ 8 = 25%. The 2 is only the difference between the two rates.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'successive',
      title: 'Successive changes',
      formulas: [
        { label: 'a% then b%', text: 'a + b + ab/100 (use a minus sign for a decrease)' },
        { label: 'Three changes', text: 'Combine two, then combine the result with the third' },
        { label: '+x% then −x%', text: 'Always a fall of x²/100 %' },
        { label: 'Multiply the factors', text: 'Turn each change into a factor (20% up = 1.2, 10% down = 0.9) and multiply' },
      ],
      example: {
        question: 'A number is increased by 10% and then by 20%. What is the total increase?',
        steps: [
          '10 + 20 + (10 × 20)/100',
          '= 30 + 2 = 32%.',
        ],
        answer: '32%',
      },
      questions: [
        mc(
          'A price rises by 30% and then falls by 10%. What is the net increase?',
          ['17%', '20%', '23%', '27%'],
          0,
          '30 − 10 − 300/100 = 17%.'
        ),
        mc(
          'A price is cut by 10% twice. What is the total reduction?',
          ['19%', '20%', '18%', '21%'],
          0,
          '−10 − 10 + 100/100 = −19%, so the cut is 19%.'
        ),
        mc(
          'The side of a square is increased by 20%. By what percent does its area increase?',
          ['44%', '20%', '40%', '48%'],
          0,
          '20 + 20 + 400/100 = 44%.'
        ),
        mc(
          'A salary rises by 10% in each of three years. What is the total rise?',
          ['33.1%', '30%', '33%', '30.25%'],
          0,
          'Two rises make 21%. 21 + 10 + 210/100 = 33.1%.'
        ),
        mc(
          'A restaurant adds a 10% service charge to the food price and then 5% tax on the total. A family pays ₹1,386. What was the price of the food?',
          ['₹1,200', '₹1,178', '₹1,205', '₹1,260'],
          0,
          '1.1 × 1.05 = 1.155. 1,386 ÷ 1.155 = 1,200.',
          { level: 'exam' }
        ),
        mc(
          'Just before a sale, a shop quietly raises all its prices by 40%. It then offers “30% off everything”. Compared with the original price, what does a customer pay?',
          ['2% less', '10% less', '12% less', '5% less'],
          0,
          '1.4 × 0.7 = 0.98, so the customer pays only 2% less.',
          { level: 'exam' }
        ),
        mc(
          'A share rises by 20% in January, falls by 25% in February and rises by 10% in March. What is the net change over the three months?',
          ['A fall of 1%', 'A fall of 5%', 'A fall of 3%', 'A fall of 2%'],
          0,
          '1.2 × 0.75 × 1.1 = 0.99, which is a fall of 1%.',
          { level: 'exam' }
        ),
        mc(
          'A company’s sales grew by 56% over two years. In the first year they grew by 20%. By what percent did they grow in the second year?',
          ['30%', '36%', '28%', '24%'],
          0,
          '1.56 ÷ 1.2 = 1.3, so sales grew by 30%.',
          { level: 'exam' }
        ),
        mc(
          'A worker’s weekly hours are cut by 10%, but her weekly pay must still rise by 8%. By what percent must her hourly rate go up?',
          ['20%', '18%', '19%', '2%'],
          0,
          '1.08 ÷ 0.9 = 1.2, so the rate must go up by 20%.',
          { level: 'exam' }
        ),
        mc(
          'The length of a box is increased by 20%, while its breadth and height are each reduced by 10%. By what percent does its volume fall?',
          ['2.8%', '0%', '2%', '3.8%'],
          0,
          '1.2 × 0.9 × 0.9 = 0.972, so it falls by 2.8%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'price-consumption',
      title: 'Price and consumption',
      formulas: [
        { label: 'Price up r%, same spending', text: 'Use r/(100 + r) × 100% less' },
        { label: 'Price down r%, same spending', text: 'Use r/(100 − r) × 100% more' },
        { label: 'Expenditure', text: 'Price × quantity, so use the successive change rule' },
        { label: 'Same money, different quantity', text: 'Saving = r% of the money, and new price = saving ÷ extra quantity' },
      ],
      example: {
        question: 'Fuel becomes 20% costlier. By what percent must a driver cut use to spend the same?',
        steps: [
          '20 ÷ 120 × 100',
          '= 16.67%.',
        ],
        answer: '16.67%',
      },
      questions: [
        mc(
          'The price of oil falls by 20%. How much more can a family buy for the same money?',
          ['25%', '20%', '16%', '30%'],
          0,
          '20 ÷ 80 × 100 = 25%.'
        ),
        mc(
          'The price of milk rises by 50%. By how much must consumption fall to keep spending the same?',
          ['33.33%', '50%', '25%', '40%'],
          0,
          '50 ÷ 150 × 100 = 33.33%.'
        ),
        mc(
          'The price of rice falls by 10%, so ₹900 now buys 5 kg more. What was the original price per kg?',
          ['₹20', '₹18', '₹25', '₹22'],
          0,
          '10% of ₹900 is ₹90, which buys 5 kg at the new price of ₹18. The old price was 18 ÷ 0.9 = ₹20.'
        ),
        mc(
          'The price of an item rises by 25% and a shopper buys 10% less. How does the spending change?',
          ['Up by 12.5%', 'Up by 15%', 'Up by 17.5%', 'Up by 10%'],
          0,
          '25 − 10 − 250/100 = 12.5% more.'
        ),
        mc(
          'After a 20% cut in the price of oranges, a customer gets 12 more oranges for ₹360. What was the original price of one orange?',
          ['₹7.5', '₹6', '₹8', '₹9'],
          0,
          '20% of ₹360 is ₹72, which buys 12 oranges at ₹6. The old price was 6 ÷ 0.8 = 7.5.',
          { level: 'exam' }
        ),
        mc(
          'Petrol becomes 25% costlier. Arun is ready to spend 10% more than before, but no more. By what percent must he reduce the petrol he uses?',
          ['12%', '15%', '20%', '10%'],
          0,
          '1.1 ÷ 1.25 = 0.88, so he must use 12% less.',
          { level: 'exam' }
        ),
        mc(
          'Because the price of wheat has gone up by 10%, a hostel now gets 6 kg less for ₹990. What was the original price per kg?',
          ['₹15', '₹16.5', '₹14', '₹18'],
          0,
          'At the old price, today’s quantity costs ₹990 ÷ 1.1 = ₹900. The other ₹90 bought 6 kg, so the price was 90 ÷ 6 = 15.',
          { level: 'exam' }
        ),
        mc(
          'A family buys 20 kg of sugar a month at ₹40 per kg. The price goes up by 25%, and the family raises its sugar budget by only ₹50. How much sugar can it buy now?',
          ['17 kg', '16 kg', '18 kg', '15 kg'],
          0,
          'The budget is 800 + 50 = 850 and the new price is ₹50. 850 ÷ 50 = 17.',
          { level: 'exam' }
        ),
        mc(
          'A mess spends 60% of its food budget on rice and the rest on oil. Rice becomes 10% costlier and oil 5% cheaper. If it buys the same amounts, by what percent does its spending rise?',
          ['4%', '5%', '8%', '6%'],
          0,
          'Rice adds 6% to the budget and oil saves 2%. 6 − 2 = 4%.',
          { level: 'exam' }
        ),
        mc(
          'A museum cuts its entry fee by 25%, and the number of visitors goes up by 40%. What happens to its collection?',
          ['It rises by 5%', 'It rises by 15%', 'It rises by 10%', 'It rises by 8%'],
          0,
          '0.75 × 1.4 = 1.05, so it rises by 5%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'growth',
      title: 'Population and depreciation',
      formulas: [
        { label: 'Growth for n years', text: 'Final = initial × (1 + r/100)ⁿ' },
        { label: 'Depreciation', text: 'Final = initial × (1 − r/100)ⁿ' },
        { label: 'Value n years ago', text: 'Divide by the same factor' },
      ],
      example: {
        question: 'A machine worth ₹50,000 loses 10% of its value every year. What is it worth after 2 years?',
        steps: [
          'After one year: 45,000.',
          'After two years: 45,000 × 0.9 = 40,500.',
        ],
        answer: '₹40,500',
      },
      questions: [
        mc(
          'A town of 20,000 people grows by 5% a year. What is its population after 2 years?',
          ['22,050', '22,000', '21,000', '22,500'],
          0,
          '20,000 × 1.05 × 1.05 = 22,050.'
        ),
        mc(
          'A bike is worth ₹32,400 and loses 10% of its value every year. What was it worth 2 years ago?',
          ['₹40,000', '₹38,880', '₹39,204', '₹42,000'],
          0,
          '32,400 ÷ 0.81 = 40,000.'
        ),
        mc(
          'A village has 13,310 people and has grown by 10% a year. How many lived there 3 years ago?',
          ['10,000', '9,317', '11,000', '10,500'],
          0,
          '13,310 ÷ 1.331 = 10,000.'
        ),
        mc(
          'A company has 40,000 customers. The number rises by 20% and then falls by 25%. How many are left?',
          ['36,000', '38,000', '42,000', '35,000'],
          0,
          '40,000 × 1.2 = 48,000, and 48,000 × 0.75 = 36,000.'
        ),
        mc(
          'A town of 50,000 people grows by 10% in the first year, shrinks by 5% in the second and grows by 20% in the third. What is its population at the end?',
          ['62,700', '62,500', '63,250', '66,000'],
          0,
          '50,000 × 1.1 × 0.95 × 1.2 = 62,700.',
          { level: 'exam' }
        ),
        mc(
          'Weeds on a lake double in area every day. They cover the whole lake on day 30. On which day was exactly one quarter of the lake covered?',
          ['Day 28', 'Day 15', 'Day 29', 'Day 8'],
          0,
          'Go back one day for a half and one more day for a quarter. 30 − 2 = 28.',
          { level: 'exam' }
        ),
        mc(
          'A town has 10,000 people. In a year the number of men rises by 5% and the number of women by 10%, and the total becomes 10,800. How many men were there at the start?',
          ['4,000', '6,000', '4,200', '5,000'],
          0,
          'If all were women, the rise would be 1,000. It was 800, which is 200 less. 200 ÷ 0.05 = 4,000.',
          { level: 'exam' }
        ),
        mc(
          'Two firms each buy a machine for ₹1,00,000. Firm A cuts its value by ₹10,000 every year. Firm B cuts it by 10% of its current value every year. After 2 years, what is the difference between the two values?',
          ['₹1,000', '₹0', '₹900', '₹2,000'],
          0,
          'Firm A: 80,000. Firm B: 1,00,000 × 0.81 = 81,000. The difference is 1,000.',
          { level: 'exam' }
        ),
        mc(
          'A phone loses 20% of its value in the first year and 10% of the remaining value in the second. It is now worth ₹21,600. What did it cost when new?',
          ['₹30,000', '₹28,080', '₹30,857', '₹27,000'],
          0,
          '0.8 × 0.9 = 0.72. 21,600 ÷ 0.72 = 30,000.',
          { level: 'exam' }
        ),
        mc(
          'A start-up had 5,000 users. After two years of growth at the same yearly rate, it has 44% more. If the growth continues, how many users will it have at the end of the third year?',
          ['8,640', '8,300', '8,600', '7,200'],
          0,
          '1.44 = 1.2 × 1.2, so it grows by 20% a year. 5,000 × 1.728 = 8,640.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'exams-elections',
      title: 'Marks and elections',
      formulas: [
        { label: 'Maximum marks', text: '(marks scored + marks short) is the pass percentage of the maximum' },
        { label: 'Two candidates', text: 'Winning margin % = winner % − loser %' },
        { label: 'Two subjects', text: 'Passed in at least one = A + B − both' },
        { label: 'Negative marking', text: 'Marks = right × marks for each − wrong × marks lost' },
      ],
      example: {
        question: 'The pass mark is 40%. A student scores 178 and fails by 22. What is the maximum mark?',
        steps: [
          'Pass mark = 178 + 22 = 200.',
          '200 is 40%, so the maximum is 500.',
        ],
        answer: '500',
      },
      questions: [
        mc(
          'In a two-candidate election the winner gets 55% of the votes and wins by 1,200. How many votes were cast?',
          ['12,000', '10,000', '14,000', '24,000'],
          0,
          'The margin is 55 − 45 = 10%. 1,200 is 10% of 12,000.'
        ),
        mc(
          'A student needs 35% to pass, scores 120 and fails by 55 marks. What is the maximum mark?',
          ['500', '400', '450', '600'],
          0,
          'Pass mark = 175, and 175 ÷ 0.35 = 500.'
        ),
        mc(
          '70% of students pass in English, 65% pass in maths and 27% fail in both. What percent pass in both?',
          ['62%', '35%', '55%', '73%'],
          0,
          '73% pass in at least one. 70 + 65 − 73 = 62%.'
        ),
        mc(
          '60% of a class are boys. 30% of the boys and 40% of the girls play chess. What percent of the class plays chess?',
          ['34%', '35%', '36%', '70%'],
          0,
          'Boys: 18%. Girls: 16%. Together 34%.'
        ),
        mc(
          'Three candidates in an election get 1,136, 7,636 and 11,628 votes. What percent of all the votes does the winner get?',
          ['57%', '54%', '60%', '65%'],
          0,
          'The total is 20,400. 11,628 ÷ 20,400 = 57%.',
          { level: 'exam' }
        ),
        mc(
          'In an election with two candidates, 8% of the voters did not vote and 5% of the votes cast were invalid. The winner got 60% of the valid votes and won by 3,496 votes. How many voters were on the list?',
          ['20,000', '17,480', '18,400', '21,850'],
          0,
          'The winning margin is 20% of the valid votes. 0.92 × 0.95 × 0.2 = 0.1748. 3,496 ÷ 0.1748 = 20,000.',
          { level: 'exam' }
        ),
        mc(
          'In an exam, 52% of the students failed in Hindi, 42% failed in English and 17% failed in both. What percent passed in both subjects?',
          ['23%', '6%', '31%', '77%'],
          0,
          '52 + 42 − 17 = 77% failed in at least one. 100 − 77 = 23%.',
          { level: 'exam' }
        ),
        mc(
          'A test has 100 questions. Each right answer earns 4 marks and each wrong answer loses 1. Divya answers every question and scores 60% of the maximum marks. How many of her answers are right?',
          ['68', '60', '64', '72'],
          0,
          '60% of 400 is 240. If c answers are right, 4c − (100 − c) = 240, so 5c = 340 and c = 68.',
          { level: 'exam' }
        ),
        mc(
          '60% of the students in a class of 500 are boys. 70% of the boys and 85% of the girls pass. What is the pass percentage of the class?',
          ['76%', '77.5%', '75%', '79%'],
          0,
          'Boys who pass are 42% of the class and girls who pass are 34%. 42 + 34 = 76%.',
          { level: 'exam' }
        ),
        mc(
          'In a two-candidate election, the winner got 62% of the votes. If 900 of the winner’s voters had chosen the other candidate, the result would have been a tie. How many votes were cast?',
          ['7,500', '3,750', '7,200', '9,000'],
          0,
          'The winner has 12% more than half. Those 12% are 900 votes. 900 ÷ 0.12 = 7,500.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'profit-loss': [
    {
      slug: 'basics',
      title: 'Cost price and profit %',
      formulas: [
        { label: 'Profit %', text: '(SP − CP) ÷ CP × 100, always on cost price' },
        { label: 'Selling price', text: 'CP × (100 + profit %)/100' },
        { label: 'Cost price', text: 'SP × 100/(100 + profit %). Use a minus sign for a loss' },
        { label: 'Two selling prices', text: 'Cost price = gap between the prices ÷ gap between the percentages' },
        { label: 'Equal profit and loss', text: 'Cost price = (higher price + lower price) ÷ 2' },
      ],
      example: {
        question: 'A bag is bought for ₹400 and sold for ₹460. What is the profit percentage?',
        steps: [
          'Profit = 60.',
          '60 ÷ 400 × 100 = 15%.',
        ],
        answer: '15%',
      },
      questions: [
        mc(
          'A chair is bought for ₹850 and sold for ₹952. What is the profit percentage?',
          ['12%', '10%', '11%', '15%'],
          0,
          '102 ÷ 850 × 100 = 12%.'
        ),
        mc(
          'A watch is sold for ₹690 at a 15% profit. What did it cost?',
          ['₹600', '₹586', '₹575', '₹620'],
          0,
          '690 × 100 ÷ 115 = 600.'
        ),
        mc(
          'Selling a table for ₹540 gives a loss of 10%. At what price should it be sold to gain 10%?',
          ['₹660', '₹594', '₹600', '₹648'],
          0,
          'Cost = 540 ÷ 0.9 = 600, and 600 × 1.1 = 660.'
        ),
        mc(
          'A trader’s profit is 20% of the selling price. What is the profit percentage on the cost price?',
          ['25%', '20%', '22%', '30%'],
          0,
          'If SP = 100, profit = 20 and CP = 80. 20 ÷ 80 = 25%.'
        ),
        mc(
          'A trader sells a radio at a loss of 12%. Had he sold it for ₹180 more, he would have made a profit of 8%. What did the radio cost him?',
          ['₹900', '₹1,500', '₹792', '₹4,500'],
          0,
          'The two prices differ by 12 + 8 = 20% of the cost. 180 ÷ 0.2 = 900.',
          { level: 'exam' }
        ),
        mc(
          'A dealer buys 100 kg of tomatoes at ₹30 per kg and pays ₹600 for transport. 10% of them spoil on the way. At what price per kg must he sell the rest to make a 20% profit overall?',
          ['₹48', '₹36', '₹40', '₹44'],
          0,
          'He spends 3,000 + 600 = 3,600 and needs 3,600 × 1.2 = 4,320 from 90 kg. 4,320 ÷ 90 = 48.',
          { level: 'exam' }
        ),
        mc(
          'A man sells a book for ₹75 and finds that his profit percentage is the same number as the cost price in rupees. What did the book cost?',
          ['₹50', '₹25', '₹60', '₹55'],
          0,
          'If the cost is c, then c + c²/100 = 75. c = 50 fits, because 50 + 25 = 75.',
          { level: 'exam' }
        ),
        mc(
          'A shopkeeper sells two-thirds of his stock at a gain of 15% and the rest at a loss of 3%. What is his overall gain?',
          ['9%', '12%', '6%', '10%'],
          0,
          '(2 × 15 − 1 × 3) ÷ 3 = 27 ÷ 3 = 9%.',
          { level: 'exam' }
        ),
        mc(
          'The profit made by selling a fan for ₹832 is equal to the loss made by selling it for ₹448. At what price should it be sold to make a 50% profit?',
          ['₹960', '₹920', '₹1,060', '₹1,280'],
          0,
          'The cost is halfway between the two prices: 640. 640 × 1.5 = 960.',
          { level: 'exam' }
        ),
        mc(
          'A company makes a 20% profit on each toy. The cost of making a toy then falls by 10%, but the selling price stays the same. What is the new profit percentage?',
          ['33.33%', '30%', '32%', '11.11%'],
          0,
          'If the cost was 100, the selling price is 120 and the new cost is 90. 30 ÷ 90 = 33.33%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'discount',
      title: 'Marked price and discount',
      formulas: [
        { label: 'Discount', text: 'Always taken on the marked price (MP)' },
        { label: 'Selling price', text: 'MP × (100 − discount %)/100' },
        { label: 'Marked price needed', text: 'MP = CP × (100 + profit %)/(100 − discount %)' },
        { label: 'Change in discount', text: 'Marked price = change in price ÷ change in discount %' },
      ],
      example: {
        question: 'A shirt marked ₹1,200 is sold at a 15% discount. What is the selling price?',
        steps: [
          '15% of 1,200 is 180.',
          '1,200 − 180 = 1,020.',
        ],
        answer: '₹1,020',
      },
      questions: [
        mc(
          'A fan marked ₹800 is sold for ₹680. What is the discount percentage?',
          ['15%', '12%', '18%', '20%'],
          0,
          '120 ÷ 800 × 100 = 15%.'
        ),
        mc(
          'An item costs ₹600. At what price should it be marked to give a 10% discount and still make 20% profit?',
          ['₹800', '₹720', '₹780', '₹840'],
          0,
          'SP = 720. MP = 720 ÷ 0.9 = 800.'
        ),
        mc(
          'A shopkeeper marks goods 50% above cost and gives a 20% discount. What is the profit percentage?',
          ['20%', '25%', '30%', '10%'],
          0,
          '50 − 20 − 1,000/100 = 20%.'
        ),
        mc(
          'After a 25% discount a shop still makes 20% profit. What would the profit be with no discount?',
          ['60%', '45%', '50%', '55%'],
          0,
          'If CP = 100, SP = 120 and MP = 120 ÷ 0.75 = 160. Profit = 60%.'
        ),
        mc(
          'A trader marks his goods 60% above cost. He sells half of them at the marked price, a quarter at a 20% discount and the rest at a 40% discount. What is his overall profit?',
          ['36%', '40%', '30%', '28%'],
          0,
          'On a cost of 100: 0.5 × 160 + 0.25 × 128 + 0.25 × 96 = 80 + 32 + 24 = 136. The profit is 36%.',
          { level: 'exam' }
        ),
        mc(
          'A shop gives a 10% discount on the marked price and still makes a 17% profit. By what percent is the marked price above the cost price?',
          ['30%', '27%', '28%', '33%'],
          0,
          'If the cost is 100, the selling price is 117. 117 ÷ 0.9 = 130, which is 30% above cost.',
          { level: 'exam' }
        ),
        mc(
          'Lata pays ₹1,062 for a bag. This is after a 25% discount and then 18% GST on the discounted price. What was the marked price?',
          ['₹1,200', '₹1,416', '₹1,125', '₹1,142'],
          0,
          'Before GST it was 1,062 ÷ 1.18 = 900. 900 ÷ 0.75 = 1,200.',
          { level: 'exam' }
        ),
        mc(
          'When a shopkeeper raises the discount on a watch from 10% to 15%, his profit drops by ₹90. What is the marked price of the watch?',
          ['₹1,800', '₹900', '₹1,500', '₹2,000'],
          0,
          '5% of the marked price is ₹90. 90 ÷ 0.05 = 1,800.',
          { level: 'exam' }
        ),
        mc(
          'Nisha has a coupon for ₹200 off and a card that gives 10% off. She can use them in either order on a ₹2,000 bill. How much more does she save with the better order?',
          ['₹20', '₹0', '₹10', '₹40'],
          0,
          'Coupon first: 1,800 × 0.9 = 1,620. Card first: 1,800 − 200 = 1,600. The difference is 20.',
          { level: 'exam' }
        ),
        mc(
          'A dealer marks a cooler 25% above its cost price. What is the largest discount he can give without making a loss?',
          ['20%', '25%', '15%', '18%'],
          0,
          'If the cost is 100, the marked price is 125. He can take off 25, and 25 ÷ 125 = 20%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'successive-discounts',
      title: 'Successive discounts',
      formulas: [
        { label: 'Two discounts a% and b%', text: 'a + b − ab/100' },
        { label: 'Final price', text: 'Multiply the marked price by each (100 − d)/100' },
        { label: 'Order of discounts', text: 'The order of the discounts does not matter' },
      ],
      example: {
        question: 'What single discount equals 10% and then 20%?',
        steps: [
          '10 + 20 − (10 × 20)/100',
          '= 30 − 2 = 28%.',
        ],
        answer: '28%',
      },
      questions: [
        mc(
          'What single discount equals successive discounts of 20% and 25%?',
          ['40%', '45%', '42%', '38%'],
          0,
          '20 + 25 − 5 = 40%.'
        ),
        mc(
          'A cycle marked ₹4,000 is sold with discounts of 30% and then 10%. What is the final price?',
          ['₹2,520', '₹2,400', '₹2,800', '₹2,680'],
          0,
          '4,000 × 0.7 × 0.9 = 2,520.'
        ),
        mc(
          'On ₹1,000, how much better for the buyer is one 35% discount than discounts of 20% and 15%?',
          ['₹30', '₹0', '₹20', '₹50'],
          0,
          '20% then 15% gives ₹680, and 35% gives ₹650. The difference is ₹30.'
        ),
        mc(
          'Three discounts of 10% are given one after another. What is the single equal discount?',
          ['27.1%', '30%', '29%', '28%'],
          0,
          '0.9 × 0.9 × 0.9 = 0.729, so the discount is 27.1%.'
        ),
        mc(
          'A fridge is marked ₹8,000 in two shops. Shop A gives discounts of 30% and then 10%. Shop B gives 25% and then 15%. How much cheaper is the better shop?',
          ['₹60', '₹0', '₹40', '₹120'],
          0,
          'Shop A: 8,000 × 0.7 × 0.9 = 5,040. Shop B: 8,000 × 0.75 × 0.85 = 5,100. The difference is 60.',
          { level: 'exam' }
        ),
        mc(
          'Two equal discounts, one after the other, reduce a price by 36% in total. What is each discount?',
          ['20%', '18%', '16%', '24%'],
          0,
          '0.64 = 0.8 × 0.8, so each discount is 20%.',
          { level: 'exam' }
        ),
        mc(
          'A ₹1,200 jacket gets a festival discount of 10%. At the counter a second discount brings the price down to ₹918. What is the second discount?',
          ['15%', '13.5%', '23.5%', '12%'],
          0,
          'After the first discount it costs 1,080. The second takes off 162, and 162 ÷ 1,080 = 15%.',
          { level: 'exam' }
        ),
        mc(
          'A shopkeeper gives discounts of 20% and 10% one after the other and still earns an 8% profit. By what percent did he mark up the cost price?',
          ['50%', '38%', '40%', '54%'],
          0,
          'He keeps 0.8 × 0.9 = 0.72 of the marked price. 1.08 ÷ 0.72 = 1.5, so the mark-up is 50%.',
          { level: 'exam' }
        ),
        mc(
          'A store offers “Buy 3, get 1 free” on shirts of equal price. A member who takes 4 shirts also gets 20% off the bill. What is the total discount on the 4 shirts?',
          ['40%', '45%', '25%', '53%'],
          0,
          'The member pays for 3 of 4 shirts at 80% of the price. 0.75 × 0.8 = 0.6, so the discount is 40%.',
          { level: 'exam' }
        ),
        mc(
          'A member gets 10% off a bill and then a further 5% off for paying cash. She pays ₹3,420. What was the bill before any discount?',
          ['₹4,000', '₹3,933', '₹4,024', '₹3,800'],
          0,
          '0.9 × 0.95 = 0.855. 3,420 ÷ 0.855 = 4,000.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'articles',
      title: 'Equal value of articles',
      formulas: [
        { label: 'CP of x = SP of y', text: 'Profit % = (x − y) ÷ y × 100. A minus answer is a loss' },
        { label: 'Buy x get y free', text: 'Discount % = y ÷ (x + y) × 100' },
        { label: 'Rates like “5 for ₹20”', text: 'Find the cost and selling price of one article first' },
      ],
      example: {
        question: 'The cost of 20 pens equals the selling price of 16 pens. What is the profit percentage?',
        steps: [
          '(20 − 16) ÷ 16 × 100',
          '= 25%.',
        ],
        answer: '25%',
      },
      questions: [
        mc(
          'The cost of 10 books equals the selling price of 12 books. What is the loss percentage?',
          ['16.67%', '20%', '10%', '12%'],
          0,
          '2 ÷ 12 × 100 = 16.67%.'
        ),
        mc(
          'Lemons are bought at 5 for ₹20 and sold at 4 for ₹20. What is the profit percentage?',
          ['25%', '20%', '10%', '15%'],
          0,
          'Each costs ₹4 and sells for ₹5. 1 ÷ 4 = 25%.'
        ),
        mc(
          'By selling 33 m of cloth, a trader gains the selling price of 11 m. What is the profit percentage?',
          ['50%', '100%', '25%', '40%'],
          0,
          'CP of 33 m = SP of 22 m. 11 ÷ 22 = 50%.'
        ),
        mc(
          'A shop offers “Buy 4, get 1 free”. What discount is this?',
          ['20%', '25%', '15%', '40%'],
          0,
          '1 article in every 5 is free, so 20%.'
        ),
        mc(
          'By selling 12 pencils for a rupee, a boy loses 20%. How many pencils should he sell for a rupee to gain 20%?',
          ['8', '6', '9', '10'],
          0,
          '12 pencils cost ₹1.25, so one rupee is the cost of 9.6 pencils. To gain 20%, 9.6 ÷ 1.2 = 8.',
          { level: 'exam' }
        ),
        mc(
          'A woman buys an equal number of lemons at 2 for a rupee and at 3 for a rupee. She mixes them and sells them at 5 for ₹2. What is her loss?',
          ['4%', '0%', '5%', '2%'],
          0,
          'Take 30 of each kind. They cost 15 + 10 = ₹25. All 60 sell for 60 ÷ 5 × 2 = ₹24. The loss is 1 ÷ 25 = 4%.',
          { level: 'exam' }
        ),
        mc(
          'A stationer gets 13 notebooks for the price of 12 and sells each one at the listed price. What is his profit?',
          ['8.33%', '7.69%', '12%', '13%'],
          0,
          'He pays for 12 and gets money for 13. 1 ÷ 12 = 8.33%.',
          { level: 'exam' }
        ),
        mc(
          'A shop buys 80 bulbs at ₹50 each. 8 of them break, and the rest are sold at ₹60 each. What is the profit?',
          ['8%', '10%', '12%', '20%'],
          0,
          'Cost: 4,000. Sales: 72 × 60 = 4,320. 320 ÷ 4,000 = 8%.',
          { level: 'exam' }
        ),
        mc(
          'On selling 20 toys, a trader gains an amount equal to the cost price of 5 toys. What is the profit percentage?',
          ['25%', '20%', '33.33%', '16.67%'],
          0,
          'The gain is the cost of 5 toys on an outlay of 20 toys. 5 ÷ 20 = 25%.',
          { level: 'exam' }
        ),
        mc(
          'The selling price of 10 pens at the marked rate equals the cost price of 14 pens. The shopkeeper then gives a 10% discount on the marked rate. What is his real profit?',
          ['26%', '30%', '36%', '40%'],
          0,
          'The marked rate is 1.4 times the cost. 1.4 × 0.9 = 1.26, so the profit is 26%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'two-items',
      title: 'Two items and chains of sales',
      formulas: [
        { label: 'Same SP, one +p% and one −p%', text: 'Always a loss of p²/100 %' },
        { label: 'Same CP', text: 'Add the two percentages and divide by 2' },
        { label: 'A sells to B, B sells to C', text: 'Multiply the factors one after another' },
        { label: 'No profit, no loss overall', text: 'Cost of first × its loss % = cost of second × its gain %' },
      ],
      example: {
        question: 'Two phones are sold at the same price, one at a 10% gain and one at a 10% loss. What is the overall loss?',
        steps: [
          'p² ÷ 100 = 100 ÷ 100',
          '= 1% loss.',
        ],
        answer: '1%',
      },
      questions: [
        mc(
          'Two plots are sold at the same price, one at a 30% gain and one at a 30% loss. What is the overall loss?',
          ['9%', '0%', '3%', '6%'],
          0,
          '30 × 30 ÷ 100 = 9%.'
        ),
        mc(
          'Two TVs are sold for ₹12,000 each, one at a 25% gain and one at a 25% loss. What is the loss in rupees?',
          ['₹1,600', '₹0', '₹1,500', '₹1,200'],
          0,
          'They cost 9,600 and 16,000, which is 25,600. Loss = 25,600 − 24,000 = 1,600.'
        ),
        mc(
          'Two items cost the same. One is sold at a 20% gain and the other at a 10% loss. What is the overall gain?',
          ['5%', '8%', '10%', '15%'],
          0,
          'On a total cost of 200, the gain is 20 − 10 = 10, which is 5%.'
        ),
        mc(
          'A sells to B at a 20% gain, and B sells to C at a 25% gain. C pays ₹1,500. What did A pay?',
          ['₹1,000', '₹1,050', '₹1,100', '₹1,200'],
          0,
          '1,500 ÷ (1.2 × 1.25) = 1,500 ÷ 1.5 = 1,000.'
        ),
        mc(
          'Rohit buys two cycles for ₹1,800 in all. He sells one at a loss of 10% and the other at a gain of 20%, and finds that he has neither gained nor lost. What was the cost of the cycle sold at a loss?',
          ['₹1,200', '₹600', '₹900', '₹1,000'],
          0,
          '10% of the first equals 20% of the second, so the first cost twice as much. 1,800 × 2/3 = 1,200.',
          { level: 'exam' }
        ),
        mc(
          'A sells a table to B at a 20% profit. B sells it to C at a 10% loss. C pays ₹5,400. What did the table cost A?',
          ['₹5,000', '₹4,860', '₹4,909', '₹5,500'],
          0,
          '1.2 × 0.9 = 1.08. 5,400 ÷ 1.08 = 5,000.',
          { level: 'exam' }
        ),
        mc(
          'Two mixers are sold for ₹1,080 each, one at a gain of 20% and the other at a loss of 10%. What is the overall result?',
          ['A gain of ₹60', 'A gain of ₹108', 'A gain of ₹100', 'A gain of ₹96'],
          0,
          'They cost 900 and 1,200, which is 2,100. They sold for 2,160. The gain is 60.',
          { level: 'exam' }
        ),
        mc(
          'Mohan owns a plot worth ₹20,000. He sells it to Gopal at a 10% profit. Later Gopal sells it back to Mohan at a 10% loss. How much money has Mohan gained, now that he has the plot again?',
          ['₹2,200', '₹0', '₹200', '₹2,000'],
          0,
          'Mohan received 22,000 and paid 22,000 × 0.9 = 19,800 to get the plot back. 22,000 − 19,800 = 2,200.',
          { level: 'exam' }
        ),
        mc(
          'A trader spends ₹30,000 on two items. He gains 15% on the first and loses 5% on the second, and his overall gain is 7%. What did the first item cost?',
          ['₹18,000', '₹12,000', '₹15,000', '₹20,000'],
          0,
          '(7 + 5) : (15 − 7) = 12 : 8 = 3 : 2. 30,000 × 3/5 = 18,000.',
          { level: 'exam' }
        ),
        mc(
          'A trader sells one quarter of his goods at a loss of 20%. At what gain must he sell the rest to make an overall profit of 10%?',
          ['20%', '15%', '30%', '40%'],
          0,
          'On a cost of 100, he needs 110 and has 25 × 0.8 = 20. The other 90 must come from goods costing 75. 90 ÷ 75 = 1.2, a gain of 20%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'false-weight',
      title: 'False weights',
      formulas: [
        { label: 'Gain %', text: '(true weight − weight given) ÷ weight given × 100' },
        { label: 'With a price change too', text: 'Factor = (price factor) × (true ÷ given)' },
        { label: 'Cheating twice', text: 'Factor = quantity taken when buying ÷ quantity given when selling' },
      ],
      example: {
        question: 'A dealer sells at cost price but gives 900 g for 1 kg. What is the gain?',
        steps: [
          '100 ÷ 900 × 100',
          '= 11.11%.',
        ],
        answer: '11.11%',
      },
      questions: [
        mc(
          'A grocer sells at cost price but gives 750 g for 1 kg. What is the gain?',
          ['33.33%', '25%', '20%', '30%'],
          0,
          '250 ÷ 750 × 100 = 33.33%.'
        ),
        mc(
          'A dealer adds 10% to the cost price and also gives only 900 g for 1 kg. What is the gain?',
          ['22.22%', '20%', '21%', '11.11%'],
          0,
          '1.1 ÷ 0.9 = 1.2222, a gain of 22.22%.'
        ),
        mc(
          'A trader says he sells at a 20% loss, but gives only 640 g for 1 kg. What is his real gain?',
          ['25%', '16%', '20%', '36%'],
          0,
          '0.8 ÷ 0.64 = 1.25, a gain of 25%.'
        ),
        mc(
          'A dealer sells at cost price and gains 25% by using a false weight. How much does he give for 1 kg?',
          ['800 g', '750 g', '850 g', '900 g'],
          0,
          '1,000 ÷ 1.25 = 800 g.'
        ),
        mc(
          'A dishonest dealer cheats twice. He takes 1,100 g for every 1 kg he pays for, and he gives only 900 g for every 1 kg he sells. He buys and sells at the same rate per kg. What is his profit?',
          ['22.22%', '20%', '21%', '10%'],
          0,
          'He gets 1,100 g for the money at which he sells 900 g. 1,100 ÷ 900 = 1.2222, a profit of 22.22%.',
          { level: 'exam' }
        ),
        mc(
          'A grocer raises his price by 20% and also uses an 800 g weight in place of 1 kg. What is his total profit?',
          ['50%', '40%', '45%', '44%'],
          0,
          '1.2 ÷ 0.8 = 1.5, so the profit is 50%.',
          { level: 'exam' }
        ),
        mc(
          'A shop advertises “10% below cost price”, but its 1 kg packet holds only 750 g. What is the shop’s real profit?',
          ['20%', '15%', '23%', '25%'],
          0,
          '0.9 ÷ 0.75 = 1.2, a profit of 20%.',
          { level: 'exam' }
        ),
        mc(
          'A milkman says he sells milk at cost price, but he mixes water in it and gains 25%. What percent of the mixture is water?',
          ['20%', '25%', '15%', '30%'],
          0,
          'For every 100 parts of milk he adds 25 parts of water. 25 ÷ 125 = 20%.',
          { level: 'exam' }
        ),
        mc(
          'A dealer claims to sell at a 10% loss, yet he really gains 20% by using a false weight. How many grams does he give for 1 kg?',
          ['750 g', '700 g', '800 g', '900 g'],
          0,
          '0.9 ÷ 1.2 = 0.75, so he gives 750 g.',
          { level: 'exam' }
        ),
        mc(
          'A dealer bills a hotel for 45 kg of flour at ₹80 per kg, which is his own cost price. His weight for 1 kg is really 900 g. How much extra money does he make on this sale?',
          ['₹360', '₹400', '₹324', '₹450'],
          0,
          'He gives 100 g less on each kg, so 4.5 kg less in all. 4.5 × 80 = 360.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'averages': [
    {
      slug: 'basics',
      title: 'Average basics',
      formulas: [
        { label: 'Average', text: 'Sum ÷ count' },
        { label: 'Sum', text: 'Average × count. Nearly every question starts here' },
        { label: 'Change every number', text: 'Multiplying or adding to every number does the same to the average' },
      ],
      example: {
        question: 'What is the average of 12, 15, 18 and 19?',
        steps: [
          'Sum = 64.',
          '64 ÷ 4 = 16.',
        ],
        answer: '16',
      },
      questions: [
        mc(
          'The average of 5 numbers is 20. When one is removed, the average becomes 18. Which number was removed?',
          ['28', '22', '26', '38'],
          0,
          '100 − 72 = 28.'
        ),
        mc(
          'What is the average of the first 10 natural numbers?',
          ['5.5', '5', '6', '6.5'],
          0,
          '(1 + 10) ÷ 2 = 5.5.'
        ),
        mc(
          'The average of 7 numbers is 15. Every number is multiplied by 3. What is the new average?',
          ['45', '15', '18', '105'],
          0,
          'The average is multiplied by 3 as well: 45.'
        ),
        mc(
          'The average of three numbers is 28. The second is twice the first and the third is three times the first. What is the largest?',
          ['42', '14', '28', '56'],
          0,
          'x + 2x + 3x = 84, so x = 14 and 3x = 42.'
        ),
        mc(
          'In a talent show, 10 judges give an average score of 80. When the highest and the lowest scores are removed, the average of the rest is 81. The highest score was 92. What was the lowest?',
          ['60', '58', '62', '70'],
          0,
          'The total was 800 and the middle 8 scores total 648. The other two add up to 152, and 152 − 92 = 60.',
          { level: 'exam' }
        ),
        mc(
          'The average age of Asha and Bina is 20 years, that of Bina and Charu is 19, and that of Charu and Asha is 21. How old is Asha?',
          ['22', '18', '20', '21'],
          0,
          'The pairs add up to 40, 38 and 42, so all three add up to 120 ÷ 2 = 60. Asha is 60 − 38 = 22.',
          { level: 'exam' }
        ),
        mc(
          'The average of 6 numbers is 13. Each number is doubled and then 5 is subtracted from it. What is the new average?',
          ['21', '26', '16', '31'],
          0,
          'The average changes in the same way as the numbers: 2 × 13 − 5 = 21.',
          { level: 'exam' }
        ),
        mc(
          'Mr Rao spent an average of ₹9,000 a month for the first 4 months of a year, ₹10,200 a month for the next 5 months and ₹11,000 a month for the last 3. He saved ₹24,000 in the year. What was his average monthly income?',
          ['₹12,000', '₹10,000', '₹12,067', '₹14,000'],
          0,
          'He spent 36,000 + 51,000 + 33,000 = 1,20,000. With savings the total is 1,44,000. 1,44,000 ÷ 12 = 12,000.',
          { level: 'exam' }
        ),
        mc(
          'Four different positive whole numbers have an average of 10. What is the largest value that any one of them can have?',
          ['34', '37', '31', '36'],
          0,
          'The total is 40. Make the other three as small as possible: 1 + 2 + 3 = 6. 40 − 6 = 34.',
          { level: 'exam' }
        ),
        mc(
          'A car has four wheels and carries one spare tyre. On a 40,000 km tour, the driver changes the tyres so that all five are used for the same distance. How far does each tyre run?',
          ['32,000 km', '40,000 km', '8,000 km', '50,000 km'],
          0,
          'Four tyres are on the road at any time, so the tyres run 1,60,000 km in all. 1,60,000 ÷ 5 = 32,000.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'add-replace',
      title: 'Adding, removing and replacing',
      formulas: [
        { label: 'New member', text: 'Old average + new count × change in average' },
        { label: 'Replacement', text: 'New person = old person + count × change in average' },
        { label: 'Wrong entry', text: 'Correct average = old average + (correct − wrong)/n' },
      ],
      example: {
        question: 'The average weight of 8 people rises by 2.5 kg when a new person replaces one weighing 65 kg. How heavy is the new person?',
        steps: [
          'The total rises by 8 × 2.5 = 20.',
          '65 + 20 = 85.',
        ],
        answer: '85 kg',
      },
      questions: [
        mc(
          'The average age of 20 students is 15. When the teacher joins, it becomes 16. How old is the teacher?',
          ['36', '31', '35', '40'],
          0,
          '336 − 300 = 36.'
        ),
        mc(
          'In a team of 10, a member weighing 62 kg is replaced and the average rises by 1.5 kg. How heavy is the new member?',
          ['77 kg', '72 kg', '75 kg', '80 kg'],
          0,
          '62 + 10 × 1.5 = 77.'
        ),
        mc(
          'The average weight of 40 boys is 50 kg. Five boys leave and the average becomes 52 kg. What is the average weight of the five?',
          ['36 kg', '38 kg', '40 kg', '48 kg'],
          0,
          '2,000 − 1,820 = 180, and 180 ÷ 5 = 36.'
        ),
        mc(
          'The average of 25 readings was 36, but 28 had been written as 78. What is the correct average?',
          ['34', '35', '38', '33'],
          0,
          'The sum is 50 too high. 50 ÷ 25 = 2, so 36 − 2 = 34.'
        ),
        mc(
          'The average age of an 8-member committee is the same today as it was 4 years ago, because one old member was replaced by a younger one. How much younger is the new member than the one who left?',
          ['32 years', '4 years', '24 years', '36 years'],
          0,
          'In 4 years the total age should have gone up by 8 × 4 = 32. The replacement cancelled exactly that, so the new member is 32 years younger.',
          { level: 'exam' }
        ),
        mc(
          'Two rowers weighing 60 kg and 64 kg are replaced in a crew of 12, and the average weight of the crew rises by 1.5 kg. What is the average weight of the two new rowers?',
          ['71 kg', '62 kg', '80 kg', '65 kg'],
          0,
          'The total rises by 12 × 1.5 = 18, so the new pair weighs 124 + 18 = 142. 142 ÷ 2 = 71.',
          { level: 'exam' }
        ),
        mc(
          'Three years ago the average age of a family of 5 was 17 years. A baby has been born since then, and the average age of the family is still 17. How old is the baby now?',
          ['2', '1', '3', '4'],
          0,
          'The five add up to 5 × 20 = 100 today. Six people with an average of 17 add up to 102. The baby is 2.',
          { level: 'exam' }
        ),
        mc(
          'A teacher entered a student’s marks as 83 instead of 63. This raised the class average by half a mark. How many students are in the class?',
          ['40', '10', '20', '73'],
          0,
          'The total went up by 20, which is half a mark for each student. 20 ÷ 0.5 = 40.',
          { level: 'exam' }
        ),
        mc(
          'The mean of 50 readings was 36. Later it was found that 48 had been read as 23, and 35 had been read as 53. What is the correct mean?',
          ['36.14', '36.86', '35.86', '36.5'],
          0,
          'The total changes by (48 − 23) + (35 − 53) = 25 − 18 = 7. 7 ÷ 50 = 0.14, so the mean is 36.14.',
          { level: 'exam' }
        ),
        mc(
          'The average age of an evening class is 40 years. 12 new students with an average age of 32 join, and the average falls by 4 years. How many students were there at first?',
          ['12', '10', '16', '24'],
          0,
          'Each new student is 4 below the new average and each old one was 4 above it. So the two groups are equal in size: 12.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'weighted',
      title: 'Combining groups',
      formulas: [
        { label: 'Combined average', text: '(n₁a₁ + n₂a₂) ÷ (n₁ + n₂)' },
        { label: 'Find the ratio of groups', text: 'n₁ : n₂ = (a₂ − mean) : (mean − a₁)' },
        { label: 'Overlapping groups', text: 'Write each group as a sum and subtract' },
      ],
      example: {
        question: '30 students average 60 marks and 20 students average 70. What is the average of all 50?',
        steps: [
          '1,800 + 1,400 = 3,200.',
          '3,200 ÷ 50 = 64.',
        ],
        answer: '64',
      },
      questions: [
        mc(
          '40 boys average 45 kg and 20 girls average 39 kg. What is the average of the class?',
          ['43 kg', '42 kg', '44 kg', '41 kg'],
          0,
          '(1,800 + 780) ÷ 60 = 43.'
        ),
        mc(
          'A class averages 65 marks. The boys average 62 and the girls 70. What is the ratio of boys to girls?',
          ['5 : 3', '3 : 5', '5 : 4', '8 : 5'],
          0,
          '(70 − 65) : (65 − 62) = 5 : 3.'
        ),
        mc(
          'The average of 100 items is 46. The average of 75 of them is 50. What is the average of the other 25?',
          ['34', '30', '38', '42'],
          0,
          '4,600 − 3,750 = 850, and 850 ÷ 25 = 34.'
        ),
        mc(
          'The average temperature was 37° for Monday to Wednesday and 34° for Tuesday to Thursday. Thursday was 4/5 of Monday. How hot was Thursday?',
          ['36°', '45°', '32°', '40°'],
          0,
          'Monday − Thursday = 111 − 102 = 9, which is 1/5 of Monday. Monday was 45° and Thursday 36°.'
        ),
        mc(
          'The average marks of 120 candidates in a test are 35. Those who passed average 39 and those who failed average 15. How many candidates passed?',
          ['100', '80', '90', '105'],
          0,
          'Passed : failed = (35 − 15) : (39 − 35) = 20 : 4 = 5 : 1. 120 × 5/6 = 100.',
          { level: 'exam' }
        ),
        mc(
          'Classes X, Y and Z average 83, 76 and 85 marks. X and Y together average 79, and Y and Z together average 81. What is the average of all three classes together?',
          ['81.5', '81.33', '80', '82'],
          0,
          'X : Y = 3 : 4 and Y : Z = 4 : 5. (3 × 83 + 4 × 76 + 5 × 85) ÷ 12 = 978 ÷ 12 = 81.5.',
          { level: 'exam' }
        ),
        mc(
          'In a test, 60% of a class scores an average of 70 marks, 30% averages 60 and the rest average 50. What is the average of the class?',
          ['65', '60', '62', '67'],
          0,
          '0.6 × 70 + 0.3 × 60 + 0.1 × 50 = 42 + 18 + 5 = 65.',
          { level: 'exam' }
        ),
        mc(
          'A library gets 510 visitors on every Sunday and 240 on every other day. What is the average number of visitors per day in a 30-day month that begins on a Sunday?',
          ['285', '276', '280', '375'],
          0,
          'A 30-day month that begins on a Sunday has 5 Sundays. (2,550 + 6,000) ÷ 30 = 285.',
          { level: 'exam' }
        ),
        mc(
          'A, B and C weigh 45 kg on average. A and B average 40 kg, and B and C average 43 kg. How much does B weigh?',
          ['31 kg', '37 kg', '42 kg', '34 kg'],
          0,
          '80 + 86 counts B twice. 80 + 86 − 135 = 31.',
          { level: 'exam' }
        ),
        mc(
          'Farah buys 2 kg of cashews at ₹800 per kg, 3 kg at ₹900 per kg and some more at ₹1,200 per kg. Her average cost is ₹1,000 per kg. How many kilograms did she buy at ₹1,200?',
          ['3.5 kg', '3 kg', '4 kg', '2.5 kg'],
          0,
          'The cheaper lots are 2 × 200 + 3 × 100 = 700 below the average. Each kg at ₹1,200 is 200 above it. 700 ÷ 200 = 3.5.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'consecutive',
      title: 'Consecutive numbers',
      formulas: [
        { label: 'Evenly spaced numbers', text: 'Average = middle term = (first + last)/2' },
        { label: 'First n natural numbers', text: '(n + 1)/2' },
        { label: 'First n odd numbers', text: 'n' },
        { label: 'First n even numbers', text: 'n + 1' },
        { label: 'Sum of 1 to n', text: 'n(n + 1) ÷ 2' },
      ],
      example: {
        question: 'The average of 7 consecutive numbers is 20. What is the smallest?',
        steps: [
          'The middle (4th) number is 20.',
          'Three steps back: 17.',
        ],
        answer: '17',
      },
      questions: [
        mc(
          'What is the average of the first 50 odd numbers?',
          ['50', '49', '51', '99'],
          0,
          'The first n odd numbers average n, so 50.'
        ),
        mc(
          'What is the average of all even numbers from 2 to 100?',
          ['51', '50', '52', '49'],
          0,
          '(2 + 100) ÷ 2 = 51.'
        ),
        mc(
          'The sum of five consecutive odd numbers is 135. What is the largest?',
          ['31', '27', '29', '33'],
          0,
          'The middle number is 27, so the largest is 31.'
        ),
        mc(
          'What is the average of all multiples of 7 between 1 and 100?',
          ['52.5', '50', '49', '53.5'],
          0,
          '(7 + 98) ÷ 2 = 52.5.'
        ),
        mc(
          'The average of five consecutive whole numbers is n. If the next two whole numbers are also included, by how much does the average rise?',
          ['1', '2', '7', '0'],
          0,
          'The middle of 5 numbers is the 3rd and the middle of 7 is the 4th. The average moves up by 1.',
          { level: 'exam' }
        ),
        mc(
          'Three consecutive multiples of 6 add up to 162. What is the largest of them?',
          ['60', '54', '66', '56'],
          0,
          'The middle one is 162 ÷ 3 = 54, so the largest is 54 + 6 = 60.',
          { level: 'exam' }
        ),
        mc(
          'A child adds the page numbers 1, 2, 3, … of a notebook but misses one page and gets 575. Which page did he miss?',
          ['20', '14', '25', '34'],
          0,
          '1 + 2 + … + 34 = 595. 595 − 575 = 20. Adding fewer or more pages would give an impossible page number.',
          { level: 'exam' }
        ),
        mc(
          'What is the average of all two-digit numbers that are divisible by 4?',
          ['54', '52', '50', '56'],
          0,
          'They run from 12 to 96. (12 + 96) ÷ 2 = 54.',
          { level: 'exam' }
        ),
        mc(
          'Nine consecutive odd numbers have an average of 35. What is the smallest of them?',
          ['27', '31', '26', '19'],
          0,
          '35 is the 5th number. Go back 4 steps of 2: 35 − 8 = 27.',
          { level: 'exam' }
        ),
        mc(
          'The smallest and the largest of eight consecutive odd numbers add up to 64. What is the largest?',
          ['39', '32', '41', '46'],
          0,
          'The largest is 7 steps of 2, or 14, more than the smallest. (64 + 14) ÷ 2 = 39.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'cricket',
      title: 'Cricket averages',
      formulas: [
        { label: 'Runs needed', text: 'New average × new innings − old total' },
        { label: 'A score raises the average', text: 'New average = score − (innings before) × rise' },
        { label: 'Bowling', text: 'Average = runs given ÷ wickets. Lower is better' },
        { label: 'Run rate', text: 'Runs ÷ overs. Runs needed = rate × overs left' },
      ],
      example: {
        question: 'A batter averages 32 after 10 innings. How many runs in the 11th innings will make the average 34?',
        steps: [
          'Needed total: 11 × 34 = 374.',
          '374 − 320 = 54.',
        ],
        answer: '54',
      },
      questions: [
        mc(
          'A batter scores 88 in the 17th innings and the average rises by 3. What is the new average?',
          ['40', '37', '43', '45'],
          0,
          '88 − 16 × 3 = 40.'
        ),
        mc(
          'A bowler’s average is 12.4 runs a wicket. He takes 5 wickets for 26 runs and the average falls by 0.4. How many wickets had he before?',
          ['85', '80', '75', '90'],
          0,
          '12.4w + 26 = 12(w + 5), so 0.4w = 34 and w = 85.'
        ),
        mc(
          'A team scores at 3.2 runs an over for 10 overs. The target is 282 in 50 overs. What rate is needed now?',
          ['6.25', '6', '6.5', '6.75'],
          0,
          '250 runs in 40 overs = 6.25.'
        ),
        mc(
          'A batter averages 50 over 40 innings. The highest score is 172 more than the lowest. Without these two, the average is 48. What is the highest score?',
          ['174', '172', '165', '180'],
          0,
          'Highest + lowest = 2,000 − 1,824 = 176. With a difference of 172, the highest is 174.'
        ),
        mc(
          'A batter has an average of 45. In the next two innings he is out for 0 both times, and his average drops to 40. How many innings had he played before these two?',
          ['16', '18', '14', '9'],
          0,
          '45n = 40(n + 2), so 5n = 80 and n = 16.',
          { level: 'exam' }
        ),
        mc(
          'A player averages 38.9 runs over 10 innings. In the first six he averaged 42. What did he average in the last four?',
          ['34.25', '35.8', '35.25', '45.67'],
          0,
          'The totals are 389 and 252. 389 − 252 = 137, and 137 ÷ 4 = 34.25.',
          { level: 'exam' }
        ),
        mc(
          'A team must score 180 in 20 overs and has 100 after 12 overs. The captain expects 15 runs an over in the last 3 overs. How many runs an over are needed in the 5 overs before that?',
          ['7', '10', '8', '16'],
          0,
          '80 runs are left and 45 should come at the end. 80 − 45 = 35, and 35 ÷ 5 = 7.',
          { level: 'exam' }
        ),
        mc(
          'A bowler has taken 24 wickets at an average of 20 runs per wicket. In the next match he takes 5 wickets, and his average improves to 19. How many runs did he give in that match?',
          ['71', '95', '76', '100'],
          0,
          '29 × 19 = 551 and 24 × 20 = 480. 551 − 480 = 71.',
          { level: 'exam' }
        ),
        mc(
          'The ten other players of a team score an average of 26 runs. The captain scores 30 runs more than the average of the whole team of 11. How many runs does the captain score?',
          ['59', '56', '86', '29'],
          0,
          'If the team average is x, then 260 + x + 30 = 11x, so x = 29. The captain scored 29 + 30 = 59.',
          { level: 'exam' }
        ),
        mc(
          'A batter wants to average exactly 60 over a five-match series, being out once in each match. The first four scores are 48, 72, 35 and 61. What must the fifth score be?',
          ['84', '54', '60', '96'],
          0,
          'The total must be 5 × 60 = 300. The first four add up to 216, and 300 − 216 = 84.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'ratio-ages': [
    {
      slug: 'combining',
      title: 'Combining and comparing ratios',
      formulas: [
        { label: 'A : B and B : C', text: 'Make B equal in both, then join them' },
        { label: 'aA = bB = cC', text: 'A : B : C = 1/a : 1/b : 1/c' },
        { label: 'Adding the same number', text: 'Write the numbers as ax and bx and solve' },
        { label: 'Value of an expression', text: 'Put the ratio numbers in place of the letters' },
      ],
      example: {
        question: 'If A : B = 2 : 3 and B : C = 4 : 5, what is A : B : C?',
        steps: [
          'Make B equal to 12: 8 : 12 and 12 : 15.',
          'A : B : C = 8 : 12 : 15.',
        ],
        answer: '8 : 12 : 15',
      },
      questions: [
        mc(
          'If A : B = 2 : 5 and B : C = 10 : 3, what is A : C?',
          ['4 : 3', '3 : 4', '2 : 3', '4 : 5'],
          0,
          '2/5 × 10/3 = 20/15 = 4 : 3.'
        ),
        mc(
          'Two numbers are in the ratio 3 : 5. If 10 is added to each, the ratio becomes 5 : 7. What is the smaller number?',
          ['15', '9', '12', '25'],
          0,
          '(3x + 10)/(5x + 10) = 5/7 gives x = 5, so the smaller number is 15.'
        ),
        mc(
          'If 2A = 3B = 4C, what is A : B : C?',
          ['6 : 4 : 3', '2 : 3 : 4', '4 : 3 : 2', '3 : 4 : 6'],
          0,
          '1/2 : 1/3 : 1/4 = 6 : 4 : 3.'
        ),
        mc(
          'If x : y = 3 : 4, what is (2x + 3y) : (3x + 2y)?',
          ['18 : 17', '17 : 18', '6 : 5', '9 : 8'],
          0,
          '(6 + 12) : (9 + 8) = 18 : 17.'
        ),
        mc(
          'The salaries of A and B are in the ratio 2 : 3, those of B and C in the ratio 4 : 5, and those of C and D in the ratio 6 : 7. What is the ratio of A’s salary to D’s salary?',
          ['16 : 35', '2 : 7', '8 : 15', '12 : 25'],
          0,
          '2/3 × 4/5 × 6/7 = 48/105 = 16/35. The ratio is 16 : 35.',
          { level: 'exam' }
        ),
        mc(
          'The incomes of A and B are in the ratio 5 : 4 and their expenses are in the ratio 3 : 2. Each of them saves ₹1,600. What is A’s income?',
          ['₹4,000', '₹3,200', '₹5,000', '₹8,000'],
          0,
          '5x − 3y = 4x − 2y gives x = y. Then 2x = 1,600, so x = 800 and A earns 5 × 800 = 4,000.',
          { level: 'exam' }
        ),
        mc(
          'What is the smallest whole number that must be subtracted from both 15 and 19 so that their ratio becomes less than 3 : 4?',
          ['4', '3', '5', '6'],
          0,
          'Subtracting 3 gives 12 : 16, which is exactly 3 : 4. It must be less, so subtract 4: 11 : 15.',
          { level: 'exam' }
        ),
        mc(
          'If (3a + 5b) : (3a − 5b) = 5 : 1, what is a : b?',
          ['5 : 2', '2 : 5', '5 : 3', '3 : 2'],
          0,
          '3a + 5b = 15a − 25b, so 12a = 30b. a : b = 5 : 2.',
          { level: 'exam' }
        ),
        mc(
          'The boys and girls in a camp are in the ratio 7 : 5. After 6 boys leave and 8 girls join, the two numbers become equal. How many children were in the camp at first?',
          ['84', '72', '96', '108'],
          0,
          '7x − 6 = 5x + 8 gives x = 7. 12 × 7 = 84.',
          { level: 'exam' }
        ),
        mc(
          'Half of A’s share, two-fifths of B’s share and one-third of C’s share are all equal. Together they have ₹7,500. How much does C have?',
          ['₹3,000', '₹2,000', '₹2,500', '₹3,500'],
          0,
          'A : B : C = 2 : 5/2 : 3 = 4 : 5 : 6. C has 7,500 × 6/15 = 3,000.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'sharing',
      title: 'Sharing an amount',
      formulas: [
        { label: 'One share', text: 'Total × part ÷ sum of parts' },
        { label: 'Difference given', text: 'One part = difference ÷ difference of parts' },
        { label: 'Coins', text: 'Turn the number of coins into value first' },
      ],
      example: {
        question: '₹1,200 is shared in the ratio 3 : 5. What is the larger share?',
        steps: [
          'There are 8 parts of ₹150.',
          '5 × 150 = 750.',
        ],
        answer: '₹750',
      },
      questions: [
        mc(
          '₹4,500 is shared in the ratio 2 : 3 : 4. What is the middle share?',
          ['₹1,500', '₹1,000', '₹1,200', '₹2,000'],
          0,
          '9 parts of ₹500, so 3 × 500 = 1,500.'
        ),
        mc(
          'A gets 2/3 of what B gets, and B gets 1/4 of what C gets. They share ₹510. What is C’s share?',
          ['₹360', '₹300', '₹340', '₹408'],
          0,
          'A : B : C = 2 : 3 : 12. C gets 510 × 12/17 = 360.'
        ),
        mc(
          'Two people share money in the ratio 3 : 7. The difference is ₹1,600. What is the total?',
          ['₹4,000', '₹3,200', '₹4,800', '₹5,600'],
          0,
          '4 parts are ₹1,600, so 10 parts are ₹4,000.'
        ),
        mc(
          'A box has 40 coins of ₹5 and ₹2 worth ₹140. How many ₹5 coins are there?',
          ['20', '15', '24', '25'],
          0,
          'If all were ₹2, the value is ₹80. The extra ₹60 ÷ 3 = 20 coins.'
        ),
        mc(
          '₹1,980 is shared among A, B and C so that half of A’s share, one-third of B’s share and one-sixth of C’s share are equal. How much does B get?',
          ['₹540', '₹360', '₹660', '₹1,080'],
          0,
          'A : B : C = 2 : 3 : 6. B gets 1,980 × 3/11 = 540.',
          { level: 'exam' }
        ),
        mc(
          '₹2,430 is divided among A, B and C. If ₹5, ₹10 and ₹15 are taken away from their shares, what is left is in the ratio 3 : 4 : 5. What was B’s share?',
          ['₹810', '₹605', '₹800', '₹1,015'],
          0,
          '₹2,400 is left, and B has 2,400 × 4/12 = 800 of it. Add back 10 to get 810.',
          { level: 'exam' }
        ),
        mc(
          '₹1,170 should be shared among A, B and C in the ratio 1/2 : 1/3 : 1/4. By mistake it is shared in the ratio 2 : 3 : 4. How much extra does C get?',
          ['₹250', '₹270', '₹280', '₹130'],
          0,
          'The right ratio is 6 : 4 : 3, so C should get 1,170 × 3/13 = 270. C gets 1,170 × 4/9 = 520. The extra is 250.',
          { level: 'exam' }
        ),
        mc(
          'A box contains ₹5, ₹2 and ₹1 coins. The values of the three kinds are in the ratio 5 : 4 : 3, and the box holds ₹120 in all. How many coins are there?',
          ['60', '12', '45', '75'],
          0,
          'The values are ₹50, ₹40 and ₹30. That is 10 + 20 + 30 = 60 coins.',
          { level: 'exam' }
        ),
        mc(
          '₹4,800 is shared so that A gets as much as B and C together, and B gets ₹200 more than C. How much does B get?',
          ['₹1,300', '₹1,100', '₹1,200', '₹1,400'],
          0,
          'A gets half, 2,400. B and C share the other 2,400 with a difference of 200. (2,400 + 200) ÷ 2 = 1,300.',
          { level: 'exam' }
        ),
        mc(
          '₹7,000 is paid to 2 men, 3 women and 4 children. Each man gets twice as much as a woman, and each woman gets three times as much as a child. How much does each woman get?',
          ['₹840', '₹280', '₹1,680', '₹1,000'],
          0,
          'In child-shares: men 12, women 9, children 4, which is 25. One share is 7,000 ÷ 25 = 280. A woman gets 3 × 280 = 840.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'proportion',
      title: 'Proportion',
      formulas: [
        { label: 'a : b = c : d', text: 'a × d = b × c' },
        { label: 'Fourth proportional of a, b, c', text: 'bc ÷ a' },
        { label: 'Third proportional of a, b', text: 'b² ÷ a' },
        { label: 'Mean proportional of a, b', text: '√(ab)' },
        { label: 'Direct and inverse', text: 'Direct: a ÷ b stays the same. Inverse: a × b stays the same' },
      ],
      example: {
        question: 'What is the fourth proportional to 4, 9 and 12?',
        steps: [
          '4 : 9 = 12 : x.',
          'x = 9 × 12 ÷ 4 = 27.',
        ],
        answer: '27',
      },
      questions: [
        mc(
          'What is the mean proportional between 9 and 16?',
          ['12', '25', '13', '24'],
          0,
          '√(9 × 16) = √144 = 12.'
        ),
        mc(
          'What is the third proportional to 8 and 12?',
          ['18', '16', '20', '24'],
          0,
          '12 × 12 ÷ 8 = 18.'
        ),
        mc(
          'If x : 12 = 15 : 20, what is x?',
          ['9', '8', '10', '16'],
          0,
          'x = 12 × 15 ÷ 20 = 9.'
        ),
        mc(
          'What must be subtracted from each of 14, 17, 34 and 42 to make them proportional?',
          ['2', '1', '3', '4'],
          0,
          '12 : 15 = 32 : 40, so subtract 2.'
        ),
        mc(
          'If 3 hens lay 3 eggs in 3 days, how many eggs will 12 hens lay in 12 days at the same rate?',
          ['48', '12', '36', '144'],
          0,
          'One hen lays 1 egg in 3 days, so in 12 days it lays 4. 12 × 4 = 48.',
          { level: 'exam' }
        ),
        mc(
          'On a map, 1 cm stands for 2.5 km. A lake covers 6 square cm on the map. What is its real area?',
          ['37.5 sq km', '15 sq km', '18.75 sq km', '30 sq km'],
          0,
          '1 square cm stands for 2.5 × 2.5 = 6.25 square km. 6 × 6.25 = 37.5.',
          { level: 'exam' }
        ),
        mc(
          'A boy 1.5 m tall casts a shadow 2 m long. At the same moment, a building casts a shadow 40 m long. How tall is the building?',
          ['30 m', '53 m', '20 m', '60 m'],
          0,
          'Height ÷ shadow is the same for both. 40 × 1.5 ÷ 2 = 30.',
          { level: 'exam' }
        ),
        mc(
          'The value of a diamond is proportional to the square of its weight. A diamond breaks into two pieces with weights in the ratio 2 : 3. What percent of its value is lost?',
          ['48%', '52%', '40%', '0%'],
          0,
          'The value was 5² = 25 parts and is now 2² + 3² = 13 parts. 12 ÷ 25 = 48%.',
          { level: 'exam' }
        ),
        mc(
          'A gear wheel with 60 teeth drives another with 48 teeth. When the first wheel turns 40 times, how many times does the second turn?',
          ['50', '32', '48', '60'],
          0,
          'The number of teeth passing is the same for both: 60 × 40 = 2,400. 2,400 ÷ 48 = 50.',
          { level: 'exam' }
        ),
        mc(
          '18 is the mean proportional between 27 and another number. What is the other number?',
          ['12', '9', '15', '6'],
          0,
          '18 × 18 = 27 × x. 324 ÷ 27 = 12.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'ages',
      title: 'Problems on ages',
      formulas: [
        { label: 'Difference', text: 'The difference between two ages never changes' },
        { label: 'n years ago or later', text: 'Subtract or add n to every person' },
        { label: 'Ratio of ages', text: 'Write the ages as ax and bx' },
      ],
      example: {
        question: 'A mother is 24 years older than her daughter. In 6 years she will be three times as old. How old is the daughter now?',
        steps: [
          'd + 30 = 3(d + 6).',
          '2d = 12, so d = 6.',
        ],
        answer: '6',
      },
      questions: [
        mc(
          'The ages of A and B are in the ratio 4 : 3. In 6 years A will be 26. How old is B now?',
          ['15', '12', '18', '20'],
          0,
          'A is 20 now, so B is 20 × 3/4 = 15.'
        ),
        mc(
          'Two ages are in the ratio 5 : 3 and add up to 64. What will the ratio be after 4 years?',
          ['11 : 7', '5 : 3', '10 : 7', '3 : 2'],
          0,
          'They are 40 and 24. After 4 years: 44 : 28 = 11 : 7.'
        ),
        mc(
          'Five years ago a man was 7 times as old as his son. In 5 years he will be 3 times as old. How old is the man now?',
          ['40', '35', '45', '42'],
          0,
          'The son is 10 and the man is 40: 35 = 7 × 5 and 45 = 3 × 15.'
        ),
        mc(
          'A couple’s average age was 25 when they married 5 years ago. Now, with their child, the average is 21. How old is the child?',
          ['3', '1', '2', '4'],
          0,
          'The couple’s ages add up to 60 now. 3 × 21 = 63, so the child is 3.'
        ),
        mc(
          'A father tells his son, “I was as old as you are now when you were born.” The father is 38 today. How old was the son five years ago?',
          ['14', '19', '33', '24'],
          0,
          'The gap between them equals the son’s present age, so the son is 38 ÷ 2 = 19. Five years ago he was 14.',
          { level: 'exam' }
        ),
        mc(
          'Anu is as much younger than Bala as she is older than Chitra. Bala and Chitra are 50 years old together. How old is Anu?',
          ['25', '20', '30', '24'],
          0,
          'Anu’s age is exactly halfway between the other two. 50 ÷ 2 = 25.',
          { level: 'exam' }
        ),
        mc(
          'Eight years ago the ages of three friends added up to 56. Today their ages are in the ratio 4 : 7 : 9. How old is the eldest today?',
          ['36', '28', '45', '27'],
          0,
          'Their ages now add up to 56 + 3 × 8 = 80. 80 × 9/20 = 36.',
          { level: 'exam' }
        ),
        mc(
          'Rina is 7 years older than her brother, and their mother is three times as old as the brother. Five years from now, the three ages will add up to 82. How old is the mother now?',
          ['36', '39', '42', '33'],
          0,
          'Today they add up to 82 − 15 = 67. 5b + 7 = 67, so the brother is 12 and the mother is 36.',
          { level: 'exam' }
        ),
        mc(
          'The product of the ages of Swati and Nisha is 240. Twice Swati’s age is 4 more than Nisha’s age. How old is Nisha?',
          ['20', '12', '16', '24'],
          0,
          'Swati is 12 and Nisha is 20: 12 × 20 = 240 and 2 × 12 = 20 + 4.',
          { level: 'exam' }
        ),
        mc(
          'Five children were born 3 years apart. Their ages add up to 50. How old is the youngest?',
          ['4', '1', '7', '10'],
          0,
          'The middle child is 50 ÷ 5 = 10. The youngest is two steps of 3 below: 10 − 6 = 4.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'partnership',
      title: 'Partnership',
      formulas: [
        { label: 'Same time', text: 'Profit is shared in the ratio of the investments' },
        { label: 'Different times', text: 'Ratio = (investment × months) for each partner' },
        { label: 'Working partner', text: 'Take out the salary or commission first, then share' },
      ],
      example: {
        question: 'A invests ₹20,000 and B ₹30,000 for a year. The profit is ₹10,000. What is A’s share?',
        steps: [
          'Ratio 2 : 3.',
          '10,000 × 2/5 = 4,000.',
        ],
        answer: '₹4,000',
      },
      questions: [
        mc(
          'A invests ₹6,000 for 12 months and B ₹9,000 for 4 months. In what ratio do they share the profit?',
          ['2 : 1', '2 : 3', '3 : 2', '4 : 1'],
          0,
          '72,000 : 36,000 = 2 : 1.'
        ),
        mc(
          'A starts with ₹5,000. B joins after 4 months with ₹4,500. The yearly profit is ₹16,000. What is B’s share?',
          ['₹6,000', '₹7,200', '₹8,000', '₹5,000'],
          0,
          '60,000 : 36,000 = 5 : 3, so B gets 16,000 × 3/8 = 6,000.'
        ),
        mc(
          'A, B and C invest in the ratio 2 : 3 : 5. C’s profit is ₹2,400 more than A’s. What is the total profit?',
          ['₹8,000', '₹7,200', '₹9,600', '₹12,000'],
          0,
          '3 parts are ₹2,400, so 10 parts are ₹8,000.'
        ),
        mc(
          'A and B share profit in the ratio 3 : 2, after A takes 10% for managing the work. The profit is ₹20,000. How much does A get in all?',
          ['₹12,800', '₹10,800', '₹12,000', '₹14,000'],
          0,
          'A takes 2,000 first. Then 3/5 of 18,000 = 10,800. Total 12,800.'
        ),
        mc(
          'A starts a business with ₹50,000 and takes out half of it after 6 months. B invests ₹40,000 for the whole year. The yearly profit is ₹31,000. What is B’s share?',
          ['₹16,000', '₹13,778', '₹15,000', '₹15,500'],
          0,
          'A : B = (50 × 6 + 25 × 6) : (40 × 12) = 450 : 480 = 15 : 16. B gets 31,000 × 16/31 = 16,000.',
          { level: 'exam' }
        ),
        mc(
          'A starts a shop with ₹12,000. Some months later B joins with ₹16,000. At the end of the year they share the profit in the ratio 3 : 2. After how many months did B join?',
          ['6', '4', '8', '3'],
          0,
          '144 : 16 × (months of B) = 3 : 2, so B’s part is 96 and B stayed 96 ÷ 16 = 6 months. B joined after 6 months.',
          { level: 'exam' }
        ),
        mc(
          'Three farmers rent a field for ₹8,750. A keeps 10 oxen there for 7 months, B keeps 12 for 5 months and C keeps 15 for 3 months. How much of the rent should C pay?',
          ['₹2,250', '₹3,500', '₹3,000', '₹1,750'],
          0,
          'The shares are 70 : 60 : 45, which add up to 175. 8,750 × 45/175 = 2,250.',
          { level: 'exam' }
        ),
        mc(
          'A, B and C put ₹50,000 into a business. A puts in ₹4,000 more than B, and B puts in ₹5,000 more than C. The profit is ₹35,000. What is A’s share?',
          ['₹14,700', '₹11,900', '₹8,400', '₹15,400'],
          0,
          'C puts in 12,000, B 17,000 and A 21,000. A gets 35,000 × 21/50 = 14,700.',
          { level: 'exam' }
        ),
        mc(
          'A and B share profits in the ratio 3 : 2, after giving 5% of the total profit to charity. A receives ₹8,550. What was the total profit?',
          ['₹15,000', '₹14,250', '₹13,500', '₹22,500'],
          0,
          'After charity there is 8,550 ÷ 0.6 = 14,250, which is 95% of the profit. 14,250 ÷ 0.95 = 15,000.',
          { level: 'exam' }
        ),
        mc(
          'A and B invest money in the ratio 5 : 6 and share the profit in the ratio 10 : 9. A’s money was in the business for 12 months. For how many months was B’s money in it?',
          ['9', '8', '10', '6'],
          0,
          '5 × 12 : 6 × m = 10 : 9. 60 × 9 ÷ 10 = 54, and 54 ÷ 6 = 9.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'mixtures-alligation': [
    {
      slug: 'alligation',
      title: 'The alligation rule',
      formulas: [
        { label: 'Cheaper : dearer', text: '(dearer − mean) : (mean − cheaper)' },
        { label: 'Where alligation works', text: 'Prices, strengths, averages, speeds and profit percentages' },
      ],
      example: {
        question: 'In what ratio should rice at ₹60 and ₹90 per kg be mixed to cost ₹70 per kg?',
        steps: [
          '(90 − 70) : (70 − 60) = 20 : 10.',
          'That is 2 : 1.',
        ],
        answer: '2 : 1',
      },
      questions: [
        mc(
          'In what ratio should dal at ₹40 and ₹55 per kg be mixed to cost ₹50 per kg?',
          ['1 : 2', '2 : 1', '1 : 3', '2 : 3'],
          0,
          '(55 − 50) : (50 − 40) = 5 : 10 = 1 : 2.'
        ),
        mc(
          'How many kg of tea at ₹80 must be mixed with 30 kg at ₹50 so that the mixture costs ₹62 per kg?',
          ['20 kg', '15 kg', '25 kg', '45 kg'],
          0,
          '(80 − 62) : (62 − 50) = 18 : 12 = 3 : 2. For 30 kg of the cheaper tea, 20 kg.'
        ),
        mc(
          'A trader sells part of 1,000 kg of sugar at 8% profit and the rest at 18%, gaining 14% overall. How much is sold at 18%?',
          ['600 kg', '400 kg', '500 kg', '640 kg'],
          0,
          '(18 − 14) : (14 − 8) = 4 : 6. So 6/10 of 1,000 = 600 kg.'
        ),
        mc(
          'Boys average 70 marks, girls average 80, and the class averages 76. What is the ratio of boys to girls?',
          ['2 : 3', '3 : 2', '1 : 2', '3 : 4'],
          0,
          '(80 − 76) : (76 − 70) = 4 : 6 = 2 : 3.'
        ),
        mc(
          'Tea worth ₹126 per kg and ₹135 per kg is mixed with a third kind in the ratio 1 : 1 : 2. The mixture is worth ₹153 per kg. What is the price per kg of the third kind?',
          ['₹175.5', '₹180', '₹170.5', '₹169.5'],
          0,
          '4 kg are worth 4 × 153 = 612. The first two cost 261, so 2 kg of the third cost 351. 351 ÷ 2 = 175.5.',
          { level: 'exam' }
        ),
        mc(
          'A shopkeeper mixes 26 kg of rice at ₹20 per kg with 30 kg at ₹36 per kg. He sells the mixture at ₹30 per kg. What is his profit?',
          ['5%', '7%', '8%', '10%'],
          0,
          'Cost: 520 + 1,080 = 1,600. Sales: 56 × 30 = 1,680. 80 ÷ 1,600 = 5%.',
          { level: 'exam' }
        ),
        mc(
          'A traveller covers 61 km in 9 hours, partly on foot at 4 km/h and partly by cycle at 9 km/h. How far does he walk?',
          ['16 km', '20 km', '45 km', '12 km'],
          0,
          'All on foot he would cover 36 km. The extra 25 km comes from 25 ÷ 5 = 5 hours of cycling. He walks for 4 hours: 16 km.',
          { level: 'exam' }
        ),
        mc(
          'A man invests ₹10,000, part of it at 8% a year and the rest at 11%. His total interest for the year is ₹920. How much is invested at 11%?',
          ['₹4,000', '₹6,000', '₹3,000', '₹5,000'],
          0,
          'All at 8% would earn 800. The extra 120 comes from 3% of the second part. 120 ÷ 0.03 = 4,000.',
          { level: 'exam' }
        ),
        mc(
          'Milk costs a dairyman ₹48 per litre, and water is free. In what ratio should he mix water and milk so that he gains 20% by selling the mixture at ₹48 per litre?',
          ['1 : 5', '1 : 4', '1 : 6', '1 : 20'],
          0,
          'The mixture should cost him 48 ÷ 1.2 = 40 per litre. Water : milk = (48 − 40) : (40 − 0) = 1 : 5.',
          { level: 'exam' }
        ),
        mc(
          'A grocer mixes coffee at ₹600 per kg and ₹650 per kg, sells the blend at ₹682 per kg and gains 10%. In what ratio did he mix the cheaper and the dearer coffee?',
          ['3 : 2', '2 : 3', '3 : 1', '32 : 82'],
          0,
          'The blend costs 682 ÷ 1.1 = 620. The ratio is (650 − 620) : (620 − 600) = 3 : 2.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'changing',
      title: 'Adding water or a pure liquid',
      formulas: [
        { label: 'Adding water', text: 'The amount of milk (or acid) does not change' },
        { label: 'Adding pure liquid', text: 'The amount of water does not change' },
        { label: 'Evaporation', text: 'Only water leaves, so the salt stays the same' },
        { label: 'Removing some mixture', text: 'Both liquids leave in the same ratio in which they are mixed' },
      ],
      example: {
        question: '45 L of a mixture has milk and water in the ratio 4 : 1. How much water makes it 3 : 2?',
        steps: [
          'Milk is 36 L and water is 9 L.',
          '36 : 24 is 3 : 2, so add 24 − 9 = 15 L.',
        ],
        answer: '15 L',
      },
      questions: [
        mc(
          '80 L of a mixture has milk and water in the ratio 5 : 3. How much water makes it 1 : 1?',
          ['20 L', '10 L', '15 L', '30 L'],
          0,
          'Milk is 50 L and water 30 L, so add 20 L.'
        ),
        mc(
          '3 L of water is added to 15 L of a 20% alcohol solution. What is the new strength?',
          ['16.67%', '15%', '17%', '18%'],
          0,
          'Alcohol is 3 L in 18 L, which is 16.67%.'
        ),
        mc(
          'How much pure acid must be added to 25 L of a 40% solution to make it 50%?',
          ['5 L', '4 L', '10 L', '8 L'],
          0,
          'Water is 15 L and must be half, so the total is 30 L. Add 5 L.'
        ),
        mc(
          'How much water must evaporate from 60 L of a 5% salt solution to make it 8%?',
          ['22.5 L', '20 L', '24 L', '37.5 L'],
          0,
          'Salt is 3 L. 3 ÷ 0.08 = 37.5 L is left, so 22.5 L evaporates.'
        ),
        mc(
          '729 ml of a mixture contains milk and water in the ratio 7 : 2. How much more water must be added to make the ratio 7 : 3?',
          ['81 ml', '71 ml', '162 ml', '60 ml'],
          0,
          'Milk is 567 ml and water is 162 ml. Milk stays the same, so water must be 567 × 3/7 = 243. 243 − 162 = 81.',
          { level: 'exam' }
        ),
        mc(
          'A can holds 40 litres of milk and water in the ratio 3 : 1. A person takes out 8 litres of the mixture and pours in 8 litres of water. What is the new ratio of milk to water?',
          ['3 : 2', '11 : 9', '2 : 1', '5 : 3'],
          0,
          '8 litres of mixture has 6 of milk and 2 of water. Milk is 30 − 6 = 24 and water is 10 − 2 + 8 = 16. The ratio is 3 : 2.',
          { level: 'exam' }
        ),
        mc(
          'Sea water has 5% salt by weight. How many kilograms of fresh water must be added to 40 kg of sea water so that it has only 2% salt?',
          ['60 kg', '40 kg', '50 kg', '100 kg'],
          0,
          'The salt is 2 kg. For 2%, the total must be 2 ÷ 0.02 = 100 kg. 100 − 40 = 60.',
          { level: 'exam' }
        ),
        mc(
          'An alloy weighing 20 kg is 40% copper. How much pure copper must be melted into it to make it 60% copper?',
          ['10 kg', '4 kg', '8 kg', '12 kg'],
          0,
          'The other metal stays at 12 kg and must be 40% of the total. 12 ÷ 0.4 = 30, so add 10 kg.',
          { level: 'exam' }
        ),
        mc(
          'A can contains liquids A and B in the ratio 7 : 5. When 9 litres of the mixture are drawn off and replaced with B, the ratio becomes 7 : 9. How many litres of A were in the can at first?',
          ['21', '28', '36', '14'],
          0,
          'With 36 litres there are 21 of A and 15 of B. Removing 9 leaves 15.75 and 11.25. Adding 9 of B makes 20.25, and 15.75 : 20.25 = 7 : 9. So A was 21.',
          { level: 'exam' }
        ),
        mc(
          '8 litres of a solution contain 25% alcohol. First 4 litres of water and then 3 litres of pure alcohol are poured in. What is the strength of the solution now?',
          ['33.33%', '25%', '41.67%', '30%'],
          0,
          'Alcohol is 2 + 3 = 5 litres in 8 + 4 + 3 = 15 litres. 5 ÷ 15 = 33.33%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'two-mixtures',
      title: 'Mixing two mixtures',
      formulas: [
        { label: 'Follow one liquid', text: 'Find the fraction of one liquid in each vessel, then add' },
        { label: 'Equal volumes', text: 'Take the average of the two fractions' },
        { label: 'Find the mixing ratio', text: 'Use alligation on the two fractions' },
      ],
      example: {
        question: 'Vessel A has milk and water 3 : 1 and vessel B has 1 : 1. Equal amounts are mixed. What is the new ratio?',
        steps: [
          'Milk: 3/4 and 1/2. Average = 5/8.',
          'Milk : water = 5 : 3.',
        ],
        answer: '5 : 3',
      },
      questions: [
        mc(
          '30 L of a 20% solution is mixed with 20 L of a 45% solution. What is the strength of the mixture?',
          ['30%', '28%', '32%', '35%'],
          0,
          '(6 + 9) ÷ 50 = 30%.'
        ),
        mc(
          'Equal amounts of two mixtures with milk and water 1 : 2 and 2 : 3 are combined. What is the new ratio of milk to water?',
          ['11 : 19', '3 : 5', '2 : 5', '19 : 11'],
          0,
          '(1/3 + 2/5) ÷ 2 = 11/30, so 11 : 19.'
        ),
        mc(
          '8 kg of an alloy with gold and copper 5 : 3 is melted with 8 kg of one with 1 : 3. What is the ratio of gold to copper now?',
          ['7 : 9', '9 : 7', '6 : 10', '3 : 4'],
          0,
          'Gold: 5 + 2 = 7 kg. Copper: 3 + 6 = 9 kg. Ratio 7 : 9.'
        ),
        mc(
          'In what ratio should 40% and 70% solutions be mixed to get a 50% solution?',
          ['2 : 1', '1 : 2', '3 : 1', '3 : 2'],
          0,
          '(70 − 50) : (50 − 40) = 20 : 10 = 2 : 1.'
        ),
        mc(
          'Vessel P has milk and water in the ratio 4 : 1, and vessel Q has them in the ratio 3 : 2. In what ratio should P and Q be mixed so that the new mixture is 65% milk?',
          ['1 : 3', '3 : 1', '1 : 2', '2 : 3'],
          0,
          'P is 80% milk and Q is 60%. (65 − 60) : (80 − 65) = 5 : 15 = 1 : 3.',
          { level: 'exam' }
        ),
        mc(
          'Three glasses of the same size are full of milk and water mixtures in the ratios 2 : 1, 3 : 1 and 1 : 1. All three are emptied into one jug. What is the ratio of milk to water in the jug?',
          ['23 : 13', '2 : 1', '11 : 6', '3 : 2'],
          0,
          'Milk: 2/3 + 3/4 + 1/2 = 23/12. Water: 3 − 23/12 = 13/12. The ratio is 23 : 13.',
          { level: 'exam' }
        ),
        mc(
          'A 3-litre can is two-thirds milk and a 5-litre can is three-fifths milk. The rest of each can is water. Both are emptied into a 10-litre bucket, which is then filled to the top with water. What percent of the bucket is milk?',
          ['50%', '62.5%', '63.33%', '60%'],
          0,
          'Milk is 2 + 3 = 5 litres in a bucket of 10 litres. That is 50%.',
          { level: 'exam' }
        ),
        mc(
          'Alloy X has gold and copper in the ratio 7 : 2, and alloy Y has them in the ratio 7 : 11. Equal weights of the two are melted together. What is the ratio of gold to copper in the new alloy?',
          ['7 : 5', '14 : 13', '5 : 7', '7 : 6'],
          0,
          'Gold: 7/9 + 7/18 = 21/18 = 7/6 out of 2. Copper: 2 − 7/6 = 5/6. The ratio is 7 : 5.',
          { level: 'exam' }
        ),
        mc(
          'A lab has 12 litres of a 15% acid solution. How many litres of a 40% acid solution must be added to get a 25% solution?',
          ['8', '6', '10', '12'],
          0,
          '(40 − 25) : (25 − 15) = 15 : 10 = 3 : 2. For 12 litres of the weak one, 8 of the strong one.',
          { level: 'exam' }
        ),
        mc(
          '10 litres from drum A, which is 30% alcohol, and 15 litres from drum B are mixed. The result is 45% alcohol. What is the strength of drum B?',
          ['55%', '60%', '50%', '65%'],
          0,
          'The mixture has 25 × 0.45 = 11.25 litres of alcohol, and 3 of them came from A. 8.25 ÷ 15 = 55%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'replacement',
      title: 'Repeated replacement',
      formulas: [
        { label: 'Left after n rounds', text: 'Initial × (1 − removed ÷ total)ⁿ' },
        { label: 'Find the amount removed', text: 'Take the root of (left ÷ initial)' },
      ],
      example: {
        question: '10 L of milk is taken from 50 L and replaced with water. This is done twice. How much milk is left?',
        steps: [
          'Each round keeps 40/50 = 4/5.',
          '50 × 4/5 × 4/5 = 32 L.',
        ],
        answer: '32 L',
      },
      questions: [
        mc(
          '20 L of milk is taken from 80 L and replaced with water, twice. How much milk is left?',
          ['45 L', '40 L', '48 L', '50 L'],
          0,
          '80 × 3/4 × 3/4 = 45 L.'
        ),
        mc(
          '6 L of milk is taken from 60 L and replaced with water, twice. How much milk is left?',
          ['48.6 L', '48 L', '49.5 L', '54 L'],
          0,
          '60 × 0.9 × 0.9 = 48.6 L.'
        ),
        mc(
          'A vessel has 64 L of milk. The same amount is taken out and replaced with water twice, leaving 36 L of milk. How much was taken out each time?',
          ['16 L', '12 L', '14 L', '18 L'],
          0,
          '36/64 = (3/4)², so 1/4 was removed each time: 16 L.'
        ),
        mc(
          '10 L of milk is taken from 40 L and replaced with water, twice. What is the ratio of milk to water?',
          ['9 : 7', '3 : 1', '9 : 16', '7 : 9'],
          0,
          'Milk left is 9/16 of the total, so 9 : 7.'
        ),
        mc(
          '8 litres are drawn from a cask full of juice and replaced with water. This is done three more times. The ratio of juice left to water is now 16 : 65. How much does the cask hold?',
          ['24 litres', '18 litres', '32 litres', '36 litres'],
          0,
          'Juice left is 16/81 = (2/3)⁴ of the cask. So each time 1/3 was removed, and 8 litres is 1/3 of 24.',
          { level: 'exam' }
        ),
        mc(
          'A drum has 60 litres of milk. A quarter of it is replaced with water, and then one-third of the mixture is replaced with water. How much milk is left?',
          ['30 litres', '25 litres', '35 litres', '40 litres'],
          0,
          '60 × 3/4 × 2/3 = 30.',
          { level: 'exam' }
        ),
        mc(
          'From 50 litres of pure honey, 10% is removed and replaced with syrup. This is done three times in all. How much honey is left?',
          ['36.45 litres', '35 litres', '40.5 litres', '36.5 litres'],
          0,
          '50 × 0.9 × 0.9 × 0.9 = 36.45.',
          { level: 'exam' }
        ),
        mc(
          'A tank is full of milk. Each day 20% of its contents are taken out and replaced with water. After how many days does milk first make up less than half of the tank?',
          ['4', '2', '3', '5'],
          0,
          '0.8 × 0.8 × 0.8 = 0.512 is still over half. The next day it is 0.4096. So it takes 4 days.',
          { level: 'exam' }
        ),
        mc(
          'A tank holds 80 litres of milk and water in the ratio 3 : 1. 20 litres of the mixture are taken out and replaced with pure milk. What is the new ratio of milk to water?',
          ['13 : 3', '4 : 1', '3 : 1', '9 : 2'],
          0,
          'Milk: 60 − 15 + 20 = 65. Water: 20 − 5 = 15. The ratio is 13 : 3.',
          { level: 'exam' }
        ),
        mc(
          '9 litres are drawn from a cask full of wine, and it is filled up with water. Then 9 litres of the mixture are drawn, and it is filled up with water again. The ratio of wine to water is now 16 : 9. How many litres does the cask hold?',
          ['45', '36', '54', '25'],
          0,
          'Wine left is 16/25 = (4/5)². Each time 1/5 was removed, and 9 litres is 1/5 of 45.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'interest': [
    {
      slug: 'simple',
      title: 'Simple interest',
      formulas: [
        { label: 'Simple interest', text: 'SI = P × R × T ÷ 100' },
        { label: 'Amount', text: 'P + SI' },
        { label: 'Yearly interest', text: 'It is the same every year, so differences between amounts give it directly' },
        { label: 'n times in T years', text: 'Rate = (n − 1) × 100 ÷ T' },
      ],
      example: {
        question: 'What is the simple interest on ₹5,000 at 8% a year for 3 years?',
        steps: [
          'One year: 8% of 5,000 = 400.',
          'Three years: 400 × 3 = 1,200.',
        ],
        answer: '₹1,200',
      },
      questions: [
        mc(
          'What is the simple interest on ₹6,000 at 7% a year for 4 years?',
          ['₹1,680', '₹1,540', '₹1,860', '₹2,400'],
          0,
          '420 a year × 4 = 1,680.'
        ),
        mc(
          'At what rate does ₹4,000 earn ₹1,200 simple interest in 5 years?',
          ['6%', '5%', '8%', '12%'],
          0,
          '₹240 a year on ₹4,000 is 6%.'
        ),
        mc(
          'At simple interest a sum becomes ₹5,200 in 2 years and ₹5,800 in 4 years. What is the sum?',
          ['₹4,600', '₹4,400', '₹4,800', '₹5,000'],
          0,
          'Two years earn ₹600, so the sum is 5,200 − 600 = 4,600.'
        ),
        mc(
          'In how many years does a sum become three times itself at 10% simple interest?',
          ['20 years', '10 years', '15 years', '30 years'],
          0,
          'The interest must be 200% of the sum. 200 ÷ 10 = 20.'
        ),
        mc(
          'A man lends ₹8,000, part of it to A at 5% a year and the rest to B at 8% a year. He earns ₹490 simple interest in one year. How much did he lend to B?',
          ['₹3,000', '₹5,000', '₹3,500', '₹4,000'],
          0,
          'All at 5% would earn 400. The extra 90 is 3% of B’s part. 90 ÷ 0.03 = 3,000.',
          { level: 'exam' }
        ),
        mc(
          'A sum is lent at simple interest for 3 years. If the rate had been 2% higher, it would have earned ₹360 more. What is the sum?',
          ['₹6,000', '₹18,000', '₹9,000', '₹5,400'],
          0,
          '2% for 3 years is 6% of the sum. 360 ÷ 0.06 = 6,000.',
          { level: 'exam' }
        ),
        mc(
          'Vikram borrows ₹5,000 for 2 years at 4% simple interest and at once lends it to a friend at 6 1/4% simple interest for the same 2 years. How much does he gain in all?',
          ['₹225', '₹112.5', '₹450', '₹250'],
          0,
          'He gains 2.25% a year. 5,000 × 0.0225 × 2 = 225.',
          { level: 'exam' }
        ),
        mc(
          'The simple interest on a sum is 16/25 of the sum. The yearly rate percent and the number of years are the same number. What is the rate?',
          ['8%', '4%', '16%', '6%'],
          0,
          'R × R ÷ 100 = 16/25, so R × R = 64 and R = 8%.',
          { level: 'exam' }
        ),
        mc(
          'At simple interest, a sum becomes ₹9,800 in 5 years and ₹12,005 in 8 years. What is the yearly rate of interest?',
          ['12%', '8%', '10%', '15%'],
          0,
          'Three years earn 2,205, so one year earns 735. The sum is 9,800 − 3,675 = 6,125. 735 ÷ 6,125 = 12%.',
          { level: 'exam' }
        ),
        mc(
          '₹2,379 is divided into three parts. At 5% simple interest, the first part after 2 years, the second after 3 years and the third after 4 years all grow to the same amount. What is the first part?',
          ['₹828', '₹793', '₹759', '₹792'],
          0,
          'The parts grow to 110%, 115% and 120%, so they are in the ratio 1/110 : 1/115 : 1/120 = 276 : 264 : 253. The first is 2,379 × 276/793 = 828.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'compound',
      title: 'Compound interest',
      formulas: [
        { label: 'Amount', text: 'A = P × (1 + R/100)ᵀ' },
        { label: 'Interest', text: 'A − P' },
        { label: 'Different rates each year', text: 'Multiply the factors one after another' },
        { label: 'Squares and cubes to know', text: '1.1² = 1.21, 1.1³ = 1.331, 1.2² = 1.44, 1.05² = 1.1025' },
        { label: 'Consecutive years', text: 'Rate = (later amount − earlier amount) ÷ earlier amount × 100' },
        { label: 'Equal yearly payments', text: 'Loan = x ÷ (1 + R/100) + x ÷ (1 + R/100)² + …' },
      ],
      example: {
        question: 'What is the compound interest on ₹8,000 at 10% a year for 2 years?',
        steps: [
          'Amount = 8,000 × 1.21 = 9,680.',
          'Interest = 9,680 − 8,000 = 1,680.',
        ],
        answer: '₹1,680',
      },
      questions: [
        mc(
          'What does ₹5,000 become in 2 years at 20% compound interest?',
          ['₹7,200', '₹7,000', '₹6,800', '₹7,500'],
          0,
          '5,000 × 1.44 = 7,200.'
        ),
        mc(
          'What is the compound interest on ₹20,000 for 2 years if the rate is 5% in the first year and 10% in the second?',
          ['₹3,100', '₹3,000', '₹3,200', '₹2,900'],
          0,
          '20,000 × 1.05 × 1.1 = 23,100, so the interest is 3,100.'
        ),
        mc(
          'What sum becomes ₹12,100 in 2 years at 10% compound interest?',
          ['₹10,000', '₹9,680', '₹10,200', '₹11,000'],
          0,
          '12,100 ÷ 1.21 = 10,000.'
        ),
        mc(
          'At what yearly compound rate does ₹2,500 become ₹3,600 in 2 years?',
          ['20%', '18%', '22%', '25%'],
          0,
          '3,600 ÷ 2,500 = 1.44 = 1.2², so 20%.'
        ),
        mc(
          'At compound interest, a deposit is worth ₹2,400 after 3 years and ₹2,520 after 4 years. What is the yearly rate?',
          ['5%', '4%', '6%', '12%'],
          0,
          'The ₹2,400 earns ₹120 in one year. 120 ÷ 2,400 = 5%.',
          { level: 'exam' }
        ),
        mc(
          'A loan of ₹2,550 is repaid in two equal yearly payments at 4% compound interest. How much is each payment?',
          ['₹1,352', '₹1,275', '₹1,326', '₹1,377'],
          0,
          'After year 1 he owes 2,550 × 1.04 = 2,652. Paying 1,352 leaves 1,300. That grows to 1,300 × 1.04 = 1,352, which the second payment clears.',
          { level: 'exam' }
        ),
        mc(
          'In how many years will ₹4,000 become ₹4,630.50 at 5% compound interest?',
          ['3', '2', '4', '5'],
          0,
          '4,630.50 ÷ 4,000 = 1.157625 = 1.05³, so it takes 3 years.',
          { level: 'exam' }
        ),
        mc(
          'Sneha deposits ₹10,000 at 10% compound interest. At the end of the first year she takes out ₹1,000 and leaves the rest. How much is in the account at the end of the second year?',
          ['₹11,000', '₹11,100', '₹12,100', '₹10,900'],
          0,
          'After one year she has 11,000, and 10,000 after the withdrawal. 10,000 × 1.1 = 11,000.',
          { level: 'exam' }
        ),
        mc(
          '₹10,000 is invested for 3 years at 10% compound interest. How much interest is earned in the third year alone?',
          ['₹1,210', '₹1,000', '₹1,100', '₹3,310'],
          0,
          'After 2 years it is 12,100. 10% of 12,100 = 1,210.',
          { level: 'exam' }
        ),
        mc(
          '₹1,301 is split between A and B. At 4% compound interest, A’s share after 7 years equals B’s share after 9 years. What is A’s share?',
          ['₹676', '₹625', '₹650', '₹651'],
          0,
          'A’s share is 1.04² = 676/625 times B’s share. 676 + 625 = 1,301, so A gets 676.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'half-yearly',
      title: 'Half-yearly and quarterly',
      formulas: [
        { label: 'Half-yearly', text: 'Use half the rate and twice the periods' },
        { label: 'Quarterly', text: 'Use a quarter of the rate and four times the periods' },
        { label: 'Why more often pays more', text: 'More periods in a year means slightly more interest' },
      ],
      example: {
        question: '₹10,000 is kept for 1 year at 10%, compounded half-yearly. What is the interest?',
        steps: [
          'Use 5% for 2 periods.',
          '10,000 × 1.1025 = 11,025, so the interest is 1,025.',
        ],
        answer: '₹1,025',
      },
      questions: [
        mc(
          '₹8,000 is kept for 1 year at 20%, compounded half-yearly. What is the interest?',
          ['₹1,680', '₹1,600', '₹1,720', '₹1,760'],
          0,
          '10% for 2 periods: 8,000 × 1.21 = 9,680. Interest = 1,680.'
        ),
        mc(
          '₹16,000 is kept for 6 months at 20%, compounded quarterly. What is the amount?',
          ['₹17,640', '₹17,600', '₹17,680', '₹17,200'],
          0,
          '5% for 2 periods: 16,000 × 1.1025 = 17,640.'
        ),
        mc(
          'What yearly rate gives the same interest as 20% compounded half-yearly?',
          ['21%', '20%', '22%', '24%'],
          0,
          '10% twice: 10 + 10 + 1 = 21%.'
        ),
        mc(
          '₹1,000 is kept for 18 months at 20%, compounded half-yearly. What is the amount?',
          ['₹1,331', '₹1,300', '₹1,310', '₹1,320'],
          0,
          '10% for 3 periods: 1,000 × 1.331 = 1,331.'
        ),
        mc(
          'Bank P pays 12% a year, compounded once a year. Bank Q pays 12% a year, compounded every six months. How much more does Bank Q pay on ₹10,000 kept for one year?',
          ['₹36', '₹0', '₹60', '₹72'],
          0,
          'Bank Q: 10,000 × 1.06 × 1.06 = 11,236. Bank P: 11,200. The difference is 36.',
          { level: 'exam' }
        ),
        mc(
          'What is the compound interest on ₹40,000 for 18 months at 10% a year, compounded half-yearly?',
          ['₹6,305', '₹6,000', '₹6,200', '₹6,400'],
          0,
          '5% for 3 periods: 40,000 × 1.157625 = 46,305. The interest is 6,305.',
          { level: 'exam' }
        ),
        mc(
          'In how many years will ₹1,000 become ₹1,331 at 20% a year, compounded half-yearly?',
          ['1.5', '3', '2', '1'],
          0,
          '1.331 = 1.1³, so it takes 3 half-years, which is 1.5 years.',
          { level: 'exam' }
        ),
        mc(
          'Find the compound interest on ₹62,500 for 9 months at 16% a year, compounded quarterly.',
          ['₹7,804', '₹7,500', '₹7,650', '₹7,904'],
          0,
          '4% for 3 quarters: 62,500 × 1.124864 = 70,304. The interest is 7,804.',
          { level: 'exam' }
        ),
        mc(
          'A sum kept for one year at 8%, compounded half-yearly, earns ₹4,080. What is the sum?',
          ['₹50,000', '₹51,000', '₹48,000', '₹52,000'],
          0,
          '4% twice is 4 + 4 + 0.16 = 8.16%. 4,080 ÷ 0.0816 = 50,000.',
          { level: 'exam' }
        ),
        mc(
          'Ravi puts ₹20,000 for one year in a scheme at 20% compounded half-yearly. Mani puts ₹20,000 in one at 20% simple interest. How much more does Ravi earn?',
          ['₹200', '₹0', '₹100', '₹400'],
          0,
          'Ravi: 20,000 × 1.21 = 24,200. Mani: 24,000. The difference is 200.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'ci-si',
      title: 'Difference between CI and SI',
      formulas: [
        { label: 'CI − SI, 1 year', text: 'No difference' },
        { label: 'CI − SI, 2 years', text: 'CI − SI = P × (R/100)²' },
        { label: 'CI − SI, 3 years', text: 'CI − SI = P × (R/100)² × (3 + R/100)' },
      ],
      example: {
        question: 'What is the difference between CI and SI on ₹10,000 for 2 years at 5%?',
        steps: [
          '10,000 × (5/100)²',
          '= 10,000 × 0.0025 = 25.',
        ],
        answer: '₹25',
      },
      questions: [
        mc(
          'What is the difference between CI and SI on ₹15,000 for 2 years at 10%?',
          ['₹150', '₹100', '₹120', '₹300'],
          0,
          '15,000 × 0.01 = 150.'
        ),
        mc(
          'The difference between CI and SI on a sum for 2 years at 5% is ₹20. What is the sum?',
          ['₹8,000', '₹4,000', '₹6,000', '₹10,000'],
          0,
          'P × 0.0025 = 20, so P = 8,000.'
        ),
        mc(
          'What is the difference between CI and SI on ₹1,000 for 3 years at 10%?',
          ['₹31', '₹10', '₹30', '₹33'],
          0,
          '1,000 × 0.01 × 3.1 = 31.'
        ),
        mc(
          'For 2 years, the SI on a sum is ₹800 and the CI is ₹840. What is the rate?',
          ['10%', '5%', '8%', '20%'],
          0,
          'One year’s interest is ₹400, and the extra ₹40 is interest on it. 40 ÷ 400 = 10%.'
        ),
        mc(
          'The difference between compound and simple interest on a sum for 3 years at 5% is ₹61. What is the sum?',
          ['₹8,000', '₹6,100', '₹8,133', '₹24,400'],
          0,
          'The difference is P × 0.0025 × 3.05 = P × 0.007625. 61 ÷ 0.007625 = 8,000.',
          { level: 'exam' }
        ),
        mc(
          'The simple interest on a certain sum for 3 years at 8% is half the compound interest on ₹4,000 for 2 years at 10%. What is the sum?',
          ['₹1,750', '₹1,650', '₹1,840', '₹3,500'],
          0,
          'The compound interest is 840, and half of it is 420. 420 ÷ 0.24 = 1,750.',
          { level: 'exam' }
        ),
        mc(
          'For 2 years at the same rate, the simple interest on a sum is ₹400 and the compound interest is ₹410. What is the sum?',
          ['₹4,000', '₹2,000', '₹5,000', '₹8,000'],
          0,
          'One year’s simple interest is 200, and the extra 10 is interest on it, so the rate is 10 ÷ 200 = 5%. 200 ÷ 0.05 = 4,000.',
          { level: 'exam' }
        ),
        mc(
          'A and B each invest ₹12,000 for 2 years at 10%. A gets simple interest. B gets compound interest but pays 10% of that interest as a fee. How much more does A finally earn?',
          ['₹132', '₹0', '₹120', '₹252'],
          0,
          'A earns 2,400. B earns 12,000 × 0.21 = 2,520 and keeps 2,520 × 0.9 = 2,268. 2,400 − 2,268 = 132.',
          { level: 'exam' }
        ),
        mc(
          'On a certain sum at 8%, the interest for the second year is ₹16 more under compound interest than under simple interest. What is the sum?',
          ['₹2,500', '₹200', '₹2,000', '₹3,200'],
          0,
          'The extra is interest on the first year’s interest: P × 0.08 × 0.08 = 16. 16 ÷ 0.0064 = 2,500.',
          { level: 'exam' }
        ),
        mc(
          'For 2 years, the difference between compound and simple interest is exactly 1/100 of the sum. What is the yearly rate?',
          ['10%', '1%', '5%', '20%'],
          0,
          '(R/100)² = 1/100, so R/100 = 1/10 and the rate is 10%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'growing',
      title: 'Doubling and growing',
      formulas: [
        { label: 'Simple interest', text: 'Doubles in 100 ÷ R years. The gain is the same every period' },
        { label: 'Compound interest', text: 'Doubles in n years → 4 times in 2n, 8 times in 3n' },
      ],
      example: {
        question: 'A sum doubles in 6 years at compound interest. In how many years is it 4 times?',
        steps: [
          '4 = 2 × 2, so it doubles twice.',
          '2 × 6 = 12.',
        ],
        answer: '12 years',
      },
      questions: [
        mc(
          'A sum doubles in 4 years at compound interest. In how many years is it 16 times?',
          ['16 years', '8 years', '12 years', '32 years'],
          0,
          '16 = 2⁴, so 4 × 4 = 16.'
        ),
        mc(
          'A sum doubles in 7 years at simple interest. In how many years is it 4 times?',
          ['21 years', '14 years', '28 years', '35 years'],
          0,
          'It gains one full sum every 7 years. It needs 3 more sums: 21 years.'
        ),
        mc(
          'A sum becomes 3 times in 5 years at compound interest. In how many years is it 27 times?',
          ['15 years', '10 years', '45 years', '25 years'],
          0,
          '27 = 3³, so 3 × 5 = 15.'
        ),
        mc(
          'At what simple interest rate does a sum double in 20 years?',
          ['5%', '4%', '8%', '10%'],
          0,
          '100 ÷ 20 = 5%.'
        ),
        mc(
          'At compound interest, a sum becomes 8 times itself in 9 years. In how many years does it become 4 times itself?',
          ['6', '4', '5', '3'],
          0,
          '8 = 2³, so it doubles every 3 years. 4 = 2², which takes 6 years.',
          { level: 'exam' }
        ),
        mc(
          '₹2,000 grows to ₹4,000 in 5 years at compound interest. What will it be after 15 years in all?',
          ['₹16,000', '₹8,000', '₹12,000', '₹6,000'],
          0,
          'It doubles every 5 years: 2,000 → 4,000 → 8,000 → 16,000.',
          { level: 'exam' }
        ),
        mc(
          'At simple interest, a sum becomes 7/4 of itself in 5 years. What is the yearly rate?',
          ['15%', '12%', '20%', '35%'],
          0,
          'The interest is 3/4, or 75%, of the sum in 5 years. 75 ÷ 5 = 15%.',
          { level: 'exam' }
        ),
        mc(
          'Two equal sums are invested at simple interest. The first doubles in 8 years and the second in 12 years. What is the ratio of their values after 24 years?',
          ['4 : 3', '3 : 2', '2 : 1', '5 : 4'],
          0,
          'The first gains 3 times itself and becomes 4 times. The second gains 2 times itself and becomes 3 times. The ratio is 4 : 3.',
          { level: 'exam' }
        ),
        mc(
          'At simple interest a sum becomes three times itself in 16 years. In how many years does it double?',
          ['8', '10', '12', '4'],
          0,
          'In 16 years it gains 2 times itself. It gains 1 times itself in 16 ÷ 2 = 8 years.',
          { level: 'exam' }
        ),
        mc(
          '₹5,000 becomes ₹6,000 in 4 years at compound interest. What will it become after 8 years in all?',
          ['₹7,200', '₹7,000', '₹7,500', '₹8,640'],
          0,
          'Every 4 years it is multiplied by 1.2. 6,000 × 1.2 = 7,200.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'time-work': [
    {
      slug: 'together',
      title: 'Working together',
      formulas: [
        { label: 'One day’s work', text: 'If a job takes n days, one day does 1/n' },
        { label: 'Two people', text: 'ab ÷ (a + b) days' },
        { label: 'LCM method', text: 'Take the LCM of the days as total work, then add the rates' },
        { label: 'Three pairs', text: 'Add the rates of the three pairs and divide by 2 to get all three together' },
        { label: 'Extra time each', text: 'If A alone takes x more and B alone y more than both together, the time together is √(x × y)' },
      ],
      example: {
        question: 'A takes 10 days and B takes 15 days. How long do they take together?',
        steps: [
          'Work = 30 units. A does 3 a day and B does 2.',
          '30 ÷ 5 = 6.',
        ],
        answer: '6 days',
      },
      questions: [
        mc(
          'A takes 20 days and B takes 30 days. How long do they take together?',
          ['12 days', '10 days', '15 days', '25 days'],
          0,
          'Work = 60 units. 3 + 2 = 5 a day, so 12 days.'
        ),
        mc(
          'A, B and C take 10, 12 and 15 days. How long do they take together?',
          ['4 days', '3 days', '5 days', '6 days'],
          0,
          'Work = 60 units. 6 + 5 + 4 = 15 a day, so 4 days.'
        ),
        mc(
          'A and B together take 12 days. A alone takes 20 days. How long does B take alone?',
          ['30 days', '24 days', '32 days', '28 days'],
          0,
          'Work = 60 units. Together 5 a day, A does 3, so B does 2. 60 ÷ 2 = 30.'
        ),
        mc(
          'A and B take 12 days, B and C take 15, and A and C take 20. How long do all three take together?',
          ['10 days', '5 days', '8 days', '12 days'],
          0,
          'Work = 60 units. 5 + 4 + 3 = 12 counts everyone twice, so 6 a day. 60 ÷ 6 = 10.'
        ),
        mc(
          'Anu can type 75 pages in 25 hours. Anu and Binod together can type 135 pages in 27 hours. In how many hours can Binod alone type 42 pages?',
          ['21', '14', '18', '24'],
          0,
          'Anu types 3 pages an hour and together they type 5. Binod types 2, so he needs 42 ÷ 2 = 21 hours.',
          { level: 'exam' }
        ),
        mc(
          'A does one-third of a job in 5 days, and B does two-fifths of the same job in 10 days. How many days will they take to do the whole job together?',
          ['9 3/8', '7 1/2', '10', '12 1/2'],
          0,
          'A needs 15 days and B needs 25. Work = 75 units and they do 5 + 3 = 8 a day. 75 ÷ 8 = 9 3/8.',
          { level: 'exam' }
        ),
        mc(
          'A does as much work in a day as B and C do together. A and B together finish a job in 10 days, and C alone needs 50 days. In how many days can B alone finish it?',
          ['25', '20', '30', '40'],
          0,
          'All three do 1/10 + 1/50 = 6/50 a day, and A does half of it, 3/50. B does 5/50 − 3/50 = 2/50, so B needs 25 days.',
          { level: 'exam' }
        ),
        mc(
          'Working alone, A needs 8 hours more than A and B together need for a job. B alone needs 4 1/2 hours more than they need together. How many hours do they need together?',
          ['6', '5', '4', '12'],
          0,
          'Try 6 hours: A alone needs 14 and B alone 10 1/2. 1/14 + 2/21 = 7/42 = 1/6, so 6 is right.',
          { level: 'exam' }
        ),
        mc(
          'Machine P fills 40 bottles in 5 minutes, and machine Q fills 45 bottles in 3 minutes. An order of 1,150 bottles is started on both machines together. How many minutes will it take?',
          ['50', '46', '54', '108'],
          0,
          'P fills 8 a minute and Q fills 15. 1,150 ÷ 23 = 50.',
          { level: 'exam' }
        ),
        mc(
          'A can finish a job in 7 days working 9 hours a day, and B can finish it in 6 days working 7 hours a day. In how many days can they finish it together, working 8 hours 24 minutes a day?',
          ['3', '4', '5', '6'],
          0,
          'A needs 63 hours and B needs 42. Together they need 63 × 42 ÷ 105 = 25.2 hours. 25.2 ÷ 8.4 = 3.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'efficiency',
      title: 'Efficiency',
      formulas: [
        { label: 'Twice as fast', text: 'Takes half the time' },
        { label: 'Efficiency a : b', text: 'Times are b : a' },
        { label: 'x% more efficient', text: 'Rates are (100 + x) : 100' },
      ],
      example: {
        question: 'A is twice as fast as B. Together they take 8 days. How long does A take alone?',
        steps: [
          'A does 2 units a day and B does 1. Work = 3 × 8 = 24.',
          '24 ÷ 2 = 12.',
        ],
        answer: '12 days',
      },
      questions: [
        mc(
          'A is three times as fast as B and takes 24 days less. How long do they take together?',
          ['9 days', '8 days', '12 days', '18 days'],
          0,
          'A takes 12 days and B takes 36. Work = 36 units, 3 + 1 = 4 a day, so 9 days.'
        ),
        mc(
          'A is 50% more efficient than B. B takes 18 days. How long does A take?',
          ['12 days', '9 days', '10 days', '15 days'],
          0,
          '18 ÷ 1.5 = 12.'
        ),
        mc(
          'A is 25% more efficient than B and takes 20 days. How long does B take?',
          ['25 days', '15 days', '16 days', '24 days'],
          0,
          '20 × 1.25 = 25.'
        ),
        mc(
          'A does half of what B does in 3/4 of the time. Together they take 18 days. How long does B take alone?',
          ['30 days', '24 days', '40 days', '45 days'],
          0,
          'A’s rate is (1/2) ÷ (3/4) = 2/3 of B’s. B alone: 18 × 5/3 = 30.'
        ),
        mc(
          'A works twice as fast as B, and B works twice as fast as C. All three together finish a job in 4 days. How many days would C need alone?',
          ['28', '16', '20', '24'],
          0,
          'C does 1 unit a day, B does 2 and A does 4, which is 7 in all. The work is 28 units, so C needs 28 days.',
          { level: 'exam' }
        ),
        mc(
          'A is 30% more efficient than B, and B alone can do a job in 23 days. In how many days can they do it together?',
          ['10', '11', '13', '9'],
          0,
          'If B does 1 unit a day, A does 1.3. 23 ÷ 2.3 = 10.',
          { level: 'exam' }
        ),
        mc(
          'A skilled worker does in 6 hours what a trainee does in 9 hours. The skilled worker alone can finish an order in 10 days. How many days will it take if two trainees also work with him?',
          ['4 2/7', '3 3/4', '5', '6'],
          0,
          'A trainee works at 2/3 of the skilled rate. The total rate is 1 + 4/3 = 7/3. 10 ÷ 7/3 = 30/7 = 4 2/7.',
          { level: 'exam' }
        ),
        mc(
          'The speeds at which A, B and C work are in the ratio 3 : 4 : 5. C alone takes 24 days to finish a project. How many days will all three take together?',
          ['10', '8', '12', '14'],
          0,
          'The work is 24 × 5 = 120 units. Together they do 3 + 4 + 5 = 12 a day. 120 ÷ 12 = 10.',
          { level: 'exam' }
        ),
        mc(
          'A takes twice as long as B and three times as long as C to do a job. All three together finish it in 2 days. How many days would B take alone?',
          ['6', '4', '12', '8'],
          0,
          'Their rates are 1 : 2 : 3, which is 6 units a day. The work is 12 units. B needs 12 ÷ 2 = 6.',
          { level: 'exam' }
        ),
        mc(
          'A mason lays 100 bricks on his first day. He gets more tired each day and lays 10 fewer bricks than the day before. On which day will he finish a wall of 340 bricks?',
          ['Day 4', 'Day 3', 'Day 5', 'Day 6'],
          0,
          '100 + 90 + 80 + 70 = 340, so he finishes on day 4.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'leaving',
      title: 'Joining and leaving',
      formulas: [
        { label: 'Work in stages', text: 'Total work = LCM. Take away what is done, then divide the rest by the new rate' },
        { label: 'Someone leaves x days early', text: 'Add the work they would have done in x days' },
      ],
      example: {
        question: 'A takes 10 days and B 20 days. They work together for 4 days and A leaves. How many more days does B need?',
        steps: [
          'Work = 20 units. Together 3 a day, so 12 are done.',
          '8 left ÷ 1 a day = 8.',
        ],
        answer: '8 days',
      },
      questions: [
        mc(
          'A takes 15 days and B 10 days. B works alone for 4 days and leaves. How long does A need to finish?',
          ['9 days', '6 days', '8 days', '10 days'],
          0,
          'Work = 30 units. B does 12, so 18 are left. 18 ÷ 2 = 9.'
        ),
        mc(
          'A takes 12 days and B 24 days. They start together, but A leaves 3 days before the end. How long does the job take?',
          ['10 days', '8 days', '9 days', '12 days'],
          0,
          'Work = 24 units. If A had stayed, 24 + 6 = 30 units at 3 a day = 10 days.'
        ),
        mc(
          'A takes 40 days. He works for 10 days, then B joins and they finish in 10 more days. How long does B take alone?',
          ['20 days', '15 days', '25 days', '30 days'],
          0,
          'A works 20 days and does half. B does the other half in 10 days, so the whole takes 20.'
        ),
        mc(
          'A, B and C take 6, 8 and 12 days. They start together and C leaves after 2 days. How many more days do A and B need?',
          ['6/7 days', '1 1/7 days', '2 days', '1 5/7 days'],
          0,
          'Work = 24 units. 9 a day for 2 days leaves 6. 6 ÷ 7 = 6/7 of a day.'
        ),
        mc(
          'A can do a job in 45 days and B in 40 days. They start together, but A leaves after some days, and B finishes the rest in 23 days. After how many days did A leave?',
          ['9', '8', '11', '17'],
          0,
          'B’s last 23 days do 23/40 of the job, so 17/40 was done together. Together they do 17/360 a day. 17/40 ÷ 17/360 = 9.',
          { level: 'exam' }
        ),
        mc(
          'A contractor planned to finish a road in 40 days with 100 men. After 35 days he added 100 more men, and the road was finished exactly on time. How many days late would he have been without the extra men?',
          ['5', '4', '10', '45'],
          0,
          'The road needs 100 × 35 + 200 × 5 = 4,500 man-days. 100 men would take 45 days, which is 5 days late.',
          { level: 'exam' }
        ),
        mc(
          'Printers P, Q and R can finish an order alone in 8, 10 and 12 hours. All three start together, but P breaks down after 2 hours. How many more hours do Q and R need?',
          ['2 1/11', '2 3/10', '2', '3 4/11'],
          0,
          'The order is 120 units. In 2 hours they do 2 × 37 = 74. 46 are left, and Q and R do 22 an hour. 46 ÷ 22 = 2 1/11.',
          { level: 'exam' }
        ),
        mc(
          'A, B and C can do a job alone in 20, 30 and 60 days. A starts alone, B joins him 2 days later, and C joins them 2 days after that. How many days does the job take from start to finish?',
          ['11 1/3', '10', '12 2/3', '12'],
          0,
          'The job is 60 units. If all three had started on day 1 they would have done 2 × 2 + 4 × 1 = 8 units extra. 68 ÷ 6 = 11 1/3.',
          { level: 'exam' }
        ),
        mc(
          'A can do a job in 20 days, B in 30 days and C in 60 days. A works every day, and B and C both help him on every third day. In how many days is the job finished?',
          ['15', '10', '12', '18'],
          0,
          'In 3 days they do 3/20 + 1/30 + 1/60 = 1/5 of the job. 5 × 3 = 15.',
          { level: 'exam' }
        ),
        mc(
          'A and B work together for 5 days and finish half of a job. Then A leaves, and B finishes the rest in 15 days. How many days would A need to do the whole job alone?',
          ['15', '10', '20', '30'],
          0,
          'Together they need 10 days and B alone needs 30. A does 1/10 − 1/30 = 1/15 a day, so A needs 15 days.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'alternate',
      title: 'Alternate days',
      formulas: [
        { label: 'One round', text: 'Add the work of one full turn, such as A’s day + B’s day' },
        { label: 'After the full rounds', text: 'Count the full rounds and finish the rest day by day' },
        { label: 'One step forward, one step back', text: 'Set aside the last forward step, count the full rounds before it, then add that step' },
      ],
      example: {
        question: 'A takes 6 days and B 12 days. They work on alternate days, starting with A. How long does the job take?',
        steps: [
          'Work = 12 units. Two days do 2 + 1 = 3.',
          '4 rounds of 2 days = 8 days.',
        ],
        answer: '8 days',
      },
      questions: [
        mc(
          'A takes 12 days and B 4 days. They work on alternate days, starting with A. How long does the job take?',
          ['6 days', '5 days', '7 days', '8 days'],
          0,
          'Work = 12 units. Two days do 1 + 3 = 4, so 3 rounds = 6 days.'
        ),
        mc(
          'A takes 20 days and B 30 days. They work on alternate days, starting with A. How long does the job take?',
          ['24 days', '12 days', '25 days', '26 days'],
          0,
          'Work = 60 units. Two days do 3 + 2 = 5, so 12 rounds = 24 days.'
        ),
        mc(
          'A takes 9 days and B 12 days. They work on alternate days, starting with A. How long does the job take?',
          ['10 1/4 days', '10 days', '10 1/2 days', '11 days'],
          0,
          'Work = 36 units. 5 rounds (10 days) do 35. A does the last unit in 1/4 of a day: 10 1/4 days.'
        ),
        mc(
          'A takes 16 days and B 12 days. They work on alternate days, starting with B. How long does the job take?',
          ['13 2/3 days', '14 days', '13 3/4 days', '13 1/2 days'],
          0,
          'Work = 48 units. 6 rounds (12 days) do 42 and B does 4 more. A needs 2/3 of a day for the last 2: 13 2/3 days.'
        ),
        mc(
          'A, B and C can do a job alone in 10, 12 and 15 days. They work one day each in turn, starting with A. In how many days is the job finished?',
          ['12', '4', '11', '13'],
          0,
          'The job is 60 units. Three days do 6 + 5 + 4 = 15, so 4 rounds of 3 days = 12.',
          { level: 'exam' }
        ),
        mc(
          'A, B and C can do a job alone in 11, 20 and 55 days. A works every day, with B helping on the first day, C on the second, B on the third, and so on. In how many days is the job finished?',
          ['8', '7', '9', '10'],
          0,
          'The job is 220 units. Two days do (20 + 11) + (20 + 4) = 55. 220 ÷ 55 = 4 rounds, which is 8 days.',
          { level: 'exam' }
        ),
        mc(
          'Two women can sow a field alone in 8 hours and 12 hours. They work in turns of one hour each, and the faster one starts at 9:00 am. At what time is the sowing finished?',
          ['6:30 pm', '6:00 pm', '7:00 pm', '5:30 pm'],
          0,
          'The field is 24 units. Two hours do 3 + 2 = 5. 4 rounds (8 hours) do 20, the next hour 3 more, and the last unit takes half an hour. 9.5 hours after 9:00 am is 6:30 pm.',
          { level: 'exam' }
        ),
        mc(
          'A, B and C can do a job alone in 8, 10 and 12 days. They work one day each in turn, starting with A. How many days does the job take?',
          ['9 3/5', '9', '9 1/3', '10'],
          0,
          'The job is 120 units. 3 rounds (9 days) do 3 × 37 = 111. A does the last 9 units in 9/15 = 3/5 of a day: 9 3/5 days.',
          { level: 'exam' }
        ),
        mc(
          'A builds a wall that he could finish alone in 10 days. B could pull down the whole wall in 15 days. They work on alternate days, and A starts. On which day is the wall first complete?',
          ['Day 55', 'Day 60', 'Day 54', 'Day 57'],
          0,
          'The wall is 30 units. Every 2 days add 3 − 2 = 1. After 54 days it is at 27, and A adds the last 3 on day 55.',
          { level: 'exam' }
        ),
        mc(
          'A frog at the bottom of a 30 m well climbs 3 m every day and slips back 2 m every night. On which day does it get out?',
          ['Day 28', 'Day 30', 'Day 27', 'Day 29'],
          0,
          'It gains 1 m a day. After 27 days it is at 27 m, and on day 28 it climbs the last 3 m before it can slip.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'men-days',
      title: 'Men, days and hours',
      formulas: [
        { label: 'Man-days rule', text: 'M₁ × D₁ × H₁ ÷ W₁ = M₂ × D₂ × H₂ ÷ W₂' },
        { label: 'More workers', text: 'Fewer days, when the work is the same' },
        { label: 'Men and women', text: 'Turn everyone into one kind of worker first' },
        { label: 'Food for people', text: 'People × days stays the same for the same store of food' },
      ],
      example: {
        question: '12 workers finish a job in 10 days. How long will 15 workers take?',
        steps: [
          'Total work = 12 × 10 = 120.',
          '120 ÷ 15 = 8.',
        ],
        answer: '8 days',
      },
      questions: [
        mc(
          '20 men build a wall in 18 days. How many men are needed to build it in 12 days?',
          ['30', '24', '28', '36'],
          0,
          '20 × 18 = 360, and 360 ÷ 12 = 30.'
        ),
        mc(
          '10 workers make 50 chairs in 5 days. How many chairs do 16 workers make in 10 days?',
          ['160', '80', '120', '200'],
          0,
          'One worker makes 1 chair a day. 16 × 10 = 160.'
        ),
        mc(
          'A camp has food for 40 people for 30 days. After 10 days, 10 more people join. How many more days does the food last?',
          ['16 days', '15 days', '18 days', '20 days'],
          0,
          '40 × 20 = 800 person-days left. 800 ÷ 50 = 16.'
        ),
        mc(
          '4 men or 6 women finish a job in 20 days. How long do 6 men and 11 women take?',
          ['6 days', '5 days', '8 days', '10 days'],
          0,
          '6/4 + 11/6 = 10/3 of the first group. 20 ÷ (10/3) = 6.'
        ),
        mc(
          '39 workers can repair a road in 12 days, working 5 hours a day. In how many days can 30 workers repair it, working 6 hours a day?',
          ['13', '10', '14', '15'],
          0,
          '39 × 12 × 5 = 2,340 work-hours. 2,340 ÷ 180 = 13.',
          { level: 'exam' }
        ),
        mc(
          'A fort has food for 2,000 soldiers for 54 days. After 15 days more soldiers arrive, and the food then lasts only 20 more days. How many soldiers arrived?',
          ['1,900', '3,900', '1,500', '2,050'],
          0,
          'Food for 2,000 × 39 = 78,000 soldier-days is left. 78,000 ÷ 20 = 3,900 soldiers are now there, so 1,900 arrived.',
          { level: 'exam' }
        ),
        mc(
          'A firm must build 10 km of road in 200 days and employs 100 men. After 80 days only 2.5 km is ready. How many extra men must it employ to finish on time?',
          ['100', '200', '50', '150'],
          0,
          '2.5 km took 100 × 80 = 8,000 man-days, so 7.5 km needs 24,000. 24,000 ÷ 120 days = 200 men, which is 100 extra.',
          { level: 'exam' }
        ),
        mc(
          '6 men and 8 boys can do a job in 10 days, and 26 men and 48 boys can do it in 2 days. In how many days can 15 men and 20 boys do it?',
          ['4', '3', '5', '6'],
          0,
          '15 men and 20 boys is exactly 2.5 times the first group. 10 ÷ 2.5 = 4.',
          { level: 'exam' }
        ),
        mc(
          'If 5 machines make 5 parts in 5 minutes, how many minutes do 100 machines take to make 100 parts?',
          ['5', '100', '1', '20'],
          0,
          'One machine makes one part in 5 minutes. 100 machines make 100 parts in the same 5 minutes.',
          { level: 'exam' }
        ),
        mc(
          'A group of workers promised to finish a job in 20 days. 12 of them never came, and the rest finished it in 32 days. How many workers were in the group at first?',
          ['32', '20', '24', '44'],
          0,
          '20n = 32(n − 12), so 12n = 384 and n = 32.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'wages',
      title: 'Work and wages',
      formulas: [
        { label: 'Same days', text: 'Wages follow the ratio of efficiency' },
        { label: 'Different days', text: 'Wages follow the work done: rate × days' },
      ],
      example: {
        question: 'A takes 6 days and B 12 days. They finish together for ₹900. What is A’s share?',
        steps: [
          'Their rates are 2 : 1.',
          '900 × 2/3 = 600.',
        ],
        answer: '₹600',
      },
      questions: [
        mc(
          'A takes 10 days and B 15 days. They finish a job together for ₹3,000. What is B’s share?',
          ['₹1,200', '₹1,000', '₹1,500', '₹1,800'],
          0,
          'Rates are 3 : 2, so B gets 3,000 × 2/5 = 1,200.'
        ),
        mc(
          'A, B and C take 6, 8 and 24 days. They finish together for ₹1,600. What is C’s share?',
          ['₹200', '₹400', '₹300', '₹240'],
          0,
          'Rates are 4 : 3 : 1, so C gets 1,600 ÷ 8 = 200.'
        ),
        mc(
          'A takes 6 days and B 8 days. With C’s help they finish in 3 days for ₹3,200. What is C’s share?',
          ['₹400', '₹300', '₹600', '₹800'],
          0,
          'A does 3/6 and B 3/8, so C does 1/8. 3,200 ÷ 8 = 400.'
        ),
        mc(
          'A works for 5 days and B for 4 days at the same rate of work. They earn ₹2,700. What is A’s share?',
          ['₹1,500', '₹1,200', '₹1,350', '₹1,800'],
          0,
          'The work is 5 : 4, so A gets 2,700 × 5/9 = 1,500.'
        ),
        mc(
          '3 men and 4 boys earn ₹7,560 in 7 days. 11 men and 13 boys earn ₹30,080 in 8 days. In how many days will 7 men and 9 boys earn ₹24,800?',
          ['10', '8', '9', '12'],
          0,
          'Per day, 3 men and 4 boys earn 1,080, and 11 men and 13 boys earn 3,760. A man gets ₹200 and a boy ₹120. 7 men and 9 boys earn 2,480 a day. 24,800 ÷ 2,480 = 10.',
          { level: 'exam' }
        ),
        mc(
          'A, B and C are paid ₹5,290 for a job. A and B together did 19/23 of the work, and B and C together did 8/23 of it. How much should A get?',
          ['₹3,450', '₹4,370', '₹1,840', '₹3,220'],
          0,
          'If B and C did 8/23, A did 15/23. 5,290 × 15/23 = 3,450.',
          { level: 'exam' }
        ),
        mc(
          'A can do a job in 20 days and B in 30 days. A works alone for 8 days and then leaves, and B finishes the job. They are paid ₹5,000 in all. How much should A get?',
          ['₹2,000', '₹3,000', '₹2,500', '₹1,538'],
          0,
          'A did 8/20 of the work. 5,000 × 8/20 = 2,000. The days B took do not matter.',
          { level: 'exam' }
        ),
        mc(
          '24 men working 8 hours a day for 15 days earn ₹1,44,000 in all. At the same hourly rate, how much will 18 men earn, working 9 hours a day for 20 days?',
          ['₹1,62,000', '₹1,44,000', '₹1,28,000', '₹1,82,250'],
          0,
          'First group: 24 × 8 × 15 = 2,880 hours, so ₹50 an hour. Second group: 18 × 9 × 20 = 3,240 hours. 3,240 × 50 = 1,62,000.',
          { level: 'exam' }
        ),
        mc(
          'The daily wages of a skilled, a semi-skilled and an unskilled worker are in the ratio 1/3 : 1/4 : 1/6. They work 5, 6 and 8 days. The skilled worker gets ₹3,000. How much do the three get in all?',
          ['₹8,100', '₹6,750', '₹7,600', '₹9,000'],
          0,
          'The shares are 5/3 : 6/4 : 8/6 = 10 : 9 : 8. 3,000 × 27/10 = 8,100.',
          { level: 'exam' }
        ),
        mc(
          'A worker is paid ₹250 for each day he works and is fined ₹50 for each day he is absent. After 60 days he receives ₹12,000. On how many days was he absent?',
          ['10', '12', '15', '8'],
          0,
          'With no absence he would get 15,000. Each absent day costs him 250 + 50 = 300. 3,000 ÷ 300 = 10.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'pipes-cisterns': [
    {
      slug: 'filling',
      title: 'Filling together',
      formulas: [
        { label: 'Rate of a pipe', text: 'A pipe that fills in n hours fills 1/n each hour' },
        { label: 'Two pipes', text: 'ab ÷ (a + b)' },
        { label: 'LCM method', text: 'Take the LCM of the times as the tank size' },
      ],
      example: {
        question: 'Two pipes fill a tank in 10 and 15 minutes. How long do they take together?',
        steps: [
          'Tank = 30 units. 3 + 2 = 5 a minute.',
          '30 ÷ 5 = 6.',
        ],
        answer: '6 minutes',
      },
      questions: [
        mc(
          'Two pipes fill a tank in 12 and 24 hours. How long do they take together?',
          ['8 hours', '6 hours', '9 hours', '18 hours'],
          0,
          'Tank = 24 units. 2 + 1 = 3 an hour, so 8 hours.'
        ),
        mc(
          'Three pipes fill a tank in 6, 10 and 15 hours. How long do they take together?',
          ['3 hours', '2 hours', '4 hours', '5 hours'],
          0,
          'Tank = 30 units. 5 + 3 + 2 = 10 an hour, so 3 hours.'
        ),
        mc(
          'One pipe is twice as fast as another. Together they fill a tank in 20 minutes. How long does the slower one take alone?',
          ['60 minutes', '30 minutes', '40 minutes', '45 minutes'],
          0,
          'Rates are 2 : 1. Tank = 3 × 20 = 60 units, and 60 ÷ 1 = 60.'
        ),
        mc(
          'Two pipes together fill a tank in 6 hours. One takes 5 hours more than the other. How long does the faster one take?',
          ['10 hours', '8 hours', '12 hours', '15 hours'],
          0,
          '10 and 15 work: 1/10 + 1/15 = 1/6.'
        ),
        mc(
          'Five equal pipes fill a tank in 8 hours. One of them is blocked. How many hours will the others take to fill the tank?',
          ['10', '9', '12', '6'],
          0,
          'One pipe alone would need 5 × 8 = 40 hours. 40 ÷ 4 = 10.',
          { level: 'exam' }
        ),
        mc(
          'Water flows from a pipe at a rate proportional to the square of its diameter. Three pipes have diameters of 1 cm, 1 1/3 cm and 2 cm. The widest alone fills a tank in 61 minutes. How many minutes do all three take together?',
          ['36', '28', '30', '45'],
          0,
          'The rates are 1, 16/9 and 4, which add up to 61/9. The tank is 61 × 4 = 244 units. 244 ÷ 61/9 = 36.',
          { level: 'exam' }
        ),
        mc(
          'Pipe A fills a tank 5 times as fast as pipe B, and it takes 32 minutes less than B. How many minutes do they take together?',
          ['6 2/3', '6 2/5', '8', '5 1/3'],
          0,
          'B takes 5 times as long as A, so 4 times A’s time is 32. A takes 8 and B takes 40 minutes. 40 ÷ (5 + 1) = 6 2/3.',
          { level: 'exam' }
        ),
        mc(
          'A tank is filled by 12 buckets of 13.5 litres each. How many buckets of 9 litres each would fill it?',
          ['18', '8', '16', '20'],
          0,
          'The tank holds 12 × 13.5 = 162 litres. 162 ÷ 9 = 18.',
          { level: 'exam' }
        ),
        mc(
          'Pipes A and B together fill a tank in 6 hours, B and C in 10 hours, and A and C in 7 1/2 hours. How many hours would C take alone?',
          ['30', '15', '20', '10'],
          0,
          'The tank is 30 units. The pairs fill 5, 3 and 4 an hour, so all three fill 6. C fills 6 − 5 = 1, which takes 30 hours.',
          { level: 'exam' }
        ),
        mc(
          'Pipes A and B can fill a tank in 60 and 40 minutes. B alone is open for the first half of the total time, and both are open for the second half. How many minutes does the tank take to fill?',
          ['30', '24', '32', '45'],
          0,
          'The tank is 120 units. B fills 3 a minute and both fill 5, so the average is 4 a minute. 120 ÷ 4 = 30.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'emptying',
      title: 'Filling and emptying',
      formulas: [
        { label: 'Net rate', text: 'Filling rates − emptying rates' },
        { label: 'Full tank', text: 'If the net rate is below zero, the tank empties' },
      ],
      example: {
        question: 'A pipe fills a tank in 6 hours and a drain empties it in 9. Both are open. How long does it take to fill?',
        steps: [
          'Tank = 18 units. 3 − 2 = 1 an hour.',
          '18 hours.',
        ],
        answer: '18 hours',
      },
      questions: [
        mc(
          'A pipe fills a tank in 8 hours and a drain empties it in 12. Both are open. How long does it take to fill?',
          ['24 hours', '20 hours', '18 hours', '30 hours'],
          0,
          'Tank = 24 units. 3 − 2 = 1 an hour, so 24 hours.'
        ),
        mc(
          'Pipes fill a tank in 10 and 12 hours, and a drain empties it in 20. All are open. How long does it take to fill?',
          ['7 1/2 hours', '7 hours', '8 hours', '8 4/7 hours'],
          0,
          'Tank = 60 units. 6 + 5 − 3 = 8 an hour. 60 ÷ 8 = 7 1/2.'
        ),
        mc(
          'A full tank has an inlet that fills it in 15 hours and a drain that empties it in 10. Both are opened. When is it empty?',
          ['30 hours', '25 hours', '5 hours', '20 hours'],
          0,
          'Tank = 30 units. 3 − 2 = 1 an hour out, so 30 hours.'
        ),
        mc(
          'Two pipes fill a tank in 20 and 24 minutes. A drain removes 3 gallons a minute. All three together fill it in 15 minutes. How big is the tank?',
          ['120 gallons', '60 gallons', '100 gallons', '150 gallons'],
          0,
          'The drain does 1/20 + 1/24 − 1/15 = 1/40 of the tank a minute. 3 × 40 = 120.'
        ),
        mc(
          'Pipe A can fill a tank in 6 hours and pipe B in 8 hours, and a drain can empty it in 12 hours. A is opened at 8:00 am, B at 9:00 am and the drain at 10:00 am. At what time is the tank full?',
          ['12:36 pm', '12:00 pm', '12:48 pm', '1:12 pm'],
          0,
          'The tank is 24 units. By 10 am it has 4 + 7 = 11. After that it gains 4 + 3 − 2 = 5 an hour. 13 ÷ 5 = 2.6 hours, so it is full at 12:36 pm.',
          { level: 'exam' }
        ),
        mc(
          'An inlet can fill a tank in 8 hours and an outlet can empty it in 10 hours. The tank is already half full when both are opened. How many hours will it take to fill?',
          ['20', '40', '4', '18'],
          0,
          'The net rate is 1/8 − 1/10 = 1/40 of the tank an hour. Half a tank takes 20 hours.',
          { level: 'exam' }
        ),
        mc(
          'A tank has 8 pipes. Each filling pipe can fill it in 8 hours, and each drain pipe can empty it in 6 hours. When all 8 are open, the full tank becomes empty in 6 hours. How many are filling pipes?',
          ['4', '3', '5', '6'],
          0,
          'With 4 of each, the pipes fill 4/8 and drain 4/6 every hour. 4/6 − 4/8 = 1/6, which empties the tank in 6 hours. So 4 are filling pipes.',
          { level: 'exam' }
        ),
        mc(
          'A full tank holds 500 litres. An outlet draining 25 litres a minute and an inlet adding 15 litres a minute are opened together. How many litres have passed through the outlet by the time the tank is empty?',
          ['1,250', '500', '750', '1,000'],
          0,
          'The tank loses 10 litres a minute, so it is empty after 50 minutes. The outlet has passed 25 × 50 = 1,250 litres.',
          { level: 'exam' }
        ),
        mc(
          'Two pipes can fill a tank in 10 and 15 hours, and a drain can empty it in 12 hours. All three are open for the first 3 hours by mistake. Then the drain is closed. How many more hours are needed to fill the tank?',
          ['4.5', '3', '7.5', '5'],
          0,
          'The pipes fill 1/6 an hour together. In the first 3 hours the tank gets 3 × (1/6 − 1/12) = 1/4. The other 3/4 takes 3/4 × 6 = 4.5 hours.',
          { level: 'exam' }
        ),
        mc(
          'Two inlets can fill a tank in 12 and 16 hours. With a drain also open, all three together fill it in 8 hours. How many hours would the drain alone take to empty a full tank?',
          ['48', '24', '36', '28'],
          0,
          '1/12 + 1/16 − 1/8 = 4/48 + 3/48 − 6/48 = 1/48, so it takes 48 hours.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'leak',
      title: 'Leaks',
      formulas: [
        { label: 'Leak alone', text: 'Fills in a, takes b with the leak → the leak empties it in ab ÷ (b − a)' },
        { label: 'Leak rate', text: 'Normal rate − actual rate' },
      ],
      example: {
        question: 'A pipe fills a tank in 4 hours but takes 6 because of a leak. How long would the leak take to empty it?',
        steps: [
          '4 × 6 ÷ (6 − 4)',
          '= 12.',
        ],
        answer: '12 hours',
      },
      questions: [
        mc(
          'A pipe fills a tank in 8 hours but takes 10 because of a leak. How long would the leak take to empty it?',
          ['40 hours', '18 hours', '20 hours', '80 hours'],
          0,
          '8 × 10 ÷ 2 = 40.'
        ),
        mc(
          'A tap fills a tank in 6 hours. A leak would empty it in 24 hours. How long does it take to fill with the leak?',
          ['8 hours', '7 hours', '9 hours', '10 hours'],
          0,
          'Tank = 24 units. 4 − 1 = 3 an hour, so 8 hours.'
        ),
        mc(
          'Two pipes fill a tank in 14 and 16 hours. With a leak they take 32 minutes longer together. How long would the leak take to empty it?',
          ['112 hours', '96 hours', '120 hours', '108 hours'],
          0,
          'Together 112/15 h. With the leak, 8 h. 15/112 − 1/8 = 1/112, so 112 hours.'
        ),
        mc(
          'A leak empties a full tank in 8 hours. With a tap adding 6 litres a minute, it empties in 12 hours. How big is the tank?',
          ['8,640 litres', '5,760 litres', '7,200 litres', '2,880 litres'],
          0,
          'The tap does 1/8 − 1/12 = 1/24 of the tank an hour, which is 360 L. 360 × 24 = 8,640.'
        ),
        mc(
          'A pipe can fill a tank in 10 hours. There is a hole exactly halfway up the wall. Through the hole alone, a full tank would drop to half in 15 hours at a steady rate. How many hours does the pipe take to fill the empty tank?',
          ['12.5', '15', '13.33', '11'],
          0,
          'The first half takes 5 hours, because the hole does nothing yet. Above it, the hole takes away 1/30 an hour, so the net rate is 1/10 − 1/30 = 1/15. Half a tank takes 7.5 hours. 5 + 7.5 = 12.5.',
          { level: 'exam' }
        ),
        mc(
          'A ship 200 km from the shore gets a leak that lets in 5 tonnes of water every 2 hours. Its pumps throw out 1 tonne an hour. The ship sinks if it holds 60 tonnes of water. At what average speed must it move to reach the shore just in time?',
          ['5 km/h', '4 km/h', '8 km/h', '10 km/h'],
          0,
          'The water rises by 2.5 − 1 = 1.5 tonnes an hour. 60 ÷ 1.5 = 40 hours. 200 ÷ 40 = 5.',
          { level: 'exam' }
        ),
        mc(
          'A pump usually fills a tank in 5 hours. Because of a leak it now takes half an hour more. How many hours would the leak take to empty the full tank?',
          ['55', '10', '50', '60'],
          0,
          '5 × 5.5 ÷ 0.5 = 55.',
          { level: 'exam' }
        ),
        mc(
          'A pipe can fill a tank in 10 hours. A crack lets out one-sixth of all the water that comes in. How many hours does the tank take to fill now?',
          ['12', '16', '11', '15'],
          0,
          'Only 5/6 of the water stays. 10 ÷ 5/6 = 12.',
          { level: 'exam' }
        ),
        mc(
          'A tank has two leaks. One can empty it in 30 hours and the other in 20 hours. A pipe that fills the tank in 10 hours is opened while both leak. How many hours does it take to fill the tank?',
          ['60', '12', '40', '50'],
          0,
          '1/10 − 1/30 − 1/20 = 6/60 − 2/60 − 3/60 = 1/60, so it takes 60 hours.',
          { level: 'exam' }
        ),
        mc(
          'A tap brings 8 litres of water a minute into a tank of 2,880 litres that has a leak. The tank fills in 8 hours. In how many hours would the leak alone empty the full tank?',
          ['24', '6', '8', '12'],
          0,
          'The tank gains 2,880 ÷ 480 = 6 litres a minute, so the leak loses 2. 2,880 ÷ 2 = 1,440 minutes, which is 24 hours.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'closing',
      title: 'Closing a pipe midway',
      formulas: [
        { label: 'Before and after closing', text: 'Find what is filled so far, then divide the rest by the pipes still open' },
        { label: 'Closed x minutes early', text: 'Work out what the other pipe does alone in that time' },
      ],
      example: {
        question: 'Pipes fill a tank in 10 and 20 minutes. Both run for 4 minutes and the first is closed. How much longer does the second need?',
        steps: [
          'Tank = 20 units. 3 × 4 = 12 filled.',
          '8 left ÷ 1 = 8.',
        ],
        answer: '8 minutes',
      },
      questions: [
        mc(
          'Pipes fill a tank in 12 and 15 minutes. Both run for 5 minutes and the first is closed. How much longer does the second need?',
          ['3 3/4 minutes', '4 minutes', '5 minutes', '3 1/2 minutes'],
          0,
          'Tank = 60 units. 9 × 5 = 45 filled. 15 left ÷ 4 = 3 3/4.'
        ),
        mc(
          'Pipes fill a tank in 24 and 32 minutes. After how many minutes should the second be closed so the tank fills in 18 minutes?',
          ['8 minutes', '6 minutes', '10 minutes', '12 minutes'],
          0,
          'The first fills 18/24 = 3/4. The second must fill 1/4, which takes 8 minutes.'
        ),
        mc(
          'A pipe fills a tank in 6 hours. When it is half full, three more pipes of the same size are opened. How long does it take in total?',
          ['3 3/4 hours', '4 hours', '3 1/2 hours', '4 1/2 hours'],
          0,
          '3 hours for the first half. Four pipes do the other half in 3/4 of an hour: 3 3/4 hours.'
        ),
        mc(
          'Pipes fill a tank in 20 and 30 minutes. They are opened together and the second is closed 5 minutes before the tank is full. How long does it take?',
          ['14 minutes', '12 minutes', '13 minutes', '15 minutes'],
          0,
          'Tank = 60 units. With no closing it would be 60 + 10 = 70 units at 5 a minute = 14 minutes.'
        ),
        mc(
          'Pipe A can fill a tank in 37 1/2 minutes and pipe B in 45 minutes. Both are opened. After how many minutes should B be closed so that the tank is full in exactly 30 minutes?',
          ['9', '5', '10', '15'],
          0,
          'In 30 minutes A fills 30 ÷ 37.5 = 4/5 of the tank. B must fill 1/5, which takes 45 ÷ 5 = 9 minutes.',
          { level: 'exam' }
        ),
        mc(
          'Pipes A, B and C together can fill a tank in 6 hours. After all three work for 2 hours, C is closed, and A and B fill the rest in 7 hours. In how many hours could C alone fill the tank?',
          ['14', '10', '12', '21'],
          0,
          'After 2 hours, 2/3 is left. A and B fill it in 7 hours, so they do 2/21 an hour. 1/6 − 2/21 = 3/42 = 1/14. C needs 14 hours.',
          { level: 'exam' }
        ),
        mc(
          'Pipes A and B can fill a tank in 20 and 30 minutes. Mud in pipe A lets only half its usual water through, while B works normally. How many minutes do they take together?',
          ['17 1/7', '12', '16 2/3', '15'],
          0,
          'The tank is 120 units. A now fills 3 a minute and B fills 4. 120 ÷ 7 = 17 1/7.',
          { level: 'exam' }
        ),
        mc(
          'Pipes that fill a tank in 10 and 15 hours are opened together. After 3 hours, a drain that empties the tank in 30 hours is opened as well. How many hours does the tank take to fill in all?',
          ['6 3/4', '7 1/2', '6', '3 3/4'],
          0,
          'In 3 hours the pipes fill half. After that the net rate is 1/6 − 1/30 = 2/15. Half a tank takes 1/2 ÷ 2/15 = 3 3/4 hours. 3 + 3 3/4 = 6 3/4.',
          { level: 'exam' }
        ),
        mc(
          'Pipe A can fill a tank in 12 hours and pipe B in 8 hours. A is opened at 6:00 am. B is opened when the tank is exactly half full. At what time is the tank full?',
          ['2:24 pm', '2:00 pm', '2:40 pm', '4:48 pm'],
          0,
          'A needs 6 hours for half, which is noon. The tank is 24 units, and both fill 5 an hour. 12 ÷ 5 = 2.4 hours, or 2 hours 24 minutes. The tank is full at 2:24 pm.',
          { level: 'exam' }
        ),
        mc(
          'Pipes A, B and C can fill a tank in 20, 30 and 15 minutes. A and B run from the start. C is opened later, so that the tank is full in exactly 10 minutes. After how many minutes is C opened?',
          ['7.5', '2.5', '5', '8'],
          0,
          'In 10 minutes A fills 1/2 and B fills 1/3. C must fill 1/6, which takes 15 ÷ 6 = 2.5 minutes. 10 − 2.5 = 7.5.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'alternate',
      title: 'Alternate pipes',
      formulas: [
        { label: 'One round', text: 'Add what each pipe does in its turn' },
        { label: 'With a drain', text: 'Stop before the last round and check whether the filling pipe finishes it' },
      ],
      example: {
        question: 'Pipes fill a tank in 4 and 12 hours. They are opened for one hour each in turn, starting with the first. When is it full?',
        steps: [
          'Tank = 12 units. Two hours fill 3 + 1 = 4.',
          '3 rounds = 6 hours.',
        ],
        answer: '6 hours',
      },
      questions: [
        mc(
          'Pipes fill a tank in 12 and 15 hours. They are opened for one hour each in turn, starting with the first. When is it full?',
          ['13 1/4 hours', '13 hours', '14 hours', '13 1/2 hours'],
          0,
          'Tank = 60 units. 6 rounds (12 hours) fill 54. The first adds 5, and the second needs 1/4 of an hour for the last unit: 13 1/4 hours.'
        ),
        mc(
          'A pipe fills a tank in 4 hours and a drain empties it in 8. They are opened for one hour each in turn, starting with the pipe. When is it first full?',
          ['13 hours', '16 hours', '14 hours', '12 hours'],
          0,
          'Tank = 8 units. Each round adds 2 − 1 = 1. After 6 rounds it is at 6, and the pipe adds the last 2 in hour 13.'
        ),
        mc(
          'Pipes fill a tank in 8 and 24 minutes. They are opened for one minute each in turn. When is it full?',
          ['12 minutes', '6 minutes', '10 minutes', '16 minutes'],
          0,
          'Tank = 24 units. 3 + 1 = 4 in two minutes, so 6 rounds = 12 minutes.'
        ),
        mc(
          'A monkey climbs 3 m in one minute and slips 1 m in the next. How long does it take to climb a 15 m pole?',
          ['13 minutes', '15 minutes', '14 minutes', '12 minutes'],
          0,
          'It gains 2 m in every 2 minutes. After 12 minutes it is at 12 m, and it reaches 15 m in minute 13.'
        ),
        mc(
          'Pipes A and B can fill a tank in 6 and 8 hours. They are opened for one hour each in turn, starting with A. How many hours does the tank take to fill?',
          ['6 3/4', '6 6/7', '7', '6 1/2'],
          0,
          'The tank is 24 units. 3 rounds (6 hours) fill 3 × 7 = 21. A fills the last 3 in 3/4 of an hour: 6 3/4.',
          { level: 'exam' }
        ),
        mc(
          'Pipes A and B can fill a tank in 20 and 30 minutes, and pipe C can empty it in 15 minutes. They are opened one at a time, for one minute each, in the order A, B, C, again and again. After how many minutes is the tank full?',
          ['167', '180', '165', '178'],
          0,
          'The tank is 60 units. Every 3 minutes add 3 + 2 − 4 = 1. After 165 minutes there are 55. A and B then add 3 + 2 = 5, so it is full at 167 minutes.',
          { level: 'exam' }
        ),
        mc(
          'Pipe A can fill a tank in 12 hours and pipe B in 15 hours. A stays open all the time. B is open in the 1st hour, closed in the 2nd, open in the 3rd, and so on. How many hours does the tank take to fill?',
          ['8 4/9', '8', '8 4/7', '6 2/3'],
          0,
          'The tank is 60 units. Every 2 hours add 9 + 5 = 14. 8 hours add 56. In the 9th hour both are open, so the last 4 take 4/9 of an hour: 8 4/9.',
          { level: 'exam' }
        ),
        mc(
          'Three pumps can fill a tank alone in 8, 12 and 24 hours. They run one at a time, for one hour each in turn, starting at 6:00 am. At what time is the tank full?',
          ['6:00 pm', '10:00 am', '4:00 pm', '6:00 am'],
          0,
          'The tank is 24 units. Three hours add 3 + 2 + 1 = 6, so 4 rounds take 12 hours. 12 hours after 6:00 am is 6:00 pm.',
          { level: 'exam' }
        ),
        mc(
          'Two pipes can fill a tank in 4 and 6 hours. They are used for one hour each in turn. How many minutes sooner is the tank full if the faster pipe goes first instead of the slower one?',
          ['20', '0', '30', '60'],
          0,
          'The tank is 12 units. Both orders fill 10 in 4 hours. The faster pipe then needs 2/3 of an hour, and the slower one a full hour. The difference is 1/3 of an hour, or 20 minutes.',
          { level: 'exam' }
        ),
        mc(
          'A tank is half full. A pump adds one-fifth of a tank in an hour, and a drain takes away one-tenth of a tank in an hour. They run for one hour each in turn, starting with the pump. After how many hours is the tank first full?',
          ['7', '5', '6', '10'],
          0,
          'The tank is 10 units and starts at 5. Every 2 hours add 2 − 1 = 1. After 6 hours it is at 8, and the pump adds the last 2 in hour 7.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'speed-distance-trains': [
    {
      slug: 'basics',
      title: 'Speed, distance and time',
      formulas: [
        { label: 'Distance', text: 'Speed × time' },
        { label: 'km/h to m/s', text: 'Multiply by 5/18' },
        { label: 'm/s to km/h', text: 'Multiply by 18/5' },
        { label: 'Same distance', text: 'Speeds a : b mean times b : a' },
      ],
      example: {
        question: 'A car covers 150 km in 2.5 hours. What is its speed?',
        steps: [
          'Speed = distance ÷ time.',
          '150 ÷ 2.5 = 60.',
        ],
        answer: '60 km/h',
      },
      questions: [
        mc(
          'What is 72 km/h in m/s?',
          ['20 m/s', '15 m/s', '18 m/s', '25 m/s'],
          0,
          '72 × 5/18 = 20.'
        ),
        mc(
          'What is 25 m/s in km/h?',
          ['90 km/h', '80 km/h', '75 km/h', '100 km/h'],
          0,
          '25 × 18/5 = 90.'
        ),
        mc(
          'How long does it take to cover 210 km at 42 km/h?',
          ['5 hours', '4 hours', '6 hours', '7 hours'],
          0,
          '210 ÷ 42 = 5.'
        ),
        mc(
          'A person walks at 5 km/h. How far do they go in 48 minutes?',
          ['4 km', '3 km', '5 km', '6 km'],
          0,
          '48 minutes is 4/5 of an hour. 5 × 4/5 = 4.'
        ),
        mc(
          'A 600 km trip takes 8 hours if 120 km is by train and the rest by car. It takes 20 minutes more if 200 km is by train and the rest by car. What is the speed of the car?',
          ['80 km/h', '60 km/h', '75 km/h', '90 km/h'],
          0,
          'Moving 80 km from car to train adds 1/3 of an hour. A train at 60 and a car at 80 fit: 120 ÷ 60 + 480 ÷ 80 = 2 + 6 = 8, and 200 ÷ 60 + 400 ÷ 80 = 8 1/3. The car goes at 80.',
          { level: 'exam' }
        ),
        mc(
          'Walking to the office and riding back takes Hari 37 minutes. Walking both ways takes 55 minutes. How long does it take him to ride both ways?',
          ['19 minutes', '18 minutes', '27 minutes', '21 minutes'],
          0,
          'Two trips of the first kind take 74 minutes and contain walking both ways and riding both ways. 74 − 55 = 19.',
          { level: 'exam' }
        ),
        mc(
          'Lightning is seen, and its thunder is heard 10 seconds later. Sound travels at 330 metres per second. How far away was the lightning?',
          ['3.3 km', '33 km', '0.33 km', '3 km'],
          0,
          '330 × 10 = 3,300 m, which is 3.3 km.',
          { level: 'exam' }
        ),
        mc(
          'On a 600 km flight, bad weather cut the average speed by 200 km/h, and the flight took 30 minutes longer. How long does the flight normally take?',
          ['60 minutes', '45 minutes', '75 minutes', '90 minutes'],
          0,
          'At 600 km/h it takes 60 minutes, and at 400 km/h it takes 90 minutes. The difference is 30, so the normal time is 60.',
          { level: 'exam' }
        ),
        mc(
          'A wheel 70 cm across turns 400 times a minute. How fast is the vehicle moving? (π = 22/7)',
          ['52.8 km/h', '26.4 km/h', '88 km/h', '105.6 km/h'],
          0,
          'One turn is 22/7 × 70 = 220 cm. In an hour it covers 2.2 × 400 × 60 = 52,800 m, which is 52.8 km.',
          { level: 'exam' }
        ),
        mc(
          'A cyclist’s tyre bursts after two-thirds of his journey. He walks the rest, and the walk takes twice as long as the ride did. How many times as fast as his walking is his riding?',
          ['4 times', '2 times', '3 times', '6 times'],
          0,
          'He rides 2/3 in time t and walks 1/3 in time 2t. 2/3 ÷ (1/3 ÷ 2) = 4.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'average',
      title: 'Average speed',
      formulas: [
        { label: 'Average speed', text: 'Total distance ÷ total time' },
        { label: 'Two equal distances', text: '2xy ÷ (x + y)' },
        { label: 'Two equal times', text: '(x + y) ÷ 2' },
        { label: 'Why not the plain average?', text: 'Never average the speeds when the distances are equal' },
      ],
      example: {
        question: 'A van goes at 30 km/h and returns at 60 km/h. What is its average speed?',
        steps: [
          '2 × 30 × 60 ÷ 90',
          '= 40.',
        ],
        answer: '40 km/h',
      },
      questions: [
        mc(
          'A bus goes at 60 km/h and returns at 90 km/h. What is its average speed?',
          ['72 km/h', '70 km/h', '75 km/h', '80 km/h'],
          0,
          '2 × 60 × 90 ÷ 150 = 72.'
        ),
        mc(
          'A car drives 2 hours at 50 km/h and 3 hours at 60 km/h. What is its average speed?',
          ['56 km/h', '54 km/h', '55 km/h', '58 km/h'],
          0,
          '(100 + 180) ÷ 5 = 56.'
        ),
        mc(
          'A trip has three equal parts, driven at 20, 30 and 60 km/h. What is the average speed?',
          ['30 km/h', '35 km/h', '32 km/h', '40 km/h'],
          0,
          'For 60 km each: 180 km in 3 + 2 + 1 = 6 hours, which is 30.'
        ),
        mc(
          'Half a journey is at 40 km/h. What speed is needed for the other half to average 48 km/h?',
          ['60 km/h', '54 km/h', '56 km/h', '64 km/h'],
          0,
          '2 × 40 × 60 ÷ 100 = 48, so 60.'
        ),
        mc(
          'A bus covers one-third of its route at 25 km/h, one-quarter at 30 km/h and the remaining five-twelfths at 50 km/h. What is its average speed for the whole route?',
          ['33 1/3 km/h', '35 km/h', '36 2/3 km/h', '30 km/h'],
          0,
          'Take a route of 300 km: 100 ÷ 25 + 75 ÷ 30 + 125 ÷ 50 = 4 + 2.5 + 2.5 = 9 hours. 300 ÷ 9 = 33 1/3.',
          { level: 'exam' }
        ),
        mc(
          'A driver goes for 40 minutes at 60 km/h, rests for 20 minutes, and then drives for 1 hour at 90 km/h. What is the average speed for the whole time, including the rest?',
          ['65 km/h', '75 km/h', '78 km/h', '70 km/h'],
          0,
          'He covers 40 + 90 = 130 km in 2 hours. 130 ÷ 2 = 65.',
          { level: 'exam' }
        ),
        mc(
          'Meera walks up a hill at 2 km/h and comes straight back down at 6 km/h. The whole walk takes 4 hours. How far is it to the top?',
          ['6 km', '8 km', '12 km', '16 km'],
          0,
          'For d km: d/2 + d/6 = 4d/6 = 4, so d = 6.',
          { level: 'exam' }
        ),
        mc(
          'Car P drives half of the distance at 80 km/h and the other half at 40 km/h. Car Q drives half of the time at 80 km/h and the other half at 40 km/h. How much higher is Q’s average speed?',
          ['6.67 km/h', '0 km/h', '10 km/h', '13.33 km/h'],
          0,
          'P averages 2 × 80 × 40 ÷ 120 = 53.33. Q averages (80 + 40) ÷ 2 = 60. The difference is 6.67.',
          { level: 'exam' }
        ),
        mc(
          'A family wants to average 50 km/h over a 5-hour trip. For the first 3 hours it averages 60 km/h. What average speed is enough for the last 2 hours?',
          ['35 km/h', '40 km/h', '45 km/h', '30 km/h'],
          0,
          'The trip is 5 × 50 = 250 km, and 180 km is done. 70 ÷ 2 = 35.',
          { level: 'exam' }
        ),
        mc(
          'Ravi must cover 120 km at an average of 60 km/h. He covers the first 60 km at only 30 km/h. How fast must he drive the remaining 60 km?',
          ['It cannot be done', '90 km/h', '120 km/h', '100 km/h'],
          0,
          'The whole trip should take 120 ÷ 60 = 2 hours. The first 60 km has already used 60 ÷ 30 = 2 hours, so no time is left. It cannot be done.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'late-early',
      title: 'Late and early',
      formulas: [
        { label: 'Speed becomes a/b of usual', text: 'Time becomes b/a of usual' },
        { label: 'Late by x, early by y', text: 'Distance = s₁ × s₂ ÷ (s₂ − s₁) × (x + y), with time in hours' },
        { label: 'Stops in an hour', text: '(speed without stops − speed with stops) ÷ speed without stops × 60 minutes' },
        { label: 'Meeting the car early', text: 'The time the car saves is split equally between its two directions' },
      ],
      example: {
        question: 'At 3/4 of the usual speed, a bus is 20 minutes late. What is its usual time?',
        steps: [
          'The time becomes 4/3 of usual.',
          '1/3 of the usual time is 20, so it is 60.',
        ],
        answer: '60 minutes',
      },
      questions: [
        mc(
          'At 4/5 of the usual speed, a worker is 12 minutes late. What is the usual time?',
          ['48 minutes', '36 minutes', '60 minutes', '40 minutes'],
          0,
          '1/4 of the usual time is 12, so it is 48.'
        ),
        mc(
          'At 4 km/h a student is 5 minutes late. At 5 km/h the student is 10 minutes early. How far is the school?',
          ['5 km', '4 km', '6 km', '3 km'],
          0,
          '4 × 5 ÷ 1 × 15/60 = 5.'
        ),
        mc(
          'A train runs at 50 km/h without stops and 40 km/h with stops. How many minutes does it stop in each hour?',
          ['12 minutes', '10 minutes', '15 minutes', '20 minutes'],
          0,
          'It loses 10 km in an hour. 10 ÷ 50 of an hour is 12 minutes.'
        ),
        mc(
          'Going 10 km/h faster cuts a 300 km trip by 1 hour. What was the original speed?',
          ['50 km/h', '40 km/h', '60 km/h', '45 km/h'],
          0,
          '300 ÷ 50 = 6 hours and 300 ÷ 60 = 5 hours.'
        ),
        mc(
          'A man walks two-thirds of the way to a village at 4 km/h and the rest at 5 km/h. The whole walk takes 1 hour 24 minutes. How far is the village?',
          ['6 km', '5 km', '7 km', '8 km'],
          0,
          'For d km: d/6 + d/15 = 7d/30 = 1.4 hours, so d = 6.',
          { level: 'exam' }
        ),
        mc(
          'Cycling at 10 km/h, Sunil reaches a town at 2 pm. At 15 km/h he would reach it at 12 noon, starting at the same time. At what speed should he cycle to reach it at 1 pm?',
          ['12 km/h', '12.5 km/h', '13 km/h', '11 km/h'],
          0,
          'd/10 − d/15 = 2, so the town is 60 km away and he starts at 8 am. For 1 pm he has 5 hours. 60 ÷ 5 = 12.',
          { level: 'exam' }
        ),
        mc(
          'After an engine fault, a train runs at three-quarters of its usual speed and arrives 35 minutes late. Had the fault happened 24 km farther on, it would have been only 25 minutes late. What is its usual speed?',
          ['48 km/h', '36 km/h', '60 km/h', '72 km/h'],
          0,
          'Over 24 km the slower speed costs 10 minutes. That is one-third of the usual time, so 24 km usually takes 30 minutes. 24 × 2 = 48.',
          { level: 'exam' }
        ),
        mc(
          'By driving 20% faster than usual, Kavya saves 30 minutes on a trip. How long does the trip usually take?',
          ['180 minutes', '150 minutes', '120 minutes', '144 minutes'],
          0,
          'The time becomes 1/1.2 = 5/6 of usual, so the 30 minutes saved is 1/6. 30 × 6 = 180.',
          { level: 'exam' }
        ),
        mc(
          'Every day Leela’s husband drives from home to reach her office just as she finishes at 5 pm. One day she finishes at 4 pm and starts walking home. He leaves home at his usual time, meets her on the way and they get home 20 minutes early. For how many minutes did she walk?',
          ['50', '40', '30', '20'],
          0,
          'The car saved 20 minutes, 10 each way, so they met at 4:50 pm. She walked from 4 pm for 50 minutes.',
          { level: 'exam' }
        ),
        mc(
          'Ravi takes 2 hours more than Tarun to walk 30 km. If Ravi doubled his speed, he would take 1 hour less than Tarun. What is Ravi’s speed?',
          ['5 km/h', '4 km/h', '6 km/h', '7 km/h'],
          0,
          'Doubling the speed saves 2 + 1 = 3 hours, which is half of Ravi’s time. So he takes 6 hours: 30 ÷ 6 = 5.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'trains',
      title: 'Trains, poles and platforms',
      formulas: [
        { label: 'Pole or person', text: 'Time = train length ÷ speed' },
        { label: 'Platform or bridge', text: 'Time = (train + platform) ÷ speed' },
        { label: 'Pole and platform times', text: 'The extra time covers only the platform' },
        { label: 'Whole train inside', text: 'Time = (tunnel − train) ÷ speed' },
      ],
      example: {
        question: 'A 200 m train runs at 72 km/h. How long does it take to pass a pole?',
        steps: [
          '72 km/h = 20 m/s.',
          '200 ÷ 20 = 10.',
        ],
        answer: '10 seconds',
      },
      questions: [
        mc(
          'A 180 m train passes a pole in 9 seconds. What is its speed?',
          ['72 km/h', '60 km/h', '80 km/h', '54 km/h'],
          0,
          '180 ÷ 9 = 20 m/s = 72 km/h.'
        ),
        mc(
          'A 250 m train at 90 km/h crosses a 350 m bridge. How long does it take?',
          ['24 seconds', '10 seconds', '14 seconds', '30 seconds'],
          0,
          '90 km/h = 25 m/s. 600 ÷ 25 = 24.'
        ),
        mc(
          'A train passes a pole in 15 seconds and a 100 m platform in 25 seconds. How long is the train?',
          ['150 m', '100 m', '125 m', '200 m'],
          0,
          'The extra 10 seconds cover 100 m, so 10 m/s. 15 × 10 = 150.'
        ),
        mc(
          'A train crosses a 160 m platform in 18 seconds and a 220 m platform in 21 seconds. How long is the train?',
          ['200 m', '180 m', '220 m', '240 m'],
          0,
          '60 m more takes 3 seconds more, so 20 m/s. 360 − 160 = 200.'
        ),
        mc(
          'A train passes a 162 m platform in 18 seconds and another platform of 120 m in 15 seconds. What is its speed in km/h?',
          ['50.4', '14', '54', '32.4'],
          0,
          'It takes 3 seconds more for 42 m more, so it runs at 14 m/s. 14 × 18/5 = 50.4.',
          { level: 'exam' }
        ),
        mc(
          'An 800 m long train running at 78 km/h crosses a tunnel completely in 1 minute. How long is the tunnel?',
          ['500 m', '1,300 m', '650 m', '550 m'],
          0,
          '78 km/h covers 1,300 m in a minute. 1,300 − 800 = 500.',
          { level: 'exam' }
        ),
        mc(
          'Poles stand 50 m apart along a railway line. A passenger starts a stopwatch at one pole, counting it as the first, and reaches the 21st pole after exactly 1 minute. How fast is the train?',
          ['60 km/h', '63 km/h', '54 km/h', '50 km/h'],
          0,
          '21 poles have 20 gaps. 20 × 50 = 1,000 m in a minute, which is 60 km/h.',
          { level: 'exam' }
        ),
        mc(
          'A train running at 90 km/h takes exactly 1 minute to cross a platform that is as long as the train itself. How long is the train?',
          ['750 m', '1,500 m', '900 m', '375 m'],
          0,
          'At 25 m/s it covers 1,500 m in a minute, which is the train plus the platform. 1,500 ÷ 2 = 750.',
          { level: 'exam' }
        ),
        mc(
          'A 200 m train at 72 km/h goes through a 500 m tunnel. For how many seconds is the whole train inside the tunnel?',
          ['15', '25', '35', '10'],
          0,
          'The whole train is inside from when its end enters until its front comes out: 500 − 200 = 300 m. 300 ÷ 20 = 15.',
          { level: 'exam' }
        ),
        mc(
          'An engine alone runs at 42 km/h. Its speed drops by an amount proportional to the square root of the number of wagons attached. With 9 wagons it runs at 24 km/h. What is the largest number of wagons it can still pull?',
          ['48', '49', '50', '36'],
          0,
          '9 wagons cut 18 km/h, so the drop is 6 × √(wagons). It stops when 6 × √n = 42, which is n = 49. So it can pull 48.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'relative',
      title: 'Relative speed',
      formulas: [
        { label: 'Opposite directions', text: 'Add the speeds' },
        { label: 'Same direction', text: 'Subtract the speeds' },
        { label: 'Two trains crossing', text: 'Distance = sum of both lengths' },
        { label: 'After they meet', text: 'Speed of A : speed of B = √(B’s time after meeting) : √(A’s time after meeting)' },
      ],
      example: {
        question: 'Two trains of 100 m and 140 m run in opposite directions at 40 and 32 km/h. How long do they take to cross?',
        steps: [
          '40 + 32 = 72 km/h = 20 m/s.',
          '240 ÷ 20 = 12.',
        ],
        answer: '12 seconds',
      },
      questions: [
        mc(
          'Two trains of 150 m and 100 m run in the same direction at 80 and 62 km/h. How long does the faster take to pass the slower?',
          ['50 seconds', '25 seconds', '40 seconds', '60 seconds'],
          0,
          '18 km/h = 5 m/s. 250 ÷ 5 = 50.'
        ),
        mc(
          'Two cars 300 km apart drive towards each other at 45 and 55 km/h. After how long do they meet?',
          ['3 hours', '2 hours', '4 hours', '5 hours'],
          0,
          '300 ÷ (45 + 55) = 3.'
        ),
        mc(
          'A thief runs at 8 km/h with a 200 m lead. A police officer runs at 10 km/h. How long does the chase take?',
          ['6 minutes', '4 minutes', '5 minutes', '8 minutes'],
          0,
          'The gap closes at 2 km/h. 0.2 km ÷ 2 = 0.1 hour = 6 minutes.'
        ),
        mc(
          'A 125 m train passes a man running at 5 km/h in the same direction in 10 seconds. What is the train’s speed?',
          ['50 km/h', '45 km/h', '40 km/h', '55 km/h'],
          0,
          '125 ÷ 10 = 12.5 m/s = 45 km/h. Add the man’s 5 to get 50.'
        ),
        mc(
          'Stations P and Q are 110 km apart. A train leaves P for Q at 7:00 am at 20 km/h. Another leaves Q for P at 8:00 am at 25 km/h. At what time do they meet?',
          ['10:00 am', '9:30 am', '10:30 am', '9:00 am'],
          0,
          'By 8 am the first has gone 20 km, so 90 km is left. 90 ÷ 45 = 2 hours. They meet at 10:00 am.',
          { level: 'exam' }
        ),
        mc(
          'Two trains 60 km apart move towards each other at 30 km/h each. A bird flying at 50 km/h starts from one train, flies to the other, turns back at once, and keeps doing this until the trains meet. How far does it fly?',
          ['50 km', '60 km', '100 km', '30 km'],
          0,
          'The trains meet after 60 ÷ 60 = 1 hour. The bird flies for the whole hour, so it covers 50 km.',
          { level: 'exam' }
        ),
        mc(
          'Two trains start at the same time from A and B and run towards each other. After they pass, they take 9 hours and 16 hours to reach B and A. What is the ratio of their speeds?',
          ['4 : 3', '3 : 4', '16 : 9', '9 : 16'],
          0,
          'The ratio of speeds is √16 : √9 = 4 : 3. The faster one needs less time after they meet.',
          { level: 'exam' }
        ),
        mc(
          'Two trains of equal length pass a pole in 10 and 15 seconds. How many seconds do they take to cross each other when running in opposite directions?',
          ['12', '25', '13', '6'],
          0,
          'Take a length of 30 units: the speeds are 3 and 2. They must cover 60 units at 5 units a second. 60 ÷ 5 = 12.',
          { level: 'exam' }
        ),
        mc(
          'Sitting in a train moving at 50 km/h, a man sees a 280 m long goods train coming from the opposite direction pass him completely in 9 seconds. What is the speed of the goods train?',
          ['62 km/h', '112 km/h', '58 km/h', '68 km/h'],
          0,
          '280 m in 9 seconds is 280/9 × 18/5 = 112 km/h. 112 − 50 = 62.',
          { level: 'exam' }
        ),
        mc(
          'A car is stolen at 2:30 pm and driven away at 60 km/h. The owner finds out at 3:00 pm and follows the same road at 75 km/h. At what time does he catch the thief?',
          ['5:00 pm', '4:30 pm', '5:30 pm', '4:00 pm'],
          0,
          'The thief is 30 km ahead at 3 pm. The gap closes at 15 km/h, so it takes 30 ÷ 15 = 2 hours. He catches him at 5:00 pm.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'races',
      title: 'Races and circular tracks',
      formulas: [
        { label: 'A beats B by x m', text: 'When A runs D, B runs D − x' },
        { label: 'First meeting on a track', text: 'Track length ÷ relative speed' },
        { label: 'Meeting at the start', text: 'LCM of the lap times' },
      ],
      example: {
        question: 'In a 100 m race A beats B by 20 m. A runs at 5 m/s. What is B’s speed?',
        steps: [
          'A takes 100 ÷ 5 = 20 seconds.',
          'B runs 80 m in that time: 4 m/s.',
        ],
        answer: '4 m/s',
      },
      questions: [
        mc(
          'In a 200 m race A beats B by 20 m. B runs at 9 m/s. What is A’s speed?',
          ['10 m/s', '8 m/s', '11 m/s', '12 m/s'],
          0,
          'B runs 180 m in 20 seconds. A runs 200 m in 20 seconds, which is 10.'
        ),
        mc(
          'In 1 km, A beats B by 100 m, and B beats C by 100 m. By how much does A beat C in 1 km?',
          ['190 m', '200 m', '180 m', '210 m'],
          0,
          'C runs 900 × 0.9 = 810 m when A runs 1,000 m. 1,000 − 810 = 190.'
        ),
        mc(
          'Two people run around a 400 m track in opposite directions at 6 and 4 m/s. When do they first meet?',
          ['40 seconds', '50 seconds', '80 seconds', '200 seconds'],
          0,
          '400 ÷ (6 + 4) = 40.'
        ),
        mc(
          'Two people run around a 600 m track in the same direction at 8 and 5 m/s. When does the faster first catch the slower?',
          ['200 seconds', '120 seconds', '150 seconds', '300 seconds'],
          0,
          'The faster must gain one full lap: 600 ÷ 3 = 200.'
        ),
        mc(
          'In a 200 m race, A beats B by 35 m, which is the same as 7 seconds. How many seconds does A take to finish the race?',
          ['33', '28', '35', '40'],
          0,
          'B runs 35 m in 7 seconds, so 5 m/s, and needs 200 ÷ 5 = 40 seconds. A takes 40 − 7 = 33.',
          { level: 'exam' }
        ),
        mc(
          'A runs 1 2/3 times as fast as B. A gives B a start of 80 m. How far must the finishing line be from A’s starting point so that they finish together?',
          ['200 m', '120 m', '160 m', '240 m'],
          0,
          'While A runs 5 parts, B runs 3. The 2-part gap is 80 m, so one part is 40 m. 5 × 40 = 200.',
          { level: 'exam' }
        ),
        mc(
          'Three people walk around a 12 km island from the same point in the same direction, at 3, 7 and 13 km/h. After how many hours are they all together at the starting point again?',
          ['12', '4', '24', '6'],
          0,
          'They take 4, 12/7 and 12/13 hours for a round. LCM of 4, 12 and 12 is 12, and HCF of 1, 7 and 13 is 1. So it is 12 hours.',
          { level: 'exam' }
        ),
        mc(
          'Two joggers start together at the same point of a 500 m circular track and run in opposite directions at 3 m/s and 2 m/s. How many times do they meet in 10 minutes, not counting the start?',
          ['6', '5', '7', '12'],
          0,
          'They meet every 500 ÷ 5 = 100 seconds. 600 ÷ 100 = 6.',
          { level: 'exam' }
        ),
        mc(
          'In a 100 m race, A beats B by exactly 10 m. In the next race, A starts 10 m behind the starting line, and both run at the same speeds as before. What happens?',
          ['A wins by 1 m', 'They finish together', 'B wins by 1 m', 'A wins by 10 m'],
          0,
          'A now runs 110 m. When A finishes, B has run 110 × 0.9 = 99 m. So A wins by 1 m.',
          { level: 'exam' }
        ),
        mc(
          'Over 500 m, A takes 40 seconds and B takes 50 seconds. In a 500 m race, by how many metres does A beat B?',
          ['100', '80', '125', '10'],
          0,
          'When A finishes, B has run for 40 seconds at 10 m/s: 400 m. 500 − 400 = 100.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'boats-streams': [
    {
      slug: 'basics',
      title: 'Upstream and downstream',
      formulas: [
        { label: 'Downstream', text: 'Boat + stream' },
        { label: 'Upstream', text: 'Boat − stream' },
        { label: 'Boat in still water', text: '(downstream + upstream) ÷ 2' },
        { label: 'Stream', text: '(downstream − upstream) ÷ 2' },
      ],
      example: {
        question: 'A boat goes 14 km/h downstream and 8 km/h upstream. What is its speed in still water?',
        steps: [
          '(14 + 8) ÷ 2',
          '= 11.',
        ],
        answer: '11 km/h',
      },
      questions: [
        mc(
          'A boat goes 20 km/h downstream and 12 km/h upstream. What is the speed of the stream?',
          ['4 km/h', '8 km/h', '6 km/h', '16 km/h'],
          0,
          '(20 − 12) ÷ 2 = 4.'
        ),
        mc(
          'A boat does 15 km/h in still water and the stream flows at 4 km/h. What is its speed upstream?',
          ['11 km/h', '19 km/h', '15 km/h', '13 km/h'],
          0,
          '15 − 4 = 11.'
        ),
        mc(
          'A boat goes 10 km/h upstream and the stream flows at 3 km/h. What is its speed downstream?',
          ['16 km/h', '13 km/h', '14 km/h', '7 km/h'],
          0,
          'Still water: 10 + 3 = 13. Downstream: 13 + 3 = 16.'
        ),
        mc(
          'A boat covers 36 km downstream in 3 hours and 24 km upstream in 3 hours. What is its speed in still water?',
          ['10 km/h', '2 km/h', '12 km/h', '20 km/h'],
          0,
          '12 and 8 km/h. (12 + 8) ÷ 2 = 10.'
        ),
        mc(
          'The speed of a stream is one-fifth of the speed of a boat in still water. The boat covers 36 km in an hour going downstream. How far does it go in an hour upstream?',
          ['24 km', '30 km', '28 km', '18 km'],
          0,
          'Boat 5 parts and stream 1 part make 6 parts = 36, so one part is 6. Upstream is 4 parts = 24 km.',
          { level: 'exam' }
        ),
        mc(
          'A swimmer covers 100 m in 2 minutes with the current and in 5 minutes against it. What is his speed in still water?',
          ['2.1 km/h', '0.9 km/h', '3 km/h', '1.7 km/h'],
          0,
          'With the current he does 3 km/h and against it 1.2 km/h. (3 + 1.2) ÷ 2 = 2.1.',
          { level: 'exam' }
        ),
        mc(
          'A small plane flies 540 km with the wind in 45 minutes and returns against the same wind in 1 hour. What is the speed of the wind?',
          ['90 km/h', '180 km/h', '630 km/h', '100 km/h'],
          0,
          'With the wind it does 720 km/h and against it 540. (720 − 540) ÷ 2 = 90.',
          { level: 'exam' }
        ),
        mc(
          'With its engine off, a boat drifts 6 km in 2 hours. With the engine on, it goes upstream at 9 km/h. How fast does it go downstream with the engine on?',
          ['15 km/h', '12 km/h', '18 km/h', '21 km/h'],
          0,
          'The stream flows at 3 km/h. Still-water speed is 9 + 3 = 12, and downstream is 12 + 3 = 15.',
          { level: 'exam' }
        ),
        mc(
          'A boat’s downstream speed is 40% more than its upstream speed. What is the ratio of its speed in still water to the speed of the stream?',
          ['6 : 1', '7 : 5', '5 : 1', '12 : 5'],
          0,
          'Take speeds of 1.4 and 1. The boat is 2.4 ÷ 2 = 1.2 and the stream is 0.4 ÷ 2 = 0.2. The ratio is 6 : 1.',
          { level: 'exam' }
        ),
        mc(
          'A boat goes at 15 km/h in still water. Its upstream speed is two-thirds of its downstream speed. What is the speed of the stream?',
          ['3 km/h', '5 km/h', '6 km/h', '2 km/h'],
          0,
          'Downstream : upstream = 3 : 2 and they add up to 30. They are 18 and 12, so the stream is 6 ÷ 2 = 3.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'time-distance',
      title: 'Time and distance',
      formulas: [
        { label: 'Downstream time', text: 'Distance ÷ (boat + stream)' },
        { label: 'Upstream time', text: 'Distance ÷ (boat − stream)' },
        { label: 'Floating objects', text: 'A hat or a boat without power moves only with the stream' },
      ],
      example: {
        question: 'A boat does 10 km/h in still water in a 2 km/h stream. How long does it take to go 48 km downstream?',
        steps: [
          'Downstream speed = 12.',
          '48 ÷ 12 = 4.',
        ],
        answer: '4 hours',
      },
      questions: [
        mc(
          'A boat does 13 km/h in still water in a 4 km/h stream. How long does it take to go 68 km downstream?',
          ['4 hours', '3 hours', '5 hours', '6 hours'],
          0,
          '68 ÷ 17 = 4.'
        ),
        mc(
          'A boat does 9 km/h in still water in a 3 km/h stream. How long does it take to go 42 km upstream?',
          ['7 hours', '5 hours', '6 hours', '8 hours'],
          0,
          '42 ÷ 6 = 7.'
        ),
        mc(
          'A boat does 16 km/h in still water in a 4 km/h stream. How far does it go downstream in 15 minutes?',
          ['5 km', '3 km', '4 km', '6 km'],
          0,
          '20 km/h for 1/4 hour is 5 km.'
        ),
        mc(
          'A boat goes 30 km upstream in 5 hours. The stream flows at 2 km/h. How long does the return take?',
          ['3 hours', '4 hours', '2 hours', '5 hours'],
          0,
          'Upstream is 6, still water 8 and downstream 10 km/h. 30 ÷ 10 = 3.'
        ),
        mc(
          'A man rows three-quarters of a kilometre against the stream in 11 1/4 minutes and returns in 7 1/2 minutes. What is his speed in still water?',
          ['5 km/h', '4 km/h', '6 km/h', '1 km/h'],
          0,
          'Against the stream he does 4 km/h and with it 6 km/h. (4 + 6) ÷ 2 = 5.',
          { level: 'exam' }
        ),
        mc(
          'Rowing upstream, a man passes a bridge just as his hat falls into the river. He notices after 15 minutes, turns back at once at the same rowing speed, and catches the hat 1 km below the bridge. What is the speed of the stream?',
          ['2 km/h', '1 km/h', '4 km/h', '3 km/h'],
          0,
          'Compared with the water, the hat stays still. So he takes 15 minutes to return as well. The hat drifts 1 km in 30 minutes, which is 2 km/h.',
          { level: 'exam' }
        ),
        mc(
          'Two boats, each doing 10 km/h in still water, start at the same time from ports 80 km apart on a river that flows at 2 km/h. They move towards each other. After how many hours do they meet?',
          ['4', '5', '10', '3'],
          0,
          'One moves at 12 km/h and the other at 8 km/h. The stream cancels out: 12 + 8 = 20. 80 ÷ 20 = 4.',
          { level: 'exam' }
        ),
        mc(
          'A boat does 8 km/h in still water, and the river flows at 2 km/h. It leaves at 7:00 am for a village 30 km upstream, stops there for 1 hour, and comes back. At what time does it return?',
          ['4:00 pm', '3:00 pm', '2:30 pm', '5:00 pm'],
          0,
          'Up: 30 ÷ 6 = 5 hours. Stop: 1 hour. Down: 30 ÷ 10 = 3 hours. 9 hours after 7:00 am is 4:00 pm.',
          { level: 'exam' }
        ),
        mc(
          'A boat does 10 km/h in still water. The river usually flows at 2 km/h, but after heavy rain it flows at 4 km/h. How many more hours does a 48 km trip upstream take after the rain?',
          ['2', '1', '3', '4'],
          0,
          'After rain: 48 ÷ 6 = 8 hours. Usually: 48 ÷ 8 = 6 hours. The difference is 2.',
          { level: 'exam' }
        ),
        mc(
          'A boat that does 12 km/h in still water goes upstream for 2 hours in a river flowing at 4 km/h. Then its engine fails, and it drifts back with the water. How many hours does it take to reach its starting point?',
          ['4', '2', '1', '3'],
          0,
          'It went 2 × 8 = 16 km. It drifts back at 4 km/h. 16 ÷ 4 = 4.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'round-trip',
      title: 'Round trips',
      formulas: [
        { label: 'Total time', text: 'D ÷ (b + s) + D ÷ (b − s)' },
        { label: 'Total time, one step', text: '2 × D × b ÷ (b² − s²)' },
        { label: 'Average speed', text: '(b² − s²) ÷ b' },
      ],
      example: {
        question: 'A boat does 5 km/h in still water in a 1 km/h stream. How long does a trip of 12 km each way take?',
        steps: [
          'Down: 12 ÷ 6 = 2. Up: 12 ÷ 4 = 3.',
          'Total 5.',
        ],
        answer: '5 hours',
      },
      questions: [
        mc(
          'A boat does 8 km/h in still water in a 2 km/h stream. How long does a trip of 30 km each way take?',
          ['8 hours', '6 hours', '7 hours', '10 hours'],
          0,
          '30 ÷ 10 + 30 ÷ 6 = 3 + 5 = 8.'
        ),
        mc(
          'A boat does 6 km/h in still water in a 2 km/h stream. A round trip takes 3 hours. How far is the place?',
          ['8 km', '6 km', '9 km', '12 km'],
          0,
          'D/8 + D/4 = 3D/8 = 3, so D = 8.'
        ),
        mc(
          'A boat does 10 km/h in still water in a 5 km/h stream. What is its average speed for a round trip?',
          ['7.5 km/h', '10 km/h', '8 km/h', '8.5 km/h'],
          0,
          '(100 − 25) ÷ 10 = 7.5.'
        ),
        mc(
          'A boat does 12 km/h in still water. It goes 45 km downstream and comes back in 8 hours in total. What is the speed of the stream?',
          ['3 km/h', '2 km/h', '4 km/h', '5 km/h'],
          0,
          '45 ÷ 15 + 45 ÷ 9 = 3 + 5 = 8, so 3.'
        ),
        mc(
          'A boat does 14 km/h in still water, and the stream flows at 4 km/h. It goes downstream from A to B, turns, and comes back to C, which is halfway between A and B. The whole trip takes 19 hours. How far is A from B?',
          ['180 km', '160 km', '190 km', '200 km'],
          0,
          'For d km: d/18 + (d/2)/10 = d/18 + d/20 = 19d/180 = 19, so d = 180.',
          { level: 'exam' }
        ),
        mc(
          'A boat does 10 km/h in still water. How many minutes longer does it take to go 24 km and come back in a river flowing at 2 km/h than on a still lake?',
          ['12', '0', '20', '24'],
          0,
          'River: 24 ÷ 12 + 24 ÷ 8 = 5 hours. Lake: 48 ÷ 10 = 4.8 hours. The difference is 0.2 hours, or 12 minutes.',
          { level: 'exam' }
        ),
        mc(
          'A man rows upstream at 4 km/h and returns over the same distance downstream at 6 km/h. What is his average speed for the whole trip?',
          ['4.8 km/h', '5 km/h', '4.5 km/h', '5.2 km/h'],
          0,
          '2 × 4 × 6 ÷ (4 + 6) = 48 ÷ 10 = 4.8.',
          { level: 'exam' }
        ),
        mc(
          'A ferry goes 48 km downstream and returns, taking 10 hours in all without any stop. The river flows at 2 km/h. What is the speed of the ferry in still water?',
          ['10 km/h', '8 km/h', '12 km/h', '9 km/h'],
          0,
          'Try 10: 48 ÷ 12 + 48 ÷ 8 = 4 + 6 = 10 hours. So the speed is 10.',
          { level: 'exam' }
        ),
        mc(
          'A boat does 12 km/h in still water. It goes 27 km upstream while the river flows at 3 km/h. By the time it returns, the river is flowing at 6 km/h. How many hours is it on the move in all?',
          ['4.5', '5', '4.8', '7.5'],
          0,
          'Up: 27 ÷ 9 = 3 hours. Down: 27 ÷ 18 = 1.5 hours. In all, 4.5.',
          { level: 'exam' }
        ),
        mc(
          'A ferry does 12 km/h in still water, and the river flows at 4 km/h. It makes 3 round trips between two points 8 km apart and halts for 10 minutes after every crossing except the last. How many minutes does this take from start to finish?',
          ['320', '270', '330', '300'],
          0,
          'Down: 8 ÷ 16 = 1/2 hour. Up: 8 ÷ 8 = 1 hour. Three round trips take 3 × 90 = 270 minutes. There are 6 crossings, so 5 halts take 50. 270 + 50 = 320.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'ratios',
      title: 'Ratios and two trips',
      formulas: [
        { label: 'Upstream takes k times as long', text: 'boat : stream = (k + 1) : (k − 1)' },
        { label: 'Two different trips', text: 'Let the downstream and upstream speeds be unknown, then solve the two equations' },
      ],
      example: {
        question: 'A boat takes 3 times as long upstream as downstream. What is the ratio of boat to stream speed?',
        steps: [
          '(3 + 1) : (3 − 1) = 4 : 2',
          '= 2 : 1.',
        ],
        answer: '2 : 1',
      },
      questions: [
        mc(
          'A boat takes 5 times as long upstream as downstream. What is the ratio of boat to stream speed?',
          ['3 : 2', '5 : 1', '2 : 1', '5 : 4'],
          0,
          '(5 + 1) : (5 − 1) = 6 : 4 = 3 : 2.'
        ),
        mc(
          'A boat takes twice as long upstream as downstream. The stream flows at 3 km/h. What is the boat’s speed in still water?',
          ['9 km/h', '6 km/h', '8 km/h', '12 km/h'],
          0,
          'boat : stream = 3 : 1, so 9.'
        ),
        mc(
          'A boat goes 24 km upstream and 28 km downstream in 6 hours. It goes 30 km upstream and 21 km downstream in 6 hours 30 minutes. What is its speed in still water?',
          ['10 km/h', '4 km/h', '8 km/h', '14 km/h'],
          0,
          'Upstream 6 and downstream 14: 4 + 2 = 6 and 5 + 1.5 = 6.5. (6 + 14) ÷ 2 = 10.'
        ),
        mc(
          'A boat covers the same distance downstream in 4 hours and upstream in 6 hours. The stream flows at 2 km/h. What is the distance?',
          ['48 km', '24 km', '40 km', '60 km'],
          0,
          'd/4 − d/6 = 4 (twice the stream), so d/12 = 4 and d = 48.'
        ),
        mc(
          'A boat goes 30 km upstream and 44 km downstream in 10 hours. It also goes 40 km upstream and 55 km downstream in 13 hours. What is the speed of the stream?',
          ['3 km/h', '8 km/h', '5 km/h', '4 km/h'],
          0,
          'Speeds of 5 up and 11 down fit both: 6 + 4 = 10 and 8 + 5 = 13. The stream is (11 − 5) ÷ 2 = 3.',
          { level: 'exam' }
        ),
        mc(
          'A boat takes 1 1/2 times as long to go up a river as to come down it. What is the ratio of its speed in still water to the speed of the stream?',
          ['5 : 1', '3 : 2', '3 : 1', '6 : 1'],
          0,
          'The speeds are in the ratio 3 : 2. Boat : stream = (3 + 2) : (3 − 2) = 5 : 1.',
          { level: 'exam' }
        ),
        mc(
          'A boat does 10 km/h in still water. It needs 90 minutes less to go 36 km downstream than to go the same distance upstream. What is the speed of the stream?',
          ['2 km/h', '1 km/h', '3 km/h', '4 km/h'],
          0,
          'Try 2: 36 ÷ 8 − 36 ÷ 12 = 4.5 − 3 = 1.5 hours, which is 90 minutes. So the stream flows at 2.',
          { level: 'exam' }
        ),
        mc(
          'The speed of a boat in still water is 8 times the speed of the stream. A trip upstream takes 6 hours. How many hours does the same trip take downstream?',
          ['4 2/3', '3/4', '5', '7 5/7'],
          0,
          'The speeds are 7 parts up and 9 parts down. 6 × 7/9 = 42/9 = 4 2/3.',
          { level: 'exam' }
        ),
        mc(
          'A man rows to a place 48 km away and comes back in 14 hours in all. He finds that he can row 4 km with the stream in the same time as 3 km against it. What is the speed of the stream?',
          ['1 km/h', '2 km/h', '1.5 km/h', '3.5 km/h'],
          0,
          'The speeds are 4 : 3. 8 and 6 fit: 48 ÷ 8 + 48 ÷ 6 = 6 + 8 = 14 hours. The stream is (8 − 6) ÷ 2 = 1.',
          { level: 'exam' }
        ),
        mc(
          'A boat that does 8 km/h in still water takes 8 hours for a certain trip upstream. With a new engine it does 10 km/h in still water, and the same trip takes 6 hours. What is the speed of the stream?',
          ['2 km/h', '1 km/h', '3 km/h', '4 km/h'],
          0,
          '8 × (8 − s) = 6 × (10 − s), so 64 − 8s = 60 − 6s and s = 2.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'permutation-combination': [
    {
      slug: 'counting',
      title: 'Counting and number forming',
      formulas: [
        { label: '“And” means multiply', text: 'Steps done one after another: multiply the choices' },
        { label: '“Or” means add', text: 'Separate cases: add them' },
        { label: 'Leading zero', text: 'A number cannot start with 0' },
        { label: 'Restricted place first', text: 'Fill the last digit first for even or odd numbers' },
        { label: 'Sum of all the numbers', text: 'Sum of digits × (n − 1)! × 11…1, with n ones, for n different non-zero digits' },
      ],
      example: {
        question: 'How many 3-digit numbers can be made from 1, 2, 3, 4, 5 without repeating a digit?',
        steps: [
          '5 choices, then 4, then 3.',
          '5 × 4 × 3 = 60.',
        ],
        answer: '60',
      },
      questions: [
        mc(
          'How many 3-digit numbers can be made from 1, 2, 3, 4, 5 if digits may repeat?',
          ['125', '60', '100', '243'],
          0,
          '5 × 5 × 5 = 125.'
        ),
        mc(
          'How many 4-digit numbers can be made from 0, 1, 2, 3, 4 without repeating a digit?',
          ['96', '120', '100', '48'],
          0,
          'The first digit has 4 choices, then 4, 3 and 2: 96.'
        ),
        mc(
          'How many 3-digit odd numbers can be made from 1, 2, 3, 4, 5, 6 without repeating a digit?',
          ['60', '120', '48', '90'],
          0,
          '3 choices for the last digit, then 5 and 4: 3 × 5 × 4 = 60.'
        ),
        mc(
          'A person can choose from 4 shirts, 3 trousers and 2 pairs of shoes. How many outfits are possible?',
          ['24', '9', '12', '18'],
          0,
          '4 × 3 × 2 = 24.'
        ),
        mc(
          'A parking pass has two different letters chosen from A, B, C, D, E, followed by a three-digit number that does not start with 0. Digits may repeat. How many passes are possible?',
          ['18,000', '22,500', '20,000', '12,960'],
          0,
          'Letters: 5 × 4 = 20. Numbers: 9 × 10 × 10 = 900. 20 × 900 = 18,000.',
          { level: 'exam' }
        ),
        mc(
          'Four-digit numbers are made from the digits 2, 3, 5, 7 and 9 without repeating a digit. How many of them are greater than 7,000 and divisible by 5?',
          ['12', '24', '48', '18'],
          0,
          'The last digit must be 5 and the first must be 7 or 9. The middle two places have 3 and 2 choices. 2 × 3 × 2 = 12.',
          { level: 'exam' }
        ),
        mc(
          'How many three-digit numbers have at least one digit equal to 7?',
          ['252', '271', '300', '280'],
          0,
          'Without any 7 there are 8 × 9 × 9 = 648 numbers. 900 − 648 = 252.',
          { level: 'exam' }
        ),
        mc(
          'A painter writes every number from 1 to 100 on doors. How many times does he paint the digit 5?',
          ['20', '19', '11', '10'],
          0,
          '5 appears 10 times in the units place and 10 times in the tens place. 10 + 10 = 20. The number 55 uses it twice.',
          { level: 'exam' }
        ),
        mc(
          'A test has 5 questions with 4 options each, and a student must answer all of them. In how many ways can the student get at least one answer wrong?',
          ['1,023', '1,024', '243', '20'],
          0,
          'There are 4⁵ = 1,024 ways to answer, and only 1 has everything right. 1,024 − 1 = 1,023.',
          { level: 'exam' }
        ),
        mc(
          'All the four-digit numbers that use each of the digits 1, 2, 3 and 4 once are added together. What is the sum?',
          ['66,660', '11,110', '59,994', '26,664'],
          0,
          'There are 24 numbers, and each digit stands 6 times in every place. 6 × (1 + 2 + 3 + 4) = 60, and 60 × 1,111 = 66,660.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'words',
      title: 'Arranging letters',
      formulas: [
        { label: 'All different', text: 'n! ways' },
        { label: 'Repeated letters', text: 'n! ÷ (p! × q! × …)' },
        { label: 'r out of n', text: 'nPr = n! ÷ (n − r)!' },
        { label: 'Position in the dictionary', text: 'Count all the words that come before it, letter by letter' },
        { label: 'Everything in a wrong place', text: 'For 2, 3, 4 and 5 items: 1, 2, 9 and 44 ways' },
      ],
      example: {
        question: 'In how many ways can the letters of CHAIR be arranged?',
        steps: [
          '5 different letters.',
          '5! = 120.',
        ],
        answer: '120',
      },
      questions: [
        mc(
          'In how many ways can the letters of APPLE be arranged?',
          ['60', '120', '24', '30'],
          0,
          'P appears twice: 120 ÷ 2 = 60.'
        ),
        mc(
          'In how many ways can the letters of BANANA be arranged?',
          ['60', '120', '720', '90'],
          0,
          '720 ÷ (6 × 2) = 60.'
        ),
        mc(
          'How many 3-letter codes can be made from the letters of TIGER without repeating a letter?',
          ['60', '10', '125', '120'],
          0,
          '5 × 4 × 3 = 60 codes.'
        ),
        mc(
          'In how many ways can the letters of MISSISSIPPI be arranged?',
          ['34,650', '69,300', '11,550', '39,600'],
          0,
          '11! ÷ (4! × 4! × 2!) = 34,650.'
        ),
        mc(
          'All the arrangements of the letters of SMART are listed in dictionary order. At which position does the word SMART itself appear?',
          ['79', '73', '78', '85'],
          0,
          'Words starting with A, M or R come first: 3 × 24 = 72. Then 6 words start with SA. SMART is the first word starting with SM, so 72 + 6 + 1 = 79.',
          { level: 'exam' }
        ),
        mc(
          'How many arrangements of the letters of NUMBER start with a vowel?',
          ['240', '120', '360', '720'],
          0,
          'The first letter can be U or E, and the other 5 can be in any order. 2 × 120 = 240.',
          { level: 'exam' }
        ),
        mc(
          'In how many ways can the letters of COMMITTEE be arranged?',
          ['45,360', '90,720', '1,81,440', '60,480'],
          0,
          'There are 9 letters, with M, T and E each used twice. 3,62,880 ÷ 8 = 45,360.',
          { level: 'exam' }
        ),
        mc(
          'A ship has 4 flags of different colours. A signal is made by hoisting one or more of them, one above the other. How many different signals are possible?',
          ['64', '24', '15', '60'],
          0,
          'One flag: 4. Two: 12. Three: 24. Four: 24. 4 + 12 + 24 + 24 = 64.',
          { level: 'exam' }
        ),
        mc(
          'In how many ways can the letters of MACHINE be arranged so that the vowels are only in odd places (1st, 3rd, 5th or 7th)?',
          ['576', '144', '1,440', '96'],
          0,
          'The 3 vowels go into 4 odd places in 4 × 3 × 2 = 24 ways. The 4 other letters fill the rest in 24 ways. 24 × 24 = 576.',
          { level: 'exam' }
        ),
        mc(
          'Five letters are written to five people, and the envelopes are addressed. In how many ways can the letters be placed, one in each envelope, so that every letter is in a wrong envelope?',
          ['44', '119', '24', '96'],
          0,
          'Count all ways and add or subtract the ones with fixed letters: 120 − 120 + 60 − 20 + 5 − 1 = 44.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'together',
      title: 'Together and not together',
      formulas: [
        { label: 'Together', text: 'Tie them into one block, arrange the blocks, then arrange inside the block' },
        { label: 'Not together', text: 'All ways − together. For more than two, put the others first and use the gaps' },
        { label: 'Taking turns', text: 'n boys and n girls alternate in 2 × n! × n! ways in a line' },
        { label: 'A before B', text: 'Exactly half of all the arrangements' },
      ],
      example: {
        question: 'In how many ways can the letters of ORANGE be arranged with the vowels together?',
        steps: [
          'O, A and E are one block, so 4 items: 4! = 24.',
          '24 × 3! = 144.',
        ],
        answer: '144',
      },
      questions: [
        mc(
          'In how many ways can 5 friends stand in a line if two of them must stand together?',
          ['48', '24', '72', '120'],
          0,
          '4! × 2 = 48.'
        ),
        mc(
          'In how many ways can 5 friends stand in a line if two of them refuse to stand together?',
          ['72', '48', '60', '96'],
          0,
          '120 − 48 = 72.'
        ),
        mc(
          'In how many ways can the letters of LEADER be arranged with the vowels together?',
          ['72', '144', '36', '24'],
          0,
          '4! = 24 for the block and 3 letters. E, A, E inside: 3! ÷ 2 = 3. 24 × 3 = 72.'
        ),
        mc(
          'In how many ways can 4 boys and 3 girls stand in a line with no two girls together?',
          ['1,440', '720', '144', '5,040'],
          0,
          'Boys: 4! = 24. Girls in the 5 gaps: 5 × 4 × 3 = 60. 24 × 60 = 1,440.'
        ),
        mc(
          '4 maths books, 3 physics books and 2 chemistry books, all different, are placed on a shelf so that books of the same subject stay together. In how many ways can this be done?',
          ['1,728', '288', '864', '3,62,880'],
          0,
          'The 3 subjects can be in 3! = 6 orders. Inside them: 24 × 6 × 2 = 288. 6 × 288 = 1,728.',
          { level: 'exam' }
        ),
        mc(
          'In how many arrangements of the letters of DAUGHTER are the three vowels not all together?',
          ['36,000', '4,320', '40,320', '14,400'],
          0,
          'All: 8! = 40,320. Vowels together: 6! × 3! = 4,320. 40,320 − 4,320 = 36,000.',
          { level: 'exam' }
        ),
        mc(
          '4 boys and 4 girls stand in a line so that boys and girls alternate. In how many ways can they stand?',
          ['1,152', '576', '40,320', '2,304'],
          0,
          'The line can start with a boy or a girl. 2 × 24 × 24 = 1,152.',
          { level: 'exam' }
        ),
        mc(
          'Six speakers are to give talks one after another. Dr Sen must speak before Dr Roy, but not necessarily just before. In how many orders can the talks be given?',
          ['360', '120', '240', '600'],
          0,
          'In exactly half of all the orders Dr Sen comes first. 720 ÷ 2 = 360.',
          { level: 'exam' }
        ),
        mc(
          'Seven friends of different heights stand in a row for a photo. The tallest must be in the middle, and the two shortest must be at the two ends. In how many ways can they stand?',
          ['48', '24', '96', '240'],
          0,
          'The two shortest can take the ends in 2 ways. The other 4 fill the remaining places in 24 ways. 2 × 24 = 48.',
          { level: 'exam' }
        ),
        mc(
          'Three people sit in a row of 7 empty seats so that no two of them are next to each other. In how many ways can they sit?',
          ['60', '10', '210', '120'],
          0,
          'The 4 empty seats leave 5 gaps. Choose 3 gaps in 10 ways and arrange the people in 6 ways. 10 × 6 = 60.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'circular',
      title: 'Sitting in a circle',
      formulas: [
        { label: 'Round table', text: '(n − 1)! ways' },
        { label: 'Necklace or garland', text: '(n − 1)! ÷ 2, because it can be turned over' },
        { label: 'Two together', text: '(n − 2)! × 2' },
      ],
      example: {
        question: 'In how many ways can 5 people sit around a round table?',
        steps: [
          'Fix one person.',
          '(5 − 1)! = 24.',
        ],
        answer: '24',
      },
      questions: [
        mc(
          'In how many ways can 7 people sit around a round table?',
          ['720', '5,040', '360', '840'],
          0,
          '6! = 720.'
        ),
        mc(
          'In how many ways can 6 different beads make a necklace?',
          ['60', '120', '360', '720'],
          0,
          '5! ÷ 2 = 60.'
        ),
        mc(
          'In how many ways can 5 people sit around a round table if two of them must not sit together?',
          ['12', '24', '18', '6'],
          0,
          'All: 24. Together: 3! × 2 = 12. 24 − 12 = 12.'
        ),
        mc(
          'In how many ways can 4 men and 4 women sit around a round table with men and women alternating?',
          ['144', '576', '72', '288'],
          0,
          'Men: 3! = 6. Women in the 4 gaps: 4! = 24. 6 × 24 = 144.'
        ),
        mc(
          'Eight people sit at a round table for a dinner. The host and the hostess must sit exactly opposite each other. In how many ways can they all sit?',
          ['720', '5,040', '1,440', '120'],
          0,
          'Fix the host. The hostess has only one place. The other 6 sit in 6! = 720 ways.',
          { level: 'exam' }
        ),
        mc(
          'Six friends sit around a circular table. Anil insists on sitting between Bina and Chand, with one on each side. In how many ways can they sit?',
          ['12', '6', '24', '48'],
          0,
          'Bina and Chand can take the two sides of Anil in 2 ways, and the other 3 sit in 3! = 6 ways. 2 × 6 = 12.',
          { level: 'exam' }
        ),
        mc(
          '5 boys and 3 girls sit around a round table so that no two girls are next to each other. In how many ways can they sit?',
          ['1,440', '720', '2,880', '144'],
          0,
          'The boys sit in 4! = 24 ways and leave 5 gaps. The girls take 3 gaps in 5 × 4 × 3 = 60 ways. 24 × 60 = 1,440.',
          { level: 'exam' }
        ),
        mc(
          'Ten guests are to be seated at two round tables, 6 at the first and 4 at the second. In how many ways can this be done?',
          ['1,51,200', '25,200', '720', '3,02,400'],
          0,
          'Choose the 6 in 210 ways. Seat them in 5! = 120 and 3! = 6 ways. 210 × 120 × 6 = 1,51,200.',
          { level: 'exam' }
        ),
        mc(
          'A necklace is made from 8 different beads, and the red bead must be next to the blue one. How many different necklaces are possible?',
          ['720', '1,440', '2,520', '360'],
          0,
          'Treat the pair as one bead: 7 items in a circle give 6! = 720. The pair can be in 2 orders, and a necklace can be turned over: 720 × 2 ÷ 2 = 720.',
          { level: 'exam' }
        ),
        mc(
          'Three married couples sit around a round table, and every husband sits next to his wife. In how many ways can they sit?',
          ['16', '12', '48', '8'],
          0,
          'The 3 couples sit in a circle in 2! = 2 ways, and each couple has 2 orders. 2 × 8 = 16.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'selection',
      title: 'Choosing teams',
      formulas: [
        { label: 'Choose r from n', text: 'nCr = n! ÷ (r! × (n − r)!)' },
        { label: 'Choose or leave out', text: 'nCr = nC(n − r), so 10C8 = 10C2' },
        { label: 'At least one', text: 'All ways − ways with none' },
        { label: 'Identical items', text: 'With p, q and r of three kinds, take one or more in (p + 1)(q + 1)(r + 1) − 1 ways' },
        { label: 'Two equal teams without names', text: 'Divide the number of choices by 2' },
        { label: 'Sharing n identical things', text: 'Among r people, each getting at least 1: (n − 1)C(r − 1) ways' },
      ],
      example: {
        question: 'In how many ways can 3 students be chosen from 8?',
        steps: [
          '8 × 7 × 6 ÷ (3 × 2 × 1)',
          '= 56.',
        ],
        answer: '56',
      },
      questions: [
        mc(
          'In how many ways can 2 captains be chosen from 12 players?',
          ['66', '132', '24', '72'],
          0,
          '12 × 11 ÷ 2 = 66.'
        ),
        mc(
          'In how many ways can 3 men and 2 women be chosen from 5 men and 4 women?',
          ['60', '16', '120', '126'],
          0,
          '10 × 6 = 60.'
        ),
        mc(
          'A team of 4 is chosen from 5 boys and 4 girls with at least one girl. In how many ways?',
          ['121', '126', '125', '120'],
          0,
          'All: 126. No girls: 5. 126 − 5 = 121.'
        ),
        mc(
          'A team of 5 is chosen from 9 people. One person must be in it and another must not. In how many ways?',
          ['35', '56', '70', '21'],
          0,
          'Choose 4 more from the other 7: 35.'
        ),
        mc(
          'A team of 11 is chosen from 15 players, of whom 5 are bowlers. The team must have at least 4 bowlers. In how many ways can it be chosen?',
          ['810', '600', '1,365', '1,200'],
          0,
          '4 bowlers: 5 × 120 = 600. 5 bowlers: 1 × 210 = 210. 600 + 210 = 810.',
          { level: 'exam' }
        ),
        mc(
          'A paper has 10 questions, and a student must answer 7. At least 3 of them must come from the first 5. In how many ways can the student choose?',
          ['110', '120', '100', '50'],
          0,
          '3 + 4: 10 × 5 = 50. 4 + 3: 5 × 10 = 50. 5 + 2: 1 × 10 = 10. In all, 110.',
          { level: 'exam' }
        ),
        mc(
          'A basket has 4 apples, 3 mangoes and 2 bananas. Fruits of the same kind are identical. In how many ways can a child take one or more fruits?',
          ['59', '60', '24', '511'],
          0,
          'The child can take 0 to 4 apples, 0 to 3 mangoes and 0 to 2 bananas: 5 × 4 × 3 = 60. Leave out taking nothing: 60 − 1 = 59.',
          { level: 'exam' }
        ),
        mc(
          'Twelve students are split into two teams of 6 to play against each other. The teams have no names. In how many ways can this be done?',
          ['462', '924', '132', '6,65,280'],
          0,
          'Choosing 6 from 12 gives 924, but every split is counted twice. 924 ÷ 2 = 462.',
          { level: 'exam' }
        ),
        mc(
          'The number of ways of choosing 10 people from a group is the same as the number of ways of choosing 14 people from it. How many people are in the group?',
          ['24', '14', '28', '20'],
          0,
          'Choosing 10 is the same as leaving out n − 10. So n − 10 = 14, and n = 24.',
          { level: 'exam' }
        ),
        mc(
          'A teacher gives 7 identical chocolates to 3 children so that every child gets at least one. In how many ways can this be done?',
          ['15', '35', '36', '21'],
          0,
          'Put the 7 chocolates in a line and cut it at 2 of the 6 gaps. 6 × 5 ÷ 2 = 15.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'shapes',
      title: 'Handshakes, lines and shapes',
      formulas: [
        { label: 'Handshakes, matches or lines', text: 'n(n − 1) ÷ 2' },
        { label: 'Triangles from n points', text: 'nC3, if no three are in a line' },
        { label: 'Diagonals of an n-sided shape', text: 'n(n − 3) ÷ 2' },
        { label: 'Squares on an n × n board', text: '1² + 2² + … + n²' },
        { label: 'Routes on a grid', text: '(m + n)! ÷ (m! × n!) for m steps one way and n the other' },
        { label: 'Knock-out matches', text: 'Players − 1' },
        { label: 'Parallelograms', text: '(ways to choose 2 lines from one set) × (ways to choose 2 from the other)' },
      ],
      example: {
        question: 'How many diagonals does a hexagon have?',
        steps: [
          '6 × 3 ÷ 2',
          '= 9.',
        ],
        answer: '9',
      },
      questions: [
        mc(
          'Everyone at a party shakes hands once with everyone else. There are 66 handshakes. How many people are there?',
          ['12', '11', '13', '33'],
          0,
          '12 × 11 ÷ 2 = 66.'
        ),
        mc(
          'How many diagonals does a 10-sided polygon have?',
          ['35', '45', '30', '40'],
          0,
          '10 × 7 ÷ 2 = 35.'
        ),
        mc(
          'How many triangles can be made from 8 points if no three are in a line?',
          ['56', '28', '24', '336'],
          0,
          '8 × 7 × 6 ÷ 6 = 56.'
        ),
        mc(
          'Ten points are given and exactly 4 of them are in one line. How many triangles can be made?',
          ['116', '120', '114', '110'],
          0,
          '120 − 4 = 116.'
        ),
        mc(
          'How many squares of all sizes are there on an ordinary 8 × 8 chessboard?',
          ['204', '64', '65', '1,296'],
          0,
          'There are 64 small squares, 49 of size 2, 36 of size 3, and so on. 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204.',
          { level: 'exam' }
        ),
        mc(
          'The streets of a town form a grid. Asha’s office is 4 blocks east and 3 blocks north of her home. If she walks only east or north, how many different routes can she take?',
          ['35', '12', '7', '5,040'],
          0,
          'She walks 7 blocks and chooses which 3 of them go north. 7 × 6 × 5 ÷ 6 = 35.',
          { level: 'exam' }
        ),
        mc(
          'In a league, 8 teams play each other twice. The top four then play two semi-finals and a final. How many matches are played in all?',
          ['59', '31', '56', '115'],
          0,
          'League: 2 × 28 = 56. Knock-out: 3. 56 + 3 = 59.',
          { level: 'exam' }
        ),
        mc(
          '6 parallel lines are crossed by 5 other lines that are parallel to each other. How many parallelograms are formed?',
          ['150', '30', '20', '300'],
          0,
          'Choose 2 lines from each set. 15 × 10 = 150.',
          { level: 'exam' }
        ),
        mc(
          'Five married couples meet at a party. Every man shakes hands once with everyone except his own wife. Women do not shake hands with each other. How many handshakes are there?',
          ['30', '45', '40', '35'],
          0,
          'Between men: 10. Between a man and another man’s wife: 5 × 4 = 20. 10 + 20 = 30.',
          { level: 'exam' }
        ),
        mc(
          '64 players enter a knock-out tournament, where the loser of every match goes home. How many matches are needed to find the winner?',
          ['63', '32', '64', '2,016'],
          0,
          'Every match sends one player home, and 63 players must go. So 63 matches are needed.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'probability': [
    {
      slug: 'basics',
      title: 'Probability basics',
      formulas: [
        { label: 'Probability', text: 'Favourable outcomes ÷ all outcomes' },
        { label: 'Not happening', text: '1 − probability of happening' },
        { label: 'Odds in favour a : b', text: 'Probability = a ÷ (a + b)' },
        { label: 'A or B', text: 'P(A) + P(B) − P(both)' },
      ],
      example: {
        question: 'A number is picked from 1 to 20. What is the probability that it is a multiple of 5?',
        steps: [
          '5, 10, 15 and 20: 4 numbers.',
          '4/20 = 1/5.',
        ],
        answer: '1/5',
      },
      questions: [
        mc(
          'A number is picked from 1 to 30. What is the probability that it is prime?',
          ['1/3', '3/10', '11/30', '2/5'],
          0,
          'There are 10 primes up to 30. 10/30 = 1/3.'
        ),
        mc(
          'The probability of rain is 0.35. What is the probability of no rain?',
          ['0.65', '0.35', '0.75', '0.7'],
          0,
          '1 − 0.35 = 0.65.'
        ),
        mc(
          'The odds in favour of a team winning are 3 : 5. What is the probability that it wins?',
          ['3/8', '3/5', '5/8', '2/5'],
          0,
          '3 ÷ (3 + 5) = 3/8.'
        ),
        mc(
          'A number is picked from 1 to 25. What is the probability that it is divisible by 3 or 5?',
          ['12/25', '13/25', '11/25', '8/25'],
          0,
          '8 multiples of 3 and 5 of 5, with 15 counted twice: 12. So 12/25.'
        ),
        mc(
          'What is the probability that a leap year chosen at random has 53 Sundays?',
          ['2/7', '1/7', '53/366', '3/7'],
          0,
          '366 days are 52 weeks and 2 days. The 2 extra days can be 7 different pairs, and 2 of them include a Sunday. The probability is 2/7.',
          { level: 'exam' }
        ),
        mc(
          'A three-digit number is chosen at random. What is the probability that it is divisible by 7?',
          ['32/225', '1/7', '127/900', '71/450'],
          0,
          'The multiples run from 105 to 994, which is 128 numbers. 128/900 = 32/225.',
          { level: 'exam' }
        ),
        mc(
          'A letter is picked at random from the word PROBABILITY. What is the probability that it is a vowel (A, E, I, O or U)?',
          ['4/11', '3/11', '5/11', '4/9'],
          0,
          'The vowels are O, A, I and I. That is 4 out of 11 letters, so 4/11.',
          { level: 'exam' }
        ),
        mc(
          'Tickets are numbered 1 to 100, and one is drawn. What is the probability that its number has the digit 3 in it?',
          ['19/100', '1/5', '1/10', '11/100'],
          0,
          '10 numbers have 3 in the units place and 10 in the tens place, and 33 is counted twice. That is 19 numbers, so 19/100.',
          { level: 'exam' }
        ),
        mc(
          'Five friends stand in a line in random order. What is the probability that Amit and Bala are next to each other?',
          ['2/5', '1/5', '1/2', '1/10'],
          0,
          'Treat them as one block: 4! × 2 = 48 ways out of 120. 48/120 = 2/5.',
          { level: 'exam' }
        ),
        mc(
          'Two different numbers are chosen at random from 1 to 10. What is the probability that their sum is odd?',
          ['5/9', '1/2', '4/9', '5/18'],
          0,
          'One must be odd and the other even: 5 × 5 = 25 pairs out of 45. 25/45 = 5/9.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'coins',
      title: 'Coins',
      formulas: [
        { label: 'n coins', text: '2ⁿ outcomes' },
        { label: 'Exactly r heads', text: 'nCr ÷ 2ⁿ' },
        { label: 'At least one head', text: '1 − 1/2ⁿ' },
        { label: 'When you already know something', text: 'Count only the results that fit what you were told' },
      ],
      example: {
        question: 'Two coins are tossed. What is the probability of exactly one head?',
        steps: [
          'HT and TH out of 4.',
          '2/4 = 1/2.',
        ],
        answer: '1/2',
      },
      questions: [
        mc(
          'Three coins are tossed. What is the probability of exactly two heads?',
          ['3/8', '1/2', '1/4', '2/3'],
          0,
          '3 ways out of 8, which is 3/8.'
        ),
        mc(
          'Four coins are tossed. What is the probability of at least one head?',
          ['15/16', '1/16', '7/8', '3/4'],
          0,
          '1 − 1/16 = 15/16.'
        ),
        mc(
          'Four coins are tossed. What is the probability of exactly two heads?',
          ['3/8', '1/2', '1/4', '5/16'],
          0,
          '6 ways out of 16 = 3/8.'
        ),
        mc(
          'Three coins are tossed. What is the probability that all three show the same side?',
          ['1/4', '1/8', '3/8', '1/2'],
          0,
          'HHH and TTT: 2/8 = 1/4.'
        ),
        mc(
          'Five coins are tossed together. What is the probability of getting at least 4 heads?',
          ['3/16', '5/32', '1/32', '1/8'],
          0,
          '4 heads can come in 5 ways and 5 heads in 1 way. 6/32 = 3/16.',
          { level: 'exam' }
        ),
        mc(
          'A coin is tossed again and again until a head appears. What is the probability that the first head comes on the third toss?',
          ['1/8', '3/8', '1/3', '1/4'],
          0,
          'The tosses must be tail, tail, head. 1/2 × 1/2 × 1/2 = 1/8.',
          { level: 'exam' }
        ),
        mc(
          'A coin is tossed 4 times. What is the probability that two heads never come one right after the other?',
          ['1/2', '3/8', '5/16', '7/16'],
          0,
          'No head: 1 way. One head: 4 ways. Two heads apart: 3 ways. 8/16 = 1/2.',
          { level: 'exam' }
        ),
        mc(
          'A coin and a dice are thrown together. What is the probability of getting a head and a number greater than 4?',
          ['1/6', '5/6', '1/3', '1/4'],
          0,
          '1/2 × 2/6 = 1/6.',
          { level: 'exam' }
        ),
        mc(
          'Three coins are tossed, and you are told that at least one of them shows a head. What is the probability that all three show heads?',
          ['1/7', '1/8', '1/4', '3/7'],
          0,
          'Leaving out three tails, 7 results are possible, and only 1 has three heads. The probability is 1/7.',
          { level: 'exam' }
        ),
        mc(
          'A coin is bent so that a head is twice as likely as a tail. It is tossed twice. What is the probability of getting exactly one head?',
          ['4/9', '1/2', '2/9', '5/9'],
          0,
          'A head has probability 2/3 and a tail 1/3. 2 × 2/3 × 1/3 = 4/9.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'dice',
      title: 'Dice',
      formulas: [
        { label: 'Two dice', text: '36 outcomes' },
        { label: 'Ways to get sums 2 to 12', text: '1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1' },
        { label: 'A double', text: '6 out of 36' },
        { label: 'Three or more dice', text: '6 × 6 × 6 … results, one 6 for each dice' },
      ],
      example: {
        question: 'Two dice are thrown. What is the probability that the sum is 7?',
        steps: [
          '6 ways out of 36.',
          '= 1/6.',
        ],
        answer: '1/6',
      },
      questions: [
        mc(
          'Two dice are thrown. What is the probability of a double?',
          ['1/6', '1/12', '1/36', '5/36'],
          0,
          '6 out of 36 = 1/6.'
        ),
        mc(
          'Two dice are thrown. What is the probability that the sum is more than 9?',
          ['1/6', '5/18', '1/12', '1/4'],
          0,
          'Sums 10, 11 and 12: 3 + 2 + 1 = 6. 6/36 = 1/6.'
        ),
        mc(
          'Two dice are thrown. What is the probability that the sum is a prime number?',
          ['5/12', '7/18', '1/2', '4/9'],
          0,
          '2, 3, 5, 7 and 11: 1 + 2 + 4 + 6 + 2 = 15. 15/36 = 5/12.'
        ),
        mc(
          'Two dice are thrown. What is the probability that at least one shows 6?',
          ['11/36', '1/3', '1/6', '25/36'],
          0,
          '1 − 25/36 = 11/36.'
        ),
        mc(
          'Two dice are thrown, and the two numbers are multiplied. What is the probability that the product is even?',
          ['3/4', '1/2', '1/4', '2/3'],
          0,
          'The product is odd only when both are odd: 1/2 × 1/2 = 1/4. 1 − 1/4 = 3/4.',
          { level: 'exam' }
        ),
        mc(
          'Two dice are thrown. What is the probability that the sum is divisible by 4?',
          ['1/4', '1/3', '2/9', '5/18'],
          0,
          'Sums 4, 8 and 12 come in 3 + 5 + 1 = 9 ways. 9/36 = 1/4.',
          { level: 'exam' }
        ),
        mc(
          'Three dice are thrown together. What is the probability that the sum is 4?',
          ['1/72', '1/216', '1/54', '1/36'],
          0,
          'The only way is 1, 1, 2 in some order: 3 ways. 3/216 = 1/72.',
          { level: 'exam' }
        ),
        mc(
          'Two dice are thrown one after the other. The first shows 5. What is the probability that the total is more than 8?',
          ['1/2', '5/18', '1/3', '2/3'],
          0,
          'The second dice must show 4, 5 or 6. 3/6 = 1/2.',
          { level: 'exam' }
        ),
        mc(
          'Ravi and Sita each throw a dice. What is the probability that Ravi’s number is greater than Sita’s?',
          ['5/12', '1/2', '7/12', '1/3'],
          0,
          'In 6 of the 36 cases they are equal. The other 30 are shared equally. 15/36 = 5/12.',
          { level: 'exam' }
        ),
        mc(
          'A dice is thrown 4 times. What is the probability of getting at least one 6?',
          ['671/1296', '2/3', '625/1296', '1/1296'],
          0,
          'The probability of no 6 at all is 5/6 four times over: 625/1296. 1 − 625/1296 = 671/1296.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'cards',
      title: 'Playing cards',
      formulas: [
        { label: 'The pack', text: '52 cards: 4 suits of 13, 26 red and 26 black' },
        { label: 'Face cards', text: '12: king, queen and jack of each suit' },
        { label: 'Two cards together', text: 'Choose 2 from 52: 1,326 ways' },
      ],
      example: {
        question: 'One card is drawn from a pack. What is the probability that it is a queen?',
        steps: [
          '4 queens in 52 cards.',
          '= 1/13.',
        ],
        answer: '1/13',
      },
      questions: [
        mc(
          'One card is drawn. What is the probability that it is a face card?',
          ['3/13', '4/13', '1/4', '1/13'],
          0,
          '12/52 = 3/13.'
        ),
        mc(
          'One card is drawn. What is the probability that it is a red card or a king?',
          ['7/13', '15/26', '1/2', '6/13'],
          0,
          '26 + 4 − 2 = 28. 28/52 = 7/13.'
        ),
        mc(
          'Two cards are drawn together. What is the probability that both are aces?',
          ['1/221', '1/169', '1/13', '2/221'],
          0,
          '6 ÷ 1,326 = 1/221.'
        ),
        mc(
          'Two cards are drawn together. What is the probability that both are hearts?',
          ['1/17', '1/16', '1/4', '2/17'],
          0,
          '13/52 × 12/51 = 1/17.'
        ),
        mc(
          'One card is drawn from a pack. What is the probability that it is neither a heart nor a king?',
          ['9/13', '35/52', '4/13', '3/4'],
          0,
          'Hearts and kings together are 13 + 4 − 1 = 16 cards. 36/52 = 9/13.',
          { level: 'exam' }
        ),
        mc(
          'Two cards are drawn one after the other without putting the first one back. What is the probability that the first is a king and the second is a queen?',
          ['4/663', '1/169', '8/663', '1/221'],
          0,
          '4/52 × 4/51 = 16/2652 = 4/663.',
          { level: 'exam' }
        ),
        mc(
          'Two cards are drawn together from a pack. What is the probability that one is a spade and the other is a heart?',
          ['13/102', '1/8', '13/204', '13/51'],
          0,
          '13 × 13 = 169 ways out of 1,326. 169/1326 = 13/102.',
          { level: 'exam' }
        ),
        mc(
          'All the kings, queens and jacks are taken out of a pack. One card is drawn from the rest. What is the probability that it is an ace?',
          ['1/10', '1/13', '1/12', '1/9'],
          0,
          '40 cards are left, and 4 of them are aces. 4/40 = 1/10.',
          { level: 'exam' }
        ),
        mc(
          'Ria draws a card and says only, “It is a face card.” What is the probability that it is a king?',
          ['1/3', '1/13', '3/13', '1/4'],
          0,
          'There are 12 face cards, and 4 of them are kings. 4/12 = 1/3.',
          { level: 'exam' }
        ),
        mc(
          'Four cards are drawn together from a pack. What is the probability that all four suits appear?',
          ['2197/20825', '1/256', '1/4', '44/4165'],
          0,
          'There are 13 × 13 × 13 × 13 = 28,561 ways out of 2,70,725. This simplifies to 2197/20825.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'balls',
      title: 'Balls from a bag',
      formulas: [
        { label: 'One ball', text: 'That colour ÷ all balls' },
        { label: 'Two balls, not put back', text: 'Multiply, with one ball fewer the second time' },
        { label: 'Two balls, put back', text: 'The second draw is the same as the first' },
        { label: 'Different colours', text: '2 × first × second, or count with nCr' },
        { label: 'Choosing a bag first', text: '½ × chance from bag 1 + ½ × chance from bag 2' },
      ],
      example: {
        question: 'A bag has 4 red and 6 blue balls. Two are drawn together. What is the probability that both are red?',
        steps: [
          '4/10 × 3/9',
          '= 2/15.',
        ],
        answer: '2/15',
      },
      questions: [
        mc(
          'A bag has 3 red, 4 green and 5 blue balls. One is drawn. What is the probability that it is not green?',
          ['2/3', '1/3', '3/4', '5/12'],
          0,
          '8 of the 12 are not green. 8/12 = 2/3.'
        ),
        mc(
          'A bag has 5 white and 4 black balls. Two are drawn together. What is the probability of one of each colour?',
          ['5/9', '4/9', '5/18', '20/81'],
          0,
          '5 × 4 = 20 ways out of 36 = 5/9.'
        ),
        mc(
          'A bag has 6 red and 4 white balls. One is drawn, put back, and another is drawn. What is the probability that both are red?',
          ['9/25', '1/3', '3/5', '4/25'],
          0,
          '6/10 × 6/10 = 9/25.'
        ),
        mc(
          'A bag has 4 red and 4 blue balls. Two are drawn together. What is the probability that both are the same colour?',
          ['3/7', '1/2', '4/7', '3/14'],
          0,
          '(6 + 6) ÷ 28 = 3/7.'
        ),
        mc(
          'A bag has 5 red, 4 blue and 3 green balls. Three balls are drawn together. What is the probability that all three have different colours?',
          ['3/11', '1/3', '5/144', '1/4'],
          0,
          '5 × 4 × 3 = 60 ways out of 220. 60/220 = 3/11.',
          { level: 'exam' }
        ),
        mc(
          'Bag 1 has 4 white and 2 black balls. Bag 2 has 3 white and 5 black balls. One ball is drawn from each bag. What is the probability that both have the same colour?',
          ['11/24', '1/4', '13/24', '1/2'],
          0,
          'Both white: 4/6 × 3/8 = 1/4. Both black: 2/6 × 5/8 = 5/24. 6/24 + 5/24 = 11/24.',
          { level: 'exam' }
        ),
        mc(
          'Bag 1 has 3 red and 5 blue balls, and Bag 2 has 6 red and 2 blue balls. A bag is chosen by tossing a coin, and one ball is drawn from it. What is the probability that the ball is red?',
          ['9/16', '5/8', '9/32', '1/2'],
          0,
          '1/2 × 3/8 + 1/2 × 6/8 = 3/16 + 6/16 = 9/16.',
          { level: 'exam' }
        ),
        mc(
          'A box has 10 bulbs, and 3 of them are faulty. A customer picks 2 at random. What is the probability that at least one is faulty?',
          ['8/15', '7/15', '3/10', '1/15'],
          0,
          'Both are good in 21 of 45 ways, which is 7/15. 1 − 7/15 = 8/15.',
          { level: 'exam' }
        ),
        mc(
          'A bag has 6 red balls and some blue balls. The probability of drawing a blue ball is twice that of drawing a red one. How many blue balls are there?',
          ['12', '3', '6', '18'],
          0,
          'Blue balls must be twice as many as red ones. 2 × 6 = 12.',
          { level: 'exam' }
        ),
        mc(
          'A bag has 5 red and 3 black balls. One ball is taken out and put away without looking at it. A second ball is then drawn. What is the probability that the second ball is red?',
          ['5/8', '4/7', '5/7', '1/2'],
          0,
          '5/8 × 4/7 + 3/8 × 5/7 = 35/56 = 5/8. An unseen first draw changes nothing.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'independent',
      title: 'Independent events',
      formulas: [
        { label: 'Both happen', text: 'P(A) × P(B)' },
        { label: 'At least one happens', text: '1 − (1 − P(A)) × (1 − P(B))' },
        { label: 'Exactly one happens', text: 'P(A) × not B + not A × P(B)' },
      ],
      example: {
        question: 'A hits a target 1 time in 3 and B 1 time in 4. Both shoot once. What is the probability that both hit?',
        steps: [
          '1/3 × 1/4',
          '= 1/12.',
        ],
        answer: '1/12',
      },
      questions: [
        mc(
          'A solves a problem with probability 2/3 and B with 3/4. What is the probability that at least one solves it?',
          ['11/12', '1/2', '5/6', '1/12'],
          0,
          '1 − 1/3 × 1/4 = 11/12.'
        ),
        mc(
          'A tells the truth 3/4 of the time and B 4/5. What is the probability that they contradict each other?',
          ['7/20', '3/20', '1/5', '3/5'],
          0,
          '3/4 × 1/5 + 1/4 × 4/5 = 3/20 + 4/20 = 7/20.'
        ),
        mc(
          'Three students solve a problem with probabilities 1/2, 1/3 and 1/4. What is the probability that it is solved?',
          ['3/4', '1/24', '1/4', '7/12'],
          0,
          '1 − 1/2 × 2/3 × 3/4 = 1 − 1/4 = 3/4.'
        ),
        mc(
          'A husband is selected with probability 1/7 and a wife with 1/5. What is the probability that only one is selected?',
          ['2/7', '1/35', '11/35', '12/35'],
          0,
          '4/35 + 6/35 = 10/35 = 2/7.'
        ),
        mc(
          'Three machines work on a given day with probabilities 1/2, 2/3 and 3/4. A factory runs if at least two of them work. What is the probability that the factory runs?',
          ['17/24', '1/4', '11/24', '23/24'],
          0,
          'All three: 1/4 = 6/24. Exactly two: 2/24 + 3/24 + 6/24 = 11/24. 6/24 + 11/24 = 17/24.',
          { level: 'exam' }
        ),
        mc(
          'A player hits a target with probability 1/4 in each shot. What is the smallest number of shots needed so that the chance of at least one hit is more than 2/3?',
          ['4', '3', '5', '2'],
          0,
          'The chance of missing every time must be below 1/3. Three misses: 27/64, which is about 0.42. Four misses: 81/256, about 0.32. So 4 shots are needed.',
          { level: 'exam' }
        ),
        mc(
          'The probability of rain on a day is 1/4. A bus is late with probability 1/2 when it rains and 1/5 when it does not. What is the probability that the bus is late?',
          ['11/40', '7/10', '7/20', '1/8'],
          0,
          '1/4 × 1/2 + 3/4 × 1/5 = 5/40 + 6/40 = 11/40.',
          { level: 'exam' }
        ),
        mc(
          'A and B take turns to toss a fair coin, and A goes first. The first one to get a head wins. What is the probability that A wins?',
          ['2/3', '1/2', '3/4', '5/8'],
          0,
          'A can win on toss 1, 3, 5, …: 1/2 + 1/8 + 1/32 + … This endless sum is 1/2 ÷ 3/4 = 2/3.',
          { level: 'exam' }
        ),
        mc(
          'Two events are independent. The first has probability 1/4, and the probability that at least one of them happens is 1/2. What is the probability of the second event?',
          ['1/3', '1/4', '2/3', '1/8'],
          0,
          'Neither happens with probability 1/2 = 3/4 × (not second). So not second = 1/2 ÷ 3/4 = 2/3, and the second has probability 1/3.',
          { level: 'exam' }
        ),
        mc(
          'In a best-of-three match, the first player to win two games is the winner. A wins each game with probability 2/3. What is the probability that A wins the match?',
          ['20/27', '2/3', '4/9', '8/27'],
          0,
          'A wins 2–0 with probability 4/9 = 12/27, and 2–1 with probability 2 × 4/27 = 8/27. In all, 20/27.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'geometry-mensuration': [
    {
      slug: 'triangles',
      title: 'Angles and triangles',
      formulas: [
        { label: 'Angles of a triangle', text: 'Add up to 180°' },
        { label: 'Right triangle', text: 'a² + b² = c². Learn 3-4-5, 5-12-13, 8-15-17, 7-24-25' },
        { label: 'Area of a triangle', text: '½ × base × height, or √(s(s − a)(s − b)(s − c))' },
        { label: 'Polygon', text: 'Inside angles add up to (n − 2) × 180°. Outside angles add up to 360°' },
        { label: 'Third side', text: 'Less than the sum and more than the difference of the other two sides' },
        { label: 'Similar triangles', text: 'Ratio of areas = (ratio of sides)²' },
      ],
      example: {
        question: 'A right triangle has shorter sides of 6 cm and 8 cm. How long is the longest side?',
        steps: [
          '36 + 64 = 100.',
          '√100 = 10.',
        ],
        answer: '10 cm',
      },
      questions: [
        mc(
          'The angles of a triangle are in the ratio 2 : 3 : 4. What is the largest angle?',
          ['80°', '60°', '90°', '100°'],
          0,
          '9 parts are 180°, so one part is 20° and 4 parts are 80°.'
        ),
        mc(
          'What is the area of a triangle with sides 13, 14 and 15 cm?',
          ['84 cm²', '91 cm²', '90 cm²', '105 cm²'],
          0,
          's = 21. √(21 × 8 × 7 × 6) = √7,056 = 84.'
        ),
        mc(
          'A 25 m ladder reaches a window 24 m high. How far is its foot from the wall?',
          ['7 m', '1 m', '5 m', '9 m'],
          0,
          '625 − 576 = 49, and √49 = 7.'
        ),
        mc(
          'Each inside angle of a regular polygon is 144°. How many sides does it have?',
          ['10', '8', '9', '12'],
          0,
          'The outside angle is 36°. 360 ÷ 36 = 10.'
        ),
        mc(
          'A 10 m ladder leans against a wall with its foot 6 m from the wall. The foot is then pulled 2 m farther away. How far does the top of the ladder slide down?',
          ['2 m', '1 m', '3 m', '4 m'],
          0,
          'At first the top is at √(100 − 36) = 8 m. Then it is at √(100 − 64) = 6 m. It slides down 2 m.',
          { level: 'exam' }
        ),
        mc(
          'Two poles, 6 m and 11 m high, stand 12 m apart on level ground. A wire joins their tops. How long is the wire?',
          ['13 m', '12 m', '17 m', '15 m'],
          0,
          'The heights differ by 5 m. √(144 + 25) = √169 = 13.',
          { level: 'exam' }
        ),
        mc(
          'Two sides of a triangle are 7 cm and 12 cm. The third side is also a whole number of centimetres. How many different lengths can it have?',
          ['13', '12', '14', '15'],
          0,
          'It must be more than 12 − 7 = 5 and less than 12 + 7 = 19. From 6 to 18 there are 13 lengths.',
          { level: 'exam' }
        ),
        mc(
          'The perimeter of a right triangle is 60 cm and its longest side is 26 cm. What is its area?',
          ['120 cm²', '240 cm²', '130 cm²', '144 cm²'],
          0,
          'The two shorter sides add up to 34, and their squares add up to 676. They are 10 and 24. 10 × 24 ÷ 2 = 120.',
          { level: 'exam' }
        ),
        mc(
          'The inside angles of a polygon add up to 5 times the sum of its outside angles. How many sides does it have?',
          ['12', '10', '11', '7'],
          0,
          'The outside angles add up to 360°, so the inside angles add up to 1,800°. 1,800 ÷ 180 = 10, and 10 + 2 = 12.',
          { level: 'exam' }
        ),
        mc(
          'In a triangular field, a straight fence is built parallel to one side. It meets the other two sides one-third of the way down from the opposite corner. What is the ratio of the area of the small triangle to the area of the rest of the field?',
          ['1 : 8', '1 : 3', '1 : 9', '1 : 2'],
          0,
          'The small triangle has 1/3 of the lengths, so it has 1/9 of the area. The rest is 8/9. The ratio is 1 : 8.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'quadrilaterals',
      title: 'Squares, rectangles and paths',
      formulas: [
        { label: 'Rectangle', text: 'Area = l × b, perimeter = 2(l + b), diagonal = √(l² + b²)' },
        { label: 'Square', text: 'Area = a² or diagonal² ÷ 2' },
        { label: 'Parallelogram, rhombus, trapezium', text: 'b × h, ½ × d₁ × d₂, ½ × (sum of parallel sides) × h' },
        { label: 'Path around', text: 'Outer area − inner area' },
        { label: 'Two crossing paths', text: 'w × (l + b − w) for paths of width w' },
      ],
      example: {
        question: 'A rectangle is 15 m by 8 m. How long is its diagonal?',
        steps: [
          '225 + 64 = 289.',
          '√289 = 17.',
        ],
        answer: '17 m',
      },
      questions: [
        mc(
          'The perimeter of a rectangle is 56 cm and its length is 18 cm. What is its area?',
          ['180 cm²', '190 cm²', '160 cm²', '200 cm²'],
          0,
          'Breadth = 28 − 18 = 10. 18 × 10 = 180.'
        ),
        mc(
          'The diagonal of a square is 12 cm. What is its area?',
          ['72 cm²', '144 cm²', '36 cm²', '64 cm²'],
          0,
          '12 × 12 ÷ 2 = 72.'
        ),
        mc(
          'A rhombus has diagonals of 16 cm and 12 cm. What is its perimeter?',
          ['40 cm', '28 cm', '48 cm', '56 cm'],
          0,
          'Half diagonals 8 and 6 give a side of 10. 4 × 10 = 40.'
        ),
        mc(
          'A 3 m wide path runs inside the edge of a 30 m by 20 m park. What is the area of the path?',
          ['264 m²', '336 m²', '300 m²', '150 m²'],
          0,
          'Inner park: 24 × 14 = 336. 600 − 336 = 264.'
        ),
        mc(
          'A room 12 m by 9 m is to be fully covered with carpet that is 75 cm wide and costs ₹80 a metre. How much will the carpet cost?',
          ['₹11,520', '₹8,640', '₹6,480', '₹14,400'],
          0,
          'The floor is 108 m². The carpet length is 108 ÷ 0.75 = 144 m. 144 × 80 = 11,520.',
          { level: 'exam' }
        ),
        mc(
          'A park is 60 m long and 40 m wide. Two paths, each 5 m wide, run through the middle, one along the length and the other along the breadth. What is the total area of the paths?',
          ['475 m²', '500 m²', '525 m²', '450 m²'],
          0,
          '60 × 5 + 40 × 5 = 500, but the 5 × 5 crossing is counted twice. 500 − 25 = 475.',
          { level: 'exam' }
        ),
        mc(
          'A square and a rectangle have the same perimeter. The area of the square is 400 cm², and the sides of the rectangle are in the ratio 3 : 2. What is the area of the rectangle?',
          ['384 cm²', '400 cm²', '376 cm²', '600 cm²'],
          0,
          'The perimeter is 80, so the sides add up to 40: 24 and 16. 24 × 16 = 384.',
          { level: 'exam' }
        ),
        mc(
          'If the length of a rectangle is reduced by 5 m and its breadth is increased by 3 m, its area falls by 9 m². If the length is increased by 3 m and the breadth by 2 m, its area rises by 67 m². What is its area?',
          ['153 m²', '144 m²', '162 m²', '136 m²'],
          0,
          'The two conditions give 3l − 5b = 6 and 2l + 3b = 61. So l = 17 and b = 9. 17 × 9 = 153.',
          { level: 'exam' }
        ),
        mc(
          'A floor is 8 m by 6 m. A border 50 cm wide is left all around, and the rest is covered with square tiles of side 25 cm. How many tiles are needed?',
          ['560', '768', '660', '528'],
          0,
          'The tiled part is 7 m by 5 m. That is 28 tiles by 20 tiles. 28 × 20 = 560.',
          { level: 'exam' }
        ),
        mc(
          'A field is shaped like a trapezium with an area of 1,440 m². Its parallel sides are in the ratio 3 : 5, and the distance between them is 24 m. How long is the longer parallel side?',
          ['75 m', '45 m', '60 m', '72 m'],
          0,
          'The sides add up to 2 × 1,440 ÷ 24 = 120. The longer one is 120 × 5/8 = 75.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'circles',
      title: 'Circles',
      formulas: [
        { label: 'Area of a circle', text: 'πr²' },
        { label: 'Circumference', text: '2πr' },
        { label: 'Arc and sector', text: 'Take angle ÷ 360 of the circumference or area' },
        { label: 'Wheel', text: 'Distance = turns × circumference' },
        { label: 'Ring or circular track', text: 'π × (R² − r²)' },
      ],
      example: {
        question: 'What is the area of a circle of radius 7 cm? (π = 22/7)',
        steps: [
          '22/7 × 7 × 7',
          '= 154.',
        ],
        answer: '154 cm²',
      },
      questions: [
        mc(
          'What is the circumference of a circle of diameter 28 cm? (π = 22/7)',
          ['88 cm', '44 cm', '176 cm', '616 cm'],
          0,
          '22/7 × 28 = 88.'
        ),
        mc(
          'A wheel of radius 35 cm makes 500 turns. How far does it go? (π = 22/7)',
          ['1,100 m', '550 m', '2,200 m', '1,000 m'],
          0,
          'One turn is 220 cm. 220 × 500 = 1,10,000 cm = 1,100 m.'
        ),
        mc(
          'What is the area of a sector of radius 21 cm and angle 60°? (π = 22/7)',
          ['231 cm²', '462 cm²', '132 cm²', '198 cm²'],
          0,
          'The full circle is 1,386. One sixth is 231.'
        ),
        mc(
          'A wire bent into a square encloses 121 cm². It is then bent into a circle. What is the circle’s area? (π = 22/7)',
          ['154 cm²', '121 cm²', '144 cm²', '176 cm²'],
          0,
          'The wire is 44 cm long, so the radius is 7 and the area is 154.'
        ),
        mc(
          'A cow is tied with a 14 m rope to a post at one corner inside a square field of side 20 m. Over what area can it graze? (π = 22/7)',
          ['154 m²', '616 m²', '308 m²', '400 m²'],
          0,
          'It can graze a quarter of a circle: 22/7 × 14 × 14 ÷ 4 = 154.',
          { level: 'exam' }
        ),
        mc(
          'The inner edge of a circular track is 440 m long, and the track is 14 m wide. What is the area of the track? (π = 22/7)',
          ['6,776 m²', '6,160 m²', '7,392 m²', '15,400 m²'],
          0,
          'The inner radius is 70 m and the outer radius is 84 m. 22/7 × (7,056 − 4,900) = 22/7 × 2,156 = 6,776.',
          { level: 'exam' }
        ),
        mc(
          'The minute hand of a clock is 10.5 cm long. What area does it sweep in 20 minutes? (π = 22/7)',
          ['115.5 cm²', '346.5 cm²', '22 cm²', '57.75 cm²'],
          0,
          'The full circle is 22/7 × 10.5 × 10.5 = 346.5. 20 minutes is one-third of it: 115.5.',
          { level: 'exam' }
        ),
        mc(
          'The largest possible circle is cut from a square sheet of side 14 cm. How much of the sheet is wasted? (π = 22/7)',
          ['42 cm²', '154 cm²', '49 cm²', '56 cm²'],
          0,
          'The circle has radius 7, so its area is 154. 14 × 14 = 196, and 196 − 154 = 42.',
          { level: 'exam' }
        ),
        mc(
          'The front wheels of a cart have a circumference of 2 m and the back wheels 3 m. On a journey, a front wheel makes 10 more turns than a back wheel. How long is the journey?',
          ['60 m', '30 m', '50 m', '120 m'],
          0,
          'Every 6 m, the front wheel turns 3 times and the back wheel twice. 10 extra turns need 10 × 6 = 60 m.',
          { level: 'exam' }
        ),
        mc(
          'A rope lies exactly around the edge of a circular pond. A new rope, 44 m longer, makes a circle that is the same distance from the edge everywhere. How far is it from the edge? (π = 22/7)',
          ['7 m', '14 m', '22 m', '11 m'],
          0,
          'The radius grows by 44 ÷ (2 × 22/7) = 7 m, whatever the size of the pond.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'cubes',
      title: 'Cubes and boxes',
      formulas: [
        { label: 'Cuboid', text: 'Volume = l × b × h, surface = 2(lb + bh + hl)' },
        { label: 'Cube', text: 'Volume = a³, surface = 6a²' },
        { label: 'Longest rod in a box', text: '√(l² + b² + h²)' },
        { label: 'Four walls of a room', text: '2(l + b) × h' },
        { label: 'Painted cube cut into n × n × n', text: '3 faces painted: 8. 2 faces: 12(n − 2). 1 face: 6(n − 2)². None: (n − 2)³' },
        { label: 'Rise of water', text: 'Volume dropped in ÷ area of the base' },
        { label: 'Three faces known', text: 'Volume = √(product of the three face areas)' },
      ],
      example: {
        question: 'A cube has a surface area of 150 cm². What is its volume?',
        steps: [
          'One face is 150 ÷ 6 = 25, so the edge is 5.',
          '5³ = 125.',
        ],
        answer: '125 cm³',
      },
      questions: [
        mc(
          'What is the longest rod that fits in a room of 12 m by 9 m by 8 m?',
          ['17 m', '15 m', '29 m', '16 m'],
          0,
          '144 + 81 + 64 = 289, and √289 = 17.'
        ),
        mc(
          'How many cubes of edge 3 cm can be cut from a cube of edge 12 cm?',
          ['64', '16', '48', '27'],
          0,
          '4 along each edge: 4 × 4 × 4 = 64.'
        ),
        mc(
          'What is the area of the four walls of a room 10 m by 7 m by 5 m?',
          ['170 m²', '350 m²', '120 m²', '240 m²'],
          0,
          '2 × (10 + 7) × 5 = 170.'
        ),
        mc(
          'Each edge of a cube is increased by 50%. By what percent does its surface area increase?',
          ['125%', '50%', '100%', '150%'],
          0,
          '1.5 × 1.5 = 2.25, so 125% more.'
        ),
        mc(
          'A wooden cube with an edge of 4 cm is painted red on all sides and then cut into 1 cm cubes. How many of the small cubes have exactly two red faces?',
          ['24', '8', '12', '48'],
          0,
          'These cubes lie along the 12 edges but not at the corners. Each edge has 4 − 2 = 2 of them. 12 × 2 = 24.',
          { level: 'exam' }
        ),
        mc(
          'A tank with a base of 2 m by 1.5 m is partly filled with water. Ten iron cubes with edges of 30 cm are dropped in and sink completely, and no water spills. By how much does the water level rise?',
          ['9 cm', '3 cm', '27 cm', '90 cm'],
          0,
          'The cubes take up 10 × 27,000 = 2,70,000 cm³. The base is 200 × 150 = 30,000 cm². 2,70,000 ÷ 30,000 = 9.',
          { level: 'exam' }
        ),
        mc(
          'Squares of side 4 cm are cut from the four corners of a sheet measuring 32 cm by 20 cm. The sides are folded up to make an open box. What is its volume?',
          ['1,152 cm³', '1,792 cm³', '2,560 cm³', '2,496 cm³'],
          0,
          'The base is 32 − 8 = 24 by 20 − 8 = 12, and the height is 4. 24 × 12 × 4 = 1,152.',
          { level: 'exam' }
        ),
        mc(
          'A closed wooden box measures 22 cm by 17 cm by 12 cm outside, and the wood is 1 cm thick. What is the volume of the wood?',
          ['1,488 cm³', '3,000 cm³', '1,122 cm³', '1,128 cm³'],
          0,
          'Outside: 22 × 17 × 12 = 4,488. Inside: 20 × 15 × 10 = 3,000. 4,488 − 3,000 = 1,488.',
          { level: 'exam' }
        ),
        mc(
          'Three faces of a box that meet at one corner have areas of 12, 15 and 20 cm². What is the volume of the box?',
          ['60 cm³', '47 cm³', '94 cm³', '3,600 cm³'],
          0,
          'Multiplying the three areas gives the square of the volume: 12 × 15 × 20 = 3,600. √3,600 = 60.',
          { level: 'exam' }
        ),
        mc(
          'How many bricks, each 25 cm by 11.25 cm by 6 cm, are needed to build a wall 8 m long, 6 m high and 22.5 cm thick?',
          ['6,400', '5,600', '6,000', '7,200'],
          0,
          'Wall: 800 × 600 × 22.5 = 1,08,00,000 cm³. Brick: 25 × 11.25 × 6 = 1,687.5 cm³. The number is 6,400.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'solids',
      title: 'Cylinders, cones and spheres',
      formulas: [
        { label: 'Cylinder', text: 'Volume = πr²h, curved surface = 2πrh' },
        { label: 'Cone', text: 'Volume = ⅓πr²h, curved surface = πrl, l = √(r² + h²)' },
        { label: 'Sphere', text: 'Volume = (4/3)πr³, surface = 4πr²' },
        { label: 'Melting', text: 'The volume stays the same' },
      ],
      example: {
        question: 'What is the volume of a cylinder of radius 7 cm and height 10 cm? (π = 22/7)',
        steps: [
          '22/7 × 49 × 10',
          '= 1,540.',
        ],
        answer: '1,540 cm³',
      },
      questions: [
        mc(
          'What is the volume of a cone of radius 7 cm and height 12 cm? (π = 22/7)',
          ['616 cm³', '1,848 cm³', '308 cm³', '924 cm³'],
          0,
          '1/3 × 22/7 × 49 × 12 = 616.'
        ),
        mc(
          'What is the surface area of a sphere of radius 7 cm? (π = 22/7)',
          ['616 cm²', '154 cm²', '308 cm²', '1,232 cm²'],
          0,
          '4 × 22/7 × 49 = 616 cm².'
        ),
        mc(
          'A metal ball of radius 6 cm is melted into balls of radius 2 cm. How many are made?',
          ['27', '3', '9', '18'],
          0,
          '(6 ÷ 2)³ = 27.'
        ),
        mc(
          'A cone has radius 5 cm and height 12 cm. What is its slant height?',
          ['13 cm', '17 cm', '15 cm', '11 cm'],
          0,
          '25 + 144 = 169, and √169 = 13.'
        ),
        mc(
          'A cylinder of radius 6 cm and height 15 cm is full of ice cream. It is shared equally among 10 children in cones with a half-ball on top. The height of the cone part is 4 times its radius. What is the radius of each cone?',
          ['3 cm', '2 cm', '4 cm', '6 cm'],
          0,
          'Leaving out π, there is 36 × 15 = 540, so 54 for each child. Cone and half-ball together hold 4/3 r³ + 2/3 r³ = 2r³. 2r³ = 54 gives r = 3.',
          { level: 'exam' }
        ),
        mc(
          'A well 7 m across is dug 20 m deep. The earth is spread evenly to form a platform 22 m by 14 m. How high is the platform? (π = 22/7)',
          ['2.5 m', '5 m', '3.5 m', '10 m'],
          0,
          'Earth: 22/7 × 3.5 × 3.5 × 20 = 770 m³. Platform base: 22 × 14 = 308 m². 770 ÷ 308 = 2.5.',
          { level: 'exam' }
        ),
        mc(
          'A garden roller is 84 cm across and 120 cm long. What area does it level in 500 full turns? (π = 22/7)',
          ['1,584 m²', '792 m²', '3,168 m²', '1,008 m²'],
          0,
          'One turn covers 22/7 × 0.84 × 1.2 = 3.168 m². 3.168 × 500 = 1,584.',
          { level: 'exam' }
        ),
        mc(
          'A solid metal ball of radius 6 cm is lowered into a cylinder of radius 12 cm that is partly filled with water. The ball goes fully under water. By how much does the water rise?',
          ['2 cm', '1 cm', '3 cm', '6 cm'],
          0,
          'Leaving out π, the ball is 4/3 × 216 = 288. The base of the cylinder is 144. 288 ÷ 144 = 2.',
          { level: 'exam' }
        ),
        mc(
          'Coins 1.5 cm across and 0.2 cm thick are melted to make a solid cylinder 4.5 cm across and 10 cm high. How many coins are needed?',
          ['450', '150', '225', '50'],
          0,
          'The cylinder is 3 times as wide, so 9 times in area, and 10 ÷ 0.2 = 50 times as high. 9 × 50 = 450.',
          { level: 'exam' }
        ),
        mc(
          'A solid ball is cut into two equal halves. By what percent does the total surface area increase?',
          ['50%', '25%', '100%', '0%'],
          0,
          'The ball has 4πr². The cut adds two flat circles, 2πr². 2 ÷ 4 = 50%.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'percent-change',
      title: 'Changing the size',
      formulas: [
        { label: 'Change in area', text: 'Use the successive change rule on the two sides' },
        { label: 'All lengths × k', text: 'Area × k² and volume × k³' },
        { label: 'Change in a cylinder', text: 'Volume changes with r² and with h' },
      ],
      example: {
        question: 'The radius of a circle is increased by 10%. By what percent does its area increase?',
        steps: [
          '10 + 10 + 1',
          '= 21%.',
        ],
        answer: '21%',
      },
      questions: [
        mc(
          'The length of a rectangle rises by 10% and the breadth falls by 10%. How does the area change?',
          ['Falls by 1%', 'Falls by 0%', 'Falls by 2%', 'Falls by 10%'],
          0,
          '10 − 10 − 1 = −1%.'
        ),
        mc(
          'Every edge of a cube is doubled. How many times larger is the volume?',
          ['8 times', '2 times', '4 times', '6 times'],
          0,
          '2 × 2 × 2 = 8.'
        ),
        mc(
          'The radius of a cylinder is halved. How many times taller must it be to keep the same volume?',
          ['4 times', '2 times', '8 times', '3 times'],
          0,
          'r² becomes 1/4, so the height must be 4 times.'
        ),
        mc(
          'The area of a square becomes 9 times. How many times longer is its side?',
          ['3 times', '9 times', '81 times', '6 times'],
          0,
          '√9 = 3.'
        ),
        mc(
          'A large cube is cut into 27 equal small cubes. How many times the surface area of the large cube is the total surface area of the small cubes?',
          ['3 times', '9 times', '27 times', '1 time'],
          0,
          'With an edge of 3, the large cube has 6 × 9 = 54. The small ones have 27 × 6 = 162. 162 ÷ 54 = 3.',
          { level: 'exam' }
        ),
        mc(
          'The radius of a cylinder is increased by 20% and its height is reduced by 25%. What happens to its volume?',
          ['It rises by 8%', 'It rises by 5%', 'It rises by 15%', 'It rises by 10%'],
          0,
          '1.2 × 1.2 × 0.75 = 1.08, so it rises by 8%.',
          { level: 'exam' }
        ),
        mc(
          'The length of a rectangular plot is increased by 50%. By what percent must its breadth be reduced to keep the area the same?',
          ['33.33%', '50%', '25%', '20%'],
          0,
          'The breadth becomes 1 ÷ 1.5 = 2/3 of what it was. The cut is 1/3, or 33.33%.',
          { level: 'exam' }
        ),
        mc(
          'A shop sells one 12-inch round pizza or two 8-inch round pizzas for the same price. The inches are measured across the pizza. By what percent is the 12-inch one larger than the two small ones together?',
          ['12.5%', '0%', '25%', '112.5%'],
          0,
          'Areas follow the square of the width: 144 against 64 + 64 = 128. 16 ÷ 128 = 12.5%.',
          { level: 'exam' }
        ),
        mc(
          'Air is pumped into a round balloon until its surface area is 44% larger. By what percent does its volume increase?',
          ['72.8%', '44%', '66%', '20%'],
          0,
          '1.44 = 1.2 × 1.2, so the radius grows by 20%. 1.2 × 1.2 × 1.2 = 1.728, a rise of 72.8%.',
          { level: 'exam' }
        ),
        mc(
          'While measuring a rectangle, a student takes the length 5% too large and the breadth 4% too small. What is the error in the calculated area?',
          ['0.8% too large', '1% too large', '1.2% too large', '9% too large'],
          0,
          '1.05 × 0.96 = 1.008, so the area is 0.8% too large.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'algebra-progressions': [
    {
      slug: 'linear',
      title: 'Linear equations',
      formulas: [
        { label: 'Two unknowns', text: 'Make one coefficient equal and subtract' },
        { label: 'Add or subtract the lines', text: 'Adding or subtracting the equations often gives the answer directly' },
        { label: 'Word problems', text: 'Name the unknown, then write one equation for each sentence' },
        { label: 'Work backwards', text: 'Start from the final number and undo each step in reverse order' },
      ],
      example: {
        question: 'If x + y = 20 and x − y = 6, what is x?',
        steps: [
          'Add the two: 2x = 26.',
          'x = 13.',
        ],
        answer: '13',
      },
      questions: [
        mc(
          'If 2x + 3y = 23 and 3x + 2y = 22, what is x + y?',
          ['9', '8', '10', '11'],
          0,
          'Add the two: 5x + 5y = 45, so x + y = 9.'
        ),
        mc(
          '5 pens and 3 books cost ₹110. 3 pens and 5 books cost ₹130. What does one book cost?',
          ['₹20', '₹10', '₹15', '₹25'],
          0,
          'Adding gives pen + book = 30. Subtracting gives book − pen = 10. The book costs ₹20.'
        ),
        mc(
          'There are 30 heads and 84 legs among hens and cows. How many cows are there?',
          ['12', '10', '15', '18'],
          0,
          'If all were hens there would be 60 legs. The extra 24 ÷ 2 = 12 cows.'
        ),
        mc(
          'Three consecutive numbers add up to 72. What is the largest?',
          ['25', '23', '24', '26'],
          0,
          'The middle number is 72 ÷ 3 = 24, so the largest is 25.'
        ),
        mc(
          'If 1 is added to both the numerator and the denominator of a fraction, it becomes 4/5. If 5 is subtracted from both, it becomes 1/2. What is the fraction?',
          ['7/9', '3/4', '11/14', '9/11'],
          0,
          '5n + 5 = 4d + 4 and 2n − 10 = d − 5. So d = 2n − 5, which gives n = 7 and d = 9. The fraction is 7/9.',
          { level: 'exam' }
        ),
        mc(
          'A bag has 50 notes, some of ₹100 and the rest of ₹500. They add up to ₹17,000. How many ₹500 notes are there?',
          ['30', '20', '34', '28'],
          0,
          'If all were ₹100, the total would be 5,000. The extra 12,000 ÷ 400 = 30 notes.',
          { level: 'exam' }
        ),
        mc(
          'If A gives B ₹30, B will have twice as much as A. If instead B gives A ₹10, A will have three times as much as B. How much money does A have?',
          ['₹62', '₹34', '₹52', '₹72'],
          0,
          'B + 30 = 2(A − 30) and A + 10 = 3(B − 10). These give B = 34 and A = 62.',
          { level: 'exam' }
        ),
        mc(
          '3 pens, 7 pencils and 1 eraser cost ₹55. 4 pens, 10 pencils and 1 eraser cost ₹72. What do 1 pen, 1 pencil and 1 eraser cost together?',
          ['₹21', '₹17', '₹23', '₹38'],
          0,
          'Take 3 times the first bill and subtract twice the second. That leaves 9 − 8 = 1 pen, 21 − 20 = 1 pencil and 3 − 2 = 1 eraser. 165 − 144 = 21.',
          { level: 'exam' }
        ),
        mc(
          'A bus starts with some passengers. At the first stop half of them get off and 6 get on. At the second stop one-third of those on board get off and 4 get on. The bus now has 24 passengers. How many did it start with?',
          ['48', '36', '42', '60'],
          0,
          'Work backwards. 24 − 4 = 20 is two-thirds of 30. 30 − 6 = 24 is half of 48.',
          { level: 'exam' }
        ),
        mc(
          'Two candles have the same height. One burns out in 4 hours and the other in 3 hours. They are lit at the same time. After how many minutes is the first exactly twice as tall as the second?',
          ['144', '120', '150', '160'],
          0,
          '1 − t/4 = 2(1 − t/3) gives 5t/12 = 1, so t = 2.4 hours. 2.4 × 60 = 144.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'quadratic',
      title: 'Quadratic equations',
      formulas: [
        { label: 'For ax² + bx + c = 0', text: 'Sum of roots = −b/a, product of roots = c/a' },
        { label: 'Factorise', text: 'Find two numbers with the right sum and product' },
        { label: 'Discriminant b² − 4ac', text: 'Above 0: two roots. 0: equal roots. Below 0: no real roots' },
        { label: 'Endless roots', text: 'Call the whole thing x. The part inside is again x' },
        { label: 'Largest area or product', text: 'With a fixed sum, the product is largest when the two numbers are equal' },
      ],
      example: {
        question: 'What are the roots of x² − 7x + 12 = 0?',
        steps: [
          'Two numbers that add to 7 and multiply to 12.',
          '3 and 4.',
        ],
        answer: '3 and 4',
      },
      questions: [
        mc(
          'What is the larger root of x² − 9x + 20 = 0?',
          ['5', '4', '9', '10'],
          0,
          '4 and 5 add to 9 and multiply to 20.'
        ),
        mc(
          'What is the sum of the roots of 2x² − 10x + 7 = 0?',
          ['5', '10', '−5', '7'],
          0,
          '10 ÷ 2 = 5.'
        ),
        mc(
          'For which positive k does x² + kx + 36 = 0 have equal roots?',
          ['12', '6', '9', '18'],
          0,
          'k² = 4 × 36 = 144, so k = 12.'
        ),
        mc(
          'The product of two consecutive positive numbers is 156. What is the smaller one?',
          ['12', '11', '13', '14'],
          0,
          '12 × 13 = 156.'
        ),
        mc(
          'A garden is 3 m longer than it is wide, and its area is 180 m². How wide is it?',
          ['12 m', '15 m', '10 m', '9 m'],
          0,
          'w × (w + 3) = 180, and 12 × 15 = 180. The garden is 12 m wide.',
          { level: 'exam' }
        ),
        mc(
          'Two students solve the same equation x² + bx + c = 0. One copies c wrongly and gets the roots 8 and 2. The other copies b wrongly and gets the roots −9 and −1. What are the correct roots?',
          ['1 and 9', '8 and 1', '2 and 9', '−9 and −1'],
          0,
          'The first has the right sum: 8 + 2 = 10. The second has the right product: 9. The numbers with sum 10 and product 9 are 1 and 9.',
          { level: 'exam' }
        ),
        mc(
          'The roots of x² − kx + 20 = 0 differ by 1, and k is positive. What is k?',
          ['9', '8', '10', '12'],
          0,
          'The product is 20 and the difference is 1, so the roots are 4 and 5. 4 + 5 = 9.',
          { level: 'exam' }
        ),
        mc(
          '₹1,200 is to be shared equally among some people. If 5 of them do not come, each of the others gets ₹20 more. How many people were there at first?',
          ['20', '15', '25', '30'],
          0,
          'Try 20: 1,200 ÷ 20 = 60 and 1,200 ÷ 15 = 80, which is 20 more. So there were 20.',
          { level: 'exam' }
        ),
        mc(
          'A number is made like this: take the square root of 6, add 6 and take the square root again, and keep doing this forever: √(6 + √(6 + √(6 + …))). What is its value?',
          ['3', '6', '2', '7'],
          0,
          'If the value is x, then x² = 6 + x. x = 3 fits, because 9 = 6 + 3.',
          { level: 'exam' }
        ),
        mc(
          'A farmer has 40 m of fencing and wants to enclose a rectangular garden. What is the largest area he can enclose?',
          ['100 m²', '96 m²', '400 m²', '75 m²'],
          0,
          'The length and breadth add up to 20. The area is largest when they are equal: 10 × 10 = 100.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'identities',
      title: 'Algebra identities',
      formulas: [
        { label: 'Squares', text: '(a + b)² = a² + 2ab + b²' },
        { label: 'Difference of squares', text: 'a² − b² = (a + b)(a − b)' },
        { label: 'Reciprocals', text: 'x² + 1/x² = (x + 1/x)² − 2' },
        { label: 'Cubes', text: 'a³ + b³ = (a + b)³ − 3ab(a + b)' },
        { label: 'Cubes of reciprocals', text: 'x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)' },
        { label: 'Three squares', text: '(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)' },
        { label: 'Difference of cubes', text: 'a³ − b³ = (a − b)³ + 3ab(a − b)' },
      ],
      example: {
        question: 'If a + b = 9 and ab = 20, what is a² + b²?',
        steps: [
          '(a + b)² − 2ab',
          '= 81 − 40 = 41.',
        ],
        answer: '41',
      },
      questions: [
        mc(
          'What is 103² − 97²?',
          ['1,200', '600', '1,000', '1,206'],
          0,
          '(103 + 97) × (103 − 97) = 200 × 6 = 1,200.'
        ),
        mc(
          'If x + 1/x = 4, what is x² + 1/x²?',
          ['14', '16', '18', '12'],
          0,
          '16 − 2 = 14.'
        ),
        mc(
          'If x − 1/x = 3, what is x² + 1/x²?',
          ['11', '7', '9', '13'],
          0,
          '9 + 2 = 11.'
        ),
        mc(
          'If a + b = 5 and ab = 6, what is a³ + b³?',
          ['35', '125', '65', '95'],
          0,
          '125 − 3 × 6 × 5 = 35.'
        ),
        mc(
          'If x + 1/x = 3, what is x³ + 1/x³?',
          ['18', '27', '24', '9'],
          0,
          '(x + 1/x)³ − 3(x + 1/x) = 27 − 9 = 18.',
          { level: 'exam' }
        ),
        mc(
          'If a² + b² + c² = 50 and ab + bc + ca = 47, and all three are positive, what is a + b + c?',
          ['12', '97', '14', '10'],
          0,
          '(a + b + c)² = 50 + 2 × 47 = 144. √144 = 12.',
          { level: 'exam' }
        ),
        mc(
          'What is the value of 0.87 × 0.87 × 0.87 + 0.13 × 0.13 × 0.13 + 3 × 0.87 × 0.13?',
          ['1', '0.74', '0.9', '1.1'],
          0,
          'With a = 0.87 and b = 0.13, a + b = 1. Then a³ + b³ + 3ab = a³ + b³ + 3ab(a + b) = (a + b)³ = 1.',
          { level: 'exam' }
        ),
        mc(
          'If a − b = 4 and ab = 45, what is a³ − b³?',
          ['604', '64', '540', '476'],
          0,
          'a³ − b³ = (a − b)³ + 3ab(a − b) = 64 + 540 = 604.',
          { level: 'exam' }
        ),
        mc(
          'Without a calculator, find 999 × 1,001 + 1.',
          ['10,00,000', '9,99,999', '10,01,000', '10,00,001'],
          0,
          '999 × 1,001 = (1,000 − 1)(1,000 + 1) = 10,00,000 − 1. Add 1 to get 10,00,000.',
          { level: 'exam' }
        ),
        mc(
          'If x = √3 + √2, what is x² + 1/x²?',
          ['10', '12', '8', '14'],
          0,
          '1/x = √3 − √2, so x + 1/x = 2√3. Its square is 12, and 12 − 2 = 10.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'ap',
      title: 'Arithmetic progressions',
      formulas: [
        { label: 'nth term', text: 'a + (n − 1)d' },
        { label: 'Sum of an AP', text: 'n/2 × (first + last)' },
        { label: 'Number of terms', text: '(last − first) ÷ d + 1' },
        { label: 'Three numbers in AP', text: 'Call them a − d, a and a + d' },
        { label: 'A term from the sum', text: 'nth term = (sum of n terms) − (sum of n − 1 terms)' },
      ],
      example: {
        question: 'What is the 10th term of 5, 8, 11, …?',
        steps: [
          '5 + 9 × 3',
          '= 32.',
        ],
        answer: '32',
      },
      questions: [
        mc(
          'What is the 25th term of 4, 9, 14, …?',
          ['124', '119', '129', '125'],
          0,
          '4 + 24 × 5 = 124.'
        ),
        mc(
          'What is the sum of all numbers from 1 to 100?',
          ['5,050', '5,000', '5,100', '4,950'],
          0,
          '100 ÷ 2 × 101 = 5,050.'
        ),
        mc(
          'How many terms are there in 7, 13, 19, …, 205?',
          ['34', '33', '35', '36'],
          0,
          '(205 − 7) ÷ 6 + 1 = 34.'
        ),
        mc(
          'The 3rd term of an AP is 12 and the 7th is 28. What is the first term?',
          ['4', '3', '5', '8'],
          0,
          '4 steps add 16, so d = 4. 12 − 8 = 4.'
        ),
        mc(
          'Rahul repays a loan of ₹3,250 without interest. He pays ₹20 in the first month and increases the payment by ₹15 every month. In how many months does he clear the loan?',
          ['20', '18', '25', '22'],
          0,
          '20 months: the last payment is 20 + 19 × 15 = 305. (20 + 305) ÷ 2 × 20 = 3,250.',
          { level: 'exam' }
        ),
        mc(
          'What is the sum of all the numbers between 100 and 300 that are divisible by 7?',
          ['5,586', '5,488', '5,880', '5,187'],
          0,
          'They run from 105 to 294, which is 28 numbers. (105 + 294) ÷ 2 × 28 = 5,586.',
          { level: 'exam' }
        ),
        mc(
          'A hall has 20 seats in the first row, and each row has 2 more seats than the one in front of it. There are 25 rows. How many seats does the hall have?',
          ['1,100', '1,150', '1,050', '550'],
          0,
          'The last row has 20 + 48 = 68 seats. (20 + 68) ÷ 2 × 25 = 1,100.',
          { level: 'exam' }
        ),
        mc(
          'Three numbers in arithmetic progression add up to 27, and their product is 504. What is the largest of them?',
          ['14', '12', '13', '18'],
          0,
          'The middle one is 27 ÷ 3 = 9. The other two multiply to 56 and add up to 18, so they are 4 and 14.',
          { level: 'exam' }
        ),
        mc(
          'A clock strikes once at 1 o’clock, twice at 2 o’clock, and so on up to 12. How many times does it strike in a full day?',
          ['156', '78', '144', '300'],
          0,
          '1 + 2 + … + 12 = 78, and it does this twice a day. 78 × 2 = 156.',
          { level: 'exam' }
        ),
        mc(
          'The sum of the first n terms of a series is 3n² + 5n. What is its 10th term?',
          ['62', '350', '35', '56'],
          0,
          'The sum of 10 terms is 350 and the sum of 9 terms is 288. 350 − 288 = 62.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'gp',
      title: 'Geometric progressions',
      formulas: [
        { label: 'nth term', text: 'a × rⁿ⁻¹' },
        { label: 'Sum of a GP', text: 'a(rⁿ − 1) ÷ (r − 1)' },
        { label: 'Endless sum', text: 'a ÷ (1 − r) when r is between −1 and 1' },
        { label: 'Three numbers in GP', text: 'Call them a ÷ r, a and a × r' },
        { label: 'Repeating decimals', text: '0.ababab… = ab ÷ 99' },
      ],
      example: {
        question: 'What is the 6th term of 3, 6, 12, …?',
        steps: [
          '3 × 2⁵',
          '= 96.',
        ],
        answer: '96',
      },
      questions: [
        mc(
          'What is the 5th term of 2, 6, 18, …?',
          ['162', '54', '486', '160'],
          0,
          '2 × 81 = 162.'
        ),
        mc(
          'What is the sum of 1 + 2 + 4 + … + 512?',
          ['1,023', '1,024', '1,022', '511'],
          0,
          '2¹⁰ − 1 = 1,023.'
        ),
        mc(
          'What is the endless sum 8 + 4 + 2 + 1 + … ?',
          ['16', '15', '18', '32'],
          0,
          '8 ÷ (1 − 1/2) = 16.'
        ),
        mc(
          'A ball is dropped from 81 m and each time bounces to 2/3 of its last height. How high is the 4th bounce?',
          ['16 m', '24 m', '36 m', '54 m'],
          0,
          '81 → 54 → 36 → 24 → 16.'
        ),
        mc(
          'One grain of rice is placed on the first square of a chessboard, 2 on the second, 4 on the third, and so on. How many grains are there on the first 8 squares together?',
          ['255', '128', '256', '127'],
          0,
          '1 + 2 + 4 + … + 128 = 2⁸ − 1 = 255.',
          { level: 'exam' }
        ),
        mc(
          'A ball is dropped from a height of 100 m. After each bounce it rises to half the height it fell from. What total distance does it travel before it stops?',
          ['300 m', '200 m', '250 m', '150 m'],
          0,
          'It falls 100 m. Then it goes up and down 50, 25, 12.5, …, which add up to 100 each way. 100 + 100 + 100 = 300.',
          { level: 'exam' }
        ),
        mc(
          'Three numbers in geometric progression have a product of 216 and a sum of 19. What is the largest of them?',
          ['9', '8', '12', '6'],
          0,
          'The middle one is 6, because 6³ = 216. The other two multiply to 36 and add up to 13, so they are 4 and 9.',
          { level: 'exam' }
        ),
        mc(
          'A person sends a message to 3 friends. Each of them sends it to 3 new people, and so on. After 5 such rounds, how many people know the message, including the first person?',
          ['364', '243', '363', '121'],
          0,
          '1 + 3 + 9 + 27 + 81 + 243 = 364.',
          { level: 'exam' }
        ),
        mc(
          'Which fraction is equal to 0.232323…, where 23 repeats forever?',
          ['23/99', '23/100', '23/90', '7/33'],
          0,
          'It is 0.23 + 0.0023 + …, a series with first term 23/100 and ratio 1/100. The sum is 23/100 ÷ 99/100 = 23/99.',
          { level: 'exam' }
        ),
        mc(
          'The 3rd term of a geometric progression is 12 and the 6th term is 96. What is the first term?',
          ['3', '2', '4', '6'],
          0,
          'From the 3rd to the 6th term the number is multiplied by 8 = 2³, so the ratio is 2. 12 ÷ 4 = 3.',
          { level: 'exam' }
        ),
      ],
    },
    {
      slug: 'indices-logs',
      title: 'Powers and logs',
      formulas: [
        { label: 'Multiply and divide', text: 'aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ' },
        { label: 'Power of a power', text: '(aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ' },
        { label: 'Logs', text: 'log ab = log a + log b, log a/b = log a − log b, log aⁿ = n log a' },
        { label: 'Digits in aᵇ', text: 'Whole part of b × log₁₀ a, plus 1' },
        { label: 'Same base', text: 'If aˣ = aʸ, then x = y' },
        { label: 'Comparing large powers', text: 'Give them the same power, then compare the bases' },
        { label: 'Chain of logs', text: 'logₐ b × log_b c = logₐ c' },
      ],
      example: {
        question: 'If 2ˣ = 64, what is x?',
        steps: [
          '64 = 2⁶.',
          'x = 6.',
        ],
        answer: '6',
      },
      questions: [
        mc(
          'What is 27 to the power 2/3?',
          ['9', '6', '18', '3'],
          0,
          'The cube root of 27 is 3, and 3² = 9.'
        ),
        mc(
          'If 3ˣ⁺¹ = 243, what is x?',
          ['4', '3', '5', '6'],
          0,
          '243 = 3⁵, so x + 1 = 5.'
        ),
        mc(
          'What is log₂ 32 + log₃ 27?',
          ['8', '15', '59', '6'],
          0,
          '5 + 3 = 8.'
        ),
        mc(
          'Given log₁₀ 3 = 0.477, how many digits does 3²⁰ have?',
          ['10', '9', '11', '20'],
          0,
          '20 × 0.477 = 9.54. The whole part is 9, plus 1 = 10.'
        ),
        mc(
          'If 2ˣ = 8ʸ⁺¹ and 9ʸ = 3ˣ⁻⁹, what is x + y?',
          ['27', '21', '24', '30'],
          0,
          'x = 3y + 3 and 2y = x − 9. So 2y = 3y − 6, which gives y = 6 and x = 21. 21 + 6 = 27.',
          { level: 'exam' }
        ),
        mc(
          'Which of these is the largest?',
          ['3⁴⁸', '2⁶⁰', '4³⁶', '5²⁴'],
          0,
          'Take the 12th root of each: 2⁵ = 32, 3⁴ = 81, 4³ = 64 and 5² = 25. The largest is 3⁴⁸.',
          { level: 'exam' }
        ),
        mc(
          'If 3ˣ⁺² − 3ˣ = 72, what is x?',
          ['2', '3', '4', '8'],
          0,
          '3ˣ × (9 − 1) = 72, so 3ˣ = 9 and x = 2.',
          { level: 'exam' }
        ),
        mc(
          'Given log₁₀ 2 = 0.3010, how many digits are there in 2⁶⁴?',
          ['20', '19', '21', '64'],
          0,
          '64 × 0.3010 = 19.264. The whole part is 19, plus 1 gives 20.',
          { level: 'exam' }
        ),
        mc(
          'If log₁₀ x + log₁₀ (x − 3) = 1, what is x?',
          ['5', '2', '10', '13'],
          0,
          'x × (x − 3) = 10, and 5 × 2 = 10. x = −2 is not allowed, so x = 5.',
          { level: 'exam' }
        ),
        mc(
          'What is the value of log₂ 3 × log₃ 4 × log₄ 5 × log₅ 6 × log₆ 7 × log₇ 8?',
          ['3', '1', '8', '6'],
          0,
          'Each term cancels with the next one, leaving log₂ 8 = 3.',
          { level: 'exam' }
        ),
      ],
    },
  ],
  'data-interpretation': [
    {
      slug: 'tables',
      title: 'Reading tables',
      formulas: [
        { label: 'Read the table first', text: 'Read the title, the units and the row and column names' },
        { label: 'Share', text: 'Part ÷ total × 100' },
        { label: 'Use only what you need', text: 'Read only the rows the question needs' },
      ],
      example: {
        question: 'A shop sells 40, 60 and 50 cakes on three days. What share was sold on the second day?',
        steps: [
          'Total = 150.',
          '60 ÷ 150 = 40%.',
        ],
        answer: '40%',
      },
      questions: [
        mc(
          'How many laptops did all three branches sell in 2023?',
          ['1,230', '1,150', '1,290', '1,500'],
          0,
          '480 + 450 + 300 = 1,230.',
          { table: TABLE_1 }
        ),
        mc(
          'What share of the 2024 sales came from Pune?',
          ['40%', '36%', '45%', '50%'],
          0,
          '600 ÷ 1,500 × 100 = 40%.',
          { table: TABLE_1 }
        ),
        mc(
          'Which branch sold the most over the three years?',
          ['Delhi', 'Pune', 'Kochi', 'Delhi and Pune are equal'],
          0,
          'Delhi 1,490, Pune 1,480, Kochi 910.',
          { table: TABLE_1 }
        ),
        mc(
          'How many more laptops did Delhi sell than Kochi over the three years?',
          ['580', '570', '540', '610'],
          0,
          '1,490 − 910 = 580.',
          { table: TABLE_1 }
        ),
        mc(
          'Which city had the highest pass percentage in 2023?',
          ['Kolkata', 'Chennai', 'Pune', 'Jaipur'],
          0,
          'Pune 60%, Chennai 65%, Kolkata 70% and Jaipur 50%. Chennai had the most passes, but Kolkata had the highest percentage.',
          { level: 'exam', table: TABLE_2 }
        ),
        mc(
          'What was the overall pass percentage of the four cities together in 2024? Round to two decimals.',
          ['64.62%', '66.25%', '65%', '62%'],
          0,
          '2,520 passed out of 3,900. 2,520 ÷ 3,900 = 64.62%. Averaging the four percentages would give the wrong answer.',
          { level: 'exam', table: TABLE_2 }
        ),
        mc(
          'In which city did the pass percentage fall from 2023 to 2024?',
          ['Chennai', 'Pune', 'Kolkata', 'Jaipur'],
          0,
          'Pune went from 60% to 65%, Kolkata from 70% to 75% and Jaipur from 50% to 65%. Only Chennai fell, from 65% to 60%.',
          { level: 'exam', table: TABLE_2 }
        ),
        mc(
          'How many candidates failed in the four cities together in 2023?',
          ['1,340', '1,380', '2,060', '1,440'],
          0,
          '3,400 took the test and 2,060 passed. 3,400 − 2,060 = 1,340.',
          { level: 'exam', table: TABLE_2 }
        ),
        mc(
          'What is the ratio of the number who passed in Pune in 2023 to the number who passed in Kolkata in 2024?',
          ['16 : 15', '48 : 35', '13 : 9', '15 : 16'],
          0,
          '480 : 450 = 16 : 15.',
          { level: 'exam', table: TABLE_2 }
        ),
        mc(
          'In 2024, women were 40% of all who passed and 25% of all who failed. How many women took the test in 2024?',
          ['1,353', '1,008', '1,268', '1,560'],
          0,
          '2,520 passed and 1,380 failed. 2,520 × 0.4 = 1,008 and 1,380 × 0.25 = 345. 1,008 + 345 = 1,353.',
          { level: 'exam', table: TABLE_2 }
        ),
      ],
    },
    {
      slug: 'growth',
      title: 'Growth and change',
      formulas: [
        { label: 'Growth %', text: '(new − old) ÷ old × 100' },
        { label: 'Several years', text: '(last − first) ÷ first × 100' },
        { label: 'Number or percent?', text: 'The biggest rise in number is not always the biggest rise in percent' },
      ],
      example: {
        question: 'Sales go from 80 to 100. What is the growth?',
        steps: [
          'Rise = 20.',
          '20 ÷ 80 = 25%.',
        ],
        answer: '25%',
      },
      questions: [
        mc(
          'By what percent did revenue grow from 2020 to 2022?',
          ['50%', '33%', '40%', '100%'],
          0,
          '100 ÷ 200 = 50%.',
          { chart: CHART_1 }
        ),
        mc(
          'In which year did revenue grow by the highest percentage over the year before?',
          ['2021', '2022', '2023', '2024'],
          0,
          '2021: 25%. 2022: 20%. 2023: a fall. 2024: 20%.',
          { chart: CHART_1 }
        ),
        mc(
          'By what percent did revenue fall from 2022 to 2023?',
          ['10%', '9%', '12%', '30%'],
          0,
          '30 ÷ 300 = 10%.',
          { chart: CHART_1 }
        ),
        mc(
          'Profit is revenue minus expenses. What was the profit as a percentage of revenue in 2024?',
          ['25%', '20%', '30%', '33%'],
          0,
          '324 − 243 = 81. 81 ÷ 324 = 25%.',
          { chart: CHART_1 }
        ),
        mc(
          'In which year did Company A have its highest percentage growth over the year before?',
          ['2024', '2021', '2022', '2023'],
          0,
          '2021: 25%. 2022: 20%. 2023: a fall. 2024: 27 ÷ 54 = 50%. The highest was in 2024.',
          { level: 'exam', chart: CHART_2 }
        ),
        mc(
          'From 2021 to 2024, in how many years did Company A have a better percentage change than Company B?',
          ['3', '1', '2', '4'],
          0,
          '2021: 25% against 5%. 2022: 20% against a fall. 2023: a fall against 33.33%. 2024: 50% against 25%. A was better in 3 years.',
          { level: 'exam', chart: CHART_2 }
        ),
        mc(
          'By what percent did the total sales of the two companies grow from 2020 to 2024?',
          ['55%', '66%', '45%', '67%'],
          0,
          'The total went from 120 to 186. 66 ÷ 120 = 55%.',
          { level: 'exam', chart: CHART_2 }
        ),
        mc(
          'If Company A grows in 2025 by the same percentage as in 2024, how many phones will it sell in 2025?',
          ['121.5 thousand', '108 thousand', '105.3 thousand', '131 thousand'],
          0,
          'The growth in 2024 was 50%. 81 × 1.5 = 121.5.',
          { level: 'exam', chart: CHART_2 }
        ),
        mc(
          'Company B’s sales in 2022 were what percent less than its average sales for 2021 and 2023?',
          ['25%', '21%', '20%', '33%'],
          0,
          'The average of 84 and 84 is 84. 84 − 63 = 21, and 21 ÷ 84 = 25%.',
          { level: 'exam', chart: CHART_2 }
        ),
        mc(
          'In which year did Company A have its largest share of the total sales of the two companies?',
          ['2022', '2024', '2023', '2021'],
          0,
          'In 2022, 60 ÷ 123 is about 49%. In 2024, 81 ÷ 186 is about 44%. The other years are lower, so it was 2022.',
          { level: 'exam', chart: CHART_2 }
        ),
      ],
    },
    {
      slug: 'pie',
      title: 'Pie charts',
      formulas: [
        { label: 'Full circle', text: '360° = 100%, so 1% = 3.6°' },
        { label: 'Angle to amount', text: 'Angle ÷ 360 × total' },
        { label: 'Percent to angle', text: 'Percent × 3.6' },
      ],
      example: {
        question: 'A slice of a pie chart is 72°. What percent of the total is it?',
        steps: [
          '72 ÷ 360',
          '= 20%.',
        ],
        answer: '20%',
      },
      questions: [
        mc(
          'How much is spent on rent each month?',
          ['₹15,000', '₹12,000', '₹18,000', '₹20,000'],
          0,
          '90 ÷ 360 × 60,000 = 15,000.',
          { chart: CHART_3 }
        ),
        mc(
          'What percent of the income is spent on food?',
          ['30%', '25%', '27%', '36%'],
          0,
          '108 ÷ 3.6 = 30%.',
          { chart: CHART_3 }
        ),
        mc(
          'How much more is saved than spent on travel?',
          ['₹3,000', '₹1,800', '₹4,000', '₹5,000'],
          0,
          '18 ÷ 360 × 60,000 = 3,000.',
          { chart: CHART_3 }
        ),
        mc(
          'What is the ratio of rent to food?',
          ['5 : 6', '3 : 4', '6 : 5', '4 : 5'],
          0,
          '90 : 108 = 5 : 6.',
          { chart: CHART_3 }
        ),
        mc(
          'How many women work in Sales?',
          ['960', '2,400', '1,440', '864'],
          0,
          'Sales has 7,200 × 120/360 = 2,400 people. 2,400 × 0.4 = 960.',
          { level: 'exam', chart: CHART_4, table: TABLE_6 }
        ),
        mc(
          'How many women work in the whole company?',
          ['2,730', '2,880', '2,700', '4,470'],
          0,
          'HR 480, Sales 960, IT 540, Finance 450 and Operations 300. They add up to 2,730. The average of the five percentages would be wrong.',
          { level: 'exam', chart: CHART_4, table: TABLE_6 }
        ),
        mc(
          'How many more men work in Sales than in IT?',
          ['180', '600', '420', '240'],
          0,
          'Sales: 2,400 − 960 = 1,440 men. IT: 1,800 − 540 = 1,260 men. 1,440 − 1,260 = 180.',
          { level: 'exam', chart: CHART_4, table: TABLE_6 }
        ),
        mc(
          '900 new people join IT, and no other department changes. What is the angle for IT in the new pie chart?',
          ['120°', '135°', '100°', '105°'],
          0,
          'IT now has 2,700 of 8,100 people. 2,700 ÷ 8,100 × 360 = 120°.',
          { level: 'exam', chart: CHART_4, table: TABLE_6 }
        ),
        mc(
          'The number of people in Finance is what percent of the number in Operations?',
          ['83.33%', '120%', '16.67%', '75%'],
          0,
          'The angles are enough: 50 ÷ 60 = 83.33%.',
          { level: 'exam', chart: CHART_4, table: TABLE_6 }
        ),
        mc(
          'What is the ratio of the number of women in HR to the number of women in Operations?',
          ['8 : 5', '12 : 5', '2 : 3', '5 : 8'],
          0,
          'HR: 800 × 0.6 = 480. Operations: 1,200 × 0.25 = 300. 480 : 300 = 8 : 5.',
          { level: 'exam', chart: CHART_4, table: TABLE_6 }
        ),
      ],
    },
    {
      slug: 'average-ratio',
      title: 'Averages and ratios',
      formulas: [
        { label: 'Combined average', text: '(n₁a₁ + n₂a₂ + …) ÷ (n₁ + n₂ + …)' },
        { label: 'Ratio', text: 'Divide both numbers by their HCF' },
        { label: 'Average of averages', text: 'Do not average the averages when the groups differ in size' },
      ],
      example: {
        question: '10 students average 50 and 30 students average 70. What is the average of all 40?',
        steps: [
          '500 + 2,100 = 2,600.',
          '2,600 ÷ 40 = 65.',
        ],
        answer: '65',
      },
      questions: [
        mc(
          'What is the average mark of sections A and B together? Round to two decimals.',
          ['67.78', '67.5', '68', '66.5'],
          0,
          '(2,600 + 3,500) ÷ 90 = 67.78.',
          { table: TABLE_7 }
        ),
        mc(
          'What is the ratio of students in A to students in C?',
          ['2 : 3', '4 : 5', '3 : 2', '5 : 6'],
          0,
          '40 : 60 = 2 : 3.',
          { table: TABLE_7 }
        ),
        mc(
          'What are the total marks of section C?',
          ['4,500', '4,200', '4,000', '5,250'],
          0,
          '60 × 75 = 4,500.',
          { table: TABLE_7 }
        ),
        mc(
          'What is the average mark of all 150 students? Round to two decimals.',
          ['70.67', '70', '70.5', '71.5'],
          0,
          '10,600 ÷ 150 = 70.67.',
          { table: TABLE_7 }
        ),
        mc(
          'What is the average daily wage of all the workers in the four shops together?',
          ['₹564', '₹587.5', '₹550', '₹600'],
          0,
          'Total wages: 10,000 + 18,000 + 22,500 + 20,000 = 70,500. 70,500 ÷ 125 = 564.',
          { level: 'exam', table: TABLE_8 }
        ),
        mc(
          '10 new workers, each earning ₹750 a day, join shop R. What is the new average daily wage in shop R?',
          ['₹500', '₹600', '₹525', '₹510'],
          0,
          '(22,500 + 7,500) ÷ 60 = 30,000 ÷ 60 = 500.',
          { level: 'exam', table: TABLE_8 }
        ),
        mc(
          'What is the ratio of the total daily wages paid in shop Q to those paid in shop R?',
          ['4 : 5', '4 : 3', '3 : 5', '5 : 4'],
          0,
          '18,000 : 22,500 = 4 : 5. The averages alone would give a different ratio.',
          { level: 'exam', table: TABLE_8 }
        ),
        mc(
          'How many workers earning ₹500 a day must join shop Q to bring its average down to ₹550?',
          ['30', '10', '15', '25'],
          0,
          'Each old worker is 50 above the new average, and each new one is 50 below it. So the two groups are equal: 30.',
          { level: 'exam', table: TABLE_8 }
        ),
        mc(
          'Shop R raises all its wages by 10%, and shop S cuts all its wages by 5%. By how much does the total daily wage bill of the two shops change?',
          ['Rises by ₹1,250', 'Rises by ₹2,125', 'Rises by ₹3,250', 'Rises by ₹1,000'],
          0,
          'R pays 2,250 more and S pays 1,000 less. 2,250 − 1,000 = 1,250.',
          { level: 'exam', table: TABLE_8 }
        ),
        mc(
          'Shop S closes and its workers leave. What is the average daily wage in the other three shops?',
          ['₹505', '₹516.67', '₹500', '₹564'],
          0,
          '(70,500 − 20,000) ÷ 100 = 505.',
          { level: 'exam', table: TABLE_8 }
        ),
      ],
    },
    {
      slug: 'caselets',
      title: 'Caselets',
      formulas: [
        { label: 'Turn words into a table', text: 'Data given in a paragraph. Turn it into a small table first' },
        { label: 'Two groups that overlap', text: 'Total = A + B − both + neither' },
        { label: 'Three groups', text: 'At least one = A + B + C − (AB + BC + CA) + ABC' },
        { label: 'Exactly one, at least two', text: 'At least two = AB + BC + CA − 2 × ABC. Exactly one = at least one − at least two' },
      ],
      example: {
        question: 'In a class of 50, 30 play cricket, 25 play football and 10 play both. How many play neither?',
        steps: [
          '30 + 25 − 10 = 45 play something.',
          '50 − 45 = 5.',
        ],
        answer: '5',
      },
      questions: [
        mc(
          'An office has 200 staff and 60% are men. 25% of the men and 40% of the women work from home. How many work from home?',
          ['62', '50', '65', '130'],
          0,
          'Men: 30. Women: 32. Total 62.'
        ),
        mc(
          'Of 120 students, 70 take maths, 60 take physics and 25 take both. How many take neither?',
          ['15', '10', '20', '25'],
          0,
          '70 + 60 − 25 = 105, and 120 − 105 = 15.'
        ),
        mc(
          'A bookshop sold 240 books. One third were novels and 1/4 of the rest were comics. How many were neither?',
          ['120', '100', '140', '160'],
          0,
          'Novels 80, leaving 160. Comics 40. 160 − 40 = 120.'
        ),
        mc(
          'Of 80 people, 45 like tea, 50 like coffee and everyone likes at least one. How many like only tea?',
          ['30', '15', '35', '45'],
          0,
          'Both = 45 + 50 − 80 = 15. Only tea = 45 − 15 = 30.'
        ),
        mc(
          'How many students live in the hostel?',
          ['328', '320', '340', '272'],
          0,
          'Boys: 330 × 2/3 = 220. Girls: 270 × 0.4 = 108. 220 + 108 = 328.',
          { level: 'exam', passage: PASSAGE_1 }
        ),
        mc(
          'What is the ratio of girls who live at home to boys who live at home?',
          ['81 : 55', '27 : 55', '55 : 81', '27 : 11'],
          0,
          'Girls: 270 − 108 = 162. Boys: 330 − 220 = 110. 162 : 110 = 81 : 55.',
          { level: 'exam', passage: PASSAGE_1 }
        ),
        mc(
          'How many hostel students do not play a sport?',
          ['219', '109', '246', '165'],
          0,
          '55 hostel boys and 54 hostel girls play, which is 109. 328 − 109 = 219.',
          { level: 'exam', passage: PASSAGE_1 }
        ),
        mc(
          'How many of the 200 people read none of the three newspapers?',
          ['20', '35', '5', '15'],
          0,
          '110 + 90 + 70 − 40 − 30 − 35 + 15 = 180 read at least one. 200 − 180 = 20.',
          { level: 'exam', passage: PASSAGE_2 }
        ),
        mc(
          'How many people read exactly one of the three newspapers?',
          ['105', '75', '165', '60'],
          0,
          'Only A: 50. Only B: 35. Only C: 20. 50 + 35 + 20 = 105.',
          { level: 'exam', passage: PASSAGE_2 }
        ),
        mc(
          'How many people read at least two of the three newspapers?',
          ['75', '105', '60', '90'],
          0,
          '40 + 30 + 35 counts the 15 people three times instead of once. 105 − 30 = 75.',
          { level: 'exam', passage: PASSAGE_2 }
        ),
      ],
    },
  ],
};
