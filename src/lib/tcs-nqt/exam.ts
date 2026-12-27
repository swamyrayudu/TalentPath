import type { PaperExam } from '@/components/tcs-nqt/paper-runner';

/**
 * Exam facts for the TCS NQT hub. TCS changes the test between drives and
 * publishes few numbers, so everything here carries its source and the date it
 * was checked. Update `CHECKED_ON` when you review it.
 */
export const CHECKED_ON = '26 December 2026';

export interface PatternRow {
  part: 1 | 2;
  /** Page under the hub where this section is practised. */
  slug: string;
  section: string;
  /** One or two words for the time bar. */
  short: string;
  count: string;
  minutes: number;
  plain: string;
}

export const PATTERN: PatternRow[] = [
  { part: 1, slug: 'numerical', section: 'Numerical ability', short: 'Maths', count: '20 questions', minutes: 25, plain: 'School maths: percentages, averages, speed, profit and loss.' },
  { part: 1, slug: 'verbal', section: 'Verbal ability', short: 'English', count: '25 questions', minutes: 25, plain: 'English: fill the blank, find the mistake, read and write.' },
  { part: 1, slug: 'reasoning', section: 'Reasoning ability', short: 'Puzzles', count: '20 questions', minutes: 25, plain: 'Puzzles: number series, codes, seating, family trees and pictures.' },
  { part: 2, slug: 'advanced', section: 'Advanced maths and reasoning', short: 'Harder mix', count: 'About 15 questions', minutes: 25, plain: 'The same ideas, but each question takes more steps.' },
  { part: 2, slug: 'coding', section: 'Coding', short: 'Coding', count: '2 programs', minutes: 90, plain: 'Two story problems to solve in code, one easier and one harder.' },
];

export const PARTS = [
  { part: 1, name: 'Foundation', about: 'The basics. Everyone needs this part.' },
  { part: 2, name: 'Advanced', about: 'The harder part. It opens the better-paid jobs.' },
] as const;

/**
 * Name of an attempt in the browser. The 2 marks the second set of papers, so
 * an attempt at the older questions is not shown with the new ones.
 */
export const attemptSlug = (paper: string, section?: string) => [paper, 'v2', section].filter(Boolean).join('-');

export const ONE_SECTION: PaperExam = {
  intro: 'One section with its own clock, as in the full paper.',
  rules: [
    'You cannot go back to an earlier question.',
    'The test ends by itself when the time is over.',
    'There is no negative marking, so answer everything.',
    'If you close the page, the clock keeps running.',
  ],
  programBase: '',
  keyPrefix: '',
};

export const TOTAL_MINUTES = PATTERN.reduce((n, r) => n + r.minutes, 0);

export const RULES: { label: string; text: string }[] = [
  { label: 'Answer everything', text: 'No marks are cut for a wrong answer, as far as candidates report.' },
  { label: 'You cannot go back', text: 'Once you answer a question or finish a section, it is closed.' },
  { label: 'Each section has its own clock', text: 'Time you save in one section is not added to the next.' },
  { label: 'Pick your language', text: 'Code in C, C++, Java, Python or Perl.' },
];

export const TRACKS: { name: string; pay: string; needs: string[] }[] = [
  { name: 'Ninja', pay: '₹3.4 lakh', needs: ['A good score in Part 1'] },
  { name: 'Digital', pay: '₹7 lakh', needs: ['A good score in Part 1', 'A strong score in Part 2'] },
  { name: 'Prime', pay: '₹9 lakh', needs: ['A good score in Part 1', 'A top score in Part 2, with both programs solved'] },
];

export const ELIGIBILITY: string[] = [
  'B.E./B.Tech, M.E./M.Tech, MCA or M.Sc/M.S., full time',
  '60% or equivalent CGPA in Class 10, Class 12, diploma, UG and PG, wherever they apply',
  'No pending backlogs when the selection process takes place',
  'Education gaps of 24 months or less in total, all declared',
  'Age 18 to 28, with at most 2 years of work experience',
];

export const TWO_TESTS = {
  hiring: 'The TCS hiring NQT is the test for Ninja, Digital and Prime jobs. You apply through the TCS NextStep portal when a drive opens.',
  ion: 'The TCS iON NQT is a separate paid test that gives a score valid for 2 years, which other companies can use. Buying it does not apply for a TCS job.',
};

export const PLAN: { when: string; focus: string; tasks: string[] }[] = [
  { when: 'Week 1', focus: 'Arithmetic base', tasks: ['Number system, percentages, averages, ratio', 'Profit and loss, interest, mixtures', 'Series, coding, blood relations', 'Three Question 1 problems a day from the coding sheet'] },
  { when: 'Week 2', focus: 'Speed and verbal', tasks: ['Time and work, pipes, speed, boats', 'Directions, ranking, syllogism, data sufficiency', 'One verbal subtopic daily, one passage recall', 'Finish Question 1 on the coding sheet'] },
  { when: 'Week 3', focus: 'Advanced section', tasks: ['Permutation, probability, data interpretation', 'Arrangements, one set a day', 'Three Question 2 problems a day from the coding sheet', 'One section test a day from Papers 1 to 3'] },
  { when: 'Week 4', focus: 'Full papers', tasks: ['One full paper every other day, from Paper 4 on', 'The day after: your report, your mistakes and the weakest topics', 'Previous-year programs, two a day', 'Last two days: formulas and rules only'] },
];

/** Where the reported question types on the coding sheet come from. */
export const REPORT_SOURCES = {
  pdi4: { label: 'PlacementDriveInsta, 4 March 2026', url: 'https://placementdriveinsta.in/tcs-nqt-coding-questions-2026-most-asked-solutions-java-python/' },
  pdi21: { label: 'PlacementDriveInsta, 26 March 2026', url: 'https://placementdriveinsta.in/?p=10539' },
  letscode: { label: 'Let’s Code', url: 'https://www.lets-code.co.in/previousyearcodingquestion/tcspyq/' },
  unstop: { label: 'Unstop', url: 'https://unstop.com/blog/tcs-nqt-coding-questions' },
};

export const CODING_ANALYSIS = {
  q1: {
    title: 'Question 1: the easier program',
    time: '20–25 minutes',
    loseMarks: ['Printing extra text such as “Enter N”', 'Missing 0, negative or duplicate values', 'Wrong decimal places', 'int overflow in Java and C++'],
  },
  q2: {
    title: 'Question 2: the harder program',
    time: '55–65 minutes',
    loseMarks: ['Coding before finding the pattern', 'Using O(N²) when N is 100000', 'All-negative or empty cases', 'Submitting nothing instead of a brute force'],
  },
};

export interface Resource {
  title: string;
  by: string;
  url: string;
  note: string;
  kind: 'official' | 'video' | 'practice';
}

export const RESOURCES: Resource[] = [
  { kind: 'official', title: 'TCS All India NQT Hiring', by: 'tcs.com', url: 'https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring', note: 'Dates, eligibility and rules for the hiring test. Check here before you apply.' },
  { kind: 'official', title: 'TCS iON NQT', by: 'tcsion.com', url: 'https://www.tcsion.com/hub/national-qualifier-test/', note: 'The paid test. Its page has a “Take a Sample Test” button, the closest thing to the real screen.' },
  { kind: 'official', title: 'TCS NextStep', by: 'tcs.com', url: 'https://nextstep.tcs.com/campus/', note: 'Register and apply for a drive.' },

  { kind: 'video', title: 'TCS NQT 2026 full course, 50 hours', by: 'Yash Jain (KG)', url: 'https://www.youtube.com/watch?v=gpL0I8dOg94', note: 'Aptitude, reasoning, verbal and coding in one place.' },
  { kind: 'video', title: 'Quantitative aptitude playlist', by: 'CareerRide', url: 'https://www.youtube.com/playlist?list=PLpyc33gOcbVA4qXMoQ5vmhefTruk5t9lt', note: 'Short topic videos. Best for learning a topic from zero.' },
  { kind: 'video', title: 'TCS NQT reasoning playlist', by: 'CareerRide', url: 'https://www.youtube.com/playlist?list=PLpyc33gOcbVC2wRtQXK8Gdt1VFjeVY4ea', note: 'One video for each reasoning chapter.' },
  { kind: 'video', title: 'TCS NQT verbal: new pattern roadmap', by: 'CareerRide', url: 'https://www.youtube.com/watch?v=oXrt3JlKUs8', note: 'Explains the newer verbal format.' },
  { kind: 'video', title: 'TCS NQT 2026 aptitude playlist', by: 'GeeksforGeeks', url: 'https://www.youtube.com/playlist?list=PLqM7alHXFySEgUZPe57fURJrIt6rXZisW', note: 'Aptitude lessons made for the 2026 test.' },
  { kind: 'video', title: 'TCS NQT 2026 programming playlist', by: 'GeeksforGeeks', url: 'https://www.youtube.com/playlist?list=PLqM7alHXFySFSlR00usGeOFRpcFUVYkMp', note: 'Programs explained step by step.' },
  { kind: 'video', title: 'TCS NQT previous-year coding', by: 'Apne Wale Coders', url: 'https://www.youtube.com/playlist?list=PLIUso1jSUd-aNKQySIoypDkeeFlMHk99J', note: 'Questions recalled by candidates, with solutions.' },
  { kind: 'video', title: 'TCS NQT 2024, all shifts coding', by: 'Prime Coding', url: 'https://www.youtube.com/playlist?list=PLravv7D3PJJaBJ9uSBVGcWA79pdRN7AOm', note: 'Shift-wise coding questions from 2024.' },
  { kind: 'video', title: 'Most repeated TCS NQT coding questions', by: 'PrepInsta', url: 'https://www.youtube.com/playlist?list=PLKtofb3HgEywSqg-IMpTClVT-IIoAifHL', note: 'Good revision for Question 1.' },

  { kind: 'practice', title: 'TCS NQT placement papers', by: 'PrepInsta', url: 'https://prepinsta.com/tcs-nqt/placement-papers/', note: 'Recalled papers, section by section.' },
  { kind: 'practice', title: 'TCS NQT previous-year questions', by: 'BharatNQT', url: 'https://bharatnqt.com/tcs-nqt-previous-year-questions/', note: 'Section-wise practice in the recent pattern.' },
  { kind: 'practice', title: 'TCS NQT sheet', by: 'takeUforward', url: 'https://takeuforward.org/blogs/interview-preparation/tcs-nqt-sheet', note: '150 coding problems. Useful for Digital and Prime.' },
  { kind: 'practice', title: 'Aptitude question bank', by: 'IndiaBIX', url: 'https://www.indiabix.com/aptitude/questions-and-answers/', note: 'Extra questions on any weak topic.' },
];

export const SOURCES: { label: string; url: string }[] = [
  { label: 'TCS iON (Foundation question counts and timing)', url: 'https://www.tcsion.com/hub/national-qualifier-test/cognitive-ability/' },
  { label: 'CampusToDrive', url: 'https://campustodrive.com/tcs-nqt-syllabus/' },
  { label: 'PapersAdda (pay)', url: 'https://papersadda.com/article/tcs-nqt-2026-complete-master-guide/' },
  { label: 'PrepInsta', url: 'https://prepinsta.com/tcs-nqt/syllabus/' },
  { label: 'takeUforward', url: 'https://takeuforward.org/blogs/interview-preparation/tcs-nqt-sheet' },
];
