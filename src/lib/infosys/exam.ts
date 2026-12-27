import type { InfySlot } from './types';

export const INFY_BASE = '/dsasheet/infosys';
/** First breadcrumb of every Infosys page. */
export const INFY = { label: 'Infosys SP and DSE', href: INFY_BASE };

/** Keys into the shared browser progress store (see use-sheet-progress). */
export const codeKey = (slug: string) => `infosys:code:${slug}`;
export const sheetKey = (id: string) => `infosys:sheet:${id}`;
/** A timed test, done once it is finished. */
export const testKey = (slug: string) => `infosys:test:${slug}`;

export const TEST_MINUTES = 180;

/**
 * The student sees only a verdict for each hidden test. Python runs them in the browser with `inputsUrl` and
 * `checkUrl`, without any limit. Other languages use `url`, the compiler service.
 */
export const HIDDEN_TESTS = {
  url: '/api/infosys/submit',
  samplesUrl: '/api/infosys/samples',
  inputsUrl: '/api/infosys/inputs',
  checkUrl: '/api/infosys/check',
  count: 12,
};
export const CHECKED_ON = '22 December 2026';

/** `minutes` is our own suggestion: the real test has one clock for everything. */
export const SLOTS: { slot: InfySlot; title: string; about: string; plain: string; minutes: number }[] = [
  { slot: 'easy', title: 'Question 1', about: 'Start here', plain: 'Dynamic programming, greedy, sorting, heaps and graphs inside a long story.', minutes: 30 },
  { slot: 'medium', title: 'Question 2', about: 'Do this next', plain: 'Two ideas in one question: graphs, trees, heaps, greedy and dynamic programming.', minutes: 40 },
  { slot: 'hard', title: 'Question 3', about: 'For SP', plain: 'Dynamic programming, graphs and fast counting.', minutes: 50 },
  { slot: 'complex', title: 'Question 4', about: 'The hardest, do last', plain: 'Two hard ideas joined, often on a tree or a changing list.', minutes: 60 },
];

export const RULES = [
  { label: 'One clock for all four', text: '3 hours in total. You decide how long to spend on each question.' },
  { label: 'Slow code still earns marks', text: 'Candidates report marks for each test case you pass. Write a simple solution first, then improve it.' },
  { label: 'Read the story twice', text: 'The task is hidden in the rules. Work out the first sample by hand before you write code.' },
  { label: 'Pick your language', text: 'Preparation sites list C, C++, Java and Python. Some also list JavaScript.' },
];

export const LEVELS = [
  { name: 'DSE', full: 'Digital Specialist Engineer', pay: '₹6.25 lakh', bonus: '₹75,000 joining bonus' },
  { name: 'SP L1', full: 'Specialist Programmer, level 1', pay: '₹10 lakh', bonus: '₹1 lakh joining bonus' },
  { name: 'SP L2', full: 'Specialist Programmer, level 2', pay: '₹16 lakh' },
  { name: 'SP L3', full: 'Specialist Programmer, level 3', pay: '₹21 lakh' },
];

export const PLAN = [
  { when: 'Week 1', focus: 'Question 1', tasks: ['Question 1: numbers 1 to 25 here', 'For each one, write the task in your own words before you code', 'On the practice sheet, finish the Question 1 topics'] },
  { when: 'Week 2', focus: 'Question 2, first half', tasks: ['Question 2: numbers 1 to 12 here', 'Practice sheet: Subarrays, Greedy, Guess the answer', 'Question 1: one of the numbers 26 to 50 a day against the clock, 30 minutes'] },
  { when: 'Week 3', focus: 'Question 2, second half', tasks: ['Question 2: numbers 13 to 25 here. If you have more time, go on with 26 to 50', 'Practice sheet: Dynamic programming basics, Hashing and design', 'Timed test 1 at the end of the week'] },
  { when: 'Week 4', focus: 'Question 3, first half', tasks: ['Question 3: numbers 1 to 12 here', 'Practice sheet: Strings with dynamic programming, Best choice under a limit', 'Timed test 2'] },
  { when: 'Week 5', focus: 'Question 3, second half', tasks: ['Question 3: numbers 13 to 25 here. If you have more time, go on with 26 to 50', 'Practice sheet: Graphs, Count pairs fast', 'Timed test 3'] },
  { when: 'Week 6', focus: 'Question 4 and full tests', tasks: ['Question 4: as many of the 50 as you can. Write a slow solution for the ones you cannot finish', 'Timed tests 4 and 5', 'Revise the interview topics in the last two days'] },
];

export const ELIGIBILITY = [
  'B.E./B.Tech, M.E./M.Tech, MCA, MS or M.Sc, any branch',
  'Passing out in 2024, 2025 or 2026',
  'At most 2 years of work experience',
];

export const INTERVIEW = [
  'One or two coding problems solved live, often on paper or a shared screen. Reported examples: sort 0s, 1s and 2s, most frequent elements, fewest coins, LRU cache.',
  'Your project, in detail: what you built and why.',
  'Object-oriented programming, database and SQL basics.',
  'For the higher SP levels, a small design question, such as a movie booking system.',
  'HR: about yourself, and whether you can move to another city.',
];

export interface Resource {
  title: string;
  by: string;
  url: string;
  note: string;
}

export const VIDEOS: Resource[] = [
  { title: 'Infosys SP & DSE Crash Course 2026', by: 'Margam Academy', url: 'https://www.youtube.com/playlist?list=PLeWparnnicZc', note: 'Seven days, topic by topic, using previous-year questions.' },
  { title: 'Infosys SP and DSE Coding Preparation', by: 'PrepInsta', url: 'https://www.youtube.com/playlist?list=PLKtofb3HgEyxHTpgE5IvKHrwWihIEzhHc', note: 'Previous-year coding questions and how to prepare.' },
  { title: 'How many questions to solve?', by: 'Ace The Code', url: 'https://www.youtube.com/watch?v=ajSRO6DdO0A', note: 'A strategy for the coding round.' },
  { title: 'L3 hiring experience 2026', by: 'Code Bashers', url: 'https://www.youtube.com/watch?v=o3BEZelnn5Q', note: 'Round 2 coding and the interview questions.' },
  { title: 'Off campus interview experience 2026', by: 'Engineer Paras', url: 'https://www.youtube.com/watch?v=w9zWb8X84tQ', note: 'The test at the Infosys office, and what went wrong.' },
];

const OFFICIAL = 'https://rec-test.infosys.com/iwa-web/public/instructions/Sample_Test_SP_DSE.pdf';
export const SAMPLE_PAPER = OFFICIAL;

export const SOURCES = [
  { label: 'Infosys sample paper for SP and DSE (PDF)', url: OFFICIAL },
  { label: 'FastPrep, a candidate’s test on 6 December 2026', url: 'https://www.fastprep.io/experience/infosys-oa-2026-494j1ukabk' },
  { label: 'Let’s Code, questions reported by candidates', url: 'https://www.lets-code.co.in/previousyearcodingquestion/infosys-sp-and-dse-previous-year-coding-questions/' },
  { label: 'LeetCode Discuss, test and interview reports from 2019 to 2026', url: 'https://leetcode.com/discuss/' },
  { label: 'GeeksforGeeks, interview experiences', url: 'https://www.geeksforgeeks.org/interview-experiences/' },
  { label: 'Codeforces, HackWithInfy questions from May 2021', url: 'https://codeforces.com/blog/entry/90569' },
  { label: 'PrepInsta, coding questions for SP', url: 'https://prepinsta.com/infosys-sp-and-dse/specialist-programmer/coding-questions/' },
  { label: 'CampusMonk, questions from 2021 to 2026', url: 'https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/' },
  { label: 'Infosys SP DSE resources on GitHub, titles from 2025', url: 'https://github.com/bhasidhshaik/Infosys-SP-DSE-resources' },
  { label: 'CareersAt.Tech, pay and who can apply', url: 'https://careersat.tech/hiring-drives/infosys-specialist-programmer' },
  { label: 'Great Learning, interview guide', url: 'https://www.mygreatlearning.com/blog/infosys-sp-dse-interview-guide-2026/' },
];
