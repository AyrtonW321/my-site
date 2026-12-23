export type Theme = 'light' | 'dark'

export const THEME_KEY = 'theme'

/** Saved choice wins; otherwise follow the system. */
export function resolveInitialTheme(stored: string | null, prefersDark: boolean): Theme {
  if (stored === 'light' || stored === 'dark') return stored
  return prefersDark ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // storage blocked: the choice just won't persist
  }
}

let latest: ViewTransition | undefined

/** Circular reveal growing from `origin`; instant when unsupported or motion is reduced. */
export function toggleWithTransition(next: Theme, origin: { x: number; y: number }) {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduced) return applyTheme(next)
  const root = document.documentElement
  root.style.setProperty('--vt-x', `${origin.x}px`)
  root.style.setProperty('--vt-y', `${origin.y}px`)
  root.dataset.themeTransition = 'true'
  const transition = document.startViewTransition(() => applyTheme(next))
  latest = transition
  void transition.finished.finally(() => {
    // A second toggle ends the first transition early; only the newest one may clear the flag.
    if (latest === transition) delete root.dataset.themeTransition
  })
}
