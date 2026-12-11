import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NODES, NODE_BY_ID, getNode, nodesOfSubtheme } from '../../content/nodes'
import { THEMES, THEME_BY_ID, tint, type ThemeId } from '../../content/taxonomy'
import type { State } from '../../lib/store'
import { setThemeFilter, toggleConstellation } from '../../lib/store'
import { masteryOf, pathView } from '../../lib/derive'
import { navigate } from '../../lib/router'
import { BRAIN_OUTLINE } from '../../lib/brain'
import { mapLabel } from '../../content/mapLabels'
import { token, withAlpha } from '../../lib/tokens'
import { inkHex, inkVar } from '../../lib/inks'
import { HEX_PATH, HEX_POINTS, HEX_SIZE, U, buildLayout, type Cell } from './layout'
import { Honey, IconClose, IconFit, IconMinus, IconPlus } from '../../components/Icons'
import '../../styles/map.css'

const LAYOUT = buildLayout(NODES)
const SIZE = HEX_SIZE
const INNER_SCALE = 1 - 0.057
const INNER_WIDTH = Math.sqrt(3) * SIZE * 0.92

const OUTLINE_PATH =
  BRAIN_OUTLINE.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(x * 100).toFixed(2)},${(y * 100).toFixed(2)}`).join(
    ' ',
  ) + ' Z'

type View = { cx: number; cy: number; k: number }

const HOME_VIEW: View = {
  cx: LAYOUT.bounds.x + LAYOUT.bounds.w / 2,
  cy: LAYOUT.bounds.y + LAYOUT.bounds.h / 2,
  k: 1,
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

/** Two balanced lines; if there is a single word, a single line. */
function wrapTitle(title: string): string[] {
  const words = title.split(' ')
  if (words.length < 2) return [title]
  let best = 1
  let bestDiff = Infinity
  for (let i = 1; i < words.length; i++) {
    const left = words.slice(0, i).join(' ')
    const right = words.slice(i).join(' ')
    const diff = Math.abs(left.length - right.length)
    if (diff < bestDiff) {
      bestDiff = diff
      best = i
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

function vbFor(view: View) {
  const w = LAYOUT.bounds.w / view.k
  const h = LAYOUT.bounds.h / view.k
  return { x: view.cx - w / 2, y: view.cy - h / 2, w, h }
}

function frameFor(rect: { width: number; height: number }, view: View) {
  const vb = vbFor(view)
  const scale = Math.min(rect.width / vb.w, rect.height / vb.h)
  return { scale, offX: (rect.width - vb.w * scale) / 2, offY: (rect.height - vb.h * scale) / 2 }
}

/* ─────────────────────── Static geometry (built once) ───────────────────────
 *
 * The honeycomb has 792 cells but only a handful of visual styles. Rendering
 * one <g> with 2-4 <path>s per cell meant ~3250 SVG elements and a full layer
 * rebuild on every selection/filter/progress change. Instead, cells are
 * grouped into style buckets: one <path> per bucket whose `d` concatenates
 * the (absolute) hexagon of every cell in it. Only the 40 node cells keep an
 * interactive layer. Level fills are pre-clipped polygons, so no per-cell
 * clipPath is needed at all. */

function absHexPath(cell: Cell, scale: number): string {
  const pts: string[] = []
  for (const [x, y] of HEX_POINTS) pts.push(`${(cell.x + x * scale).toFixed(2)},${(cell.y + y * scale).toFixed(2)}`)
  return `M${pts.join(' L')} Z`
}

const CELL_ABS_HEX = LAYOUT.cells.map((c) => absHexPath(c, 1))
const CELL_ABS_INNER = LAYOUT.cells.map((c) => absHexPath(c, INNER_SCALE))
const CELL_INDEX = new Map(LAYOUT.cells.map((c, i) => [c.key, i]))

/** Cells that carry a node, in layout order; `slot` indexes the levels array. */
const NODE_CELLS: Array<{ cell: Cell; idx: number; slot: number }> = []
/** Per cell: slot into NODE_CELLS/levels, or -1 for uncharted cells. */
const CELL_SLOT: number[] = LAYOUT.cells.map(() => -1)
LAYOUT.cells.forEach((cell, idx) => {
  if (!cell.nodeId) return
  const slot = NODE_CELLS.length
  NODE_CELLS.push({ cell, idx, slot })
  CELL_SLOT[idx] = slot
})

/** Neighbouring cell indexes of a selected node's cell (static topology). */
const NEIGHBOR_IDX_BY_NODE = new Map<string, number[]>()
for (const { cell } of NODE_CELLS) {
  const idxs: number[] = []
  for (const key of cell.neighbors) {
    const i = CELL_INDEX.get(key)
    if (i !== undefined) idxs.push(i)
  }
  NEIGHBOR_IDX_BY_NODE.set(cell.nodeId!, idxs)
}

/** Sutherland–Hodgman clip of a polygon to a horizontal slab [minY, maxY]. */
function clipY(poly: Array<[number, number]>, minY = -Infinity, maxY = Infinity): Array<[number, number]> {
  const out: Array<[number, number]> = []
  for (let i = 0; i < poly.length; i++) {
    const cur = poly[i]
    const prev = poly[(i + poly.length - 1) % poly.length]
    const curIn = cur[1] >= minY && cur[1] <= maxY
    const prevIn = prev[1] >= minY && prev[1] <= maxY
    if (curIn !== prevIn) {
      const t = (minY === -Infinity || (cur[1] < minY) !== (prev[1] < minY) ? minY : maxY)
      const tt = (t - prev[1]) / (cur[1] - prev[1] || 1)
      out.push([prev[0] + (cur[0] - prev[0]) * tt, t])
    }
    if (curIn) out.push(cur)
  }
  return out
}

function polyPath(pts: Array<[number, number]>): string {
  if (pts.length < 3) return ''
  return `M${pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' L')} Z`
}

/**
 * Level fill, pre-clipped to the hexagon: the old code drew two <rect>s
 * clipped by a shared clipPath per filled cell. Same geometry, no clip:
 * `fill` below the level line, `band` the 0.4-unit strip on top of it.
 */
const FILL_PATHS: Record<number, { fill: string; band: string }> = {}
for (let level = 1; level <= 5; level++) {
  const fillH = (level / 5) * (SIZE * 2) * 0.94
  const y0 = SIZE - fillH
  FILL_PATHS[level] = {
    fill: polyPath(clipY(HEX_POINTS, y0)),
    band: polyPath(clipY(HEX_POINTS, y0 - 0.4, y0)),
  }
}

interface LabelData {
  cell: Cell
  theme: ThemeId
  lines: string[]
  baseSize: number
  tx: number
  ty: number
  outer: boolean
}

const LABEL_DATA: LabelData[] = NODE_CELLS.map(({ cell }) => {
  const node = NODE_BY_ID.get(cell.nodeId!)!
  const parts = wrapTitle(mapLabel(node))
  const maxLen = Math.max(...parts.map((p) => p.length))
  const baseSize = Math.min(SIZE * 0.34, (INNER_WIDTH * 0.94) / (maxLen * 0.64))
  const dist = Math.hypot(cell.x, cell.y) || 1
  const inset = cell.outer ? Math.min(SIZE * 0.48, dist) : 0
  return {
    cell,
    theme: cell.theme,
    lines: parts,
    baseSize,
    tx: cell.x - (cell.x / dist) * inset,
    ty: cell.y - (cell.y / dist) * inset,
    outer: cell.edge,
  }
})

/** `tint` reparses the hex on every call; the map only uses a fixed set of alphas. */
const tintCache = new Map<string, string>()
function tintCached(hex: string, alpha: number): string {
  const key = `${hex}|${alpha}`
  const hit = tintCache.get(key)
  if (hit) return hit
  const value = tint(hex, alpha)
  tintCache.set(key, value)
  return value
}

/* ─────────────────────────── Grouped cell layers ─────────────────────────── */

interface Bucket {
  key: string
  theme: ThemeId
  d: string
  fill: string
  stroke: string
  strokeWidth: number
}

const FILL_KINDS = ['empty', 'L0', 'L1', 'L2', 'L3', 'L4', 'L5']
const STROKE_KINDS = ['edge', 'node', 'empty']
const OVERLAY_KINDS = ['empty', 'inner']

function buildBuckets(levels: number[], selectedId: string | null, palette: string) {
  void palette
  const byTheme = new Map<ThemeId, string>()
  const hexOf = (id: ThemeId) => {
    let hex = byTheme.get(id)
    if (!hex) {
      hex = inkHex(id)
      byTheme.set(id, hex)
    }
    return hex
  }
  const lineSoft = token('--line-soft')
  const selectedCell = selectedId ? LAYOUT.nodeCell.get(selectedId) : undefined
  const selectedIdx = selectedCell ? CELL_INDEX.get(selectedCell.key) : -1

  const fills = new Map<string, string[]>()
  const strokes = new Map<string, string[]>()
  const overlays = new Map<string, string[]>()
  const add = (map: Map<string, string[]>, key: string, d: string) => {
    const list = map.get(key)
    if (list) list.push(d)
    else map.set(key, [d])
  }

  for (let i = 0; i < LAYOUT.cells.length; i++) {
    const cell = LAYOUT.cells[i]
    const slot = CELL_SLOT[i]
    const theme = cell.theme
    add(fills, `${theme}|${slot >= 0 ? `L${levels[slot]}` : 'empty'}`, CELL_ABS_HEX[i])
    add(strokes, `${theme}|${cell.edge ? 'edge' : slot >= 0 ? 'node' : 'empty'}`, CELL_ABS_HEX[i])
    if (slot >= 0) {
      if (i !== selectedIdx) add(overlays, `${theme}|inner`, CELL_ABS_INNER[i])
    } else {
      add(overlays, `${theme}|empty`, CELL_ABS_HEX[i])
    }
  }

  const finish = (map: Map<string, string[]>, kinds: string[], style: (theme: ThemeId, kind: string) => Omit<Bucket, 'key' | 'theme' | 'd'>): Bucket[] => {
    const out: Bucket[] = []
    for (const theme of THEMES) {
      for (const kind of kinds) {
        const key = `${theme.id}|${kind}`
        const list = map.get(key)
        if (!list?.length) continue
        out.push({ key, theme: theme.id, d: list.join(''), ...style(theme.id, kind) })
      }
    }
    return out
  }

  return {
    fills: finish(fills, FILL_KINDS, (theme, kind) => ({
      fill: tintCached(hexOf(theme), kind === 'empty' ? 0.045 : 0.2 + Number(kind.slice(1)) * 0.02),
      stroke: 'none',
      strokeWidth: 0,
    })),
    strokes: finish(strokes, STROKE_KINDS, (theme, kind) => ({
      fill: 'none',
      stroke: kind === 'edge' ? tintCached(hexOf(theme), 0.6) : kind === 'node' ? tintCached(hexOf(theme), 0.45) : lineSoft,
      strokeWidth: kind === 'edge' ? 1.1 : kind === 'node' ? 1 : 0.4,
    })),
    overlays: finish(overlays, OVERLAY_KINDS, (theme, kind) =>
      kind === 'inner'
        ? { fill: 'none', stroke: tintCached(hexOf(theme), 0.4), strokeWidth: 0.6 }
        : { fill: 'none', stroke: tintCached(hexOf(theme), 0.22), strokeWidth: 0.4 },
    ),
  }
}

interface CellsLayerProps {
  levels: number[]
  selectedId: string | null
  filter: ThemeId | null
  palette: string
  onSelectNode: (id: string) => void
}

const CellsLayer = memo(function CellsLayer({ levels, selectedId, filter, palette, onSelectNode }: CellsLayerProps) {
  const { fills, strokes, overlays } = useMemo(
    () => buildBuckets(levels, selectedId, palette),
    [levels, selectedId, palette],
  )
  const dimOpacity = (theme: ThemeId) => (filter && theme !== filter ? 0.24 : 1)

  const selectedCell = selectedId ? LAYOUT.nodeCell.get(selectedId) : undefined
  const selectedIdx = selectedCell ? CELL_INDEX.get(selectedCell.key) : -1
  const neighborIdxs = selectedId ? NEIGHBOR_IDX_BY_NODE.get(selectedId) ?? [] : []

  const bucketPath = (b: Bucket) => (
    <path
      key={b.key}
      d={b.d}
      fill={b.fill}
      stroke={b.stroke}
      strokeWidth={b.strokeWidth}
      vectorEffect="non-scaling-stroke"
      className="cellpath"
      style={{ opacity: dimOpacity(b.theme) }}
    />
  )

  return (
    <>
      <g clipPath="url(#brainclip)">
        {fills.map(bucketPath)}
        {strokes.map(bucketPath)}
        {NODE_CELLS.map(({ cell, idx, slot }) => {
          const level = levels[slot]
          if (!level) return null
          const hex = inkHex(cell.theme)
          const dim = Boolean(filter) && cell.theme !== filter
          return (
            <g key={cell.key} transform={`translate(${cell.x} ${cell.y})`} className={`cellfill${dim ? ' is-dim' : ''}`}>
              <path d={FILL_PATHS[level].fill} fill={tintCached(hex, 0.36)} />
              <path d={FILL_PATHS[level].band} fill={tintCached(hex, 0.9)} />
            </g>
          )
        })}
        {overlays.map(bucketPath)}
        {selectedCell && selectedIdx !== undefined && selectedIdx >= 0 && (
          <>
            <path
              d={CELL_ABS_HEX[selectedIdx]}
              fill="none"
              stroke={token('--accent')}
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              className="cellpath"
              style={{ opacity: dimOpacity(selectedCell.theme) }}
            />
            <path
              d={CELL_ABS_INNER[selectedIdx]}
              fill="none"
              stroke={token('--accent')}
              strokeWidth={1.3}
              vectorEffect="non-scaling-stroke"
              className="cellpath"
              style={{ opacity: dimOpacity(selectedCell.theme) }}
            />
          </>
        )}
        {neighborIdxs.map((i) => {
          const cell = LAYOUT.cells[i]
          return (
            <path
              key={`n-${cell.key}`}
              d={CELL_ABS_INNER[i]}
              fill="none"
              stroke={token('--ink')}
              strokeWidth={0.9}
              strokeDasharray="3 2.4"
              vectorEffect="non-scaling-stroke"
              className="cellpath"
              style={{ opacity: dimOpacity(cell.theme) }}
            />
          )
        })}
      </g>
      {NODE_CELLS.map(({ cell }) => {
        const node = NODE_BY_ID.get(cell.nodeId!)!
        const theme = THEME_BY_ID[cell.theme]
        return (
          <g
            key={cell.key}
            transform={`translate(${cell.x} ${cell.y})`}
            className="cell cell--node"
            style={{ '--theme': inkHex(cell.theme) } as React.CSSProperties}
            onClick={(event) => {
              event.stopPropagation()
              onSelectNode(node.id)
            }}
            onDoubleClick={() => navigate({ name: 'node', id: node.id })}
            tabIndex={0}
            role="button"
            aria-label={`${node.title}, ${theme?.name}`}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onSelectNode(node.id)
              }
            }}
          >
            <title>{`${node.title} — ${theme?.name}`}</title>
            <path
              d={HEX_PATH}
              fill="transparent"
              stroke="transparent"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              pointerEvents="all"
            />
          </g>
        )
      })}
    </>
  )
})

interface LabelsLayerProps {
  visible: boolean
  scaleQ: number
  filter: ThemeId | null
  levels: number[]
  palette: string
}

const LabelsLayer = memo(function LabelsLayer({ visible, scaleQ, filter, levels, palette }: LabelsLayerProps) {
  void palette
  if (!visible) return null
  const paperStroke = withAlpha('--paper-light-rgb', 0.92)
  const paperLight = token('--paper-light')
  return (
    <g>
      {LABEL_DATA.map((data, slot) => {
        if (filter && data.theme !== filter) return null
        const level = levels[slot] ?? 0
        const fontSize = Math.max(data.baseSize, Math.min(14 / scaleQ, SIZE * 0.9))
        const solid = level >= 3
        const hex = inkHex(data.theme)
        return (
          <g
            key={data.cell.key}
            transform={`translate(${data.tx} ${data.ty})`}
            className={data.outer ? 'celllabel is-outer' : 'celllabel'}
            pointerEvents="none"
          >
            <text
              textAnchor="middle"
              dominantBaseline="middle"
              fill={solid ? paperLight : hex}
              paintOrder="stroke"
              stroke={solid ? tintCached(hex, 0.95) : paperStroke}
              strokeWidth={2.4 / scaleQ}
              strokeLinejoin="round"
              style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize }}
            >
              {data.lines.map((line, i) => (
                <tspan key={i} x={0} y={(i - (data.lines.length - 1) / 2) * (fontSize * 1.16)}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        )
      })}
    </g>
  )
})

const ThemeLabelsLayer = memo(function ThemeLabelsLayer({
  visible,
  scaleQ,
  palette,
}: {
  visible: boolean
  scaleQ: number
  palette: string
}) {
  void palette
  if (!visible) return null
  const paperStroke = withAlpha('--paper-light-rgb', 0.92)
  return (
    <g className="themelabels">
      {THEMES.map((theme) => (
        <g
          key={theme.id}
          className="themelabel"
          transform={`translate(${theme.anchor[0] * U} ${theme.anchor[1] * U})`}
          role="button"
          tabIndex={0}
          aria-label={`View the ${theme.name} lobe`}
          onClick={(event) => {
            event.stopPropagation()
            setThemeFilter(theme.id)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setThemeFilter(theme.id)
            }
          }}
        >
          <text
            textAnchor="middle"
            dominantBaseline="middle"
            fill={inkHex(theme.id)}
            opacity={1}
            paintOrder="stroke"
            stroke={paperStroke}
            strokeWidth={3.4 / scaleQ}
            strokeLinejoin="round"
            style={{ fontFamily: 'var(--font)', fontWeight: 600, fontSize: 14 / scaleQ }}
          >
            {theme.name}
          </text>
        </g>
      ))}
    </g>
  )
})

interface BrainMapProps {
  state: State
  selectedId: string | null
  onSelect: (id: string | null) => void
  filter: ThemeId | null
}

export function BrainMap({ state, selectedId, onSelect, filter }: BrainMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [box, setBox] = useState({ w: 1200, h: 700 })
  const boxRef = useRef(box)
  const [view, setView] = useState<View>(HOME_VIEW)
  const viewRef = useRef<View>(view)
  const syncedRef = useRef<View>(view)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const drag = useRef<{ moved: number; scale: number; captured: boolean } | null>(null)
  const pinch = useRef<{ dist: number; cx: number; cy: number } | null>(null)
  const suppressClick = useRef(0)
  const animRef = useRef<number | null>(null)
  const syncRef = useRef<number | null>(null)
  const rectRef = useRef<{ left: number; top: number; width: number; height: number; at: number } | null>(null)
  /** Active CSS-transform pan (translation only; baked into the viewBox on release). */
  const panCss = useRef<{ cx: number; cy: number; scale: number; x: number; y: number; lastX: number; lastY: number } | null>(null)

  // The view lives in viewRef during a gesture and is painted straight to the
  // DOM (one attribute write); React state is reconciled at most once per
  // frame, and only so the label layers can follow the zoom scale.
  const applyViewDom = useCallback((v: View) => {
    viewRef.current = v
    const svg = svgRef.current
    if (!svg) return
    const vb = vbFor(v)
    svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`)
  }, [])

  const syncNow = useCallback(() => {
    if (syncedRef.current === viewRef.current) return
    syncedRef.current = viewRef.current
    setView(viewRef.current)
  }, [])

  const requestSync = useCallback(() => {
    if (syncRef.current !== null) return
    syncRef.current = requestAnimationFrame(() => {
      syncRef.current = null
      syncNow()
    })
  }, [syncNow])

  const cancelAnim = useCallback(() => {
    if (animRef.current !== null) cancelAnimationFrame(animRef.current)
    animRef.current = null
  }, [])

  /** Cached svg rect: reading it on every pointermove forces a sync layout. */
  const freshRect = useCallback((force = false) => {
    const svg = svgRef.current
    if (!svg) return null
    const now = performance.now()
    const cached = rectRef.current
    const b = boxRef.current
    if (!force && cached && now - cached.at < 250 && cached.width === b.w && cached.height === b.h) return cached
    const dom = svg.getBoundingClientRect()
    const rect = { left: dom.left, top: dom.top, width: dom.width, height: dom.height, at: now }
    rectRef.current = rect
    return rect
  }, [])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const size = { w: entry.contentRect.width, h: entry.contentRect.height }
      boxRef.current = size
      rectRef.current = null
      setBox(size)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const clampView = useCallback((v: View): View => {
    const b = LAYOUT.bounds
    const mx = b.w * 0.18
    const my = b.h * 0.18
    return {
      k: clamp(v.k, 0.8, 7),
      cx: clamp(v.cx, b.x - mx, b.x + b.w + mx),
      cy: clamp(v.cy, b.y - my, b.y + b.h + my),
    }
  }, [])

  /** Bake an in-flight CSS pan into the viewBox and clear the transform. */
  const commitCssPan = useCallback(() => {
    const pan = panCss.current
    if (!pan) return
    panCss.current = null
    const svg = svgRef.current
    if (svg) svg.style.transform = ''
    const v = viewRef.current
    applyViewDom(
      clampView({ k: v.k, cx: pan.cx - (pan.lastX - pan.x) / pan.scale, cy: pan.cy - (pan.lastY - pan.y) / pan.scale }),
    )
  }, [applyViewDom, clampView])

  const zoomAt = useCallback(
    (factor: number, clientX: number, clientY: number, forceRect = false) => {
      commitCssPan()
      const rect = freshRect(forceRect)
      if (!rect) return
      const prev = viewRef.current
      const { scale, offX, offY } = frameFor(rect, prev)
      const vb = vbFor(prev)
      const px = vb.x + (clientX - rect.left - offX) / scale
      const py = vb.y + (clientY - rect.top - offY) / scale
      const k = clamp(prev.k * factor, 0.8, 7)
      const ratio = prev.k / k
      applyViewDom(clampView({ k, cx: px + (prev.cx - px) * ratio, cy: py + (prev.cy - py) * ratio }))
      requestSync()
    },
    [clampView, freshRect, applyViewDom, requestSync, commitCssPan],
  )

  const animateTo = useCallback(
    (target: View) => {
      commitCssPan()
      cancelAnim()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        applyViewDom(clampView(target))
        syncNow()
        return
      }
      const from = viewRef.current
      const t0 = performance.now()
      const dur = 420
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur)
        const e = 1 - Math.pow(1 - t, 3)
        applyViewDom(
          clampView({
            cx: from.cx + (target.cx - from.cx) * e,
            cy: from.cy + (target.cy - from.cy) * e,
            k: from.k + (target.k - from.k) * e,
          }),
        )
        requestSync()
        if (t < 1) animRef.current = requestAnimationFrame(step)
        else {
          animRef.current = null
          syncNow()
        }
      }
      animRef.current = requestAnimationFrame(step)
    },
    [cancelAnim, clampView, applyViewDom, requestSync, syncNow, commitCssPan],
  )

  useEffect(
    () => () => {
      cancelAnim()
      if (syncRef.current !== null) cancelAnimationFrame(syncRef.current)
    },
    [cancelAnim],
  )

  // When filtering a lobe, the map travels to it. "Show all" returns to the framing.
  useEffect(() => {
    if (!filter) {
      const v = viewRef.current
      const home = Math.abs(v.cx - HOME_VIEW.cx) < 0.5 && Math.abs(v.cy - HOME_VIEW.cy) < 0.5 && Math.abs(v.k - HOME_VIEW.k) < 0.01
      if (!home) animateTo(HOME_VIEW)
      return
    }
    const region = LAYOUT.regions.find((r) => r.theme.id === filter)
    if (!region || box.w < 10 || box.h < 10) return
    const xs = region.cells.map((c) => c.x)
    const ys = region.cells.map((c) => c.y)
    const minX = Math.min(...xs)
    const maxX = Math.max(...xs)
    const minY = Math.min(...ys)
    const maxY = Math.max(...ys)
    const pad = SIZE * 1.7
    const w = maxX - minX + pad * 2
    const h = maxY - minY + pad * 2
    const fitScale = Math.min(box.w / LAYOUT.bounds.w, box.h / LAYOUT.bounds.h)
    const k = clamp(Math.min(box.w / w, box.h / h) / fitScale, 1.05, 7)
    animateTo({ cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, k })
  }, [filter, box.w, box.h, animateTo])

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      cancelAnim()
      zoomAt(event.deltaY < 0 ? 1.12 : 1 / 1.12, event.clientX, event.clientY)
    }
    svg.addEventListener('wheel', onWheel, { passive: false })
    return () => svg.removeEventListener('wheel', onWheel)
  }, [cancelAnim, zoomAt])

  const centerZoom = (factor: number) => {
    const rect = freshRect(true)
    if (!rect) return
    zoomAt(factor, rect.left + rect.width / 2, rect.top + rect.height / 2)
  }

  const frameScale = () => frameFor({ width: boxRef.current.w, height: boxRef.current.h }, viewRef.current).scale

  const onPointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    cancelAnim()
    freshRect(true)
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.current.size === 1) {
      drag.current = { moved: 0, scale: frameScale(), captured: false }
      pinch.current = null
      const v = viewRef.current
      panCss.current = { cx: v.cx, cy: v.cy, scale: drag.current.scale, x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY }
    } else if (pointers.current.size === 2) {
      commitCssPan()
      const [a, b] = [...pointers.current.values()]
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }
      drag.current = null
    }
  }

  const onPointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const last = pointers.current.get(event.pointerId)
    if (!last) return
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    const svg = svgRef.current
    if (!svg) return

    if (pointers.current.size === 1 && drag.current) {
      const dx = event.clientX - last.x
      const dy = event.clientY - last.y
      drag.current.moved += Math.abs(dx) + Math.abs(dy)
      if (!drag.current.captured && drag.current.moved > 4) {
        svg.setPointerCapture(event.pointerId)
        drag.current.captured = true
      }
      // Pan by CSS transform: the compositor moves the already-rasterised
      // svg, so a drag costs no layout and no repaint per frame. The view
      // is baked back into the viewBox when the pointer is released.
      const pan = panCss.current
      if (pan) {
        pan.lastX = event.clientX
        pan.lastY = event.clientY
        svg.style.transform = `translate(${pan.lastX - pan.x}px, ${pan.lastY - pan.y}px)`
      }
    } else if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      const cx = (a.x + b.x) / 2
      const cy = (a.y + b.y) / 2
      const scale = frameScale()
      const dx = (cx - pinch.current.cx) / scale
      const dy = (cy - pinch.current.cy) / scale
      if (Math.abs(dx) + Math.abs(dy) > 0.01) {
        const v = viewRef.current
        applyViewDom(clampView({ ...v, cx: v.cx - dx, cy: v.cy - dy }))
      }
      const ratio = dist / Math.max(1, pinch.current.dist)
      if (Math.abs(ratio - 1) > 0.003) zoomAt(ratio, cx, cy)
      pinch.current = { dist, cx, cy }
    }
  }

  const endPointer = (event: React.PointerEvent<SVGSVGElement>) => {
    pointers.current.delete(event.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    if (pointers.current.size === 0) {
      if (drag.current && drag.current.moved > 8) suppressClick.current = Date.now() + 240
      drag.current = null
      commitCssPan()
      syncNow()
    }
  }

  const selectCell = useCallback(
    (nodeId: string) => {
      if (Date.now() < suppressClick.current) return
      onSelect(nodeId)
    },
    [onSelect],
  )

  const levels = useMemo(
    () => NODE_CELLS.map(({ cell }) => masteryOf(state, NODE_BY_ID.get(cell.nodeId!)!)),
    [state],
  )
  const palette = state.settings.palette

  const vb = vbFor(view)
  const displayScale = Math.max(0.01, Math.min(box.w / vb.w, box.h / vb.h))
  // Labels keep a near-constant screen size; quantise the scale (~2% steps)
  // so a pure pan never re-renders them and a zoom only re-renders on steps.
  const scaleQ = Math.exp(Math.round(Math.log(displayScale) * 50) / 50)
  const showLabels = view.k >= 1.55

  return (
    <div ref={wrapRef} className={`brainmap${filter ? ' has-filter' : ''}`}>
      <svg
        ref={svgRef}
        className="brainmap__svg"
        style={{ transformOrigin: '0 0' }}
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onClick={() => onSelect(null)}
        onDoubleClick={(event) => zoomAt(1.6, event.clientX, event.clientY, true)}
      >
        <defs>
          <clipPath id="brainclip">
            <path d={OUTLINE_PATH} />
          </clipPath>
        </defs>

        <path d={OUTLINE_PATH} fill={token('--wash')} transform="translate(0 3.4)" />

        <CellsLayer levels={levels} selectedId={selectedId} filter={filter} palette={palette} onSelectNode={selectCell} />

        <path
          d={OUTLINE_PATH}
          fill="none"
          stroke={token('--line-strong')}
          strokeWidth={1.1}
          vectorEffect="non-scaling-stroke"
        />

        <ThemeLabelsLayer visible={!showLabels} scaleQ={scaleQ} palette={palette} />

        {/* Labels live outside the clip: if a cell on the border gets cut,
            the name stays whole. They shift just slightly towards the centre. */}
        <LabelsLayer visible={showLabels} scaleQ={scaleQ} filter={filter} levels={levels} palette={palette} />
      </svg>

      <div className="brainmap__controls">
        <button className="mapbtn" onClick={() => centerZoom(1.35)} aria-label="Zoom in" title="Zoom in">
          <IconPlus size={17} />
        </button>
        <button className="mapbtn" onClick={() => centerZoom(1 / 1.35)} aria-label="Zoom out" title="Zoom out">
          <IconMinus size={17} />
        </button>
        <button
          className="mapbtn"
          onClick={() => {
            cancelAnim()
            applyViewDom(clampView({ ...HOME_VIEW }))
            syncNow()
          }}
          aria-label="Fit to view"
          title="Fit to view"
        >
          <IconFit size={17} />
        </button>
      </div>
    </div>
  )
}

export function NodeSheet({ nodeId, state, onClose }: { nodeId: string; state: State; onClose: () => void }) {
  const node = getNode(nodeId)
  if (!node) return null
  const theme = THEME_BY_ID[node.theme]
  const level = masteryOf(state, node)
  const view = pathView(state, node)
  const inConstellation = state.constellation.includes(node.id)
  const links = node.links
    .map((link) => ({ why: link.why, node: NODE_BY_ID.get(link.node) }))
    .filter((l) => l.node)
  // A mutual pair would be listed twice (once as a link, once as a backlink) and
  // counted twice in the badge: 26 of the 40 nodes have one.
  const linked = new Set(node.links.map((l) => l.node))
  const backlinks = NODES.filter(
    (n) => n.id !== node.id && !linked.has(n.id) && n.links.some((l) => l.node === node.id),
  ).slice(0, 3)

  return (
    <aside className="sheet" style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}>
      <div className="sheet__head">
        <div className="themebar">
          <span className="themebar__dot" />
          <span className="themebar__name">{theme.name}</span>
          <span className="themebar__sep">›</span>
          <span className="themebar__name themebar__name--muted">
            {theme.subthemes.find((s) => s.id === node.subtheme)?.name}
          </span>
        </div>
        <button className="sheet__close" onClick={onClose} aria-label="Close">
          <IconClose size={15} />
        </button>
      </div>

      <h2 className="sheet__title">{node.title}</h2>

      <div className="sheet__level">
        <Honey level={level} size="lg" />
      </div>

      <p className="sheet__thesis">{node.thesis}</p>

      <div className="sheet__stats">
        <div>
          <b>{node.units.length}</b>
          <span>units</span>
        </div>
        <div>
          <b>{node.exercises.length}</b>
          <span>practices</span>
        </div>
        <div>
          <b>{node.minutes}′</b>
          <span>of reading</span>
        </div>
      </div>

      <div className="sheet__actions">
        <button
          className="btn btn--primary"
          onClick={() =>
            navigate({
              name: 'node',
              id: node.id,
              // A finished node starts over from the opening, not from its ending.
              step: view.steps[view.complete ? 0 : view.pendingIndex].id,
            })
          }
        >
          {view.doneCount > 0 && !view.complete
            ? `Continue · ${view.doneCount}/${view.total}`
            : view.complete
              ? 'Walk it again'
              : 'Enter the node'}
        </button>
        <button
          className={`btn btn--ghost${inConstellation ? ' is-on' : ''}`}
          onClick={() => toggleConstellation(node.id)}
          aria-pressed={inConstellation}
        >
          {inConstellation ? 'In your constellation' : 'To the constellation'}
        </button>
      </div>

      <div className="sheet__links">
        <div className="sheet__label">
          <span className="meta">Connections</span>
          <span className="meta">{links.length + backlinks.length}</span>
        </div>
        {links.map(({ node: other, why }) => (
          <button
            key={other!.id}
            className="sheet__link"
            onClick={() => navigate({ name: 'node', id: other!.id })}
            style={{ '--link': inkVar(other!.theme) } as React.CSSProperties}
          >
            <span className="sheet__link-title">{other!.title}</span>
            <span className="sheet__link-why">{why}</span>
          </button>
        ))}
        {backlinks.map((other) => (
          <button
            key={other.id}
            className="sheet__link"
            onClick={() => navigate({ name: 'node', id: other.id })}
            style={{ '--link': inkVar(other.theme) } as React.CSSProperties}
          >
            <span className="sheet__link-title">{other.title}</span>
            <span className="sheet__link-why">
              {other.links.find((l) => l.node === node.id)?.why ?? 'Weaves towards this node.'}
            </span>
          </button>
        ))}
      </div>
    </aside>
  )
}

export function ThemeRail({
  state,
  filter,
  onFilter,
}: {
  state: State
  filter: ThemeId | null
  onFilter: (id: ThemeId | null) => void
}) {
  const counts = useMemo(() => countThemes(state), [state.nodes])
  return (
    <div className="rail">
      <div className="rail__head">
        <span className="rail__title">Areas</span>
        {filter && (
          <button className="rail__all" onClick={() => onFilter(null)}>
            All
          </button>
        )}
      </div>
      <div className="rail__list">
        {(filter ? THEMES.filter((theme) => theme.id === filter) : THEMES).map((theme) => {
          const entry = counts.get(theme.id)!
          const active = filter === theme.id
          return (
            <button
              key={theme.id}
              className={`rail__item${active ? ' is-active' : ''}`}
              style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}
              onClick={() => onFilter(active ? null : theme.id)}
              aria-pressed={active}
            >
              <span className="rail__swatch" />
              <span className="rail__name">{theme.name}</span>
              <span className="rail__count">
                {entry.open}/{entry.total}
              </span>
            </button>
          )
        })}
      </div>
      {filter && (
        <div className="rail__subs">
          <span className="meta">Subthemes</span>
          {THEME_BY_ID[filter].subthemes.map((sub) => {
            const node = nodesOfSubtheme(filter, sub.id)[0]
            if (!node) return null
            return (
              <button key={sub.id} className="rail__sub" onClick={() => navigate({ name: 'node', id: node.id })}>
                <span>{sub.name}</span>
                <span className="rail__subnode">{node.title}</span>
              </button>
            )
          })}
        </div>
      )}
      {!filter && (
        <div className="rail__legend">
          <span>
            <svg viewBox="0 0 12 14" aria-hidden="true">
              <path d="M6 1 11 3.85v6.3L6 13 1 10.15v-6.3Z" fill="currentColor" />
            </svg>
            with node
          </span>
          <span>
            <svg viewBox="0 0 12 14" aria-hidden="true">
              <path d="M6 1 11 3.85v6.3L6 13 1 10.15v-6.3Z" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            uncharted
          </span>
        </div>
      )}
    </div>
  )
}

export function ThemeChips({ filter, onFilter }: { filter: ThemeId | null; onFilter: (id: ThemeId | null) => void }) {
  return (
    <div className="railmobile">
      <button className={`chip${filter === null ? ' is-active' : ''}`} onClick={() => onFilter(null)}>
        All
      </button>
      {THEMES.map((theme) => (
        <button
          key={theme.id}
          className={`chip${filter === theme.id ? ' is-active' : ''}`}
          style={{ '--theme': inkVar(theme.id) } as React.CSSProperties}
          onClick={() => onFilter(filter === theme.id ? null : theme.id)}
        >
          <span className="chip__dot" />
          {theme.name}
        </button>
      ))}
    </div>
  )
}

function countThemes(state: State) {
  const map = new Map<ThemeId, { total: number; open: number }>()
  for (const theme of THEMES) map.set(theme.id, { total: 0, open: 0 })
  for (const node of NODES) {
    const entry = map.get(node.theme)!
    entry.total += 1
    if (state.nodes[node.id]?.openedAt) entry.open += 1
  }
  return map
}

