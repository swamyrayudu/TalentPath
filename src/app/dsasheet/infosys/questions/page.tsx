import React from 'react';
import type { Metadata } from 'next';

import { QuestionList } from '@/components/infosys/question-list';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { INFY, QUESTIONS, SLOTS } from '@/lib/infosys';
import type { InfyQuestion } from '@/lib/infosys/types';

export const metadata: Metadata = { title: 'Infosys SP and DSE questions | TalentPath' };

/** "Asked: May 2026", or with the number of reports where we counted them. */
function askedLine({ asked, reported }: InfyQuestion) {
  if (!asked) return reported && `Asked: ${reported.when}`;
  return asked.length > 1 ? `Reported ${asked.length} times, last: ${asked[0].when}` : `Reported once: ${asked[0].when}`;
}

export default function InfosysQuestionsPage() {
  return (
    <NqtShell exam={INFY} crumbs={[{ label: 'Questions' }]}>
      <PageHeading title={`${QUESTIONS.length} exam-style questions`}>
        The test has 4 questions. Pick one of them and practise its kind. You write and run the code right here.
      </PageHeading>

      <QuestionList
        slots={SLOTS.map(({ slot, title, about }) => ({ slot, title, about }))}
        questions={QUESTIONS.map((q) => ({ slug: q.slug, slot: q.slot, title: q.title, asked: askedLine(q) }))}
      />

      <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground">
        “Asked” means candidates or preparation sites reported this type of question, or it is in the Infosys sample
        paper. “Reported” gives the number of reports that we found, so the real number can be higher. Open a question to
        see each date, role and source. Infosys does not publish its real papers, so the stories, numbers and tests are ours. Your progress is
        saved in this browser.
      </p>
    </NqtShell>
  );
}
