import React from 'react';
import type { Metadata } from 'next';

import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { TopicBrowser } from '@/components/tcs-nqt/topic-browser';
import { SECTIONS, browserTopics } from '@/lib/tcs-nqt';

export const metadata: Metadata = {
  title: 'TCS NQT notes: every topic in simple English | TalentPath',
  description: 'Short notes for every TCS NQT aptitude topic, sorted by importance or by how easy they are.',
};

export default function NqtNotesPage() {
  return (
    <NqtShell crumbs={[{ label: 'Notes' }]}>
      <PageHeading title="Notes for every topic">
        Short notes in simple English. Read them before you practise, and again in the last days before the exam.
      </PageHeading>
      <div className="mt-6">
        <TopicBrowser topics={SECTIONS.flatMap((s) => browserTopics(s, true))} bySection />
      </div>
    </NqtShell>
  );
}
