// MGT 301 — Organizational Behavior. Professor Gunnar Stavnsbo, the Boardroom
// (the Guild Hall). Personality, perception and motivation; groups, teams and
// conflict; power, influence and culture; leading change and giving feedback —
// organizational behavior as it is taught today. Its stations: 0 the
// demonstration table (first impressions), 1 the boardroom table (Rashid, the
// team lead: power and influence), 2 the project wall (Delphine, the project
// coordinator: a stuck team, a change). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mgt301-1',
    title: 'Personality, perception and motivation',
    minutes: 13,
    goals: [
      'Describe a person with the Big Five without putting them in a box',
      'Name four perception errors that distort how we judge people',
      'Use expectancy theory and equity theory to explain a motivation problem',
    ],
    steps: [
      {
        say: 'Welcome back to the Boardroom. Most work problems are people problems. Today we look at what goes on inside people, starting with how we see them.',
        board: {
          title: 'MGT 301 · Lesson 1: People at work',
          lines: [
            'Personality: patterns, measured on a scale',
            'Perception: we judge from partial information',
            'Motivation: two theories you can apply',
            'Expectancy and equity',
          ],
        },
      },
      { say: 'In the factory I once moved a quiet man off the line for being “unmotivated.” He ran our best night crew a year later. I had misread him.' },
      {
        say: 'Start with personality. Most researchers use five traits, the Big Five. Each is a scale, so nobody is “a type.” Everyone sits somewhere on each.',
        board: {
          title: 'The Big Five',
          lines: [
            'Openness: curious, likes new ideas',
            'Conscientiousness: organized, dependable, driven',
            'Extraversion: energized by people, talkative',
            'Agreeableness: cooperative, trusting',
            'Neuroticism: prone to worry and stress',
          ],
        },
      },
      { say: 'Across many studies, conscientiousness is the trait most tied to job performance in almost every kind of work. The link is real, but modest.' },
      { say: 'Be careful with popular tests. The Myers-Briggs is widely used, but researchers doubt it as a hiring tool. Never decide a person’s future on a quiz.' },
      {
        check: {
          ask: 'A manager says, “Dev is an introvert, so he can’t lead a meeting.” What is wrong with this?',
          replies: [
            'Nothing. Introverts cannot lead',
            'Traits are scales and tendencies. They don’t decide what someone can do',
            'Introversion is not a real trait',
          ],
          right: 1,
          why: 'A trait shows what someone tends to prefer, not their limit. Many quiet people lead well, often by preparing and listening. Treating a tendency as a rule is a mistake.',
        },
      },
      { say: 'Now perception. We never see people directly. We see a slice of behavior, and the mind fills in the rest, quickly and often wrongly.' },
      {
        lab: {
          title: 'First impressions at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have two cards for you. Read each one and notice what your mind does.',
          steps: [
            {
              do: 'Read card A',
              see: 'It describes Alex: intelligent, industrious, impulsive, critical, stubborn, envious. Take a second to form a picture of Alex.',
            },
            {
              do: 'Read card B',
              see: 'It describes Blake with the same six words in the reverse order: envious, stubborn, critical, impulsive, industrious, intelligent. Form a picture of Blake.',
            },
            {
              do: 'Predict the effect',
              ask: 'In Solomon Asch’s 1946 experiment with lists like these, what did most people say?',
              replies: ['They judged Alex more favorably than Blake', 'They judged Alex and Blake the same', 'They judged Blake more favorably than Alex'],
              right: 0,
              why: 'The first traits set the tone and color how the rest are read. Same facts, different order, different person. First impressions weigh heavily.',
            },
            {
              do: 'Meet Jules’s late arrival',
              ask: 'Jules arrives ten minutes late to a meeting. Which thought is the fundamental attribution error?',
              replies: ['“He’s careless”, with no look at his situation', '“His train may have been delayed”', '“Let me ask what happened”'],
              right: 0,
              why: 'We tend to explain other people’s behavior by their character and underrate their situation. When we are late ourselves, we blame the traffic.',
            },
            {
              do: 'Try the fix',
              see: 'The cure is a habit. Before deciding who someone is, ask what else could explain what you saw. One question changes the first minute of the conversation.',
            },
          ],
          record: 'Describe a time you judged someone from one moment. List two other explanations you didn’t consider.',
          after: 'Everyone does this. Managers who know it can slow down before they decide.',
        },
      },
      { say: 'Two more errors. The halo effect: one strong trait colors everything. One great presentation, and people assume the person is great at all of it.' },
      { say: 'And the self-fulfilling prophecy. If you expect little from someone, you give them less help and less challenge, and they live down to it.' },
      {
        check: {
          ask: 'A manager believes a new hire is “not a star.” He gives her only easy tasks and no coaching. A year later she has done little. What happened?',
          replies: [
            'The manager read her correctly from day one',
            'A self-fulfilling prophecy: low expectations shaped what she could do',
            'The halo effect: he liked her too much',
          ],
          right: 1,
          why: 'His expectation changed how he treated her, and the treatment produced the result he predicted. The cure is to give the same chances to everyone and watch results, not impressions.',
        },
      },
      {
        say: 'Now motivation. Victor Vroom’s expectancy theory says motivation to try depends on three beliefs, and they multiply.',
        board: {
          title: 'Expectancy theory (Vroom, 1964)',
          lines: [
            'Expectancy: will my effort lead to good performance?',
            'Instrumentality: will performance lead to the reward?',
            'Valence: how much do I want the reward?',
            'Motivation ≈ E × I × V (each scored 0 to 1 here)',
            'Any one near zero kills the whole product',
          ],
        },
      },
      {
        say: 'Say a company promises a bonus for hitting a target. You believe you can hit it, you doubt they’ll pay, and you only half want it. The product is low.',
      },
      {
        solve: {
          title: 'Score a motivation problem',
          prompt: 'Jo believes extra effort will hit the target (E = 0.8). Jo thinks the bonus is paid only half the time after the target (I = 0.5). Jo values the bonus at V = 0.9. What is E × I × V?',
          answer: 0.36,
          tolerance: 0.005,
          hints: [
            'Multiply the three numbers. Do 0.8 × 0.5 first.',
            '0.8 × 0.5 = 0.40. Then 0.40 × 0.9 is the answer.',
          ],
          solution: '0.8 × 0.5 = 0.40. 0.40 × 0.9 = 0.36. The weak link is instrumentality (0.5). If the company made the bonus a firm promise (I = 1.0), the score would double to 0.72.',
          after: 'Fix the weakest of the three, not the strongest. Raising an already high number barely helps.',
        },
      },
      { say: 'The second theory is about fairness. Stacy Adams, in 1963, said people compare what they get for what they put in with what others get for theirs.' },
      {
        say: 'It is the ratio that matters, not the amount. When the ratios look unequal to us, we feel tension and try to fix it.',
        board: {
          title: 'Equity theory (Adams, 1963)',
          lines: [
            'My ratio: my outcomes ÷ my inputs (pay, praise ÷ hours, skill)',
            'Compare it with a coworker’s ratio',
            'If it feels unfair, people react:',
            'put in less effort, ask for more, change who they compare to,',
            'or leave',
          ],
        },
      },
      {
        check: {
          ask: 'Two analysts do the same work. Ana learns that Ben, with equal hours and results, is paid $8,000 more. Equity theory predicts Ana will most likely…',
          replies: [
            'Work harder to catch up',
            'Feel the ratio is unfair and may cut effort, ask for a raise, or start looking',
            'Feel nothing, since pay is private',
          ],
          right: 1,
          why: 'Her outcome-to-input ratio looks lower than his. People respond by reducing inputs, raising outcomes, reinterpreting the comparison, or leaving.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does expectancy theory multiply the three beliefs instead of adding them?',
          look: ['zero', 'any', 'weakest', 'product', 'reward'],
          model: 'If any one belief is near zero, effort makes no sense: the person doesn’t think they can perform, or doesn’t think the reward will follow, or doesn’t want it. A product goes to zero when any factor does. A sum would hide the weak link.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: see people as scales, not boxes, slow down before you judge, and find the weakest link in what drives them.' },
    ],
    recap: [
      'The Big Five are scales, not types. Conscientiousness is modestly tied to job performance in most jobs.',
      'Perception errors: the first-impression effect, the fundamental attribution error, the halo effect and self-fulfilling prophecies.',
      'Expectancy: motivation ≈ expectancy × instrumentality × valence. Fix the weakest link.',
      'Equity: people compare outcome-to-input ratios with others, and unfairness changes effort and loyalty.',
    ],
    words: [
      { term: 'Big Five', means: 'five trait scales: openness, conscientiousness, extraversion, agreeableness and neuroticism' },
      { term: 'attribution', means: 'the explanation we give for why someone acted as they did' },
      { term: 'fundamental attribution error', means: 'blaming another’s behavior on character while underrating the situation' },
      { term: 'halo effect', means: 'letting one good trait color your view of everything else about a person' },
      { term: 'self-fulfilling prophecy', means: 'an expectation that leads to behavior that makes it come true' },
      { term: 'expectancy theory', means: 'motivation depends on belief that effort leads to performance, performance to reward, and the reward is valued' },
      { term: 'equity theory', means: 'people compare their outcome-to-input ratio with others’ and act to remove unfairness' },
    ],
    homework: {
      deed: 'Score one task you keep putting off with E, I and V',
      how: 'Pick a task you are avoiding. Score it from 0 to 1: Expectancy (can I do it well if I try?), Instrumentality (will doing it well lead to the result I want?), Valence (how much do I want that result?). Find the lowest score. Write one action that would raise it, and do it today.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mgt301-2',
    title: 'Groups, teams and conflict',
    minutes: 13,
    goals: [
      'Describe how a new team develops and why arguing early is normal',
      'Diagnose a stuck team using goals, roles, process and relationships',
      'Choose a conflict style on purpose and open a hard conversation without blame',
    ],
    steps: [
      {
        say: 'Last lesson was the person. Now the group. Nearly all work is done in teams, and nearly every team gets stuck at some point.',
        board: {
          title: 'MGT 301 · Lesson 2: Groups and conflict',
          lines: [
            'Stages: forming, storming, norming, performing',
            'Traps: social loafing and groupthink',
            'Stuck? Check goals, roles, process, relationships',
            'Conflict: pick your style on purpose',
          ],
        },
      },
      { say: 'A group is people who work in the same area. A team is people who depend on each other for a common goal and answer for it together.' },
      {
        say: 'Bruce Tuckman described how teams usually grow. He published four stages in 1965 and added a fifth in 1977.',
        board: {
          title: 'Tuckman’s stages',
          lines: [
            'Forming: polite, unsure of roles',
            'Storming: disagreement over roles and methods',
            'Norming: rules, roles and trust settle in',
            'Performing: the team works smoothly',
            'Adjourning: the project ends and the team breaks up',
          ],
        },
      },
      { say: 'Storming is normal. A team that never disagrees is usually not at peace. It is silent, and its problems are underground.' },
      {
        check: {
          ask: 'A new project team spends its second week arguing about who leads and how decisions get made. Which stage is this?',
          replies: ['Forming', 'Performing', 'Storming'],
          right: 2,
          why: 'Open disagreement over roles and methods is storming. It is uncomfortable but useful. Clear rules and roles come out of it, and then the team can norm.',
        },
      },
      { say: 'Two traps come up in groups. Social loafing is when people put in less effort in a group than alone, because their share is hidden.' },
      { say: 'The old evidence is a rope pull from the 1880s: each person pulled less as the group grew. Part of that drop was poor coordination.' },
      {
        say: 'The fix is to make each person’s part visible and personal. Smaller groups, named tasks, and peer reviews all help.',
        board: {
          title: 'Reducing social loafing',
          lines: [
            'Name each person’s piece of the work',
            'Keep teams small',
            'Make contributions visible to the group',
            'Give a reason the task matters',
          ],
        },
      },
      { say: 'The second trap is groupthink, named by Irving Janis in 1972. A close group values agreement more than a realistic look at the facts.' },
      { say: 'Signs: no one voices doubts, dissenters feel pressure, everyone assumes all agree. The fix: the leader speaks last, and someone plays the doubter.' },
      {
        say: 'When a team is stuck, don’t guess. Richard Beckhard’s checklist goes in order: goals, roles, process, then relationships.',
        board: {
          title: 'Why is the team stuck? (GRPI)',
          lines: [
            'Goals: does everyone share the same target?',
            'Roles: is it clear who does and decides what?',
            'Process: how do we decide, meet, and hand off?',
            'Interpersonal: is there trust and honest talk?',
            'Check in this order: weak early layers break the rest',
          ],
        },
      },
      {
        lab: {
          title: 'Why is this team stuck?',
          at: 2,
          intro: 'Come over to the project wall. Delphine has four stalled teams on cards. For each one, find which layer of the checklist is broken.',
          steps: [
            {
              do: 'Read card one',
              ask: 'Half the team thinks the app is for students, the other half for staff. Both are working hard. Which layer?',
              replies: ['Goals', 'Roles', 'Interpersonal'],
              right: 0,
              why: 'They are not aiming at the same target. No process or friendship fix helps until the goal is shared.',
            },
            {
              do: 'Read card two',
              ask: 'Mia and Leo have both written the user guide. Nobody has tested the app. Which layer?',
              replies: ['Process', 'Roles', 'Goals'],
              right: 1,
              why: 'The goal is clear, but no one owns the testing and two people own the guide. It is a roles problem. Delphine would name one owner for each task.',
            },
            {
              do: 'Read card three',
              ask: 'Decisions get made in the hallway by whoever is there. People who miss the chat are surprised. Which layer?',
              replies: ['Goals', 'Interpersonal', 'Process'],
              right: 2,
              why: 'The team has no agreed way to decide. A weekly meeting with written decisions fixes it. Nobody is being unkind. The routine is missing.',
            },
            {
              do: 'Read card four',
              ask: 'Goals, roles and meetings are fine, but two members won’t speak to each other and others take sides. Which layer?',
              replies: ['Interpersonal', 'Process', 'Roles'],
              right: 0,
              why: 'The structure is sound, and the relationship is the break. Only now is a facilitated conversation the right tool.',
            },
          ],
          record: 'Think of a team you were on. Which layer broke first, and did anyone name it?',
          after: 'Start at goals. Most teams skip to blaming people when the break is earlier.',
        },
      },
      { say: 'Now conflict. Researchers split it in two. Task conflict is about the work, the ideas and the plan. Relationship conflict is personal.' },
      { say: 'Studies find relationship conflict usually hurts. Task conflict can help when there is trust, because it tests ideas before they cost money.' },
      {
        say: 'Kenneth Thomas and Ralph Kilmann described five ways to handle conflict. Each mixes pushing for your goal with caring about theirs.',
        board: {
          title: 'Five conflict styles',
          lines: [
            'Competing: your way (high self, low them)',
            'Accommodating: their way (low self, high them)',
            'Avoiding: step away (low, low)',
            'Compromising: split the gap (medium both)',
            'Collaborating: solve it together (high, high)',
          ],
        },
      },
      { say: 'No style is always right. Avoid a petty fight. Compete in an emergency. Compromise when time is short. Collaborate on what matters to both.' },
      { say: 'Fisher and Ury’s Getting to Yes says to look for interests, not positions. A classic story shows why: two sisters want the same orange.' },
      { say: 'One wants the juice, the other the peel for baking. Halving the orange is a compromise. Juice for one and peel for the other gives both everything.' },
      {
        check: {
          ask: 'Two coworkers want Friday off. One must catch a flight; the other just wants a long weekend that week. What should the manager do?',
          replies: [
            'Flip a coin',
            'Friday to the flyer, another long weekend to the other, since their interests differ',
            'Refuse both',
          ],
          right: 1,
          why: 'The positions look the same, but the interests differ. One needs Friday, the other needs any long weekend. Asking why finds a result that satisfies both.',
        },
      },
      {
        code: {
          title: 'Open a hard conversation',
          kind: 'write',
          prompt: 'A teammate, Sam, keeps missing handoff deadlines. Write 2 to 4 sentences to open a conversation: one specific example, how it affects the work, and a question that invites Sam’s side.',
          starter: 'Sam, you are always late.',
          tests: [
            { name: 'Gives a specific example (a date, a day, or a named task)', uses: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|last|this week|on the \\d+|\\d+(st|nd|rd|th)|report|handoff|draft)\\b', flags: 'i' },
            { name: 'Says how it affects the work or team', uses: '\\b(so we|which meant|because of|that meant|it means|leaves us|slowed|delayed|affects?)\\b', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Avoids “always” and “never”', lacks: '\\b(always|never)\\b', flags: 'i' },
            { name: 'Does not judge character', lacks: '\\b(lazy|careless|irresponsible|unreliable|selfish)\\b', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Name one real moment: “Last Thursday’s handoff came in at 5 PM.”',
            'Then the effect on the team, and end with a real question: “What’s getting in the way?”',
          ],
          solution: 'Sam, last Thursday’s handoff came in at 5 PM instead of noon, which meant I stayed late to finish the report. I want us both to hit the deadline. What is getting in the way, and what would help?',
          review: 'The professor looks for one specific event, the effect on the work, no label on Sam’s character, no “always” or “never”, and a real question. The tone should invite Sam to talk.',
          after: 'You described what happened, not who Sam is, and then you asked. People answer questions. They defend against labels.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to look for interests than to bargain over positions?',
          look: ['interests', 'positions', 'why', 'both'],
          model: 'A position is what someone says they want. An interest is why. Two different positions can sit on compatible interests, so asking why can uncover a deal that gives both sides what they need. Splitting the difference only gives each half.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: expect storming, diagnose in order from goals to relationships, and ask why before you bargain.' },
    ],
    recap: [
      'Teams go through forming, storming, norming and performing. Early disagreement is normal.',
      'Social loafing is cut by visible, personal tasks and small teams. Groupthink is cut by dissent and the leader speaking last.',
      'A stuck team: check goals, roles, process and relationships, in that order.',
      'Conflict styles: competing, accommodating, avoiding, compromising, collaborating. Look for interests, not positions.',
    ],
    words: [
      { term: 'team', means: 'people who depend on each other for a common goal and answer for it together' },
      { term: 'storming', means: 'the stage where a team argues over roles and methods' },
      { term: 'social loafing', means: 'putting in less effort in a group than you would alone' },
      { term: 'groupthink', means: 'a close group valuing agreement over a realistic look at the facts' },
      { term: 'task conflict', means: 'disagreement about the work, ideas and plans' },
      { term: 'relationship conflict', means: 'personal friction between people' },
      { term: 'interests vs. positions', means: 'why people want something, as opposed to what they say they want' },
    ],
    homework: {
      deed: 'Diagnose one real team with goals, roles, process, relationships',
      how: 'Pick a team you are on now or were on: a class project, club, job. Answer four questions in writing: Does everyone share the goal? Is it clear who does and decides what? How do we decide and hand off? Is there trust? Mark the weakest layer. Write one concrete fix and, if you can, try it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mgt301-3',
    title: 'Power, influence and culture',
    minutes: 13,
    goals: [
      'Name the five bases of power and see which one is in play',
      'Use influence principles honestly',
      'Read a culture by what it rewards, not by what it says',
    ],
    steps: [
      {
        say: 'Today: power, influence and culture. Three words people dodge. But every team has all three, so you might as well see them clearly.',
        board: {
          title: 'MGT 301 · Lesson 3: Power and culture',
          lines: [
            'Power: the ability to get others to act',
            'Five bases of power',
            'Influence: six principles',
            'Culture: what is rewarded, tolerated, ignored',
          ],
        },
      },
      { say: 'Power is the capacity to get other people to do something they might not otherwise do. It is not evil. You can use it well or badly.' },
      {
        say: 'John French and Bertram Raven listed five bases of power in 1959. Learn to spot which one is working in a room.',
        board: {
          title: 'The five bases of power',
          lines: [
            'Legitimate: from your position or title',
            'Reward: you can give things people want',
            'Coercive: you can punish',
            'Expert: you know what others need to know',
            'Referent: people like and admire you',
          ],
        },
      },
      { say: 'The first three come from the position. Expert and referent come from the person. Personal power tends to earn commitment; coercion earns compliance.' },
      {
        check: {
          ask: 'A senior engineer has no title over anyone, yet the VP always follows her view on design. Which base of power is this?',
          replies: ['Legitimate', 'Coercive', 'Expert', 'Reward'],
          right: 2,
          why: 'Her power comes from what she knows, not her position. Experts often have more real influence than their titles suggest.',
        },
      },
      { say: 'The org chart on the wall shows formal power: who reports to whom. Every team also has a second chart nobody draws: whom people listen to.' },
      {
        say: 'Influence is how you use power, or the lack of it, to move people. Robert Cialdini studied what makes people say yes. He named six principles.',
        board: {
          title: 'Cialdini’s six principles',
          lines: [
            'Reciprocity: people repay favors',
            'Commitment: people stay consistent with what they said',
            'Social proof: people follow what others do',
            'Liking: people agree with those they like',
            'Authority and scarcity: expertise, and what is rare',
          ],
        },
      },
      { say: 'These work, and so they can be abused. The test is honesty. Using scarcity because stock really is low is fair. Inventing a deadline is manipulation.' },
      {
        lab: {
          title: 'Power and influence at the boardroom table',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has a few real situations. For each, tell me which base of power or which principle is at work.',
          steps: [
            {
              do: 'Case 1',
              ask: 'Rashid’s manager says, “As your director, I’m telling you to finish this by Friday.” Which base?',
              replies: ['Legitimate power', 'Referent power', 'Expert power'],
              right: 0,
              why: 'She is using the authority of her position. It works as long as people accept the position as rightful.',
            },
            {
              do: 'Case 2',
              ask: 'A teammate everyone admires asks for help on Saturday and gets six volunteers. Which base?',
              replies: ['Coercive power', 'Referent power', 'Reward power'],
              right: 1,
              why: 'People help because they like and respect her. That is referent power, and it comes from the person, not the title.',
            },
            {
              do: 'Case 3',
              ask: 'Before asking for budget, Rashid helps another team with a late project. They later back his request. Which principle?',
              replies: ['Scarcity', 'Reciprocity', 'Authority'],
              right: 1,
              why: 'A favor creates a sense of obligation. Offered honestly it builds a relationship. Offered only to collect later, it turns into manipulation.',
            },
            {
              do: 'Case 4',
              ask: 'A sales rep tells a customer, “Only two left, and the price goes up tomorrow.” Stock is plentiful and the price is fixed. What is this?',
              replies: ['Honest scarcity', 'Reward power', 'False scarcity, which is manipulation'],
              right: 2,
              why: 'Scarcity is a fair principle only when it is true. A made-up shortage uses the principle against the customer and breaks trust when found out.',
            },
          ],
          record: 'Which base of power do you have in a group you belong to? Which could you build?',
          after: 'Notice how often the strongest influence is personal power used honestly.',
        },
      },
      { say: 'Now culture. Edgar Schein, who studied it for decades, said it works on three levels. The top is what you can see. The deepest is what nobody says.' },
      {
        say: 'To read a culture, look for the gaps between what a place says and what it actually does. The gap shows the real values.',
        board: {
          title: 'Schein’s three levels of culture',
          lines: [
            'Artifacts: what you can see: dress, space, rituals',
            'Espoused values: what the place says it believes',
            'Basic assumptions: what is really taken for granted',
            'Read the gap between level 2 and level 3',
          ],
        },
      },
      { say: 'A poster says “Safety first.” The supervisor praises the crew that hits its numbers, not the one that stopped to fix a guard. Which is the culture?' },
      { say: 'The culture is what gets rewarded, tolerated and ignored. The poster is decoration. People copy the supervisor within a week.' },
      {
        check: {
          ask: 'A company says it values work-life balance. The people who are promoted are those who reply to email at midnight. What does the culture really value?',
          replies: [
            'Work-life balance, as stated on the website',
            'Visible availability, shown by who gets promoted',
            'Neither. Culture can’t be read from behavior',
          ],
          right: 1,
          why: 'What gets rewarded shows what is really valued. The stated value is a belief. The promotion pattern is evidence.',
        },
      },
      { say: 'Cultures have subcultures. A night shift can differ from a day shift, sales from engineering. When you join a team, find out which one you are in.' },
      {
        code: {
          title: 'Read a culture',
          kind: 'write',
          prompt: 'Think of a team, job or club you know. In 3 to 6 sentences name one visible artifact, one stated value, and one thing that is really rewarded or tolerated. Say what the real culture is.',
          starter: 'At ',
          tests: [
            { name: 'Names a visible artifact or ritual', uses: '\\b(artifact|poster|uniform|dress|ritual|meeting|office|logo|apron|slogan|tradition|sign)\\b', flags: 'i' },
            { name: 'Names a stated value', uses: '\\b(stated|said|claimed|value|values|slogan|policy|promise)\\b', flags: 'i' },
            { name: 'Names what is really rewarded or tolerated', uses: '\\b(rewarded|tolerated|ignored|praised|promoted|punished|actually|really)\\b', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Between 45 and 130 words', words: [45, 130] },
          ],
          hints: [
            'Start with something you could photograph: a sign, a uniform, a weekly ritual.',
            'Then say what the place claims to value, and what it really rewards. If they differ, that is the finding.',
          ],
          solution: 'At my old restaurant job, the visible artifacts were a poster that said “Guests first” and the aprons with name tags we all wore. The stated value was service. What was really rewarded was speed, because the manager praised the fastest table turns and ignored complaints about rushed guests. So the real culture was speed, and the poster was decoration.',
          review: 'The professor looks for a real artifact, a stated value, and evidence of what is actually rewarded or tolerated. A thoughtful answer notices if they differ.',
          after: 'That gap is what a new hire learns in the first week. Now you can see it on purpose.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is what a place rewards a better guide to its culture than what it says?',
          look: ['rewarded', 'behavior', 'copy', 'say'],
          model: 'People learn what counts by watching what gets praised, promoted and ignored. Words are cheap and posters are easy. Behavior that is rewarded gets repeated, so it becomes the real culture.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: know which power is in the room, use influence honestly, and read culture from what is rewarded.' },
    ],
    recap: [
      'The five bases of power: legitimate, reward, coercive, expert and referent. Personal power tends to earn commitment.',
      'Cialdini’s six principles of influence work; they are fair when true and manipulative when faked.',
      'Culture has three levels: artifacts, espoused values and basic assumptions.',
      'Read culture from what gets rewarded, tolerated and ignored. Say-versus-do gaps show the real values.',
    ],
    words: [
      { term: 'power', means: 'the capacity to get others to act in ways they might not otherwise' },
      { term: 'legitimate power', means: 'power that comes from a formal position or title' },
      { term: 'expert power', means: 'power that comes from knowledge others need' },
      { term: 'referent power', means: 'power that comes from being liked and admired' },
      { term: 'reciprocity', means: 'the tendency to repay favors, one of Cialdini’s principles' },
      { term: 'organizational culture', means: 'the shared assumptions, values and habits that shape how people act' },
      { term: 'artifact', means: 'in Schein’s model, the visible things in a culture, such as dress, space and rituals' },
    ],
    homework: {
      deed: 'Read the power and culture of one group you belong to',
      how: 'Choose a team, class or club. Write three lines: who has which base of power (name at least two people and the base), and which of Cialdini’s principles you have seen used. Then write a short culture reading: one artifact, one stated value, and what is actually rewarded. Note one surprise.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mgt301-4',
    title: 'Leading change and giving feedback',
    minutes: 13,
    goals: [
      'Walk through John Kotter’s eight steps and spot the one a change skipped',
      'Give feedback in the Situation, Behavior, Impact form',
      'Receive feedback without defending',
    ],
    steps: [
      {
        say: 'Last lesson of the term. Leading change and giving feedback. Both are conversations people avoid, and both are most of what leaders do.',
        board: {
          title: 'MGT 301 · Lesson 4: Change and feedback',
          lines: [
            'Many changes fail because a step was skipped',
            'Kotter’s eight steps',
            'Feedback: Situation, Behavior, Impact',
            'Receiving feedback is a skill too',
          ],
        },
      },
      { say: 'In MGT 201 you saw Lewin’s three stages. Today’s map is more detailed. It comes from John Kotter, a Harvard professor who studied companies in change.' },
      {
        say: 'He wrote it up in 1995 in an article on why transformations fail. Failed changes, he found, usually skipped a step or quit too soon.',
        board: {
          title: 'Kotter’s eight steps (1)',
          lines: [
            '1. Create urgency: show why change must happen now',
            '2. Build a guiding coalition of people with influence',
            '3. Form a clear vision and a plan',
            '4. Enlist a volunteer army: invite many to help',
          ],
        },
      },
      {
        say: 'The next four turn the plan into habit.',
        board: {
          title: 'Kotter’s eight steps (2)',
          lines: [
            '5. Remove barriers: old rules, tools, fears',
            '6. Generate short-term wins and show them off',
            '7. Sustain acceleration: don’t declare victory yet',
            '8. Anchor the change in culture: how we do things now',
          ],
        },
      },
      { say: 'Steps one to four roughly line up with Lewin’s unfreezing. Five to seven are the change itself. Step eight is refreezing, in Lewin’s terms.' },
      { say: 'Kotter warned against declaring victory too soon. One win feels like the end. The old habits are still there, and they return.' },
      {
        check: {
          ask: 'A manager announces a new system on Monday and starts training the next day. What did she most likely skip?',
          replies: ['Step 8, anchoring it in the culture', 'Steps 1 and 2: urgency and a guiding coalition', 'Step 6, short-term wins'],
          right: 1,
          why: 'She went straight to the change. People haven’t heard why it matters and she has no allies. That is why announcements alone so often fail.',
        },
      },
      {
        lab: {
          title: 'A small change at the project wall',
          at: 2,
          intro: 'Come over to the project wall. Delphine wants the team to stop emailing status and update the wall instead. Let’s see which step she is on.',
          steps: [
            {
              do: 'Watch her first move',
              ask: 'She shows last month’s lost task: nobody saw it slip until the client called. Which Kotter step is that?',
              replies: ['Create urgency', 'Form a vision', 'Anchor the change'],
              right: 0,
              why: 'She makes the problem real and recent so that the change feels necessary. A true story beats a slide full of numbers.',
            },
            {
              do: 'Watch her second move',
              ask: 'She asks Rashid and two respected teammates to use the wall first. Which step?',
              replies: ['Generate short-term wins', 'Remove barriers', 'Build a guiding coalition'],
              right: 2,
              why: 'A change led by one person is easy to ignore. Respected allies make it credible.',
            },
            {
              do: 'Watch two weeks pass',
              ask: 'The wall catches a late card early and Delphine mentions it at the Monday meeting. Which step?',
              replies: ['Short-term win', 'Urgency', 'Vision'],
              right: 0,
              why: 'A visible early success proves the change works and keeps the doubters from drifting off.',
            },
            {
              do: 'Watch month two',
              ask: 'Delphine decides it’s done and stops checking. By March the team is back to email. Which mistake?',
              replies: ['Poor vision', 'Declaring victory too soon', 'Too many volunteers'],
              right: 1,
              why: 'The habit hadn’t yet become “how we do things.” She let up at step seven and never reached step eight. Changes need follow-up until they are normal.',
            },
          ],
          record: 'Pick one change you want in a group. Which of the eight steps will be hardest, and why?',
          after: 'Delphine tells me she now adds a review to the calendar for six months out. Steps seven and eight need a date.',
        },
      },
      { say: 'Change runs on feedback, so let’s turn to it. Feedback is information about what someone did and what it caused. It isn’t a verdict on them.' },
      { say: 'Most bad feedback is vague or about character. “You’re not a team player.” That gives a person nothing to change and plenty to defend.' },
      {
        say: 'A simple, tested pattern comes from the Center for Creative Leadership. It has three parts.',
        board: {
          title: 'Situation, Behavior, Impact (SBI)',
          lines: [
            'Situation: when and where, in this specific case',
            'Behavior: what you saw or heard, with no judgment',
            'Impact: what it did to the work, you or the team',
            'Then stop and listen',
            'Use it for praise as well as concerns',
          ],
        },
      },
      {
        say: 'Compare. “You’re careless.” Versus: “In Tuesday’s client call, you quoted last year’s price. The client noticed, and I had to correct it.”',
      },
      {
        check: {
          ask: 'Which of these is feedback in SBI form?',
          replies: [
            'You never prepare for meetings',
            'In today’s 10 AM review you lacked the numbers, and the team waited twenty minutes',
            'You need to show more initiative',
            'Good job lately, keep it up',
          ],
          right: 1,
          why: 'The second names the situation, a behavior anyone could have seen, and its impact. The others are labels or are too vague to act on.',
        },
      },
      { say: 'Timing matters. Give feedback soon, while both of you remember. Give concerns in private. Praise can be public if the person is comfortable with that.' },
      { say: 'Receiving is hard too. Breathe, ask for one example, say thanks, and don’t defend on the spot. You can decide later what to keep.' },
      {
        code: {
          title: 'Write SBI feedback',
          kind: 'write',
          prompt: 'Your teammate Priya ran Monday’s team meeting well: she kept it to 20 minutes and ended with a written list of owners. Write 2 to 4 sentences of praise in SBI form.',
          starter: 'Priya, nice job.',
          tests: [
            { name: 'Names the situation (when or where)', uses: '\\b(Monday|in the|during|at the|today|this morning|last week|meeting)\\b', flags: 'i' },
            { name: 'Names what she did', uses: '\\b(kept|ended|wrote|listed|finished|stopped|started|ran|named|sent)\\b', flags: 'i' },
            { name: 'Names the impact', uses: '\\b(so we|because|which (meant|let|helped)|that (meant|helped|let)|as a result|everyone knew|made it)\\b', flags: 'i' },
            { name: 'Avoids vague praise words', lacks: '\\b(nice job|good job|great job|amazing|awesome|keep it up)\\b', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'Between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Start with when: “In Monday’s team meeting…”',
            'Then exactly what Priya did, and what it led to: “…which meant everyone knew who owned what.”',
          ],
          solution: 'Priya, in Monday’s team meeting you kept to 20 minutes and ended with a written list of owners. Because of that, everyone left knowing their next step and I didn’t have to chase anyone afterward. Thank you for running it that way.',
          review: 'The professor looks for the three parts: a specific situation, the behavior itself, and its effect. Vague praise should be replaced with facts.',
          after: 'Praise in SBI form tells a person exactly what to repeat. That is what makes it worth more than “good job.”',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is feedback about a behavior easier to use than feedback about a person?',
          look: ['behavior', 'change', 'defend', 'character', 'specific'],
          model: 'A person can change a behavior, but a label about character feels like an attack, so people defend. Naming a specific moment and its effect gives a clear action to repeat or fix.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: build change step by step to the end, and when you give feedback, say the situation, the behavior and the impact.' },
    ],
    recap: [
      'Kotter’s eight steps run from urgency and a coalition to short-term wins and anchoring in culture.',
      'A classic failure is declaring victory too soon, before the change is how things are done.',
      'SBI feedback names the situation, the behavior and the impact, then stops and listens.',
      'Give feedback soon, give concerns in private, and receive it by asking for an example, not defending.',
    ],
    words: [
      { term: 'guiding coalition', means: 'a group of influential people who lead a change together' },
      { term: 'short-term win', means: 'an early, visible success that shows the change is working' },
      { term: 'anchoring', means: 'in Kotter’s eighth step, making the change part of the culture' },
      { term: 'SBI', means: 'Situation, Behavior, Impact: a three-part form for feedback' },
      { term: 'feedback', means: 'information about what someone did and what it caused' },
    ],
    homework: {
      deed: 'Give one piece of feedback in SBI form to a real person',
      how: 'Choose someone you work or study with and something they did well, or one concern. Write one SBI sentence set: the situation, what they did, and the impact. Say it in person or send it the same day. If it was a concern, then stop and listen to their side. Write down how it went.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A manager wants to hire for one trait that tends to predict performance in almost every kind of job. According to Big Five research, which trait fits best?',
    replies: ['Openness', 'Extraversion', 'Conscientiousness', 'Agreeableness'],
    right: 2,
    why: 'Across many studies, conscientiousness (organized, dependable, driven) is the trait most consistently tied to job performance. The link is modest, not a guarantee.',
  },
  {
    ask: 'A rep believes she will hit quota (E = 0.9) and wants the bonus (V = 0.9), but the plan never paid out last year (I = 0.2). Which is the weak link?',
    replies: ['Expectancy', 'Valence', 'None, since two of three are high', 'Instrumentality'],
    right: 3,
    why: 'E × I × V is about 0.16, held down by the 0.2. She doesn’t believe performance leads to the reward. Fixing the payout rule would help far more than a bigger bonus.',
  },
  {
    ask: 'Pat learns that a coworker who does the same job with the same results earns more. Pat starts leaving early. Which theory best explains this?',
    replies: ['Equity theory', 'Herzberg’s theory', 'Expectancy theory', 'Social loafing'],
    right: 0,
    why: 'Pat compared outcome-to-input ratios and found them unfair, and reduced inputs. That is exactly what equity theory predicts.',
  },
  {
    ask: 'A close-knit board approves a plan in ten minutes. A member later admits she had doubts but didn’t speak because everyone seemed to agree. What is the best fix?',
    replies: [
      'Have the leader speak first so the group follows',
      'Assign someone to argue the other side, and let the leader speak last',
      'Skip meetings and decide alone',
      'Only invite people who agree',
    ],
    right: 1,
    why: 'This is groupthink. A named doubter makes dissent safe, and the leader speaking last avoids setting the answer for everyone else.',
  },
  {
    ask: 'Everyone agrees the team’s goal is to launch in June. Two people have each written the same section while no one tested the product. Which layer of the GRPI check is broken?',
    replies: ['Goals', 'Interpersonal', 'Roles', 'Process'],
    right: 2,
    why: 'The goal is shared, but it is unclear who owns what. Duplicate work and missing work are the signs of a roles problem.',
  },
  {
    ask: 'Two managers each need a lab on the same afternoon, but one only needs it for one hour. They split the afternoon in half, and both end up short. Which conflict style is that?',
    replies: ['Collaborating', 'Avoiding', 'Competing', 'Compromising'],
    right: 3,
    why: 'Splitting the difference is compromising. Asking why each needed the lab (interests) might have shown a better schedule that left both with what they needed.',
  },
  {
    ask: 'A head nurse has no authority to hire or fire, but every nurse follows her call on difficult cases. Which base of power is this most clearly?',
    replies: ['Legitimate power', 'Expert power', 'Coercive power', 'Reward power'],
    right: 1,
    why: 'Her influence comes from her knowledge and judgment. It does not come from title, punishments or rewards.',
  },
  {
    ask: 'A company says “we value people.” It has laid off staff twice without notice, and managers who hit costs get promoted. What is the real culture?',
    replies: ['Valuing people, as stated', 'No culture at all', 'Valuing cost control over people', 'Equal weight on both'],
    right: 2,
    why: 'Culture shows in what is rewarded and tolerated. The promotions and the layoffs are the evidence. The stated value is only what the company says.',
  },
  {
    ask: 'A company announces a big reorganization and starts training the next day. Staff have heard nothing about why. Which of Kotter’s steps was most likely skipped?',
    replies: [
      'Create urgency and build a guiding coalition',
      'Generate short-term wins',
      'Anchor the change in the culture',
      'Sustain acceleration',
    ],
    right: 0,
    why: 'Nobody knows why the change is needed and no respected leaders are on board. Skipping the early steps is a classic reason change efforts stall.',
  },
  {
    ask: 'Which sentence is best feedback in the Situation, Behavior, Impact form?',
    replies: [
      'You are not a team player',
      'In yesterday’s stand-up you interrupted Lena twice, and she stopped sharing her update',
      'Please show more initiative',
      'You were great this week',
    ],
    right: 1,
    why: 'It names the situation (yesterday’s stand-up), a behavior anyone could observe (interrupting twice) and the impact (Lena stopped). The others are labels or too vague.',
  },
];
