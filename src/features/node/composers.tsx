/** Small composers that live in the margin and in the closing steps. */

import { useEffect, useMemo, useRef, useState } from 'react'
import { NODES } from '../../content/nodes'
import { THEME_BY_ID } from '../../content/taxonomy'
import type { BrainNode } from '../../content/types'
import { addContribution, addSynapse, saveDraft, setNote, useBrain } from '../../lib/store'
import { countWords } from '../../lib/format'
import { IconLink } from '../../components/Icons'

const THEME_ORDER = Object.keys(THEME_BY_ID) as Array<keyof typeof THEME_BY_ID>

export function SynapseComposer({ node }: { node: BrainNode }) {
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
        <span className="step__words">{countWords(why)} / 12</span>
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

export function ContributionComposer({ nodeId }: { nodeId: string }) {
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
        <span className="step__words">{words} words</span>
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

/**
 * The margin note. It is a draft like any other: it saves itself, it never
 * asks for a button, and it survives leaving the node.
 */
export function MarginNotes({ nodeId, initial }: { nodeId: string; initial: string }) {
  const [value, setValue] = useState(initial)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const timer = useRef<number | null>(null)
  const baseline = useRef(initial)
  // The text as it is on screen right now, kept out of the render path so the
  // unmount flush can read the last keystroke even if React never re-rendered.
  const valueRef = useRef(initial)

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

  /* If the stored note changed from outside and this editor has not been
     touched since, adopt it. Without this, closing the drawer flushes its text
     into the store while the step's editor keeps the older snapshot it seeded
     from, and the next keystroke destroys the flushed characters. */
  useEffect(() => {
    if (initial === baseline.current) return
    if (valueRef.current !== baseline.current) return
    baseline.current = initial
    valueRef.current = initial
    setValue(initial)
    setStatus('saved')
  }, [initial])

  /* Leaving the step (or closing the drawer) cancels the pending timer: the
     note has to be flushed, the same way the practice draft is. */
  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
      if (valueRef.current === baseline.current) return
      setNote(nodeId, valueRef.current)
    }
  }, [nodeId])

  return (
    <div className="marginnotes">
      <textarea
        value={value}
        onChange={(event) => {
          valueRef.current = event.target.value
          setValue(event.target.value)
        }}
        rows={6}
        placeholder="An idea of your own, a doubt…"
        aria-label="Notes"
      />
      <div className="marginnotes__foot">
        <span className="meta">{countWords(value)} words</span>
        <span className="meta" aria-live="polite">
          {status === 'saved' ? 'saved' : status === 'saving' ? 'saving…' : ''}
        </span>
      </div>
    </div>
  )
}

/** Autosaves a practice while it is being written. Used by the practice step. */
export function useDraft(nodeId: string, exerciseId: string | null, text: string) {
  useEffect(() => {
    if (!exerciseId) return
    const id = window.setTimeout(() => saveDraft(nodeId, exerciseId, text), 600)
    return () => window.clearTimeout(id)
  }, [nodeId, exerciseId, text])
}
