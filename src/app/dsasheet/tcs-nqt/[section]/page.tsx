import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProgressLine } from '@/components/tcs-nqt/bits';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { TopicBrowser } from '@/components/tcs-nqt/topic-browser';
import { SECTIONS, browserTopics, getSection, topicKey } from '@/lib/tcs-nqt';

type Params = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const section = getSection((await params).section);
  return { title: `TCS NQT ${section?.title ?? ''} | TalentPath` };
}

export default async function NqtSectionPage({ params }: Params) {
  const section = getSection((await params).section);
  if (!section) notFound();

  return (
    <NqtShell crumbs={[{ label: section.title }]}>
      <PageHeading title={section.title}>
        {section.part} section: {section.slug === 'advanced' ? 'about ' : ''}
        {section.questionCount} questions in {section.minutes} minutes. {section.description}
      </PageHeading>

      <div className="mt-6 max-w-md">
        <ProgressLine keys={section.topics.map((t) => topicKey(section.slug, t.slug))} unit="topics" />
      </div>

      <div className="mt-8">
        <TopicBrowser topics={browserTopics(section)} />
      </div>
    </NqtShell>
  );
}
