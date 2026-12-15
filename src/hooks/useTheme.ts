import { useCallback, useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'
const listeners = new Set<() => void>()
const get = (): Theme => (document.documentElement.dataset.theme as Theme) || 'dark'

export function useTheme() {
  const theme = useSyncExternalStore(
    (cb) => (listeners.add(cb), () => listeners.delete(cb)),
    get,
    () => 'dark' as Theme,
  )
  const toggle = useCallback(() => {
    const next: Theme = get() === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try { localStorage.setItem('theme', next) } catch { /* navigation privée */ }
      listeners.forEach((l) => l())
    }
    // Transition fluide entre thèmes quand le navigateur le permet
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (d.startViewTransition) d.startViewTransition(apply)
    else apply()
  }, [])
  return { theme, toggle }
}
