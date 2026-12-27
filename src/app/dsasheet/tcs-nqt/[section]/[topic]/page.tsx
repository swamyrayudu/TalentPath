import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { FormulaTable, PartLinks, VideoCard } from '@/components/tcs-nqt/bits';
import { StudyNotes } from '@/components/tcs-nqt/study-notes';
import { TopicFrame } from '@/components/tcs-nqt/topic-frame';
import { TopicQuiz } from '@/components/tcs-nqt/topic-quiz';
import { WritingPractice } from '@/components/tcs-nqt/writing-practice';
import { NQT_BASE, SECTIONS, getSection, getTopic, topicKey, topicParts } from '@/lib/tcs-nqt';
import { getStudyNote } from '@/lib/tcs-nqt/study-notes';

type Params = { params: Promise<{ section: string; topic: string }> };

export function generateStaticParams() {
  return SECTIONS.flatMap((s) => s.topics.map((t) => ({ section: s.slug, topic: t.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: s, topic: t } = await params;
  const section = getSection(s);
  const topic = section && getTopic(section, t);
  return { title: `${topic?.title ?? 'Topic'}: TCS NQT | TalentPath` };
}

export default async function NqtTopicPage({ params }: Params) {
  const { section: sectionSlug, topic: topicSlug } = await params;
  const section = getSection(sectionSlug);
  const topic = section && getTopic(section, topicSlug);
  if (!section || !topic) notFound();

  const progressKey = topicKey(section.slug, topic.slug);
  const note = getStudyNote(topic.slug);
  const isQuant = section.slug === 'numerical' || section.slug === 'advanced';

  return (
    <TopicFrame section={section} topic={topic}>
      {topic.video && (
        <div className="mt-6">
          <VideoCard video={topic.video} />
        </div>
      )}

      {topic.subtopics && (
        <section className="mt-8">
          <h2 className="text-base font-semibold tracking-tight">Subtopics</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Learn these one at a time. Each has its own {isQuant ? 'formulas' : 'rules'}, a solved example and questions.
          </p>
          <div className="mt-3 rounded-2xl border bg-card p-3">
            <PartLinks parts={topicParts(section, topic)} />
          </div>
        </section>
      )}

      {note && (
        <section className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold tracking-tight">
              {topic.subtopics ? 'Notes: the topic in short' : 'Notes'}
            </h2>
            {topic.subtopics && (
              <Link
                href={`${NQT_BASE}/notes/${topic.slug}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                All notes of this topic on one page
              </Link>
            )}
          </div>
          <StudyNotes note={note} overview={!!topic.subtopics} />
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-base font-semibold tracking-tight">
          {topic.subtopics && isQuant ? 'Most used formulas' : isQuant ? 'Formulas and methods' : 'Rules to remember'}
        </h2>
        <FormulaTable formulas={topic.formulas} />
      </section>

      <section className="mt-8">
        <h2 className="text-base font-semibold tracking-tight">Exam tips</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          {topic.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      {!topic.subtopics && (
        <div className="mt-10">
          {topic.writing ? (
            <WritingPractice tasks={topic.writing} progressKey={progressKey} />
          ) : (
            <TopicQuiz
              questions={topic.questions}
              progressKey={progressKey}
              page={{ title: topic.title, href: `${NQT_BASE}/${section.slug}/${topic.slug}` }}
            />
          )}
        </div>
      )}
    </TopicFrame>
  );
}
