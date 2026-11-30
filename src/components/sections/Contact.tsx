import { contact } from '../../lib/content'
import { Section } from '../layout/Section'

export function Contact() {
  const links = contact.links.filter((l) => l.href.trim() !== '')
  return (
    <Section id={contact.id} heading={contact.heading} intro={contact.intro || undefined}>
      {links.length > 0 ? (
        <ul className="flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="inline-block rounded-full border border-line px-5 py-2.5 font-medium text-cream hover:bg-surface"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed border-line p-6 text-muted">{contact.placeholder}</p>
      )}
    </Section>
  )
}
