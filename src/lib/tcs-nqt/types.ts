export type SectionSlug = 'numerical' | 'verbal' | 'reasoning' | 'advanced';

export type Priority = 'must' | 'high' | 'good';

export interface NqtTable {
  caption?: string;
  head: string[];
  rows: string[][];
}

export interface NqtFormula {
  label: string;
  text: string;
  /** The page that explains it. Added in index.ts. */
  href: string;
}

export interface FormulaLink {
  label: string;
  href: string;
  /** A reasoning or verbal rule rather than a formula. */
  rule?: boolean;
}

/** A formula explained the way a teacher would. */
export interface FormulaNote {
  meaning: string;
  why: string;
  use: string;
  example: { question: string; steps: string[] };
  mistake: string;
}

export interface NqtQuestion {
  /** `${topic slug}-${n}`, assigned in index.ts. */
  id: string;
  question: string;
  options: string[];
  /** Index into `options`. */
  answer: number;
  why: string;
  passage?: string;
  table?: NqtTable;
  /** Longer, trickier questions, shown under their own heading. */
  level?: 'exam';
  /** The formulas it uses, added in index.ts from formula-links.ts. */
  formulas?: FormulaLink[];
}

export interface NqtVideo {
  id: string;
  title: string;
  channel: string;
}

/** One small idea inside a topic, with its own formulas, solved example and questions. */
export interface NqtSubtopic {
  slug: string;
  title: string;
  formulas: NqtFormula[];
  example: { question: string; steps: string[]; answer: string; formulas: FormulaLink[] };
  questions: NqtQuestion[];
}

export interface NqtTopic {
  slug: string;
  title: string;
  priority: Priority;
  summary: string;
  /** Formulas for quant, rules for reasoning and verbal. */
  formulas: NqtFormula[];
  tips: string[];
  video?: NqtVideo;
  /** How many questions each mock paper takes from this topic. */
  perPaper: number;
  questions: NqtQuestion[];
  /** Small topics to learn one at a time. `questions` is then the mixed practice after them. */
  subtopics?: NqtSubtopic[];
  /** Typed-answer practice, used by the two newer verbal formats. */
  writing?: WritingTask[];
}

export type WritingTask =
  | {
      kind: 'recall';
      id: string;
      title: string;
      passage: string;
      keyPoints: string[];
    }
  | {
      kind: 'email';
      id: string;
      title: string;
      prompt: string;
      phrases: string[];
      sample: string;
    };

type RawFormula = Omit<NqtFormula, 'href'>;
export type RawQuestion = Omit<NqtQuestion, 'id' | 'formulas'>;
export type RawTopic = Omit<NqtTopic, 'questions' | 'subtopics' | 'formulas'> & {
  formulas: RawFormula[];
  questions: RawQuestion[];
};
export type RawSubtopic = Omit<NqtSubtopic, 'questions' | 'formulas' | 'example'> & {
  formulas: RawFormula[];
  example: Omit<NqtSubtopic['example'], 'formulas'>;
  questions: RawQuestion[];
};

export interface NqtSection {
  slug: SectionSlug;
  title: string;
  part: 'Foundation' | 'Advanced';
  questionCount: number;
  minutes: number;
  description: string;
  topics: NqtTopic[];
}

export type CodingSlot = 'q1' | 'q2';

/** A problem on another platform. */
export interface SheetProblem {
  id: string;
  title: string;
  platform: 'LeetCode' | 'GeeksforGeeks' | 'HackerRank' | 'CodeChef';
  difficulty: 'easy' | 'medium' | 'hard';
  url: string;
  /** Date of the reported exam question this one is close to. */
  like?: string;
}

export interface SheetGroup {
  id: string;
  slot: CodingSlot;
  title: string;
  tip: string;
  /** Question types candidates reported, and where we read it. */
  asked: { type: string; when: string; source: 'pdi4' | 'pdi21' | 'letscode' | 'unstop' }[];
  problems: SheetProblem[];
}

/** The function to complete, described as in the official Infosys sample paper. */
export interface FunctionSpec {
  name: string;
  params: { name: string; type: string; about: string }[];
  returns: { type: string; about: string };
}

export interface CodingProblem {
  slug: string;
  title: string;
  slot: CodingSlot;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  /** Where candidates reported this problem type. Absent = our own pick for the topic. */
  reported?: { when: string; source: string; url: string };
  /** The question as a story, the way the test words it. Never names the technique. */
  statement: string;
  /** The same task in plain words. Shown only inside the folded hint. */
  plain: string;
  input: string;
  output: string;
  constraints: string;
  /** Why the first sample has its output. */
  explain: string;
  /** The first two are shown as samples, all of them are run on submit. */
  tests: { input: string; output: string }[];
  note?: string;
  approach: string[];
  complexity: string;
  solution: { python: string; java: string };
  videoUrl?: string;
}
