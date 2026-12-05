// PSY 101 — Intro to Psychology. Professor Anneliese Sjoberg, the Observation Lab
// (the Agora, Highstrand Commons). How psychologists know what they know, the
// brain and the senses, learning, memory and thinking, emotion, motivation and
// mental health — the first term of psychology as it is taught today. Its
// stations: 0 the demonstration table (the Stroop cards, the blind spot), 1 the
// one-way glass (Tomas: counting a child's sharing), 2 the testing table (Dana:
// a memory list). The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy101-1',
    title: 'How psychologists know what they know',
    minutes: 13,
    goals: [
      'Tell an experiment from a correlation, and say what each can show',
      'Turn a vague idea into something you can measure',
      'Name the rules that protect people in a study',
    ],
    steps: [
      {
        say: "Welcome to the Observation Lab. I'm Professor Sjoberg. The sticker jar is for good questions. Take one if you ask one.",
        board: {
          title: 'PSY 101 · Lesson 1: How we know',
          lines: [
            'Hunches are not evidence',
            'Measuring what you mean',
            'Experiments and correlations',
            'Who is studied, and how they are treated',
          ],
        },
      },
      { say: 'Everyone has theories about people. Opposites attract. Birds of a feather flock together. Both sound wise, and they cannot both be true.' },
      { say: 'Psychology is the science of behavior and mental life. Science means we do not settle it by sounding wise. We test it.' },
      {
        say: 'Good tests follow a pattern. Copy it down. You will see it in every study you ever read.',
        board: {
          title: 'The cycle of a study',
          lines: [
            '1. A question: do kids share more after a story about sharing?',
            '2. A hypothesis: a prediction that could turn out wrong',
            '3. Measure it, with a clear definition',
            '4. Collect data, then look at what happened',
            '5. Conclude, and let others check',
          ],
        },
      },
      { say: 'Step three trips people up. "Sharing" is a word, not a measurement. To measure it, you need an operational definition.' },
      { say: 'An operational definition says exactly what you will count. Here: the child hands a toy to another child within ten minutes of play.' },
      {
        say: 'Now the strongest tool we have. An experiment changes one thing on purpose and watches what follows.',
        board: {
          title: 'An experiment',
          lines: [
            'Independent variable: what the researcher changes',
            'Dependent variable: what gets measured',
            'Random assignment: chance decides who gets which group',
            'Control group: the comparison, no treatment',
            'Example: caffeine vs. decaf, then reaction time',
          ],
        },
      },
      { say: 'Random assignment is the clever part. If a coin flip decides the groups, they should match on average, in age, mood, even how much they slept.' },
      {
        check: {
          ask: 'A researcher flips a coin to put 60 volunteers in a caffeine group or a decaf group, then times their reactions. What is the independent variable?',
          replies: ['The reaction time', 'Caffeine versus decaf', 'The 60 volunteers', 'Whether they were tired'],
          right: 1,
          why: 'The independent variable is the thing the researcher changes: caffeine or decaf. Reaction time is what gets measured, so it is the dependent variable.',
        },
      },
      {
        say: 'Often we cannot run an experiment. You cannot make people sleep badly for ten years. So we measure what already varies and look for a correlation.',
        board: {
          title: 'Correlation',
          lines: [
            'A correlation: two things rise and fall together',
            'Measured from −1.0 to +1.0 (0 means no link)',
            'Ice cream sales and drownings both rise in summer',
            'Neither causes the other: heat drives both',
          ],
        },
      },
      { say: 'When A and B are linked, there are three stories. A causes B. B causes A. Or a third thing, C, causes both. A correlation cannot tell them apart.' },
      {
        check: {
          ask: 'A survey finds students who sleep more earn higher grades. Which conclusion is justified?',
          replies: [
            'More sleep causes higher grades',
            'Sleep and grades are related, but this does not show which causes which',
            'Higher grades cause more sleep',
            'Sleep and grades are unrelated',
          ],
          right: 1,
          why: 'It is a correlation. Sleep might help grades, good grades might bring calm and better sleep, or something else, like a stable home life, might affect both. Only an experiment can settle cause.',
        },
      },
      { say: 'Who is in the study matters too. A sample is the group you test. The population is everyone you want to say something about.' },
      { say: 'For decades, a lot of psychology tested American college students. Findings from them may not hold for a farmer in Kenya or a retiree in Ohio.' },
      {
        say: 'And people are not lab rats. In the U.S. a study with people must be reviewed first, and the rules are simple.',
        board: {
          title: 'Ethics of studying people',
          lines: [
            'Review board approves the study before it starts',
            'Informed consent: they know what they are signing up for',
            'They may quit at any time, with no penalty',
            'Debriefing if anything was hidden from them',
            'Their data stays confidential',
          ],
        },
      },
      { say: 'These rules came after real harm, such as the Tuskegee syphilis study, which ran from 1932 to 1972. Ethics is part of the method, not an extra.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Watching a child share',
          at: 1,
          intro: 'Come over to the one-way glass. Tomas is behind it with a clipboard. We are going to count sharing, and see if two counters agree.',
          steps: [
            {
              do: 'Look through the glass',
              see: 'In the bright room, a four-year-old plays with blocks and a toy truck. Another child sits near. They cannot see you; the glass is a mirror on their side.',
            },
            {
              do: 'Choose a definition of sharing',
              ask: 'Which is an operational definition, one you could count?',
              replies: ['The child is generous', 'The child hands an object to the other child', 'The child seems kind'],
              right: 1,
              why: 'Handing an object over is something two observers can both see and tick. "Generous" and "kind" are judgments that each watcher would read differently.',
            },
            {
              do: 'Tick each handoff for ten minutes',
              see: 'You count six handoffs. Tomas, who counted separately, also has six. Comparing counts like this is how labs check that a measure works.',
            },
            {
              do: 'Imagine Tomas counted only two',
              ask: 'You counted six and Tomas counted two. What does that tell you?',
              replies: ['The child shared less when he looked', 'The definition is too loose and must be tightened', 'Tomas is simply wrong'],
              right: 1,
              why: 'When trained watchers disagree, the measure is unreliable. The fix is a tighter definition and more practice, not blaming one person.',
            },
            {
              do: 'Plan the test: does a story change sharing?',
              ask: 'To test that, how should the children be placed in groups?',
              replies: ['Let the shyest children hear the story', 'Hear the story or a neutral one, chosen by coin flip', 'Let parents choose the group'],
              right: 1,
              why: 'Random assignment makes the groups comparable, and a neutral story gives you a control group. Choosing by trait or by parent mixes other differences into the result.',
            },
          ],
          record: 'In your own words: what makes a measure of behavior reliable?',
          after: 'That is the daily work of a developmental lab. Two careful watchers and a clear definition.',
        },
      },
      {
        solve: {
          title: 'How well did the observers agree?',
          prompt: 'Tomas and you each marked 20 half-minute intervals (ten minutes in all), ticking whether the child shared. You gave the same mark in 17 of the 20. What is the percent agreement?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Percent agreement is intervals where you agreed, divided by all intervals.',
            '17 ÷ 20 = 0.85. Turn that into a percent.',
          ],
          solution: 'Agreements ÷ total = 17 ÷ 20 = 0.85, which is 85%. Labs aim high here; a low number means the definition needs work.',
          after: 'Eighty-five percent. Good enough to trust, and you now know how to check it.',
        },
      },
      {
        note: {
          prompt: 'Think of a claim you saw online about people. In your own words, how would you test it, and could you run an experiment?',
          example: 'Claim: playing violent games makes teens aggressive. I would measure aggression with a clear definition and randomly assign teens to different games. A survey alone could not show cause.',
        },
      },
      { say: 'One last point. Even a good study can be a fluke. The best findings are replicated: other labs repeat them and get the same result.' },
    ],
    recap: [
      'A study turns a hunch into a prediction, defines what it will measure, collects data, and invites others to check it.',
      'Only an experiment with random assignment can show cause. A correlation shows a link, and a third variable may explain it.',
      'Reliability means careful observers agree. Percent agreement is one simple way to check it.',
      'Studies with people need consent, the freedom to leave, debriefing and review.',
    ],
    words: [
      { term: 'hypothesis', means: 'a testable prediction that could turn out wrong' },
      { term: 'operational definition', means: 'exactly what will be counted or measured' },
      { term: 'independent variable', means: 'the thing the researcher changes' },
      { term: 'dependent variable', means: 'the thing that gets measured' },
      { term: 'random assignment', means: 'using chance to place people in groups' },
      { term: 'correlation', means: 'a link between two things that vary together' },
      { term: 'informed consent', means: 'agreeing to take part after being told what it involves' },
      { term: 'reliability', means: 'getting consistent results, such as two observers agreeing' },
    ],
    homework: {
      deed: 'Pick a claim about people and design a test for it',
      how: 'Find one claim about behavior in an article or video, such as "multitasking makes you more productive." On paper write: the hypothesis, an operational definition of each thing measured, what you would change, what you would measure, and how you would assign people. Then note one reason a correlation alone could mislead you here.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy101-2',
    title: 'The brain, the senses and behavior',
    minutes: 13,
    goals: [
      'Describe how a neuron passes a signal',
      'Match the brain\'s main parts to what they do',
      'Explain why what you perceive is built by the brain, not copied',
    ],
    steps: [
      {
        say: "Come on in. Today we look at the hardware. Everything you think, feel or do runs through a three-pound organ in your skull.",
        board: {
          title: 'PSY 101 · Lesson 2: Brain and senses',
          lines: [
            'Neurons: the cells that signal',
            'The brain, part by part',
            'Senses turn the world into signals',
            'Perception: the brain fills in and decides',
          ],
        },
      },
      { say: 'The brain has roughly 86 billion neurons. It is about two percent of your weight and burns about twenty percent of your resting energy.' },
      {
        say: 'A neuron receives signals on its dendrites, sends an electrical pulse down its axon, then hands off chemically. That handoff is the key idea.',
        board: {
          title: 'How a neuron passes a signal',
          lines: [
            'Dendrites receive · cell body adds up · axon sends',
            'The pulse reaches the end of the axon',
            'It releases neurotransmitters across the synapse (gap)',
            'They fit receptors on the next cell: it fires or stays quiet',
          ],
        },
      },
      { say: 'Neurotransmitters are chemical messengers. Dopamine is tied to reward and movement. Serotonin to mood and sleep. GABA calms. Glutamate excites.' },
      { say: 'Many drugs and medications work by changing this handoff. Keep that in mind. It is why chemistry can change mood.' },
      {
        check: {
          ask: 'A signal travels down a neuron to the end of its axon. What happens next to carry it to the next neuron?',
          replies: [
            'The axon touches the next neuron directly',
            'Neurotransmitters cross the synapse and bind to receptors',
            'The signal jumps across as a spark of light',
            'The next neuron grows toward it',
          ],
          right: 1,
          why: 'Between neurons there is a tiny gap, the synapse. The first cell releases neurotransmitters, which fit receptors on the next cell and tell it to fire or stay quiet.',
        },
      },
      {
        say: 'Now the organ itself. Think of it in layers, from old and simple to new and flexible.',
        board: {
          title: 'The brain, part by part',
          lines: [
            'Brainstem: breathing, heartbeat, alertness',
            'Cerebellum: balance and smooth, practiced movement',
            'Limbic: amygdala (threat, fear), hippocampus (new memories)',
            'Cortex lobes: frontal, parietal, temporal, occipital',
          ],
        },
      },
      { say: 'The cortex, the wrinkled outer layer, does the heavy work. Frontal: planning, movement. Parietal: touch, space. Temporal: hearing. Occipital: sight.' },
      { say: 'In 1848 a railroad foreman, Phineas Gage, survived an iron rod through his frontal lobe. Reports say his personality changed.' },
      { say: 'Be careful: popular tellings of that story are exaggerated. It still shows that damage in one place changes behavior in particular ways.' },
      {
        say: 'Now the senses. Every sense does the same job, called transduction: it turns energy from the world into neural signals.',
        board: {
          title: 'Sensation to perception',
          lines: [
            'Light, sound, touch, chemicals: forms of energy',
            'Receptors transduce them into neural signals',
            'Eye: light, retina (rods, cones), optic nerve, occipital lobe',
            'Perception = the brain interpreting those signals',
          ],
        },
      },
      { say: 'Rods work in dim light and see no color. Cones need brighter light and give color and fine detail. Keep that in mind.' },
      {
        check: {
          ask: 'At dusk, a red rose looks dark gray. Which explains it?',
          replies: ['Cones need bright light for color; dim light leaves rods, which see no color', 'Rods work only in bright light', 'The optic nerve closes at dusk', 'The occipital lobe turns off'],
          right: 0,
          why: 'Cones give color but need brighter light. In dim light rods take over, and they signal only light and dark, so colors fade.',
        },
      },
      {
        check: {
          ask: 'Phineas Gage-type damage to the frontal lobe is most likely to affect which of these?',
          replies: ['Seeing colors', 'Planning and controlling behavior', 'Balance when walking', 'Breathing and heartbeat'],
          right: 1,
          why: 'The frontal lobes support planning, judgment and self-control. Vision sits at the back, balance in the cerebellum and breathing in the brainstem.',
        },
      },
      { say: 'Perception is not a camera. The brain guesses, fills in gaps, and uses what it expects. Let me show you.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The Stroop cards and the blind spot',
          at: 0,
          intro: 'Come to the demonstration table. I have my Stroop cards, and a card with a cross and a dot. Two small demonstrations of the brain at work.',
          steps: [
            {
              do: 'Name the ink color of a card of colored blocks',
              see: 'Red, blue, green, yellow. You name them quickly, one after another, without effort.',
            },
            {
              do: 'Name the ink color of words like RED printed in blue ink',
              see: 'You slow down and stumble. Part of you read the word without being asked, and it fights the color you were told to name.',
            },
            {
              do: 'Ask why the second card is slower',
              ask: 'Why is the clash card slower?',
              replies: ['Reading is so automatic it interferes with naming the color', 'Blue ink is harder to see than red', 'Words are always processed slower than colors'],
              right: 0,
              why: 'Skilled readers read words automatically. That automatic response competes with the deliberate task of naming ink. John Ridley Stroop described this in 1935.',
            },
            {
              do: 'Cover your left eye, stare at the cross, move the card in',
              see: 'Somewhere around a foot away, the dot to the right of the cross vanishes. It has landed on the blind spot, where the optic nerve leaves the eye and there are no receptors.',
            },
            {
              do: 'Notice what you see where the dot was',
              ask: 'Where the dot disappeared, what do you see?',
              replies: ['A black hole', 'Blank page, as the brain fills in the background', 'A blur'],
              right: 1,
              why: 'You never see a hole. The brain fills in the gap with the surrounding pattern. Everyone has this blind spot; perception is constructed.',
            },
          ],
          record: 'In your own words: what did the Stroop card and the blind spot each show about how the brain works?',
          after: 'Automatic habits and active guessing. Both are running right now, behind your awareness.',
        },
      },
      {
        solve: {
          title: 'The brain\'s energy bill',
          prompt: 'The brain uses about 20% of the energy the body burns at rest. If a person burns 2,000 Calories a day at rest, about how many does the brain use?',
          answer: 400,
          unit: 'Calories',
          hints: [
            'Twenty percent is 0.20 as a decimal.',
            '0.20 × 2,000 = 400.',
          ],
          solution: '20% of 2,000 Calories: 0.20 × 2,000 = 400 Calories a day. A small organ with a large appetite.',
          after: 'Four hundred Calories a day for a brain at rest. Thinking is not free.',
        },
      },
      {
        note: {
          prompt: 'In your own words: pick one brain part and say what it does and what might happen if it were damaged.',
          example: 'The hippocampus helps form new memories. If it were damaged, someone might remember their childhood but not what happened this morning.',
        },
      },
    ],
    recap: [
      'Neurons signal electrically along the axon and chemically across the synapse, using neurotransmitters.',
      'The brainstem keeps you alive, the cerebellum smooths movement, the limbic system handles emotion and memory, and the cortex plans and decides.',
      'Senses transduce energy into signals; perception is the brain interpreting them, filling gaps, and relying on habit.',
    ],
    words: [
      { term: 'neuron', means: 'a nerve cell that sends signals' },
      { term: 'synapse', means: 'the gap between two neurons where signals pass chemically' },
      { term: 'neurotransmitter', means: 'a chemical messenger released across a synapse' },
      { term: 'cortex', means: 'the brain\'s wrinkled outer layer, for planning and awareness' },
      { term: 'hippocampus', means: 'a limbic structure that helps form new memories' },
      { term: 'amygdala', means: 'a limbic structure involved in threat and fear' },
      { term: 'transduction', means: 'turning outside energy into neural signals' },
      { term: 'perception', means: 'the brain\'s interpretation of sensory signals' },
    ],
    homework: {
      deed: 'Find your blind spot and run the Stroop test on a friend',
      how: 'Draw a small plus sign and a dot about 3 inches apart on a piece of paper. Close your left eye, stare at the plus with your right, and move the paper nearer and farther until the dot disappears. Then write 12 color words, each in a different ink color that does not match the word, and time a friend naming the inks. Compare with a list of colored blocks.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy101-3',
    title: 'Learning, memory and thinking',
    minutes: 14,
    goals: [
      'Tell classical conditioning from operant conditioning',
      'Describe the stages of memory and why forgetting happens',
      'Use two study methods that the evidence supports',
    ],
    steps: [
      {
        say: "Welcome back. Today is about how experience changes you. Learning is a lasting change in behavior from experience.",
        board: {
          title: 'PSY 101 · Lesson 3: Learning and memory',
          lines: [
            'Classical conditioning: associating signals',
            'Operant conditioning: consequences shape actions',
            'Memory: encode, store, retrieve',
            'Forgetting, and how to study',
          ],
        },
      },
      {
        say: "Pavlov, a Russian physiologist, noticed his dogs drooled at the sight of the lab assistant. They had learned that the person meant food.",
        board: {
          title: 'Classical conditioning',
          lines: [
            'Food (unconditioned stimulus) → drool (unconditioned response)',
            'Bell alone does nothing at first (neutral)',
            'Bell + food, repeated: bell predicts food',
            'Bell alone (conditioned stimulus) → drool (conditioned response)',
          ],
        },
      },
      { say: 'It is learning by association, and it happens in you. The smell of a hospital makes your stomach tighten. A song brings back a summer.' },
      { say: 'If the bell keeps sounding with no food, the response fades. That is extinction. After a rest it can return briefly: spontaneous recovery.' },
      {
        say: 'Operant conditioning is different: you learn from the consequences of what you do. B. F. Skinner mapped it carefully.',
        board: {
          title: 'Operant conditioning',
          lines: [
            'Reinforcement makes behavior MORE likely',
            '  Positive: add something good (praise, a treat)',
            '  Negative: remove something bad (the alarm stops)',
            'Punishment makes behavior LESS likely',
            '  Positive: add something bad · Negative: remove something good',
          ],
        },
      },
      { say: 'Watch the words. Positive means adding. Negative means removing. Neither one means good or bad.' },
      {
        check: {
          ask: 'A teen cleans her room and her dad stops nagging. Her room-cleaning rises. What is this?',
          replies: ['Positive reinforcement', 'Negative reinforcement', 'Positive punishment', 'Classical conditioning'],
          right: 1,
          why: 'Something unpleasant, the nagging, was removed, and the behavior went up. Removing a bad thing to increase behavior is negative reinforcement. Negative does not mean punishment.',
        },
      },
      { say: 'When rewards come matters. A slot machine pays after an unpredictable number of pulls. That variable ratio schedule makes habits hard to extinguish.' },
      { say: 'Now memory. A classic model has three stages: a brief sensory memory, a small working memory, and a vast long-term memory.' },
      {
        say: 'Remembering is three jobs. Fail at any one and you "forget".',
        board: {
          title: 'Memory',
          lines: [
            'Encoding: getting it in (attention helps a lot)',
            'Storage: keeping it over time',
            'Retrieval: getting it back out',
            'Long-term: explicit (facts, events) · implicit (riding a bike)',
          ],
        },
      },
      { say: 'Working memory is small. Miller said seven plus or minus two items in 1956. Newer work suggests nearer four, which is why chunking helps.' },
      { say: 'Memory is rebuilt each time, not played back. Loftus and Palmer asked how fast cars went when they "smashed" or "hit". "Smashed" got higher guesses.' },
      { say: 'So the wording of a question can change a memory. Confident does not mean accurate, and that matters for eyewitnesses.' },
      {
        check: {
          ask: 'You study for a test by rereading your notes five times. A friend uses practice questions with no notes. Which is more likely to help in the long run?',
          replies: ['Rereading, because it feels fluent', 'Practice questions, because retrieving strengthens memory', 'They are the same', 'Rereading, because it takes longer'],
          right: 1,
          why: 'Retrieval practice, also called the testing effect, beats rereading. Rereading feels easy, which fools you into thinking you know it. Spacing sessions out helps too.',
        },
      },
      { say: 'Spacing helps too. Three short sessions across a week beat one long night before the test. Practice questions plus spacing is a strong plan.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Dana\'s word list',
          at: 2,
          intro: 'Come over to the testing table. Dana is doing the memory study. We are going to see how a list gets remembered, and how it gets lost.',
          steps: [
            {
              do: 'Read Dana twelve words, once',
              see: 'You read: window, apple, hammer, river, candle, garden, pencil, ladder, button, orange, mirror, planet. Then you ask her to write down all she remembers.',
            },
            {
              do: 'Look at her list',
              ask: 'Which words is she most likely to have written?',
              replies: ['The first few and the last few', 'Only the middle ones', 'Every fourth word'],
              right: 0,
              why: 'This is the serial position effect. Early items get rehearsed into long-term memory (primacy) and the last ones are still in working memory (recency).',
            },
            {
              do: 'Repeat, but have her count backward for 30 seconds first',
              see: 'This time she remembers the first words about as well, but the last ones are mostly gone.',
            },
            {
              do: 'Work out why the end vanished',
              ask: 'Why did counting backward hurt the last words?',
              replies: ['It erased long-term memory', 'It pushed the last words out of working memory', 'It made her lose interest'],
              right: 1,
              why: 'The end of the list was held in working memory, which is small and easy to overwrite. The counting took up that space. The early words were already stored.',
            },
            {
              do: 'Try the digits 149217762001, then 1492 · 1776 · 2001',
              see: 'Twelve separate digits are a struggle. Read as three dates, she holds them easily.',
            },
          ],
          record: 'In your own words: how could you use chunking or rehearsal to remember a phone number or a shopping list?',
          after: 'That is chunking. Group items by meaning, and working memory holds far more.',
        },
      },
      {
        solve: {
          title: 'Rewards on a schedule',
          prompt: 'A rat gets one food pellet for every 5 lever presses (a fixed ratio of 5). How many pellets does it earn in 60 presses?',
          answer: 12,
          unit: 'pellets',
          hints: [
            'One pellet per 5 presses.',
            '60 ÷ 5 = 12.',
          ],
          solution: 'A fixed ratio of 5 means one reward per 5 responses. 60 ÷ 5 = 12 pellets. A variable ratio of 5 would pay 12 times on average, but unpredictably.',
          after: 'Twelve pellets. On a variable schedule the same average feels like a gamble, and animals press harder.',
        },
      },
      {
        explain: {
          ask: 'In your own words: the difference between classical and operant conditioning. Give an example of each.',
          look: ['association', 'stimulus', 'consequence', 'reinforcement', 'before', 'after'],
          model: 'Classical conditioning links two signals: a bell that comes before food comes to cause drooling. Operant conditioning is about consequences: a behavior followed by a reward becomes more likely.',
        },
      },
    ],
    recap: [
      'Classical conditioning links a signal with what it predicts. Operant conditioning shapes behavior by its consequences.',
      'Reinforcement raises behavior and punishment lowers it. Positive adds something; negative takes something away.',
      'Memory is encoding, storage and retrieval, and it is rebuilt each time, so it can be changed.',
      'Retrieval practice and spacing beat rereading.',
    ],
    words: [
      { term: 'classical conditioning', means: 'learning that one signal predicts another' },
      { term: 'operant conditioning', means: 'learning from the consequences of your actions' },
      { term: 'reinforcement', means: 'a consequence that makes a behavior more likely' },
      { term: 'extinction', means: 'the fading of a learned response when it is no longer rewarded' },
      { term: 'working memory', means: 'the small space where you hold information in use' },
      { term: 'encoding', means: 'getting information into memory' },
      { term: 'chunking', means: 'grouping items into meaningful units' },
      { term: 'retrieval practice', means: 'testing yourself to strengthen memory' },
    ],
    homework: {
      deed: 'Study something with practice questions, three days apart',
      how: 'Pick a short topic you need to learn, a page from a class or ten vocabulary words. Write five questions with answers on the back of index cards. Test yourself without peeking, then check. Repeat three days later and again a week after that, noting which cards you missed each time. Compare with how you usually study.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy101-4',
    title: 'Emotion, motivation and mental health',
    minutes: 13,
    goals: [
      'Compare the main theories of how emotion arises',
      'Explain what drives motivation, and what undermines it',
      'Say what counts as a mental disorder and where to turn for help',
    ],
    steps: [
      {
        say: "Last lesson of the term. This one is about what moves you, what you feel, and when feeling bad needs more than willpower.",
        board: {
          title: 'PSY 101 · Lesson 4: Feeling and wellbeing',
          lines: [
            'Where emotions come from',
            'Stress and performance',
            'What motivates us',
            'Mental health, treatment, and getting help',
          ],
        },
      },
      { say: 'An emotion has parts: a body response, a thought, and a behavior or expression. Your heart pounds, you think "danger", you step back.' },
      {
        say: 'Which comes first? Psychologists have argued for a hundred years. Three classic answers are worth knowing.',
        board: {
          title: 'Three theories of emotion',
          lines: [
            'James-Lange: body reacts first, the feeling follows',
            'Cannon-Bard: body and feeling happen at the same time',
            'Two-factor (Schachter-Singer): arousal + how you label it',
            'Modern view: appraisal, how you judge what the event means',
          ],
        },
      },
      { say: 'Appraisal explains why the same racing heart is fear on a dark street and excitement on a roller coaster. The meaning you give it matters.' },
      {
        say: 'Stress is the body readying for a threat: fast heart, tight muscles, stress hormones. Hans Selye described three stages.',
        board: {
          title: 'Stress and performance',
          lines: [
            'Alarm: fight or flight',
            'Resistance: the body copes, on reserves',
            'Exhaustion: long stress wears the body down',
            'Yerkes-Dodson: some arousal helps; too much hurts',
          ],
        },
      },
      {
        check: {
          ask: 'Before a big exam you feel a little keyed up, and it helps you focus. Before an even bigger one you are so wound up you blank. What explains this?',
          replies: ['Exhaustion stage of stress', 'Performance rises with moderate arousal and falls when it is too high', 'Extinction of anxiety', 'Operant conditioning'],
          right: 1,
          why: 'This is the Yerkes-Dodson pattern: moderate arousal helps performance, but too much hurts it. Slowing your breathing can lower arousal back to the useful range.',
        },
      },
      { say: 'Now motivation. Intrinsic motivation is doing something because you enjoy it. Extrinsic is doing it for a reward or to avoid a penalty.' },
      { say: 'Rewards can backfire. In a classic study, children who loved drawing were promised a prize for it. Later they drew less on their own.' },
      {
        check: {
          ask: 'A boy reads for fun. His school pays him a coupon for each book; when the program ends he reads less than before. What best explains it?',
          replies: ['His reading skill declined', 'The reward turned reading into work, weakening intrinsic motivation', 'Extinction of a conditioned fear', 'Reaching the exhaustion stage'],
          right: 1,
          why: 'Rewards can shift a reason from "I enjoy it" to "I do it for the prize". When the prize stops, so does the reason. This is the overjustification effect.',
        },
      },
      {
        say: 'Self-determination theory says people thrive when three needs are met. It is a good checklist for any job or habit.',
        board: {
          title: 'Three needs (self-determination)',
          lines: [
            'Autonomy: I have a say in what I do',
            'Competence: I am getting better at it',
            'Relatedness: I belong with other people',
            'Meet these and motivation tends to follow',
          ],
        },
      },
      { say: 'You may have seen Maslow\'s pyramid of needs. It is a useful picture, but the strict climb from one level to the next has weak support.' },
      {
        say: 'Now mental health. A psychological disorder is a pattern of thoughts, feelings or behavior that causes real distress or gets in the way of life.',
        board: {
          title: 'What counts as a disorder',
          lines: [
            'Distress or impairment in daily life',
            'Not just an expected reaction (grief) or a difference',
            'Clinicians use the DSM-5-TR for criteria',
            'Common: about 1 in 5 U.S. adults has one in a year',
          ],
        },
      },
      { say: 'Sadness is normal. Depression is sadness or lost interest most of the day, nearly every day, for at least two weeks, along with other symptoms.' },
      { say: 'This is not a self-diagnosis tool. It is a reason to talk to someone. Treatments work: therapy, medication, or both, depending on the problem.' },
      { say: 'In the U.S., the 988 Suicide & Crisis Lifeline answers by call or text, any hour. Dial 988. Save it in your phone now, for yourself or a friend.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Answering a friend who is struggling',
          kind: 'write',
          prompt: 'A friend says, "I think I might be depressed and I\'m embarrassed." Write what you would say back, in 3 to 6 sentences: listen, take it seriously, and suggest one real next step.',
          starter: "Just snap out of it. Everyone feels sad sometimes.",
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'At least 35 words', words: [35, null] },
            { name: 'Suggests a real person to talk to', uses: 'counselor|therapist|doctor|professional|nurse|clinic' },
            { name: 'Takes it seriously, no brush-off', lacks: 'snap out|get over it|cheer up|just be happy' },
            { name: 'Offers your own support', uses: "\\bI(['’]m| am| will|['’]ll| can)\\b" },
          ],
          hints: [
            'Start by thanking them for telling you. Embarrassment is common, and there is nothing to be ashamed of.',
            'Suggest one real step: a doctor, a campus counseling center, or the 988 line if it gets dark. Offer to help them make the call.',
          ],
          solution: "Thank you for telling me. That took courage, and there is nothing to be embarrassed about. What you describe is real, and it is common. I think talking to a doctor or a counselor would help, and I can sit with you while you book it. I'm here, and if things ever feel unsafe you can call or text 988.",
          review: 'The professor looks for listening first, no minimizing, one concrete next step with a real source of help, and an honest offer of support.',
          after: 'Warm, specific, no judgment. That is more useful than any advice you could give.',
        },
      },
      {
        solve: {
          title: 'One in five',
          prompt: 'About 1 in 5 U.S. adults has a mental illness in a given year. In a lecture hall of 300 adults, about how many would that be?',
          answer: 60,
          unit: 'people',
          hints: [
            'One in five is the fraction 1/5.',
            '300 ÷ 5 = 60.',
          ],
          solution: '1 in 5 means a fifth of the group: 300 ÷ 5 = 60 people. It is common, which is part of why stigma does so much harm.',
          after: 'Sixty in a single lecture hall. You are never the only one.',
        },
      },
      {
        note: {
          prompt: 'Name something you do for its own sake and something you do mostly for a reward. How do they feel different?',
          example: 'I play guitar because I like it. I take a certain class only for the credit. Guitar feels like mine; the class feels like a chore.',
        },
      },
    ],
    recap: [
      'Emotion mixes body, thought and behavior. Modern theories stress appraisal: how you interpret what is happening.',
      'Some arousal helps performance; too much hurts. Long stress wears the body down.',
      'Motivation lasts when people feel autonomy, competence and belonging. Rewards can undermine interest in what you already enjoy.',
      'A disorder involves distress or impairment. Treatment works, and help is a call or text away: 988 in the U.S.',
    ],
    words: [
      { term: 'appraisal', means: 'your judgment of what an event means for you' },
      { term: 'stress response', means: 'the body\'s readying for a threat' },
      { term: 'intrinsic motivation', means: 'doing something because you enjoy it' },
      { term: 'extrinsic motivation', means: 'doing something for a reward or to avoid a penalty' },
      { term: 'autonomy', means: 'having a say in what you do' },
      { term: 'psychological disorder', means: 'a pattern causing real distress or impairment' },
      { term: 'psychotherapy', means: 'treatment by talking with a trained professional' },
    ],
    homework: {
      deed: 'Save 988 in your phone and learn your campus counseling center',
      how: 'Add 988 (the Suicide & Crisis Lifeline) to your phone contacts. Look up your school\'s counseling center: where it is, its hours, whether it is free, and how to book. Write the answers on a sticky note. Then jot three habits that help you manage stress, such as sleep, exercise or talking with a friend.',
      link: 'https://988lifeline.org',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'psy101-5',
    title: 'Spot the flaw: reading a study like a scientist',
    minutes: 13,
    goals: [
      'Name the flaws that weaken a study’s claim',
      'Judge whether a headline matches the design behind it',
      'Turn a difference between groups into an effect size',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the tools. This unit is practice. Today you read a claim the way a scientist does: politely, with questions.',
        board: {
          title: 'PSY 101 · Practice: read a study',
          lines: [
            'Unit one gave you the tools',
            'Now use them on messy, real claims',
            'Five questions for any headline',
            'Then run a small experiment yourself',
          ],
        },
      },
      { say: 'Here is a headline from the hallway board: “Chewing gum boosts exam scores.” Before you believe it, ask how anyone could know.' },
      {
        say: 'Copy these five questions. They work on a headline, a podcast claim or a textbook.',
        board: {
          title: 'Five questions for any claim',
          lines: [
            '1. Who was studied, and how many?',
            '2. How were the groups formed?',
            '3. What exactly was measured?',
            '4. Compared with what, and by how much?',
            '5. What else could explain it? Was it repeated?',
          ],
        },
      },
      { say: 'Here is the study behind the headline. Forty students chose to chew gum during an exam. Forty others chose not to. The chewers scored higher.' },
      { say: 'Look at question two. Nobody assigned the groups. Students chose, which is called self-selection. Maybe calm, prepared students are the ones who chew.' },
      {
        say: 'That hidden difference has a name. Learn these four, because they are the usual ways a good-looking study goes wrong.',
        board: {
          title: 'How studies go wrong',
          lines: [
            'Confound: a hidden difference mixed into the result',
            'Placebo effect: improving because you expect to',
            'Demand characteristics: guessing what the study wants',
            'Experimenter bias: seeing what you hope to see',
            'Double-blind: neither side knows who got what',
          ],
        },
      },
      { say: 'A confound is a second difference hiding in your comparison. Calm students differ from nervous ones in two ways at once, and you cannot separate them.' },
      {
        check: {
          ask: 'A trial gives 100 people a vitamin or a plain pill by coin flip. Neither they nor the staff measuring results know who got which. What is this?',
          replies: ['A correlational survey', 'A natural experiment', 'A double-blind experiment', 'A case study'],
          right: 2,
          why: 'Random assignment makes it an experiment, and hiding the groups from both sides makes it double-blind. That blocks placebo effects and experimenter bias.',
        },
      },
      { say: 'Now question four: by how much? A difference can be real and still tiny. We need a way to say how big it is, in units that do not depend on the test.' },
      { say: 'First, standard deviation. It measures how spread out scores are: roughly the typical distance of a score from the average.' },
      {
        say: 'Effect size divides the gap between group averages by that spread. It tells you how many spreads apart the groups are.',
        board: {
          title: 'Effect size',
          lines: [
            'Gap between the two group averages',
            'divided by the standard deviation',
            'About 0.2 is small, 0.5 medium, 0.8 large',
            'Rough rules of thumb, not laws',
          ],
        },
      },
      { say: 'Say scores average 70 with a spread of 10. A five point gain is half a spread, a medium effect. With a spread of 25, five points is barely noticeable.' },
      {
        check: {
          ask: 'Two programs each raise reading scores 6 points. A’s scores have a standard deviation of 6; B’s, 30. Which has the larger effect size?',
          replies: ['Program A, because 6 is a whole spread', 'Program B, because its spread is bigger', 'They are equal, both gain 6 points', 'Neither, since 6 points is never real'],
          right: 0,
          why: 'Effect size is the gap divided by the spread. A gives 6 ÷ 6 = 1.0, which is large. B gives 6 ÷ 30 = 0.2, which is small.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'A Stroop experiment, run properly',
          at: 0,
          intro: 'Come to the demonstration table. Dana will do the Stroop cards. We will compare two conditions and guard against a hidden confound.',
          steps: [
            {
              do: 'Time Dana on twenty matching cards',
              see: 'The word BLUE is printed in blue ink, RED in red, and so on. Dana names the ink color of all twenty in 14 seconds.',
            },
            {
              do: 'Time her on twenty mismatched cards',
              see: 'Now BLUE is printed in red ink. She must say the ink, not the word. She takes 23 seconds and stumbles twice.',
            },
            {
              do: 'Plan the next volunteer',
              ask: 'Dana did matching first, then mismatched. What could muddy the comparison?',
              replies: ['Nothing; order never matters', 'Practice may speed up the second set, hiding or inflating the gap', 'Mismatched cards are harder to print'],
              right: 1,
              why: 'Practice and fatigue are confounds tied to order. If everyone does the same order, the order effect and the condition effect get mixed together.',
            },
            {
              do: 'Choose a fix',
              ask: 'What is the best way to handle order?',
              replies: ['Let each volunteer choose the order', 'Half do matching first, half mismatched first, assigned by chance', 'Always put the easy set first'],
              right: 1,
              why: 'This is counterbalancing. Order effects spread evenly across both conditions, so they cancel out of the comparison.',
            },
          ],
          record: 'In your own words: what is a confound, and how did we guard against one here?',
          after: 'That is how real labs run even a one-minute test: define it, compare it, and balance out the order.',
        },
      },
      {
        solve: {
          title: 'How big was the gum effect?',
          prompt: 'Forty chewers averaged 78 on the exam and forty non-chewers averaged 74. The standard deviation in both groups was 12. What is the effect size? Round to two decimals.',
          answer: 0.33,
          tolerance: 0.01,
          hints: [
            'Start with the gap between the two averages.',
            'The gap is 78 − 74 = 4. Now divide it by the standard deviation, 12.',
          ],
          solution: 'Gap = 78 − 74 = 4. Effect size = 4 ÷ 12 ≈ 0.33. That is small to medium, and since the students chose their groups, it may not be caused by gum at all.',
          after: 'Small to medium, and confounded. A headline that skips both of those is selling something.',
        },
      },
      {
        note: {
          prompt: 'Find a headline about behavior or the brain. Which of the five questions can the article answer, and which can it not?',
          example: 'Headline: “Music makes kids smarter.” The article says nothing about how groups were formed or how big the effect was. I would not trust it yet.',
        },
      },
      { say: 'Replication matters too. A result seen once may be a fluke. A result that many labs have repeated deserves a warmer welcome.' },
      { say: 'None of this makes you a cynic. Plenty of findings hold up. The skill is deciding how much to trust a claim, not whether to trust anything.' },
    ],
    recap: [
      'Ask five questions of any claim: who, how grouped, what measured, compared with what and by how much, and what else could explain it.',
      'Self-selection, placebo effects and bias can hide inside a study. Random assignment and double-blind designs block them.',
      'Effect size is the gap between groups divided by the spread. It says how big a difference is, not just whether it exists.',
      'Counterbalancing spreads order effects evenly across conditions so they cancel out.',
    ],
    words: [
      { term: 'confound', means: 'a hidden difference that mixes into a result' },
      { term: 'self-selection', means: 'people choosing their own group, so groups differ in other ways' },
      { term: 'placebo effect', means: 'improving because you expect a treatment to help' },
      { term: 'double-blind', means: 'neither participants nor measurers know who got which treatment' },
      { term: 'standard deviation', means: 'a measure of how spread out scores are' },
      { term: 'effect size', means: 'the gap between groups in units of spread' },
      { term: 'replication', means: 'repeating a study to see if the result holds' },
    ],
    homework: {
      deed: 'Grade one headline about behavior with the five questions',
      how: '1. Find an article, post or video that claims something about behavior or the brain (for example, “music makes you smarter”). 2. Write the claim in one sentence. 3. Answer each of the five questions from what the source says; where it does not say, write “not stated.” 4. Give the claim a grade, Strong, Maybe or Weak, with two reasons. 5. Keep the page or note to show.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'psy101-6',
    title: 'Attention, multitasking and brain myths',
    minutes: 13,
    goals: [
      'Explain why attention is limited and what task switching costs',
      'Sort common brain claims into myth and fact',
      'Work out a switch cost from a simple test',
    ],
    steps: [
      {
        say: 'Last unit you met neurons, the cortex and the senses. Today you use them to settle arguments you will actually have, starting with your phone.',
        board: {
          title: 'PSY 101 · Practice: the working brain',
          lines: [
            'Attention is limited, and it is shared',
            'Your senses report, your brain interprets',
            'Myths that sound scientific',
            'Test a claim with numbers',
          ],
        },
      },
      { say: 'Attention is selective. You cannot take in everything, so your brain picks. What you pick gets processed well, and the rest barely registers.' },
      { say: 'In a famous 1999 study, people counted basketball passes in a video. About half never noticed a person in a gorilla suit walking through the game.' },
      {
        say: 'That is inattentional blindness, and it is normal. Here is how it fits with the rest of attention.',
        board: {
          title: 'Attention in practice',
          lines: [
            'Selective attention: you focus on one thing',
            'Inattentional blindness: missing what is in plain sight',
            'Task switching: moving between tasks costs time',
            'Most “multitasking” is fast switching',
            'Exception: a practiced task plus an easy one',
          ],
        },
      },
      {
        check: {
          ask: 'A driver is changing the radio and misses a cyclist who was clearly in view. What best explains it?',
          replies: ['Her eyes failed to see color', 'Inattentional blindness: attention was elsewhere', 'Her hippocampus was overloaded', 'The cyclist was in her blind spot'],
          right: 1,
          why: 'Her eyes took in the light, but attention was on the radio, so the cyclist never became a conscious perception. It is a failure of attention, not of the eyes.',
        },
      },
      { say: 'So can you text and study? Mostly you switch. Each switch makes working memory reload where you left off, which costs time and raises mistakes.' },
      {
        say: 'Sleep is the other big lever on attention. A short night slows reactions and brings more lapses, and people underestimate how impaired they are.',
        board: {
          title: 'Sleep and attention',
          lines: [
            'Short sleep slows reaction time',
            'Lapses of attention grow',
            'People underestimate their own impairment',
            'Most adults need about 7 or more hours',
          ],
        },
      },
      { say: 'Now the myths. People say we use only ten percent of the brain. Scans show activity throughout it, and damage almost anywhere causes some loss.' },
      { say: 'Another myth says people are left-brained or right-brained. The hemispheres do specialize, but they work together on nearly everything.' },
      {
        say: 'Here is a quick sorting list. Notice that the facts are less flashy than the myths, and more useful.',
        board: {
          title: 'Myth or fact?',
          lines: [
            'We use only 10% of the brain: myth',
            'Left-brain and right-brain personality types: myth',
            'Sleep loss hurts attention and memory: fact',
            'Learning changes the brain’s connections: fact',
            'Always ask: what test could show this wrong?',
          ],
        },
      },
      {
        check: {
          ask: 'An ad says its app “trains your creative right brain.” Which question is most worth asking?',
          replies: ['How many people downloaded it?', 'Does the ad look professional?', 'Is the founder famous?', 'Did a study compare users with a similar group who did not use it?'],
          right: 3,
          why: 'A fair comparison group is the test. Downloads, polish and fame say nothing about whether the app changes anything.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'The cost of switching',
          prompt: 'A student copies two lists of 26 items. Doing one list and then the other takes 40 seconds. Alternating item by item takes 58 seconds. By what percent did switching increase the time?',
          answer: 45,
          unit: 'percent',
          hints: [
            'Find the extra time first: 58 − 40.',
            'The extra is 18 seconds. Divide by the original 40, then multiply by 100.',
          ],
          solution: 'Extra time = 58 − 40 = 18 seconds. 18 ÷ 40 = 0.45, which is a 45% increase. That is a typical size of a switch cost on a simple task.',
          after: '45 percent slower, on an easy task. Imagine a hard one with a buzzing phone.',
        },
      },
      { say: 'Now use it. A friend says, “I study better with my phone buzzing. I can multitask.” You want to answer kindly and accurately.' },
      {
        code: {
          title: 'Answering a friend about multitasking',
          kind: 'write',
          prompt: 'Reply to your friend in 3 to 5 sentences. Be kind, explain the cost of switching, and suggest one change they can test.',
          starter: 'You can’t multitask. Put your phone away.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'At least 30 words', words: [30, null] },
            { name: 'Mentions switching', uses: 'switch' },
            { name: 'Suggests a change involving the phone', uses: 'phone|notification|airplane|silent|another room' },
            { name: 'No put-downs', lacks: 'stupid|lazy|you’re wrong|you are wrong' },
          ],
          hints: [
            'Start with something kind, like “I get why it feels that way.”',
            'Say that the brain is switching rather than doing two things at once, and that each switch costs time.',
            'End with one thing they can try, such as putting the phone in another room for 25 minutes.',
          ],
          solution: 'I get why it feels that way. When your phone buzzes, your brain is not doing two things at once. It is switching, and each switch costs a little time and a few mistakes. Try putting the phone in another room for one 25 minute block and see how much you finish.',
          review: 'The professor looks for kindness first, an accurate account of switching rather than true multitasking, and one concrete, testable change.',
          after: 'Kind, accurate and testable. That is exactly how to disagree with a friend.',
        },
      },
      {
        explain: {
          ask: 'In your own words, what is inattentional blindness, and name one real place where it matters.',
          look: ['attention', 'miss', 'notice', 'driving'],
          model: 'Inattentional blindness is failing to notice something clearly visible because attention is on something else. It matters in driving, where a distracted driver can look straight at a cyclist and never register them.',
        },
      },
      { say: 'A practical rule follows. If a task matters, give it one clear block with the phone out of reach. Do the switching on purpose, in the breaks.' },
      { say: 'Good work. The theme of today is that the brain is powerful and limited at once. Plan your day around the limits, not around the myths.' },
    ],
    recap: [
      'Attention is selective, so you can miss obvious things when your focus is elsewhere.',
      'Most multitasking is rapid switching, and each switch costs time and accuracy.',
      'Short sleep slows reactions and weakens attention, and people feel more capable than they are.',
      'The ten-percent and left-brain/right-brain claims are myths. Ask what evidence could show a claim wrong.',
    ],
    words: [
      { term: 'selective attention', means: 'focusing on one thing while filtering out others' },
      { term: 'inattentional blindness', means: 'missing something in plain sight because attention is elsewhere' },
      { term: 'task switching', means: 'moving your attention from one task to another' },
      { term: 'switch cost', means: 'the extra time and errors caused by switching tasks' },
      { term: 'hemisphere', means: 'one of the two halves of the brain' },
    ],
    homework: {
      deed: 'Time your own task-switching cost with a stopwatch',
      how: '1. Use a phone stopwatch. Write the letters A to Z in a row, then the numbers 1 to 26 under them, and time it (T1). 2. Now write them switching each time: A 1 B 2 C 3 and so on, and time it (T2). 3. Repeat both, doing the other version first this time, so practice does not fool you. 4. Average your two times for each version and work out the percent increase from T1 to T2. 5. Write one sentence on what it means for how you study.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'psy101-7',
    title: 'Learning and memory you can put to work',
    minutes: 14,
    goals: [
      'Sort everyday cases into classical and operant learning',
      'Choose study methods that research supports',
      'Build a review schedule you will actually follow',
    ],
    steps: [
      {
        say: 'In unit one you learned the names. Today you use them. Spot the learning in daily life, then bend your own study to match it.',
        board: {
          title: 'PSY 101 · Practice: learning that sticks',
          lines: [
            'Spot conditioning in habits, yours and others’',
            'Use memory research on how you study',
            'Test one idea at the testing table',
            'Make a review schedule you can follow',
          ],
        },
      },
      { say: 'Classical conditioning is a signal that predicts an event. Your phone’s buzz makes your stomach flip before you read the message. Nobody planned that.' },
      { say: 'Operant conditioning is about consequences. A result that follows a behavior changes how likely it is next time. A café punch card is a reward plan.' },
      {
        say: 'Here is a fast way to sort any case. Ask the questions in order.',
        board: {
          title: 'Sort it fast',
          lines: [
            'Does a signal predict an event? Classical',
            'Does a consequence change a behavior? Operant',
            'Behavior goes up: reinforcement. Down: punishment',
            'Something added: positive. Taken away: negative',
          ],
        },
      },
      {
        check: {
          ask: 'A teacher drops Friday homework after the class stays on task all week, and on-task behavior rises. What is that?',
          replies: ['Positive reinforcement', 'Negative reinforcement', 'Positive punishment', 'Classical conditioning'],
          right: 1,
          why: 'Something unwelcome, homework, is taken away after the behavior, and the behavior becomes more likely. That is negative reinforcement. Negative here means removed.',
        },
      },
      { say: 'Now memory. Rereading feels productive because the words look familiar. Familiar is not the same as known. That is the illusion of competence.' },
      { say: 'A better test is retrieval: close the book and pull the answer out. It strengthens the memory, and it shows you what you do not yet know.' },
      {
        say: 'Four moves have strong evidence behind them. They feel harder than rereading, and that effort is part of why they work.',
        board: {
          title: 'Study moves that work',
          lines: [
            'Retrieval practice: quiz yourself, don’t reread',
            'Spacing: spread sessions over days, not one night',
            'Interleaving: mix problem types in a session',
            'Sleep: memories are strengthened overnight',
            'Feels harder, works better',
          ],
        },
      },
      { say: 'Hermann Ebbinghaus charted forgetting in the 1880s. Memory drops quickly at first, then slowly. So reviews pay off when spaced out, not stacked.' },
      { say: 'Sleep helps too. It supports consolidation, the settling of new memories, so an all-night cram costs you twice: less review and less sleep.' },
      {
        check: {
          ask: 'You close your notes and test yourself with flashcards instead of rereading. Why does that help?',
          replies: ['It makes the words look more familiar', 'It saves time because you read less', 'It keeps working memory empty', 'Pulling answers out strengthens them and shows your gaps'],
          right: 3,
          why: 'Retrieval is a practice rep for memory itself. Rereading only gives a feeling of familiarity, and it hides what you would fail to recall.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Spaced or crammed?',
          at: 2,
          intro: 'Come to the testing table. Dana has two lists of twenty words. Same total study time. Different timing. Let’s see what a week does.',
          steps: [
            {
              do: 'Read how Dana studied each list',
              see: 'List A was studied in one 30-minute block. List B was studied in three 10-minute sessions on three days. Total study time was equal.',
            },
            {
              do: 'Test both lists a week later',
              see: 'Dana recalls 9 of the 20 words from list A and 14 of the 20 from list B.',
            },
            {
              do: 'Name what changed',
              ask: 'Both lists had the same study time. What explains the difference?',
              replies: ['List A had harder words', 'Dana got tired of list B', 'Spreading the sessions out improved retention', 'Memory is random'],
              right: 2,
              why: 'This is the spacing effect. Equal time spread over days is remembered better than the same time in one block.',
            },
            {
              do: 'Look for a flaw',
              ask: 'The two lists had different words. How could the lab fix this?',
              replies: ['Ignore it, words never matter', 'Swap which words go in which condition across volunteers', 'Use only short words', 'Test both lists on the same day'],
              right: 1,
              why: 'Counterbalancing again. If half the volunteers get the words in each condition, word difficulty cannot line up with the timing.',
            },
          ],
          record: 'In your own words: what does the spacing effect say about how to schedule studying?',
          after: 'Same hours, better memory. The schedule is as important as the effort.',
        },
      },
      {
        solve: {
          title: 'How big was the spacing gain?',
          prompt: 'After a week, the crammed list was recalled 9 of 20 words and the spaced list 14 of 20. How many percentage points higher was recall for the spaced list?',
          answer: 25,
          unit: 'percentage points',
          accept: ['25%', '25 points'],
          hints: [
            'Turn each score into a percent of 20 first.',
            '9 of 20 is 45%. 14 of 20 is 70%. Now subtract.',
          ],
          solution: '9 ÷ 20 = 45%. 14 ÷ 20 = 70%. The gap is 70 − 45 = 25 percentage points, a big difference for the same total time.',
          after: 'Twenty-five points for free. Spacing is the cheapest upgrade in studying.',
        },
      },
      {
        say: 'Turn that into a plan you can actually run. This is a schedule for any topic: a class unit, a language, a skill.',
        board: {
          title: 'A review schedule',
          lines: [
            'Day 1: learn it, then quiz yourself',
            'Day 2: quiz from memory',
            'Day 4 or 5: quiz again',
            'Day 10 to 14: quiz again',
            'Missed an answer? Quiz it sooner next time',
          ],
        },
      },
      {
        note: {
          prompt: 'Pick something you are learning now. Write the first three questions you would use to quiz yourself on it, without looking.',
          example: 'Topic: classical vs operant conditioning. 1. What is the difference in what is paired with what? 2. Give an example of negative reinforcement. 3. What is extinction?',
        },
      },
      { say: 'This works for skills, not only facts. A pianist replays hard passages after a break, not endlessly in one sitting. Space it, test it, sleep on it.' },
      { say: 'And be patient with yourself. If a quiz shows gaps, that is the method working. Finding a gap now is much cheaper than finding it on the exam.' },
    ],
    recap: [
      'Signals that predict events are classical conditioning. Consequences that change a behavior are operant.',
      'Reinforcement raises a behavior and punishment lowers it. Positive adds something, negative takes something away.',
      'Retrieval practice, spacing, interleaving and sleep beat rereading and cramming.',
      'Equal study time spread over days is remembered better than one block, by a lot.',
    ],
    words: [
      { term: 'negative reinforcement', means: 'taking away something unpleasant so a behavior rises' },
      { term: 'illusion of competence', means: 'feeling you know something because it looks familiar' },
      { term: 'spacing effect', means: 'better memory when study is spread over time' },
      { term: 'interleaving', means: 'mixing different kinds of problems in one session' },
      { term: 'consolidation', means: 'the settling of new memories, helped by sleep' },
    ],
    homework: {
      deed: 'Quiz yourself on one topic and schedule three reviews',
      how: '1. Pick something you really want to learn: a class unit, vocabulary, a skill. 2. Write ten quiz questions on cards or paper. 3. Today, test yourself from memory and mark the ones you missed. 4. Put three more quiz dates on your calendar: tomorrow, day 4 or 5, and day 10 to 14. 5. Show the questions and the calendar entries. Paper cards are fine; Anki is a free option.',
      link: 'https://apps.ankiweb.net',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'psy101-8',
    title: 'Stress, feelings and follow-through',
    minutes: 14,
    goals: [
      'Rewrite a harsh thought into a more accurate one',
      'Turn a vague goal into an if-then plan',
      'Score a rating scale that has a reversed item',
    ],
    steps: [
      {
        say: 'Unit one gave you the theories. Today you use them on a bad Tuesday. These small skills have research behind them, and I will say where they stop.',
        board: {
          title: 'PSY 101 · Practice: feelings and drive',
          lines: [
            'Stress is a signal, not a verdict',
            'Reappraisal: rethink what the event means',
            'If-then plans beat vague goals',
            'Know when a feeling needs real help',
          ],
        },
      },
      { say: 'Remember appraisal: the meaning you give an event shapes the feeling. Two students get a C. One thinks, “I’m done.” One thinks, “I know what to fix.”' },
      {
        say: 'Rethinking a situation on purpose is called cognitive reappraisal. Here are the moves.',
        board: {
          title: 'Reappraisal in four moves',
          lines: [
            '1. Notice the thought: what did I just tell myself?',
            '2. Check the facts: what do I actually know?',
            '3. Find a more accurate view, not a cheerful lie',
            '4. Pick one small next step',
          ],
        },
      },
      { say: 'Reappraisal is not positive thinking. If you did bomb the quiz, the facts say so. What changes is “I am a failure” into “I need a different plan.”' },
      {
        check: {
          ask: 'After a bad presentation, Jo thinks, “Everyone saw I’m hopeless.” Which is the best reappraisal?',
          replies: [
            'Nobody noticed anything; it was perfect',
            'I will never present again',
            'It went worse than I wanted. Two slides ran long, and I can rehearse those',
            'Presentations do not matter anyway',
          ],
          right: 2,
          why: 'A good reappraisal stays with the facts: it went poorly in specific ways. Then it moves to something you can change. Denial and giving up do neither.',
        },
      },
      { say: 'Motivation is the other half. A vague goal like “get fit” rarely works. If-then plans work better. Researchers call them implementation intentions.' },
      {
        say: 'You pick a cue and a small action, and you tie them together ahead of time, so you do not have to decide in the moment.',
        board: {
          title: 'An if-then plan',
          lines: [
            'If: a specific time or cue',
            'Then: one small action',
            'Example: If I finish dinner, I review cards for 10 minutes',
            'Small enough for a bad day',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best if-then plan for studying?',
          replies: ['I will try harder this week', 'Someday I will study more', 'I will study when I feel motivated', 'If I sit down after lunch, I open my notes and do five practice questions'],
          right: 3,
          why: 'It names a cue, after lunch, and a small action, five questions. The others have no cue and nothing specific, so there is nothing to carry out.',
        },
      },
      { say: 'Scales help, with care. A questionnaire turns a feeling into a number. Some items are worded backward so no one can circle one number all the way.' },
      { say: 'Reverse scoring flips those items. On a one to five scale, a rating of 2 on a reversed item counts as 4. You subtract the rating from six.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Scoring a stress scale',
          prompt: 'A made-up practice scale has five items, each rated 1 to 5, where higher means more stress. Item 3, “I felt confident handling my problems,” is reverse scored. The ratings are 4, 3, 2, 5, 3 for items 1 to 5. What is the total score?',
          answer: 19,
          hints: [
            'Only item 3 is reversed. The others count as written.',
            'Item 3 was rated 2, so it counts as 6 − 2 = 4.',
            'Add 4 + 3 + 4 + 5 + 3.',
          ],
          solution: 'Item 3 reversed: 6 − 2 = 4. Total = 4 + 3 + 4 + 5 + 3 = 19 out of a possible 25. This is a practice scale, not a medical test.',
          after: '19 of 25. A number like this can track your week. It cannot diagnose anything.',
        },
      },
      { say: 'Now try reappraisal on paper. Remember, this is a study-and-life skill, not therapy, and it will not replace help when you need it.' },
      {
        code: {
          title: 'Reappraise a harsh thought',
          kind: 'write',
          prompt: 'The thought is “I bombed that quiz, so I’m a failure.” Write 2 to 4 sentences that stick to the facts, offer a more accurate view, and name one next step.',
          starter: 'I bombed that quiz, so I’m a failure and I always will be.',
          tests: [
            { name: '2 to 4 sentences', sentences: [2, 4] },
            { name: 'At least 25 words', words: [25, null] },
            { name: 'Drops the labels failure and always', lacks: 'i[’\']m a failure|i am a failure|always will|never will' },
            { name: 'Names a next step', uses: 'next|plan|will|tomorrow|ask|review|practice' },
            { name: 'Mentions one concrete fact', uses: 'quiz|score|question|topic|studied' },
          ],
          hints: [
            'State the fact plainly: the quiz went badly. Do not deny it.',
            'Replace “failure” with something specific you can describe, like which topic you missed.',
            'End with one step you can do this week.',
          ],
          solution: 'The quiz did not go well, and that is disappointing. It covered two topics I studied only once, which tells me about my study plan, not about who I am. This week I will review those topics twice and ask my professor about the questions I missed.',
          review: 'The professor looks for honesty about the facts, no labeling of the self, a more accurate view and one concrete next step.',
          after: 'Honest and specific. You did not lie to yourself, and you still got a plan.',
        },
      },
      {
        say: 'One more skill is knowing when a skill is not enough. Some feelings need a person, a doctor or a counselor. This list is worth saving.',
        board: {
          title: 'When to reach out',
          lines: [
            'Weeks of low mood or constant worry',
            'Trouble sleeping, eating or concentrating',
            'Pulling away from people or things you enjoy',
            'Thoughts of hurting yourself: call or text 988 now',
          ],
        },
      },
      {
        note: {
          prompt: 'Write one if-then plan for next week for something you want to do. Name the cue and the small action.',
          example: 'If I get back from class, then I put my shoes on and walk for 10 minutes before I sit down.',
        },
      },
      { say: 'Small skills, used on purpose, add up. A plan you can do on a bad day beats a perfect plan you drop by Thursday.' },
      { say: 'Well done. And remember that asking for help early is also a skill, and one of the best.' },
    ],
    recap: [
      'Reappraisal means checking the facts and finding a more accurate view and a next step. It is not forced cheer.',
      'An if-then plan ties a specific cue to one small action, so you do not have to decide in the moment.',
      'On a scale, reversed items are flipped by subtracting the rating from one more than the top of the scale.',
      'Weeks of low mood or worry, or any thought of self-harm, call for a real person. In the U.S., call or text 988.',
    ],
    words: [
      { term: 'cognitive reappraisal', means: 'rethinking what a situation means to change how it feels' },
      { term: 'implementation intention', means: 'an if-then plan that links a cue to an action' },
      { term: 'reverse scoring', means: 'flipping a backward-worded item before adding up a scale' },
      { term: 'rating scale', means: 'a set of numbered choices for reporting a feeling or opinion' },
    ],
    homework: {
      deed: 'Write one reappraisal and one if-then plan, then test the plan',
      how: '1. Think of something frustrating from this week. Write the first thought you had, the facts you actually know, a more accurate view and one next step. 2. Write one if-then plan for next week, naming a cue and a small action. 3. Put the plan where you will see it, such as a sticky note or a phone reminder. 4. At the end of the week, write whether you did it and what got in the way.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'psy101-9',
    title: 'On the job: feedback that changes behavior',
    minutes: 13,
    goals: [
      'Describe a work problem as countable behavior, not attitude',
      'Give feedback that names the situation, the behavior and its impact',
      'Write a short team note a manager would stand behind',
    ],
    steps: [
      {
        say: 'Unit three is the job. Each lesson is one case, the way you would meet it at work. Today: Priya runs a bike shop with six staff.',
        board: {
          title: 'On the job: feedback that works',
          lines: [
            'Case: a shop where closing tasks get missed',
            'Behavior first, person second',
            'Reinforce what you want to see more of',
            'End with a short note a boss would sign',
          ],
        },
      },
      { say: 'The closing checklist gets done fully on only three nights in ten. Priya’s first thought is, “They just don’t care.” She is guessing.' },
      {
        say: 'Attitude is a guess. Behavior is something you can count. So Priya starts by counting, which is what you learned in unit one.',
        board: {
          title: 'Count before you judge',
          lines: [
            'Define it: every item ticked and initialed',
            'Baseline: 3 of 10 nights complete',
            'Ask: what happens right after closing is done?',
            'Ask: what makes it hard to do?',
          ],
        },
      },
      { say: 'The second question is the useful one. Priya finds the checklist lives in a drawer, and nobody can find a pen at closing. Part of this is setup.' },
      { say: 'The first question matters too. Right now, finishing the list earns nothing, and skipping it costs nothing. You know what that does to a behavior.' },
      {
        say: 'Now the conversation. A tool many managers use is called situation, behavior, impact. Keep it to the facts.',
        board: {
          title: 'Feedback in three parts',
          lines: [
            'Situation: when and where',
            'Behavior: what you saw, not what you assume',
            'Impact: what it caused',
            'Then: one clear request, or a thank you',
          ],
        },
      },
      { say: 'Compare “You’re careless” with “Tuesday close, the register wasn’t counted, so Wednesday’s opener started short. Can you count it before you leave?”' },
      {
        check: {
          ask: 'Which is the best feedback for a missed closing task?',
          replies: [
            'You never take this job seriously.',
            'Do better next time, please.',
            'Some of us care more than others.',
            'Tuesday the floor wasn’t swept, so Wednesday opened late. Can you sweep before closing?',
          ],
          right: 3,
          why: 'It names the situation, the behavior and the impact, then makes one clear request. The others judge the person and give nothing to act on.',
        },
      },
      { say: 'Then reinforce. Thank people the same day for the specific thing they did. A prompt, specific thank you from the boss is a real reinforcer.' },
      { say: 'Be careful with big rewards and punishment. A bonus can make people work only for the bonus. Punishment mostly teaches people to hide mistakes.' },
      {
        check: {
          ask: 'Priya wants fewer missed tasks next month. Which plan fits what psychology says?',
          replies: [
            'Fine anyone who misses a task',
            'Post the names of people who missed',
            'Put a pen and the checklist at the register, thank the closer daily, track complete nights',
            'Wait for a better crew',
          ],
          right: 2,
          why: 'It fixes the setup, reinforces the behavior promptly and keeps counting. Fines and public shaming breed hiding and resentment.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Did the change work?',
          prompt: 'Before the change, 3 of 10 closings were complete. In the next four weeks, 18 of 24 closings were complete. By how many percentage points did the rate rise?',
          answer: 45,
          unit: 'percentage points',
          accept: ['45%', '45 points'],
          hints: [
            'Turn each into a percent of its own total first.',
            '3 of 10 is 30%. 18 of 24 is 75%. Subtract.',
          ],
          solution: '3 ÷ 10 = 30%. 18 ÷ 24 = 75%. The rise is 75 − 30 = 45 percentage points. It is a before-and-after, not an experiment, so Priya should say “rose,” not “proved.”',
          after: 'Forty-five points. And notice the honest word: rose, not proved.',
        },
      },
      {
        say: 'The result goes to the team in a note. A good note is short and numbers-first, and it does not name anyone in a group message.',
        board: {
          title: 'The note a boss would sign',
          lines: [
            'Open with thanks or the goal',
            'One number: where we were, where we are',
            'One request, with a date',
            'No names in a group message',
          ],
        },
      },
      {
        code: {
          title: 'Priya’s note to the team',
          kind: 'write',
          prompt: 'Write Priya’s note to the team in 3 to 6 sentences: thank them, give the numbers, and make one clear request. No blame.',
          starter: 'Team, you are lazy and I am tired of it. Close properly or else.',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
            { name: 'Makes a request', uses: 'can you|could you|please|let’s|let us' },
            { name: 'No blame words', lacks: 'lazy|careless|attitude|never take|or else' },
          ],
          hints: [
            'Open with thanks, then give the before-and-after in plain numbers.',
            'Use numbers like 3 of 10 and 18 of 24 so people can see the change.',
            'End with one request, such as keeping the pen and checklist at the register.',
          ],
          solution: 'Thank you all for the work at closing this month. Closings were complete on 3 of 10 nights before, and 18 of 24 nights since we moved the checklist and pen to the register. Please keep using that spot, and can you sign off every item before you lock up? I will post the count each Friday.',
          review: 'The professor looks for thanks, concrete numbers, one specific request and no blame or threats.',
          after: 'Thanks, numbers, one request. That is a note people actually act on.',
        },
      },
      {
        note: {
          prompt: 'Think of feedback you once got that helped, or didn’t. Which of situation, behavior and impact was there, or missing?',
          example: 'A coach said, “Your serve toss drifts left, so you miss the box.” That named all three. My old boss just said I needed more energy.',
        },
      },
      { say: 'Some rules of the road. Treat people alike for the same behavior. Keep notes to facts. Never use these tools to trick people. Say what you are doing.' },
      { say: 'In the U.S., your company’s policy and local law cover discipline and records. When in doubt, ask HR before you write anything down about a person.' },
    ],
    recap: [
      'Describe a problem as behavior you can count, and find what happens before and after it. Setup often matters as much as people.',
      'Good feedback names the situation, the behavior and the impact, then makes one clear request.',
      'Prompt, specific thanks reinforces what you want. Punishment and big bonuses often backfire.',
      'Report results with numbers and honest wording, and treat everyone by the same rule.',
    ],
    words: [
      { term: 'baseline', means: 'how things stand before you change anything' },
      { term: 'situation-behavior-impact', means: 'a feedback format: when and where, what happened, what it caused' },
      { term: 'reinforcer', means: 'a consequence that makes a behavior more likely' },
      { term: 'percentage points', means: 'the difference between two percents' },
    ],
    homework: {
      deed: 'Send one specific thank-you using situation, behavior, impact',
      how: '1. Think of someone who did something helpful this week: a classmate, coworker, family member, teacher. 2. Write a message with three parts: the situation, the specific behavior, and the impact it had. 3. Add one sentence saying what you hope they will keep doing. 4. Send it today, by text, email or note. 5. Save a copy, and write one line on how they responded.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'psy101-10',
    title: 'On the job: watching people use your design',
    minutes: 14,
    goals: [
      'Plan a short usability test with fair task wording',
      'Observe and record what people do without leading them',
      'Report problems by evidence and severity',
    ],
    steps: [
      {
        say: 'Case file. Eli works on a campus food pantry’s sign-up page. Half of the visitors leave before finishing. The pantry director asks: why?',
        board: {
          title: 'On the job: user testing',
          lines: [
            'Case: a sign-up form people abandon',
            'Don’t ask if it’s easy. Watch people use it.',
            'Script tasks, stay quiet, write down what happens',
            'Report problems by how serious they are',
          ],
        },
      },
      { say: 'Eli could ask people if the page is easy. They would say yes to be polite. People describe their own behavior poorly. So he watches.' },
      { say: 'That is a usability test. A few people try real tasks while an observer says almost nothing. It is the same skill as Tomas behind the glass.' },
      {
        say: 'Here is a plan that fits on one page. Tasks are the heart of it.',
        board: {
          title: 'A usability test plan',
          lines: [
            'Goal: find where people get stuck',
            'Tasks in real words: “Sign up for Thursday pickup”',
            'Think aloud: say what you’re thinking as you go',
            'Five to eight people from the real audience',
            'Observer stays quiet and takes notes',
          ],
        },
      },
      { say: 'Wording matters. “Click the green button” gives away the answer. “Sign up for Thursday pickup” shows whether people can find the way themselves.' },
      {
        check: {
          ask: 'Which task wording is best for a usability test?',
          replies: [
            'Click the Register button and enter your name',
            'Tell us how much you like the page',
            'Find the menu in the top right corner',
            'Sign up to pick up food this Thursday',
          ],
          right: 3,
          why: 'It gives a real goal and no hints about where to click. The others give instructions or ask for opinions instead of behavior.',
        },
      },
      {
        say: 'Before anyone sits down, there is consent. You are testing the page, not them. They may stop at any time. And you ask before recording anything.',
        board: {
          title: 'Test day rules',
          lines: [
            'Say: we are testing the page, not you',
            'Consent before you start, spoken or written',
            'Ask before recording screen or voice',
            'Keep names out of notes: P1, P2, P3',
            'Thank them. They did you a favor.',
          ],
        },
      },
      { say: 'At the pantry, five students try. Three cannot find the Thursday time slots, which sit below a long block of text. One misreads a field.' },
      {
        check: {
          ask: 'Three of five testers could not find the time slots. How should Eli state this finding?',
          replies: [
            'Some people are bad with websites',
            'Three of five missed the time slots, so the layout hides a key step',
            'Five people is too few to say anything',
            'Make the button bigger',
          ],
          right: 1,
          why: 'A good finding names the problem in the design and gives the evidence. Blaming users helps no one, and a fix is a separate recommendation.',
        },
      },
      { say: 'He rates each problem by severity: does it block the task, slow it, or only look off? The director has little time, so he starts with what blocks.' },
      {
        say: 'Findings go in a table anyone can scan. One row a problem.',
        board: {
          title: 'One finding, one row',
          lines: [
            'Problem: time slots hidden below long text',
            'Evidence: 3 of 5 could not find them',
            'Severity: blocks the task',
            'Suggested fix: move the slots above the text',
            'Next: retest with new people',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Observe a usability test',
          at: 1,
          intro: 'Come to the one-way glass. Tomas has five testers of the pantry page on his sheet. Watch with him and take notes the way a researcher does.',
          steps: [
            {
              do: 'Watch tester 1 think aloud',
              see: 'She says, “Okay, Thursday… where do I pick a time?” She scrolls the page twice, then taps back and leaves without finishing.',
            },
            {
              do: 'Write down what you saw',
              ask: 'Which note is a good observation?',
              replies: ['She scrolled twice, asked where to pick a time, then left', 'She is not very smart', 'She hates the page'],
              right: 0,
              why: 'An observation says what happened in plain words. Judgments about her or the page come later, from patterns across testers.',
            },
            {
              do: 'Tally all five testers',
              see: 'Testers 1, 2 and 4 could not find the time slots. Testers 3 and 5 finished the sign-up, in 38 and 47 seconds.',
            },
            {
              do: 'Rate the problem',
              ask: 'Not finding the time slots stops sign-up. What severity is it?',
              replies: ['Cosmetic', 'Slows people down a little', 'Blocks the task'],
              right: 2,
              why: 'If people cannot complete the task at all, the problem blocks it, and it goes at the top of the list.',
            },
          ],
          record: 'In your own words: why is watching people better than asking if a page is easy?',
          after: 'That is a real usability session. Five people can show you most of the big problems.',
        },
      },
      {
        solve: {
          title: 'How long did it usually take?',
          prompt: 'After the fix, Eli retests with five new testers. They take 38, 42, 47, 51 and 120 seconds to find the time slots. What is the median time?',
          answer: 47,
          unit: 'seconds',
          hints: [
            'The median is the middle value when the times are in order.',
            'They are already in order. With five values, the middle one is the third.',
          ],
          solution: 'Sorted: 38, 42, 47, 51, 120. The middle value is 47. The mean would be 59.6 because the 120 pulls it up, so the median shows the typical case better here.',
          after: '47 seconds. One slow tester would have dragged the average, which is why people use the median.',
        },
      },
      { say: 'Now the result goes to the director. She will read two minutes of it, so make that count.' },
      {
        code: {
          title: 'A findings email for the director',
          kind: 'write',
          prompt: 'Write Eli’s email in 3 to 7 sentences: what he did, the main finding with its count, and one suggested fix. No blaming testers.',
          starter: 'The users are stupid and can’t use the page.',
          tests: [
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'Gives a number', uses: '\\d|three|four|five', flags: 'i' },
            { name: 'Suggests a fix', uses: 'suggest|recommend|propose' },
            { name: 'No blame on users', lacks: 'stupid|bad with|users are' },
          ],
          hints: [
            'Say what you did first: five students tried to sign up for a pickup.',
            'State the main finding as a count: how many of the five got stuck, and where.',
            'Finish with one suggestion, such as moving the time slots to the top.',
          ],
          solution: 'Hi Dr. Lee, I watched five students try to sign up for a Thursday pickup on the new page. Three of the five could not find the time slots, which sit below a long block of text, and they left without finishing. I suggest moving the slots above the text. If you agree, I will retest with three new students next week.',
          review: 'The professor looks for what was done, a main finding with a count, one concrete suggestion and no blame on the testers.',
          after: 'What you did, what you found, what to do next. A busy reader can act on that.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does Eli watch people use the page instead of asking if it is easy?',
          look: ['polite', 'behavior', 'predict', 'watch'],
          model: 'People are poor at describing or predicting their own behavior and tend to be polite. Watching what they actually do shows where they get stuck.',
        },
      },
      { say: 'Retesting matters. After the fix, run the same tasks with new people. If the problem is gone, you have evidence. If not, you learned something else.' },
      { say: 'One last point on ethics. Notes stay private to the team, names stay out, and anyone can walk away at any moment. Respect is part of the method.' },
    ],
    recap: [
      'People are poor at predicting their own behavior, so watch them do real tasks instead of asking for opinions.',
      'Write tasks as real goals without hints, get consent, ask before recording, and keep names out of notes.',
      'Report each finding as a problem, its evidence and its severity, with a suggested fix kept separate.',
      'Use the median when one extreme value would pull the average.',
    ],
    words: [
      { term: 'usability test', means: 'watching people try real tasks to find where they get stuck' },
      { term: 'think aloud', means: 'saying your thoughts out loud while doing a task' },
      { term: 'severity', means: 'how badly a problem hurts, from cosmetic to blocking' },
      { term: 'median', means: 'the middle value of a list put in order' },
      { term: 'consent', means: 'agreeing to take part after being told what will happen' },
    ],
    homework: {
      deed: 'Run a three-task usability test on a friend using a public site',
      how: '1. Pick a public website you do not own, such as your library’s or your school’s. 2. Write three realistic tasks without hints, for example, “Find out when the library closes on Sunday.” 3. Ask a friend or relative if they will help, tell them you are testing the site and not them, and ask before you take any recording. 4. Watch quietly while they think aloud, and write down what they do. 5. Write the top three problems with evidence and a severity, and a short summary email you could send.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'psy101-11',
    title: 'On the job: surveys and program evaluation',
    minutes: 14,
    goals: [
      'Spot leading and double-barreled survey questions and fix them',
      'Work out a response rate and say what it limits',
      'Outline a one-page report to a funder',
    ],
    steps: [
      {
        say: 'Case file. Marcus coordinates a free tutoring program at a community center. The funder wants evidence it works. His boss says, “Send a survey.”',
        board: {
          title: 'On the job: asking the right questions',
          lines: [
            'Case: a tutoring program that must show it works',
            'A survey is a measuring tool, and wording is the tool',
            'Bad questions give bad numbers',
            'Report what you found, and what you cannot say',
          ],
        },
      },
      { say: 'A survey is a quick way to hear many people. But every question is part of the instrument. Bad wording gives bad data that still looks like numbers.' },
      {
        say: 'Here are four common ways to ruin a question. Copy them, and check every question you write against the list.',
        board: {
          title: 'Four ways to ruin a question',
          lines: [
            'Leading: “Don’t you agree it was excellent?”',
            'Double-barreled: asks two things in one question',
            'Loaded or vague words: “often”, “recently”',
            'Missing options: no “not sure” or “does not apply”',
          ],
        },
      },
      { say: 'Try: “How helpful were the excellent tutors and the snacks?” “Excellent” leads, and it mixes two things. If someone answers 4, what did they rate?' },
      {
        check: {
          ask: 'Which of these is a double-barreled question?',
          replies: [
            'How satisfied are you with the program?',
            'How many times did your child attend this month?',
            'What would you change about the program?',
            'Do the tutors explain clearly, and is the room quiet enough?',
          ],
          right: 3,
          why: 'It asks about two different things, tutors and the room, in one question, so a single answer cannot tell you which one the person meant.',
        },
      },
      { say: 'Now the answers. A one to five scale with labeled ends, such as “not at all” to “very helpful,” is easy to read and compare. Keep it constant.' },
      { say: 'Add one open question at the end: “What is one thing we should change?” A few real quotes often teach more than the numbers.' },
      { say: 'Who answers matters. If only a few of the 80 families reply, they may be the happiest or the angriest. That risk is called non-response bias.' },
      {
        check: {
          ask: 'Only 20 of 80 families reply, nearly all very pleased. What should Marcus write in the report?',
          replies: [
            'All families are pleased with the program',
            'The program has failed',
            'Most of the 20 who replied were pleased. That is 25%, so I cannot speak for the rest',
            'Families who did not reply were unhappy',
          ],
          right: 2,
          why: 'It reports what is known and says how far it reaches. We do not know how the families who did not reply feel, so we cannot claim either way.',
        },
      },
      {
        say: 'Before you send it, run through a short safety and quality list. Most of it is respect for the people you are asking.',
        board: {
          title: 'Before you send it',
          lines: [
            'Say it is voluntary and who will see answers',
            'Keep it anonymous, or say it is not',
            'Under 18? Parents’ permission, per the program’s rules',
            'Pilot it on three people first',
            'Keep it to five minutes',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'What was the response rate?',
          prompt: 'Marcus sent the survey to 80 families and 52 returned it. What was the response rate, as a percent?',
          answer: 65,
          unit: 'percent',
          accept: ['65%'],
          hints: [
            'Response rate is the number who answered divided by the number asked.',
            '52 ÷ 80 = 0.65. Turn that into a percent.',
          ],
          solution: '52 ÷ 80 = 0.65, a response rate of 65%. That is decent for a survey like this, but one family in three is still unheard, and the report should say so.',
          after: '65 percent. Good enough to learn from, and it must be reported with its limits.',
        },
      },
      {
        say: 'Now the report. A funder reads one page. Plain words, honest numbers, and a clear line between what you found and what you cannot say.',
        board: {
          title: 'The one-page report',
          lines: [
            'What we asked and why',
            'Who answered: 52 of 80 families (65%)',
            'What we found: a few numbers and two quotes',
            'What we cannot say: only those who answered',
            'One next step',
          ],
        },
      },
      { say: 'Practice with the first item on the list. Rewrite a question that is both leading and double-barreled into one fair question.' },
      {
        code: {
          title: 'Fix the survey question',
          kind: 'write',
          prompt: 'Rewrite this question as one fair, neutral question about one thing: “Don’t you agree the excellent tutors helped your child’s grades and attitude?”',
          starter: 'Don’t you agree the excellent tutors helped your child’s grades and attitude?',
          tests: [
            { name: 'A question, ending in ?', uses: '\\?\\s*$' },
            { name: '8 to 30 words', words: [8, 30] },
            { name: 'No leading words', lacks: 'excellent|don[’\']t you|great|wonderful|amazing' },
            { name: 'Asks about one thing only', lacks: '\\band\\b' },
            { name: 'Starts with how or to what extent', uses: '^(how|to what extent)', flags: 'i' },
          ],
          hints: [
            'Choose one thing to ask about, such as homework help, not grades and attitude together.',
            'Start with “How” so the answer can be a rating, like 1 to 5.',
          ],
          solution: 'How helpful has the tutoring been for your child’s homework?',
          review: 'The professor looks for one idea per question, neutral wording, and a form that works with a rating scale.',
          after: 'One idea, neutral words, ready for a one-to-five answer. That question measures something.',
        },
      },
      {
        note: {
          prompt: 'Think of a group you belong to. Write one question you would like to ask its members, worded fairly.',
          example: 'Group: the climbing club. “How easy is it to find a partner for a Saturday session?” with a 1 to 5 scale.',
        },
      },
      { say: 'The tools are ordinary: a form builder such as Google Forms, and a spreadsheet to count. Keep the raw answers private, and share only summaries.' },
      { say: 'Never survey children directly without an adult’s permission and the program’s approval. Rules differ by place, so ask the organization first.' },
    ],
    recap: [
      'A survey is an instrument. Leading words, double questions, vague terms and missing options each spoil the numbers.',
      'Use one idea per question, a labeled scale, and one open question for stories.',
      'Response rate is answered divided by asked. People who reply may differ from people who do not.',
      'A report states what was asked, who answered, what was found and what cannot be claimed.',
    ],
    words: [
      { term: 'leading question', means: 'a question worded to push people toward one answer' },
      { term: 'double-barreled', means: 'asking two things in one question' },
      { term: 'response rate', means: 'the share of people asked who answered' },
      { term: 'non-response bias', means: 'error from the answerers differing from those who did not answer' },
      { term: 'pilot', means: 'a small trial run before the real thing' },
    ],
    homework: {
      deed: 'Write a five-question survey and pilot it on three people',
      how: '1. Choose a real group: a club, a class, your household. 2. Write five questions: four rated 1 to 5 and one open question. Check each against the four ways to ruin a question. 3. Build it in Google Forms or on paper. 4. Ask three people to try it and note which questions confused them. 5. Rewrite the weakest question, work out how many of those asked replied, and keep the form and your notes.',
      link: 'https://www.google.com/forms/about/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'psy101-12',
    title: 'On the job: supporting a coworker, within your role',
    minutes: 14,
    goals: [
      'Say what you can and cannot do when someone is struggling',
      'Respond to a hint of suicide with the steps that are known to help',
      'Hand a concern to the right person using facts only',
    ],
    steps: [
      {
        say: 'Case file. Jess supervises a shift at a hardware store. Her coworker Sam has missed three shifts and skips lunch. Today she heard something heavy.',
        board: {
          title: 'On the job: supporting a coworker',
          lines: [
            'Case: a coworker who seems to be struggling',
            'Your role: notice, ask, listen, connect',
            'Not your role: diagnose, treat, keep secrets',
            'In the U.S., call or text 988 any time',
          ],
        },
      },
      { say: 'Sam said, “Maybe everyone would be better off without me.” That sentence is serious. Jess is not a therapist, and she does not need to be.' },
      {
        say: 'She can do the first and most important things. Four verbs cover them.',
        board: {
          title: 'Notice, ask, listen, connect',
          lines: [
            'Notice: changes in behavior, not guesses at causes',
            'Ask: privately, kindly, in plain words',
            'Listen: let them talk; don’t fix or argue',
            'Connect: to someone trained to help',
          ],
        },
      },
      { say: 'If someone hints at suicide, ask directly: “Are you thinking about killing yourself?” Asking does not plant the idea, and it often brings relief.' },
      { say: 'Then listen. Do not say “it’s not that bad” or “look on the bright side.” Say, “I’m glad you told me. I take it seriously.”' },
      {
        check: {
          ask: 'Sam says he has thought about ending his life. What should Jess do first?',
          replies: [
            'Change the subject to lighten the mood',
            'Promise to tell no one',
            'Tell him to cheer up, since he has a good job',
            'Ask directly and calmly if he is thinking of suicide, then listen',
          ],
          right: 3,
          why: 'Asking directly and listening is the recommended first step. Changing the subject, promising secrecy or brushing it off leaves him alone with it.',
        },
      },
      {
        say: 'If there is danger now, such as a plan or a weapon, the steps change. Keep this list on your phone.',
        board: {
          title: 'If there is danger now',
          lines: [
            'Danger now, a plan or a weapon: call 911',
            'Or call or text 988, the Lifeline (U.S.)',
            'Stay with the person until help arrives',
            'Do not promise to keep it secret',
            'Tell a manager after, only what is needed',
          ],
        },
      },
      { say: 'Why not promise secrecy? If a life is at risk you may need to bring in help. Say so: “I care about you, and I may need to get someone to help.”' },
      { say: 'Not a crisis? A coworker seems down for weeks. Still say, “I’ve noticed. Are you okay?” Then point to help: a doctor, a counselor or the EAP.' },
      { say: 'An EAP, an Employee Assistance Program, is a confidential counseling service many U.S. employers offer. HR can tell you if yours has one.' },
      {
        check: {
          ask: 'A coworker has seemed down for weeks but says he is safe. Which is the best next step?',
          replies: [
            'Tell him which mental illness he has',
            'Ask the team chat if anyone knows what is wrong',
            'Tell him you have noticed, ask how he is, and mention the EAP or a doctor',
            'Ignore it, since it is none of your business',
          ],
          right: 2,
          why: 'Noticing kindly and connecting him to trained help respects both him and your limits. Diagnosing, gossiping or ignoring each fail in a different way.',
        },
      },
      { say: 'Psychology’s ethics codes agree on the spirit: stay within what you know, protect privacy, avoid harm. Only licensed professionals diagnose and treat.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last, the handoff. When a manager needs to know, say it in facts: what you saw, dates, what you did. No diagnosis, no guesses, no gossip.' },
      {
        say: 'A handoff note can be short. Here is the shape.',
        board: {
          title: 'The handoff note',
          lines: [
            'What I saw: dates and actions',
            'What I did: asked, listened, shared 988',
            'What I need: advice from HR',
            'Left out: diagnoses, guesses, gossip',
          ],
        },
      },
      {
        code: {
          title: 'Jess’s note to her manager',
          kind: 'write',
          prompt: 'Write Jess’s short note to her manager, Rosa, in 3 to 6 sentences: facts, what she did, and a request for HR or EAP advice. No diagnosis.',
          starter: 'Sam is clearly depressed and everyone is talking about it.',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 110 words', words: [40, 110] },
            { name: 'Gives a fact such as missed shifts', uses: 'missed|shift|three|\\d' },
            { name: 'Asks for HR or EAP guidance', uses: 'HR|human resources|EAP|employee assistance' },
            { name: 'No diagnosing or gossip', lacks: 'depress|bipolar|crazy|mental illness|disorder|diagnos|everyone is talking' },
          ],
          hints: [
            'State only what you saw: missed shifts, dates, a comment he made.',
            'Say what you did, such as listening and sharing the 988 number.',
            'Ask Rosa how to involve HR or the EAP.',
          ],
          solution: 'Hi Rosa, I wanted to flag something about Sam. He has missed three shifts this month and has stopped joining the team lunch. Today he said something that worried me, so I listened, told him I take it seriously, and gave him the 988 number. Could we talk about how to involve HR or the EAP? I have not shared this with anyone else.',
          review: 'The professor looks for facts only, what Jess did, a request for the right resource and no labels or gossip.',
          after: 'Facts, action, request. That protects Sam and gets him real help.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why shouldn’t Jess promise to keep Sam’s words secret, and what should she say instead?',
          look: ['life', 'safe', 'help', 'care'],
          model: 'If Sam’s life is at risk, Jess may need to bring in help, so a promise of secrecy could be one she cannot keep. She can say she cares about him and may need to get someone to help.',
        },
      },
      { say: 'Caring for someone is heavy. Take care of yourself too. Talk to someone you trust. You are not their only help, and you are not meant to be.' },
    ],
    recap: [
      'Your role is to notice, ask, listen and connect. Diagnosing and treating are for licensed professionals.',
      'If someone hints at suicide, ask directly and listen. Danger now means 911, and 988 is there any time in the U.S.',
      'Do not promise secrecy when a life may be at risk. Say you care and may need to get help.',
      'Hand concerns to HR or a manager as facts only, with no diagnosis or gossip.',
    ],
    words: [
      { term: 'EAP', means: 'an employer-offered, confidential counseling service' },
      { term: 'scope of role', means: 'what you are and are not qualified or expected to do' },
      { term: 'confidentiality', means: 'keeping private what someone told you, within safe limits' },
      { term: 'referral', means: 'pointing someone to a person or service who can help' },
    ],
    homework: {
      deed: 'Make a help card and practice one caring sentence',
      how: '1. Make a one-page card or phone note listing: 988 (call or text), 911, the Crisis Text Line (text HOME to 741741 in the U.S.), your school’s counseling center or your workplace EAP (look it up or ask HR), and the nearest emergency room. 2. Write three sentences you could use to check on a friend who seems down, starting with what you noticed. 3. Say one of them out loud once, so it feels natural. 4. Keep the card where you can find it fast.',
      link: 'https://988lifeline.org',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'psy101-13',
    title: 'Your project: plan a habit experiment',
    minutes: 13,
    goals: [
      'Choose a safe, countable behavior to study in your own life',
      'Write an operational definition, a baseline plan and a prediction',
      'Make one change instead of many',
    ],
    steps: [
      {
        say: 'This unit is one project. Over four lessons you will run a small experiment on yourself, write it up and keep it. Real science, one person wide.',
        board: {
          title: 'Project, step 1: plan it',
          lines: [
            'One project, four lessons, yours to keep',
            'A ten-day habit experiment on yourself',
            'Today: question, measure, baseline, prediction',
            'Each lesson’s homework is the project itself',
          ],
        },
      },
      { say: 'It is also a work skill. Teams try a change on a small group, measure it and decide. You will do the same with one volunteer: you.' },
      { say: 'Pick a behavior that is safe, small and countable. Minutes of reading, steps, hours of sleep, pages written, minutes of practice.' },
      {
        say: 'Skip anything about dieting, fasting, alcohol, drugs or a health condition. Those are for a doctor, not a class project.',
        board: {
          title: 'Pick a behavior',
          lines: [
            'Safe: low risk, nothing a doctor should guide',
            'Countable: one number you can write each day',
            'Yours: only your own life and data',
            'Small: ten minutes, not a life overhaul',
            'Matters a little: you will actually care',
          ],
        },
      },
      { say: 'Meet Nia. She wants to practice guitar more. “More” is vague. Her operational definition: minutes of guitar played, timed on her phone, each evening.' },
      { say: 'Next, the design. First a baseline: five days where she changes nothing and just records. Without a baseline you only feel like you improved.' },
      {
        say: 'The whole experiment fits in five lines. You will use this layout all the way to lesson sixteen.',
        board: {
          title: 'A self-experiment',
          lines: [
            'Baseline: 5 days, change nothing, record',
            'Change: 5 days with one change',
            'Measure: the same number, the same way, daily',
            'Predict first: write what you expect',
            'Compare the two stretches',
          ],
        },
      },
      { say: 'Then one change, only one. If Nia adds a new timer, a new song and a new room at once, she will not know which one mattered. That is a confound.' },
      { say: 'Her change is an if-then plan from lesson eight: “If I finish dinner, I tune up and play for ten minutes.” Her reward: an X on a calendar.' },
      {
        check: {
          ask: 'Nia changes her schedule, her teacher and her guitar all at once. What is the problem?',
          replies: [
            'Nothing; more changes give better results',
            'She cannot tell which change made a difference',
            'Self-experiments need a teacher',
            'Baselines are optional',
          ],
          right: 1,
          why: 'With three changes mixed together, any difference could come from any of them. One change at a time keeps the comparison clean.',
        },
      },
      {
        check: {
          ask: 'Which is the best operational definition for Nia’s project?',
          replies: [
            'Playing guitar well',
            'How motivated Nia feels',
            'Minutes of guitar played each evening, timed on a phone',
            'Whether guitar seems fun',
          ],
          right: 2,
          why: 'A timed count is something anyone could measure the same way. The others are impressions that shift with mood.',
        },
      },
      { say: 'Write your prediction as a number before you start: “I expect to play about twice as long.” A prediction written ahead cannot be bent by hindsight.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Nia’s baseline average',
          prompt: 'Nia’s five baseline evenings were 10, 0, 15, 5 and 20 minutes of guitar. What is her average per evening?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Add the five numbers first.',
            '10 + 0 + 15 + 5 + 20 = 50. Now divide by the five days.',
          ],
          solution: 'Sum = 10 + 0 + 15 + 5 + 20 = 50. Average = 50 ÷ 5 = 10 minutes an evening. Her baseline bounces a lot, from 0 to 20, which is useful to know.',
          after: '10 minutes. That is the number her new plan has to beat, and the bounce matters too.',
        },
      },
      {
        say: 'Put the plan on one page. This is the page you will keep.',
        board: {
          title: 'Your plan on one page',
          lines: [
            'Question: does ___ change my ___?',
            'Behavior and measure: ___ per day, measured by ___',
            'Baseline 5 days · Change 5 days',
            'My one change, as an if-then plan: ___',
            'Prediction: ___',
          ],
        },
      },
      { say: 'Write yours now. Keep it plain. If a stranger could not run your experiment from the page, it is not finished.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your own plan in 4 to 7 sentences: the behavior and how you will measure it, a baseline, your one change as an if-then plan, and your prediction.',
          starter: 'I want to be more productive and try harder this month.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 130 words', words: [40, 130] },
            { name: 'Names a baseline', uses: 'baseline', flags: 'i' },
            { name: 'Includes an if-then plan', uses: '\\bif\\b.*\\bthen\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids vague goals', lacks: 'try harder|be more productive|do better' },
          ],
          hints: [
            'Name one behavior and how you will measure it, such as minutes timed on a phone.',
            'Say you will record for 5 days first as a baseline, and change nothing.',
            'Write the change as: If I do X, then I do Y. End with your prediction as a number.',
          ],
          solution: 'I will measure the minutes I play guitar each evening, timed on my phone. For the first 5 days I will record a baseline and change nothing. For the next 5 days my change is: if I finish dinner, then I tune up and play for 10 minutes. I predict my average will double from my baseline.',
          review: 'The professor looks for one measurable behavior, a baseline, a single if-then change and a prediction written in advance.',
          after: 'Clear enough for a stranger to run. That is a real plan.',
        },
      },
      {
        note: {
          prompt: 'What could mess up your experiment, such as an exam week or a trip? List two, and how you will note them.',
          example: 'A trip on day 4 and a midterm on day 8. I will write both next to those days in my log so I can read the numbers fairly.',
        },
      },
      { say: 'Ethics here is simple. It is your own data and your own choice. If it causes stress, stop. Do not involve other people without asking.' },
    ],
    recap: [
      'A self-experiment needs one safe, countable behavior and an operational definition, such as minutes timed on a phone.',
      'Record a baseline first, then try one change, and compare the two stretches.',
      'Change only one thing at a time, or you cannot tell what mattered.',
      'Write your prediction down before you start, and keep the plan to one page.',
    ],
    words: [
      { term: 'self-experiment', means: 'a small test of a change that you run on yourself' },
      { term: 'baseline', means: 'a stretch of days where you change nothing and record' },
      { term: 'prediction', means: 'what you expect to happen, written down before you start' },
      { term: 'intervention', means: 'the one change you make to see its effect' },
    ],
    homework: {
      deed: 'Write your one-page plan and start your five-day baseline',
      how: '1. Choose one safe, countable behavior (see the list from class). 2. On one page write: your question, how you measure it each day, your five-day baseline, your one change as an if-then plan, and a prediction as a number. 3. Make a tracker with columns for date, number and notes, on paper or in Google Sheets. 4. Start your baseline today: record the number each evening, changing nothing. 5. Keep the plan page and the first day’s entry to show.',
      link: 'https://www.google.com/sheets/about/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'psy101-14',
    title: 'Your project: run it, log it honestly',
    minutes: 13,
    goals: [
      'Record a behavior the same way every day',
      'Handle a missing day and an odd day honestly',
      'Start the change on schedule and adjust without fooling yourself',
    ],
    steps: [
      {
        say: 'Plans are cheap. Data is the work. Today is about running your experiment, and Nia’s, without fooling yourself.',
        board: {
          title: 'Project, step 2: run it',
          lines: [
            'Record the same way, every day',
            'Write what happened, not what you meant',
            'Change one thing, on the day you said',
            'Missing days happen: write them down',
          ],
        },
      },
      { say: 'Rule one: record right away. Memory edits. By bedtime you will remember playing about twenty minutes. The timer says eleven.' },
      {
        say: 'You cannot be blind to your own experiment, so use measures that do not depend on your mood.',
        board: {
          title: 'Measure with tools',
          lines: [
            'A timer, not a feeling',
            'Counts, not impressions',
            'A phone stopwatch, step count or page numbers',
            'Ask: could my mood change this number?',
          ],
        },
      },
      { say: 'Rule two: a missing day is a missing day. Leave the cell blank and write why. Never fill in a guess or an average. A hole is honest; a guess is not.' },
      {
        say: 'Here is the whole list. Tape it next to your tracker.',
        board: {
          title: 'Logging rules',
          lines: [
            'Record right after the behavior',
            'Same method and same time each day',
            'Blank beats a guess, with a reason',
            'Add a note: sick, exam, travel',
            'Don’t change the plan midway',
          ],
        },
      },
      { say: 'Rule three: leave the plan alone. If you tweak it on day three because it feels off, your baseline and your trial stop being comparable.' },
      { say: 'On day six, Nia starts her change. Dinner done, guitar out, ten minutes. She marks an X on the calendar. She does it exactly as written.' },
      {
        check: {
          ask: 'On day 3 of her baseline Nia forgets to time her playing. What should she do?',
          replies: [
            'Estimate from how it felt and fill it in',
            'Leave it blank, note “forgot to time,” and carry on',
            'Start the whole baseline over',
            'Fill in the average of the other days',
          ],
          right: 1,
          why: 'A blank with a reason is honest data about the log. Guessing or averaging puts invented numbers into the very thing you are about to compare.',
        },
      },
      { say: 'What if the change goes badly? Missed days are data, not failure. Write what got in the way. If the plan is too big, shrink it and call it a new try.' },
      {
        say: 'Here is how to handle trouble. None of it is about blaming yourself.',
        board: {
          title: 'When things go wrong',
          lines: [
            'Missed days: leave them low, add the reason',
            'Plan too big: shrink it and call it a new try',
            'Feeling worse, not just tired? Stop and talk to someone',
            'It tests the plan, not you',
          ],
        },
      },
      {
        check: {
          ask: 'Nia misses her goal on day 8 after a family trip. What should her log show?',
          replies: [
            'Nothing; she drops day 8',
            'The average of her best days',
            'A low number or a blank, with the note “family trip”',
            'A change to her baseline to match',
          ],
          right: 2,
          why: 'Record what happened and the reason. Dropping or adjusting days after the fact lets you shape the result you hoped for.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Nia’s messy log',
          at: 2,
          intro: 'Come to the testing table. Nia left her log here. It has a gap and a strange day. Let’s clean it up honestly.',
          steps: [
            {
              do: 'Read Nia’s baseline log',
              see: 'Mon 10, Tue 0, Wed blank (note: forgot to time it), Thu 5, Fri 20 (note: long bus ride, practiced twice).',
            },
            {
              do: 'Handle Wednesday',
              ask: 'What goes in Wednesday’s cell?',
              replies: ['10, the average of the others', '15, what she thinks she played', 'A blank, with the note kept'],
              right: 2,
              why: 'A blank is the true record. Any number there would be invented, and it would quietly shape her baseline average.',
            },
            {
              do: 'Look at Friday’s 20',
              ask: 'Friday is higher than the rest. Should Nia drop it?',
              replies: ['Yes, it spoils the average', 'No; keep it and its note, and decide rules before looking at results', 'Replace it with 10'],
              right: 1,
              why: 'Deleting numbers you dislike biases the result. If a day has a good reason to be excluded, decide that rule before you see the data.',
            },
            {
              do: 'Start the change log',
              see: 'Sat 12, Sun 15, Mon 0 (note: sick), Tue 10, Wed 13. The notes say what got in the way and what helped.',
            },
          ],
          record: 'In your own words: why is a blank better than a guess in a log?',
          after: 'Honest gaps, honest notes. A log like this can be trusted by someone who is not you.',
        },
      },
      {
        solve: {
          title: 'Did she hit her goal?',
          prompt: 'Nia’s goal is 10 minutes a day. Her five change days were 12, 15, 0, 10 and 13 minutes. On what percent of those days did she meet the goal?',
          answer: 80,
          unit: 'percent',
          accept: ['80%'],
          hints: [
            'Count the days with 10 minutes or more.',
            'Four days met the goal. Divide by 5 and turn it into a percent.',
          ],
          solution: 'Days at 10 or more: 12, 15, 10 and 13, so 4 of 5. 4 ÷ 5 = 0.80, or 80%. The sick day, 0, stays in the count.',
          after: '80 percent, with the sick day left in. Honest data includes the bad days.',
        },
      },
      {
        note: {
          prompt: 'List the three notes you will write beside the numbers in your own log, such as sick, travel or exam.',
          example: 'Sick, exam week, trip. I will also note when I forgot to time something.',
        },
      },
      { say: 'Do not peek and tweak. Checking the average every day tempts you to nudge the plan. Look at the numbers once, at the end of each stretch.' },
      { say: 'Protect your data too. It is about your life, so keep the tracker where only you look, and share only what you choose.' },
      { say: 'Keep going for the full ten days. Aim for five days in each stretch. Lesson fifteen can work with as few as four.' },
    ],
    recap: [
      'Record right after the behavior, with a tool such as a timer, the same way every day.',
      'A missing day stays blank with a reason. Never fill it with a guess or an average.',
      'Do not change the plan midway. If it is too big, shrink it and label it a new try.',
      'Missed days and odd days stay in the data with notes. Dropping them after you see results biases the answer.',
    ],
    words: [
      { term: 'log', means: 'a daily record of the number you are measuring' },
      { term: 'missing data', means: 'a day with no record, left blank with the reason' },
      { term: 'bias', means: 'a systematic push that tilts a result' },
      { term: 'exclusion rule', means: 'a rule, set in advance, for leaving a day out' },
    ],
    homework: {
      deed: 'Run your baseline and begin your change; log every day',
      how: '1. Finish your five baseline days: record the number right after the behavior, using a timer or counter. 2. On day six, start your one change exactly as written in your if-then plan. 3. Leave a blank, with a reason, for any missed log. 4. Add a note beside any odd day: sick, exam, trip. 5. Keep logging until you have five days in each stretch (four is the least lesson fifteen can use), and bring or save the log.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'psy101-15',
    title: 'Your project: read your data honestly',
    minutes: 14,
    goals: [
      'Compare two stretches of days by average, spread and overlap',
      'Check whether a trend could explain the change',
      'Write a conclusion that claims only what the data support',
    ],
    steps: [
      {
        say: 'Your log has days in it now. This lesson turns them into an honest answer, including the answer you did not want.',
        board: {
          title: 'Project, step 3: read your data',
          lines: [
            'Average each stretch, then look at the picture',
            'Check the overlap and the trend',
            'Say what you found, no more than that',
            'Think about what else could explain it',
          ],
        },
      },
      { say: 'Meet Omar. He put his phone out of the bedroom at 11 PM to see if he sleeps longer. Five baseline nights, then five nights with the plan.' },
      {
        say: 'Here are his numbers. Average each stretch by adding the nights and dividing by five.',
        board: {
          title: 'Omar’s ten nights',
          lines: [
            'Baseline nights: 6, 7, 5, 6, 7 hours',
            'Baseline average: 6.2 hours',
            'Plan nights: 7, 7.5, 6.5, 8, 7 hours',
            'Range: 5 to 7 before, 6.5 to 8 after',
          ],
        },
      },
      { say: 'First, a graph. Days run across the bottom, hours up the side, one dot a night, and a vertical line where the plan began. Your eye spots jumps.' },
      {
        say: 'Look at four things, in this order. The first two are numbers, the other two are about the shape.',
        board: {
          title: 'Look at four things',
          lines: [
            'Level: the average of each stretch',
            'Spread: how much days bounce around',
            'Overlap: do the stretches share values?',
            'Trend: was it already rising or falling?',
          ],
        },
      },
      { say: 'Omar’s plan nights average 7.2 hours, an hour more. The stretches barely overlap: 5 to 7 before, 6.5 to 8 after. That beats averages alone.' },
      { say: 'Trend matters too. If his baseline had climbed 5, 6, 7, 8, 9, a high plan stretch could be that same climb. His baseline wobbles without climbing.' },
      {
        check: {
          ask: 'Baseline pages read: 2, 4, 6, 8, 10. Plan stretch: 12, 14, 16, 18, 20. What is the main concern?',
          replies: [
            'The baseline was already climbing, so the climb may have continued anyway',
            'The plan stretch is too long',
            'Pages read cannot be measured',
            'Nothing; the plan clearly worked',
          ],
          right: 0,
          why: 'A steady rise in the baseline means later numbers would be higher even without the plan. A fair comparison needs a baseline that is roughly flat.',
        },
      },
      {
        say: 'Now the claim. Be careful with the verb. This list is the difference between a finding and a boast.',
        board: {
          title: 'What your result can say',
          lines: [
            'Safe: on plan nights I slept about an hour longer',
            'Too strong: the plan made me sleep longer',
            'Why: one person, no random assignment',
            'You knew the hypothesis, so hope may have helped',
            'Exams, weather, other changes: not ruled out',
          ],
        },
      },
      { say: 'Honest wording: “During these ten nights I slept about an hour longer with the plan.” A real finding about you, though not proof of cause.' },
      { say: 'To make it stronger, repeat it: go back to baseline for five days, then start again. If sleep drops and rises with the plan, the evidence grows.' },
      {
        check: {
          ask: 'Omar’s plan nights average 7.2 hours against 6.2 at baseline. Which sentence is the most accurate for his report?',
          replies: [
            'The phone rule causes longer sleep',
            'During the trial I slept about an hour longer on plan nights',
            'Phones ruin everyone’s sleep',
            'The rule did nothing, since the difference is small',
          ],
          right: 1,
          why: 'It states exactly what was observed in one person over ten nights. The other options claim cause, claim it for everyone, or ignore a real gap.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Read Omar’s graph',
          at: 0,
          intro: 'Come to the demonstration table. Omar’s ten nights are plotted on a card. We will read it with the four looks, one at a time.',
          steps: [
            {
              do: 'Read the dots',
              see: 'Five dots wobble between 5 and 7 hours. After the dashed line, five dots sit between 6.5 and 8 hours.',
            },
            {
              do: 'Check the baseline trend',
              ask: 'Is Omar’s baseline going steadily up?',
              replies: ['Yes, a little more each night', 'No, it bounces without climbing', 'It cannot be told'],
              right: 1,
              why: 'The baseline goes 6, 7, 5, 6, 7. It bounces around 6 without a climb, so a trend does not explain the later rise.',
            },
            {
              do: 'Check the overlap',
              ask: 'Baseline spans 5 to 7. Plan nights span 6.5 to 8. How much overlap is there?',
              replies: ['None at all', 'A little: the 7-hour nights appear in both', 'Complete'],
              right: 1,
              why: 'Only the 6.5 to 7 range is shared. That small overlap and the higher average together make a modest, believable case.',
            },
          ],
          record: 'In your own words: why do we check for a trend before trusting a before-and-after gap?',
          after: 'Level, spread, overlap and trend. A graph shows you all four at once.',
        },
      },
      {
        solve: {
          title: 'A return to baseline',
          prompt: 'Omar drops the rule for five more nights to check. He sleeps 6, 5.5, 6, 6.5 and 6 hours. What is the average for those nights?',
          answer: 6,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Add the five nights.',
            '6 + 5.5 + 6 + 6.5 + 6 = 30. Divide by 5.',
          ],
          solution: 'Sum = 6 + 5.5 + 6 + 6.5 + 6 = 30. Average = 30 ÷ 5 = 6.0 hours. Sleep fell back to baseline when the rule stopped, which makes the first result more believable.',
          after: '6 hours, back where it began. That drop is exactly what makes his case stronger.',
        },
      },
      {
        note: {
          prompt: 'Write one honest sentence about your own results, even if you only have part of the days. Use “during these days,” not “caused.”',
          example: 'During these nine days I read about 8 more pages a night on plan days. One exam week may have changed it.',
        },
      },
      { say: 'Hope is the hidden player here. You know what you wanted to see, and that can nudge both the doing and the reading. Naming it is the defense.' },
      { say: 'If your data are flat, you still did science. Flat is a finding. Write it down, and try a different change next time.' },
    ],
    recap: [
      'Compare two stretches by their averages, how much they overlap, and whether the baseline was already trending.',
      'A graph with a line where the change began shows level, spread, overlap and trend at once.',
      'One person with no random assignment can say what happened, not what caused it.',
      'A return to baseline that drops back, then a restart that rises, strengthens the case.',
    ],
    words: [
      { term: 'average', means: 'the sum of the values divided by how many there are' },
      { term: 'trend', means: 'a steady rise or fall across days' },
      { term: 'overlap', means: 'values that appear in both stretches' },
      { term: 'reversal design', means: 'removing the change to see if results fall back' },
      { term: 'claim', means: 'what you say your data show' },
    ],
    homework: {
      deed: 'Graph your log and write one honest sentence about it',
      how: '1. Copy all your days into one list, baseline first, then the change days. 2. Work out the average of each stretch with a calculator or the AVERAGE formula in Google Sheets. 3. Draw a dot graph on paper or make a chart in Sheets, with a vertical line where your change began. 4. Check overlap and whether the baseline was already trending. 5. Write one honest sentence about what happened, and two other things that might explain it. If a stretch has fewer than four days, keep logging first.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'psy101-16',
    title: 'Your project: write it up and show it',
    minutes: 13,
    goals: [
      'Write a one-page report that follows the cycle of a study',
      'Describe the project on a résumé without overclaiming',
      'Tell the project as a one-minute interview story',
    ],
    steps: [
      {
        say: 'You have planned it, run it and read it. Now finish. Work that stays in your notebook helps no one, including you at your next interview.',
        board: {
          title: 'Project, step 4: finish and show it',
          lines: [
            'A one-page report someone else can read',
            'A résumé line that is true',
            'A one-minute interview story',
            'What to study next',
          ],
        },
      },
      { say: 'A one-page report has five parts. Notice that it follows the cycle of a study from lesson one. Same bones, smaller body.' },
      {
        say: 'Copy the five parts. Aim for one page, with plain words.',
        board: {
          title: 'One-page report',
          lines: [
            'Question, and why you cared',
            'Method: behavior, measure, baseline, change',
            'Results: both averages and the graph',
            'What I can and cannot say',
            'What I would try next',
          ],
        },
      },
      { say: 'Put the graph near the top. A good graph carries half the report. Label the axes, mark where the change began, and use plain words in the labels.' },
      { say: 'Say what you did, in order, without drama. Include what went wrong: the missed days, the trip. Honest reports sound more credible, not less.' },
      { say: 'Now the résumé. A project belongs there as what it was: a small, self-run experiment. Do not call it a clinical trial or published research.' },
      {
        say: 'Résumé lines are short. A good one has a verb, an action and a real number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Designed, Tracked, Analyzed',
            'Say what you did and for how long',
            'Give one real number',
            'Name the tools: Google Sheets, a phone timer',
            'No claims you cannot back up',
          ],
        },
      },
      { say: 'For Omar: “Designed and ran a ten-day sleep self-experiment; tracked nightly hours in Google Sheets; average rose 6.2 to 7.2.” True and checkable.' },
      {
        check: {
          ask: 'Which résumé line is best for Omar’s project?',
          replies: [
            'Conducted groundbreaking sleep research',
            'Proved that phones ruin sleep',
            'Designed a ten-day sleep experiment and compared nightly averages in Google Sheets',
            'Interested in psychology',
          ],
          right: 2,
          why: 'It is an accurate verb and action with the tool named. The other lines overclaim or say nothing a reader can check.',
        },
      },
      { say: 'In an interview, tell it as a story: situation, task, action, result. It is called STAR, and employers use it widely. Keep it to about a minute.' },
      {
        say: 'Here is Omar’s story in STAR form. Yours will fit the same boxes.',
        board: {
          title: 'STAR in a minute',
          lines: [
            'Situation: I wanted to sleep longer',
            'Task: test whether a phone rule helped',
            'Action: baseline, change, logged ten nights',
            'Result: about an hour more; limits named',
            'Then: what I would test next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “How do you know the rule worked?” What is the strongest honest answer?',
          replies: [
            'It obviously worked',
            'Science cannot answer that',
            'Everyone sleeps better without phones',
            'One person, so I cannot be sure, but sleep rose on rule nights and fell back without it',
          ],
          right: 3,
          why: 'It shows what you saw, admits the limit, and points to the reversal as evidence. Interviewers value that honesty more than a bold claim.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Where next? PSY 203, Research Methods, teaches bigger samples and statistics. PSY 202, Social Psychology, shows how others shape our habits.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line, in 1 or 2 sentences, for your project. Start with a verb, include a real number, and name your tool. Do not overclaim.',
          starter: 'Interested in psychology and did some research.',
          tests: [
            { name: '1 or 2 sentences', sentences: [1, 2] },
            { name: '15 to 45 words', words: [15, 45] },
            { name: 'Starts with an action verb', uses: '^(Designed|Ran|Tracked|Measured|Analyzed|Built|Tested|Compared|Recorded)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a tool', uses: 'sheets|excel|timer|spreadsheet|app|journal', flags: 'i' },
            { name: 'No overclaiming', lacks: 'proved|groundbreaking|clinical|published|cured' },
          ],
          hints: [
            'Begin with a past-tense verb such as Designed or Tracked.',
            'Include one number from your own project, such as the days or an average.',
            'Name the tool you used, such as Google Sheets or a phone timer.',
          ],
          solution: 'Designed and ran a ten-day sleep self-experiment, tracking nightly hours in Google Sheets and comparing baseline and plan averages (6.2 vs 7.2 hours).',
          review: 'The professor looks for a strong verb, one real number, a named tool and honest wording with no inflated claims.',
          after: 'Verb, number, tool, no hype. A recruiter can read that in three seconds.',
        },
      },
      {
        explain: {
          ask: 'As you would in an interview, say what your project showed and what it could not show.',
          look: ['average', 'baseline', 'one person', 'cause'],
          model: 'It showed that on days with my change, my average was higher than at baseline. It could not show cause, since it is one person with no random assignment, and other things changed too.',
        },
      },
      { say: 'Keep the project: the plan, the log, the graph and the page. Next month, run another. Doing it twice is what turns a class into a skill.' },
    ],
    recap: [
      'A one-page report follows the cycle of a study: question, method, results, limits and next step.',
      'A résumé line has a verb, an action, a real number and a tool, and never claims more than the work was.',
      'STAR, situation, task, action and result, turns a project into a one-minute interview story.',
      'Being open about limits makes a result more believable, not less.',
    ],
    words: [
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story' },
      { term: 'portfolio', means: 'a collection of your work to show others' },
      { term: 'limitation', means: 'a weakness in a study that limits what it can claim' },
      { term: 'overclaim', means: 'saying more than the evidence supports' },
    ],
    homework: {
      deed: 'Finish your one-page report, résumé line and one-minute story',
      how: '1. Write your one-page report with the five parts: question, method, results with your graph, what you can and cannot say, and next step. 2. Write one résumé line with a verb, a number and a tool. 3. Write a STAR story and say it out loud once, timing yourself to about a minute; a phone voice recorder works. 4. Show the page to one friend or mentor and ask what was unclear. 5. Save everything in one folder and keep it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A school flips a coin to decide which of 80 classes gets a new reading program, then compares test scores. What does this design allow?',
    replies: ['Only a correlation, since it is a school', 'A claim about cause, because assignment was random', 'No conclusion, since classes are not people', 'A claim about every school in the country'],
    right: 1,
    why: 'Random assignment makes the groups comparable on average, so a difference in scores can be traced to the program. It does not say the result holds for every school.',
  },
  {
    ask: 'A study finds that cities with more churches also have more crime. What is the best explanation?',
    replies: ['Churches cause crime', 'Crime causes people to build churches', 'Large populations produce more of both, a third variable', 'Churches and crime are unrelated'],
    right: 2,
    why: 'Bigger cities have more of nearly everything, churches and crimes alike. Population size is a third variable that can produce the correlation without either causing the other.',
  },
  {
    ask: 'A researcher wants to measure "stress" in students. Which is an operational definition?',
    replies: ['Students\' morning cortisol level and their score on a 10-item stress questionnaire', 'How worried a student feels deep down', 'Whether a student seems tense', 'How hard college is'],
    right: 0,
    why: 'An operational definition names exactly what will be measured. A hormone level and a standard questionnaire can be measured the same way by anyone; the other options depend on impressions.',
  },
  {
    ask: 'Which part of the brain is most associated with forming new explicit memories?',
    replies: ['Cerebellum', 'Occipital lobe', 'Hippocampus', 'Brainstem'],
    right: 2,
    why: 'The hippocampus, in the limbic system, helps form new memories of facts and events. The cerebellum handles balance and practiced movement; the occipital lobe handles vision.',
  },
  {
    ask: 'The word GREEN is printed in red ink and you are asked to say the ink color. You slow down. What does this show?',
    replies: ['Color vision fails with red ink', 'Rods cannot see red', 'Working memory has seven slots', 'Reading is automatic and competes with the task'],
    right: 3,
    why: 'This is the Stroop effect. Fluent readers cannot easily turn off reading, so the automatic response clashes with naming the ink.',
  },
  {
    ask: 'A child touches a hot stove and then fears the kitchen. The stove was the unconditioned stimulus. What is the kitchen now?',
    replies: ['A conditioned stimulus', 'An unconditioned response', 'A negative reinforcer', 'A neutral stimulus'],
    right: 0,
    why: 'The kitchen was paired with the pain, so it now triggers fear by itself. A once-neutral cue that now produces a response is a conditioned stimulus.',
  },
  {
    ask: 'A manager praises an employee each time he arrives on time, and he starts arriving on time. Which term fits?',
    replies: ['Positive punishment', 'Negative reinforcement', 'Extinction', 'Positive reinforcement'],
    right: 3,
    why: 'Something pleasant, praise, is added after the behavior, and the behavior becomes more likely. That is positive reinforcement.',
  },
  {
    ask: 'You remember a phone number just long enough to dial it, then it is gone. Which memory system held it?',
    replies: ['Implicit memory', 'Working memory', 'Sensory memory', 'Long-term memory'],
    right: 1,
    why: 'Working memory holds a small amount of information briefly while you use it. Without rehearsal it fades, and new information can push it out.',
  },
  {
    ask: 'Your heart races on a roller coaster and you call it excitement; the same race on a dark street you call fear. Which idea explains this best?',
    replies: ['Appraisal: the meaning you give the arousal shapes the emotion', 'The amygdala switches off on rides', 'Extinction of fear', 'Classical conditioning only'],
    right: 0,
    why: 'Modern theories stress appraisal. The same body arousal can be labeled differently depending on how you judge the situation.',
  },
  {
    ask: 'Which is true about everyday sadness versus a mental disorder?',
    replies: ['Any sadness at all is a disorder', 'A disorder cannot be treated', 'A disorder involves distress or impairment that is more than an expected reaction', 'Only a friend can diagnose it'],
    right: 2,
    why: 'Clinicians look for distress or interference with daily life that goes beyond an expected reaction. Treatment, such as therapy or medication, is effective for many disorders.',
  },
  {
    ask: 'Students who choose to drink green tea before class score higher on quizzes than students who skip it. Why should you be careful with a claim that tea raises scores?',
    replies: ['Green tea cannot affect attention', 'Quiz scores cannot be measured', 'Teachers always favor tea drinkers', 'Students chose their groups, so other differences may explain the gap'],
    right: 3,
    why: 'Self-selection means the groups may differ in other ways, such as being more awake or organized. Random assignment would be needed to say tea caused the difference.',
  },
  {
    ask: 'A student alternates between homework and texting, and takes longer and makes more errors. Which explanation fits best?',
    replies: ['Each switch costs time and accuracy as attention reloads', 'Texting cannot be learned', 'Working memory is unlimited', 'The brain uses only ten percent of its capacity'],
    right: 0,
    why: 'Most multitasking is switching, and every switch has a cost. The ten-percent claim is a myth, and working memory is limited.',
  },
  {
    ask: 'Two students each study 3 hours for a test: one in a single night, the other in three sessions over three days. Which usually remembers more a week later?',
    replies: ['The one-night student, who had no breaks', 'Both remember equally; only hours matter', 'The spaced student, because spacing improves retention', 'Neither; memory is random'],
    right: 2,
    why: 'The spacing effect says the same study time spread over days is remembered better than one block.',
  },
  {
    ask: 'After a quiz that went badly, which thought is the best reappraisal?',
    replies: ['It meant nothing, so I will not think about it', 'I missed two topics I studied only once, so I will review them again this week', 'I always do badly and always will', 'The quiz was unfair, so there is nothing to do'],
    right: 1,
    why: 'Good reappraisal stays with the facts, finds a more accurate view and points to a next step. Denial, labeling and blame do none of that.',
  },
  {
    ask: 'A manager wants people to submit reports on time. Which action best uses what psychology says about reinforcement?',
    replies: ['Fine late reports in front of the team', 'Wait and hope the team improves', 'Offer a very large bonus and nothing else', 'Thank people the same day, naming the on-time report and how it helped'],
    right: 3,
    why: 'Prompt, specific thanks reinforces the behavior. Punishment and large bonuses often make people hide problems or work only for the reward.',
  },
  {
    ask: 'During a usability test, which is the best behavior for the observer?',
    replies: ['Stay quiet, ask the person to think aloud and note what they do', 'Point to the right button when they hesitate', 'Ask whether they like the design after each click', 'Explain how the page was meant to work'],
    right: 0,
    why: 'Watching real behavior without leading shows where people get stuck. Hints and opinions questions change or replace what you came to see.',
  },
  {
    ask: 'Which survey question is the best written?',
    replies: ['Don’t you agree the tutors were excellent?', 'How helpful are the tutors and the room?', 'How helpful have the tutors been with your child’s homework?', 'Do you often think the program is good?'],
    right: 2,
    why: 'It asks about one thing in neutral words and fits a rating scale. The others lead, ask two things at once or use a vague word like “often.”',
  },
  {
    ask: 'A coworker mentions thoughts of ending his life. Which response matches good practice?',
    replies: ['Promise to keep it secret and say nothing more', 'Ask directly and calmly, listen, and connect him to help such as 988 in the U.S.', 'Tell him which disorder he probably has', 'Change the subject to lighten the mood'],
    right: 1,
    why: 'Asking directly and listening is recommended, and connecting him to trained help is the goal. Promising secrecy, diagnosing or avoiding the topic leaves him alone.',
  },
  {
    ask: 'Why does a self-experiment record a baseline before the change begins?',
    replies: ['To make the project longer', 'Because baselines are legally required', 'It gives a fair comparison, so you do not just feel you improved', 'So the prediction can be changed afterward'],
    right: 2,
    why: 'The baseline shows how things stood before the change. Without it, you have nothing to compare the change days against.',
  },
  {
    ask: 'Which is the most honest way to describe your own ten-day habit experiment on a résumé?',
    replies: ['Led groundbreaking research on habits', 'Proved a new method for building habits', 'Published a study on sleep and phones', 'Designed and ran a ten-day self-experiment, tracking results in Google Sheets and comparing averages'],
    right: 3,
    why: 'It says exactly what the project was and names the tool. The other lines claim research, proof or publication that a small self-experiment is not.',
  },
];
