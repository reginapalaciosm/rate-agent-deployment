import type { CSSProperties, ReactNode } from 'react'
import { fill, roadmap } from '../../lib/content'
import { stageAccent } from './shared'

const { stages, workstreams, labels, gantt, totalWeeks, currentWeek } = roadmap
const weeks = Array.from({ length: totalWeeks }, (_, i) => i + 1)
const grid: CSSProperties = { gridTemplateColumns: `14rem repeat(${totalWeeks}, minmax(2.25rem, 1fr))` }
const milestoneWeeks = new Set(gantt.milestones.map((m) => m.week))

/** Week-by-week Gantt chart of the workstreams, grouped by stage. The selected stage stays bright. */
export function Gantt({ active }: { active: number }) {
  // Build the rows first so every item gets an explicit grid row (needed for the full-height "today" column).
  const cells: ReactNode[] = []
  let row = 2
  stages.forEach((s, si) => {
    const accent = stageAccent[si % stageAccent.length]
    const dim = active >= 0 && si !== active ? 'opacity-30' : ''
    cells.push(
      <div
        key={`stage-${s.id}`}
        style={{ gridColumn: '1 / -1', gridRow: row }}
        className={`mt-2 border-t border-line pt-2 text-xs font-medium transition-opacity ${accent.text} ${dim}`}
      >
        {fill(labels.stageNumber, { n: s.number })} {s.name}
      </div>,
    )
    row++
    workstreams
      .filter((w) => w.stageId === s.id)
      .forEach((w) => {
        const plannedEnd = Math.max(
          ...weeks.filter((x) => x >= w.startWeek && x <= w.endWeek && !w.bufferWeeks.includes(x)),
        )
        cells.push(
          <div
            key={`name-${w.id}`}
            style={{ gridColumn: 1, gridRow: row }}
            className={`truncate pr-3 text-sm text-cream/90 transition-opacity ${dim}`}
          >
            <span className="mr-1.5 font-mono text-xs text-violet">{fill(labels.workstreamShort, { n: w.number })}</span>
            {w.name}
          </div>,
          <div
            key={`bar-${w.id}`}
            style={{ gridColumn: `${w.startWeek + 1} / ${plannedEnd + 2}`, gridRow: row }}
            className={`relative z-10 my-1 h-4 rounded ${accent.fill} transition-opacity ${dim ? 'opacity-20' : 'opacity-80'}`}
          />,
          ...w.bufferWeeks.map((b) => (
            <div
              key={`buffer-${w.id}-${b}`}
              style={{ gridColumn: b + 1, gridRow: row }}
              className={`bar-buffer relative z-10 my-1 h-4 rounded border border-violet/60 transition-opacity ${dim}`}
            />
          )),
        )
        row++
      })
  })

  return (
    <div className="mt-12">
      <h3 className="text-lg font-semibold">{gantt.heading}</h3>
      <p className="mt-1 text-sm text-muted">{gantt.intro}</p>

      <div aria-hidden="true" className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div className="grid min-w-[40rem] items-center" style={grid}>
          {/* Today column, behind the bars */}
          <div
            style={{ gridColumn: currentWeek + 1, gridRow: `1 / ${row}` }}
            className="h-full self-stretch rounded border-x border-peach/50 bg-peach/10"
          />
          <div style={{ gridColumn: 1, gridRow: 1 }} />
          {weeks.map((w) => (
            <div
              key={w}
              style={{ gridColumn: w + 1, gridRow: 1 }}
              className={`pb-1 text-center text-xs ${w === currentWeek ? 'font-semibold text-peach' : 'text-muted'}`}
            >
              {fill(labels.weekShort, { n: w })}
              {milestoneWeeks.has(w) && <span className="ml-0.5 text-pink">◆</span>}
            </div>
          ))}
          {cells}
        </div>
      </div>

      <ul aria-label={labels.legend.label} className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="bar-buffer h-3 w-6 rounded border border-violet/60" />
          {labels.legend.buffer}
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 border-x border-peach/50 bg-peach/20" />
          {labels.legend.today} ({fill(labels.weekShort, { n: currentWeek })})
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="text-pink">◆</span>
          {labels.legend.milestone}:{' '}
          {gantt.milestones.map((m) => `${m.label} (${fill(labels.weekShort, { n: m.week })})`).join(', ')}
        </li>
      </ul>

      {/* Same information as a table for screen readers */}
      <div className="sr-only">
      <table>
        <caption>{gantt.tableCaption}</caption>
        <thead>
          <tr>
            <th scope="col">{gantt.columns.workstream}</th>
            <th scope="col">{gantt.columns.stage}</th>
            <th scope="col">{gantt.columns.weeks}</th>
          </tr>
        </thead>
        <tbody>
          {workstreams.map((w) => (
            <tr key={w.id}>
              <th scope="row">{w.name}</th>
              <td>{stages.find((s) => s.id === w.stageId)?.name}</td>
              <td>{w.weeks}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  )
}
