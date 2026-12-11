/**
 * Bridge between the design tokens and the colours the SVG computes at
 * render time.
 *
 * CSS remains the single source of truth: here we only read the custom
 * properties already resolved in `:root`. No duplicated hex values in
 * the code. Colour tokens are static (they do not change with the
 * viewport or the node's theme), so they are cached.
 *
 * We use `rgba()` rather than the modern `rgb(r g b / a)` syntax
 * because the value travels to SVG presentation attributes.
 *
 * Some colours exist only as channels (`--ink-rgb`, `--paper-light-rgb`):
 * there is no `--ink` or `--paper-light` in the CSS. Those are composed
 * here from their channels, so a token is always painted with the active
 * palette instead of the literal fallback (which is always the default palette).
 *
 * Note: when the palette changes you must call `clearTokenCache()`.
 */

const FALLBACK: Record<string, string> = {
  /* Slate, the default palette. */
  '--paper': '#eaeef1',
  '--paper-light': '#f3f6f8',
  '--paper-light-rgb': '243 246 248',
  '--ink': '#1c2126',
  '--ink-rgb': '28 33 38',
  '--ink-4': '#616970',
  '--accent': '#3c576a',
  '--accent-rgb': '60 87 106',
  '--line': 'rgba(28, 33, 38, 0.13)',
  '--line-strong': 'rgba(28, 33, 38, 0.24)',
  '--wash': 'rgba(28, 33, 38, 0.04)',
  '--fill': 'rgba(28, 33, 38, 0.07)',
  '--theme-ink-philosophy': '#77663a',
  '--theme-ink-history': '#7d5748',
  '--theme-ink-science': '#3a627c',
  '--theme-ink-technology': '#3f6a63',
  '--theme-ink-psychology': '#7a5867',
  '--theme-ink-astronomy': '#4b527e',
  '--theme-ink-art': '#67547b',
  '--theme-ink-mathematics': '#566445',
}

const cache = new Map<string, string>()

/** When the palette changes, forget what was read: the values change. */
export function clearTokenCache(): void {
  cache.clear()
}

/** Already resolved value of a token, with a literal fallback if the CSS has not loaded. */
export function token(name: string): string {
  const cached = cache.get(name)
  if (cached) return cached
  const resolved = resolve(name)
  cache.set(name, resolved)
  return resolved
}

function resolve(name: string): string {
  if (typeof document === 'undefined') return FALLBACK[name] || ''
  const style = getComputedStyle(document.documentElement)
  const value = style.getPropertyValue(name).trim()
  if (value && !value.includes('var(')) return value
  // No such property: compose it from its channels (`--ink` → `--ink-rgb`).
  const channels = style.getPropertyValue(`${name}-rgb`).trim()
  const [r, g, b] = channels.split(/\s+/)
  if (r && g && b && !channels.includes('var(')) return `rgba(${r}, ${g}, ${b}, 1)`
  return FALLBACK[name] || ''
}

/** Translucent ink from a channel token: `withAlpha('--ink-rgb', 0.34)`. */
export function withAlpha(channelToken: string, alpha: number): string {
  const channels = token(channelToken).split(/\s+/)
  if (channels.length !== 3) return token('--ink-rgb')
  const [r, g, b] = channels
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
