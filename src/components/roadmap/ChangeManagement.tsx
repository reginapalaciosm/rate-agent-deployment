import { fill, roadmap } from '../../lib/content'
import { stageAccent } from './shared'

const { stages, labels, changeManagement } = roadmap

/** Cross-stage strip: the change management focus in each of the four stages. */
export function ChangeManagement() {
  return (
    <div className="mt-12">
      <h3 className="text-lg font-semibold">{changeManagement.heading}</h3>
      <p className="mt-1 text-sm text-muted">{changeManagement.intro}</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.id} className="rounded-xl border border-line bg-surface p-4">
            <span className={`block text-xs ${stageAccent[i % stageAccent.length].text}`}>
              {fill(labels.stageNumber, { n: s.number })} · {s.name}
            </span>
            <span className="mt-1 block font-medium text-cream">{s.changeManagement.title}</span>
            <span className="mt-1 block text-sm text-cream/80">{s.changeManagement.text}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-xl border border-line bg-ink px-4 py-3 text-sm text-cream">
        <span aria-hidden="true" className="mr-2 text-pink">❝</span>
        {changeManagement.keyMessage}
      </p>
    </div>
  )
}
