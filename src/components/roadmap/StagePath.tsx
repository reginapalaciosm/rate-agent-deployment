import { Fragment } from 'react'
import { fill, roadmap } from '../../lib/content'
import { stageAccent } from './shared'

const { stages, labels } = roadmap

/** The four stages as a connected path. Each ◆ between stages is an exit gate. Clicking a stage opens or closes its detail. */
export function StagePath({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  return (
    <div className="flex flex-col items-stretch md:flex-row md:items-center">
      {stages.map((s, i) => {
        const selected = i === active
        const accent = stageAccent[i % stageAccent.length]
        return (
          <Fragment key={s.id}>
            <button
              type="button"
              aria-expanded={selected}
              aria-controls="stage-panel"
              onClick={() => onSelect(selected ? -1 : i)}
              className={`rounded-full border px-5 py-2.5 text-center transition-colors md:shrink-0 ${
                selected
                  ? `${accent.fill} border-transparent text-night`
                  : 'border-line bg-surface text-cream hover:border-violet'
              }`}
            >
              <span className="block text-xs opacity-80">{fill(labels.stageNumber, { n: s.number })}</span>
              <span className="block font-medium">{s.name}</span>
              <span className={`block text-xs ${selected ? 'text-ink' : 'text-muted'}`}>{s.weeks}</span>
            </button>
            {i < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="relative mx-auto h-6 border-l border-dashed border-violet-deep md:mx-0 md:h-0 md:min-w-6 md:flex-1 md:border-l-0 md:border-t"
              >
                <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-peach" />
              </span>
            )}
          </Fragment>
        )
      })}
    </div>
  )
}
