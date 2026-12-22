import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Code2, ExternalLink, PencilLine, Timer } from 'lucide-react';

import { ProgressLine, Reveal } from '@/components/tcs-nqt/bits';
import { NextStep } from '@/components/tcs-nqt/next-step';
import { DevelopedBy, NqtShell, PageHeading } from '@/components/tcs-nqt/shell';
import { INFY, INFY_BASE, INFY_SHEET, QUESTIONS, SLOTS, TESTS, codeKey } from '@/lib/infosys';
import {
  CHECKED_ON,
  ELIGIBILITY,
  INTERVIEW,
  LEVELS,
  PLAN,
  RULES,
  SAMPLE_PAPER,
  SOURCES,
  TEST_MINUTES,
  VIDEOS,
} from '@/lib/infosys/exam';

export const metadata: Metadata = {
  title: 'Infosys SP and DSE preparation | TalentPath',
  description: 'Infosys Specialist Programmer and DSE exam pattern, 100 questions to run here, a practice sheet and timed tests.',
};

const RULE_ICONS = [Timer, PencilLine, BookOpen, Code2];
const h2 = 'text-xl font-semibold tracking-tight';
const intro = 'mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground';
const list = 'list-disc space-y-1.5 pl-5 text-sm leading-relaxed';

function MoreLink({ href, title, children }: { href: string; title: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
    >
      <span>
        <span className="block text-base font-semibold tracking-tight">{title}</span>
        <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{children}</span>
      </span>
      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function InfosysPage() {
  const sheetCount = INFY_SHEET.reduce((n, g) => n + g.problems.length, 0);
  const steps = QUESTIONS.map((q) => ({
    key: codeKey(q.slug),
    href: `${INFY_BASE}/questions/${q.slug}`,
    title: q.title,
    section: SLOTS.find((s) => s.slot === q.slot)!.title,
  }));

  return (
    <NqtShell exam={INFY}>
      <PageHeading title="Infosys SP and DSE preparation">
        Infosys uses one coding test to hire Digital Specialist Engineers (DSE) and Specialist Programmers (SP). There is
        no aptitude or English part in it.
      </PageHeading>
      <DevelopedBy />

      <NextStep steps={steps} papersHref={`${INFY_BASE}/tests`} startLabel="Start solving" newTab />

      {/* ── The exam ────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>The exam: 4 questions, {TEST_MINUTES / 60} hours</h2>
        <p className={intro}>Each question is harder than the one before. Click one to practise 25 of its kind here.</p>
        <div className="mt-4 divide-y overflow-hidden rounded-2xl border bg-card">
          {SLOTS.map((s, i) => (
            <Link
              key={s.slot}
              href={`${INFY_BASE}/questions#${s.slot}`}
              className="group flex items-start gap-4 p-5 transition-colors hover:bg-muted/50 sm:items-center"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <span className="grid min-w-0 flex-1 gap-3 sm:grid-cols-[1fr_9.5rem_8rem] sm:items-center sm:gap-6">
                <span>
                  <span className="block text-base font-medium">{s.name}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{s.plain}</span>
                </span>
                <span className="text-sm tabular-nums text-muted-foreground">Plan {s.minutes} minutes</span>
                <ProgressLine
                  keys={QUESTIONS.filter((q) => q.slot === s.slot).map((q) => codeKey(q.slug))}
                  unit="questions"
                />
              </span>
              <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:block" />
            </Link>
          ))}
        </div>
        <div className="mt-3 space-y-3">
          <MoreLink href={`${INFY_BASE}/practice`} title="New to a topic? Use the practice sheet">
            {sheetCount} problems on LeetCode and GeeksforGeeks, grouped by topic.
          </MoreLink>
          <MoreLink href={`${INFY_BASE}/tests`} title="Ready? Take a timed test">
            {TESTS.length} tests with 4 questions and a {TEST_MINUTES / 60}-hour clock.
          </MoreLink>
        </div>
      </section>

      {/* ── Rules ───────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>4 things to remember</h2>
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

      {/* ── Levels ──────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>Which job can you get?</h2>
        <p className={intro}>The test and the interview together decide your level.</p>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {LEVELS.map((level) => (
            <div key={level.name} className="rounded-2xl border bg-card p-4 sm:p-5">
              <h3 className="text-base font-semibold tracking-tight">{level.name}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{level.full}</p>
              <p className="mt-3 text-xl font-semibold tabular-nums">{level.pay}</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                a year{level.bonus && `, plus ${level.bonus}`}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Pay from the Infosys job posts on Naukri, as quoted by CareersAt.Tech in December 2026. Infosys does not publish
          how many questions you need for each level.
        </p>
      </section>

      {/* ── Plan ────────────────────────────────────────────── */}
      <section className="mt-12">
        <h2 className={h2}>Your 6-week plan</h2>
        <p className={intro}>Two to three hours a day. Open a week to see what to do.</p>
        <div className="mt-4 space-y-3">
          {PLAN.map((week) => (
            <Reveal key={week.when} title={`${week.when}: ${week.focus}`}>
              <ul className={list}>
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
          <Reveal title="Is it 3 questions or 4?">
            <p className="text-sm leading-relaxed">
              Both are reported. The Infosys sample paper has 4 questions, named Easy, Medium, Hard and Complex, and a
              candidate who took the test on 6 December 2026 also got 4. Many older guides say 3. Prepare for 4, and read
              the instructions in your own invitation.
            </p>
            <a
              href={SAMPLE_PAPER}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
            >
              Open the Infosys sample paper
              <ExternalLink className="size-4" strokeWidth={1.75} />
            </a>
          </Reveal>
          <Reveal title="How many should I solve?">
            <p className="text-sm leading-relaxed">
              Infosys does not publish a pass mark, and candidates report different things. Aim for the first two fully,
              with as many test cases as you can on the third and fourth.
            </p>
          </Reveal>
          <Reveal title="Can I apply?">
            <ul className={list}>
              {ELIGIBILITY.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              From the job posts open in December 2026. They do not state a minimum CGPA. Your college drive may have its
              own rules.
            </p>
          </Reveal>
          <Reveal title="How do I apply?">
            <ul className={list}>
              <li>On campus: through your college placement office.</li>
              <li>Off campus: through the Infosys posts on Naukri when they are open.</li>
              <li>HackWithInfy: a coding contest by Infosys. Good results lead to an interview.</li>
              <li>Infosys never asks for money. Do not pay anyone for a job.</li>
            </ul>
          </Reveal>
          <Reveal title="What happens in the interview?">
            <ul className={list}>
              {INTERVIEW.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal title="Which videos should I watch?">
            <ul className="divide-y">
              {VIDEOS.map((v) => (
                <li key={v.url}>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" className="group/link flex items-start gap-3 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium underline-offset-4 group-hover/link:underline">
                        {v.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                        {v.by}. {v.note}
                      </span>
                    </span>
                    <ExternalLink className="mt-1 size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal title="Where does this information come from?">
            <p className="text-sm leading-relaxed">
              Infosys publishes a sample paper but not its real papers. The rest comes from candidates and preparation
              sites, and it can change for any drive. The minutes for each question are our suggestion. Checked on{' '}
              {CHECKED_ON}.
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
