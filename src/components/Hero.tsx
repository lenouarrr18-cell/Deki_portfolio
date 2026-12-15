import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { projects, totals } from '../data/projects'
import { Counter } from './Counter'
import { GithubIcon } from './GithubIcon'

const Hero3D = lazy(() => import('./Hero3D'))

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const [i, setI] = useState(0)
  const [show3D, setShow3D] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce) {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200))
      ric(() => setShow3D(true))
    }
    return () => clearInterval(t)
  }, [])

  const stats = [
    { n: totals.projects, s: '', label: 'produits livrés' },
    { n: totals.repos, s: '', label: 'dépôts GitHub' },
    { n: totals.commits, s: '+', label: 'commits' },
    { n: totals.platforms, s: '', label: 'plateformes ciblées' },
  ]

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-20" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-20 h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]" />
      <div className="absolute inset-y-0 right-[-30%] -z-10 w-full opacity-35 md:right-[-8%] md:w-[62%] md:opacity-100">
        {show3D && <Suspense fallback={null}><Hero3D /></Suspense>}
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs text-muted backdrop-blur">
          <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
          {profile.availability}
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.05, ease }}
          className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          {profile.name.split(' ')[0]}<br /><span className="text-gradient">{profile.name.split(' ').slice(1).join(' ')}</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 flex min-h-9 items-center gap-3 font-mono text-base text-muted sm:text-xl">
          <span className="text-brand">&gt;</span>
          <AnimatePresence mode="wait">
            <motion.span key={i} initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }} transition={{ duration: 0.4 }} className="text-fg">
              {profile.roles[i]}
            </motion.span>
          </AnimatePresence>
          <span className="h-6 w-2 animate-pulse bg-brand" />
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease }} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {profile.pitch}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }} className="mt-9 flex flex-wrap gap-3">
          <a href="#projets" className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition hover:scale-[1.03]">
            <Sparkles className="size-4" /> Voir les projets <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-6 py-3 text-sm font-medium backdrop-blur transition hover:border-brand/50">
            <GithubIcon /> @{profile.handle}
          </a>
        </motion.div>

        <motion.dl initial="h" animate="v" variants={{ v: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } } }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {stats.map((s) => (
            <motion.div key={s.label} variants={{ h: { opacity: 0, y: 10 }, v: { opacity: 1, y: 0 } }} className="bg-bg/80 p-5 backdrop-blur">
              <dt className="text-xs text-muted">{s.label}</dt>
              <dd className="mt-1 font-display text-3xl font-semibold"><Counter to={s.n} suffix={s.s} /></dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>

      <a href="#projets" aria-label="Défiler" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted md:block">
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="block"><ArrowDown className="size-5" /></motion.span>
      </a>
      <span className="sr-only">{projects.length} projets</span>
    </section>
  )
}
