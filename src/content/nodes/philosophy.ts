import type { BrainNode } from '../types'

export const philosophy: BrainNode[] = [
  {
    id: 'applied-ethics',
    title: 'Applied Ethics',
    theme: 'philosophy',
    subtheme: 'ethics',
    minutes: 22,
    tier: 'lesson',
    thesis:
      'Real dilemmas are not resolved by a rule: they are resolved by building reasons you can defend out loud.',
    claim: 'If your ethical principle works in the easy case and breaks in the hard one, the problem was the principle.',
    question: 'Which of your rules would break today if you were forced to apply it without exceptions?',
    units: [
      {
        id: 'the-problem-is-not-the-trolley',
        title: 'The Problem Is Not the Trolley',
        paragraphs: [
          'The runaway trolley is the most cited thought experiment in ethics and it is almost never used well. It is treated as a survey: what would you do? But its function is not to produce an answer, but to separate two questions we usually blur. The first is one of criterion: what makes an action right? The second is one of procedure: who decides, with what information, and carrying what cost? A dilemma can be well resolved in its criterion and dreadful in its procedure.',
          'In real life we almost never choose between five people and one. We choose between alternatives whose effects we do not know, under institutions that have already distributed responsibilities, with insufficient time, and with someone who will pay the cost. Before looking for the right principle, describe the case: who decides, whom it affects, what information is missing, who can refuse. Half of all dilemmas dissolve when they are described with precision.',
        ],
        idea: 'A badly described dilemma has no solution: it has opinions.',
        aside: 'The word “dilemma” is used for two different things: a problem with no good way out, and a problem we have not finished describing.',
        source: { label: 'Philippa Foot, “The Problem of Abortion and the Doctrine of Double Effect” (1967)' },
      },
      {
        id: 'three-schools-three-questions',
        title: 'Three Schools, Three Questions',
        paragraphs: [
          'Consequentialism asks about results: an action is right if it produces the best available state of affairs. Deontology asks about duties: there are acts that are not committed even when the result improves. Virtue ethics asks about character: what would a prudent, just, courageous person do in this situation? These are not three answers to the same question; they are three different questions that illuminate different regions of the case.',
          'Using them as triangulation avoids dogmatism. If the three lenses agree, you have a robust decision. If they diverge, that is where the interest lies: deontology will point to a limit you do not want to cross, consequentialism will show the cost you are hiding, virtue will ask whether you are acting out of fear, convenience or laziness. Divergence is not a defect of the method: it is the method.',
        ],
        idea: 'Do not look for the right school. Look for what each one is hiding from you.',
        source: { label: 'Aristotle, Nicomachean Ethics; Kant, Groundwork of the Metaphysics of Morals; Mill, Utilitarianism' },
      },
      {
        id: 'universalize-and-reverse',
        title: 'Universalize and Reverse',
        paragraphs: [
          'Two quick tests disarm many justifications. The first is universalization: formulate your rule and ask whether you could want anyone to apply it in your own situation. If the rule depends on others not using it, it is not a moral rule: it is an advantage. The second is reversibility: swap places with whoever pays the cost. If your argument only works from your chair, it is not yet an argument.',
          'Neither test decides for you. They serve to find the hidden premises: “this is my responsibility”, “this cost is acceptable”, “this person can wait”. Almost all serious ethical disagreement is disagreement about those premises, not about the facts. Making them explicit turns a discussion of identities into a discussion of reasons.',
        ],
        idea: 'If your rule needs others not to use it, it is not a rule: it is a privilege.',
        aside: 'Rawls called “veil of ignorance” the act of deciding without knowing which place you will occupy. It is not a fantasy: it is a technique for detecting privileges in your reasoning.',
        source: { label: 'John Rawls, A Theory of Justice (1971), §24' },
      },
      {
        id: 'ethics-as-engineering',
        title: 'Ethics as Institutional Engineering',
        paragraphs: [
          'Applied ethics does not end in the individual decision: it ends in design. If a system rewards quantity and punishes quality, there is no need to suppose bad faith in order to explain why people produce garbage. If a hospital has no procedure for reporting errors without punishment, errors will be hidden and repeated. The most productive ethical question is not “who is bad?”, but “what incentive makes this behavior the rational one?”.',
          'That does not eliminate personal responsibility; it relocates it. We are responsible for the decisions we make and also for the systems we help to sustain. Ethics matures when it stops being a tribunal of intentions and becomes a practice of design: clear rules, visible costs, room to dissent, and mechanisms for correcting without destroying whoever gets it wrong.',
        ],
        idea: 'Design the incentive before judging the person.',
        aside: '“Moral luck”: a good part of what we call merit depends on circumstances we did not choose. Recognizing it makes ethics more demanding, not more indulgent.',
        source: { label: 'Bernard Williams, “Moral Luck” (1981); Goodhart, “Problems of Monetary Management” (1975)' },
      },
    ],
    exercises: [
      {
        id: 'your-own-trolley',
        kind: 'writing',
        title: 'Your Own Trolley',
        prompt:
          'Describe a real dilemma you have lived through or witnessed (work, family, school, community). Do not resolve it yet: describe it with the precision you would use to describe the trolley case.',
        minWords: 150,
        scaffold: [
          'Who decides, and with what authority?',
          'Who pays the cost if you are wrong?',
          'What information is missing, and who has it?',
          'Which option are you not naming because it makes you uncomfortable?',
        ],
        criteria: [
          'Separate facts from evaluations.',
          'Name explicitly who carries the cost.',
          'Identify at least one relevant uncertainty.',
          'It does not conclude before describing.',
        ],
      },
      {
        id: 'three-lenses',
        kind: 'comparison',
        title: 'Three Lenses, One Case',
        prompt:
          'Apply the three schools (consequentialism, deontology, virtue) to the case you described in the previous exercise. Do not look for them to agree: look for where they separate and why.',
        minWords: 200,
        scaffold: [
          'What does the consequentialist maximize, and what does he sacrifice?',
          'What absolute limit would the deontologist set?',
          'What would a person you admire do, and why?',
          'Which hidden premise explains the divergence?',
        ],
        criteria: [
          'Each lens produces a different recommendation or a different reason.',
          'Identify at least one hidden premise.',
          'Explain which lens convinces you most and which one makes you uncomfortable.',
        ],
      },
      {
        id: 'your-rule-and-its-exception',
        kind: 'practice',
        title: 'Your Rule and Its Exception',
        prompt:
          'Formulate a moral rule you actually use (not one you would like to use). Then find the concrete case that would break it and decide: do you amend the rule or accept the cost of applying it? Write the amended version, if there is one.',
        minWords: 150,
        scaffold: [
          'Who benefits from this rule existing?',
          'Which case makes it cruel or absurd?',
          'Is your exception a principle or merely a convenience?',
        ],
        criteria: [
          'The rule is formulated as a rule, not as a wish.',
          'The limit case is concrete and verifiable.',
          'The amendment preserves a criterion and is not merely “it depends”.',
        ],
      },
    ],
    links: [
      { node: 'personal-identity', why: 'You can only answer for your acts if there is a “you” that persists among them.' },
      { node: 'argumentation', why: 'Almost all moral disagreement is hidden premises disguised as facts.' },
      { node: 'testimony-knowledge', why: 'Judging an ethical case requires knowing whom to trust in order to know the facts.' },
    ],
  },
  {
    id: 'personal-identity',
    title: 'Personal Identity',
    theme: 'philosophy',
    subtheme: 'metaphysics',
    minutes: 12,
    tier: 'depth',
    thesis: 'You are not a stable substance: you are a pattern that holds while the material changes.',
    claim: 'If every cell in your body is replaced, what exactly is it that is still you?',
    question: 'What would have to change for you to no longer be you?',
    units: [
      {
        id: 'ship-of-theseus',
        title: 'The Ship of Theseus',
        paragraphs: [
          'Plutarch tells that the Athenians preserved the ship of Theseus by replacing every rotten plank with a new one, until none of the original remained. The question is simple and has no obvious answer: is it still the same ship? If you say yes, then identity is not in the material. If you say no, you must explain at what moment it stopped being the same ship: at plank number ten?',
          'Something similar happens with people, only faster: cells renew themselves, memories are rewritten, values change. We can distinguish three criteria: physical continuity (the same body), psychological continuity (memory, character, intentions) and narrative continuity (the story you tell about yourself). Each criterion answers a different question and fails in different cases.',
        ],
        idea: 'Identity is not a fact to be discovered: it is a criterion to be chosen and defended.',
        aside: 'Do not confuse numerical identity (being the same) with qualitative identity (resembling). One tree can resemble another without being the same tree.',
        source: { label: 'Plutarch, Parallel Lives, “Theseus”; Locke, An Essay Concerning Human Understanding, bk. II, ch. 27' },
      },
      {
        id: 'parfit-survival',
        title: 'Parfit: Surviving Without Identity',
        paragraphs: [
          'Derek Parfit proposed an uncomfortable experiment: if your brain is divided in two and each half is transplanted into a body, there are two people who remember your life, behave like you and claim to be you. You cannot be both. If you accept that both are “sufficiently you”, strict identity stops being the important thing. What matters is psychological continuity, and that can branch.',
          'The practical conclusion is more interesting than the experiment: if what matters to you is continuity and not substance, then death stops being a switch and becomes a matter of degree. Responsibility changes too: are you responsible for what your self of twenty years from now will do? Parfit would say it is a question about connection, not about identity. And connections can be cared for.',
        ],
        idea: 'Perhaps you do not need to be the same: you need to be connected to who you will be.',
        source: { label: 'Derek Parfit, Reasons and Persons (1984), part III' },
      },
    ],
    exercises: [
      {
        id: 'your-criterion',
        kind: 'writing',
        title: 'Your Criterion',
        prompt:
          'Write your own criterion of personal identity. Then apply it to three cases: total amnesia, gradual replacement of memories by others, and teleportation with destruction of the original. In which of them is there still a “you”?',
        minWords: 180,
        scaffold: [
          'What is it that preserves identity: the body, memory, character, narration?',
          'Which case is hardest for you, and why?',
          'Does your criterion say anything about moral responsibility?',
        ],
        criteria: [
          'The criterion is formulated in one clear sentence.',
          'It applies to all three cases without changing the rule halfway.',
          'It acknowledges at least one case where the criterion yields an uncomfortable result.',
        ],
      },
      {
        id: 'the-experiment-that-breaks-you',
        kind: 'hypothesis',
        title: 'The Experiment That Would Break You',
        prompt:
          'Design a hypothetical scenario that would force someone who holds your criterion of identity either to abandon it or to accept an absurd consequence. Describe it precisely and explain which premise fails.',
        minWords: 150,
        scaffold: [
          'Which intuition are you protecting?',
          'What would happen if we duplicate the case or make it gradual?',
          'What would you be willing to accept rather than abandon the criterion?',
        ],
        criteria: [
          'The scenario is coherent and gradual or duplicated.',
          'It points exactly to which premise enters into crisis.',
          'It does not use science fiction as a shortcut: it uses the logic of the criterion.',
        ],
      },
    ],
    links: [
      { node: 'memory-reconsolidation', why: 'If memory constitutes you, editing the memory edits the person.' },
      { node: 'applied-ethics', why: 'Moral responsibility needs a subject that persists through time.' },
    ],
  },
  {
    id: 'testimony-knowledge',
    title: 'Borrowed Knowledge',
    theme: 'philosophy',
    subtheme: 'epistemology',
    minutes: 12,
    tier: 'depth',
    thesis:
      'Almost everything you know, you know because someone told you: trust is not the opposite of knowledge, it is its infrastructure.',
    claim: 'You cannot verify 99% of what you believe. And still, you believe with reason.',
    question: 'How do you decide whom to trust when you cannot check?',
    units: [
      {
        id: 'the-testimony-problem',
        title: 'The Problem of Testimony',
        paragraphs: [
          'You can verify that it is raining by looking out the window. You cannot verify that tungsten melts at 3422 °C, or that your grandmother was born in a village you never visited, or that a mathematician named Emmy Noether existed. You depend on what others tell you. The epistemological question is whether that counts as knowledge or only as well-accompanied belief.',
          'Reductionists demand indirect evidence: trust only if the source has a track record, if there is consensus, if there are incentives not to lie. Anti-reductionists reply that such a standard is impossible and that trust is the reasonable starting point, with defeaters when something smells wrong. The discussion matters because it defines when it is rational to distrust: not always, but not never either.',
        ],
        idea: 'Reasonable trust is not faith: it is a bet with exit conditions.',
        aside: 'A “defeater” is any information that weakens a belief: a source with a conflict of interest, a datum that does not add up, a public correction.',
        source: { label: 'David Hume, An Enquiry Concerning Human Understanding, §X; C. A. J. Coady, Testimony (1992)' },
      },
      {
        id: 'signals-of-reliability',
        title: 'Signals of Reliability',
        paragraphs: [
          'There is no formula, but there are signals. A legitimate expert can explain their reasoning, admits what they do not know, distinguishes consensus from hypothesis, and changes their mind when data appear. A noisy source usually offers excessive certainty, attacks people instead of arguments, and has nothing to lose if they are wrong. The cheapest signal of all is the willingness to say “I do not know”.',
          'The problem is that the ecosystem rewards the opposite. Whoever shouts with confidence gets attention; whoever qualifies, does not. That does not make qualification false: it makes the information market biased toward confidence. Knowing this is the first defeater. If a claim feels too satisfying to you, it was probably designed not to be examined.',
        ],
        idea: 'Excessive certainty is an alarm signal, not a certificate.',
        aside: 'Epistemic trust is asymmetric: it is easier to destroy than to build, and easier to build through repetition than through evidence.',
        source: { label: 'Miranda Fricker, Epistemic Injustice (2007); Hugo Mercier & Dan Sperber, The Enigma of Reason (2017)' },
      },
    ],
    exercises: [
      {
        id: 'your-trust-rule',
        kind: 'writing',
        title: 'Your Trust Rule',
        prompt:
          'Write how you decide, in practice, whether to trust a claim you cannot verify. Do not write what you should do: write what you do, and then compare.',
        minWords: 150,
        scaffold: [
          'Which signals do you actually use?',
          'When have you been wrong by trusting, and when by distrusting?',
          'What would you change if you had to write the rule for someone else?',
        ],
        criteria: [
          'It distinguishes signals of content (data, logic) from social signals (prestige, group).',
          'It names a real case of your own error.',
          'The final rule is applicable, not a list of virtues.',
        ],
      },
      {
        id: 'audit-a-borrowed-belief',
        kind: 'connection',
        title: 'Audit a Borrowed Belief',
        prompt:
          'Choose a belief you hold about the world that you have never verified for yourself. Trace the chain: who told whom, all the way to you? At which link could it have been distorted?',
        minWords: 200,
        scaffold: [
          'What is the original source, and does it exist?',
          'Which intermediaries repeated the datum?',
          'What evidence would make you change it?',
        ],
        criteria: [
          'The chain has at least three identifiable links.',
          'It points to a concrete point of possible distortion.',
          'It defines a condition of refutation.',
        ],
      },
    ],
    links: [
      { node: 'experiment-design', why: 'Science is the only system that turns trust into a verifiable procedure.' },
      { node: 'printing-press', why: 'Before the printing press, copying a datum was also trusting; afterwards, comparing versions became possible.' },
      { node: 'attention-economy', why: 'Your information diet determines which testimonies reach your table.' },
    ],
  },
  {
    id: 'argumentation',
    title: 'The Art of Argument',
    theme: 'philosophy',
    subtheme: 'logic',
    minutes: 12,
    tier: 'depth',
    thesis: 'To argue is not to be right: it is to make visible the step that sustains your conclusion.',
    claim: 'An opinion without explicit premises is not an argument: it is a stance with good presence.',
    question: 'What is the premise your favorite argument never says out loud?',
    units: [
      {
        id: 'validity-and-truth',
        title: 'Validity and Truth Are Not the Same',
        paragraphs: [
          'An argument is a set of premises that claim to sustain a conclusion. It is valid if the conclusion follows necessarily from the premises, even if the premises are false. It is sound if in addition the premises are true. This distinction is the most useful tool in critical thinking: it lets you separate “your reasoning is wrong” from “your data is wrong”, which are different problems and are fixed in different ways.',
          'The most common form of invalid reasoning is affirming the consequent: “if it rains, the street gets wet; the street is wet; therefore it rained”. The street may be wet because of a water truck. Necessary conditions are also confused with sufficient ones. Writing the argument in explicit form — premise 1, premise 2, then the conclusion — makes that leap visible before someone uses it against you.',
        ],
        idea: 'First the form, then the facts: a valid argument with false premises is an exact map of the wrong place.',
        aside: 'Modus ponens: if P then Q; P; therefore Q. Modus tollens: if P then Q; not Q; therefore not P. Almost everything else is smuggling.',
        source: { label: 'Aristotle, Prior Analytics; Stephen Toulmin, The Uses of Argument (1958)' },
      },
      {
        id: 'fallacy-as-shortcut',
        title: 'Fallacy as a Shortcut with a Cost',
        paragraphs: [
          'Fallacies are not errors of stupid people: they are shortcuts that work in conversation and fail in truth. The straw man avoids the real argument because it is easier to defeat the one you invented. The ad hominem saves you from evaluating the evidence because disqualifying the person is faster. The false dilemma reduces complexity to two options and thus makes possible a decision that, with more options, would demand more work.',
          'The antidote is not memorizing the list: it is practicing the steelman. Before answering, reconstruct the opposing position in its strongest version, with the premises that would make it convincing. If you cannot do it, you did not understand the position. And if after doing it you still disagree, now the disagreement is real: you know exactly which premise you reject and why.',
        ],
        idea: 'Refuting the best version of someone else’s argument is not weakness: it is the only victory that counts.',
        aside: 'A formal fallacy is an error of form; an informal fallacy, an error of relevance. Only the first is detected by looking at the structure.',
        source: { label: 'Douglas Walton, Informal Logic (1989); Daniel Kahneman, Thinking, Fast and Slow (2011)' },
      },
    ],
    exercises: [
      {
        id: 'reconstruct',
        kind: 'writing',
        title: 'Reconstruct Someone Else’s Argument',
        prompt:
          'Choose an opinion you disagree with. Reconstruct its best version as an explicit argument: numbered premises and conclusion. Do not include any premise the defender would reject.',
        minWords: 150,
        scaffold: [
          'What conclusion is being defended, exactly?',
          'Which premises would be needed for it to follow?',
          'What evidence supports each premise?',
        ],
        criteria: [
          'The reconstruction is charitable: a defender could sign it.',
          'It distinguishes empirical premises from value premises.',
          'The conclusion follows from the premises without leaps.',
        ],
      },
      {
        id: 'steelman-and-weak-point',
        kind: 'comparison',
        title: 'Steelman and Weak Point',
        prompt:
          'Take the previous reconstruction and write the best possible attack against it: not against its defenders, against its weakest premise. Then write what evidence would make you change your mind.',
        minWords: 200,
        scaffold: [
          'Which premise, if it falls, brings everything down?',
          'What datum supports it and what datum weakens it?',
          'What would you be willing to accept if that premise is true?',
        ],
        criteria: [
          'The attack aims at a premise, not at a person.',
          'It uses neither false dilemmas nor generalizations.',
          'It formulates a refutation condition of its own.',
        ],
      },
    ],
    links: [
      { node: 'testimony-knowledge', why: 'An argument depends on data, and data almost always arrive by testimony.' },
      { node: 'applied-ethics', why: 'In ethics, disagreement usually lies in value premises that nobody makes explicit.' },
      { node: 'proof', why: 'Mathematics is the limit case where the form of the argument is everything.' },
    ],
  },
]
