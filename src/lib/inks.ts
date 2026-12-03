import { tint, type ThemeId } from '../content/taxonomy'
import { token } from './tokens'

/**
 * Area inks.
 *
 * They live in the CSS as `--theme-ink-<id>` and every palette redefines
 * them, so there are only two ways to read them here: as a variable (for
 * styles) or as a resolved hex (for the SVG, which needs to do its own
 * mixing with `tint`).
 */

/** For `style={{ '--theme': inkVar(id) }}`: resolves to the active palette's colour. */
export function inkVar(id: ThemeId): string {
  return `var(--theme-ink-${id})`
}

/** Already resolved hex. Requires `clearTokenCache()` when the palette changes. */
export function inkHex(id: ThemeId): string {
  return token(`--theme-ink-${id}`)
}

/** Ink with alpha, as `rgba()`: for SVG presentation attributes. */
export function inkTint(id: ThemeId, alpha: number): string {
  return tint(inkHex(id), alpha)
}
