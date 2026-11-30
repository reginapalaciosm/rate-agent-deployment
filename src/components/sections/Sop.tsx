import { sop } from '../../lib/content'
import { Section } from '../layout/Section'
import { SimulatedDemo } from './SimulatedDemo'

export function Sop() {
  const { labels } = sop
  return (
    <Section id={sop.id} heading={sop.heading} intro={sop.intro}>
      <ol className="space-y-3">
        {sop.steps.map((step, i) => (
          <li key={step.title}>
            <details className="group rounded-2xl border border-line bg-surface open:border-violet/60">
              <summary className="flex cursor-pointer list-none items-start gap-4 rounded-2xl p-5 hover:bg-surface-2">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-deep text-sm font-semibold text-cream"
                >
                  {i + 1}
                </span>
                <span className="flex-1">
                  <span className="block font-medium text-cream">{step.title}</span>
                  <span className="mt-1 block text-sm text-muted">{step.summary}</span>
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="mt-1 h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                >
                  <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </summary>
              <dl className="grid gap-4 border-t border-line px-5 py-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-semibold text-violet">{labels.owner}</dt>
                  <dd className="mt-1 text-cream/90">{step.owner}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-violet">{labels.tools}</dt>
                  <dd className="mt-1 text-cream/90">{step.tools}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-pink">{labels.escalate}</dt>
                  <dd className="mt-1 text-cream/90">{step.escalateWhen}</dd>
                </div>
              </dl>
            </details>
          </li>
        ))}
      </ol>

      <SimulatedDemo />
    </Section>
  )
}
