/**
 * A node is a path, not a page.
 *
 * Opening a node used to pour the whole thing on screen: four units of theory,
 * three practices, connections, nuances, notes and sources at once. Now the
 * node opens on the step you left and shows exactly one thing: the paragraph
 * you were reading, the practice you were writing, the idea to keep.
 *
 * The cursor lives in the store *and* in the URL, so the browser's back button
 * walks the path and a reload lands where it should.
 */

import { useEffect, useRef, useState } from 'react'
import { getNode } from '../../content/nodes'
import { THEME_BY_ID } from '../../content/taxonomy'
import type { BrainNode } from '../../content/types'
import { masteryOf, pathView } from '../../lib/derive'
import { DRAFT_MIN_WORDS, clampIndex, forwardLabel, readStepId, stepLabels } from '../../lib/path'
import {
  advancePath,
  getState,
  markStepVisited,
  markUnitRead,
  saveDraft,
  saveWriting,
  setPathStep,
  useBrain,
  visitNode,
} from '../../lib/store'
import { countWords } from '../../lib/format'
import { navigate } from '../../lib/router'
import { inkVar } from '../../lib/inks'
import {
  Honey,
  IconArrowLeft,
  IconArrowRight,
  IconMore,
} from '../../components/Icons'
import { MorePanel } from './MorePanel'
import { StepBody } from './steps'
import { useDraft } from './composers'
import '../../styles/node.css'

export function NodePage({ id, step }: { id: string; step?: string }) {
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

  // Keyed by node: node→node navigation must remount (focus, answer, panel and
  // the pending cursor all belong to one lesson, not to the route slot).
  return <NodeSession key={node.id} node={node} stepId={step} />
}

function NodeSession({ node, stepId }: { node: BrainNode; stepId?: string }) {
  const state = useBrain()
  const view = pathView(state, node)
  const steps = view.steps

  // A move commits the store and then the URL; until the route catches up the
  // stale step in the URL must not win, or the cursor is written backwards and
  // the step body remounts twice.
  const pendingStep = useRef<string | null>(null)

  // The URL wins when it names a real step; otherwise the saved cursor does.
  const urlIndex = stepId ? steps.findIndex((s) => s.id === stepId) : -1
  const urlIsStale = pendingStep.current !== null && pendingStep.current !== stepId
  const index = urlIsStale
    ? clampIndex(view.index, steps.length)
    : urlIndex >= 0
      ? clampIndex(urlIndex, steps.length)
      : view.index
  const step = steps[index]
  const labels = stepLabels(step, node)

  const theme = THEME_BY_ID[node.theme]
  const subtheme = theme.subthemes.find((s) => s.id === node.subtheme)
  const level = masteryOf(state, node)

  const [more, setMore] = useState(false)
  const [answer, setAnswer] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const openedRef = useRef<string | null>(null)
  // Id of the step that already took focus: seeding it with the current step on
  // mount would skip the first announcement, and a boolean would be reset to
  // false by StrictMode's replay, focusing twice.
  const focusedStep = useRef<string | null>(null)
  // The answer as the user last set it (or as it was seeded). It is deliberately
  // NOT assigned during render: under StrictMode the leave-flush runs before the
  // seed has been applied to state, and an empty answer would delete the draft
  // the user just resumed.
  const answerRef = useRef('')
  const setAnswerText = (text: string) => {
    answerRef.current = text
    setAnswer(text)
  }

  const practiceId = step.kind === 'practice' ? step.exercise.id : null
  const savedWriting = practiceId ? state.nodes[node.id]?.writings[practiceId] : undefined

  /* The node is opened once per visit, whatever step it lands on. */
  useEffect(() => {
    if (openedRef.current === node.id) return
    openedRef.current = node.id
    visitNode(node.id)
  }, [node.id])

  /* Every practice step starts with its draft (or its registered answer). */
  useEffect(() => {
    if (!practiceId) {
      setAnswerText('')
      return
    }
    const progress = getState().nodes[node.id]
    setAnswerText(progress?.drafts[practiceId]?.text ?? progress?.writings[practiceId]?.text ?? '')
  }, [practiceId, node.id])

  /**
   * Showing a paragraph is what records it, and showing the last paragraph of a
   * unit is what credits the unit. Doing it here — and not in the buttons that
   * move the cursor — is what makes the browser's back button, the header's
   * Atlas link and the bottom navigation behave like Continue.
   *
   * The previous paragraph must have been walked: jumping straight to "unit 5,
   * part 2" from the panel must not tick the paragraphs that were never shown.
   */
  useEffect(() => {
    if (step.kind !== 'read') return
    const progress = getState().nodes[node.id]
    const walked = new Set(progress?.path?.done ?? [])
    const reached = step.part === 0 || walked.has(readStepId(step.unit.id, step.part - 1))
    if (step.part === step.parts - 1 && reached) markUnitRead(node.id, step.unit.id)
    markStepVisited(node.id, step.id)
    // `step` is rebuilt on every render by pathView: the dependency is the id.
  }, [node.id, step.id])

  useDraft(node.id, practiceId, answer)

  /* Leaving a practice step — by button, by index or with the browser's back
     button — flushes what has been written so far. 600 ms is enough to lose a
     paragraph when someone clicks fast. `answerRef` holds the seeded or typed
     text, so the StrictMode remount cannot flush an empty answer. */
  useEffect(() => {
    if (!practiceId) return
    return () => saveDraft(node.id, practiceId, answerRef.current)
  }, [practiceId, node.id])

  /* Store cursor and URL are two views of the same fact: keep them together. */
  useEffect(() => {
    if (view.index !== index) setPathStep(node.id, index)
  }, [view.index, index, node.id])

  useEffect(() => {
    if (pendingStep.current !== null && stepId === pendingStep.current) pendingStep.current = null
  }, [stepId])

  useEffect(() => {
    if (stepId !== step.id) navigate({ name: 'node', id: node.id, step: step.id }, { replace: true })
  }, [stepId, step.id, node.id])

  /* Every step — the first one included — is a new page for a screen reader. */
  useEffect(() => {
    if (focusedStep.current === step.id) return
    focusedStep.current = step.id
    headingRef.current?.focus({ preventScroll: true })
  }, [step.id])

  const goTo = (target: number) => {
    const next = clampIndex(target, steps.length)
    // Clicking the step you are already on must not touch the URL: it would
    // rewrite the history entry and swallow the next Back.
    if (next === index) return
    pendingStep.current = steps[next].id
    setPathStep(node.id, next)
    navigate({ name: 'node', id: node.id, step: steps[next].id })
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const advance = () => {
    const next = index + 1
    if (next >= steps.length) {
      advancePath(node.id, step.id, index)
      navigate({ name: 'map' })
      return
    }
    pendingStep.current = steps[next].id
    advancePath(node.id, step.id, next)
    navigate({ name: 'node', id: node.id, step: steps[next].id })
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const register = () => {
    if (step.kind !== 'practice') return
    saveWriting(node.id, step.exercise.id, answer)
    advance()
  }

  const words = countWords(answer)
  const canContinue =
    step.kind === 'practice' ? words >= DRAFT_MIN_WORDS || Boolean(savedWriting) : true

  const forward = () => {
    if (step.kind === 'close') {
      navigate({ name: 'map' })
      return
    }
    if (step.kind === 'practice') saveDraft(node.id, step.exercise.id, answer)
    advance()
  }

  const back = () => {
    if (index === 0) {
      navigate({ name: 'map' })
      return
    }
    goTo(index - 1)
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (more || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        if (canContinue) forward()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        back()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // The answer is part of the closure (the forward button saves it), so the
    // listener is swapped as it changes. It is one listener: cheap enough.
  }, [more, canContinue, answer, index, node.id])

  return (
    <article className="session" style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}>
      <header className="session__bar">
        <div className="session__barinner">
          <a
            className="session__back"
            href="#/"
            onClick={(event) => {
              event.preventDefault()
              navigate({ name: 'map' })
            }}
          >
            <IconArrowLeft size={17} /> Atlas
          </a>
          <div className="session__crumbs">
            <span className="themebar__dot" />
            <span>{theme.name}</span>
            <span className="sep">›</span>
            <span className="session__sub">{subtheme?.name}</span>
          </div>
          <div className="session__tools">
            <span className="session__count" aria-hidden="true">
              {view.doneCount}/{steps.length}
            </span>
            <Honey level={level} />
            <button
              className="iconbtn"
              onClick={() => setMore(true)}
              aria-label="Node panel: path, connections, notes"
              aria-expanded={more}
              title="Path, connections, notes"
            >
              <IconMore size={18} />
            </button>
          </div>
        </div>
        <div
          className="stepbar"
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={view.doneCount}
          aria-valuetext={`${view.doneCount} of ${steps.length} steps`}
        >
          {steps.map((item, i) => (
            <span
              key={item.id}
              className={`stepbar__tick${view.done.has(item.id) ? ' is-done' : ''}${
                i === index ? ' is-current' : ''
              }`}
            />
          ))}
        </div>
      </header>

      <div className="session__body">
        <div className="step" key={step.id}>
          <p className="step__eyebrow">{labels.eyebrow}</p>
          <h1
            className="step__title"
            ref={headingRef}
            tabIndex={-1}
            // Paragraph 1 and 2 of a unit share the title: the part is what
            // changed, and it must be announced with the heading.
            aria-label={`${labels.eyebrow}. ${labels.heading}`}
          >
            {labels.heading}
          </h1>
          <StepBody
            node={node}
            step={step}
            answer={answer}
            onAnswer={setAnswerText}
            onRegister={register}
            onRestart={() => goTo(0)}
          />
        </div>
      </div>

      <footer className="session__foot">
        <div className="session__footinner">
          <button className="btn btn--ghost session__prev" onClick={back}>
            <IconArrowLeft size={16} /> Back
          </button>
          <span className="session__pos" aria-live="polite">
            Step {index + 1} of {steps.length}
          </span>
          <button className="btn btn--primary session__next" onClick={forward} disabled={!canContinue}>
            {forwardLabel(step)} <IconArrowRight size={16} />
          </button>
        </div>
      </footer>

      {more && (
        <MorePanel
          node={node}
          view={view}
          editingNote={step.kind === 'synthesis'}
          onClose={() => setMore(false)}
          onGoTo={(target) => {
            setMore(false)
            goTo(target)
          }}
        />
      )}
    </article>
  )
}
