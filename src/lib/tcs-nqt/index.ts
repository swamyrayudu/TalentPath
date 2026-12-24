import { ADVANCED } from './advanced';
import { CODING_SHEET } from './coding-sheet';
import { topicKey } from './keys';
import { FORMULA_LINKS } from './formula-links';
import { NUMERICAL } from './numerical';
import { NUMERICAL_SUBTOPICS } from './numerical-subtopics';
import { REASONING } from './reasoning';
import type { FormulaLink, NqtQuestion, NqtSection, NqtTopic, RawSubtopic, RawTopic, SectionSlug } from './types';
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
  const options = q.options.filter((_, i) => i !== q.answer);
  options.splice(position, 0, q.options[q.answer]);
  return { ...q, options, answer: position };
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

const FORMULA_LABELS = new Map(
  [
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

function build(raw: RawTopic[], shuffle = false, subtopics: Record<string, RawSubtopic[]> = {}): NqtTopic[] {
  return raw.map((topic) => {
    const links = FORMULA_LINKS[topic.slug];
    return {
      ...topic,
      // A numerical topic repeats formulas of its subtopics, so those rows open the subtopic's page.
      formulas: topic.formulas.map((f, i) => ({
        ...f,
        href: formulaHref(links?.formulas?.[i] ?? formulaKey(topic.slug, f.label)),
      })),
      questions: topic.questions.map((q, i) => {
        const question = { ...q, id: `${topic.slug}-${i + 1}`, formulas: formulaLinks(links?.questions[i]) };
        return shuffle ? placeAnswer(question) : question;
      }),
      subtopics: subtopics[topic.slug]?.map((sub) => {
        const parent = `${topic.slug}/${sub.slug}`;
        const subLinks = FORMULA_LINKS[parent];
        return {
          ...sub,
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
    description: 'Series, codes, family trees, arrangements and logic.',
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

/** The section's topics in learning order: most important group first. */
export function topicGroups(section: NqtSection) {
  return GROUPS.map(({ priority, title }) => ({
    title,
    topics: section.topics.filter((t) => t.priority === priority),
  })).filter((g) => g.topics.length > 0);
}

/** Last step of a topic that has subtopics: its own questions, all ideas mixed. */
export const MIXED = { slug: 'mixed-practice', title: 'Mixed practice' } as const;

export interface TopicPart {
  key: string;
  href: string;
  title: string;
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
    })),
    { key: topicKey(section.slug, topic.slug), href: `${base}/${MIXED.slug}`, title: MIXED.title },
  ];
}

export interface PaperQuestion extends NqtQuestion {
  topicSlug: string;
  topicTitle: string;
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

export const PAPERS: Paper[] = [
  { slug: 'paper-1', title: 'Paper 1', codingSlugs: ['sign-count', 'best-trading-streak'], codingMinutes: 90 },
  { slug: 'paper-2', title: 'Paper 2', codingSlugs: ['parking-fee', 'budget-shopping'], codingMinutes: 90 },
  { slug: 'paper-3', title: 'Paper 3', codingSlugs: ['runner-up-score', 'cheapest-network'], codingMinutes: 90 },
];

/**
 * Paper k takes the k-th block of `perPaper` questions from every topic, so the
 * papers never share a question and passage sets stay together.
 */
export function paperSections(paper: Paper): PaperSection[] {
  const k = PAPERS.indexOf(paper);
  return SECTIONS.map((section) => ({
    slug: section.slug,
    title: section.title,
    minutes: section.minutes,
    questions: section.topics.flatMap((topic) =>
      topic.questions
        .slice(k * topic.perPaper, (k + 1) * topic.perPaper)
        .map((q) => ({ ...q, topicSlug: topic.slug, topicTitle: topic.title }))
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
    coding: CODING_SHEET.reduce((n, g) => n + g.problems.length, 0),
    papers: PAPERS.length,
  };
}
