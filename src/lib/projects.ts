import { profile } from '../content/profile'
import { projects } from '../content/projects'
import type { Project, ProjectKind } from '../content/types'

export const PROJECT_KINDS: readonly ProjectKind[] = [
  'ai-tools',
  'data-ml',
  'web',
  'games',
  'hardware',
]

export const PROJECT_KIND_LABELS: Record<ProjectKind, string> = {
  'ai-tools': 'AI tools',
  'data-ml': 'Data and ML',
  web: 'Web',
  games: 'Games',
  hardware: 'Hardware',
}

export type StatusFilter = 'all' | 'finished' | 'in-progress'
export type TypeFilter = 'all' | ProjectKind

export interface ProjectFilters {
  status: StatusFilter
  type: TypeFilter
}

export const STATUS_FILTER_OPTIONS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'finished', label: 'Finished' },
  { value: 'in-progress', label: 'In progress' },
]

export const TYPE_FILTER_OPTIONS: readonly { value: TypeFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...PROJECT_KINDS.map((kind) => ({ value: kind, label: PROJECT_KIND_LABELS[kind] })),
]

/** Projects featured in the homepage carousel, in display order. */
export function getShowcase(
  slugs: readonly string[] = profile.showcase,
  list: readonly Project[] = projects,
): Project[] {
  const bySlug = new Map(list.filter((p) => p.status !== 'planned').map((p) => [p.slug, p]))
  return slugs.flatMap((slug) => {
    const match = bySlug.get(slug)
    return match ? [match] : []
  })
}

/** Index of the card the carousel opens on; the middle, so there is a neighbour on each side. */
export const openingIndex = (count: number) => Math.max(0, Math.floor((count - 1) / 2))

/** Shuffles the showcase and puts a randomly picked lead project where the carousel opens. */
export function shuffleShowcase(
  list: readonly Project[] = getShowcase(),
  leads: readonly string[] = profile.showcaseLeads,
  random: () => number = Math.random,
): Project[] {
  const shuffled = list
    .map((project) => ({ project, key: random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ project }) => project)
  const from = shuffled.findIndex((p) => leads.includes(p.slug))
  if (from !== -1) shuffled.splice(openingIndex(list.length), 0, ...shuffled.splice(from, 1))
  return shuffled
}

export const getListed = (list: readonly Project[] = projects) =>
  list.filter((p) => p.status !== 'planned')

export const getPlanned = (list: readonly Project[] = projects) =>
  list.filter((p) => p.status === 'planned')

/** Planned projects have no detail page. */
export const getBySlug = (slug: string | undefined, list: readonly Project[] = projects) =>
  list.find((p) => p.slug === slug && p.status !== 'planned')

/** "WIP" replaces the year while a project is in progress. */
export const projectBadge = (p: Project) =>
  p.status === 'wip' ? 'WIP' : p.year === undefined ? '' : String(p.year)

/** The next listed project after `slug`, wrapping around; undefined when there is nothing else to show. */
export function getNext(slug: string, list: readonly Project[] = projects) {
  const listed = getListed(list)
  const i = listed.findIndex((p) => p.slug === slug)
  if (i === -1 || listed.length < 2) return undefined
  return listed[(i + 1) % listed.length]
}

export const statusLabel = (p: Project) =>
  ({ done: 'Completed', wip: 'In progress', planned: 'Planned' })[p.status]

export const kindLabel = (kind: ProjectKind) => PROJECT_KIND_LABELS[kind]

const VALID_STATUS = new Set<string>(['finished', 'in-progress'])
const VALID_TYPES = new Set<string>(PROJECT_KINDS)

export function parseProjectFilters(params: URLSearchParams): ProjectFilters {
  const rawStatus = params.get('status')
  const rawType = params.get('type')
  return {
    status: rawStatus && VALID_STATUS.has(rawStatus) ? (rawStatus as StatusFilter) : 'all',
    type: rawType && VALID_TYPES.has(rawType) ? (rawType as TypeFilter) : 'all',
  }
}

export function serializeProjectFilters(filters: ProjectFilters): URLSearchParams {
  const next = new URLSearchParams()
  if (filters.status !== 'all') next.set('status', filters.status)
  if (filters.type !== 'all') next.set('type', filters.type)
  return next
}

export function filterProjects(list: readonly Project[], filters: ProjectFilters): Project[] {
  return getListed(list).filter((project) => {
    if (filters.status === 'finished' && project.status !== 'done') return false
    if (filters.status === 'in-progress' && project.status !== 'wip') return false
    if (filters.type !== 'all' && project.kind !== filters.type) return false
    return true
  })
}
