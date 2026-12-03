import { PALETTES, paletteOf, type PaletteId } from '../content/palettes'
import { setPalette, useBrain } from '../lib/store'

/**
 * Swatches paint with the raw channels, not with the derived tokens:
 * `--paper` resolves on <html> and is not recalculated when a
 * `data-palette` is nested, but `--paper-rgb` does inherit and is
 * substituted on the element that uses it.
 */
const SAMPLE = ['rgb(var(--paper-rgb))', 'var(--theme-ink-science)', 'var(--theme-ink-art)']

export function PalettePicker() {
  const state = useBrain()
  const current = paletteOf(state.settings.palette).id

  const pick = (id: PaletteId) => {
    if (id !== current) setPalette(id)
  }

  return (
    <div className="palettelist" role="radiogroup" aria-label="App palette">
      {PALETTES.map((palette) => {
        const active = palette.id === current
        return (
          <button
            key={palette.id}
            type="button"
            role="radio"
            aria-checked={active}
            className={active ? 'palettecard is-active' : 'palettecard'}
            onClick={() => pick(palette.id)}
          >
            <span className="palettecard__chips" data-palette={palette.id}>
              {SAMPLE.map((color) => (
                <span key={color} style={{ background: color }} />
              ))}
            </span>
            <span className="palettecard__main">
              <span className="palettecard__name">{palette.name}</span>
              <span className="palettecard__note">{palette.note}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
