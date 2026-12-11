/**
 * The path through a node.
 *
 * A node is not a document to scroll: it is a sequence of small steps, one
 * idea per screen. The steps are *derived* from the content that already
 * exists, so the path is deterministic, needs no authoring and survives
 * content edits as long as unit and exercise ids stay put.
 *
 * Pure functions only: no store, no React. That keeps the store free to
 * import this module without a cycle.
 */

import type { BrainNode, Exercise, Unit } from '../content/types'

export type StepKind = 'open' | 'read' | 'practice' | 'connect' | 'synthesis' | 'close'

interface StepCommon {
  id: string
  kind: StepKind
}

export type OpenStep = StepCommon & { kind: 'open' }

export type ReadStep = StepCommon & {
  kind: 'read'
  unit: Unit
  /** 0-based index of the unit in the node. */
  unitIndex: number
  /** 0-based index of the paragraph inside the unit. */
  part: number
  /** How many paragraphs the unit has. */
  parts: number
  text: string
}

export type PracticeStep = StepCommon & { kind: 'practice'; exercise: Exercise }

export type ConnectStep = StepCommon & { kind: 'connect' }

export type SynthesisStep = StepCommon & { kind: 'synthesis' }

export type CloseStep = StepCommon & { kind: 'close' }

export type Step = OpenStep | ReadStep | PracticeStep | ConnectStep | SynthesisStep | CloseStep

/** Ids are stable and readable: they end up in the URL and in the saved state. */
export function readStepId(unitId: string, part: number): string {
  return `read:${unitId}:${part}`
}

export function practiceStepId(exerciseId: string): string {
  return `practice:${exerciseId}`
}

export function buildPath(node: BrainNode): Step[] {
  const steps: Step[] = [{ id: 'open', kind: 'open' }]

  node.units.forEach((unit, unitIndex) => {
    unit.paragraphs.forEach((text, part) => {
      steps.push({
        id: readStepId(unit.id, part),
        kind: 'read',
        unit,
        unitIndex,
        part,
        parts: unit.paragraphs.length,
        text,
      })
    })
  })

  for (const exercise of node.exercises) {
    steps.push({ id: practiceStepId(exercise.id), kind: 'practice', exercise })
  }

  steps.push({ id: 'connect', kind: 'connect' })
  steps.push({ id: 'synthesis', kind: 'synthesis' })
  steps.push({ id: 'close', kind: 'close' })

  return steps
}

/** The piece of progress the path needs. Kept structural to avoid a cycle. */
export interface PathProgressLike {
  unitsRead: string[]
  writings: Record<string, unknown>
  note: string
}

/**
 * Steps that older saves already completed, before the path existed.
 * Reading a unit used to be all-or-nothing, so both paragraphs count.
 */
export function legacyDone(node: BrainNode, progress: PathProgressLike | undefined): string[] {
  if (!progress) return []
  const done: string[] = []
  // The cover counts as walked once the lesson proper has started: someone who
  // already read a unit should not be sent back to the title page.
  if (progress.unitsRead.length || Object.keys(progress.writings).length || progress.note.trim()) {
    done.push('open')
  }
  for (const unit of node.units) {
    if (!progress.unitsRead.includes(unit.id)) continue
    unit.paragraphs.forEach((_, part) => done.push(readStepId(unit.id, part)))
  }
  for (const exercise of node.exercises) {
    if (progress.writings[exercise.id]) done.push(practiceStepId(exercise.id))
  }
  if (progress.note.trim().length >= SYNTHESIS_CHARS) done.push('synthesis')
  return done
}

/** The note counts as a synthesis from this length on: same rule as before. */
export const SYNTHESIS_CHARS = 40

/** A practice step can be left for later once there is some thinking on paper. */
export const DRAFT_MIN_WORDS = 20

/**
 * First step that is not finished. The closing step is never the resume
 * point while something else is pending.
 */
export function firstPendingIndex(steps: Step[], done: Set<string>): number {
  const index = steps.findIndex((step) => step.kind !== 'close' && !done.has(step.id))
  return index === -1 ? Math.max(0, steps.length - 1) : index
}

/**
 * Steps whose completion is a fact about the work, not about having clicked
 * past them: a practice counts when it is registered, the synthesis when there
 * is a note (or a synapse), a connection when one exists. These ids are never
 * recorded by navigation, so `path.done` cannot claim work that was not done.
 */
export function isEvidenceStep(stepId: string): boolean {
  return stepId === 'connect' || stepId === 'synthesis' || stepId.startsWith('practice:')
}

export function clampIndex(index: number, total: number): number {
  if (!Number.isFinite(index)) return 0
  return Math.min(Math.max(0, Math.round(index)), Math.max(0, total - 1))
}

/* ─────────────────────────── Labels ─────────────────────────── */

export interface StepLabels {
  /** What the step is: "Unit 2 of 4 · part 1". */
  eyebrow: string
  /** The step heading. */
  heading: string
  /** One or two words for the index. */
  short: string
}

export function stepLabels(step: Step, node: BrainNode): StepLabels {
  switch (step.kind) {
    case 'open':
      return { eyebrow: 'Opening', heading: node.title, short: 'Opening' }
    case 'read':
      return {
        eyebrow: `Unit ${step.unitIndex + 1} of ${node.units.length} · part ${step.part + 1}`,
        heading: step.unit.title,
        short: `Unit ${step.unitIndex + 1}.${step.part + 1}`,
      }
    case 'practice':
      return { eyebrow: 'Practice', heading: step.exercise.title, short: step.exercise.title }
    case 'connect':
      return { eyebrow: 'Connections', heading: 'What this touches', short: 'Connections' }
    case 'synthesis':
      return { eyebrow: 'Synthesis', heading: 'In your own words', short: 'Synthesis' }
    case 'close':
      return { eyebrow: 'Closing', heading: node.title, short: 'Closing' }
  }
}

/** The label of the forward button: the path is short, the verbs are specific. */
export function forwardLabel(step: Step): string {
  switch (step.kind) {
    case 'open':
      return 'Begin'
    case 'close':
      return 'Finish'
    default:
      return 'Continue'
  }
}
