import type { BrainNode } from '../types'

export const science: BrainNode[] = [
  {
    id: 'experiment-design',
    title: 'Designing an experiment',
    theme: 'science',
    subtheme: 'method',
    minutes: 24,
    tier: 'lesson',
    thesis: 'An experiment does not prove your idea: it forces it to compete against its own alternative explanation.',
    claim: 'If your experiment cannot fail, you are not measuring: you are confirming.',
    question: 'What is the boring explanation for your most beautiful result?',
    units: [
      {
        id: 'hypothesis-not-prophecy',
        title: 'Hypothesis, not prophecy',
        paragraphs: [
          'A hypothesis is not a grand prediction: it is a statement that can be false and that specifies which observation would make it false. "Music therapy helps" is not a hypothesis; "patients who listen to music for thirty minutes before surgery report less anxiety on a validated scale than those who listen to an audiobook" is. The difference is not enthusiasm: it is operationalisation.',
          'To operationalise means to turn concepts into measurable variables before looking at the data. "Anxiety" becomes a score; "success" becomes a criterion; "better" becomes a comparison. If you choose the measure after seeing the results, you are not measuring: you are choosing the story you like best. That is why protocols are written in advance, even when nobody asks you for them.',
        ],
        idea: 'A hypothesis that cannot fail is an opinion with technical vocabulary.',
        aside: 'Falsifiability does not require that a theory be discarded by a single observation; it requires that some observation counts against it.',
        source: { label: 'Karl Popper, The Logic of Scientific Discovery (1934); Paul Meehl, "Appraising and Amending Theories" (1990)' },
      },
      {
        id: 'control-removing-explanations',
        title: 'Control: the art of removing explanations',
        paragraphs: [
          'The central question of an experiment is: what else could explain this result? The control group exists to eliminate one of those explanations: the passage of time, the attention received, the expectation. The placebo and blinding exist because human beings improve when someone pays attention to us, and because the researcher can also tilt the scale without meaning to.',
          'Randomisation does something deeper than distributing people: it distributes the variables you did not measure. If you assign at random, unobserved differences should, on average, be evened out between groups. If you let participants choose their group, you are comparing people who were already different. No statistical analysis repairs a biased assignment; it only makes it harder to detect.',
        ],
        idea: 'Controlling is not eliminating variables: it is distributing them so that they do not explain your result.',
        aside: 'A "confounder" is a variable that influences both the exposure and the outcome. Smoking and drinking coffee, for instance, are confounded with many other behaviours.',
        source: { label: 'R. A. Fisher, The Design of Experiments (1935); Miguel Hernan & James Robins, Causal Inference (2020)' },
      },
      {
        id: 'sample-power',
        title: 'The power of the sample',
        paragraphs: [
          'A result can be real and still not detectable. If the effect is small and the sample is small too, the study has no power: it probably will find nothing even if there is something. And if you make many comparisons, some will come out "significant" by chance. The famous threshold p < 0.05 means that, if there is no effect, one in twenty tests will look as if there is. With twenty tests, it is almost certain.',
          'The replication crisis in psychology and biomedicine was not caused by massive fraud, but by practices that seemed reasonable: choosing the variable afterwards, stopping collection when the result appeared, reporting only what worked. The solution is not to have more faith in scientists: it is to demand preregistration, open data, replication and the reporting of null results. Science is not an honest person: it is a system that makes lying to oneself difficult.',
        ],
        idea: 'A result without a prior protocol is an anecdote with a table.',
        aside: 'Effect size matters more than the p value. "Significant" does not mean important: it means that chance is an unlikely explanation, not that the effect is large.',
        source: { label: 'Open Science Collaboration, "Estimating the reproducibility of psychological science" (2015)' },
      },
      {
        id: 'causality-and-limits',
        title: 'Causality and its limits',
        paragraphs: [
          'That two things are correlated says nothing about which causes which, or whether there is a third. To answer causally there are three tools: randomised experiments, quasi-experiments that take advantage of an external rule (a lottery, an age cutoff, a staggered policy) and explicit models of what causes what. Causal graphs (DAGs) serve to write down those assumptions and see which variables must be adjusted for; adjusting for everything is, very often, making the estimate worse.',
          'Every experiment has a limit of external validity: it works in that group, in that context, at that dose. That does not make it useless; it obliges you to specify the scope. A trial with university students does not describe humanity. The right question is not "is this true?", but "for whom, under what conditions and for how long?". Science advances by accumulating conditions, not by accumulating headlines.',
        ],
        idea: 'An experiment answers a narrow question; the broad interpretation is always an act of faith.',
        aside: '"Simpson\'s paradox" shows that an association can reverse when you split by a third variable. Aggregating or disaggregating is not neutral.',
        source: { label: 'Judea Pearl, Causality (2009); Angus Deaton & Nancy Cartwright, "Understanding and misunderstanding randomized controlled trials" (2018)' },
      },
    ],
    exercises: [
      {
        id: 'design-your-experiment',
        kind: 'writing',
        title: 'Design the experiment',
        prompt:
          'Choose a question that genuinely matters to you (your work, your health, your daily life). Design an experiment: operationalised hypothesis, groups, control, measurement and which result would make you abandon the hypothesis. Do not look for a perfect one: look for one that can fail.',
        minWords: 250,
        scaffold: [
          'How do you turn the concept into a measurable variable?',
          'Which rival explanation are you not controlling for?',
          'Which result would force you to change your mind?',
          'To whom could you not generalise the result?',
        ],
        criteria: [
          'The hypothesis specifies a comparison and a measure.',
          'There is a control group or an explicit comparison.',
          'You define a falsification outcome before imagining the expected result.',
          'You acknowledge a limit of external validity.',
        ],
      },
      {
        id: 'rival-explanation',
        kind: 'hypothesis',
        title: 'The rival explanation',
        prompt:
          'Think of a result you believe you know and that suits you to believe. Write three alternative explanations that do not require your favourite hypothesis. For each one, propose an observation that would rule it out.',
        minWords: 200,
        scaffold: [
          'Could it be selection? Chance? Measurement?',
          'What would happen if the effect ran the other way?',
          'Which observation have you not looked for because it does not suit you?',
        ],
        criteria: [
          'The three alternatives are plausible, not caricatures.',
          'Each one has a concrete test of exclusion.',
          'You identify which one you would find hardest to accept.',
        ],
      },
      {
        id: 'preregister',
        kind: 'practice',
        title: 'Preregister a belief',
        prompt:
          'Write a concrete prediction about something that will happen in the next four weeks. Define the threshold of success, the date and the evidence you would count. Keep it dated; when the date arrives, read it again before reinterpreting it.',
        minWords: 100,
        scaffold: [
          'What exactly will you measure, and when?',
          'Which result would count as failure?',
          'What would you do if the result is ambiguous?',
        ],
        criteria: [
          'The prediction has a date and a threshold.',
          'Failure is defined before it happens.',
          'It does not allow later reinterpretation without leaving it on record.',
        ],
      },
    ],
    links: [
      { node: 'risk-chance', why: 'Statistics is the language in which it is decided whether a result is signal or noise.' },
      { node: 'testimony-knowledge', why: 'Reproducibility is a system of delegated trust.' },
      { node: 'neuron', why: 'The method was applied to the brain late and against resistance: the observer was inside the experiment.' },
    ],
  },
  {
    id: 'entropy',
    title: 'Entropy',
    theme: 'science',
    subtheme: 'physics',
    minutes: 14,
    tier: 'depth',
    thesis: 'Entropy is not disorder: it is the count of possible arrangements, and that is why time has a direction.',
    claim: 'Time does not pass for no reason: it passes because there are vastly more ways of being shuffled than of being ordered.',
    question: 'Why do you remember the past and not the future?',
    units: [
      {
        id: 'micro-and-macro',
        title: 'Microstates and macrostates',
        paragraphs: [
          'Think of two dice. There are 36 possible outcomes. The sum 7 appears in six ways; the sum 2, in only one. If you do not see the dice and know only the sum, the macrostate "7" contains many more configurations than the macrostate "2". Entropy is, essentially, counting how many microstates correspond to a macrostate. It is not a measure of aesthetic disorder: it is a measure of multiplicity.',
          'The second law says that an isolated system evolves towards more probable macrostates, that is, towards those with more configurations. It is not a metaphysical prohibition of order: it is a matter of overwhelming probability. A glass of water can spontaneously freeze in a corner of the kitchen, but the number of configurations in which that happens is minuscule compared with those of lukewarm liquid water. The improbable is not impossible; it is improbable.',
        ],
        idea: 'The arrow of time is not a law of motion: it is a law of counting.',
        aside: 'Boltzmann wrote S = k log W. W is not "disorder": it is the number of ways the system can be organised without changing what you observe.',
        source: { label: 'Ludwig Boltzmann, Lectures on Gas Theory (1896); Sean Carroll, From Eternity to Here (2010)' },
      },
      {
        id: 'information-and-cost',
        title: 'Information, demons and cost',
        paragraphs: [
          'Maxwell\'s demon imagined a creature that opens a gate between two gases and lets only fast molecules through to one side, creating a temperature difference without spending energy. The paradox is resolved by noting that the demon needs information and memory. Erasing that memory has a minimum energy cost: Landauer\'s principle. Information is not abstract; it is inscribed in a physical substrate.',
          'That is why entropy appears in computing and in biology. A computer spends energy erasing bits, not only computing. A cell maintains its internal order by exporting disorder to its surroundings: it eats organised matter and returns heat and waste. Being alive does not violate the second law; it uses it on a local scale, in exchange for increasing total entropy. Life is a costly fluctuation in a universe that tends to disperse.',
        ],
        idea: 'Maintaining order always costs: the bill is paid somewhere you cannot see.',
        aside: 'The second law does not say that entropy cannot decrease locally. It says that it cannot decrease in an isolated system. Your fridge does not violate it: it heats the kitchen.',
        source: { label: 'Rolf Landauer, "Irreversibility and Heat Generation in the Computing Process" (1961)' },
      },
    ],
    exercises: [
      {
        id: 'count-the-ways',
        kind: 'writing',
        title: 'Count the ways',
        prompt:
          'Choose a simple system (dice, cards, coins, a shuffled deck). Define two macrostates and count how many microstates each one has. Explain with your numbers why evolution towards one of them is overwhelmingly more probable.',
        minWords: 180,
        scaffold: [
          'What distinguishes one macrostate from the other?',
          'How many configurations does each one have?',
          'What does that mean for irreversibility in practice?',
        ],
        criteria: [
          'The two macrostates are defined precisely.',
          'The count is explicit or reasonably estimated.',
          'You distinguish overwhelming probability from impossibility.',
        ],
      },
      {
        id: 'entropy-in-your-life',
        kind: 'connection',
        title: 'Entropy in your life',
        prompt:
          'Find two everyday situations where you maintain order at the cost of disorder elsewhere (a kitchen, files, a routine, relationships). Describe the flow of energy and the hidden cost.',
        minWords: 150,
        scaffold: [
          'Where does the energy enter and where does the disorder leave?',
          'Who pays the maintenance cost?',
          'What happens if you stop paying it?',
        ],
        criteria: [
          'You identify a system and its surroundings.',
          'You show the cost in energy, time or attention.',
          'You explain the process of degradation if maintenance is interrupted.',
        ],
      },
    ],
    links: [
      { node: 'chaos', why: 'Both explain why the future is hard to predict, for different reasons.' },
      { node: 'algorithmic-complexity', why: 'The cost of erasing information is the same kind of accounting as the cost of processing.' },
    ],
  },
  {
    id: 'natural-selection',
    title: 'Natural selection',
    theme: 'science',
    subtheme: 'biology',
    minutes: 12,
    tier: 'depth',
    thesis: 'Evolution does not seek the best: it eliminates what leaves fewer copies.',
    claim: 'No species is "more evolved". It is only better fitted to an environment that never stops changing.',
    question: 'Which of your traits exists because it was useful, and no longer is?',
    units: [
      {
        id: 'three-conditions',
        title: 'Three conditions and no purpose',
        paragraphs: [
          'For natural selection to occur, three things are needed: variation in a trait, inheritance of that variation, and differences in reproductive success associated with the trait. No intention is needed, nor progress, nor that the outcome be good in any broad sense. What is needed is that, on average, individuals with a certain variant of the trait leave more descendants that survive and reproduce.',
          'Fitness is relative to the environment and to the population, not absolute. Large wings are an advantage in a setting with aerial predators and a disadvantage on an island with strong winds. "Fitter" does not mean "better": it means "leaves more copies in this context". When the context changes, the advantage reverses. That is why there are no superior species, only lineages that still exist.',
        ],
        idea: 'Evolution does not optimise: it filters. And the filter changes when the environment changes.',
        aside: 'Genetic drift also changes frequencies without selection. In small populations, chance can fix neutral or even slightly disadvantageous traits.',
        source: { label: 'Charles Darwin, On the Origin of Species (1859); Richard Lewontin, "The Units of Selection" (1970)' },
      },
      {
        id: 'adaptation-is-not-design',
        title: 'Adaptation is not design',
        paragraphs: [
          'Not every trait is an adaptation. Some are by-products of the organism\'s architecture (spandrels, as Gould and Lewontin called them), others are consequences of history and others may be noise. Confusing "it exists" with "it was selected for that" is the most common error when telling evolutionary stories. The right question is not "what is it for?", but "what evidence shows that it was shaped by selection?".',
          'The evidence comes from comparing lineages, from measuring inheritance, from selection experiments and from the fossil record. Without those tests, any plausible story is just a tale. The eye is an adaptation with overwhelming evidence; the colour of a fingernail probably is not. Evolution is real and powerful, but not everything that exists is a message from selection.',
        ],
        idea: 'The plausibility of an evolutionary story is not evidence that it happened.',
        aside: 'Exaptation is a trait that evolved for one function and was later co-opted for another. Feathers appeared before flight.',
        source: { label: 'Stephen Jay Gould & Richard Lewontin, "The Spandrels of San Marco" (1979)' },
      },
    ],
    exercises: [
      {
        id: 'your-three-conditions',
        kind: 'writing',
        title: 'Three conditions',
        prompt:
          'Choose a trait in a species (it may be human) and show that it fulfils the three conditions of natural selection: variation, inheritance and a difference in reproductive success. Point out what evidence is missing.',
        minWords: 180,
        scaffold: [
          'How does the trait vary, and how much is it inherited?',
          'What does reproductive success measure in that case?',
          'What evidence would show that selection is acting today?',
        ],
        criteria: [
          'You apply the three conditions separately.',
          'You distinguish relative fitness from absolute value.',
          'You acknowledge an empirical uncertainty.',
        ],
      },
      {
        id: 'natural-history',
        kind: 'hypothesis',
        title: 'The natural history you cannot prove',
        prompt:
          'Write an adaptive explanation for a human or animal trait. Then write three tests that could refute it and one non-adaptive alternative explanation.',
        minWords: 180,
        scaffold: [
          'What problem did the trait solve in that environment?',
          'Which comparison between species would help?',
          'How could it be a by-product?',
        ],
        criteria: [
          'The explanation is falsifiable, not a just-so story.',
          'You propose a comparison between lineages.',
          'You formulate a plausible non-adaptive alternative.',
        ],
      },
    ],
    links: [
      { node: 'neuron', why: 'The brain is also a product of selection, with its patches and its shortcuts.' },
      { node: 'habitable-zone', why: 'Life requires conditions; evolution explains how it adapts to them.' },
      { node: 'entropy', why: 'Life maintains local order at the cost of energy: selection makes that possible.' },
    ],
  },
  {
    id: 'neuron',
    title: 'The neuron',
    theme: 'science',
    subtheme: 'neuroscience',
    minutes: 12,
    tier: 'depth',
    thesis: 'A neuron does not transmit an idea: it accumulates signals and decides whether it is worth firing.',
    claim: 'Your brain does not receive the world: it predicts it, and uses the senses to correct itself.',
    question: 'Which part of what you are seeing right now is a prediction?',
    units: [
      {
        id: 'action-potential',
        title: 'The action potential is all or nothing',
        paragraphs: [
          'A neuron at rest maintains a charge difference between the inside and the outside of its membrane. When the sum of excitatory signals crosses a threshold, sodium channels open, positive charge enters and the potential inverts within milliseconds: that is the action potential. Then potassium channels restore it and there is a brief refractory period in which the neuron cannot fire again.',
          'The firing is "all or nothing", but that does not mean the information is binary. What varies is the frequency, the temporal pattern and the synchrony with other neurons. A rate code says "how many times"; a temporal code says "when" and "with whom". Most of what is interesting happens at the synapses, where the strength of the connection changes with use.',
        ],
        idea: 'The neuron is not a cable: it is an integrator with a threshold and a memory.',
        aside: 'The resting potential is around -70 mV; the threshold, around -55 mV. The difference is small: that is why the neuron is sensitive to context.',
        source: { label: 'Eric Kandel, Principles of Neural Science (6th ed., 2021)' },
      },
      {
        id: 'synapse-prediction-plasticity',
        title: 'Synapse, prediction and plasticity',
        paragraphs: [
          'Synaptic connections can be excitatory or inhibitory, and their strength changes with activity: "neurons that fire together, wire together". That Hebbian principle has ambivalent consequences: it allows learning and also consolidates mistakes. Inhibition, so often ignored, is what allows the system to discriminate: without brakes, everything would be activated and nothing would mean anything.',
          'Contemporary neuroscience describes the brain as a predictive machine: it generates expectations, compares them with sensory input and updates only when there is error. That is why we see what we expect to see, and why illusions work. You do not perceive the world: you perceive a model of the world corrected by the senses, with a delay of several milliseconds. The question "which part of what you see is prediction?" is not rhetorical: it is technical.',
        ],
        idea: 'Learning is adjusting a prediction, not storing a photograph.',
        aside: 'The brain consumes around 20% of the body\'s energy and weighs close to 2%. Predicting is expensive: that is why it uses shortcuts.',
        source: { label: 'Karl Friston, "The free-energy principle" (2010); Lisa Feldman Barrett, How Emotions Are Made (2017)' },
      },
    ],
    exercises: [
      {
        id: 'predictive-perception',
        kind: 'practice',
        title: 'Perception as prediction',
        prompt:
          'Choose a simple perceptual illusion (blind spot, ambiguous figures, colour contrast) and experience it. Document what you saw, what you expected to see and which mechanism explains it. Do not look only for the explanation: record your experience before reading it.',
        minWords: 150,
        scaffold: [
          'What did your brain predict before the correction?',
          'Which sensory information was missing?',
          'What changes if you know the explanation?',
        ],
        criteria: [
          'You describe the experience before the theory.',
          'You explain the mechanism precisely.',
          'You distinguish perception, inference and belief.',
        ],
      },
      {
        id: 'threshold',
        kind: 'writing',
        title: 'Your threshold',
        prompt:
          'Describe a decision you postponed until something "accumulated". Reconstruct the signals that added up and the moment you crossed the threshold. What was the trigger and what was the accumulated context?',
        minWords: 150,
        scaffold: [
          'Which signals excited the decision?',
          'Which inhibited it?',
          'What changed when you crossed the threshold?',
        ],
        criteria: [
          'You distinguish punctual signals from accumulated context.',
          'You name at least one inhibitory factor.',
          'You acknowledge a bias in your reconstruction.',
        ],
      },
    ],
    links: [
      { node: 'attention-economy', why: 'Attention is the filter that decides which signals reach the threshold.' },
      { node: 'retrieval-practice', why: 'Synaptic plasticity is the material basis of learning.' },
      { node: 'natural-selection', why: 'The brain is an evolved organ: its shortcuts have a history.' },
    ],
  },
]
