import type { BrainNode } from '../types'

export const art: BrainNode[] = [
  {
    id: 'sculpture-mass-void',
    title: 'Sculpture: mass and void',
    theme: 'art',
    subtheme: 'sculpture',
    minutes: 22,
    tier: 'lesson',
    thesis: 'To sculpt is to remove: the void does not surround the work, it composes it.',
    claim: 'A sculpture does not occupy space: it organizes it.',
    question: 'What are you removing so that your work can have form?',
    units: [
      {
        id: 'mass-weight-gravity',
        title: 'Mass, weight and gravity',
        paragraphs: [
          'A sculpture is the only art that shares your space and your gravity. You do not look at it from a fixed point: you walk around it, you dodge it, you see its silhouette change. That physical presence is its main material. The weight of a stone is not a technical datum: it is the argument of the work. A sculpture that floats says something different from one that crushes, even if the form is the same.',
          'Brancusi polished the stone until he had taken away the texture of the craft and left it as an idea of form. Giacometti, by contrast, made figures so thin that they seem about to disappear: the weight is not in the mass but in the tension of what is held up. Neither of them illustrates a theory; each builds a different relation between body, matter and gravity. Sculpture does not represent weight: it makes it happen.',
        ],
        idea: 'Form says what it is; weight says what happens to your body when it is near.',
        aside: 'The pedestal is not a piece of furniture: it is a frame that separates the work from the world and tells the viewer from where to look. Removing it is also a sculptural decision.',
        source: { label: 'Rosalind Krauss, Passages in Modern Sculpture (1977)' },
      },
      {
        id: 'negative-void',
        title: 'The void as material',
        paragraphs: [
          'Henry Moore pierced his sculptures so that the hollow would be part of the form. In a traditional sculpture, the air around it is background; in one with holes, the air passes through the work and becomes figure. The negative is not absence: it is a form the eye completes and that light travels through. A good hole does not distract; it organizes the reading of the mass that surrounds it.',
          'Light is also material. A deep fold does not exist visually until a shadow reveals it. That is why the placement of an outdoor sculpture is not an installation detail: it is part of the design. The same piece under the midday sun and under a side lamp are two different works. The sculptor does not only model matter; he models the conditions in which matter becomes visible.',
        ],
        idea: 'The void is not what is missing: it is what lets the light in.',
        aside: 'Architecture speaks of “negative space” for the volume that remains between buildings. Modern sculpture turned it into an object: the hollow is the work.',
        source: { label: 'Henry Moore, “Notes on Sculpture” (1937); Georges Didi-Huberman, What We See, What Looks at Us (1992)' },
      },
      {
        id: 'scale-and-body',
        title: 'Scale and body',
        paragraphs: [
          'Scale is not a number: it is a relation to the body of the viewer. A figure ten centimetres tall rests in the hand; one three metres tall forces you to raise your eyes. The same form, at two scales, produces two different political experiences: intimacy and authority. Monuments know this. That is why the equestrian statues of dictators are gigantic: they do not represent power, they administer it spatially.',
          'Site-specific sculpture goes one step further: the work is not installed in a place, it is defined by it. Richard Serra placed curved steel plates that force you to walk down a narrow corridor and lose your orientation. The experience is not in the piece: it is in the body that passes through it. There sculpture stops being an object to look at and becomes a choreography imposed on the viewer.',
        ],
        idea: 'Scale is the first political decision of a work: it decides who dominates the space.',
        aside: 'A model and a monument can be identical in proportion and opposite in meaning. What changes is the relation to the body.',
        source: { label: 'Richard Serra, “Tilted Arc” (1981); Gaston Bachelard, The Poetics of Space (1957)' },
      },
      {
        id: 'modeling-to-assemblage',
        title: 'From modelling to assemblage',
        paragraphs: [
          'There are two fundamental gestures: to add and to remove. Modelling in clay adds matter and allows correction; carving in stone or wood removes and does not forgive. That technical difference produces different aesthetics: clay tends toward detail and the curve, carving toward the block and restraint. Michelangelo said that the figure was already inside the marble and that his work was to set it free; it is a metaphor, but it describes well the discipline of subtraction.',
          'The twentieth century added a third gesture: to choose. Duchamp’s readymade moves the decision from the workshop to the criterion: a signed urinal becomes a work because it changes the frame of reading. Assemblage and installation continue that logic: the work is a relation between objects, not a sculpted form. The question is no longer “how do I make it?” but “what makes this count as a work?” And that question is, once again, about the void between things.',
        ],
        idea: 'To carve is to obey the material; to assemble is to obey the relation.',
        aside: 'The “truth of materials”: do not paint wood to make it look like marble. Modernism turned it into a programme, although a good part of earlier art did exactly the opposite.',
        source: { label: 'Marcel Duchamp, “The Creative Act” (1957); Clement Greenberg, Art and Culture (1961)' },
      },
    ],
    exercises: [
      {
        id: 'subtraction',
        kind: 'practice',
        title: 'Subtraction',
        prompt:
          'Take a material that can be removed (soap, clay, foam, soft wood, a stick of butter). Define a form before you begin and only remove, without adding. Photograph three states. Write about what you decided not to remove and why.',
        minWords: 180,
        scaffold: [
          'What form were you looking for, and at what moment did it change?',
          'Which part of the material imposed a decision on you?',
          'When did you know it was finished?',
        ],
        criteria: [
          'The form is defined before you begin.',
          'There are three documented states.',
          'A decision taken by the material is recognized, not only one taken by the idea.',
        ],
      },
      {
        id: 'the-void-in-your-space',
        kind: 'writing',
        title: 'The void in your space',
        prompt:
          'Choose a space you use every day. Analyse it as a sculpture: which masses organize it, which voids make it habitable, how it forces you to move. Propose a minimal intervention that changes the reading of the space.',
        minWords: 180,
        scaffold: [
          'What fills the space and what lets it breathe?',
          'Where do you stop, and why?',
          'What would happen if you removed an object instead of adding one?',
        ],
        criteria: [
          'It uses the concepts of mass, void and path.',
          'The intervention is minimal and concrete.',
          'It predicts an effect on the body, not only on aesthetics.',
        ],
      },
      {
        id: 'two-sculptures',
        kind: 'comparison',
        title: 'Two sculptures',
        prompt:
          'Compare two sculptures you can see in person or in good images: one that attracts you and one that resists you. Analyse mass, void, scale and path. What does each one do with your body?',
        minWords: 200,
        scaffold: [
          'From where are you supposed to look at it?',
          'What does it do with the pedestal and the floor?',
          'What emotion does the weight or the lightness produce?',
        ],
        criteria: [
          'The four dimensions are compared in both works.',
          'It does not judge personal taste alone.',
          'A formal decision with an effect on the viewer is identified.',
        ],
      },
    ],
    links: [
      { node: 'light-architecture', why: 'Sculpture and architecture share the work with mass, void and light.' },
      { node: 'fracture', why: 'Matter resists: its limit is part of the sculptural language.' },
      { node: 'perspective', why: 'The gaze is constructed: sculpture also decides from where it is seen.' },
    ],
  },
  {
    id: 'perspective',
    title: 'Perspective',
    theme: 'art',
    subtheme: 'painting',
    minutes: 12,
    tier: 'depth',
    thesis: 'Perspective does not copy the world: it builds a point of view, and with it, a spectator.',
    claim: 'Every image in perspective is telling you where you must stand.',
    question: 'From where does the image you like most ask you to look?',
    units: [
      {
        id: 'vanishing-point',
        title: 'The vanishing point as politics',
        paragraphs: [
          'Linear perspective was formalized in the Italian Renaissance: parallel lines in space meet at a vanishing point, and that point defines the position of the spectator. Alberti compared the painting to an open window. The metaphor is powerful and deceptive: a window does not organize the scene, but a vanishing point does. It chooses who is at the centre, what is enlarged and what is subordinated.',
          'That is why perspective was much more than a technique: it was a way of building visual authority. A religious scene with the vanishing point on the altar places the spectator in the right place to receive the message. When modern painting abandoned perspective, it did not abandon illusion out of ignorance: it abandoned it because it wanted another kind of spectator, one who would look at the surface and not through it.',
        ],
        idea: 'The vanishing point is a staging instruction: it tells you where to stand.',
        aside: 'Two- and three-point perspective is not more “real”: each system solves a different problem of projection onto a plane.',
        source: { label: 'Leon Battista Alberti, De pictura (1435); Erwin Panofsky, Perspective as Symbolic Form (1927)' },
      },
      {
        id: 'when-painting-tired',
        title: 'When painting tired of it',
        paragraphs: [
          'Cezanne began to treat space as a construction of planes of colour, not as a window. Cubism took the logic to its limit: to show several views at once, to renounce a single point of view. That was not a whim: it was the recognition that the real eye moves, that the memory of an object includes its hidden sides, and that the Renaissance window had turned the spectator into an immobile eye.',
          'The lesson still holds in design and in photography. Every image chooses a point of view, even when it pretends neutrality. A photograph taken from above, a camera at the height of a child’s eyes, a low-angle shot: each choice produces a relation of power. To learn to read perspective is to learn to ask from where someone is speaking, which is the same question one asks of a text.',
        ],
        idea: 'To renounce perspective is not to renounce the gaze: it is to choose another one.',
        aside: 'The “view from nowhere” does not exist. The most objective image is the one that makes its conditions of production explicit.',
        source: { label: 'Paul Cezanne, letters to Emile Bernard (1904); Clement Greenberg, “Modernist Painting” (1960)' },
      },
    ],
    exercises: [
      {
        id: 'draw-a-room',
        kind: 'practice',
        title: 'Draw a room',
        prompt:
          'Draw a room in one-point perspective. Mark the horizon, the vanishing point and the height of your eyes. Then change the height of the horizon and observe how the feeling of the scene changes.',
        minWords: 150,
        scaffold: [
          'At what height are your eyes in the scene?',
          'What is enlarged and what is subordinated?',
          'How does the feeling change when you lower the horizon?',
        ],
        criteria: [
          'The horizon and the vanishing point are explicit.',
          'The depth lines converge coherently.',
          'A psychological effect of the change of height is described.',
        ],
      },
      {
        id: 'change-the-viewpoint',
        kind: 'writing',
        title: 'Change the point of view',
        prompt:
          'Choose an image you know well. Describe what place it assigns to the spectator. Reimagine it from another point of view (higher, lower, from inside, from behind) and explain what changes in its meaning.',
        minWords: 180,
        scaffold: [
          'Who dominates the scene and who inhabits it?',
          'What is left outside the frame?',
          'What emotion does the new point of view produce?',
        ],
        criteria: [
          'The analysis identifies the original point of view.',
          'The transformation is coherent with the scene.',
          'The change of meaning is specific, not generic.',
        ],
      },
    ],
    links: [
      { node: 'light-architecture', why: 'Architecture also builds a point of view for the body.' },
      { node: 'sculpture-mass-void', why: 'Sculpture is the case in which the point of view is walked through with the body.' },
    ],
  },
  {
    id: 'light-architecture',
    title: 'Light as material',
    theme: 'art',
    subtheme: 'architecture',
    minutes: 12,
    tier: 'depth',
    thesis: 'Architecture is not built with walls alone: it is built with the light those walls let through.',
    claim: 'You can change a building completely without moving a single wall: change the light.',
    question: 'Which space changes your mood, and how does light enter it?',
    units: [
      {
        id: 'light-as-material',
        title: 'A material you cannot buy',
        paragraphs: [
          'Louis Kahn asked materials what they wanted to be. With light he did something similar: instead of lighting a space already decided, he designed the space from how the light was going to enter. A high window produces a light that falls; a skylight, a light that descends; a courtyard, a light that changes with the hours. The opening is not a hole in the wall: it is the instrument that gives form to the room.',
          'Luis Barragan used walls of colour so that the light would be tinted and so that the eye could rest between contrasts. Tadao Ando controls the entry of light with slots and minimal courtyards, so that the shadow is as constructed as the wall. In all three cases, light is not a finish: it is perceptual structure. Before choosing a lamp, an architect chooses which part of the day comes in, and how.',
        ],
        idea: 'Light does not illuminate the space: it produces it.',
        aside: 'Natural light changes colour and inclination through the day. A space designed only for midday is incomplete half of the time.',
        source: { label: 'Louis Kahn, “Silence and Light” (1968); Tadao Ando, “Towards a New Architecture” (1991)' },
      },
      {
        id: 'shadow-and-climate',
        title: 'Shadow, climate and energy',
        paragraphs: [
          'Light is also heat. In warm climates, vernacular architecture uses courtyards, lattice screens and thick walls to filter the sun without giving up the air; in cold climates, it seeks to capture and retain. Those solutions are not decorative: they are applied physics with centuries of testing. Modern architecture that ignored climate produced glass buildings that need air conditioning to be habitable, that is, that spend energy to correct their own design.',
          'Shadow has a bad reputation and is a first-rate material. A well-built shadow gives depth, rest and privacy; an excess of uniform light flattens the space and tires the eye. Courtyards, eaves, blinds and trees are technologies of shadow. To think light without thinking shadow is like thinking sound without silence: you are left with nothing but noise.',
        ],
        idea: 'Shadow is not the absence of design: it is its other half.',
        aside: 'The “courtyard effect”: an open, shaded space with vegetation can lower the perceived temperature by several degrees with no energy consumption.',
        source: { label: 'Hassan Fathy, Architecture for the Poor (1973); Jan Gehl, Life Between Buildings (1971)' },
      },
    ],
    exercises: [
      {
        id: 'one-window-three-hours',
        kind: 'practice',
        title: 'One window, three hours',
        prompt:
          'Photograph the same window at three different times of day. Note what changes: colour, shadows, temperature, feeling. Then write about which design decision produced that effect.',
        minWords: 150,
        scaffold: [
          'Which way is it oriented?',
          'What shadow does it produce, and on which surfaces?',
          'What would change with a different opening?',
        ],
        criteria: [
          'Three records with time and description.',
          'The effect of orientation is distinguished from that of form.',
          'A concrete alteration and its consequence are proposed.',
        ],
      },
      {
        id: 'redesign-with-light',
        kind: 'writing',
        title: 'Redesign with light',
        prompt:
          'Choose a room you know. Propose three changes that affect only the light (opening, filter, colour, orientation of the furniture). For each one, predict the effect on mood and on the use of the space.',
        minWords: 180,
        scaffold: [
          'Which activity is favoured by the current light?',
          'Where is shadow missing and where is there too much?',
          'Which change is reversible and which is not?',
        ],
        criteria: [
          'The three changes are of light, not of decorative furniture.',
          'Each one has a prediction and a cost.',
          'Thermal comfort is distinguished from visual comfort.',
        ],
      },
    ],
    links: [
      { node: 'sculpture-mass-void', why: 'Light reveals mass: without shadow there is no volume.' },
      { node: 'perspective', why: 'Architecture also builds the point of view of the spectator.' },
      { node: 'attention-economy', why: 'The visual environment determines how much you can concentrate.' },
    ],
  },
  {
    id: 'rhythm-expectation',
    title: 'Rhythm and expectation',
    theme: 'art',
    subtheme: 'music',
    minutes: 12,
    tier: 'depth',
    thesis: 'Music is not in the notes: it is in what your ear expects and in the moment when that is fulfilled or broken.',
    claim: 'A note out of tune is only a note that arrives when your ear had already decided what was coming.',
    question: 'Which expectation of yours is holding the tension of this song?',
    units: [
      {
        id: 'pulse-and-syncopation',
        title: 'Pulse, metre and syncopation',
        paragraphs: [
          'The pulse is the regularity your body can follow; the metre is the way of grouping those pulses. On that grid, music places accents and silences. Syncopation is the accentuation of a weak part, and its effect depends on the ear already having the grid: without an expectation of pulse there is no syncopation, only noise. Rhythm is not a property of sound: it is a relation between sound and your prediction.',
          'Groove appears when the performance does not coincide exactly with the grid. Small advances and delays produce the sensation of push or of drag. Music played by humans is full of those deviations; machine music can be perfect and sound flat. Regularity is not enough: what is needed is the promise of a regularity and its imperfect fulfilment.',
        ],
        idea: 'Without expectation there is no rhythm: only pulses.',
        aside: '“Swing” is a systematic deviation of the subdivisions. It is not rhythmic out-of-tuneness: it is a convention the ear learns.',
        source: { label: 'Leonard Meyer, Emotion and Meaning in Music (1956); David Huron, Sweet Anticipation (2006)' },
      },
      {
        id: 'harmony-as-probability',
        title: 'Harmony as probability',
        paragraphs: [
          'Tonal harmony works with statistical expectations: certain progressions are frequent, and the ear learns to expect them. The dominant-tonic cadence is so predictable that its resolution feels like a closure. Surprise consists in frustrating that expectation: an unexpected modulation, a chord that does not resolve, a note that lingers. Musical emotion is not in the chord: it is in the distance between what you expected and what arrived.',
          'That is why the same progression can sound corny or moving depending on the context. Expectation is built from what you have already heard, from your culture and from the piece itself. There is no universal answer: a cadence that seems obvious to you can be unexpected for someone educated in another tradition. Music is a system of local probabilities, and the pleasure consists in watching it fail in exactly the right place.',
        ],
        idea: 'Tension is not a note: it is a pending promise.',
        aside: 'The “broken cadence” (V–vi) frustrates the expected resolution and produces a sense of melancholy or of suspension. The effect depends on the previous expectation.',
        source: { label: 'David Huron, Sweet Anticipation (2006); Fred Lerdahl & Ray Jackendoff, A Generative Theory of Tonal Music (1983)' },
      },
    ],
    exercises: [
      {
        id: 'tension-map',
        kind: 'practice',
        title: 'Tension map',
        prompt:
          'Choose a song you like. Mark the moments of tension and of release on a timeline. Identify which resource produces each one (rhythm, harmony, dynamics, texture, lyrics) and which expectation was active.',
        minWords: 150,
        scaffold: [
          'What made you expect something?',
          'Was the climax a resolution or a surprise?',
          'What would happen if you removed the moment of tension?',
        ],
        criteria: [
          'At least five points marked with the resource identified.',
          'Harmonic tension is distinguished from rhythmic tension.',
          'It explains why the resolution works.',
        ],
      },
      {
        id: 'break-the-expectation',
        kind: 'writing',
        title: 'Break the expectation',
        prompt:
          'Take a very well-known melody and change a single note or duration. Describe the effect and explain which expectation was broken. Then try changing it in another way and compare.',
        minWords: 150,
        scaffold: [
          'Which note did you expect, and why?',
          'Does the change sound like a mistake or like a decision?',
          'What would the piece need in order to justify the change?',
        ],
        criteria: [
          'The change is single and explicit.',
          'The expectation is explained in musical terms.',
          'The effect is compared with a second variant.',
        ],
      },
    ],
    links: [
      { node: 'perspective', why: 'Image and music construct the spectator through expectations.' },
      { node: 'symmetry', why: 'Repetition and variation are forms of symmetry and rupture.' },
      { node: 'retrieval-practice', why: 'The expert ear is also trained with retrieval and repeated exposure.' },
    ],
  },
]
