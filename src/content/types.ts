import type { ThemeId } from './taxonomy'

export type ExerciseKind = 'escrito' | 'comparacion' | 'conexion' | 'practica' | 'hipotesis'

export interface Source {
  label: string
  note?: string
}

export interface Unit {
  id: string
  title: string
  /** Cuerpo de la unidad. Cada string es un párrafo. */
  paragraphs: string[]
  /** Idea para retener. Se muestra como cita al margen. */
  idea?: string
  /** Nota de margen, al estilo de un atlas anotado. */
  aside?: string
  source?: Source
}

export interface Exercise {
  id: string
  kind: ExerciseKind
  title: string
  prompt: string
  /** Mínimo de palabras para considerar la práctica registrada. */
  minWords: number
  /** Preguntas de andamiaje: no son opciones, son peldaños. */
  scaffold?: string[]
  /** Criterios que el propio usuario puede verificar. */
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
  /** Duración estimada de la lección en minutos. */
  minutes: number
  /** leccion = nodo con recorrido completo; profundidad = nodo con una sola capa. */
  tier: 'leccion' | 'profundidad'
  /** La tesis del nodo: una sola frase que lo justifica. */
  thesis: string
  /** Afirmación para el feed. Debe poder discutirse. */
  claim: string
  /** Pregunta abierta para el feed. */
  question: string
  units: Unit[]
  exercises: Exercise[]
  links: NodeLink[]
}
