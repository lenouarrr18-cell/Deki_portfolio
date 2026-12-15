import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { categories, projects, type Category } from '../data/projects'
import { useRepos } from '../hooks/useGithub'
import { cn } from '../lib/utils'
import { ProjectCard } from './ProjectCard'
import { Section } from './Section'

type Filter = 'all' | Category
type Sort = 'featured' | 'recent'

export function Projects({ onOpen }: { onOpen: (slug: string) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<Sort>('featured')
  const [q, setQ] = useState('')
  const { data: live } = useRepos()

  const tabs: { id: Filter; label: string; n: number }[] = [
    { id: 'all', label: 'Tous', n: projects.length },
    ...(Object.keys(categories) as Category[]).map((c) => ({ id: c, label: categories[c], n: projects.filter((p) => p.category === c).length })),
  ]

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const out = projects.filter((p) =>
      (filter === 'all' || p.category === filter) &&
      (!needle || [p.title, p.tagline, ...p.stack, ...p.platforms].join(' ').toLowerCase().includes(needle)),
    )
    return sort === 'recent'
      ? [...out].sort((a, b) => b.updated.localeCompare(a.updated))
      : [...out].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  }, [filter, q, sort])

  return (
    <Section id="projets" eyebrow="01 — Projets" title={<>Des produits complets, <span className="text-gradient">du concept à la release</span></>}
      intro="Jeux 3D multijoueurs, apps mobiles publiables et plateformes métier temps réel. Cliquez sur un projet pour le détail technique. Les données des dépôts publics sont chargées en direct depuis GitHub.">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center">
        <LayoutGroup id="filters">
          <div role="tablist" className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:w-fit sm:rounded-full sm:border sm:border-line sm:bg-surface sm:p-1">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={filter === t.id} onClick={() => setFilter(t.id)}
                className={cn('relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors', filter === t.id ? 'text-bg' : 'text-muted hover:text-fg')}>
                {filter === t.id && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-fg" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{t.label} <span className="font-mono text-xs opacity-60">{t.n}</span></span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <div className="flex gap-2 lg:ml-auto">
          <label className="flex flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm focus-within:border-brand/60 lg:w-72">
            <Search className="size-4 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher : Flutter, Three.js, PSP…" className="w-full bg-transparent outline-none placeholder:text-muted" />
            {q && <button onClick={() => setQ('')} aria-label="Effacer"><X className="size-4 text-muted" /></button>}
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Trier"
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted outline-none">
            <option value="featured">À la une</option>
            <option value="recent">Plus récents</option>
          </select>
        </div>
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} p={p} live={live?.get(p.repo.toLowerCase())} onOpen={() => onOpen(p.slug)}
              large={sort === 'featured' && filter === 'all' && !q && i === 0} />
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="py-20 text-center text-muted">Aucun projet ne correspond à « {q} ».</p>}
    </Section>
  )
}
