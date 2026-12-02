import { insideBrain, BRAIN_BOUNDS } from '../../lib/brain'
import { THEMES, type Theme, type ThemeId } from '../../content/taxonomy'
import type { BrainNode } from '../../content/types'

/** Unidades de dibujo: 1 unidad = 0.01 del espacio normalizado del cerebro. */
export const U = 100
export const HEX_SIZE = 9.6 / Math.sqrt(10)
const SIZE = HEX_SIZE
const H_PITCH = Math.sqrt(3) * SIZE
const V_PITCH = 1.5 * SIZE
const R_MIN = -19
const R_MAX = 21
const Q_MIN = -21
const Q_MAX = 21

export interface Cell {
  key: string
  q: number
  r: number
  x: number
  y: number
  theme: ThemeId
  subtheme: string
  nodeId?: string
  neighbors: string[]
  /** La celda toca otra temática: sirve para dibujar el lóbulo. */
  edge: boolean
  /** La celda está en el contorno de la silueta (no tiene los seis vecinos). */
  outer: boolean
}

export interface Region {
  theme: Theme
  cells: Cell[]
}

export interface Layout {
  cells: Cell[]
  byKey: Map<string, Cell>
  nodeCell: Map<string, Cell>
  regions: Region[]
  bounds: { x: number; y: number; w: number; h: number }
  hexPath: string
}

/** Trazo de un hexágono de punta arriba, centrado en 0,0. */
export function hexPath(size = SIZE, inset = 0): string {
  const s = size - inset
  const pts: string[] = []
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30)
    pts.push(`${(s * Math.cos(a)).toFixed(3)},${(s * Math.sin(a)).toFixed(3)}`)
  }
  return `M${pts.join(' L')} Z`
}

export const HEX_PATH = hexPath()
export const HEX_PATH_INNER = hexPath(SIZE, SIZE * 0.057)
export const HEX_PATH_GHOST = hexPath(SIZE, SIZE * 0.27)

const DIRS: Array<[number, number]> = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
]

function keyOf(q: number, r: number) {
  return `${q},${r}`
}

function nearestTheme(x: number, y: number): Theme {
  let best = THEMES[0]
  let bestD = Infinity
  for (const t of THEMES) {
    const dx = x - t.anchor[0] * U
    const dy = y - t.anchor[1] * U
    // distancia algo estirada en x: el cerebro es más ancho que alto
    const d = dx * dx * 0.85 + dy * dy * 1.25
    if (d < bestD) {
      bestD = d
      best = t
    }
  }
  return best
}

/**
 * Reparte las celdas de una región en 4 sectores angulares contiguos y
 * balanceados. Así cada subtemática ocupa una franja, como las circunvoluciones
 * de un lóbulo.
 */
function splitByAngle(cells: Cell[], theme: Theme): void {
  const ax = theme.anchor[0] * U
  const ay = theme.anchor[1] * U
  const sorted = [...cells].sort((a, b) => {
    const da = Math.atan2(a.y - ay, a.x - ax)
    const db = Math.atan2(b.y - ay, b.x - ax)
    return da - db
  })
  const n = sorted.length
  sorted.forEach((cell, i) => {
    const idx = Math.min(theme.subthemes.length - 1, Math.floor((i * theme.subthemes.length) / n))
    cell.subtheme = theme.subthemes[idx].id
  })
}

export function buildLayout(nodes: BrainNode[]): Layout {
  const cells: Cell[] = []

  for (let r = R_MIN; r <= R_MAX; r++) {
    for (let q = Q_MIN; q <= Q_MAX; q++) {
      const x = H_PITCH * (q + r / 2)
      const y = V_PITCH * r
      if (!insideBrain(x / U, y / U)) continue
      const theme = nearestTheme(x, y)
      cells.push({
        key: keyOf(q, r),
        q,
        r,
        x,
        y,
        theme: theme.id,
        subtheme: theme.subthemes[0].id,
        neighbors: [],
        edge: false,
        outer: false,
      })
    }
  }

  const byKey = new Map(cells.map((c) => [c.key, c]))
  for (const c of cells) {
    c.neighbors = DIRS.map(([dq, dr]) => keyOf(c.q + dq, c.r + dr)).filter((k) => byKey.has(k))
  }

  // Regiones y subtemáticas
  const byTheme = new Map<ThemeId, Cell[]>()
  for (const c of cells) {
    const list = byTheme.get(c.theme) ?? []
    list.push(c)
    byTheme.set(c.theme, list)
  }
  const regions: Region[] = []
  for (const theme of THEMES) {
    const list = byTheme.get(theme.id) ?? []
    if (!list.length) continue
    splitByAngle(list, theme)
    regions.push({ theme, cells: list })
  }

  // Marcamos el borde de cada lóbulo (vecino ausente o de otra temática).
  for (const cell of cells) {
    cell.outer = cell.neighbors.length < 6
    cell.edge =
      cell.outer ||
      cell.neighbors.some((key) => {
        const neighbor = byKey.get(key)
        return !neighbor || neighbor.theme !== cell.theme
      })
  }

  // Reparto de nodos: el nodo insignia ocupa el corazón del lóbulo; los demás
  // buscan el centro de su propia circunvolución.
  const nodeCell = new Map<string, Cell>()
  const used = new Set<string>()
  for (const theme of THEMES) {
    const themeNodes = nodes.filter((n) => n.theme === theme.id)
    if (!themeNodes.length) continue
    const usable = (list: Cell[]) => list.filter((c) => !used.has(c.key) && c.y < 62)
    const themeCells = usable(byTheme.get(theme.id) ?? [])
    if (!themeCells.length) continue
    const ax = theme.anchor[0] * U
    const ay = theme.anchor[1] * U
    const flagship = themeNodes.find((n) => n.tier === 'leccion') ?? themeNodes[0]
    const centerCell = themeCells.reduce((best, c) =>
      (c.x - ax) ** 2 + (c.y - ay) ** 2 < (best.x - ax) ** 2 + (best.y - ay) ** 2 ? c : best,
    )
    centerCell.nodeId = flagship.id
    used.add(centerCell.key)
    nodeCell.set(flagship.id, centerCell)

    for (const node of themeNodes) {
      if (node.id === flagship.id) continue
      const pool = usable(themeCells).filter((c) => c.subtheme === node.subtheme)
      const fallback = usable(themeCells)
      const candidates = pool.length ? pool : fallback
      if (!candidates.length) continue
      const sx = candidates.reduce((s, c) => s + c.x, 0) / candidates.length
      const sy = candidates.reduce((s, c) => s + c.y, 0) / candidates.length
      const cell = candidates.reduce((best, c) =>
        (c.x - sx) ** 2 + (c.y - sy) ** 2 < (best.x - sx) ** 2 + (best.y - sy) ** 2 ? c : best,
      )
      cell.nodeId = node.id
      used.add(cell.key)
      nodeCell.set(node.id, cell)
    }
  }

  const minX = Math.min(...cells.map((c) => c.x)) - SIZE - 16
  const maxX = Math.max(...cells.map((c) => c.x)) + SIZE + 16
  const minY = Math.min(...cells.map((c) => c.y)) - SIZE - 12
  const maxY = Math.max(...cells.map((c) => c.y)) + SIZE + 16

  return {
    cells,
    byKey,
    nodeCell,
    regions,
    bounds: { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
    hexPath: HEX_PATH,
  }
}

export const BRAIN_BOX = BRAIN_BOUNDS
