import { motion, useScroll, useSpring } from 'motion/react'
import { Command, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { profile } from '../data/profile'
import { GithubIcon } from './GithubIcon'
import { cn } from '../lib/utils'

export const navLinks = [
  { id: 'projets', label: 'Projets' },
  { id: 'stack', label: 'Stack' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'activite', label: 'Activité' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, toggle } = useTheme()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled && 'border-b border-line bg-bg/70 backdrop-blur-xl')}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 font-bold text-black">D</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <ul className="ml-auto hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={cn('relative rounded-full px-3.5 py-1.5 text-sm transition-colors', active === l.id ? 'text-fg' : 'text-muted hover:text-fg')}>
                {active === l.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-surface-2" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <button onClick={onOpenPalette} className="hidden items-center sm:flex gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted transition hover:text-fg" aria-label="Ouvrir la palette de commandes">
            <Command className="size-3.5" />
            <kbd className="font-mono">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button onClick={toggle} className="grid size-9 place-items-center rounded-full border border-line bg-surface text-muted transition hover:text-fg" aria-label="Changer de thème">
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <a href={profile.github} target="_blank" rel="noreferrer" className="grid size-9 place-items-center rounded-full border border-line bg-surface text-muted transition hover:text-fg" aria-label="GitHub">
            <GithubIcon />
          </a>
        </div>
      </nav>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-brand to-brand-2" />
    </header>
  )
}
