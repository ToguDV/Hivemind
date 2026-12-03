import { useMemo, useRef, useState } from 'react'
import { NODES, NODE_BY_ID, getNode } from '../../content/nodes'
import { THEMES, THEME_BY_ID } from '../../content/taxonomy'
import { PalettePicker } from '../../components/PalettePicker'
import { inkVar } from '../../lib/inks'
import {
  exportJSON,
  importJSON,
  resetAll,
  setThemeFilter,
  toggleConstellation,
  useBrain,
} from '../../lib/store'
import { masteryOf, recentActivity, statsOf, themeProgress } from '../../lib/derive'
import { dayKey, relativeTime } from '../../lib/format'
import { navigate } from '../../lib/router'
import { Honey, IconDownload, IconTrash, IconUpload } from '../../components/Icons'
import '../../styles/you.css'

export function YouPage() {
  const state = useBrain()
  const stats = statsOf(state)
  const themes = themeProgress(state)
  const activity = recentActivity(state, 12)
  const [message, setMessage] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const constellationNodes = state.constellation.map((id) => getNode(id)).filter((n) => n !== undefined)
  const candidates = useMemo(() => NODES.filter((n) => !state.constellation.includes(n.id)), [state.constellation])
  const [pick, setPick] = useState('')

  const depthPct = Math.round(stats.depthRatio * 100)

  const doExport = () => {
    const blob = new Blob([exportJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `brainhive-${dayKey()}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMessage('Backup downloaded.')
  }

  const doImport = async (file: File | undefined) => {
    if (!file) return
    const text = await file.text()
    const result = importJSON(text)
    setMessage(result.message)
  }

  return (
    <div className="you">
      <header className="you__hero wrap">
        <h1 className="you__title">Progress</h1>
      </header>

      <div className="wrap you__grid">
        <div className="you__main">
          <section className="you__stats">
            <div className="stat">
              <span>Nodes opened</span>
              <b>{stats.opened}</b>
            </div>
            <div className="stat">
              <span>Theories complete</span>
              <b>{stats.theoryDone}</b>
            </div>
            <div className="stat">
              <span>Practices written</span>
              <b>{stats.exercisesWritten}</b>
            </div>
            <div className="stat">
              <span>Words of yours</span>
              <b>{stats.words}</b>
            </div>
            <div className="stat">
              <span>Connections</span>
              <b>{stats.synapses}</b>
            </div>
            <div className="stat">
              <span>{state.streak.current === 1 ? 'Day of streak' : 'Days of streak'}</span>
              <b>{state.streak.current}</b>
            </div>
          </section>

          <section className="you__block">
            <div className="sectionhead">
              <h2 className="sectionhead__title">Depth and consumption</h2>
              <span className="meta">{depthPct}%</span>
            </div>
            <div className="depthbar" role="img" aria-label={`${depthPct}% depth`}>
              <div className="depthbar__deep" style={{ width: `${depthPct}%` }} />
              <div className="depthbar__shallow" style={{ width: `${100 - depthPct}%` }} />
            </div>
            <div className="depthbar__legend">
              <span>
                <i className="dot dot--deep" /> Depth · {stats.depthActions}
              </span>
              <span>
                <i className="dot dot--shallow" /> Consumption · {stats.cardsSeen}
              </span>
            </div>
          </section>

          <section className="you__block">
            <div className="sectionhead">
              <h2 className="sectionhead__title">Areas</h2>
            </div>
            <div className="themes">
              {themes.map((entry) => {
                const theme = THEME_BY_ID[entry.id]
                return (
                  <button
                    key={entry.id}
                    className="themerow"
                    style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}
                    onClick={() => {
                      setThemeFilter(entry.id)
                      navigate({ name: 'map' })
                    }}
                  >
                    <span className="themerow__name">{theme.name}</span>
                    <span className="themerow__bar">
                      <span style={{ width: `${(entry.mastery / 5) * 100}%` }} />
                    </span>
                    <span className="themerow__meta">
                      {entry.opened}/{entry.total}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="you__block">
            <div className="sectionhead">
              <h2 className="sectionhead__title">Activity</h2>
            </div>
            {activity.length === 0 ? (
              <p className="you__empty">No activity yet.</p>
            ) : (
              <ul className="activity">
                {activity.map((item) => {
                  const node = NODE_BY_ID.get(item.nodeId)
                  const theme = node ? THEME_BY_ID[node.theme] : null
                  const kind =
                    item.kind === 'unit'
                      ? 'Unit read'
                      : item.kind === 'writing'
                        ? 'Practice written'
                        : item.kind === 'synapse'
                          ? 'Connection'
                          : 'Nuance'
                  return (
                    <li key={item.id}>
                      <span
                        className="activity__mark"
                        style={{ background: theme ? inkVar(theme.id) : 'var(--text-3)' }}
                        aria-hidden="true"
                      />
                      <div className="activity__main">
                        <span className="activity__kind">
                          {kind} · {node?.title}
                        </span>
                        <p>{item.text}</p>
                      </div>
                      <span className="activity__time">{relativeTime(item.at)}</span>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </div>

        <aside className="you__aside">
          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Constellation</h2>
              <span className="meta">{state.constellation.length}/5</span>
            </div>
            <div className="constellation">
              {constellationNodes.map((node) => (
                <div
                  key={node!.id}
                  className="constellation__item"
                  style={{ '--theme': inkVar(node!.theme) } as React.CSSProperties}
                >
                  <button className="constellation__open" onClick={() => navigate({ name: 'node', id: node!.id })}>
                    <span className="constellation__area">{THEME_BY_ID[node!.theme].name}</span>
                    <b>{node!.title}</b>
                  </button>
                  <Honey level={masteryOf(state, node!)} />
                  <button
                    className="constellation__remove"
                    onClick={() => toggleConstellation(node!.id)}
                    aria-label={`Remove ${node!.title}`}
                    title="Remove"
                  >
                    ×
                  </button>
                </div>
              ))}
              {constellationNodes.length === 0 && <p className="you__empty">Add up to five nodes.</p>}
            </div>
            {candidates.length > 0 && state.constellation.length < 5 && (
              <div className="constellation__add">
                <select value={pick} onChange={(event) => setPick(event.target.value)} aria-label="Add node">
                  <option value="">Choose a node…</option>
                  {THEMES.map((theme) => {
                    const group = candidates.filter((n) => n.theme === theme.id)
                    if (!group.length) return null
                    return (
                      <optgroup key={theme.id} label={theme.name}>
                        {group.map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.title}
                          </option>
                        ))}
                      </optgroup>
                    )
                  })}
                </select>
                <button
                  className="btn btn--ghost btn--sm"
                  disabled={!pick}
                  onClick={() => {
                    if (pick) toggleConstellation(pick)
                    setPick('')
                  }}
                >
                  Add
                </button>
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Data</h2>
            </div>
            <p className="panel__note">Everything is stored in this browser.</p>
            <div className="panel__actions">
              <button className="btn btn--ghost btn--sm" onClick={doExport}>
                <IconDownload size={16} /> Export
              </button>
              <button className="btn btn--ghost btn--sm" onClick={() => fileRef.current?.click()}>
                <IconUpload size={16} /> Import
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                hidden
                onChange={(event) => doImport(event.target.files?.[0])}
              />
            </div>
            {message && <p className="panel__message">{message}</p>}
            <div className="panel__danger">
              {confirmReset ? (
                <>
                  <p className="panel__note">This erases everything. Are you sure?</p>
                  <div className="panel__actions">
                    <button
                      className="btn btn--danger btn--sm"
                      onClick={() => {
                        resetAll()
                        setConfirmReset(false)
                        setMessage('The atlas is back to zero.')
                      }}
                    >
                      <IconTrash size={16} /> Delete everything
                    </button>
                    <button className="btn btn--flat btn--sm" onClick={() => setConfirmReset(false)}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <button className="btn btn--flat btn--sm" onClick={() => setConfirmReset(true)}>
                  <IconTrash size={16} /> Start over
                </button>
              )}
            </div>
          </section>

          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Appearance</h2>
            </div>
            <PalettePicker />
          </section>
        </aside>
      </div>
    </div>
  )
}
