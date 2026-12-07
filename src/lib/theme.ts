export type Theme = 'light' | 'dark'

export const THEME_KEY = 'tv-theme'
export const THEME_COLORS: Record<Theme, string> = { light: '#F5F7FB', dark: '#0B1220' }

export function toggleTheme() {
  const root = document.documentElement
  const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem(THEME_KEY, next)
  } catch {
    // Private mode: the choice just isn't remembered.
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next])
}
