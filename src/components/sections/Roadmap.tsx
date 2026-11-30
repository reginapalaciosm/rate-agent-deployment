import { useState } from 'react'
import { fill, roadmap } from '../../lib/content'
import type { WorkStatus } from '../../types/content'
import { Section } from '../layout/Section'
import { Badge } from '../ui/Badge'
import { StagePath } from '../roadmap/StagePath'
import { Gantt } from '../roadmap/Gantt'
import { StageDetail } from '../roadmap/StageDetail'
import { ChangeManagement } from '../roadmap/ChangeManagement'
import { ImprovementLoop } from '../roadmap/ImprovementLoop'
import type { WorkStats } from '../roadmap/shared'

const { workstreams, labels, currentWeek } = roadmap

const initialTicks = () => workstreams.map((w) => w.activities.map((a) => a.done))

export function Roadmap() {
  const [ticks, setTicks] = useState(initialTicks)
  // -1 = no stage open; the page starts with every stage closed.
  const [active, setActive] = useState(-1)

  // Status follows the ticked tasks, so it updates as visitors tick boxes.
  const stats: WorkStats[] = workstreams.map((w, i) => {
    const done = ticks[i].filter(Boolean).length
    const total = w.activities.length
    const inWindow = currentWeek >= w.startWeek && currentWeek <= w.endWeek
    const status: WorkStatus = done === total ? 'complete' : done > 0 || inWindow ? 'inProgress' : 'notStarted'
    return { done, total, status }
  })

  const toggle = (wsIndex: number, taskIndex: number) =>
    setTicks((prev) =>
      prev.map((row, i) => (i === wsIndex ? row.map((v, j) => (j === taskIndex ? !v : v)) : row)),
    )

  return (
    <Section
      id={roadmap.id}
      heading={roadmap.heading}
      intro={roadmap.intro}
      badge={
        <>
          <Badge kind="proposed" />
          <Badge kind="illustrative" />
        </>
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p>
          {fill(labels.todayNote, { n: currentWeek })} {labels.resetNote}
        </p>
        <button
          type="button"
          onClick={() => setTicks(initialTicks())}
          className="rounded-full border border-line px-3 py-1.5 hover:border-violet hover:text-cream"
        >
          {labels.reset}
        </button>
      </div>

      <StagePath active={active} onSelect={setActive} />
      {active >= 0 ? (
        <StageDetail active={active} ticks={ticks} stats={stats} onToggle={toggle} />
      ) : (
        <p className="mt-5 text-center text-sm text-muted">{labels.selectHint}</p>
      )}
      <Gantt active={active} />
      <ChangeManagement />
      <ImprovementLoop />
    </Section>
  )
}
