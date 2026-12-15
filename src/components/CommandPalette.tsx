import { Command } from 'cmdk'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Hash, Moon } from 'lucide-react'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { GithubIcon } from './GithubIcon'
import { navLinks } from './Navbar'

const item = 'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted data-[selected=true]:bg-surface-2 data-[selected=true]:text-fg'

export function CommandPalette({ open, onClose, onOpenProject }: { open: boolean; onClose: () => void; onOpenProject: (slug: string) => void }) {
  const { toggle } = useTheme()
  const run = (fn: () => void) => () => { onClose(); fn() }
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[14vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.96, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
            <Command label="Palette de commandes" loop onKeyDown={(e) => e.key === 'Escape' && onClose()}>
              <Command.Input autoFocus placeholder="Chercher un projet, une section, une action…" className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted" />
              <Command.List className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
                <Command.Empty className="p-6 text-center text-sm text-muted">Aucun résultat.</Command.Empty>
                <Command.Group heading="Projets" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted">
                  {projects.map((p) => (
                    <Command.Item key={p.slug} value={`${p.title} ${p.stack.join(' ')}`} onSelect={run(() => onOpenProject(p.slug))} className={item}>
                      <span className="text-base">{p.emoji}</span><span className="text-fg">{p.title}</span>
                      <span className="ml-auto truncate font-mono text-[10px]">{p.stack.slice(0, 2).join(' · ')}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Aller à" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted">
                  {navLinks.map((l) => (
                    <Command.Item key={l.id} onSelect={run(() => go(l.id))} className={item}><Hash className="size-4" />{l.label}<ArrowRight className="ml-auto size-3.5" /></Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Actions" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted">
                  <Command.Item onSelect={run(toggle)} className={item}><Moon className="size-4" />Changer de thème</Command.Item>
                  <Command.Item onSelect={run(() => window.open(profile.github, '_blank'))} className={item}><GithubIcon />Ouvrir le profil GitHub</Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
