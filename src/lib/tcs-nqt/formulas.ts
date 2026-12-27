import bankNotes from './bank/notes.json';
import { FORMULA_NOTES } from './formula-notes';
import { NQT_BASE, SECTIONS, topicParts } from './index';
import type { FormulaNote, NqtFormula, NqtQuestion, NqtSection, NqtSubtopic, NqtTopic } from './types';

export interface FormulaPage {
  /** Path below the formula folder, e.g. `averages/basics/sum`. */
  path: string;
  formula: NqtFormula;
  note: FormulaNote;
  section: NqtSection;
  topic: NqtTopic;
  subtopic?: NqtSubtopic;
  /** Every formula taught on the same page, this one included. */
  siblings: NqtFormula[];
  /** The page that teaches it. */
  home: { title: string; href: string };
}

const NOTES: Record<string, FormulaNote> = { ...FORMULA_NOTES, ...bankNotes };
const PREFIX = `${NQT_BASE}/formula/`;

function pages(section: NqtSection, topic: NqtTopic, subtopic?: NqtSubtopic): FormulaPage[] {
  const { formulas } = subtopic ?? topic;
  const href = `${NQT_BASE}/${section.slug}/${topic.slug}${subtopic ? `/${subtopic.slug}` : ''}`;
  return formulas.map((formula) => {
    const path = formula.href.slice(PREFIX.length);
    const note = NOTES[path];
    if (!note) throw new Error(`No explanation in formula-notes.ts or bank/notes.json for: ${path}`);
    const home = { title: (subtopic ?? topic).title, href };
    return { path, formula, note, section, topic, subtopic, siblings: formulas, home };
  });
}

/** One page per formula. A numerical topic's own list only repeats those of its subtopics. */
export const FORMULA_PAGES: FormulaPage[] = SECTIONS.flatMap((section) =>
  section.topics.flatMap((topic) =>
    topic.subtopics ? topic.subtopics.flatMap((s) => pages(section, topic, s)) : pages(section, topic)
  )
);

/** The practice pages with questions that use a formula, and the numbers of those questions. */
export function formulaUses(href: string) {
  const using = (questions: NqtQuestion[]) =>
    questions.flatMap((q, i) => (q.formulas?.some((f) => f.href === href) ? [i + 1] : []));

  return SECTIONS.flatMap((section) =>
    section.topics.flatMap((topic) => {
      const parts = topicParts(section, topic);
      return parts.length > 0
        ? parts.map((part, i) => ({
            title: topic.subtopics?.[i] ? part.title : `${topic.title}: ${part.title}`,
            href: part.href,
            numbers: using((topic.subtopics?.[i] ?? topic).questions),
          }))
        : [
            {
              title: topic.title,
              href: `${NQT_BASE}/${section.slug}/${topic.slug}`,
              numbers: using(topic.questions),
            },
          ];
    })
  ).filter((use) => use.numbers.length > 0);
}
