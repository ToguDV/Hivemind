import { useEffect, useMemo, useState } from 'react'
import { TOTAL_NODES, getNode } from '../../content/nodes'
import { THEMES } from '../../content/taxonomy'
import { setThemeFilter, useBrain } from '../../lib/store'
import { masteryOf, statsOf } from '../../lib/derive'
import { navigate } from '../../lib/router'
import { inkVar } from '../../lib/inks'
import { BrainMap, NodeSheet, ThemeChips, ThemeRail } from './BrainMap'
import { IconArrowRight, IconClose } from '../../components/Icons'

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

  // When the area changes, the previous sheet no longer makes sense.
  useEffect(() => setSelected(null), [filter])

  /** The most advanced node that is not closed yet: go deeper, not open another. */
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
            <h1 className="map__title">Atlas</h1>
            <div className="map__stats">
              <div>
                <b>
                  {stats.opened}/{TOTAL_NODES}
                </b>
                <span>opened</span>
              </div>
              <div>
                <b>{stats.words}</b>
                <span>words</span>
              </div>
              <div>
                <b>{state.streak.current}</b>
                <span>{state.streak.current === 1 ? 'day' : 'days'}</span>
              </div>
            </div>
          </div>

          <ThemeRail state={state} filter={filter} onFilter={setThemeFilter} />

          <div className="rail__actions">
            {resume && (
              <button className="btn btn--primary" onClick={() => navigate({ name: 'node', id: resume })}>
                Continue <IconArrowRight size={16} />
              </button>
            )}
          </div>
        </aside>

        <div className="map__main">
          <div className="map__mobilehead">
            <h1 className="map__title">Atlas</h1>
            <span className="map__mobilestats">
              {stats.opened}/{TOTAL_NODES}
            </span>
          </div>

          <ThemeChips filter={filter} onFilter={setThemeFilter} />

          <div className="map__canvas">
            <BrainMap state={state} selectedId={selected} onSelect={setSelected} filter={filter} />
            {selected && <NodeSheet nodeId={selected} state={state} onClose={() => setSelected(null)} />}
            {filter && (
              <div
                className="map__filter"
                style={{ '--theme': filter ? inkVar(filter) : undefined } as React.CSSProperties}
              >
                <span className="themebar__dot" />
                <b>{THEMES.find((t) => t.id === filter)?.name}</b>
                <button
                  className="map__filterx"
                  onClick={() => setThemeFilter(null)}
                  aria-label="Clear filter"
                  title="Clear filter"
                >
                  <IconClose size={15} />
                </button>
              </div>
            )}
          </div>

          <div className="map__mobileactions">
            {resume && (
              <button className="btn btn--primary" onClick={() => navigate({ name: 'node', id: resume })}>
                Continue
              </button>
            )}
            <div className="map__legend">
              <span>
                <svg viewBox="0 0 12 14" aria-hidden="true">
                  <path d="M6 1 11 3.85v6.3L6 13 1 10.15v-6.3Z" fill="currentColor" />
                </svg>
                with node
              </span>
              <span>
                <svg viewBox="0 0 12 14" aria-hidden="true">
                  <path d="M6 1 11 3.85v6.3L6 13 1 10.15v-6.3Z" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>
                uncharted
              </span>
              <span className="map__hint">Tap an area to zoom in</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
