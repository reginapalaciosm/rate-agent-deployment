import { hero } from '../../lib/content'
import { Badge } from '../ui/Badge'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-stars pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
        <p className="text-sm font-medium uppercase tracking-widest text-peach">{hero.eyebrow}</p>
        <h1
          id="hero-heading"
          className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
        >
          {hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{hero.summary}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {hero.ctas.map((cta) => (
            <a
              key={cta.href}
              href={cta.href}
              className={
                cta.primary
                  ? 'rounded-full bg-peach px-5 py-2.5 font-medium text-night hover:bg-pink'
                  : 'rounded-full border border-line px-5 py-2.5 font-medium text-cream hover:bg-surface'
              }
            >
              {cta.label}
            </a>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h2 className="text-sm font-medium text-muted">{hero.statsLabel}</h2>
            <Badge kind="illustrative" />
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse justify-end rounded-2xl border border-line bg-surface/70 p-5 backdrop-blur"
              >
                <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                <dd className="text-3xl font-semibold text-cream">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
