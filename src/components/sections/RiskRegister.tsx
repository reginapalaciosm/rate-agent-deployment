import { contact, risks } from '../../lib/content'
import { Section } from '../layout/Section'

// The real risk register is kept private. Only decorative placeholder shapes sit behind the blur,
// so nothing readable is published in the page or its code.
const cellShades = [
  'bg-peach/15', 'bg-pink/25', 'bg-pink/40',
  'bg-violet/10', 'bg-peach/15', 'bg-pink/25',
  'bg-violet/10', 'bg-violet/10', 'bg-peach/15',
]
const cellDots = [['bg-pink'], ['bg-violet', 'bg-peach', 'bg-peach', 'bg-pink', 'bg-cream'], ['bg-peach', 'bg-peach'], ['bg-pink'], ['bg-pink', 'bg-cream', 'bg-cream'], ['bg-violet'], [], [], []]
const rows = [
  ['w-4/5', 'bg-pink', 'bg-pink', 'w-full'],
  ['w-2/3', 'bg-peach', 'bg-pink', 'w-5/6'],
  ['w-11/12', 'bg-peach', 'bg-peach', 'w-3/4'],
  ['w-3/4', 'bg-violet', 'bg-pink', 'w-11/12'],
  ['w-3/5', 'bg-peach', 'bg-peach', 'w-2/3'],
]

function Placeholder() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none opacity-75 blur-[6px]">
      <div className="flex flex-wrap items-start gap-6">
        <div className="grid w-full max-w-sm grid-cols-3 gap-1">
          {cellShades.map((shade, i) => (
            <div key={i} className={`flex h-20 flex-wrap content-start gap-1 rounded-lg p-2 ${shade}`}>
              {cellDots[i].map((dot, j) => (
                <span key={j} className={`h-4 w-9 rounded-full ${dot}`} />
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-wrap gap-2">
          <span className="h-7 w-20 rounded-full bg-peach" />
          <span className="h-7 w-28 rounded-full border border-line" />
          <span className="h-7 w-32 rounded-full border border-line" />
          <span className="h-7 w-24 rounded-full border border-line" />
        </div>
      </div>
      <div className="mt-6">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[2fr_1fr_1fr_3fr] gap-4 border-t border-line py-3">
            <span className={`h-2.5 rounded bg-line ${r[0]}`} />
            <span className={`h-2.5 w-1/2 rounded ${r[1]}`} />
            <span className={`h-2.5 w-1/2 rounded ${r[2]}`} />
            <span className={`h-2.5 rounded bg-line ${r[3]}`} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function RiskRegister() {
  const { gate } = risks
  const email = contact.links.find((l) => l.href.startsWith('mailto:'))?.href
  const linkedin = contact.links.find((l) => l.href.includes('linkedin.com'))?.href
  const mailto = email ? `${email}?subject=${encodeURIComponent(gate.emailSubject)}` : undefined

  return (
    <Section id={risks.id} heading={risks.heading} intro={risks.intro}>
      <div className="relative min-h-[28rem] overflow-hidden rounded-2xl">
        <Placeholder />
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="max-w-md rounded-2xl border border-violet-deep bg-surface px-6 py-7 text-center shadow-2xl shadow-night sm:px-8">
            <h3 className="text-xl font-semibold text-cream">{gate.title}</h3>
            <p className="mt-3 text-cream/85">{gate.text}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {mailto && (
                <a
                  href={mailto}
                  className="rounded-full bg-peach px-5 py-2.5 text-sm font-medium text-night hover:bg-pink"
                >
                  {gate.emailLabel}
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-5 py-2.5 text-sm text-cream hover:border-violet"
                >
                  {gate.linkedinLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
