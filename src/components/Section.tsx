import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 md:py-32">
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 max-w-3xl"
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
        {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
      </motion.header>
      {children}
    </section>
  )
}
