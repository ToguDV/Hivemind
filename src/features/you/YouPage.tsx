import { useMemo, useRef, useState } from 'react'
import { NODES, NODE_BY_ID, getNode } from '../../content/nodes'
import { THEMES, THEME_BY_ID } from '../../content/taxonomy'
import {
  exportJSON,
  getState,
  importJSON,
  resetAll,
  setThemeFilter,
  toggleConstellation,
  useBrain,
} from '../../lib/store'
import { masteryOf, recentActivity, statsOf, themeProgress } from '../../lib/derive'
import { dayKey, formatDate, relativeTime } from '../../lib/format'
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
    setMessage('Respaldo descargado.')
  }

  const doImport = async (file: File | undefined) => {
    if (!file) return
    const text = await file.text()
    const result = importJSON(text)
    setMessage(result.message)
  }

  const totalMastery = stats.masteryCounts.reduce((sum, count, level) => sum + count * level, 0)
  const maxMastery = NODES.length * 5

  return (
    <div className="you">
      <header className="you__hero wrap">
        <div>
          <div className="eyebrow">Lámina III · Estado del atlas</div>
          <h1 className="display you__title">Tu cerebro</h1>
          <p className="you__lead">
            No medimos tiempo en pantalla. Medimos lo que quedó: teoría leída, prácticas escritas, conexiones
            tejidas y palabras que antes no existían.
          </p>
        </div>
        <div className="you__seal">
          <span className="tiny">Profundidad total</span>
          <div className="you__sealnum">
            <b>{Math.round((totalMastery / maxMastery) * 100)}</b>
            <span>%</span>
          </div>
          <span className="tiny">
            {totalMastery} de {maxMastery} niveles de panal
          </span>
        </div>
      </header>

      <div className="wrap you__grid">
        <div className="you__main">
          <section className="you__stats">
            <div className="stat">
              <b>{stats.opened}</b>
              <span>{stats.opened === 1 ? 'nodo abierto' : 'nodos abiertos'}</span>
              <em>de {NODES.length}</em>
            </div>
            <div className="stat">
              <b>{stats.theoryDone}</b>
              <span>{stats.theoryDone === 1 ? 'teoría completa' : 'teorías completas'}</span>
              <em>{stats.unitsRead} {stats.unitsRead === 1 ? 'unidad leída' : 'unidades leídas'}</em>
            </div>
            <div className="stat">
              <b>{stats.exercisesWritten}</b>
              <span>{stats.exercisesWritten === 1 ? 'práctica escrita' : 'prácticas escritas'}</span>
              <em>de {stats.exercisesTotal}</em>
            </div>
            <div className="stat">
              <b>{stats.words}</b>
              <span>{stats.words === 1 ? 'palabra tuya' : 'palabras tuyas'}</span>
              <em>en este dispositivo</em>
            </div>
            <div className="stat">
              <b>{stats.synapses}</b>
              <span>{stats.synapses === 1 ? 'sinapsis tejida' : 'sinapsis tejidas'}</span>
              <em>{stats.contributions} aportes</em>
            </div>
            <div className="stat">
              <b>{state.streak.current}</b>
              <span>{state.streak.current === 1 ? 'día de racha' : 'días de racha'}</span>
              <em>mejor: {state.streak.best}</em>
            </div>
          </section>

          <section className="you__block">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">El equilibrio</span>
                <h2 className="sectionhead__title">Profundidad contra consumo</h2>
              </div>
              <span className="tiny">{depthPct}% profundo</span>
            </div>
            <div className="depthbar" role="img" aria-label={`${depthPct}% profundidad`}>
              <div className="depthbar__deep" style={{ width: `${depthPct}%` }} />
              <div className="depthbar__shallow" style={{ width: `${100 - depthPct}%` }} />
            </div>
            <div className="depthbar__legend">
              <span>
                <i className="dot dot--deep" /> Profundidad · {stats.depthActions} acciones que producen algo
              </span>
              <span>
                <i className="dot dot--shallow" /> Consumo · {stats.cardsSeen} tarjetas vistas
              </span>
            </div>
            <p className="you__note">
              Leer una unidad, escribir un ejercicio, tejer una sinapsis o aportar un matiz suman profundidad.
              Pasar tarjetas suma consumo. Las dos cosas cuentan, pero solo una deja algo tuyo.
            </p>
          </section>

          <section className="you__block">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">Los ocho lóbulos</span>
                <h2 className="sectionhead__title">Donde has encendido el panal</h2>
              </div>
              <span className="tiny">{stats.lit} nodos con práctica</span>
            </div>
            <div className="themes">
              {themes.map((entry) => {
                const theme = THEME_BY_ID[entry.id]
                return (
                  <button
                    key={entry.id}
                    className="themerow"
                    style={{ '--theme': theme.color } as React.CSSProperties}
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
                      {entry.opened}/{entry.total} abiertos · {entry.lit} con práctica
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="you__block">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">Tu rastro</span>
                <h2 className="sectionhead__title">Lo último que dejaste</h2>
              </div>
              <span className="tiny">últimos movimientos</span>
            </div>
            {activity.length === 0 ? (
              <p className="you__empty">
                Todavía no hay rastro. Abre un nodo y marca una unidad como leída: la primera marca enciende la
                primera celda.
              </p>
            ) : (
              <ul className="activity">
                {activity.map((item) => {
                  const node = NODE_BY_ID.get(item.nodeId)
                  const theme = node ? THEME_BY_ID[node.theme] : null
                  const kind =
                    item.kind === 'unit'
                      ? 'Unidad leída'
                      : item.kind === 'writing'
                        ? 'Práctica escrita'
                        : item.kind === 'synapse'
                          ? 'Sinapsis'
                          : 'Aporte'
                  return (
                    <li key={item.id}>
                      <span
                        className="activity__mark"
                        style={{ background: theme?.color ?? 'var(--ink-3)' }}
                        aria-hidden="true"
                      />
                      <div className="activity__main">
                        <span className="tiny">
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
              <span className="eyebrow">Constelación</span>
              <span className="tiny">{state.constellation.length}/5</span>
            </div>
            <p className="panel__note">
              Hasta cinco nodos que el ritmo prioriza. El feed deja de ser ancho y se vuelve profundo.
            </p>
            <div className="constellation">
              {constellationNodes.map((node) => (
                <div
                  key={node!.id}
                  className="constellation__item"
                  style={{ '--theme': THEME_BY_ID[node!.theme].color } as React.CSSProperties}
                >
                  <button className="constellation__open" onClick={() => navigate({ name: 'node', id: node!.id })}>
                    <span className="tiny">{THEME_BY_ID[node!.theme].name}</span>
                    <b>{node!.title}</b>
                  </button>
                  <Honey level={masteryOf(state, node!)} />
                  <button
                    className="constellation__remove"
                    onClick={() => toggleConstellation(node!.id)}
                    aria-label={`Quitar ${node!.title}`}
                  >
                    ×
                  </button>
                </div>
              ))}
              {constellationNodes.length === 0 && (
                <p className="you__empty you__empty--sm">Aún no has elegido ninguno. Empieza por uno que te intrigue.</p>
              )}
            </div>
            {candidates.length > 0 && state.constellation.length < 5 && (
              <div className="constellation__add">
                <select value={pick} onChange={(event) => setPick(event.target.value)} aria-label="Añadir nodo">
                  <option value="">Añadir a la constelación…</option>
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
                  Añadir
                </button>
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel__head">
              <span className="eyebrow">Este dispositivo</span>
            </div>
            <p className="panel__note">
              BrainHive no tiene servidor. Tu progreso, tus notas y tus palabras viven en este navegador. Si lo
              borras, se van. Descarga un respaldo de vez en cuando.
            </p>
            <div className="panel__actions">
              <button className="btn btn--ghost btn--sm" onClick={doExport}>
                <IconDownload size={13} /> Exportar
              </button>
              <button className="btn btn--ghost btn--sm" onClick={() => fileRef.current?.click()}>
                <IconUpload size={13} /> Importar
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
                  <span className="tiny">Esto borra todo. ¿Seguro?</span>
                  <div className="panel__actions">
                    <button
                      className="btn btn--carmine btn--sm"
                      onClick={() => {
                        resetAll()
                        setConfirmReset(false)
                        setMessage('El atlas ha vuelto a cero.')
                      }}
                    >
                      <IconTrash size={12} /> Borrar todo
                    </button>
                    <button className="btn btn--flat btn--sm" onClick={() => setConfirmReset(false)}>
                      Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <button className="btn btn--flat btn--sm" onClick={() => setConfirmReset(true)}>
                  <IconTrash size={12} /> Empezar de cero
                </button>
              )}
            </div>
          </section>

          <section className="panel panel--manifesto">
            <div className="panel__head">
              <span className="eyebrow">El método</span>
            </div>
            <ol className="manifesto">
              <li>Un nodo se trabaja hasta el fondo antes de abrir el siguiente.</li>
              <li>Los ejercicios no tienen opciones: tienen palabras tuyas.</li>
              <li>Una idea se queda cuando se conecta con otra.</li>
              <li>El ritmo termina a propósito. La curiosidad no debería ser infinita.</li>
            </ol>
            <p className="panel__note">
              Cada nodo tiene cinco niveles: abierto, teoría, primera práctica, práctica completa y síntesis. La
              miel dentro del panal es ese nivel.
            </p>
          </section>

          <p className="footnote you__stamp">
            Atlas iniciado el {formatDate(state.createdAt)} · {NODES.length} nodos · {getState().version}.0
          </p>
        </aside>
      </div>
    </div>
  )
}
