import { useEffect, useMemo, useRef, useState } from 'react'
import { NODES, NODE_BY_ID, getNode } from '../../content/nodes'
import { THEME_BY_ID } from '../../content/taxonomy'
import type { BrainNode, Exercise, Unit } from '../../content/types'
import { useBrain, addContribution, addSynapse, markUnitRead, removeContribution, removeSynapse, saveWriting, setNote, toggleConstellation, unmarkUnitRead, visitNode } from '../../lib/store'
import { countWords, formatDate } from '../../lib/format'
import { masteryOf } from '../../lib/derive'
import {
  Honey,
  IconArrowLeft,
  IconArrowRight,
  IconBook,
  IconCheck,
  IconClock,
  IconLink,
  IconPen,
  IconTrash,
} from '../../components/Icons'
import { navigate } from '../../lib/router'
import { inkVar } from '../../lib/inks'
import '../../styles/node.css'

const KIND_LABEL: Record<Exercise['kind'], string> = {
  writing: 'Writing',
  comparison: 'Comparison',
  connection: 'Connection',
  practice: 'Practice',
  hypothesis: 'Hypothesis',
}

export function NodePage({ id }: { id: string }) {
  const node = getNode(id)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [id])

  if (!node) {
    return (
      <div className="notfound wrap">
        <h1 className="display">That node does not exist.</h1>
        <button className="btn btn--primary" onClick={() => navigate({ name: 'map' })}>
          Back to the atlas
        </button>
      </div>
    )
  }

  return <NodeView node={node} />
}

function NodeView({ node }: { node: BrainNode }) {
  const state = useBrain()
  const opened = useRef<string | null>(null)

  useEffect(() => {
    if (opened.current === node.id) return
    opened.current = node.id
    visitNode(node.id)
  }, [node])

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
  /** One entry per neighbour, even when the link runs both ways. */
  const neighbors = useMemo(() => {
    const map = new Map<string, { node: BrainNode; why: string }>()
    for (const link of links) map.set(link.node.id, link)
    for (const back of backlinks) if (!map.has(back.node.id)) map.set(back.node.id, back)
    return [...map.values()]
  }, [links, backlinks])
  const nextInTheme = useMemo(() => {
    const peers = NODES.filter((n) => n.theme === node.theme && n.id !== node.id)
    const idx = peers.findIndex((n) => n.tier === 'lesson')
    return peers[idx >= 0 ? idx : 0]
  }, [node])

  return (
    <article
      className="nodepage"
      style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}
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
            <IconArrowLeft size={17} /> Atlas
          </a>
          <div className="nodepage__crumbs">
            <span className="themebar__dot" />
            <span>{theme.name}</span>
            <span className="sep">›</span>
            <span className="nodepage__sub">{subtheme?.name}</span>
          </div>
          <div className="nodepage__baractions">
            <Honey level={level} />
            <button
              className={`btn btn--sm ${inConstellation ? 'btn--ghost is-on' : 'btn--ghost'}`}
              onClick={() => toggleConstellation(node.id)}
              aria-pressed={inConstellation}
              aria-label={inConstellation ? 'Remove from the constellation' : 'Add to the constellation'}
              title={inConstellation ? 'Remove from the constellation' : 'Add to the constellation'}
            >
              {inConstellation ? (
                <>
                  <IconCheck size={16} /> In constellation
                </>
              ) : (
                <>
                  <IconLink size={16} /> Constellation
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <header className="nodehero">
        <div className="wrap nodehero__inner">
          <h1 className="nodehero__title">{node.title}</h1>
          <p className="nodehero__thesis">{node.thesis}</p>
          <div className="nodehero__meta">
            <span>
              <IconBook size={18} /> {node.units.length} units
            </span>
            <span>
              <IconPen size={18} /> {node.exercises.length} practices
            </span>
            <span>
              <IconClock size={18} /> {node.minutes} min
            </span>
          </div>
        </div>
      </header>

      <div className="wrap nodepage__grid">
        <div className="nodecol">
          <section className="units" aria-label="Theory">
            <div className="sectionhead">
              <h2 className="sectionhead__title">Theory</h2>
              <span className="meta">
                {unitsRead.length}/{node.units.length}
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
          </section>

          <section className="practice" id="practice" aria-label="Practice">
            <div className="sectionhead">
              <h2 className="sectionhead__title">Practice</h2>
              <span className="meta">
                {written.length}/{node.exercises.length}
              </span>
            </div>

            {node.exercises.map((exercise) => (
              <ExerciseBlock key={`${node.id}-${exercise.id}`} node={node} exercise={exercise} />
            ))}
          </section>

          <section className="weave" aria-label="Connections">
            <div className="sectionhead">
              <h2 className="sectionhead__title">Connections</h2>
              <span className="meta">{userSynapses.length}</span>
            </div>

            <div className="weave__links">
              {neighbors.map(({ node: other, why }) => (
                <button
                  key={other.id}
                  className="weave__link"
                  style={{ '--link': inkVar(other.theme) } as React.CSSProperties}
                  onClick={() => navigate({ name: 'node', id: other.id })}
                >
                  <span className="weave__link-inner">
                    <span className="themebar__name">{THEME_BY_ID[other.theme].name}</span>
                    <b>{other.title}</b>
                    <span className="weave__why">{why}</span>
                  </span>
                  <IconArrowRight size={17} />
                </button>
              ))}
            </div>

            {userSynapses.length > 0 && (
              <div className="synapses">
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
                          aria-label="Delete connection"
                        >
                          <IconTrash size={15} />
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

          <section className="contribs" aria-label="Nuances">
            <div className="sectionhead">
              <h2 className="sectionhead__title">Nuances</h2>
              <span className="meta">{contributions.length}</span>
            </div>
            <ContributionComposer nodeId={node.id} />
            {contributions.length > 0 && (
              <div className="contriblist">
                {contributions.map((c) => (
                  <div className="contrib" key={c.id}>
                    <div className="contrib__head">
                      <span className="meta">
                        {c.kind === 'card' ? 'From Today' : 'Nuance'} · {formatDate(c.createdAt)}
                      </span>
                      <button className="synapse__del" onClick={() => removeContribution(c.id)} aria-label="Delete nuance">
                        <IconTrash size={15} />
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
              <IconArrowLeft size={16} /> Atlas
            </a>
            {nextInTheme && (
              <a className="nodefoot__next" href={`#/node/${nextInTheme.id}`}>
                <span className="meta">Next in {theme.name}</span>
                <b>
                  {nextInTheme.title} <IconArrowRight size={16} />
                </b>
              </a>
            )}
          </footer>
        </div>

        <aside className="margin" aria-label="Progress and notes">
          <div className="margin__block">
            <div className="margin__head">
              <span className="margin__title">Depth</span>
              <Honey level={level} size="lg" />
            </div>
            <ul className="checks">
              <li data-done={unitsRead.length === node.units.length}>
                <CheckMark on={unitsRead.length === node.units.length} />
                Theory
                <em>
                  {unitsRead.length}/{node.units.length}
                </em>
              </li>
              <li data-done={written.length > 0}>
                <CheckMark on={written.length > 0} />
                First practice
                <em>{written.length > 0 ? 'yes' : 'no'}</em>
              </li>
              <li data-done={node.exercises.every((e) => written.includes(e.id))}>
                <CheckMark on={node.exercises.every((e) => written.includes(e.id))} />
                Practice complete
                <em>
                  {written.length}/{node.exercises.length}
                </em>
              </li>
              <li data-done={userSynapses.length > 0 || (progress?.note.trim().length ?? 0) >= 40}>
                <CheckMark on={userSynapses.length > 0 || (progress?.note.trim().length ?? 0) >= 40} />
                Synthesis
                <em>{userSynapses.length > 0 || (progress?.note.trim().length ?? 0) >= 40 ? 'yes' : 'no'}</em>
              </li>
            </ul>
          </div>

          <div className="margin__block">
            <div className="margin__head">
              <span className="margin__title">Notes</span>
            </div>
            <MarginNotes key={`${node.id}-note`} nodeId={node.id} initial={progress?.note ?? ''} />
          </div>

          <div className="margin__block">
            <div className="margin__head">
              <span className="margin__title">Sources</span>
            </div>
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
          </div>
        </aside>
      </div>
    </article>
  )
}

function CheckMark({ on }: { on: boolean }) {
  return (
    <span className={`checkmark${on ? ' is-on' : ''}`} aria-hidden="true">
      <IconCheck size={12} />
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

      {unit.aside && <p className="unit__aside">{unit.aside}</p>}

      <div className="unit__foot">
        {unit.source && <span className="unit__source">{unit.source.label}</span>}
        <button
          className={`readbtn${read ? ' is-read' : ''}`}
          onClick={() => (read ? unmarkUnitRead(node.id, unit.id) : markUnitRead(node.id, unit.id))}
          aria-pressed={read}
        >
          {read ? (
            <>
              <IconCheck size={15} /> Read
            </>
          ) : (
            <>
              <IconPen size={15} /> Mark as read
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
        <span className="meta">
          {saved ? `${savedWords} words` : `at least ${exercise.minWords} words`}
        </span>
      </div>
      <h3 className="exercise__title">{exercise.title}</h3>
      <p className="exercise__prompt">{exercise.prompt}</p>

      {exercise.scaffold && (
        <div className="exercise__scaffold">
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
            placeholder="Your words…"
            aria-label={`Answer to ${exercise.title}`}
          />
          <div className="exercise__composer">
            <span className={`wordcount${ready ? ' is-ready' : ''}`} aria-live="polite">
              {words} / {exercise.minWords} words
            </span>
            <div className="exercise__buttons">
              {saved && (
                <button className="btn btn--flat btn--sm" onClick={() => setEditing(false)}>
                  Cancel
                </button>
              )}
              <button className="btn btn--primary btn--sm" disabled={!ready} onClick={submit}>
                {saved ? 'Update' : 'Register'}
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="exercise__saved">
          <p>{saved?.text ?? text}</p>
          <div className="exercise__savedfoot">
            <span className="meta">Registered {saved ? formatDate(saved.savedAt) : ''}</span>
            <div className="exercise__buttons">
              <button className="btn btn--flat btn--sm" onClick={() => setEditing(true)}>
                Edit
              </button>
              <button
                className="btn btn--flat btn--sm"
                onClick={() => {
                  saveWriting(node.id, exercise.id, '')
                  setText('')
                  setEditing(true)
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <details className="exercise__criteria">
        <summary>
          <span>Criteria</span>
          <span className="meta">
            {checked.filter(Boolean).length}/{exercise.criteria.length}
          </span>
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
      <select value={target} onChange={(event) => setTarget(event.target.value)} aria-label="Target node">
        <option value="">Choose another node…</option>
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
        placeholder="The mechanism that joins them…"
        aria-label="Why they connect"
      />
      <div className="synapsecomposer__foot">
        <span className="wordcount">{countWords(why)} / 12</span>
        <button
          className="btn btn--ghost btn--sm"
          disabled={!ready}
          onClick={() => {
            addSynapse(node.id, target, why)
            setTarget('')
            setWhy('')
          }}
        >
          <IconLink size={16} /> Weave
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
        placeholder="An objection, an example, a doubt…"
        aria-label="Add a nuance"
      />
      <div className="contribcomposer__foot">
        <span className="wordcount">{words} words</span>
        <button
          className="btn btn--ghost btn--sm"
          disabled={words < 8}
          onClick={() => {
            addContribution(nodeId, text)
            setText('')
          }}
        >
          Add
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
        placeholder="An idea of your own, a doubt…"
        aria-label="Notes"
      />
      <div className="marginnotes__foot">
        <span className="meta">{countWords(value)} words</span>
        <span className="meta">{status === 'saved' ? 'saved' : status === 'saving' ? 'saving…' : ''}</span>
      </div>
    </div>
  )
}

const THEME_ORDER = Object.keys(THEME_BY_ID) as Array<keyof typeof THEME_BY_ID>
