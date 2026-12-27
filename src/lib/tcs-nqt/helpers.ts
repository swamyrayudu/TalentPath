import type { NqtChart, NqtTable, NqtVideo, RawQuestion } from './types';

export function mc(
  question: string,
  options: string[],
  answer: number,
  why: string,
  extra?: { passage?: string; table?: NqtTable; chart?: NqtChart; level?: 'exam' }
): RawQuestion {
  return { question, options, answer, why, ...extra };
}

export const careerRide = (id: string, title: string): NqtVideo => ({
  id,
  title,
  channel: 'CareerRide',
});
