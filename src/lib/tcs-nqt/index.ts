import { ADVANCED } from './advanced';
import advancedBank from './bank/advanced.json';
import mixedBank from './bank/mixed.json';
import numericalBank from './bank/numerical.json';
import paperBank from './bank/papers.json';
import reasoningBank from './bank/reasoning.json';
import verbalBank from './bank/verbal.json';
import writingBank from './bank/writing.json';
import { CODING_SHEET } from './coding-sheet';
import { topicKey } from './keys';
import { FORMULA_LINKS } from './formula-links';
import { NUMERICAL } from './numerical';
import { NUMERICAL_SUBTOPICS } from './numerical-subtopics';
import { RATINGS } from './ratings';
import { REASONING } from './reasoning';
import type {
  BankPaperPart,
  BankSubtopic,
  FormulaLink,
  Level,
  NqtQuestion,
  NqtSection,
  NqtSubtopic,
  NqtTopic,
  RawSubtopic,
  RawTopic,
  SectionSlug,
  Stars,
  WritingTask,
} from './types';
import { VERBAL } from './verbal';

export * from './types';
export { CODING_PROBLEMS, getCodingProblem } from './coding';
export { CODING_SHEET } from './coding-sheet';
export { codingKey, paperKey, sheetKey, topicKey } from './keys';

export const NQT_BASE = '/dsasheet/tcs-nqt';

/**
 * Move the right answer to a position picked from the question id, so the key
 * has no pattern to guess and every visit shows the same order.
 */
function placeAnswer(q: NqtQuestion): NqtQuestion {
  let hash = 2166136261;
  for (const ch of q.id) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507) >>> 0;
  const answer = (hash ^ (hash >>> 13)) >>> 0;
  const position = answer % q.options.length;
  const place = <T>(list: T[]) => {
    const rest = list.filter((_, i) => i !== q.answer);
    rest.splice(position, 0, list[q.answer]);
    return rest;
  };
  return {
    ...q,
    options: place(q.options),
    ...(q.optionFigures && { optionFigures: place(q.optionFigures) }),
    answer: position,
  };
}

/** `topic/label` or `topic/subtopic/label`, with the label written as a slug: "Profit %" is "profit-percent". */
export function formulaKey(parent: string, label: string) {
  const slug = label
    .replace(/%/g, ' percent')
    .replace(/\+/g, ' plus ')
    .replace(/−/g, ' minus ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' by ')
    .replace(/’/g, '')
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${parent}/${slug}`;
}

const formulaHref = (key: string) => `${NQT_BASE}/formula/${key}`;

/** Subtopics written as data. Their questions name their rules, so they need no entry in formula-links.ts. */
const BANK = [numericalBank, verbalBank, reasoningBank, advancedBank].flat() as unknown as BankSubtopic[];
/** Mixed practice of the topics that exist only in the bank. */
const MIXED_BANK = mixedBank as unknown as Record<string, BankSubtopic['questions']>;
const PAPER_BANK = paperBank as unknown as BankPaperPart[];

const FORMULA_LABELS = new Map(
  [
    ...BANK.map((s) => ({ parent: `${s.topic}/${s.slug}`, formulas: s.formulas })),
    ...[ADVANCED, REASONING, VERBAL].flat().map((t) => ({ parent: t.slug, formulas: t.formulas })),
    ...Object.entries(NUMERICAL_SUBTOPICS).flatMap(([topic, subs]) =>
      subs.map((s) => ({ parent: `${topic}/${s.slug}`, formulas: s.formulas }))
    ),
  ].flatMap(({ parent, formulas }) => formulas.map((f) => [formulaKey(parent, f.label), f.label] as const))
);

const RULE_TOPICS = new Set([...REASONING, ...VERBAL].map((t) => t.slug));

function formulaLinks(keys: string[] = []): FormulaLink[] {
  return keys.map((key) => {
    const label = FORMULA_LABELS.get(key);
    if (!label) throw new Error(`Unknown formula in formula-links.ts: ${key}`);
    return { label, href: formulaHref(key), rule: RULE_TOPICS.has(key.split('/')[0]) };
  });
}

/** Stars and level of a topic or subtopic. */
function rating(key: string) {
  const found = RATINGS[key];
  if (!found) throw new Error(`No rating in ratings.ts for: ${key}`);
  return { stars: found[0], level: found[1] };
}

function bankSubtopic({ topic, slug, title, formulas, example, questions }: BankSubtopic): NqtSubtopic {
  const parent = `${topic}/${slug}`;
  const links = (rules: string[] = []) => formulaLinks(rules.map((label) => formulaKey(parent, label)));
  const { rules, ...solved } = example;
  return {
    slug,
    title,
    ...rating(parent),
    formulas: formulas.map((f) => ({ ...f, href: formulaHref(formulaKey(parent, f.label)) })),
    example: { ...solved, formulas: links(rules) },
    questions: questions.map(({ rules: used, ...q }, i) =>
      placeAnswer({ ...q, id: `${topic}-${slug}-${i + 1}`, formulas: links(used) })
    ),
  };
}

function build(raw: RawTopic[], shuffle = false, subtopics: Record<string, RawSubtopic[]> = {}): NqtTopic[] {
  return raw.map((topic) => {
    const links = FORMULA_LINKS[topic.slug];
    const bank = BANK.filter((s) => s.topic === topic.slug);
    const extraWriting = (writingBank as WritingTask[]).filter((w) => topic.writing?.[0]?.kind === w.kind);
    const { stars, level } = rating(topic.slug);
    return {
      ...topic,
      stars,
      level,
      priority: stars === 5 ? 'must' : stars === 4 ? 'high' : 'good',
      ...(topic.writing && { writing: [...topic.writing, ...extraWriting] }),
      // A numerical topic repeats formulas of its subtopics, so those rows open the subtopic's page.
      formulas: topic.formulas.map((f, i) => ({
        ...f,
        href: formulaHref(links?.formulas?.[i] ?? formulaKey(topic.slug, f.label)),
      })),
      questions: (MIXED_BANK[topic.slug] ?? topic.questions).map((q, i) => {
        const question = { ...q, id: `${topic.slug}-${i + 1}`, formulas: formulaLinks(links?.questions[i]) };
        return shuffle || topic.slug in MIXED_BANK ? placeAnswer(question) : question;
      }),
      subtopics: bank.length > 0 ? bank.map(bankSubtopic) : subtopics[topic.slug]?.map((sub) => {
        const parent = `${topic.slug}/${sub.slug}`;
        const subLinks = FORMULA_LINKS[parent];
        return {
          ...sub,
          ...rating(parent),
          formulas: sub.formulas.map((f) => ({ ...f, href: formulaHref(formulaKey(parent, f.label)) })),
          example: { ...sub.example, formulas: formulaLinks(subLinks?.example) },
          questions: sub.questions.map((q, i) =>
            placeAnswer({
              ...q,
              id: `${topic.slug}-${sub.slug}-${i + 1}`,
              formulas: formulaLinks(subLinks?.questions[i]),
            })
          ),
        };
      }),
    };
  });
}

export const SECTIONS: NqtSection[] = [
  {
    slug: 'numerical',
    title: 'Numerical ability',
    part: 'Foundation',
    questionCount: 20,
    minutes: 25,
    description: 'Arithmetic, algebra and data interpretation, at about 75 seconds a question.',
    topics: build(NUMERICAL, true, NUMERICAL_SUBTOPICS),
  },
  {
    slug: 'verbal',
    title: 'Verbal ability',
    part: 'Foundation',
    questionCount: 25,
    minutes: 25,
    description: 'Sentence completion, passage recall, email, reading and grammar.',
    topics: build(VERBAL),
  },
  {
    slug: 'reasoning',
    title: 'Reasoning ability',
    part: 'Foundation',
    questionCount: 20,
    minutes: 25,
    description: 'Series, codes, family trees, arrangements, logic and pictures.',
    topics: build(REASONING),
  },
  {
    slug: 'advanced',
    title: 'Advanced quant and reasoning',
    part: 'Advanced',
    questionCount: 15,
    minutes: 25,
    description: 'The harder block that decides Digital and Prime.',
    topics: build(ADVANCED),
  },
];

export function getSection(slug: string): NqtSection | undefined {
  return SECTIONS.find((s) => s.slug === slug);
}

export function getTopic(section: NqtSection, slug: string): NqtTopic | undefined {
  return section.topics.find((t) => t.slug === slug);
}

const GROUPS = [
  { priority: 'must', title: 'Start here' },
  { priority: 'high', title: 'Then these' },
  { priority: 'good', title: 'If you have time' },
] as const;

/** The section's topics in learning order: most important first. */
export function topicGroups(section: NqtSection) {
  return GROUPS.map(({ priority, title }) => ({
    title,
    topics: section.topics.filter((t) => t.priority === priority).sort((a, b) => b.stars - a.stars),
  })).filter((g) => g.topics.length > 0);
}

/** Last step of a topic that has subtopics: its own questions, all ideas mixed. */
export const MIXED = { slug: 'mixed-practice', title: 'Mixed practice' } as const;

export interface TopicPart {
  key: string;
  href: string;
  title: string;
  /** Mixed practice has no rating. */
  stars?: Stars;
  level?: Level;
}

/** The pages inside a topic, in learning order. Empty when the topic is a single page. */
export function topicParts(section: NqtSection, topic: NqtTopic): TopicPart[] {
  if (!topic.subtopics) return [];
  const base = `${NQT_BASE}/${section.slug}/${topic.slug}`;
  return [
    ...topic.subtopics.map((s) => ({
      key: topicKey(section.slug, `${topic.slug}/${s.slug}`),
      href: `${base}/${s.slug}`,
      title: s.title,
      stars: s.stars,
      level: s.level,
    })),
    { key: topicKey(section.slug, topic.slug), href: `${base}/${MIXED.slug}`, title: MIXED.title },
  ];
}

/** A section's topics for the lists that sort them. With `notes`, the links open the notes instead. */
export function browserTopics(section: NqtSection, notes = false) {
  return section.topics.map((topic) => {
    const page = `${NQT_BASE}/notes/${topic.slug}`;
    return {
      key: topicKey(section.slug, topic.slug),
      href: notes ? page : `${NQT_BASE}/${section.slug}/${topic.slug}`,
      title: topic.title,
      detail: topic.summary,
      section: section.title,
      stars: topic.stars,
      level: topic.level,
      parts: notes
        ? topicParts(section, topic).flatMap((p, i) => {
            const sub = topic.subtopics?.[i];
            return sub ? [{ ...p, href: `${page}#${sub.slug}` }] : [];
          })
        : topicParts(section, topic),
    };
  });
}

export interface PaperQuestion extends NqtQuestion {
  /** The page that teaches it. */
  part: { title: string; href: string };
}

export interface PaperSection {
  slug: SectionSlug;
  title: string;
  minutes: number;
  questions: PaperQuestion[];
}

export interface Paper {
  slug: string;
  title: string;
  codingSlugs: [string, string];
  codingMinutes: number;
}

/** No program is used twice. */
const PAPER_PROGRAMS: [string, string][] = [
  ['sign-count', 'best-trading-streak'],
  ['parking-fee', 'budget-shopping'],
  ['runner-up-score', 'cheapest-network'],
  ['gym-plan-fee', 'transaction-check'],
  ['store-discount', 'guard-line'],
  ['clean-palindrome', 'balloon-ride'],
  ['painted-line', 'pair-up-factor'],
  ['shared-ranks', 'two-villages'],
  ['reverse-signed-number', 'longest-dark-stretch'],
  ['full-alphabet', 'night-charging'],
];

export const PAPERS: Paper[] = PAPER_PROGRAMS.map((codingSlugs, i) => ({
  slug: `paper-${i + 1}`,
  title: `Paper ${i + 1}`,
  codingSlugs,
  codingMinutes: 90,
}));

/** `topic/subtopic` as a link with a readable name. */
function partOf(section: NqtSection, at: string) {
  const [topicSlug, subSlug] = at.split('/');
  const topic = getTopic(section, topicSlug);
  const sub = topic?.subtopics?.find((s) => s.slug === subSlug);
  if (!topic || !sub) throw new Error(`Unknown page in papers.json: ${section.slug}/${at}`);
  return { title: `${topic.title}: ${sub.title}`, href: `${NQT_BASE}/${section.slug}/${at}` };
}

/** The questions of a paper. They are written for the papers and appear nowhere else. */
export function paperSections(paper: Paper): PaperSection[] {
  const n = PAPERS.indexOf(paper) + 1;
  return SECTIONS.map((section) => ({
    slug: section.slug,
    title: section.title,
    minutes: section.minutes,
    questions: PAPER_BANK.filter((p) => p.paper === n && p.section === section.slug).flatMap((p) =>
      p.questions.map(({ at, rules, ...q }, i) => ({
        ...placeAnswer({ ...q, id: `${paper.slug}-${section.slug}-${i + 1}`, formulas: formulaLinks(rules) }),
        part: partOf(section, at),
      }))
    ),
  }));
}

export function nqtTotals() {
  const topics = SECTIONS.flatMap((s) => s.topics);
  return {
    topics: topics.length,
    questions: topics
      .flatMap((t) => [t, ...(t.subtopics ?? [])])
      .reduce((n, t) => n + t.questions.length, 0),
    paperQuestions: PAPER_BANK.reduce((n, p) => n + p.questions.length, 0),
    coding: CODING_SHEET.reduce((n, g) => n + g.problems.length, 0),
    papers: PAPERS.length,
  };
}
