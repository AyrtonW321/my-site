import { describe, expect, it } from 'vitest'
import indexHtml from '../../index.html?raw'
import sitemap from '../../public/sitemap.xml?raw'
import { experience } from './experience'
import { profile } from './profile'
import { projects } from './projects'

const strings = (v: unknown): string[] =>
  typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []

describe('content integrity (always on)', () => {
  it('has unique kebab-case project slugs', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('points every showcase slug at an existing browsable project', () => {
    expect(profile.showcase.length).toBeGreaterThan(0)
    const bySlug = new Map(projects.map((p) => [p.slug, p]))
    for (const slug of profile.showcase) {
      const match = bySlug.get(slug)
      expect(match, slug).toBeDefined()
      expect(match?.status, slug).not.toBe('planned')
    }
    for (const slug of profile.showcaseLeads) expect(profile.showcase).toContain(slug)
  })

  it('keeps index.html meta tags in sync with the profile', () => {
    // Static tags exist for crawlers and link previews, which do not run JS.
    const occurrences = indexHtml.split(profile.description).length - 1
    expect(occurrences).toBe(3) // description, og:description, twitter:description
  })

  it('lists every browsable project in the sitemap', () => {
    for (const p of projects.filter((p) => p.status !== 'planned')) {
      expect(sitemap, p.slug).toContain(`/projects/${p.slug}<`)
    }
  })

  it('gives every browsable project a summary and a year', () => {
    for (const p of projects.filter((p) => p.status !== 'planned')) {
      expect(p.summary, p.slug).toBeTruthy()
      expect(p.year, p.slug).toBeDefined()
    }
  })

  it('points the Now card at a real previous role', () => {
    expect(experience.map((e) => e.id)).toContain(profile.now.previousRole)
  })

  it('has unique experience ids', () => {
    const ids = experience.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('ships no placeholder text', () => {
    const all = strings([profile, projects, experience])
    for (const s of all) expect(s).not.toMatch(/placeholder|lorem|TODO/i)
  })
})

// Run with `npm run test:launch` (vitest --mode launch).
describe.skipIf(import.meta.env.MODE !== 'launch')('launch gate', () => {
  it('gives every done/wip project a thumbnail', () => {
    for (const p of projects.filter((p) => p.status !== 'planned')) {
      expect(p.thumbnail, p.slug).toBeTruthy()
    }
  })

  it('has a LinkedIn URL', () => {
    expect(profile.links.linkedin).toMatch(/^https:\/\/(www\.)?linkedin\.com\//)
  })

  it('has the résumé files', () => {
    expect(Object.keys(import.meta.glob('/public/resume.{pdf,png}'))).toHaveLength(2)
  })
})
