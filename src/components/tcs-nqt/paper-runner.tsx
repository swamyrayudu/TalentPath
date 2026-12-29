'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Clock, Code2, RotateCcw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { CodingWorkspace, clearDrafts, type HiddenTests, type Starters } from '@/components/tcs-nqt/coding-workspace';
import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import { LoginNote, useLogin } from '@/components/tcs-nqt/login';
import { usePracticeStore, type TopicScore } from '@/components/tcs-nqt/practice-store';
import { ProblemText } from '@/components/tcs-nqt/problem-text';
import { QuestionCard, sharesContext } from '@/components/tcs-nqt/question-card';
import { FIT_SCREEN, SplitView } from '@/components/tcs-nqt/split-view';
import type { PaperSection } from '@/lib/tcs-nqt';
import type { CodingProblem, FunctionSpec } from '@/lib/tcs-nqt/types';

type PaperProblem = Pick<
  CodingProblem,
  'slug' | 'title' | 'statement' | 'input' | 'output' | 'constraints' | 'explain' | 'tests'
> & { starters?: Starters; fn?: FunctionSpec };

interface Attempt {
  /** Index into the sections; the coding round comes after the last one. */
  stage: number;
  question: number;
  /** When the current section closes, in epoch ms. */
  deadline: number;
  answers: Record<string, number>;
  coding: Record<string, { passed: number; total: number }>;
  /** Seconds spent in each stage that has ended. */
  used?: Record<number, number>;
  finished: boolean;
}

const BASE = '/dsasheet/tcs-nqt';

/** What changes from one exam to another. */
export interface PaperExam {
  intro: string;
  rules: string[];
  /** A program's own page is `${programBase}/${slug}`. */
  programBase: string;
  /** Progress key of a program is `${keyPrefix}${slug}`. */
  keyPrefix: string;
  /** Open a program from the result in its own tab, so the result stays open. */
  newTab?: boolean;
  /** Submit runs hidden tests on the server. The problems then carry only their samples. */
  hidden?: Omit<HiddenTests, 'slug'>;
}

const TCS_NQT: PaperExam = {
  intro: 'Full length, in the same order as the hiring test.',
  rules: [
    'You cannot go back to an earlier question or section.',
    'When a section’s time ends, the next one starts by itself.',
    'There is no negative marking, so answer everything.',
    'Verbal here is multiple choice only. Practise passage recall and email writing on their topic pages.',
    'If you close the page, the clock of the open section keeps running.',
  ],
  programBase: `${BASE}/papers/coding`,
  keyPrefix: 'tcs-nqt:code:',
};
/** A clock that ran out longer ago than this ran out while nobody was looking. */
const AWAY_MS = 90_000;

const attemptKey = (slug: string) => `talentpath:nqt-paper:${slug}`;

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export function PaperRunner({
  slug,
  progressKey,
  title,
  sections,
  problems,
  codingMinutes,
  exam = TCS_NQT,
}: {
  slug: string;
  /** Marked done when the paper is finished. Left out for a one-section test. */
  progressKey?: string;
  title: string;
  sections: PaperSection[];
  problems: PaperProblem[];
  codingMinutes: number;
  exam?: PaperExam;
}) {
  const { signedIn, signedOut } = useLogin();
  const { setStatus } = useSheetProgress();
  const { addResult, addMistakes } = usePracticeStore();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [openProblem, setOpenProblem] = useState(0);
  const [reviewAll, setReviewAll] = useState(false);
  /** The open section ended while the student was away. They choose how to go on. */
  const [away, setAway] = useState(false);
  const [stopping, setStopping] = useState(false);
  // The coding round is the last stage. A one-section test has none.
  const lastStage = problems.length > 0 ? sections.length : sections.length - 1;

  // A refresh in the middle of a paper must not lose it.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(attemptKey(slug));
      if (raw) setAttempt(JSON.parse(raw) as Attempt);
    } catch {
      // Unreadable or blocked storage: begin fresh.
    }
    setLoaded(true);
  }, [slug]);

  useEffect(() => {
    if (!loaded) return;
    try {
      if (attempt) localStorage.setItem(attemptKey(slug), JSON.stringify(attempt));
      else localStorage.removeItem(attemptKey(slug));
    } catch {
      // The attempt still works in memory.
    }
  }, [attempt, loaded, slug]);

  const running = !!attempt && !attempt.finished && !away;
  const finished = !!attempt?.finished;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [running]);

  const minutesFor = useCallback(
    (stage: number) => (stage < sections.length ? sections[stage].minutes : codingMinutes),
    [sections, codingMinutes]
  );

  const nextStage = useCallback(() => {
    const t = Date.now();
    setAttempt((a) => {
      if (!a) return a;
      const left = Math.max(0, a.deadline - t) / 1000;
      const used = { ...a.used, [a.stage]: Math.round(minutesFor(a.stage) * 60 - left) };
      if (a.stage >= lastStage) return { ...a, used, finished: true };
      const stage = a.stage + 1;
      return { ...a, used, stage, question: 0, deadline: t + minutesFor(stage) * 60_000 };
    });
    setNow(t);
    window.scrollTo({ top: 0 });
  }, [lastStage, minutesFor]);

  const expired = running && now >= attempt.deadline;
  const deadline = attempt?.deadline ?? 0;
  useEffect(() => {
    if (!expired) return;
    if (Date.now() - deadline > AWAY_MS) setAway(true);
    else nextStage();
  }, [expired, deadline, nextStage]);

  /** Back to the start screen. The answers of this attempt are gone. */
  const startAgain = () => {
    setAway(false);
    setStopping(false);
    setAttempt(null);
  };

  const start = () => {
    // A new attempt starts with empty editors.
    clearDrafts(`${slug}:`);
    const t = Date.now();
    setNow(t);
    setAttempt({
      stage: 0,
      question: 0,
      deadline: t + minutesFor(0) * 60_000,
      answers: {},
      coding: {},
      finished: false,
    });
    window.scrollTo({ top: 0 });
  };

  const scores = useMemo(() => {
    if (!attempt) return [];
    return sections.map((s, i) => ({
      ...s,
      seconds: attempt.used?.[i] ?? 0,
      right: s.questions.filter((q) => attempt.answers[q.id] === q.answer).length,
      skipped: s.questions.filter((q) => attempt.answers[q.id] === undefined).length,
    }));
  }, [attempt, sections]);

  /** Score on each page that teaches something this paper asked. */
  const topics = useMemo(() => {
    const byPage = new Map<string, TopicScore>();
    if (attempt?.finished) {
      sections.forEach((s) =>
        s.questions.forEach((q) => {
          const entry = byPage.get(q.part.href) ?? { ...q.part, section: s.title, right: 0, total: 0 };
          entry.total++;
          if (attempt.answers[q.id] === q.answer) entry.right++;
          byPage.set(q.part.href, entry);
        })
      );
    }
    return [...byPage.values()];
  }, [attempt, sections]);

  // Only when it ends here: a finished attempt found in the browser may be another user's.
  const wasRunning = useRef(false);
  useEffect(() => {
    if (finished && wasRunning.current) {
      if (progressKey) setStatus(progressKey, 'solved');
      if (sections.length > 0) {
        addResult({
          slug,
          title,
          at: Date.now(),
          sections: scores.map((s) => ({
            slug: s.slug,
            title: s.title,
            right: s.right,
            total: s.questions.length,
            seconds: s.seconds,
          })),
          topics,
        });
        // A skipped question is not a mistake: often the clock ran out.
        addMistakes(
          sections.flatMap((s) =>
            s.questions
              .filter((q) => attempt!.answers[q.id] !== undefined && attempt!.answers[q.id] !== q.answer)
              .map(({ part, ...question }) => ({ question, ...part }))
          )
        );
      }
    }
    wasRunning.current = running || away;
  }, [running, away, finished, attempt, progressKey, setStatus, sections, scores, topics, slug, title, addResult, addMistakes]);

  if (!loaded) return <p className="py-16 text-center text-sm text-muted-foreground">Loading paper…</p>;

  // ── Start screen ───────────────────────────────────────────
  if (!attempt) {
    const total = sections.reduce((n, s) => n + s.minutes, 0) + codingMinutes;
    return (
      <section className="rounded-2xl border bg-card p-6">
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {total} minutes. {exam.intro}
        </p>
        <ol className="mt-5 divide-y rounded-xl border text-sm">
          {sections.map((s) => (
            <li key={s.slug} className="flex justify-between gap-4 px-4 py-3">
              <span>{s.title}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">
                {s.questions.length} questions · {s.minutes} min
              </span>
            </li>
          ))}
          {problems.length > 0 && (
            <li className="flex justify-between gap-4 px-4 py-3">
              <span>Coding</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">
                {problems.length} programs · {codingMinutes} min
              </span>
            </li>
          )}
        </ol>
        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          {exam.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        {signedOut ? (
          <LoginNote className="mt-6">Sign in to start this paper.</LoginNote>
        ) : (
          <Button className="mt-6" disabled={!signedIn} onClick={start}>
            Start paper
          </Button>
        )}
      </section>
    );
  }

  // ── Result ─────────────────────────────────────────────────
  if (attempt.finished) {
    const right = scores.reduce((n, s) => n + s.right, 0);
    const total = scores.reduce((n, s) => n + s.questions.length, 0);
    const weakest = topics
      .filter((t) => t.right < t.total)
      .sort((a, b) => b.total - b.right - (a.total - a.right))
      .slice(0, 6);

    return (
      <div className="space-y-8">
        <section className="rounded-2xl border bg-card p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold tracking-tight">{title}: your result</h1>
              {total > 0 && (
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  {right} of {total} questions right. Wrong answers are saved in{' '}
                  <Link href={`${BASE}/mistakes`} className="underline underline-offset-4">
                    your mistakes
                  </Link>
                  .
                </p>
              )}
            </div>
            <Button variant="outline" size="sm" className="gap-2" onClick={startAgain}>
              <RotateCcw className="size-4" />
              Take it again
            </Button>
          </div>
          <ul className="mt-5 divide-y rounded-xl border text-sm">
            {scores.map((s) => (
              <li key={s.slug} className="flex justify-between gap-4 px-4 py-3">
                <span>{s.title}</span>
                <span className="shrink-0 tabular-nums">
                  <span className="font-semibold">
                    {s.right}/{s.questions.length}
                  </span>
                  <span className="text-muted-foreground">
                    {s.skipped > 0 && ` · ${s.skipped} skipped`}
                    {s.seconds > 0 && ` · ${clock(s.seconds * 1000)} used`}
                  </span>
                </span>
              </li>
            ))}
            {problems.map((p) => {
              const c = attempt.coding[p.slug];
              return (
                <li key={p.slug} className="flex justify-between gap-4 px-4 py-3">
                  <Link
                    href={`${exam.programBase}/${p.slug}`}
                    target={exam.newTab ? '_blank' : undefined}
                    className="underline-offset-4 hover:underline"
                  >
                    Program: {p.title}
                  </Link>
                  <span className="shrink-0 font-semibold tabular-nums">
                    {c ? `${c.passed}/${c.total} ${exam.hidden ? 'test cases' : 'tests'}` : 'Not submitted'}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {weakest.length > 0 && (
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold tracking-tight">Practise these next</h2>
              <Link href={`${BASE}/report`} className="text-sm font-medium text-primary hover:underline">
                See your full report
              </Link>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {weakest.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="flex justify-between gap-3 rounded-xl border bg-card px-4 py-3 text-sm transition-colors hover:border-primary/40"
                >
                  <span className="font-medium">{t.title}</span>
                  <span className="shrink-0 text-muted-foreground tabular-nums">
                    {t.right} of {t.total} right
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {sections.length > 0 && (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold tracking-tight">Check your answers</h2>
              <div className="inline-flex rounded-full border bg-card p-1 text-sm">
                {[false, true].map((all) => (
                  <button
                    key={String(all)}
                    type="button"
                    aria-pressed={reviewAll === all}
                    onClick={() => setReviewAll(all)}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      reviewAll === all ? 'bg-muted font-medium' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {all ? 'All questions' : 'Wrong and skipped'}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 space-y-3">
              {scores.map((s) => {
                const shown = s.questions.filter((q) => reviewAll || attempt.answers[q.id] !== q.answer);
                return (
                  <details key={s.slug} className="rounded-2xl border bg-card">
                    <summary className="cursor-pointer p-5 text-sm font-semibold tracking-tight">
                      {s.title}{' '}
                      <span className="font-normal text-muted-foreground tabular-nums">
                        {shown.length} {shown.length === 1 ? 'question' : 'questions'}
                      </span>
                    </summary>
                    <div className="space-y-3 px-3 pb-3">
                      {shown.length === 0 && (
                        <p className="px-2 pb-2 text-sm text-muted-foreground">Everything here was right.</p>
                      )}
                      {shown.map((q, i) => (
                        <QuestionCard
                          key={q.id}
                          question={q}
                          number={s.questions.indexOf(q) + 1}
                          chosen={attempt.answers[q.id]}
                          reveal
                          showContext={!sharesContext(shown, i)}
                          footer={
                            <Link
                              href={q.part.href}
                              target="_blank"
                              className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
                            >
                              Practise {q.part.title}
                            </Link>
                          }
                        />
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ── Back after the clock ran out ───────────────────────────
  if (away) {
    const name = (stage: number) => sections[stage]?.title ?? 'Coding';
    const last = attempt.stage >= lastStage;
    return (
      <section className="rounded-2xl border bg-card p-6">
        <h1 className="text-xl font-semibold tracking-tight">You left {title} before the end</h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          The time for “{name(attempt.stage)}” ran out while you were away.{' '}
          {last
            ? 'You can start the paper again, or see the result of what you answered.'
            : `You can start the paper again, or go on with “${name(attempt.stage + 1)}”, ${minutesFor(attempt.stage + 1)} minutes.`}
        </p>
        {signedOut ? (
          <LoginNote className="mt-6">Sign in to go on.</LoginNote>
        ) : (
          <div className="mt-6 flex flex-wrap gap-2">
            <Button className="gap-2" disabled={!signedIn} onClick={startAgain}>
              <RotateCcw className="size-4" />
              Start again
            </Button>
            <Button
              variant="outline"
              disabled={!signedIn}
              onClick={() => {
                setAway(false);
                nextStage();
              }}
            >
              {last ? 'See result' : `Go on with ${name(attempt.stage + 1)}`}
            </Button>
          </div>
        )}
      </section>
    );
  }

  if (signedOut) return <LoginNote>Sign in to go on with this paper. Its clock is still running.</LoginNote>;

  // ── Running ────────────────────────────────────────────────
  const inCoding = attempt.stage >= sections.length;
  const section = inCoding ? null : sections[attempt.stage];
  const remaining = attempt.deadline - now;

  return (
    <div className={inCoding ? FIT_SCREEN : undefined}>
      <div className="sticky top-16 z-20 flex items-center justify-between gap-3 rounded-2xl border bg-card px-5 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{section?.title ?? 'Coding'}</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {sections.length > 0
              ? lastStage > 0
                ? `Section ${attempt.stage + 1} of ${lastStage + 1}`
                : 'One section'
              : `${problems.filter((p) => attempt.coding[p.slug]).length} of ${problems.length} submitted`}
            {section && ` · Question ${attempt.question + 1} of ${section.questions.length}`}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <Button variant="ghost" size="sm" aria-expanded={stopping} onClick={() => setStopping(!stopping)}>
            Stop
          </Button>
          <p
            className={`flex items-center gap-2 text-lg font-semibold tabular-nums ${
              remaining < 60_000 ? 'text-rose-600 dark:text-rose-400' : ''
            }`}
          >
            <Clock className="size-4" strokeWidth={1.75} />
            {clock(remaining)}
          </p>
        </div>
      </div>

      {stopping && (
        <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card px-5 py-3">
          <p className="text-sm">Stop this paper? The answers you gave in it will be lost.</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setStopping(false)}>
              Go on
            </Button>
            <Button size="sm" onClick={startAgain}>
              Stop paper
            </Button>
          </div>
        </div>
      )}

      {section ? (
        <div className="mt-4">
          <QuestionCard
            question={section.questions[attempt.question]}
            number={attempt.question + 1}
            chosen={attempt.answers[section.questions[attempt.question].id]}
            reveal={false}
            onChoose={
              signedIn
                ? (option) =>
                    setAttempt({
                      ...attempt,
                      answers: { ...attempt.answers, [section.questions[attempt.question].id]: option },
                    })
                : undefined
            }
          />
          <div className="mt-4 flex justify-end">
            {attempt.question < section.questions.length - 1 ? (
              <Button onClick={() => setAttempt({ ...attempt, question: attempt.question + 1 })}>
                {attempt.answers[section.questions[attempt.question].id] === undefined ? 'Skip' : 'Save and next'}
              </Button>
            ) : (
              <Button onClick={nextStage}>Finish section</Button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
          <div className="inline-flex max-w-full shrink-0 self-start overflow-x-auto rounded-full border bg-card p-1">
            {problems.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-pressed={openProblem === i}
                onClick={() => setOpenProblem(i)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-sm transition-colors ${
                  openProblem === i ? 'bg-muted font-medium' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Code2 className="size-4" strokeWidth={1.75} />
                Question {i + 1}
              </button>
            ))}
          </div>
          {/* A new key per question, so the next one starts at its top. */}
          <SplitView
            key={problems[openProblem].slug}
            className="mt-4"
            left={
              <section className="rounded-2xl border bg-card p-5">
                <h2 className="mb-4 text-base font-semibold tracking-tight">{problems[openProblem].title}</h2>
                <ProblemText problem={problems[openProblem]} fn={problems[openProblem].fn} />
              </section>
            }
            right={
              <CodingWorkspace
                slug={`${slug}:${problems[openProblem].slug}`}
                tests={problems[openProblem].tests}
                progressKey={exam.keyPrefix + problems[openProblem].slug}
                hidden={exam.hidden && { ...exam.hidden, slug: problems[openProblem].slug }}
                starters={problems[openProblem].starters}
                onScore={(passed, total) =>
                  setAttempt((a) =>
                    a && { ...a, coding: { ...a.coding, [problems[openProblem].slug]: { passed, total } } }
                  )
                }
              />
            }
          />
          {/* On the left on large screens: the chat button sits in the right corner. */}
          <div className="mt-4 flex justify-end lg:shrink-0 lg:justify-start">
            <Button onClick={nextStage}>Finish paper</Button>
          </div>
        </div>
      )}
    </div>
  );
}
