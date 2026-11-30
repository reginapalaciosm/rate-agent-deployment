import { fill, roadmap } from '../../lib/content'
import type { Task, WorkStatus } from '../../types/content'

const { labels } = roadmap

export interface WorkStats {
  done: number
  total: number
  status: WorkStatus
}

/** Accent classes per stage (1–4), so each stage keeps one colour everywhere. */
export const stageAccent = [
  { text: 'text-violet', border: 'border-violet/60', bg: 'bg-violet/10', fill: 'bg-violet' },
  { text: 'text-peach', border: 'border-peach/60', bg: 'bg-peach/10', fill: 'bg-peach' },
  { text: 'text-pink', border: 'border-pink/60', bg: 'bg-pink/10', fill: 'bg-pink' },
  { text: 'text-cream', border: 'border-cream/50', bg: 'bg-cream/10', fill: 'bg-cream' },
]

export const pct = (done: number, total: number) => (total === 0 ? 0 : Math.round((done / total) * 100))

const statusStyles: Record<WorkStatus, string> = {
  complete: 'border-violet/60 bg-violet/15 text-violet',
  inProgress: 'border-peach/60 bg-peach/15 text-peach',
  notStarted: 'border-line text-muted',
}

export function StatusChip({ status }: { status: WorkStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${statusStyles[status]}`}
    >
      {status === 'complete' && <span aria-hidden="true">✓</span>}
      {labels.status[status]}
    </span>
  )
}

export function ProgressBar({ value, label, className = '' }: { value: number; label: string; className?: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className={`h-2 overflow-hidden rounded-full bg-surface-2 ${className}`}
    >
      <div className="h-full rounded-full bg-peach transition-[width]" style={{ width: `${value}%` }} />
    </div>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm text-cream/90">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-peach" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function TaskList({
  tasks,
  ticks,
  onToggle,
  legend,
}: {
  tasks: Task[]
  ticks: boolean[]
  onToggle: (index: number) => void
  legend: string
}) {
  return (
    <fieldset>
      <legend className="text-xs font-semibold uppercase tracking-wide text-violet">{legend}</legend>
      <ul className="mt-2 space-y-1.5">
        {tasks.map((t, j) => (
          <li key={t.text}>
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={ticks[j]}
                onChange={() => onToggle(j)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-peach"
              />
              <span className={ticks[j] ? 'text-muted line-through' : 'text-cream/90'}>{t.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}

export const progressText = (s: WorkStats) => fill(labels.progress, { done: s.done, total: s.total })
