export type ThemeId =
  | 'filosofia'
  | 'historia'
  | 'ciencia'
  | 'tecnologia'
  | 'psicologia'
  | 'astronomia'
  | 'arte'
  | 'matematica'

export interface Subtheme {
  id: string
  name: string
  blurb: string
}

export interface Theme {
  id: ThemeId
  name: string
  /** Nombre en latín, para el aire de atlas. */
  latin: string
  /** Tinta de la región. Todos los nodos del grupo heredan este color. */
  color: string
  tagline: string
  /** Posición del ancla en el espacio normalizado del cerebro [-1,1]. */
  anchor: [number, number]
  /** Lado del cerebro donde vive la etiqueta de la región. */
  labelSide: 'left' | 'right' | 'top' | 'bottom'
  subthemes: Subtheme[]
}

export const THEMES: Theme[] = [
  {
    id: 'filosofia',
    name: 'Filosofía',
    latin: 'Philosophia',
    color: '#9A7430',
    tagline: 'Las preguntas que no se resuelven, se afinan.',
    anchor: [-0.64, -0.2],
    labelSide: 'left',
    subthemes: [
      { id: 'etica', name: 'Ética', blurb: 'Qué debemos hacer cuando todas las salidas tienen un costo.' },
      { id: 'metafisica', name: 'Metafísica', blurb: 'Qué hay, qué somos, qué cuenta como real.' },
      { id: 'epistemologia', name: 'Epistemología', blurb: 'Cómo sabemos lo que creemos saber.' },
      { id: 'logica', name: 'Lógica', blurb: 'Cómo una razón sostiene a otra sin romperse.' },
    ],
  },
  {
    id: 'historia',
    name: 'Historia',
    latin: 'Historia',
    color: '#6D3B2B',
    tagline: 'El pasado no pasó: sigue organizando el presente.',
    anchor: [-0.4, 0.26],
    labelSide: 'bottom',
    subthemes: [
      { id: 'revoluciones', name: 'Revoluciones', blurb: 'Los momentos en que una sociedad cambia de régimen.' },
      { id: 'ideas', name: 'Historia de las ideas', blurb: 'Cómo viaja una idea y cómo muta al viajar.' },
      { id: 'imperios', name: 'Imperios', blurb: 'Sistemas que administran la diferencia a gran escala.' },
      { id: 'arqueologia', name: 'Arqueología', blurb: 'Leer el pasado en lo que la gente tiró.' },
    ],
  },
  {
    id: 'ciencia',
    name: 'Ciencia',
    latin: 'Scientia',
    color: '#2B5F7A',
    tagline: 'Una forma de equivocarse en orden.',
    anchor: [0.04, -0.1],
    labelSide: 'top',
    subthemes: [
      { id: 'metodo', name: 'Método', blurb: 'Convertir una sospecha en algo que puede fallar.' },
      { id: 'fisica', name: 'Física', blurb: 'Las reglas que no se negocian.' },
      { id: 'biologia', name: 'Biología', blurb: 'Cómo la materia se vuelve urgente.' },
      { id: 'neurociencia', name: 'Neurociencia', blurb: 'El tejido que se pregunta por sí mismo.' },
    ],
  },
  {
    id: 'tecnologia',
    name: 'Tecnología',
    latin: 'Ars mechanica',
    color: '#2C6B5C',
    tagline: 'Herramientas que reescriben a quien las usa.',
    anchor: [0.42, -0.42],
    labelSide: 'top',
    subthemes: [
      { id: 'algoritmos', name: 'Algoritmos', blurb: 'Procedimientos que escalan, o que se hunden.' },
      { id: 'redes', name: 'Redes', blurb: 'Lo que emerge cuando muchas partes se hablan.' },
      { id: 'materiales', name: 'Materiales', blurb: 'Por qué las cosas aguantan y por qué fallan.' },
      { id: 'interfaces', name: 'Interfaces', blurb: 'El punto donde una intención se vuelve gesto.' },
    ],
  },
  {
    id: 'psicologia',
    name: 'Psicología',
    latin: 'Psychologia',
    color: '#A05268',
    tagline: 'La maquinaria de la experiencia, vista desde dentro.',
    anchor: [0.12, 0.3],
    labelSide: 'bottom',
    subthemes: [
      { id: 'atencion', name: 'Atención', blurb: 'El recurso más disputado de tu vida.' },
      { id: 'memoria', name: 'Memoria', blurb: 'Reconstruir el pasado cada vez que lo visitas.' },
      { id: 'emocion', name: 'Emoción', blurb: 'Señales corporales con consecuencias sociales.' },
      { id: 'aprendizaje', name: 'Aprendizaje', blurb: 'Cómo un error cambia el siguiente intento.' },
    ],
  },
  {
    id: 'astronomia',
    name: 'Astronomía',
    latin: 'Astronomia',
    color: '#33407E',
    tagline: 'Escala grande, humildad grande.',
    anchor: [0.68, 0.04],
    labelSide: 'right',
    subthemes: [
      { id: 'cosmologia', name: 'Cosmología', blurb: 'La historia del universo contada por su luz.' },
      { id: 'astrofisica', name: 'Astrofísica', blurb: 'Deducir lo lejano a partir de lo mínimo.' },
      { id: 'astrobiologia', name: 'Astrobiología', blurb: 'Dónde podría haber vida, y cómo sabríamos.' },
      { id: 'exploracion', name: 'Exploración', blurb: 'Ingeniería del viaje y del aislamiento.' },
    ],
  },
  {
    id: 'arte',
    name: 'Arte',
    latin: 'Artes',
    color: '#7A3F8C',
    tagline: 'Formas que piensan antes que las palabras.',
    anchor: [0.42, 0.34],
    labelSide: 'bottom',
    subthemes: [
      { id: 'escultura', name: 'Escultura', blurb: 'Masa, vacío y peso en el espacio real.' },
      { id: 'pintura', name: 'Pintura', blurb: 'Construir una mirada sobre una superficie plana.' },
      { id: 'arquitectura', name: 'Arquitectura', blurb: 'Organizar el cuerpo y la luz de otros.' },
      { id: 'musica', name: 'Música', blurb: 'El arte de administrar la expectativa.' },
    ],
  },
  {
    id: 'matematica',
    name: 'Matemática',
    latin: 'Mathematica',
    color: '#5C6B33',
    tagline: 'Estructuras que sobreviven a cualquier universo.',
    anchor: [-0.14, -0.55],
    labelSide: 'top',
    subthemes: [
      { id: 'geometria', name: 'Geometría', blurb: 'Qué cambia y qué se conserva al transformar.' },
      { id: 'probabilidad', name: 'Probabilidad', blurb: 'Medir la ignorancia con precisión.' },
      { id: 'caos', name: 'Caos', blurb: 'Determinismo que no se puede predecir.' },
      { id: 'prueba', name: 'Prueba', blurb: 'Hacer que una verdad sea inevitable.' },
    ],
  },
]

export const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t])) as Record<ThemeId, Theme>

export function themeOf(id: string): Theme {
  return THEME_BY_ID[id as ThemeId] ?? THEMES[0]
}

export function subthemeName(theme: ThemeId, subthemeId: string): string {
  return THEME_BY_ID[theme]?.subthemes.find((s) => s.id === subthemeId)?.name ?? subthemeId
}

/** Mezcla un color hex con transparencia para tintas de atlas. */
export function tint(hex: string, alpha: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
