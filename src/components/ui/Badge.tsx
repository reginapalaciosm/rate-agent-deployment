import { site } from '../../lib/content'

type BadgeKind = 'illustrative' | 'simulated' | 'proposed'

const styles: Record<BadgeKind, string> = {
  illustrative: 'border-violet/50 bg-violet/10 text-violet',
  simulated: 'border-pink/60 bg-pink/10 text-pink',
  proposed: 'border-peach/60 bg-peach/10 text-peach',
}

/** The only place the required disclaimer labels are rendered. */
export function Badge({ kind }: { kind: BadgeKind }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[kind]}`}
    >
      {site.labels[kind]}
    </span>
  )
}
