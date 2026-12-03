/**
 * The app's palettes.
 *
 * Each palette lives in `src/styles/palettes.css`: it redefines paper, ink,
 * accent and the eight area inks. Here we only keep what the interface
 * needs to know: name, atmosphere and order.
 */
export type PaletteId = 'paper' | 'slate' | 'night'

export interface Palette {
  id: PaletteId
  name: string
  note: string
}

export const PALETTES: Palette[] = [
  {
    id: 'paper',
    name: 'Paper',
    note: 'Warm neutral, soft ink.',
  },
  {
    id: 'slate',
    name: 'Slate',
    note: 'Cool grey, study light.',
  },
  {
    id: 'night',
    name: 'Night',
    note: 'Warm charcoal for reading in the dark.',
  },
]

export const PALETTE_BY_ID = new Map(PALETTES.map((palette) => [palette.id, palette]))

export const DEFAULT_PALETTE: PaletteId = 'paper'

export function isPaletteId(value: unknown): value is PaletteId {
  return typeof value === 'string' && PALETTE_BY_ID.has(value as PaletteId)
}

export function paletteOf(id: PaletteId | undefined): Palette {
  return PALETTE_BY_ID.get(id ?? DEFAULT_PALETTE) ?? PALETTES[0]
}
