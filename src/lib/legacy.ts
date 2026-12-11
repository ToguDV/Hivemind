/**
 * Migration of the original Spanish identifiers to the English ones.
 *
 * Progress is saved in `localStorage` keyed by node, unit and exercise id.
 * When the app was translated those ids changed, so without this layer every
 * saved streak, reading, writing and synapse would be silently dropped by
 * `normalizeState` on the next load. The tables below map the old ids to the
 * new ones. Units and exercises are matched by position: the translation kept
 * the structure of each node intact, so index N of a node is the same content.
 */

interface LegacyNode {
  /** New id. */
  id: string
  /** Old Spanish id. */
  old: string
  /** Old unit id -> new unit id. */
  units: Record<string, string>
  /** Old exercise id -> new exercise id. */
  exercises: Record<string, string>
}

const LEGACY_NODES: LegacyNode[] = [
  {
    id: 'applied-ethics',
    old: 'etica-aplicada',
    units: {
      'el-problema-no-es-el-tranvia': 'the-problem-is-not-the-trolley',
      'tres-escuelas-tres-preguntas': 'three-schools-three-questions',
      'universaliza-y-revierte': 'universalize-and-reverse',
      'etica-como-ingenieria': 'ethics-as-engineering',
    },
    exercises: {
      'tu-tranvia': 'your-own-trolley',
      'tres-lentes': 'three-lenses',
      'tu-regla-y-su-excepcion': 'your-rule-and-its-exception',
    },
  },
  {
    id: 'personal-identity',
    old: 'identidad-personal',
    units: {
      'barco-de-teseo': 'ship-of-theseus',
      'parfit-supervivencia': 'parfit-survival',
    },
    exercises: {
      'tu-criterio': 'your-criterion',
      'experimento-que-te-rompe': 'the-experiment-that-breaks-you',
    },
  },
  {
    id: 'testimony-knowledge',
    old: 'conocimiento-testimonio',
    units: {
      'problema-del-testimonio': 'the-testimony-problem',
      'senales-de-fiabilidad': 'signals-of-reliability',
    },
    exercises: {
      'tu-regla-de-confianza': 'your-trust-rule',
      'audita-creencia': 'audit-a-borrowed-belief',
    },
  },
  {
    id: 'argumentation',
    old: 'argumentar',
    units: {
      'validez-y-verdad': 'validity-and-truth',
      'falacia-como-atajo': 'fallacy-as-shortcut',
    },
    exercises: {
      'reconstruye': 'reconstruct',
      'steelman': 'steelman-and-weak-point',
    },
  },
  {
    id: 'industrial-revolution',
    old: 'revolucion-industrial',
    units: {
      'tiempo-de-tarea': 'task-time',
      'carbon-hierro-energia': 'coal-iron-energy',
      'fabrica-como-tecnologia-social': 'factory-as-social-technology',
      'dos-siglos-despues': 'two-centuries-later',
    },
    exercises: {
      'tu-jornada': 'your-working-day',
      'luditas-con-cuidado': 'luddites-with-care',
      'disena-transicion': 'design-a-transition',
    },
  },
  {
    id: 'printing-press',
    old: 'imprenta',
    units: {
      'copiar-era-interpretar': 'copying-was-interpreting',
      'republica-de-las-letras': 'republic-of-letters',
    },
    exercises: {
      'errata-de-una-idea': 'erratum-of-an-idea',
      'cadena-de-copia': 'chain-of-copying',
    },
  },
  {
    id: 'roman-system',
    old: 'roma-sistema',
    units: {
      'ciudadania-escalera': 'citizenship-as-staircase',
      'logistica-derecho': 'logistics-roads-law',
    },
    exercises: {
      'disena-un-imperio': 'design-an-empire',
      'fronteras': 'two-frontiers',
    },
  },
  {
    id: 'stratum',
    old: 'estrato',
    units: {
      'estratigrafia': 'stratigraphy',
      'basurero-fuente': 'midden-as-source',
    },
    exercises: {
      'excava-tu-casa': 'excavate-your-home',
      'sesgo-preservacion': 'preservation-bias',
    },
  },
  {
    id: 'experiment-design',
    old: 'diseno-experimento',
    units: {
      'hipotesis-no-profecia': 'hypothesis-not-prophecy',
      'control-quitar-explicaciones': 'control-removing-explanations',
      'poder-de-la-muestra': 'sample-power',
      'causalidad-limites': 'causality-and-limits',
    },
    exercises: {
      'disena-tu-experimento': 'design-your-experiment',
      'explicacion-rival': 'rival-explanation',
      'preregistra': 'preregister',
    },
  },
  {
    id: 'entropy',
    old: 'entropia',
    units: {
      'micro-y-macro': 'micro-and-macro',
      'informacion-y-costo': 'information-and-cost',
    },
    exercises: {
      'cuenta-las-formas': 'count-the-ways',
      'entropia-en-tu-vida': 'entropy-in-your-life',
    },
  },
  {
    id: 'natural-selection',
    old: 'seleccion-natural',
    units: {
      'tres-condiciones': 'three-conditions',
      'adaptacion-no-diseno': 'adaptation-is-not-design',
    },
    exercises: {
      'tres-condiciones-tuyas': 'your-three-conditions',
      'historia-natural': 'natural-history',
    },
  },
  {
    id: 'neuron',
    old: 'neurona',
    units: {
      'potencial-de-accion': 'action-potential',
      'sinapsis-plasticidad': 'synapse-prediction-plasticity',
    },
    exercises: {
      'percepcion-predictiva': 'predictive-perception',
      'umbral': 'threshold',
    },
  },
  {
    id: 'algorithmic-complexity',
    old: 'complejidad-algoritmica',
    units: {
      'contar-operaciones': 'counting-operations',
      'estructuras-compromisos': 'data-structures-as-trade-offs',
      'lo-que-la-notacion-esconde': 'what-the-notation-hides',
    },
    exercises: {
      'mide-crecimiento': 'measure-the-growth',
      'encuentra-cuello': 'find-the-bottleneck',
      'complejidad-de-tu-dia': 'the-complexity-of-your-day',
    },
  },
  {
    id: 'networks',
    old: 'redes',
    units: {
      'grados-caminos': 'degrees-paths-and-hubs',
      'robustez-fragilidad': 'robustness-and-fragility',
    },
    exercises: {
      'dibuja-tu-red': 'draw-your-network',
      'punto-unico': 'single-point-of-failure',
    },
  },
  {
    id: 'fracture',
    old: 'fractura',
    units: {
      'rigidez-resistencia-tenacidad': 'stiffness-strength-and-toughness',
      'fatiga-y-fallo': 'fatigue-the-invisible-failure',
    },
    exercises: {
      'prueba-de-papel': 'paper-test',
      'disena-con-fallo': 'designing-with-failure',
    },
  },
  {
    id: 'affordances',
    old: 'affordances',
    units: {
      'affordance-signifier': 'affordance-signifier-and-feedback',
      'costo-del-error': 'the-cost-of-error',
    },
    exercises: {
      'audita-una-puerta': 'audit-a-door',
      'tu-friccion': 'your-recurring-friction',
    },
  },
  {
    id: 'attention-economy',
    old: 'atencion-economia',
    units: {
      'atencion-limitada': 'attention-is-limited',
      'mercado-de-la-atencion': 'attention-market',
      'defender-la-atencion': 'defending-attention',
      'profundidad-como-practica': 'depth-as-practice',
    },
    exercises: {
      'auditoria-atencion': 'attention-audit',
      'disena-friccion': 'design-your-friction',
      'defensa-del-feed': 'defense-of-the-feed',
    },
  },
  {
    id: 'memory-reconsolidation',
    old: 'memoria-reconsolidacion',
    units: {
      'codificar-consolidar-recuperar': 'encode-consolidate-retrieve',
      'reconsolidacion': 'the-rewritten-trace',
    },
    exercises: {
      'recuerdo-editado': 'the-edited-memory',
      'diario-de-una-semana': 'journal-and-retrieval',
    },
  },
  {
    id: 'emotion-reason',
    old: 'emocion-razon',
    units: {
      'emocion-como-informacion': 'emotion-as-information',
      'regular-sin-reprimir': 'regulate-without-repressing',
    },
    exercises: {
      'nombra-la-senal': 'name-the-signal',
      'decision-sin-emocion': 'the-decision-without-emotion',
    },
  },
  {
    id: 'retrieval-practice',
    old: 'practica-recuperacion',
    units: {
      'recuperacion-y-espaciado': 'retrieval-and-spacing',
      'interleaving-elaboracion': 'interleave-elaborate-transfer',
    },
    exercises: {
      'plan-de-estudio': 'real-study-plan',
      'reconocimiento-vs-dominio': 'recognition-in-place-of-mastery',
    },
  },
  {
    id: 'universe-expansion',
    old: 'expansion-universo',
    units: {
      'corrimiento-al-rojo': 'redshift',
      'universo-con-historia': 'a-universe-with-history',
      'materia-energia-oscura': 'dark-matter-and-dark-energy',
      'expansion-no-movimiento-local': 'expansion-and-bound-systems',
    },
    exercises: {
      'explica-sin-metafora-falsa': 'explain-without-a-false-metaphor',
      'ley-de-hubble': 'hubble-law-by-hand',
      'escala-cosmica': 'cosmic-distance-ladder',
    },
  },
  {
    id: 'spectra',
    old: 'espectros',
    units: {
      'espectroscopia': 'spectroscopy',
      'distancias': 'distance-ladder',
    },
    exercises: {
      'espectro-casero': 'homemade-spectrum',
      'deduccion-inversa': 'reverse-deduction',
    },
  },
  {
    id: 'habitable-zone',
    old: 'zona-habitable',
    units: {
      'agua-liquida-condiciones': 'liquid-water-and-its-conditions',
      'biosignaturas': 'biosignatures-and-false-positives',
    },
    exercises: {
      'disena-un-planeta': 'design-a-planet',
      'biosignatura-falsa': 'the-biosignature-that-collapses',
    },
  },
  {
    id: 'orbit',
    old: 'orbita',
    units: {
      'caida-lateral': 'lateral-fall',
      'costo-humano': 'the-human-cost',
    },
    exercises: {
      'presupuesto-delta-v': 'delta-v-budget',
      'mision-imposible': 'impossible-mission',
    },
  },
  {
    id: 'sculpture-mass-void',
    old: 'escultura-masa-vacio',
    units: {
      'masa-peso-gravedad': 'mass-weight-gravity',
      'vacio-negativo': 'negative-void',
      'escala-y-cuerpo': 'scale-and-body',
      'modelado-ensamblaje': 'modeling-to-assemblage',
    },
    exercises: {
      'resta': 'subtraction',
      'el-vacio-de-tu-espacio': 'the-void-in-your-space',
      'dos-miradas': 'two-sculptures',
    },
  },
  {
    id: 'perspective',
    old: 'perspectiva',
    units: {
      'punto-de-fuga': 'vanishing-point',
      'cuando-la-pintura-se-cansa': 'when-painting-tired',
    },
    exercises: {
      'dibuja-una-habitacion': 'draw-a-room',
      'cambia-el-punto-de-vista': 'change-the-viewpoint',
    },
  },
  {
    id: 'light-architecture',
    old: 'luz-arquitectura',
    units: {
      'luz-material': 'light-as-material',
      'sombra-y-clima': 'shadow-and-climate',
    },
    exercises: {
      'una-ventana': 'one-window-three-hours',
      'rediseno-con-luz': 'redesign-with-light',
    },
  },
  {
    id: 'rhythm-expectation',
    old: 'ritmo-expectativa',
    units: {
      'pulso-y-sincopa': 'pulse-and-syncopation',
      'armonia-probabilidad': 'harmony-as-probability',
    },
    exercises: {
      'mapa-de-tension': 'tension-map',
      'rompe-la-expectativa': 'break-the-expectation',
    },
  },
  {
    id: 'proof',
    old: 'demostracion',
    units: {
      'que-es-una-prueba': 'what-a-proof-is',
      'tecnicas': 'techniques',
      'contraejemplos': 'counterexamples',
      'pruebas-que-enganan': 'proofs-that-deceive',
    },
    exercises: {
      'raiz-de-dos': 'square-root-of-two',
      'busca-el-contraejemplo': 'find-the-counterexample',
      'tu-conjetura': 'your-conjecture',
    },
  },
  {
    id: 'symmetry',
    old: 'simetria',
    units: {
      'transformaciones-grupos': 'transformations-and-groups',
      'simetria-y-leyes': 'symmetry-and-conservation-laws',
    },
    exercises: {
      'clasifica-simetrias': 'classify-symmetries',
      'invariancia': 'invariance',
    },
  },
  {
    id: 'risk-chance',
    old: 'riesgo-azar',
    units: {
      'probabilidad-como-modelo': 'probability-as-model',
      'decisiones-bajo-incertidumbre': 'risk-ruin-and-asymmetry',
    },
    exercises: {
      'base-rates': 'base-rates',
      'tu-ruina': 'your-point-of-ruin',
    },
  },
  {
    id: 'chaos',
    old: 'caos',
    units: {
      'sensibilidad-inicial': 'sensitivity-to-initial-conditions',
      'atractores-fractales': 'attractors-and-the-shape-of-disorder',
    },
    exercises: {
      'perturba-el-sistema': 'perturb-and-measure',
      'horizonte': 'your-predictability-horizon',
    },
  },
]

const BY_OLD_NODE = new Map(LEGACY_NODES.map((entry) => [entry.old, entry]))

const LEGACY_THEMES: Record<string, string> = {
  filosofia: 'philosophy',
  historia: 'history',
  ciencia: 'science',
  tecnologia: 'technology',
  psicologia: 'psychology',
  astronomia: 'astronomy',
  arte: 'art',
  matematica: 'mathematics',
}

const LEGACY_PALETTES: Record<string, string> = {
  /* 'papel' was the removed Paper palette: its saves land on the default. */
  papel: 'slate',
  pizarra: 'slate',
  noche: 'night',
}

const LEGACY_KINDS: Record<string, string> = {
  matiz: 'nuance',
  nota: 'note',
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function mapNodeId(id: string): string {
  return BY_OLD_NODE.get(id)?.id ?? id
}

function mapUnitId(nodeId: string, unitId: string): string {
  return BY_OLD_NODE.get(nodeId)?.units[unitId] ?? unitId
}

function mapExerciseId(nodeId: string, exerciseId: string): string {
  return BY_OLD_NODE.get(nodeId)?.exercises[exerciseId] ?? exerciseId
}

/** Feed card ids embed node and exercise ids: `claim:<node>`, `q:<node>`, `drill:<node>:<exercise>`, `link:<a>|<b>`. */
function mapCardId(cardId: string): string {
  const prefixed = cardId.startsWith('feed:')
  const body = prefixed ? cardId.slice(5) : cardId
  let mapped = body
  if (body.startsWith('claim:')) {
    mapped = `claim:${mapNodeId(body.slice(6))}`
  } else if (body.startsWith('q:')) {
    mapped = `q:${mapNodeId(body.slice(2))}`
  } else if (body.startsWith('drill:')) {
    const [nodeId, exerciseId] = body.slice(6).split(':')
    mapped = `drill:${mapNodeId(nodeId)}:${mapExerciseId(nodeId, exerciseId)}`
  } else if (body.startsWith('link:')) {
    const parts = body.slice(5).split('|').map(mapNodeId)
    mapped = `link:${parts.sort().join('|')}`
  }
  return prefixed ? `feed:${mapped}` : mapped
}

function migrateNodeProgress(entry: LegacyNode, raw: Record<string, unknown>): Record<string, unknown> {
  const unitsRead = Array.isArray(raw.unitsRead)
    ? raw.unitsRead.filter((id): id is string => typeof id === 'string').map((id) => entry.units[id] ?? id)
    : []
  const writings: Record<string, unknown> = {}
  if (isRecord(raw.writings)) {
    for (const [id, value] of Object.entries(raw.writings)) {
      writings[entry.exercises[id] ?? id] = value
    }
  }
  return { ...raw, unitsRead, writings }
}

function mergeProgress(existing: unknown, migrated: Record<string, unknown>): Record<string, unknown> {
  if (!isRecord(existing)) return migrated
  const union = (a: unknown, b: unknown): string[] => [
    ...new Set([
      ...(Array.isArray(a) ? a.filter((x): x is string => typeof x === 'string') : []),
      ...(Array.isArray(b) ? b.filter((x): x is string => typeof x === 'string') : []),
    ]),
  ]
  return {
    ...migrated,
    ...existing,
    unitsRead: union(existing.unitsRead, migrated.unitsRead),
    writings: {
      ...(isRecord(migrated.writings) ? migrated.writings : {}),
      ...(isRecord(existing.writings) ? existing.writings : {}),
    },
  }
}

/**
 * Rewrites a state read from `localStorage` (or from an imported backup) so
 * that it speaks the current ids. Input is never mutated; anything unknown is
 * returned untouched and left for `normalizeState` to drop.
 */
export function migrateLegacyState(input: unknown): unknown {
  if (!isRecord(input)) return input
  const state: Record<string, unknown> = { ...input }

  if (isRecord(state.nodes)) {
    const nodes: Record<string, unknown> = {}
    for (const [id, raw] of Object.entries(state.nodes)) {
      const entry = BY_OLD_NODE.get(id)
      if (!entry) {
        nodes[id] = raw
        continue
      }
      const migrated = isRecord(raw) ? migrateNodeProgress(entry, raw) : raw
      nodes[entry.id] = isRecord(migrated)
        ? mergeProgress(nodes[entry.id], migrated)
        : migrated
    }
    state.nodes = nodes
  }

  if (Array.isArray(state.synapses)) {
    state.synapses = state.synapses.map((item) => {
      if (!isRecord(item)) return item
      return { ...item, from: mapNodeId(String(item.from)), to: mapNodeId(String(item.to)) }
    })
  }

  if (Array.isArray(state.contributions)) {
    state.contributions = state.contributions.map((item) => {
      if (!isRecord(item)) return item
      return {
        ...item,
        nodeId: mapNodeId(String(item.nodeId)),
        kind: typeof item.kind === 'string' ? (LEGACY_KINDS[item.kind] ?? item.kind) : item.kind,
        cardId: typeof item.cardId === 'string' ? mapCardId(item.cardId) : item.cardId,
      }
    })
  }

  if (Array.isArray(state.cardsSeen)) {
    state.cardsSeen = state.cardsSeen.filter((id): id is string => typeof id === 'string').map(mapCardId)
  }

  if (Array.isArray(state.constellation)) {
    state.constellation = state.constellation
      .filter((id): id is string => typeof id === 'string')
      .map(mapNodeId)
  }

  if (isRecord(state.feed)) {
    const feed: Record<string, unknown> = { ...state.feed }
    // The refill counter was renamed when the field names were translated.
    if (feed.refillsToday === undefined && typeof feed.repuestosToday === 'number') {
      feed.refillsToday = feed.repuestosToday
    }
    delete feed.repuestosToday
    if (Array.isArray(feed.todayCardIds)) {
      feed.todayCardIds = feed.todayCardIds
        .filter((id): id is string => typeof id === 'string')
        .map(mapCardId)
    }
    state.feed = feed
  }

  if (isRecord(state.settings)) {
    const settings: Record<string, unknown> = { ...state.settings }
    if (typeof settings.themeFilter === 'string') {
      settings.themeFilter = LEGACY_THEMES[settings.themeFilter] ?? settings.themeFilter
    }
    if (typeof settings.palette === 'string') {
      settings.palette = LEGACY_PALETTES[settings.palette] ?? settings.palette
    }
    state.settings = settings
  }

  return state
}
