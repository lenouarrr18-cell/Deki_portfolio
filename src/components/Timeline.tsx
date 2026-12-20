import { motion } from 'motion/react'
import { projects } from '../data/projects'
import { formatDate } from '../lib/utils'
import { Section } from './Section'

const DAY = 86400000
const sorted = [...projects].sort((a, b) => a.started.localeCompare(b.started))
const start = new Date(sorted[0].started).getTime() - DAY
const end = Math.max(...projects.map((p) => new Date(p.updated).getTime())) + 2 * DAY
const pct = (iso: string) => ((new Date(iso).getTime() - start) / (end - start)) * 100

// Graduations hebdomadaires
const ticks: number[] = []
for (let t = start; t <= end; t += 7 * DAY) ticks.push(t)

export function Timeline({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <Section id="parcours" eyebrow="03 — Parcours" title={<>Un mois, <span className="text-gradient">{projects.length} produits</span></>}
      intro="Chronologie réelle des projets d'après l'historique Git : plusieurs chantiers menés en parallèle, chacun livré avec sa CI et sa documentation.">
      <div className="overflow-x-auto rounded-3xl border border-line bg-surface p-4 sm:p-8" data-lenis-prevent-horizontal>
        <div className="relative min-w-[760px]">
          <div className="relative ml-56 h-6 border-b border-line">
            {ticks.map((t) => (
              <span key={t} className="absolute -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-muted" style={{ left: `${((t - start) / (end - start)) * 100}%` }}>
                {new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(t)}
              </span>
            ))}
          </div>
          <ul className="mt-3 space-y-2">
            {sorted.map((p, i) => {
              const l = pct(p.started)
              const w = Math.max(pct(p.updated) - l, 1.6)
              return (
                <li key={p.slug} className="group flex items-center">
                  <button onClick={() => onOpen(p.slug)} className="w-56 truncate pr-4 text-left text-sm text-muted transition group-hover:text-fg">
                    <span className="mr-2">{p.emoji}</span>{p.title}
                  </button>
                  <div className="relative h-8 flex-1">
                    {ticks.map((t) => <span key={t} className="absolute inset-y-0 w-px bg-line" style={{ left: `${((t - start) / (end - start)) * 100}%` }} />)}
                    <motion.button onClick={() => onOpen(p.slug)} title={`${formatDate(p.started)} → ${formatDate(p.updated)}`}
                      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-y-1.5 origin-left overflow-hidden whitespace-nowrap rounded-full px-2 text-left font-mono text-[10px] font-semibold text-black shadow-lg transition group-hover:brightness-110"
                      style={{ left: `${l}%`, width: `${w}%`, minWidth: 64, background: `linear-gradient(90deg, ${p.accent}, ${p.accent}cc)` }}>
                      {p.version}
                    </motion.button>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}
