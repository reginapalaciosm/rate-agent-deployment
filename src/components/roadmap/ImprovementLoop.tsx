import { roadmap } from '../../lib/content'

const { loop } = roadmap

/** The feedback loop that runs around all four stages. */
export function ImprovementLoop() {
  return (
    <div className="mt-10">
      <h3 className="text-lg font-semibold">
        <span aria-hidden="true" className="mr-2 text-violet">↻</span>
        {loop.heading}
      </h3>
      <p className="mt-1 max-w-3xl text-sm text-muted">{loop.intro}</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {loop.steps.map((step, i) => (
          <li key={step.title} className="relative rounded-xl border border-line bg-surface p-4">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-deep text-xs font-semibold text-cream"
              >
                {i + 1}
              </span>
              <span className="font-medium text-cream">{step.title}</span>
            </span>
            <span className="mt-2 block text-sm text-cream/80">{step.text}</span>
            {i < loop.steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-violet lg:block"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-violet">
        <span aria-hidden="true">↺ </span>
        {loop.repeat}
      </p>
    </div>
  )
}
