import { EASY } from './questions/easy';
import { MEDIUM } from './questions/medium';
import { HARD } from './questions/hard';
import { COMPLEX } from './questions/complex';
import type { InfyQuestion } from './types';

export { INFY_SHEET } from './practice-sheet';
export { INFY, INFY_BASE, SLOTS, codeKey, sheetKey } from './exam';
export { RATINGS } from './ratings';
export type { InfyQuestion, InfySheetGroup, InfySlot } from './types';

/** All questions that run here, from the easiest slot to the hardest. */
export const QUESTIONS: InfyQuestion[] = [...EASY, ...MEDIUM, ...HARD, ...COMPLEX];

export const getQuestion = (slug: string) => QUESTIONS.find((q) => q.slug === slug);

/** Test n takes one question from each slot, so no question appears in two tests. */
export const TESTS = [2, 6, 11, 15, 20].map((at, i) => ({
  slug: String(i + 1),
  title: `Timed test ${i + 1}`,
  questions: [EASY, MEDIUM, HARD, COMPLEX].map((list) => list[at]),
}));
