import 'server-only';

import { FORMULA_PAGES, formulaUses } from './formulas';
import { NQT_BASE, PAPERS, SECTIONS, paperSections, topicParts } from './index';
import type { NqtQuestion } from './types';

/** The long explanation of one question, as stored in bank/explain, by question id. */
interface Explanation {
  /** Text of the right option. Guards against a question that was changed later. */
  answer: string;
  /** What is given and what is asked, in simple words. */
  ask: string;
  steps: string[];
  /** Reason for each wrong option, by its text. */
  wrong: Record<string, string>;
  tip: string;
  words?: [string, string][];
  /** Formula keys, for a question that links none itself. */
  rules?: string[];
}

interface Place {
  question: NqtQuestion;
  /** File in bank/explain. */
  file: string;
  number: number;
  section: { title: string; href: string };
  /** The practice page or paper it belongs to. */
  home: { title: string; href: string };
  /** The question on its practice page. A paper question has none. */
  backHref?: string;
  previous?: string;
  next?: string;
}

function inOrder(list: NqtQuestion[], place: (n: number) => Omit<Place, 'question' | 'number' | 'previous' | 'next'>) {
  return list.map((question, i): [string, Place] => [
    question.id,
    { ...place(i + 1), question, number: i + 1, previous: list[i - 1]?.id, next: list[i + 1]?.id },
  ]);
}

const PLACES = new Map<string, Place>([
  ...SECTIONS.flatMap((s) => {
    const section = { title: s.title, href: `${NQT_BASE}/${s.slug}` };
    return s.topics.flatMap((topic) => {
      const parts = topicParts(s, topic);
      const pages =
        parts.length > 0
          ? parts.map((part, i) => ({
              title: `${topic.title}: ${part.title}`,
              href: part.href,
              questions: (topic.subtopics?.[i] ?? topic).questions,
            }))
          : [{ title: topic.title, href: `${section.href}/${topic.slug}`, questions: topic.questions }];
      return pages.flatMap(({ title, href, questions }) =>
        inOrder(questions, (n) => ({
          file: topic.slug,
          section,
          home: { title, href },
          backHref: `${href}#question-${n}`,
        }))
      );
    });
  }),
  ...PAPERS.flatMap((paper) =>
    paperSections(paper).flatMap((s) =>
      inOrder(s.questions, () => ({
        file: paper.slug,
        section: { title: 'Papers', href: `${NQT_BASE}/papers` },
        home: { title: `${paper.title}: ${s.title}`, href: `${NQT_BASE}/papers/${paper.slug}/${s.slug}` },
      }))
    )
  ),
]);

const PREFIX = `${NQT_BASE}/formula/`;
const FORMULAS = new Map(FORMULA_PAGES.map((p) => [p.path, p]));

export async function getExplanation(id: string) {
  const place = PLACES.get(id);
  if (!place) return undefined;
  const { question } = place;

  const file: Record<string, Explanation> = (await import(`./bank/explain/${place.file}.json`)).default;
  const found = file[id];
  const explanation = found?.answer === question.options[question.answer] ? found : undefined;

  const keys = question.formulas?.length
    ? question.formulas.map((f) => f.href.slice(PREFIX.length))
    : (explanation?.rules ?? []);
  const formulas = keys.flatMap((key) => FORMULAS.get(key) ?? []);
  // Other questions to try with the same formula, without this one.
  const similar = formulas.slice(0, 1).flatMap((f) =>
    formulaUses(f.formula.href)
      .map((use) => ({ ...use, numbers: use.numbers.filter((n) => `${use.href}#question-${n}` !== place.backHref) }))
      .filter((use) => use.numbers.length > 0)
      .slice(0, 3)
  );
  return { ...place, explanation, formulas, similar };
}
