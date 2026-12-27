import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Code2, ExternalLink, Lock, PencilLine, Timer } from 'lucide-react';

import { ProgressLine, Reveal } from '@/components/tcs-nqt/bits';
import { NextStep, type Step } from '@/components/tcs-nqt/next-step';
import { PracticeLinks } from '@/components/tcs-nqt/practice-links';
import { DevelopedBy, NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { CODING_SHEET, NQT_BASE, PAPERS, SECTIONS, sheetKey, topicKey, type Priority } from '@/lib/tcs-nqt';
import {
  CHECKED_ON,
  ELIGIBILITY,
  PARTS,
  PATTERN,
  PLAN,
  RESOURCES,
  RULES,
  SOURCES,
  TOTAL_MINUTES,
  TRACKS,
  TWO_TESTS,
  type Resource,
} from '@/lib/tcs-nqt/exam';

export const metadata: Metadata = {
  title: 'TCS NQT preparation | TalentPath',
  description: 'TCS NQT exam pattern, formulas, topic-wise questions, coding practice and timed papers.',
};

const KINDS: { kind: Resource['kind']; title: string }[] = [
  { kind: 'official', title: 'Official' },
  { kind: 'video', title: 'YouTube' },
  { kind: 'practice', title: 'More practice' },
];

const RULE_ICONS = [PencilLine, Lock, Timer, Code2];

/** The two parts keep the same colours in the time bar and in the list. */
const PART_TONE = { 1: 'bg-primary text-primary-foreground', 2: 'bg-foreground text-background' } as const;

const h2 = 'text-xl font-semibold tracking-tight';
const intro = 'mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground';

/** Must-do topics first, then easier programs, then the rest. */
function learningOrder(): Step[] {
  const topics = (priority: Priority): Step[] =>
    SECTIONS.flatMap((s) =>
      s.topics
        .filter((t) => t.priority === priority)
        .map((t) => ({
          key: topicKey(s.slug, t.slug),
          href: `${NQT_BASE}/${s.slug}/${t.slug}`,
          title: t.title,
          section: s.title,
        }))
    );
  const programs = (slot: 'q1' | 'q2'): Step[] =>
    CODING_SHEET.filter((g) => g.slot === slot).flatMap((g) =>
      g.problems.map((p) => ({
        key: sheetKey(p.id),
        href: `${NQT_BASE}/coding#${g.id}`,
        title: p.title,
        section: 'Coding',
      }))
    );
  return [...topics('must'), ...programs('q1'), ...topics('high'), ...programs('q2'), ...topics('good')];
}

function progressFor(slug: string) {
  const section = SECTIONS.find((s) => s.slug === slug);
  return section
    ? { keys: section.topics.map((t) => topicKey(section.slug, t.slug)), unit: 'topics' }
    : { keys: CODING_SHEET.flatMap((g) => g.problems.map((p) => sheetKey(p.id))), unit: 'problems' };
}

const partMinutes = (part: number) => PATTERN.filter((r) => r.part === part).reduce((n, r) => n + r.minutes, 0);

export default function TcsNqtPage() {
  return (
    <NqtShell>
      <PageHeading title="TCS NQT preparation">
        TCS NQT is one computer test that TCS uses to hire freshers. Your score decides which job you are called to
        interview for.
      </PageHeading>
      <DevelopedBy />

      <NextStep steps={learningOrder()} papersHref={`${NQT_BASE}/papers`} />

      {/* ── The exam ────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>The exam: 5 sections, {TOTAL_MINUTES} minutes</h2>
        <p className={intro}>You take all five in one sitting, in this order. Click a section to learn it.</p>

        {/* Widths follow the minutes, so the long coding section stands out. */}
        <div className="mt-5 flex gap-1" aria-hidden>
          {PARTS.map(({ part, name }) => (
            <div key={part} className="min-w-0" style={{ flex: `${partMinutes(part)} 1 0%` }}>
              <p className="mb-2 truncate text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{name}</span> · {partMinutes(part)} min
              </p>
              <div className="flex gap-1">
                {PATTERN.map((row, i) =>
                  row.part === part ? (
                    <div
                      key={row.slug}
                      style={{ flex: `${row.minutes} 1 0%` }}
                      className={`flex h-14 min-w-0 flex-col items-center justify-center rounded-lg ${PART_TONE[part]}`}
                    >
                      <span className="text-sm font-semibold sm:hidden">{i + 1}</span>
                      <span className="hidden text-sm font-semibold sm:block">{row.short}</span>
                      <span className="text-xs tabular-nums">
                        {row.minutes}
                        <span className="hidden sm:inline"> min</span>
                      </span>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          ))}
        </div>

        {PARTS.map(({ part, name, about }) => (
          <div key={part} className="mt-8">
            <h3 className="text-base font-semibold tracking-tight">
              Part {part}: {name}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">{about}</p>
            <div className="mt-3 divide-y overflow-hidden rounded-2xl border bg-card">
              {PATTERN.map((row, i) =>
                row.part === part ? (
                  <Link
                    key={row.slug}
                    href={`${NQT_BASE}/${row.slug}`}
                    className="group flex items-start gap-4 p-5 transition-colors hover:bg-muted/50 sm:items-center"
                  >
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold ${PART_TONE[part]}`}
                    >
                      {i + 1}
                    </span>
                    <span className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[1fr_9.5rem_8rem] sm:items-center sm:gap-6">
                      <span>
                        <span className="block text-base font-medium">{row.section}</span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{row.plain}</span>
                      </span>
                      <span className="flex gap-3 text-sm tabular-nums sm:block">
                        <span className="block font-medium">{row.count}</span>
                        <span className="block text-muted-foreground">{row.minutes} minutes</span>
                      </span>
                      <ProgressLine {...progressFor(row.slug)} />
                    </span>
                    <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:block" />
                  </Link>
                ) : null
              )}
            </div>
          </div>
        ))}

        <Link
          href={`${NQT_BASE}/papers`}
          className="group mt-8 flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
        >
          <span>
            <span className="block text-base font-semibold tracking-tight">Finished learning? Take a full paper</span>
            <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
              {PAPERS.length} papers with the same sections and clocks as the test, 25-minute section tests, and
              previous-year programs you can run here.
            </span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        </Link>
        <PracticeLinks className="mt-3" />
      </section>

      {/* ── Rules ───────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>4 rules to remember</h2>
        <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {RULES.map((rule, i) => {
            const Icon = RULE_ICONS[i];
            return (
              <li key={rule.label} className="flex gap-3">
                <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
                <span>
                  <span className="block text-sm font-medium">{rule.label}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{rule.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Jobs ────────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>Which job can you get?</h2>
        <p className={intro}>It is the same test for all three. A higher score gets you a better-paid job.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {TRACKS.map((track) => (
            <div key={track.name} className="rounded-2xl border bg-card p-5">
              <h3 className="text-base font-semibold tracking-tight">{track.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                About <span className="text-xl font-semibold tabular-nums text-foreground">{track.pay}</span> a year
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                {track.needs.map((need) => (
                  <li key={need} className="flex gap-2">
                    <Check className="mt-1 size-3.5 shrink-0 text-muted-foreground" strokeWidth={2.5} />
                    {need}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Starting pay for graduates, as reported by PapersAdda. TCS does not publish a pass mark.
        </p>
      </section>

      {/* ── Plan ────────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>Your 4-week plan</h2>
        <p className={intro}>Two to three hours a day. Open a week to see what to do.</p>
        <div className="mt-4 space-y-3">
          {PLAN.map((week) => (
            <Reveal key={week.when} title={`${week.when}: ${week.focus}`}>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {week.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Everything else ─────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>Common questions</h2>
        <div className="mt-4 space-y-3">
          <Reveal title="Can I apply?">
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
              {ELIGIBILITY.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              From the March 2026 drive for the 2024 to 2026 batches. Later drives may differ.
            </p>
          </Reveal>
          <Reveal title="Where do I apply, and where is the test held?">
            <div className="space-y-3 text-sm leading-relaxed">
              <p>{TWO_TESTS.hiring} You take it in person at a TCS iON centre.</p>
              <p>{TWO_TESTS.ion}</p>
            </div>
          </Reveal>
          <Reveal title="Which videos and websites should I use?">
            <div className="space-y-6">
              {KINDS.map(({ kind, title }) => (
                <div key={kind}>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <ul className="mt-2 divide-y">
                    {RESOURCES.filter((r) => r.kind === kind).map((r) => (
                      <li key={r.url}>
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link flex items-start gap-3 py-3"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium underline-offset-4 group-hover/link:underline">
                              {r.title}
                            </span>
                            <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                              {r.by}. {r.note}
                            </span>
                          </span>
                          <ExternalLink className="mt-1 size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal title="Where does this information come from?">
            <p className="text-sm leading-relaxed">
              TCS publishes few details, so parts of this page come from preparation sites: the Advanced part, the rules
              and the pay. Some of them say the coding section has 2 to 3 programs. TCS can change the test for any
              drive, so always read the official notice. Checked on {CHECKED_ON}.
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </NqtShell>
  );
}
