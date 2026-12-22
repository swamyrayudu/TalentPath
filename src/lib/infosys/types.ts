import type { CodingProblem, SheetProblem } from '@/lib/tcs-nqt/types';

/** The four questions of the test, named as in the official sample paper. */
export type InfySlot = 'easy' | 'medium' | 'hard' | 'complex';

/** A question that runs here. `reported` marks a question type, never the original text. */
export type InfyQuestion = Omit<CodingProblem, 'slot' | 'difficulty' | 'videoUrl'> & { slot: InfySlot };

/** Problems on other platforms, grouped by topic. */
export interface InfySheetGroup {
  id: string;
  slot: InfySlot;
  title: string;
  tip: string;
  problems: SheetProblem[];
}
