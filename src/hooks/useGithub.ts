import { useQuery } from '@tanstack/react-query'
import { GITHUB_USER } from '../data/projects'

export interface GhRepo {
  name: string
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string | null
  pushed_at: string
  size: number
}

export interface GhEvent {
  id: string
  type: string
  created_at: string
  repo: { name: string }
  payload: { commits?: { message: string; sha: string }[]; ref?: string; ref_type?: string; size?: number }
}

const API = 'https://api.github.com'

async function gh<T>(path: string): Promise<T> {
  const r = await fetch(`${API}${path}`, { headers: { Accept: 'application/vnd.github+json' } })
  if (!r.ok) throw new Error(`GitHub ${r.status}`)
  return r.json() as Promise<T>
}

/** Dépôts publics, en direct depuis l'API GitHub (les dépôts privés gardent les données statiques). */
export function useRepos() {
  return useQuery({
    queryKey: ['repos', GITHUB_USER],
    queryFn: () => gh<GhRepo[]>(`/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`),
    select: (rs) => new Map(rs.map((r) => [r.name.toLowerCase(), r])),
  })
}

export function useEvents() {
  return useQuery({
    queryKey: ['events', GITHUB_USER],
    queryFn: () => gh<GhEvent[]>(`/users/${GITHUB_USER}/events/public?per_page=60`),
  })
}

export function useProfile() {
  return useQuery({
    queryKey: ['user', GITHUB_USER],
    queryFn: () => gh<{ public_repos: number; followers: number; created_at: string; avatar_url: string }>(`/users/${GITHUB_USER}`),
  })
}
