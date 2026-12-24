import type { SectionSlug } from './types';

/** Keys into the shared browser progress store (see use-sheet-progress). */
export const topicKey = (section: SectionSlug, topic: string) => `tcs-nqt:topic:${section}/${topic}`;
/** A program that runs here, in the papers section. */
export const codingKey = (slug: string) => `tcs-nqt:code:${slug}`;
/** A problem on another platform, from the Coding sheet. */
export const sheetKey = (id: string) => `tcs-nqt:sheet:${id}`;
/** A timed paper, done once it is finished. */
export const paperKey = (slug: string) => `tcs-nqt:paper:${slug}`;
