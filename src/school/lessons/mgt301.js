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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mgt301-5',
    title: 'Motivation cases: find the weak link',
    minutes: 13,
    goals: [
      'Score a real motivation problem and name its weakest link',
      'Pick the fix that matches the weak link instead of a pep talk',
      'Turn a vague goal into a specific, challenging one with feedback',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you theories. This unit is practice: messy cases, one at a time, until you can handle them without me.',
        board: {
          title: 'MGT 301 · Practice: motivation cases',
          lines: [
            'Cases are messy. People are not tidy numbers.',
            'Method: who, what behavior, which link is weakest',
            'Then fix that link, not the loudest one',
            'Then check fairness and goals',
          ],
        },
      },
      { say: 'Here is the method I used on factory floors. Three steps, in order. It keeps you from lecturing people who need something else.' },
      {
        say: 'Step one is to name the behavior you want and the person. “Morale is low” is not a case. “Priya has stopped closing tickets after 3 PM” is a case.',
        board: {
          title: 'The case method',
          lines: [
            '1. Name the person and the exact behavior',
            '2. Score E, I and V from what they say, not what you guess',
            '3. Fix the lowest score first',
            '4. Check fairness (equity) and the goal itself',
          ],
        },
      },
      { say: 'Worked case. Priya is a support rep. The team bonus depends on a customer satisfaction score. She knows how to do the job, so expectancy is high: 0.9.' },
      { say: 'But the survey goes out only after escalated tickets, so she thinks it reflects luck, not her work. Instrumentality: 0.4. Small bonus, valence: 0.5.' },
      { say: 'Multiply: 0.9 × 0.4 × 0.5 is 0.18. The weak link is instrumentality. She does not believe her work drives the score.' },
      {
        check: {
          ask: 'Which fix best matches Priya’s weak link?',
          replies: [
            'A speech about how much the team believes in her',
            'Send the survey after every ticket so the score reflects her work',
            'Training on the ticket software she already uses well',
          ],
          right: 1,
          why: 'Her problem is that the score does not reflect her effort. Fixing the measurement raises instrumentality. A pep talk aims at expectancy, which was already 0.9.',
        },
      },
      { say: 'Now you try one. Marcus is a new technician. He wants a promotion, and he trusts that good repairs will lead to it. But the equipment is new to him.' },
      {
        solve: {
          title: 'Marcus’s motivation score',
          prompt: 'Marcus rates E = 0.6 (he is unsure he can do the new repairs well), I = 0.9 (good work gets noticed here) and V = 0.8 (he wants the promotion). What is E × I × V?',
          answer: 0.432,
          tolerance: 0.005,
          hints: [
            'Multiply 0.6 × 0.9 first.',
            '0.6 × 0.9 = 0.54. Then 0.54 × 0.8 gives the answer.',
          ],
          solution: '0.6 × 0.9 = 0.54. 0.54 × 0.8 = 0.432. The weak link is expectancy (0.6), so the fix is training or a mentor on the new repairs, not a bigger promotion promise.',
          after: 'Notice the fix is a skill, not a reward. Different weak links need different tools.',
        },
      },
      { say: 'Now goals. Edwin Locke and Gary Latham spent decades on this. Specific, challenging goals beat “do your best,” if the person accepts the goal.' },
      {
        say: 'Four conditions make a goal work. Notice that a goal handed down with no buy-in and no feedback often does little.',
        board: {
          title: 'Goal setting (Locke and Latham)',
          lines: [
            'Specific: a number or a clear finish line',
            'Challenging but possible: a stretch, not a fantasy',
            'Accepted: the person agrees it is fair',
            'Feedback: they can see progress along the way',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal for a sales rep follows the four conditions best?',
          replies: [
            'Do your best this quarter',
            'Triple your sales by Friday; the boss has decided',
            'Book 12 demos by the 30th, agreed with you, tracked on a shared sheet',
          ],
          right: 2,
          why: 'It is specific, reachable, agreed and tracked. “Do your best” is vague. A tripled number set without agreement is likely to be rejected, and then it motivates nobody.',
        },
      },
      { say: 'Equity needs practice too. People compare ratios, so a bigger paycheck can still feel unfair. Work it through with numbers.' },
      {
        solve: {
          title: 'Whose ratio is lower?',
          prompt: 'Dee earns $1,400 a week for 40 hours. Eli earns $1,500 a week for 50 hours. Counting only pay and hours, how many dollars more per hour does Dee earn than Eli?',
          answer: 5,
          unit: 'dollars an hour',
          hints: [
            'Divide each weekly pay by its hours.',
            'Dee: 1,400 ÷ 40 = 35. Eli: 1,500 ÷ 50 = 30. Subtract.',
          ],
          solution: 'Dee: 1,400 ÷ 40 = $35 an hour. Eli: 1,500 ÷ 50 = $30 an hour. Dee earns $5 more per hour even though Eli’s total is bigger. Eli may feel the ratio is unfair.',
          after: 'Real inputs also include skill and experience, so ask before you decide anyone is underpaid.',
        },
      },
      { say: 'Four mistakes I see again and again. Read them and think about which one you make.' },
      {
        say: 'Most come from skipping step two. We guess at what is going on inside people instead of asking them.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Guessing scores instead of asking the person',
            'Fixing the strongest link (a bigger bonus)',
            'One fix for everyone on the team',
            'Setting a hard goal with no feedback or buy-in',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you ask the person for their scores instead of guessing?',
          look: ['ask', 'guess', 'different', 'inside', 'perception'],
          model: 'Motivation lives in what the person believes, and I cannot see that. Two people in the same job can score the same reward very differently. A guess will often aim the fix at the wrong link, so I ask first.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: name the behavior, ask for the scores, fix the lowest link, and give goals that are specific, agreed and tracked.' },
    ],
    recap: [
      'Case method: name the person and behavior, score E, I and V from their own words, fix the lowest link.',
      'The fix must match the link: measurement for instrumentality, training for expectancy, a better reward for valence.',
      'Good goals are specific, challenging but possible, accepted by the person, and come with feedback.',
      'Equity is about ratios, so a higher total can still feel unfair. Ask before you assume.',
    ],
    words: [
      { term: 'weak link', means: 'the lowest of the three scores (E, I and V), which holds the whole product down' },
      { term: 'instrumentality', means: 'belief that good performance will actually lead to the reward' },
      { term: 'goal setting', means: 'a theory that specific, challenging, accepted goals with feedback raise performance' },
      { term: 'buy-in', means: 'real agreement by the person that a goal is fair and worth pursuing' },
      { term: 'outcome-to-input ratio', means: 'what a person gets divided by what they put in, used to judge fairness' },
    ],
    homework: {
      deed: 'Interview one person about a goal and find their weak link',
      how: '1. Ask a friend, classmate or coworker (who agrees) to tell you about a goal they are working on.\n2. Ask three questions and have them score each 0 to 10: Can you do it if you try? Will doing it lead to the result you want? How much do you want that result?\n3. Find the lowest score.\n4. Write half a page: the three scores, the weak link, and one fix that matches it.\n5. Offer the fix as a suggestion, not an order.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mgt301-6',
    title: 'Fixing a stuck team, case by case',
    minutes: 14,
    goals: [
      'Find the earliest broken layer when a team has more than one problem',
      'Match each team trap, such as loafing or silence, to a fix that fits',
      'Write a short team working agreement that covers goal, roles and decisions',
    ],
    steps: [
      {
        say: 'Last unit you learned to check goals, roles, process and relationships. Real teams are messier. Today we practice on cards from Delphine’s wall.',
        board: {
          title: 'MGT 301 · Practice: stuck teams',
          lines: [
            'Real teams often break in two places at once',
            'Rule: fix the earliest broken layer first',
            'Match the trap to the fix',
            'End with a written team agreement',
          ],
        },
      },
      { say: 'Why earliest first? Because a later fix sits on top of an earlier break. Friendly meetings do not help a team with two different goals.' },
      { say: 'Think of a house. If the foundation is cracked, you can repaint the walls all day. Goals are the foundation, and relationships are the paint.' },
      {
        say: 'The usual mistake is to blame a person. When a team stalls, ask what in the setup makes this behavior likely. Fix the setup, then judge the person.',
        board: {
          title: 'Stuck team checklist',
          lines: [
            'Goals: same target, in the same words?',
            'Roles: one owner per task, one decider per decision?',
            'Process: meetings, handoffs, a written record?',
            'Relationships: can people disagree and be heard?',
          ],
        },
      },
      {
        check: {
          ask: 'A team’s goal is unclear, and two members also dislike each other. Where do you start?',
          replies: [
            'With the goal, since the later layers rest on it',
            'With a conversation between the two, since conflict is urgent',
            'With meetings, since process fixes everything',
          ],
          right: 0,
          why: 'An unclear goal makes everything else fight. When the goal is shared, part of the friction often fades, and the rest is easier to see. Start at the earliest layer.',
        },
      },
      {
        lab: {
          title: 'Four stuck teams at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has four cards. Each team is stuck in a different way. Decide which layer or trap it is, and what to do.',
          steps: [
            {
              do: 'Read card one',
              ask: 'The goal says “improve customer happiness.” Two members measure survey scores, two measure reply speed. They argue weekly. First fix?',
              replies: ['Agree one measurable goal in writing', 'Move one member to another team', 'Add a second weekly meeting'],
              right: 0,
              why: 'The team is aiming at two targets. Until one measurable goal is written and agreed, the arguing will continue whoever is on the team.',
            },
            {
              do: 'Read card two',
              ask: 'Meetings run two hours with no notes, and the same issue returns every week. What is the cheapest first fix?',
              replies: ['A team dinner', 'End each meeting with decisions, owners and dates, sent in writing', 'Replace the team lead'],
              right: 1,
              why: 'The team has no record, so decisions evaporate. A written list of decisions, owners and dates is a small process change that often fixes this at once.',
            },
            {
              do: 'Read card three',
              ask: 'A group project gets one grade for all. One member does almost nothing, and nobody can see who did what. Which fix fits?',
              replies: ['A louder reminder email', 'Name each person’s piece and add a short weekly progress check', 'Give everyone a talk on teamwork'],
              right: 1,
              why: 'This is social loafing. Contributions are hidden, so effort drops. Naming each person’s piece and making progress visible removes the hiding place.',
            },
            {
              do: 'Read card four',
              ask: 'A junior engineer spotted an error but stayed silent. The last time she spoke, the lead sighed. Which layer is broken?',
              replies: ['Goals', 'Relationships: people do not feel safe to speak', 'Roles'],
              right: 1,
              why: 'Amy Edmondson calls the missing ingredient psychological safety: the belief that you can speak up without being punished. A leader who thanks people for bad news builds it.',
            },
          ],
          record: 'Which of these four have you seen? What was the first sign?',
          after: 'Notice how few fixes were about the people. Most were about the setup around them.',
        },
      },
      { say: 'Amy Edmondson studied hospital teams. Those with better leaders reported more mistakes, and she argued it was because they felt safe to.' },
      {
        say: 'A leader can build it with three habits. They are small, and people notice them within weeks.',
        board: {
          title: 'Building psychological safety',
          lines: [
            'Ask questions: “What am I missing?”',
            'Admit your own mistakes out loud',
            'Thank anyone who brings bad news',
            'Never punish the messenger',
          ],
        },
      },
      { say: 'Say it plainly: “Thanks for telling me. I would rather hear it now than later.” Those words cost nothing and change what people tell you next time.' },
      { say: 'Next, groupthink in practice. The signs are silence and quick agreement. Your tools are to speak last and to name one person to argue the other side.' },
      {
        check: {
          ask: 'A team approves a plan in five minutes with no questions. Which move by the leader is most useful?',
          replies: [
            'Praise the team for agreeing so fast',
            'Skip the next meeting to save time',
            'Ask each person to name one risk before the vote, with the leader going last',
          ],
          right: 2,
          why: 'Fast agreement can hide unspoken doubt. Asking each person for a risk makes dissent normal, and the leader going last keeps the boss’s view from steering the room.',
        },
      },
      { say: 'Good teams write down how they work. It is called a team working agreement. It is short, and the team writes it together.' },
      { say: 'Writing it together matters. A page a leader hands down is a rule. A page the team drafts is a promise they made to each other.' },
      {
        say: 'It is not a rule book. It names the goal, the owners and the rhythm, so that when something goes wrong, you point to the page, not to a person.',
        board: {
          title: 'A team working agreement',
          lines: [
            'Goal: one sentence anyone can repeat',
            'Roles: who owns what, who decides what',
            'Rhythm: when we meet, how we hand off, where notes live',
            'Disagreements: how we raise them and who breaks ties',
          ],
        },
      },
      {
        code: {
          title: 'Write a team agreement',
          kind: 'write',
          prompt: 'Four classmates are building a group presentation. Write 4 to 6 sentences as their working agreement: the goal, who owns what, how you decide, and how you will raise a disagreement.',
          starter: 'We will work together.',
          tests: [
            { name: 'States a goal', uses: '\\b(goal|aim|deliver|finish|present)\\b', flags: 'i' },
            { name: 'Names owners', uses: '\\b(owns?|owner|responsible|in charge)\\b', flags: 'i' },
            { name: 'Says how decisions are made', uses: '\\b(decide|decision|vote|agree)\\b', flags: 'i' },
            { name: 'Says how disagreements are raised', uses: '\\b(disagree|disagreement|concern|problem|conflict)\\b', flags: 'i' },
            { name: 'Gives a meeting rhythm or deadline', uses: '\\b(weekly|every|daily|by (Monday|Tuesday|Wednesday|Thursday|Friday)|deadline|\\d+)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 45 and 110 words', words: [45, 110] },
          ],
          hints: [
            'Open with the goal: “Our goal is to deliver…” Give a date.',
            'Then one sentence on who owns each part, one on how you decide, one on how you raise a concern.',
          ],
          solution: 'Our goal is to deliver a ten-minute presentation by Friday. Maya owns the slides, Jo owns the research, Lee owns the speaking notes, and Ana owns the timing and practice. We meet every Tuesday for fifteen minutes and write down what we decided. If we disagree, we vote, and a tie goes to Ana. If someone has a concern, they raise it in the meeting, not afterward in private.',
          review: 'The professor looks for a clear goal with a date, named owners, a way to decide, a meeting rhythm, and a way to raise disagreement. The agreement should be specific enough to point to later.',
          after: 'That page is worth more than a pep talk. When someone slips, you can say, “We agreed this,” instead of, “You are lazy.”',
        },
      },
      {
        note: {
          prompt: 'Write down one team you are on and which of the four layers is its weakest. What small fix could you try this week?',
          example: 'My study group: process. We never write down what we decide. Fix: one person sends a two-line summary after each meeting.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: fix the earliest layer, fix the setup before the person, build safety, and write the agreement down.' },
    ],
    recap: [
      'When several layers are broken, fix the earliest first: goals, then roles, then process, then relationships.',
      'Match the trap to the fix: visible tasks for loafing, written decisions for lost meetings, a risk from everyone for groupthink.',
      'Psychological safety is the belief you can speak up without punishment. Leaders build it by thanking bad news.',
      'A short team working agreement names the goal, owners, rhythm and how to disagree.',
    ],
    words: [
      { term: 'psychological safety', means: 'the shared belief that you can speak up, ask or admit a mistake without being punished' },
      { term: 'team working agreement', means: 'a short written page naming a team’s goal, roles, rhythm and way of disagreeing' },
      { term: 'earliest broken layer', means: 'the first layer of goals, roles, process and relationships that is not working' },
      { term: 'owner', means: 'the one person answerable for a task or decision' },
      { term: 'decision log', means: 'a written list of what was decided, by whom, and by when' },
    ],
    homework: {
      deed: 'Write a one-page working agreement for a real group you are in',
      how: '1. Pick a real group: a study group, club, team or household.\n2. Write one page with four headings: Goal, Roles, Rhythm, Disagreements.\n3. Keep each heading to two or three sentences.\n4. Send it to the group as a draft and ask, “What would you change?”\n5. Save the draft and any replies. You will need them in your project.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mgt301-7',
    title: 'Hard conversations, practiced',
    minutes: 13,
    goals: [
      'Choose a conflict style for a real situation and say why',
      'Turn a standoff over positions into a deal built on interests',
      'Write a message that opens a conflict without blame',
    ],
    steps: [
      {
        say: 'Last unit you learned five conflict styles and the idea of interests. Today you use them, on cases Rashid has seen at the boardroom table.',
        board: {
          title: 'MGT 301 · Practice: hard conversations',
          lines: [
            'Pick a style on purpose, not by habit',
            'Ask why before you bargain',
            'Say what happened, then ask a question',
            'Check how it landed',
          ],
        },
      },
      { say: 'Most of us have one favorite style. Some avoid, some compete. The skill is to notice yours and choose the one the moment needs.' },
      { say: 'Under stress we fall back on habit. Avoiders go quiet, competers get loud, accommodators agree and then resent it. Know your habit before the meeting.' },
      {
        say: 'A quick guide. Ask two questions: how much does this matter, and how much does the relationship matter? The answers point to a style.',
        board: {
          title: 'Choosing a style',
          lines: [
            'Matters little, relationship fine: avoid or accommodate',
            'Short on time, both can live with half: compromise',
            'Both matter a lot: collaborate',
            'Safety or emergency: compete, briefly',
          ],
        },
      },
      {
        lab: {
          title: 'Rashid’s four standoffs',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has four standoffs from his own team. For each, choose the style and the move that fits.',
          steps: [
            {
              do: 'Case 1',
              ask: 'Two engineers argue over a variable name. It will be renamed in an hour anyway. Best style?',
              replies: ['Collaborate for an hour', 'Avoid or accommodate: let one choose and move on', 'Compete until someone gives in'],
              right: 1,
              why: 'It matters little, so it should cost little. Letting one choose saves energy for a fight worth having.',
            },
            {
              do: 'Case 2',
              ask: 'A cracked guard on a machine must be shut down now, but the shift lead wants to finish the batch. Best style?',
              replies: ['Compromise: shut it down in an hour', 'Compete: stop it now, then explain', 'Accommodate: let her finish'],
              right: 1,
              why: 'Safety is the one place to use authority quickly. Explain afterward, and listen to her worry about the batch.',
            },
            {
              do: 'Case 3',
              ask: 'Two teams both want the test lab Thursday. One needs two hours, the other all afternoon. Which first move finds the deal?',
              replies: ['Split the afternoon in half', 'Ask each team why they need it and for how long', 'Give it to the bigger team'],
              right: 1,
              why: 'Asking why reveals interests. If one needs two hours, they may fit before the other, and nobody loses half.',
            },
            {
              do: 'Case 4',
              ask: 'A teammate agreed to a plan in the meeting, then undid it quietly. What is the best first step?',
              replies: ['Tell the whole team what he did', 'Say nothing and redo his work', 'Talk to him privately, describing what you saw and asking what changed'],
              right: 2,
              why: 'Go to the person first, in private. Describe what happened, ask for his side, and agree on how you will handle it next time.',
            },
          ],
          record: 'Which of your own habits (avoid, compete, accommodate) comes first under stress?',
          after: 'Notice that no case was solved by winning. The best moves kept the working relationship intact.',
        },
      },
      { say: 'Now a worked deal. Two coworkers, Nia and Tom, both asked for the same week off in July. The boss can only spare one.' },
      { say: 'The boss could flip a coin, or split the week. Both feel fair, and both leave someone short. Watch what happens when she asks a question first.' },
      { say: 'Positions: both say “July 14 to 21.” The boss asks why. Nia has a wedding on the 19th. Tom wants a school-holiday week with his kids, any July week.' },
      {
        say: 'Interests are different. Nia gets the 14th to the 21st. Tom gets the last week of July. Both get what they actually need.',
        board: {
          title: 'From positions to interests',
          lines: [
            'Positions: both say “July 14 to 21”',
            'Nia’s interest: be away for a wedding on the 19th',
            'Tom’s interest: any July week with his kids',
            'Deal: Nia 14 to 21, Tom the last week of July',
          ],
        },
      },
      { say: 'Not every standoff has a deal like this. But you will never find it unless you ask why first, so always ask.' },
      {
        check: {
          ask: 'Which question most likely uncovers the interests behind a standoff?',
          replies: [
            'Who asked first?',
            'What is behind that request, and what would a good outcome look like for you?',
            'Can you each give up a little?',
          ],
          right: 1,
          why: 'Asking what is behind the request and what a good outcome looks like invites a person to explain their need. Asking who was first or who should give way keeps everyone on positions.',
        },
      },
      {
        say: 'A word on tone. Start with what you saw, not a label. Then ask a real question and listen to the answer all the way through.',
        board: {
          title: 'Opening a hard conversation',
          lines: [
            'What I saw: a day, a fact, no label',
            'The effect on the work or on me',
            'A real question: “What is your view?”',
            'Then listen, without planning your reply',
          ],
        },
      },
      { say: 'Listening is the hard part. Repeat back what you heard: “So the deadline moved and nobody told you?” People relax when they feel heard.' },
      {
        check: {
          ask: 'Which opening line is least likely to start a defensive reaction?',
          replies: [
            'You clearly don’t care about this team',
            'You should have told me sooner',
            'On Monday the numbers came in late, so I presented without them. Can we talk?',
          ],
          right: 2,
          why: 'It names a day and a fact, states the effect and asks a question. The first two judge the person, and a person who is judged defends.',
        },
      },
      {
        code: {
          title: 'Write a standoff message',
          kind: 'write',
          prompt: 'Maya and Ben both want the shared meeting room on Thursday from 2 to 4. Write 3 to 5 sentences to both: say what you have noticed, ask each why they need it, and offer to look for a plan that works for both.',
          starter: 'Maya and Ben, you both want the room.',
          tests: [
            { name: 'Addresses both people', uses: '\\b(both|each|Maya and Ben)\\b', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Asks about needs or reasons', uses: '\\b(why|need|what is|what would|for what|how long)\\b', flags: 'i' },
            { name: 'Offers a plan that works for both', uses: '\\b(works? for (both|everyone|you)|fits? both|plan|find a way)\\b', flags: 'i' },
            { name: 'Avoids “always” and “never”', lacks: '\\b(always|never)\\b', flags: 'i' },
            { name: 'Does not blame', lacks: '\\b(your fault|selfish|unfair|you should have)\\b', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Between 30 and 85 words', words: [30, 85] },
          ],
          hints: [
            'Start with what you noticed: “Both of you asked for Thursday from 2 to 4.”',
            'Ask each person what they need and for how long, then say you want a plan that works for both.',
          ],
          solution: 'Maya and Ben, both of you asked for the meeting room on Thursday from 2 to 4. Can each of you tell me what you need it for and how long you need it? I would like to find a plan that works for both of you. Tell me your ideas, too.',
          review: 'The professor looks for a neutral description of the clash, a real question to each person about needs, an offer to find something that works for both, and no blame or labels.',
          after: 'You asked about needs before you proposed any split. That one habit finds the deal more often than bargaining does.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a private conversation usually the right first step when a coworker undoes an agreement?',
          look: ['private', 'face', 'story', 'ask', 'trust'],
          model: 'In public the person has to defend their image, so they dig in. In private I can say what I saw, hear their side, and agree a fix. I might learn something I did not know, and I keep the trust.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: pick the style on purpose, ask why before you split anything, and open with what you saw, not who they are.' },
    ],
    recap: [
      'Choose a style by asking how much the issue matters and how much the relationship does.',
      'Use authority fast only for safety, and explain afterward.',
      'Ask what is behind a request. Different interests often make a deal possible where positions clash.',
      'Open with what you saw and a question. Do it in private first.',
    ],
    words: [
      { term: 'standoff', means: 'a clash where each side holds its position and neither moves' },
      { term: 'position', means: 'what someone says they want' },
      { term: 'interest', means: 'the need or reason behind a position' },
      { term: 'accommodating', means: 'letting the other side have their way because the issue matters little to you' },
      { term: 'defensive', means: 'reacting to protect yourself from blame instead of listening' },
    ],
    homework: {
      deed: 'Write and send one message that opens a real disagreement without blame',
      how: '1. Think of a small, real disagreement or irritation with someone: a roommate, teammate, family member or coworker. Pick something small.\n2. Write 3 to 4 sentences: what you saw (a day, a fact), the effect, and one real question.\n3. Read it aloud once. Cut any “always,” “never” or label.\n4. Send it, or say it in person.\n5. Write two lines afterward: what they said, and what you learned about their interest.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mgt301-8',
    title: 'Mapping power, reading culture, planning change',
    minutes: 14,
    goals: [
      'Place stakeholders on a power and interest grid and choose a move for each',
      'Read a team’s culture from what is rewarded, tolerated and talked about',
      'Read a small survey result without over-reading it',
    ],
    steps: [
      {
        say: 'You know power, culture and Kotter’s steps. Today is practice: map who matters in a change, read the culture, and check what people tell you.',
        board: {
          title: 'MGT 301 · Practice: power, culture, change',
          lines: [
            'Map the people the change touches',
            'Read culture from behavior, not posters',
            'Ask people with a short survey',
            'Read the numbers carefully',
          ],
        },
      },
      { say: 'A change affects more people than the ones in the room. A stakeholder is anyone who can affect it or is affected by it.' },
      {
        say: 'A simple map has two questions. How much power does this person have over the change? How much do they care about it? Four boxes follow.',
        board: {
          title: 'Power and interest grid',
          lines: [
            'High power, high interest: work closely with them',
            'High power, low interest: keep satisfied',
            'Low power, high interest: keep informed, listen',
            'Low power, low interest: monitor',
          ],
        },
      },
      { say: 'Here is an example. A clinic is moving to a new scheduling app. The clinic manager decides, so she has high power and high interest.' },
      { say: 'Change is rarely stopped by the people at the top. It is more often slowed by people nobody asked.' },
      { say: 'So the first job in any change is a list of names. Who decides, who pays, who does the daily work, and who will hear about it last?' },
      { say: 'Write that list before you write any plan. You will find a name you had forgotten, and that name is often the one who matters most.' },
      { say: 'The owner pays but rarely checks daily work: high power, low interest. The receptionists use it all day: high interest, low power. Hear them early.' },
      {
        check: {
          ask: 'In the clinic’s app change, where do the receptionists who use the app all day belong?',
          replies: [
            'High power, low interest',
            'Low power, high interest: keep informed and listen to them',
            'Low power, low interest: monitor',
          ],
          right: 1,
          why: 'They care a great deal because it changes their day, but they do not decide. They know the real workflow, so involving them early prevents trouble and builds goodwill.',
        },
      },
      {
        lab: {
          title: 'Map the stakeholders on the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has five people affected by a move to a new shared calendar. Place each one and choose a move.',
          steps: [
            {
              do: 'Place the department head',
              ask: 'She approves the budget and wants it to work. Where does she go?',
              replies: ['High power, high interest: work closely with her', 'Low power, low interest', 'Low power, high interest'],
              right: 0,
              why: 'She decides and she cares. Keep her closely involved, with regular short updates and early warning of problems.',
            },
            {
              do: 'Place the IT lead',
              ask: 'He must set it up but is busy with a server move. He has some say and little interest. What move?',
              replies: ['Ignore him', 'Keep him satisfied: short, clear asks at the right moment', 'Give him daily reports'],
              right: 1,
              why: 'He has power over timing but low interest. Respect his time and ask clearly. Flooding him with updates would backfire.',
            },
            {
              do: 'Place the night staff',
              ask: 'They use the calendar to swap shifts, and they feel left out of most decisions. What move?',
              replies: ['Skip them since they are few', 'Ask for their view early and keep them informed', 'Tell them at the end'],
              right: 1,
              why: 'They have high interest and low power. Asking early costs little, and their knowledge of shift swaps prevents mistakes.',
            },
            {
              do: 'Place the vendor',
              ask: 'The calendar vendor has no say in your plans and little interest beyond the sale. What move?',
              replies: ['Monitor with light contact', 'Give them a seat on the project team', 'Ask them to decide'],
              right: 0,
              why: 'Low power and low interest need little effort: a quick note now and then.',
            },
            {
              do: 'Plan the first week',
              see: 'Delphine writes a tiny plan: meet the department head Monday, ask the night staff Tuesday, brief IT on Wednesday. People first, then the tool.',
            },
          ],
          record: 'Pick a change at school or work. Name two people with high power and two with high interest.',
          after: 'Mapping takes ten minutes and saves weeks of surprise.',
        },
      },
      { say: 'Culture next. Posters say what a place values. Behavior shows what it truly values. Ask three questions to read it.' },
      {
        say: 'Look at what gets rewarded, what gets tolerated, and what gets talked about. The mismatch with the poster is the real culture.',
        board: {
          title: 'Reading a culture, quickly',
          lines: [
            'Rewarded: who gets promoted, praised, paid more?',
            'Tolerated: what happens to missed deadlines, rudeness?',
            'Talked about: what stories do people tell?',
            'Compare with what the company says it values',
          ],
        },
      },
      {
        say: 'Surveys can help, if you ask a few clear questions and read the answers with care. A small survey is a clue, not a verdict.',
        board: {
          title: 'A good pulse survey',
          lines: [
            'Three to five questions, one idea each',
            'A simple scale, such as 1 to 5',
            'One open question: “What would you change?”',
            'Say who will see the answers, and keep your word',
          ],
        },
      },
      {
        solve: {
          title: 'Read a small survey',
          prompt: 'You asked 30 people whether the new schedule works for them. 24 replied. Of those 24, 18 said yes. What percent of the people who replied said yes?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Divide the yes answers by the people who replied, not by everyone asked.',
            '18 ÷ 24 = 0.75, so 75 percent.',
          ],
          solution: '18 ÷ 24 = 0.75, or 75 percent of the replies. Only 24 of 30 replied, an 80 percent response rate, and the six who stayed silent might feel differently. Report both numbers.',
          after: 'Always report how many replied. A high yes among few replies can hide the quiet ones.',
        },
      },
      {
        check: {
          ask: 'A survey of 40 people got 8 replies, all positive. A manager says, “Everyone loves the change.” What is the best response?',
          replies: [
            'Agree: all replies were positive',
            'Say only 8 of 40 replied, so you cannot speak for the rest; follow up with the others',
            'Ignore the survey',
          ],
          right: 1,
          why: 'A 20 percent response is thin, and happy people reply more readily. Report the response rate and reach out to the quiet people before you claim anything.',
        },
      },
      {
        note: {
          prompt: 'Describe the real culture of one group you know: what is rewarded, tolerated, and talked about? Does it match what they say?',
          example: 'My team says “quality first,” but the person praised in meetings is the one who ships fastest. Real culture: speed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: map who matters, read the culture by behavior, and report survey numbers with the number of replies.' },
    ],
    recap: [
      'A power and interest grid shows who to work with closely, keep satisfied, keep informed or just monitor.',
      'People with high interest and low power know the real workflow. Ask them early.',
      'Read culture from what is rewarded, tolerated and talked about, then compare it with the poster.',
      'Report a survey with its response rate. A small, happy sample is not everyone.',
    ],
    words: [
      { term: 'stakeholder', means: 'anyone who can affect a change or is affected by it' },
      { term: 'power and interest grid', means: 'a four-box map of how much say and how much stake each stakeholder has' },
      { term: 'response rate', means: 'the share of people asked who actually answered' },
      { term: 'pulse survey', means: 'a very short survey, a few questions, asked often to take the temperature' },
      { term: 'sample', means: 'the part of a group that actually answered' },
    ],
    homework: {
      deed: 'Map the stakeholders of one real change and read its culture',
      how: '1. Pick a real change (a new rule, schedule, tool or plan at work, school or home).\n2. List six people it touches.\n3. Draw a four-box grid on paper. Put each person in a box and write one move for each.\n4. Write three lines on the culture: what is rewarded, tolerated, and talked about.\n5. Save the page. It is the first draft of a plan you will use again.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mgt301-9',
    title: 'On the job: the one-on-one with a slipping teammate',
    minutes: 14,
    goals: [
      'Prepare a one-on-one from dated facts instead of impressions',
      'Run the conversation in order: facts, their side, obstacles, agreement',
      'Write a follow-up message that records what was agreed',
    ],
    steps: [
      {
        say: 'Welcome to the working world. Every lesson now is a real case. Today: Jordan, a good analyst whose reports have started coming in late.',
        board: {
          title: 'MGT 301 · On the job: the one-on-one',
          lines: [
            'The case: Jordan’s reports are slipping',
            'The tools: a shared one-on-one doc, dated notes',
            'The standard: facts first, then listen',
            'The result: a short follow-up message',
          ],
        },
      },
      { say: 'You are Jordan’s manager. Rashid, at the boardroom table, would tell you the same thing I will. Do not walk in with a feeling. Walk in with dates.' },
      {
        say: 'Before the meeting, open your notes. Write what you saw, not its meaning. “Three late reports in six weeks” is a fact. “He is checked out” is a guess.',
        board: {
          title: 'Prepare from facts',
          lines: [
            'Dates and numbers: what was late, by how much',
            'What was good: what Jordan still does well',
            'What you do not know: the reasons',
            'One goal for the meeting: agree a next step',
          ],
        },
      },
      { say: 'Most teams keep a shared one-on-one document in Google Docs or Word. Both add topics. It becomes a record of what was agreed, so nobody trusts memory.' },
      {
        check: {
          ask: 'Which note is a fact you can bring to a one-on-one?',
          replies: [
            'Jordan seems checked out lately',
            'The weekly report was due Monday noon and arrived Tuesday 4 PM, on the 3rd and the 10th',
            'Jordan has a bad attitude toward deadlines',
          ],
          right: 1,
          why: 'It names dates anyone can check. The others are impressions and labels. Jordan can only respond to what is concrete.',
        },
      },
      {
        say: 'Run the meeting in four moves. Start private and calm, and remember that this is a conversation, not a verdict.',
        board: {
          title: 'The conversation, in order',
          lines: [
            '1. State the facts and the effect, briefly',
            '2. Ask for their side and listen',
            '3. Ask what is getting in the way',
            '4. Agree one next step, a date, and a check-in',
          ],
        },
      },
      { say: 'Start with something Jordan does well. People hear hard news better when they know you also see their strengths. It must be true, not a trick.' },
      { say: 'Step two matters most. Ask an open question and wait. Silence feels long, but people fill it with what is really going on.' },
      { say: 'Stay on the work. Do not ask about someone’s health, family or other personal matters. If Jordan tells you, listen kindly, and do not pry.' },
      {
        say: 'If something personal affects the work, you are not a counselor. Many employers offer an employee assistance program, or EAP. HR can explain it.',
        board: {
          title: 'Stay in your lane',
          lines: [
            'Do not ask about health, family or religion',
            'Do not diagnose or guess at causes',
            'Do offer: “HR can explain support options”',
            'Do keep what Jordan tells you private',
          ],
        },
      },
      {
        lab: {
          title: 'Run Jordan’s one-on-one',
          at: 1,
          intro: 'Come to the boardroom table. Rashid will play Jordan. At each moment, pick what a good manager does.',
          steps: [
            {
              do: 'Open the meeting',
              ask: 'Which opening is best?',
              replies: ['“We need to talk about your attitude.”', '“The last three reports came a day late and held up the review. Help me understand.”', '“Everyone has noticed you are slipping.”'],
              right: 1,
              why: 'It names the facts and the effect, then invites Jordan in. The others are labels, and “everyone has noticed” is unfair pressure.',
            },
            {
              do: 'Listen',
              see: 'Rashid, as Jordan, says: “The data export keeps failing on Mondays, so I rebuild the file by hand.” It is a real obstacle you did not know about.',
            },
            {
              do: 'Respond',
              ask: 'What do you say next?',
              replies: ['“That is no excuse. Just send it on time.”', '“Thanks for telling me. Let’s see who can fix the export.”', '“I will tell the team the export is broken.”'],
              right: 1,
              why: 'The obstacle is real and fixable. Thanking him keeps him talking, and you turn the problem into a shared task.',
            },
            {
              do: 'Close the meeting',
              ask: 'Which closing is best?',
              replies: ['“Try harder next week.”', '“We’ll see how it goes.”', '“IT looks at the export by Thursday. Next report is due Monday. We check in Tuesday.”'],
              right: 2,
              why: 'It names an owner, a date and a check-in. Vague closings let the same problem return.',
            },
          ],
          record: 'Think of a time someone raised a problem with you. Did they start with facts or labels? How did you react?',
          after: 'Notice the report was late for a reason you could not have guessed. That is why you ask before you judge.',
        },
      },
      { say: 'Keep your notes in one private place. Share them only with HR or your own manager when there is a real reason. A person’s record is not office talk.' },
      { say: 'After the meeting, write it down the same day. Send Jordan a short message. It is not a warning. It is a shared record.' },
      {
        check: {
          ask: 'Why send a short written follow-up after a one-on-one?',
          replies: [
            'To build a case for firing',
            'It records what was agreed, so both people remember the same thing',
            'It is required in every company by law',
          ],
          right: 1,
          why: 'Memory drifts. A short summary of the agreement, sent while it is fresh, keeps both sides aligned. It is also fair to Jordan.',
        },
      },
      {
        code: {
          title: 'Write the follow-up to Jordan',
          kind: 'write',
          prompt: 'Write a 3 to 5 sentence follow-up to Jordan: thank him for explaining the failing export, say IT will look at it by Thursday, say the next report is due Monday noon, and set a check-in on Tuesday.',
          starter: 'Jordan, thanks for the meeting.',
          tests: [
            { name: 'Thanks Jordan', uses: '\\b(thank|thanks|appreciate)\\b', flags: 'i' },
            { name: 'Names the export problem', uses: '\\bexport\\b', flags: 'i' },
            { name: 'Gives IT’s date (Thursday)', uses: '\\bThursday\\b' },
            { name: 'Gives the report’s due time', uses: '\\bMonday\\b' },
            { name: 'Sets the check-in (Tuesday)', uses: '\\bTuesday\\b' },
            { name: 'Does not scold', lacks: '\\b(unacceptable|disappointed|warning|final chance|lazy)\\b', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Between 35 and 90 words', words: [35, 90] },
          ],
          hints: [
            'Open with thanks and what you learned: the export fails on Mondays.',
            'Then three facts in plain words: IT looks by Thursday, the report is due Monday noon, we check in Tuesday.',
          ],
          solution: 'Jordan, thanks for explaining that the data export fails on Mondays. I will ask IT to look at the export by Thursday. Your next report is due Monday at noon. Let’s check in on Tuesday to see how it went, and tell me sooner if anything else gets in the way.',
          review: 'The professor looks for thanks, the obstacle named, the three agreed dates, a calm and respectful tone, and no scolding. It should be something Jordan could act on.',
          after: 'A message like that is what an employer expects: short, specific, kind and dated.',
        },
      },
      {
        note: {
          prompt: 'Which of the four moves would be hardest for you: facts, listening, asking about obstacles, or agreeing one next step? Why?',
          example: 'Listening. I jump in to fix things. I will wait for three seconds after I ask.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: prepare from facts, ask before you judge, stay in your lane, and write down what you agreed.' },
    ],
    recap: [
      'Prepare from dated facts, not impressions. Note what is good as well as what is wrong.',
      'Run the conversation in order: facts and effect, their side, obstacles, one next step with a date.',
      'Stay on the work. Do not ask about health or family, and point to HR or an EAP if personal matters come up.',
      'Send a short follow-up the same day that records the agreement.',
    ],
    words: [
      { term: 'one-on-one', means: 'a regular private meeting between a manager and one team member' },
      { term: 'EAP', means: 'employee assistance program: a confidential support service some employers offer' },
      { term: 'follow-up', means: 'a short message after a meeting that records what was agreed' },
      { term: 'open question', means: 'a question that invites a full answer instead of yes or no' },
      { term: 'obstacle', means: 'something outside a person’s will that gets in the way of the work' },
    ],
    homework: {
      deed: 'Prepare and write up a one-on-one from facts for a real situation',
      how: '1. Pick a real, small situation where someone’s work or follow-through could improve (a teammate, a club member, even a coworker, or practice with a friend’s story).\n2. In a document, write three dated facts and one thing the person does well.\n3. Write three open questions you would ask.\n4. If it is safe and appropriate, have the conversation. If not, write what you would say.\n5. Write a 3-sentence follow-up with the agreement, owner and date. Save it.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mgt301-10',
    title: 'On the job: a meeting that ends in decisions',
    minutes: 13,
    goals: [
      'Decide whether a meeting is needed and write an agenda that earns it',
      'Run a meeting so it ends with decisions, owners and dates',
      'Send notes that people actually read and use',
    ],
    steps: [
      {
        say: 'Today’s case: Delphine’s weekly project meeting runs 90 minutes, has eight people, and nobody remembers what was decided. You are asked to fix it.',
        board: {
          title: 'MGT 301 · On the job: meetings',
          lines: [
            'The case: a weekly meeting that wastes time',
            'The tools: calendar invite, agenda, shared notes, decision log',
            'The standard: purpose, owners, dates',
            'The result: notes sent the same day',
          ],
        },
      },
      { say: 'Meetings feel like work because people are busy in them. But busy is not the same as done. Ask what changed when the meeting ended.' },
      { say: 'First question: does this need a meeting at all? A status update that everyone reads in two minutes can be a message.' },
      {
        say: 'A meeting earns its place when people must decide something together, solve a problem, or build trust. Use this test before you send the invite.',
        board: {
          title: 'Meeting or message?',
          lines: [
            'Meeting: decide together, solve, brainstorm, hard news',
            'Message: status, announcements, simple questions',
            'Ask: what will be different when this ends?',
            'If you cannot answer, do not call it',
          ],
        },
      },
      {
        solve: {
          title: 'What does a meeting cost?',
          prompt: 'Eight people attend a 90-minute meeting. Their time is worth about $50 an hour each, counting pay and costs. What is the meeting’s cost in dollars?',
          answer: 600,
          unit: 'dollars',
          hints: [
            'Hours first: 90 minutes is 1.5 hours.',
            '8 people × 1.5 hours × $50 gives the answer.',
          ],
          solution: '8 × 1.5 = 12 person-hours. 12 × $50 = $600. Held weekly, that is about $31,000 a year. Make sure it earns that.',
          after: 'The $50 is an example. Real figures vary a great deal, so use your own estimate when you do it.',
        },
      },
      {
        say: 'Remote or in person, the same rules hold. Video adds a few: cameras optional if the team agrees, chat for side questions, and a shared notes link.',
        board: {
          title: 'Meetings on video',
          lines: [
            'Open on time, with the agenda on screen',
            'Use the chat for links and quick questions',
            'Ask quieter people by name, kindly',
            'Record only if everyone knows and agrees',
          ],
        },
      },
      { say: 'Now the invite. A good calendar invite names the purpose in the title, lists who must attend, and links the agenda. Short and clear beats clever.' },
      {
        say: 'An agenda lists decisions or questions, not topics. “Budget” is a topic. “Decide whether to spend $2,000 on training” can be answered.',
        board: {
          title: 'A useful agenda',
          lines: [
            'Title the purpose: “Decide the launch date”',
            'List questions, each with an owner and minutes',
            'Send it 24 hours before so people can prepare',
            'End 5 minutes early for decisions and owners',
          ],
        },
      },
      {
        check: {
          ask: 'Which agenda item is best?',
          replies: [
            'Budget',
            'Decide: spend $2,000 on training now or in spring? Owner: Delphine, 10 minutes',
            'General discussion',
          ],
          right: 1,
          why: 'It is a decision with an owner and a time limit. “Budget” and “General discussion” invite wandering.',
        },
      },
      { say: 'In the meeting, three roles help. The chair keeps time, a note-taker records decisions, and everyone speaks. Rotate them so the work is shared.' },
      {
        lab: {
          title: 'Fix a broken meeting at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has pinned up her 90-minute meeting. Help her fix it, one problem at a time.',
          steps: [
            {
              do: 'Read the invite',
              ask: 'The invite title is “Weekly sync.” No agenda. What is the best change?',
              replies: ['Leave it, since everyone knows what a sync is', 'Title it for its purpose and attach a short list of decisions', 'Make it longer'],
              right: 1,
              why: 'A purpose title and a decision list let people prepare and decline if they are not needed.',
            },
            {
              do: 'Count the attendees',
              ask: 'Three of the eight people say nothing all meeting. What is the best fix?',
              replies: ['Make them speak up', 'Keep them as optional and send notes instead', 'Cancel the meeting'],
              right: 1,
              why: 'People whose input is not needed can read the notes. That gives them time back and keeps the room small enough to decide.',
            },
            {
              do: 'Watch the end',
              ask: 'The meeting ends at the top of the hour. Nobody wrote anything down. What should happen in the last five minutes?',
              replies: ['Say goodbye quickly', 'Read back each decision, its owner and its date', 'Schedule another meeting'],
              right: 1,
              why: 'The last five minutes are for locking in decisions. Without them, the meeting repeats next week.',
            },
            {
              do: 'Read the new plan',
              see: 'Delphine’s new plan: 45 minutes, a decision-only agenda sent the day before, a note-taker, and a decision log in a shared spreadsheet with columns for decision, owner and date.',
            },
          ],
          record: 'Think of a meeting you attended recently. What one change would have made it shorter?',
          after: 'Notice nothing here needed a new tool. It took a purpose, an owner and a record.',
        },
      },
      {
        check: {
          ask: 'A meeting ends with “great discussion, let’s keep thinking.” What is the problem?',
          replies: [
            'Nothing. Discussion is the goal',
            'No decisions, owners or dates, so the same topic returns',
            'The meeting was too short',
          ],
          right: 1,
          why: 'A meeting should change something. With no decision, owner or date, people leave unsure, and the work waits for the next meeting.',
        },
      },
      { say: 'A decision log is a table: date, decision, owner, due date. Keep it in one shared place. When someone asks, “Did we agree that?”, point to the row.' },
      { say: 'Notes are also a kindness to people who missed the meeting. They can catch up in a minute, and no one has to ask, “What did I miss?”' },
      { say: 'Send notes the same day. Put decisions and actions at the top, in plain words. Nobody reads a wall of text. They scan for their name.' },
      {
        code: {
          title: 'Write the meeting notes email',
          kind: 'write',
          prompt: 'Write the notes for a 30-minute meeting. Decisions: launch moves to May 12; Ana will test the sign-up page by Friday; Lee will tell the client by Wednesday. Write 4 to 6 sentences, with each action naming an owner and a day.',
          starter: 'Hi all, here are the notes.',
          tests: [
            { name: 'States the launch decision', uses: '\\bMay 12\\b' },
            { name: 'Names Ana with her task and day', uses: '\\bAna\\b[^.]*\\bFriday\\b', flags: 'i' },
            { name: 'Names Lee with his task and day', uses: '\\bLee\\b[^.]*\\bWednesday\\b', flags: 'i' },
            { name: 'Mentions the client', uses: '\\bclient\\b', flags: 'i' },
            { name: 'Asks people to reply with corrections', uses: '\\b(reply|let me know|correct|corrections|tell me)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 40 and 100 words', words: [40, 100] },
          ],
          hints: [
            'Lead with the main decision: launch moves to May 12.',
            'Then one sentence per action: Ana tests the sign-up page by Friday, Lee tells the client by Wednesday. End by asking for corrections.',
          ],
          solution: 'Hi all, here is what we decided today. Launch moves to May 12. Ana will test the sign-up page by Friday. Lee will tell the client about the new date by Wednesday. If I missed anything or got a detail wrong, please reply by end of day.',
          review: 'The professor looks for decisions at the top, each action with an owner and a day, short plain sentences, and an invitation to correct. It should be scannable in half a minute.',
          after: 'That is the note people thank you for. Short, with names and days.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should the last minutes of a meeting be spent reading back decisions, owners and dates?',
          look: ['decision', 'owner', 'date', 'forget', 'same page'],
          model: 'People leave with different memories. Reading back each decision, who owns it and by when makes sure everyone heard the same thing, and it gives the note-taker something exact to send. Without it, the same topic comes back next week.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: call a meeting only to decide or solve, write the agenda as questions, and end with decisions, owners and dates in writing.' },
    ],
    recap: [
      'Call a meeting to decide, solve or build trust. Use a message for status. A meeting costs people’s hours.',
      'Write the agenda as questions with owners and minutes, and send it ahead.',
      'Use a chair, a note-taker and a decision log. End early to read back decisions, owners and dates.',
      'Send notes the same day with decisions and actions at the top.',
    ],
    words: [
      { term: 'agenda', means: 'the list of questions or decisions a meeting will cover, with owners and times' },
      { term: 'chair', means: 'the person who keeps a meeting on purpose and on time' },
      { term: 'decision log', means: 'a shared table of what was decided, who owns it and when it is due' },
      { term: 'action item', means: 'a task from a meeting with one owner and a date' },
      { term: 'optional attendee', means: 'someone invited who may skip the meeting and read the notes' },
    ],
    homework: {
      deed: 'Plan a real 30-minute meeting with an agenda and a decision log',
      how: '1. Choose a real group (club, study group, family, work team) with something to decide.\n2. Write a title that states the purpose and an agenda of two or three questions, each with an owner and minutes.\n3. Create a decision log in a spreadsheet or on paper: date, decision, owner, due date.\n4. If you can, hold the meeting, end five minutes early, and fill in the log.\n5. Send notes the same day. Save the agenda, the log and the notes.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mgt301-11',
    title: 'On the job: a complaint lands on your desk',
    minutes: 14,
    goals: [
      'Respond to a workplace complaint without investigating it yourself',
      'List what to do and not do in the first conversation',
      'Write a factual handoff to HR',
    ],
    steps: [
      {
        say: 'This one is serious. Today’s case: an employee tells you a coworker’s comments make her uncomfortable. You are her supervisor. What now?',
        board: {
          title: 'MGT 301 · On the job: a complaint',
          lines: [
            'The case: an employee reports troubling behavior',
            'The tools: your notes, your policy, HR',
            'The standard: listen, record, report, protect',
            'The result: a factual handoff to HR',
          ],
        },
      },
      { say: 'I am not a lawyer, and this is not legal advice. Rules differ by company and state. In the U.S., your handbook and your HR team are the authority.' },
      { say: 'Why does a rude comment matter? People who feel unsafe stop speaking up, stop trusting, and often leave. It harms the team as well as the person.' },
      { say: 'What I can teach is the shape of a good first response. Mistakes here can hurt people, and they can hurt the company too.' },
      {
        say: 'The first conversation has one job: to hear her and to start the right process. It is not to decide who is right.',
        board: {
          title: 'The first conversation',
          lines: [
            'Thank her for telling you',
            'Listen and let her finish. Do not argue',
            'Write down her words, dates and who saw what',
            'Tell her you must pass it to HR, then do so today',
          ],
        },
      },
      {
        check: {
          ask: 'An employee says, “Please keep this between us.” What should a supervisor say?',
          replies: [
            '“Of course. I won’t tell anyone.”',
            '“I can’t promise secrecy. I must tell HR, who share it only as needed.”',
            '“Let’s wait a few weeks and see if it stops.”',
          ],
          right: 1,
          why: 'Supervisors usually must report. Promising secrecy you cannot keep breaks trust later. Honest limits protect her and you.',
        },
      },
      {
        check: {
          ask: 'A supervisor hears a complaint on Friday afternoon and decides to wait until Monday. What is wrong with that?',
          replies: [
            'Nothing. HR is closed',
            'Delay can leave the person exposed and weakens the response; report it the same day',
            'It is better to wait for a second complaint',
          ],
          right: 1,
          why: 'Delay leaves the person unprotected and can make the company’s response late. A same-day message to HR is easy and shows you took it seriously.',
        },
      },
      { say: 'Equally important is what not to do. Do not question the other person yourself. Do not gather witnesses. That is for people trained to investigate.' },
      { say: 'If the person who complained asks later, “What happened?”, tell her what you can: that HR is looking into it. Do not share details you do not know.' },
      { say: 'Do not gossip. Do not tell the coworker before HR says to. And never, ever punish the person who complained.' },
      {
        say: 'That last point has a name: retaliation. In the U.S., federal law forbids retaliating against someone for reporting some kinds of discrimination.',
        board: {
          title: 'Do not',
          lines: [
            'Investigate it yourself',
            'Promise to keep it secret',
            'Confront the accused on your own',
            'Treat the reporter worse for speaking up',
          ],
        },
      },
      {
        lab: {
          title: 'Do or don’t: the first hour',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has five actions on cards. For each, tell me whether a supervisor should do it.',
          steps: [
            {
              do: 'Card one',
              ask: 'You write down her words, the dates and who was nearby, in plain facts. Do it?',
              replies: ['Yes. Accurate notes help HR', 'No. Notes cause trouble', 'Only after HR asks'],
              right: 0,
              why: 'Plain, dated notes in her words help the people who investigate. Keep them factual and keep them private.',
            },
            {
              do: 'Card two',
              ask: 'You call the coworker in to hear his side first. Do it?',
              replies: ['Yes. It is only fair', 'No. Let HR decide how and when to speak to him', 'Yes, but record it'],
              right: 1,
              why: 'An improvised conversation can damage the process, warn the person, or lead to mistakes. HR plans it properly.',
            },
            {
              do: 'Card three',
              ask: 'You tell her, “I’ll make sure you are not treated differently for speaking up.” Do it?',
              replies: ['No. It sounds like a promise', 'Yes. Protection from retaliation is a real duty', 'Only if HR agrees'],
              right: 1,
              why: 'Anti-retaliation is a core duty. Say it, mean it, and watch her assignments and treatment afterward.',
            },
            {
              do: 'Card four',
              ask: 'You mention it to a friend on the team as a worry. Do it?',
              replies: ['Yes. Gossip is harmless', 'No. Keep it to those who need to know', 'Yes, to get their view'],
              right: 1,
              why: 'Talking spreads the story, harms both people, and can break confidentiality rules.',
            },
            {
              do: 'Card five',
              ask: 'Someone describes threats or a danger to safety right now. What is first?',
              replies: ['Wait for HR’s email', 'Get people safe: call security or emergency services', 'Hold a team meeting'],
              right: 1,
              why: 'Immediate danger comes first. Get people safe, then report it to HR.',
            },
          ],
          record: 'Look up your own school’s or employer’s conduct policy. Where does it say to report a concern?',
          after: 'Notice the supervisor’s job is to listen, record, report and protect. It is not to judge.',
        },
      },
      { say: 'Now the handoff. Send HR a short, factual message the same day. Say what she said, when, and what you did. Leave out opinions.' },
      {
        say: 'Quote her where you can. Put facts in order. State what you did, such as thanking her and saying you would report. Avoid words that decide guilt.',
        board: {
          title: 'The handoff to HR',
          lines: [
            'Who reported, when, to whom',
            'What she said happened, in her words, with dates',
            'Who else may have seen it',
            'What you said and did, and nothing more',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff to HR',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences to HR. Today at 2 PM an employee, Mia, told you that on Tuesday and Thursday a coworker, Dan, made comments about her appearance in the break room, and that Sam was there on Thursday. You thanked her and told her you would report it to HR.',
          starter: 'HR, there is a problem with Dan.',
          tests: [
            { name: 'Names Mia as the reporter', uses: '\\bMia\\b' },
            { name: 'Gives the dates (Tuesday and Thursday)', uses: '\\bTuesday\\b[^.]*\\bThursday\\b|\\bThursday\\b[^.]*\\bTuesday\\b', flags: 'i' },
            { name: 'Names the place (break room)', uses: '\\bbreak room\\b', flags: 'i' },
            { name: 'Names the witness Sam', uses: '\\bSam\\b' },
            { name: 'Says what you did (thanked her, told her you would report)', uses: '\\b(thanked|told her|said I would|I told)\\b', flags: 'i' },
            { name: 'Does not decide guilt', lacks: '\\b(harasser|guilty|clearly|obviously|creep|pervert)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 40 and 100 words', words: [40, 100] },
          ],
          hints: [
            'Say who reported, when, and what she told you, in plain words.',
            'Add the dates, the break room, and that Sam was there Thursday. Finish with what you did: you thanked her and told her you would report.',
          ],
          solution: 'HR, today at 2 PM, Mia told me that on Tuesday and Thursday, Dan made comments about her appearance in the break room. She said Sam was there on Thursday. I thanked her for telling me and said I would report it to you. I did not speak to Dan. I have written down what she said and can share it. Please tell me what you need from me.',
          review: 'The professor looks for who, what, when, where and who else saw it, in neutral words, plus what the supervisor did. It must not label the coworker or judge the case.',
          after: 'That is a good handoff: facts, no verdicts, no side stories. The investigation is HR’s work.',
        },
      },
      {
        note: {
          prompt: 'Why is it better for a supervisor to hand a complaint to HR than to try to solve it alone, even a small one? Write it in your own words.',
          example: 'I might miss rules, make the person warn others, or treat people unfairly. HR is trained and can be fair to both people.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: listen, write it down, tell HR, protect the person who spoke, and keep your opinions out of the record.' },
    ],
    recap: [
      'Respond to a complaint by listening, recording facts, and passing it to HR the same day.',
      'Never promise secrecy, investigate alone, confront the accused, or gossip.',
      'Retaliation against someone who reports is a serious wrong, and in many cases against the law.',
      'A good handoff states who, what, when, where, who saw it and what you did, without judging.',
    ],
    words: [
      { term: 'HR', means: 'human resources: the team that handles hiring, policy and employee concerns' },
      { term: 'retaliation', means: 'punishing someone for making a complaint or helping with one' },
      { term: 'confidential', means: 'shared only with those who need to know' },
      { term: 'handoff', means: 'passing a matter, with the facts, to the people who should handle it' },
      { term: 'investigation', means: 'a fair, trained look into what happened, led by HR or another authority' },
    ],
    homework: {
      deed: 'Find the complaint steps in a real policy and write them as a checklist',
      how: '1. Find a real conduct or complaint policy: your school’s code of conduct, an employee handbook, or a public one from a company or university.\n2. Find the section on reporting a concern.\n3. Write a one-page checklist: who to tell, how fast, what to write down, what protection exists.\n4. Add two lines on what a supervisor should not do.\n5. Save the checklist and note the policy’s name. This practices reading, not handling a real complaint.',
      link: 'https://www.eeoc.gov',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mgt301-12',
    title: 'On the job: rolling out a change',
    minutes: 14,
    goals: [
      'Build a short change plan with owners, messages and dates',
      'Announce a change honestly and answer the questions people will ask',
      'Use a small pilot and a pulse survey to check how it is going',
    ],
    steps: [
      {
        say: 'Today’s case: a clinic is moving from paper sign-in sheets to a scheduling app. You are asked to roll it out to 45 staff in six weeks without chaos.',
        board: {
          title: 'MGT 301 · On the job: a rollout',
          lines: [
            'The case: a new scheduling app for 45 staff',
            'The tools: plan sheet, announcement, FAQ, pilot, pulse survey',
            'The standard: honest, early, two-way',
            'The result: a plan and an announcement',
          ],
        },
      },
      { say: 'Name one person who owns the rollout, and tell everyone who it is. When ten people share a job, no one does it.' },
      { say: 'A rollout is a small project. If you want the tools of a full project, a later class, MGT 303, teaches them. Here we stay with the people side.' },
      { say: 'You already know Kotter’s steps and the stakeholder grid. Now you turn them into documents an employer would recognize.' },
      {
        say: 'The first document is a change plan, and a spreadsheet is fine. One row per group: what changes for them, who tells them, and when.',
        board: {
          title: 'The change plan sheet',
          lines: [
            'Column A: group (front desk, nurses, billing, managers)',
            'Column B: what changes for them',
            'Column C: who tells them, and how',
            'Column D: date; Column E: how we will check',
          ],
        },
      },
      { say: 'Before you write the plan, answer the question every employee asks first: why? Make sure you can say it in two sentences, and that the reason is true.' },
      {
        check: {
          ask: 'Which reason for the change is best to announce?',
          replies: [
            'Management decided and the details do not matter',
            'Paper causes double bookings. The app shows open slots to all at once',
            'It will make things better for everyone',
          ],
          right: 1,
          why: 'It names a real problem, a specific fix and who benefits. Vague reasons sound like spin, and staff notice.',
        },
      },
      {
        say: 'Resistance is information. People who push back often see a real problem you missed. Listen for the reason before you answer the objection.',
        board: {
          title: 'When people push back',
          lines: [
            'Ask: what worries you most about this?',
            'Sort: habit, fear, a real flaw, or mistrust',
            'Fix the real flaws and say so publicly',
            'Do not mock or ignore the objector',
          ],
        },
      },
      { say: 'Be honest about what is hard. If the first two weeks will be slower, say so. People forgive a hard change they were warned about, not a surprise.' },
      { say: 'Do not announce what you are unsure of. Say “we decide X by Friday.” If jobs or hours are affected, that is for HR and legal. Do not improvise.' },
      {
        say: 'Pilot first. Try the app with one friendly group for two weeks. You learn what breaks while it is still cheap to fix.',
        board: {
          title: 'The pilot',
          lines: [
            'Pick a small group of 10 to 15 who will give honest views',
            'Run it two weeks with a person to help',
            'Ask three questions weekly (pulse survey)',
            'Fix what they find before you roll it out to all',
          ],
        },
      },
      {
        solve: {
          title: 'Read the pilot',
          prompt: 'In the pilot, 15 staff were asked to use the app daily. In week two, 12 of them used it every day. What percent used it daily?',
          answer: 80,
          unit: 'percent',
          hints: [
            'Divide the 12 daily users by the 15 in the pilot.',
            '12 ÷ 15 = 0.8, which is 80 percent.',
          ],
          solution: '12 ÷ 15 = 0.8, so 80 percent. Next ask why three did not use it daily. Their reasons may show a real problem, such as no login on the front-desk computer.',
          after: 'Numbers tell you how many. Ask the three people to learn why.',
        },
      },
      {
        lab: {
          title: 'Order the rollout at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has the steps of the rollout on cards, but they are out of order. Help her put the right step first each time.',
          steps: [
            {
              do: 'Pick the first step',
              ask: 'Which should come first?',
              replies: ['Train all 45 staff', 'Talk to the front desk and nurses about their day and what worries them', 'Announce the date to patients'],
              right: 1,
              why: 'The people who use it daily know what will break. Listening first shapes the plan and builds trust.',
            },
            {
              do: 'Pick the second step',
              ask: 'The front desk is worried it will slow check-in. What next?',
              replies: ['Tell them not to worry', 'Add it to the FAQ and test check-in speed in the pilot', 'Remove the front desk from the pilot'],
              right: 1,
              why: 'Treat the worry as data. Test it in the pilot, then answer with facts in the FAQ.',
            },
            {
              do: 'Pick the third step',
              ask: 'The pilot ends with two fixes needed. What next?',
              replies: ['Roll out to everyone anyway', 'Fix both, then announce the rollout date', 'Cancel the project'],
              right: 1,
              why: 'Fix what the pilot found before you ask more people to use it. It also shows people that their feedback counts.',
            },
            {
              do: 'Pick the last step',
              ask: 'A week after rollout, what should you do?',
              replies: ['Declare success', 'Run a short pulse survey and a quick check-in with each group', 'Stop all follow-up'],
              right: 1,
              why: 'A change is not done at launch. A short survey and conversations show whether it is sticking.',
            },
          ],
          record: 'Think of a change you lived through. What did leaders do early that helped or hurt?',
          after: 'Notice the order: listen, pilot, fix, announce, check. That is Kotter’s steps in work clothes.',
        },
      },
      {
        check: {
          ask: 'A nurse says the app will slow check-in. What is the best reply?',
          replies: [
            'It will be fine, trust me',
            'Thanks. Let’s time check-in in the pilot and share the numbers',
            'Change is hard, so you will adapt',
          ],
          right: 1,
          why: 'It treats the worry as a testable claim, and it promises evidence. Dismissing it would teach staff not to speak up.',
        },
      },
      { say: 'The announcement and FAQ come next. The announcement is short. The FAQ answers what people will ask. Write it from what they actually asked you.' },
      {
        code: {
          title: 'Write the announcement email',
          kind: 'write',
          prompt: 'Write a 4 to 6 sentence announcement to clinic staff: starting June 3, the clinic moves from paper sign-in sheets to a scheduling app; the reason is fewer double bookings; the first two weeks may be slower; training is on May 28; and they should send questions to you by Friday.',
          starter: 'Hi everyone, we are getting a new app.',
          tests: [
            { name: 'Gives the start date (June 3)', uses: '\\bJune 3\\b' },
            { name: 'Gives the reason (double bookings)', uses: '\\bdouble[- ]book', flags: 'i' },
            { name: 'Warns that it may be slower at first', uses: '\\b(slower|slow down|adjust|bumpy|take (some )?time)\\b', flags: 'i' },
            { name: 'Gives the training date (May 28)', uses: '\\bMay 28\\b' },
            { name: 'Invites questions by Friday', uses: '\\b(questions?|ask)\\b[^.]*\\bFriday\\b|\\bFriday\\b[^.]*\\b(questions?|ask)\\b', flags: 'i' },
            { name: 'Does not oversell', lacks: '\\b(amazing|revolutionary|everyone will love|game[- ]changer|no problems)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 45 and 110 words', words: [45, 110] },
          ],
          hints: [
            'Open with the change and the date, then the real reason.',
            'Be honest that the first two weeks may be slower, give the training date, and end with how to send questions.',
          ],
          solution: 'Hi everyone, starting June 3, we will move from paper sign-in sheets to a scheduling app. The reason is simple: paper sheets cause double bookings, and the app shows open slots to everyone at once. The first two weeks may be slower while we all adjust. Training is on May 28, and I will help at the front desk during the first week. Please send me any questions by Friday, and I will answer them in a shared FAQ.',
          review: 'The professor looks for the change, the date, a true reason, honesty about the slow start, the training date and a way to ask questions. It should sound like one colleague to another, with no hype.',
          after: 'That is an announcement people trust: clear, honest and specific, with a door left open.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why run a small pilot before rolling a change out to everyone?',
          look: ['pilot', 'small', 'cheap', 'fix', 'learn'],
          model: 'A pilot lets a few people find the problems while they are still cheap to fix. I learn what breaks, what confuses people, and whether it works, before everyone depends on it. It also shows staff that their feedback is used.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: listen first, give true reasons, pilot small, fix, announce honestly, and check after launch.' },
    ],
    recap: [
      'A change plan lists each group, what changes for them, who tells them, when, and how you will check.',
      'Give a true reason, warn about the hard parts, and do not guess. Job or hours effects go through HR and legal.',
      'Pilot with a small group, fix what it finds, then roll out.',
      'After launch, use a pulse survey and check-ins. Report numbers with how many replied.',
    ],
    words: [
      { term: 'change plan', means: 'a table of each group affected, what changes, who tells them, when, and how it will be checked' },
      { term: 'pilot', means: 'a small trial run before a full rollout' },
      { term: 'FAQ', means: 'a list of frequently asked questions with plain answers' },
      { term: 'rollout', means: 'the stage-by-stage introduction of a change to everyone' },
      { term: 'adoption', means: 'how many people actually use the new way' },
    ],
    homework: {
      deed: 'Write a one-page rollout plan and announcement for a real small change',
      how: '1. Pick a small real change you could make: a new chore system at home, a new sign-up method for a club, a new way your team shares files.\n2. In a spreadsheet or table, list each group affected, what changes for them, who tells them, the date and how you will check.\n3. Write a five-sentence announcement with the date, a true reason and an honest note about the hard part.\n4. Write three FAQ questions with answers.\n5. Save it. If it is appropriate, send it.',
      link: 'https://www.kotterinc.com',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mgt301-13',
    title: 'Your project: plan a team tune-up',
    minutes: 14,
    goals: [
      'Choose a real group and ask permission to try a small improvement',
      'Write a clear goal and a short pulse survey that is fair',
      'Plan four sittings of work with dates',
    ],
    steps: [
      {
        say: 'Now it is your turn. For four lessons you will run one real project, a team tune-up: diagnose a group you belong to and improve one thing.',
        board: {
          title: 'MGT 301 · Your project: Team Tune-Up',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: do it (measure, listen, diagnose, change)',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'It uses all of this class: the four layers, honest talks, a change plan and a small survey. It is yours to keep.' },
      {
        say: 'Pick the group first. It must be one you belong to, with at least four people: a study group, club, sports team, work team or household.',
        board: {
          title: 'Choosing your group',
          lines: [
            'You really belong to it, and it has 4 or more people',
            'It has a shared task or goal that matters to you',
            'You can ask permission from whoever leads it',
            'Avoid groups where a hard result could hurt someone',
          ],
        },
      },
      { say: 'Ask permission before you start. Tell the leader and the group what you will do, how long it takes, and what you will do with the answers.' },
      {
        check: {
          ask: 'You want to survey your study group. What is the best first step?',
          replies: [
            'Send the survey quietly and see what comes back',
            'Tell the group what you plan, why, and how answers will be used, and ask if they agree',
            'Survey only the people you trust',
          ],
          right: 1,
          why: 'A group that was told and agreed will answer honestly. A secret survey feels like spying, and picking only friends gives you a biased picture.',
        },
      },
      { say: 'Think of it as a small field study. You are both a member and an observer, so stay fair, and do not use what you learn against anyone.' },
      { say: 'Next, a goal for the project itself. Use the rules from lesson 5: specific, possible, agreed, with a way to see progress.' },
      { say: 'Example: “In two weeks, our study group will end every meeting with a written list of owners and dates, and rate it 4 out of 5.”' },
      {
        say: 'Now the survey. Keep it short: four or five questions on a 1 to 5 scale, one idea each, plus one open question. Each maps to a layer.',
        board: {
          title: 'Sample pulse survey (1 to 5)',
          lines: [
            'Goals: “I know what our group is trying to achieve.”',
            'Roles: “I know who owns what.”',
            'Process: “Our decisions are written down.”',
            'People: “I can say what I really think.”',
            'Open: “What is one thing we should change?”',
          ],
        },
      },
      {
        lab: {
          title: 'Fair questions at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Three survey questions are on cards. Some are fair, some are not. Help me pick the fair ones.',
          steps: [
            {
              do: 'Read card A',
              ask: 'Which wording is fair?',
              replies: ['“Don’t you agree our meetings are a waste of time?”', '“How useful are our meetings to you?” (1 = not useful, 5 = very useful)', '“Our wonderful meetings are useful.”'],
              right: 1,
              why: 'It asks one thing, with a neutral wording and a clear scale. The others lead the answer, so they tell you what the writer hopes to hear.',
            },
            {
              do: 'Read card B',
              ask: 'What is wrong with “Are meetings and deadlines clear?”',
              replies: ['It asks two things at once', 'It is too short', 'Nothing is wrong'],
              right: 0,
              why: 'A person who finds meetings clear but deadlines vague cannot answer. Ask one idea per question.',
            },
            {
              do: 'Read card C',
              ask: 'The survey asks people to write their names. What is the effect?',
              replies: ['More honest answers', 'People hold back, especially about the leader', 'No effect'],
              right: 1,
              why: 'People censor themselves when named. With a small group, even a few demographic questions can reveal who said what. Keep it anonymous.',
            },
            {
              do: 'Fix a card',
              see: 'Delphine’s fix: five questions, a 1 to 5 scale labeled at both ends, one open question, no names, and a note saying who will see the results and when.',
            },
          ],
          record: 'Write one survey question about your group that is fair: one idea, neutral, easy to answer.',
          after: 'A fair question is easy to write and easy to get wrong. Reread each as if you were the one answering.',
        },
      },
      {
        check: {
          ask: 'Which survey question is best for a pulse survey?',
          replies: [
            'Do you agree that our leader and our schedule are good?',
            'Isn’t it obvious that our meetings are useful?',
            'I know who owns what in our group (1 = not at all, 5 = completely).',
          ],
          right: 2,
          why: 'It asks one idea in a neutral way on a clear scale. The first asks two things at once, and the second leads the answer.',
        },
      },
      { say: 'Use a free tool. Google Forms makes a 1 to 5 scale; keep “collect email addresses” off. Or use paper slips in a box for a small group.' },
      { say: 'With a small group, answers can show who wrote them. Say that you will report only totals and averages, and then do exactly that.' },
      {
        say: 'Last, plan the four sittings, with dates. A project with no dates is a wish. Put each step on the calendar before you leave this lesson.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Sitting 1: plan (today) and get permission',
            'Sitting 2: run the survey, talk to people, choose a change',
            'Sitting 3: after one to two weeks, run it again and compare',
            'Sitting 4: write it up and show it',
          ],
        },
      },
      {
        code: {
          title: 'Write your project one-pager',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences: the group you will work with, why you picked it, your goal with a number and a date, and how you will measure it with a short survey.',
          starter: 'I will improve my group.',
          tests: [
            { name: 'Names the group (club, team, study group, class)', uses: '\\b(club|team|study group|group|class|crew|family)\\b', flags: 'i' },
            { name: 'Says why you picked it', uses: '\\b(because|since|so that|matters|reason)\\b', flags: 'i' },
            { name: 'Gives a goal with a number', uses: '\\b\\d+(\\.\\d+)?\\b' },
            { name: 'Gives a date or time span', uses: '\\b(week|weeks|month|by (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)|by [A-Z][a-z]+ \\d+|\\d+ days)\\b', flags: 'i' },
            { name: 'Says how you will measure (survey)', uses: '\\b(survey|ask|questions?|rate|score)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 50 and 120 words', words: [50, 120] },
          ],
          hints: [
            'Say the group and why: “I will work with my study group because we often leave unsure who does what.”',
            'Then a goal with a number and a date, and one sentence on the survey you will use before and after.',
          ],
          solution: 'I will work with my chemistry study group because we often leave meetings unsure who is doing what. My goal is that within two weeks, every meeting ends with a written list of owners and dates. I will measure it with a five-question survey on a 1 to 5 scale, taken now and again in two weeks. I want the average for “I know who owns what” to rise from where it starts by at least one point. I will tell the group first and ask their permission.',
          review: 'The professor looks for a real group, a reason, a goal with a number and a date, a survey for measuring it, and a note about asking permission. Specific beats grand.',
          after: 'That page is your project in one breath. Keep it. You will use it again in the last lesson.',
        },
      },
      {
        note: {
          prompt: 'Which group did you pick, and who do you need to ask for permission? Write the first sentence you will say to them.',
          example: 'My robotics club. I need to ask Priya, who leads it. “I’m studying teamwork. Could I run a short anonymous survey and try one small change?”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: pick a real group, ask first, set a numbered goal, write fair questions, and put the four sittings on the calendar.' },
    ],
    recap: [
      'Choose a real group of four or more that you belong to, and ask the leader and the group for permission.',
      'Set a goal that is specific, possible, agreed and measurable, with a date.',
      'A fair pulse survey has four or five questions, one idea each, a clear scale, one open question and no names.',
      'Plan the four sittings with dates before you start.',
    ],
    words: [
      { term: 'team tune-up', means: 'a small project to diagnose one real group and improve one thing about how it works' },
      { term: 'leading question', means: 'a question worded to push the answer the writer wants' },
      { term: 'anonymous', means: 'answers collected without names, so people can speak openly' },
      { term: 'baseline', means: 'the starting measurement you compare with later' },
      { term: 'permission', means: 'the group’s and leader’s agreement to what you plan to do' },
    ],
    homework: {
      deed: 'Plan your team tune-up: ask permission, write the survey, book the dates',
      how: '1. Choose your group (four or more people you belong to). Ask the leader and group for permission, and say what you will do with the answers.\n2. Write your one-page plan: the group, why, a goal with a number and a date, and how you will measure it.\n3. Build a survey of four or five 1 to 5 questions plus one open question, with no names. Google Forms is free, or use paper slips.\n4. Put sittings 2, 3 and 4 on your calendar with dates.\n5. Save the plan and the survey. You will use both in the next lesson.',
      link: 'https://forms.google.com',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mgt301-14',
    title: 'Your project: measure, listen, diagnose, change',
    minutes: 14,
    goals: [
      'Run the baseline survey and read its average',
      'Hold short conversations that find the broken layer',
      'Choose one small change and announce it to the group',
    ],
    steps: [
      {
        say: 'You have a plan and permission. Today you do the work. Four moves: measure, listen, diagnose, then change one thing.',
        board: {
          title: 'MGT 301 · Project: do it',
          lines: [
            '1. Measure: run the baseline survey',
            '2. Listen: two or three short conversations',
            '3. Diagnose: find the earliest broken layer',
            '4. Change: one small thing, announced clearly',
          ],
        },
      },
      { say: 'Send the survey with a short note. Say what it is for, that it is anonymous, how long it takes, and when you will share the results.' },
      { say: 'Give people a few days and one reminder. A response rate under about half makes any average shaky, so aim for most of the group.' },
      {
        say: 'When answers come in, start with the average of each question. Add the answers and divide by how many people replied.',
        board: {
          title: 'Reading your survey',
          lines: [
            'Average = sum of scores ÷ number of replies',
            'Note how many replied out of how many asked',
            'Look for the lowest average: it points to a layer',
            'Read the open answers for the reason behind it',
          ],
        },
      },
      {
        solve: {
          title: 'Average a question',
          prompt: 'Five of six members answered “I know who owns what.” The scores on the 1 to 5 scale were 4, 3, 5, 2 and 4. What is the average?',
          answer: 3.6,
          tolerance: 0.05,
          hints: [
            'Add the five scores first.',
            '4 + 3 + 5 + 2 + 4 = 18. Divide by 5.',
          ],
          solution: '4 + 3 + 5 + 2 + 4 = 18. 18 ÷ 5 = 3.6. Five of six replied, about 83 percent. Report the average and the response together, and look at the 2: someone is unsure.',
          after: 'An average hides the spread. The one low score may be the most important answer.',
        },
      },
      {
        check: {
          ask: 'Four questions average 4.4, 4.2, 4.5 and 2.8. Which should you look at first?',
          replies: [
            'The highest, to celebrate it',
            'The lowest, 2.8, since it points to the likely broken layer',
            'None; averages above 2 are fine',
          ],
          right: 1,
          why: 'The lowest average is the group’s weakest link. Celebrate what is going well, but spend your effort on the layer that scores lowest.',
        },
      },
      { say: 'Numbers say where. People say why. Ask two or three members for ten minutes each, in person or by call, and ask the same open questions.' },
      {
        say: 'Listen far more than you talk. Do not defend, fix or argue. Repeat what you hear in your own words, and thank them.',
        board: {
          title: 'Three questions for each person',
          lines: [
            'What works well in our group?',
            'What gets in the way of getting things done?',
            'If you could change one thing, what would it be?',
            'Then: “Is there anything I should have asked?”',
          ],
        },
      },
      {
        lab: {
          title: 'Diagnose from the evidence',
          at: 2,
          intro: 'Come to the project wall. Delphine has one group’s survey results and notes from conversations. Find the broken layer and pick the one change.',
          steps: [
            {
              do: 'Read the numbers',
              see: 'Goals 4.5. Roles 2.6. Process 3.8. People 4.2. Six of seven replied. The open answers mention that two people both made the slides, and nobody checked the budget.',
            },
            {
              do: 'Name the layer',
              ask: 'Which layer is broken?',
              replies: ['Goals', 'Roles', 'People'],
              right: 1,
              why: 'Roles is lowest, and the open answers show doubled work and a dropped task. That is unclear ownership.',
            },
            {
              do: 'Pick the change',
              ask: 'Which change is best to try first?',
              replies: ['A weekly social event', 'Write one owner beside each task on a shared list', 'Replace the group leader'],
              right: 1,
              why: 'It is small, cheap, and aimed at the weak layer. A social event or a new leader does not fix who owns what.',
            },
            {
              do: 'Predict the effect',
              ask: 'How will you know the change worked?',
              replies: ['It feels better', 'The roles average rises and tasks stop being doubled or dropped', 'Nobody complains'],
              right: 1,
              why: 'Tie the result to the same question you measured before, and to a behavior you can see. “It feels better” cannot be checked.',
            },
          ],
          record: 'Write the lowest layer in your group so far, and the one small change you might try.',
          after: 'Notice that you did not blame a person. The setup was the problem, and the fix was small.',
        },
      },
      { say: 'Resist the urge to be the hero. If the cause is the setup, you are not rescuing anyone. You are helping the group fix its own routine.' },
      { say: 'Write down your guess before you change anything: “I expect the roles score to rise by about a point.” Then you can honestly see if you were right.' },
      { say: 'Choose one change. Resist the urge to fix everything. One change you can see and measure beats five you cannot tell apart.' },
      { say: 'Then tell the group in a short message: what you learned, the one change, when it starts, and when you will ask again.' },
      {
        say: 'Share results honestly, even the part that stings. People who see their answers used trust the process more.',
        board: {
          title: 'Announcing the change',
          lines: [
            'Thank them for answering',
            'Share the one main finding, in plain words',
            'Name the one change and the day it starts',
            'Say when you will ask again',
          ],
        },
      },
      {
        code: {
          title: 'Write the message to your group',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences to a study group of six. Five replied to your survey. The lowest score was “I know who owns what.” Thank them, share that finding, say the one change (one owner beside each task on a shared list, starting Monday), and say you will ask the same questions again in one week.',
          starter: 'Hi everyone, thanks for the survey.',
          tests: [
            { name: 'Thanks the group', uses: '\\b(thank|thanks|appreciate)\\b', flags: 'i' },
            { name: 'Reports the lowest finding (who owns what)', uses: '\\bowns? what\\b|\\bownership\\b|\\bowner', flags: 'i' },
            { name: 'Names the change (owner beside each task)', uses: '\\b(owner|owners)\\b[^.]*\\b(task|tasks|list)\\b|\\b(task|tasks|list)\\b[^.]*\\b(owner|owners)\\b', flags: 'i' },
            { name: 'Gives the start (Monday)', uses: '\\bMonday\\b' },
            { name: 'Says you will ask again in a week', uses: '\\b(again|re-?run|repeat|check in)\\b[^.]*\\b(week|7 days)\\b|\\b(week|7 days)\\b[^.]*\\b(again|re-?run|repeat|check in)\\b', flags: 'i' },
            { name: 'Does not blame anyone', lacks: '\\b(your fault|lazy|careless|blame)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 45 and 110 words', words: [45, 110] },
          ],
          hints: [
            'Thank them, then share the one finding in plain words.',
            'Then the change and its start day, and a promise to ask again in a week.',
          ],
          solution: 'Hi everyone, thank you to the five of you who answered the survey. The lowest score was “I know who owns what,” and the comments say some tasks were done twice while others were dropped. Starting Monday, we will keep a shared list with one owner beside each task. I will ask the same questions again in one week to see if it helped. Please tell me if you have a better idea.',
          review: 'The professor looks for thanks, one honest finding, the single change with its start day, a promise to measure again, and no blame. It should be short and warm.',
          after: 'You told them what you learned, what changes and when you will check. That is how trust grows.',
        },
      },
      {
        check: {
          ask: 'A group’s survey shows weak roles. Which is the best way to begin the fix?',
          replies: [
            'Redo goals, meetings, roles and the schedule together',
            'Choose one small change aimed at roles and measure it',
            'Wait a month and see',
          ],
          right: 1,
          why: 'One small change aimed at the weak layer is easy to follow and easy to measure. Many changes at once blur the cause.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why change only one thing at a time in a project like this?',
          look: ['one', 'know', 'worked', 'measure', 'cause'],
          model: 'If I change five things, I cannot tell which one helped, or which one hurt. With one change I can compare before and after and say it probably caused the difference. It is also easier for the group to remember and follow.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: measure, listen, diagnose the lowest layer, change one thing, and tell the group honestly.' },
    ],
    recap: [
      'Send the baseline survey with a short note, give a few days and a reminder, and note the response rate.',
      'Average each question. The lowest points to the layer; the open answers and conversations give the reason.',
      'Listen in short conversations with the same open questions. Do not defend or fix.',
      'Choose one small, visible change, announce it with its start date, and promise to measure again.',
    ],
    words: [
      { term: 'average', means: 'the sum of the scores divided by how many there are' },
      { term: 'diagnose', means: 'to find the cause of a problem from evidence before trying a fix' },
      { term: 'open question', means: 'a question that invites a full answer in the person’s own words' },
      { term: 'response rate', means: 'the share of people asked who answered' },
      { term: 'intervention', means: 'the one change you introduce so you can see its effect' },
    ],
    homework: {
      deed: 'Run the baseline survey, hold two conversations, pick one change',
      how: '1. Send your survey with a short note: what it is for, that it is anonymous, how long it takes and when you will share results.\n2. After a few days, work out each question’s average and the response rate.\n3. Hold two ten-minute conversations with the three open questions. Take brief notes.\n4. Name the lowest layer and choose one small change. Write one sentence saying how you will know it worked.\n5. Send your group a short message with the finding, the change, the start date and when you will ask again.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mgt301-15',
    title: 'Your project: check and improve it',
    minutes: 13,
    goals: [
      'Compare before and after without claiming more than the data shows',
      'Ask the group for feedback in a way that gets honest answers',
      'Improve the change, or drop it, based on what you learned',
    ],
    steps: [
      {
        say: 'A week has passed since your change. Today you check whether it worked. The skill here is honesty: say what the data shows and no more.',
        board: {
          title: 'MGT 301 · Project: check and improve',
          lines: [
            'Run the same survey again',
            'Compare before and after, fairly',
            'Ask the group how the change felt',
            'Keep it, fix it or drop it',
          ],
        },
      },
      { say: 'Use the same survey, with the same wording and scale, sent the same way. If you change the questions, you cannot compare.' },
      {
        say: 'Compare the averages. Subtract before from after. A positive number means the score rose. Also compare how many replied each time.',
        board: {
          title: 'Before and after',
          lines: [
            'Change = after average minus before average',
            'Compare response counts: 5 of 6, then 6 of 6',
            'Look at the same question you aimed at',
            'Check that nothing else big changed',
          ],
        },
      },
      {
        solve: {
          title: 'Did the score move?',
          prompt: 'Your target question averaged 3.0 before (five replies) and 4.0 after (six replies). By how many points did the average rise?',
          answer: 1,
          unit: 'points',
          hints: [
            'Subtract the before average from the after average.',
            '4.0 minus 3.0.',
          ],
          solution: '4.0 − 3.0 = 1.0 point. That is promising, but the groups were small and not the same size. Report it as “rose by about a point in a group of six.”',
          after: 'A point on a five-point scale is a decent rise. The honest sentence still mentions how small the group is.',
        },
      },
      { say: 'One more habit: write down the date and what you did each day of the week. Memory shortens, and you will want those notes for your case study.' },
      { say: 'Be careful with what you claim. Your group is small, six or so people. One person changing a score by two points moves the average a lot.' },
      { say: 'Other things may have changed too. A passed exam, a new member or a good week can raise scores. Say “after the change,” not “because of it.”' },
      {
        check: {
          ask: 'Your target score rose from 3.0 to 4.0 in a group of six. Which sentence is the most honest?',
          replies: [
            'The change worked and fixed our roles problem for good',
            'It rose a point after the change; with six people, I can’t be sure why',
            'The survey proves we are now a great team',
          ],
          right: 1,
          why: 'It reports the number, the timing and the limit. Small samples and other changes make a firm claim too strong.',
        },
      },
      { say: 'There is also the pull of wanting it to work. You have put in effort, so you will be tempted to read every sign as good news. Watch for it.' },
      { say: 'Numbers need a human check. Ask the group directly. People do not always tell you the truth to your face, so give them an easy way to be honest.' },
      {
        say: 'Ask three questions in a short message or a quick round. Then say thanks, and mean it. How you receive answers decides what you hear next.',
        board: {
          title: 'Ask for feedback',
          lines: [
            'What did you notice since the change?',
            'What helped, and what got in the way?',
            'What should we keep, drop or change?',
            'Offer a private way to answer, such as a short form',
          ],
        },
      },
      {
        lab: {
          title: 'Read the results at the boardroom table',
          at: 1,
          intro: 'Come to the boardroom table. Rashid has a group’s after-survey and feedback. Decide what it means and what to do next.',
          steps: [
            {
              do: 'Read the scores',
              see: 'Roles rose from 2.6 to 3.9. Process stayed at 3.8. People dropped from 4.2 to 3.9. Six of seven replied this time. One comment says, “The list helps, but I feel watched.”',
            },
            {
              do: 'Spot the win',
              ask: 'What is the clearest result?',
              replies: ['The roles score rose by 1.3, the area you changed', 'Everything improved', 'People score fell, so the project failed'],
              right: 0,
              why: 'The change aimed at roles, and roles rose by 1.3 points. Process stayed level and people fell slightly. Report all three.',
            },
            {
              do: 'Spot the warning',
              ask: 'What should you do about “I feel watched”?',
              replies: ['Ignore it, since it is one comment', 'Treat it as real: ask what made it feel that way and adjust how the list is used', 'Remove the list at once'],
              right: 1,
              why: 'One honest comment can point at a real side effect. Ask, then adjust, for example by using the list to help and not to check up on people.',
            },
            {
              do: 'Choose the next step',
              ask: 'What is the best next step?',
              replies: ['Declare victory and stop', 'Keep the list, change how it is used, and ask again in two weeks', 'Add five more changes'],
              right: 1,
              why: 'Keep what works, fix the side effect, and measure again. Adding many changes would blur what you learn.',
            },
          ],
          record: 'What side effect could your own change have? How would you notice it?',
          after: 'Notice that the best result still came with a warning. Good managers look for both.',
        },
      },
      { say: 'Try a quick test of your own reading. Ask a friend in the group, “What would make you doubt this result?” Then listen and write it down.' },
      {
        say: 'Improve in small steps. Keep what works, fix what harmed, drop what did nothing. Dropping a change is not failing. It is learning.',
        board: {
          title: 'Keep, fix or drop',
          lines: [
            'Keep: the score rose and people say it helps',
            'Fix: it helps, but there is a side effect',
            'Drop: no change in scores or in what people do',
            'Whatever you choose, tell the group and why',
          ],
        },
      },
      {
        check: {
          ask: 'Scores rose, but one member says the new list makes her feel watched. What do you do?',
          replies: [
            'Ignore it, since scores rose',
            'Take it seriously: ask what caused it and adjust how the list is used',
            'Drop the change at once without asking',
          ],
          right: 1,
          why: 'One honest comment may reveal a real side effect that the numbers hide. Ask and adjust.',
        },
      },
      {
        code: {
          title: 'Write your results summary',
          kind: 'write',
          prompt: 'Write 4 to 6 honest sentences summarizing results: the target score rose from 3.0 to 4.0 in a group of six; the “I feel watched” comment; your next step. Say what the data does and does not show.',
          starter: 'The project worked perfectly.',
          tests: [
            { name: 'Reports the before and after scores', uses: '\\b3(\\.0)?\\b[^.]*\\b4(\\.0)?\\b', flags: 'i' },
            { name: 'Mentions the small group', uses: '\\b(six|small|few|limited)\\b', flags: 'i' },
            { name: 'Admits the limit', uses: '\\b(cannot|can’t|can not|not sure|may not|does not (prove|show)|no proof|other)\\b', flags: 'i' },
            { name: 'Mentions the “watched” feedback', uses: '\\bwatched\\b', flags: 'i' },
            { name: 'States a next step', uses: '\\b(next|will|plan to|going to)\\b', flags: 'i' },
            { name: 'Avoids overclaiming', lacks: '\\b(proves|perfectly|always works|guarantee)\\b', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Between 50 and 120 words', words: [50, 120] },
          ],
          hints: [
            'Start with the number: the score rose from 3.0 to 4.0 in a group of six.',
            'Then what you cannot conclude, the “watched” comment, and your next step.',
          ],
          solution: 'After one week, our score for “I know who owns what” rose from 3.0 to 4.0 in a group of six. With so few people, and other things changing too, I cannot say the list alone caused the rise. One person said they felt watched, and I take that seriously. My next step is to ask what made it feel that way and to use the list to help people, not to check on them. I will run the survey again in two weeks.',
          review: 'The professor looks for the before and after numbers, honesty about the small group and other causes, the side-effect comment taken seriously, and a concrete next step. The tone should be calm and exact.',
          after: 'That is honest reporting. A small, true claim is worth more than a big one that falls apart when someone asks.',
        },
      },
      {
        note: {
          prompt: 'Write the single most useful thing the group told you, and what you will do about it.',
          example: 'The list helps but feels like checking up. I will say at the next meeting that it is for help and ask the group how to use it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: same survey, honest comparison, ask the group, and keep, fix or drop with a clear head.' },
    ],
    recap: [
      'Use the same survey, wording, scale and method so before and after can be compared.',
      'Change = after minus before. Report response counts and the size of the group.',
      'Say “after the change,” not “because of it,” unless you can rule out other causes.',
      'Ask the group for feedback, listen for side effects, then keep, fix or drop the change.',
    ],
    words: [
      { term: 'side effect', means: 'an unplanned result of a change, good or bad' },
      { term: 'overclaim', means: 'to say your result proves more than the evidence supports' },
      { term: 'sample size', means: 'how many people the numbers come from' },
      { term: 'iteration', means: 'one more round of changing and checking' },
      { term: 'feedback loop', means: 'measure, change, ask, adjust and measure again' },
    ],
    homework: {
      deed: 'Re-run the survey, compare, ask for feedback and write results',
      how: '1. After about a week of your change, send the same survey with the same wording.\n2. Work out each average and the response rate. Subtract before from after for your target question.\n3. Ask the group three feedback questions and note any side effects.\n4. Write a 4 to 6 sentence results summary: the numbers, what you cannot conclude, one concern, and your next step.\n5. Decide to keep, fix or drop the change and tell the group.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mgt301-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Write a one-page case study of your project',
      'Describe it on a résumé honestly, with a number',
      'Tell it as a short interview story and choose what to learn next',
    ],
    steps: [
      {
        say: 'You did the work. Today you turn it into something you can show: a one-page case study, a résumé line, and a story to tell in an interview.',
        board: {
          title: 'MGT 301 · Project: finish and show',
          lines: [
            'One-page case study',
            'Résumé bullets: action, number, result',
            'Interview story in four parts',
            'What to learn next',
          ],
        },
      },
      { say: 'Be honest about the size. Say it was a small study with a group you belong to. A small true project beats an inflated one.' },
      {
        say: 'A case study has five parts. It fits on one page, and anyone can read it in two minutes. Use your plan and results as the sources.',
        board: {
          title: 'The one-page case study',
          lines: [
            'Situation: the group, and what was not working',
            'Diagnosis: what the survey and talks showed',
            'Change: the one thing you tried, and when',
            'Result: before and after, with the limits',
            'Next: what you would do now',
          ],
        },
      },
      { say: 'Keep your numbers in. Include the group size, the response rate, and the before and after scores. Numbers show you measured and did not just guess.' },
      {
        check: {
          ask: 'Which sentence belongs in the Result part of a case study?',
          replies: [
            'The team loved the changes',
            'Our “who owns what” score rose from 3.0 to 4.0 in a group of six, after one week',
            'It was a great experience',
          ],
          right: 1,
          why: 'It gives the number, the group size and the time. The others are feelings that nobody can check.',
        },
      },
      { say: 'Now the résumé. A good bullet has three parts: an action verb, what you did with a number, and the result. One line, no more.' },
      {
        say: 'Here is the shape: “Surveyed a six-person study group, found unclear ownership, and added a task list; its ownership score then rose from 3.0 to 4.0.”',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: surveyed, led, introduced, measured',
            'Say what you did, with a number',
            'End with the result',
            'Say “study group” if that is what it was',
          ],
        },
      },
      {
        lab: {
          title: 'Fix the bullets at the project wall',
          at: 2,
          intro: 'Come to the project wall. Delphine has pinned four résumé bullets. Choose the honest, strong one each time.',
          steps: [
            {
              do: 'Bullet set one',
              ask: 'Which is strongest and honest?',
              replies: ['Responsible for team improvement', 'Surveyed a six-person club twice; its ownership score rose from 3.0 to 4.0 after my change', 'Transformed the entire organization'],
              right: 1,
              why: 'It starts with a verb, has numbers and names the real size. “Responsible for” is vague, and “transformed the organization” is untrue.',
            },
            {
              do: 'Bullet set two',
              ask: 'The project was a study group. How should you describe it?',
              replies: ['As a company', 'As a study group, plainly', 'Leave the group out'],
              right: 1,
              why: 'Say what it was. Employers like seeing initiative in any setting, and caught exaggeration costs more trust than a modest project.',
            },
            {
              do: 'Bullet set three',
              ask: 'The score only rose a little, and one thing went down. What do you write?',
              replies: ['Only the good number', 'The result and what you learned from the dip', 'Nothing about results'],
              right: 1,
              why: 'Honest, specific results and a lesson show maturity. Hiding the dip is risky if anyone asks.',
            },
            {
              do: 'Check the line',
              see: 'Delphine’s final line: “Led a two-week team tune-up for a six-person study group: surveyed members, introduced a shared task list; the ownership score then rose from 3.0 to 4.0.”',
            },
          ],
          record: 'Write one bullet for your own project, using a verb, a number and a result.',
          after: 'One honest line with a number gets read. A long vague paragraph does not.',
        },
      },
      { say: 'An interviewer asks, “Tell me about a time you improved how a team worked.” A story in four parts answers it: Situation, Task, Action, Result.' },
      { say: 'Keep it under two minutes. Say “I” for what you did and “we” for what the group did. And end with what you learned.' },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets, each one sentence, for a team tune-up with a six-person study group: you surveyed members twice and introduced a shared task list, after which the ownership score rose from 3.0 to 4.0. Begin each with a verb.',
          starter: 'Responsible for helping a group.',
          tests: [
            { name: 'Two bullets (two sentences)', sentences: [2, 2] },
            { name: 'Uses an action verb', uses: '\\b(Surveyed|Led|Introduced|Measured|Created|Ran|Built|Organized|Analyzed|Improved)\\b' },
            { name: 'Gives the group size', uses: '\\b(six|6)\\b', flags: 'i' },
            { name: 'Gives the before and after numbers', uses: '\\b3(\\.0)?\\b[^.]*\\b4(\\.0)?\\b' },
            { name: 'Says what the group was (study group)', uses: '\\bstudy group\\b', flags: 'i' },
            { name: 'Avoids vague boasts', lacks: '\\b(responsible for|helped with|worked on|transformed|revolutionized|amazing)\\b', flags: 'i' },
            { name: 'Between 25 and 60 words', words: [25, 60] },
          ],
          hints: [
            'Begin with a verb such as Surveyed or Introduced, and give the group size.',
            'Put the numbers in the second bullet: the ownership score rose from 3.0 to 4.0 afterward.',
          ],
          solution: 'Surveyed a six-person study group twice to find where its work was breaking down. Introduced a shared task list with one owner per task; the group’s ownership score then rose from 3.0 to 4.0.',
          review: 'The professor looks for two one-line bullets that begin with strong verbs, name the real group and its size, give the before and after numbers, and avoid vague or inflated words.',
          after: 'Those two lines are honest and specific. A reader can see what you did and ask you about it.',
        },
      },
      {
        check: {
          ask: 'In a story about your project, which ending is strongest?',
          replies: [
            'And that is how I fixed the team',
            'The score rose a point in a group of six, and I learned to check side effects',
            'It went well overall',
          ],
          right: 1,
          why: 'It gives a number, a true size and a lesson. A big claim or a vague one invites doubt and teaches nothing.',
        },
      },
      {
        say: 'Keep your materials in one folder or on one page of a personal site. That is a small portfolio, and it is something you can point to.',
        board: {
          title: 'Your project folder',
          lines: [
            'The one-page plan and permission note',
            'Both surveys, with averages and response counts',
            'The message to the group and the feedback you got',
            'The case study, your bullets and your story',
          ],
        },
      },
      { say: 'Next steps. Read Getting to Yes by Fisher and Ury on negotiation, and Amy Edmondson’s The Fearless Organization on psychological safety.' },
      { say: 'In this school, MGT 303 teaches Project Management. Your tune-up will make it easier, because you have already run a real project.' },
      {
        explain: {
          ask: 'In your own words: why is an honest small project better to show than an exaggerated big one?',
          look: ['honest', 'trust', 'ask', 'numbers', 'small'],
          model: 'A small project described exactly can be defended in an interview, because I know every number. An exaggeration can fall apart when someone asks one question, and then they doubt everything else I say. Honest and specific builds trust.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In one line: write the one-page case study, two honest bullets with numbers, a two-minute story, and keep it all in a folder.' },
    ],
    recap: [
      'A case study has five parts: situation, diagnosis, change, result and next step, with real numbers and the group’s true size.',
      'A résumé bullet has an action verb, what you did with a number, and the result, in one line.',
      'An interview story has four parts, Situation, Task, Action and Result, in under two minutes, and ends with what you learned.',
      'Keep the plan, survey, results and case study in one folder as a small portfolio.',
    ],
    words: [
      { term: 'case study', means: 'a short written account of a real situation, what was done and what happened' },
      { term: 'action verb', means: 'a strong verb that opens a résumé bullet, such as led, built or surveyed' },
      { term: 'STAR', means: 'a way to tell a story: Situation, Task, Action, Result' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'overstate', means: 'to make something sound bigger or better than it was' },
    ],
    homework: {
      deed: 'Write your case study, two résumé bullets and a two-minute story',
      how: '1. Write a one-page case study with five headings: Situation, Diagnosis, Change, Result, Next. Use your real numbers and the real group size.\n2. Write two résumé bullets: verb, what you did with a number, and the result.\n3. Write a two-minute spoken story in four parts (Situation, Task, Action, Result). Say it aloud once and time it.\n4. Put the plan, both surveys, results and case study in one folder.\n5. Thank your group and share what you learned.',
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
  {
    ask: 'A rep believes she can hit target (E = 0.9) and wants the bonus (V = 0.8), but the bonus is paid on a score she thinks is random (I = 0.3). What is the best fix?',
    replies: [
      'Pay a larger bonus',
      'Make the score reflect her actual work, so performance leads to the reward',
      'Train her on the product',
      'Tell her to believe in herself',
    ],
    right: 1,
    why: 'The weak link is instrumentality. Making the measure reflect her work raises it. A larger bonus or a pep talk targets links that are already high.',
  },
  {
    ask: 'Which goal best follows goal-setting research?',
    replies: [
      'Try to improve this quarter',
      'Raise your numbers a lot; the director has decided how much',
      'Book 15 customer calls a week, agreed with you, tracked on a shared sheet',
      'Do your best and report if you feel like it',
    ],
    right: 2,
    why: 'It is specific, challenging but possible, accepted and tracked. “Do your best” is vague, and a goal imposed with no buy-in often fails.',
  },
  {
    ask: 'A team’s goal is clear and everyone owns a task, but decisions made in meetings are forgotten and the same issues return weekly. What is the first small fix?',
    replies: [
      'Hold longer meetings',
      'Replace the team lead',
      'Write decisions, owners and dates and send them the same day',
      'Add a team dinner',
    ],
    right: 2,
    why: 'The break is in process: no record. A decision log with owners and dates is a small fix aimed at the right layer.',
  },
  {
    ask: 'A junior engineer saw an error but stayed silent because the lead sighed last time. Which concept names the missing ingredient?',
    replies: [
      'Social loafing',
      'Psychological safety',
      'The halo effect',
      'Expectancy',
    ],
    right: 1,
    why: 'Psychological safety is the belief that you can speak up without being punished. A leader builds it by thanking people for bad news.',
  },
  {
    ask: 'Two engineers each want the test lab Thursday afternoon. Which first move is most likely to find a deal that suits both?',
    replies: [
      'Split the afternoon in half',
      'Give it to the more senior engineer',
      'Flip a coin',
      'Ask each why they need it and for how long',
    ],
    right: 3,
    why: 'Asking about interests can show that one needs two hours and the other the rest of the day. Splitting or coin flips ignore what each needs.',
  },
  {
    ask: 'A manager prepares for a one-on-one with a teammate whose reports are late. What should the manager bring to the meeting?',
    replies: [
      'A list of dates and numbers, plus something the teammate does well',
      'A summary of how the manager feels about the teammate’s attitude',
      'Comments from other coworkers about the teammate',
      'A guess about the teammate’s personal life',
    ],
    right: 0,
    why: 'Dated facts give the person something concrete to respond to. Feelings, hearsay and guesses about private life are unfair and unhelpful.',
  },
  {
    ask: 'An employee tells her supervisor about a coworker’s uncomfortable comments and asks him to keep it secret. What should the supervisor do?',
    replies: [
      'Promise secrecy and watch the coworker',
      'Question the coworker directly to hear his side',
      'Ask other staff what they have seen',
      'Say he cannot promise secrecy, write down her words, and report it to HR the same day',
    ],
    right: 3,
    why: 'Supervisors usually must report, so a secrecy promise cannot be kept. Notes and a same-day report start the right process, and HR investigates.',
  },
  {
    ask: 'Eight people attend a 90-minute meeting, and their time is worth about $50 an hour each. What does the meeting cost, and what is the best response if there were no decisions?',
    replies: [
      '$600, so end each meeting with decisions, owners and dates',
      '$400, so hold it more often',
      '$600, so invite more people for more ideas',
      '$150, so ignore the cost',
    ],
    right: 0,
    why: '8 × 1.5 hours × $50 is $600. A meeting that ends with no decisions wastes that, so close with decisions, owners and dates.',
  },
  {
    ask: 'In a rollout of a new app, 12 of 15 pilot users used it daily. The manager wants to roll it out to everyone now. What is the best next step?',
    replies: [
      'Roll out now, since 80 percent is high',
      'Ask the three who did not use it why, fix what they found, then roll out',
      'Drop the pilot and start over',
      'Tell the three they must use it',
    ],
    right: 1,
    why: 'The three may have found a real problem that would repeat across everyone. Fixing it before the rollout is cheap and shows people their views matter.',
  },
  {
    ask: 'Your target survey score rose from 3.0 to 4.0 in a group of six after one change. Which statement is the most honest?',
    replies: [
      'The change proved we fixed the problem',
      'It rose a point after the change; with six people and other changes, the cause is unsure',
      'The score is meaningless with only six people',
      'The result shows that every group will benefit',
    ],
    right: 1,
    why: 'It reports the number and the limits. Small groups and other changes make strong claims about cause unsafe.',
  },
];
