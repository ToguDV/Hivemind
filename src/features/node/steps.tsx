/**
 * The body of each step. One idea per screen: the chrome (eyebrow, heading,
 * progress, footer) lives in NodePage; here is only what the step is about.
 */

import { useState } from 'react'
import { NODES, NODE_BY_ID } from '../../content/nodes'
import { THEME_BY_ID } from '../../content/taxonomy'
import type { BrainNode, Exercise } from '../../content/types'
import { DRAFT_MIN_WORDS, type ConnectStep, type Step } from '../../lib/path'
import { MASTERY_LABELS, masteryOf } from '../../lib/derive'
import { removeSynapse, saveWriting, useBrain } from '../../lib/store'
import { countWords, formatDate } from '../../lib/format'
import { navigate } from '../../lib/router'
import { inkVar } from '../../lib/inks'
import {
  Honey,
  IconArrowRight,
  IconBook,
  IconCheck,
  IconClock,
  IconLink,
  IconPen,
  IconTrash,
} from '../../components/Icons'
import { MarginNotes } from './composers'

/* ─────────────────────────────── Open ─────────────────────────────── */

export function OpenBody({ node }: { node: BrainNode }) {
  return (
    <div className="step__stack">
      <p className="step__lead">{node.thesis}</p>
      <div className="step__facts">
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
      <p className="meta">
        One step at a time. Leave whenever you like: the path keeps your place.
      </p>
    </div>
  )
}

/* ─────────────────────────────── Read ─────────────────────────────── */

export function ReadBody({ step }: { step: Step }) {
  if (step.kind !== 'read') return null
  const last = step.part === step.parts - 1
  return (
    <div className="step__stack step__stack--read">
      <p className="step__text">{step.text}</p>

      {last && step.unit.idea && <blockquote className="step__idea">{step.unit.idea}</blockquote>}

      {last && step.unit.aside && (
        <details className="step__aside">
          <summary>Margin note</summary>
          <p>{step.unit.aside}</p>
        </details>
      )}

      {last && step.unit.source && <p className="step__source">{step.unit.source.label}</p>}
    </div>
  )
}

/* ───────────────────────────── Practice ───────────────────────────── */

export function PracticeBody({
  node,
  exercise,
  answer,
  onAnswer,
  onRegister,
}: {
  node: BrainNode
  exercise: Exercise
  answer: string
  onAnswer: (text: string) => void
  onRegister: () => void
}) {
  const state = useBrain()
  const progress = state.nodes[node.id]
  const saved = progress?.writings[exercise.id]
  const draft = progress?.drafts[exercise.id]
  const [checked, setChecked] = useState<boolean[]>(() => exercise.criteria.map(() => false))
  const words = countWords(answer)
  const ready = words >= exercise.minWords
  const canLeave = words >= DRAFT_MIN_WORDS || Boolean(saved)

  return (
    <div className="step__stack">
      <p className="step__lead">{exercise.prompt}</p>

      {exercise.scaffold && (
        <ul className="step__scaffold">
          {exercise.scaffold.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <textarea
        className="step__input"
        value={answer}
        onChange={(event) => onAnswer(event.target.value)}
        rows={7}
        placeholder="Your words…"
        aria-label={`Answer to ${exercise.title}`}
      />
      {/* A textarea cannot be unfolded on paper: the print stylesheet swaps it
          for this copy, so the whole answer is printable. */}
      <p className="step__answer" aria-hidden="true">
        {answer}
      </p>

      <div className="step__foot">
        <span className={`step__words${ready ? ' is-ready' : ''}`} aria-live="polite">
          {words} / {exercise.minWords} words
        </span>
        <div className="step__actions">
          {words > 0 && (
            <button
              className="btn btn--flat btn--sm"
              onClick={() => {
                onAnswer('')
                saveWriting(node.id, exercise.id, '')
              }}
            >
              Clear
            </button>
          )}
          <button className="btn btn--primary btn--sm" disabled={!ready} onClick={onRegister}>
            {saved ? 'Update' : 'Register'}
          </button>
        </div>
      </div>

      <p className="step__save" aria-live="polite">
        {saved
          ? `Registered ${formatDate(saved.savedAt)}`
          : draft && draft.text === answer
            ? 'Draft saved'
            : answer.trim()
              ? 'Saving…'
              : 'Saved automatically as you type'}
        {!canLeave && words > 0 ? ` · ${DRAFT_MIN_WORDS} words to move on` : ''}
      </p>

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
    </div>
  )
}

/* ──────────────────────────── Connections ─────────────────────────── */

function neighborsOf(node: BrainNode) {
  const map = new Map<string, { node: BrainNode; why: string }>()
  for (const link of node.links) {
    const other = NODE_BY_ID.get(link.node)
    if (other) map.set(other.id, { node: other, why: link.why })
  }
  for (const other of NODES) {
    if (other.id === node.id || map.has(other.id)) continue
    const link = other.links.find((l) => l.node === node.id)
    if (link) map.set(other.id, { node: other, why: link.why })
  }
  return [...map.values()]
}

export function ConnectBody({ node }: { node: BrainNode; step: ConnectStep }) {
  const state = useBrain()
  const neighbors = neighborsOf(node)
  const userSynapses = state.synapses.filter((s) => s.from === node.id || s.to === node.id)

  return (
    <div className="step__stack">
      <p className="step__lead">
        Nothing here stands alone. These are the doors this node opens.
      </p>

      {neighbors.length > 0 ? (
        <div className="step__links">
          {neighbors.slice(0, 4).map(({ node: other, why }) => (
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
      ) : (
        <p className="meta">No other node has been mapped next to this one yet.</p>
      )}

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

      <p className="meta">
        To weave one of your own, open the panel: your connections stay next to the node.
      </p>
    </div>
  )
}

/* ───────────────────────────── Synthesis ──────────────────────────── */

export function SynthesisBody({ node }: { node: BrainNode }) {
  const state = useBrain()
  const note = state.nodes[node.id]?.note ?? ''
  return (
    <div className="step__stack">
      <p className="step__lead">
        One or two sentences, in your words: what would you tell someone who has not read this?
      </p>
      <MarginNotes key={`${node.id}-note`} nodeId={node.id} initial={note} />
    </div>
  )
}

/* ────────────────────────────── Closing ───────────────────────────── */

function CheckMark({ on }: { on: boolean }) {
  return (
    <span className={`checkmark${on ? ' is-on' : ''}`} aria-hidden="true">
      <IconCheck size={12} />
    </span>
  )
}

export function CloseBody({ node, onRestart }: { node: BrainNode; onRestart: () => void }) {
  const state = useBrain()
  const level = masteryOf(state, node)
  const progress = state.nodes[node.id]
  const unitsRead = progress?.unitsRead.length ?? 0
  const writings = Object.keys(progress?.writings ?? {}).length
  const words = Object.values(progress?.writings ?? {}).reduce((sum, w) => sum + w.words, 0)
  const theme = THEME_BY_ID[node.theme]
  const peers = NODES.filter((n) => n.theme === node.theme)
  const at = peers.findIndex((n) => n.id === node.id)
  const next = peers[(at + 1) % Math.max(1, peers.length)]

  return (
    <div className="step__stack">
      <div className="step__depth">
        <Honey level={level} size="lg" />
        <span>{MASTERY_LABELS[level]}</span>
      </div>

      <ul className="checks">
        <li data-done={unitsRead === node.units.length}>
          <CheckMark on={unitsRead === node.units.length} />
          Theory
          <em>
            {unitsRead}/{node.units.length}
          </em>
        </li>
        <li data-done={writings > 0}>
          <CheckMark on={writings > 0} />
          Practice
          <em>
            {writings}/{node.exercises.length}
          </em>
        </li>
        <li data-done={words > 0}>
          <CheckMark on={words > 0} />
          Words written
          <em>{words}</em>
        </li>
      </ul>

      <div className="step__next">
        {next && next.id !== node.id ? (
          <>
            <span className="meta">Next in {theme.name}</span>
            <button className="step__nextlink" onClick={() => navigate({ name: 'node', id: next.id })}>
              {next.title} <IconArrowRight size={16} />
            </button>
          </>
        ) : (
          <span className="meta">You have walked the whole area.</span>
        )}
      </div>

      <div className="step__closeactions">
        <button className="btn btn--ghost btn--sm" onClick={onRestart}>
          <IconLink size={16} /> Walk it again
        </button>
      </div>
    </div>
  )
}

/* ──────────────────────────── Dispatcher ──────────────────────────── */

export function StepBody(props: {
  node: BrainNode
  step: Step
  answer: string
  onAnswer: (text: string) => void
  onRegister: () => void
  onRestart: () => void
}) {
  const { node, step, answer, onAnswer, onRegister, onRestart } = props
  switch (step.kind) {
    case 'open':
      return <OpenBody node={node} />
    case 'read':
      return <ReadBody step={step} />
    case 'practice':
      return (
        <PracticeBody
          node={node}
          exercise={step.exercise}
          answer={answer}
          onAnswer={onAnswer}
          onRegister={onRegister}
        />
      )
    case 'connect':
      return <ConnectBody node={node} step={step} />
    case 'synthesis':
      return <SynthesisBody node={node} />
    case 'close':
      return <CloseBody node={node} onRestart={onRestart} />
  }
}
