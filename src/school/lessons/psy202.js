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
  {
    id: 'psy202-5',
    title: 'Explaining behavior: a method',
    minutes: 13,
    goals: [
      'Use Kelley’s three questions to judge whether a person or a situation explains an act',
      'Catch the common mistakes in explaining other people',
      'Ask a teammate about a problem without blame',
    ],
    steps: [
      {
        say: 'In unit one you met the fundamental attribution error. Today you build the habit that beats it: a method, not just a warning.',
        board: {
          title: 'PSY 202 · Lesson 5: Explaining behavior',
          lines: ['Kelley’s three questions', 'A worked case', 'Your turn, then another', 'Checking your own work'],
        },
      },
      { say: 'Harold Kelley proposed that we judge a cause by looking at patterns. You can do that on purpose, with three questions about any act.' },
      {
        say: 'Here they are. Write them down, because they work on a late coworker, a rude clerk or a friend who skipped your party.',
        board: {
          title: 'Kelley’s three questions',
          lines: [
            'Consensus: do other people act this way here?',
            'Distinctiveness: does this person act this way elsewhere?',
            'Consistency: does it happen every time, here?',
            'Gather the answers before you decide',
          ],
        },
      },
      { say: 'A worked case. Priya’s teammate Jo missed Monday’s standup meeting. Priya’s first thought: Jo does not care about this team.' },
      { say: 'Now she gathers facts. Three other teammates also missed it. Jo has not missed any other meeting. And Jo has missed the last four Mondays.' },
      {
        say: 'Read the pattern. Others miss too, Jo is fine elsewhere, and it repeats on Mondays. That points at the meeting, not at Jo.',
        board: {
          title: 'Reading the pattern',
          lines: [
            'All three high: the circumstance',
            'Low, low, high: the person',
            'Low consistency: a one-off, like a bad day',
            'Real facts are messy: use it to pick your next question',
          ],
        },
      },
      { say: 'Notice Priya did not clear Jo or blame Jo. She said the evidence points elsewhere. Hold a conclusion loosely until the facts arrive.' },
      { say: 'So Priya does not decide Jo is careless. She asks whether Monday’s time clashes with something. That is the whole skill: facts first, then a cause.' },
      {
        check: {
          ask: 'Only Sam is late to the team meeting. Sam is also late to lunch, to class and to the bus, almost every day. What does the pattern suggest?',
          replies: ['The person: Sam is often late everywhere', 'The meeting: its time is bad', 'A one-off bad day', 'Nothing can be said'],
          right: 0,
          why: 'Few others are late (low consensus), Sam is late in many settings (low distinctiveness) and it repeats (high consistency). That points at Sam.',
        },
      },
      {
        say: 'Three mistakes to watch for. One: stopping at the first explanation. Two: asking only what confirms it. Three: treating "situation" as an excuse.',
        board: {
          title: 'Common mistakes',
          lines: [
            'Stopping at the first explanation that comes to mind',
            'Asking only what proves your first guess',
            'Hearing "situation" as "no responsibility"',
            'Fix: list two causes and one fact that tells them apart',
          ],
        },
      },
      { say: 'On the third mistake: a situational cause still leaves the person responsible for what they do next. It just tells you what to fix.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Three case cards',
          at: 2,
          intro: 'Come to the testing table. Dana has laid out three short cases on cards. For each, we will ask Kelley’s questions and read the pattern.',
          steps: [
            {
              do: 'Card one: a cashier is curt with everyone, all week',
              ask: 'What does that pattern point to?',
              replies: ['Something about her, or about her job, not about you', 'Something you did', 'Nothing at all'],
              right: 0,
              why: 'Low distinctiveness and high consistency: she acts this way with everyone. It is not about you, though why she does is still unknown.',
            },
            {
              do: 'Card two: a usually chatty friend is quiet tonight',
              ask: 'Which is the best next step?',
              replies: ['Conclude your friend is cold', 'Ask if everything is OK, since this is unusual for them', 'Ignore it'],
              right: 1,
              why: 'It is unusual for this friend (low consistency). A one-off usually has a reason, and asking is better than guessing.',
            },
            {
              do: 'Card three: 3 of 5 drivers cut in at one merge',
              ask: 'What does that suggest?',
              replies: ['Those drivers are all rude', 'The merge is confusing', 'You are a bad driver'],
              right: 1,
              why: 'Many people act the same way at one place: high consensus. The circumstance is the likelier cause.',
            },
          ],
          record: 'In your own words: describe a time you judged someone, and which of Kelley’s three facts you did not have.',
          after: 'Three questions, then a conclusion. That order is what keeps you fair.',
        },
      },
      {
        solve: {
          title: 'Consensus as a percent',
          prompt: 'At the Monday standup, 9 of the 12 team members missed it. What percent of the team missed it?',
          answer: 75,
          unit: 'percent',
          hints: ['Divide 9 by 12.', '9 ÷ 12 = 0.75.'],
          solution: '9 ÷ 12 = 0.75, which is 75%. When three quarters of a team misses one meeting, the meeting is a better suspect than any single person.',
          after: 'Seventy-five percent. High consensus points at the situation.',
        },
      },
      { say: 'Now check your own work. After any judgment, write the person explanation, the situation explanation and one fact that would tell them apart.' },
      {
        check: {
          ask: 'You think a classmate ignored your text because she dislikes you. Which fact would best test that against a situational cause?',
          replies: ['She is quiet in class', 'Whether she answers other friends’ texts, and whether her phone was off', 'Her favorite food', 'What you texted last month'],
          right: 1,
          why: 'It splits the two stories. If she ignores everyone, or her phone was off, it is not about you. If only you, the person story gains weight.',
        },
      },
      { say: 'Why bother with kindness? Blame teaches people to hide problems. A real question brings the problem out, where you can fix it.' },
      { say: 'Last step: say it kindly. Try an invitation, not a charge. "I noticed X. What is going on?" is far better than "You always do X."' },
      {
        code: {
          title: 'Ask, do not accuse',
          kind: 'write',
          prompt: 'A teammate missed the last two deadlines. Write 3 to 4 sentences to them that say what you noticed, ask a real question and offer help. No blame words.',
          starter: 'You never finish anything on time. Do you even care about this team?',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Says what you noticed', uses: 'I noticed|I saw|I see that', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Offers help', uses: 'help|support|work together|pitch in|take .* off', flags: 'i' },
            { name: 'No blame words', lacks: '\\b(never|always|lazy|careless|don’t care|do not care)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a fact you saw: "I noticed the draft was not in the folder on Tuesday or Thursday."',
            'Ask what is going on, then offer one concrete kind of help.',
          ],
          solution: 'I noticed the draft was not in our folder on Tuesday or Thursday. Is something getting in the way of this part? I am happy to help, or we could split it differently. Let me know what would make it easier.',
          review: 'The professor looks for one observed fact, a real open question, an offer of help, and no accusation or sweeping word.',
          after: 'That message gives them room to explain. It also keeps the working relationship intact.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three questions of Kelley’s method and one situation this week where you could use them.',
          example: 'Consensus, distinctiveness, consistency. I could use them when my roommate leaves dishes out.',
        },
      },
    ],
    recap: [
      'Kelley’s method: ask about consensus, distinctiveness and consistency before you name a cause.',
      'Common mistakes are stopping early, asking only what confirms you, and treating a situation as an excuse.',
      'Check your own judgment with two explanations and one fact to tell them apart, then ask kindly, without blame.',
    ],
    words: [
      { term: 'consensus', means: 'whether other people act the same way in the same situation' },
      { term: 'distinctiveness', means: 'whether a person acts this way only in this situation' },
      { term: 'consistency', means: 'whether it happens every time in this situation' },
      { term: 'covariation', means: 'Kelley’s idea of judging a cause by what goes with what' },
      { term: 'open question', means: 'a question that invites a real answer, not a yes or no' },
    ],
    homework: {
      deed: 'Run Kelley’s three questions on two real moments',
      how: '1) Pick two moments this week where someone’s behavior bothered or puzzled you. 2) For each, write the person explanation and the situation explanation. 3) Write what you know, or could find out, for consensus, distinctiveness and consistency. 4) Write one fact that would tell the two explanations apart. 5) Keep the page. If it fits, ask the person one open question, kindly.',
    },
  },
  {
    id: 'psy202-6',
    title: 'Auditing a persuasive message',
    minutes: 13,
    goals: [
      'Take a message apart with a four-question audit',
      'Tell fair influence from manipulation',
      'Read a claim’s numbers before you trust them',
    ],
    steps: [
      {
        say: 'In unit one you learned the names of the techniques. Now you use them like an analyst: take a message apart and decide whether it plays fair.',
        board: {
          title: 'PSY 202 · Lesson 6: The persuasion audit',
          lines: ['Four questions to ask', 'A worked audit', 'Fair or manipulative?', 'Checking the numbers'],
        },
      },
      {
        say: 'The audit has four questions. They take about a minute, and they work on an ad, an email, a pitch from a friend or a campaign speech.',
        board: {
          title: 'The four-question audit',
          lines: [
            '1. What does it want me to do?',
            '2. Which cue does it use? (a principle, or a shortcut)',
            '3. Is the claim true, and can I check it?',
            '4. What would I choose if nobody hurried me?',
          ],
        },
      },
      { say: 'A worked case. An email says: "Join 40,000 members! Sale ends tonight. Free e-book when you sign up." Question one: it wants you to sign up now.' },
      { say: 'Question two. The free e-book is reciprocity. "40,000 members" is social proof. "Ends tonight" is scarcity of time.' },
      { say: 'Question three. Is "40,000" checkable? Does the sale really end tonight? If it returns next week, the deadline was a lever, not a fact.' },
      {
        say: 'Question four is the one people skip. Ask what you would do with no deadline. If it is "wait and compare", the deadline is persuading you.',
        board: {
          title: 'The audit, filled in',
          lines: [
            'Wants: a sign-up tonight',
            'Cues: free gift, 40,000 members, deadline',
            'Checkable? members: no; deadline: look at last week',
            'Unhurried choice: compare, then decide',
          ],
        },
      },
      {
        check: {
          ask: 'A shop’s countdown timer jumps back to 24 hours every time you reload the page. Which is it?',
          replies: ['Honest scarcity', 'Fake scarcity, which is deceptive', 'Social proof', 'Reciprocity'],
          right: 1,
          why: 'A timer that resets is not a real limit. It uses scarcity as a lever, and it is the kind of tactic regulators treat as deceptive.',
        },
      },
      {
        say: 'Fair influence versus manipulation. Fair means true claims, facts shown and you stay free to say no. It can still be warm and well made.',
        board: {
          title: 'Fair or manipulative?',
          lines: [
            'Fair: true claims, real limits, clear costs',
            'Fair: you can easily say no and walk away',
            'Manipulative: false or hidden facts',
            'Manipulative: pressure meant to stop you thinking',
          ],
        },
      },
      { say: 'The audit works the other way too. When you are the one persuading, run the same four questions on your own message first.' },
      { say: 'A quick test: could the persuader say out loud what they are doing? "Stock is low because it is" passes. "I made this timer fake" does not.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Four messages, audited',
          at: 0,
          intro: 'Come to the demonstration table. I have four messages here. For each, we will name the cue and decide whether it plays fair.',
          steps: [
            {
              do: 'First: "Only 2 left!" and the stock count is real',
              ask: 'How fair is it?',
              replies: ['Fair: scarcity that is true', 'Manipulative: scarcity is always a trick', 'Unclear: it is reciprocity'],
              right: 0,
              why: 'A real, checkable limit is useful information. The tactic only turns bad when the limit is made up.',
            },
            {
              do: 'Second: "Doctors trust us" beside an actor in a coat',
              ask: 'What should you check?',
              replies: ['The size of the font', 'Whether a real, named expert said it, and what for', 'The color of the coat'],
              right: 1,
              why: 'Authority cues can be borrowed. A name and credential you can verify is what counts.',
            },
            {
              do: 'Third: a charity mails a free gift and a donation form',
              ask: 'Which principle is it, and is it fair?',
              replies: ['Reciprocity, fair if the gift is truly free and the ask is plain', 'Scarcity, always unfair', 'Authority, always fair'],
              right: 0,
              why: 'It leans on feeling you owe a return. It is fair when there are no strings and you can say no without cost.',
            },
            {
              do: 'Fourth: "Everyone is switching," with no numbers',
              ask: 'What is the audit’s next move?',
              replies: ['Join, since everyone is', 'Ask for a number and a source for "everyone"', 'Assume it is false'],
              right: 1,
              why: 'Social proof is only as good as its numbers. Asking for them is question three of the audit.',
            },
          ],
          record: 'In your own words: describe one message you saw today and how the four questions would handle it.',
          after: 'The same cue can be fair or unfair. The audit asks what is true behind it.',
        },
      },
      { say: 'Notice what the lab showed. The cue was never the problem. Whether the thing behind the cue was true is what decided fair or not.' },
      { say: 'Numbers hide tricks too. "80% of users improved" sounds strong. Always ask: 80% of how many? Five people is a very small group.' },
      {
        solve: {
          title: 'How many improved?',
          prompt: 'An ad says "80% of users improved". The fine print says 5 users were surveyed. How many users improved?',
          answer: 4,
          unit: 'users',
          hints: ['Find 80% of 5.', '0.80 × 5 = 4.'],
          solution: '80% of 5 is 0.80 × 5 = 4 users. One more or fewer user would shift the percent by 20 points, so five people tell you very little.',
          after: 'Four people. A percent without a count can hide a very small group.',
        },
      },
      { say: 'Also ask who ran a survey and who paid for it. A claim that only the seller makes deserves a second source before you rely on it.' },
      { say: 'One more mistake: thinking ads work on others, not you. The third-person effect: people believe media sways others more than themselves.' },
      {
        check: {
          ask: 'You feel sure ads never affect you. What is the best response, given the third-person effect?',
          replies: ['Believe it, since you know yourself best', 'Run the audit anyway on messages you act on', 'Avoid all ads forever', 'Only audit ads you dislike'],
          right: 1,
          why: 'Feeling immune is common and does not make you immune. A short routine works whatever you believe about yourself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is question four of the audit, "what would I choose if nobody hurried me?", so useful?',
          look: ['deadline', 'pressure', 'hurry', 'cue', 'compare', 'time', 'decide'],
          model: 'It removes the pressure. If I would choose differently with time, the hurry was doing the persuading rather than the offer itself.',
        },
      },
    ],
    recap: [
      'The four-question audit: what it wants, which cue it uses, whether the claim is true and checkable, and what you would choose unhurried.',
      'Fair influence uses true facts and leaves you free to say no. Manipulation hides facts or uses pressure to stop thinking.',
      'Ask for counts and sources behind percents and "everyone". Do not assume you are immune.',
    ],
    words: [
      { term: 'audit', means: 'a step-by-step check of a message before you act on it' },
      { term: 'manipulation', means: 'influence that works by hiding facts or blocking thought' },
      { term: 'fake scarcity', means: 'a made-up limit used to rush a decision' },
      { term: 'sample size', means: 'how many people a claim is based on' },
      { term: 'third-person effect', means: 'believing media sways others more than yourself' },
    ],
    homework: {
      deed: 'Audit three real messages with the four questions',
      how: '1) Find three real messages, such as an ad, a promotional email and a text or post asking you to act. 2) Make a table with four columns: what it wants, the cue it uses, whether the claim is checkable, and what you would choose unhurried. 3) Fill it for each message. 4) Mark each fair or manipulative, with one reason. 5) Keep the table.',
    },
  },
  {
    id: 'psy202-7',
    title: 'Speaking up when the group is wrong',
    minutes: 13,
    goals: [
      'Match the right response to each kind of pressure',
      'Use a three-part script to raise a concern',
      'Check how a concern landed and follow up',
    ],
    steps: [
      {
        say: 'Unit one showed that groups and authorities pull hard. Today you practice what lets a person stay honest without wrecking the relationship.',
        board: {
          title: 'PSY 202 · Lesson 7: Holding your ground',
          lines: ['Name the pressure', 'Pick a move', 'Say it in three parts', 'Check how it landed'],
        },
      },
      { say: 'First, name the kind of pressure. Is the group a source of information, so you wonder if they are right? Or is it a source of approval?' },
      {
        say: 'Different pressure, different move. Here is the table. The most common mistake is using the wrong move for the pressure.',
        board: {
          title: 'Match the move',
          lines: [
            'Informational: check the facts, ask for the evidence',
            'Normative: find one ally, or speak privately first',
            'Authority: ask for the reason, or the order in writing',
            'Unanimity: ask "who sees this differently?"',
          ],
        },
      },
      { say: 'A worked case. A manager says, "We all agreed on the call, so we ship Friday." You saw a crash in testing on older phones. Everyone is quiet.' },
      { say: 'Here the pressure is normative and a little authority. A good move is the three-part script: what you saw, what worries you, what you propose.' },
      {
        say: 'It sounds like this: "I saw a crash on older phones. I am worried customers will hit it. Could we hold until Monday, or ship with a known-issue note?"',
        board: {
          title: 'The three-part script',
          lines: [
            'I saw… (a fact, not a judgment)',
            'I am worried that… (the risk)',
            'Could we…? (an option, as a question)',
            'Short, calm, specific',
          ],
        },
      },
      {
        check: {
          ask: 'Which line best raises a concern about a risky plan in a meeting?',
          replies: ['"This is a terrible plan."', '"I saw a failure in testing and I worry about it. Could we check before we commit?"', '"Never mind, probably nothing."', '"Everyone knows it will fail."'],
          right: 1,
          why: 'It gives a fact, names the risk and offers a path as a question. The others attack, shrink the concern or speak for everyone.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'A tiny line study',
          at: 2,
          intro: 'Come to the testing table. Dana has tallied a mock line study. These are practice numbers, not Asch’s own. Let us read them.',
          steps: [
            {
              do: 'Tally one: 10 people, 12 trials, wrong group; 36 matched',
              ask: 'What share of the 120 answers matched the wrong group?',
              replies: ['3%', '30%', '36%'],
              right: 1,
              why: '36 ÷ 120 = 0.30, or 30%. The 36 is a count, not a percent: always divide by the total answers.',
            },
            {
              do: 'Tally two: with one ally; 12 answers matched the group',
              ask: 'How did conformity change?',
              replies: ['From 30% to 10%', 'From 30% to 12%', 'It did not change'],
              right: 0,
              why: '12 ÷ 120 = 10%. One ally cut it by two thirds. The effect fits Asch’s finding that unanimity is what makes dissent costly.',
            },
            {
              do: 'Check the design: who was in the study?',
              ask: 'What would you ask before trusting this tally?',
              replies: ['How many people, and were they a mix or all one class?', 'What color the cards were', 'Nothing'],
              right: 0,
              why: 'Who and how many decide how far a result goes. Ten people tell you about those ten.',
            },
          ],
          record: 'In your own words: which kind of pressure do you feel most, and which move would help?',
          after: 'Read the counts, then the claim. That habit works on any study you meet.',
        },
      },
      {
        solve: {
          title: 'The ally’s effect',
          prompt: 'In the practice tallies, wrong answers fell from 36 of 120 to 12 of 120. By how many percentage points did the wrong-answer rate drop?',
          answer: 20,
          unit: 'percentage points',
          hints: ['Find each rate: 36 ÷ 120 and 12 ÷ 120.', '30% − 10% = 20 points.'],
          solution: '36 ÷ 120 = 30%. 12 ÷ 120 = 10%. The drop is 30 − 10 = 20 percentage points.',
          after: 'Twenty points. One ally turned a lonely stand into a shared one.',
        },
      },
      {
        say: 'Better still, do some of this before the meeting. A concern raised alone is hard. One raised with a friend nearby is much easier.',
        board: {
          title: 'Before the meeting',
          lines: [
            'Tell one ally your concern first',
            'Write your three parts in advance',
            'Raise it early, before the vote',
            'Say it calmly and slowly',
          ],
        },
      },
      { say: 'Timing matters. Early, a change of course costs little. After a decision, the group has defended it, and the same concern is much harder to hear.' },
      { say: 'Tone matters too. Calm and slow beats loud. You are giving the group information that helps it, not starting a fight.' },
      { say: 'Practice it aloud once. Said alone to a mirror or a friend, the script comes out far more smoothly when you need it in the room.' },
      { say: 'Three mistakes with speaking up. Waiting until the meeting ends. Apologizing so much the concern vanishes. Attacking the person instead of the plan.' },
      { say: 'Authority adds a point. "I was told to" is not a safe reason when an instruction could hurt someone. Say so, and go to someone above or outside.' },
      {
        code: {
          title: 'Write your three-part script',
          kind: 'write',
          prompt: 'A groupmate wants to hand in a paper with sources nobody checked. Write 3 to 4 sentences using the script: what you saw, what worries you, a question proposing a fix.',
          starter: 'This is a dumb idea and everyone knows it.',
          tests: [
            { name: '3 to 4 sentences', sentences: [3, 4] },
            { name: 'Starts from something you saw', uses: 'I (saw|noticed|found|checked)', flags: 'i' },
            { name: 'Names a worry', uses: 'worr|concern|risk', flags: 'i' },
            { name: 'Offers an option as a question', uses: '(could|can|should|would) (we|you|I)[^.?!]*\\?', flags: 'i' },
            { name: 'No attacks', lacks: '\\b(dumb|stupid|idiot|terrible|ridiculous)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a fact: "I checked two of the sources and I could not find them."',
            'End with a question that offers a fix, such as "Could we check them before we submit?"',
          ],
          solution: 'I checked two of the sources and could not find either one online. I am worried we could lose points or be accused of making them up. Could we verify all of them tonight and replace any we cannot find?',
          review: 'The professor looks for a fact, a worry, a proposal asked as a question, and a calm tone with no attacks.',
          after: 'Specific, calm and useful. That is hard to ignore and easy to agree with.',
        },
      },
      {
        check: {
          ask: 'You said your concern and the group moved on. What is the best follow-up?',
          replies: ['Give up', 'Send a short written note with the same fact and your suggestion', 'Complain to others afterward', 'Repeat it louder'],
          right: 1,
          why: 'A written note puts the fact on the record and gives people time to think. It is calm, and it keeps the concern from vanishing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the opening line you would use the next time a group is about to make a mistake you can see.',
          example: 'I saw that we have not tested this on a phone. I am worried it will break. Could we try it first?',
        },
      },
    ],
    recap: [
      'Name the pressure, then match the move: evidence for information, an ally for approval, a reason for authority, a question for unanimity.',
      'The three-part script is what you saw, what worries you, and an option as a question.',
      'Never treat "I was told to" as enough when someone could be hurt. Follow up in writing and go above if needed.',
    ],
    words: [
      { term: 'dissent', means: 'respectfully saying you disagree' },
      { term: 'ally', means: 'one other person who backs your view' },
      { term: 'three-part script', means: 'what I saw, what worries me, what I propose' },
      { term: 'follow-up', means: 'a short written note that puts a concern on record' },
      { term: 'conformity rate', means: 'the share of answers that matched the group' },
    ],
    homework: {
      deed: 'Write and use a three-part script for a real concern',
      how: '1) Think of a real concern you have been keeping quiet, in class, a group chat, a club or a job. 2) Write the three parts: what you saw, what worries you, what you propose as a question. 3) Say it aloud once. 4) Send or say it to the right person, kindly. 5) Write two lines on how it went and keep the script.',
    },
  },
  {
    id: 'psy202-8',
    title: 'Helping well and judging fairly',
    minutes: 13,
    goals: [
      'Find which of the five helping steps failed in a case',
      'Use a swap test to check your own fairness',
      'Pick conditions that reduce prejudice in your own life',
    ],
    steps: [
      {
        say: 'Unit one gave you the five steps to helping and the conditions that reduce prejudice. Today you apply both to real cases.',
        board: {
          title: 'PSY 202 · Lesson 8: Helping and fairness',
          lines: ['Diagnose a failed rescue', 'Count what you see', 'The swap test', 'Contact done right'],
        },
      },
      {
        say: 'First, diagnosis. When help fails, find which step broke. Each step has a fix you can practice ahead of time.',
        board: {
          title: 'Diagnose the failing step',
          lines: [
            'Did not notice: look up from the phone',
            'Not an emergency? Ask "Are you OK?"',
            'Not my job: take charge, name a person',
            'Do not know how: learn basic first aid',
          ],
        },
      },
      { say: 'A case. At a pool, many people see a child struggling. Each assumes the lifeguard has it. Nobody moves. Which step broke?' },
      { say: 'Step three, taking responsibility. Everyone assumed it belonged to someone else. The fix is to say aloud, "I will get the lifeguard," and then do it.' },
      {
        check: {
          ask: 'A man looks dizzy at a bus stop. You are not sure whether it is serious, so you walk past. Which step failed?',
          replies: ['Noticing the event', 'Deciding it is an emergency', 'Knowing how to help', 'Acting'],
          right: 1,
          why: 'You noticed but did not settle whether it was serious. Asking "Are you OK?" is a cheap way to find out.',
        },
      },
      { say: 'The cheap fix beats the hard one. Saying "Are you OK?" costs a few seconds and settles whether it is an emergency, so ask early.' },
      { say: 'One more fear: getting in trouble. Many U.S. states have Good Samaritan laws protecting people who help in good faith. Check your own state.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Counting help',
          at: 1,
          intro: 'Come over to the one-way glass. Tomas is watching a mock hallway scene where a stranger drops papers. Let us see how researchers count helping.',
          steps: [
            {
              do: 'Watch 8 passersby go by in the scene',
              see: 'Tomas ticks two who stop to help. A second observer ticks three.',
            },
            {
              do: 'Decide what to do about the mismatch',
              ask: 'What is the best next step?',
              replies: ['Average the two counts and move on', 'Agree on exactly what counts as "helping", then recount', 'Trust the first observer'],
              right: 1,
              why: 'The two used different definitions, maybe a pause versus a pickup. Defining the behavior clearly is how observers come to agree.',
            },
            {
              do: 'Work out the rate from the agreed count of 2 helpers',
              ask: 'What percent of the 8 passersby helped?',
              replies: ['2%', '25%', '40%'],
              right: 1,
              why: '2 ÷ 8 = 0.25, or 25%. Count first, then divide by the total people.',
            },
          ],
          record: 'In your own words: describe a behavior you could count in your own day, and how you would define it.',
          after: 'Clear definitions make fair counts. That works for observing helpers and for judging yourself.',
        },
      },
      {
        say: 'Now fairness. A swap test checks your own decisions: swap the person for someone from another group and ask if you would decide the same.',
        board: {
          title: 'The swap test',
          lines: [
            'Picture the same act by someone from another group',
            'Would I judge it the same way?',
            'Would I give the same chance, the same benefit of the doubt?',
            'If not, find the rule I should have used',
          ],
        },
      },
      { say: 'The counting skill from the lab is the same skill here: define the behavior, count honestly, then divide by the total.' },
      { say: 'Use it on small decisions, like who you call on, who you trust with a task, whose mistake you forgive. Bias lives mostly in small choices.' },
      { say: 'A caution about online bias tests. Their scores are debated and do not reliably predict one person’s behavior. Habits and rules work better.' },
      {
        solve: {
          title: 'Naming a person pays',
          prompt: 'In a practice study, 30 people got a general call for help and 9 helped. Another 30 were asked by name and 24 helped. How many percentage points higher was the second rate?',
          answer: 50,
          unit: 'percentage points',
          hints: ['9 of 30 is 30%. 24 of 30 is 80%.', '80 − 30 = 50 points.'],
          solution: '9 ÷ 30 = 30%. 24 ÷ 30 = 80%. 80 − 30 = 50 percentage points higher when a person was asked by name.',
          after: 'Fifty points. A named request beats a shout into the crowd.',
        },
      },
      {
        say: 'Reducing prejudice in your life uses the same conditions as in unit one. Seek shared goals with people unlike you, on equal footing.',
        board: {
          title: 'Contact done right',
          lines: [
            'Equal standing in the group',
            'A goal that needs everyone',
            'Cooperation, not competition',
            'Backing from rules or leaders',
          ],
        },
      },
      { say: 'In daily life that can be a team, a volunteer crew, a study group or a class project. Merely sitting near each other does very little.' },
      {
        check: {
          ask: 'Which setting best matches the conditions that reduce prejudice?',
          replies: ['A debate team of two rival schools arguing a motion', 'A joint volunteer crew from two neighborhoods building one garden together', 'A tour where one group watches another', 'A contest with a prize for one side'],
          right: 1,
          why: 'Equal status, a shared goal and cooperation are all there. A large review of hundreds of studies found that contact like this lowers prejudice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does naming a person and a task work better than shouting "somebody help"?',
          look: ['responsibility', 'diffusion', 'person', 'task', 'wait', 'someone else', 'clear'],
          model: 'A named person owns the job, so no one waits for someone else. A task tells them exactly what to do, which fixes both responsibility and not knowing how.',
        },
      },
    ],
    recap: [
      'When help fails, find the broken step: noticing, judging an emergency, taking responsibility, knowing how, or acting.',
      'Define the behavior clearly before you count it, and divide by the total to get a rate.',
      'Use the swap test on small choices, and seek shared goals with people unlike you, on equal footing.',
    ],
    words: [
      { term: 'Good Samaritan law', means: 'a law protecting people who help in good faith' },
      { term: 'swap test', means: 'imagining another group member in the same case' },
      { term: 'observer agreement', means: 'how closely two watchers’ counts match' },
      { term: 'operational definition', means: 'a clear rule for what counts as the behavior' },
      { term: 'shared goal', means: 'a goal that needs both groups to cooperate' },
    ],
    homework: {
      deed: 'Run the swap test on three real decisions',
      how: '1) Over two days, pick three small decisions about people, such as who you answered first, who you trusted with a task or whom you gave the benefit of the doubt. 2) For each, write the decision and the swap: the same act by someone from a different group. 3) Write whether you would decide the same. 4) If not, write the rule you will use next time. 5) Keep the page.',
    },
  },
  {
    id: 'psy202-9',
    title: 'Marketing that tells the truth',
    minutes: 13,
    goals: [
      'Write a campaign email that persuades without deceiving',
      'Name the U.S. rules that apply to promotional messages',
      'Compare two versions fairly and report the result',
    ],
    steps: [
      {
        say: 'Welcome to the working world. Marketing is persuasion as a job, so it is where this class meets real rules and real choices.',
        board: {
          title: 'PSY 202 · Lesson 9: Marketing that tells the truth',
          lines: ['The case: a "last chance" email', 'The honest version', 'The rules in the U.S.', 'Testing and reporting'],
        },
      },
      { say: 'Here is the case. Maya is a marketing coordinator at a small online plant shop. Her manager says, "Send a last-chance sale email. Make it urgent."' },
      { say: 'Maya knows the tools. She will use an email service, like Mailchimp, a spreadsheet for results, and the shop’s own sales records.' },
      { say: 'The pull to exaggerate is real. "Only 3 left!" works. But Maya can check the stock. If it is true, she says it. If it is not, she does not.' },
      {
        say: 'She uses the audit from unit two on her own draft. Every cue must have a true fact under it, and the reader must stay free to say no.',
        board: {
          title: 'An honest version, point by point',
          lines: [
            'Scarcity: real stock count, real end date',
            'Social proof: a real number you can back up',
            'Reciprocity: a gift with no strings',
            'A clear price, and a clear way to say no',
          ],
        },
      },
      { say: 'Now the rules. In the U.S., the Federal Trade Commission (FTC) says ads must be truthful, not misleading. Testimonials must come from real customers.' },
      { say: 'If someone is paid or given a free product to praise it, that must be disclosed clearly. "Ad" or "sponsored" near the post is the usual way.' },
      {
        say: 'Email has its own law, called CAN-SPAM. Keep it on a card by your keyboard. Your employer will expect you to know it.',
        board: {
          title: 'CAN-SPAM, in short',
          lines: [
            'Subject line must match what is inside',
            'A real sender name and a postal address',
            'A working unsubscribe link, honored promptly',
            'Honor opt-outs within 10 business days',
          ],
        },
      },
      {
        check: {
          ask: 'A subject line says "Your order has shipped!" but the email is an ad for a new product. What is wrong with it?',
          replies: ['Nothing, subject lines are creative', 'It misleads about what is inside, which CAN-SPAM forbids', 'It is too long', 'It uses social proof'],
          right: 1,
          why: 'A subject line must honestly reflect the message. Tricking someone into opening an ad is deceptive.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Review three subject lines',
          at: 0,
          intro: 'Come to the demonstration table. Maya has three subject lines for her email. Let us review them as a colleague would.',
          steps: [
            {
              do: 'Review: "Sale ends Sunday at midnight" (it does)',
              ask: 'Is this honest?',
              replies: ['Yes, if the sale truly ends then', 'No, urgency is always deceptive', 'Only if it is short'],
              right: 0,
              why: 'A real deadline is information. It becomes a trick only when the deadline is invented or keeps moving.',
            },
            {
              do: 'Review: "You won a free gift!" (everyone gets a coupon)',
              ask: 'What is the problem?',
              replies: ['It sounds like a prize, but it is only a coupon', 'It uses exclamation marks', 'It is too honest'],
              right: 0,
              why: 'It implies a win that did not happen. An honest line says "A thank-you coupon inside".',
            },
            {
              do: 'Review: "10,000 happy plant parents" (real: 1,200)',
              ask: 'What should Maya do?',
              replies: ['Keep it, since nobody checks', 'Use the real number or leave the claim out', 'Round up to 10,000 anyway'],
              right: 1,
              why: 'A number you cannot support is a false claim. A real 1,200 is still persuasive, and it is true.',
            },
          ],
          record: 'In your own words: describe a promotional message you received that felt dishonest, and why.',
          after: 'The honest line usually works nearly as well, and it never costs you trust.',
        },
      },
      { say: 'Then Maya tests. She sends version A to 500 people and version B, with a different subject line, to another 500, chosen at random.' },
      { say: 'Random matters. If B went to her best customers, B would win for the wrong reason. Similar groups make the comparison fair.' },
      {
        solve: {
          title: 'Reading a simple test',
          prompt: 'Version A got 40 clicks from 500 emails. Version B got 55 clicks from 500 emails. By how many percentage points is B’s click rate higher?',
          answer: 3,
          unit: 'percentage points',
          hints: ['A is 40 ÷ 500 = 8%. B is 55 ÷ 500 = 11%.', '11 − 8 = 3 points.'],
          solution: '40 ÷ 500 = 8%. 55 ÷ 500 = 11%. B’s rate is 11 − 8 = 3 percentage points higher.',
          after: 'Three points. Small samples can swing, so Maya reports it as a lead, not a proof.',
        },
      },
      {
        say: 'Report honestly, with the numbers and their limits. Here is what a good report line sounds like to a manager.',
        board: {
          title: 'A good report line',
          lines: [
            '"B did better in this test: 11% to 8%."',
            '"We sent 500 emails for each version."',
            '"I would repeat it before calling it settled."',
          ],
        },
      },
      {
        check: {
          ask: 'Maya’s test gives A 8% and B 11% on 500 emails each. What should she write in her note to her manager?',
          replies: ['B always wins', 'B led in this test; I would repeat it before treating it as settled', 'A is broken', 'Tests cannot be trusted at all'],
          right: 1,
          why: 'It reports the numbers and the uncertainty, and it proposes a next step. That is how analysts keep credibility.',
        },
      },
      {
        say: 'The result is told to someone: her manager. A good note is short, gives the choice, the reason and the numbers, and keeps the trust of the customers.',
      },
      {
        code: {
          title: 'The note to your manager',
          kind: 'write',
          prompt: 'You are Maya. Write 4 to 6 sentences to your manager: you will send an honest urgent email, say what rule you are following, and offer to test two subject lines.',
          starter: 'I will write something that sounds really urgent, even if it is not.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Says the claims will be true', uses: 'true|truth|accurate|honest', flags: 'i' },
            { name: 'Names a rule: FTC or CAN-SPAM', uses: 'FTC|CAN-SPAM|unsubscribe', flags: 'i' },
            { name: 'Offers a test of two versions', uses: 'test|two versions|A/B', flags: 'i' },
            { name: 'Does not promise fake urgency', lacks: 'even if it is not|fake|made up|trick', flags: 'i' },
          ],
          hints: [
            'Start with the plan: an urgent email that uses only true facts, like the real end date.',
            'Name one rule, such as CAN-SPAM’s unsubscribe link, then offer a test of two subject lines.',
          ],
          solution: 'I will send the last-chance email today, and every claim in it will be true, including the real end date. I will follow the FTC’s truth-in-advertising rule and CAN-SPAM, so there will be a working unsubscribe link. I would like to test two subject lines on 500 people each. I will send you the results on Monday.',
          review: 'The professor looks for a clear plan, a named rule, an offer to test, and a respectful tone toward the manager with no promise of deception.',
          after: 'Clear, honest and useful to your manager. That is how marketing earns trust.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write one marketing line you could use for something you care about, using only facts you could prove.',
          example: 'Our club meets every Tuesday at 6 and 40 people came last month.',
        },
      },
    ],
    recap: [
      'An honest campaign keeps the cues, like scarcity and social proof, but only with true facts underneath.',
      'In the U.S., the FTC requires truthful ads and disclosed paid endorsements, and CAN-SPAM requires honest subject lines and a working unsubscribe link.',
      'Compare versions fairly, report the numbers with their limits, and tell your manager what you would do next.',
    ],
    words: [
      { term: 'FTC', means: 'the U.S. Federal Trade Commission, which polices ads' },
      { term: 'CAN-SPAM', means: 'the U.S. law on honest commercial email' },
      { term: 'disclosure', means: 'saying plainly when you are paid to promote something' },
      { term: 'A/B test', means: 'comparing two versions on similar groups' },
      { term: 'click rate', means: 'the share of people who clicked' },
    ],
    homework: {
      deed: 'Write an honest invitation and test two subject lines',
      how: '1) Pick something real you could promote, such as a club meeting, a bake sale or a study group. 2) Write a short invitation with only facts you can prove, and a clear way to say no. 3) Write two different subject lines. 4) Ask ten real people which they would open, and why. 5) Write the counts and a two-sentence note on what you would do next. Keep the page.',
      link: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
    },
  },
  {
    id: 'psy202-10',
    title: 'Running a meeting that tells the truth',
    minutes: 13,
    goals: [
      'Plan a meeting that draws out honest views',
      'Use roles, silent writing and a pre-mortem',
      'Record decisions in a short log and summary',
    ],
    steps: [
      {
        say: 'Meetings are where groupthink lives. A good lead uses what you learned about conformity to get the truth into the room.',
        board: {
          title: 'PSY 202 · Lesson 10: Meetings that tell the truth',
          lines: ['The case: launch next week?', 'Write first, talk second', 'Roles and a pre-mortem', 'Recording the decision'],
        },
      },
      { say: 'The case. Dev leads a small app team. Launch a new feature next week? Last time, everyone nodded at the boss’s plan and doubts came out later.' },
      { say: 'Dev knows why. The boss spoke first, and people copied the boss. In unit one that was normative influence and the illusion of unanimity.' },
      { say: 'The fix starts before the meeting, with an agenda. A real agenda has the question, who decides, how long, and what each person should bring.' },
      {
        say: 'Then, silent writing. Before anyone talks, everyone writes their view for three minutes in a shared document. Some call it brainwriting.',
        board: {
          title: 'Write first, talk second',
          lines: [
            'Ask the question; give 3 quiet minutes',
            'Everyone types in a shared doc',
            'Read all views before discussing',
            'The boss writes last, or speaks last',
          ],
        },
      },
      { say: 'Send the agenda a day ahead. People then arrive having thought, and quiet people are not surprised by the question in front of the room.' },
      { say: 'Why it works: no one has heard the boss yet, so early views are independent. It also spares quiet people the cost of speaking up first.' },
      {
        say: 'Then, roles. Give each person a job so nobody loafs and nobody is alone as the critic. These three are enough for most meetings.',
        board: {
          title: 'Three meeting roles',
          lines: [
            'Facilitator: keeps time, invites quiet voices',
            'Note-taker: writes decisions and owners',
            'Challenger: asked to find the weak spot',
            'Rotate the roles each meeting',
          ],
        },
      },
      {
        check: {
          ask: 'In a meeting the boss speaks first and everyone then agrees. Which change would best bring out independent views?',
          replies: ['Let the boss speak even earlier', 'Have everyone write their view silently first, boss last', 'End the meeting sooner', 'Ask only the most senior person'],
          right: 1,
          why: 'Writing before hearing anyone keeps views independent, and putting the boss last stops everyone from copying.',
        },
      },
      { say: 'One more tool, the pre-mortem, from the researcher Gary Klein. Imagine the launch failed badly. Everyone writes why. It makes doubts safe to share.' },
      { say: 'Run it in five minutes. Everyone writes why it failed, each reason is read out once, and the group picks the top two to fix before launch.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Watching airtime',
          at: 1,
          intro: 'Come over to the one-way glass. Tomas is watching a mock meeting and counting who speaks. Let us see what the numbers say.',
          steps: [
            {
              do: 'Watch the meeting: six people, 30 minutes',
              see: 'Tomas’s tally: the lead spoke 12 minutes. Two others spoke 6 each. Three spoke 2 minutes each, all in the last five.',
            },
            {
              do: 'Work out the lead’s share of the time',
              ask: 'What share of the 30 minutes did the lead speak?',
              replies: ['20%', '40%', '60%'],
              right: 1,
              why: '12 ÷ 30 = 0.40, or 40%. One person out of six took two fifths of the time.',
            },
            {
              do: 'Choose a fix',
              ask: 'What would best help the three quiet people?',
              replies: ['Ask them to speak faster', 'Silent writing first, then go round the room', 'Make the meeting shorter'],
              right: 1,
              why: 'Writing first gives everyone a turn that does not depend on jumping in. Going round the room then makes sure each is heard.',
            },
          ],
          record: 'In your own words: describe a meeting you were in where one voice dominated, and what you would change.',
          after: 'Airtime is easy to count and easy to fix. Count it once and you will see it everywhere.',
        },
      },
      {
        solve: {
          title: 'The airtime share',
          prompt: 'In a 30-minute meeting, the manager talked for 12 minutes. What percent of the meeting was the manager talking?',
          answer: 40,
          unit: 'percent',
          hints: ['Divide 12 by 30.', '12 ÷ 30 = 0.4.'],
          solution: '12 ÷ 30 = 0.40, which is 40%. With six people, an even share would be about 17% each.',
          after: 'Forty percent. A tally like this makes the problem concrete for a manager.',
        },
      },
      { say: 'Next, write down decisions. A decision log is a simple table: what was decided, who owns it, the reason, and a date to look again.' },
      {
        say: 'A meeting summary email goes to everyone within a day. It is short: the decision, the owner, the main concern raised, and the next date.',
        board: {
          title: 'A decision log row',
          lines: [
            'Decision: launch on Friday with a safety check',
            'Owner: Dev, with Ana testing',
            'Reason and main concern: crash on older phones',
            'Review: Monday 10 AM',
          ],
        },
      },
      {
        check: {
          ask: 'Which entry makes the best decision log line?',
          replies: ['"We talked about the launch."', '"Launch Friday after a crash test. Owner: Ana. Concern: older phones. Review: Monday."', '"Everyone agreed."', '"Dev will see what happens."'],
          right: 1,
          why: 'It says what was decided, who owns it, what concern was heard and when to look again, so no one has to remember.',
        },
      },
      {
        code: {
          title: 'The summary email',
          kind: 'write',
          prompt: 'Write a 4 to 6 sentence summary to your team: the decision, who owns it, the main concern raised and how you will handle it, and when you will review.',
          starter: 'We had a good meeting and everyone agreed.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'States a decision', uses: 'decid|agreed to|will launch|we will', flags: 'i' },
            { name: 'Names an owner', uses: 'owner|owns|responsible|will lead|will own|\\bwill (test|handle|send|update)', flags: 'i' },
            { name: 'Records a concern', uses: 'concern|worr|risk', flags: 'i' },
            { name: 'Gives a review date or day', uses: 'review|Monday|Tuesday|Wednesday|Thursday|Friday|next week', flags: 'i' },
          ],
          hints: [
            'Begin with the decision in one sentence, then name who owns the next step.',
            'Include the concern someone raised, and the day you will look again.',
          ],
          solution: 'We decided to launch on Friday, after a crash test on older phones. Ana owns the test and will report Thursday afternoon. The main concern raised was that older phones might crash, so we will hold the launch if the test fails. I will review the results with the team on Monday at 10.',
          review: 'The professor looks for a clear decision, a named owner, the concern recorded, and a review time, in a short note anyone could follow.',
          after: 'Short, clear and complete. Someone who missed the meeting could act on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does writing silently before talking lead to more honest meetings?',
          look: ['independent', 'copy', 'boss', 'conform', 'quiet', 'voice', 'first'],
          model: 'Nobody has heard anyone yet, so views are independent. People do not copy the boss or fear being first, and quiet members get a voice.',
        },
      },
    ],
    recap: [
      'Use an agenda, silent writing before talk, and the boss last to keep views independent.',
      'Give roles, such as facilitator, note-taker and challenger, and try a pre-mortem to make doubts safe.',
      'Record the decision, owner, concern and review date in a log, and send a short summary within a day.',
    ],
    words: [
      { term: 'agenda', means: 'a plan of what a meeting must decide and how long it has' },
      { term: 'brainwriting', means: 'writing ideas silently before discussing them' },
      { term: 'pre-mortem', means: 'imagining the project failed and writing why' },
      { term: 'airtime', means: 'how much time each person speaks' },
      { term: 'decision log', means: 'a table of decisions, owners and review dates' },
    ],
    homework: {
      deed: 'Run a 20-minute meeting with silent writing and a log',
      how: '1) Pick a real group, such as a study group, club, roommates or family, and one real decision they need. 2) Write a short agenda. 3) Start with three minutes of silent writing, then talk. 4) Give two people a role: note-taker and challenger. 5) Write a decision log row and send a three-line summary. Keep the agenda, log and message.',
    },
  },
  {
    id: 'psy202-11',
    title: 'Speaking up at work: safety and SBAR',
    minutes: 13,
    goals: [
      'Raise a safety concern in a way people act on',
      'Use CUS words and the SBAR format',
      'Know when to go up the chain and write it down',
    ],
    steps: [
      {
        say: 'Obedience and silence cost the most where safety is at stake. Aviation, hospitals and kitchens all train people to speak up on purpose.',
        board: {
          title: 'PSY 202 · Lesson 11: Speaking up at work',
          lines: ['The case: a warm cooler', 'Words that get attention', 'SBAR: a message format', 'Writing it down'],
        },
      },
      { say: 'The case. Luis is a new line cook. He sees the walk-in cooler thermometer reads 48 degrees. His chef is busy and says, "We are slammed, leave it."' },
      { say: 'In the U.S., the FDA’s Food Code says cold food should be held at 41°F or below. At 48, food may be unsafe to serve. Luis is junior. What now?' },
      { say: 'He faces the pressures from unit one: authority, a busy room and the sense that nobody else cares. Silence feels easy. It could make someone ill.' },
      {
        say: 'Researcher Amy Edmondson found teams do better when people feel they can speak up without being punished. She called it psychological safety.',
        board: {
          title: 'Psychological safety',
          lines: [
            'The belief that speaking up will not get you punished',
            'Leaders build it: thank people who raise problems',
            'You can help build it: raise things calmly, early',
            'It is what lets a junior person flag a senior one',
          ],
        },
      },
      { say: 'Next, words. Healthcare teams use three: "I am Concerned. I am Uncomfortable. This is a Safety issue." Each is stronger, and all know what it means.' },
      { say: 'Aviation went further after accidents where crew hesitated to challenge a captain. It trains crews to state a concern, then state it again.' },
      {
        say: 'That leads to a plain rule you can use: say it once clearly, say it again if nothing changes, then take it up the chain.',
        board: {
          title: 'Escalating a concern',
          lines: [
            '1. State it: "The cooler reads 48. That is unsafe."',
            '2. State it again, with a request: "Can we check it?"',
            '3. No change? Go to the next person up',
            '4. Write down what you saw, when, and who you told',
          ],
        },
      },
      {
        check: {
          ask: 'Luis tells his chef the cooler is too warm. The chef says "leave it." What is the best next step?',
          replies: ['Drop it, since the chef decides', 'Repeat the concern with a request, then go to the manager if nothing changes', 'Post about it online', 'Quietly throw out food each time'],
          right: 1,
          why: 'Repeat it clearly, and escalate through the chain of command if it is ignored. Writing down what happened protects people.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Practice the words',
          at: 2,
          intro: 'Come to the testing table. Dana will play the chef, and you will play Luis. Let us practice the words step by step.',
          steps: [
            {
              do: 'Open with a clear statement',
              ask: 'Which opening line is best?',
              replies: ['"Chef, I am concerned: the cooler reads 48, and food should be 41 or colder."', '"Sorry to bother you, maybe it is nothing."', '"Somebody should fix this."'],
              right: 0,
              why: 'It names the fact, the number and the standard in one line, and it uses the word "concerned" that your team understands.',
            },
            {
              do: 'Dana says: "Not now, we are slammed."',
              ask: 'What is the strongest calm reply?',
              replies: ['"OK, never mind."', '"I am uncomfortable serving from it. Can someone check it in the next ten minutes?"', '"You never listen."'],
              right: 1,
              why: 'It raises the level, makes a clear request and gives a time. It does not blame anyone.',
            },
            {
              do: 'Dana still waves you off',
              ask: 'What should Luis do next?',
              replies: ['Say nothing more', 'Tell the manager on duty and write down what he saw', 'Wait to see what happens'],
              right: 1,
              why: 'This is a safety issue and the first two steps did not work. Going up the chain and keeping a note is the standard step.',
            },
          ],
          record: 'In your own words: write one safety issue, even a small one, you have noticed and kept quiet about.',
          after: 'Clear fact, clear request, then up the chain. That order works in a kitchen or a cockpit.',
        },
      },
      {
        solve: {
          title: 'How far over the limit?',
          prompt: 'Cold food should be held at 41°F or below. The cooler reads 48°F. By how many degrees is it over the limit?',
          answer: 7,
          unit: 'degrees F',
          hints: ['Subtract the limit from the reading.', '48 − 41 = 7.'],
          solution: '48 − 41 = 7 degrees over the limit. Giving the number, not just "too warm", makes the concern clear and hard to wave off.',
          after: 'Seven degrees over. Numbers make a concern concrete.',
        },
      },
      {
        say: 'Now a format for messages. SBAR stands for Situation, Background, Assessment, Recommendation. Healthcare uses it, and so do many other fields.',
        board: {
          title: 'SBAR',
          lines: [
            'Situation: what is happening now',
            'Background: the facts that matter',
            'Assessment: what you think the problem is',
            'Recommendation: what you ask for',
          ],
        },
      },
      { say: 'It keeps a message short and complete, so a busy person can act in a minute. It is also hard to dismiss, because it ends with a clear ask.' },
      {
        check: {
          ask: 'In an SBAR message, which part says what you want the person to do?',
          replies: ['Situation', 'Background', 'Assessment', 'Recommendation'],
          right: 3,
          why: 'Recommendation is the ask: what you want done and by when. The others give the facts that support it.',
        },
      },
      {
        code: {
          title: 'Write an SBAR message',
          kind: 'write',
          prompt: 'You are Luis. Write a short SBAR message to the manager about the 48°F cooler. Start each of the four parts with its label, such as "Situation:". Use 4 to 8 sentences in all.',
          starter: 'The cooler is messed up and nobody listens to me.',
          tests: [
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Uses all four labels', count: '\\b(Situation|Background|Assessment|Recommendation):', min: 4 },
            { name: 'Gives the reading 48', uses: '\\b48\\b' },
            { name: 'Asks for a specific action', uses: 'please|can you|check|move|discard|call|stop serving', flags: 'i' },
            { name: 'No blame', lacks: 'nobody listens|you never|your fault|messed up', flags: 'i' },
          ],
          hints: [
            'Situation: the cooler reads 48°F. Background: the limit is 41°F or below and I told the chef.',
            'Assessment: some food may be unsafe. Recommendation: please check it now and hold the food until it is checked.',
          ],
          solution: 'Situation: the walk-in cooler reads 48°F. Background: cold food should be 41°F or below, and I told the chef at 3 PM. Assessment: I am worried that some of the food in it is unsafe to serve. Recommendation: please have someone check the cooler now and hold that food until it is checked.',
          review: 'The professor looks for all four labeled parts, a concrete number, a clear request, and a calm tone with no blame.',
          after: 'Short, factual and ending with a clear ask. That is a message people act on.',
        },
      },
      { say: 'If someone is in danger right now, call for help first and write later. Never save a report for after an emergency.' },
      { say: 'For workplace safety in the U.S., OSHA is the official agency. Its site has a section for workers, and it is a good place to learn your rights.' },
      { say: 'Keep your voice calm and your words plain. Anger makes people defend themselves, while a calm fact is much harder to argue with.' },
      {
        note: {
          prompt: 'In your own words: write the first line you would say, using "concerned", about a real issue you have seen at school, work or home.',
          example: 'I am concerned: the stairs outside are icy and nobody has salted them.',
        },
      },
    ],
    recap: [
      'Psychological safety lets people speak up. Use "Concerned, Uncomfortable, Safety issue" to raise the level clearly.',
      'Escalate in order: say it clearly, say it again with a request, go up the chain, then write down what happened.',
      'SBAR is Situation, Background, Assessment, Recommendation. It ends with a clear ask and gives numbers, not just worry.',
    ],
    words: [
      { term: 'psychological safety', means: 'feeling able to speak up without being punished' },
      { term: 'CUS words', means: 'Concerned, Uncomfortable, Safety issue: three rising levels' },
      { term: 'SBAR', means: 'Situation, Background, Assessment, Recommendation' },
      { term: 'chain of command', means: 'the line of people you take a problem to in order' },
      { term: 'OSHA', means: 'the U.S. agency for workplace safety' },
    ],
    homework: {
      deed: 'Write an SBAR message about a real safety or fairness issue',
      how: '1) Think of a real problem you have noticed at school, work, home or in your building, such as a broken light, an unsafe step or a missing rule. 2) Write an SBAR message of four labeled parts, with at least one number or fact. 3) Read it aloud once. 4) If it is a real issue, send it to the right person, like a manager or landlord. 5) Keep the message and note any reply.',
      link: 'https://www.osha.gov',
    },
  },
  {
    id: 'psy202-12',
    title: 'Fair hiring and inclusive teams',
    minutes: 13,
    goals: [
      'Build a structured interview with a scoring rubric',
      'Keep first impressions and bias out of a hiring decision',
      'Report a hiring result clearly, with reasons',
    ],
    steps: [
      {
        say: 'Few places use first impressions and stereotypes as heavily as hiring. This lesson shows how careful teams put the unit one ideas to work.',
        board: {
          title: 'PSY 202 · Lesson 12: Fair hiring',
          lines: ['The case: hiring a barista', 'Why first impressions mislead', 'A rubric and the same questions', 'Reporting the result'],
        },
      },
      { say: 'The case. Sam is a shift lead at a campus coffee shop. With a coworker, Sam must hire one part-time barista from three candidates.' },
      { say: 'The trap is a gut feeling. "She seemed nice" or "good fit" feels like knowledge. It is often first impressions, similarity and bias in disguise.' },
      { say: 'Research on hiring generally finds structured interviews predict job performance better than loose chats. Structure is fairer too.' },
      {
        say: 'Structure has four parts. Write them on a card, because the temptation to skip them comes mid-interview.',
        board: {
          title: 'A structured interview',
          lines: [
            'List the skills the job truly needs',
            'Ask every candidate the same questions',
            'Score each answer on a 1–5 rubric',
            'Score alone first, then compare',
          ],
        },
      },
      { say: 'Start with the job, not the person. For a barista: reliability, teamwork, speed under pressure and customer care. Those become the questions.' },
      { say: 'Ask about the past: "Tell me about a time you stayed calm in a rush." Past behavior tells you more than a promise. Each answer gets a 1 to 5 score.' },
      {
        say: 'A rubric says in advance what each score means, so two interviewers score alike. Without one, each person scores to their own gut.',
        board: {
          title: 'A rubric row',
          lines: [
            'Skill: staying calm in a rush',
            '1: no example, or blames others',
            '3: a clear example, some result',
            '5: a clear example, steady, and what they learned',
          ],
        },
      },
      {
        check: {
          ask: 'Sam wants to ask a candidate she clicked with extra friendly questions, and give the others the standard set. What is the problem?',
          replies: ['None, rapport matters', 'Different questions make scores hard to compare and let bias in', 'It takes too long', 'Candidates prefer it'],
          right: 1,
          why: 'Using the same questions for all lets you compare like with like. Extra warmth for one person tilts the result.',
        },
      },
      { say: 'Keep the law in view. In the U.S., hiring may not turn on things like race, color, religion, sex, national origin, age 40 and over, or disability.' },
      {
        say: 'This is not legal advice, so check with HR. Practically, keep interviews to the job’s skills and leave personal topics alone.',
        board: {
          title: 'Stay on the job’s skills',
          lines: [
            'Skip: age, family plans, marital status',
            'Skip: religion, health, disability',
            'Ask: what the job truly needs',
            'HR or a lawyer settles the details',
          ],
        },
      },
      { say: 'Use two interviewers if you can. Two sets of eyes catch what one person’s mood can miss, as long as each scores alone first.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Two candidates, one rubric',
          at: 2,
          intro: 'Come to the testing table. Dana is playing a candidate. We will score her answers against the rubric, and then check the score.',
          steps: [
            {
              do: 'Hear Dana: calm in a rush, and changed the routine after',
              ask: 'Which score fits the rubric above?',
              replies: ['2', '4', '5'],
              right: 2,
              why: 'A clear example, steady behavior and a lesson learned matches the 5 row. Score against the rubric, not your mood.',
            },
            {
              do: 'You like Dana: she studies at your old school',
              ask: 'What should you do?',
              replies: ['Raise her score, since you have things in common', 'Score only what she said, then note the bias', 'Skip the question'],
              right: 1,
              why: 'Liking those like us is a known bias. Naming it and scoring only the answer keeps the score fair.',
            },
            {
              do: 'Compare with your coworker’s score of 3 for the same answer',
              ask: 'What is the best step?',
              replies: ['Average and move on', 'Each explain the rubric row you used, then agree on the score', 'Pick the higher'],
              right: 1,
              why: 'Different scores point at different readings of the rubric. Talking through the row either settles it or shows the rubric needs a fix.',
            },
          ],
          record: 'In your own words: describe a time a feeling about someone pushed your judgment, and what you could have done.',
          after: 'Score the answer, name the feeling, and compare notes. That is the whole discipline.',
        },
      },
      {
        solve: {
          title: 'A weighted score',
          prompt: 'Reliability is worth double. A candidate scored 4 on reliability, 5 on teamwork and 3 on speed. Weighted total = 2×reliability + teamwork + speed. What is the total?',
          answer: 16,
          unit: 'points',
          hints: ['Reliability counts twice: 2 × 4 = 8.', '8 + 5 + 3 = 16.'],
          solution: '2 × 4 = 8. Add teamwork 5 and speed 3: 8 + 5 + 3 = 16 points out of a possible 20.',
          after: 'Sixteen of twenty. A number you can explain beats a vague "good fit".',
        },
      },
      {
        check: {
          ask: 'Why should each interviewer score alone before comparing?',
          replies: ['It saves time', 'So the first loud opinion does not pull everyone’s scores toward it', 'Because it is the law', 'To avoid writing anything'],
          right: 1,
          why: 'It is the same fix as silent writing. Independent scores avoid conformity to the first or boldest voice.',
        },
      },
      { say: 'Last, tell the result. A hiring note to the manager is short: who you recommend, the scores, the reasons tied to the rubric, and any concern.' },
      {
        code: {
          title: 'The hiring note',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences to the manager recommending a candidate. Use scores and the rubric, say you asked everyone the same questions, and keep gut-feeling words out.',
          starter: 'I liked her, she had a great vibe and seemed like a good culture fit.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Refers to scores or the rubric', uses: 'score|rubric|rated', flags: 'i' },
            { name: 'Says the same questions were asked', uses: 'same (set of )?questions|each candidate|every candidate|all candidates', flags: 'i' },
            { name: 'Names a number', uses: '\\d' },
            { name: 'No gut-feeling words', lacks: 'vibe|gut|culture fit|seemed nice|felt right', flags: 'i' },
          ],
          hints: [
            'Say who you recommend and give a total, like 16 out of 20.',
            'Say you asked every candidate the same questions and scored against the rubric.',
          ],
          solution: 'I recommend Dana for the barista job. We asked every candidate the same questions and scored each answer on the rubric. Dana scored 16 out of 20, ahead of the other two at 13 and 11. Her strongest answer was about staying calm in a rush, and our only question is her availability on weekends.',
          review: 'The professor looks for a clear recommendation, scores tied to the rubric, a statement of equal treatment, and no vague gut-feeling language.',
          after: 'Clear, fair and checkable. A manager can act on that, and so can HR.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do the same questions and a rubric reduce the bias of first impressions?',
          look: ['same', 'questions', 'rubric', 'score', 'compare', 'bias', 'gut', 'first impression'],
          model: 'The same questions let me compare candidates like with like, and the rubric fixes what each score means in advance, so feelings and similarity count for less.',
        },
      },
    ],
    recap: [
      'Start with the skills the job needs, ask every candidate the same questions and score each answer on a rubric.',
      'Score alone before comparing, name any feeling that is pulling you and keep to what the person said.',
      'Report a result with scores and reasons tied to the rubric. In the U.S., check with HR on what the law covers.',
    ],
    words: [
      { term: 'structured interview', means: 'the same planned questions and scoring for every candidate' },
      { term: 'rubric', means: 'a guide saying what each score means' },
      { term: 'halo effect', means: 'letting one good trait color your view of everything' },
      { term: 'similarity bias', means: 'favoring people who seem like us' },
      { term: 'weighted score', means: 'a total where some items count more' },
    ],
    homework: {
      deed: 'Build a rubric and score two real options with it',
      how: '1) Pick a real choice between two options, such as two internships, apartments or classes. 2) List four things that truly matter and give each a weight. 3) Write what a 1, 3 and 5 mean for each. 4) Score both options on your own, before talking to anyone. 5) Add up, then write three sentences on the result and whether the score matched your gut. Keep the sheet.',
    },
  },
  {
    id: 'psy202-13',
    title: 'Project: plan your influence field guide',
    minutes: 13,
    goals: [
      'Choose a project small enough to finish in one week',
      'Write two or three questions you can answer from your own log',
      'Set up a log and a plan that keeps you and others private',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one real thing and keep it: a field guide to how social influence acts on you. This lesson is the plan.',
        board: {
          title: 'PSY 202 · Lesson 13: Plan your project',
          lines: ['What you will make', 'Choose a small scope', 'Write your questions', 'Set up your log, and the rules'],
        },
      },
      { say: 'A field guide is what a naturalist writes after watching birds. Yours is about you: when others push your choices, and what you did.' },
      {
        say: 'Here is the whole plan. Each lesson has one step, and each homework is that step done in real life.',
        board: {
          title: 'The four steps',
          lines: [
            '13 Plan: scope, questions, log',
            '14 Do: a week of real entries',
            '15 Check: find patterns, test one defense',
            '16 Finish: a two-page guide, and show it',
          ],
        },
      },
      { say: 'Step one is a scope small enough to finish. A project about "all of my life" never gets done. A project about one slice for one week does.' },
      {
        say: 'Pick one slice where influence is easy to spot. You will watch it for six or seven days and write down what you see.',
        board: {
          title: 'Choose one slice',
          lines: [
            'Your phone and feed: ads, posts, notifications',
            'Shopping: stores, sales, reviews',
            'A group chat, club or class',
            'A team, a job or a family routine',
          ],
        },
      },
      { say: 'Next, write two or three questions. A good question can be answered by counting what you logged. "What pushes me to buy things online?" is good.' },
      { say: 'A bad question cannot be answered from a log: "Are people sheep?" Keep it about you, your choices, this week and things you can note down.' },
      {
        check: {
          ask: 'Which is the best question for a one-week personal log?',
          replies: ['Why do people conform?', 'Is advertising evil?', 'What will voters do next year?', 'Which kinds of pressure made me change a choice this week?'],
          right: 3,
          why: 'It is about you, this week, and can be answered by counting what you wrote down. The others are too big or cannot be answered from a log.',
        },
      },
      {
        say: 'Now the log. Each entry is one moment when you felt a push. Use the same columns every time, so entries can be compared later.',
        board: {
          title: 'Your log columns',
          lines: [
            'Date and place',
            'What happened, in one or two sentences',
            'Who or what pushed, and the idea from this class',
            'What I did, and how I felt',
            'What I might do next time',
          ],
        },
      },
      { say: 'Use a spreadsheet, like Excel or Google Sheets, or a plain notebook. One row per moment. The tool matters less than writing soon after it happens.' },
      { say: 'Ethics. This studies you and public messages like ads. Do not record people or write names of people who have not agreed. Keep the log private.' },
      { say: 'Set a target you can hit: twelve entries in six days is two a day. Small enough to finish, big enough that a pattern might show.' },
      {
        check: {
          ask: 'Which log rule best protects other people’s privacy?',
          replies: ['Record friends’ conversations to be accurate', 'Write what I did and saw, and leave out names of people who have not agreed', 'Post the log online each night', 'Quote people’s texts word for word'],
          right: 1,
          why: 'The study is about your own choices. You can describe the push without naming or recording anyone who has not agreed to be in it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Pick the better question',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out three project questions. We will test each one for whether you can really answer it.',
          steps: [
            {
              do: 'Read: "How does social media change society?"',
              ask: 'Can one person’s one-week log answer it?',
              replies: ['Yes, easily', 'No, it is far too big', 'Yes, with no data'],
              right: 1,
              why: 'It asks about all of society. A personal log can only speak about the person who kept it.',
            },
            {
              do: 'Read: "When I changed a choice, which push came first?"',
              ask: 'Is this answerable?',
              replies: ['Yes, from entries that name the push and what I did', 'No, nobody can know', 'Only with a lab'],
              right: 0,
              why: 'Each entry records a push and a result, so you can count which came first. That is a question your own data can answer.',
            },
            {
              do: 'Read: "Does my group chat make me conform?"',
              ask: 'What would make it more answerable?',
              replies: ['Nothing, it is perfect', 'Narrow it: "In which moments did I say what the chat expected, and why?"', 'Make it bigger'],
              right: 1,
              why: 'Narrowing it to specific moments gives entries you can note and count. "Make me conform" is too vague to log.',
            },
          ],
          record: 'In your own words: write the one question you want your field guide to answer.',
          after: 'A question you can count is a question you can finish.',
        },
      },
      {
        solve: {
          title: 'Sizing the log',
          prompt: 'You will log 2 moments a day. How many entries will you have after 6 days?',
          answer: 12,
          unit: 'entries',
          hints: ['Multiply entries a day by the number of days.', '2 × 6 = 12.'],
          solution: '2 entries a day for 6 days is 2 × 6 = 12 entries. That is about right: enough to see a pattern, small enough to keep up with.',
          after: 'Twelve entries. If you fall behind, catch up the same day, while it is fresh.',
        },
      },
      {
        say: 'Last, write down what "done" looks like. That keeps you honest. The final guide is two pages, and these are its parts.',
        board: {
          title: 'The finished guide',
          lines: [
            'Your question, and why you asked it',
            'How you collected the log, and how many entries',
            'Three findings, each with counts',
            'One defense you tried, and what happened',
            'The limits: one person, one week',
          ],
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences: your slice of life, your question, how many entries by which day, and one rule that protects other people’s privacy.',
          starter: 'I will study everyone.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Names a question', uses: '\\?|question|want to (find|learn|know)', flags: 'i' },
            { name: 'Gives a number of entries or days', uses: '\\d+ (entries|moments|days)|twelve|ten|eight', flags: 'i' },
            { name: 'Has a privacy rule', uses: 'private|names|record|permission|privacy', flags: 'i' },
            { name: 'Keeps it about you', uses: '\\b(my|me|I)\\b' },
          ],
          hints: [
            'Say which slice, such as "my phone and feed", and the question you will count.',
            'Give a target like twelve entries in six days, and one rule such as "I will not write other people’s names."',
          ],
          solution: 'I will watch my shopping and my phone for six days. My question is which kinds of pressure made me change a purchase. I will write twelve entries, two a day, in a spreadsheet. I will not write other people’s names, and the log stays private.',
          review: 'The professor looks for a small slice, an answerable question, a target count and a privacy rule, all about the writer’s own life.',
          after: 'A plan that small is a plan that gets done. Now set up the log tonight.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your slice, your question and the day you will have twelve entries.',
          example: 'Shopping. Which pushes changed what I bought? Twelve entries by next Saturday.',
        },
      },
    ],
    recap: [
      'Choose one small slice of life and a week, and write two or three questions you can answer by counting your own log entries.',
      'The log uses the same columns every time: the moment, what pushed, which idea fits, what you did and what you might do next.',
      'Protect privacy, set a target such as twelve entries in six days, and know what the finished two-page guide contains.',
    ],
    words: [
      { term: 'field guide', means: 'a short record of what you observed, organized to be reused' },
      { term: 'scope', means: 'how much a project covers' },
      { term: 'log', means: 'a table of dated entries, written soon after each moment' },
      { term: 'answerable question', means: 'one your own data can actually answer' },
      { term: 'privacy rule', means: 'a promise not to expose other people in your notes' },
    ],
    homework: {
      deed: 'Write your plan and set up your log',
      how: '1) Choose your slice: your phone and feed, shopping, a group chat or club, or a team or job. 2) Write two or three questions you can answer by counting your own entries. 3) Make the log in a spreadsheet or notebook with the five columns from the board. 4) Write one privacy rule and a target, such as twelve entries in six days. 5) Write your first entry tonight, even if it is rough. Keep the plan and the log.',
    },
  },
  {
    id: 'psy202-14',
    title: 'Project: collect a week of evidence',
    minutes: 13,
    goals: [
      'Write log entries that are specific, soon and honest',
      'Tag each entry with an idea from this class',
      'Keep a tally of what you collect',
    ],
    steps: [
      {
        say: 'You have a plan and an empty log. This lesson is about filling it well, because a field guide is only as good as the entries under it.',
        board: {
          title: 'PSY 202 · Lesson 14: Collect the evidence',
          lines: ['What a good entry has', 'Tagging with the class’s ideas', 'Weak versus strong entries', 'Keeping up the habit'],
        },
      },
      { say: 'The first rule: write it soon. Memory fades and drifts fast. An entry written the same day beats one written from memory a week later.' },
      {
        say: 'A strong entry has facts first and thoughts second. It says what actually happened before it says what you made of it.',
        board: {
          title: 'A strong entry',
          lines: [
            'Facts: what was said, shown or done',
            'The push: who or what, and how strong',
            'Your action: what you actually did',
            'Your guess about why, kept apart from the facts',
          ],
        },
      },
      { say: 'Keep the facts apart from your guess. "The store said 3 left" is a fact. "They want to trick me" is a guess, and it belongs in its own column.' },
      { say: 'Tag each entry with an idea from this class: scarcity, social proof, authority, reciprocity, conformity or diffusion. A tag makes counting possible.' },
      { say: 'If no tag fits, write "none". Do not force one. A pull that is only habit or hunger is a result too, and it keeps the study honest.' },
      {
        check: {
          ask: 'Which log entry is strongest?',
          replies: ['"Store tried to scam me."', '"Site said only 2 left. I bought in a minute. Tag: scarcity. Guess: rushed."', '"Bought stuff. Felt weird."', '"Everyone pushes me to spend."'],
          right: 1,
          why: 'It has a fact, a tag, what I did and a clearly marked guess. The others are accusations, vague feelings or sweeping claims.',
        },
      },
      { say: 'Do not edit your honesty to look good. Entries where you caved are the most useful ones, since they show exactly where a push works on you.' },
      {
        say: 'Catch more kinds of moments. Here is a quick list of places to look, so you do not only log big purchases.',
        board: {
          title: 'Where to catch pushes',
          lines: [
            'A like or follow because others had',
            'A plan you agreed to to avoid a fuss',
            'A purchase after a timer, a review or a count',
            'A time you took advice because of a title',
          ],
        },
      },
      { say: 'Catch moments you would normally miss. Not just a big purchase, but a "like" you added because others had, or a plan you went along with.' },
      { say: 'Log the times a push did not work too. If you ignored a sale or spoke up in a group, write it down. A log of only wins and losses would be skewed.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Strengthen three entries',
          at: 2,
          intro: 'Come to the testing table. Dana has three weak log entries. We will fix each one so it is something you could count later.',
          steps: [
            {
              do: 'Entry: "Group chat made me say yes."',
              ask: 'What is the most important thing missing?',
              replies: ['What was said, and what I did', 'A longer title', 'A nicer color'],
              right: 0,
              why: 'Without what was said and what happened, you cannot tell what kind of push it was. Facts first.',
            },
            {
              do: 'Entry: "Ad showed 9 out of 10 recommend it. I bought."',
              ask: 'Which tag fits?',
              replies: ['Scarcity', 'Social proof', 'Reciprocity'],
              right: 1,
              why: '"Nine out of ten" points to what many others choose. The tag also tells you to check the numbers behind it.',
            },
            {
              do: 'Entry: "Friends picked a movie I did not want; I said OK."',
              ask: 'Which tag fits?',
              replies: ['Authority', 'Conformity', 'Scarcity'],
              right: 1,
              why: 'You went along with a group against your own preference. That is conformity, probably normative since you wanted approval.',
            },
          ],
          record: 'In your own words: rewrite one of your own rough entries so a stranger could tag it.',
          after: 'A tag, a fact and an action turn a story into data.',
        },
      },
      {
        solve: {
          title: 'Reading your tally',
          prompt: 'After a week you logged 20 entries. 8 were tagged scarcity. What percent of your entries were scarcity?',
          answer: 40,
          unit: 'percent',
          hints: ['Divide 8 by 20.', '8 ÷ 20 = 0.4.'],
          solution: '8 ÷ 20 = 0.40, or 40%. That is a finding about your week and your entries, not about everyone.',
          after: 'Forty percent. A tally turns a feeling into something you can check.',
        },
      },
      { say: 'Keep a running tally, a small count of each tag. A spreadsheet can count them for you. A pen and tally marks work just as well.' },
      {
        say: 'The habit is the hard part. Link logging to something you already do, like brushing your teeth, and write for two minutes at the same time.',
        board: {
          title: 'Keep the habit',
          lines: [
            'Same time each day, two minutes',
            'Write the fact first',
            'Catch up the same day, not next week',
            'A rough entry beats a missing one',
          ],
        },
      },
      {
        check: {
          ask: 'You forgot to log for three days. What should you do?',
          replies: ['Skip it and fill in everything on the last day from memory', 'Quit', 'Write down what you clearly remember now, marked "written late", and keep going', 'Invent entries to reach twelve'],
          right: 2,
          why: 'A late entry marked as late is honest and still usable. Inventing entries ruins the evidence, and the project, with it.',
        },
      },
      {
        code: {
          title: 'Write one strong entry',
          kind: 'write',
          prompt: 'Write one log entry in 3 to 5 sentences about a recent real push: the fact, the tag from this class, what you did, and your guess about why, labeled "My guess".',
          starter: 'Everyone pressures me all the time.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Names a tag from this class', uses: 'scarcity|social proof|authority|reciprocity|conformity|commitment|liking|diffusion', flags: 'i' },
            { name: 'Says what I did', uses: '\\bI (bought|said|went|joined|signed|stayed|waited|ignored|clicked|chose|agreed)', flags: 'i' },
            { name: 'Marks a guess', uses: 'my guess|I guess|probably|maybe', flags: 'i' },
            { name: 'No sweeping words', lacks: '\\b(everyone|always|never|all the time)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a fact: what the message, person or screen said or did.',
            'Add the tag, what you did, then a sentence beginning "My guess".',
          ],
          solution: 'A pop-up on a shoe site said "3 people are looking at this now". Tag: social proof and scarcity. I bought the shoes in under two minutes. My guess: I felt rushed and did not compare prices.',
          review: 'The professor looks for a fact, a tag from the class, what the writer did, a marked guess, and no sweeping words.',
          after: 'A stranger could tag that entry. That is the standard for every row of your log.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why keep the facts apart from your guess about why?',
          look: ['facts', 'guess', 'bias', 'later', 'check', 'count', 'honest'],
          model: 'Facts can be counted and checked later, while a guess can be wrong. Keeping them apart lets me change my guess without changing the evidence.',
        },
      },
    ],
    recap: [
      'Write entries soon, with the facts first, the push, what you did, and your guess kept separate.',
      'Tag each entry with an idea from this class, or "none" when nothing fits, and log the pushes that failed too.',
      'Keep a tally, write at a regular time, and never invent or backfill entries without marking them late.',
    ],
    words: [
      { term: 'log entry', means: 'one dated row recording a single moment' },
      { term: 'tag', means: 'a label that names which idea an entry shows' },
      { term: 'tally', means: 'a running count of how many entries carry each tag' },
      { term: 'backfill', means: 'writing entries late from memory' },
      { term: 'evidence', means: 'what you recorded, as against what you guess' },
    ],
    homework: {
      deed: 'Log at least five strong entries today and tomorrow',
      how: '1) Open your log. 2) Over the next two days, write at least five entries, each with the facts, the push, a tag, what you did and a marked guess. 3) Include at least one moment when a push did not work. 4) Start a tally of tags at the bottom or on a second sheet. 5) Keep going until you have twelve entries in total. Keep the log.',
    },
  },
  {
    id: 'psy202-15',
    title: 'Project: check and improve your findings',
    minutes: 13,
    goals: [
      'Read patterns from your tally without fooling yourself',
      'Test one defense on your own choices',
      'State your findings with their limits',
    ],
    steps: [
      {
        say: 'You have a log. Now comes the part that separates a study from a diary: checking what the log really says, and testing one thing.',
        board: {
          title: 'PSY 202 · Lesson 15: Check and improve',
          lines: ['Count before you conclude', 'Guard against fooling yourself', 'Test one defense', 'Say the limits out loud'],
        },
      },
      { say: 'Start by counting, not recalling. Tally each tag, and note which pushes you gave in to and which you resisted.' },
      { say: 'Then look for the pattern. Which tag was most common? Which pushes worked most often? Where? At what time of day?' },
      {
        say: 'Now the guard against self-deception. You already know confirmation bias from unit one. It will try to pick the entries that fit your hunch.',
        board: {
          title: 'Do not fool yourself',
          lines: [
            'Count everything, not the memorable ones',
            'Look hardest at entries that do NOT fit',
            'Ask Kelley’s questions: could it be the situation?',
            'Five entries are a hint, not a proof',
          ],
        },
      },
      { say: 'Try a rival story. If you think "scarcity gets me every time," count the times you ignored a deadline. If there are many, the story is weaker.' },
      {
        check: {
          ask: 'You believe social proof always pushes you. Your log shows it in 6 entries, and in 5 you ignored it. What is the best conclusion?',
          replies: ['It always works on me', 'It sometimes works on me; I should look at what differed in the entries I ignored', 'It never works', 'The log is useless'],
          right: 1,
          why: 'The counts do not support "always". The entries that did not fit are where you learn what makes the push stronger or weaker.',
        },
      },
      { say: 'Also look at when and where. If most gave-in entries come late at night or on one app, that is a finding, and it tells you where to put a defense.' },
      {
        say: 'Here is a short list of questions to ask your tally. Answer each one with a count, and write the answer in a sentence.',
        board: {
          title: 'Questions for your tally',
          lines: [
            'Which tag came up most often?',
            'Which pushes did I give in to, and which not?',
            'When and where did giving in happen?',
            'Which entries do not fit my first guess?',
          ],
        },
      },
      { say: 'Next, test one defense. A defense is a rule you try: a 24-hour wait before buying, the four-question audit, or asking one question before agreeing.' },
      { say: 'Choose a defense that costs little. A rule you will actually follow beats a strict one you drop by Wednesday.' },
      { say: 'This is a tiny experiment on yourself. Before, you count how many pushes ended in giving in. After, you use the rule and count again.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Read a tally honestly',
          at: 1,
          intro: 'Come over to the one-way glass. Tomas has a student’s log of 20 entries on the board. Let us read it the way a careful researcher would.',
          steps: [
            {
              do: 'Tally: scarcity 8, proof 6, authority 2, none 4',
              ask: 'What is the fairest way to state the top finding?',
              replies: ['"Scarcity drives all my choices."', '"Scarcity was tagged in 8 of my 20 entries, the most common."', '"Scarcity is the strongest force in people."'],
              right: 1,
              why: 'It reports the count and keeps to this person’s 20 entries. The others overclaim to all choices or all people.',
            },
            {
              do: 'Look at the 4 "none" entries',
              ask: 'What should the student do with them?',
              replies: ['Delete them', 'Report them, and ask what else pushed those moments', 'Retag them as scarcity'],
              right: 1,
              why: 'Entries that fit nothing are part of the truth. They show the limits of the tags, and may point to something new.',
            },
            {
              do: 'Before the rule 6 of 10 pushes bought; after, 2 of 10',
              ask: 'What is a fair statement?',
              replies: ['The rule fixed me for good', 'It looked helpful over these 20 pushes, but it is one person and two weeks', 'The rule has no effect'],
              right: 1,
              why: 'The change is large, but it is one person with small numbers, so call it promising and not proven.',
            },
          ],
          record: 'In your own words: write one finding from your own log and one reason someone might doubt it.',
          after: 'Say what the counts show and no more. That is what makes a result believable.',
        },
      },
      {
        solve: {
          title: 'Before and after',
          prompt: 'Before using a 24-hour rule, 6 of 10 pushes ended in a purchase. After, 2 of 10 did. By how many percentage points did the purchase rate fall?',
          answer: 40,
          unit: 'percentage points',
          hints: ['Before: 60%. After: 20%.', '60 − 20 = 40 points.'],
          solution: '6 ÷ 10 = 60%. 2 ÷ 10 = 20%. 60 − 20 = 40 percentage points lower.',
          after: 'A forty-point drop in a tiny sample. Promising, and worth repeating.',
        },
      },
      {
        say: 'Say the limits out loud in the guide. They do not weaken it. They are what a careful reader trusts you for.',
        board: {
          title: 'Limits to state',
          lines: [
            'One person: me',
            'One week, a small number of entries',
            'I chose what to log, so I may have missed things',
            'My guesses about why are guesses',
          ],
        },
      },
      { say: 'One more check: could something else explain the change? Maybe you were just busier, or had less money that week. Name those other causes.' },
      {
        check: {
          ask: 'Your purchases fell after the 24-hour rule, but it was also the week before payday. What should you write?',
          replies: ['The rule caused the drop', 'Money explains it all', 'Nothing can be said', 'The rule may have helped, though tight money may also explain it'],
          right: 3,
          why: 'Two causes fit, so honest reporting names both. That is the same habit as the situation versus person check in lesson five.',
        },
      },
      {
        code: {
          title: 'State a finding with its limit',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences: one finding with a number, one other possible explanation, and one limit of your study. Use your own log, or the practice tally from the lab.',
          starter: 'My study proves that scarcity controls everyone.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Names another explanation', uses: 'might|may|could|also|another|other', flags: 'i' },
            { name: 'States a limit', uses: 'one person|small|only|limit|one week', flags: 'i' },
            { name: 'No overclaiming', lacks: '\\b(proves?|everyone|always|never)\\b', flags: 'i' },
          ],
          hints: [
            'Give the count: "Scarcity was tagged in 8 of my 20 entries."',
            'Add another possible cause, and a limit such as "this is one person over one week".',
          ],
          solution: 'Scarcity was tagged in 8 of my 20 entries, the most common push. It may also be that I shopped more that week because of a sale. This is one person over one week, so it shows a pattern for me, not for people in general.',
          review: 'The professor looks for a specific count, a rival explanation, a named limit, and a tone that claims no more than the data show.',
          after: 'Modest and checkable. That is how a real researcher writes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write which defense you will test, and how you will count before and after.',
          example: 'I will wait 24 hours before buying anything over $20, and count how many I still want.',
        },
      },
    ],
    recap: [
      'Count every entry, not just the memorable ones, and look hardest at the entries that do not fit your hunch.',
      'Test one defense on yourself, such as a 24-hour wait, by counting how many pushes ended in giving in before and after.',
      'State findings with counts, name other possible explanations, and say plainly that this is one person over one week.',
    ],
    words: [
      { term: 'confirmation bias', means: 'noticing only what fits what you already believe' },
      { term: 'rival explanation', means: 'another cause that could explain the same result' },
      { term: 'defense', means: 'a rule you try to resist an unwanted push' },
      { term: 'limit', means: 'what your data cannot tell you' },
      { term: 'overclaiming', means: 'stating more than the evidence shows' },
    ],
    homework: {
      deed: 'Tally your log and start testing one defense',
      how: '1) Count your entries by tag, and note which pushes you gave in to and which you resisted. 2) Find your three biggest patterns, and look at the entries that do not fit each. 3) Choose one defense, such as a 24-hour wait or the four-question audit. 4) Write how you will count before and after, and start using it. 5) Write two limits of your study. Keep the tally and the notes.',
    },
  },
  {
    id: 'psy202-16',
    title: 'Project: finish, show and use it',
    minutes: 13,
    goals: [
      'Assemble a clear two-page field guide',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to study next',
    ],
    steps: [
      {
        say: 'Last step. You have a log, a tally and a tested defense. Now you turn them into something you can show, and something an employer would understand.',
        board: {
          title: 'PSY 202 · Lesson 16: Finish and show',
          lines: ['Assemble the two pages', 'Show it to someone', 'Résumé, portfolio and interview', 'What to learn next'],
        },
      },
      {
        say: 'Assemble the guide in the order readers need. Keep it to two pages, and use your own words, with numbers rather than adjectives.',
        board: {
          title: 'The two-page guide',
          lines: [
            'Title and your question',
            'Method: slice, days, number of entries',
            'Three findings, each with a count',
            'Your defense and what happened',
            'Limits, and what you will do next',
          ],
        },
      },
      { say: 'A title helps. "How Pressure Shapes My Shopping: A One-Week Field Guide" tells the reader the topic and the scale in one line.' },
      { say: 'Findings come as sentences with counts. "Scarcity was tagged in 8 of 20 entries" is solid. "I am easily influenced" is vague and cannot be checked.' },
      { say: 'Write in plain words. If a friend cannot follow a sentence the first time, it is too long. Short sentences read as confidence.' },
      { say: 'Include one small table or tally. A reader trusts what they can see. Even a hand-drawn chart of tag counts makes the guide clearer.' },
      { say: 'Read it once for honesty. Does every claim match your log? Did you leave out the awkward entries? Remove anything that overclaims.' },
      {
        check: {
          ask: 'Which sentence belongs in your finished guide?',
          replies: ['"In my 20 entries, scarcity was tagged 8 times; this is one person over one week."', '"This proves advertising controls people."', '"Everyone does what I did."', '"The 24-hour rule is a cure."'],
          right: 0,
          why: 'It gives a count and states the limit. The others overclaim from one person’s data.',
        },
      },
      {
        check: {
          ask: 'Which is the most honest résumé line for a one-week personal log?',
          replies: ['Proved how social pressure works on people', 'Led a major research study', 'Logged and tagged 20 moments of social influence over one week and summarized the counts', 'Discovered a cure for impulse buying'],
          right: 2,
          why: 'It states what you did and how much, with no claim bigger than the work. The others overclaim and will not survive a follow-up question.',
        },
      },
      { say: 'Show it to someone: a friend, a family member or a teacher. Ask one question: "What was unclear?" Fix the two things they mention.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now naming it on a résumé. Say what you did and what you found, with numbers, and never claim more than you did.',
        board: {
          title: 'Résumé lines, honest versions',
          lines: [
            'Logged 20 moments of social influence over one week',
            'Tagged and counted them; found scarcity most common (8 of 20)',
            'Tested a 24-hour rule on 20 purchase pushes',
            'Wrote a two-page guide, shared for feedback',
          ],
        },
      },
      {
        lab: {
          title: 'Which line is honest?',
          at: 0,
          intro: 'Come to the demonstration table. Here are three versions of one résumé line. Let us choose the one a careful employer would trust.',
          steps: [
            {
              do: 'A: "Conducted groundbreaking research on behavior"',
              ask: 'What is wrong with it?',
              replies: ['It is vague and overclaims for one person’s log', 'It is too short', 'It names a number'],
              right: 0,
              why: 'A one-week personal log is not groundbreaking research. Employers discount big words that have nothing behind them.',
            },
            {
              do: 'B: "Logged and tagged 20 influence moments in a week"',
              ask: 'Is this a good line?',
              replies: ['Yes, specific and true', 'No, it is too small to mention', 'No, it needs a bigger claim'],
              right: 0,
              why: 'It says what you did, how much, and what you produced. Specific and true beats impressive and vague.',
            },
            {
              do: 'C: "Proved the 24-hour rule cuts spending 40%"',
              ask: 'What is wrong with it?',
              replies: ['It proves too much from one person’s tiny sample', 'It is perfectly honest', 'It uses a percent'],
              right: 0,
              why: 'One person with 20 pushes cannot prove a general rule. "Reduced my own impulse purchases from 6 of 10 to 2 of 10" would be honest.',
            },
          ],
          record: 'In your own words: write the honest résumé line for your own project.',
          after: 'Honest lines hold up when an interviewer asks follow-up questions. Vague ones do not.',
        },
      },
      { say: 'In a portfolio, put the two-page guide and a short note on what you learned. If it holds anything personal, share a version without it.' },
      {
        say: 'In an interview, tell it as a short story: situation, task, action, result, in four or five sentences, plus what you would improve.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: I wanted to see how pressure shapes my choices',
            'Task: a one-week log of 20 moments',
            'Action: tagged, counted, tested a 24-hour rule',
            'Result: a count, plus what I would do next time',
          ],
        },
      },
      {
        solve: {
          title: 'Quote the result right',
          prompt: 'Your log has 20 entries. 5 were tagged authority. What percent of your entries is that?',
          answer: 25,
          unit: 'percent',
          hints: ['Divide 5 by 20.', '5 ÷ 20 = 0.25.'],
          solution: '5 ÷ 20 = 0.25, or 25%. You would say "5 of my 20 entries, a quarter", not "authority drives me".',
          after: 'A quarter. Quote the count and the percent, then stop.',
        },
      },
      { say: 'What next? PSY 203, Research Methods, teaches you to design and judge a real study. PSY 302 covers biases of thinking, and SOC 101 groups.' },
      {
        code: {
          title: 'Tell the project in an interview',
          kind: 'write',
          prompt: 'An interviewer says, "Tell me about a project you are proud of." Write 4 to 6 sentences: situation, what you did, the result with a number, and what you would improve.',
          starter: 'I did a really amazing study that proved a lot of important things.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Says what I did', uses: '\\bI (logged|tracked|tagged|counted|tested|wrote|kept|collected)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says what I would improve', uses: 'improve|next time|would|larger|longer|more', flags: 'i' },
            { name: 'No inflated words', lacks: '\\b(amazing|proved|groundbreaking|perfect)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with why you did it, then verbs: I logged, I tagged, I counted.',
            'Give one number and close with what you would do differently.',
          ],
          solution: 'I wanted to see how social pressure shapes what I buy. I logged 20 moments over one week and tagged each with an idea from my psychology class. Scarcity showed up in 8 of them, and a 24-hour wait cut my impulse purchases in a short test. Next time I would log for a month with a friend checking my tags.',
          review: 'The professor looks for a clear reason, actions in the first person, a number, an honest improvement, and no inflated claims.',
          after: 'Clear, specific and modest. Interviewers remember candidates who sound like that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an honest, modest description of your project better in an interview than a big claim?',
          look: ['honest', 'specific', 'trust', 'follow-up', 'questions', 'claim', 'number'],
          model: 'Interviewers ask follow-up questions. A specific, true description survives them, while a big claim with nothing behind it makes them doubt the rest.',
        },
      },
    ],
    recap: [
      'The guide is two pages: your question, method, three findings with counts, the defense you tried and the limits.',
      'On a résumé or in an interview, say what you did, how much and what you found, in specific and honest words.',
      'Show it to someone and fix what is unclear. Then go on to research methods, cognitive biases or sociology for the next step.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work to show others' },
      { term: 'résumé line', means: 'one short, specific statement of something you did' },
      { term: 'STAR story', means: 'situation, task, action, result: a short way to tell a project' },
      { term: 'peer feedback', means: 'comments from someone who reads your work' },
      { term: 'inflated claim', means: 'a claim bigger than the evidence behind it' },
    ],
    homework: {
      deed: 'Finish the guide, show it, and write your résumé line',
      how: '1) Put your guide together on two pages: title, question, method, three findings with counts, your defense, and the limits. 2) Read it for honesty and remove anything that overclaims. 3) Show it to one person and ask, "What was unclear?" Fix two things. 4) Write one honest résumé line and a four-sentence interview answer. 5) Save the guide in a folder you will keep, and write what you will study next.',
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
  {
    ask: 'Everyone on a team missed Monday’s standup, no one misses other meetings, and it happens every Monday. What does Kelley’s method point to?',
    replies: ['Each person’s character', 'A one-off bad day', 'The circumstance, such as the meeting’s time or place', 'Nothing can be inferred'],
    right: 2,
    why: 'High consensus, high distinctiveness and high consistency point at the situation. The next step is to ask about the meeting, not to judge any person.',
  },
  {
    ask: 'An ad says "90% of users improved" and the fine print says 10 users were surveyed. What is the best response?',
    replies: ['Only 10 people were surveyed, so it is too small to rely on', 'Trust it, since 90% is high', 'Assume it is false', 'Ignore the fine print'],
    right: 0,
    why: 'A percent without a count can hide a tiny group. Ask how many, who ran the survey and who paid for it.',
  },
  {
    ask: 'A groupmate wants to submit a paper with unchecked sources. Which message best uses the three-part script?',
    replies: ['"Your idea is terrible."', '"Maybe it is fine, forget I said anything."', '"Everyone knows this will fail."', '"I checked two sources and could not find them. I worry we will lose points. Could we verify them tonight?"'],
    right: 3,
    why: 'It states what you saw, the worry and a proposal as a question, without attacking anyone.',
  },
  {
    ask: 'A new cook sees the cooler reading 48°F. He tells the chef, who says "leave it." Which next step fits what you learned?',
    replies: ['Drop it, since the chef decides', 'Repeat the concern with a clear request, then go to the manager and write down what happened', 'Quietly throw out food all week', 'Post about it online that night'],
    right: 1,
    why: 'Say it clearly, say it again with a request, then go up the chain and keep a note. The others give up or skip the steps that get it fixed.',
  },
  {
    ask: 'In the U.S., which must a commercial marketing email include under CAN-SPAM?',
    replies: ['A coupon', 'A celebrity endorsement', 'A working unsubscribe link and an honest subject line', 'A countdown timer'],
    right: 2,
    why: 'The law requires honest subject lines, a real sender and a postal address, and a working opt-out that is honored promptly.',
  },
  {
    ask: 'Subject line A got 30 clicks from 300 emails. Subject line B got 45 clicks from 300 emails. By how many percentage points is B’s click rate higher?',
    replies: ['5 points', '15 points', '10 points', '1.5 points'],
    right: 0,
    why: 'A is 10% and B is 15%, so B is 5 percentage points higher. Report it as a lead from a small test.',
  },
  {
    ask: 'A manager’s opinion usually sways every meeting. Which change best gets independent views?',
    replies: ['Let the manager speak first, with more detail', 'Skip the discussion', 'Ask only senior people', 'Have everyone write their view silently first, manager last'],
    right: 3,
    why: 'Writing before hearing anyone keeps views independent, and putting the boss last stops people from copying.',
  },
  {
    ask: 'A technician says, "The guard is missing from the machine. I think someone could be hurt." In SBAR, "I think someone could be hurt" is the:',
    replies: ['Situation', 'Assessment', 'Background', 'Recommendation'],
    right: 1,
    why: 'The assessment is what you think the problem is. The recommendation would be what you ask for, such as stopping the machine.',
  },
  {
    ask: 'Why do structured interviews use the same questions and a rubric for every candidate?',
    replies: ['They compare like with like and give bias less room', 'They make interviews shorter', 'They make candidates nervous', 'They remove the need for a decision'],
    right: 0,
    why: 'Same questions and a rubric fixed in advance make scores comparable and leave less room for first impressions and similarity bias.',
  },
  {
    ask: 'In your own project log, you notice you only remember entries that fit your hunch. What is the best fix?',
    replies: ['Delete the odd entries', 'Trust your memory', 'Count all entries and look hardest at those that do not fit', 'Add more entries that fit'],
    right: 2,
    why: 'Counting everything and studying the misfits guards against confirmation bias, and keeps the evidence honest.',
  },
];
