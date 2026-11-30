import { fill, roadmap } from '../../lib/content'
import { BulletList, StatusChip, TaskList, stageAccent, type WorkStats } from './shared'

const { stages, workstreams, labels, rollout } = roadmap

/** One stage with its workstreams, activities, deliverables and exit gate. Shown when a stage is selected. */
export function StageDetail({
  active,
  ticks,
  stats,
  onToggle,
}: {
  active: number
  ticks: boolean[][]
  stats: WorkStats[]
  onToggle: (workstreamIndex: number, taskIndex: number) => void
}) {
  const stage = stages[active]
  const accent = stageAccent[active % stageAccent.length]
  const items = workstreams
    .map((w, i) => ({ w, i }))
    .filter(({ w }) => w.stageId === stage.id)

  return (
    <div id="stage-panel" className="mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-8">
      <p className={`text-sm ${accent.text}`}>
        {fill(labels.stageNumber, { n: stage.number })} · {stage.weeks}
      </p>
      <h3 className="mt-1 text-xl font-semibold">
        {stage.name} <span className="font-normal text-muted">· {stage.tagline}</span>
      </h3>
      <p className="mt-3 max-w-3xl text-cream/90">
        <span className="font-medium text-violet">{labels.objective}: </span>
        {stage.objective}
      </p>
      <p className="mt-3 max-w-3xl text-sm text-muted">{stage.note}</p>

      <h4 className="mt-8 text-sm font-semibold uppercase tracking-wide text-violet">{labels.workstreams}</h4>
      <ul className="mt-3 grid gap-4 md:grid-cols-2">
        {items.map(({ w, i }) => (
          <li key={w.id} className="rounded-xl border border-line bg-ink p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p>
                <span className="mr-2 font-mono text-xs text-violet">{fill(labels.workstreamShort, { n: w.number })}</span>
                <span className="font-medium text-cream">{w.name}</span>
                <span className="block text-xs text-muted">{w.weeks}</span>
              </p>
              <StatusChip status={stats[i].status} />
            </div>
            <div className="mt-4 space-y-4">
              <TaskList
                tasks={w.activities}
                ticks={ticks[i]}
                onToggle={(j) => onToggle(i, j)}
                legend={labels.activities}
              />
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wide text-violet">{labels.deliverables}</h5>
                <BulletList items={w.deliverables} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-xl border border-peach/40 bg-peach/5 p-5">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-peach">
          <span aria-hidden="true">◆ </span>
          {labels.gate}
        </h4>
        <p className="mt-2 text-sm text-cream/90">{stage.gate}</p>
      </div>

      {stage.id === 'scale' && (
        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-violet">{rollout.heading}</h4>
          <p className="mt-1 text-sm text-muted">{rollout.intro}</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-2 text-muted">
                <tr>
                  <th scope="col" className="px-4 py-2 font-medium">{rollout.columns.wave}</th>
                  <th scope="col" className="px-4 py-2 font-medium">{rollout.columns.weeks}</th>
                  <th scope="col" className="px-4 py-2 font-medium">{rollout.columns.branches}</th>
                </tr>
              </thead>
              <tbody>
                {rollout.waves.map((w) => (
                  <tr key={w.name} className="border-t border-line">
                    <th scope="row" className="px-4 py-2 font-medium text-cream">{w.name}</th>
                    <td className="whitespace-nowrap px-4 py-2 text-cream/90">{w.weeks}</td>
                    <td className="px-4 py-2 text-cream/90">{w.branches}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
