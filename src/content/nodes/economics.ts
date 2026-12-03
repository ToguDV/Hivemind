import type { BrainNode } from '../types'

export const economics: BrainNode[] = [
  {
    id: 'incentive-design',
    title: 'The Shape of Incentives',
    theme: 'economics',
    subtheme: 'incentives',
    minutes: 22,
    tier: 'lesson',
    thesis: 'People do not do what you ask: they do what the system pays them to do.',
    claim: 'If a behaviour persists while everyone complains about it, someone is being paid for it to persist.',
    question: 'Which behaviour in your work or your family is irrational for the group and rational for the person doing it?',
    units: [
      {
        id: 'the-reward-is-the-instruction',
        title: 'The Reward Is the Instruction',
        paragraphs: [
          'Every organisation has two purposes: the one it announces and the one its measurements enforce. The first lives in mission statements; the second lives in what gets counted, reviewed and paid. When the two diverge, people follow the second, and they are not being cynical: they are reading the organisation more accurately than its founders did.',
          'Steven Kerr described the pattern with uncomfortable examples: universities that demand teaching and promote research, companies that ask for teamwork and pay individual performance, hospitals that want quality and bill procedures. The behaviour is not a failure of character. It is the predictable output of a system where the rewarded action and the requested action are different actions.',
        ],
        idea: 'What is measured is what is asked; everything else is decoration.',
        aside: 'The gap between the stated purpose and the operative one is not hypocrisy. It is a design document that nobody read.',
        source: { label: 'Steven Kerr, “On the Folly of Rewarding A, While Hoping for B” (1975)' },
      },
      {
        id: 'goodhart-and-the-metric',
        title: 'Goodhart and the Metric',
        paragraphs: [
          'A metric is a proxy: a cheap stand-in for something expensive to observe. Goodhart’s law says that when a measure becomes a target, it stops being a good measure. The reason is structural, not moral. People adapt to the instrument, and the adaptation preserves the number while emptying it of the thing it was supposed to represent.',
          'A hospital that must reduce waiting times can see patients faster in the corridor and register them later. A school that must raise scores can teach the test or discourage the students who would lower the average. A bank that pays per account opened gets accounts nobody uses. In each case the metric is satisfied and the purpose is not. Gaming is not corruption: it is the rational response to an incomplete definition of success.',
        ],
        idea: 'The moment a proxy becomes a target, the proxy is the product.',
        aside: 'Campbell’s law in social science and Goodhart’s law in economics describe the same mechanism from two directions.',
        source: { label: 'Charles Goodhart, “Problems of Monetary Management” (1975); Donald Campbell, “Assessing the Impact of Planned Social Change” (1976)' },
      },
      {
        id: 'the-cobra-effect',
        title: 'The Cobra Effect',
        paragraphs: [
          'The story is famous and probably false: a colonial government offered a bounty for dead cobras, entrepreneurs started breeding them, the bounty was withdrawn and the breeders released their stock. Whether or not it happened, the mechanism is real: paying for the visible proxy creates an industry around the proxy instead of a solution to the problem.',
          'Perverse incentives share a signature. They reward an easily observed output, ignore where the cost moves, and are never measured again. The result is a policy that works for the period in which it is evaluated and fails in the period in which it is lived. The error is not in the intention: it is in assuming that the world holds still while the intervention happens.',
        ],
        idea: 'A policy is a hypothesis about behaviour, and most are never tested.',
        aside: 'Displacement is the most common unnoticed effect: the cost does not disappear, it moves to someone who is not in the room.',
        source: { label: 'Horst Siebert, Der Kobra-Effekt (2001)' },
      },
      {
        id: 'design-do-not-exhort',
        title: 'Design, Do Not Exhort',
        paragraphs: [
          'The principal-agent problem is the general name for this: the person who decides is not the person who bears the consequence, and the person who bears it cannot watch everything. You can demand virtue, or you can make the honest path the cheap one. The second works more often, and it does not require believing that people are good or bad.',
          'Design starts by asking what can actually be observed. Where outcomes are visible and attributable, pay for outcomes. Where they are not, pay for process and inspect the process. Make monitoring cheap and public. Accept that you will solve one problem at a time: every correction redistributes costs, and the second-best arrangement is usually the realistic one. A rule that only works with perfect people is not a rule.',
        ],
        idea: 'If the honest path is the expensive one, you have designed for dishonesty.',
        aside: 'Mechanism design is the inverse of game theory: instead of predicting how players behave under rules, it asks which rules produce the behaviour you want.',
        source: { label: 'Jean-Jacques Laffont & David Martimort, The Theory of Incentives (2002)' },
      },
    ],
    exercises: [
      {
        id: 'audit-one-incentive',
        kind: 'writing',
        title: 'Audit One Incentive',
        prompt:
          'Choose an organisation you know from the inside (work, school, club, family). Describe one behaviour that everybody complains about and find the incentive that makes it the rational choice for the person doing it.',
        minWords: 150,
        scaffold: [
          'What is measured, and by whom?',
          'What is rewarded with money, status or time?',
          'What happens to the person who does the inconvenient right thing?',
          'Who pays the cost that the incentive hides?',
        ],
        criteria: [
          'The behaviour is described concretely, not as a character flaw.',
          'You name the specific reward or punishment that sustains it.',
          'You identify who bears the cost and who does not see it.',
        ],
      },
      {
        id: 'game-the-metric',
        kind: 'practice',
        title: 'Game the Metric',
        prompt:
          'Take a metric you are measured by, or one you measure others by. Write two plausible ways to satisfy it without producing the result it is supposed to represent. Then propose a counter-metric and explain what its own failure mode would be.',
        minWords: 180,
        scaffold: [
          'What does the number stand in for?',
          'What is the cheapest way to raise it?',
          'What would the counter-metric make expensive?',
          'How would someone game the counter-metric?',
        ],
        criteria: [
          'The two ways to game it are concrete and legal.',
          'The counter-metric changes behaviour, not just reporting.',
          'You state the failure mode of your own proposal.',
        ],
      },
      {
        id: 'your-own-cobra',
        kind: 'hypothesis',
        title: 'Your Own Cobra',
        prompt:
          'Design an intervention for a real problem (in your work, your community or a public service) and predict the perverse effect it will produce. Describe how you would detect it early, before it becomes the norm.',
        minWords: 120,
        scaffold: [
          'What proxy will you reward, and why that one?',
          'Where can the cost move instead of disappearing?',
          'Which signal would tell you, within weeks, that it is being gamed?',
        ],
        criteria: [
          'The intervention is specific enough to be implemented.',
          'The predicted perverse effect follows from the mechanism, not from pessimism.',
          'The early signal is observable and not retrospective.',
        ],
      },
    ],
    links: [
      { node: 'emotion-reason', why: 'What people say they value and what they pursue are two different data sets, and the gap is a mechanism.' },
      { node: 'attention-economy', why: 'The attention market is the clearest case of a metric that redesigns the behaviour it measures.' },
      { node: 'roman-system', why: 'Tax farming is the classic case: the empire outsourced collection and imported the incentive to extract.' },
    ],
  },
  {
    id: 'market-prices',
    title: 'Prices as Knowledge',
    theme: 'economics',
    subtheme: 'markets',
    minutes: 12,
    tier: 'depth',
    thesis: 'A price is a summary of information that no single person possesses.',
    claim: 'Nobody knows why a tomato costs what it costs, and yet the price coordinates thousands of decisions.',
    question: 'What do you know how to do that you could not explain to a committee?',
    units: [
      {
        id: 'the-signal-in-the-number',
        title: 'The Signal in the Number',
        paragraphs: [
          'Hayek’s argument was not that planners are stupid but that the knowledge they would need does not exist in one place. It is dispersed in millions of people as local, tacit, often inarticulate experience: which supplier is reliable this month, which soil drains badly, which worker can fix the machine. A price aggregates the part of that knowledge that can be expressed as a rate of exchange, and transmits it in a number small enough to act on.',
          'That is why a price is information and not a verdict. When the price of a metal rises, users do not need to know why: they only need to know that whoever could have used it for something else now values it more. The coordination happens without a coordinator, and it happens imperfectly, which is the interesting part.',
        ],
        idea: 'The price does not tell you the reason; it tells you that someone found one.',
        aside: 'Hayek’s “The Use of Knowledge in Society” (1945) is short enough to read in one sitting and dense enough to re-read for years.',
        source: { label: 'Friedrich Hayek, “The Use of Knowledge in Society” (1945)' },
      },
      {
        id: 'what-prices-cannot-say',
        title: 'What Prices Cannot Say',
        paragraphs: [
          'A price only exists for what can be owned and exchanged. Clean air, quiet, care, attention and the future are mostly outside it. When a cost does not appear in the price, the decision that produces it looks cheaper than it is, and the difference is paid by someone who was not part of the transaction. That is an externality, and it is a failure of the signal, not of the morality of the buyer.',
          'The correction can take several forms: a tax that puts the cost back into the price, a rule that forbids the transaction, a property right that gives the affected party a seat, or a norm that makes the cost visible. Each has a failure mode. The useful question is never “market or state”, but “which signal is missing and who is currently absorbing the difference?”.',
        ],
        idea: 'When a cost has no price, it does not disappear: it moves to whoever cannot refuse it.',
        source: { label: 'Karl Polanyi, The Great Transformation (1944); Arthur Pigou, The Economics of Welfare (1920)' },
      },
    ],
    exercises: [
      {
        id: 'read-a-price',
        kind: 'writing',
        title: 'Read a Price',
        prompt:
          'Choose an ordinary object you bought this week. Trace five inputs or decisions behind its price (labour, transport, scarcity, tax, brand, waste). Then name one cost the price does not include and who pays it.',
        minWords: 150,
        scaffold: [
          'Which parts of the price are local and which are global?',
          'What would have to change for the price to halve?',
          'Which cost is invisible, and who absorbs it?',
        ],
        criteria: [
          'At least five distinct inputs or decisions are named.',
          'The omitted cost is specific, not “the environment”.',
          'You distinguish what the price signals from what it hides.',
        ],
      },
      {
        id: 'the-externality-near-you',
        kind: 'connection',
        title: 'The Externality Near You',
        prompt:
          'Find an externality in your daily life (noise, traffic, waste, data, care work). Describe who decides, who pays, and which of the four corrections would be least unfair and why.',
        minWords: 140,
        scaffold: [
          'Who makes the decision that produces the cost?',
          'Who cannot refuse to absorb it?',
          'What would a tax, a rule, a right or a norm change?',
        ],
        criteria: [
          'The decision and the cost fall on different people.',
          'The proposed correction has a named failure mode.',
          'You explain why the alternative corrections are worse here.',
        ],
      },
    ],
    links: [
      { node: 'entropy', why: 'A price is a low-entropy summary: it compresses dispersed information into something a decision can use.' },
      { node: 'tragedy-commons', why: 'Externalities are the commons problem seen from the side of the person who does not pay.' },
    ],
  },
  {
    id: 'tragedy-commons',
    title: 'The Commons Is Not a Tragedy by Default',
    theme: 'economics',
    subtheme: 'commons',
    minutes: 12,
    tier: 'depth',
    thesis: 'Shared resources fail by design, not by nature: the rules decide.',
    claim: 'The tragedy of the commons describes an unmanaged commons; managed ones have lasted for centuries.',
    question: 'Which shared resource in your life has no rule about who uses it and when?',
    units: [
      {
        id: 'hardins-grazing-problem',
        title: 'Hardin’s Grazing Problem',
        paragraphs: [
          'Hardin’s herder adds a cow and receives the whole benefit of that cow while sharing the cost of the overgrazed field with everyone. The private gain is concentrated and the social cost is diffuse, so the rational move for each herder is to add one more. The field degrades, and nobody chose the outcome.',
          'The important detail is what Hardin actually described: an open-access resource with no rules, no boundary and no monitoring. He then generalised it to all shared resources, and that generalisation is the error. A common property regime is a different institution: it has members, boundaries and rules, and it can survive for a very long time.',
        ],
        idea: 'Open access is not the same as shared ownership.',
        aside: 'Hardin’s essay was about population, not about pastures. The herder was an illustration, and the illustration outlived the argument.',
        source: { label: 'Garrett Hardin, “The Tragedy of the Commons” (1968)' },
      },
      {
        id: 'ostroms-rules',
        title: 'Ostrom’s Rules',
        paragraphs: [
          'Elinor Ostrom spent decades documenting commons that work: irrigation systems in Valencia, alpine pastures in Switzerland, inshore fisheries in Japan. The rules differ in detail but converge on a few functions: clear boundaries of who belongs and what is shared, rules adapted to local conditions, decisions taken by those affected, monitoring by people who are also monitored, graduated sanctions, cheap conflict resolution, and the right to organise without asking permission from above.',
          'The lesson is not that communities are wise. It is that a commons survives when the cost of defection is visible and the cost of compliance is low. Where either condition fails, the resource degrades, no matter how virtuous the users are. Design is cheaper than exhortation, and it is also more honest about what people are like.',
        ],
        idea: 'A commons is not a resource: it is a resource plus the rules that keep it.',
        aside: 'Ostrom won the economics Nobel in 2009 without ever claiming that markets or states are unnecessary, only that a third form of governance exists.',
        source: { label: 'Elinor Ostrom, Governing the Commons (1990)' },
      },
    ],
    exercises: [
      {
        id: 'your-shared-resource',
        kind: 'writing',
        title: 'Your Shared Resource',
        prompt:
          'Identify a resource you share with others (a kitchen, a schedule, a bandwidth, a budget, a street). Describe how it is currently governed and what its failure looks like when it happens.',
        minWords: 150,
        scaffold: [
          'Who is inside the boundary of users, and who is outside?',
          'What is the cheapest way for one person to take more than their share?',
          'Who notices, and what can they actually do?',
        ],
        criteria: [
          'The resource and its boundary are explicit.',
          'The defection path is concrete, not hypothetical.',
          'You identify an existing rule or its absence.',
        ],
      },
      {
        id: 'write-five-rules',
        kind: 'practice',
        title: 'Write Five Rules',
        prompt:
          'Write five rules for that resource, following Ostrom’s functions: boundary, local fit, voice, monitoring, graduated sanction. Then say which one would be hardest to enforce and why.',
        minWords: 160,
        scaffold: [
          'Who decides when a rule changes?',
          'How does the group find out that someone took more?',
          'What is the first sanction, and who applies it?',
        ],
        criteria: [
          'Each rule answers a different function.',
          'The sanction is graduated, not binary.',
          'You name the enforcement problem honestly.',
        ],
      },
    ],
    links: [
      { node: 'incentive-design', why: 'A commons is an incentive problem with a boundary: the rules are the mechanism design.' },
      { node: 'networks', why: 'Monitoring and sanctions travel through the network of users, and their density decides whether the rules exist at all.' },
    ],
  },
  {
    id: 'prisoners-dilemma',
    title: 'The Game Before the Game',
    theme: 'economics',
    subtheme: 'game-theory',
    minutes: 12,
    tier: 'depth',
    thesis: 'The structure of a situation, not the character of the players, decides whether cooperation is possible.',
    claim: 'Two rational people can end up in an outcome both would pay to avoid, and neither of them is to blame.',
    question: 'Who would you cooperate with only if you could see their last ten moves?',
    units: [
      {
        id: 'one-shot-and-repeated',
        title: 'The One-Shot and the Repeated',
        paragraphs: [
          'In the prisoner’s dilemma each player has a dominant strategy: whatever the other does, defecting pays better. The equilibrium is mutual defection, which is worse for both than mutual cooperation. The players are rational, informed and free; the structure does the work. This is the difference between Nash and Pareto: the stable outcome is not the good one.',
          'Repeat the game and the logic shifts. If you will meet again, defection has a future cost, and cooperation becomes an investment. Axelrod’s tournaments found that a simple strategy, tit for tat, beat clever ones: cooperate first, retaliate once, forgive immediately. The shadow of the future is the real currency of cooperation, and it is shorter than we think in most modern transactions.',
        ],
        idea: 'Cooperation is not a virtue: it is a return on a relationship that will continue.',
        aside: 'Tit for tat is not nice. It punishes exactly once, and it never holds a grudge. Both properties matter more than generosity.',
        source: { label: 'Robert Axelrod, The Evolution of Cooperation (1984)' },
      },
      {
        id: 'changing-the-game',
        title: 'Changing the Game',
        paragraphs: [
          'The practical move is to change the payoffs instead of asking players to be better. Make defection visible (reputation), make it expensive (contracts, penalties, insurance), make cooperation cheap (shared infrastructure, escrow, transparent records) or make the interaction repeated (membership, long contracts, small communities). Each move turns a dilemma into a coordination problem, where the good outcome is also the stable one.',
          'Not every conflict is a dilemma. Some are pure coordination (driving side), some are chicken (who blinks), some are zero-sum and cannot be improved by trust. Naming the game correctly is half the work: applying a cooperation strategy to a zero-sum situation just makes you the one who cooperates while the other extracts.',
        ],
        idea: 'Before asking who is trustworthy, ask which game you are playing.',
        source: { label: 'Thomas Schelling, The Strategy of Conflict (1960); Avinash Dixit & Barry Nalebuff, Thinking Strategically (1991)' },
      },
    ],
    exercises: [
      {
        id: 'your-repeated-game',
        kind: 'writing',
        title: 'Your Repeated Game',
        prompt:
          'Describe a situation where you cooperate with someone and a situation where you do not. Compare the two as games: who moves first, whether the interaction repeats, whether defection is visible, and what the future is worth.',
        minWords: 150,
        scaffold: [
          'What does defection pay today, and what does it cost later?',
          'Is defection visible to the other player?',
          'Would you play differently if you knew the last move were coming?',
        ],
        criteria: [
          'The two situations are compared on the same four dimensions.',
          'You separate the structure from the personalities.',
          'You name one condition you could actually change.',
        ],
      },
      {
        id: 'redesign-the-payoffs',
        kind: 'hypothesis',
        title: 'Redesign the Payoffs',
        prompt:
          'Take the non-cooperative situation and propose one change that makes cooperation the stable choice. Predict what new behaviour the change will produce, including one you would not welcome.',
        minWords: 150,
        scaffold: [
          'Which payoff are you changing: visibility, cost, repetition or side payments?',
          'Who could block the change?',
          'What does the new arrangement reward that the old one did not?',
        ],
        criteria: [
          'The change is specific enough to implement.',
          'Cooperation becomes stable rather than merely requested.',
          'You predict an unwanted side effect.',
        ],
      },
    ],
    links: [
      { node: 'incentive-design', why: 'Payoffs are the design surface: what looks like character is often the structure of the game being played.' },
      { node: 'testimony-knowledge', why: 'Cooperation rests on knowing what the other has done before, which makes reputation a branch of epistemology.' },
      { node: 'risk-chance', why: 'Deciding under uncertainty is choosing a payoff distribution, which is the same move the game asks of you.' },
    ],
  },
]
