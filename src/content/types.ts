import type { ThemeId } from './taxonomy'

export type ExerciseKind = 'writing' | 'comparison' | 'connection' | 'practice' | 'hypothesis'

export interface Source {
  label: string
  note?: string
}

export interface Unit {
  id: string
  title: string
  /** Body of the unit. Each string is one paragraph. */
  paragraphs: string[]
  /** The idea to keep. Shown as a margin quote. */
  idea?: string
  /** Margin note, in the style of an annotated atlas. */
  aside?: string
  source?: Source
}

export interface Exercise {
  id: string
  kind: ExerciseKind
  title: string
  prompt: string
  /** Minimum word count for the practice to count as registered. */
  minWords: number
  /** Scaffolding questions: they are not options, they are steps. */
  scaffold?: string[]
  /** Criteria the user can verify for themselves. */
  criteria: string[]
}

export interface NodeLink {
  node: string
  why: string
}

export interface BrainNode {
  id: string
  title: string
  theme: ThemeId
  subtheme: string
  /** Estimated length of the lesson, in minutes. */
  minutes: number
  /** lesson = node with a full path; depth = node with a single layer. */
  tier: 'lesson' | 'depth'
  /** The node's thesis: a single sentence that justifies its existence. */
  thesis: string
  /** Claim for the feed. It must be arguable. */
  claim: string
  /** Open question for the feed. */
  question: string
  units: Unit[]
  exercises: Exercise[]
  links: NodeLink[]
}
