export type Theme = 'light' | 'dark'

export const themeStorageKey = 'portfolio-theme'

export function preferredTheme(): Theme {
  try {
    const saved = localStorage.getItem(themeStorageKey)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Browser storage can be unavailable in restricted contexts.
  }
  return 'dark'
}
