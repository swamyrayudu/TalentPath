import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

import { FormulaTable, LevelBadge, StarRating } from '@/components/tcs-nqt/bits';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { StudyNotes } from '@/components/tcs-nqt/study-notes';
import { NQT_BASE, SECTIONS, topicGroups } from '@/lib/tcs-nqt';
import { getStudyNote } from '@/lib/tcs-nqt/study-notes';

type Params = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return SECTIONS.flatMap((s) => s.topics.map((t) => ({ topic: t.slug })));
}

function find(slug: string) {
  const section = SECTIONS.find((s) => s.topics.some((t) => t.slug === slug));
  const topic = section?.topics.find((t) => t.slug === slug);
  return section && topic ? { section, topic } : undefined;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: `${find((await params).topic)?.topic.title ?? 'Topic'} notes: TCS NQT | TalentPath` };
}

/** All notes of a topic on one page, for revision. */
export default async function NqtTopicNotesPage({ params }: Params) {
  const found = find((await params).topic);
  if (!found) notFound();
  const { section, topic } = found;

  const topicHref = `${NQT_BASE}/${section.slug}/${topic.slug}`;
  const overview = getStudyNote(topic.slug);
  const subtopics = topic.subtopics ?? [];
  const order = topicGroups(section).flatMap((g) => g.topics);
  const next = order[order.indexOf(topic) + 1];

  return (
    <NqtShell crumbs={[{ label: 'Notes', href: `${NQT_BASE}/notes` }, { label: topic.title }]}>
      <article className="max-w-3xl">
        <PageHeading title={`${topic.title}: notes`}>{topic.summary}</PageHeading>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <StarRating stars={topic.stars} />
          <LevelBadge level={topic.level} />
          <Link href={topicHref} className="font-medium text-primary hover:underline">
            Practise this topic
          </Link>
        </div>

        {subtopics.length > 0 && (
          <nav aria-label="On this page" className="mt-6 rounded-2xl border bg-card p-3">
            <ul className="grid gap-x-6 sm:grid-cols-2">
              {[...subtopics]
                .sort((a, b) => b.stars - a.stars)
                .map((s) => (
                  <li key={s.slug}>
                    <a
                      href={`#${s.slug}`}
                      className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      {s.title}
                      <StarRating stars={s.stars} small />
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
        )}

        {overview && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold tracking-tight">{subtopics.length > 0 ? 'The topic in short' : 'Notes'}</h2>
            <StudyNotes note={overview} overview={subtopics.length > 0} />
          </section>
        )}
        {subtopics.length === 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold tracking-tight">Rules to remember</h2>
            <FormulaTable formulas={topic.formulas} />
          </section>
        )}

        {subtopics.map((sub) => {
          const note = getStudyNote(`${topic.slug}/${sub.slug}`);
          return (
            <section key={sub.slug} id={sub.slug} className="mt-12 scroll-mt-24 border-t pt-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h2 className="text-lg font-semibold tracking-tight">{sub.title}</h2>
                <StarRating stars={sub.stars} />
                <LevelBadge level={sub.level} />
              </div>
              {note && <StudyNotes note={note} />}
              <h3 className="mt-6 text-sm font-semibold tracking-tight">
                {section.slug === 'numerical' || section.slug === 'advanced' ? 'Formulas' : 'Rules'}
              </h3>
              <FormulaTable formulas={sub.formulas} />
              <Link
                href={`${topicHref}/${sub.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Solved example and 10 questions
                <ArrowRight className="size-3.5" />
              </Link>
            </section>
          );
        })}

        {next && (
          <Link
            href={`${NQT_BASE}/notes/${next.slug}`}
            className="group mt-12 flex items-center justify-between gap-3 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <span>
              <span className="block text-xs text-muted-foreground">Next notes</span>
              <span className="block text-sm font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </article>
    </NqtShell>
  );
}
