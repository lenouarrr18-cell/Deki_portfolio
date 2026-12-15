import { motion } from 'motion/react'
import { Compass, Gamepad2, LayoutTemplate, Rocket, Server, Smartphone } from 'lucide-react'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { Section } from './Section'

const icons = { layout: LayoutTemplate, smartphone: Smartphone, gamepad: Gamepad2, server: Server, rocket: Rocket, compass: Compass }

// Nombre réel de projets qui emploient chaque technologie (recherche dans leur stack).
const tracked: [string, RegExp][] = [
  ['GitHub Actions', /github actions/i], ['Flutter / Dart', /flutter/i], ['TypeScript', /typescript/i], ['React', /react 19/i],
  ['Firebase', /firebase/i], ['PostgreSQL', /postgres/i], ['Node.js', /node\.js|express/i], ['Docker', /docker/i],
  ['Tailwind CSS', /tailwind/i], ['Blender', /blender/i], ['PWA / Service Worker', /pwa|service worker|workbox/i], ['In-App Purchase', /in-app/i],
]
const usage = tracked
  .map(([name, re]) => [name, projects.filter((p) => p.stack.some((s) => re.test(s))).length] as const)
  .filter(([, n]) => n > 0)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 8)

export function Skills() {
  const max = usage[0]?.[1] ?? 1
  return (
    <Section id="stack" eyebrow="02 — Stack" title={<>Les bons outils <span className="text-gradient">pour chaque cible</span></>}
      intro="Du C bas niveau sur console au web temps réel, en passant par Flutter : la technologie est choisie selon la plateforme, le réseau et l'appareil de l'utilisateur final.">
      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon]
            return (
              <motion.div key={g.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.6 }}
                className="group rounded-3xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-brand/40">
                <div className="mb-4 grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-brand/20 to-brand-2/20 text-brand transition group-hover:scale-110"><Icon className="size-5" /></div>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((s) => <span key={s} className="rounded-md bg-surface-2 px-2 py-1 text-xs text-muted">{s}</span>)}
                </div>
              </motion.div>
            )
          })}
        </div>
        <div className="rounded-3xl border border-line bg-surface p-6">
          <h3 className="font-display text-lg font-semibold">Les plus utilisées</h3>
          <p className="mt-1 text-sm text-muted">Nombre de projets qui les emploient</p>
          <ul className="mt-6 space-y-4">
            {usage.map(([name, n], i) => (
              <li key={name}>
                <div className="mb-1.5 flex justify-between text-sm"><span>{name}</span><span className="font-mono text-muted">{n}</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${(n / max) * 100}%` }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
