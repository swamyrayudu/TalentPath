import 'server-only';

import { INFY_BASE, INFY_SHEET, QUESTIONS, SLOTS, TESTS, codeKey, sheetKey as infySheetKey } from '@/lib/infosys';
import { testKey } from '@/lib/infosys/exam';
import {
  CODING_PROBLEMS,
  CODING_SHEET,
  NQT_BASE,
  PAPERS,
  SECTIONS,
  codingKey,
  paperKey,
  sheetKey,
  topicKey,
  topicParts,
} from '@/lib/tcs-nqt';

/** Everything a learner can finish, by exam. For the server: it loads all the questions. */

type Item = { key: string; title: string };
type Group = { title: string; href: string; items: Item[] };
type Exam = { slug: 'tcs-nqt' | 'infosys'; title: string; href: string; groups: Group[] };

export type PrepRow = { key: string; status: 'solved' | 'attempted'; updatedAt: Date | string };

export const EXAMS: Exam[] = [
  {
    slug: 'tcs-nqt',
    title: 'TCS NQT',
    href: NQT_BASE,
    groups: [
      ...SECTIONS.map((s) => ({
        title: s.title,
        href: `${NQT_BASE}/${s.slug}`,
        // A topic with subtopics counts once for each of its quizzes.
        items: s.topics.flatMap((t) => {
          const parts = topicParts(s, t);
          return parts.length > 0
            ? parts.map((p) => ({ key: p.key, title: `${t.title}: ${p.title}` }))
            : [{ key: topicKey(s.slug, t.slug), title: t.title }];
        }),
      })),
      {
        title: 'Coding practice sheet',
        href: `${NQT_BASE}/coding`,
        items: CODING_SHEET.flatMap((g) => g.problems).map((p) => ({ key: sheetKey(p.id), title: p.title })),
      },
      {
        title: 'Previous-year programs',
        href: `${NQT_BASE}/papers`,
        items: CODING_PROBLEMS.map((p) => ({ key: codingKey(p.slug), title: p.title })),
      },
      {
        title: 'Timed papers',
        href: `${NQT_BASE}/papers`,
        items: PAPERS.map((p) => ({ key: paperKey(p.slug), title: p.title })),
      },
    ],
  },
  {
    slug: 'infosys',
    title: 'Infosys SP and DSE',
    href: INFY_BASE,
    groups: [
      ...SLOTS.map((s) => ({
        title: `${s.title}: ${s.name}`,
        href: `${INFY_BASE}/questions#${s.slot}`,
        items: QUESTIONS.filter((q) => q.slot === s.slot).map((q) => ({ key: codeKey(q.slug), title: q.title })),
      })),
      {
        title: 'Practice sheet',
        href: `${INFY_BASE}/practice`,
        items: INFY_SHEET.flatMap((g) => g.problems).map((p) => ({ key: infySheetKey(p.id), title: p.title })),
      },
      {
        title: 'Timed tests',
        href: `${INFY_BASE}/tests`,
        items: TESTS.map((t) => ({ key: testKey(t.slug), title: t.title })),
      },
    ],
  },
];

const ITEMS = new Map(
  EXAMS.flatMap((e) => e.groups.flatMap((g) => g.items.map((i) => [i.key, { ...i, exam: e.title, group: g.title }] as const)))
);

export const examTotal = (slug: Exam['slug']) =>
  EXAMS.find((e) => e.slug === slug)!.groups.reduce((n, g) => n + g.items.length, 0);

/** Exam keys must name a real item. Other sheets keep their lists elsewhere, so only the shape is checked. */
export function isProgressKey(key: string) {
  if (EXAMS.some((e) => key.startsWith(`${e.slug}:`))) return ITEMS.has(key);
  return key.length <= 120 && /^[a-z0-9-]+:[A-Za-z0-9._/-]+$/.test(key);
}

export interface ExamSummary {
  slug: string;
  title: string;
  href: string;
  done: number;
  started: number;
  total: number;
  groups: { title: string; href: string; done: number; total: number }[];
}

export function summariseExams(rows: PrepRow[]): ExamSummary[] {
  const status = new Map(rows.map((r) => [r.key, r.status]));
  return EXAMS.map(({ slug, title, href, groups }) => {
    const items = groups.flatMap((g) => g.items);
    const count = (list: Item[], s: PrepRow['status']) => list.filter((i) => status.get(i.key) === s).length;
    return {
      slug,
      title,
      href,
      done: count(items, 'solved'),
      started: count(items, 'attempted'),
      total: items.length,
      groups: groups.map((g) => ({ title: g.title, href: g.href, done: count(g.items, 'solved'), total: g.items.length })),
    };
  });
}

/** The newest exam items first, with readable names. */
export function recentExamItems(rows: PrepRow[], limit = 50) {
  return rows
    .flatMap((r) => {
      const item = ITEMS.get(r.key);
      return item ? [{ ...item, status: r.status, updatedAt: r.updatedAt }] : [];
    })
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, limit);
}
