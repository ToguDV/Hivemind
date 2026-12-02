import type { BrainNode } from './types'

/**
 * Nombres breves para el mapa. Un panal mide unos 80 px: el título completo
 * vive en la ficha y en la lección; aquí manda la legibilidad.
 */
const LABELS: Record<string, string> = {
  'etica-aplicada': 'Ética',
  'identidad-personal': 'Identidad',
  'conocimiento-testimonio': 'Testimonio',
  argumentar: 'Argumentar',
  'revolucion-industrial': 'Revolución',
  imprenta: 'Imprenta',
  'roma-sistema': 'Roma',
  estrato: 'Estrato',
  'diseno-experimento': 'Experimento',
  entropia: 'Entropía',
  'seleccion-natural': 'Selección',
  neurona: 'Neurona',
  'complejidad-algoritmica': 'Complejidad',
  redes: 'Redes',
  fractura: 'Fractura',
  affordances: 'Affordances',
  'atencion-economia': 'Atención',
  'memoria-reconsolidacion': 'Memoria',
  'emocion-razon': 'Emoción',
  'practica-recuperacion': 'Recuperación',
  'expansion-universo': 'Universo',
  espectros: 'Espectros',
  'zona-habitable': 'Zona',
  orbita: 'Órbita',
  'escultura-masa-vacio': 'Escultura',
  perspectiva: 'Perspectiva',
  'luz-arquitectura': 'Luz',
  'ritmo-expectativa': 'Ritmo',
  demostracion: 'Demostrar',
  simetria: 'Simetría',
  'riesgo-azar': 'Riesgo',
  caos: 'Caos',
}

export function mapLabel(node: BrainNode): string {
  return LABELS[node.id] ?? node.title
}
