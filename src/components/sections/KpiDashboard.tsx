import { kpis } from '../../lib/content'
import { Section } from '../layout/Section'
import { Badge } from '../ui/Badge'
import { TrendChart } from '../charts/TrendChart'

// Column layout by number of tiles, so rows never end with a single lonely tile.
const tileGrid: Record<number, string> = {
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  5: 'sm:grid-cols-3 lg:grid-cols-5',
}

export function KpiDashboard() {
  return (
    <Section id={kpis.id} heading={kpis.heading} intro={kpis.intro} badge={<Badge kind="illustrative" />}>
      <ul aria-label={kpis.tilesLabel} className={`grid gap-4 ${tileGrid[kpis.tiles.length] ?? 'sm:grid-cols-2 lg:grid-cols-4'}`}>
        {kpis.tiles.map((tile) => (
          <li key={tile.id} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm text-muted">{tile.label}</p>
            <p className="mt-2 text-3xl font-semibold text-peach">{tile.value}</p>
            <p className="mt-1 text-sm text-violet">{tile.comparison}</p>
            <p className="mt-3 text-sm text-cream/80">{tile.note}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {kpis.charts.map((chart) => (
          <TrendChart key={chart.id} chart={chart} labels={kpis.labels} />
        ))}
      </div>
    </Section>
  )
}
