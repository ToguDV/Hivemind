import type { BrainNode } from '../types'

export const history: BrainNode[] = [
  {
    id: 'industrial-revolution',
    title: 'The Industrial Revolution',
    theme: 'history',
    subtheme: 'revolutions',
    minutes: 20,
    tier: 'lesson',
    thesis: 'The machine did not change work: it changed who could organize it.',
    claim: 'The Industrial Revolution was not an invention: it was a change in who decides the rhythm of the day.',
    question: 'What part of your day is organized by a machine that is not yours?',
    units: [
      {
        id: 'task-time',
        title: 'Before the factory: time as task',
        paragraphs: [
          'For centuries, agricultural and artisanal work was organized by tasks and by daylight: milking, sowing, finishing a piece, getting back before dark. The clock existed, but it did not govern the working day. That regime had brutalities of its own — famines, dependence on weather, serfdom — but it did not radically separate the time of living from the time of producing.',
          'The factory introduced something else: a single place, an abstract schedule and continuous supervision. It was not only a technical innovation; it was a social technology. Early factory reports are full of conflicts over minutes, bells and fines. Discipline did not emerge from machines: it emerged from the need to synchronize many people with expensive capital that could not be allowed to sit idle.',
        ],
        idea: 'The factory clock does not measure time: it measures the ownership of your attention.',
        aside: 'E. P. Thompson showed that “clock time” had to be imposed against resistance, not that it was a natural consequence of progress.',
        source: { label: 'E. P. Thompson, “Time, Work-Discipline, and Industrial Capitalism” (1967)' },
      },
      {
        id: 'coal-iron-energy',
        title: 'Coal, iron and the energy trap',
        paragraphs: [
          'The classic question is why industrialization began in England and not in China or the Netherlands, which had comparable markets and science. One influential answer is high wages and cheap energy: in England labor was expensive and coal lay close and accessible. Replacing hands with machines made economic sense before it made romantic sense.',
          'Coal matters for a physical reason: for the first time humanity gained access to a flow of energy that came neither from the sun of the current year nor from muscle. That allowed a growth no longer dependent on land alone. The accounting of that leap has two columns: one of unprecedented productivity and one of emissions that would take two centuries to reach the atmosphere.',
        ],
        idea: 'Industrialization was, before it was an ideology, an equation of energy and wages.',
        aside: 'Robert Allen calls this the “high-wage revolution”: the technique was adopted because labor was expensive, not because it was inevitable.',
        source: { label: 'Robert C. Allen, The British Industrial Revolution in Global Perspective (2009)' },
      },
      {
        id: 'factory-as-social-technology',
        title: 'The factory as social technology',
        paragraphs: [
          'The division of labor turned an artisan who made a complete object into an operator who made a part. Adam Smith celebrated it for its productivity; Marx criticized it for its alienation. Both described the same fact: knowledge of the process moved from the worker to the organization. When knowledge leaves, the worker becomes replaceable, and that changes the bargaining power.',
          'The Luddites are the best example of how this history is misread. They were not enemies of technology in the abstract: they were skilled workers defending a model of craft and a wage that machines and the factory were destroying. Their movement did not fail because it was irrational: it failed because capital and the state were stronger. The lesson is not “opposing progress is futile” but that technological adoption always redistributes power, and that redistribution is a political decision.',
        ],
        idea: 'Every technology of production is also a technology of power.',
        aside: 'The word “Luddite” is used today as an insult, but the movement had a concrete demand: collective bargaining and minimum wages.',
        source: { label: 'Eric Hobsbawm, “The Machine Breakers” (1952); David Noble, Forces of Production (1984)' },
      },
      {
        id: 'two-centuries-later',
        title: 'Two centuries later',
        paragraphs: [
          'For millennia income per person grew at an almost imperceptible rate. After 1800 it takes off. That is the great discontinuity we call modernity: more people living longer, with more things, and with a footprint that until then had been limited by the energy available. Inequality also changed shape: it widened within industrial countries and then, in some phases, narrowed through wars, unions and redistributive policies.',
          'To think the Industrial Revolution as an achievement without costs or as a catastrophe without benefits are two ways of not thinking it. What happened was a change of regime: what one works at, who decides, how long it lasts, who is left outside. That grammar repeats every time a technology changes the unit of production. The useful question is not whether the change is good, but who captures the surplus and who absorbs the cost of transition.',
        ],
        idea: 'Progress does not distribute itself: someone decides how it is shared out, even without sitting down to decide it.',
        aside: 'The curve of income per capita was not a ramp: it was an elbow. Economists still argue about which variables produced it and in what order.',
        source: { label: 'Angus Deaton, The Great Escape (2013); Thomas Piketty, Capital in the Twenty-First Century (2013)' },
      },
    ],
    exercises: [
      {
        id: 'your-working-day',
        kind: 'writing',
        title: 'Your day under the bell',
        prompt:
          'Map one of your working or study days. Mark each block by who imposes it: your body, a schedule set by others, a tool, a meeting, an algorithm. Then identify the moment when your day stopped being yours.',
        minWords: 180,
        scaffold: [
          'Which blocks exist because something must be available at a certain hour?',
          'Which tools dictate the rhythm (notifications, shifts, deadlines)?',
          'Who captures the benefit of that synchronization?',
        ],
        criteria: [
          'Distinguishes physical, institutional and technical constraints.',
          'Names at least one actor who benefits from the current rhythm.',
          'Identifies one possible change and its cost.',
        ],
      },
      {
        id: 'luddites-with-care',
        kind: 'comparison',
        title: 'The Luddites, with care',
        prompt:
          'Reconstruct the argument of the Luddites as if you were their lawyer. Then compare that argument with the anxiety about automation today: what repeats and what is different?',
        minWords: 200,
        scaffold: [
          'What exactly were they defending and what were they asking for?',
          'Who gained from the change and who paid for it?',
          'What did they have in their favor, and against them, that does not exist today?',
        ],
        criteria: [
          'Does not reduce the movement to “fear of machines”.',
          'Compares material conditions, not only emotions.',
          'Points to one structural difference with the present.',
        ],
      },
      {
        id: 'design-a-transition',
        kind: 'practice',
        title: 'Design a transition',
        prompt:
          'Choose a current technology that is displacing work (automation, generative AI, platforms). Design a transition mechanism: who pays, for how long, with what exit condition. Do not propose “training” without saying who funds it or what happens if it does not work.',
        minWords: 200,
        scaffold: [
          'Who captures the productivity gain?',
          'What cost is being transferred to the worker today?',
          'What mechanism would make it explicit and negotiable?',
        ],
        criteria: [
          'Identifies a concrete source of funding.',
          'Defines a criterion for success and a criterion for abandoning.',
          'Acknowledges at least one unwanted side effect.',
        ],
      },
    ],
    links: [
      { node: 'printing-press', why: 'The printing press was the first technology to industrialize the circulation of ideas.' },
      { node: 'networks', why: 'The factory is a network with one node that concentrates the information of the process.' },
      { node: 'attention-economy', why: 'The same logic of capturing surplus applies today to attention.' },
    ],
  },
  {
    id: 'printing-press',
    title: 'The printing press and error',
    theme: 'history',
    subtheme: 'history-of-ideas',
    minutes: 12,
    tier: 'depth',
    thesis: 'The printing press did not multiply books: it multiplied errors at a new speed, and with them the need to correct them.',
    claim: 'The printing press did something harder than publishing: it made it possible to compare two versions of the same truth.',
    question: 'What changed in the world when an idea could have errata?',
    units: [
      {
        id: 'copying-was-interpreting',
        title: 'Before: copying was interpreting',
        paragraphs: [
          'In a scriptorium, every copy was an interpretation: the copyist could skip a line, correct what seemed to him an error or replace one word with another. Classical texts reached modernity with layers of those interventions. No two copies were identical, and that was not only a technical problem: it was a form of authority. The text lived in the community that copied and annotated it.',
          'The movable-type press inverted the economics: the cost of the first copy was enormous and that of the following ones, tiny. That made it profitable to produce many identical copies, and that identity created something new: the possibility of comparison. If two books say different things, one of the two is wrong, and the error can be traced. The erratum became a literary genre.',
        ],
        idea: 'Reproducibility is not a technical detail: it is the condition for detectable error to exist.',
        aside: 'The first printers published lists of errata at the end of the book. Correcting became a public practice, almost an editorial courtesy.',
        source: { label: 'Elizabeth Eisenstein, The Printing Press as an Agent of Change (1979)' },
      },
      {
        id: 'republic-of-letters',
        title: 'The republic of letters',
        paragraphs: [
          'With identical and cheap books came two institutions that sustain modern science: systematic correspondence and the journal. Letters allowed results to be compared between people who never met; journals, to date and archive the priority of a finding. It was no accident that the first scientific journals appeared in 1665, two centuries after Gutenberg: the press had created the substrate, but institutions took time to learn how to use it.',
          'The lesson repeats at every leap of information infrastructure. The press did not produce the Enlightenment automatically: it produced a surplus of texts that demanded new practices of verification, indexing and criticism. The internet did something similar. The problem was never the scarcity of information, but the scarcity of procedures for telling the corrected version from the one that still drags the erratum along.',
        ],
        idea: 'Technologies of publication do not improve knowledge: they create the problem that must then be solved.',
        source: { label: 'Philosophical Transactions of the Royal Society (1665); Adrian Johns, The Nature of the Book (1998)' },
      },
    ],
    exercises: [
      {
        id: 'erratum-of-an-idea',
        kind: 'writing',
        title: 'The erratum of an idea',
        prompt:
          'Choose an idea you learned from a book, a video or an article. Look for a version that contradicts it or that qualifies it. Write the “erratum”: what you would correct and with what evidence.',
        minWords: 180,
        scaffold: [
          'What was the version you had, and where did it come from?',
          'Which source contradicts it and why should that matter to you?',
          'Does it change your conduct or only your vocabulary?',
        ],
        criteria: [
          'Cites the origin of your original version.',
          'The correction is specific, not a “it depends”.',
          'States which practice would change if the correction is right.',
        ],
      },
      {
        id: 'chain-of-copying',
        kind: 'connection',
        title: 'The chain of copying',
        prompt:
          'Trace how a fact you repeat often reached you. Identify author, medium, intermediaries and the version circulating today. At which link is the original uncertainty lost?',
        minWords: 150,
        scaffold: [
          'Who measured or observed it for the first time?',
          'What was added or removed at each repetition?',
          'Is the popular version safer or more interesting than the original?',
        ],
        criteria: [
          'Identifies at least three distinct links.',
          'Points to one concrete loss of nuance.',
          'Distinguishes datum, interpretation and headline.',
        ],
      },
    ],
    links: [
      { node: 'testimony-knowledge', why: 'The press industrialized testimony and with it the need to evaluate it.' },
      { node: 'industrial-revolution', why: 'Comparing the diffusion of ideas with the diffusion of goods reveals the same logic of scale.' },
    ],
  },
  {
    id: 'roman-system',
    title: 'Rome as a system',
    theme: 'history',
    subtheme: 'empires',
    minutes: 12,
    tier: 'depth',
    thesis: 'Rome was not a sculpture: it was a machine for administering difference, and it worked as long as it could pay its costs.',
    claim: 'An empire is not sustained by force: it is sustained because it manages to make force the last resort.',
    question: 'What are you holding up with more force than is needed?',
    units: [
      {
        id: 'citizenship-as-staircase',
        title: 'Citizenship as a staircase',
        paragraphs: [
          'Rome did not govern provinces with officials in every village. It governed through local elites who obtained something in exchange: protection, law, access to markets and, above all, a staircase toward citizenship. The Italian allies contributed troops and received partial rights; provincial cities kept their institutions and paid taxes. It was a system of incentives, not only of legions.',
          'The staircase had a political cost: when the staircase stopped rising, there was war. The Social War (91-88 BC) is the example: the allies rebelled not against Rome but for the citizenship that Rome would not finally grant. Two centuries later, the Edict of Caracalla (AD 212) universalized citizenship, largely for fiscal reasons. An institution born as a privilege ended up being an administrative category.',
        ],
        idea: 'Durable empires turn obedience into self-interest.',
        aside: 'The word “province” designated a task assigned to a magistrate, not a territory. Administrative language always reveals the logic of power.',
        source: { label: 'Mary Beard, SPQR (2015); Adrian Goldsworthy, Pax Romana (2016)' },
      },
      {
        id: 'logistics-roads-law',
        title: 'Logistics, roads and law',
        paragraphs: [
          'The Roman Empire was, before anything else, a logistics enterprise: roads, ports, granaries and a currency that circulated over great distances. Sustaining an army on the frontier meant moving grain from Egypt to the Rhine, and that only works if there are institutions that reduce friction: contracts, standard weights, predictable law. The famous “Roman peace” was also an infrastructure of predictability for trade.',
          'When that infrastructure became expensive, the system transformed. The crisis of the third century brought inflation, fiscal pressure and political fragmentation; Diocletian tried to freeze prices and reorganize the administration; Constantine moved the center of gravity eastward. The “fall” of the West in 476 was less a collapse than a transfer of sovereignty toward local structures. Large systems do not break all at once: they become expensive and then they decentralize.',
        ],
        idea: 'Scale is paid for in friction: when friction exceeds the surplus, the system divides.',
        aside: 'The inflation of the third century was not only monetary: it was the symptom of an empire that could no longer finance its own defense with the fiscal structure it had.',
        source: { label: 'Peter Heather, The Fall of the Roman Empire (2005); Kyle Harper, The Fate of Rome (2017)' },
      },
    ],
    exercises: [
      {
        id: 'design-an-empire',
        kind: 'writing',
        title: 'Design an empire',
        prompt:
          'Choose a current organization that operates at large scale (a company, a platform, a university, a state). Describe what it offers, what it demands and what mechanism it uses so that its parts want to keep belonging.',
        minWords: 180,
        scaffold: [
          'What does a part that joins receive?',
          'What can it do if it wants to leave?',
          'What cost grows faster than the benefit?',
        ],
        criteria: [
          'Identifies the mechanism of loyalty, not only that of coercion.',
          'Names one concrete cost of scale.',
          'Predicts which part would separate first and why.',
        ],
      },
      {
        id: 'two-frontiers',
        kind: 'comparison',
        title: 'Two frontiers',
        prompt:
          'Compare two frontier strategies from any period: wall, integration, vassalage, trade zone. What does each defend, what does it exchange, and what kind of conflict does it produce?',
        minWords: 150,
        scaffold: [
          'What is meant to be stopped and what is meant to be let through?',
          'Who lives on the frontier and what do they gain?',
          'What problem is solved today and what problem is inherited?',
        ],
        criteria: [
          'Distinguishes defense, exchange and control.',
          'Points to one second-round effect.',
          'Idealizes neither of the two strategies.',
        ],
      },
    ],
    links: [
      { node: 'networks', why: 'An empire is a topology: the way centers reach the periphery.' },
      { node: 'stratum', why: 'Archaeology corrects the history written by the victors.' },
      { node: 'argumentation', why: 'The justification of power is an argument; to analyze it is to take it apart.' },
    ],
  },
  {
    id: 'stratum',
    title: 'Reading a stratum',
    theme: 'history',
    subtheme: 'archaeology',
    minutes: 12,
    tier: 'depth',
    thesis: 'A site is not a treasure: it is a sequence of decisions and accidents, ordered in time.',
    claim: 'What a society throws away says more about it than what it devotes to its monuments.',
    question: 'What would the rubbish in your kitchen say about you?',
    units: [
      {
        id: 'stratigraphy',
        title: 'Stratigraphy is not a staircase',
        paragraphs: [
          'The basic principle is simple: in an undisturbed sequence, the deepest is the oldest. But “undisturbed” is the exception. Animals, roots, building works and looting mix layers. That is why modern archaeology does not excavate by arbitrary levels of depth but by stratigraphic units: it recognizes surfaces, fills, cuts and collapses, and records the relation among them. The question is not “how deep is it?” but “what came before what?”',
          'Context is what gives the object its meaning. A whole vessel at the center of a room may be a ritual of abandonment; the same vessel in a rubbish pit, a discard; broken beside a wall, a collapse. Without context, an object is only a museum curiosity. With context, it is an argument about how someone lived. To excavate without recording is to destroy the argument in order to keep the curiosity.',
        ],
        idea: 'In archaeology, the object without context is worth less than the context without the object.',
        aside: 'The “law of association”: objects that appear together in the same closed deposit were probably used together. Almost everything else is interpretation.',
        source: { label: 'Edward Harris, Principles of Archaeological Stratigraphy (1979)' },
      },
      {
        id: 'midden-as-source',
        title: 'The rubbish pit as a source',
        paragraphs: [
          'Most of what we know about ancient daily life comes from rubbish pits: seeds, bones, fragments of pottery, lost coins. Monuments say what an elite wanted to say; waste says what people did. That asymmetry has a bias of its own: what survives is what resisted time. Wood, textile and basketry almost always disappear; metal and stone survive. The picture we reconstruct leans toward the durable.',
          'Michael Schiffer called “formation processes” everything that happens between the use of an object and its discovery: discard, reuse, looting, erosion. A site is the result of those processes, not a photograph of the past. Good interpretation does not consist in eliminating bias — that is impossible — but in naming it and asking what part of the story we tell might be an effect of preservation.',
        ],
        idea: 'You do not reconstruct the past: you reconstruct what the past left of itself.',
        aside: '“Middens” (rubbish heaps) are first-rate sites. Modern archaeology prefers everyday rubbish to spectacular tombs.',
        source: { label: 'Michael B. Schiffer, Formation Processes of the Archaeological Record (1987)' },
      },
    ],
    exercises: [
      {
        id: 'excavate-your-home',
        kind: 'practice',
        title: 'Excavate your home',
        prompt:
          'Choose a drawer, a backpack or one day of rubbish. Inventory the objects, group them by type and “date” each group. Write what someone who does not know you would infer and where they would be wrong.',
        minWords: 180,
        scaffold: [
          'Which objects appear together and why?',
          'What of this would survive in two thousand years?',
          'What false story could be built from what survives?',
        ],
        criteria: [
          'Produces a typology (groups by function or material).',
          'Identifies at least one object that would lead to a wrong conclusion.',
          'Distinguishes what was used from what was discarded.',
        ],
      },
      {
        id: 'preservation-bias',
        kind: 'hypothesis',
        title: 'Preservation bias',
        prompt:
          'Imagine that your room is sealed today and excavated in the year 4000. Write the archaeological report: what survives, what disappears, what conclusion would be drawn about your life and where the error would lie.',
        minWords: 150,
        scaffold: [
          'Which materials are durable?',
          'Which everyday practice leaves no trace?',
          'Which object would be over-interpreted?',
        ],
        criteria: [
          'Names at least three materials with different preservation.',
          'Explains one formation process of the record.',
          'Points to one likely error of the future archaeologist.',
        ],
      },
    ],
    links: [
      { node: 'printing-press', why: 'Archaeology and the printing press share the problem of the deformed copy.' },
      { node: 'roman-system', why: 'Rome left more monuments than recorded rubbish: archaeology corrects that imbalance.' },
    ],
  },
]
