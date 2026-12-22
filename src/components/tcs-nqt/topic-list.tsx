'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

import { DoneTick } from '@/components/tcs-nqt/bits';

interface Item {
  key: string;
  href: string;
  title: string;
}

export interface TopicGroup {
  title: string;
  topics: (Item & { parts: Item[] })[];
}

/**
 * Every topic of the section in learning order. The open topic shows its
 * subtopics; the arrow opens any other. `current` and `next` are page links.
 */
export function TopicList({ groups, current, next }: { groups: TopicGroup[]; current: string; next: string }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  // The list scrolls on its own, so bring the open page into its view.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector('[aria-current="page"]');
    if (!list || !item) return;
    const offset = item.getBoundingClientRect().top - list.getBoundingClientRect().top;
    list.scrollTop += offset - list.clientHeight / 3;
  }, [current]);

  const link = (item: Item) => {
    const isCurrent = item.href === current;
    return (
      <Link
        href={item.href}
        aria-current={isCurrent ? 'page' : undefined}
        className={`flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors ${
          isCurrent ? 'bg-primary/15 font-semibold' : 'hover:bg-muted'
        }`}
      >
        <DoneTick progressKey={item.key} />
        <span className="min-w-0 flex-1 leading-snug">{item.title}</span>
        {item.href === next && (
          <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
            Next
          </span>
        )}
      </Link>
    );
  };

  return (
    <div ref={listRef} className="space-y-5 lg:max-h-[calc(100vh-23rem)] lg:overflow-y-auto">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="px-2 text-xs font-medium text-muted-foreground">{group.title}</h3>
          <ul className="mt-1.5 space-y-0.5">
            {group.topics.map((topic) => {
              const holdsCurrent = current === topic.href || topic.parts.some((p) => p.href === current);
              const isOpen = toggled[topic.href] ?? holdsCurrent;
              return (
                <li key={topic.href}>
                  <div className="flex items-center gap-0.5">
                    {link(topic)}
                    {topic.parts.length > 0 && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`Subtopics of ${topic.title}`}
                        onClick={() => setToggled((t) => ({ ...t, [topic.href]: !isOpen }))}
                        className="shrink-0 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <ChevronDown className={`size-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  {isOpen && topic.parts.length > 0 && (
                    <ul className="mb-2 ml-4 mt-0.5 space-y-0.5 border-l pl-2">
                      {topic.parts.map((part) => (
                        <li key={part.href} className="flex">
                          {link(part)}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
