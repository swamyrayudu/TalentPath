import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { FormulaTable, FormulasUsed } from '@/components/tcs-nqt/bits';
import { TopicFrame } from '@/components/tcs-nqt/topic-frame';
import { TopicQuiz } from '@/components/tcs-nqt/topic-quiz';
import { MIXED, SECTIONS, getSection, getTopic, topicParts } from '@/lib/tcs-nqt';

type PartParams = { section: string; topic: string; part: string };
type Params = { params: Promise<PartParams> };

export function generateStaticParams() {
  return SECTIONS.flatMap((s) =>
    s.topics.flatMap((t) =>
      t.subtopics
        ? [...t.subtopics, MIXED].map((p) => ({ section: s.slug, topic: t.slug, part: p.slug }))
        : []
    )
  );
}

function find({ section: sectionSlug, topic: topicSlug, part: partSlug }: PartParams) {
  const section = getSection(sectionSlug);
  const topic = section && getTopic(section, topicSlug);
  const part = topic && topicParts(section, topic).find((p) => p.href.endsWith(`/${partSlug}`));
  if (!section || !topic || !part) return undefined;
  return { section, topic, part, subtopic: topic.subtopics?.find((s) => s.slug === partSlug) };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = find(await params);
  return { title: `${found ? `${found.part.title}, ${found.topic.title}` : 'Topic'}: TCS NQT | TalentPath` };
}

export default async function NqtPartPage({ params }: Params) {
  const found = find(await params);
  if (!found) notFound();
  const { section, topic, part, subtopic } = found;

  return (
    <TopicFrame section={section} topic={topic} part={part}>
      {subtopic && (
        <>
          <section className="mt-8">
            <h2 className="text-base font-semibold tracking-tight">Formulas and methods</h2>
            <FormulaTable formulas={subtopic.formulas} />
          </section>

          <section className="mt-8">
            <h2 className="text-base font-semibold tracking-tight">Solved example</h2>
            <div className="mt-3 rounded-2xl border bg-card p-5 text-sm leading-relaxed">
              <p className="font-medium">{subtopic.example.question}</p>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-muted-foreground">
                {subtopic.example.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="mt-3">
                Answer: <span className="font-semibold">{subtopic.example.answer}</span>
              </p>
              <FormulasUsed formulas={subtopic.example.formulas} />
            </div>
          </section>
        </>
      )}

      <div className="mt-10">
        <TopicQuiz key={part.key} questions={(subtopic ?? topic).questions} progressKey={part.key} />
      </div>
    </TopicFrame>
  );
}
