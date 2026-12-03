import type { BrainNode } from '../types'
import { philosophy } from './philosophy'
import { language } from './language'
import { history } from './history'
import { economics } from './economics'
import { science } from './science'
import { technology } from './technology'
import { psychology } from './psychology'
import { astronomy } from './astronomy'
import { art } from './art'
import { mathematics } from './mathematics'
import { THEME_BY_ID } from '../taxonomy'

export const NODES: BrainNode[] = [
  ...philosophy,
  ...language,
  ...history,
  ...economics,
  ...science,
  ...technology,
  ...psychology,
  ...astronomy,
  ...art,
  ...mathematics,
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
    if (ids.has(node.id)) console.warn(`[content] duplicate id: ${node.id}`)
    ids.add(node.id)
    const theme = THEME_BY_ID[node.theme]
    if (!theme) console.warn(`[content] unknown theme in ${node.id}: ${node.theme}`)
    else if (!theme.subthemes.some((s) => s.id === node.subtheme))
      console.warn(`[content] unknown subtheme in ${node.id}: ${node.subtheme}`)
    for (const link of node.links) {
      if (!NODE_BY_ID.has(link.node)) console.warn(`[content] broken link in ${node.id} → ${link.node}`)
    }
    for (const ex of node.exercises) {
      if (!ex.prompt || !ex.criteria.length) console.warn(`[content] incomplete exercise in ${node.id}`)
    }
  }
}

export const TOTAL_NODES = NODES.length
