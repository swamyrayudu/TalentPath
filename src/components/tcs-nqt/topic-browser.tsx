'use client';

import React, { useEffect, useState } from 'react';

import { LevelBadge, PartLinks, RowLink, StarRating } from '@/components/tcs-nqt/bits';
import type { Level, Stars } from '@/lib/tcs-nqt/types';

export interface BrowserTopic {
  key: string;
  href: string;
  title: string;
  detail: string;
  /** Section title. */
  section: string;
  stars: Stars;
  level: Level;
  parts: { key: string; href: string; title: string; stars?: Stars; level?: Level }[];
}

type Sort = 'important' | 'easy';
const SORTS: { value: Sort; label: string }[] = [
  { value: 'important', label: 'Most important first' },
  { value: 'easy', label: 'Easiest first' },
];
const SAVED = 'talentpath:nqt-sort';

const ORDER: Record<Level, number> = { easy: 0, medium: 1, hard: 2 };
type Rated = { stars?: Stars; level?: Level };
const byStars = (a: Rated, b: Rated) => (b.stars ?? 0) - (a.stars ?? 0);
const byLevel = (a: Rated, b: Rated) => (a.level ? ORDER[a.level] : 3) - (b.level ? ORDER[b.level] : 3);

const GROUPS: Record<Sort, { title: string; has: (t: BrowserTopic) => boolean }[]> = {
  important: [
    { title: '5 stars: start here', has: (t) => t.stars === 5 },
    { title: '4 stars: then these', has: (t) => t.stars === 4 },
    { title: '3 stars and below: if you have time', has: (t) => t.stars <= 3 },
  ],
  easy: [
    { title: 'Easy', has: (t) => t.level === 'easy' },
    { title: 'Medium', has: (t) => t.level === 'medium' },
    { title: 'Hard', has: (t) => t.level === 'hard' },
  ],
};

function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full overflow-x-auto rounded-full border bg-card p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors ${
            value === o.value ? 'bg-muted font-medium' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Topics with their subtopics, sorted by importance or by how easy they are. */
export function TopicBrowser({ topics, bySection = false }: { topics: BrowserTopic[]; bySection?: boolean }) {
  const [sort, setSort] = useState<Sort>('important');
  const [section, setSection] = useState('all');

  // The choice stays when the learner opens another section.
  useEffect(() => {
    try {
      if (localStorage.getItem(SAVED) === 'easy') setSort('easy');
    } catch {
      // Storage blocked: keep the default.
    }
  }, []);
  const choose = (value: Sort) => {
    setSort(value);
    try {
      localStorage.setItem(SAVED, value);
    } catch {
      // The choice still holds on this page.
    }
  };

  const compare = (a: Rated, b: Rated) =>
    sort === 'important' ? byStars(a, b) || byLevel(a, b) : byLevel(a, b) || byStars(a, b);
  const shown = topics.filter((t) => section === 'all' || t.section === section);
  const sections = [...new Set(topics.map((t) => t.section))];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Choice label="Sort topics" options={SORTS} value={sort} onChange={choose} />
        {bySection && (
          <Choice
            label="Show a section"
            options={[{ value: 'all', label: 'All sections' }, ...sections.map((s) => ({ value: s, label: s }))]}
            value={section}
            onChange={setSection}
          />
        )}
      </div>
      <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted-foreground">
        More stars means it comes up more often. TCS does not publish this, so the stars are our estimate from
        preparation sites and candidate reports.
      </p>

      {GROUPS[sort].map(({ title, has }) => {
        const group = shown.filter(has).sort(compare);
        if (group.length === 0) return null;
        return (
          <section key={title} className="mt-8">
            <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
            <div className="mt-3 space-y-2">
              {group.map((topic) => (
                <div key={topic.href}>
                  <RowLink
                    href={topic.href}
                    progressKey={topic.key}
                    title={topic.title}
                    detail={bySection ? `${topic.section}. ${topic.detail}` : topic.detail}
                    trailing={
                      <span className="flex shrink-0 flex-col items-end gap-1.5 sm:flex-row sm:items-center sm:gap-3">
                        <LevelBadge level={topic.level} />
                        <StarRating stars={topic.stars} />
                      </span>
                    }
                  />
                  {topic.parts.length > 0 && (
                    <div className="mb-5 ml-6 mt-1 border-l pl-3">
                      <PartLinks parts={[...topic.parts].sort(compare)} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
