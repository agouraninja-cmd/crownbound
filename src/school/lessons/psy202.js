// PSY 202 — Social Psychology. Professor Anneliese Sjoberg, the Observation Lab
// (the Agora, Highstrand Commons). How we see others and ourselves, attitudes
// and persuasion, conformity, obedience and groups, helping, harm and getting
// along. Its stations: 0 the demonstration table (persuasion in ads), 1 the
// one-way glass (the seizure study), 2 the testing table (Dana: the essay
// study, the line-judging study). The shape of a lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy202-1',
    title: 'How we see others and ourselves',
    minutes: 13,
    goals: [
      'Explain how first impressions form and where they go wrong',
      'Tell a situational explanation from a dispositional one',
      'Name the biases that shape how we see ourselves',
    ],
    steps: [
      {
        say: "Welcome to Social Psychology. This is the science of how other people shape what we think, feel and do, even when they are not in the room.",
        board: {
          title: 'PSY 202 · Lesson 1: Seeing people',
          lines: [
            'First impressions, fast and sticky',
            'Explaining why people act as they do',
            'Biases in how we judge others',
            'Biases in how we see ourselves',
          ],
        },
      },
      { say: 'You judge people in seconds. In classic studies, silent clips of a teacher, a few seconds long, predicted end-of-term student ratings fairly well.' },
      { say: 'So snap judgments are not useless. They are also built on schemas, mental shortcuts, and stereotypes are schemas about groups. Those can mislead.' },
      { say: 'Once we have an impression, we notice what fits and overlook what does not. That is confirmation bias, and it keeps first impressions sticky.' },
      {
        say: 'Now the central question of the field. When someone does something, we ask why. Fritz Heider called this attribution.',
        board: {
          title: 'Two kinds of explanation',
          lines: [
            'Dispositional: it is about the person (lazy, rude, kind)',
            'Situational: it is about the circumstances (traffic, a bad day)',
            'Fundamental attribution error: favoring the person',
            'Actor-observer: blame situation for me, person for you',
          ],
        },
      },
      { say: 'The fundamental attribution error is the habit of explaining other people\'s behavior by their character and underestimating their situation.' },
      { say: 'The reverse for yourself. When you are late, it was traffic. When someone else is late, they are careless. That is the actor-observer difference.' },
      {
        check: {
          ask: 'A coworker snaps at you in a meeting. You think, "What a rude person." You snapped at someone last week and thought, "I was swamped." Which pattern?',
          replies: ['Self-fulfilling prophecy', 'Fundamental attribution error and actor-observer difference', 'Confirmation of a stereotype', 'The spotlight effect'],
          right: 1,
          why: 'You explained their behavior by character and yours by the situation. That asymmetry is the actor-observer difference, alongside the fundamental attribution error.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The assigned essay',
          at: 2,
          intro: 'Come to the testing table. Dana read us an essay arguing for a school policy. We are going to see what the essay tells us about her.',
          steps: [
            {
              do: 'Read Dana\'s essay in favor of a volunteer year',
              see: 'It is polished and forceful. Then you learn Dana did not choose her side. A coin flip assigned her the "in favor" position.',
            },
            {
              do: 'Judge what the essay says about Dana',
              ask: 'Knowing the coin flip, what does the essay tell you about what Dana really thinks?',
              replies: ['Very little, since she had to argue that side', 'She definitely agrees', 'She definitely disagrees'],
              right: 0,
              why: 'A side assigned by chance reveals little about belief. The essay reflects the assignment, not her attitude.',
            },
            {
              do: 'See what real observers guessed in studies like this',
              see: 'In the classic version, by Jones and Harris (1967), observers who knew the side was assigned still guessed the writer leaned toward the position argued.',
            },
            {
              do: 'Name the error',
              ask: 'What bias made observers credit the writer\'s own belief?',
              replies: ['Self-serving bias', 'Fundamental attribution error', 'The spotlight effect'],
              right: 1,
              why: 'They explained the behavior by the person and ignored the strong situation, the assignment. That is the fundamental attribution error.',
            },
          ],
          record: 'In your own words: describe a time you judged someone by their character when their situation may have explained it.',
          after: 'We underestimate situations when watching others. Remember that before you judge.',
        },
      },
      { say: 'Stereotypes work the same way: a shortcut that saves effort and gets individuals wrong. The person in front of you is not an average.' },
      {
        say: 'One more tool for judging others fairly. Before you decide about a person, run this short check.',
        board: {
          title: 'Judge more fairly',
          lines: [
            'What else could explain it? (the situation)',
            'Would I excuse this in myself?',
            'What would change my mind?',
            'Ask them, if you can',
          ],
        },
      },
      {
        say: 'Now the mirror. How do we see ourselves? Mostly kindly, and the kindness is a bias.',
        board: {
          title: 'The self and expectations',
          lines: [
            'Self-serving bias: credit for success, excuses for failure',
            'Social comparison: judging myself against others',
            'Spotlight effect: thinking others notice me more than they do',
            'Self-fulfilling prophecy: expecting changes how you act',
          ],
        },
      },
      { say: 'In a famous study students wore an embarrassing T-shirt. They guessed about half the room would notice. About a quarter did.' },
      { say: 'Most people are too busy worrying about themselves to study you. The spotlight is smaller than it feels.' },
      { say: 'Expectations can steer others. Teachers were told some random students would "bloom." Those children gained more, though later work finds it modest.' },
      {
        solve: {
          title: 'The spotlight, in numbers',
          prompt: 'Students in an embarrassing shirt guessed about half of 20 classmates would notice. In fact about a quarter noticed. How many fewer people noticed than they guessed?',
          answer: 5,
          unit: 'people',
          hints: [
            'Half of 20 is 10. A quarter of 20 is 5.',
            '10 − 5 = 5.',
          ],
          solution: 'Half of 20 = 10 guessed. A quarter of 20 = 5 actually noticed. The difference is 10 − 5 = 5 people.',
          after: 'Five fewer. Your awkward moment is mostly in your own head.',
        },
      },
      {
        check: {
          ask: 'A manager believes a new hire is "not a self-starter", so she gives him little responsibility. He does little. She feels proven right. What is this?',
          replies: ['Social comparison', 'A self-fulfilling prophecy', 'The spotlight effect', 'A situational attribution'],
          right: 1,
          why: 'Her expectation shaped her behavior, which shaped his behavior, which confirmed the expectation. That loop is a self-fulfilling prophecy.',
        },
      },
      {
        note: {
          prompt: 'In your own words: recall a time you blamed the situation for your own mistake. How would you have judged someone else?',
          example: 'I blamed traffic when I was late. If a friend was late I might have thought they were disorganized.',
        },
      },
    ],
    recap: [
      'First impressions are fast and partly accurate, but schemas and confirmation bias make them sticky and sometimes wrong.',
      'We explain others by their character (the fundamental attribution error) and ourselves by our situation (actor-observer).',
      'We credit ourselves for success, overestimate how much others notice us, and our expectations can create what we expect.',
    ],
    words: [
      { term: 'schema', means: 'a mental shortcut for organizing what we expect' },
      { term: 'attribution', means: 'the explanation we give for why someone acted' },
      { term: 'fundamental attribution error', means: 'over-crediting character and under-crediting the situation' },
      { term: 'actor-observer difference', means: 'blaming situations for our acts and character for others\'' },
      { term: 'self-serving bias', means: 'crediting ourselves for success and excusing failure' },
      { term: 'spotlight effect', means: 'overestimating how much others notice us' },
      { term: 'self-fulfilling prophecy', means: 'an expectation that makes itself come true' },
    ],
    homework: {
      deed: 'For three days, re-explain one annoying behavior two ways',
      how: 'Each day, pick one time someone annoyed you. Write one dispositional explanation ("they are inconsiderate") and one situational explanation ("their phone died and they were rushing"). Note which came to you first, and which is more likely. At the end, write one line on how this changed how you felt about them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy202-2',
    title: 'Attitudes and persuasion',
    minutes: 13,
    goals: [
      'Explain how attitudes and actions pull on each other',
      'Name common persuasion techniques and why they work',
      'Describe how people resist being manipulated',
    ],
    steps: [
      {
        say: "Today is about changing minds, yours and other people's. Ads, campaigns and sales calls all lean on the same few mental habits.",
        board: {
          title: 'PSY 202 · Lesson 2: Attitudes and persuasion',
          lines: [
            'What an attitude is',
            'When actions change attitudes',
            'Techniques: reciprocity, commitment, proof…',
            'Two routes to persuasion, and defenses',
          ],
        },
      },
      { say: 'An attitude is a lasting like or dislike, made of feelings, beliefs and actions. Strong, specific attitudes predict behavior better.' },
      { say: 'It works the other way too. What we do can change what we believe. One reason is cognitive dissonance.' },
      { say: 'Dissonance is the discomfort of holding two clashing thoughts, like "I am honest" and "I just lied". We usually fix it by changing a thought.' },
      { say: 'It happens to everyone. Buy an expensive phone, and you soon find reasons it was a smart buy. Our minds protect our sense of being sensible.' },
      {
        say: 'Festinger and Carlsmith, 1959. Students did a dull task, then were paid to tell the next student it was fun.',
        board: {
          title: 'The $1 or $20 study',
          lines: [
            'Everyone did a boring task, then told a lie: "it was fun"',
            'Paid $20: "I lied for good money"',
            'Paid $1: "I lied for almost nothing... maybe it was fun"',
            '$1 group rated the task as more enjoyable',
          ],
        },
      },
      { say: 'Twenty dollars, a lot in 1959, explained the lie. One dollar did not, so they changed their view. Less outside reason, more inner change.' },
      {
        check: {
          ask: 'You tell friends you hate fast food, then eat it every week. You start saying it is "not that bad". What explains the shift?',
          replies: ['Social comparison', 'Reducing cognitive dissonance', 'Fundamental attribution error', 'Reciprocity'],
          right: 1,
          why: 'Your belief and behavior clashed. Softening the belief is an easy way to relieve the discomfort, instead of changing the behavior.',
        },
      },
      {
        say: 'Robert Cialdini studied how salespeople and others get a yes. Learn the list. You will start seeing it everywhere.',
        board: {
          title: 'Cialdini\'s principles',
          lines: [
            'Reciprocity: a free sample makes you feel you owe something',
            'Commitment: a small yes leads to a bigger yes',
            'Social proof: "everyone is doing it"',
            'Authority · Liking · Scarcity ("only 3 left!")',
          ],
        },
      },
      { say: 'Two famous request tricks. Foot-in-the-door: a small request first, then a larger one. Door-in-the-face: a huge request, then a smaller one.' },
      {
        check: {
          ask: 'A website adds "Over 50,000 happy customers!" beside the Buy button. Which principle does it use?',
          replies: ['Reciprocity', 'Social proof', 'Scarcity', 'Commitment'],
          right: 1,
          why: 'It signals that many others chose this, so it must be safe. Social proof is only as good as the numbers behind it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Spot the technique',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out four real-style ads and messages. We are going to name the technique in each.',
          steps: [
            {
              do: 'Read the first: "Only 3 left at this price!"',
              ask: 'Which principle is this?',
              replies: ['Scarcity', 'Reciprocity', 'Authority'],
              right: 0,
              why: 'Limited supply makes things seem more valuable and pushes a fast decision. Always ask whether it is truly scarce.',
            },
            {
              do: 'Read the second: "Nine out of ten users switched!"',
              ask: 'Which principle is this?',
              replies: ['Commitment', 'Social proof', 'Liking'],
              right: 1,
              why: 'It points at what many others do, to say "this is the safe choice". It is only as good as the survey behind it.',
            },
            {
              do: 'Read the third: a charity mails you free address labels',
              ask: 'Which principle is at work?',
              replies: ['Reciprocity', 'Scarcity', 'Authority'],
              right: 0,
              why: 'A small gift makes people feel they owe something back, and donations rise. You can enjoy the gift without feeling obliged.',
            },
            {
              do: 'Read the fourth: "As a doctor, I recommend…" (an actor)',
              ask: 'What should you check?',
              replies: ['Whether the actor is a real expert, not just dressed like one', 'How long the ad runs', 'Whether the coat is clean'],
              right: 0,
              why: 'Authority is a cue we trust automatically. Titles and costumes can be borrowed, so check the credential.',
            },
          ],
          record: 'In your own words: describe an ad or message you recently saw, and name the technique.',
          after: 'None of these is evil by itself. The point is to notice when one is steering you.',
        },
      },
      {
        say: 'Two routes to persuasion, in Petty and Cacioppo\'s model. The central route weighs arguments. The peripheral route goes by cues like looks or fame.',
        board: {
          title: 'Two routes to persuasion',
          lines: [
            'Central: careful thought about the evidence',
            'Peripheral: shortcuts (celebrity, music, confident tone)',
            'Busy or distracted people take the peripheral route',
            'Central-route change lasts longer',
          ],
        },
      },
      { say: 'Can you defend yourself? Inoculation works like a vaccine: hear a weak version of a misleading claim and its rebuttal, and you resist the real one.' },
      { say: 'In practice: pause before agreeing, ask what they want, and sleep on big decisions. Pressure to decide now is itself a warning sign.' },
      {
        solve: {
          title: 'Name the technique',
          prompt: 'A volunteer asks you to sign a petition for a park. A week later she asks you to give $50 and a Saturday. Which technique is this? (a short phrase)',
          answer: 'foot in the door',
          accept: ['foot-in-the-door', 'foot in door'],
          hints: [
            'She started with a small request, then asked for something larger.',
            'A small request first, a bigger one second: the "foot" goes in first.',
          ],
          solution: 'A small yes (the petition) was followed by a larger request. That is the foot-in-the-door technique. Door-in-the-face goes the other way, big ask first.',
          after: 'Foot in the door. Notice when a small yes is a step toward a bigger one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did the $1 group in the Festinger study like the dull task more than the $20 group?',
          look: ['dissonance', 'lie', 'justify', 'enough', 'change', 'belief'],
          model: 'The $20 group had a good reason for the lie, so no discomfort. The $1 group had too little reason, so they resolved the clash by deciding the task was not so bad.',
        },
      },
    ],
    recap: [
      'Attitudes guide actions, and actions reshape attitudes. Dissonance explains why we justify what we have done.',
      'Cialdini\'s principles are reciprocity, commitment, social proof, authority, liking and scarcity. A small yes often leads to a bigger one.',
      'Pressure to decide fast is a warning sign. Inoculation, pausing and checking credentials all build resistance.',
    ],
    words: [
      { term: 'attitude', means: 'a lasting like or dislike of something' },
      { term: 'cognitive dissonance', means: 'the discomfort of holding clashing thoughts or acts' },
      { term: 'reciprocity', means: 'feeling you owe something after receiving a favor' },
      { term: 'social proof', means: 'following what many others seem to do' },
      { term: 'foot-in-the-door', means: 'a small request first to make a larger one likelier' },
      { term: 'central route', means: 'persuasion by weighing the arguments' },
      { term: 'inoculation', means: 'resisting persuasion after hearing a weak form of it' },
    ],
    homework: {
      deed: 'Collect and label five persuasion techniques in real ads',
      how: 'Over two days, find five ads, emails, posts or sales pitches. For each, write what it asks you to do and name the principle it uses: reciprocity, commitment, social proof, authority, liking or scarcity. Pick one and write what you would check before saying yes. Notice whether you felt a pull.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy202-3',
    title: 'Conformity, obedience and groups',
    minutes: 14,
    goals: [
      'Describe Asch\'s and Milgram\'s studies and what they showed',
      'Say why people conform and when they stop',
      'Explain social loafing, groupthink and how groups go wrong',
    ],
    steps: [
      {
        say: "Why do smart people go along? Today, two of the most famous studies in psychology, and what they do and do not prove.",
        board: {
          title: 'PSY 202 · Lesson 3: Going along',
          lines: [
            'Conformity: Asch\'s line study',
            'Obedience: Milgram',
            'What helps people say no',
            'How groups work, and fail',
          ],
        },
      },
      { say: 'Conformity is changing what you do or say to match a group. There are two reasons. Informational: you think the group knows better.' },
      { say: 'The other reason is normative: you want to be liked and avoid standing out. They feel different, and the studies separate them.' },
      {
        say: 'Solomon Asch, 1951. Volunteers judged which of three lines matched a standard. The answer was obvious. Everyone else in the room was in on the study.',
        board: {
          title: 'Asch\'s line study',
          lines: [
            'Confederates all give the same WRONG answer, on purpose',
            'About 75% of people went along at least once',
            'About a third of all answers conformed',
            'One ally who dissented cut conformity sharply',
          ],
        },
      },
      { say: 'Most people did not conform most of the time. But three in four did at least once, on a question with a clear answer.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The line judgment',
          at: 2,
          intro: 'Come to the testing table. Dana and two confederates sit with the line cards. We are going to run a miniature version of Asch.',
          steps: [
            {
              do: 'Show the cards: a standard line and three choices',
              see: 'The standard is 6 inches. Choice A is 4, B is 6 and C is 8. The right answer, B, is plain to see.',
            },
            {
              do: 'Hear the confederates both say "C"',
              ask: 'Dana has to answer next. In the real study, about how many people would go along with the group at least once?',
              replies: ['Almost none', 'About three in four', 'About one in ten'],
              right: 1,
              why: 'About 75% conformed at least once in the original, which used seven or eight confederates. Two pull less, but the answer was obvious.',
            },
            {
              do: 'Change the group: one confederate says "B"',
              see: 'With a single ally giving the correct answer, conformity drops sharply. One dissenter makes it much easier for others to speak up.',
            },
            {
              do: 'Think about why one ally matters',
              ask: 'Why does a single ally help so much?',
              replies: ['The group is no longer unanimous, so dissent feels safe', 'Dana becomes more intelligent', 'The line gets longer'],
              right: 0,
              why: 'Unanimity creates the pressure. Break it with one voice and the cost of disagreeing falls. That is why speaking up first helps everyone.',
            },
          ],
          record: 'In your own words: when might you be the one voice that breaks a group\'s unanimity?',
          after: 'Conformity is strongest when everyone agrees. One voice changes the room.',
        },
      },
      {
        say: 'Stanley Milgram, Yale, 1961. A scientist in a lab coat told volunteers to shock a "learner" for wrong answers, at rising strength up to 450 volts.',
        board: {
          title: 'Milgram\'s obedience study',
          lines: [
            'The shocks were fake; the learner was an actor',
            'Baseline: 26 of 40 went all the way to 450 volts',
            'Obedience fell when the orders came by phone',
            'And when two other "teachers" refused',
          ],
        },
      },
      { say: 'Many obeyed while sweating and protesting. What mattered was the setting: a legitimate authority, a gradual climb, and a push of "please continue".' },
      { say: 'The study is criticized for the stress it caused and how the sessions varied. It still shows how strongly situations can pull ordinary people.' },
      { say: 'You may know the Stanford prison study. It is now widely questioned: the guards were coached, and many played a part. Treat it with care.' },
      {
        solve: {
          title: 'The Milgram percentage',
          prompt: 'In Milgram\'s baseline study, 26 of 40 participants gave the strongest shock. What percent is that?',
          answer: 65,
          unit: 'percent',
          hints: [
            'Divide 26 by 40.',
            '26 ÷ 40 = 0.65.',
          ],
          solution: '26 ÷ 40 = 0.65, which is 65%. Most participants went all the way, far more than psychiatrists consulted beforehand had predicted.',
          after: 'Sixty-five percent. People predicted almost no one would. That gap is the finding.',
        },
      },
      {
        check: {
          ask: 'A woman is the only one in a meeting who thinks a plan is flawed. After a colleague says "I agree with her," others join in. What does this match?',
          replies: ['Groupthink', 'One ally breaking unanimity makes dissent easier', 'Obedience to authority', 'Social loafing'],
          right: 1,
          why: 'Like Asch\'s ally, one supporting voice ends the group\'s unanimity and makes it safer for others to speak.',
        },
      },
      { say: 'Groups change how we act too. Social facilitation: an audience helps on easy or well-practiced tasks, and hurts on hard new ones.' },
      { say: 'Social loafing: people pull less when effort is pooled. In rope-pulling, each person pulled less as the team grew. Give each person a named job.' },
      {
        say: 'Groupthink, Irving Janis: a cohesive group so wants harmony that it stops testing its ideas, and decisions suffer.',
        board: {
          title: 'Groupthink: warning signs',
          lines: [
            'Feeling of being invincible',
            'Pressure on doubters to keep quiet',
            'An illusion of unanimity',
            'Fix: assign a devil\'s advocate, invite outside views',
          ],
        },
      },
      {
        check: {
          ask: 'In a meeting everyone nods at the boss\'s plan. You have doubts but say nothing, and assume others agree. Which fits best?',
          replies: ['Social facilitation', 'Groupthink and the illusion of unanimity', 'Foot-in-the-door', 'The spotlight effect'],
          right: 1,
          why: 'Silent doubts look like agreement, and the group stops testing its idea. Naming one concern aloud can break the illusion.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did Asch\'s and Milgram\'s studies each show, and what helped people resist?',
          look: ['conform', 'group', 'authority', 'situation', 'ally', 'refuse', 'unanimous'],
          model: 'Asch showed many people go along with a unanimous group even when it is wrong. Milgram showed many obey an authority. In both, resisters were helped by an ally or by seeing others refuse.',
        },
      },
    ],
    recap: [
      'Asch: about three in four conformed at least once to a unanimous wrong group. One dissenting ally sharply cut conformity.',
      'Milgram: 65% of participants in the baseline study gave the highest shock. The setting and a legitimate authority had a strong pull.',
      'In groups we may loaf, or fall into groupthink. Naming roles and inviting dissent help.',
    ],
    words: [
      { term: 'conformity', means: 'changing your behavior to match a group' },
      { term: 'normative influence', means: 'conforming to be liked or accepted' },
      { term: 'informational influence', means: 'conforming because you think others know better' },
      { term: 'obedience', means: 'following the orders of an authority' },
      { term: 'social loafing', means: 'working less hard when effort is pooled' },
      { term: 'groupthink', means: 'a group putting harmony ahead of testing its ideas' },
      { term: 'confederate', means: 'a person secretly working with the researcher' },
    ],
    homework: {
      deed: 'Practice being the one dissenting voice, politely',
      how: 'In one low-stakes setting this week, such as a group chat, a class discussion or a team decision, notice a moment when everyone seems to agree. Politely say one honest concern or alternative, like "I wonder if we should check X first." Write what happened and what the group did. Note what it felt like to go first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy202-4',
    title: 'Helping, harm and getting along',
    minutes: 14,
    goals: [
      'Explain why bystanders often do not help, and how to get help',
      'Describe how prejudice forms and what reduces it',
      'Name two causes of aggression and how to lower it',
    ],
    steps: [
      {
        say: "Last lesson. People help, people harm, and people divide into us and them. Social psychology has real answers about all three.",
        board: {
          title: 'PSY 202 · Lesson 4: Helping and harm',
          lines: [
            'Why bystanders sometimes do nothing',
            'How to get help in a crowd',
            'Prejudice: how it forms, what reduces it',
            'Aggression and its causes',
          ],
        },
      },
      { say: 'In 1964 a young woman, Kitty Genovese, was killed in New York. The story said 38 neighbors watched and did nothing. That account was exaggerated.' },
      { say: 'But it sparked good research. John Darley and Bibb Latane asked why people sometimes do not help when others are around.' },
      {
        say: 'Helping takes five steps. A person can fail at any one of them.',
        board: {
          title: 'Five steps to helping',
          lines: [
            '1. Notice the event',
            '2. Decide it is an emergency',
            '3. Take responsibility for helping',
            '4. Know how to help',
            '5. Act',
          ],
        },
      },
      { say: 'A crowd hurts steps two and three. Others look calm, so you decide it is nothing: pluralistic ignorance. You assume someone else will act: diffusion.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The seizure study',
          at: 1,
          intro: 'Come over to the one-way glass. We are going to run through the classic bystander study, the way Darley and Latane did in 1968.',
          steps: [
            {
              do: 'Watch a student alone in a booth, with an intercom',
              see: 'He hears another student say he is having a seizure, and then the voice chokes off. Alone, about 85% reported it before the voice ended.',
            },
            {
              do: 'Now a student who believes four others also hear it',
              ask: 'About what share reported it before the voice ended?',
              replies: ['About 85%', 'About 31%', 'About 5%'],
              right: 1,
              why: 'With four others believed present, only about 31% reported in time. The more people there seem to be, the less each one feels responsible.',
            },
            {
              do: 'Ask the non-reporters what they were thinking',
              ask: 'What was most likely going through their minds?',
              replies: ['"I do not care"', '"Someone else will surely do it"', '"I did not hear it"'],
              right: 1,
              why: 'Most were upset, not callous. They assumed others had it covered. That is diffusion of responsibility.',
            },
            {
              do: 'Plan: you collapse in a crowded hall and need help',
              ask: 'Which request is most likely to work?',
              replies: ['"Somebody call 911!"', '"You, in the red jacket, call 911 now. You, hold the door."', '"Does anyone know first aid?"'],
              right: 1,
              why: 'Pointing at one person and giving a clear task removes the diffusion. A general shout leaves everyone waiting for someone else.',
            },
          ],
          record: 'In your own words: how would you act, in a crowd, if you saw someone in trouble?',
          after: 'In a crowd, name a person and give a task. It works.',
        },
      },
      { say: 'The bystander effect can shrink in clear, dangerous emergencies. It is strongest when the situation is ambiguous. So when in doubt, check, and act.' },
      {
        solve: {
          title: 'How big was the drop?',
          prompt: 'Alone, 85% of participants reported the seizure in time. With four others believed present, 31% did. How many percentage points lower is that?',
          answer: 54,
          unit: 'percentage points',
          hints: [
            'Subtract the lower percent from the higher.',
            '85 − 31 = 54.',
          ],
          solution: '85% − 31% = 54 percentage points. Notice we compare percents by subtracting, giving points, not by dividing.',
          after: 'Fifty-four points. A large drop from the mere belief that others could help.',
        },
      },
      {
        check: {
          ask: 'You are on a street. A man collapses, and a dozen people walk past, glancing at each other. What is most likely going on?',
          replies: ['They are heartless', 'Each assumes it is not serious or someone else will act', 'They all lack first aid training', 'Nobody saw him'],
          right: 1,
          why: 'Seeing others stay calm makes it seem like no emergency, and with many people, each feels less responsible. Most are not cold, just stuck.',
        },
      },
      {
        say: 'Now prejudice. A stereotype is a belief about a group. Prejudice is a feeling about it. Discrimination is acting on it. The three can come apart.',
        board: {
          title: 'Stereotype, prejudice, discrimination',
          lines: [
            'Stereotype: a belief about a group (thinking)',
            'Prejudice: a feeling about a group (feeling)',
            'Discrimination: unfair treatment (acting)',
            'Us-versus-them forms very easily',
          ],
        },
      },
      { say: 'It forms fast. In studies, groups made up from a coin toss favored their own members. Sherif\'s Robbers Cave study, 1954, took that further.' },
      { say: 'At a summer camp in Oklahoma, twenty-two boys were split into two groups. Competition for prizes made them hostile. Shared goals made them friends.' },
      {
        say: 'What reduces prejudice? Gordon Allport proposed the contact hypothesis. Contact helps under the right conditions, and later research supports it.',
        board: {
          title: 'When contact reduces prejudice',
          lines: [
            'Equal status in the situation',
            'A shared goal that needs both groups',
            'Cooperation, not competition',
            'Support from leaders or rules',
          ],
        },
      },
      {
        check: {
          ask: 'Two rival teams at a company start working together on one big project that neither can finish alone. What is this?',
          replies: ['A shared goal, a condition for reducing prejudice', 'Diffusion of responsibility', 'Social loafing', 'The actor-observer difference'],
          right: 0,
          why: 'Working toward a goal that needs both groups, as in Robbers Cave, builds bonds. Competition alone does the reverse.',
        },
      },
      { say: 'Aggression has causes too. Frustration, pain and heat can raise it. Learning matters: children copied adults hitting a doll in Bandura\'s 1961 study.' },
      { say: 'What helps? Cool off, name the feeling, model calm behavior, and remove cues for it. Much of aggression is learned, so it can be unlearned.' },
      {
        code: {
          title: 'Ask a crowd for help',
          kind: 'write',
          prompt: 'You see a stranger collapse on a crowded train platform. Write 3 to 5 sentences of what you would say aloud: point at specific people, give each a task, and say what you will do.',
          starter: 'Somebody help!',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'At least 25 words', words: [25, null] },
            { name: 'Gives a clear task, like calling 911', uses: '911|ambulance|emergency' },
            { name: 'Speaks to a specific person with "you"', uses: '\\byou\\b', flags: 'i' },
            { name: 'Says what you yourself will do', uses: "\\bI(['’]ll|['’]m| will| am)\\b" },
          ],
          hints: [
            'Point and name: "You in the blue coat" works better than a shout to nobody.',
            'Give each person a job: one calls 911, one meets the ambulance, and say you will stay with the person.',
          ],
          solution: 'You in the blue coat, call 911 right now. You, with the backpack, go to the stairs and wave the paramedics down. I am staying with her to check her breathing. Everyone else, please give us some room.',
          review: 'The professor looks for specific people, specific tasks, a call to emergency services, and the speaker taking part.',
          after: 'Clear, specific and fast. That is how you beat the bystander effect.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when have you been in a group and hung back? What might you do differently next time?',
          example: 'In class no one answered a question, and I assumed someone else would. Next time I will go first.',
        },
      },
    ],
    recap: [
      'Bystanders fail to help because of pluralistic ignorance and diffusion of responsibility. Naming one person and a task works.',
      'Prejudice forms easily. Contact reduces it when groups have equal status, a shared goal, cooperation and support.',
      'Aggression comes from frustration, pain, learning and cues, and can be lowered.',
    ],
    words: [
      { term: 'bystander effect', means: 'being less likely to help when others are present' },
      { term: 'diffusion of responsibility', means: 'feeling less responsible when others could help' },
      { term: 'pluralistic ignorance', means: 'thinking nothing is wrong because others seem calm' },
      { term: 'stereotype', means: 'a belief about a group' },
      { term: 'prejudice', means: 'a feeling about a group' },
      { term: 'discrimination', means: 'unfair treatment based on group membership' },
      { term: 'contact hypothesis', means: 'the idea that cooperative contact reduces prejudice' },
      { term: 'superordinate goal', means: 'a goal that needs the cooperation of both groups' },
    ],
    homework: {
      deed: 'Learn basic first aid steps and rehearse your crowd script',
      how: 'Look up the American Red Cross\'s steps for helping an adult who has collapsed: check the scene, check for response, call 911, and begin CPR if trained. Write them in your own words. Then write the one or two sentences you would say to a crowd, and say them aloud once. Find out whether a CPR class is offered near you.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
];

export const EXAM = [
  {
    ask: 'Your roommate forgets to wash a dish and you think "she is a slob." You forget one and think "I was swamped." This shows:',
    replies: ['Reciprocity', 'Social loafing', 'The actor-observer difference', 'The spotlight effect'],
    right: 2,
    why: 'You explain her behavior by her character and your own by your situation. That asymmetry is the actor-observer difference.',
  },
  {
    ask: 'Students wear an embarrassing shirt and guess half the room will notice, but only about a quarter do. This is the:',
    replies: ['Spotlight effect', 'Foot-in-the-door effect', 'Fundamental attribution error', 'Groupthink'],
    right: 0,
    why: 'We overestimate how much others notice us. The spotlight is much smaller than it feels.',
  },
  {
    ask: 'A teacher believes a boy is gifted, gives him extra attention, and he improves. This is an example of:',
    replies: ['Social loafing', 'Diffusion of responsibility', 'Cognitive dissonance', 'A self-fulfilling prophecy'],
    right: 3,
    why: 'The expectation changed the teacher\'s behavior, which changed the student\'s performance, confirming the expectation.',
  },
  {
    ask: 'In the $1 versus $20 study, why did the $1 group rate a dull task as more fun?',
    replies: ['They had too little reason for the lie and resolved the clash by changing their view', 'They were paid less, so they worked harder', 'The task was really more fun for them', 'They were afraid of the experimenter'],
    right: 0,
    why: 'Twenty dollars justified the lie. With only one dollar, they eased the dissonance by deciding the task was not so bad.',
  },
  {
    ask: 'A store tells you "Only 2 left in stock!" Which principle is mainly at work?',
    replies: ['Reciprocity', 'Authority', 'Liking', 'Scarcity'],
    right: 3,
    why: 'Limited supply makes an item seem more valuable and pushes a quick decision.',
  },
  {
    ask: 'A neighbor asks you to put a small "Drive Safely" sign in your window. Later she asks you to put a huge billboard on your lawn. This is:',
    replies: ['Door-in-the-face', 'Foot-in-the-door', 'Social proof', 'Groupthink'],
    right: 1,
    why: 'A small request that gets a yes, followed by a larger one, is foot-in-the-door. Door-in-the-face starts with the big ask.',
  },
  {
    ask: 'In Asch\'s line study, what most reduced conformity?',
    replies: ['Making the lines harder to see', 'One other person who gave the correct answer', 'Paying people more', 'Telling people it was a test'],
    right: 1,
    why: 'Once the group was no longer unanimous, going against it felt much safer.',
  },
  {
    ask: 'In Milgram\'s baseline study, about what share of participants gave the highest shock?',
    replies: ['About 5%', 'About 25%', 'About 65%', 'About 95%'],
    right: 2,
    why: 'Twenty-six of 40, which is 65%, far more than experts had predicted. Obedience fell when the setting changed.',
  },
  {
    ask: 'A team stops testing its plan because everyone wants harmony and doubters stay quiet. Janis called this:',
    replies: ['Social facilitation', 'Pluralistic ignorance', 'Contact hypothesis', 'Groupthink'],
    right: 3,
    why: 'A cohesive group that puts agreement ahead of critical thinking is in groupthink. A devil\'s advocate can help.',
  },
  {
    ask: 'Someone collapses in a crowded plaza. Which is most likely to get help fast?',
    replies: ['Shouting "Somebody help!"', 'Waiting to see what others do', 'Pointing at a person and telling her to call 911', 'Asking if anyone is a doctor'],
    right: 2,
    why: 'A specific person with a specific task removes diffusion of responsibility, so no one waits for someone else.',
  },
];
