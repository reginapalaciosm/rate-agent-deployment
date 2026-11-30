// Shapes of the JSON files in src/content. If a content file drifts from
// these types, `npm run build` fails instead of the page breaking silently.

export interface SiteContent {
  meta: { title: string; description: string }
  brand: string
  skipLink: string
  menu: { label: string; open: string; close: string }
  nav: { id: string; label: string }[]
  labels: { illustrative: string; simulated: string; proposed: string }
  footer: { lines: string[] }
}

export interface HeroContent {
  eyebrow: string
  title: string
  summary: string
  statsLabel: string
  stats: { value: string; label: string }[]
  ctas: { label: string; href: string; primary: boolean }[]
}

export interface Task {
  text: string
  done: boolean
}

export type WorkStatus = 'complete' | 'inProgress' | 'notStarted'

export interface Stage {
  id: string
  number: number
  name: string
  tag: string
  tagline: string
  weeks: string
  objective: string
  note: string
  gate: string
  changeManagement: { title: string; text: string }
}

export interface Workstream {
  id: string
  number: number
  stageId: string
  name: string
  weeks: string
  startWeek: number
  endWeek: number
  bufferWeeks: number[]
  activities: Task[]
  deliverables: string[]
  responsible: string
  supporting: string[]
  dependsOn: string[]
  dependencies: string[]
}

export interface RoadmapContent {
  id: string
  heading: string
  intro: string
  stagesLabel: string
  totalWeeks: number
  currentWeek: number
  labels: {
    stageNumber: string
    workstreamShort: string
    objective: string
    workstreams: string
    activities: string
    deliverables: string
    selectHint: string
    gate: string
    responsible: string
    supporting: string
    dependsOn: string
    dependencies: string
    progress: string
    stageProgress: string
    overall: string
    todayNote: string
    resetNote: string
    reset: string
    waitingOn: string
    weekShort: string
    weekNumber: string
    today: string
    rowLabel: string
    status: Record<WorkStatus, string>
    legend: { label: string; planned: string; buffer: string; today: string; milestone: string }
  }
  stages: Stage[]
  workstreams: Workstream[]
  rollout: {
    heading: string
    intro: string
    columns: { wave: string; weeks: string; branches: string }
    waves: { name: string; weeks: string; branches: string }[]
  }
  changeManagement: { heading: string; intro: string; keyMessage: string }
  loop: { heading: string; intro: string; steps: { title: string; text: string }[]; repeat: string }
  gantt: {
    heading: string
    intro: string
    milestones: { week: number; label: string }[]
    tableCaption: string
    columns: { workstream: string; stage: string; weeks: string }
  }
}

export interface SopStep {
  title: string
  summary: string
  owner: string
  tools: string
  escalateWhen: string
}

export interface DemoContent {
  heading: string
  intro: string
  stagesLabel: string
  stages: { id: string; label: string; status: string }[]
  controls: { back: string; next: string; restart: string }
  email: {
    heading: string
    fromLabel: string
    from: string
    toLabel: string
    to: string
    subjectLabel: string
    subject: string
    receivedLabel: string
    received: string
    body: string[]
  }
  extraction: {
    heading: string
    intro: string
    fieldLabel: string
    valueLabel: string
    sourceLabel: string
    fields: { label: string; value: string; source: string }[]
    missing: string
  }
  draft: {
    heading: string
    status: string
    toLabel: string
    to: string
    subjectLabel: string
    subject: string
    greeting: string
    intro: string
    columns: { item: string; basis: string; amount: string }
    lines: { item: string; basis: string; amount: string }[]
    totalLabel: string
    total: string
    terms: string[]
    signoff: string[]
    reviewNote: string
  }
}

export interface SopContent {
  id: string
  heading: string
  intro: string
  labels: { owner: string; tools: string; escalate: string }
  steps: SopStep[]
  demo: DemoContent
}

export interface KpiChart {
  id: string
  title: string
  description: string
  summary: string
  seriesLabel: string
  unit: string
  baselineValue: number
  baselineLabel: string
  markers: { week: number; label: string }[]
  series: { week: number; value: number }[]
}

export interface KpiLabels {
  showTable: string
  showChart: string
  weekColumn: string
  weekShort: string
  weekLong: string
}

export interface KpiContent {
  id: string
  heading: string
  intro: string
  tilesLabel: string
  tiles: { id: string; label: string; value: string; comparison: string; note: string }[]
  labels: KpiLabels
  charts: KpiChart[]
}

export interface RiskContent {
  id: string
  heading: string
  intro: string
  gate: {
    title: string
    text: string
    emailLabel: string
    emailSubject: string
    linkedinLabel: string
  }
}

export interface ContactContent {
  id: string
  heading: string
  intro: string
  placeholder: string
  links: { label: string; href: string }[]
}
