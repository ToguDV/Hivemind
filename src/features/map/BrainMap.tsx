import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NODES, NODE_BY_ID, getNode, nodesOfSubtheme } from '../../content/nodes'
import { THEMES, THEME_BY_ID, tint, type ThemeId } from '../../content/taxonomy'
import type { State } from '../../lib/store'
import { setThemeFilter, toggleConstellation } from '../../lib/store'
import { masteryOf } from '../../lib/derive'
import { navigate } from '../../lib/router'
import { BRAIN_OUTLINE } from '../../lib/brain'
import { mapLabel } from '../../content/mapLabels'
import { token, withAlpha } from '../../lib/tokens'
import { inkHex, inkTint, inkVar } from '../../lib/inks'
import { HEX_PATH, HEX_PATH_INNER, HEX_SIZE, U, buildLayout } from './layout'
import { Honey, IconClose, IconFit, IconMinus, IconPlus } from '../../components/Icons'
import '../../styles/map.css'

const LAYOUT = buildLayout(NODES)
const SIZE = HEX_SIZE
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

function frameFor(rect: DOMRect, view: View) {
  const vb = vbFor(view)
  const scale = Math.min(rect.width / vb.w, rect.height / vb.h)
  return { scale, offX: (rect.width - vb.w * scale) / 2, offY: (rect.height - vb.h * scale) / 2 }
}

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
  const [view, setView] = useState<View>(HOME_VIEW)
  const viewRef = useRef(view)
  viewRef.current = view
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const drag = useRef<{ moved: number; scale: number; captured: boolean } | null>(null)
  const pinch = useRef<{ dist: number; cx: number; cy: number } | null>(null)
  const suppressClick = useRef(0)
  const zoomRef = useRef<(factor: number, clientX: number, clientY: number) => void>(() => {})
  const animRef = useRef<number | null>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      setBox({ w: entry.contentRect.width, h: entry.contentRect.height })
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

  const zoomAt = useCallback(
    (factor: number, clientX: number, clientY: number) => {
      const svg = svgRef.current
      if (!svg) return
      const rect = svg.getBoundingClientRect()
      setView((prev) => {
        const { scale, offX, offY } = frameFor(rect, prev)
        const vb = vbFor(prev)
        const px = vb.x + (clientX - rect.left - offX) / scale
        const py = vb.y + (clientY - rect.top - offY) / scale
        const k = clamp(prev.k * factor, 0.8, 7)
        const ratio = prev.k / k
        return clampView({ k, cx: px + (prev.cx - px) * ratio, cy: py + (prev.cy - py) * ratio })
      })
    },
    [clampView],
  )
  zoomRef.current = zoomAt

  const cancelAnim = useCallback(() => {
    if (animRef.current !== null) cancelAnimationFrame(animRef.current)
    animRef.current = null
  }, [])

  const animateTo = useCallback(
    (target: View) => {
      cancelAnim()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        setView(clampView(target))
        return
      }
      const from = viewRef.current
      const t0 = performance.now()
      const dur = 420
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur)
        const e = 1 - Math.pow(1 - t, 3)
        setView(
          clampView({
            cx: from.cx + (target.cx - from.cx) * e,
            cy: from.cy + (target.cy - from.cy) * e,
            k: from.k + (target.k - from.k) * e,
          }),
        )
        if (t < 1) animRef.current = requestAnimationFrame(step)
        else animRef.current = null
      }
      animRef.current = requestAnimationFrame(step)
    },
    [cancelAnim, clampView],
  )

  useEffect(() => () => cancelAnim(), [cancelAnim])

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
      zoomRef.current(event.deltaY < 0 ? 1.12 : 1 / 1.12, event.clientX, event.clientY)
    }
    svg.addEventListener('wheel', onWheel, { passive: false })
    return () => svg.removeEventListener('wheel', onWheel)
  }, [cancelAnim])

  const centerZoom = (factor: number) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    zoomAt(factor, rect.left + rect.width / 2, rect.top + rect.height / 2)
  }

  const onPointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    cancelAnim()
    const svg = svgRef.current
    if (!svg) return
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    const rect = svg.getBoundingClientRect()
    const { scale } = frameFor(rect, viewRef.current)
    if (pointers.current.size === 1) {
      drag.current = { moved: 0, scale, captured: false }
      pinch.current = null
    } else if (pointers.current.size === 2) {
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
      setView((prev) =>
        clampView({ ...prev, cx: prev.cx - dx / drag.current!.scale, cy: prev.cy - dy / drag.current!.scale }),
      )
    } else if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      const cx = (a.x + b.x) / 2
      const cy = (a.y + b.y) / 2
      const rect = svg.getBoundingClientRect()
      const { scale } = frameFor(rect, viewRef.current)
      const dx = (cx - pinch.current.cx) / scale
      const dy = (cy - pinch.current.cy) / scale
      if (Math.abs(dx) + Math.abs(dy) > 0.01) {
        setView((prev) => clampView({ ...prev, cx: prev.cx - dx, cy: prev.cy - dy }))
      }
      const ratio = dist / Math.max(1, pinch.current.dist)
      if (Math.abs(ratio - 1) > 0.003) zoomRef.current(ratio, cx, cy)
      pinch.current = { dist, cx, cy }
    }
  }

  const endPointer = (event: React.PointerEvent<SVGSVGElement>) => {
    pointers.current.delete(event.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    if (pointers.current.size === 0) {
      if (drag.current && drag.current.moved > 8) suppressClick.current = Date.now() + 240
      drag.current = null
    }
  }

  const selectCell = useCallback(
    (nodeId: string) => {
      if (Date.now() < suppressClick.current) return
      onSelect(nodeId)
    },
    [onSelect],
  )

  const cellNodes = useMemo(
    () => (
      <g clipPath="url(#brainclip)">
        {LAYOUT.cells.map((cell) => {
          const node = cell.nodeId ? NODE_BY_ID.get(cell.nodeId) : undefined
          const theme = THEME_BY_ID[cell.theme]
          const color = theme ? inkHex(theme.id) : token('--ink-4')
          const level = node ? masteryOf(state, node) : 0
          const isSelected = Boolean(node && node.id === selectedId)
          const isNeighbor =
            Boolean(selectedId) &&
            !isSelected &&
            cell.neighbors.some((k) => LAYOUT.byKey.get(k)?.nodeId === selectedId)
          const dim = Boolean(filter) && cell.theme !== filter
          const fillH = (level / 5) * (SIZE * 2) * 0.94
          return (
            <g
              key={cell.key}
              transform={`translate(${cell.x} ${cell.y})`}
              className={[
                'cell',
                node ? 'cell--node' : 'cell--empty',
                isSelected ? 'is-selected' : '',
                isNeighbor ? 'is-neighbor' : '',
                dim ? 'is-dim' : '',
                cell.edge ? 'is-edge' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ '--theme': color } as React.CSSProperties}
              onClick={
                node
                  ? (event) => {
                      event.stopPropagation()
                      selectCell(node.id)
                    }
                  : (event) => event.stopPropagation()
              }
              onDoubleClick={node ? () => navigate({ name: 'node', id: node.id }) : undefined}
              tabIndex={node ? 0 : undefined}
              role={node ? 'button' : undefined}
              aria-label={node ? `${node.title}, ${theme?.name}` : undefined}
              onKeyDown={
                node
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onSelect(node.id)
                      }
                    }
                  : undefined
              }
            >
              <title>{node ? `${node.title} — ${theme?.name}` : `${theme?.name} — uncharted`}</title>
              <path
                d={HEX_PATH}
                fill={node ? tint(color, 0.2 + level * 0.02) : tint(color, 0.045)}
                stroke={
                  cell.edge
                    ? tint(color, 0.6)
                    : node
                      ? tint(color, 0.45)
                      : token('--line-soft')
                }
                strokeWidth={cell.edge ? 1.1 : node ? 1 : 0.4}
                vectorEffect="non-scaling-stroke"
              />
              {node && level > 0 && (
                <g clipPath="url(#hexclip)">
                  <rect x={-SIZE} y={SIZE - fillH} width={SIZE * 2} height={fillH} fill={tint(color, 0.36)} />
                  <rect x={-SIZE} y={SIZE - fillH - 0.4} width={SIZE * 2} height={0.4} fill={tint(color, 0.9)} />
                </g>
              )}
              {!node && (
                <path
                  d={HEX_PATH}
                  fill="none"
                  stroke={tint(color, 0.22)}
                  strokeWidth={0.4}
                  vectorEffect="non-scaling-stroke"
                />
              )}
              {node && (
                <path
                  d={HEX_PATH_INNER}
                  fill="none"
                  stroke={isSelected ? token('--accent') : tint(color, 0.4)}
                  strokeWidth={isSelected ? 1.3 : 0.6}
                  vectorEffect="non-scaling-stroke"
                />
              )}
              {isSelected && (
                <path
                  d={HEX_PATH}
                  fill="none"
                  stroke={token('--accent')}
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                />
              )}
              {isNeighbor && (
                <path
                  d={HEX_PATH_INNER}
                  fill="none"
                  stroke={token('--ink')}
                  strokeWidth={0.9}
                  strokeDasharray="3 2.4"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </g>
          )
        })}
      </g>
    ),
    [state, selectedId, filter, selectCell],
  )

  const vb = vbFor(view)
  const displayScale = Math.min(box.w / vb.w, box.h / vb.h)
  const showLabels = view.k >= 1.55
  const showThemeLabels = !showLabels

  return (
    <div ref={wrapRef} className={`brainmap${filter ? ' has-filter' : ''}`}>
      <svg
        ref={svgRef}
        className="brainmap__svg"
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onClick={() => onSelect(null)}
        onDoubleClick={(event) => zoomAt(1.6, event.clientX, event.clientY)}
      >
        <defs>
          <clipPath id="hexclip">
            <path d={HEX_PATH} />
          </clipPath>
          <clipPath id="brainclip">
            <path d={OUTLINE_PATH} />
          </clipPath>
        </defs>

        <path d={OUTLINE_PATH} fill={token('--wash')} transform="translate(0 3.4)" />

        {cellNodes}

        <path
          d={OUTLINE_PATH}
          fill="none"
          stroke={token('--line-strong')}
          strokeWidth={1.1}
          vectorEffect="non-scaling-stroke"
        />

        {showThemeLabels && (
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
                  stroke={withAlpha('--paper-light-rgb', 0.92)}
                  strokeWidth={3.4 / displayScale}
                  strokeLinejoin="round"
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize: 14 / displayScale,
                  }}
                >
                  {theme.name}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Labels live outside the clip: if a cell on the border gets cut,
            the name stays whole. They shift just slightly towards the centre. */}
        {showLabels &&
          LAYOUT.cells.map((cell) => {
            const node = cell.nodeId ? NODE_BY_ID.get(cell.nodeId) : undefined
            if (!node) return null
            if (filter && cell.theme !== filter) return null
            const level = masteryOf(state, node)
            const parts = wrapTitle(mapLabel(node))
            const maxLen = Math.max(...parts.map((p) => p.length))
            // A hair more room per character than the old 500 weight: semibold is wider.
            const baseSize = Math.min(SIZE * 0.34, (INNER_WIDTH * 0.94) / (maxLen * 0.64))
            const fontSize = Math.max(baseSize, Math.min(14 / displayScale, SIZE * 0.9))
            const solid = level >= 3
            const dist = Math.hypot(cell.x, cell.y) || 1
            const inset = cell.outer ? Math.min(SIZE * 0.48, dist) : 0
            const tx = cell.x - (cell.x / dist) * inset
            const ty = cell.y - (cell.y / dist) * inset
            return (
              <g
                key={`label-${cell.key}`}
                transform={`translate(${tx} ${ty})`}
                className={cell.edge ? 'celllabel is-outer' : 'celllabel'}
                pointerEvents="none"
              >
                <text
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={solid ? token('--paper-light') : inkHex(cell.theme)}
                  paintOrder="stroke"
                  stroke={
                    solid
                      ? inkTint(cell.theme, 0.95)
                      : withAlpha('--paper-light-rgb', 0.92)
                  }
                  strokeWidth={2.4 / displayScale}
                  strokeLinejoin="round"
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 600,
                    fontSize,
                  }}
                >
                  {parts.map((line, i) => (
                    <tspan key={i} x={0} y={(i - (parts.length - 1) / 2) * (fontSize * 1.16)}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            )
          })}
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
            setView(HOME_VIEW)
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
  const inConstellation = state.constellation.includes(node.id)
  const links = node.links
    .map((link) => ({ why: link.why, node: NODE_BY_ID.get(link.node) }))
    .filter((l) => l.node)
  const backlinks = NODES.filter((n) => n.links.some((l) => l.node === node.id)).slice(0, 3)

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
        <button className="btn btn--primary" onClick={() => navigate({ name: 'node', id: node.id })}>
          Enter the node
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

