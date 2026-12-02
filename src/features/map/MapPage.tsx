import { useEffect, useMemo, useState } from 'react'
import { TOTAL_NODES, getNode } from '../../content/nodes'
import { THEMES } from '../../content/taxonomy'
import { setThemeFilter, useBrain } from '../../lib/store'
import { masteryOf, statsOf } from '../../lib/derive'
import { navigate } from '../../lib/router'
import { BrainMap, MAP_CELLS, NodeSheet, ThemeChips, ThemeRail } from './BrainMap'
import { roman } from '../../lib/format'

export function MapPage() {
  const state = useBrain()
  const [selected, setSelected] = useState<string | null>(null)
  const filter = state.settings.themeFilter
  const stats = statsOf(state)

  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [selected])

  // Al cambiar de lóbulo, la ficha anterior deja de tener sentido.
  useEffect(() => setSelected(null), [filter])

  /** El nodo más avanzado que aún no está cerrado: profundizar, no abrir otro. */
  const resume = useMemo(() => {
    let best: { id: string; score: number; at: string } | null = null
    for (const [id, p] of Object.entries(state.nodes)) {
      const node = getNode(id)
      if (!node || !p.openedAt) continue
      const level = masteryOf(state, node)
      if (level >= 5) continue
      const score = level * 10 + p.unitsRead.length + Object.keys(p.writings).length
      if (!best || score > best.score || (score === best.score && p.openedAt > best.at)) {
        best = { id, score, at: p.openedAt }
      }
    }
    return best?.id ?? null
  }, [state.nodes])

  return (
    <div className="map">
      <div className="map__body">
        <aside className="map__aside">
          <div className="map__plate">
            <span className="eyebrow">Lámina {roman(1)} · Atlas</span>
            <h1 className="display map__title">El panal</h1>
            <p className="map__sub">
              {MAP_CELLS} panales; {TOTAL_NODES} ya tienen lección. Elige uno y profundiza: no hay feed infinito, hay
              un nodo que se trabaja.
            </p>
            <span className="map__motto">go deeper, not wider</span>
          </div>

          <div className="map__stats">
            <div>
              <b>{stats.opened}</b>
              <span>de {TOTAL_NODES} abiertos</span>
            </div>
            <div>
              <b>{stats.words}</b>
              <span>palabras tuyas</span>
            </div>
            <div>
              <b>{state.streak.current}</b>
              <span>días de racha</span>
            </div>
          </div>

          <ThemeRail state={state} filter={filter} onFilter={setThemeFilter} />

          <div className="rail__actions">
            {resume && (
              <button className="btn btn--primary btn--sm" onClick={() => navigate({ name: 'node', id: resume })}>
                Continuar donde ibas
              </button>
            )}
            <button className="btn btn--ghost btn--sm" onClick={() => navigate({ name: 'feed' })}>
              Ritmo de hoy · {stats.ration.left} tarjetas
            </button>
          </div>
        </aside>

        <div className="map__main">
          <div className="map__mobilehead">
            <div>
              <span className="eyebrow">Lámina {roman(1)} · Atlas</span>
              <h1 className="display map__title">El panal</h1>
            </div>
            <div className="map__mobilestats">
              <b>{stats.opened}</b>
              <span>de {TOTAL_NODES}</span>
            </div>
          </div>

          <ThemeChips filter={filter} onFilter={setThemeFilter} />

          <div className="map__canvas">
            <BrainMap state={state} selectedId={selected} onSelect={setSelected} filter={filter} />
            {selected && <NodeSheet nodeId={selected} state={state} onClose={() => setSelected(null)} />}
            {filter && (
              <div
                className="map__filter"
                style={{ '--theme': THEMES.find((t) => t.id === filter)?.color } as React.CSSProperties}
              >
                <span className="tiny">Filtrando por</span>
                <b>{THEMES.find((t) => t.id === filter)?.name}</b>
                <button className="map__filterx" onClick={() => setThemeFilter(null)}>
                  quitar
                </button>
              </div>
            )}
          </div>

          <div className="map__mobileactions">
            <button className="btn btn--primary" onClick={() => navigate({ name: 'feed' })}>
              Ritmo de hoy · {stats.ration.left} tarjetas
            </button>
            {resume && (
              <button className="btn btn--ghost" onClick={() => navigate({ name: 'node', id: resume })}>
                Continuar donde ibas
              </button>
            )}
            <p className="map__mobilehint">
              Toca una temática para acercarte · toca un panal para ver su nodo
            </p>
            <p className="map__mobilequote">
              «El ritmo se cierra a propósito: la curiosidad no debería ser infinita.»
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
