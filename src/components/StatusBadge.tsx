import { statuses, type Status } from '../data/projects'
import { cn } from '../lib/utils'

const tones: Record<string, { pill: string; dot: string }> = {
  emerald: { pill: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30 light:text-emerald-700', dot: 'bg-emerald-400' },
  sky: { pill: 'bg-sky-500/15 text-sky-400 ring-sky-500/30 light:text-sky-700', dot: 'bg-sky-400' },
  amber: { pill: 'bg-amber-500/15 text-amber-400 ring-amber-500/30 light:text-amber-700', dot: 'bg-amber-400' },
  violet: { pill: 'bg-violet-500/15 text-violet-400 ring-violet-500/30 light:text-violet-700', dot: 'bg-violet-400' },
}

/** overlay : version lisible posée sur une capture d'écran, quel que soit le thème. */
export function StatusBadge({ status, overlay }: { status: Status; overlay?: boolean }) {
  const s = statuses[status]
  const t = tones[s.tone]
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 backdrop-blur', overlay ? 'bg-black/60 text-white ring-white/15' : t.pill)}>
      <span className={cn('size-1.5 rounded-full', t.dot)} />{s.label}
    </span>
  )
}
