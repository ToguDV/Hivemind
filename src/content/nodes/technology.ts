import type { BrainNode } from '../types'

export const technology: BrainNode[] = [
  {
    id: 'algorithmic-complexity',
    title: 'Algorithmic complexity',
    theme: 'technology',
    subtheme: 'algorithms',
    minutes: 22,
    tier: 'lesson',
    thesis: 'An algorithm is not judged by working: it is judged by how it degrades when the world grows.',
    claim: 'Code that works with ten records is an opinion. With a million, it is a theory.',
    question: 'Which part of your work would break if it were multiplied by a hundred?',
    units: [
      {
        id: 'counting-operations',
        title: 'Counting operations, not seconds',
        paragraphs: [
          'Big O notation does not measure time: it measures how the number of operations grows as the input grows. A linear algorithm performs roughly n operations; a quadratic one, roughly n²; a logarithmic one, roughly log n. The difference is not noticeable at n = 10. It is noticeable at n = 10⁶, where n² is a trillion operations and n log n is twenty million. That is the reason why a data structure decision taken on a Tuesday can define the architecture of a system for years.',
          'The notation hides constants that matter in practice. An O(n) algorithm with a gigantic factor can lose to an O(n²) one for small inputs. That is why serious engineering measures with real data and does not limit itself to reciting the table. Theory tells you where the cost grows; measurement tells you where you stand today. Confusing one with the other produces useless optimizations and fragile architectures.',
        ],
        idea: 'Complexity does not predict the present: it predicts the future when the present is multiplied.',
        aside: 'A loop inside another loop is not always quadratic: if the inner one walks a constant range, the total remains linear. Counting matters more than memorizing.',
        source: { label: 'Thomas Cormen et al., Introduction to Algorithms (4th ed., 2022)' },
      },
      {
        id: 'data-structures-as-trade-offs',
        title: 'Data structures as trade-offs',
        paragraphs: [
          'Every data structure is a contract with advantages and debts. An array allows instant access by index and is contiguous in memory, but inserting at the beginning costs moving everything. A linked list inserts in O(1), but traversing it jumps across memory and punishes the cache. A hash table answers almost instantly if the hash function behaves well, and collapses if it does not. A balanced tree offers order and logarithmic search, in exchange for implementation complexity.',
          'Choosing well demands knowing which operation dominates real use, not which one is more elegant. If you read a lot and write little, a sorted array with binary search can be perfect. If you need order and frequent updates, the tree wins. The question “Which one is best?” has no answer without a usage profile. And the usage profile changes: the structure you chose for the prototype can be the technical debt of the mature system.',
        ],
        idea: 'There is no better data structure: there are structures that charge you in the place where you are not looking.',
        aside: 'Cache locality explains why an array of a million integers usually beats a linked list even though theory says both are O(n).',
        source: { label: 'Jon Bentley, Programming Pearls (1986); Ulrich Drepper, “What Every Programmer Should Know About Memory” (2007)' },
      },
      {
        id: 'what-the-notation-hides',
        title: 'What the notation hides',
        paragraphs: [
          'Big O describes the asymptotic worst case, in an ideal machine model. Reality has average cases, adversarial inputs, limited memory, network latency and parallel machines. An algorithm with a horrible worst case can be excellent on average; one with a good average can be attacked with designed inputs. If a public service uses an unprotected hash table, an attacker can generate collisions and bring the system down without needing a large bandwidth.',
          'There is also a physical ceiling. Amdahl\'s law reminds us that speeding up one part of a system does not speed up the whole if the rest remains sequential: if 90% of the time is parallelizable, the maximum improvement is 10×. The latency of light and the cost of moving data between countries impose limits that no algorithm removes. Thinking about complexity includes thinking about where the data is, not only about how it is processed.',
        ],
        idea: 'The fastest algorithm in the world is still waiting for the network.',
        aside: 'A denial of service by collisions can turn an O(1) lookup into O(n) without touching the code: simply by choosing the inputs.',
        source: { label: 'Gene Amdahl, “Validity of the single processor approach” (1967); Scott Crosby & Dan Wallach, “Denial of Service via Algorithmic Complexity Attacks” (2003)' },
      },
    ],
    exercises: [
      {
        id: 'measure-the-growth',
        kind: 'writing',
        title: 'Measure the growth',
        prompt:
          'Choose a real task (searching a list, finding duplicates, sorting, matching people). Write two approaches in pseudocode and count operations for n = 10, 1,000 and 1,000,000. Explain which one you would choose and under what condition you would change your mind.',
        minWords: 200,
        scaffold: [
          'Which is the dominant operation?',
          'Which terms of the count grow fastest?',
          'Are there constants that change the decision for small n?',
        ],
        criteria: [
          'Both approaches are described without ambiguity.',
          'The count distinguishes growth from running time.',
          'The decision depends on a usage profile, not on a preference.',
        ],
      },
      {
        id: 'find-the-bottleneck',
        kind: 'practice',
        title: 'Find the bottleneck',
        prompt:
          'Observe a real workflow (a spreadsheet, a search, a manual process). Identify the step that scales worst and propose an alternative. Estimate the current cost and the new cost, without exaggerating.',
        minWords: 150,
        scaffold: [
          'Which step consumes the most time when there is more data?',
          'Is it limited by computation, by memory or by people?',
          'What is sacrificed by changing it?',
        ],
        criteria: [
          'Identifies a verifiable bottleneck.',
          'Distinguishes asymptotic improvement from constant improvement.',
          'Names a side effect of the change.',
        ],
      },
      {
        id: 'the-complexity-of-your-day',
        kind: 'connection',
        title: 'The complexity of your day',
        prompt:
          'Take three processes from your life (studying, cooking, organizing a team). Describe how the cost of each one grows when the number of people or tasks doubles. Which one is linear, which one is quadratic, which one breaks?',
        minWords: 150,
        scaffold: [
          'What exactly doubles?',
          'Which task grows faster than the scale?',
          'Where does coordination appear as a hidden cost?',
        ],
        criteria: [
          'Each process has an explicit growth model.',
          'Distinguishes production from coordination.',
          'Points to a concrete breaking point.',
        ],
      },
    ],
    links: [
      { node: 'networks', why: 'The topology of a network is a complexity decision about who can reach whom.' },
      { node: 'chaos', why: 'Sensitivity to initial conditions is another limit of prediction.' },
      { node: 'fracture', why: 'Systems fail at the point that was not measured, just like materials.' },
    ],
  },
  {
    id: 'networks',
    title: 'The network as a system',
    theme: 'technology',
    subtheme: 'networks',
    minutes: 12,
    tier: 'depth',
    thesis: 'A network is not the sum of its nodes: it is the pattern of who can reach whom.',
    claim: 'In a network, what is not connected does not exist, even if it works perfectly.',
    question: 'What becomes invisible because of the way your environment is connected?',
    units: [
      {
        id: 'degrees-paths-and-hubs',
        title: 'Degrees, paths and hubs',
        paragraphs: [
          'A network is described by its nodes and its connections. The number of connections of a node is its degree; the average distance between any two nodes is its diameter. Many real networks — friendships, scientific citations, airline routes — have surprisingly small diameters: six degrees of separation, three degrees between airports. The reason is the presence of hubs: a few nodes with a great many connections and many nodes with few.',
          'Barabasi and Albert showed that when new nodes connect preferentially to those that already have many connections, power-law degree distributions appear: there is no “typical” node. That has an important political consequence: a network is not democratic just because it is distributed. Most nodes have two or three connections and a few concentrate the traffic, the information or the brokerage power.',
        ],
        idea: 'In a network, position is worth more than size.',
        aside: 'The “strength of weak ties” (Granovetter): distant acquaintances bring new information; close friends tend to repeat the information you already have.',
        source: { label: 'Albert-Laszlo Barabasi & Reka Albert, “Emergence of Scaling in Random Networks” (1999); Mark Granovetter (1973)' },
      },
      {
        id: 'robustness-and-fragility',
        title: 'Robustness and fragility',
        paragraphs: [
          'Networks with hubs are robust against random failures: if nodes fall at random, they are almost certainly among the many with few connections, and the network remains connected. But they are fragile against targeted attacks: deactivating a few hubs is enough to fragment the system. That is the signature of the internet, of supply chains and of financial networks. The same property that makes them resistant to chance makes them vulnerable to strategy.',
          'Real systems also fail in cascades. When a node goes down, its load is redistributed among its neighbors, which can become overloaded and fall in turn. Blackouts and bank runs are cascades. Designing for robustness means identifying single points, adding redundancy and accepting that redundancy has a cost. There is no system without a point of failure; there is a system that knows which one it is and watches it.',
        ],
        idea: 'The same concentration that protects you from noise leaves you unprotected against the adversary.',
        aside: 'A “single point of failure” is not always a node: it can be a protocol, a person holding the knowledge, a certificate or a supplier.',
        source: { label: 'Albert-Laszlo Barabasi, Linked (2002); Duncan Watts, Six Degrees (2003)' },
      },
    ],
    exercises: [
      {
        id: 'draw-your-network',
        kind: 'writing',
        title: 'Draw your network',
        prompt:
          'Draw your network of people and resources: who gives you information, work, support or access. Identify hubs and bridges. Write what breaks if the most connected node disappears and what breaks if a bridge disappears.',
        minWords: 150,
        scaffold: [
          'Which nodes have the most connections?',
          'Which nodes connect groups that would otherwise never touch?',
          'On whom do you depend without a real alternative?',
        ],
        criteria: [
          'Distinguishes hub from bridge.',
          'Identifies a dependency without redundancy.',
          'Proposes a new connection and its cost.',
        ],
      },
      {
        id: 'single-point-of-failure',
        kind: 'practice',
        title: 'Single point of failure',
        prompt:
          'Identify a single point of failure in a system you use (your home, your work, your digital community). Describe the failure, the cascading impact and a possible redundancy. Write how much the redundancy would cost and who would pay for it.',
        minWords: 150,
        scaffold: [
          'What stops working if that fails?',
          'What alternatives exist today and why are they not used?',
          'Is the cost of redundancy lower than the cost of failure?',
        ],
        criteria: [
          'The point of failure is located precisely.',
          'Describes at least two steps of the cascade.',
          'The proposed redundancy is concrete and has a cost.',
        ],
      },
    ],
    links: [
      { node: 'algorithmic-complexity', why: 'Topology determines how much it costs to find something.' },
      { node: 'roman-system', why: 'Empires are networks with a center that concentrates decision-making.' },
      { node: 'attention-economy', why: 'Information networks compete for your attention as a scarce resource.' },
    ],
  },
  {
    id: 'fracture',
    title: 'Why things break',
    theme: 'technology',
    subtheme: 'materials',
    minutes: 12,
    tier: 'depth',
    thesis: 'Every material is full of cracks; engineering consists in deciding which ones will not grow.',
    claim: 'Glass is not fragile because it is weak: it is fragile because it has nowhere to spend the energy.',
    question: 'Where is the crack you are ignoring in your project?',
    units: [
      {
        id: 'stiffness-strength-and-toughness',
        title: 'Stiffness, strength and toughness',
        paragraphs: [
          'Three properties that are confused all the time. Stiffness (elastic modulus) measures how much a material deforms under load. Strength measures how much stress it endures before breaking or deforming permanently. Toughness measures how much energy it absorbs before fracturing. Glass is stiff and strong, but not very tough: it breaks without deforming almost at all. Steel is less stiff and far tougher: it stretches, it bends and it holds.',
          'The difference lies in how a crack propagates. In a brittle material, the energy of the stress concentrates at the tip of the crack and makes it advance. In a ductile material, part of that energy is dissipated by deforming the material around it, which slows the propagation. That is why a glass tumbler breaks all at once and an aluminum can dents: it is not that one is “stronger”, it is that one has fewer ways to spend the energy.',
        ],
        idea: 'Fragility is not weakness: it is a lack of mechanisms for dissipating energy.',
        aside: 'Stress concentration: a small hole in a plate can triple the local stress. That is why aircraft windows are oval.',
        source: { label: 'Michael Ashby & David Jones, Engineering Materials 1 (5th ed., 2018)' },
      },
      {
        id: 'fatigue-the-invisible-failure',
        title: 'Fatigue: the failure no one sees',
        paragraphs: [
          'A material can withstand a load once and break after a thousand much smaller loads. This is fatigue: the crack grows slowly with each cycle, until the resisting area is no longer enough. Bridges, aircraft and prostheses are designed by counting cycles, not only maximum loads. Periodic inspection exists because failure by fatigue is progressive and silent; by the time it is noticed, it is already too late.',
          'Engineering does not eliminate failure: it localizes it and makes it predictable. Safety factors, fuses, joints designed to break before the structure does, maintenance plans, all of that is “design for failure”. The mature question is not “Will it fail?”, but “How will it fail, when will we know, and what will it take down with it?”. A system that cannot fail in a controlled way fails catastrophically.',
        ],
        idea: 'Designing for failure is more honest than promising that it will not happen.',
        aside: 'Most famous structural accidents were not caused by a defective material, but by a load the model did not foresee or by an inspection that was never carried out.',
        source: { label: 'John D. Anderson, Fracture Mechanics (3rd ed., 2005); Henry Petroski, To Engineer Is Human (1985)' },
      },
    ],
    exercises: [
      {
        id: 'paper-test',
        kind: 'practice',
        title: 'Paper test',
        prompt:
          'Take a sheet of paper and make a prediction: where it will begin to tear if you pull from two opposite corners. Test it, document the result and explain the mechanism. Repeat with a small cut in the edge and compare.',
        minWords: 150,
        scaffold: [
          'Where does the stress concentrate?',
          'What difference does a previous cut make?',
          'Which property of the material explains the result?',
        ],
        criteria: [
          'The prediction is written before the test.',
          'The mechanism is explained in terms of stress and propagation.',
          'The case with and without an initial defect is compared.',
        ],
      },
      {
        id: 'designing-with-failure',
        kind: 'writing',
        title: 'Designing with failure',
        prompt:
          'Choose an object or system you use (a chair, an app, a work routine). Describe its three most likely failure modes, which one would be catastrophic and what redundancy or early signal you would add.',
        minWords: 180,
        scaffold: [
          'What load does it bear and what overloads it?',
          'What fails first and what does it take with it?',
          'What signal would warn you before the failure?',
        ],
        criteria: [
          'Distinguishes gradual failure from sudden failure.',
          'Identifies the catastrophic failure mode.',
          'Proposes a concrete redundancy or inspection.',
        ],
      },
    ],
    links: [
      { node: 'algorithmic-complexity', why: 'Software systems also fail at the point that was not measured.' },
      { node: 'sculpture-mass-void', why: 'Sculpture works with the real resistance and weight of matter.' },
      { node: 'entropy', why: 'Fracture is an irreversible process: energy dissipates and does not return.' },
    ],
  },
  {
    id: 'affordances',
    title: 'Form suggests the gesture',
    theme: 'technology',
    subtheme: 'interfaces',
    minutes: 12,
    tier: 'depth',
    thesis: 'An interface is good when it disappears: the user thinks about their intention, not about your design.',
    claim: 'If you have to explain your button, the button is wrong.',
    question: 'What forces you to think about a tool you use every day?',
    units: [
      {
        id: 'affordance-signifier-and-feedback',
        title: 'Affordance, signifier and feedback',
        paragraphs: [
          'James Gibson called affordance what an environment offers an organism: a flat, rigid surface offers the possibility of walking. Donald Norman carried the idea into design: a chair affords sitting, a knob affords turning, a touchscreen affords touching. The problem is that the possibility of acting is not always visible. A handle you have to push, a door you have to pull: the object permits the action, but it does not announce it.',
          'Norman distinguished the affordance from the signifier: the signal that indicates where and how to act. The bar of a door is a signifier; the color of a button, another. And feedback closes the circuit: after acting, something must confirm that the action happened. Without a signifier, the user guesses. Without feedback, the user does not know whether they got it right. Most confusing designs fail at one of those two points, not at aesthetics.',
        ],
        idea: 'The user does not fail: the design did not tell them what to do.',
        aside: 'A “Norman door” is the door with a push plate that only opens when pulled. It is a recurring joke because it is a signifier error, not a manufacturing one.',
        source: { label: 'Donald Norman, The Design of Everyday Things (1988; rev. ed. 2013); James J. Gibson, The Ecological Approach to Visual Perception (1979)' },
      },
      {
        id: 'the-cost-of-error',
        title: 'The cost of error',
        paragraphs: [
          'Preventing error is cheaper than correcting it. A form that does not let you submit invalid data is better than one that accepts it and then returns a generic message. But badly done prevention produces fatigue: unnecessary confirmations, disabled buttons without explanation, mandatory steps that add nothing. The practical rule is that every barrier must justify the cost of attention it imposes. If the error is reversible, an “undo” is enough.',
          'The “undo” is one of the best inventions of interfaces because it changes the relationship with risk: you can explore without fear. When it does not exist, the user becomes conservative and the system loses capabilities. Complexity does not disappear when the screen is simplified: it is transferred to the user or to the system. One button fewer can mean a new language that has to be learned. Hiding is not simplifying; it is moving the cost to another place.',
        ],
        idea: 'Every confirmation you add is a decision you take away from the user.',
        aside: 'The “complexity debt”: every option you add to an interface is paid for in all future screens and in all support questions.',
        source: { label: 'Alan Cooper, About Face (4th ed., 2014); Edward Tufte, The Visual Display of Quantitative Information (1983)' },
      },
    ],
    exercises: [
      {
        id: 'audit-a-door',
        kind: 'practice',
        title: 'Audit a door',
        prompt:
          'Find three everyday objects that have made you hesitate. For each one, diagnose: is the affordance, the signifier, the feedback or the mapping failing? Propose a minimal correction and explain what it costs.',
        minWords: 150,
        scaffold: [
          'What action does the object really allow?',
          'What signal tells you how to use it?',
          'What would happen if you changed only that signal?',
        ],
        criteria: [
          'Uses at least two concepts from the framework (affordance, signifier, feedback, mapping).',
          'The correction is minimal, not a total redesign.',
          'Acknowledges the cost of the correction.',
        ],
      },
      {
        id: 'your-recurring-friction',
        kind: 'writing',
        title: 'Your recurring friction',
        prompt:
          'Describe a friction that repeats in a tool you use every day. Quantify it: how many times a day, how many seconds, how many errors. Propose a design change and predict what side effect it would have.',
        minWords: 180,
        scaffold: [
          'What intention do you have when the friction occurs?',
          'Is it a problem of discovery, of memory or of confirmation?',
          'Which users would benefit and which would be harmed?',
        ],
        criteria: [
          'Quantifies the friction with a reasoned estimate.',
          'The diagnosis is about design, not about the attitude of the user.',
          'Predicts an unwanted side effect.',
        ],
      },
    ],
    links: [
      { node: 'fracture', why: 'A design also fails at the point where the effort of the user concentrates.' },
      { node: 'networks', why: 'The interface is the gateway into a network of services and data.' },
      { node: 'attention-economy', why: 'Every design decision competes for a fraction of attention.' },
    ],
  },
]
