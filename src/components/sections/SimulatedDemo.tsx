import { useState } from 'react'
import { sop } from '../../lib/content'
import { Badge } from '../ui/Badge'

const demo = sop.demo

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap gap-x-2">
      <dt className="text-muted">{label}:</dt>
      <dd className="break-all text-cream">{value}</dd>
    </div>
  )
}

function EmailStage() {
  const e = demo.email
  return (
    <article aria-label={e.heading} className="rounded-2xl border border-line bg-surface">
      <dl className="space-y-1 border-b border-line p-5 text-sm">
        <MetaRow label={e.fromLabel} value={e.from} />
        <MetaRow label={e.toLabel} value={e.to} />
        <MetaRow label={e.subjectLabel} value={e.subject} />
        <MetaRow label={e.receivedLabel} value={e.received} />
      </dl>
      <div className="space-y-3 p-5 text-cream/90">
        {e.body.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </article>
  )
}

function ExtractStage() {
  const x = demo.extraction
  return (
    <div>
      <h4 className="font-semibold">{x.heading}</h4>
      <p className="mt-1 text-sm text-muted">{x.intro}</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-surface-2 text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">{x.fieldLabel}</th>
              <th scope="col" className="px-4 py-3 font-medium">{x.valueLabel}</th>
              <th scope="col" className="px-4 py-3 font-medium">{x.sourceLabel}</th>
            </tr>
          </thead>
          <tbody>
            {x.fields.map((f) => (
              <tr key={f.label} className="border-t border-line bg-surface">
                <th scope="row" className="px-4 py-3 font-medium text-violet">{f.label}</th>
                <td className="px-4 py-3 text-cream">{f.value}</td>
                <td className="px-4 py-3">
                  <q className="rounded bg-peach/15 px-1.5 py-0.5 text-peach">{f.source}</q>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-cream/90">{x.missing}</p>
    </div>
  )
}

function DraftStage() {
  const d = demo.draft
  return (
    <article aria-label={d.heading} className="rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
        <dl className="space-y-1 text-sm">
          <MetaRow label={d.toLabel} value={d.to} />
          <MetaRow label={d.subjectLabel} value={d.subject} />
        </dl>
        <p className="rounded-full border border-peach/60 bg-peach/10 px-3 py-1 text-xs font-medium text-peach">
          {d.status}
        </p>
      </div>
      <div className="space-y-4 p-5 text-cream/90">
        <p>{d.greeting}</p>
        <p>{d.intro}</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="py-2 pr-4 font-medium">{d.columns.item}</th>
                <th scope="col" className="py-2 pr-4 font-medium">{d.columns.basis}</th>
                <th scope="col" className="py-2 text-right font-medium">{d.columns.amount}</th>
              </tr>
            </thead>
            <tbody>
              {d.lines.map((l) => (
                <tr key={l.item} className="border-b border-line/60">
                  <td className="py-2 pr-4">{l.item}</td>
                  <td className="py-2 pr-4 text-muted">{l.basis}</td>
                  <td className="py-2 text-right tabular-nums">{l.amount}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2} className="pt-3 pr-4 font-semibold">{d.totalLabel}</th>
                <td className="pt-3 text-right font-semibold tabular-nums text-peach">{d.total}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-muted">
          {d.terms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div>
          {d.signoff.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </div>
      </div>
      <p className="border-t border-line p-5 text-sm text-pink">{d.reviewNote}</p>
    </article>
  )
}

const stageViews = [EmailStage, ExtractStage, DraftStage]

export function SimulatedDemo() {
  const [stage, setStage] = useState(0)
  const last = demo.stages.length - 1
  const StageView = stageViews[stage]

  return (
    <section
      aria-labelledby="demo-heading"
      className="mt-12 rounded-3xl border border-pink/40 bg-ink p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 id="demo-heading" className="text-xl font-semibold">{demo.heading}</h3>
        <Badge kind="simulated" />
        <Badge kind="illustrative" />
      </div>
      <p className="mt-2 text-muted">{demo.intro}</p>

      <ol aria-label={demo.stagesLabel} className="mt-6 grid gap-2 sm:grid-cols-3">
        {demo.stages.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => setStage(i)}
              aria-current={i === stage ? 'step' : undefined}
              className={`w-full rounded-xl border px-4 py-2.5 text-left text-sm font-medium ${
                i === stage
                  ? 'border-peach bg-surface-2 text-cream'
                  : 'border-line bg-surface text-muted hover:text-cream'
              }`}
            >
              {s.label}
            </button>
          </li>
        ))}
      </ol>

      <p aria-live="polite" className="sr-only">
        {demo.stages[stage].status}
      </p>

      <div className="mt-6">
        <StageView />
      </div>

      <div className="mt-6 flex justify-between gap-3">
        <button
          type="button"
          aria-disabled={stage === 0}
          onClick={() => stage > 0 && setStage(stage - 1)}
          className="rounded-full border border-line px-5 py-2 text-sm font-medium text-cream hover:bg-surface aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
        >
          {demo.controls.back}
        </button>
        <button
          type="button"
          onClick={() => setStage(stage < last ? stage + 1 : 0)}
          className="rounded-full bg-peach px-5 py-2 text-sm font-medium text-night hover:bg-pink"
        >
          {stage < last ? demo.controls.next : demo.controls.restart}
        </button>
      </div>
    </section>
  )
}
