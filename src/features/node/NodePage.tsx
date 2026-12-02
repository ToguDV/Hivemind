import { useEffect, useMemo, useRef, useState } from 'react'
import { NODES, NODE_BY_ID, getNode } from '../../content/nodes'
import { THEME_BY_ID, tint } from '../../content/taxonomy'
import type { BrainNode, Exercise, Unit } from '../../content/types'
import { useBrain, addContribution, addSynapse, markUnitRead, removeContribution, removeSynapse, saveWriting, setNote, toggleConstellation, unmarkUnitRead, visitNode } from '../../lib/store'
import { countWords, formatDate, roman } from '../../lib/format'
import { MASTERY_LABELS, masteryOf } from '../../lib/derive'
import { Honey, IconArrowLeft, IconCheck, IconLink, IconPen, IconTrash } from '../../components/Icons'
import { navigate } from '../../lib/router'
import '../../styles/node.css'

const KIND_LABEL: Record<Exercise['kind'], string> = {
  escrito: 'Escritura',
  comparacion: 'Comparación',
  conexion: 'Conexión',
  practica: 'Práctica',
  hipotesis: 'Hipótesis',
}

export function NodePage({ id }: { id: string }) {
  const state = useBrain()
  const node = getNode(id)
  const opened = useRef<string | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (opened.current === id) return
    opened.current = id
    if (node) visitNode(node.id)
  }, [id, node])

  if (!node) {
    return (
      <div className="notfound wrap">
        <span className="eyebrow">Panal no encontrado</span>
        <h1 className="display">Ese nodo no existe todavía.</h1>
        <p>Puede que el enlace esté mal escrito. Vuelve al atlas y elige un panal.</p>
        <button className="btn btn--primary" onClick={() => navigate({ name: 'map' })}>
          Volver al atlas
        </button>
      </div>
    )
  }

  const theme = THEME_BY_ID[node.theme]
  const subtheme = theme.subthemes.find((s) => s.id === node.subtheme)
  const progress = state.nodes[node.id]
  const level = masteryOf(state, node)
  const unitsRead = progress?.unitsRead ?? []
  const written = Object.keys(progress?.writings ?? {})
  const inConstellation = state.constellation.includes(node.id)
  const userSynapses = state.synapses.filter((s) => s.from === node.id || s.to === node.id)
  const contributions = state.contributions.filter((c) => c.nodeId === node.id)
  const links = node.links
    .map((l) => ({ why: l.why, node: NODE_BY_ID.get(l.node) }))
    .filter((l): l is { why: string; node: BrainNode } => Boolean(l.node))
  const backlinks = useMemo(
    () =>
      NODES.filter((n) => n.id !== node.id && n.links.some((l) => l.node === node.id)).map((n) => ({
        node: n,
        why: n.links.find((l) => l.node === node.id)?.why ?? '',
      })),
    [node.id],
  )
  /** Una sola entrada por vecino, aunque el enlace vaya en ambos sentidos. */
  const neighbors = useMemo(() => {
    const map = new Map<string, { node: BrainNode; why: string }>()
    for (const link of links) map.set(link.node.id, link)
    for (const back of backlinks) if (!map.has(back.node.id)) map.set(back.node.id, back)
    return [...map.values()]
  }, [links, backlinks])
  const nextInTheme = useMemo(() => {
    const peers = NODES.filter((n) => n.theme === node.theme && n.id !== node.id)
    const idx = peers.findIndex((n) => n.tier === 'leccion')
    return peers[idx >= 0 ? idx : 0]
  }, [node])

  return (
    <article
      className="nodepage"
      style={{ '--theme': theme.color, '--theme-soft': tint(theme.color, 0.08) } as React.CSSProperties}
    >
      <div className="nodepage__bar">
        <div className="wrap nodepage__barinner">
          <a
            className="nodepage__back"
            href="#/"
            onClick={(event) => {
              event.preventDefault()
              navigate({ name: 'map' })
            }}
          >
            <IconArrowLeft size={14} /> Atlas
          </a>
          <div className="nodepage__crumbs">
            <span>{theme.name}</span>
            <span className="sep">›</span>
            <span>{subtheme?.name}</span>
          </div>
          <div className="nodepage__baractions">
            <Honey level={level} />
            <button
              className={`btn btn--sm ${inConstellation ? 'btn--carmine' : 'btn--ghost'}`}
              onClick={() => toggleConstellation(node.id)}
              aria-pressed={inConstellation}
            >
              {inConstellation ? 'En constelación' : <><span className="hide-mobile">A la </span>constelación</>}
            </button>
          </div>
        </div>
      </div>

      <header className="nodehero">
        <div className="wrap nodehero__inner">
          <div className="nodehero__plate">
            <span className="eyebrow eyebrow--theme">Lámina {roman(nodesIndexOf(node) + 1)}</span>
            <span className="nodehero__level">{MASTERY_LABELS[level]}</span>
          </div>
          <h1 className="nodehero__title">{node.title}</h1>
          <p className="nodehero__thesis">{node.thesis}</p>
          <div className="nodehero__meta">
            <span>
              <b>{node.units.length}</b> unidades
            </span>
            <span className="dot" />
            <span>
              <b>{node.exercises.length}</b> prácticas abiertas
            </span>
            <span className="dot" />
            <span>
              <b>{node.minutes}′</b> de lectura
            </span>
            <span className="nodehero__tierwrap">
              <span className="dot" />
              <span className="nodehero__tier">
                {node.tier === 'leccion' ? 'Nodo de lección' : 'Nodo de profundidad'}
              </span>
            </span>
          </div>
        </div>
      </header>

      <div className="wrap nodepage__grid">
        <div className="nodecol">
          <section className="units" aria-label="Lección">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">Lección</span>
                <h2 className="sectionhead__title">La teoría, por capas</h2>
              </div>
              <span className="tiny">
                {unitsRead.length}/{node.units.length} leídas
              </span>
            </div>

            {node.units.map((unit, index) => (
              <UnitArticle
                key={unit.id}
                node={node}
                unit={unit}
                index={index}
                read={unitsRead.includes(unit.id)}
                first={index === 0}
              />
            ))}

            <a className="units__jump" href="#practica">
              <span>La teoría no basta</span>
              <b>Bajar a la práctica →</b>
            </a>
          </section>

          <section className="practice" id="practica" aria-label="Práctica">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">Práctica</span>
                <h2 className="sectionhead__title">Aquí no se elige: se escribe</h2>
              </div>
              <span className="tiny">
                {written.length}/{node.exercises.length} registradas
              </span>
            </div>
            <p className="practice__note">
              Cada ejercicio tiene un mínimo de palabras y criterios que tú mismo puedes verificar. No hay opción
              múltiple: el objetivo es que el concepto salga de tu cabeza con tus palabras.
            </p>

            {node.exercises.map((exercise) => (
              <ExerciseBlock key={`${node.id}-${exercise.id}`} node={node} exercise={exercise} />
            ))}
          </section>

          <section className="weave" aria-label="Conexiones">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">Tejido</span>
                <h2 className="sectionhead__title">Conecta o se olvida</h2>
              </div>
              <span className="tiny">{userSynapses.length} sinapsis tuyas</span>
            </div>

            <div className="weave__links">
              {neighbors.map(({ node: other, why }) => (
                <button
                  key={other.id}
                  className="weave__link"
                  style={{ '--link': THEME_BY_ID[other.theme].color } as React.CSSProperties}
                  onClick={() => navigate({ name: 'node', id: other.id })}
                >
                  <span className="weave__link-inner">
                    <span className="tiny">{THEME_BY_ID[other.theme].name}</span>
                    <b>{other.title}</b>
                    <span className="weave__why">{why}</span>
                  </span>
                  <span className="weave__arrow">→</span>
                </button>
              ))}
            </div>

            {userSynapses.length > 0 && (
              <div className="synapses">
                <span className="eyebrow">Tus sinapsis</span>
                {userSynapses.map((syn) => {
                  const otherId = syn.from === node.id ? syn.to : syn.from
                  const other = NODE_BY_ID.get(otherId)
                  return (
                    <div className="synapse" key={syn.id}>
                      <div className="synapse__head">
                        <span className="synapse__to">↔ {other?.title ?? otherId}</span>
                        <button
                          className="synapse__del"
                          onClick={() => removeSynapse(syn.id)}
                          aria-label="Borrar sinapsis"
                        >
                          <IconTrash size={13} />
                        </button>
                      </div>
                      <p>{syn.why}</p>
                    </div>
                  )
                })}
              </div>
            )}

            <SynapseComposer node={node} />
          </section>

          <section className="contribs" aria-label="Aportes">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">Aportes</span>
                <h2 className="sectionhead__title">Tu matiz al margen del atlas</h2>
              </div>
              <span className="tiny">{contributions.length}</span>
            </div>
            <p className="practice__note">
              Un matiz es una objeción, un ejemplo o una experiencia que el nodo no contempla. Lo que aportas queda
              en tu cerebro local, junto al original.
            </p>
            <ContributionComposer nodeId={node.id} />
            {contributions.length > 0 && (
              <div className="contriblist">
                {contributions.map((c) => (
                  <div className="contrib" key={c.id}>
                    <div className="contrib__head">
                      <span className="tiny">{c.kind === 'card' ? 'Desde el ritmo' : 'Matiz'} · {formatDate(c.createdAt)}</span>
                      <button className="synapse__del" onClick={() => removeContribution(c.id)} aria-label="Borrar aporte">
                        <IconTrash size={12} />
                      </button>
                    </div>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <footer className="nodefoot">
            <a className="nodefoot__back" href="#/">
              ← Volver al atlas
            </a>
            {nextInTheme && (
              <a className="nodefoot__next" href={`#/nodo/${nextInTheme.id}`}>
                <span className="tiny">Siguiente en {theme.name}</span>
                <b>{nextInTheme.title} →</b>
              </a>
            )}
          </footer>
        </div>

        <aside className="margin" aria-label="Progreso y margen">
          <div className="margin__block">
            <span className="eyebrow">Profundidad</span>
            <div className="margin__honey">
              <Honey level={level} size="lg" />
              <span className="tiny">{MASTERY_LABELS[level]}</span>
            </div>
            <ul className="checks">
              <li data-done={unitsRead.length === node.units.length}>
                <CheckMark on={unitsRead.length === node.units.length} />
                Teoría completa
                <em>
                  {unitsRead.length}/{node.units.length}
                </em>
              </li>
              <li data-done={written.length > 0}>
                <CheckMark on={written.length > 0} />
                Primera práctica escrita
                <em>{written.length > 0 ? 'sí' : 'no'}</em>
              </li>
              <li data-done={node.exercises.every((e) => written.includes(e.id))}>
                <CheckMark on={node.exercises.every((e) => written.includes(e.id))} />
                Práctica completa
                <em>
                  {written.length}/{node.exercises.length}
                </em>
              </li>
              <li data-done={userSynapses.length > 0 || (progress?.note.trim().length ?? 0) >= 40}>
                <CheckMark on={userSynapses.length > 0 || (progress?.note.trim().length ?? 0) >= 40} />
                Síntesis: sinapsis o margen
                <em>{userSynapses.length > 0 ? 'sí' : (progress?.note.trim().length ?? 0) >= 40 ? 'sí' : 'no'}</em>
              </li>
            </ul>
          </div>

          <div className="margin__block">
            <span className="eyebrow">Tu margen</span>
            <MarginNotes key={`${node.id}-note`} nodeId={node.id} initial={progress?.note ?? ''} />
          </div>

          <div className="margin__block margin__block--quiet">
            <span className="eyebrow">Fuentes del nodo</span>
            <ul className="sources">
              {node.units
                .filter((u) => u.source)
                .map((u) => (
                  <li key={u.id}>
                    <span className="source__unit">{u.title}</span>
                    <span className="source__label">{u.source?.label}</span>
                  </li>
                ))}
            </ul>
            <p className="footnote">
              {node.units.length} unidades · {node.exercises.length} prácticas · nivel {level}/5
            </p>
          </div>
        </aside>
      </div>
    </article>
  )
}

function nodesIndexOf(node: BrainNode) {
  return NODES.findIndex((n) => n.id === node.id)
}

function CheckMark({ on }: { on: boolean }) {
  return (
    <span className={`checkmark${on ? ' is-on' : ''}`} aria-hidden="true">
      <IconCheck size={10} />
    </span>
  )
}

function UnitArticle({
  node,
  unit,
  index,
  read,
  first,
}: {
  node: BrainNode
  unit: Unit
  index: number
  read: boolean
  first: boolean
}) {
  return (
    <article className={`unit${read ? ' is-read' : ''}`} id={unit.id}>
      <div className="unit__head">
        <span className="unit__num">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="unit__title">{unit.title}</h3>
      </div>

      <div className={`unit__body${first ? ' unit__body--lede' : ''}`}>
        {unit.paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {unit.idea && (
        <blockquote className="unit__idea">
          <span className="unit__ideahex" aria-hidden="true" />
          {unit.idea}
        </blockquote>
      )}

      {unit.aside && (
        <p className="unit__aside">
          <span className="eyebrow">Margen</span>
          {unit.aside}
        </p>
      )}

      <div className="unit__foot">
        {unit.source && (
          <span className="unit__source">
            <span className="tiny">Fuente</span> {unit.source.label}
          </span>
        )}
        <button
          className={`readbtn${read ? ' is-read' : ''}`}
          onClick={() => (read ? unmarkUnitRead(node.id, unit.id) : markUnitRead(node.id, unit.id))}
          aria-pressed={read}
        >
          {read ? (
            <>
              <IconCheck size={12} /> Leída
            </>
          ) : (
            <>
              <IconPen size={12} /> Marcar como leída
            </>
          )}
        </button>
      </div>
    </article>
  )
}

function ExerciseBlock({ node, exercise }: { node: BrainNode; exercise: Exercise }) {
  const state = useBrain()
  const saved = state.nodes[node.id]?.writings[exercise.id]
  const [text, setText] = useState(saved?.text ?? '')
  const [editing, setEditing] = useState(!saved)
  const [checked, setChecked] = useState<boolean[]>(() => exercise.criteria.map(() => false))
  const words = countWords(text)
  const ready = words >= exercise.minWords
  const savedWords = saved?.words ?? 0

  useEffect(() => {
    if (!editing && saved) setText(saved.text)
  }, [saved, editing])

  const submit = () => {
    if (!ready) return
    saveWriting(node.id, exercise.id, text)
    setEditing(false)
  }

  return (
    <article className={`exercise${saved ? ' is-done' : ''}`}>
      <div className="exercise__head">
        <span className="exercise__kind">{KIND_LABEL[exercise.kind]}</span>
        <span className="tiny">
          {saved ? `registrada · ${savedWords} palabras` : `mínimo ${exercise.minWords} palabras`}
        </span>
      </div>
      <h3 className="exercise__title">{exercise.title}</h3>
      <p className="exercise__prompt">{exercise.prompt}</p>

      {exercise.scaffold && (
        <div className="exercise__scaffold">
          <span className="eyebrow">Peldaños, no opciones</span>
          <ul>
            {exercise.scaffold.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {editing ? (
        <>
          <textarea
            className="exercise__input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={8}
            placeholder="Escribe aquí. Sin opciones, sin atajos: tus palabras."
            aria-label={`Respuesta a ${exercise.title}`}
          />
          <div className="exercise__composer">
            <span className={`wordcount${ready ? ' is-ready' : ''}`}>
              {words} / {exercise.minWords} palabras
              {!ready && words > 0 && <em> · faltan {exercise.minWords - words}</em>}
            </span>
            <div className="exercise__buttons">
              {saved && (
                <button className="btn btn--flat btn--sm" onClick={() => setEditing(false)}>
                  Cancelar
                </button>
              )}
              <button className="btn btn--primary btn--sm" disabled={!ready} onClick={submit}>
                {saved ? 'Actualizar práctica' : 'Registrar práctica'}
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="exercise__saved">
          <p>{saved?.text ?? text}</p>
          <div className="exercise__savedfoot">
            <span className="tiny">Registrada {saved ? formatDate(saved.savedAt) : ''}</span>
            <div className="exercise__buttons">
              <button className="btn btn--flat btn--sm" onClick={() => setEditing(true)}>
                Editar
              </button>
              <button
                className="btn btn--flat btn--sm"
                onClick={() => {
                  saveWriting(node.id, exercise.id, '')
                  setText('')
                  setEditing(true)
                }}
              >
                Borrar
              </button>
            </div>
          </div>
        </div>
      )}

      <details className="exercise__criteria">
        <summary>
          <span className="eyebrow">Criterios de verificación</span>
          <span className="tiny">{checked.filter(Boolean).length}/{exercise.criteria.length}</span>
        </summary>
        <ul>
          {exercise.criteria.map((criterion, i) => (
            <li key={criterion}>
              <label>
                <input
                  type="checkbox"
                  checked={checked[i]}
                  onChange={() =>
                    setChecked((prev) => prev.map((value, index) => (index === i ? !value : value)))
                  }
                />
                <span>{criterion}</span>
              </label>
            </li>
          ))}
        </ul>
      </details>
    </article>
  )
}

function SynapseComposer({ node }: { node: BrainNode }) {
  const [target, setTarget] = useState('')
  const [why, setWhy] = useState('')
  const state = useBrain()
  const options = useMemo(() => {
    const existing = new Set<string>([node.id])
    for (const syn of state.synapses) {
      if (syn.from === node.id) existing.add(syn.to)
      if (syn.to === node.id) existing.add(syn.from)
    }
    return NODES.filter((n) => !existing.has(n.id))
  }, [node.id, state.synapses])
  const ready = target.length > 0 && countWords(why) >= 12

  return (
    <div className="synapsecomposer">
      <span className="eyebrow">Tejer una sinapsis</span>
      <p className="synapsecomposer__note">
        Una conexión vale cuando explicas el mecanismo, no cuando dices que «tienen que ver».
      </p>
      <select value={target} onChange={(event) => setTarget(event.target.value)} aria-label="Nodo destino">
        <option value="">Elige otro panal…</option>
        {THEME_ORDER.map((theme) => {
          const group = options.filter((n) => n.theme === theme)
          if (!group.length) return null
          return (
            <optgroup key={theme} label={THEME_BY_ID[theme].name}>
              {group.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.title}
                </option>
              ))}
            </optgroup>
          )
        })}
      </select>
      <textarea
        value={why}
        onChange={(event) => setWhy(event.target.value)}
        rows={3}
        placeholder="¿Cómo se conectan? Nombra el mecanismo, el ejemplo o la tensión (mínimo 12 palabras)."
        aria-label="Por qué se conectan"
      />
      <div className="synapsecomposer__foot">
        <span className="wordcount">{countWords(why)} / 12 palabras</span>
        <button
          className="btn btn--ghost btn--sm"
          disabled={!ready}
          onClick={() => {
            addSynapse(node.id, target, why)
            setTarget('')
            setWhy('')
          }}
        >
          <IconLink size={13} /> Tejer
        </button>
      </div>
    </div>
  )
}

function ContributionComposer({ nodeId }: { nodeId: string }) {
  const [text, setText] = useState('')
  const words = countWords(text)
  return (
    <div className="contribcomposer">
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={3}
        placeholder="Un matiz, una objeción, un ejemplo propio…"
        aria-label="Añadir un matiz"
      />
      <div className="contribcomposer__foot">
        <span className="wordcount">{words} palabras</span>
        <button
          className="btn btn--ghost btn--sm"
          disabled={words < 8}
          onClick={() => {
            addContribution(nodeId, text)
            setText('')
          }}
        >
          Añadir matiz
        </button>
      </div>
    </div>
  )
}

function MarginNotes({ nodeId, initial }: { nodeId: string; initial: string }) {
  const [value, setValue] = useState(initial)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const timer = useRef<number | null>(null)
  const baseline = useRef(initial)

  useEffect(() => {
    if (value === baseline.current) return
    setStatus('saving')
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setNote(nodeId, value)
      baseline.current = value
      setStatus('saved')
    }, 650)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [value, nodeId])

  return (
    <div className="marginnotes">
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        rows={6}
        placeholder="Anota lo que el nodo te hizo pensar. Una idea propia, una duda, un contraejemplo."
        aria-label="Notas al margen"
      />
      <div className="marginnotes__foot">
        <span className="tiny">{countWords(value)} palabras</span>
        <span className="tiny">{status === 'saved' ? 'guardado' : status === 'saving' ? 'guardando…' : ''}</span>
      </div>
    </div>
  )
}

const THEME_ORDER = Object.keys(THEME_BY_ID) as Array<keyof typeof THEME_BY_ID>
