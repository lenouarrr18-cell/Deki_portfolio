import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon } from './GithubIcon'

export function Contact() {
  const links = [{ label: 'GitHub', url: profile.github }, ...profile.socials]
  return (
    <section id="contact" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 md:py-32">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[2.5rem] border border-line bg-surface px-6 py-16 text-center sm:px-16 sm:py-24">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-brand/15 blur-[100px]" />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <p className="relative font-mono text-xs uppercase tracking-[0.25em] text-brand">05 — Contact</p>
        <h2 className="relative mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Un jeu, une app ou une plateforme à construire ? <span className="text-gradient">Parlons-en.</span>
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-muted">{profile.availability}. Démo des projets privés sur demande.</p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition hover:scale-[1.03]">
              {l.label === 'GitHub' && <GithubIcon />} {l.label} <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </motion.div>
      <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-line pt-8 text-sm text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}. Tous droits réservés.</span>
        <span className="font-mono text-xs">React 19 · Three.js · Motion · Tailwind 4 · Vite</span>
      </footer>
    </section>
  )
}
