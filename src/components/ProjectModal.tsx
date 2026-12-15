import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, CalendarDays, ExternalLink, GitCommitHorizontal, Layers, Lock, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { categories, GITHUB_USER, projects } from '../data/projects'
import { useRepos } from '../hooks/useGithub'
import { asset, daysBetween, formatDate, timeAgo } from '../lib/utils'
import { GithubIcon } from './GithubIcon'
import { ProjectVisual } from './ProjectVisual'
import { StatusBadge } from './StatusBadge'

export function ProjectModal({ slug, onClose, onNavigate }: { slug: string | null; onClose: () => void; onNavigate: (slug: string) => void }) {
  const idx = projects.findIndex((p) => p.slug === slug)
  const p = idx >= 0 ? projects[idx] : null
  const [shot, setShot] = useState(0)
  const { data: live } = useRepos()

  useEffect(() => setShot(0), [slug])
  useEffect(() => {
    if (!p) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(projects[(idx + 1) % projects.length].slug)
      if (e.key === 'ArrowLeft') onNavigate(projects[(idx - 1 + projects.length) % projects.length].slug)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' }
  }, [p, idx, onClose, onNavigate])

  const shots = p ? [p.cover, ...(p.gallery ?? [])].filter(Boolean) as string[] : []
  const repo = p && live?.get(p.repo.toLowerCase())

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
          <motion.div role="dialog" aria-modal aria-labelledby="pm-title" key={p.slug}
            initial={{ opacity: 0, y: 40, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border border-line bg-bg shadow-2xl sm:rounded-3xl">
            <div className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-bg/85 px-5 py-3 backdrop-blur">
              <span className="font-mono text-xs text-muted">{String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              <div className="ml-auto flex gap-1">
                <button onClick={() => onNavigate(projects[(idx - 1 + projects.length) % projects.length].slug)} className="grid size-9 place-items-center rounded-full hover:bg-surface-2" aria-label="Projet précédent"><ArrowLeft className="size-4" /></button>
                <button onClick={() => onNavigate(projects[(idx + 1) % projects.length].slug)} className="grid size-9 place-items-center rounded-full hover:bg-surface-2" aria-label="Projet suivant"><ArrowRight className="size-4" /></button>
                <button onClick={onClose} className="grid size-9 place-items-center rounded-full hover:bg-surface-2" aria-label="Fermer"><X className="size-4" /></button>
              </div>
            </div>

            <div className="relative aspect-[16/8] overflow-hidden bg-surface-2">
              {shots.length ? (
                <AnimatePresence mode="wait">
                  <motion.img key={shots[shot]} src={asset(shots[shot])} alt="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className={p.slug === 'ska-clean' || p.slug === 'il-mio-rosario' ? 'size-full object-contain p-6' : 'size-full object-cover'} />
                </AnimatePresence>
              ) : <ProjectVisual p={p} />}
              {shots.length > 1 && (
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/50 p-1.5 backdrop-blur">
                  {shots.map((s, i) => (
                    <button key={s} onClick={() => setShot(i)} aria-label={`Capture ${i + 1}`} className={`h-2 rounded-full transition-all ${i === shot ? 'w-6 bg-white' : 'w-2 bg-white/40'}`} />
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_300px]">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <StatusBadge status={p.status} />
                  <span className="font-mono text-xs uppercase tracking-widest" style={{ color: p.accent }}>{categories[p.category]}</span>
                </div>
                <h2 id="pm-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.emoji} {p.title}</h2>
                <p className="mt-2 text-lg text-muted">{p.tagline}</p>
                <p className="mt-6 leading-relaxed">{p.description}</p>

                <h3 className="mt-10 mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">Points techniques</h3>
                <ul className="space-y-3">
                  {p.highlights.map((h, i) => (
                    <motion.li key={h} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }} className="flex gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md font-mono text-[10px] font-bold text-black" style={{ background: p.accent }}>{i + 1}</span>
                      <span className="text-muted">{h}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <aside className="space-y-6">
                <div className="grid grid-cols-3 gap-2">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl border border-line bg-surface p-3 text-center">
                      <div className="font-display text-2xl font-semibold" style={{ color: p.accent }}>{m.value}</div>
                      <div className="mt-1 text-[11px] leading-tight text-muted">{m.label}</div>
                    </div>
                  ))}
                </div>

                <dl className="space-y-3 rounded-2xl border border-line bg-surface p-5 text-sm">
                  <div className="flex items-center gap-3"><Layers className="size-4 text-muted" /><dt className="text-muted">Version</dt><dd className="ml-auto font-mono">{p.version}</dd></div>
                  <div className="flex items-center gap-3"><CalendarDays className="size-4 text-muted" /><dt className="text-muted">Période</dt><dd className="ml-auto text-right">{formatDate(p.started)} → {formatDate(p.updated)}<br /><span className="text-xs text-muted">{daysBetween(p.started, p.updated)} jour(s)</span></dd></div>
                  <div className="flex items-center gap-3"><GitCommitHorizontal className="size-4 text-muted" /><dt className="text-muted">Commits</dt><dd className="ml-auto font-mono">{p.commits}</dd></div>
                  {repo && <div className="flex items-center gap-3"><GithubIcon className="size-4 text-muted" /><dt className="text-muted">Dernier push</dt><dd className="ml-auto">{timeAgo(repo.pushed_at)}</dd></div>}
                  <div className="flex items-start gap-3"><dt className="text-muted">Plateformes</dt><dd className="ml-auto text-right">{p.platforms.join(', ')}</dd></div>
                </dl>

                <div>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">Stack</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => <span key={s} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px]">{s}</span>)}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {p.private ? (
                    <span className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-line px-4 py-3 text-sm text-muted"><Lock className="size-4" /> Code source privé · démo sur demande</span>
                  ) : (
                    <a href={`https://github.com/${GITHUB_USER}/${p.repo}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-fg px-4 py-3 text-sm font-medium text-bg transition hover:opacity-90"><GithubIcon /> Voir le code</a>
                  )}
                  {p.links?.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 text-sm transition hover:border-brand/50"><ExternalLink className="size-4" /> {l.label}</a>
                  ))}
                </div>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
