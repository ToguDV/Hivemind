/**
 * Brain geometry.
 *
 * The map is not an illustration: it is a lateral section of the brain
 * built from a closed curve (outline) and an inner sulcus. The whole
 * honeycomb is placed inside that silhouette, so the set of nodes *is*
 * the brain.
 *
 * Normalised coordinates: x grows towards occipital (right),
 * y grows downwards. The frontal lobe stays on the left.
 */

type Pt = [number, number]

const OUTLINE_PTS: Pt[] = [
  [-0.95, -0.02],
  [-0.92, -0.3],
  [-0.78, -0.55],
  [-0.56, -0.7],
  [-0.3, -0.74],
  [-0.04, -0.7],
  [0.2, -0.62],
  [0.44, -0.5],
  [0.68, -0.34],
  [0.84, -0.14],
  [0.9, 0.04],
  [0.83, 0.18],
  [0.7, 0.26],
  [0.56, 0.27],
  [0.68, 0.34],
  [0.8, 0.44],
  [0.8, 0.58],
  [0.7, 0.68],
  [0.54, 0.68],
  [0.42, 0.62],
  [0.4, 0.78],
  [0.36, 0.88],
  [0.28, 0.86],
  [0.26, 0.7],
  [0.2, 0.6],
  [0.02, 0.64],
  [-0.16, 0.6],
  [-0.32, 0.47],
  [-0.46, 0.33],
  [-0.6, 0.24],
  [-0.74, 0.16],
  [-0.88, 0.1],
]

function catmull(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t
  const t3 = t2 * t
  return (
    0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  )
}

export const BRAIN_OUTLINE: Pt[] = (() => {
  const out: Pt[] = []
  const n = OUTLINE_PTS.length
  for (let i = 0; i < n; i++) {
    const p0 = OUTLINE_PTS[(i - 1 + n) % n]
    const p1 = OUTLINE_PTS[i]
    const p2 = OUTLINE_PTS[(i + 1) % n]
    const p3 = OUTLINE_PTS[(i + 2) % n]
    for (let s = 0; s < 12; s++) {
      const t = s / 12
      out.push([catmull(p0[0], p1[0], p2[0], p3[0], t), catmull(p0[1], p1[1], p2[1], p3[1], t)])
    }
  }
  return out
})()

export function pointInPolygon(x: number, y: number, poly: Pt[]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

/**
 * The silhouette is a continuous mask: the honeycomb is clipped against
 * it, so there are no holes in the grid.
 */
export function insideBrain(x: number, y: number): boolean {
  return pointInPolygon(x, y, BRAIN_OUTLINE)
}

export function brainSvgPath(): string {
  return (
    BRAIN_OUTLINE.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(4)},${y.toFixed(4)}`).join(' ') + ' Z'
  )
}

/** Bounds of the silhouette, to frame the map. */
export const BRAIN_BOUNDS = { minX: -0.97, maxX: 0.92, minY: -0.76, maxY: 0.9 }
