import siteJson from '../content/site.json'
import heroJson from '../content/hero.json'
import roadmapJson from '../content/roadmap.json'
import sopJson from '../content/sop.json'
import kpisJson from '../content/kpis.json'
import risksJson from '../content/risks.json'
import contactJson from '../content/contact.json'
import type {
  ContactContent,
  HeroContent,
  KpiContent,
  RiskContent,
  RoadmapContent,
  SiteContent,
  SopContent,
} from '../types/content'

// Typed entry point for all page text. Components import from here only.
export const site: SiteContent = siteJson
export const hero: HeroContent = heroJson
export const roadmap: RoadmapContent = roadmapJson
export const sop: SopContent = sopJson
export const kpis: KpiContent = kpisJson
export const risks: RiskContent = risksJson
export const contact: ContactContent = contactJson

/** Fills {placeholders} in a content string, e.g. fill('Phase {n}', { n: 2 }). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  )
}
