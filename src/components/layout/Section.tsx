import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  heading: string
  intro?: string
  badge?: ReactNode
  children: ReactNode
}

export function Section({ id, heading, intro, badge, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line/40 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id={headingId} className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {heading}
            </h2>
            {badge}
          </div>
          {intro && <p className="mt-3 text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
