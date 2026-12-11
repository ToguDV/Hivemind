import { NODES, NODE_BY_ID } from '../content/nodes'
import { THEMES, type ThemeId } from '../content/taxonomy'
import type { BrainNode, Exercise } from '../content/types'
import { dayKey } from './format'
import { rationLeft, type State } from './store'
import {
  buildPath,
  clampIndex,
  firstPendingIndex,
  SYNTHESIS_CHARS,
  type Step,
} from './path'

/* ──────────────────── Progress and mastery ──────────────────── */

export function masteryOf(state: State, node: BrainNode): number {
  const p = state.nodes[node.id]
  if (!p?.openedAt) return 0
  const theory = node.units.every((u) => p.unitsRead.includes(u.id))
  const firstWriting = Object.keys(p.writings).length > 0
  const practice = node.exercises.every((e) => Boolean(p.writings[e.id]))
  const synthesis =
    state.synapses.some((s) => s.from === node.id || s.to === node.id) ||
    p.note.trim().length >= SYNTHESIS_CHARS
  let level = 1
  if (theory) level = 2
  if (theory && firstWriting) level = 3
  if (theory && firstWriting && practice) level = 4
  if (theory && firstWriting && practice && synthesis) level = 5
  return level
}

export const MASTERY_LABELS = [
  'Not opened',
  'Opened',
  'Theory read',
  'First practice',
  'Practice complete',
  'Synthesised',
]

/* ──────────────────── The path through a node ──────────────────── */

export interface PathView {
  steps: Step[]
  step: Step
  index: number
  total: number
  done: Set<string>
  /** Finished steps, closing included when everything else is done. */
  doneCount: number
  /** First step still owed: where a global “Continue” should land. */
  pendingIndex: number
  complete: boolean
}

/**
 * The saved cursor plus everything the store knows. Steps that represent work
 * (practices, the synthesis, the connection) are derived from the work itself:
 * clicking past them never marks them as done, and undoing the work unmarks
 * them. Only steps with no content rule — the cover and the paragraphs before
 * the last one of a unit — keep the flag navigation records.
 */
export function pathView(state: State, node: BrainNode): PathView {
  const steps = buildPath(node)
  const p = state.nodes[node.id]
  const stored = new Set<string>(p?.path?.done ?? [])
  const hasSynapse = state.synapses.some((s) => s.from === node.id || s.to === node.id)
  const note = p?.note.trim() ?? ''
  const done = new Set<string>()

  for (const step of steps) {
    if (step.kind === 'practice') {
      if (p?.writings[step.exercise.id]) done.add(step.id)
    } else if (step.kind === 'read') {
      // A walked paragraph, or a unit already marked read (older saves mark the
      // whole unit at once).
      if (stored.has(step.id) || p?.unitsRead.includes(step.unit.id)) done.add(step.id)
    } else if (step.kind === 'connect') {
      if (hasSynapse) done.add(step.id)
    } else if (step.kind === 'synthesis') {
      if (note.length >= SYNTHESIS_CHARS || hasSynapse) done.add(step.id)
    }
  }

  // Same rule as the migration: starting the lesson means the cover is walked.
  if (done.size > 0 || stored.has('open')) done.add('open')

  // Finished means the depth work is done, not that the path was clicked to the
  // end: same rule as the honey (level 5), so the closing step, the sheet and
  // the atlas never contradict each other.
  const complete = masteryOf(state, node) >= 5
  // The connection and the closing are optional ends: when the depth work is
  // done they join the set, so the counter, the ticks and the drawer index are
  // three views of the same fact instead of three different rules.
  if (complete) {
    done.add('connect')
    done.add('close')
  }
  const doneCount = done.size
  const index = clampIndex(p?.path?.index ?? 0, steps.length)
  return {
    steps,
    step: steps[index],
    index,
    total: steps.length,
    done,
    doneCount,
    pendingIndex: firstPendingIndex(steps, done),
    complete,
  }
}

/**
 * The node the atlas should offer to continue: the one whose path was touched
 * last. Ranked on the path cursor only — starring a node or weaving a synapse
 * stamps `openedAt` and used to hijack “Continue”.
 */
export function resumeLink(state: State): { id: string; step: string } | undefined {
  let best: { id: string; at: string; step: string } | null = null
  for (const [id, p] of Object.entries(state.nodes)) {
    const node = NODE_BY_ID.get(id)
    const at = p.path?.updatedAt
    if (!node || !at) continue
    const view = pathView(state, node)
    if (view.complete) continue
    if (!best || at > best.at) best = { id, at, step: view.steps[view.pendingIndex].id }
  }
  return best ? { id: best.id, step: best.step } : undefined
}

export function masteryCount(state: State): number[] {
  const counts = [0, 0, 0, 0, 0, 0]
  for (const node of NODES) counts[masteryOf(state, node)] += 1
  return counts
}

export interface Stats {
  opened: number
  theoryDone: number
  exercisesWritten: number
  exercisesTotal: number
  words: number
  unitsRead: number
  synapses: number
  contributions: number
  cardsSeen: number
  depthActions: number
  depthRatio: number
  lit: number
  masteryCounts: number[]
  ration: { left: number; used: number; refills: number }
}

export function statsOf(state: State): Stats {
  let opened = 0
  let theoryDone = 0
  let exercisesWritten = 0
  let exercisesTotal = 0
  let words = 0
  let unitsRead = 0
  let lit = 0
  for (const node of NODES) {
    const p = state.nodes[node.id]
    exercisesTotal += node.exercises.length
    if (!p) continue
    if (p.openedAt) opened += 1
    unitsRead += p.unitsRead.length
    if (node.units.every((u) => p.unitsRead.includes(u.id))) theoryDone += 1
    exercisesWritten += Object.keys(p.writings).length
    words += Object.values(p.writings).reduce((sum, w) => sum + w.words, 0)
    const level = masteryOf(state, node)
    if (level >= 3) lit += 1
  }
  const depthActions = unitsRead + exercisesWritten + state.synapses.length + state.contributions.length
  const total = depthActions + state.cardsSeen.length
  return {
    opened,
    theoryDone,
    exercisesWritten,
    exercisesTotal,
    words,
    unitsRead,
    synapses: state.synapses.length,
    contributions: state.contributions.length,
    cardsSeen: state.cardsSeen.length,
    depthActions,
    depthRatio: total === 0 ? 0 : depthActions / total,
    lit,
    masteryCounts: masteryCount(state),
    ration: {
      left: rationLeft(state),
      used: state.feed.cardsSeenToday,
      refills: state.feed.refillsToday,
    },
  }
}

export interface ThemeProgress {
  id: ThemeId
  total: number
  opened: number
  lit: number
  mastery: number
}

export function themeProgress(state: State): ThemeProgress[] {
  return THEMES.map((theme) => {
    const nodes = NODES.filter((n) => n.theme === theme.id)
    let opened = 0
    let lit = 0
    let sum = 0
    for (const node of nodes) {
      const level = masteryOf(state, node)
      if (level > 0) opened += 1
      if (level >= 3) lit += 1
      sum += level
    }
    return { id: theme.id, total: nodes.length, opened, lit, mastery: nodes.length ? sum / nodes.length : 0 }
  })
}

/* ─────────────────────────── Feed cards ─────────────────────────── */

export type FeedCard =
  | { id: string; kind: 'claim'; nodeId: string }
  | { id: string; kind: 'question'; nodeId: string }
  | { id: string; kind: 'drill'; nodeId: string; exercise: Exercise }
  | { id: string; kind: 'link'; nodeId: string; otherId: string; why: string }

/** Stable hash to rotate the order without randomness between renders. */
function hash(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967295
}

function neighborIds(nodeId: string): Set<string> {
  const set = new Set<string>()
  const node = NODE_BY_ID.get(nodeId)
  if (!node) return set
  for (const link of node.links) set.add(link.node)
  for (const other of NODES) {
    if (other.links.some((l) => l.node === nodeId)) set.add(other.id)
  }
  return set
}

export function buildFeed(state: State, options?: { ignoreConstellation?: boolean }): FeedCard[] {
  const constellation = state.constellation
  let pool = NODES
  if (state.settings.themeFilter) pool = pool.filter((n) => n.theme === state.settings.themeFilter)
  if (constellation.length && !options?.ignoreConstellation) {
    const allowed = new Set<string>(constellation)
    for (const id of constellation) for (const n of neighborIds(id)) allowed.add(n)
    pool = pool.filter((n) => allowed.has(n.id))
  }
  if (!pool.length) pool = NODES

  const today = dayKey()
  const cards: Array<{ card: FeedCard; score: number }> = []
  const seenLinks = new Set<string>()

  for (const node of pool) {
    const progress = state.nodes[node.id]
    const level = masteryOf(state, node)
    const inConstellation = constellation.includes(node.id)
    const base =
      (inConstellation ? 3000 : 0) +
      (progress?.openedAt ? 1100 : 0) +
      (level >= 2 ? 420 : 0) +
      (!progress?.openedAt ? 620 : 0)

    const push = (card: FeedCard, bonus = 0) => {
      const seen = state.cardsSeen.includes(card.id) ? 0 : 240
      const jitter = hash(`${today}:${card.id}`) * 160
      cards.push({ card, score: base + seen + jitter + bonus })
    }

    if (level < 5) {
      push({ id: `claim:${node.id}`, kind: 'claim', nodeId: node.id }, 180)
      push({ id: `q:${node.id}`, kind: 'question', nodeId: node.id }, 70)
      const exercise = node.exercises[0]
      if (exercise) push({ id: `drill:${node.id}:${exercise.id}`, kind: 'drill', nodeId: node.id, exercise }, 20)
    }
    for (const link of node.links) {
      if (!NODE_BY_ID.has(link.node)) continue
      const key = [node.id, link.node].sort().join('|')
      if (seenLinks.has(key)) continue
      seenLinks.add(key)
      push(
        { id: `link:${key}`, kind: 'link', nodeId: node.id, otherId: link.node, why: link.why },
        10,
      )
    }
  }

  // Novelty pushes, but does not rule: first, what you already started.
  cards.sort((a, b) => b.score - a.score)
  return cards.map((c) => c.card)
}

export function cardNode(card: FeedCard): BrainNode | undefined {
  return NODE_BY_ID.get(card.nodeId)
}

/** Cards written by the user in the feed (micro-contributions). */
export function cardContributionId(card: FeedCard): string {
  return `feed:${card.id}`
}

export interface RecentActivity {
  id: string
  nodeId: string
  kind: 'unit' | 'writing' | 'synapse' | 'contribution' | 'note'
  text: string
  at: string
}

export function recentActivity(state: State, limit = 12): RecentActivity[] {
  const items: RecentActivity[] = []
  for (const [nodeId, p] of Object.entries(state.nodes)) {
    const node = NODE_BY_ID.get(nodeId)
    if (!node) continue
    for (const unitId of p.unitsRead) {
      const unit = node.units.find((u) => u.id === unitId)
      if (!unit) continue
      items.push({
        id: `u:${nodeId}:${unitId}`,
        nodeId,
        kind: 'unit',
        text: unit.title,
        at: p.openedAt ?? new Date().toISOString(),
      })
    }
    for (const [exerciseId, writing] of Object.entries(p.writings)) {
      const ex = node.exercises.find((e) => e.id === exerciseId)
      items.push({
        id: `w:${nodeId}:${exerciseId}`,
        nodeId,
        kind: 'writing',
        text: ex?.title ?? 'Practice',
        at: writing.savedAt,
      })
    }
  }
  for (const s of state.synapses) {
    items.push({ id: s.id, nodeId: s.from, kind: 'synapse', text: s.why, at: s.createdAt })
  }
  for (const c of state.contributions) {
    items.push({
      id: c.id,
      nodeId: c.nodeId,
      kind: 'contribution',
      text: c.text,
      at: c.createdAt,
    })
  }
  return items.sort((a, b) => b.at.localeCompare(a.at)).slice(0, limit)
}

