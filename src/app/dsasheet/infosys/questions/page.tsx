import React from 'react';
import type { Metadata } from 'next';

import { QuestionList } from '@/components/infosys/question-list';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { INFY, QUESTIONS, SLOTS } from '@/lib/infosys';

export const metadata: Metadata = { title: 'Infosys SP and DSE questions | TalentPath' };

export default function InfosysQuestionsPage() {
  return (
    <NqtShell exam={INFY} crumbs={[{ label: 'Questions' }]}>
      <PageHeading title={`${QUESTIONS.length} exam-style questions`}>
        The test has 4 questions. Practise 25 of each kind. You write and run the code right here.
      </PageHeading>

      <QuestionList
        slots={SLOTS.map(({ slot, title, about }) => ({ slot, title, about }))}
        questions={QUESTIONS.map((q) => ({ slug: q.slug, slot: q.slot, title: q.title, when: q.reported?.when }))}
      />

      <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground">
        “Asked” means candidates or preparation sites reported this type of question, or it is in the Infosys sample
        paper. Infosys does not publish its real papers, so the stories, numbers and tests are ours. Your progress is
        saved in this browser.
      </p>
    </NqtShell>
  );
}
