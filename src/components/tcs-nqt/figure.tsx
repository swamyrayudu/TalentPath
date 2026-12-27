import React from 'react';

import type { NqtChart, NqtFigure } from '@/lib/tcs-nqt/types';

/** A line drawing in the text colour, so it works in both themes. */
export function FigureView({ figure, className = '' }: { figure: NqtFigure; className?: string }) {
  const { alt, w, h, shapes } = figure;
  return (
    <svg
      role="img"
      aria-label={alt}
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: w * 1.25 }}
      className={`max-w-full text-foreground ${className}`}
    >
      {shapes.map((s, i) =>
        s.t === 'text' ? (
          <text
            key={i}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={s.size}
            fontWeight={600}
            fill="currentColor"
            transform={`translate(${s.x} ${s.y}) scale(${s.h ? -1 : 1} ${s.v ? -1 : 1})`}
          >
            {s.s}
          </text>
        ) : s.t === 'dot' ? (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={s.solid ? 'currentColor' : 'var(--card)'}
            stroke="currentColor"
            strokeWidth={1.5}
          />
        ) : (
          <path
            key={i}
            d={s.d}
            fill={s.soft ? 'var(--muted-foreground)' : 'none'}
            fillOpacity={s.soft ? 0.32 : undefined}
            stroke="currentColor"
            strokeWidth={s.width ?? 1.5}
            strokeDasharray={s.dash ? '4 3' : undefined}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )
      )}
    </svg>
  );
}

/** Colour order checked for colour-blind readers in both themes. Values are always printed too. */
const SERIES = [
  '[--c:#257de0] dark:[--c:#338ced]',
  '[--c:#f47230] dark:[--c:#e76624]',
  '[--c:#00b894] dark:[--c:#00a888]',
  '[--c:#f2a600] dark:[--c:#d28e05]',
  '[--c:#ee7fac] dark:[--c:#e24d8b]',
  '[--c:#008a17] dark:[--c:#0aac23]',
  '[--c:#6a4ce2] dark:[--c:#9887ef]',
  '[--c:#ec4647] dark:[--c:#eb6263]',
];

const show = (value: number, unit: string) =>
  unit === '₹' ? `₹${value.toLocaleString('en-IN')}` : `${value.toLocaleString('en-IN')}${unit === '%' || unit === '°' ? unit : ''}`;

function Legend({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {items.map((name, i) => (
        <li key={name} className={`flex items-center gap-1.5 ${SERIES[i]}`}>
          <span className="size-2.5 rounded-sm bg-[var(--c)]" />
          {name}
        </li>
      ))}
    </ul>
  );
}

function Pie({ chart }: { chart: NqtChart }) {
  const values = chart.series[0].values;
  const total = values.reduce((a, b) => a + b, 0);
  let from = 0;
  const point = (share: number, r: number) => {
    const a = share * 2 * Math.PI;
    return [100 + r * Math.sin(a), 100 - r * Math.cos(a)];
  };
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 200 200" className="w-44 shrink-0" aria-hidden>
        {values.map((v, i) => {
          const [x1, y1] = point(from / total, 92);
          const mid = point((from + v / 2) / total, 62);
          from += v;
          const [x2, y2] = point(from / total, 92);
          return (
            <g key={chart.labels[i]} className={SERIES[i]}>
              <path
                d={`M100 100L${x1.toFixed(2)} ${y1.toFixed(2)}A92 92 0 ${v / total > 0.5 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z`}
                fill="var(--c)"
                stroke="var(--card)"
                strokeWidth={2}
              />
              {v / total >= 0.07 && (
                <text x={mid[0]} y={mid[1]} textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={600} fill="#111">
                  {show(v, chart.unit)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <ul className="space-y-1.5 text-sm">
        {chart.labels.map((label, i) => (
          <li key={label} className={`flex items-center gap-2 ${SERIES[i]}`}>
            <span className="size-3 rounded-sm bg-[var(--c)]" />
            <span>{label}</span>
            <span className="font-medium tabular-nums">{show(values[i], chart.unit)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A number above the highest value whose quarters are round too. */
function niceTop(max: number) {
  const step = 10 ** Math.floor(Math.log10(max));
  return [1.2, 1.6, 2, 2.4, 3.2, 4, 6, 8, 10].map((k) => k * step).find((t) => t >= max * 1.02) ?? max;
}

function Plot({ chart }: { chart: NqtChart }) {
  const { labels, series, kind, unit } = chart;
  const [H, TOP, LEFT] = [210, 18, 44];
  const slot = Math.max(kind === 'bar' ? series.length * 34 + 18 : 74, 58);
  const W = LEFT + slot * labels.length + 14;
  const top = niceTop(Math.max(...series.flatMap((s) => s.values)));
  const y = (v: number) => TOP + (H - TOP) * (1 - v / top);
  const x = (i: number) => LEFT + slot * (i + 0.5);
  const bar = Math.min(24, (slot - 18) / series.length - 2);

  return (
    <>
      {series.length > 1 && <Legend items={series.map((s) => s.name)} />}
      <div className="mt-2 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H + 26}`} style={{ width: W, minWidth: W }} aria-hidden className="text-muted-foreground">
          {[0, 0.25, 0.5, 0.75, 1].map((k) => (
            <g key={k}>
              <path d={`M${LEFT} ${y(top * k)}H${W}`} stroke="var(--border)" />
              <text x={LEFT - 8} y={y(top * k)} textAnchor="end" dominantBaseline="central" fontSize={11} fill="currentColor">
                {(top * k).toLocaleString('en-IN', { maximumFractionDigits: 1 })}
              </text>
            </g>
          ))}
          {labels.map((l, i) => (
            <text key={l} x={x(i)} y={H + 16} textAnchor="middle" fontSize={11} fill="currentColor">
              {l}
            </text>
          ))}
          {series.map((s, k) => (
            <g key={s.name} className={SERIES[k]}>
              {kind === 'line' && (
                <polyline
                  points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
                  fill="none"
                  stroke="var(--c)"
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
              )}
              {s.values.map((v, i) => {
                const left = x(i) + (k - series.length / 2) * (bar + 2) + 1;
                // On a line chart the higher line carries its numbers above, the lower one below.
                const above = kind === 'bar' || series.every((o) => o.values[i] <= v);
                return (
                  <g key={i}>
                    {kind === 'bar' ? (
                      <path
                        d={`M${left} ${H}V${y(v) + 3}q0-3 3-3h${bar - 6}q3 0 3 3V${H}Z`}
                        fill="var(--c)"
                      />
                    ) : (
                      <circle cx={x(i)} cy={y(v)} r={4} fill="var(--c)" stroke="var(--card)" strokeWidth={2} />
                    )}
                    <text
                      x={kind === 'bar' ? left + bar / 2 : x(i)}
                      y={y(v) + (above ? -8 : 15)}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={600}
                      fill="var(--foreground)"
                    >
                      {show(v, unit)}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      </div>
    </>
  );
}

export function ChartView({ chart }: { chart: NqtChart }) {
  const words = chart.series
    .map((s) => `${s.name}: ${chart.labels.map((l, i) => `${l} ${show(s.values[i], chart.unit)}`).join(', ')}`)
    .join('. ');
  return (
    <figure className="rounded-xl border p-4">
      <figcaption className="mb-3 text-xs text-muted-foreground">{chart.caption}</figcaption>
      <p className="sr-only">{words}</p>
      {chart.kind === 'pie' ? <Pie chart={chart} /> : <Plot chart={chart} />}
    </figure>
  );
}
