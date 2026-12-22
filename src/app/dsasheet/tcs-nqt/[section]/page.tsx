import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PartLinks, PriorityBadge, ProgressLine, RowLink } from '@/components/tcs-nqt/bits';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { NQT_BASE, SECTIONS, getSection, topicGroups, topicKey, topicParts } from '@/lib/tcs-nqt';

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

      {topicGroups(section).map(({ title, topics }) => (
        <section key={title} className="mt-8">
          <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
          <div className="mt-3 space-y-2">
            {topics.map((topic) => (
              <div key={topic.slug}>
                <RowLink
                  href={`${NQT_BASE}/${section.slug}/${topic.slug}`}
                  progressKey={topicKey(section.slug, topic.slug)}
                  title={topic.title}
                  detail={topic.summary}
                  trailing={<PriorityBadge priority={topic.priority} />}
                />
                {topic.subtopics && (
                  <div className="mb-5 ml-6 mt-1 border-l pl-3">
                    <PartLinks parts={topicParts(section, topic)} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </NqtShell>
  );
}
