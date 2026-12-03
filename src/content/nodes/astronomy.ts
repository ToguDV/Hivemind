import type { BrainNode } from '../types'

export const astronomy: BrainNode[] = [
  {
    id: 'universe-expansion',
    title: 'The expansion of the universe',
    theme: 'astronomy',
    subtheme: 'cosmology',
    minutes: 22,
    tier: 'lesson',
    thesis: 'The universe does not expand into anything: the distance between all things stretches, and with it light grows old.',
    claim: 'We do not see the universe as it is: we see a recording that arrives thirteen billion years late.',
    question: 'What part of what you call “now” is in fact an archive?',
    units: [
      {
        id: 'redshift',
        title: 'The redshift',
        paragraphs: [
          'When a light source moves away, its waves stretch and the light looks redder. That Doppler effect explains the sound of a passing ambulance, but cosmological expansion is not exactly that: galaxies do not move through space, it is the space between them that stretches. The distinction seems technical and is not: if expansion were motion, the universe would have a centre and an edge away from which things recede. It has neither.',
          'In 1929, Edwin Hubble observed that galaxies recede at a speed proportional to their distance. The constant of proportionality, H₀, is estimated today between 67 and 73 km/s per megaparsec, depending on the method. Precisely that discrepancy, the “Hubble tension”, is one of the open problems of cosmology: two rigorous measurements that do not agree usually announce either new physics or a systematic error not yet identified.',
        ],
        idea: 'The universe does not expand inside a space: space is what expands.',
        aside: 'A megaparsec is 3.26 million light years. At that scale, a speed of 70 km/s is an extremely slow expansion: space takes billions of years to double a distance.',
        source: { label: 'Edwin Hubble, “A relation between distance and radial velocity among extra-galactic nebulae” (1929); Planck Collaboration (2018)' },
      },
      {
        id: 'a-universe-with-history',
        title: 'A universe with a history',
        paragraphs: [
          'If the universe expands, then at an earlier time it was more compressed and hotter. That is not a metaphor: the cosmic microwave background, discovered by Penzias and Wilson in 1965, is the light of a young universe that cooled enough to become transparent. The small anisotropies of that radiation are the density map from which the galaxies were born.',
          'The standard model combines expansion, matter, dark matter and dark energy. Its age is about 13.8 billion years. That number is not deduced from a single observation: it emerges from fitting several independent data sets (microwave background, supernovae, large-scale structure). Modern cosmology is an example of how several imperfect measurements can converge on a coherent story, and of how that coherence is not the same as final certainty.',
        ],
        idea: 'The history of the universe is reconstructed the way a house is reconstructed: from the traces it left in what remains of it.',
        aside: 'The background radiation has a temperature of 2.7 K: it is the thermal echo of a universe that was a soup of particles.',
        source: { label: 'Arno Penzias & Robert Wilson (1965); Planck Collaboration, “Planck 2018 results”' },
      },
      {
        id: 'dark-matter-and-dark-energy',
        title: 'What we do not see and what we do not understand',
        paragraphs: [
          'The stars in galaxies spin too fast for the mass we see. Dark matter is the name of what is missing: it emits no light, but it gravitates. It is not a whimsical hypothesis: there are rotation curves, gravitational lenses and large-scale structure that cannot be explained without it. Even so, after decades of searching, we do not know what it is. That should unsettle us more than it does.',
          'Dark energy is stranger still: the expansion is not slowing down, it is accelerating. The 1998 discovery, a Nobel Prize in 2011, forced the introduction of a component that acts as a negative pressure. It could be a cosmological constant, a dynamic field, or a symptom that general relativity fails at enormous scales. “Dark” does not mean mysterious: it means we do not see its nature, only its effect.',
        ],
        idea: '95% of the universe is given a name that describes our ignorance, not its contents.',
        aside: 'Ordinary matter accounts for about 5% of the contents of the universe. Everything we have seen with telescopes is a minority.',
        source: { label: 'Riess et al. (1998); Perlmutter et al. (1999); Vera Rubin, “Rotation of the Andromeda Nebula” (1970)' },
      },
      {
        id: 'expansion-and-bound-systems',
        title: 'Expansion does not break what is bound',
        paragraphs: [
          'If everything is expanding, why do your hands, the Earth and the Milky Way not drift apart? Because expansion is a large-scale solution: in regions bound by gravity, the system has already collapsed and takes no part in it. The Milky Way and Andromeda are approaching, not receding. Expansion shows between unbound clusters, where distance is so great that gravity cannot prevail.',
          'Horizons are the other face of it. Since light has a finite speed and space stretches, there are regions we will never be able to observe and regions we see as they were, not as they are. The observable universe is not the whole universe: it is the part whose light had time to reach us. Our map is a past cone, not a photograph of the present. All cosmology is, at bottom, archaeology of light.',
        ],
        idea: 'Expansion happens between things that are not bound; what is bound defends itself with gravity.',
        aside: 'The distant galaxies we see at high redshift are today much farther away than the distance their light travelled. Cosmological distance is not an intuitive physical distance.',
        source: { label: 'Steven Weinberg, The First Three Minutes (1977); Tamara Davis & Charles Lineweaver, “Expanding Confusion” (2004)' },
      },
    ],
    exercises: [
      {
        id: 'explain-without-a-false-metaphor',
        kind: 'writing',
        title: 'Explain it without a false metaphor',
        prompt:
          'Explain the expansion of the universe to someone of twelve without using the balloon metaphor, the explosion or “space inflating like a cake”. Afterwards, write which part of your explanation is still a metaphor.',
        minWords: 200,
        scaffold: [
          'What does it mean for a distance to change without anything moving inside it?',
          'How does expansion show up in light?',
          'What can your explanation not account for?',
        ],
        criteria: [
          'There is no centre and no edge in the explanation.',
          'It distinguishes local motion from the expansion of space.',
          'It acknowledges the limit of the final analogy.',
        ],
      },
      {
        id: 'hubble-law-by-hand',
        kind: 'practice',
        title: 'Hubble’s law by hand',
        prompt:
          'With a table of five galaxies (distance in Mpc and speed in km/s), compute the slope in sections and estimate H₀. Discuss why different pairs give different values and what would be needed to reduce the error.',
        minWords: 150,
        scaffold: [
          'Which units do you need, and how do they cancel out?',
          'Which galaxy distorts the fit the most?',
          'What sources of error are there in the distance and in the speed?',
        ],
        criteria: [
          'The calculation is explicit and the units are coherent.',
          'At least three estimates are compared.',
          'A source of systematic error is identified.',
        ],
      },
      {
        id: 'cosmic-distance-ladder',
        kind: 'connection',
        title: 'The ladder of distances',
        prompt:
          'Build a ladder of scales: Earth, Moon, Solar System, nearby star, galactic centre, neighbouring galaxy, cluster, observable edge. For each rung, state which method allows the distance to be measured and what that method assumes.',
        minWords: 150,
        scaffold: [
          'What changes between measuring a metre and measuring a million light years?',
          'Which calibration links one rung to the next?',
          'Where is the chain most fragile?',
        ],
        criteria: [
          'At least six rungs with an associated method.',
          'Each method has an explicit assumption.',
          'It identifies the weakest link in the chain.',
        ],
      },
    ],
    links: [
      { node: 'spectra', why: 'The redshift is measured by reading spectral lines.' },
      { node: 'habitable-zone', why: 'Cosmic history defines when and where there can be habitable planets.' },
      { node: 'entropy', why: 'The arrow of cosmic time is also a history of entropy.' },
    ],
  },
  {
    id: 'spectra',
    title: 'Reading the light',
    theme: 'astronomy',
    subtheme: 'astrophysics',
    minutes: 12,
    tier: 'depth',
    thesis: 'Almost everything we know about the sky we know by reading light we never touch.',
    claim: 'A dark line in a spectrum is a chemical fingerprint millions of years away.',
    question: 'What else could you deduce from something if you had only its light?',
    units: [
      {
        id: 'spectroscopy',
        title: 'Light carries fingerprints',
        paragraphs: [
          'A prism separates light into colours, but a spectroscope reveals something more: bright and dark lines at very specific positions. Each element absorbs and emits at wavelengths of its own, like a barcode. Helium was discovered in the Sun before it was found on Earth, precisely because its spectrum appeared in sunlight. Astronomy is the only science whose object of study is never touched.',
          'The shape of the spectrum also informs. The radiation of a black body depends on its temperature: a hotter object emits more, and at shorter wavelengths. The absorption lines over that continuum reveal the composition of the stellar atmosphere and its motion. A shift of the lines towards the red indicates recession; towards the blue, approach. From a single spectrum one can know what something is, how hot it is and how fast it is going.',
        ],
        idea: 'Light is a messenger that brings its own chemical report and its own speed.',
        aside: 'The Fraunhofer lines of the Sun were known before their origin was understood. The technique preceded the theory, as it almost always does.',
        source: { label: 'Cecilia Payne-Gaposchkin, Stellar Atmospheres (1925); Otto Struve, Elementary Astronomy (1959)' },
      },
      {
        id: 'distance-ladder',
        title: 'The ladder of distances',
        paragraphs: [
          'Parallax is the most direct method: observing a star from two opposite positions of the Earth’s orbit measures a small angular displacement. That angle gives the distance. It works out to a few thousand parsecs; beyond that, the displacement is too small. To go farther, “standard candles” are used: objects whose intrinsic luminosity is known, so that their apparent brightness reveals the distance.',
          'Each rung of the ladder is calibrated against the previous one, and that is what makes errors accumulate. Cepheids allowed Hubble to measure galaxies; type Ia supernovae allowed the acceleration of the expansion to be discovered. When a calibration changes, the whole scale changes. That is why cosmology depends so much on metrology: measuring the universe is, above all, measuring the errors of your rulers honestly.',
        ],
        idea: 'Distance in astronomy is not measured: it is inferred from a chain of calibrated assumptions.',
        aside: 'The Gaia satellite measured the parallax of almost two billion stars. That database recalibrated a good part of the ladder of distances.',
        source: { label: 'ESA Gaia Collaboration, “Gaia Data Release 3” (2022); Wendy Freedman et al., “The Hubble Constant” (2001)' },
      },
    ],
    exercises: [
      {
        id: 'homemade-spectrum',
        kind: 'practice',
        title: 'Your homemade spectrum',
        prompt:
          'With a CD or a prism, break down the light of a lamp, a candle and a screen. Record which colours you see and how they are distributed. Try to explain the difference by temperature and composition.',
        minWords: 150,
        scaffold: [
          'Which colours dominate in each source?',
          'Is the light continuous, or does it have lines?',
          'What conclusion can you draw, and what conclusion can you not?',
        ],
        criteria: [
          'It describes what was observed before interpreting it.',
          'It relates colour to the temperature of the source.',
          'It acknowledges a limit of the homemade observation.',
        ],
      },
      {
        id: 'reverse-deduction',
        kind: 'writing',
        title: 'Reverse deduction',
        prompt:
          'Choose a celestial object. Write what you can infer from its light alone: composition, temperature, motion, distance. For each inference, state the method and the assumption that supports it.',
        minWords: 180,
        scaffold: [
          'Which part of the spectrum do you need?',
          'What information can light not give you?',
          'Which assumption could be false?',
        ],
        criteria: [
          'At least three properties deduced.',
          'Each one has an explicit method and assumption.',
          'It identifies something light cannot reveal.',
        ],
      },
    ],
    links: [
      { node: 'universe-expansion', why: 'The redshift is measured with spectral lines.' },
      { node: 'orbit', why: 'Orbital dynamics makes it possible to weigh objects that emit no light.' },
    ],
  },
  {
    id: 'habitable-zone',
    title: 'The habitable zone',
    theme: 'astronomy',
    subtheme: 'astrobiology',
    minutes: 12,
    tier: 'depth',
    thesis: 'The habitable zone is a necessary condition for life as we know it, not a promise of life.',
    claim: 'Finding a planet in the habitable zone is not finding life: it is finding a place where we could ask ourselves whether there is any.',
    question: 'What would have to happen for you to believe there is life on another planet?',
    units: [
      {
        id: 'liquid-water-and-its-conditions',
        title: 'Liquid water and its conditions',
        paragraphs: [
          'The habitable zone is the range of distances from a star where water can be liquid on the surface of a rocky planet, given an atmosphere. It is a useful and crude concept: it depends on the type of star, on the atmosphere, on reflectivity, on stellar activity. A red dwarf has its habitable zone very close in, but its planets are usually locked by tides: one hemisphere always in daylight, the other always in night.',
          'There are more conditions: a magnetic field to deflect particles, an atmosphere to regulate temperature, tectonics to recycle carbon, orbital stability. The Earth is not habitable only because it sits at the right distance; it is habitable because of a combination of processes that have been running for billions of years. The habitable zone is the first filter, not the final certificate.',
        ],
        idea: 'Habitability is not a location: it is a process that is kept up.',
        aside: 'The runaway greenhouse effect of Venus and the loss of atmosphere on Mars show that a planet can be inside the zone and still not be habitable.',
        source: { label: 'James Kasting et al., “Habitable Zones around Main Sequence Stars” (1993)' },
      },
      {
        id: 'biosignatures-and-false-positives',
        title: 'Biosignatures and false positives',
        paragraphs: [
          'A biosignature is an observation that suggests life, not a proof of life. Oxygen is the classic example: on Earth it is produced by photosynthesis, but it can also be generated abiotically by the photolysis of water. Methane can have a geological origin as well. The serious strategy is not to look for an isolated signal, but for a chemical disequilibrium that cannot be explained without a metabolism.',
          'Detecting a biosignature will demand statistics and scepticism. With a single planet and a single instrument, an anomaly is a hypothesis, not a discovery. The 2020 announcements of “life on Venus” on account of phosphine are a good reminder: the signal weakened and the abiotic explanation gained ground. In astrobiology, enthusiasm is a methodological risk: a community that wants to find life must first design the experiment that could show there is none.',
        ],
        idea: 'A biosignature is not a finding: it is a hypothesis that survived its boring explanations.',
        aside: 'The “great filter” is a speculation: if life is common, why do we see no civilisations? There is not enough data to answer, only to formulate the question better.',
        source: { label: 'NASA Astrobiology Strategy (2015); Greaves et al., “Phosphine gas in the cloud decks of Venus” (2020) and its replies' },
      },
    ],
    exercises: [
      {
        id: 'design-a-planet',
        kind: 'writing',
        title: 'Design a planet',
        prompt:
          'Choose a star (type, size, activity) and a planet (orbit, mass, atmosphere). Predict whether it could have liquid water and which conditions would prevent it. Write two observations that would falsify your prediction.',
        minWords: 200,
        scaffold: [
          'How much energy does it receive, and how does it redistribute it?',
          'What happens to the atmosphere over time?',
          'Which observation would distinguish your scenario from another?',
        ],
        criteria: [
          'The conditions are coherent with one another.',
          'It identifies at least two limiting factors.',
          'It proposes falsifiable observations.',
        ],
      },
      {
        id: 'the-biosignature-that-collapses',
        kind: 'hypothesis',
        title: 'The biosignature that collapses',
        prompt:
          'Choose a possible biosignature and write the best case for life. Then write the best abiotic case. Which additional measurement would make you decide?',
        minWords: 150,
        scaffold: [
          'Which biological process produces it?',
          'Which geological or photochemical process could imitate it?',
          'Which resolution or instrument is missing?',
        ],
        criteria: [
          'Both explanations are technically plausible.',
          'The decisive measurement is concrete.',
          'It does not confuse absence of an explanation with presence of life.',
        ],
      },
    ],
    links: [
      { node: 'spectra', why: 'Biosignatures are sought by reading the spectra of distant atmospheres.' },
      { node: 'universe-expansion', why: 'The history of the universe determines when the elements of life appear.' },
      { node: 'natural-selection', why: 'Life, wherever it is, would be subject to evolution.' },
    ],
  },
  {
    id: 'orbit',
    title: 'Falling with style',
    theme: 'astronomy',
    subtheme: 'exploration',
    minutes: 12,
    tier: 'depth',
    thesis: 'Putting something into orbit is not escaping gravity: it is falling with enough lateral speed never to arrive.',
    claim: 'The distance to Mars is not measured in kilometres: it is measured in energy.',
    question: 'What are you trying to escape instead of orbiting?',
    units: [
      {
        id: 'lateral-fall',
        title: 'Lateral fall',
        paragraphs: [
          'Newton explained it with a cannon on a mountain: if you fire hard enough, the bullet falls but the Earth curves away beneath it, and it never touches the ground. That is an orbit: a permanent free fall with tangential speed. Low orbital speed depends on altitude and on the mass of the body; escape speed is √2 times greater. Escaping is not “going higher”: it is having enough energy for the curve never to close.',
          'The real problem of space travel is the delta-v budget: every change in speed costs fuel, and fuel weighs. That is why rockets are almost all tank and why they separate in stages: throwing away the structure you no longer need is more efficient than carrying it. To go to Mars it is not enough to aim: you have to wait for the transfer window, an orbital alignment that occurs every twenty-six months, and calculate a trajectory of minimum energy.',
        ],
        idea: 'Space is not far: it is expensive. The currency is the speed you have to change.',
        aside: 'The Hohmann manoeuvre is the minimum-energy transfer between two circular orbits. It takes longer, but it spends less. Space exploration is a negotiation between time and fuel.',
        source: { label: 'Isaac Newton, Principia (1687); NASA, “Basics of Space Flight”' },
      },
      {
        id: 'the-human-cost',
        title: 'The human cost',
        paragraphs: [
          'A trip to Mars is not a problem of distance, it is a problem of systems. Cosmic and solar radiation with no protective magnetosphere, loss of bone and muscle mass from microgravity, isolation for years, disrupted sleep cycles, and the impossibility of a medical evacuation. Each of those factors has partial solutions and costs that accumulate. The question is not “can we go?”, but “what do we have to accept might happen to the crew?”.',
          'The return is the hardest problem. Sending supplies to Mars is expensive; producing fuel on site (ISRU) requires infrastructure that must be sent ahead. That is why serious plans include prepositioning missions, prior habitats and a return window that cannot be missed. Space exploration is an exercise in logistics and in ethics: who decides the risk and who bears it. The epic of the launch hides the interesting part, which is the architecture of survival.',
        ],
        idea: 'The mission does not end on arrival: it ends when everyone comes back, or when someone decides they do not.',
        aside: 'The delta-v from the Earth’s surface to low orbit is about 9.4 km/s. From low orbit to the surface of Mars, about 4.5 km/s more, not counting the landing.',
        source: { label: 'NASA Human Research Program, “Mars Mission Risks”; SpaceX, “Starship Users Guide” (2020)' },
      },
    ],
    exercises: [
      {
        id: 'delta-v-budget',
        kind: 'practice',
        title: 'The delta-v budget',
        prompt:
          'With approximate data, build a delta-v budget for reaching the Moon and for reaching Mars. Identify the three legs that consume the most fuel and explain why. You do not need precision: you need order of magnitude and explicit assumptions.',
        minWords: 150,
        scaffold: [
          'What does each leg include besides the final speed?',
          'Why do stages improve the budget?',
          'Where is the most energy lost, and why?',
        ],
        criteria: [
          'The budget distinguishes legs.',
          'The assumptions are written down.',
          'The cost of carrying fuel is explained.',
        ],
      },
      {
        id: 'impossible-mission',
        kind: 'writing',
        title: 'The impossible mission',
        prompt:
          'Design a crewed round trip to Mars in ten lines of architecture. Then choose the point of failure you consider most likely and explain how you would mitigate it. Which risk would you not mitigate, and why?',
        minWords: 180,
        scaffold: [
          'How long does it take, and what does the crew need?',
          'What is sent ahead, and what is produced out there?',
          'Who decides whether the mission is aborted?',
        ],
        criteria: [
          'The architecture includes outbound, stay and return.',
          'The point of failure has a concrete mitigation.',
          'It acknowledges a residual risk and who bears it.',
        ],
      },
    ],
    links: [
      { node: 'universe-expansion', why: 'Cosmic distances are a problem of scale; orbital distances, a problem of energy.' },
      { node: 'habitable-zone', why: 'Exploration seeks conditions of habitability at an enormous human cost.' },
      { node: 'fracture', why: 'The systems of a ship fail through fatigue and through the point nobody inspected.' },
    ],
  },
]
