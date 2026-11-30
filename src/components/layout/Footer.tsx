import { site } from '../../lib/content'

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-10">
      <div className="mx-auto max-w-6xl space-y-1 px-4 text-sm text-muted sm:px-6">
        {site.footer.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </footer>
  )
}
