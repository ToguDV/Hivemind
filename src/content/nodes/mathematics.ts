import type { BrainNode } from '../types'

export const mathematics: BrainNode[] = [
  {
    id: 'proof',
    title: 'Proving',
    theme: 'mathematics',
    subtheme: 'proof',
    minutes: 22,
    tier: 'lesson',
    thesis: 'Proving is not convincing: it is making the conclusion unable to be otherwise.',
    claim: 'An example proves nothing; a counterexample proves everything.',
    question: 'What do you believe to be true only because you have never seen the opposite?',
    units: [
      {
        id: 'what-a-proof-is',
        title: 'What a proof is',
        paragraphs: [
          'A proof starts from axioms and definitions, and advances through steps that follow one from another. It is not an accumulation of examples, nor a shared intuition, nor an authority who said so. It is a chain in which every link can be verified by anyone who accepts the starting point. Mathematics is not the science of numbers: it is the science of the necessary consequences of explicit assumptions.',
          'That makes it unusual. In other disciplines, accumulated evidence can make a hypothesis practically certain; in mathematics, a conjecture remains a conjecture until there is a proof, even if it has been verified for the first ten trillion cases. The reason is simple: what has not been proved may fail in the next case. Generality is the object of study, and a particular case does not prove it.',
        ],
        idea: 'A proof turns an observation into a necessity.',
        aside: 'Axioms are not self-evident truths: they are the rules of the game. Changing them produces other mathematics, just as valid and sometimes more useful.',
        source: { label: 'Euclid, Elements; Timothy Gowers, Mathematics: A Very Short Introduction (2002)' },
      },
      {
        id: 'techniques',
        title: 'Five ways to prove',
        paragraphs: [
          'Direct proof builds the conclusion step by step. Contraposition proves “if not Q, then not P” in order to conclude “if P, then Q”. Proof by contradiction assumes the opposite and shows that it leads to a contradiction. Induction proves a base case and shows that if it holds for n, it holds for n+1. Proof by cases divides the problem into exhaustive situations and resolves each one. Choosing the technique is part of the problem, not a formality.',
          'Every technique has a cost. Induction requires a well-formulated hypothesis and a correct step; it is easy to make the mistake of assuming what one wants to prove. Contradiction can produce unintuitive proofs: one knows that something is true without understanding why. Proof by cases can become unmanageable. An experienced mathematician chooses the technique that makes the structure visible, not the one that looks most elegant at first glance.',
        ],
        idea: 'The technique is not a disguise: it is a way of seeing the problem.',
        aside: 'In induction, the base case and the inductive step are equally important. A staircase without a first step leads nowhere.',
        source: { label: 'Daniel Velleman, How to Prove It (3rd ed., 2019)' },
      },
      {
        id: 'counterexamples',
        title: 'Counterexamples and generality',
        paragraphs: [
          'A universal claim collapses with a single contrary case. That is why looking for counterexamples is a form of research, not drawing-room scepticism. Euler\'s conjecture about polyhedra (V − E + F = 2) seemed universal until solids with holes appeared. The counterexample did not destroy mathematics: it revealed that a condition was missing (being simply connected) and it widened the field.',
          'The same logic holds outside mathematics. “All swans are white” held for centuries and fell with a black swan in Australia. The useful question is not “do I have evidence in favour?”, but “what case, if it existed, would force me to change the claim?”. If you cannot describe that case, you do not have a claim: you have a disposition. And dispositions are neither proved nor refuted: they are examined.',
        ],
        idea: 'Looking for the counterexample is the most honest way to hold an idea.',
        aside: 'The Collatz conjecture remains open after being verified for enormous numbers. Consensus considers it probable, not proved.',
        source: { label: 'Imre Lakatos, Proofs and Refutations (1976); Karl Popper, The Logic of Scientific Discovery (1934)' },
      },
      {
        id: 'proofs-that-deceive',
        title: 'Proofs that deceive',
        paragraphs: [
          'Errors in proofs are usually of three kinds: an uncovered case, a vague definition, or a step that looks obvious but is not. Diagrams are especially dangerous: they show one situation and the reasoning assumes that all cases resemble it. That is why classical geometric proofs are rewritten with algebra: what the drawing hides, the equation exposes.',
          'There are also computer-assisted proofs, such as the one for the four colour theorem. They verify millions of cases, but they do not offer an explanation that a human being can encompass. That raises a philosophical question: is it enough for a claim to be verified for it to count as proved? The mathematical community accepted the proof, although many consider it unsatisfactory. Demonstration is not only certainty: it is understanding, and sometimes certainty arrives without understanding.',
        ],
        idea: 'A proof you cannot explain gives you certainty without understanding.',
        aside: 'In 1998, Thomas Hales proved the Kepler conjecture with an enormous computation. The formal verification of the result took more than a decade.',
        source: { label: 'Appel & Haken, “Every planar map is four colorable” (1977); Thomas Hales, “A proof of the Kepler conjecture” (2005)' },
      },
    ],
    exercises: [
      {
        id: 'square-root-of-two',
        kind: 'writing',
        title: 'The square root of two',
        prompt:
          'Prove that √2 is irrational by contradiction. Then write, step by step, what each line assumes and why it is valid. The goal is not to reach the conclusion: it is to understand why the chain cannot be broken.',
        minWords: 200,
        scaffold: [
          'What does the negation of the thesis assume?',
          'Which property of the integers do you use in the key step?',
          'Where exactly does the contradiction appear?',
        ],
        criteria: [
          'The initial assumption is the correct negation.',
          'Every step has a justification.',
          'The contradiction is identified without gaps.',
        ],
      },
      {
        id: 'find-the-counterexample',
        kind: 'writing',
        title: 'Find the counterexample',
        prompt:
          'Choose three claims that you believe to be true about the world or about numbers. For each one, write the case that would refute it. If you cannot find any, try to explain why none can exist.',
        minWords: 180,
        scaffold: [
          'Is the claim universal or statistical?',
          'What hidden condition are you assuming?',
          'What limiting case have you not considered?',
        ],
        criteria: [
          'Each claim has a possible counterexample described.',
          'Refutation is distinguished from exception.',
          'At least one claim is recognised as statistical in disguise as universal.',
        ],
      },
      {
        id: 'your-conjecture',
        kind: 'hypothesis',
        title: 'Your conjecture',
        prompt:
          'Find a pattern in something you observe (numbers, shapes, behaviour). Formulate a conjecture, test it on small cases and write what it would take to prove or refute it.',
        minWords: 150,
        scaffold: [
          'What pattern have you seen, and in how many cases?',
          'Which small case breaks the pattern?',
          'What additional condition would make the conjecture true?',
        ],
        criteria: [
          'The conjecture is general, not a list of cases.',
          'At least four cases are tested.',
          'A route to proof or refutation is proposed.',
        ],
      },
    ],
    links: [
      { node: 'argumentation', why: 'A valid argument and a proof share the same demand for necessity.' },
      { node: 'symmetry', why: 'Proofs of symmetry are the cleanest example of structural reasoning.' },
      { node: 'chaos', why: 'There are deterministic systems whose trajectories cannot be predicted: another kind of limit.' },
    ],
  },
  {
    id: 'symmetry',
    title: 'Symmetry',
    theme: 'mathematics',
    subtheme: 'geometry',
    minutes: 12,
    tier: 'depth',
    thesis: 'A symmetry is not a pretty figure: it is a transformation that leaves something intact.',
    claim: 'Symmetry is not seen: it is measured by what does not change when everything else changes.',
    question: 'What is preserved in you when everything else changes?',
    units: [
      {
        id: 'transformations-and-groups',
        title: 'Transformations and groups',
        paragraphs: [
          'A square has eight symmetries: four rotations (including the zero-degree one) and four reflections. An equilateral triangle has six. A circle has infinitely many. What defines a symmetry is not the drawing but the transformation that leaves the figure identical to itself. The set of those transformations is called a group, and it has a structure: you can compose two symmetries and obtain another, there is an identity, and each one has an inverse.',
          'Group theory was born from solving equations, not from looking at figures. Galois showed that the solvability of a polynomial equation depends on the structure of its group of symmetries. That idea — studying an object through the transformations that preserve it — turned out to be one of the most powerful in mathematics. Symmetry ceased to be an aesthetic property and became a tool of classification.',
        ],
        idea: 'To study an object is to study which transformations leave it being the same.',
        aside: 'Group notation (D₄, Zₙ, Sₙ) classifies structures, not drawings. Two very different figures can have the same symmetry group.',
        source: { label: 'Ian Stewart, Galois Theory (4th ed., 2015); Hermann Weyl, Symmetry (1952)' },
      },
      {
        id: 'symmetry-and-conservation-laws',
        title: 'Symmetry and conservation laws',
        paragraphs: [
          'In physics, a symmetry of the system produces a conserved quantity: Noether\'s theorem says so with precision. If the laws do not change when the system is displaced in space, momentum is conserved; if they do not change when it is rotated, angular momentum is conserved; if they do not change with time, energy is conserved. It is not an analogy: it is a theorem. Conservation laws are not added rules, they are consequences of invariances.',
          'That changes the way of thinking about physics. Instead of asking “what is conserved?”, one asks “what symmetry does the system have?”. The standard model of particles is organised with symmetry groups (SU(3)×SU(2)×U(1)), and the particles are representations of those groups. Symmetry can also be broken: when a system chooses one state among several equivalent ones, the underlying symmetry ceases to be visible. That phenomenon explains everything from magnetism to the mass of particles.',
        ],
        idea: 'Every invariant is a symmetry that the world respects.',
        aside: '“Spontaneous symmetry breaking”: the law is symmetric, but the state of the system is not. A round table with a plate in front of each diner is symmetric; when someone takes a plate first, it stops being so.',
        source: { label: 'Emmy Noether, “Invariante Variationsprobleme” (1918); Steven Weinberg, The Quantum Theory of Fields (1995)' },
      },
    ],
    exercises: [
      {
        id: 'classify-symmetries',
        kind: 'practice',
        title: 'Classify symmetries',
        prompt:
          'Choose five objects (a chair, a flower, a window, a logo, a mosaic). For each one, write all the transformations that leave it unchanged. Identify the group and compare it with another object on your list.',
        minWords: 150,
        scaffold: [
          'How many rotations and reflections does it have?',
          'Are there symmetries that the real object does not respect because of details?',
          'Which group do two different objects share?',
        ],
        criteria: [
          'All the transformations are listed, including the identity.',
          'Exact symmetries are distinguished from approximate ones.',
          'At least two objects are compared.',
        ],
      },
      {
        id: 'invariance',
        kind: 'writing',
        title: 'What is conserved',
        prompt:
          'Think of a system that changes over time (your work, a city, a relationship). Identify a transformation that leaves it “the same” in some sense and a quantity that is conserved under that change. Explain the limit of the analogy.',
        minWords: 150,
        scaffold: [
          'What changes and what remains?',
          'Which transformation defines the permanence?',
          'Where does the analogy with physics break down?',
        ],
        criteria: [
          'The transformation is defined.',
          'The conserved quantity is observable.',
          'The limit of the analogy is acknowledged.',
        ],
      },
    ],
    links: [
      { node: 'proof', why: 'Symmetry is one of the structures that make general proofs possible.' },
      { node: 'rhythm-expectation', why: 'Music plays with repetitions and ruptures: symmetry in time.' },
      { node: 'sculpture-mass-void', why: 'Classical sculpture seeks symmetries and breaks them in order to produce tension.' },
    ],
  },
  {
    id: 'risk-chance',
    title: 'Risk and Chance',
    theme: 'mathematics',
    subtheme: 'probability',
    minutes: 12,
    tier: 'depth',
    thesis: 'Risk is not chance: it is what you do not know about yourself when chance arrives.',
    claim: 'A 1% probability is not “almost never”: it is once in a hundred lives.',
    question: 'What risk are you taking without having named it?',
    units: [
      {
        id: 'probability-as-model',
        title: 'Probability as a model',
        paragraphs: [
          'There are two ways of understanding probability. The frequentist defines it as the limit of a relative frequency over repetitions; the Bayesian, as a degree of rational belief that is updated with evidence. Both are useful and they answer different questions. “What is the probability of getting heads?” is a frequentist question; “what is the probability that this coin is biased?” is Bayesian, because the coin is not repeated: it is inferred.',
          'The most common error is to confuse the probability of a datum with the probability of a hypothesis. A test that detects 99% of a disease does not mean that, if it comes back positive, you have a 99% probability of having it. It depends on the prevalence. If the disease affects 1 in every 10,000 people, a test with 1% false positives produces more false positives than true positives in a large population. It is Bayes\' theorem, and it is counterintuitive even for doctors.',
        ],
        idea: 'The probability of an outcome is not the probability of its cause.',
        aside: 'In a group of 10,000 people with a prevalence of 0.01% and a test with 99% sensitivity and 1% false positives: 1 true positive and some 100 false positives. The positive implies ~1% real probability.',
        source: { label: 'Gerd Gigerenzer, Calculated Risks (2002); Daniel Kahneman & Amos Tversky, “Base rates” (1973)' },
      },
      {
        id: 'risk-ruin-and-asymmetry',
        title: 'Risk, ruin and asymmetry',
        paragraphs: [
          'Expected value is a tool, not an answer. A bet with positive expected value can be bad if the variance is high and an adverse streak takes you out of the game. That is the risk of ruin: when the loss is absorbing, mathematical expectation ceases to matter. Professional gamblers risk small fractions of their capital not out of cowardice, but because they need to keep playing tomorrow.',
          'Asymmetry matters too. Winning 10 with a probability of 50% and losing 10 with the same probability is symmetric; winning 10 with 90% and losing 100 with 10% is not, even if the expectation is negative or positive. Loss aversion makes us value a loss and a gain of the same size differently. Recognising it does not eliminate the bias, but it allows decisions to be designed that do not depend on your mood: predefined limits, diversification, insurance.',
        ],
        idea: 'Mathematical expectation does not save you from ruin: the sequence matters.',
        aside: 'The Kelly criterion maximises long-term growth, not the expected value of a single bet. It is a lesson about the size of the position, not about the direction.',
        source: { label: 'Nassim Taleb, Fooled by Randomness (2001); Ole Peters, “The ergodicity problem in economics” (2019)' },
      },
    ],
    exercises: [
      {
        id: 'base-rates',
        kind: 'practice',
        title: 'The test and the prevalence',
        prompt:
          'With a prevalence of 1%, a sensitivity of 95% and a specificity of 90%, calculate the probability of having the condition given a positive result. Make a table of 10,000 people. Explain the result to someone without statistical training.',
        minWords: 180,
        scaffold: [
          'How many sick and healthy people are there in the population?',
          'How many true and false positives are there?',
          'Why is the answer not 95%?',
        ],
        criteria: [
          'The contingency table is complete.',
          'The calculation is correct or the error is identified.',
          'The explanation uses natural frequencies, not only formulas.',
        ],
      },
      {
        id: 'your-point-of-ruin',
        kind: 'writing',
        title: 'Your point of ruin',
        prompt:
          'Analyse a decision with asymmetric risk in your life (an investment, a change of job, a bet, a project). Define what your worst absorbing scenario would be and what limit would protect you. What would you be willing to lose in order to have the chance?',
        minWords: 180,
        scaffold: [
          'What loss would leave you out of the game?',
          'Is the probability independent, or do the events chain together?',
          'What prior rule protects you from deciding in the heat of the moment?',
        ],
        criteria: [
          'It distinguishes the risk of ruin from the risk of loss.',
          'It defines a quantified limit.',
          'It recognises a bias of your own in the estimate.',
        ],
      },
    ],
    links: [
      { node: 'proof', why: 'Probability rests on logic, but it does not produce certainties.' },
      { node: 'chaos', why: 'Uncertainty can come from chance or from sensitivity to initial conditions.' },
      { node: 'experiment-design', why: 'Statistics decides when a result is signal and when it is noise.' },
    ],
  },
  {
    id: 'chaos',
    title: 'Deterministic Chaos',
    theme: 'mathematics',
    subtheme: 'chaos',
    minutes: 12,
    tier: 'depth',
    thesis: 'Chaos is not disorder: it is determinism with a sensitivity that makes prediction useless.',
    claim: 'A difference of one millimetre today can be a hurricane within two weeks: not by magic, by amplification.',
    question: 'What small change in your routine are you underestimating?',
    units: [
      {
        id: 'sensitivity-to-initial-conditions',
        title: 'Sensitivity to initial conditions',
        paragraphs: [
          'A deterministic system is not necessarily predictable. The climate system, a population of insects or the double pendulum can have exact equations and, even so, trajectories that diverge in the face of minimal differences in the initial state. The Lyapunov exponent measures the speed of that divergence: positive means chaos. In the solar system, unpredictability appears on scales of millions of years; in the climate, in weeks.',
          'Edward Lorenz discovered the phenomenon by accident, when he restarted a simulation with data rounded to three decimal places instead of six. The trajectory changed completely. From there came the metaphor of the butterfly\'s wing, which is often misinterpreted: it does not say that a butterfly causes a hurricane, it says that we cannot know. Sensitivity cuts the link between determinism and predictability.',
        ],
        idea: 'Deterministic and predictable are not synonyms.',
        aside: 'The predictability horizon is the time in which the error doubles so many times that the prediction ceases to be informative. In the climate, some ten to fifteen days.',
        source: { label: 'Edward Lorenz, “Deterministic Nonperiodic Flow” (1963); James Gleick, Chaos (1987)' },
      },
      {
        id: 'attractors-and-the-shape-of-disorder',
        title: 'Attractors and the shape of disorder',
        paragraphs: [
          'Although the trajectories do not repeat, they can remain confined in a region with a recognisable shape: a strange attractor. The Lorenz attractor draws the silhouette of two wings around two unstable points; the system jumps from one to the other without a predictable pattern. The shape is stable, the path is not. That explains why a chaotic system can have a recognisable “personality” without being repeatable.',
          'Strange attractors usually have a fractal structure: as one comes closer, details appear that repeat at different scales. The climate, markets and population dynamics exhibit patterns of this kind, although they are never as clean as in a model. The practical lesson is not “everything is chaos”, but to ask about the horizon: how far forward does it make sense to predict, and which decision is robust against any possible trajectory?',
        ],
        idea: 'When you cannot predict the trajectory, design for the region, not for the point.',
        aside: 'Fractal dimension measures how detail grows as resolution increases. A strange attractor has a non-integer dimension; it is not merely an aesthetic curiosity.',
        source: { label: 'Benoit Mandelbrot, The Fractal Geometry of Nature (1982); Strogatz, Nonlinear Dynamics and Chaos (3rd ed., 2024)' },
      },
    ],
    exercises: [
      {
        id: 'perturb-and-measure',
        kind: 'practice',
        title: 'Perturb and measure',
        prompt:
          'Simulate a simple chaotic system (x → 2x mod 1, the double pendulum, a spreadsheet with a recurrence). Introduce a perturbation of 0.1% and measure how long it takes to diverge. Record the data and explain the result.',
        minWords: 150,
        scaffold: [
          'What measures the divergence, and in what units?',
          'How does the divergence time change when the perturbation varies?',
          'What would this mean for a practical prediction?',
        ],
        criteria: [
          'The perturbation is explicit and small.',
          'The divergence is measured over at least five steps.',
          'The result is related to the predictability horizon.',
        ],
      },
      {
        id: 'your-predictability-horizon',
        kind: 'writing',
        title: 'Your predictability horizon',
        prompt:
          'Choose a system that matters to you (a relationship, a business, your health, a city). Estimate its predictability horizon and propose a decision that is robust no matter which trajectory it takes. Distinguish what you can control from what you can only observe.',
        minWords: 180,
        scaffold: [
          'What measurement error is amplified over time?',
          'Which decisions work under several scenarios?',
          'What signal would warn you that the trajectory has changed?',
        ],
        criteria: [
          'The horizon is justified with a mechanism of amplification.',
          'The decision is robust, not optimal for a single scenario.',
          'Control is distinguished from observation.',
        ],
      },
    ],
    links: [
      { node: 'entropy', why: 'Both explain irreversibility and the direction of time from different angles.' },
      { node: 'risk-chance', why: 'Chaos is not chance: it is a source of uncertainty that is not reduced by measuring more.' },
      { node: 'algorithmic-complexity', why: 'Prediction also has a computational cost, not only a physical one.' },
    ],
  },
]
