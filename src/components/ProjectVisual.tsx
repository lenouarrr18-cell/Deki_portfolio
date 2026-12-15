import type { Project } from '../data/projects'
import { asset, cn } from '../lib/utils'

/** Capture du projet, ou visuel génératif aux couleurs du projet quand il n'y en a pas. */
export function ProjectVisual({ p, className, priority }: { p: Project; className?: string; priority?: boolean }) {
  if (p.cover)
    return (
      <img src={asset(p.cover)} alt={`Capture de ${p.title}`} loading={priority ? 'eager' : 'lazy'} decoding="async"
        className={cn('size-full object-cover', p.slug === 'ska-clean' || p.slug === 'il-mio-rosario' ? 'object-contain p-8' : '', className)}
        style={p.slug === 'ska-clean' || p.slug === 'il-mio-rosario' ? { background: `radial-gradient(circle at 50% 40%, ${p.accent}33, transparent 70%)` } : undefined} />
    )
  return (
    <div className={cn('relative grid size-full place-items-center overflow-hidden', className)}
      style={{ background: `radial-gradient(circle at 30% 20%, ${p.accent}55, transparent 55%), radial-gradient(circle at 80% 90%, ${p.accent}33, transparent 50%), var(--surface-2)` }}>
      <div className="grid-bg absolute inset-0 opacity-60" />
      {p.icon ? (
        <img src={asset(p.icon)} alt="" loading="lazy" className="relative size-28 rounded-3xl shadow-2xl ring-1 ring-white/10" />
      ) : (
        <span className="relative text-7xl drop-shadow-2xl">{p.emoji}</span>
      )}
    </div>
  )
}
