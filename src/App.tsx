import Lenis from 'lenis'
import { useCallback, useEffect, useState } from 'react'
import { Activity } from './components/Activity'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Navbar } from './components/Navbar'
import { ProjectModal } from './components/ProjectModal'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'
import { projects } from './data/projects'

/** Projet ouvert lié à l'URL (#projet/slug) : chaque fiche a un lien partageable. */
function useProjectHash() {
  const read = () => {
    const m = location.hash.match(/^#projet\/(.+)$/)
    return m && projects.some((p) => p.slug === m[1]) ? m[1] : null
  }
  const [slug, setSlug] = useState<string | null>(read)
  useEffect(() => {
    const on = () => setSlug(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const open = useCallback((s: string) => { history.replaceState(null, '', `#projet/${s}`); setSlug(s) }, [])
  const close = useCallback(() => { history.replaceState(null, '', location.pathname + location.search); setSlug(null) }, [])
  return { slug, open, close }
}

export default function App() {
  const { slug, open, close } = useProjectHash()
  const [palette, setPalette] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 } })
    return () => lenis.destroy()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="noise">
      <a href="#projets" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">Aller aux projets</a>
      <Navbar onOpenPalette={() => setPalette(true)} />
      <main>
        <Hero />
        <Marquee />
        <Projects onOpen={open} />
        <Skills />
        <Timeline onOpen={open} />
        <Activity />
        <Contact />
      </main>
      <ProjectModal slug={slug} onClose={close} onNavigate={open} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} onOpenProject={open} />
    </div>
  )
}
