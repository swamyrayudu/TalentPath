import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { LevelBadge, ProgressLine, Reveal, StarRating } from '@/components/tcs-nqt/bits';
import { NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { TopicList } from '@/components/tcs-nqt/topic-list';
import {
  NQT_BASE,
  SECTIONS,
  topicGroups,
  topicKey,
  topicParts,
  type NqtSection,
  type NqtTopic,
  type TopicPart,
} from '@/lib/tcs-nqt';

/** Frame of a topic page and of each part inside a topic: heading, topic list and the way on. */
export function TopicFrame({
  section,
  topic,
  part,
  children,
}: {
  section: NqtSection;
  topic: NqtTopic;
  /** The open part. Left out on the topic's own page. */
  part?: TopicPart;
  children: React.ReactNode;
}) {
  const sectionHref = `${NQT_BASE}/${section.slug}`;
  const topicHref = `${sectionHref}/${topic.slug}`;
  const groups = topicGroups(section).map((g) => ({
    title: g.title,
    topics: g.topics.map((t) => ({
      key: topicKey(section.slug, t.slug),
      href: `${sectionHref}/${t.slug}`,
      title: t.title,
      parts: topicParts(section, t),
    })),
  }));
  const topics = groups.flatMap((g) => g.topics);
  const position = topics.findIndex((t) => t.href === topicHref);
  const { parts } = topics[position];
  const partIndex = part ? parts.findIndex((p) => p.href === part.href) : -1;

  // The next part, then the next topic, then the next section. Coding follows the last section.
  const nextPart = parts[partIndex + 1];
  const nextTopic = topics[position + 1];
  const nextSection = SECTIONS[SECTIONS.indexOf(section) + 1];
  const next = nextPart
    ? { label: part ? 'Next subtopic' : 'Start with', ...nextPart }
    : nextTopic
      ? { label: 'Next topic', ...nextTopic }
      : {
          label: 'Next section',
          title: nextSection?.title ?? 'Coding',
          href: `${NQT_BASE}/${nextSection?.slug ?? 'coding'}`,
        };

  const list = <TopicList groups={groups} current={part?.href ?? topicHref} next={next.href} />;
  const place = part ? `Part ${partIndex + 1} of ${parts.length}` : `Topic ${position + 1} of ${topics.length}`;

  return (
    <NqtShell
      wide
      crumbs={[
        { label: section.title, href: sectionHref },
        { label: topic.title, href: part && topicHref },
        ...(part ? [{ label: part.title }] : []),
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <PageHeading title={part?.title ?? topic.title}>
              {part ? `${topic.title}, part ${partIndex + 1} of ${parts.length}.` : topic.summary}
            </PageHeading>
            <span className="flex items-center gap-3">
              <LevelBadge level={part?.level ?? topic.level} />
              <StarRating stars={part?.stars ?? topic.stars} />
            </span>
          </div>

          <div className="mt-6 lg:hidden">
            <Reveal title={`${place}. ${next.label}: ${next.title}`}>{list}</Reveal>
          </div>

          {children}

          <Link
            href={next.href}
            className="group mt-8 flex items-center justify-between gap-3 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <span>
              <span className="block text-xs text-muted-foreground">{next.label}</span>
              <span className="block text-sm font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <aside className="hidden lg:block" aria-label={`${section.title} topics`}>
          <div className="sticky top-24 rounded-2xl border bg-card p-4">
            <h2 className="mb-3 px-2 text-sm font-semibold tracking-tight">{section.title}</h2>
            <div className="mb-5 px-2">
              <ProgressLine keys={topics.map((t) => t.key)} unit="topics" />
            </div>
            {list}
          </div>
        </aside>
      </div>
    </NqtShell>
  );
}
