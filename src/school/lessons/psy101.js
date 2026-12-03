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
];
