import { motion } from 'motion/react'
import { ArrowUpRight, GitCommitHorizontal, Lock, Star } from 'lucide-react'
import type { MouseEvent } from 'react'
import { categories, type Project } from '../data/projects'
import type { GhRepo } from '../hooks/useGithub'
import { cn, timeAgo } from '../lib/utils'
import { ProjectVisual } from './ProjectVisual'
import { StatusBadge } from './StatusBadge'

export function ProjectCard({ p, live, onOpen, large }: { p: Project; live?: GhRepo; onOpen: () => void; large?: boolean }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const updated = live?.pushed_at ?? p.updated

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMove}
      onClick={onOpen}
      style={{ ['--accent' as string]: p.accent }}
      className={cn('group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-[color:var(--accent)]/40', large && 'md:col-span-2 md:flex-row')}
    >
      <div className="spotlight pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className={cn('relative aspect-[16/9] overflow-hidden', large && 'md:aspect-auto md:w-[58%]')}>
        <div className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <ProjectVisual p={p} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <StatusBadge status={p.status} overlay />
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur">{p.version}</span>
      </div>

      <div className={cn('relative z-20 flex flex-1 flex-col p-6', large && 'md:p-8')}>
        <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span style={{ color: p.accent }}>{categories[p.category]}</span><span>·</span><span>{p.platforms.slice(0, 3).join(' / ')}</span>
        </div>
        <h3 className={cn('font-display font-semibold tracking-tight', large ? 'text-3xl' : 'text-2xl')}>
          <span className="mr-2">{p.emoji}</span>{p.title}
        </h3>
        <p className="mt-2 text-muted">{p.tagline}</p>

        {large && (
          <ul className="mt-5 hidden space-y-2 text-sm text-muted md:block">
            {p.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full" style={{ background: p.accent }} />{h}</li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.slice(0, large ? 7 : 5).map((s) => (
            <span key={s} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">{s}</span>
          ))}
          {p.stack.length > (large ? 7 : 5) && <span className="px-1 py-0.5 font-mono text-[11px] text-muted">+{p.stack.length - (large ? 7 : 5)}</span>}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-6 text-xs text-muted">
          {p.private ? (
            <span className="inline-flex items-center gap-1"><Lock className="size-3.5" /> Dépôt privé</span>
          ) : (
            <span className="inline-flex items-center gap-1"><Star className="size-3.5" /> {live?.stargazers_count ?? 0}</span>
          )}
          <span className="inline-flex items-center gap-1"><GitCommitHorizontal className="size-3.5" /> {p.commits}</span>
          <span title={updated}>màj {timeAgo(updated)}</span>
          <span className="ml-auto inline-flex items-center gap-1 font-medium text-fg opacity-70 transition group-hover:opacity-100">
            Détails <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}
