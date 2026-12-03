import { useSyncExternalStore } from 'react'
import { dayKey, daysBetween, countWords } from './format'
import { NODE_BY_ID } from '../content/nodes'
import { THEME_BY_ID, type ThemeId } from '../content/taxonomy'
import { DEFAULT_PALETTE, isPaletteId, type PaletteId } from '../content/palettes'
import { clearTokenCache } from './tokens'
import { migrateLegacyState } from './legacy'

export const DAILY_RATION = 12
export const MAX_REFILLS = 6
const STORAGE_KEY = 'hivemind.v1'
/** Saves written before the rename, read once so progress is not lost. */
const LEGACY_STORAGE_KEY = 'brainhive.v1'
const VERSION = 1

export interface Writing {
  text: string
  words: number
  savedAt: string
}

export interface Synapse {
  id: string
  from: string
  to: string
  why: string
  createdAt: string
}

export type ContributionKind = 'nuance' | 'card' | 'note'

export interface Contribution {
  id: string
  nodeId: string
  text: string
  kind: ContributionKind
  /** If it was born from a Today card, so we do not ask for it twice. */
  cardId?: string
  createdAt: string
}

export interface NodeProgress {
  openedAt: string | null
  unitsRead: string[]
  writings: Record<string, Writing>
  note: string
}

export interface FeedState {
  day: string
  cardsSeenToday: number
  todayCardIds: string[]
  refillsToday: number
}

export interface State {
  version: number
  createdAt: string
  streak: { current: number; best: number; lastDay: string | null }
  nodes: Record<string, NodeProgress>
  synapses: Synapse[]
  contributions: Contribution[]
  cardsSeen: string[]
  feed: FeedState
  constellation: string[]
  settings: {
    introSeen: boolean
    themeFilter: ThemeId | null
    reducedMotion: boolean
    palette: PaletteId
  }
}

function emptyNode(): NodeProgress {
  return { openedAt: null, unitsRead: [], writings: {}, note: '' }
}

function defaultState(): State {
  return {
    version: VERSION,
    createdAt: new Date().toISOString(),
    streak: { current: 0, best: 0, lastDay: null },
    nodes: {},
    synapses: [],
    contributions: [],
    cardsSeen: [],
    feed: { day: dayKey(), cardsSeenToday: 0, todayCardIds: [], refillsToday: 0 },
    constellation: [],
    settings: { introSeen: false, themeFilter: null, reducedMotion: false, palette: DEFAULT_PALETTE },
  }
}

const str = (v: unknown, fallback = ''): string => (typeof v === 'string' ? v : fallback)
const num = (v: unknown, fallback = 0): number =>
  typeof v === 'number' && Number.isFinite(v) ? v : fallback
const bool = (v: unknown, fallback = false): boolean => (typeof v === 'boolean' ? v : fallback)
const strList = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []

function normWriting(v: unknown): Writing | null {
  // Compatibility: older versions stored plain text.
  if (typeof v === 'string') {
    const text = v.trim()
    return text ? { text, words: countWords(text), savedAt: new Date().toISOString() } : null
  }
  if (!v || typeof v !== 'object') return null
  const o = v as Partial<Writing>
  const text = typeof o.text === 'string' ? o.text : ''
  if (!text.trim()) return null
  return {
    text,
    words: Math.max(0, Math.round(num(o.words, countWords(text)))),
    savedAt: str(o.savedAt, new Date().toISOString()),
  }
}

/** State comes from localStorage or from a backup: its shape can never be trusted. */
function normalizeState(parsed: unknown): State {
  const base = defaultState()
  if (!parsed || typeof parsed !== 'object') return base
  const p = parsed as Partial<State>
  const nodes: Record<string, NodeProgress> = {}
  const rawNodes = p.nodes && typeof p.nodes === 'object' ? p.nodes : {}
  for (const [id, raw] of Object.entries(rawNodes)) {
    const node = NODE_BY_ID.get(id)
    if (!node || !raw || typeof raw !== 'object') continue
    const r = raw as Partial<NodeProgress>
    const validUnits = new Set(node.units.map((u) => u.id))
    const validExercises = new Set(node.exercises.map((e) => e.id))
    const readings = [...new Set(strList(r.unitsRead).filter((u) => validUnits.has(u)))]
    const writings: Record<string, Writing> = {}
    if (r.writings && typeof r.writings === 'object') {
      for (const [eid, value] of Object.entries(r.writings)) {
        if (!validExercises.has(eid)) continue
        const writing = normWriting(value)
        if (writing) writings[eid] = writing
      }
    }
    nodes[id] = {
      openedAt: typeof r.openedAt === 'string' ? r.openedAt : null,
      unitsRead: readings,
      writings,
      note: str(r.note),
    }
  }

  const rawSyn = Array.isArray(p.synapses) ? p.synapses : []
  const synapses: Synapse[] = []
  for (const item of rawSyn) {
    if (!item || typeof item !== 'object') continue
    const s = item as Partial<Synapse>
    const from = str(s.from)
    const to = str(s.to)
    if (!NODE_BY_ID.has(from) || !NODE_BY_ID.has(to) || from === to) continue
    const why = str(s.why).trim()
    if (!why) continue
    synapses.push({
      id: str(s.id, `s-${from}-${to}`),
      from,
      to,
      why,
      createdAt: str(s.createdAt, new Date().toISOString()),
    })
  }

  const rawContrib = Array.isArray(p.contributions) ? p.contributions : []
  const contributions: Contribution[] = []
  for (const item of rawContrib) {
    if (!item || typeof item !== 'object') continue
    const c = item as Partial<Contribution>
    const nodeId = str(c.nodeId)
    const text = str(c.text).trim()
    if (!NODE_BY_ID.has(nodeId) || !text) continue
    const kind: ContributionKind = c.kind === 'card' || c.kind === 'note' ? c.kind : 'nuance'
    contributions.push({
      id: str(c.id, `c-${nodeId}-${contributions.length}`),
      nodeId,
      text,
      kind,
      cardId: typeof c.cardId === 'string' ? c.cardId : undefined,
      createdAt: str(c.createdAt, new Date().toISOString()),
    })
  }

  const rawFeed = p.feed && typeof p.feed === 'object' ? p.feed : {}
  const feed = ensureDay({
    day: /^\d{4}-\d{2}-\d{2}$/.test(str((rawFeed as FeedState).day)) ? str((rawFeed as FeedState).day) : dayKey(),
    cardsSeenToday: Math.max(0, Math.round(num((rawFeed as FeedState).cardsSeenToday))),
    todayCardIds: strList((rawFeed as FeedState).todayCardIds),
    refillsToday: Math.min(MAX_REFILLS, Math.max(0, Math.round(num((rawFeed as FeedState).refillsToday)))),
  })

  const rawStreak = p.streak && typeof p.streak === 'object' ? p.streak : {}
  const streak = {
    current: Math.max(0, Math.round(num((rawStreak as State['streak']).current))),
    best: Math.max(0, Math.round(num((rawStreak as State['streak']).best))),
    lastDay: typeof (rawStreak as State['streak']).lastDay === 'string' ? (rawStreak as State['streak']).lastDay! : null,
  }

  const rawSettings = p.settings && typeof p.settings === 'object' ? p.settings : {}
  const maybeFilter = (rawSettings as State['settings']).themeFilter
  const maybePalette = (rawSettings as State['settings']).palette
  const settings = {
    introSeen: bool((rawSettings as State['settings']).introSeen),
    themeFilter: typeof maybeFilter === 'string' && maybeFilter in THEME_BY_ID ? (maybeFilter as ThemeId) : null,
    reducedMotion: bool((rawSettings as State['settings']).reducedMotion),
    palette: isPaletteId(maybePalette) ? maybePalette : DEFAULT_PALETTE,
  }

  const constellation = [...new Set(strList(p.constellation).filter((id) => NODE_BY_ID.has(id)))].slice(0, 5)

  return {
    version: VERSION,
    createdAt: str(p.createdAt, new Date().toISOString()),
    streak,
    nodes,
    synapses,
    contributions,
    cardsSeen: strList(p.cardsSeen),
    feed,
    constellation,
    settings,
  }
}

function load(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return defaultState()
    return normalizeState(migrateLegacyState(JSON.parse(raw)))
  } catch {
    return defaultState()
  }
}

function ensureDay(feed: FeedState): FeedState {
  const today = dayKey()
  if (feed.day === today) return feed
  return { day: today, cardsSeenToday: 0, todayCardIds: [], refillsToday: 0 }
}

let state: State = load()

/* The palette lives in the DOM as `data-palette`; the CSS does the rest. */
function applyPalette(id: PaletteId) {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.palette = id
  clearTokenCache()
  const channels = getComputedStyle(document.documentElement).getPropertyValue('--paper-rgb').trim()
  if (channels) {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', `rgb(${channels.replace(/\s+/g, ' ')})`)
  }
}

applyPalette(state.settings.palette)

const listeners = new Set<() => void>()

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* No storage: the session carries on in memory. */
  }
}

function commit(next: State) {
  state = next
  persist()
  listeners.forEach((l) => l())
}

function update(mutator: (draft: State) => void) {
  const draft: State = JSON.parse(JSON.stringify(state))
  draft.feed = ensureDay(draft.feed)
  mutator(draft)
  commit(draft)
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getState(): State {
  return state
}

export function useBrain(): State {
  return useSyncExternalStore(subscribe, getState, getState)
}

/* ─────────────────────────── Actions ──────────────────────────── */

function touchStreak(draft: State) {
  const today = dayKey()
  const last = draft.streak.lastDay
  if (last === today) return
  const gap = last ? daysBetween(last, today) : Infinity
  draft.streak.current = gap === 1 ? draft.streak.current + 1 : 1
  draft.streak.best = Math.max(draft.streak.best, draft.streak.current)
  draft.streak.lastDay = today
}

export function visitNode(nodeId: string) {
  update((draft) => {
    const p = draft.nodes[nodeId] ?? emptyNode()
    if (!p.openedAt) p.openedAt = new Date().toISOString()
    draft.nodes[nodeId] = p
    touchStreak(draft)
  })
}

export function markUnitRead(nodeId: string, unitId: string) {
  update((draft) => {
    const p = draft.nodes[nodeId] ?? emptyNode()
    if (!p.openedAt) p.openedAt = new Date().toISOString()
    if (!p.unitsRead.includes(unitId)) {
      p.unitsRead.push(unitId)
      draft.feed.refillsToday = Math.min(MAX_REFILLS, draft.feed.refillsToday + 1)
    }
    draft.nodes[nodeId] = p
    touchStreak(draft)
  })
}

export function unmarkUnitRead(nodeId: string, unitId: string) {
  update((draft) => {
    const p = draft.nodes[nodeId]
    if (!p) return
    p.unitsRead = p.unitsRead.filter((u) => u !== unitId)
  })
}

export function saveWriting(nodeId: string, exerciseId: string, text: string) {
  update((draft) => {
    const p = draft.nodes[nodeId] ?? emptyNode()
    if (!p.openedAt) p.openedAt = new Date().toISOString()
    const clean = text.trim()
    if (!clean) {
      delete p.writings[exerciseId]
    } else {
      p.writings[exerciseId] = { text: clean, words: countWords(clean), savedAt: new Date().toISOString() }
      touchStreak(draft)
    }
    draft.nodes[nodeId] = p
  })
}

export function setNote(nodeId: string, note: string) {
  update((draft) => {
    const p = draft.nodes[nodeId] ?? emptyNode()
    p.note = note
    if (note.trim().length > 0) touchStreak(draft)
    draft.nodes[nodeId] = p
  })
}

export function addContribution(
  nodeId: string,
  text: string,
  kind: ContributionKind = 'nuance',
  cardId?: string,
) {
  const clean = text.trim()
  if (!clean) return
  update((draft) => {
    draft.contributions.unshift({
      id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      nodeId,
      text: clean,
      kind,
      cardId,
      createdAt: new Date().toISOString(),
    })
    const p = draft.nodes[nodeId] ?? emptyNode()
    if (!p.openedAt) p.openedAt = new Date().toISOString()
    draft.nodes[nodeId] = p
    if (kind === 'card') draft.feed.refillsToday = Math.min(MAX_REFILLS, draft.feed.refillsToday + 1)
    touchStreak(draft)
  })
}

export function addSynapse(from: string, to: string, why: string) {
  const clean = why.trim()
  if (!clean || from === to) return
  update((draft) => {
    const exists = draft.synapses.some(
      (s) => (s.from === from && s.to === to) || (s.from === to && s.to === from),
    )
    if (exists) return
    draft.synapses.unshift({
      id: `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      from,
      to,
      why: clean,
      createdAt: new Date().toISOString(),
    })
    for (const id of [from, to]) {
      const p = draft.nodes[id] ?? emptyNode()
      if (!p.openedAt) p.openedAt = new Date().toISOString()
      draft.nodes[id] = p
    }
    touchStreak(draft)
  })
}

export function removeSynapse(id: string) {
  update((draft) => {
    draft.synapses = draft.synapses.filter((s) => s.id !== id)
  })
}

export function removeContribution(id: string) {
  update((draft) => {
    draft.contributions = draft.contributions.filter((c) => c.id !== id)
  })
}

export function registerCardView(cardId: string) {
  update((draft) => {
    if (draft.feed.todayCardIds.includes(cardId)) return
    draft.feed.todayCardIds.push(cardId)
    // If the ration is already closed, the card is not charged: it only counts as seen.
    if (rationLeft(draft) > 0) draft.feed.cardsSeenToday += 1
    if (!draft.cardsSeen.includes(cardId)) draft.cardsSeen.push(cardId)
  })
}

export function toggleConstellation(nodeId: string) {
  update((draft) => {
    if (draft.constellation.includes(nodeId)) {
      draft.constellation = draft.constellation.filter((id) => id !== nodeId)
    } else {
      if (draft.constellation.length >= 5) draft.constellation.shift()
      draft.constellation.push(nodeId)
    }
    const p = draft.nodes[nodeId] ?? emptyNode()
    if (!p.openedAt) p.openedAt = new Date().toISOString()
    draft.nodes[nodeId] = p
  })
}

export function setThemeFilter(theme: ThemeId | null) {
  update((draft) => {
    draft.settings.themeFilter = theme
  })
}

export function markIntroSeen() {
  update((draft) => {
    draft.settings.introSeen = true
  })
}

export function setPalette(id: PaletteId) {
  applyPalette(id)
  update((draft) => {
    draft.settings.palette = id
  })
}

export function setReducedMotion(value: boolean) {
  update((draft) => {
    draft.settings.reducedMotion = value
  })
}

export function exportJSON(): string {
  return JSON.stringify(state, null, 2)
}

export function importJSON(raw: string): { ok: boolean; message: string } {
  try {
    const parsed = JSON.parse(raw) as Partial<State>
    if (!parsed || typeof parsed !== 'object' || !parsed.nodes || typeof parsed.nodes !== 'object') {
      return { ok: false, message: 'That file does not look like a Hivemind backup.' }
    }
    const merged = normalizeState(migrateLegacyState(parsed))
    commit(merged)
    return { ok: true, message: 'Backup restored.' }
  } catch {
    return { ok: false, message: 'We could not read that file.' }
  }
}

export function resetAll() {
  const next = defaultState()
  applyPalette(next.settings.palette)
  commit(next)
}

export function rationLeft(s: State): number {
  return Math.max(0, DAILY_RATION + s.feed.refillsToday - s.feed.cardsSeenToday)
}

export function nodeProgress(s: State, nodeId: string): NodeProgress {
  return s.nodes[nodeId] ?? emptyNode()
}
