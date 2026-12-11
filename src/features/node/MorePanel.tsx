/**
 * The panel behind “⋯”: everything that is not the current step.
 *
 * The old page put theory, practice, connections, nuances, notes and sources
 * side by side, which is what made opening a node feel like an avalanche.
 * They still exist, one layer down and one click away.
 */

import { useEffect, useRef } from 'react'
import { NODES, NODE_BY_ID } from '../../content/nodes'
import { THEME_BY_ID } from '../../content/taxonomy'
import type { BrainNode } from '../../content/types'
import type { PathView } from '../../lib/derive'
import { stepLabels } from '../../lib/path'
import {
  removeContribution,
  removeSynapse,
  toggleConstellation,
  useBrain,
} from '../../lib/store'
import { formatDate } from '../../lib/format'
import { navigate } from '../../lib/router'
import { inkVar } from '../../lib/inks'
import { IconCheck, IconClose, IconHex, IconTrash } from '../../components/Icons'
import { ContributionComposer, MarginNotes, SynapseComposer } from './composers'

export function MorePanel({
  node,
  view,
  editingNote,
  onClose,
  onGoTo,
}: {
  node: BrainNode
  view: PathView
  /** True while the synthesis step is on screen: only one note editor at a time. */
  editingNote: boolean
  onClose: () => void
  onGoTo: (index: number) => void
}) {
  const state = useBrain()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  // `onClose` is a fresh closure on every parent render (which happens on every
  // store commit), so the effect must not depend on it: depending on it moved
  // focus out of the drawer's textareas 650 ms after a note autosaved.
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = [
        ...panelRef.current.querySelectorAll<HTMLElement>('button, input, a[href], select, textarea, summary'),
      ]
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      // The trigger can be gone: a route change with the panel open deletes the
      // whole session, and focusing a detached node drops focus on the floor.
      const trigger = restoreRef.current
      if (trigger?.isConnected) trigger.focus()
    }
  }, [])

  const theme = THEME_BY_ID[node.theme]
  const subtheme = theme.subthemes.find((s) => s.id === node.subtheme)
  const inConstellation = state.constellation.includes(node.id)
  const contributions = state.contributions.filter((c) => c.nodeId === node.id)
  const userSynapses = state.synapses.filter((s) => s.from === node.id || s.to === node.id)
  const progress = state.nodes[node.id]
  const neighbors = [
    ...node.links.map((l) => ({ why: l.why, other: NODE_BY_ID.get(l.node) })),
    ...NODES.filter(
      (n) => n.id !== node.id && !node.links.some((l) => l.node === n.id) && n.links.some((l) => l.node === node.id),
    ).map((n) => ({
      why: n.links.find((l) => l.node === node.id)?.why ?? '',
      other: n,
    })),
  ].filter((entry): entry is { why: string; other: BrainNode } => Boolean(entry.other))

  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-label="Node panel" onMouseDown={onClose}>
      <div
        className="drawer__sheet"
        ref={panelRef}
        onMouseDown={(event) => event.stopPropagation()}
        style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}
      >
        <header className="drawer__head">
          <div>
            <div className="themebar">
              <span className="themebar__dot" />
              <span className="themebar__name">{theme.name}</span>
              <span className="themebar__sep">›</span>
              <span className="themebar__name themebar__name--muted">{subtheme?.name}</span>
            </div>
            <h2 className="drawer__title">{node.title}</h2>
          </div>
          <button ref={closeRef} className="drawer__close" onClick={onClose} aria-label="Close panel">
            <IconClose size={17} />
          </button>
        </header>

        <div className="drawer__actions">
          <button
            className={`btn btn--ghost btn--sm${inConstellation ? ' is-on' : ''}`}
            onClick={() => toggleConstellation(node.id)}
            aria-pressed={inConstellation}
          >
            <IconHex size={15} />
            {inConstellation ? 'In the constellation' : 'To the constellation'}
          </button>
        </div>

        <div className="drawer__scroll">
          <section className="drawer__section" aria-label="Path">
            <div className="drawer__label">
              <span>Path</span>
              <span className="meta">
                {view.doneCount}/{view.total}
              </span>
            </div>
            <ul className="index">
              {view.steps.map((step, i) => {
                const labels = stepLabels(step, node)
                const done = view.done.has(step.id)
                return (
                  <li key={step.id}>
                    <button
                      className={`index__item${i === view.index ? ' is-current' : ''}`}
                      data-done={done}
                      onClick={() => onGoTo(i)}
                      aria-current={i === view.index ? 'step' : undefined}
                    >
                      <span className="index__mark" aria-hidden="true">
                        <IconCheck size={13} />
                      </span>
                      {done && <span className="sr-only">done</span>}
                      <span className="index__body">
                        <span className="index__label">{labels.short}</span>
                        {labels.heading !== labels.short && (
                          <span className="index__sub">{labels.heading}</span>
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="drawer__section" aria-label="Connections">
            <div className="drawer__label">
              <span>Connections</span>
              <span className="meta">{neighbors.length + userSynapses.length}</span>
            </div>
            <div className="drawer__links">
              {neighbors.map(({ other, why }) => (
                <button
                  key={other.id}
                  className="weave__link"
                  style={{ '--link': inkVar(other.theme) } as React.CSSProperties}
                  onClick={() => {
                    onClose()
                    navigate({ name: 'node', id: other.id })
                  }}
                >
                  <span className="weave__link-inner">
                    <span className="themebar__name">{THEME_BY_ID[other.theme].name}</span>
                    <b>{other.title}</b>
                    <span className="weave__why">{why}</span>
                  </span>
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

          <section className="drawer__section" aria-label="Nuances">
            <div className="drawer__label">
              <span>Nuances</span>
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
                      <button
                        className="synapse__del"
                        onClick={() => removeContribution(c.id)}
                        aria-label="Delete nuance"
                      >
                        <IconTrash size={15} />
                      </button>
                    </div>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="drawer__section" aria-label="Notes">
            <div className="drawer__label">
              <span>Notes</span>
            </div>
            {editingNote ? (
              <p className="meta">
                The editor is on this step, under “In your own words”, so there is only one.
              </p>
            ) : (
              <MarginNotes
                key={`${node.id}-note-panel`}
                nodeId={node.id}
                initial={progress?.note ?? ''}
              />
            )}
          </section>

          <section className="drawer__section" aria-label="Sources">
            <div className="drawer__label">
              <span>Sources</span>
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
          </section>
        </div>
      </div>
    </div>
  )
}
