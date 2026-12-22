import type { CodingProblem, SheetProblem } from '@/lib/tcs-nqt/types';

/** The four questions of the test, named as in the official sample paper. */
export type InfySlot = 'easy' | 'medium' | 'hard' | 'complex';

/** One place where a candidate or a preparation site says that this was asked. */
export interface InfyReport {
  when: string;
  /** The role and the round. */
  role: string;
  /** What was asked, in our words. */
  what: string;
  source: string;
  url: string;
}

/**
 * A question that runs here. `reported` and `asked` mark a question type, never the original text.
 * `asked` has every report that we found, newest first.
 */
export type InfyQuestion = Omit<CodingProblem, 'slot' | 'difficulty' | 'videoUrl'> & { slot: InfySlot; asked?: InfyReport[] };

/** Problems on other platforms, grouped by topic. */
export interface InfySheetGroup {
  id: string;
  slot: InfySlot;
  title: string;
  tip: string;
  problems: SheetProblem[];
}
