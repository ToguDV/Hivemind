import type { BrainNode } from './types'

/**
 * Short names for the map. A honeycomb cell is about 80 px wide: the full
 * title lives in the sheet and in the lesson; here legibility wins.
 */
const LABELS: Record<string, string> = {
  'applied-ethics': 'Ethics',
  'personal-identity': 'Identity',
  'testimony-knowledge': 'Testimony',
  argumentation: 'Argument',
  'meaning-use': 'Meaning',
  'rhetoric-audience': 'Rhetoric',
  untranslatable: 'Translation',
  'writing-thinking': 'Writing',
  'incentive-design': 'Incentives',
  'market-prices': 'Prices',
  'tragedy-commons': 'Commons',
  'prisoners-dilemma': 'Dilemma',
  'industrial-revolution': 'Revolution',
  'printing-press': 'Press',
  'roman-system': 'Rome',
  stratum: 'Stratum',
  'experiment-design': 'Experiment',
  entropy: 'Entropy',
  'natural-selection': 'Selection',
  neuron: 'Neuron',
  'algorithmic-complexity': 'Complexity',
  networks: 'Networks',
  fracture: 'Fracture',
  affordances: 'Affordances',
  'attention-economy': 'Attention',
  'memory-reconsolidation': 'Memory',
  'emotion-reason': 'Emotion',
  'retrieval-practice': 'Retrieval',
  'universe-expansion': 'Universe',
  spectra: 'Spectra',
  'habitable-zone': 'Zone',
  orbit: 'Orbit',
  'sculpture-mass-void': 'Sculpture',
  perspective: 'Perspective',
  'light-architecture': 'Light',
  'rhythm-expectation': 'Rhythm',
  proof: 'Proof',
  symmetry: 'Symmetry',
  'risk-chance': 'Risk',
  chaos: 'Chaos',
}

export function mapLabel(node: BrainNode): string {
  return LABELS[node.id] ?? node.title
}
