import type { BrainNode } from '../types'

export const psychology: BrainNode[] = [
  {
    id: 'attention-economy',
    title: 'The Attention Economy',
    theme: 'psychology',
    subtheme: 'attention',
    minutes: 22,
    tier: 'lesson',
    thesis: 'Your attention is not a personal resource you administer: it is the territory where others compete.',
    claim: 'The feed does not steal your time: it trades it for a sensation of progress.',
    question: 'Who decides what you look at during your next five minutes?',
    units: [
      {
        id: 'attention-is-limited',
        title: 'A limited and non-renewable resource',
        paragraphs: [
          'Selective attention works like a bottleneck: the world produces an enormous amount of information and your nervous system can only process a fraction of it. That fraction is not a passive channel: it is an active selection, and it has a cost. The invisible gorilla experiment shows that you can be looking at something and not see it. Inattentional blindness is not a rare defect: it is the system’s normal mode of operation.',
          'Switching tasks also costs. Every switch leaves an “attention residue”: part of your mind stays with the previous task. That is why three interrupted tasks can take more than one long task. And why fragmented time does not add up: it degrades. When the day fills with small interruptions you do not have twelve blocks of ten minutes; you have twelve starts that each pay the same entry fee.',
        ],
        idea: 'Fragmented attention is not attention shared out: it is attention paid for several times over.',
        aside: 'The “task-switching effect” is measured in seconds, but it accumulates. A classic study found that workers took about 23 minutes to return to a task after an interruption.',
        source: { label: 'Daniel Simons & Christopher Chabris, “Gorillas in Our Midst” (1999); Gloria Mark et al. (2008)' },
      },
      {
        id: 'attention-market',
        title: 'The market of attention',
        paragraphs: [
          'When a service is free, the product is usually attention. Feeds are optimized for metrics of dwell time and response, not for your learning or your wellbeing. That does not require a malevolent plan: it is enough to measure one thing and not the other. The result is a system that learns what holds you and serves it back in growing quantities. Novelty, indignation and social comparison are particularly effective because they trigger variable rewards.',
          'Variable reward is the mechanism of slot machines: not knowing whether something good is coming is more addictive than knowing it. Infinite scroll exploits the same logic: there is always one more card, and there is never a natural point to stop. The feed does not need to convince you to stay: it needs stopping to cost you a decision. And decisions tire. Depth, by contrast, demands the opposite: a limit, a closure and a reason to come back.',
        ],
        idea: 'You are not competing against your willpower: you are competing against a system that keeps optimizing while you sleep.',
        aside: 'Skinner’s “variable ratio”: reinforcing unpredictably produces more persistent behavior than reinforcing every time.',
        source: { label: 'B. F. Skinner, Schedules of Reinforcement (1957); Nir Eyal, Hooked (2014); Tim Wu, The Attention Merchants (2016)' },
      },
      {
        id: 'defending-attention',
        title: 'Defending attention',
        paragraphs: [
          'Individual strategies work when they are structural, not heroic. It is no use resolving to “use the phone less”; what works is changing the environment so that the decision to use it costs more and the decision to work costs less. Leaving the phone in another room, turning off non-human notifications, defining a single place to work, closing tabs: these are small frictions that reduce the number of decisions. Willpower is a scarce resource; the environment is a renewable one.',
          'Precommitment also works: deciding beforehand, while you are calm, what you will do afterwards, when you are tired. And so does explicit closure: ending a session with a note of where you left off, so that the next start does not have to rebuild the context. Attention is not recovered with a silent weekend: it is cultivated with repetition and with limits that do not depend on having a good day.',
        ],
        idea: 'Do not depend on your willpower: design an environment where the right thing is the easiest thing.',
        aside: 'Multitasking is not parallelism: it is rapid alternation with a cost. Except in highly automatized tasks, performance drops.',
        source: { label: 'Cal Newport, Deep Work (2016); Angela Duckworth, Grit (2016); James Clear, Atomic Habits (2018)' },
      },
      {
        id: 'depth-as-practice',
        title: 'Depth as a practice',
        paragraphs: [
          'Sustained concentration is a trainable skill, and like every skill it improves with practice and worsens with absence. If you spend years jumping every few seconds, the threshold for tolerating boredom drops. The good news is that it also rises. Starting with twenty-minute blocks without interruption seems trivial until it is attempted; after two weeks, forty minutes stop being a feat.',
          'Depth has a silent enemy: the feeling of productivity. Reading ten headlines feels like getting informed; writing a sentence of your own feels like not advancing. But knowledge is built in the effort of retrieving, connecting and producing, not in the recognition of information. That is why this app measures what you write, not what you scroll. Deep attention is not a mystical state: it is uninterrupted time devoted to a single difficult thing.',
        ],
        idea: 'Depth shows in what you can explain tomorrow, not in what you recognized today.',
        aside: 'Tolerated boredom is a sign that the system predicts little: it is the state in which learning happens, not a fault to be corrected with stimulation.',
        source: { label: 'Mihaly Csikszentmihalyi, Flow (1990); Anders Ericsson, Peak (2016)' },
      },
    ],
    exercises: [
      {
        id: 'attention-audit',
        kind: 'practice',
        title: 'Attention audit',
        prompt:
          'For three days, log in 30-minute blocks what you did and whether it was intentional or reactive. At the end, classify: deep time, intentional shallow time, reactive time. Write down the numbers and what surprised you.',
        minWords: 250,
        scaffold: [
          'What interrupted you most often, and why?',
          'Which blocks were genuinely chosen by you?',
          'What would change if you moved a single thing in your environment?',
        ],
        criteria: [
          'There is data from at least three days, not impressions.',
          'It distinguishes intention from reaction.',
          'It proposes a measurable structural change.',
        ],
      },
      {
        id: 'design-your-friction',
        kind: 'writing',
        title: 'Design your friction',
        prompt:
          'Choose an attention loop that captures you (scrolling, notifications, series, news). Design three concrete frictions: one physical, one digital and one social. Predict what will happen the first week and what you will do if it fails.',
        minWords: 180,
        scaffold: [
          'What triggers the loop, and what closes it?',
          'Where can you insert a ten-second pause?',
          'Who can help you sustain the change?',
        ],
        criteria: [
          'Each friction acts on a different moment of the loop.',
          'The prediction includes a probable relapse.',
          'The plan does not rely on willpower alone.',
        ],
      },
      {
        id: 'defense-of-the-feed',
        kind: 'hypothesis',
        title: 'The defense of the feed',
        prompt:
          'Write the strongest possible defense of the attention economy: why it might be good for learning and creativity. Then write your counterargument, pointing out which part of the defense does not hold.',
        minWords: 200,
        scaffold: [
          'What real benefits does an abundance of stimulus produce?',
          'Who does it work for, and who does it not?',
          'What is lost that the defense does not mention?',
        ],
        criteria: [
          'The defense is strong, not a caricature.',
          'The counterargument identifies a false premise or an omitted cost.',
          'It does not moralize: it argues.',
        ],
      },
    ],
    links: [
      { node: 'retrieval-practice', why: 'Without sustained attention there is no deep encoding and no retrieval.' },
      { node: 'networks', why: 'Attention travels along a topology designed to maximize reach.' },
      { node: 'memory-reconsolidation', why: 'What you attend to is what you remember, and what you remember is what you attend to again.' },
    ],
  },
  {
    id: 'memory-reconsolidation',
    title: 'To Remember Is to Edit',
    theme: 'psychology',
    subtheme: 'memory',
    minutes: 12,
    tier: 'depth',
    thesis: 'Remembering is not reproducing a file: it is rewriting it every time you open it.',
    claim: 'You remember the last time you remembered, not what happened.',
    question: 'Which of your memories is the most worn from being told so often?',
    units: [
      {
        id: 'encode-consolidate-retrieve',
        title: 'Encode, consolidate, retrieve',
        paragraphs: [
          'Memory has at least three moments. Encoding is turning an experience into a trace; consolidating is stabilizing it, and it happens in large part while you sleep; retrieving is bringing it back. Each moment can fail in a different way: not paying attention prevents encoding, lack of sleep prevents consolidation, and a wrong cue prevents retrieval. When someone says “I have a bad memory”, it is worth asking at which of the three moments the problem lies.',
          'Retrieval is not a reading: it is an active reconstruction. Elizabeth Loftus showed that the way a question is phrased can change a witness’s memory. Later information is integrated and modifies the original trace, without the person noticing the edit. Confidence in a memory does not guarantee its accuracy: vivid memories can be the most edited, because they have been told many times.',
        ],
        idea: 'Confidence in a memory measures how many times you told it, not how closely it resembles what happened.',
        aside: 'The “misinformation effect”: a different word in a question can alter the estimated speed of a car or the presence of broken glass.',
        source: { label: 'Elizabeth Loftus & John Palmer, “Reconstruction of Automobile Destruction” (1974)' },
      },
      {
        id: 'the-rewritten-trace',
        title: 'The trace that rewrites itself',
        paragraphs: [
          'For years it was believed that a consolidated memory stayed fixed. Reconsolidation experiments suggest the opposite: on being evoked, the memory becomes temporarily unstable and must be stabilized again, with the possibility of being modified. That plasticity has a therapeutic side — the fear associated with a memory can be updated — and a disturbing side: there is no original copy to return to.',
          'There are practical consequences. Every time you tell a story, you give it a version and afterwards remember the version. If you want to preserve a memory with precision, write it down early, before narration polishes it. If you want to reduce the emotional weight of a memory, evoke it in a safe and new context, without reinforcing the old response. You do not erase the past: you change the relationship your brain has with it.',
        ],
        idea: 'Memory is not an archive: it is a practice that updates itself every time it is used.',
        aside: '“Flashbulb memories” (where you were when something enormous happened) feel very vivid, but their accuracy decays over time like that of any other memory.',
        source: { label: 'Karim Nader et al., “Fear memories require protein synthesis in the amygdala for reconsolidation” (2000)' },
      },
    ],
    exercises: [
      {
        id: 'the-edited-memory',
        kind: 'writing',
        title: 'The edited memory',
        prompt:
          'Choose a memory you share with another person. Write it before talking it over with them. Then compare the versions and note the differences. Which is more likely to be a later edit?',
        minWords: 150,
        scaffold: [
          'Which details do you remember with certainty and which do you infer?',
          'What part of the scene comes from photographs or from other people’s accounts?',
          'What would you change in your version on learning theirs?',
        ],
        criteria: [
          'You write your version before contrasting it.',
          'It distinguishes direct memory from reconstruction.',
          'It identifies at least one probable source of editing.',
        ],
      },
      {
        id: 'journal-and-retrieval',
        kind: 'practice',
        title: 'Journal and retrieval',
        prompt:
          'For one week, write three lines at the end of the day. On the seventh day, try to recall the previous six days without reading. Write down what you remembered, then compare it with the journal and analyze the patterns of your memory.',
        minWords: 150,
        scaffold: [
          'Which days did you remember best, and why?',
          'What kind of detail was lost first?',
          'What did your memory invent to fill the gaps?',
        ],
        criteria: [
          'Retrieval is done before rereading.',
          'At least four days are compared.',
          'A pattern is identified, not just a result.',
        ],
      },
    ],
    links: [
      { node: 'personal-identity', why: 'If memory is edited, narrative identity is edited too.' },
      { node: 'attention-economy', why: 'Attention determines what reaches encoding.' },
      { node: 'retrieval-practice', why: 'Retrieving is at once measuring and modifying memory.' },
    ],
  },
  {
    id: 'emotion-reason',
    title: 'Emotion Is Information',
    theme: 'psychology',
    subtheme: 'emotion',
    minutes: 12,
    tier: 'depth',
    thesis: 'Emotion is not the opposite of reason: it is the system that decides what deserves to be reasoned about.',
    claim: 'Decisions “without emotion” are not more rational: they are incomplete.',
    question: 'Which important decision are you avoiding because of an emotion you have not named?',
    units: [
      {
        id: 'emotion-as-information',
        title: 'Emotion as information and as action',
        paragraphs: [
          'Emotion does not arrive after thought: it orients it. Feeling fear prepares the body to flee and also makes you perceive threats more easily. Feeling disgust reduces contact with what is contaminated. Appraisal theory holds that an emotion depends on how you interpret a situation in relation to your goals: it is not merely a stimulus and a response, it is a rapid evaluation of what that means for you.',
          'Antonio Damasio studied patients with damage to regions involved in emotion and found something uncomfortable: they did not make irrational decisions out of an excess of emotion, but impoverished decisions out of a lack of it. Without affective markers, every alternative becomes equivalent and deliberation does not end. Emotion works as a summary of experience: it is not always right, but it always carries information. Ignoring it does not make you objective; it makes you blind to one part of the problem.',
        ],
        idea: 'Emotion does not decide for you: it tells you what is at stake.',
        aside: 'Alexithymia is the difficulty in identifying and describing one’s own emotions. It is not coldness: it is a lack of vocabulary and of signal.',
        source: { label: 'Antonio Damasio, Descartes’ Error (1994); Lisa Feldman Barrett, How Emotions Are Made (2017)' },
      },
      {
        id: 'regulate-without-repressing',
        title: 'Regulate without repressing',
        paragraphs: [
          'Not all ways of handling an emotion are equivalent. Suppression — not showing what you feel — reduces expression, but not physiological activation, and usually makes memory and bonding worse. Reappraisal — changing the interpretation of the situation — reduces the emotional response and has better long-term consequences. Naming the emotion also helps: affect labeling reduces intensity and allows you to choose an action instead of reacting.',
          'Emotional granularity matters. “I feel bad” is a poor diagnosis; “I am disappointed and also relieved” lets you understand what to do. The more precise the vocabulary, the more specific the information and the more possible the responses. Regulating is not shutting down: it is distinguishing between the emotion, its cause and the action it asks for. Sometimes the right action is to obey it; sometimes it is to wait; sometimes it is to change the interpretation that produced it.',
        ],
        idea: 'Naming with precision is the cheapest way to regulate.',
        aside: '“Affect labeling” reduces activity in the amygdala. It is not magic: it is giving the system a finer representation of what is happening.',
        source: { label: 'James Gross, Handbook of Emotion Regulation (3rd ed., 2023); Matthew Lieberman et al. (2007)' },
      },
    ],
    exercises: [
      {
        id: 'name-the-signal',
        kind: 'practice',
        title: 'Name the signal',
        prompt:
          'For three days, log five emotional moments. For each one write: what happened, what appraisal you made, what emotion it was (in two or three precise words), what action it asked of you and what you did. At the end, look for the pattern.',
        minWords: 180,
        scaffold: [
          'What was at stake for you in that moment?',
          'Was the emotion proportional to the facts or to the interpretation?',
          'What alternative did you have besides the immediate reaction?',
        ],
        criteria: [
          'Five entries with appraisal and action kept separate.',
          'It uses specific emotional vocabulary, not generic.',
          'It identifies a pattern across the entries.',
        ],
      },
      {
        id: 'the-decision-without-emotion',
        kind: 'writing',
        title: 'The decision without emotion',
        prompt:
          'Analyze an important decision you have made. List the emotions that influenced it and assess which ones contributed valid information and which ones distorted it. What would you have decided without them?',
        minWords: 180,
        scaffold: [
          'What were you afraid of losing, and what did you hope to gain?',
          'Which emotion made you decide quickly?',
          'Which emotion did you need to listen to more?',
        ],
        criteria: [
          'It distinguishes informative emotion from distorting emotion.',
          'It does not reduce the decision to “it was rational” or “it was emotional”.',
          'It draws a rule for the next similar decision.',
        ],
      },
    ],
    links: [
      { node: 'attention-economy', why: 'Systems that capture attention exploit emotion as a shortcut.' },
      { node: 'personal-identity', why: 'Your emotional decisions are part of what makes you who you are.' },
      { node: 'argumentation', why: 'Emotion also argues: it is worth reconstructing its hidden premise.' },
    ],
  },
  {
    id: 'retrieval-practice',
    title: 'Practicing Retrieval',
    theme: 'psychology',
    subtheme: 'learning',
    minutes: 12,
    tier: 'depth',
    thesis: 'Learning is not reading more: it is retrieving, failing, and correcting the model.',
    claim: 'If you never fail to remember, you are not studying: you are recognizing.',
    question: 'When did you last prove that you know what you believe you know?',
    units: [
      {
        id: 'retrieval-and-spacing',
        title: 'Retrieval and spacing',
        paragraphs: [
          'The “testing effect” is one of the most solid findings in the psychology of learning: retrieving information from memory makes it more durable than rereading it. Roediger and Karpicke showed that students who tested themselves retained more over the long term than those who reread, even though those who reread felt more confident. That gap between the feeling of mastery and actual mastery is the central trap of study.',
          'Spacing adds another layer: distributing practice over time produces better retention than concentrating it. And the harder the retrieval, the more the system learns (desirable difficulty). That does not mean studying under impossible conditions: it means that a session in which everything comes easily is probably not changing your memory. The effort of remembering is the mechanism, not an undesirable side effect.',
        ],
        idea: 'Fluency is not learning: the difficulty of retrieving is what consolidates.',
        aside: 'The “illusion of competence”: rereading produces familiarity, and familiarity is mistaken for knowing. Only retrieval without cues tells the two apart.',
        source: { label: 'Henry Roediger & Jeffrey Karpicke, “Test-Enhanced Learning” (2006); Robert Bjork, “Desirable Difficulties” (1994)' },
      },
      {
        id: 'interleave-elaborate-transfer',
        title: 'Interleave, elaborate, transfer',
        paragraphs: [
          'Practicing a single kind of problem in a block produces rapid improvement and poor transfer. Interleaving kinds forces you to decide which strategy to use, which is exactly what you will need when the problem does not come labeled. Elaboration — explaining why one concept connects to another — also improves retention, because it creates more routes of retrieval. Asking yourself “why?” and “how does this relate to what I already know?” does the work that underlining only simulates doing.',
          'The final goal is not to remember the definition: it is to transfer to a new context. That is trained with varied problems, with limit cases and with the practice of explaining aloud. Teaching is an especially hard test of retrieval because it demands organizing, not just remembering. If you cannot explain it without the material in front of you, you do not know it yet; you are recognizing it.',
        ],
        idea: 'To know is to be able to reconstruct it without the book in front of you.',
        aside: 'The “generation effect”: producing an answer, even an imperfect one, leaves a deeper trace than reading it. Getting it wrong and correcting it beats copying.',
        source: { label: 'Doug Rohrer & Kelli Taylor, “The shuffling of mathematics problems” (2007); Michelene Chi, “Self-Explaining” (1994)' },
      },
    ],
    exercises: [
      {
        id: 'real-study-plan',
        kind: 'practice',
        title: 'A real study plan',
        prompt:
          'Choose a skill you are learning. Design two weeks of practice with retrieval, spacing and interleaving. Specify what you will do each day, how you will measure whether it works and what you will do when the plan fails.',
        minWords: 200,
        scaffold: [
          'What exactly will you retrieve, and without looking?',
          'How will you distribute the reviews?',
          'What evidence will tell you that you are truly improving?',
        ],
        criteria: [
          'Every session includes retrieval without cues.',
          'There are at least three spaced reviews.',
          'The measurement distinguishes recognition from retrieval.',
        ],
      },
      {
        id: 'recognition-in-place-of-mastery',
        kind: 'writing',
        title: 'Recognition dressed as mastery',
        prompt:
          'Describe an occasion when you confused familiarity with mastery: an exam, a presentation, a conversation. Reconstruct what gave you the feeling of knowing and what disproved it.',
        minWords: 150,
        scaffold: [
          'What were you doing that felt like studying?',
          'What test would have revealed the gap?',
          'What did you change afterwards?',
        ],
        criteria: [
          'It identifies the mechanism of the illusion (fluency, familiarity, repetition).',
          'It distinguishes the subjective feeling from the objective evidence.',
          'It draws out a concrete corrective practice.',
        ],
      },
    ],
    links: [
      { node: 'memory-reconsolidation', why: 'Every retrieval modifies the trace: that is why how you practice matters.' },
      { node: 'attention-economy', why: 'Deep practice demands blocks of uninterrupted attention.' },
      { node: 'neuron', why: 'Synaptic plasticity is the substrate of practice and of error.' },
    ],
  },
]
