import { site } from '../../lib/content'

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-peach focus:px-4 focus:py-2 focus:font-medium focus:text-night"
    >
      {site.skipLink}
    </a>
  )
}
