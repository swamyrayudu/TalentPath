import { careerRide, mc } from './helpers';
import type { RawTopic } from './types';

const PRODUCTS = {
  caption: 'Units sold (price unchanged in both years)',
  head: ['Product', '2024 units', '2025 units', 'Price (₹)'],
  rows: [
    ['P', '400', '500', '50'],
    ['Q', '600', '540', '80'],
    ['R', '250', '400', '120'],
  ],
};
const ZONES = {
  caption: 'Exam results by zone',
  head: ['Zone', 'Appeared', 'Qualified'],
  rows: [
    ['North', '1,200', '30%'],
    ['South', '1,500', '24%'],
    ['East', '800', '40%'],
    ['West', '1,000', '36%'],
  ],
};
const HOURS = {
  caption: 'Hours logged (one value per row is missing)',
  head: ['Developer', 'Mon', 'Tue', 'Wed', 'Total'],
  rows: [
    ['A', '8', '?', '7', '24'],
    ['B', '?', '6', '9', '22'],
    ['C', '5', '10', '?', '25'],
  ],
};

const SEVEN =
  'Seven people A to G sit in a row of seven seats facing north. D is in the middle. A is third to the left of D. G is immediately to the right of D. B and C sit next to each other, both to the left of D. B is not next to A. E is not at an end.';
const TALKS =
  'P, Q, R, S and T each give one talk from Monday to Friday, one per day, each on a different language: C, C++, Java, Python and Go. The Java talk is on Wednesday. P speaks on Monday, but not on Python or Go. Q speaks on Python, on the day just before R. S speaks on Go, on Friday. T does not speak on C.';
const EIGHT =
  'Eight people A to H sit around a round table facing the centre. A is opposite E. B is second to the right of A. C is opposite B. D is immediately to the right of A. H is opposite D. G is immediately to the left of A.';

export const ADVANCED: RawTopic[] = [
  {
    slug: 'number-theory',
    title: 'Advanced number theory',
    summary: 'Last two digits, factorial remainders, digit counts and integer solutions.',
    formulas: [
      { label: 'Factorial sums', text: 'Terms that contain the divisor vanish. Add only the early ones' },
      { label: 'Last two digits of 7ⁿ', text: 'Cycle of 4: 07, 49, 43, 01' },
      { label: 'Power of a prime p in n!', text: '⌊n/p⌋ + ⌊n/p²⌋ + …' },
      { label: '1/x + 1/y = 1/n', text: 'Positive ordered solutions = number of factors of n²' },
    ],
    tips: ['For a composite such as 6 in n!, the largest prime factor decides.', 'For “exactly one of” counts, subtract the overlap twice.'],
    video: { id: 'JwscuXCnVBU', title: 'TCS NQT 2026: Number System, LCM and HCF', channel: 'PrepInsta' },
    questions: [
      mc('What is the remainder when 1! + 2! + 3! + … + 50! is divided by 24?', ['1', '3', '9', '0'], 2, 'From 4! onwards every term is divisible by 24. 1 + 2 + 6 = 9.'),
      mc('What are the last two digits of 7²⁰²⁶?', ['07', '49', '43', '01'], 1, '2026 leaves 2 on dividing by 4, so the last two digits match 7² = 49.'),
      mc('How many numbers from 1 to 300 are divisible by 3 or 5, but not both?', ['120', '100', '140', '160'], 0, '100 + 60 − 2 × 20 = 120.'),
      mc('How many ordered pairs of positive integers (x, y) satisfy 1/x + 1/y = 1/6?', ['4', '6', '8', '9'], 3, '(x − 6)(y − 6) = 36, and 36 has 9 factors.'),
      mc('How many times is the digit 7 written when listing all numbers from 1 to 1000?', ['271', '300', '301', '330'], 1, 'Across 000 to 999, 7 appears 100 times in each of three places.'),
      mc('What is the largest power of 6 that divides 50! ?', ['16', '20', '22', '24'], 2, 'Count the 3s: 16 + 5 + 1 = 22. There are more 2s than that.'),
    ],
  },
  {
    slug: 'counting-probability',
    title: 'Advanced counting and probability',
    summary: 'Identical items, derangements, grid paths and conditional probability.',
    formulas: [
      { label: 'n identical items, r people', text: 'Each gets ≥ 0: (n+r−1)C(r−1). Each gets ≥ 1: (n−1)C(r−1)' },
      { label: 'Derangements', text: 'D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44' },
      { label: 'Grid paths', text: 'm right and n up: (m+n)C(n)' },
      { label: 'Conditional', text: 'P(A | B) = P(A and B)/P(B)' },
      { label: 'Expected value', text: 'Sum of value × probability' },
    ],
    tips: ['With digit problems, split into cases when zero is involved.', 'Bayes questions: write each path’s probability, then take your path over the total.'],
    video: careerRide('ETiRE7N7pEI', 'Permutation and Combination'),
    questions: [
      mc('In how many ways can 10 identical chocolates be given to 3 children so that each gets at least one?', ['36', '45', '66', '28'], 0, '9C2 = 36.'),
      mc('How many distinct arrangements does the word MISSISSIPPI have?', ['39,916', '69,300', '34,650', '11,550'], 2, '11!/(4! × 4! × 2!) = 34,650.'),
      mc('Two cards are drawn together from a pack of 52. What is the probability that both are aces?', ['1/169', '1/221', '1/26', '4/221'], 1, '4C2/52C2 = 6/1326 = 1/221.'),
      mc('Five letters are put into five addressed envelopes. In how many ways can every letter go into a wrong envelope?', ['24', '119', '60', '44'], 3, 'This is the derangement number D₅ = 44.'),
      mc('Two dice are thrown. Given that the first shows 5, what is the probability that the sum is at least 10?', ['1/3', '1/6', '1/2', '1/9'], 0, 'The second die must show 5 or 6.'),
      mc('Moving only right or up, how many paths go from one corner of a 4 × 3 block grid to the opposite corner?', ['12', '24', '35', '70'], 2, '7C3 = 35.'),
      mc('Box 1 has 3 red and 2 blue balls. Box 2 has 2 red and 4 blue. A box is chosen at random and a red ball is drawn. What is the probability that it came from box 1?', ['3/5', '9/14', '1/2', '5/14'], 1, '(3/5) ÷ (3/5 + 1/3) = 9/14.'),
      mc('How many 4-digit numbers with no repeated digit are divisible by 5?', ['1,008', '896', '504', '952'], 3, 'Ending in 0: 9 × 8 × 7 = 504. Ending in 5: 8 × 8 × 7 = 448.'),
      mc('You pay ₹4 to roll a fair die and win rupees equal to the number shown. What is your expected net result?', ['Gain of ₹0.50', 'Zero', 'Loss of ₹0.50', 'Loss of ₹1'], 2, 'The expected win is 3.5, so the net is −0.5.'),
    ],
  },
  {
    slug: 'advanced-arithmetic',
    title: 'Advanced arithmetic',
    summary: 'Circular tracks, alternate days, chase problems and multi-step profit.',
    formulas: [
      { label: 'Circular track, same direction', text: 'First meeting = length ÷ difference of speeds' },
      { label: 'Alternate days', text: 'Work out one full cycle, then the days left over' },
      { label: 'Head start', text: 'Catch-up time = gap ÷ relative speed' },
      { label: 'CI, consecutive years', text: 'Rate = difference ÷ earlier amount × 100' },
    ],
    tips: ['Turn long word problems into one equation before touching numbers.', 'Check whether the last day of an alternate-day question is a full day.'],
    video: careerRide('jzNxXm5twx4', 'Speed, Distance and Time'),
    questions: [
      mc('Two runners start together on a 400 m circular track, running the same way at 6 m/s and 4 m/s. When do they first meet again?', ['40 s', '100 s', '400 s', '200 s'], 3, '400/(6 − 4) = 200 s.'),
      mc('A can do a job in 10 days and B in 15. They work on alternate days, starting with A. How long does the job take?', ['11 days', '12 days', '12.5 days', '13 days'], 1, 'Every 2 days they finish 1/10 + 1/15 = 1/6, so it takes 12 days.'),
      mc('A train leaves at 6 am at 60 km/h. Another leaves the same station at 8 am at 90 km/h on the same route. When does it catch the first?', ['12 noon', '11 am', '1 pm', '2 pm'], 0, 'The gap is 120 km and closes at 30 km/h, so 4 hours after 8 am.'),
      mc('A vessel holds milk and water in the ratio 3 : 1. What fraction must be replaced with water to make the ratio 1 : 1?', ['1/4', '1/5', '1/3', '2/5'], 2, '(3/4)(1 − f) = 1/2 gives f = 1/3.'),
      mc('An article is sold at a 20% profit. If it had cost 10% less and been sold for ₹18 less, the profit would have been 30%. What was the cost price?', ['₹500', '₹600', '₹720', '₹900'], 1, '1.2C − 18 = 1.3 × 0.9C = 1.17C gives C = 600.'),
      mc('A sum at compound interest becomes ₹6,050 in 2 years and ₹6,655 in 3 years. What was the sum?', ['₹4,800', '₹5,200', '₹5,500', '₹5,000'], 3, 'The rate is 605/6,050 = 10%, and 6,050/1.21 = 5,000.'),
    ],
  },
  {
    slug: 'advanced-di',
    title: 'Advanced data interpretation',
    summary: 'Multi-step tables, weighted averages and missing values.',
    formulas: [
      { label: 'Weighted percentage', text: 'Total qualified ÷ total appeared, never the average of percentages' },
      { label: 'Revenue', text: 'Units × price, row by row' },
      { label: 'Missing value', text: 'Row total − known values' },
    ],
    tips: ['Fill in derived columns once, then answer all the questions in the set.', 'Averaging the percentages is the standard trap, and it is always among the options.'],
    video: { id: 'Yr8AUvKXCj8', title: 'TCS NQT: Data Interpretation', channel: '{Code}Apt Hemanth' },
    questions: [
      mc('Which product earned the most in 2025?', ['P', 'Q', 'R', 'P and Q equally'], 2, 'P 25,000, Q 43,200, R 48,000.', { table: PRODUCTS }),
      mc('By how much did total revenue grow from 2024 to 2025?', ['18.6%', '15.7%', '15.2%', '22.4%'], 0, 'Revenue rose from 98,000 to 1,16,200. 18,200/98,000 = 18.6%.', { table: PRODUCTS }),
      mc('What share of 2025 revenue came from R?', ['37.2%', '41.3%', '43.5%', '30.6%'], 1, '48,000/1,16,200 = 41.3%.', { table: PRODUCTS }),
      mc('What was the overall qualifying percentage?', ['32.5%', '33.0%', '34.2%', '31.1%'], 3, '360 + 360 + 320 + 360 = 1,400 of 4,500 = 31.1%. The plain average, 32.5%, is wrong.', { table: ZONES }),
      mc('Which zone had the most candidates who did not qualify?', ['North', 'South', 'East', 'West'], 1, 'South: 76% of 1,500 = 1,140.', { table: ZONES }),
      mc('How many more North candidates would have to qualify to match East’s percentage?', ['120', '100', '150', '80'], 0, '40% of 1,200 is 480, against 360 now.', { table: ZONES }),
      mc('How many hours did A log on Tuesday?', ['7', '8', '9', '10'], 2, '24 − 8 − 7 = 9.', { table: HOURS }),
      mc('On which day was the most time logged overall?', ['Monday', 'Tuesday', 'Monday and Tuesday equally', 'Wednesday'], 3, 'Monday 20, Tuesday 25, Wednesday 26.', { table: HOURS }),
      mc('What share of Monday’s hours did B log?', ['30%', '35%', '40%', '25%'], 1, 'B logged 7 of 20 hours.', { table: HOURS }),
    ],
  },
  {
    slug: 'complex-arrangements',
    title: 'Complex arrangements',
    summary: 'Longer clue sets with more than one property per person.',
    formulas: [
      { label: 'Grid method', text: 'One row per person, one column per property' },
      { label: 'Order of clues', text: 'Exact position, then relative position, then “not”' },
      { label: 'Two cases', text: 'Write both side by side and drop the one that breaks' },
    ],
    tips: ['Spend up to 4 minutes on the set. It pays for three questions.', 'If a clue has two possible places, move on. A later clue will settle it.'],
    video: careerRide('GYe98jwCn7g', 'Seating Arrangement'),
    questions: [
      mc('Who sits at the right end?', ['E', 'F', 'G', 'B'], 1, 'The order is A, C, B, D, G, E, F.', { passage: SEVEN }),
      mc('Who sits immediately to the right of A?', ['B', 'D', 'C', 'E'], 2, 'The order is A, C, B, D, G, E, F.', { passage: SEVEN }),
      mc('How many people sit between C and E?', ['3', '2', '4', '1'], 0, 'B, D and G sit between them.', { passage: SEVEN }),
      mc('Who speaks on Thursday?', ['R', 'Q', 'P', 'T'], 3, 'Mon P (C), Tue Q (Python), Wed R (Java), Thu T (C++), Fri S (Go).', { passage: TALKS }),
      mc('Which language does P speak on?', ['C++', 'C', 'Java', 'Go'], 1, 'Mon P (C), Tue Q (Python), Wed R (Java), Thu T (C++), Fri S (Go).', { passage: TALKS }),
      mc('Who gives the Java talk?', ['R', 'T', 'P', 'S'], 0, 'Mon P (C), Tue Q (Python), Wed R (Java), Thu T (C++), Fri S (Go).', { passage: TALKS }),
      mc('Who sits opposite F?', ['H', 'C', 'G', 'D'], 2, 'Going to the right from A: A, D, B, F, E, H, C, G.', { passage: EIGHT }),
      mc('Who sits immediately to the right of E?', ['F', 'H', 'C', 'B'], 1, 'Going to the right from A: A, D, B, F, E, H, C, G.', { passage: EIGHT }),
      mc('Moving to the right from B, how many people sit between B and G?', ['2', '3', '5', '4'], 3, 'F, E, H and C.', { passage: EIGHT }),
    ],
  },
  {
    slug: 'cryptarithm-logic',
    title: 'Cryptarithmetic, pseudocode and logic',
    summary: 'Letter sums, binary, code tracing and truth-teller puzzles.',
    formulas: [
      { label: 'Two-digit letters', text: 'AB + BA = 11 × (A + B)' },
      { label: 'Leading carry', text: 'The extra leading digit in a two-number sum is always 1' },
      { label: 'Binary', text: '1 + 1 = 10, 1 + 1 + 1 = 11' },
      { label: 'Weighing coins', text: 'n weighings can find one heavy coin among up to 3ⁿ' },
    ],
    tips: ['Trace pseudocode in a table: one row per loop.', 'For truth-tellers, assume one statement is true and look for a contradiction.'],
    video: { id: 'sWJfscVkhLI', title: 'TCS Reasoning Ability One Shot', channel: 'Yash Jain (KG)' },
    questions: [
      mc('AB and BA are two-digit numbers with AB + BA = 132. What is A + B?', ['12', '11', '13', '14'], 0, '11(A + B) = 132.'),
      mc('In SEND + MORE = MONEY, each letter is a different digit. What is Y?', ['5', '7', '2', '8'], 2, '9567 + 1085 = 10652, so Y = 2.'),
      mc('What is 1011 + 1101 in binary?', ['10110', '11000', '11010', '10100'], 1, '11 + 13 = 24 = 11000.'),
      mc('x = 5\nfor i = 1 to 3:\n    x = x + i * i\nprint x\nWhat is printed?', ['14', '11', '18', '19'], 3, '5 + 1 + 4 + 9 = 19.'),
      mc('A says, “B is lying.” B says, “A and I both tell the truth.” Who is telling the truth?', ['Only A', 'Only B', 'Both', 'Neither'], 0, 'If B were truthful, A would be too, but A calls B a liar. So B lies and A is right.'),
      mc('Eight coins look the same, but one is heavier. What is the fewest weighings on a balance that will always find it?', ['1', '2', '3', '4'], 1, 'Weigh 3 against 3, then compare two coins from the heavier group.'),
    ],
  },
  {
    slug: 'algebra-geometry',
    title: 'Advanced algebra and geometry',
    summary: 'Quadratics, logs, walls, solids and circles in two or three steps.',
    formulas: [
      { label: 'Compare all the roots', text: 'Solve both equations, then check every x against every y' },
      { label: 'Two facts, two letters', text: 'Write both facts with the same two letters, then solve them together' },
      { label: 'One base for all logs', text: 'log₄ x is half of log₂ x, because 4 = 2²' },
      { label: 'Four walls', text: 'Area = 2 × (l + b) × h. Only the sum l + b and the height matter' },
      { label: 'Same volume, new shape', text: 'Melting, pouring and collecting keep the volume. Write both volumes and make them equal' },
      { label: 'Length, area, volume', text: 'All lengths × k: areas × k², volumes × k³' },
    ],
    tips: ['Write the two facts as equations before you calculate anything.', 'Draw the figure and mark every length you know.'],
    // Its mixed practice is in bank/mixed.json.
    questions: [],
  },
];
