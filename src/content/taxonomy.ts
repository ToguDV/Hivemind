export type ThemeId =
  | 'philosophy'
  | 'language'
  | 'history'
  | 'economics'
  | 'science'
  | 'technology'
  | 'psychology'
  | 'astronomy'
  | 'art'
  | 'mathematics'

export interface Subtheme {
  id: string
  name: string
  blurb: string
}

export interface Theme {
  id: ThemeId
  name: string
  /** Latin name, for the atlas air. */
  latin: string
  /* The region's ink lives in the CSS: --theme-ink-<id>, one per palette.
     Only the structure stays here; colours are read with lib/inks.ts. */
  tagline: string
  /** Anchor position in the brain's normalised space [-1,1]. */
  anchor: [number, number]
  /** Side of the brain where the region label lives. */
  labelSide: 'left' | 'right' | 'top' | 'bottom'
  subthemes: Subtheme[]
}

export const THEMES: Theme[] = [
  {
    id: 'philosophy',
    name: 'Philosophy',
    latin: 'Philosophia',
    tagline: 'Questions that are not solved are sharpened.',
    anchor: [-0.64, -0.2],
    labelSide: 'left',
    subthemes: [
      { id: 'ethics', name: 'Ethics', blurb: 'What we should do when every exit has a cost.' },
      { id: 'metaphysics', name: 'Metaphysics', blurb: 'What there is, what we are, what counts as real.' },
      { id: 'epistemology', name: 'Epistemology', blurb: 'How we know what we think we know.' },
      { id: 'logic', name: 'Logic', blurb: 'How one reason holds another without breaking.' },
    ],
  },
  {
    id: 'language',
    name: 'Language',
    latin: 'Lingua',
    tagline: 'Meaning is made in use, not in dictionaries.',
    anchor: [-0.58, -0.62],
    labelSide: 'top',
    subthemes: [
      { id: 'semantics', name: 'Meaning', blurb: 'What a word does that no definition can do.' },
      { id: 'rhetoric', name: 'Rhetoric', blurb: 'Making an argument possible to hear.' },
      { id: 'translation', name: 'Translation', blurb: 'Deciding what to lose, and saying why.' },
      { id: 'writing', name: 'Writing', blurb: 'Thinking at the speed of a sentence.' },
    ],
  },
  {
    id: 'history',
    name: 'History',
    latin: 'Historia',
    tagline: 'The past did not pass: it keeps organising the present.',
    anchor: [-0.4, 0.26],
    labelSide: 'bottom',
    subthemes: [
      { id: 'revolutions', name: 'Revolutions', blurb: 'The moments when a society changes its regime.' },
      { id: 'history-of-ideas', name: 'History of ideas', blurb: 'How an idea travels and how it mutates on the way.' },
      { id: 'empires', name: 'Empires', blurb: 'Systems that administer difference at great scale.' },
      { id: 'archaeology', name: 'Archaeology', blurb: 'Reading the past in what people threw away.' },
    ],
  },
  {
    id: 'economics',
    name: 'Economics',
    latin: 'Oeconomia',
    tagline: 'Incentives explain more than intentions do.',
    anchor: [-0.12, 0.54],
    labelSide: 'bottom',
    subthemes: [
      { id: 'incentives', name: 'Incentives', blurb: 'Why the rational move is often the bad one.' },
      { id: 'markets', name: 'Markets', blurb: 'Coordination without a coordinator.' },
      { id: 'commons', name: 'Commons', blurb: 'Shared resources and the rules that keep them.' },
      { id: 'game-theory', name: 'Games', blurb: 'What strategy looks like when others also choose.' },
    ],
  },
  {
    id: 'science',
    name: 'Science',
    latin: 'Scientia',
    tagline: 'A way of being wrong in an orderly fashion.',
    anchor: [0.04, -0.1],
    labelSide: 'top',
    subthemes: [
      { id: 'method', name: 'Method', blurb: 'Turning a suspicion into something that can fail.' },
      { id: 'physics', name: 'Physics', blurb: 'The rules that are not up for negotiation.' },
      { id: 'biology', name: 'Biology', blurb: 'How matter becomes urgent.' },
      { id: 'neuroscience', name: 'Neuroscience', blurb: 'The tissue that asks about itself.' },
    ],
  },
  {
    id: 'technology',
    name: 'Technology',
    latin: 'Ars mechanica',
    tagline: 'Tools that rewrite the people who use them.',
    anchor: [0.42, -0.42],
    labelSide: 'top',
    subthemes: [
      { id: 'algorithms', name: 'Algorithms', blurb: 'Procedures that scale, or that sink.' },
      { id: 'networks', name: 'Networks', blurb: 'What emerges when many parts talk to each other.' },
      { id: 'materials', name: 'Materials', blurb: 'Why things hold up and why they fail.' },
      { id: 'interfaces', name: 'Interfaces', blurb: 'The point where an intention becomes a gesture.' },
    ],
  },
  {
    id: 'psychology',
    name: 'Psychology',
    latin: 'Psychologia',
    tagline: 'The machinery of experience, seen from the inside.',
    anchor: [0.12, 0.3],
    labelSide: 'bottom',
    subthemes: [
      { id: 'attention', name: 'Attention', blurb: 'The most contested resource of your life.' },
      { id: 'memory', name: 'Memory', blurb: 'Reconstructing the past every time you visit it.' },
      { id: 'emotion', name: 'Emotion', blurb: 'Bodily signals with social consequences.' },
      { id: 'learning', name: 'Learning', blurb: 'How an error changes the next attempt.' },
    ],
  },
  {
    id: 'astronomy',
    name: 'Astronomy',
    latin: 'Astronomia',
    tagline: 'Large scale, large humility.',
    anchor: [0.68, 0.04],
    labelSide: 'right',
    subthemes: [
      { id: 'cosmology', name: 'Cosmology', blurb: 'The history of the universe told by its light.' },
      { id: 'astrophysics', name: 'Astrophysics', blurb: 'Deducing the distant from the minimal.' },
      { id: 'astrobiology', name: 'Astrobiology', blurb: 'Where life might exist, and how we would know.' },
      { id: 'exploration', name: 'Exploration', blurb: 'The engineering of travel and of isolation.' },
    ],
  },
  {
    id: 'art',
    name: 'Art',
    latin: 'Artes',
    tagline: 'Forms that think before words do.',
    anchor: [0.42, 0.34],
    labelSide: 'bottom',
    subthemes: [
      { id: 'sculpture', name: 'Sculpture', blurb: 'Mass, void and weight in real space.' },
      { id: 'painting', name: 'Painting', blurb: 'Building a gaze on a flat surface.' },
      { id: 'architecture', name: 'Architecture', blurb: 'Organising other people\'s bodies and light.' },
      { id: 'music', name: 'Music', blurb: 'The art of managing expectation.' },
    ],
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    latin: 'Mathematica',
    tagline: 'Structures that survive any universe.',
    anchor: [-0.14, -0.55],
    labelSide: 'top',
    subthemes: [
      { id: 'geometry', name: 'Geometry', blurb: 'What changes and what is preserved under transformation.' },
      { id: 'probability', name: 'Probability', blurb: 'Measuring ignorance with precision.' },
      { id: 'chaos', name: 'Chaos', blurb: 'Determinism that cannot be predicted.' },
      { id: 'proof', name: 'Proof', blurb: 'Making a truth inevitable.' },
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

/** Mixes a hex colour with transparency, for atlas inks. */
export function tint(hex: string, alpha: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
