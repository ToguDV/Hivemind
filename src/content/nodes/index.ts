import type { BrainNode } from '../types'
import { filosofia } from './filosofia'
import { historia } from './historia'
import { ciencia } from './ciencia'
import { tecnologia } from './tecnologia'
import { psicologia } from './psicologia'
import { astronomia } from './astronomia'
import { arte } from './arte'
import { matematica } from './matematica'
import { THEME_BY_ID } from '../taxonomy'

export const NODES: BrainNode[] = [
  ...filosofia,
  ...historia,
  ...ciencia,
  ...tecnologia,
  ...psicologia,
  ...astronomia,
  ...arte,
  ...matematica,
]

export const NODE_BY_ID = new Map(NODES.map((n) => [n.id, n]))

export function getNode(id: string | undefined): BrainNode | undefined {
  return id ? NODE_BY_ID.get(id) : undefined
}

export function nodesOfTheme(themeId: string): BrainNode[] {
  return NODES.filter((n) => n.theme === themeId)
}

export function nodesOfSubtheme(themeId: string, subthemeId: string): BrainNode[] {
  return NODES.filter((n) => n.theme === themeId && n.subtheme === subthemeId)
}

if (import.meta.env.DEV) {
  const ids = new Set<string>()
  for (const node of NODES) {
    if (ids.has(node.id)) console.warn(`[contenido] id duplicado: ${node.id}`)
    ids.add(node.id)
    const theme = THEME_BY_ID[node.theme]
    if (!theme) console.warn(`[contenido] temática desconocida en ${node.id}: ${node.theme}`)
    else if (!theme.subthemes.some((s) => s.id === node.subtheme))
      console.warn(`[contenido] subtemática desconocida en ${node.id}: ${node.subtheme}`)
    for (const link of node.links) {
      if (!NODE_BY_ID.has(link.node)) console.warn(`[contenido] enlace roto en ${node.id} → ${link.node}`)
    }
    for (const ex of node.exercises) {
      if (!ex.prompt || !ex.criteria.length) console.warn(`[contenido] ejercicio incompleto en ${node.id}`)
    }
  }
}

export const TOTAL_NODES = NODES.length
