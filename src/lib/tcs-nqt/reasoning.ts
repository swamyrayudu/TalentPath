import { careerRide, mc } from './helpers';
import type { RawTopic } from './types';

const FOLLOWS = ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'];
const ENOUGH = ['Statement I alone', 'Statement II alone', 'Both together, not either alone', 'Either statement alone'];

const ROW =
  'Five friends A, B, C, D and E sit in a row facing north. C is in the middle. A is at the left end. B is immediately to the right of C. E is not at either end.';
const ROUND =
  'P, Q, R, S, T and U sit around a round table facing the centre. P is opposite S. Q is immediately to the right of P. T is opposite Q. R sits between Q and S.';
const FLOORS =
  'Six people A to F live on six floors numbered 1 (lowest) to 6. A lives on floor 4. Exactly two floors separate A and C. B lives immediately above A. E lives above B. F lives below D.';

export const REASONING: RawTopic[] = [
  {
    slug: 'series',
    title: 'Number and letter series',
    summary: 'Find the rule linking each term to the next.',
    formulas: [
      { label: 'Look at the gaps', text: 'Differences, then differences of differences' },
      { label: 'Multiplying, squares and primes', text: '×k ± c, squares, cubes, primes' },
      { label: 'Two series in one', text: 'Test alternate terms separately when values go up and down' },
      { label: 'Letters', text: 'Convert to positions: A = 1 to Z = 26 (EJOTY = 5, 10, 15, 20, 25)' },
    ],
    tips: ['Fast growth means multiplication. Slow growth means addition.', 'Give a series 40 seconds. If no rule appears, pick and move on: there is no negative marking.'],
    video: careerRide('gXBuL_FyahE', 'Series'),
    questions: [
      mc('4, 9, 19, 39, 79, ?', ['149', '157', '159', '169'], 2, 'Each term is double the previous plus 1.'),
      mc('2, 6, 12, 20, 30, ?', ['42', '40', '44', '36'], 0, 'The differences are 4, 6, 8, 10, 12.'),
      mc('3, 5, 9, 17, 33, ?', ['49', '65', '57', '66'], 1, 'The differences double: 2, 4, 8, 16, 32.'),
      mc('AZ, BY, CX, ?', ['DV', 'EW', 'DX', 'DW'], 3, 'The first letter moves forward and the second moves back.'),
      mc('7, 8, 18, 57, ?', ['228', '232', '236', '285'], 1, '×1 + 1, ×2 + 2, ×3 + 3, ×4 + 4: 57 × 4 + 4 = 232.'),
      mc('B, E, I, N, ?', ['S', 'U', 'T', 'V'], 2, 'The gaps are 3, 4, 5, 6: 14 + 6 = 20, which is T.'),
    ],
  },
  {
    slug: 'coding-decoding',
    title: 'Coding and decoding',
    summary: 'Letter shifts, reversed alphabet, sentence codes and swapped symbols.',
    formulas: [
      { label: 'Reversed alphabet', text: 'Letter + its pair = 27 (A–Z, B–Y, …, M–N)' },
      { label: 'Shift code', text: 'Compare position by position to find a fixed +k or −k' },
      { label: 'Sentence code', text: 'A word common to two sentences has the code common to both' },
      { label: 'Swapped symbols', text: 'Replace every symbol first, then apply BODMAS' },
    ],
    tips: ['Write letter positions above the word. Patterns show up at once.', 'Check the rule on at least two letters before using it.'],
    video: careerRide('wwN3mJ-b4FY', 'Coding and Decoding'),
    questions: [
      mc('If TIGER is coded as UJHFS, how is PLANE coded?', ['QMBNF', 'QMBOF', 'OKZMD', 'QLBOF'], 1, 'Each letter moves forward by one.'),
      mc('If CAT = 24 and DOG = 26, what is BIRD?', ['31', '32', '34', '33'], 3, 'Add letter positions: 2 + 9 + 18 + 4 = 33.'),
      mc('If ROAD is coded as ILZW, how is GOLD coded?', ['TLOW', 'TLPW', 'SLOW', 'TMOW'], 0, 'Each letter is swapped with its pair in the reversed alphabet.'),
      mc('“pen is blue” is coded “ka mi ro”, “blue sky high” is “ro to pe”, and “sky is here” is “to mi zu”. What is the code for “high”?', ['ro', 'to', 'pe', 'mi'], 2, 'blue = ro and sky = to, so high = pe.'),
      mc('If + means ×, × means −, − means ÷ and ÷ means +, what is 8 + 6 × 12 − 4 ÷ 5?', ['45', '50', '53', '47'], 1, '8 × 6 − 12 ÷ 4 + 5 = 48 − 3 + 5 = 50.'),
      mc('If FACE is coded as 6135, how is HIDE coded?', ['8945', '8954', '7945', '8935'], 0, 'Each letter becomes its position: H8, I9, D4, E5.'),
    ],
  },
  {
    slug: 'blood-relations',
    title: 'Blood relations',
    summary: 'Family trees, pointing questions and coded relations.',
    formulas: [
      { label: 'Mother’s or father’s brother', text: 'Uncle' },
      { label: 'Son’s or daughter’s son', text: 'Grandson' },
      { label: 'Spouse’s brother', text: 'Brother-in-law' },
      { label: 'Only son of my father', text: 'Me, if I am male; otherwise my brother' },
    ],
    tips: ['Draw a tree: one line per generation, = for marriage, – for siblings.', 'Do not assume gender from a name. Use only what is stated.'],
    video: careerRide('LRdLhfDupMU', 'Blood Relations'),
    questions: [
      mc('Pointing to a photograph, Ravi says, “She is the daughter of my father’s father’s only son.” How is she related to Ravi?', ['Mother', 'Aunt', 'Sister', 'Cousin'], 2, 'The only son of Ravi’s father’s father is Ravi’s father. His daughter is Ravi’s sister.'),
      mc('A is B’s brother. C is A’s mother. D is C’s father. How is D related to B?', ['Grandfather', 'Uncle', 'Father', 'Brother'], 0, 'C is also B’s mother, so D is B’s maternal grandfather.'),
      mc('P + Q means P is the father of Q. P − Q means P is the wife of Q. P × Q means P is the brother of Q. What does A − B + C mean?', ['A is the aunt of C', 'A is the mother of C', 'A is the sister of C', 'A is the grandmother of C'], 1, 'A is the wife of B, and B is the father of C.'),
      mc('Meena’s mother is the only daughter of Anil’s father. How is Anil related to Meena?', ['Father', 'Brother', 'Grandfather', 'Maternal uncle'], 3, 'Meena’s mother is Anil’s sister.'),
      mc('X is the husband of Y. Z is the sister of X. W is the daughter of X and Y. How is Z related to W?', ['Mother', 'Sister', 'Aunt', 'Cousin'], 2, 'Z is the sister of W’s father.'),
      mc('K is the brother of L. L is the sister of M. M is the father of N. How is K related to N?', ['Uncle', 'Father', 'Brother', 'Grandfather'], 0, 'K is the brother of N’s father.'),
    ],
  },
  {
    slug: 'direction-sense',
    title: 'Direction sense',
    summary: 'Turns, displacement and shadows.',
    formulas: [
      { label: 'Shortest distance', text: '√(net north–south² + net east–west²)' },
      { label: 'Morning shadow', text: 'Falls to the west' },
      { label: 'Evening shadow', text: 'Falls to the east' },
      { label: 'Common triples', text: '3-4-5, 6-8-10, 5-12-13, 8-15-17' },
    ],
    tips: ['Draw the path. Mark the facing direction after every turn.', 'For rotations, add clockwise angles and subtract anticlockwise ones.'],
    video: careerRide('x0WkptLF6oE', 'Direction Sense Test'),
    questions: [
      mc('Asha walks 6 km north, turns right and walks 8 km. How far is she from the start?', ['8 km', '10 km', '12 km', '14 km'], 1, '√(6² + 8²) = 10 km.'),
      mc('A man faces north. He turns 90° clockwise, then 180° anticlockwise, then 45° clockwise. Which way is he facing?', ['North-east', 'South-west', 'West', 'North-west'], 3, 'East, then west, then north-west.'),
      mc('One morning after sunrise, the shadow of a pole falls exactly to Kiran’s right. Which way is Kiran facing?', ['South', 'North', 'East', 'West'], 0, 'The shadow points west. If west is to the right, Kiran faces south.'),
      mc('Ram walks 10 m south, turns left for 5 m, turns left for 10 m, then turns right for 5 m. Where is he now relative to the start?', ['5 m east', '10 m west', '10 m east', '5 m north'], 2, 'North and south cancel. He moves 5 + 5 m east.'),
      mc('House A is 3 km north of house B. House C is 4 km east of house A. In which direction is C from B?', ['North', 'North-east', 'East', 'South-east'], 1, 'C is north and east of B.'),
      mc('A clock showing 3:00 is laid flat so that its minute hand points west. Which way does the hour hand point?', ['South', 'East', 'North', 'West'], 2, 'The hour hand is 90° clockwise from the minute hand. Clockwise from west is north.'),
    ],
  },
  {
    slug: 'seating-arrangement',
    title: 'Seating and floor arrangements',
    summary: 'One set of clues, several questions. Solve it once and collect every mark.',
    formulas: [
      { label: 'Facing north', text: 'Your left is their left' },
      { label: 'Facing the centre', text: 'Immediate right is anticlockwise, immediate left is clockwise' },
      { label: 'Opposite in a circle of n', text: 'n/2 seats away' },
    ],
    tips: ['Place the fixed clues first: ends, middle, exact floors.', 'Leave “not” clues for the end. They only remove the last options.'],
    video: careerRide('GYe98jwCn7g', 'Seating Arrangement'),
    questions: [
      mc('Who sits at the right end?', ['B', 'D', 'E', 'C'], 1, 'The order is A, E, C, B, D.', { passage: ROW }),
      mc('Who sits between A and C?', ['B', 'D', 'E', 'No one'], 2, 'The order is A, E, C, B, D.', { passage: ROW }),
      mc('Who sits opposite R?', ['U', 'T', 'P', 'S'], 0, 'Going to the right from P: P, Q, R, S, T, U. The person opposite R is U.', { passage: ROUND }),
      mc('Who sits immediately to the right of S?', ['R', 'Q', 'U', 'T'], 3, 'Going to the right from P: P, Q, R, S, T, U.', { passage: ROUND }),
      mc('Who lives on the top floor?', ['B', 'E', 'D', 'F'], 1, 'From floor 1 up: C, F, D, A, B, E.', { passage: FLOORS }),
      mc('Who lives on floor 2?', ['C', 'D', 'F', 'E'], 2, 'From floor 1 up: C, F, D, A, B, E.', { passage: FLOORS }),
    ],
  },
  {
    slug: 'syllogism',
    title: 'Syllogism',
    summary: 'Decide what must be true from the given statements.',
    formulas: [
      { label: 'All A are B', text: 'Some A are B and some B are A, but not all B are A' },
      { label: 'No A is B', text: 'No B is A' },
      { label: 'Some A are B', text: 'Some B are A, and nothing more' },
      { label: 'All + All', text: 'All A are C' },
      { label: 'Either–or', text: '“Some” and “No” about the same pair: one of them must be true' },
    ],
    tips: ['Draw circles. A conclusion follows only if it holds in every possible drawing.', 'Ignore real-world facts. Use only the statements.'],
    video: careerRide('knFLfSr35wU', 'Syllogism'),
    questions: [
      mc('Statements: All roses are flowers. Some flowers are red.\nConclusions: I. Some roses are red. II. Some flowers are roses.', FOLLOWS, 1, 'The red flowers may not include any roses. “All roses are flowers” gives II.'),
      mc('Statements: All pens are books. All books are papers.\nConclusions: I. All pens are papers. II. Some papers are pens.', FOLLOWS, 2, 'Pens sit inside books, which sit inside papers.'),
      mc('Statements: No cat is a dog. All dogs are animals.\nConclusions: I. Some animals are not cats. II. No animal is a cat.', FOLLOWS, 0, 'The animals that are dogs are not cats. Other animals may be cats.'),
      mc('Statements: Some apples are fruits. Some fruits are sweet.\nConclusions: I. Some apples are sweet. II. No apple is sweet.', ['Only I follows', 'Only II follows', 'Both follow', 'Either I or II follows'], 3, 'Neither is certain, but they are opposites about the same pair, so exactly one is true.'),
      mc('Statements: All engineers are graduates. No graduate is illiterate.\nConclusions: I. No engineer is illiterate. II. Some graduates are engineers.', FOLLOWS, 2, 'Engineers sit inside graduates, which do not touch the illiterate group.'),
      mc('Statements: Some phones are laptops. All laptops are devices.\nConclusions: I. Some phones are devices. II. All devices are laptops.', FOLLOWS, 0, 'The phones that are laptops are devices. II reverses the second statement.'),
    ],
  },
  {
    slug: 'data-sufficiency',
    title: 'Data sufficiency',
    summary: 'You do not need the answer, only whether it can be found.',
    formulas: [
      { label: 'Step 1', text: 'Test statement I alone, forgetting II' },
      { label: 'Step 2', text: 'Test statement II alone, forgetting I' },
      { label: 'Step 3', text: 'Combine them only if both fail alone' },
      { label: 'Yes/no questions', text: 'A definite “no” is also sufficient' },
    ],
    tips: ['x² = 16 gives two values, so it does not fix x.', 'Stop once you know a single answer exists. Do not calculate it.'],
    video: { id: 'RoC8R9X0V6M', title: 'Data Sufficiency Tricks & Shortcuts', channel: 'Anuj Jindal' },
    questions: [
      mc('What is the value of x?\nI. 2x + 3 = 11\nII. x² = 16', ENOUGH, 0, 'I gives x = 4. II gives 4 or −4.'),
      mc('Is the whole number n even?\nI. n is divisible by 3.\nII. n + 1 is odd.', ENOUGH, 1, 'II means n is even. I allows both 3 and 6.'),
      mc('What is the speed of the train?\nI. It crosses a pole in 10 seconds.\nII. It is 200 m long.', ENOUGH, 2, 'Speed needs both the length and the time.'),
      mc('Who is the tallest of A, B and C?\nI. A is taller than both B and C.\nII. C is shorter than B, and B is shorter than A.', ENOUGH, 3, 'Each statement alone shows that A is the tallest.'),
      mc('What is the two-digit number?\nI. Its digits add up to 9.\nII. Its digits differ by 3.', ['Statement I alone', 'Statement II alone', 'Both together, not either alone', 'Not sufficient even together'], 3, 'Both 36 and 63 satisfy the two statements.'),
      mc('Is M the brother of N?\nI. M and N have the same parents.\nII. M is male.', ENOUGH, 2, 'I makes them siblings and II makes M a brother. Neither is enough alone.'),
    ],
  },
  {
    slug: 'critical-reasoning',
    title: 'Statements, assumptions and arguments',
    summary: 'Judge assumptions, conclusions, courses of action and causes.',
    formulas: [
      { label: 'Assumption', text: 'Something the speaker takes for granted. Deny it, and the statement falls apart' },
      { label: 'Conclusion', text: 'Must be true from the statement alone' },
      { label: 'Strong argument', text: 'Direct, realistic and about the main issue' },
      { label: 'Course of action', text: 'Practical and in proportion to the problem' },
    ],
    tips: ['Words such as “only”, “all” and “never” often make an option too strong.', '“If A then B” also means “if not B then not A”, but not “if B then A”.'],
    video: careerRide('u8FGPJzW140', 'Statement and Arguments'),
    questions: [
      mc('Statement: “We will give every trainee a laptop to speed up training.”\nAssumptions: I. Laptops help training go faster. II. Trainees cannot afford laptops.', ['Only I is implicit', 'Only II is implicit', 'Both are implicit', 'Neither is implicit'], 0, 'The plan depends on I. It says nothing about what trainees can afford.'),
      mc('Notice: “Smoking is banned in this hall. Offenders will be fined.”\nAssumptions: I. Some people might smoke here otherwise. II. A fine will discourage people.', ['Only I is implicit', 'Only II is implicit', 'Both are implicit', 'Neither is implicit'], 2, 'The ban assumes the problem could occur, and the fine assumes it will work.'),
      mc('Statement: Road accidents in the city rise sharply every rainy season.\nActions: I. Repair potholes and drains before the rains. II. Ban all vehicles during the rainy season.', FOLLOWS, 0, 'I is practical. II is out of proportion.'),
      mc('Should online exams replace paper exams?\nArguments: I. Yes, results can be processed faster. II. No, paper exams are a tradition.', ['Only I is strong', 'Only II is strong', 'Both are strong', 'Neither is strong'], 0, 'I gives a real benefit. Tradition alone is not a strong reason.'),
      mc('I. Heavy rain flooded the railway tracks.\nII. Many trains were cancelled today.\nHow are the two related?', ['II is the cause, I is the effect', 'I is the cause, II is the effect', 'Both are effects of a common cause', 'They are unrelated'], 1, 'Flooded tracks led to the cancellations.'),
      mc('Every employee who finished the certification got a bonus. Ravi did not get a bonus. What must be true?', ['Ravi is a new employee', 'Ravi failed the certification exam', 'Only certified employees got a bonus', 'Ravi did not finish the certification'], 3, 'If Ravi had finished, he would have a bonus. The statement does not say why he did not finish.'),
    ],
  },
  {
    slug: 'clocks-calendars',
    title: 'Clocks and calendars',
    summary: 'Angles between hands, odd days and faulty clocks.',
    formulas: [
      { label: 'Angle', text: '|30H − 5.5M|; subtract from 360° if it is over 180°' },
      { label: 'Hands overlap', text: '11 times in 12 hours, 22 times in a day' },
      { label: 'Odd days', text: 'Ordinary year = 1, leap year = 2' },
      { label: 'Leap year', text: 'Divisible by 4; century years only if divisible by 400' },
    ],
    tips: ['For a day question, count odd days and divide by 7.', 'Remember one anchor day, such as 1 January 2024 = Monday.'],
    video: careerRide('edEvlh0tqzk', 'Clocks'),
    questions: [
      mc('What is the angle between the hands of a clock at 4:20?', ['0°', '10°', '15°', '20°'], 1, '|30 × 4 − 5.5 × 20| = |120 − 110| = 10°.'),
      mc('1 January 2024 was a Monday. What day was 1 January 2025?', ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 2, '2024 was a leap year with 2 odd days.'),
      mc('How many times do the hands of a clock overlap in 24 hours?', ['22', '24', '23', '44'], 0, 'They overlap 11 times every 12 hours.'),
      mc('A clock gains 5 minutes every hour. It is set right at 8:00 am. What is the true time when it shows 9:00 pm?', ['7:55 pm', '8:05 pm', '8:30 pm', '8:00 pm'], 3, 'It shows 780 minutes. It shows 65 for every true 60, so 720 true minutes, or 12 hours, have passed.'),
    ],
  },
  {
    slug: 'analogy-odd-one-out',
    title: 'Analogy and odd one out',
    summary: 'Match a relationship, or spot the item that breaks it.',
    formulas: [
      { label: 'Number pairs', text: 'Try n², n² ± 1, n² + n, n³, multiples' },
      { label: 'Word pairs', text: 'Say the link as a sentence: “A is made by B”' },
      { label: 'Odd one out', text: 'Find a property shared by exactly three' },
    ],
    tips: ['Keep the order of the pair. Maker : thing is not the same as thing : maker.', 'Check squares and cubes first with lone numbers.'],
    video: careerRide('gXBuL_FyahE', 'Series (number patterns)'),
    questions: [
      mc('Book : Author :: Statue : ?', ['Painter', 'Sculptor', 'Museum', 'Marble'], 1, 'An author creates a book. A sculptor creates a statue.'),
      mc('6 : 42 :: 9 : ?', ['72', '81', '99', '90'], 3, 'n² + n: 36 + 6 = 42 and 81 + 9 = 90.'),
      mc('Find the odd one out.', ['27', '64', '144', '125'], 2, 'The others are perfect cubes.'),
      mc('Find the odd one out.', ['Brass', 'Copper', 'Iron', 'Zinc'], 0, 'Brass is an alloy. The others are elements.'),
    ],
  },
  {
    slug: 'ranking-order',
    title: 'Ranking and order',
    summary: 'Positions from either end, and comparing heights or ages.',
    formulas: [
      { label: 'Total', text: 'Rank from left + rank from right − 1' },
      { label: 'Other end', text: 'Total − rank + 1' },
      { label: 'Between two people', text: 'Total − (left rank + right rank), if they do not overlap' },
    ],
    tips: ['Put comparisons on one line with > signs.', 'If positions overlap, draw the row instead of using the formula.'],
    video: { id: 'sWJfscVkhLI', title: 'TCS Reasoning Ability One Shot', channel: 'Yash Jain (KG)' },
    questions: [
      mc('Ravi is 8th from the left and 17th from the right in a row. How many people are in the row?', ['23', '24', '25', '26'], 1, '8 + 17 − 1 = 24.'),
      mc('In a row of 40, A is 14th from the left and B is 12th from the right. How many people are between them?', ['12', '13', '14', '15'], 2, '40 − (14 + 12) = 14.'),
      mc('R is taller than P. P is taller than Q. S is taller than R. T is taller than Q but shorter than P. Who is second shortest?', ['T', 'P', 'Q', 'R'], 0, 'S > R > P > T > Q.'),
      mc('In a class of 30, Meena is 11th from the top. She drops 4 places. What is her rank from the bottom?', ['15th', '17th', '20th', '16th'], 3, 'She is now 15th from the top, so 30 − 15 + 1 = 16th from the bottom.'),
    ],
  },
  {
    slug: 'quick-puzzles',
    title: 'Sets, operators and quick puzzles',
    summary: 'Venn counts, invented operators, word formation and short logic problems.',
    formulas: [
      { label: 'Two sets', text: 'Either = A + B − both; neither = total − either' },
      { label: 'New operator', text: 'Solve the innermost bracket first, using the given rule' },
      { label: 'Climb and slip', text: 'Handle the last climb separately: there is no slip after the top' },
    ],
    tips: ['Fill a Venn diagram from the middle outwards.', 'For word formation, check that each letter appears enough times.'],
    video: { id: 'sWJfscVkhLI', title: 'TCS Reasoning Ability One Shot', channel: 'Yash Jain (KG)' },
    questions: [
      mc('Which word cannot be formed from the letters of RECRUITMENT?', ['MERIT', 'CEMENT', 'RECRUIT', 'TRUMPET'], 3, 'There is no P in RECRUITMENT.'),
      mc('In a class of 30, 18 play cricket, 15 play football and 8 play both. How many play neither?', ['3', '5', '7', '8'], 1, '30 − (18 + 15 − 8) = 5.'),
      mc('If A $ B means A² + B, what is 3 $ (2 $ 1)?', ['12', '26', '14', '34'], 2, '2 $ 1 = 5, and 3 $ 5 = 9 + 5 = 14.'),
      mc('A monkey climbs 3 m and then slips 1 m in every minute. In which minute does it reach the top of a 15 m pole?', ['7th', '6th', '8th', '15th'], 0, 'After 6 minutes it is at 12 m. In the 7th it climbs 3 m and reaches the top.'),
    ],
  },
  {
    slug: 'visual-reasoning',
    title: 'Pictures: mirrors, folds and dice',
    summary: 'Mirror images, folded paper, cubes, counting shapes and picture series.',
    formulas: [
      { label: 'Side mirror', text: 'Left and right swap. The order reverses and every letter turns' },
      { label: 'Water image', text: 'Top and bottom swap. The order stays, every letter turns upside down' },
      { label: 'Open one fold at a time', text: 'Start with the last fold. Copy each hole to the other side of the fold line' },
      { label: 'Common face', text: 'Two views share a number: the four numbers beside it are its neighbours, the one left out is opposite' },
      { label: 'Net: skip one', text: 'In a straight line of the net, a face is opposite the one two steps away' },
      { label: 'Lines from one corner', text: 'With n lines meeting at the top and one base: n(n − 1) ÷ 2 triangles' },
    ],
    tips: ['Look at one part that has a clear side, such as the letter E, and throw out options first.', 'Draw it on rough paper. Turning the picture in your head takes longer.'],
    // Its mixed practice is in bank/mixed.json.
    questions: [],
  },
];
