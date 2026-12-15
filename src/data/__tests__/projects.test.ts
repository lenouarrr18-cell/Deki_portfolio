import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { projects, statuses, categories } from '../projects'

describe('données des projets', () => {
  it('a des identifiants uniques', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it.each(projects.map((p) => [p.slug, p] as const))('%s : images présentes dans public/', (_, p) => {
    for (const img of [p.cover, p.icon, ...(p.gallery ?? [])].filter(Boolean) as string[]) {
      expect(existsSync(resolve(__dirname, '../../../public', img)), img).toBe(true)
    }
  })

  it.each(projects.map((p) => [p.slug, p] as const))('%s : champs cohérents', (_, p) => {
    expect(p.started <= p.updated).toBe(true)
    expect(Number.isNaN(Date.parse(p.started))).toBe(false)
    expect(statuses[p.status]).toBeDefined()
    expect(categories[p.category]).toBeDefined()
    expect(p.metrics).toHaveLength(3)
    expect(p.highlights.length).toBeGreaterThanOrEqual(3)
    expect(p.accent).toMatch(/^#[0-9a-f]{6}$/i)
  })
})
