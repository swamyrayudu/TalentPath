import 'server-only';

import data from './bank/study-notes.json';
import type { NqtTable } from './types';

/** Notes of a topic or subtopic, written for a first reading and for revision. */
export interface StudyNote {
  /** The whole idea in the simplest words. */
  line: string;
  points: string[];
  steps: string[];
  /** Kinds of question: name, then how it looks and how to start. */
  types: [string, string][];
  /** Worth learning by heart. */
  table?: NqtTable;
  remember: string[];
  traps: string[];
  /** Time to aim for, per question. */
  seconds: number;
}

/** By `topic` or `topic/subtopic`. */
export const getStudyNote = (key: string) => (data as unknown as Record<string, StudyNote>)[key];
