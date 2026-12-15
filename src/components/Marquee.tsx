const items = ['React 19', 'Three.js', 'Flutter', 'TypeScript', 'Node.js', 'WebSocket', 'PostgreSQL', 'Next.js 15', 'Firebase', 'Supabase', 'C · PSPSDK', 'Blender', 'Tailwind CSS', 'Docker', 'GitHub Actions', 'PWA', 'Riverpod', 'Cloud Run']

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface/40 py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl font-medium text-muted">
            {t}<span className="size-1.5 rounded-full bg-brand/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
