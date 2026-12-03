import { NODES, NODE_BY_ID } from '../content/nodes'
import { THEMES, type ThemeId } from '../content/taxonomy'
import type { BrainNode, Exercise } from '../content/types'
import { dayKey } from './format'
import { rationLeft, type State } from './store'

/* ──────────────────── Progress and mastery ──────────────────── */

export function masteryOf(state: State, node: BrainNode): number {
  const p = state.nodes[node.id]
  if (!p?.openedAt) return 0
  const theory = node.units.every((u) => p.unitsRead.includes(u.id))
  const firstWriting = Object.keys(p.writings).length > 0
  const practice = node.exercises.every((e) => Boolean(p.writings[e.id]))
  const synthesis =
    state.synapses.some((s) => s.from === node.id || s.to === node.id) || p.note.trim().length >= 40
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

