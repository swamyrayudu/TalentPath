'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, ExternalLink, Play, Star } from 'lucide-react';

import { useSheetProgress } from '@/components/dsa/use-sheet-progress';
import type { FormulaLink, Level, NqtFormula, NqtTable, NqtVideo, Stars } from '@/lib/tcs-nqt/types';

const LEVELS: Record<Level, { label: string; tone: string }> = {
  easy: { label: 'Easy', tone: 'border-emerald-500/40 text-emerald-700 dark:text-emerald-400' },
  medium: { label: 'Medium', tone: 'border-amber-500/40 text-amber-700 dark:text-amber-400' },
  hard: { label: 'Hard', tone: 'border-rose-500/40 text-rose-600 dark:text-rose-400' },
};

export function LevelBadge({ level }: { level: Level }) {
  const { label, tone } = LEVELS[level];
  return <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${tone}`}>{label}</span>;
}

/** Importance for the exam, 1 to 5. `small` shows one star and the number. */
export function StarRating({ stars, small = false }: { stars: Stars; small?: boolean }) {
  return (
    <span
      role="img"
      aria-label={`Importance ${stars} of 5`}
      title={`Importance ${stars} of 5`}
      className="inline-flex shrink-0 items-center gap-0.5 text-xs tabular-nums text-muted-foreground"
    >
      {small ? (
        <>
          {stars}
          <Star className="size-3 fill-amber-500 text-amber-500" />
        </>
      ) : (
        [1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={`size-3.5 ${n <= stars ? 'fill-amber-500 text-amber-500' : 'text-muted-foreground/40'}`}
          />
        ))
      )}
    </span>
  );
}

/** "3/17 done" for a list of progress keys, with a bar. */
export function ProgressLine({ keys, unit }: { keys: string[]; unit: string }) {
  const { progress } = useSheetProgress();
  const done = keys.filter((k) => progress[k] === 'solved').length;
  const pct = keys.length > 0 ? (done / keys.length) * 100 : 0;

  return (
    <div>
      <div className="flex items-center justify-between text-xs tabular-nums">
        <span className="text-muted-foreground">
          {keys.length} {unit}
        </span>
        <span className="font-medium">
          {done}/{keys.length}
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-[width] duration-500 ${
            pct === 100 ? 'bg-emerald-500' : 'bg-primary'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function DoneTick({ progressKey }: { progressKey: string }) {
  const { progress } = useSheetProgress();
  const status = progress[progressKey];

  return (
    <span
      role="img"
      aria-label={status === 'solved' ? 'Done' : status === 'attempted' ? 'In progress' : 'Not started'}
      className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
        status === 'solved'
          ? 'border-emerald-500 bg-emerald-500 text-white'
          : status === 'attempted'
            ? 'border-amber-500 text-amber-500'
            : 'border-muted-foreground/30'
      }`}
    >
      {status === 'solved' && <Check className="size-3" strokeWidth={3} />}
      {status === 'attempted' && <span className="size-1.5 rounded-full bg-current" />}
    </span>
  );
}

export function RowLink({
  href,
  progressKey,
  title,
  detail,
  trailing,
}: {
  href: string;
  progressKey: string;
  title: string;
  detail?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-xl border bg-card px-4 py-3 transition-colors hover:border-primary/40"
    >
      <DoneTick progressKey={progressKey} />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{title}</span>
        {detail && <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{detail}</span>}
      </span>
      {trailing}
      <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:block" />
    </Link>
  );
}

/** The parts of a topic as compact links with their ticks. */
export function PartLinks({
  parts,
}: {
  parts: { key: string; href: string; title: string; stars?: Stars; level?: Level }[];
}) {
  return (
    <ul className="grid gap-x-6 sm:grid-cols-2">
      {parts.map((part) => (
        <li key={part.href}>
          <Link
            href={part.href}
            className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-muted"
          >
            <DoneTick progressKey={part.key} />
            <span className="min-w-0 flex-1 leading-snug">{part.title}</span>
            {part.level && <span className="shrink-0 text-xs text-muted-foreground">{LEVELS[part.level].label}</span>}
            {part.stars && <StarRating stars={part.stars} small />}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Name on the left, rule on the right. Each row opens its explanation in a new tab. */
export function FormulaTable({ formulas }: { formulas: NqtFormula[] }) {
  return (
    <>
      <p className="mt-0.5 text-sm text-muted-foreground">Click one to see it explained in a new tab.</p>
      <ul className="mt-3 divide-y overflow-hidden rounded-2xl border bg-card">
        {formulas.map((f) => (
          <li key={f.label}>
            <Link
              href={f.href}
              target="_blank"
              prefetch={false}
              className="group flex items-start gap-3 px-5 py-3 transition-colors hover:bg-muted/50"
            >
              <span className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <span className="text-sm text-muted-foreground">{f.label}</span>
                <span className="text-sm font-medium leading-relaxed">{f.text}</span>
              </span>
              <ExternalLink
                className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                strokeWidth={1.75}
                aria-label="Opens in a new tab"
              />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/** "Formula used: Profit %, Cost price", each opening its explanation in a new tab. */
export function FormulasUsed({ formulas }: { formulas: FormulaLink[] }) {
  if (formulas.length === 0) return null;
  const name = formulas[0].rule ? 'Rule' : 'Formula';
  return (
    <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
      <span className="text-muted-foreground">{formulas.length > 1 ? `${name}s used` : `${name} used`}</span>
      {formulas.map((f) => (
        <Link
          key={f.href}
          href={f.href}
          target="_blank"
          prefetch={false}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium transition-colors hover:border-primary/40 hover:bg-muted"
        >
          {f.label}
          <ExternalLink className="size-3.5 text-muted-foreground" strokeWidth={1.75} aria-label="Opens in a new tab" />
        </Link>
      ))}
    </p>
  );
}

export function VideoCard({ video }: { video: NqtVideo }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
        <Play className="size-4" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-muted-foreground">New to this topic? Watch first</span>
        <span className="block text-sm font-medium">{video.title}</span>
        <span className="block text-xs text-muted-foreground">{video.channel} on YouTube</span>
      </span>
      <ExternalLink className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
    </a>
  );
}

/** Numbers sit on the right. With `text`, every column starts on the left. */
export function DataTable({ table, text = false }: { table: NqtTable; text?: boolean }) {
  const align = (column: number) => (column && !text ? 'text-right' : 'text-left');
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border">
      <table className="w-full text-sm tabular-nums">
        {table.caption && (
          <caption className="border-b px-3 py-2 text-left text-xs text-muted-foreground">
            {table.caption}
          </caption>
        )}
        <thead>
          <tr className="border-b bg-muted/40">
            {table.head.map((h, i) => (
              <th key={h} className={`px-3 py-2 font-medium ${align(i)}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-b last:border-0">
              {row.map((cell, i) => (
                <td key={i} className={`px-3 py-2 ${align(i)}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A card that opens on click. */
export function Reveal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-2xl border bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between p-5 text-sm font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-5">{children}</div>
    </details>
  );
}

/** One of a few choices, as buttons in one bar. */
export function Choice<T extends string>({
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
