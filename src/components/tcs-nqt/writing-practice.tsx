'use client';

import React, { useEffect, useState } from 'react';
import { Check, Eye, RotateCcw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { LoginNote, useLogin } from '@/components/tcs-nqt/login';
import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import type { WritingTask } from '@/lib/tcs-nqt/types';

/** As PrepInsta reports them for 2026. TCS does not publish these. */
const READ_SECONDS = 30;
const WRITE_SECONDS = 90;

const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

type Recall = Extract<WritingTask, { kind: 'recall' }>;
type Email = Extract<WritingTask, { kind: 'email' }>;

function RecallTask({ task, onDone }: { task: Recall; onDone: () => void }) {
  const [stage, setStage] = useState<'ready' | 'read' | 'write' | 'check'>('ready');
  const [left, setLeft] = useState(READ_SECONDS);
  const [text, setText] = useState('');
  const [kept, setKept] = useState<Record<number, boolean>>({});

  // The clock stops at 0:00 while writing: slower learners may finish their text.
  useEffect(() => {
    if (stage !== 'read' && stage !== 'write') return;
    if (left === 0) {
      if (stage === 'read') write();
      return;
    }
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [stage, left]);

  const write = () => {
    setStage('write');
    setLeft(WRITE_SECONDS);
  };

  const restart = () => {
    setStage('ready');
    setLeft(READ_SECONDS);
    setText('');
    setKept({});
  };

  return (
    <section className="rounded-2xl border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold tracking-tight">{task.title}</h3>
        {(stage === 'read' || stage === 'write') && (
          <span className="text-sm font-medium tabular-nums">
            {left > 0 ? `${left}s left to ${stage}` : 'Time is up. Finish your sentence.'}
          </span>
        )}
      </div>

      {stage === 'ready' && (
        <div className="mt-3">
          <p className="text-sm text-muted-foreground">
            You get {READ_SECONDS} seconds to read. Then the passage disappears and you have {WRITE_SECONDS} seconds to
            write it from memory.
          </p>
          <Button size="sm" className="mt-4" onClick={() => setStage('read')}>
            Show the passage
          </Button>
        </div>
      )}

      {stage === 'read' && (
        <>
          <p className="mt-3 rounded-xl bg-muted/50 p-4 text-sm leading-relaxed">{task.passage}</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={write}>
            I’m ready to write
          </Button>
        </>
      )}

      {(stage === 'write' || stage === 'check') && (
        <>
          <Textarea
            aria-label={`Your version of ${task.title}`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            readOnly={stage === 'check'}
            rows={6}
            placeholder="Write the passage in your own words"
            className="mt-3"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground tabular-nums">{wordCount(text)} words</span>
            {stage === 'write' && (
              <Button
                size="sm"
                disabled={wordCount(text) < 10}
                onClick={() => {
                  setStage('check');
                  onDone();
                }}
              >
                Compare
              </Button>
            )}
          </div>
        </>
      )}

      {stage === 'check' && (
        <div className="mt-4 border-t pt-4">
          <p className="text-sm font-medium">Tick what you remembered</p>
          <ul className="mt-3 space-y-2">
            {task.keyPoints.map((point, i) => (
              <li key={point}>
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={!!kept[i]}
                    onChange={() => setKept({ ...kept, [i]: !kept[i] })}
                    className="mt-0.5 size-4 accent-primary"
                  />
                  {point}
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-medium">Original passage</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{task.passage}</p>
          <Button variant="outline" size="sm" className="mt-4 gap-2" onClick={restart}>
            <RotateCcw className="size-4" />
            Try again
          </Button>
        </div>
      )}
    </section>
  );
}

function EmailTask({ task, onDone }: { task: Email; onDone: () => void }) {
  const [text, setText] = useState('');
  const [showSample, setShowSample] = useState(false);

  const words = wordCount(text);
  const lower = text.toLowerCase();
  const checks = [
    { label: 'Has a subject line', ok: /subject\s*:/i.test(text) },
    { label: 'Opens with a greeting', ok: /\b(dear|hello|hi)\b/i.test(text) },
    { label: 'Closes politely', ok: /\b(regards|sincerely|faithfully)\b/i.test(text) },
    { label: `Has 80 to 150 words (now ${words})`, ok: words >= 80 && words <= 150 },
  ];

  return (
    <section className="rounded-2xl border bg-card p-5">
      <h3 className="text-sm font-semibold tracking-tight">{task.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{task.prompt}</p>

      <p className="mt-4 text-xs text-muted-foreground">Use all of these phrases</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {task.phrases.map((phrase) => {
          const used = lower.includes(phrase.toLowerCase());
          return (
            <li
              key={phrase}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs ${
                used ? 'border-emerald-500/60 text-emerald-600 dark:text-emerald-400' : ''
              }`}
            >
              {used && <Check className="size-3" aria-label="Used" />}
              {phrase}
            </li>
          );
        })}
      </ul>

      <Textarea
        aria-label={`Your email: ${task.title}`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        placeholder={'Subject: …\n\nDear …,'}
        className="mt-4"
      />

      <ul className="mt-3 grid gap-1.5 text-xs sm:grid-cols-2">
        {checks.map((c) => (
          <li
            key={c.label}
            className={`flex items-center gap-2 ${c.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}`}
          >
            {c.ok ? <Check className="size-3.5" aria-label="Done" /> : <span className="size-3.5 rounded-full border" />}
            {c.label}
          </li>
        ))}
      </ul>

      <Button
        variant="outline"
        size="sm"
        className="mt-4 gap-2"
        onClick={() => {
          setShowSample(!showSample);
          if (!showSample && words >= 30) onDone();
        }}
      >
        <Eye className="size-4" />
        {showSample ? 'Hide sample email' : 'Show sample email'}
      </Button>

      {showSample && (
        <p className="mt-4 whitespace-pre-line rounded-xl bg-muted/50 p-4 text-sm leading-relaxed">
          {task.sample}
        </p>
      )}
    </section>
  );
}

export function WritingPractice({ tasks, progressKey }: { tasks: WritingTask[]; progressKey: string }) {
  const { progress, setStatus } = useSheetProgress();
  const { signedIn } = useLogin();
  const [done, setDone] = useState<Record<string, boolean>>({});

  const finish = (id: string) => {
    const next = { ...done, [id]: true };
    setDone(next);
    if (progress[progressKey] === 'solved') return;
    setStatus(progressKey, tasks.every((t) => next[t.id]) ? 'solved' : 'attempted');
  };

  return (
    <div>
      <h2 className="text-base font-semibold tracking-tight">Writing practice</h2>
      <p className="mt-0.5 text-sm text-muted-foreground">
        Finish all {tasks.length} to mark this topic done. TCS does not publish how these are scored or timed, so
        use the checks here as a guide.
      </p>
      <LoginNote className="mt-4">Sign in to do the writing practice.</LoginNote>
      <fieldset disabled={!signedIn} className="mt-4 min-w-0 space-y-3">
        {tasks.map((task) =>
          task.kind === 'recall' ? (
            <RecallTask key={task.id} task={task} onDone={() => finish(task.id)} />
          ) : (
            <EmailTask key={task.id} task={task} onDone={() => finish(task.id)} />
          )
        )}
      </fieldset>
    </div>
  );
}
