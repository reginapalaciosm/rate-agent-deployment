import { useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { fill } from '../../lib/content'
import { chartColors as c } from '../../lib/theme'
import type { KpiChart, KpiLabels } from '../../types/content'

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function TrendChart({ chart, labels }: { chart: KpiChart; labels: KpiLabels }) {
  const [asTable, setAsTable] = useState(false)
  const titleId = `chart-${chart.id}-title`
  const descId = `chart-${chart.id}-desc`

  return (
    <figure
      aria-labelledby={titleId}
      aria-describedby={descId}
      className="rounded-2xl border border-line bg-surface p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id={titleId} className="font-semibold">{chart.title}</h3>
          <p id={descId} className="mt-1 text-sm text-muted">{chart.description}</p>
        </div>
        <button
          type="button"
          onClick={() => setAsTable((t) => !t)}
          className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-cream hover:bg-surface-2"
        >
          {asTable ? labels.showChart : labels.showTable}
        </button>
      </div>

      {asTable ? (
        <div className="mt-4 max-h-64 overflow-auto rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-surface-2 text-muted">
              <tr>
                <th scope="col" className="px-4 py-2 font-medium">{labels.weekColumn}</th>
                <th scope="col" className="px-4 py-2 text-right font-medium">
                  {chart.seriesLabel} ({chart.unit})
                </th>
              </tr>
            </thead>
            <tbody>
              {chart.series.map((row) => (
                <tr key={row.week} className="border-t border-line">
                  <th scope="row" className="px-4 py-2 font-normal">
                    {fill(labels.weekLong, { n: row.week })}
                  </th>
                  <td className="px-4 py-2 text-right tabular-nums">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 h-64" role="img" aria-label={chart.summary}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chart.series} margin={{ top: 20, right: 12, bottom: 0, left: -12 }}>
              <CartesianGrid stroke={c.grid} strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="week"
                stroke={c.grid}
                tick={{ fill: c.axis, fontSize: 12 }}
                tickFormatter={(w) => fill(labels.weekShort, { n: w })}
              />
              <YAxis stroke={c.grid} tick={{ fill: c.axis, fontSize: 12 }} width={48} />
              <Tooltip
                contentStyle={{
                  background: c.tooltipBg,
                  border: `1px solid ${c.grid}`,
                  borderRadius: 12,
                  color: c.text,
                }}
                labelStyle={{ color: c.axis }}
                labelFormatter={(w) => fill(labels.weekLong, { n: String(w) })}
                formatter={(v) => [`${v} ${chart.unit}`, chart.seriesLabel]}
              />
              <ReferenceLine
                y={chart.baselineValue}
                stroke={c.baseline}
                strokeDasharray="6 4"
                label={{ value: chart.baselineLabel, fill: c.baseline, fontSize: 12, position: 'insideBottomRight' }}
              />
              {chart.markers.map((m) => (
                <ReferenceLine
                  key={m.week}
                  x={m.week}
                  stroke={c.marker}
                  strokeOpacity={0.6}
                  label={{ value: m.label, fill: c.marker, fontSize: 11, position: 'top' }}
                />
              ))}
              <Line
                type="monotone"
                dataKey="value"
                stroke={c.line}
                strokeWidth={2.5}
                dot={{ r: 3, fill: c.line, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
                isAnimationActive={!prefersReducedMotion}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </figure>
  )
}
