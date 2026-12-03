import type { BrainNode } from '../types'

export const language: BrainNode[] = [
  {
    id: 'meaning-use',
    title: 'Meaning Is Use',
    theme: 'language',
    subtheme: 'semantics',
    minutes: 22,
    tier: 'lesson',
    thesis: 'A word does not carry a meaning: it is an invitation to a practice.',
    claim: 'Two people can use a word correctly for years and never mean the same thing by it.',
    question: 'Which word do you use every day and could not define without examples?',
    units: [
      {
        id: 'the-dictionary-is-downstream',
        title: 'The Dictionary Is Downstream',
        paragraphs: [
          'A dictionary looks like the source of meaning and is actually its archive. It records how people have used a word, with a delay; when usage changes, the entry follows. No entry ever told a speaker what to say next. The rule is not written before the practice: it is distilled from it and then used to teach the next speaker.',
          'Wittgenstein made this the centre of his later philosophy. Meaning is not an object the word points at; it is the role the word plays in a form of life. “Game” has no essence: board games, solitaire, football and power games share a network of overlapping similarities and no single defining feature. If you demand the essence, you end up inventing a rule that excludes cases everyone recognises.',
        ],
        idea: 'Definitions are descriptions of use, not permissions to use.',
        aside: '“Don’t think, but look.” It is the shortest instruction in the Philosophical Investigations and the hardest to obey.',
        source: { label: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§65–71' },
      },
      {
        id: 'sense-and-reference',
        title: 'Sense and Reference',
        paragraphs: [
          'Frege separated two things we usually confuse. The reference of an expression is the object it picks out; the sense is the way it presents that object. “The morning star” and “the evening star” refer to the same planet, and yet “the morning star is the evening star” says something and “the morning star is the morning star” says nothing. The difference is sense, and it is what makes knowledge possible in a sentence.',
          'The distinction explains why identity statements can be informative, why translation is not substitution of labels, and why a person can know who someone is without knowing anything about them. Reference is a relation to the world; sense is a relation to a perspective. Most disputes about definitions are disputes about which perspective is being used, conducted as if they were about the object.',
        ],
        idea: 'Two expressions can point at the same thing and still not mean the same.',
        aside: 'Kripke later argued that names are rigid designators: they keep their reference across possible worlds, even if all the descriptions we associate with them turn out false.',
        source: { label: 'Gottlob Frege, “Über Sinn und Bedeutung” (1892); Saul Kripke, Naming and Necessity (1980)' },
      },
      {
        id: 'saying-and-doing',
        title: 'Saying and Doing',
        paragraphs: [
          'Some utterances do not describe the world: they change it. “I promise”, “I name this ship”, “I resign”, “I do” are not reports of an inner state; they are acts that only exist because a practice exists. Austin called them performatives, and his observation was that their success does not depend on truth but on conditions: the right person, the right procedure, the right circumstances and the right intention.',
          'This is where language stops being a code and becomes an institution. A promise creates an obligation; a verdict creates a legal fact; an insult creates an enemy. The words do not merely carry meaning: they execute a move in a practice. Which is why lying is not the only way language fails. It can also be infelicitous: said by the wrong person, at the wrong time, without the authority the words require.',
        ],
        idea: 'Some sentences are not true or false: they are valid or void.',
        aside: 'A promise made under duress is still a promise, but its felicity is exactly what the law argues about afterwards.',
        source: { label: 'J. L. Austin, How to Do Things with Words (1962)' },
      },
      {
        id: 'the-cost-of-precision',
        title: 'The Cost of Precision',
        paragraphs: [
          'Most words are vague, and vagueness is not a defect to be repaired. “Heap” has no sharp boundary, and neither do “adult”, “reasonable” or “safe”. Any attempt to fix a boundary produces new borderline cases, because the world is continuous and the words are not. Precision is a decision about where to put the cut, and every cut has a cost for someone.',
          'That is why technical and legal language keeps growing: each clarification closes one ambiguity and opens a dispute about the clarification. Contracts are long because reality is not. The useful skill is not eliminating vagueness but knowing which distinctions matter for the decision at hand, and being explicit about the ones you are deliberately leaving open.',
        ],
        idea: 'Precision does not remove the boundary; it makes someone responsible for it.',
        aside: 'The sorites paradox: remove one grain at a time and no single removal turns a heap into a non-heap, yet the heap disappears anyway.',
        source: { label: 'Timothy Williamson, Vagueness (1994)' },
      },
    ],
    exercises: [
      {
        id: 'define-without-a-dictionary',
        kind: 'writing',
        title: 'Define Without a Dictionary',
        prompt:
          'Choose a common word you use often (fair, ready, friend, clean, late). Define it the way Wittgenstein would: give three cases where you would use it, one case where you hesitate, and the practice that holds the cases together.',
        minWords: 150,
        scaffold: [
          'What do all your examples have in common, and what do they not?',
          'Which case makes you hesitate, and why?',
          'Who would disagree with your usage, and what would they be protecting?',
        ],
        criteria: [
          'The definition comes from use, not from a dictionary.',
          'You include a genuine borderline case.',
          'You name the practice the word belongs to.',
        ],
      },
      {
        id: 'sense-and-reference',
        kind: 'comparison',
        title: 'Same Thing, Different Sense',
        prompt:
          'Take two expressions that refer to the same thing but present it differently (a scientific and a popular name, a legal and a medical term, two names for the same event). Show what each one lets you say that the other does not.',
        minWords: 180,
        scaffold: [
          'What does each expression pick out?',
          'What does each one imply about the object?',
          'Which sentence becomes informative with one and trivial with the other?',
        ],
        criteria: [
          'You separate reference from sense explicitly.',
          'Each expression produces a different inference.',
          'You explain why the difference matters in a real exchange.',
        ],
      },
      {
        id: 'speech-acts-around-you',
        kind: 'connection',
        title: 'Speech Acts Around You',
        prompt:
          'Collect three utterances from your week that did something rather than describe something (a promise, a threat, a resignation, a diagnosis, a compliment). For each, name the practice that makes it work and one condition whose absence would void it.',
        minWords: 140,
        scaffold: [
          'Who has the authority to say it?',
          'What procedure or context does it require?',
          'What happens if the condition is missing?',
        ],
        criteria: [
          'Each utterance changes a state of affairs.',
          'The felicity condition is specific.',
          'You distinguish void from false.',
        ],
      },
    ],
    links: [
      { node: 'argumentation', why: 'An argument is a practice too: its validity depends on the rules the participants accept, not only on the words.' },
      { node: 'printing-press', why: 'Standardised spelling and fixed texts turned usage into something that could be recorded, compared and corrected.' },
      { node: 'personal-identity', why: 'If meaning is use, then the story you tell about yourself is not a description but a practice that constitutes you.' },
    ],
  },
  {
    id: 'rhetoric-audience',
    title: 'Rhetoric Is Not Lying',
    theme: 'language',
    subtheme: 'rhetoric',
    minutes: 12,
    tier: 'depth',
    thesis: 'An argument that cannot be heard is not an argument yet.',
    claim: 'Most failed arguments fail because of the frame, not because of the evidence.',
    question: 'What do you believe because of who said it rather than because of what was shown?',
    units: [
      {
        id: 'ethos-pathos-logos',
        title: 'Ethos, Pathos, Logos',
        paragraphs: [
          'Aristotle’s three means of persuasion are usually taught as a checklist for manipulating people. They are better read as the conditions under which any argument can be received. Logos is the argument itself. Ethos is why this speaker could know: credentials, track record, honesty, the absence of a stake in the conclusion. Pathos is why the audience should care: an argument about a risk nobody feels is not yet an argument about that risk.',
          'None of the three replaces the others. A brilliant argument from a source nobody trusts does not move; a trusted source with no argument produces obedience, not conviction; and a true claim that nobody can feel is ignored until it becomes an emergency. Rhetoric is the study of those conditions, which is why it is older than logic and harder to fake than it looks.',
        ],
        idea: 'Credibility is evidence about the speaker, and it is part of the argument.',
        aside: 'Aristotle’s Rhetoric opens by noting that even a correct argument can fail if the audience is not in a position to follow it.',
        source: { label: 'Aristotle, Rhetoric, bk. I' },
      },
      {
        id: 'framing-and-being-right',
        title: 'Framing and the Cost of Being Right',
        paragraphs: [
          'A frame is the set of assumptions that tells the audience what kind of situation this is: a cost, a betrayal, an opportunity, a precaution. The same fact lands differently in different frames, and the frame is usually set before the evidence arrives. That is not irrationality: it is how attention works. Nobody can evaluate everything from first principles, so we use the frame to decide what to evaluate.',
          'The practical consequence is uncomfortable: being right is not enough. If the frame casts you as an adversary, your evidence will be read as a move in the conflict. Changing the frame is often more effective than adding data, and it is also more honest than pretending the data speaks for itself. The alternative is not neutrality; it is an unexamined frame doing the work invisibly.',
        ],
        idea: 'Facts do not choose their own frame; whoever names the situation wins the first round.',
        aside: 'Mercier and Sperber argue that reasoning evolved for argumentation, not for solitary truth-seeking. That predicts motivated reasoning and also explains why a good interlocutor improves your thinking.',
        source: { label: 'George Lakoff & Mark Johnson, Metaphors We Live By (1980); Hugo Mercier & Dan Sperber, The Enigma of Reason (2017)' },
      },
    ],
    exercises: [
      {
        id: 'two-versions-of-one-case',
        kind: 'writing',
        title: 'Two Versions of One Case',
        prompt:
          'Take a position you hold. Write two short arguments for it: one addressed to people who already agree, one addressed to people who do not. Keep the evidence identical and change only the frame.',
        minWords: 150,
        scaffold: [
          'What does the hostile audience already believe that you can use?',
          'Which word in your first version triggers resistance?',
          'What would have to be true for them to listen?',
        ],
        criteria: [
          'The evidence is the same in both versions.',
          'The second version does not caricature the audience.',
          'You identify the frame you changed and why it works.',
        ],
      },
      {
        id: 'steelman-and-reframe',
        kind: 'practice',
        title: 'Steelman and Reframe',
        prompt:
          'Write the strongest version of a view you reject. Then describe the frame that makes it persuasive, and what your own position looks like from inside that frame.',
        minWords: 160,
        scaffold: [
          'What would its most careful defender say?',
          'Which premise do you actually share with them?',
          'Where exactly does the argument stop convincing you?',
        ],
        criteria: [
          'The steelman is something its defender would recognise.',
          'You locate the disagreement in a premise, not in a personality.',
          'You explain what your position looks like from their frame.',
        ],
      },
    ],
    links: [
      { node: 'argumentation', why: 'Validity is about the structure; rhetoric is about whether anyone is in a position to see it.' },
      { node: 'emotion-reason', why: 'Emotion is not noise in the argument: it is how the audience ranks what matters.' },
      { node: 'testimony-knowledge', why: 'Ethos is the everyday epistemology of deciding whom to believe when you cannot check the claim yourself.' },
    ],
  },
  {
    id: 'untranslatable',
    title: 'The Untranslatable Is a Measurement',
    theme: 'language',
    subtheme: 'translation',
    minutes: 12,
    tier: 'depth',
    thesis: 'Every translation is a decision about what to lose, and the losses describe the languages.',
    claim: 'A perfect translation would be a copy, and a copy would be of no use.',
    question: 'What can you say in one of your languages that you cannot say in another?',
    units: [
      {
        id: 'equivalence-is-a-range',
        title: 'Equivalence Is a Range',
        paragraphs: [
          'Translation is usually taught as a search for the equivalent word, which is the least interesting version of the problem. Words like saudade, gemütlich or hygge are not untranslatable: they are dense, and translating them requires a sentence where the original had one word. The density is the information. It tells you what that culture packs into a single unit and expects its speakers to notice.',
          'Cassin’s Dictionary of Untranslatables turns this into a method: instead of smoothing the gap, it documents it. A loanword is the opposite move: instead of explaining the gap, the receiving language imports the word and accepts that it will never be fully native. Both are honest. The dishonest move is the fluent translation that hides the decision and makes the reader believe the two languages said the same thing.',
        ],
        idea: 'The untranslatable is not a failure of the translator: it is a measurement of the distance.',
        aside: 'The strong Sapir–Whorf claim, that language determines thought, is not supported. The weak version, that language makes some distinctions cheaper, is almost impossible to avoid.',
        source: { label: 'Barbara Cassin (ed.), Dictionary of Untranslatables (2004); Roman Jakobson, “On Linguistic Aspects of Translation” (1959)' },
      },
      {
        id: 'translation-as-constraint',
        title: 'Translation as Constraint',
        paragraphs: [
          'Each medium adds a constraint that forces a choice. Poetry must keep meter or rhyme, and every kept feature costs another. Subtitles must fit in the time a viewer can read, so they compress and lose register before they lose plot. Legal texts must remain binding, which is why legal translation is closer to drafting than to writing: a beautiful sentence that creates a different obligation is an error.',
          'Venuti called the habitual fluency of translation “invisibility”: the translator erases the traces of the original so the text reads as if it had been written in the target language. The opposite strategy, foreignising, keeps the strangeness and makes the reader feel the distance. Neither is right in general. What matters is that the choice is made deliberately, because a translation that hides its own decisions is also hiding what it took from the original.',
        ],
        idea: 'A translation is a set of decisions, and the decisions are the interesting part.',
        aside: 'The translator of a poem is usually choosing which beauty to keep, and the choice is legible in the result even when the result is beautiful.',
        source: { label: 'Lawrence Venuti, The Translator’s Invisibility (1995)' },
      },
    ],
    exercises: [
      {
        id: 'one-paragraph-three-ways',
        kind: 'writing',
        title: 'One Paragraph, Three Ways',
        prompt:
          'Take a short paragraph in a language you know well and translate it functionally, literally and freely. Then write a note explaining what each version gained and what it lost.',
        minWords: 150,
        scaffold: [
          'Which version is most readable, and what did it pay for that?',
          'Which detail disappears in every version?',
          'What would a reader of the target language never suspect?',
        ],
        criteria: [
          'The three versions are genuinely different strategies.',
          'You name a concrete loss, not “nuance”.',
          'The note explains the trade-off rather than apologising for it.',
        ],
      },
      {
        id: 'what-the-loanword-carries',
        kind: 'comparison',
        title: 'What the Loanword Carries',
        prompt:
          'Choose a loanword used in a language you speak (or a word your language exported). Describe what it does that the native alternative cannot, and what its users are implicitly accepting.',
        minWords: 160,
        scaffold: [
          'What situation does the word name more precisely?',
          'What does it bring from its original context?',
          'Who uses it, and what does that signal?',
        ],
        criteria: [
          'The word is analysed as a practice, not as a curiosity.',
          'You separate the semantic gap from the social signal.',
          'You identify what the borrowing leaves unexplained.',
        ],
      },
    ],
    links: [
      { node: 'meaning-use', why: 'If meaning is use, then translation is the attempt to transplant a practice into a different form of life.' },
      { node: 'perspective', why: 'A translation is a point of view imposed on a text, with the same geometry as a vanishing point.' },
    ],
  },
  {
    id: 'writing-thinking',
    title: 'Writing Is Thinking at a Fixed Speed',
    theme: 'language',
    subtheme: 'writing',
    minutes: 12,
    tier: 'depth',
    thesis: 'You do not write what you think: you find out what you think by writing it.',
    claim: 'A paragraph you cannot finish is a thought you have not finished.',
    question: 'Which of your opinions has never survived a page?',
    units: [
      {
        id: 'the-sentence-as-a-test',
        title: 'The Sentence as a Test',
        paragraphs: [
          'Speech is forgiving. It has tone, gesture, pauses and the possibility of repair in the next breath, so it can carry a half-formed idea without anyone noticing. Writing has none of that: the reader sees only the sentence, at their own speed, without you there to point. What was invisible in conversation becomes a hole in the text, and the hole is information.',
          'Flower and Hayes described writing as a recursive process of planning, translating and reviewing, not a linear pipeline from outline to draft. That is why the first draft is rarely the argument you thought you had: it is the first time the argument has been forced to exist in a form that can be inspected. Montaigne said he wrote to find out what he thought, and the phrase is not modesty: it is a description of the mechanism.',
        ],
        idea: 'The page is the first place where your thought is visible enough to disagree with.',
        aside: 'Reading your draft aloud catches what the eye repairs automatically: a missing subject, a clause that does not close, a claim with no verb strong enough to carry it.',
        source: { label: 'Linda Flower & John R. Hayes, “A Cognitive Process Theory of Writing” (1981); Michel de Montaigne, Essays (1580)' },
      },
      {
        id: 'structure-is-an-argument',
        title: 'Structure Is an Argument',
        paragraphs: [
          'A paragraph is not a container for sentences: it is a claim plus the support that makes it credible plus the consequence that follows. If you cannot say which sentence is the claim, the paragraph is a list. Transitions are not decoration either: they state the logical relation between two claims, and a wrong transition is a wrong argument disguised as style.',
          'Editing is therefore mostly deletion. Whatever you cannot defend in a sentence is either decoration or a belief you have not examined, and both cost the reader attention. The discipline of one idea per paragraph is not an aesthetic preference: it is a way of making each step of the argument individually falsifiable, so that a reader can disagree at a precise point instead of rejecting the whole.',
        ],
        idea: 'If you cannot delete a sentence without losing an argument, it was doing work.',
        aside: '“One idea per paragraph” survives because it is the cheapest unit of disagreement: a reader can accept six paragraphs and reject the seventh.',
        source: { label: 'Joseph Williams, Style: Lessons in Clarity and Grace (1981)' },
      },
    ],
    exercises: [
      {
        id: 'one-idea-one-paragraph',
        kind: 'writing',
        title: 'One Idea, One Paragraph',
        prompt:
          'Write a single paragraph that makes one arguable claim about something you know well. Underline the claim, the support and the consequence. If one of the three is missing, rewrite until it is there.',
        minWords: 150,
        scaffold: [
          'What exactly are you claiming, in one sentence?',
          'What makes it credible to someone who doubts it?',
          'What follows if it is true?',
        ],
        criteria: [
          'The claim is arguable, not a definition.',
          'Every sentence serves one of the three functions.',
          'The consequence is stated, not implied.',
        ],
      },
      {
        id: 'cut-by-a-third',
        kind: 'practice',
        title: 'Cut by a Third',
        prompt:
          'Take a text of your own (an email, a report, a message) and cut it by a third without losing any claim. Note what you removed and what that removal revealed about the original.',
        minWords: 120,
        scaffold: [
          'Which sentences were explaining what the reader already knew?',
          'Which adjectives were doing the work of evidence?',
          'What disappeared that you actually needed?',
        ],
        criteria: [
          'Every claim survives the cut.',
          'You name what the removed material was doing.',
          'The shorter version reads better, not merely shorter.',
        ],
      },
    ],
    links: [
      { node: 'retrieval-practice', why: 'Writing from memory is retrieval with a visible record, which is why it teaches more than re-reading.' },
      { node: 'argumentation', why: 'A paragraph is an argument in miniature: claim, support, consequence and a hidden premise.' },
    ],
  },
]
