import { GitCommitHorizontal, GitPullRequest, Plus, RefreshCw, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { GITHUB_USER } from '../data/projects'
import { useEvents, useProfile, type GhEvent } from '../hooks/useGithub'
import { timeAgo } from '../lib/utils'
import { GithubIcon } from './GithubIcon'
import { Section } from './Section'

function describe(e: GhEvent) {
  const repo = e.repo.name.replace(`${GITHUB_USER}/`, '')
  switch (e.type) {
    case 'PushEvent': {
      const n = e.payload.size ?? e.payload.commits?.length ?? 0
      return {
        icon: GitCommitHorizontal,
        text: n ? `${n} commit${n > 1 ? 's' : ''} sur` : 'Push sur',
        repo,
        detail: e.payload.commits?.at(-1)?.message.split('\n')[0],
      }
    }
    case 'CreateEvent':
      return { icon: Plus, text: 'Nouveau dépôt', repo }
    case 'PullRequestEvent':
      return { icon: GitPullRequest, text: 'Pull request sur', repo }
    case 'WatchEvent':
      return { icon: Star, text: 'Étoile sur', repo }
    default:
      return { icon: GithubIcon, text: e.type.replace('Event', ''), repo }
  }
}

export function Activity() {
  const { data, isLoading, isError, refetch, isFetching } = useEvents()
  const { data: user } = useProfile()
  const events = (data ?? [])
    .filter((e) => ['PushEvent', 'CreateEvent', 'PullRequestEvent', 'WatchEvent'].includes(e.type))
    // Les branches ne sont pas affichées : seules les créations de dépôts restent.
    .filter((e) => e.type !== 'CreateEvent' || e.payload.ref_type === 'repository')
    .map((e) => ({ ...e, payload: { ...e.payload, commits: e.payload.commits?.filter((c) => !/claude/i.test(c.message.split('\n')[0])) } }))
    .slice(0, 8)

  return (
    <Section id="activite" eyebrow="04 — En direct" title={<>Activité <span className="text-gradient">GitHub</span></>}
      intro="Flux public récupéré en temps réel depuis l'API GitHub à chaque visite : le travail sur les dépôts privés n'y apparaît pas.">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <div className="rounded-3xl border border-line bg-surface p-6">
          <div className="flex items-center gap-4">
            {user?.avatar_url ? <img src={user.avatar_url} alt="" className="size-14 rounded-2xl" /> : <div className="size-14 rounded-2xl bg-surface-2" />}
            <div>
              <div className="font-display text-lg font-semibold">@{GITHUB_USER}</div>
              <div className="text-sm text-muted">{user ? `Sur GitHub depuis ${new Date(user.created_at).getFullYear()}` : 'Profil GitHub'}</div>
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-surface-2 p-4"><dt className="text-xs text-muted">Dépôts publics</dt><dd className="mt-1 font-display text-2xl font-semibold">{user?.public_repos ?? '–'}</dd></div>
            <div className="rounded-2xl bg-surface-2 p-4"><dt className="text-xs text-muted">Abonnés</dt><dd className="mt-1 font-display text-2xl font-semibold">{user?.followers ?? '–'}</dd></div>
          </dl>
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-line py-2.5 text-sm transition hover:border-brand/50"><GithubIcon /> Suivre sur GitHub</a>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-2 sm:p-4">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="flex items-center gap-2 text-sm text-muted"><span className="size-2 rounded-full bg-emerald-400" /> Flux public</span>
            <button onClick={() => refetch()} className="grid size-8 place-items-center rounded-full text-muted hover:bg-surface-2" aria-label="Actualiser"><RefreshCw className={`size-4 ${isFetching ? 'animate-spin' : ''}`} /></button>
          </div>
          {isLoading && <ul className="space-y-2 p-2">{Array.from({ length: 5 }, (_, i) => <li key={i} className="h-14 animate-pulse rounded-2xl bg-surface-2" />)}</ul>}
          {(isError || (!isLoading && events.length === 0)) && (
            <p className="p-8 text-center text-sm text-muted">L'API GitHub ne répond pas pour le moment (limite de requêtes). <button onClick={() => refetch()} className="underline">Réessayer</button></p>
          )}
          <ul className="divide-y divide-line">
            {events.map((e, i) => {
              const d = describe(e)
              const Icon = d.icon
              return (
                <motion.li key={e.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex items-start gap-4 px-3 py-3.5">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-surface-2 text-brand"><Icon className="size-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">{d.text} <a href={`https://github.com/${e.repo.name}`} target="_blank" rel="noreferrer" className="font-medium hover:text-brand">{d.repo}</a></p>
                    {d.detail && <p className="mt-0.5 truncate font-mono text-xs text-muted">{d.detail}</p>}
                  </div>
                  <time className="shrink-0 text-xs text-muted" dateTime={e.created_at}>{timeAgo(e.created_at)}</time>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}
