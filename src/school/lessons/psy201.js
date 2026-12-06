// PSY 201 — Lifespan Development. Professor Anneliese Sjoberg, the Observation
// Lab (the Agora, Highstrand Commons). Before birth and the first years,
// childhood (attachment and learning), adolescence and identity, adulthood,
// aging and loss — how people change from conception to old age. Its stations:
// 0 the demonstration table (hidden toy, conservation glasses), 1 the one-way
// glass (preferential looking, the Strange Situation), 2 the testing table
// (Dana: a moral dilemma; a speed task and a vocabulary task). The shape of a
// lesson is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'psy201-1',
    title: 'Before birth and the first years',
    minutes: 13,
    goals: [
      'Name the three stages of prenatal development and what can harm them',
      'Describe what newborns can do and how researchers find out',
      'Explain how infants come to know objects and speak',
    ],
    steps: [
      {
        say: "Welcome to Lifespan Development. We start before anyone is born. I spent years watching toddlers, so the first years are where my heart is.",
        board: {
          title: 'PSY 201 · Lesson 1: The beginning',
          lines: [
            'Prenatal stages, and what can harm them',
            'What a newborn can already do',
            'How we study people who cannot talk',
            'Object permanence and first words',
          ],
        },
      },
      {
        say: 'Prenatal development has three stages. Everything starts from one fertilized cell.',
        board: {
          title: 'Prenatal development',
          lines: [
            'Germinal: conception to about 2 weeks',
            'Embryonic: weeks 3 to 8, the organs form',
            'Fetal: week 9 to birth, growth and fine-tuning',
            'Full term: 38 weeks after conception, 40 from last period',
          ],
        },
      },
      { say: 'Timing matters. The embryonic stage is when the heart, brain and limbs take shape, so harm then can cause the most serious defects.' },
      { say: 'A teratogen is anything that can harm a developing baby. Alcohol is the best known. No amount in pregnancy has been shown safe.' },
      { say: 'Alcohol can cause fetal alcohol spectrum disorders, which harm growth, learning and behavior. Tobacco and rubella are teratogens too.' },
      { say: 'In the U.S., the CDC advises 400 micrograms of folic acid daily for anyone who could get pregnant. It helps prevent spine and brain defects.' },
      {
        check: {
          ask: 'A woman drank heavily five weeks after conception, before she knew she was pregnant. Why is that timing so worrying?',
          replies: [
            'Week 5 falls in the embryonic stage, when the organs are forming',
            'The baby is fully formed by then and is unaffected',
            'Alcohol only matters in the last weeks',
            'The germinal stage is when most organs form',
          ],
          right: 0,
          why: 'Weeks 3 to 8 after conception are the embryonic stage, when the organs are forming. A teratogen is most damaging during that sensitive period.',
        },
      },
      { say: 'Newborns arrive with reflexes. Touch a cheek and the baby turns to feed (rooting). Put a finger in a palm and the hand closes tight (grasp).' },
      { say: 'Babies also prefer faces over other patterns, and their mother\'s voice over a stranger\'s. Preferences like that are the clue researchers use.' },
      { say: 'Since babies cannot answer questions, we watch what they do. Looking longer at one thing than another shows they can tell the two apart.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Reading a baby\'s gaze',
          at: 1,
          intro: 'Come over to the one-way glass. A baby is in the room with a parent. We are going to learn what a baby prefers by watching where she looks.',
          steps: [
            {
              do: 'Watch two cards held side by side',
              see: 'One card shows a pattern with a face-like arrangement of dark shapes. The other has the same shapes scrambled. A hidden observer times where the baby looks.',
            },
            {
              do: 'Read the clock',
              ask: 'She looks at the face-like card for 18 seconds and the scrambled one for 6. What can we conclude?',
              replies: ['She can tell them apart and prefers the face-like pattern', 'She understands what a face is', 'She likes both the same'],
              right: 0,
              why: 'Looking longer at one means she can distinguish them and finds it more interesting. It does not show she understands faces. It only shows a preference.',
            },
            {
              do: 'Swap the sides of the cards',
              see: 'You swap the cards between trials. Her gaze follows the face-like card to the other side.',
            },
            {
              do: 'Think about why we swapped',
              ask: 'Why swap the sides?',
              replies: ['Babies get bored of the left side', 'To rule out a preference for a side rather than the pattern', 'To confuse the baby'],
              right: 1,
              why: 'If she always looked left, we would be measuring a side preference, not a pattern preference. Counterbalancing the sides is a standard control.',
            },
          ],
          record: 'In your own words: how can researchers learn what a baby knows without asking her?',
          after: 'Gaze, sucking rate, heart rate. Each lets a baby answer without a word.',
        },
      },
      {
        say: 'Now thinking. Jean Piaget called the first two years the sensorimotor stage: babies learn by looking, grabbing, mouthing and shaking.',
        board: {
          title: 'Sensorimotor stage: birth to about 2',
          lines: [
            'Knowledge comes from senses and actions',
            'Object permanence: it exists when out of sight',
            'Piaget placed it at about 8 months',
            'Later work finds hints much earlier',
          ],
        },
      },
      { say: 'Hide a toy under a cloth. A young baby acts as if it is gone. An older one pulls the cloth off. That search shows object permanence.' },
      {
        say: 'Language follows a steady order. Timing varies a lot from child to child, but the sequence is much the same.',
        board: {
          title: 'The road to words',
          lines: [
            'Cooing: about 2 months',
            'Babbling (ba-ba-ba): about 6 months',
            'First words: about 12 months',
            'Two-word phrases: about 18 to 24 months',
          ],
        },
      },
      {
        check: {
          ask: 'An 11-month-old watches you hide a toy under a blanket, then immediately lifts the blanket to get it. What does this show?',
          replies: ['Object permanence', 'Egocentrism', 'Conservation', 'Stranger anxiety'],
          right: 0,
          why: 'Reaching for a hidden toy shows she knows it still exists. Egocentrism belongs to the preoperational stage, and conservation comes later still.',
        },
      },
      {
        solve: {
          title: 'Early or on time?',
          prompt: 'A full-term pregnancy is about 40 weeks, counted from the last period. A baby born at 34 weeks is how many weeks early?',
          answer: 6,
          unit: 'weeks',
          hints: [
            'Subtract the birth week from the full-term week.',
            '40 − 34 = 6.',
          ],
          solution: '40 − 34 = 6 weeks early. Babies born before 37 weeks are called preterm, and doctors judge their milestones from the due date, not the birth date.',
          after: 'Six weeks. That is why a preterm baby\'s milestones are judged from her due date.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does the timing of exposure matter so much for a developing baby?',
          example: 'Organs form in the embryonic stage, so a teratogen then can change how they build. Later it more often affects growth.',
        },
      },
    ],
    recap: [
      'Prenatal development runs germinal, embryonic and fetal. The embryonic stage is the most sensitive to harm.',
      'Newborns have reflexes and clear preferences, such as for faces and familiar voices, which gaze lets us measure.',
      'Infants learn through senses and action. Object permanence and language grow in a steady order, at varying speeds.',
    ],
    words: [
      { term: 'embryonic stage', means: 'weeks 3 to 8 after conception, when the organs form' },
      { term: 'teratogen', means: 'a substance or infection that can harm a developing baby' },
      { term: 'reflex', means: 'an automatic response, such as rooting or grasping' },
      { term: 'sensorimotor stage', means: 'Piaget\'s first stage, learning through senses and action' },
      { term: 'object permanence', means: 'knowing something exists when you cannot see it' },
      { term: 'babbling', means: 'repeating speech-like syllables, from about 6 months' },
      { term: 'preferential looking', means: 'a method that infers preference from where a baby looks longer' },
    ],
    homework: {
      deed: 'Spend 20 minutes watching a baby and note what you see',
      how: 'With permission, watch a baby or toddler you know, a relative or a friend\'s child, for 20 minutes. Write down three things they do with their hands, how they react to a face or a new sound, and whether they search for something hidden. Compare your notes with the milestones on the CDC\'s "Learn the Signs. Act Early." page.',
      link: 'https://www.cdc.gov/act-early/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'psy201-2',
    title: 'Childhood: attachment and learning',
    minutes: 14,
    goals: [
      'Describe attachment and the main patterns researchers see',
      'Compare the four parenting styles',
      'Place Piaget\'s and Vygotsky\'s ideas about how children think',
    ],
    steps: [
      {
        say: "Today, the bond. The first relationship teaches a child what to expect from people, and that colors a lot of what follows.",
        board: {
          title: 'PSY 201 · Lesson 2: Childhood',
          lines: [
            'Attachment: the bond to a caregiver',
            'Four ways of parenting',
            'How a child thinks: Piaget',
            'How adults help a child learn: Vygotsky',
          ],
        },
      },
      { say: 'John Bowlby argued that babies are built to form an attachment, a deep bond that keeps a child close to someone who protects her.' },
      { say: 'Harry Harlow tested a popular idea: babies love whoever feeds them. His infant monkeys chose a soft cloth mother over a wire one with the milk.' },
      { say: 'So comfort, not just food, builds the bond. That helped change how hospitals and orphanages cared for babies.' },
      {
        say: 'Mary Ainsworth made the Strange Situation: a baby, a caregiver and a stranger in a lab room, with short separations. We watch the reunion.',
        board: {
          title: 'Attachment patterns (Ainsworth, Main)',
          lines: [
            'Secure: upset at parting, soothed quickly on return',
            'Avoidant: little distress, ignores caregiver on return',
            'Ambivalent: very upset, clings, yet resists comfort',
            'Disorganized: confused, contradictory reactions',
          ],
        },
      },
      { say: 'In many samples about six in ten babies are secure. What predicts it is a caregiver who notices and responds. Not a perfect one.' },
      { say: 'Attachment is not destiny. Temperament matters, and later relationships can change the pattern. It is a tendency, not a verdict.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The Strange Situation',
          at: 1,
          intro: 'Come over to the one-way glass. Tomas is coding a reunion. We are going to sort what we see into Ainsworth\'s patterns.',
          steps: [
            {
              do: 'Watch the first baby\'s reunion',
              ask: 'The baby cried when her mother left. On her return she reached up, was held, calmed in a minute, and went back to play. Which pattern?',
              replies: ['Secure', 'Avoidant', 'Ambivalent'],
              right: 0,
              why: 'Distress at parting, active seeking of comfort and quick recovery with the caregiver as a safe base is the secure pattern.',
            },
            {
              do: 'Watch the second baby\'s reunion',
              ask: 'This baby barely reacted to the departure. When his father returned, he kept playing and looked away. Which pattern?',
              replies: ['Secure', 'Avoidant', 'Ambivalent'],
              right: 1,
              why: 'Little distress and turning away on reunion is avoidant. It can look calm, but heart-rate studies suggest these babies are stressed anyway.',
            },
            {
              do: 'Watch the third baby\'s reunion',
              see: 'This baby was very upset at the parting. On return she clung to her mother, cried, and also pushed away and arched her back. She stayed upset for a long time.',
            },
            {
              do: 'Name the third pattern',
              ask: 'Which pattern is the third baby showing?',
              replies: ['Secure', 'Avoidant', 'Ambivalent'],
              right: 2,
              why: 'Intense distress, clinging yet resisting comfort, and slow recovery is the ambivalent (resistant) pattern.',
            },
          ],
          record: 'In your own words: why do researchers watch the reunion instead of the separation?',
          after: 'The reunion shows whether the caregiver works as a safe base. That is the heart of attachment.',
        },
      },
      {
        say: 'Parenting styles. Diana Baumrind, and later Maccoby and Martin, sorted parents by warmth and by how much they expect and enforce.',
        board: {
          title: 'Four parenting styles',
          lines: [
            'Authoritative: warm AND firm, explains rules',
            'Authoritarian: strict, cold, "because I said so"',
            'Permissive: warm, few limits',
            'Neglectful: neither warm nor firm',
          ],
        },
      },
      { say: 'Authoritative parenting goes with the best outcomes in many U.S. studies, though culture and a child\'s temperament change the picture.' },
      {
        check: {
          ask: 'A mom says, "I know you\'re upset. Hitting is not okay. You can stomp your feet instead." Which style is this?',
          replies: ['Authoritarian', 'Permissive', 'Neglectful', 'Authoritative'],
          right: 3,
          why: 'She names the feeling, holds a firm limit, and explains. Warmth plus clear limits is the authoritative style.',
        },
      },
      {
        say: 'Now thinking. Piaget saw children as little scientists building ideas. His middle stages are the childhood years.',
        board: {
          title: 'Piaget, ages 2 to 12',
          lines: [
            'Preoperational (2 to 7): pretend play, egocentric',
            '  cannot yet "conserve" quantity',
            'Concrete operational (7 to 11): logic about real things',
            'Formal operational (about 12 on): abstract reasoning',
          ],
        },
      },
      { say: 'Conservation: pour water from a short wide glass into a tall thin one. A four-year-old says the tall one has more. A nine-year-old says same.' },
      { say: 'Lev Vygotsky added that children learn with others. His zone of proximal development is what a child can do with help but not yet alone.' },
      { say: 'Good help is scaffolding: support that fits the child and fades as she gets it. A parent holding the bike seat, then letting go, is the picture.' },
      {
        check: {
          ask: 'A teacher sets a puzzle just beyond what a girl can do alone, gives hints, then fewer hints, until she solves it. Which idea fits?',
          replies: ['Object permanence', 'Scaffolding in the zone of proximal development', 'Conservation', 'Authoritarian parenting'],
          right: 1,
          why: 'Support aimed just beyond current ability, then withdrawn as skill grows, is scaffolding within the zone of proximal development.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a secure attachment, and what would you do as a caregiver to build one?',
          look: ['responsive', 'comfort', 'safe base', 'notice', 'consistent', 'sensitive'],
          model: 'A secure attachment forms when a caregiver notices a child\'s needs and responds in a fairly consistent way, so the child learns she can count on comfort and uses the caregiver as a safe base.',
        },
      },
    ],
    recap: [
      'Attachment grows from responsive comfort, not just feeding. The Strange Situation shows secure, avoidant, ambivalent and disorganized patterns.',
      'The four parenting styles combine warmth and control. Authoritative is warm and firm.',
      'Piaget describes stages of thinking; Vygotsky stresses learning with help. Help that fits and then fades is called scaffolding.',
    ],
    words: [
      { term: 'attachment', means: 'a deep emotional bond between a child and a caregiver' },
      { term: 'secure attachment', means: 'a pattern where the child uses the caregiver as a safe base' },
      { term: 'authoritative', means: 'a parenting style that is warm and firm' },
      { term: 'preoperational stage', means: 'Piaget\'s stage of pretend play, ages about 2 to 7' },
      { term: 'conservation', means: 'knowing quantity stays the same when its shape changes' },
      { term: 'zone of proximal development', means: 'what a child can do with help but not yet alone' },
      { term: 'scaffolding', means: 'support that fits the child and fades as skill grows' },
    ],
    homework: {
      deed: 'Try the conservation task with a child, or write a scaffolding plan',
      how: 'With a parent\'s permission, try a child aged about 4 and one aged about 8 if you can. Pour equal juice into two matching glasses and have the child agree they are the same. Then, as the child watches, pour one into a tall thin glass and ask which has more. Write what each said and why. If no child is available, write a plan for how you would scaffold teaching a ten-year-old to tie shoes, step by step.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'psy201-3',
    title: 'Adolescence and identity',
    minutes: 13,
    goals: [
      'Describe the body, brain and sleep changes of adolescence',
      'Explain Erikson\'s identity crisis and Marcia\'s four statuses',
      'Place a moral argument at one of Kohlberg\'s levels',
    ],
    steps: [
      {
        say: "Adolescence is the stretch from childhood to adult life. In the U.S. it starts with puberty and ends when you are on your own. Who am I?",
        board: {
          title: 'PSY 201 · Lesson 3: Adolescence',
          lines: [
            'The body and the brain in transition',
            'Sleep, and why teens run late',
            'Identity: Erikson and Marcia',
            'Moral reasoning: Kohlberg',
          ],
        },
      },
      { say: 'Puberty starts with hormones. It usually begins somewhere between 8 and 14, a little earlier on average for girls. Timing varies a lot and is normal.' },
      { say: 'The brain is being rebuilt too. Reward and emotion systems ramp up early. The prefrontal cortex, for planning and control, matures into the twenties.' },
      { say: 'That gap helps explain why teens can be bold and sensitive to peers, even when they know the risks. It is a mismatch in timing, not a defect.' },
      { say: 'Teens also get sleepy later at night. Their body clock shifts. The American Academy of Pediatrics suggests 8 to 10 hours for ages 13 to 18.' },
      { say: 'That is why pediatric groups recommend middle and high schools start no earlier than 8:30 AM. Early starts mean many teens run short.' },
      {
        check: {
          ask: 'A 16-year-old falls asleep at 1 AM, and is groggy at a 7 AM class. What is the best explanation?',
          replies: [
            'Laziness',
            'A shifted body clock keeps her alert later at night',
            'Teens need less sleep than adults',
            'Her brain has stopped developing',
          ],
          right: 1,
          why: 'In adolescence the body clock shifts later, so falling asleep early is hard, and teens still need about 8 to 10 hours. An early alarm creates a sleep debt.',
        },
      },
      {
        say: 'Erik Erikson said each stage has a main task. For teens it is identity versus role confusion: working out who you are and what you value.',
        board: {
          title: 'Erikson: the teen task',
          lines: [
            'Identity versus role confusion',
            'Try out roles, friends, beliefs, goals',
            'Aim: a sense of who I am that holds together',
            'Not settled in a day; it can take years',
          ],
        },
      },
      { say: 'Erikson called this the identity crisis, meaning a turning point, not a disaster. Teens who explore, with support, tend to build a steadier self.' },
      {
        say: 'James Marcia refined it with two questions: have you explored options, and have you committed? The answers give four statuses.',
        board: {
          title: 'Marcia\'s identity statuses',
          lines: [
            'Diffusion: no exploring, no commitment',
            'Foreclosure: committed without exploring (chosen for you)',
            'Moratorium: exploring now, not yet committed',
            'Achievement: explored, then committed',
          ],
        },
      },
      { say: 'These are not a ladder you climb once. People move among them and revisit identity later. Jeffrey Arnett calls ages 18 to 25 "emerging adulthood".' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Which status?',
          prompt: 'Maya never considered other majors. Her parents always said she would be a nurse, so she enrolled in nursing without exploring. In Marcia\'s terms, what is her status? (one word)',
          answer: 'foreclosure',
          accept: ['foreclosed'],
          hints: [
            'She has a commitment but did not explore.',
            'The committed-without-exploring status begins with F.',
          ],
          solution: 'She has committed to nursing without exploring alternatives; the commitment came from her parents. Commitment without exploration is foreclosure.',
          after: 'Foreclosure. It can work out, or she may reopen the question later. Neither is a failure.',
        },
      },
      { say: 'Friends matter more now. Teens spend more time with peers and care more about what they think. That pull is part of growing up, not a flaw.' },
      {
        say: 'Lawrence Kohlberg studied moral reasoning by asking about dilemmas. What matters is the reason a person gives, not whether they say yes or no.',
        board: {
          title: 'Kohlberg\'s levels',
          lines: [
            'Preconventional: avoid punishment, get a reward',
            'Conventional: follow rules, please others, keep order',
            'Postconventional: principles such as life, fairness, rights',
            'Same answer can come from different levels',
          ],
        },
      },
      {
        lab: {
          title: 'The Heinz dilemma at the testing table',
          at: 2,
          intro: 'Come to the testing table. Dana volunteered for the moral dilemma study. A man\'s wife is dying and he cannot afford the drug. Should he steal it?',
          steps: [
            {
              do: 'Hear Dana\'s first reason',
              ask: 'Dana: "He should steal it, or he\'ll go to jail for letting her die." Which level is this?',
              replies: ['Preconventional', 'Conventional', 'Postconventional'],
              right: 0,
              why: 'The reason is about avoiding punishment to himself. Reasoning about consequences to oneself is preconventional.',
            },
            {
              do: 'Hear her second reason',
              ask: 'Dana: "A good husband takes care of his wife. People would expect it." Which level is this?',
              replies: ['Preconventional', 'Conventional', 'Postconventional'],
              right: 1,
              why: 'Meeting the expectations of others and the role of a good husband is conventional reasoning.',
            },
            {
              do: 'Hear her third reason',
              ask: 'Dana: "A life matters more than a property right, so stealing is justified." Which level is this?',
              replies: ['Preconventional', 'Conventional', 'Postconventional'],
              right: 2,
              why: 'Weighing principles, life against property, is postconventional. Notice that all three gave the same answer, yes, for different reasons.',
            },
            {
              do: 'Notice the criticism',
              see: 'Carol Gilligan argued that Kohlberg\'s scheme favored justice reasoning and under-valued care and relationships. Many researchers now treat both as part of mature judgment.',
            },
          ],
          record: 'In your own words: why does Kohlberg score the reason and not the answer?',
          after: 'Same answer, different reasons. That is what the stages measure.',
        },
      },
      {
        check: {
          ask: 'A teen says, "I do not know what I want yet, so I am trying a theater class, a coding club and a part-time job to find out." Which status?',
          replies: ['Foreclosure', 'Diffusion', 'Achievement', 'Moratorium'],
          right: 3,
          why: 'She is actively exploring and has not committed yet. That is moratorium, usually a healthy and common stage.',
        },
      },
      {
        note: {
          prompt: 'In your own words: where do you think you are with your own identity, such as major, values or career? What are you trying out?',
          example: 'I am in moratorium about my career. I am trying an internship and a club to see what fits before committing.',
        },
      },
    ],
    recap: [
      'Puberty brings hormonal and brain changes. The reward system matures before the prefrontal cortex, and teens\' body clocks shift later.',
      'Erikson said teens work on identity. Marcia\'s four statuses combine exploring and committing.',
      'Kohlberg judged the reasoning behind a moral answer: preconventional, conventional or postconventional.',
    ],
    words: [
      { term: 'puberty', means: 'the biological changes that bring sexual maturity' },
      { term: 'prefrontal cortex', means: 'the front of the brain for planning and self-control' },
      { term: 'identity', means: 'your sense of who you are and what you value' },
      { term: 'moratorium', means: 'exploring identity without having committed yet' },
      { term: 'foreclosure', means: 'committing to an identity without exploring' },
      { term: 'postconventional', means: 'moral reasoning based on principles' },
      { term: 'emerging adulthood', means: 'the years from about 18 to 25 of exploring adult roles' },
    ],
    homework: {
      deed: 'Write a one-page "who am I now" and mark your status',
      how: 'On one page, write what you value, what you are trying out, and one thing you have committed to. Then name which of Marcia\'s four statuses fits you in each of three areas: career, beliefs and relationships. Last, note one thing you could explore this month. Keep the page; re-read it in a year.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'psy201-4',
    title: 'Adulthood, aging and loss',
    minutes: 14,
    goals: [
      'Describe how mind and body change across adulthood',
      'Explain what research says about a good late life',
      'Describe how grief really works and how to support someone',
    ],
    steps: [
      {
        say: "Last stop on the lifespan. Adulthood is the longest stage, so we will treat it with respect. Plenty changes, and not all of it is loss.",
        board: {
          title: 'PSY 201 · Lesson 4: Adulthood and aging',
          lines: [
            'What changes in body and mind',
            'Erikson\'s adult tasks',
            'What makes a good late life',
            'Grief and how to help',
          ],
        },
      },
      { say: 'The body peaks in early adulthood, then changes slowly. Near vision tends to blur in the 40s. Hearing and reaction speed ease down over decades.' },
      { say: 'In the U.S. menopause comes at about 51 on average. It is a normal change, and its symptoms and their timing vary a lot between women.' },
      {
        say: 'The mind does not simply decline. Two kinds of intelligence follow different paths, and the difference is worth remembering.',
        board: {
          title: 'Two kinds of thinking',
          lines: [
            'Fluid: speed, new puzzles, working memory',
            '  rises to young adulthood, then slowly falls',
            'Crystallized: vocabulary, knowledge, experience',
            '  holds steady or grows well into old age',
          ],
        },
      },
      {
        say: 'Erikson gave adults big tasks. Young adults: intimacy versus isolation. Midlife: generativity versus stagnation, meaning care for the next generation.',
        board: {
          title: 'Erikson across adulthood',
          lines: [
            'Young adult: intimacy vs. isolation (close bonds)',
            'Midlife: generativity vs. stagnation (give back)',
            'Late life: integrity vs. despair (accept my life)',
            'Generativity: parenting, mentoring, building, teaching',
          ],
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Fast hands, deep vocabulary',
          at: 2,
          intro: 'Come to the testing table. Dana is helping with a study that gives two tasks, a speed task and a vocabulary task, to young and older adults.',
          steps: [
            {
              do: 'Time the symbol-matching task',
              see: 'You match symbols to digits against the clock. In a typical result, a 22-year-old finishes noticeably more items than a retired 70-year-old.',
            },
            {
              do: 'Score the vocabulary task',
              see: 'You score definitions of 40 uncommon words. In a typical result, the 70-year-old matches or beats the 22-year-old.',
            },
            {
              do: 'Interpret the pattern',
              ask: 'What do the two results show together?',
              replies: ['Fluid ability slows with age while crystallized knowledge holds or grows', 'Older adults lose all mental skills', 'Young adults have better vocabulary'],
              right: 0,
              why: 'Speeded, novel tasks draw on fluid ability, which declines gradually. Vocabulary draws on crystallized knowledge, which is built over a lifetime.',
            },
            {
              do: 'Think about what slows an older worker',
              ask: 'An older accountant is slower to learn new software but spots errors fast. Why?',
              replies: ['Dementia', 'Fluid slows, but crystallized experience helps her spot errors', 'She stopped caring'],
              right: 1,
              why: 'Learning new software strains fluid ability, but years of experience, crystallized knowledge, speeds pattern spotting. Slowing is not dementia.',
            },
          ],
          record: 'In your own words: what is one thing that gets better with age, and one that gets harder?',
          after: 'Aging trades speed for experience. Employers who get that hire older workers well.',
        },
      },
      { say: 'Work and purpose matter too. Many people find midlife is when they are most productive, and retirement is a big identity shift, good or hard.' },
      { say: 'Dementia is not normal aging. It is a loss of memory and thinking big enough to disrupt daily life. Alzheimer\'s disease is the most common cause.' },
      { say: 'What makes a good late life? The Harvard Study of Adult Development has followed people since 1938. Good relationships predict health and happiness.' },
      { say: 'Laura Carstensen\'s socioemotional selectivity theory: as time feels shorter, people focus on close ties and meaning, and many get happier.' },
      {
        check: {
          ask: 'A 78-year-old stops chasing new acquaintances and spends her days with a few close friends and family. Which idea fits?',
          replies: ['Emotional goals take priority as time feels limited', 'Identity diffusion', 'Stagnation', 'Object permanence'],
          right: 0,
          why: 'Socioemotional selectivity theory says that when time feels limited, people prioritize emotionally meaningful relationships over new ones. It is a choice, not a loss.',
        },
      },
      {
        say: 'Now loss. Elisabeth Kubler-Ross described five feelings of dying people: denial, anger, bargaining, depression and acceptance.',
        board: {
          title: 'Grief: what research says',
          lines: [
            'The five feelings were not a fixed order',
            'Grief comes in waves, and every person is different',
            'Dual process: moving back and forth between loss and daily life',
            'Most people cope without long-term trouble',
            'Some have lasting, disabling grief and need support',
          ],
        },
      },
      { say: 'Her five feelings are not stages everyone passes through in order. Mourners rarely follow a script, and nothing is wrong with you if you skip one.' },
      { say: 'Prolonged grief disorder joined the DSM, the U.S. diagnostic manual, in 2022. In adults it means intense, disabling grief a year or more after a loss.' },
      {
        check: {
          ask: 'A man whose wife died three weeks ago laughs one hour and weeps the next. What should you conclude?',
          replies: ['He is in denial', 'Something is wrong with him', 'Grief often comes in waves, so this is normal', 'He must move on faster'],
          right: 2,
          why: 'Grief is not steady. People move between feeling the loss and turning to daily tasks, laughing at one moment and crying at another.',
        },
      },
      {
        code: {
          title: 'What to say to someone grieving',
          kind: 'write',
          prompt: 'A friend\'s father just died. Write 3 to 5 sentences you could say: say you are sorry, be specific about one way you can help, and avoid cliches.',
          starter: 'At least he lived a long life, and everything happens for a reason.',
          tests: [
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'At least 30 words', words: [30, null] },
            { name: 'Says you are sorry', uses: 'sorry', flags: 'i' },
            { name: 'Offers a specific help', uses: 'bring|call|come|drive|stop by|sit with|listen|dinner|walk|errand', flags: 'i' },
            { name: 'No cliches', lacks: 'at least (he|she|they|it|you)|everything happens for a reason|time heals|move on|in a better place|would want you|I know how you feel', flags: 'i' },
          ],
          hints: [
            'Start plainly: "I am so sorry about your dad." Do not look for a silver lining.',
            'Make one real, small offer, like bringing dinner Thursday or sitting with them, instead of "let me know if you need anything".',
          ],
          solution: 'I am so sorry about your dad. I do not have the right words, but I am here. I would like to bring dinner on Thursday, and I can sit with you or just listen. You do not have to answer; I will check in again next week.',
          review: 'The professor looks for a plain condolence, no cliche or silver lining, one specific, doable offer, and no pressure on the friend to reply.',
          after: 'Plain, specific and patient. That kind of support tends to help more than advice does.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one thing you want to be true about your own late life, and one thing you could do now to move toward it.',
          example: 'I want close friends around me. I could keep a weekly call with my oldest friend, since relationships take upkeep.',
        },
      },
    ],
    recap: [
      'Body and fluid ability slow gradually, while crystallized knowledge holds or grows. Dementia is not normal aging.',
      'Erikson\'s adult tasks are intimacy, generativity and integrity. Close relationships are among the best predictors of a good late life.',
      'Grief has no fixed stages. It comes in waves, most people cope, and specific, steady support helps.',
    ],
    words: [
      { term: 'fluid intelligence', means: 'speed and problem solving with new material' },
      { term: 'crystallized intelligence', means: 'knowledge and skills built over a lifetime' },
      { term: 'generativity', means: 'concern for guiding and giving to the next generation' },
      { term: 'dementia', means: 'a serious decline in memory and thinking that disrupts daily life' },
      { term: 'socioemotional selectivity', means: 'choosing meaningful goals and people as time feels short' },
      { term: 'grief', means: 'the pain and adjustment that follow a loss' },
      { term: 'prolonged grief disorder', means: 'intense grief that stays disabling a year or more after a loss' },
    ],
    homework: {
      deed: 'Interview someone over 65 about what they know now',
      how: 'Ask a grandparent, neighbor or older coworker for 20 minutes. Ask: What do you know now that you wish you knew at 20? What relationships matter most? What has gotten easier with age, and what harder? Take notes, thank them, and write one paragraph tying what they said to fluid versus crystallized ability or to generativity.',
    },
  },
  // ───────────────────────────────────────────── Lesson 5
  {
    id: 'psy201-5',
    title: 'Watching and counting behavior',
    minutes: 12,
    goals: [
      'Write an operational definition of a behavior anyone could count',
      'Tally behavior and work out how well two observers agree',
      'Spot the ways an observer\'s expectations bend what is recorded',
    ],
    steps: [
      {
        say: 'Welcome to unit two. First you learned what children do. Now you practice. We start with the skill every study needs: watching and counting.',
        board: {
          title: 'PSY 201 · Lesson 5: Watching and counting',
          lines: [
            'Turn a vague idea into something countable',
            'Three ways to record behavior',
            'How much do two observers agree?',
            'How expectations sneak into notes',
          ],
        },
      },
      { say: 'Say a note reads, "The toddler was sharing nicely." That is a feeling, not a measurement. Two people could read the same scene and disagree about it.' },
      {
        say: 'The fix is an operational definition. It says what you can see or hear, so that any two people would count the same events.',
        board: {
          title: 'Operational definition',
          lines: [
            'Describe what can be seen or heard',
            'Vague: "is aggressive"',
            'Clear: "hits, kicks or shoves another child"',
            'Test: would a stranger count it the same way?',
          ],
        },
      },
      { say: 'Tomas, behind the glass, counts sharing. His definition: a child hands a toy to another child, or holds one out and the other child takes it.' },
      {
        check: {
          ask: 'Which is an operational definition of "crying" for a nursery study?',
          replies: [
            'The baby is upset and unhappy',
            'The baby makes a loud, sustained sound with a tight face for 3 seconds or more',
            'The baby seems to want something',
            'The baby is having a bad day',
          ],
          right: 1,
          why: 'Only the second describes something you can see and hear, with a clear cutoff. The others are guesses about feelings that two observers would read differently.',
        },
      },
      {
        say: 'Next, how to record. The method should fit the behavior.',
        board: {
          title: 'Ways to record',
          lines: [
            'Event count: how many times it happened',
            'Duration: how long it lasted',
            'Interval: in each 10-second window, yes or no',
            'Short, clear acts: count. Long acts: time.',
            'Busy scenes with many acts: use intervals',
          ],
        },
      },
      { say: 'Hitting happens in a flash, so you count events. Crying can last minutes, so you time it. A crowded playground is easiest in 10-second intervals.' },
      { say: 'Test any new definition on a short sample first. Two minutes of video will show you the cases you did not think of.' },
      {
        check: {
          ask: 'You want to know how long a toddler stays absorbed in one puzzle. Which recording method fits best?',
          replies: ['Event count', 'Duration', 'A feeling rating', 'Counting only the first minute'],
          right: 1,
          why: 'The question is how long, so you time it. An event count would only tell you how many puzzles were started.',
        },
      },
      {
        lab: {
          title: 'Count the sharing behind the glass',
          at: 1,
          intro: 'Come to the one-way glass. Tomas and I are recording a play session. You will count with the definition on the card and compare with him.',
          steps: [
            {
              do: 'Watch the first minute of play',
              see: 'A boy hands a block to a girl. A girl holds a truck out and the boy turns away. Another girl pulls a doll out of a boy\'s hands.',
            },
            {
              do: 'Decide which events count',
              ask: 'Using the card, which event is a share?',
              replies: ['The boy handing the block to the girl', 'The girl holding out the truck that was refused', 'The girl pulling the doll away'],
              right: 0,
              why: 'The block was handed over. The truck was held out but not taken, and pulling the doll away is taking, not sharing.',
            },
            {
              do: 'Compare your tally with Tomas',
              see: 'After five minutes you counted 9 shares and Tomas counted 7. Together you find you disagreed on two moments when a toy was held out and the child hesitated.',
            },
            {
              do: 'Repair the definition',
              ask: 'What is the best fix?',
              replies: [
                'Say a held-out toy counts only if the other child takes it',
                'Count every offer as a share',
                'Let each observer decide for themselves',
              ],
              right: 0,
              why: 'A sharper rule removes the judgment call. Letting everyone decide, or counting everything, would keep the disagreement alive.',
            },
          ],
          record: 'In your own words: why must two observers share one definition before they count?',
          after: 'Disagreement is information. It told you the definition was too loose.',
        },
      },
      {
        say: 'Now put a number on agreement. Two observers record the same session, interval by interval, and you count how often they match.',
        board: {
          title: 'Percent agreement',
          lines: [
            'Agreements ÷ total intervals × 100',
            'Every interval counts, yes-yes and no-no alike',
            '17 matches in 20 intervals = 85%',
            'Many researchers aim for 80% or better',
          ],
        },
      },
      {
        solve: {
          title: 'Observer agreement',
          prompt: 'Two observers each marked 25 ten-second intervals for "child shares a toy." They gave the same mark in 20 intervals. What is their percent agreement?',
          answer: 80,
          unit: 'percent',
          accept: ['80%'],
          hints: ['Divide the matching intervals by all intervals.', '20 ÷ 25 = 0.8, then multiply by 100.'],
          solution: '20 matches ÷ 25 intervals = 0.80, so 80% agreement. That meets the common aim of 80% or better.',
          after: 'Exactly 80 percent. Right at the line most researchers want.',
        },
      },
      { say: 'Below 80 percent, do not average the two counts and move on. Tighten the definition, train the observers, and try again.' },
      { say: 'Write the date, time and place on every record. Without them a count is just a number, and nobody can check it later.' },
      {
        say: 'Last, a quiet problem: expectation. Observers who know what a researcher hopes to find tend to count more of it, without meaning to.',
        board: {
          title: 'Keeping bias out',
          lines: [
            'Observers who do not know the hypothesis',
            'Record first, interpret later',
            'Write exact words, not summaries',
            'Video lets you re-watch and recount',
          ],
        },
      },
      {
        check: {
          ask: 'A researcher thinks boys are more aggressive and tells the observers so. What is the best fix?',
          replies: [
            'Tell them again to be careful',
            'Use observers who do not know the hypothesis',
            'Let the researcher watch alongside',
            'Count only the most obvious acts',
          ],
          right: 1,
          why: 'Blind observers cannot count what they expect to see. Telling people to be careful does not remove the pull of an expectation they hold.',
        },
      },
      { say: 'This works outside a lab too. A parent, teacher or manager who writes down what happened, instead of what it meant, sees more clearly.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Rewrite a note as an observation',
          kind: 'write',
          prompt: 'This note judges instead of describing: "Mia was being aggressive and mean at snack time." Rewrite it as two to five sentences of what could be seen and heard, including how often.',
          starter: 'Mia was being aggressive and mean at snack time.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'At least 20 words', words: [20, 80] },
            { name: 'No feeling labels', lacks: '\\b(aggressive|mean|angry|upset|naughty|bad|rude|happy|sad)\\b', flags: 'i' },
            { name: 'Names an act you could see', uses: '\\b(grabbed|took|pushed|shoved|hit|yelled|said|pulled|snatched)\\b', flags: 'i' },
            { name: 'Says how often', uses: '(\\d|once|twice|three times)' },
          ],
          hints: [
            'Ask: what did Mia actually do with her hands or voice?',
            'Write the act, the words she said and what the other child did. Then add how many times.',
          ],
          solution: 'At snack time Mia grabbed a cup out of Leo\'s hand and said "Mine!" in a loud voice. Leo let go and walked to another table. She did this twice in five minutes.',
          review: 'Look for observable acts, exact words and a count, and no labels such as aggressive or mean.',
          after: 'Now a stranger could read your note and picture the scene without your opinion in it.',
        },
      },
      {
        note: {
          prompt: 'Pick a behavior you would like to count in real life. Write an operational definition for it.',
          example: 'Phone checks: I pick up my phone and unlock the screen. Pulling it from my pocket without unlocking does not count.',
        },
      },
    ],
    recap: [
      'An operational definition names what can be seen or heard, so any two people count the same events.',
      'Count short acts, time long ones, and use intervals for busy scenes.',
      'Percent agreement is matches divided by intervals. Below about 80 percent, fix the definition.',
      'Observers who know the hypothesis tend to see it, so use blind observers and record facts before meaning.',
    ],
    words: [
      { term: 'operational definition', means: 'a description of a behavior in terms anyone could observe and count' },
      { term: 'event count', means: 'recording how many times a short behavior happens' },
      { term: 'duration recording', means: 'timing how long a behavior lasts' },
      { term: 'interval recording', means: 'marking whether a behavior happened in each short time window' },
      { term: 'percent agreement', means: 'how often two observers gave the same mark, as a percent' },
      { term: 'observer bias', means: 'seeing what you expect because of what you know or hope' },
    ],
    homework: {
      deed: 'Define a behavior, count it twice in a video, and compare with a friend',
      how: '1. Pick a short public video of children playing, or a clip of any people interacting, about 5 minutes long.\n2. Choose one behavior (sharing, laughing, pointing). Write an operational definition in one sentence.\n3. Mark each 10-second interval yes or no on a sheet of paper.\n4. Give a friend your definition only, not your result, and have them mark the same video.\n5. Work out percent agreement. If it is under 80%, rewrite the definition.\n6. Keep the sheet with both marks and the final number.',
    },
  },
  // ───────────────────────────────────────────── Lesson 6
  {
    id: 'psy201-6',
    title: 'Milestones are ranges, not deadlines',
    minutes: 12,
    goals: [
      'Read a milestone checklist without treating it as a pass or fail test',
      'Work out a premature baby\'s corrected age',
      'Tell when a pattern is worth raising with a professional, and how to say it',
    ],
    steps: [
      {
        say: 'Today is one of the most useful skills in this course: reading a milestone chart calmly. Parents get these charts and often panic. You will not.',
        board: {
          title: 'PSY 201 · Lesson 6: Milestones',
          lines: [
            'What the checklists really say',
            'Corrected age for babies born early',
            'Patterns that are worth a call',
            'How to say it to a worried parent',
          ],
        },
      },
      {
        say: 'In the U.S., the CDC publishes milestone checklists. Each lists skills that at least 75 percent of children can do by that age.',
        board: {
          title: 'CDC milestone checklists',
          lines: [
            'Checkpoints: 2, 4, 6, 9, 12, 15, 18, 24, 30 months',
            'Then ages 3, 4 and 5 years',
            'Skills 75% or more of children show by then',
            'Free: the Milestone Tracker app and printable lists',
          ],
        },
      },
      { say: 'Read that number again. A skill listed for 12 months is one that most children have, but some typical children are still working on it that day.' },
      { say: 'Use the lists to look, not to test. Watch a child in ordinary play. Do not quiz her or drill her for a skill.' },
      {
        check: {
          ask: 'A 12-month-old is not waving bye-bye yet, but babbles, crawls and reaches. What is the best response?',
          replies: [
            'Note it, watch the other skills, and mention it at the next checkup',
            'Decide the child has a disorder',
            'Ignore it forever',
            'Buy flash cards and drill waving',
          ],
          right: 0,
          why: 'One missed skill among many met is common. Note it and keep watching. Drilling or diagnosing a single skill would be an overreaction.',
        },
      },
      {
        say: 'What should make you act is a pattern, not a single item.',
        board: {
          title: 'When to ask the doctor',
          lines: [
            'Several skills missed in the same area',
            'A skill the child once had is gone (regression)',
            'You, or someone close to the child, are worried',
            'Ask early. Do not "wait and see" on a hunch.',
          ],
        },
      },
      { say: 'Notice who decides: a pediatrician or a trained specialist. Your job is to notice and ask. It is never to diagnose.' },
      { say: 'Many children are strong in one area and slower in another. That is common, and it is why we look at the whole picture.' },
      {
        say: 'One adjustment matters for babies born early. For milestones, compare them with their corrected age.',
        board: {
          title: 'Corrected age',
          lines: [
            'Age since birth minus the weeks born early',
            'Born 8 weeks early, now 24 weeks old',
            '24 − 8 = 16 weeks corrected',
            'Usually used until about age 2',
          ],
        },
      },
      {
        solve: {
          title: 'Corrected age',
          prompt: 'A baby was born 10 weeks early. She is now 30 weeks old counted from her birthday. What is her corrected age?',
          answer: 20,
          unit: 'weeks',
          hints: ['Take the weeks born early away from her age.', '30 − 10 = 20.'],
          solution: 'Corrected age = age since birth minus weeks early = 30 − 10 = 20 weeks. Judge her milestones against a 20-week-old.',
          after: 'Twenty weeks. Her milestones are judged against that age, not 30 weeks.',
        },
      },
      {
        lab: {
          title: 'The hidden toy at three ages',
          at: 0,
          intro: 'Come to the demonstration table. We will hide a toy while babies of different ages watch, and read what we see against the chart.',
          steps: [
            {
              do: 'Hide the toy from a 4-month-old',
              see: 'She watches the cloth for a moment, then looks at the lights. She does not reach.',
            },
            {
              do: 'Read the 4-month result',
              ask: 'She did not search. Is that a concern?',
              replies: ['No, searching is not expected at 4 months', 'Yes, she is delayed', 'Yes, she will never search'],
              right: 0,
              why: 'Searching for hidden things grows later, around 8 to 12 months. At 4 months, not searching is expected.',
            },
            {
              do: 'Hide the toy from a 10-month-old',
              see: 'He ignores the cloth. His father says he also rarely babbles or plays peekaboo.',
            },
            {
              do: 'Decide the next step',
              ask: 'What is the sensible next step?',
              replies: [
                'Tell his parents what you saw and suggest asking the pediatrician',
                'Tell them he has a disorder',
                'Wait until he is five',
              ],
              right: 0,
              why: 'Several skills are missing together, which is a pattern worth a professional look. You describe and refer. You do not label.',
            },
            {
              do: 'Check the first baby again',
              ask: 'The 4-month-old was born 8 weeks early. Which age should her skills be compared with?',
              replies: ['About 2 months, her corrected age', '4 months', '6 months'],
              right: 0,
              why: 'Subtract the 8 weeks (about 2 months) from 4 months and compare her with a 2-month-old.',
            },
          ],
          record: 'In your own words: what makes a missed milestone a worry instead of a normal variation?',
          after: 'A pattern, a lost skill, or a worried parent. One missing item alone rarely is.',
        },
      },
      {
        say: 'How you say this matters. Describe what you saw, ask what the parent sees, and name a next step. Leave out what it means.',
        board: {
          title: 'Say it kindly and plainly',
          lines: [
            'Start: "I noticed…" and say what you saw',
            'Ask: "Have you seen that at home?"',
            'Offer: "It is worth asking her doctor."',
            'Avoid: labels, comparisons, "I think he has…"',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is best for a worried aunt to say to her sister?',
          replies: [
            'Your son is clearly behind.',
            'I noticed he does not turn when we call. Have you seen that? Maybe ask his doctor.',
            'Every child is different, so forget it.',
            'He probably has a hearing problem.',
          ],
          right: 1,
          why: 'It states a fact, asks a question and suggests a next step. The others label, guess a cause or wave away a real concern.',
        },
      },
      { say: 'Help exists early. In the U.S., a parent of a child under 3 can call the state\'s Early Intervention program directly. The evaluation is free.' },
      { say: 'At checkups, pediatricians also use short screening questionnaires. A parent can ask for one at any visit.' },
      { say: 'Waiting does not help most of the time. Early support works best early, and a clean result costs nothing but an afternoon.' },
      {
        explain: {
          ask: 'A friend panics because her baby has not met one milestone on the chart. Explain in your own words what to tell her.',
          look: ['range', 'pattern', 'most', 'pediatrician', 'ask'],
          model: 'The chart lists skills most children show by that age, so some typical children are still working on them. One missed skill is not a diagnosis. Watch for several missed skills in one area, a lost skill, or your own worry, and then ask the pediatrician.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'CDC milestones are skills 75 percent or more of children show by an age, so they are ranges, not deadlines.',
      'For a baby born early, subtract the weeks early and judge milestones by the corrected age.',
      'Act on a pattern, a lost skill or your own worry. Describe what you saw and suggest asking the doctor.',
      'In the U.S., a family can ask Early Intervention for a free evaluation of a child under 3.',
    ],
    words: [
      { term: 'milestone', means: 'a skill most children show by a certain age' },
      { term: 'corrected age', means: 'age counted from the due date instead of the birth date' },
      { term: 'regression', means: 'losing a skill a child once had' },
      { term: 'preterm', means: 'born before 37 weeks of pregnancy' },
      { term: 'Early Intervention', means: 'a U.S. program of services for children from birth to age 3' },
    ],
    homework: {
      deed: 'Write a one-page plain-words guide to one milestone age',
      how: '1. Open the CDC milestone checklist for one age (the 12-month or 24-month list works well).\n2. Rewrite the skills in your own plain words, grouped by how the child talks, moves, plays and thinks.\n3. Add a box: "Worth asking the doctor about" listing a lost skill and two or three missed patterns from the list.\n4. Add one example of corrected age with your own numbers.\n5. Add the source and the date you read it.\n6. Save it as a page you could hand to a friend.',
      link: 'https://www.cdc.gov/act-early/',
    },
  },
  // ───────────────────────────────────────────── Lesson 7
  {
    id: 'psy201-7',
    title: 'Matching a case to a theory',
    minutes: 12,
    goals: [
      'Choose the theory that best fits a short real-life case',
      'Point to the evidence in the case and say what the theory misses',
      'Write a short case analysis with a claim, evidence and a limit',
    ],
    steps: [
      {
        say: 'You have met the major theories. Practice means using them. A theory is a tool, and a good analyst picks the right tool for the question.',
        board: {
          title: 'PSY 201 · Lesson 7: Cases and theories',
          lines: [
            'Which tool fits which question?',
            'A five-step method for any case',
            'Worked cases, then yours',
            'What every theory leaves out',
          ],
        },
      },
      {
        say: 'First, what each tool is for. You know all of these from unit 1.',
        board: {
          title: 'Five tools, five questions',
          lines: [
            'Piaget: how is this child\'s thinking built?',
            'Vygotsky: what can she do with help?',
            'Attachment: how secure is the bond?',
            'Parenting styles: how are limits set?',
            'Erikson and Marcia: who is this person becoming?',
          ],
        },
      },
      {
        say: 'Here is the method for any case. Go in order, and do not skip step five.',
        board: {
          title: 'The case method',
          lines: [
            '1. What did the person actually do or say?',
            '2. What is the question: thinking, bond, help, limits, identity?',
            '3. Choose a theory',
            '4. Point to evidence in the case',
            '5. Say what the theory does not explain',
          ],
        },
      },
      { say: 'A worked case. A four-year-old clings to her dad in the preschool doorway, cries, then plays happily ten minutes after he leaves.' },
      { say: 'The question is about the bond. Distress at parting and quick recovery fits secure attachment. What it does not tell us is what home is like.' },
      { say: 'Notice step one. We described what she did before choosing a theory. Skipping that is how people squeeze a case into a favorite idea.' },
      { say: 'Now try two on your own. Name the question first, then pick the tool, then check your answer against the evidence.' },
      {
        check: {
          ask: 'A seven-year-old insists a flattened ball of clay holds less than the round one. Which theory fits best?',
          replies: ['Parenting styles', 'Piaget, conservation', 'Marcia, foreclosure', 'Kohlberg, postconventional'],
          right: 1,
          why: 'Thinking that the quantity changed when only the shape did is the conservation task. Many seven-year-olds are just reaching that skill.',
        },
      },
      {
        check: {
          ask: 'A girl cannot finish a puzzle alone, but with her mother\'s hints she can. Which idea fits best?',
          replies: ['Object permanence', 'Zone of proximal development with scaffolding', 'Moratorium', 'Strange Situation'],
          right: 1,
          why: 'Doing with help what she cannot yet do alone is her zone of proximal development. The hints are the scaffolding.',
        },
      },
      { say: 'Step five is where thinking gets honest. Piaget often underestimated young children. Erikson\'s stages are loose descriptions, not strict rules.' },
      { say: 'Culture matters too. Attachment behaviors and parenting norms vary. A pattern that looks odd in one place can be ordinary in another.' },
      { say: 'And be careful about blame. A theory describes a pattern. It does not prove that one parent or teacher caused it.' },
      { say: 'Read the next case through once and list her actions before you pick a theory. Actions first, labels last.' },
      {
        say: 'Now you try on a teenager. Remember Marcia: identity can be explored without yet being committed to.',
        board: {
          title: 'Case: Jo, age 16',
          lines: [
            'Changes her look every month',
            'Quit the soccer team in the spring',
            'Says she has no idea what she wants to do',
            'Her parents are worried',
          ],
        },
      },
      {
        check: {
          ask: 'Which description of Jo fits Marcia best, and why?',
          replies: [
            'Foreclosure: she took on her parents\' plan',
            'Moratorium: she is exploring and has not committed yet',
            'Achievement: she has explored and chosen',
            'Diffusion: no exploring and no commitment',
          ],
          right: 1,
          why: 'Active exploring without commitment is a moratorium. It is a normal, even healthy, step for a 16-year-old.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the case analysis',
          kind: 'write',
          prompt: 'Write three to six sentences analyzing Jo. Name a theory, give evidence from the case, and say one thing the theory cannot tell you about her.',
          starter: 'Jo is a teenager and is going through a phase.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 45 and 140 words', words: [45, 140] },
            { name: 'Names a theory or theorist', uses: '(Erikson|Marcia)', flags: 'i' },
            { name: 'Uses the theory\'s terms', uses: '(moratorium|identity|role confusion|exploration|exploring)', flags: 'i' },
            { name: 'Points to evidence from the case', uses: '(look|soccer|team|no idea|worried)', flags: 'i' },
            { name: 'Says what it cannot tell us', uses: '(does not|doesn\'t|cannot|can\'t|would need|not tell)', flags: 'i' },
          ],
          hints: [
            'Start with the claim: which theory fits Jo, and what is her status?',
            'Then use two details: the changing look, the quit team, or her words.',
            'End with one limit, such as not knowing why or how long.',
          ],
          solution: 'Marcia\'s idea of a moratorium fits Jo best. She is exploring identity without a commitment yet, as shown by her changing look, the soccer team she quit and her saying she has no idea what she wants. The theory does not tell us why she quit or how long this will last. We would need to ask Jo and watch over time.',
          review: 'Look for a named theory, two specific details from the case, and an honest limit.',
          after: 'Claim, evidence, limit. You can use that three-part shape on any case.',
        },
      },
      {
        note: {
          prompt: 'Think of someone you know. Which tool from today fits them best right now, and what does it leave out?',
          example: 'My cousin, 19, is in a moratorium: new job, new city, no plan. It does not tell me whether he is happy.',
        },
      },
    ],
    recap: [
      'Pick the tool by the question: thinking, help, bond, limits or identity.',
      'Follow the case method: what happened, what question, which theory, evidence, and what the theory misses.',
      'Every theory has limits, and culture and context change what a behavior means.',
      'A good case analysis has a claim, evidence from the case, and an honest limit.',
    ],
    words: [
      { term: 'case analysis', means: 'using a theory to explain a real situation, with evidence' },
      { term: 'scaffolding', means: 'help matched to what a learner can almost do alone' },
      { term: 'moratorium', means: 'exploring identity without having committed to one yet' },
      { term: 'evidence', means: 'details from the case that support your claim' },
      { term: 'limitation', means: 'something a theory or study cannot explain' },
    ],
    homework: {
      deed: 'Analyze three real cases with the five-step method',
      how: '1. Choose three people or characters at different ages: a child, a teen, an adult. Use real people you know (names changed), or a film or show.\n2. For each, write what they actually did or said in two lines.\n3. Name the question, choose a theory, give two pieces of evidence, and say one thing the theory leaves out.\n4. Put the three cases in a table with those five columns.\n5. Underline the evidence in each row.\n6. Keep the page.',
    },
  },
  // ───────────────────────────────────────────── Lesson 8
  {
    id: 'psy201-8',
    title: 'Reading development research',
    minutes: 13,
    goals: [
      'Tell a cross-sectional study from a longitudinal one and name the weakness of each',
      'Spot a cohort effect and attrition in a described study',
      'Question a headline about children or aging before you believe it',
    ],
    steps: [
      {
        say: 'Headlines say things like, "Teens today are lonelier," or "Aging slows the brain." Today you learn to ask how anyone could know.',
        board: {
          title: 'PSY 201 · Lesson 8: Reading research',
          lines: [
            'Two designs: different ages, or the same people',
            'Cohort effects and attrition',
            'Correlation is not cause',
            'Five questions for any headline',
          ],
        },
      },
      {
        say: 'Developmental researchers have a special problem. Time itself is the thing they study, and you cannot assign it. So they use two main designs.',
        board: {
          title: 'Two designs',
          lines: [
            'Cross-sectional: different ages, tested once',
            'Quick and cheap, but mixes age with era',
            'Longitudinal: the same people, tested again and again',
            'Slow and costly. People drop out (attrition)',
          ],
        },
      },
      { say: 'The era problem is the cohort effect. People born in different years grew up with different schools and technology, and that can explain a gap.' },
      {
        check: {
          ask: 'A study tests 20-year-olds and 70-year-olds once on a tablet game. The older group scores lower. What is the best caution?',
          replies: [
            'The older group may simply be less used to tablets, which is a cohort effect',
            'Older people are always slower',
            'The study is longitudinal',
            'Nothing can be learned',
          ],
          right: 0,
          why: 'Different birth years have different experience with tablets, so age and cohort are mixed together. That does not mean nothing can be learned, only that the cause is unclear.',
        },
      },
      { say: 'K. Warner Schaie\'s Seattle Longitudinal Study did both: it followed people and added new groups of the same ages. That helps separate age from cohort.' },
      { say: 'Longitudinal studies have their own trap. Those who drop out are often sicker or busier, so the people who remain can look healthier than the start.' },
      {
        solve: {
          title: 'How many were lost?',
          prompt: 'A study begins with 400 participants. Ten years later 260 remain. What percent of the starting group has dropped out?',
          answer: 35,
          unit: 'percent',
          accept: ['35%'],
          hints: ['First find how many dropped out: 400 − 260.', '140 ÷ 400 = 0.35.'],
          solution: '400 − 260 = 140 lost. 140 ÷ 400 = 0.35, so 35% dropped out. With that much attrition, ask who left and whether the rest still represent the start.',
          after: 'Thirty-five percent. That is a lot to lose from a long study.',
        },
      },
      {
        lab: {
          title: 'Speed and vocabulary at three ages',
          at: 2,
          intro: 'Come to the testing table. Today three volunteers each do a speed task and a vocabulary task. We will see what the results can and cannot say.',
          steps: [
            {
              do: 'Run the speed task for all three',
              see: 'A 25-year-old finishes in 32 seconds, a 45-year-old in 38 seconds and a 70-year-old in 51 seconds.',
            },
            {
              do: 'Run the vocabulary task for all three',
              see: 'Scores out of 60: the 25-year-old gets 41, the 45-year-old 46, and the 70-year-old 52.',
            },
            {
              do: 'Name the design',
              ask: 'Which design is this, and what can you NOT claim?',
              replies: [
                'Cross-sectional: you cannot say the 25-year-old will slow to 51 seconds',
                'Longitudinal: you proved aging slows everyone',
                'An experiment: age caused the scores',
              ],
              right: 0,
              why: 'Different people were tested once, so it is cross-sectional. Three people also cannot show how any one of them will change.',
            },
            {
              do: 'Plan a better study',
              ask: 'To learn whether one person slows with age, what would you do?',
              replies: [
                'Test the same people again over many years',
                'Test more 25-year-olds today',
                'Ask people how fast they feel',
              ],
              right: 0,
              why: 'Following the same people over time shows change within a person, though you would then need to watch for attrition.',
            },
          ],
          record: 'In your own words: what would a bigger, better study of this need?',
          after: 'The pattern matches what you learned: speed falls with age while vocabulary holds up or grows. Three people only suggest it, though.',
        },
      },
      {
        say: 'One more trap. If two things go together, that does not mean one causes the other.',
        board: {
          title: 'Correlation is not cause',
          lines: [
            'Family dinners go with better school grades',
            'Dinners may help, or grades may help dinners',
            'Or a third thing explains both: a calm home',
            'Only an experiment can settle cause',
          ],
        },
      },
      {
        check: {
          ask: 'A headline says children with more screen time have smaller vocabularies. What can you NOT conclude from this alone?',
          replies: [
            'That the two are related in this group',
            'That screens caused the smaller vocabularies',
            'That more research would help',
            'That the study had limits',
          ],
          right: 1,
          why: 'The link is only an association. Family time, income or sleep could explain both. Cause needs a different design.',
        },
      },
      {
        say: 'So here are five questions to ask of any headline. You can run them in two minutes.',
        board: {
          title: 'Five questions for a headline',
          lines: [
            'Who was studied, and how many?',
            'Same people over time, or different ages once?',
            'Could something else explain it?',
            'Was it tested, or only observed?',
            'Has anyone repeated it?',
          ],
        },
      },
      { say: 'Only an experiment, where chance decides who gets what, can show cause. You cannot do that with age, but you can with a new teaching method.' },
      { say: 'A small study of twelve children is a clue, not proof. Real knowledge comes when different teams find the same thing again.' },
      { say: 'Check the sample, too. If everyone was a college student in one city, the result may not describe other people.' },
      { say: 'Headlines are written to be read fast, so they often drop the limits the researchers wrote. Good papers have a limitations section. Read it.' },
      { say: 'To find the original study, search the article\'s title on PubMed or Google Scholar. The abstract is a free, short summary.' },
      {
        check: {
          ask: 'A study of 15 children finds a new reading method works great. What is the best response?',
          replies: [
            'It is proven for everyone',
            'It is a promising clue that needs a larger group and a repeat',
            'It is worthless because it is small',
            'It must be longitudinal',
          ],
          right: 1,
          why: 'A small sample can point to something real, but it cannot show it generalizes. Repeating it with more children is how clues become knowledge.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a one-time test of 20-year-olds and 70-year-olds cannot show how one person changes with age.',
          look: ['cross-sectional', 'different people', 'cohort', 'same people', 'longitudinal'],
          model: 'A one-time test compares different people, so any gap could come from when they were born, not from aging. To see how one person changes, you must follow the same people over time, as a longitudinal study does.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Cross-sectional studies compare different ages at once and can mix age with era. Longitudinal studies follow the same people but lose some.',
      'A cohort effect is a difference caused by when people were born. Attrition is who drops out.',
      'A link between two things is not proof that one causes the other.',
      'Ask five questions of any headline: who, how, what else, tested or observed, and repeated?',
    ],
    words: [
      { term: 'cross-sectional', means: 'a design that compares different age groups at one time' },
      { term: 'longitudinal', means: 'a design that follows the same people over time' },
      { term: 'cohort effect', means: 'a difference due to when people were born, not their age' },
      { term: 'attrition', means: 'participants dropping out of a study over time' },
      { term: 'correlation', means: 'two things changing together, without proof of cause' },
      { term: 'replication', means: 'finding the same result again in a new study' },
    ],
    homework: {
      deed: 'Check one news headline on children or aging with the five questions',
      how: '1. Find a news story from the past year that claims something about children, teens or aging.\n2. Find the original study: search its title on PubMed or Google Scholar and read the abstract.\n3. Answer the five questions in writing: who and how many, the design, what else could explain it, tested or observed, and whether anyone has repeated it.\n4. Write a two-sentence verdict: what you would believe, and what you would still want to know.\n5. Keep the headline, the study link and your half page.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────── Lesson 9
  {
    id: 'psy201-9',
    title: 'A teacher\'s eye: notes and conferences',
    minutes: 13,
    goals: [
      'Write an anecdotal record that says what was seen and nothing more',
      'Plan a parent conference that starts with strengths and ends with one next step',
      'Know where a teacher\'s job stops: describe and refer, never diagnose',
    ],
    steps: [
      {
        say: 'Welcome to unit three. We leave the lab and go to work. Each lesson is one real job, with the real tools and the real limits of that job.',
        board: {
          title: 'PSY 201 · Lesson 9: A teacher\'s eye',
          lines: [
            'The anecdotal record',
            'From one note to a pattern',
            'The parent conference',
            'Describe and refer, never diagnose',
          ],
        },
      },
      {
        say: 'Our case is Ms. Rivera, a kindergarten teacher. In September she notices Eli, five and a half, who tires fast and rarely speaks to other children.',
        board: {
          title: 'Case: Ms. Rivera\'s class',
          lines: [
            'Eli, age 5½, kindergarten',
            'Avoids pencils and drawing',
            'Sits at the edge of circle time',
            'Few words with other children',
            'Ms. Rivera has a conference in two weeks',
          ],
        },
      },
      { say: 'Teachers see children for hours every day, so their eyes are valuable. The tool they use is a short note called an anecdotal record.' },
      {
        say: 'You know the rule from lesson 5. Write what could be seen or heard, and leave the labels out.',
        board: {
          title: 'The anecdotal record',
          lines: [
            'Date, time, place, who was there',
            'What happened, in order',
            'Exact words the child said',
            'Facts only: no labels, no guesses',
            'Three to six lines. Write it the same day.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a proper anecdotal record?',
          replies: [
            'Eli seems anxious and may have a problem.',
            'Tues 10:15, circle time. Eli sat at the edge and pulled his sleeves over his hands.',
            'Eli is behind the others in social skills.',
            'Eli is shy, like his dad.',
          ],
          right: 1,
          why: 'Only the second gives the day, time and place and describes what Ms. Rivera saw. The others are labels and guesses she cannot know from one morning.',
        },
      },
      { say: 'One note is an event. Three or four notes from different days and places start to be a pattern. Ms. Rivera keeps writing before she decides anything.' },
      { say: 'What she must not do is diagnose. A teacher is not trained or licensed to say a child has a condition. She describes, shares and asks.' },
      { say: 'In the U.S., a parent or the school can ask for a free evaluation for special education. The school needs the parent\'s written consent to begin it.' },
      {
        say: 'Now the conference. Parents often arrive worried. A plan keeps the meeting kind and useful.',
        board: {
          title: 'Plan the conference',
          lines: [
            'Open with something true that Eli does well',
            'Share two or three dated examples',
            'Ask: "What do you see at home?"',
            'Agree on one next step together',
            'Follow up in writing the same week',
          ],
        },
      },
      { say: 'Asking about home matters. Parents know a history that the teacher cannot see. Eli may talk nonstop at home, and that changes the picture.' },
      {
        check: {
          ask: 'Which is the best way for Ms. Rivera to open the conference?',
          replies: [
            'Eli has some concerning behaviors we need to discuss.',
            'Eli built the tallest block tower in the class last week, and I wanted to start there.',
            'I think Eli might have a disorder.',
            'Let me read you the whole list of problems.',
          ],
          right: 1,
          why: 'A true strength shows she sees Eli as a whole child and that she is on his side. Opening with concerns or a label puts parents on guard before they can listen.',
        },
      },
      {
        lab: {
          title: 'Write what you see behind the glass',
          at: 1,
          intro: 'Come to the one-way glass. A snack-time scene is under way. You will pick which lines belong in an anecdotal record.',
          steps: [
            {
              do: 'Watch the first two minutes',
              see: 'A girl taps another child\'s shoulder, points at the paint and says "Brush." The other child nods and hands it over.',
            },
            {
              do: 'Choose the first line of the note',
              ask: 'Which line belongs in the record?',
              replies: [
                'She tapped his shoulder, pointed at the paint and said "Brush," and he handed it over.',
                'She is bossy and demanding.',
                'She manipulated him to get what she wanted.',
              ],
              right: 0,
              why: 'The first line lists acts and words. The others claim to know her character and her motives.',
            },
            {
              do: 'Watch the next minute',
              see: 'A boy sits alone at the far table. He does not touch the crayons. He watches the group for a full minute, then looks toward the door.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'It is one minute of one day. What is the right move?',
              replies: [
                'Write it down and keep watching on other days and settings',
                'Tell his parents he is anxious',
                'Record him as antisocial',
              ],
              right: 0,
              why: 'One minute is an event, not a pattern. Write the facts down, keep observing, and hold off on any label.',
            },
          ],
          record: 'In your own words: what is the difference between a line that describes and one that judges?',
          after: 'Facts first. If the pattern is real, it will show itself in the notes.',
        },
      },
      { say: 'Privacy matters. In the U.S., the law called FERPA protects student records. A teacher shares only with parents and staff who need to know.' },
      {
        say: 'After the meeting, send a short written follow-up. It helps everyone remember what was agreed, and it shows that you were listening.',
        board: {
          title: 'A short follow-up email',
          lines: [
            '"Thank you for meeting today."',
            '"We agreed to try one thing: …"',
            '"I will send a note on Friday about how it went."',
            'Warm, short, one next step, one date',
          ],
        },
      },
      { say: 'Notice what strong teachers do. They observe, they record, they invite parents in as partners, and they know where their job ends.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the record',
          kind: 'write',
          prompt: 'Write Ms. Rivera\'s record of this: Tuesday, 10:15, circle time. Eli sat at the edge of the rug and pulled his sleeves over his hands. Asked his favorite color, he said nothing, then whispered "blue" to the child beside him. Use facts only.',
          starter: 'Eli seems shy and anxious and may have a problem.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Has the day or time', uses: '(Tuesday|Tues|10:15)', flags: 'i' },
            { name: 'Names the setting', uses: 'circle time', flags: 'i' },
            { name: 'Includes his exact word', uses: 'blue' },
            { name: 'No labels or guesses', lacks: '\\b(shy|anxious|autistic|disorder|delayed|problem|lazy|odd|weird|seems|seemed|probably)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the date, the time and the place.',
            'Say what Eli did with his body, then what he said and to whom.',
          ],
          solution: 'Tuesday, 10:15, circle time. Eli sat at the edge of the rug and pulled his sleeves over his hands. When I asked everyone for a favorite color, he did not answer. A minute later he whispered "blue" to the child next to him.',
          review: 'Look for the date, time and place, plain acts and his exact word, and no labels such as shy, anxious or delayed.',
          after: 'That record could go in front of a parent, a principal or a specialist without anyone arguing about what it means.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you open a conference so the parents feel you are on their child\'s side?',
          example: 'I would start with something specific the child did well this week, then ask what they see at home.',
        },
      },
    ],
    recap: [
      'An anecdotal record gives the date, time and place and says only what was seen and heard, with the child\'s exact words.',
      'One note is an event. Several notes across days and settings make a pattern worth sharing.',
      'A teacher describes and refers. She does not diagnose. In the U.S., a free school evaluation needs the parent\'s consent.',
      'A good conference opens with a real strength, asks what parents see at home, and ends with one next step in writing.',
    ],
    words: [
      { term: 'anecdotal record', means: 'a short factual note about what a child did and said' },
      { term: 'pattern', means: 'the same thing seen across several days or places' },
      { term: 'referral', means: 'asking a qualified professional or team to take a closer look' },
      { term: 'parent conference', means: 'a planned meeting between a teacher and a child\'s family' },
      { term: 'FERPA', means: 'the U.S. law that protects the privacy of student records' },
    ],
    homework: {
      deed: 'Write three factual observation notes and plan one conference opening',
      how: '1. Over three different days, watch the same person or group for ten minutes: a younger relative (with a parent\'s okay), a class you tutor (with the teacher\'s okay), or a public video of a classroom.\n2. After each, write a record: date, time, place, what was done and said in order, and exact words. Three to six lines, no labels.\n3. Underline any word that is a guess instead of a fact and rewrite it.\n4. Read all three. Write one sentence about a pattern you see, or write "no pattern yet."\n5. Draft the first two sentences you would say to the person\'s family, starting with a real strength.\n6. Keep the three notes and your opening.',
    },
  },
  // ───────────────────────────────────────────── Lesson 10
  {
    id: 'psy201-10',
    title: 'The pediatric visit: screening is not diagnosis',
    minutes: 13,
    goals: [
      'Say the difference between a screening and a diagnosis',
      'Score a short developmental questionnaire against its cutoff',
      'Tell a parent what a flag means, plainly and kindly, with one next step',
    ],
    steps: [
      {
        say: 'Our setting today is a pediatric clinic. Priya is a medical assistant. She roomed an 18-month-old and handed his mother a questionnaire.',
        board: {
          title: 'PSY 201 · Lesson 10: The 18-month visit',
          lines: [
            'Screening versus diagnosis',
            'Two common tools',
            'Scoring against a cutoff',
            'What to tell a parent, and what comes next',
          ],
        },
      },
      {
        say: 'In the U.S., the American Academy of Pediatrics recommends set times for screening. Pediatricians build them into regular checkups.',
        board: {
          title: 'When children are screened',
          lines: [
            'General development: at 9, 18 and 30 months',
            'Autism-specific: at 18 and 24 months',
            'A parent fills in a short questionnaire',
            'Concerns can be raised at any visit',
          ],
        },
      },
      { say: 'A screening is a quick check for children who may need a closer look. A diagnosis comes later, from a qualified clinician after a full evaluation.' },
      {
        check: {
          ask: 'A questionnaire says "needs follow-up." What does that mean?',
          replies: [
            'The child has a disorder',
            'The child needs a closer look by a qualified professional',
            'The parent did something wrong',
            'The child will catch up on his own',
          ],
          right: 1,
          why: 'A screen only flags who should be looked at more closely. It cannot say what is going on, and it cannot say that nothing is.',
        },
      },
      {
        say: 'Two tools you will hear about. Parents fill out both, and clinic staff score and explain them.',
        board: {
          title: 'Two screening tools',
          lines: [
            'ASQ-3: parent answers about five areas',
            'Communication, motor skills, problem solving, social',
            'Each item scores 10, 5 or 0, six items an area',
            'M-CHAT-R/F: 20 yes/no questions, ages 16 to 30 months',
            'A follow-up interview when the first answers flag',
          ],
        },
      },
      { say: 'Parents are the experts on their own child, and these tools are built on their answers. Staff should treat what a parent says as data.' },
      { say: 'Each area has a cutoff for the child\'s age. A total below the cutoff is a flag. The cutoffs come in the tool\'s own manual, so staff never guess them.' },
      {
        solve: {
          title: 'Score one area',
          prompt: 'A parent answers six fine-motor items for her son: 10, 5, 5, 0, 0, 5. This is practice, so say the cutoff for his age is 28. What is his total score for the area?',
          answer: 25,
          unit: 'points',
          hints: ['Add all six item scores.', '10 + 5 + 5 + 0 + 0 + 5 = 25.'],
          solution: '10 + 5 + 5 + 0 + 0 + 5 = 25. With a cutoff of 28 (an illustrative number), 25 is below it. That is a flag for a closer look, not a diagnosis.',
          after: 'A total of 25, below the practice cutoff of 28. That is a flag.',
        },
      },
      {
        lab: {
          title: 'The 18-month visit',
          at: 2,
          intro: 'Come to the testing table. A toddler is here for his checkup. You will follow what Priya does, from the questionnaire to the next step.',
          steps: [
            {
              do: 'Hand the parent the questionnaire',
              see: 'His mother fills it in over ten minutes while he stacks cups on the floor.',
            },
            {
              do: 'Watch him play, quietly',
              see: 'He stacks three cups, points at a picture of a dog, looks at his mother, and says "dah" and waves. He ignores the shape box.',
            },
            {
              do: 'Think about what watching adds',
              ask: 'Why watch him as well as use the questionnaire?',
              replies: [
                'Parents report home; watching shows what he does here',
                'The questionnaire is always wrong',
                'Watching replaces screening',
              ],
              right: 0,
              why: 'The two sources together give a fuller picture. A short observation never replaces a standard screen, and the screen cannot replace a look at the child.',
            },
            {
              do: 'Read the scored form',
              see: 'Communication and problem solving are above the cutoff. Fine motor is just below it. His mother has no other worries.',
            },
            {
              do: 'Choose the next step',
              ask: 'Fine motor is just below the cutoff. What is the best next step?',
              replies: [
                'Explain it is a flag to re-check, share ways to practice, and set a follow-up',
                'Tell her he has a motor disorder',
                'Say nothing, since only one area was low',
              ],
              right: 0,
              why: 'A single area just under a cutoff is a reason to practice, re-check and let the clinician decide. Labeling or ignoring it would both be wrong.',
            },
          ],
          record: 'In your own words: why watch a child as well as use a questionnaire?',
          after: 'Screen, observe, tell the parent plainly, and set the next step. That is the visit.',
        },
      },
      {
        say: 'When a screen flags a child, the clinician decides the next step. Under age 3 in the U.S., that often means Early Intervention.',
      },
      {
        say: 'A parent can call Early Intervention directly. From age 3, the local public school district can evaluate through Child Find. Both are free.',
      },
      { say: 'Premature babies are screened by corrected age, as you learned in lesson 6. Staff check this first, or a normal baby can look delayed.' },
      { say: 'Referral is a handoff, not a hand-wash. Follow up. Ask the parent at the next visit whether the call was made and whether it helped.' },
      {
        say: 'How you say it matters. Parents often hear a flag as a verdict on them. Your words should show you see strengths too.',
        board: {
          title: 'Telling a parent',
          lines: [
            'Say it is a screening, not a diagnosis',
            'Start with what the child does well',
            'Say what was flagged in plain words',
            'Give one next step and who will do it',
            'Leave out labels and comparisons',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is best to a parent after a flag?',
          replies: [
            'The test shows your son is behind.',
            'He did well talking and thinking. Fingers scored low, so we will recheck.',
            'Don\'t worry about it.',
            'He may have a disorder.',
          ],
          right: 1,
          why: 'It names strengths, says what was flagged in plain words and gives a next step. The others label, wave away a real flag or guess at a cause.',
        },
      },
      { say: 'Health information is private. In the U.S., HIPAA lets the clinic share results with parents and the staff who need them for care.' },
      {
        explain: {
          ask: 'A worried parent asks, "Does a flag mean something is wrong with my child?" Answer in your own words.',
          look: ['screening', 'not a diagnosis', 'closer look', 'strengths', 'next step'],
          model: 'A flag means this quick check suggests a closer look, not that something is wrong. It is a screening, not a diagnosis. We will recheck, a qualified clinician will decide, and your child also showed strengths, so the next step is a plan.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Tell the parent',
          kind: 'write',
          prompt: 'Write four to six sentences to a parent whose toddler\'s fine-motor area scored below the cutoff. Call it a screening, name a strength, say what happens next, and avoid labels.',
          starter: 'The test shows your son is behind in fine motor skills.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Calls it a screening', uses: '\\b(screen|screening)\\b', flags: 'i' },
            { name: 'Says it is not a diagnosis', uses: '(not a diagnosis|does not mean|doesn\'t mean|not a label)', flags: 'i' },
            { name: 'Names a next step', uses: '(pediatrician|doctor|recheck|re-check|follow-up|follow up|Early Intervention)', flags: 'i' },
            { name: 'No labels', lacks: '\\b(autistic|autism|disorder|delayed|behind|abnormal|problem)\\b', flags: 'i' },
          ],
          hints: [
            'Open with something he did well at the visit.',
            'Say plainly that the form is a screening and not a diagnosis.',
            'End with who does what next and when.',
          ],
          solution: 'Thank you for filling in the form. He stacked cups and waved at the dog picture, which was lovely to see. This was a screening, and it is not a diagnosis. One area, using his fingers, scored a little below the cutoff, so we will recheck it in a few weeks. Meanwhile, stacking and scribbling are good practice, and the pediatrician will talk with you about next steps.',
          review: 'Look for a named strength, a plain statement that this is a screening and not a diagnosis, a next step, and no labels.',
          after: 'Warm, plain and specific. Parents remember how the news was told.',
        },
      },
    ],
    recap: [
      'A screening flags who needs a closer look. A diagnosis comes from a qualified clinician after a full evaluation.',
      'The AAP recommends general screening at 9, 18 and 30 months and autism screening at 18 and 24 months.',
      'A score below the tool\'s cutoff is a flag to recheck and refer, not a verdict.',
      'Tell parents plainly: a screening, a strength, one next step. In the U.S., Early Intervention and Child Find evaluations are free.',
    ],
    words: [
      { term: 'screening', means: 'a quick check that finds who may need a closer look' },
      { term: 'diagnosis', means: 'a clinician\'s conclusion after a full evaluation' },
      { term: 'cutoff', means: 'the score below which a screening raises a flag' },
      { term: 'Child Find', means: 'the U.S. school duty to locate and evaluate children who may need services' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of health information' },
    ],
    homework: {
      deed: 'Write a one-page "Questions for my 18-month checkup" for a parent',
      how: '1. Open the CDC milestone checklist for 18 months and read the skills listed.\n2. Write a one-page handout for a parent: "What to expect at the visit," "What the doctor may ask you to fill in," and "What to bring" (a list of your own questions).\n3. Add a short box in plain words: "A screening is not a diagnosis. Here is what happens if one area is flagged."\n4. Add one line about Early Intervention and the phone number or web page of your state\'s program (search your state\'s name with "Early Intervention").\n5. Ask one real parent or caregiver to read it and tell you one thing that was unclear. Fix it.\n6. Keep the final page.',
      link: 'https://www.cdc.gov/act-early/',
    },
  },
  // ───────────────────────────────────────────── Lesson 11
  {
    id: 'psy201-11',
    title: 'Managing across ages, and through a loss',
    minutes: 13,
    goals: [
      'Replace an age stereotype with a question you can ask',
      'Plan a first one-on-one for an employee back after a death in the family',
      'Write a short, warm return-to-work email',
    ],
    steps: [
      {
        say: 'Our job today is the people manager. Luis leads a team of twelve. Everything you know about the lifespan helps him, if he uses it carefully.',
        board: {
          title: 'PSY 201 · Lesson 11: Managing across ages',
          lines: [
            'From stereotypes to questions',
            'What the law says about age at work',
            'Fitting the work to the person',
            'A return after a loss',
          ],
        },
      },
      {
        say: 'Luis has three people to think about. We will use the lifespan to ask better questions, not to put them in boxes.',
        board: {
          title: 'Case: Luis\'s team',
          lines: [
            'Maya, 24, a new hire',
            'Walt, 58, a veteran analyst',
            'Sam, 41, back this week after his father\'s death',
            'Luis wants each of them to do well',
          ],
        },
      },
      { say: 'Here is the first lesson. People of the same age differ a great deal. Age can suggest a question, but it can never answer one.' },
      {
        say: 'Replace each guess with something you can ask. It is quicker, kinder and more accurate.',
        board: {
          title: 'Swap a guess for a question',
          lines: [
            'Guess: "Older staff will resist the new system."',
            'Ask: "What training format would help you most?"',
            'Guess: "Young hires will not stay."',
            'Ask: "What does a strong first six months look like to you?"',
          ],
        },
      },
      {
        check: {
          ask: 'Luis skips Walt for new-system training because "he will retire soon." What is the problem?',
          replies: [
            'It is a guess about age and could be unlawful discrimination',
            'It saves the company money',
            'It is fine if Walt is over 55',
            'There is no problem if Walt does not complain',
          ],
          right: 0,
          why: 'Deciding about training from an assumption about age is a stereotype, and in the U.S. it can break the age discrimination law. Ask Walt what he plans and what he needs.',
        },
      },
      { say: 'In the U.S., the Age Discrimination in Employment Act protects workers 40 and older at work. It covers employers with 20 or more employees.' },
      { say: 'Many states cover smaller employers too. In a real case, check your state and talk to HR or a lawyer. This is a map, not legal advice.' },
      {
        say: 'The research from this course gives Luis possibilities to check. Each is a question, not a rule.',
        board: {
          title: 'Possibilities, not rules',
          lines: [
            'Emerging adults: often want feedback and room to explore',
            'Midlife: often want to mentor and pass things on',
            'Older workers: deep, crystallized knowledge',
            'Speed on new tasks may vary; check the person',
          ],
        },
      },
      { say: 'Fit means matching the work to skills, interests and workload. A person\'s birthday is not on that list.' },
      { say: 'So Luis pairs Maya with Walt as a mentor, if both want to. Maya gets knowledge, Walt gets generativity, and both are asked rather than assigned.' },
      { say: 'Now Sam. Grief has no schedule. Most people function again with time, but the pace varies, and many need some flexibility in the first weeks.' },
      { say: 'In the U.S., no federal law requires bereavement leave. Company policy decides. A good manager knows the policy and offers what it allows.' },
      {
        say: 'Luis plans a short first meeting with Sam. The aim is to give Sam some control, not to fix his grief.',
        board: {
          title: 'The first one-on-one back',
          lines: [
            'Welcome him back. No pressure.',
            'Ask: "What do you want people to know?"',
            'Ask which tasks he wants now, which can wait',
            'Mention HR options and the EAP counseling line',
            'Check in again in a week. Ask again later.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for Luis to ask Sam?',
          replies: [
            'Are you over it yet?',
            'What would help most this week, and what would you like colleagues to know?',
            'Can you make up the lost days by Friday?',
            'Do you need to talk about how you feel right now?',
          ],
          right: 1,
          why: 'It hands control to Sam and asks for what he needs. The others set a deadline for grief, push a personal conversation, or press him on work.',
        },
      },
      {
        check: {
          ask: 'Which line should NOT be in the email to Sam?',
          replies: [
            'Welcome back. Take your time getting settled.',
            'Let me know what would help.',
            'At least he is in a better place.',
            'HR can tell you about the EAP.',
          ],
          right: 2,
          why: 'Phrases that try to make the loss smaller, like "at least," often feel dismissive. Simple warmth and practical offers are better.',
        },
      },
      {
        lab: {
          title: 'Read the room at the testing table',
          at: 2,
          intro: 'Come to the testing table. We will compare what one test result can tell Luis about Walt and what it cannot.',
          steps: [
            {
              do: 'Run the speed task with a 58-year-old',
              see: 'Walt takes 44 seconds on the timed puzzle. A 24-year-old takes 34.',
            },
            {
              do: 'Run the vocabulary task',
              see: 'Walt scores 54 out of 60. The 24-year-old scores 43.',
            },
            {
              do: 'Decide what it means for work',
              ask: 'What should Luis conclude?',
              replies: [
                'Nothing about either person; the tasks do not match their jobs',
                'Walt is too slow for the team',
                'Maya is not as capable as Walt',
              ],
              right: 0,
              why: 'These are two people and two lab tasks. They fit the average pattern, but neither says how a person does their actual job. Judge the work.',
            },
            {
              do: 'Plan with the evidence you do have',
              ask: 'What is the best way to decide who gets a task?',
              replies: [
                'Look at the skills the task needs and ask each person',
                'Give it to the youngest',
                'Give it to the oldest',
              ],
              right: 0,
              why: 'Match tasks to skills, interest and workload, and ask. Age is not a skill.',
            },
          ],
          record: 'In your own words: why is an age group\'s average a poor guide to one person?',
          after: 'Averages describe groups. Questions find the person.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the email to Sam',
          kind: 'write',
          prompt: 'Write a return-to-work email to Sam from Luis, 50 to 110 words. Welcome him, offer choices, mention HR or the EAP, and leave out clichés about grief.',
          starter: 'Sam, glad you are back. Hope you are over it soon. We have a deadline Friday.',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Welcomes him back', uses: 'welcome back', flags: 'i' },
            { name: 'Offers choice or asks what helps', uses: '(what would help|let me know|up to you|your call|whatever works)', flags: 'i' },
            { name: 'Mentions HR or the EAP', uses: '(EAP|Employee Assistance|HR)' },
            { name: 'No clichés or deadlines on grief', lacks: '(over it|move on|get over|closure|time heals|at least|everything happens|by friday)', flags: 'i' },
          ],
          hints: [
            'Start with a plain welcome.',
            'Ask what would help this week, and let him choose.',
            'Name the EAP or HR as one option, then stop.',
          ],
          solution: 'Hi Sam, welcome back. We are glad you are here, and there is no pressure to hit the ground running. Let me know what would help most this week, whether that is lighter work, flexible hours or just a quiet start. If it is useful, HR can tell you about the EAP counseling line. Let\'s check in together next week.',
          review: 'Look for warmth, choices in his hands, a practical offer of the EAP or HR, and no clichés or deadlines on grief.',
          after: 'Short and warm, with the control in his hands. Real managers send emails like that.',
        },
      },
      {
        note: {
          prompt: 'Think of a stereotype you have heard about an age group. Write it, then rewrite it as a question.',
          example: '"Teenagers cannot focus." becomes "What helps this student focus for twenty minutes?"',
        },
      },
    ],
    recap: [
      'Age can suggest a question but never answers one. Replace a guess with something you can ask.',
      'In the U.S., the Age Discrimination in Employment Act protects workers 40 and older. State laws may go further.',
      'Match tasks to skills and interests, and ask each person. A group\'s average does not describe one person.',
      'For a return after a loss, give the person control, offer practical options and leave out clichés and deadlines.',
    ],
    words: [
      { term: 'stereotype', means: 'a fixed idea about a group applied to every person in it' },
      { term: 'ADEA', means: 'the U.S. law against age discrimination at work for people 40 and older' },
      { term: 'mentoring', means: 'guiding someone with less experience, often a midlife and older worker\'s strength' },
      { term: 'EAP', means: 'an employee assistance program, a workplace counseling and support service' },
      { term: 'bereavement leave', means: 'time off after a death in the family, set by company policy' },
    ],
    homework: {
      deed: 'Write a return-to-work plan and email for a made-up employee',
      how: '1. Invent an employee who is returning after a loss and write two lines about the person and the job.\n2. Write a first one-on-one plan: the questions you would ask, the choices you would offer, and when you would check in again.\n3. Look up the bereavement and employee-assistance policy at a real or example employer, or write a "what I would check" list.\n4. Write the welcome-back email in 60 to 110 words with no cliches about grief.\n5. Ask one real person to read the email and say how it would feel to receive it. Fix one thing.\n6. Keep the plan, the email and the feedback.',
    },
  },
  // ───────────────────────────────────────────── Lesson 12
  {
    id: 'psy201-12',
    title: 'Caring for an older adult: a one-page plan',
    minutes: 14,
    goals: [
      'Walk through a home and list the fixes that prevent falls',
      'Build a one-page plan: what matters, medicines, contacts and who does what',
      'Tell a sudden change that needs care today from a slow one worth mentioning',
    ],
    steps: [
      {
        say: 'Our last job is the family caregiver, the hardest and least trained one. Helen helps her father Frank, 82, who lives alone and fell last month.',
        board: {
          title: 'PSY 201 · Lesson 12: Caring for an older adult',
          lines: [
            'Preventing falls at home',
            'What matters, and the four Ms',
            'Medicines, contacts, who does what',
            'Red flags and caring for the caregiver',
          ],
        },
      },
      { say: 'The CDC reports that about one in four adults 65 and older falls each year. Many falls can be prevented, and prevention starts with the home.' },
      {
        say: 'Helen does a walk-through with Frank. Here is the checklist she uses.',
        board: {
          title: 'Fall-prevention walk-through',
          lines: [
            'Loose rugs and cords: remove or tape down',
            'Light: night lights, bright bulbs, switches at both ends',
            'Stairs: sturdy rails on both sides',
            'Bathroom: grab bars, non-slip mat',
            'Shoes with grip, not socks alone',
          ],
        },
      },
      { say: 'Two more things help. Ask a doctor or pharmacist if any medicine can cause dizziness, and keep up strength and balance exercise, such as tai chi.' },
      {
        check: {
          ask: 'Which single change most directly cuts the risk of a fall getting out of the tub?',
          replies: [
            'A towel rack',
            'A grab bar installed securely into the wall',
            'A taller bath mat that bunches up',
            'A decorative rug beside the tub',
          ],
          right: 1,
          why: 'A securely mounted grab bar gives something strong to hold. Loose rugs and bunching mats are trip hazards.',
        },
      },
      {
        lab: {
          title: 'A safety walk-through of the model home',
          at: 0,
          intro: 'Come to the demonstration table. The model home on it has a hallway and a bathroom. Walk through them as Helen would.',
          steps: [
            {
              do: 'Look down the hallway',
              see: 'A throw rug curls at one corner. A lamp cord crosses the floor. The only light is a dim bulb at the far end.',
            },
            {
              do: 'Pick the first fix',
              ask: 'Which fix is quick, free and removes the biggest trip hazard?',
              replies: [
                'Take up the curled rug and move the cord against the wall',
                'Buy a new couch',
                'Paint the hallway',
              ],
              right: 0,
              why: 'Rugs and cords are among the commonest causes of trips, and moving them costs nothing.',
            },
            {
              do: 'Look at the bathroom',
              see: 'The tub has a smooth floor and no grab bar. A small bath mat has no backing and slides.',
            },
            {
              do: 'Decide who should do what',
              ask: 'Which job should a family helper NOT do alone at home?',
              replies: [
                'Moving a loose rug',
                'Changing a light bulb',
                'Rewiring a hallway outlet',
              ],
              right: 2,
              why: 'Electrical work needs a licensed electrician. A helper can move rugs and change bulbs, and can ask a qualified person to install grab bars.',
            },
          ],
          record: 'In your own words: which three fixes would you make first in an older relative\'s home?',
          after: 'Cheap, quick changes first. Hire a professional for anything electrical or structural.',
        },
      },
      {
        say: 'Helen then asks what matters to Frank before deciding anything for him. Geriatric teams use a simple frame of four Ms.',
        board: {
          title: 'The four Ms',
          lines: [
            'What Matters: his goals, his home, his routines',
            'Medication: one current list, reviewed by a pharmacist',
            'Mentation: mood and memory, checked by a clinician',
            'Mobility: safe movement, strength, balance',
          ],
        },
      },
      { say: 'Start with the first M. Ask, "What matters most to you?" before "What do you need?" The answers guide every other choice.' },
      { say: 'For medicines, keep one list: name, dose, purpose, who prescribed it and when. Bring it to every visit. Never change a dose without the prescriber.' },
      {
        say: 'Most changes are slow and worth mentioning at the next visit. A few are urgent. Know the difference.',
        board: {
          title: 'Call now, not later',
          lines: [
            'Sudden confusion or unusual sleepiness',
            'A fall with a head strike or severe pain',
            'Chest pain, trouble breathing, trouble speaking',
            'Call 911 or get urgent care',
            'Slow changes: tell the doctor at the next visit',
          ],
        },
      },
      {
        check: {
          ask: 'Frank is usually sharp, but since this morning he is confused and very sleepy. What should Helen do?',
          replies: [
            'Wait a week and see',
            'Get medical care today, since sudden confusion can signal a serious problem',
            'Assume it is normal aging',
            'Quiz him to see how bad it is',
          ],
          right: 1,
          why: 'A sudden change in thinking is not normal aging. Infections and other illnesses can cause it, and it needs prompt medical attention.',
        },
      },
      { say: 'Caregivers need care too. Burnout is common. If you ever feel hopeless, call or text 988, the U.S. crisis line. Sharing the load helps most.' },
      { say: 'Respect his choices, even ones you would not make, unless safety is truly at stake. Caring for him is not deciding for him.' },
      { say: 'The Eldercare Locator, at eldercare.acl.gov, connects families to their area agency on aging, which lists meals, rides and respite care.' },
      {
        solve: {
          title: 'Sharing the care',
          prompt: 'Frank needs 28 hours of help a week. Helen gives 9, her sister 4, a neighbor 2 and a paid aide 6. How many hours a week are still not covered?',
          answer: 7,
          unit: 'hours',
          hints: ['Add up the hours already covered.', '9 + 4 + 2 + 6 = 21, and 28 − 21 = 7.'],
          solution: 'Covered: 9 + 4 + 2 + 6 = 21 hours. Needed: 28. Gap: 28 − 21 = 7 hours. A plan that shows the gap lets the family ask for exactly that much help.',
          after: 'Seven hours uncovered. Now the family can ask for exactly seven.',
        },
      },
      {
        say: 'Put it on one page that anyone could pick up in an emergency. It is the product of everything today.',
        board: {
          title: 'The one-page plan',
          lines: [
            'What matters to him, in his own words',
            'Medicine list with the date it was updated',
            'Doctors, pharmacy, neighbors and who to call first',
            'Who does what each week, and the gaps',
            'Red flags, and what to do',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why Helen asks what matters to Frank before she plans anything.',
          look: ['matters', 'goals', 'choice', 'independence', 'his'],
          model: 'Care works better when it fits what the person values, such as staying in his own home. Asking what matters keeps Frank in charge of his own life and gives Helen a guide for every other decision.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'About one in four adults 65 and older falls each year. Removing rugs and cords, adding light, rails and grab bars, and staying strong all help.',
      'Start with what matters to the person. Keep one current medicine list and never change a dose yourself.',
      'Sudden confusion, a fall with injury or chest pain needs care today. Slow changes can wait for the next visit.',
      'Caregivers need support too. The Eldercare Locator finds local help, and 988 is there if things feel hopeless.',
    ],
    words: [
      { term: 'fall prevention', means: 'changes to a home and habits that lower the chance of falling' },
      { term: 'the four Ms', means: 'a frame for older-adult care: what matters, medication, mentation, mobility' },
      { term: 'medication list', means: 'one written list of medicines, doses, purposes and prescribers' },
      { term: 'red flag', means: 'a sign that needs medical attention right away' },
      { term: 'respite care', means: 'short-term care that gives a family caregiver a break' },
      { term: 'area agency on aging', means: 'a local U.S. office that connects older adults to services' },
    ],
    homework: {
      deed: 'Make a one-page care plan for a real or made-up older adult',
      how: '1. Choose a real older relative or neighbor (with their permission), or invent a person.\n2. Walk through your own home, or a relative\'s with their permission, using the fall checklist. Write the five fixes you would make first, and mark any that need a professional.\n3. Draft the one-page plan with what matters to them (ask them if you can), a medicine list template, key contacts and the red flags.\n4. If real, do not change any medicine or take any risk. Ask a pharmacist or doctor for anything about medicine.\n5. Look up your local area agency on aging at the Eldercare Locator and add its contact.\n6. Keep the page.',
      link: 'https://eldercare.acl.gov',
    },
  },
  // ───────────────────────────────────────────── Lesson 13
  {
    id: 'psy201-13',
    title: 'Project: plan your Stage Guide',
    minutes: 12,
    goals: [
      'Choose one life stage and one real reader to write for',
      'Write three questions and find three reliable sources',
      'Write a plan that says what finished looks like',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you will carry one real project from idea to finished work. It is yours to keep and to show.',
        board: {
          title: 'PSY 201 · Lesson 13: Plan your Stage Guide',
          lines: [
            'Choose a stage and a real reader',
            'Ask the reader what they need to know',
            'Find three reliable sources',
            'Write a plan with a clear "done"',
          ],
        },
      },
      {
        say: 'The project is a Stage Guide: a short, honest, plain-words guide to one stage of life, written for one person you can name.',
        board: {
          title: 'The Stage Guide',
          lines: [
            'Two pages, for one real reader',
            'What to expect, what helps, when to ask for help',
            'Sources listed, and "not medical advice"',
            'Checked by a real person before it is done',
            'Four sittings: plan, draft, check, share',
          ],
        },
      },
      { say: 'Good projects start with a reader, not a topic. "Child development" is too big. "The first year, for my cousin who is expecting" is doable.' },
      {
        say: 'Pick a stage and a reader. Here are a few that students have found workable.',
        board: {
          title: 'Stage and reader',
          lines: [
            'The first year, for a new or expecting parent',
            'Ages 3 to 5, for a preschool volunteer or aunt',
            'The teen years, for a parent of a new teenager',
            'Staying safe at home, for a family with a grandparent',
            'A first job, for a friend starting one',
          ],
        },
      },
      {
        check: {
          ask: 'Which scope is best for a two-page guide?',
          replies: [
            'Everything about human development',
            'Toddler language, ages 1 to 2, for my sister',
            'Psychology for everyone',
            'The history of Piaget\'s theory',
          ],
          right: 1,
          why: 'A single stage, a single skill area and a named reader fit on two pages. The others are too broad or are not about what a reader needs to do.',
        },
      },
      { say: 'Before writing, talk to your reader for ten minutes. Ask what worries them and what they wish they knew. Their questions become yours.' },
      { say: 'One firm rule: the guide is general information only. It never diagnoses anyone, and it sends real concerns to a doctor or other professional.' },
      {
        say: 'Next, sources. A guide is only as good as what it stands on. Use pages written by people who check their facts.',
        board: {
          title: 'Reliable sources',
          lines: [
            'Government health pages: CDC, NIH, National Institute on Aging',
            'Professional groups: the AAP (HealthyChildren.org), APA',
            'University pages and extension services',
            'Avoid: ads, products, anonymous blogs, old pages',
          ],
        },
      },
      { say: 'Test every source with three questions. Who wrote it? When was it updated? Does it show where its facts come from? For health, prefer recent pages.' },
      {
        check: {
          ask: 'Which is the best source for infant sleep guidance?',
          replies: [
            'A parenting blog with no author',
            'A supplement company\'s web page',
            'The American Academy of Pediatrics\' HealthyChildren.org',
            'A forum thread with many likes',
          ],
          right: 2,
          why: 'It is written by a professional group of pediatricians, is updated, and shows its basis. Likes and sales pages say nothing about whether the facts are right.',
        },
      },
      {
        say: 'Put it all in one short plan. It keeps you honest and tells you when you are finished.',
        board: {
          title: 'The plan, in one paragraph',
          lines: [
            'For [reader], about [stage]',
            'It will answer three questions: …',
            'Sources: three or more, each checked',
            'Done when: my reader can find …',
          ],
        },
      },
      { say: 'Make "done" something a reader could test. For example: my sister can find the 18-month milestones and when to call, in two minutes.' },
      { say: 'Keep it small. A short true guide that is used beats a long shaky one that is not.' },
      { say: 'Write your reader\'s name at the top of your plan. A person in mind is what keeps a guide from turning into a textbook.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan in four to seven sentences: your reader, the stage, three questions, three sources you will use, and what "done" means. Use a real or sample reader.',
          starter: 'I will write about child development.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'Names a reader', uses: '\\b(for my|for a|for the|reader|friend|sister|brother|cousin|parent|aunt|uncle|neighbor|grandparent)\\b', flags: 'i' },
            { name: 'Gives questions', uses: 'question', flags: 'i' },
            { name: 'Names sources', uses: 'source', flags: 'i' },
            { name: 'Says what done means', uses: '(done when|finished when|done means|will be done|is done)', flags: 'i' },
          ],
          hints: [
            'Begin with "For my ..." and name the reader and the stage.',
            'List three questions, then three sources (names or pages).',
            'End with a sentence that starts "I will be done when ...".',
          ],
          solution: 'This is a guide for my sister about the first year with her new baby. It will answer three questions: what to expect each month, what helps with sleep and feeding, and when to call the doctor. My sources will be the CDC milestone checklists, HealthyChildren.org and a university page on infant development. I will check each for its author and date. I will be done when my sister can find the six-month milestones, three things to try and when to call in under two minutes.',
          review: 'Look for a named reader and stage, three real questions, three named sources and a test for "done."',
          after: 'That paragraph is your map. Pin it where you can see it for the next three lessons.',
        },
      },
      {
        note: {
          prompt: 'Who is your reader, and what stage will your guide cover? Write the three questions they asked you.',
          example: 'Reader: my cousin, expecting in May. Stage: months 0 to 6. Her questions: what is normal for sleep, when do babies smile, when should I call?',
        },
      },
    ],
    recap: [
      'Choose one stage and one real reader. A narrow scope beats a broad one.',
      'Talk to your reader first, and use only sources that name an author, a date and their evidence.',
      'The guide is general information. It never diagnoses and it points real worries to a professional.',
      'A plan names the reader, three questions, the sources and a "done" a reader could test.',
    ],
    words: [
      { term: 'scope', means: 'how much a project covers, kept small enough to finish well' },
      { term: 'reliable source', means: 'a page from an author or group that checks and shows its facts' },
      { term: 'general information', means: 'facts for everyone, not advice about one person\'s health' },
      { term: 'plan', means: 'a short statement of reader, questions, sources and what done means' },
    ],
    homework: {
      deed: 'Choose your reader, ask them three questions, and write your project plan',
      how: '1. Choose a life stage and a real reader (a friend, relative or neighbor), and ask whether they would like a guide.\n2. Talk with them for ten minutes. Write down the three things they most want to know, in their words.\n3. Find at least three reliable sources (CDC, NIH, the National Institute on Aging, HealthyChildren.org, a university page). For each, write the author, the date and where its facts come from.\n4. Write the plan paragraph: reader, stage, three questions, sources and "done when."\n5. Keep your notes, the source list and the plan together in one folder.',
      link: 'https://www.cdc.gov/act-early/',
    },
  },
  // ───────────────────────────────────────────── Lesson 14
  {
    id: 'psy201-14',
    title: 'Project: draft the guide',
    minutes: 13,
    goals: [
      'Draft the four sections of the guide in plain, honest words',
      'Write a tip that carries its reason and its source',
      'Cite sources as you write instead of afterward',
    ],
    steps: [
      {
        say: 'Today you write. Draft in one sitting and let it be messy. Checking comes in the next lesson, and it is far easier to fix a draft than a blank page.',
        board: {
          title: 'PSY 201 · Lesson 14: Draft the guide',
          lines: [
            'The four sections',
            'Words that tell the truth about ranges',
            'Tips with a reason',
            'Citing as you go',
          ],
        },
      },
      {
        say: 'Here is the shape. Every guide has four parts, and each one answers a question your reader asked.',
        board: {
          title: 'The four sections',
          lines: [
            'What to expect: ranges, in plain words',
            'What helps: three things to try, each with a reason',
            'When to ask for help: patterns and red flags',
            'Sources, the date, and "not medical advice"',
          ],
        },
      },
      { say: 'Section one is about ranges, as in lesson 6. Say "most children" and "between 12 and 18 months." Never say every child does a thing by a given day.' },
      {
        say: 'Some words tell the truth about uncertainty and some pretend. Choose carefully.',
        board: {
          title: 'Words that tell the truth',
          lines: [
            'Use: most, often, usually, many',
            'Use: between 12 and 18 months',
            'Avoid: always, never, normal, behind',
            'Put the source right after the claim',
          ],
        },
      },
      { say: 'Section two is the part readers love: things to try. Give each a because. A tip with a reason is easier to follow and easier to trust.' },
      {
        check: {
          ask: 'Which tip is written best?',
          replies: [
            'Talk to your baby more.',
            'Name what your baby looks at, because words are easier to learn with the thing.',
            'All parents should read 20 books a day.',
            'Make sure your baby is never bored.',
          ],
          right: 1,
          why: 'It says what to do and why, in a way a reader can try tonight. The others are vague or demand something unrealistic.',
        },
      },
      { say: 'Section three is when to ask for help. Use the CDC\'s signs: several missed skills in one area, a lost skill, or a worried parent. Then say who to ask.' },
      { say: 'Write plainly. Short sentences, everyday words, the word "you," and any technical term explained once. Aim for about 15 to 20 words a sentence.' },
      { say: 'Cite as you write. After each claim, put the source in brackets, such as [CDC milestones]. Later it becomes a proper list.' },
      {
        say: 'A full citation gives the reader enough to find the page again.',
        board: {
          title: 'One source, written out',
          lines: [
            'Who: CDC',
            'Title: "Milestone checklists"',
            'Where: cdc.gov/act-early/milestones',
            'When: the date updated, and the date you read it',
          ],
        },
      },
      {
        check: {
          ask: 'What does a useful citation give a reader?',
          replies: [
            'Only the name of a website',
            'Enough detail to find the same page again: who, title, address and date',
            'A long list of unrelated links',
            'Nothing, if the guide is only for family',
          ],
          right: 1,
          why: 'A reader should be able to check your claim. Author, title, address and date make that possible, even if the guide is only for one person.',
        },
      },
      { say: 'Write in your own words. If you quote, use quotation marks and cite. Copying text without credit is plagiarism, even in a short family guide.' },
      { say: 'For milestones, a table beats a paragraph. Put the age down the side and the skill areas across the top. Readers scan it in seconds.' },
      { say: 'Keep your reader\'s own three questions at the top of the page as you draft. If a sentence does not answer one, cut it or save it.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write one tip with its reason',
          kind: 'write',
          prompt: 'Rewrite this tip so it is honest and useful: "All babies should be walking by 12 months, so make sure yours does." Write 35 to 90 words about something a parent can try, with a because and a bracketed source.',
          starter: 'All babies should be walking by 12 months, so make sure yours does.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Gives a reason with "because"', uses: 'because', flags: 'i' },
            { name: 'Cites a source in brackets', uses: '\\[[^\\]]+\\]' },
            { name: 'Uses honest range words', uses: '\\b(most|often|usually|many|between)\\b', flags: 'i' },
            { name: 'No absolute words', lacks: '\\b(always|never|normal|behind|should be)\\b', flags: 'i' },
          ],
          hints: [
            'Pick one thing a parent can do tonight, such as naming what the baby looks at.',
            'Use "many" or "most" for any claim about babies, and add a because.',
            'Put the source in square brackets after the claim.',
          ],
          solution: 'Name what your baby is looking at, such as "Red ball! You are looking at the ball." Many babies learn words more easily when adults label what they are already watching, because the word and the thing arrive together. Try it for a few minutes while you play. [CDC milestones, HealthyChildren.org]',
          review: 'Look for something a parent can do, a because, honest range words, no absolutes and a bracketed source.',
          after: 'A tip with a reason and a source: that is the heart of a good guide.',
        },
      },
      {
        note: {
          prompt: 'Which of your guide\'s sections do you find hardest to write, and what could you do to make it easier?',
          example: 'The "when to ask for help" section, because I do not want to scare anyone. I will use the CDC wording and keep it calm.',
        },
      },
    ],
    recap: [
      'Draft four sections: what to expect, what helps, when to ask for help, and sources.',
      'Use honest range words, such as most, often and usually, and avoid always, never, normal and behind.',
      'Give each tip a because and cite the source right after the claim.',
      'Write plainly in your own words and credit anything you quote.',
    ],
    words: [
      { term: 'range', means: 'the span of ages in which most children show a skill' },
      { term: 'citation', means: 'a note that tells readers where a fact came from' },
      { term: 'plain language', means: 'short sentences and everyday words a reader can follow quickly' },
      { term: 'plagiarism', means: 'using someone else\'s words or ideas without credit' },
      { term: 'red flag', means: 'a sign that is worth raising with a professional' },
    ],
    homework: {
      deed: 'Draft all four sections of your Stage Guide, with sources in brackets',
      how: '1. Open your plan and your reader\'s three questions.\n2. Draft the four sections: what to expect, three tips with a because each, when to ask for help, and a source list.\n3. For milestones, make a small table with age and skill areas.\n4. After every claim put the source in brackets.\n5. Add a line at the end: "This guide is general information, not medical advice. Talk to a doctor about your own situation."\n6. Stop when the draft is done even if it is rough. Save it as a document.',
    },
  },
  // ───────────────────────────────────────────── Lesson 15
  {
    id: 'psy201-15',
    title: 'Project: check and improve it',
    minutes: 13,
    goals: [
      'Fact-check each claim against its source',
      'Measure and shorten your sentences for a busy reader',
      'Test the guide with a real reader and make the two best changes',
    ],
    steps: [
      {
        say: 'A draft is a first guess. Now you edit like a professional, with four passes: facts, words, a real reader and fairness.',
        board: {
          title: 'PSY 201 · Lesson 15: Check and improve',
          lines: [
            'Pass 1: facts against sources',
            'Pass 2: sentence length and plain words',
            'Pass 3: a real reader tries it',
            'Pass 4: fairness',
          ],
        },
      },
      { say: 'Pass one is the claim table. List each claim, its source, and whether the source really says it. If you cannot find it, cut it or soften it.' },
      {
        check: {
          ask: 'Your draft says "all 12-month-olds wave bye-bye." The source says "most children." What is the right fix?',
          replies: [
            'Leave it, since it sounds nicer',
            'Change it to "most 12-month-olds" and keep the source',
            'Delete the source',
            'Say it is normal for every baby',
          ],
          right: 1,
          why: 'Your claim should be no stronger than your source. "Most" matches what the CDC says, and "all" goes beyond it.',
        },
      },
      { say: 'Be fair to your sources as well. If one says "many" or "about," keep that softness. Never turn "may help" into "will help."' },
      {
        say: 'Pass two is the words. Count the words, count the sentences and divide. That average tells you how easy the page is to read.',
        board: {
          title: 'Average sentence length',
          lines: [
            'Words ÷ sentences',
            '180 words in 12 sentences = 15 words each',
            'Aim for about 15 to 20',
            'Tired or worried readers need shorter',
          ],
        },
      },
      {
        solve: {
          title: 'How long are the sentences?',
          prompt: 'One paragraph of your draft has 240 words in 10 sentences. What is the average number of words per sentence?',
          answer: 24,
          unit: 'words',
          hints: ['Divide the number of words by the number of sentences.', '240 ÷ 10 = 24.'],
          solution: '240 words ÷ 10 sentences = 24 words per sentence. That is above the 15 to 20 aim. Split the longest sentences and cut filler.',
          after: 'Twenty-four, which is long. Time to split some sentences.',
        },
      },
      { say: 'Your word processor can count words for you. Counting one paragraph by hand once shows you what the number really measures.' },
      {
        say: 'To shorten a sentence, split it where it says "and," "which" or "because," and cut every word you can. Swap jargon for plain words.',
        board: {
          title: 'Tighten',
          lines: [
            'Long: "It is recommended that caregivers consider…"',
            'Short: "Try talking about what your baby sees."',
            'Define a hard word once, or use an easy one',
            'Cut every sentence you can remove',
          ],
        },
      },
      {
        code: {
          title: 'Shorten a sentence',
          kind: 'write',
          prompt: 'Rewrite this as two to four short sentences: "It is recommended that caregivers of children who have not yet begun to say single words by the age of twelve months should consider discussing their concerns with their pediatrician at the next scheduled well-child visit."',
          starter: 'It is recommended that caregivers of children who have not yet begun to say single words by the age of twelve months should consider discussing their concerns with their pediatrician at the next scheduled well-child visit.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Keeps the age', uses: '(12 months|twelve months|one year|a year|first birthday)', flags: 'i' },
            { name: 'Keeps the doctor', uses: '(doctor|pediatrician)', flags: 'i' },
            { name: 'Drops the stiff wording', lacks: '(it is recommended|consider discussing|scheduled)', flags: 'i' },
          ],
          hints: [
            'Turn it into a question or a direct "you" sentence.',
            'Keep the age and the person to talk to, and cut everything else.',
          ],
          solution: 'Is your baby not saying single words by 12 months? Mention it to the doctor at your next checkup. Many children catch up, and a quick check is easy to do.',
          review: 'Look for short sentences, the age, the doctor, and plain words in place of stiff phrases.',
          after: 'Three short lines, and nothing a tired parent has to decode.',
        },
      },
      {
        say: 'Pass three is the most valuable. Give a real reader your guide and a task, then stay quiet and watch.',
        board: {
          title: 'Test with a reader',
          lines: [
            'Task: "Find out when to call the doctor."',
            'Stay quiet. Watch where they pause or frown.',
            'Ask: what is one thing you would try?',
            'Ask: what was unclear or missing?',
            'Fix the top two, then thank them',
          ],
        },
      },
      {
        lab: {
          title: 'Watch a reader use the guide',
          at: 2,
          intro: 'Come to the testing table. Dana is a volunteer reading a sample guide. You watch, you do not help, and then you decide what to change.',
          steps: [
            {
              do: 'Give Dana the guide and a task',
              see: 'Task: find when to call the doctor about a one-year-old. Dana scrolls past two long paragraphs, frowns at the word "regression," and finds the red-flag box on page two.',
            },
            {
              do: 'Read what her behavior tells you',
              ask: 'What does her searching tell you?',
              replies: [
                'The red-flag box is too deep and one word needs plain language',
                'Dana is not a good reader',
                'Nothing useful',
              ],
              right: 0,
              why: 'When a reader hunts for the key part and stumbles on a word, the guide is at fault, not the reader.',
            },
            {
              do: 'Ask what she would try',
              see: 'Dana says, "Naming what he looks at is easy to try." She adds, "I would like a spot to write down the doctor\'s number."',
            },
            {
              do: 'Choose the changes',
              ask: 'Which are the best two changes?',
              replies: [
                'Move red flags first, say "loses a skill," add a line for the phone number',
                'Add more charts and more pages',
                'Cut the tips she liked',
              ],
              right: 0,
              why: 'Fix what the reader stumbled on and add what she asked for. Keep what worked. More pages would make the key part harder to find.',
            },
          ],
          record: 'In your own words: what is the value of watching a reader instead of asking whether they liked it?',
          after: 'Actions show what opinions hide. Make the two best changes and test again if you can.',
        },
      },
      { say: 'Do not defend the guide to your reader. If they stumble, the page is the problem, not the person. Say thank you and write it down.' },
      { say: 'Pass four is fairness. Does the guide blame anyone? Does it assume one kind of family? Say "caregiver," not only "mother."' },
      {
        check: {
          ask: 'Which wording is fairest?',
          replies: [
            'Mothers must read to their babies daily.',
            'A caregiver can read, sing or talk with a baby. Families do this in many ways.',
            'Good parents never let babies cry.',
            'Working parents cannot do this.',
          ],
          right: 1,
          why: 'It includes every caregiver and respects many ways of doing it. The others assume one kind of family or judge parents.',
        },
      },
      { say: 'After your fixes, run the claim table again. Editing can slip in new mistakes, and a quick second look catches them.' },
      { say: 'Keep a change list: what you changed, and why. Two rounds of testing is plenty. You are aiming for better, not perfect.' },
      { say: 'Be careful with anything medical. If a claim feels like advice for one person, cut it, or point to a professional.' },
      {
        note: {
          prompt: 'List the two biggest problems you found in your own draft and how you will fix each.',
          example: 'Problem 1: sentences average 26 words. Fix: split them. Problem 2: red flags are on page two. Fix: move them up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Check facts first: no claim should be stronger than its source. Cut or soften what you cannot find.',
      'Average sentence length is words divided by sentences. Aim for about 15 to 20 and split what runs long.',
      'Test with a real reader. Watch where they stumble, ask what they would try, and fix the top two things.',
      'Check fairness: use "caregiver," avoid blame, and keep medical talk general.',
    ],
    words: [
      { term: 'claim table', means: 'a list of claims, their sources and whether each source supports them' },
      { term: 'readability', means: 'how easy a text is to read, often judged by sentence length' },
      { term: 'usability test', means: 'watching a real person use something to see where it fails' },
      { term: 'jargon', means: 'technical words a general reader may not know' },
      { term: 'change list', means: 'a record of what you changed and why' },
    ],
    homework: {
      deed: 'Fact-check your guide, shorten it, and test it with one real reader',
      how: '1. Make a claim table: each claim, its source, and yes or no for whether the source says it. Fix every no.\n2. Pick your longest paragraph, count its words and sentences, and work out the average. Split sentences until it is about 15 to 20.\n3. Replace or explain every technical word.\n4. Give a real reader the guide and a task. Stay quiet and watch. Then ask what one thing they would try and what was unclear.\n5. Make the top two changes and note them in a change list.\n6. Keep the claim table, the change list and the new draft.',
    },
  },
  // ───────────────────────────────────────────── Lesson 16
  {
    id: 'psy201-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the guide with a clean page and hand it to your reader',
      'Write a résumé line, a portfolio note and a 60-second story about it',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'You have a checked, tested guide. Today you finish it, give it away, and learn to say what you did so that an employer or a school remembers it.',
        board: {
          title: 'PSY 201 · Lesson 16: Finish and show it',
          lines: [
            'A clean, finished page',
            'Handing it over, and privacy',
            'The résumé line, portfolio and story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A finished guide has a few details people forget. Check them all before you hand it over.',
        board: {
          title: 'The finished page',
          lines: [
            'Title, reader and date at the top',
            'Headings, a milestone table, a red-flag box',
            'Large readable type and plenty of white space',
            'Source list and "general information, not medical advice"',
            '"Reviewed by" a real reader, with permission',
          ],
        },
      },
      { say: 'Save it as a PDF so the layout holds on any device, and print one copy. Many readers like paper they can put on a fridge.' },
      {
        check: {
          ask: 'Which footer is right for the guide?',
          replies: [
            'This guide will cure your child.',
            'General information only, not medical advice. Ask your doctor about your own case.',
            'Trust me, I studied this.',
            'No footer is needed.',
          ],
          right: 1,
          why: 'It says what the guide is and is not, and sends the reader to a professional for their own case. The others overclaim or leave the reader unsure.',
        },
      },
      { say: 'When you hand it over, say a few words about what is in it. Ask whether you may keep a copy, and what they would like changed.' },
      { say: 'Protect privacy. Do not put a real child\'s name, photo or health details in the guide without a parent\'s clear permission. Examples can be made up.' },
      {
        say: 'You may be asked to talk about it for two minutes. Three points are enough.',
        board: {
          title: 'Two-minute talk',
          lines: [
            'Who it is for, and why you chose them',
            'Three things in it',
            'One thing the check changed',
            'One thing you would do next',
          ],
        },
      },
      {
        say: 'Now the résumé line. A good one starts with a strong verb, says what, for whom, and shows a real result or number.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what + for whom + result',
            '"Wrote a two-page guide to infant milestones for a new parent"',
            '"Fact-checked every claim against CDC and AAP sources"',
            '"Tested with two readers and cut sentences from 24 to 16 words"',
            'Say only what you really did',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best résumé bullet?',
          replies: [
            'Helped with a project about kids',
            'Responsible for child development stuff',
            'Wrote a two-page first-year guide for a new parent, fact-checked against CDC and AAP',
            'Worked on psychology',
          ],
          right: 2,
          why: 'It begins with a strong verb and says what, for whom, and how it was checked. The others are vague and give no way to judge the work.',
        },
      },
      {
        solve: {
          title: 'The number in your bullet',
          prompt: 'In testing, your average sentence length fell from 24 words to 16 words. By what percent did it fall? Round to the nearest whole number.',
          answer: 33,
          tolerance: 0.6,
          unit: 'percent',
          accept: ['33%', '33.3'],
          hints: ['Find the drop first: 24 − 16.', '8 ÷ 24 = 0.333, so about 33 percent.'],
          solution: 'The drop is 24 − 16 = 8 words. 8 ÷ 24 = 0.333, so the average fell by about 33 percent. Use your own real numbers in your bullet.',
          after: 'About a third. A number like that makes a bullet believable.',
        },
      },
      {
        say: 'For a portfolio, keep the PDF, a short note about your reader and what you changed after testing, and your source list. A shared folder works.',
      },
      {
        say: 'For an interview, tell it as a story with four beats. It is easier to remember and easy to follow.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: a cousin was expecting and worried',
            'Task: write a guide she could use in two minutes',
            'Action: interviewed her, checked sources, tested it',
            'Result: she used it, and I cut the jargon',
          ],
        },
      },
      { say: 'Guides age. The CDC updated its milestone lists in 2022. Look again every year, and date your guide so readers know how old it is.' },
      {
        say: 'Where next? This project sits near several kinds of work and several classes.',
        board: {
          title: 'What to learn next',
          lines: [
            'PSY 202: how people shape one another',
            'PSY 203: research methods, to judge studies well',
            'PSY 301 and 304: disorders and how counselors help',
            'Work near it: teaching, nursing, counseling, social work, HR',
          ],
        },
      },
      { say: 'Whatever you choose, the habits from this project travel: a named reader, honest ranges, checked sources and a test with a real person.' },
      {
        explain: {
          ask: 'In your own words, tell the story of your project in four sentences: situation, task, action and result.',
          look: ['reader', 'sources', 'tested', 'changed', 'result'],
          model: 'My cousin was expecting and worried about the first year. I set out to write a guide she could use in two minutes. I interviewed her, checked every claim against CDC and AAP pages, and tested it with a reader. She used it, and testing helped me cut the jargon.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé bullets (20 to 60 words) about your Stage Guide. Start with a strong verb, say for whom, and include a number or a named source.',
          starter: 'Responsible for helping with a project about children.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Starts with a strong verb', uses: '^(Wrote|Created|Designed|Researched|Produced|Built|Tested|Fact-checked|Drafted)', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names a source or a reader', uses: '(CDC|AAP|NIH|source|reader|parent|caregiver)', flags: 'i' },
            { name: 'No vague phrases', lacks: '\\b(helped|assisted|responsible for|worked on|stuff)\\b', flags: 'i' },
          ],
          hints: [
            'Start with Wrote, Created or Designed.',
            'Add for whom and what you checked it against.',
            'Put in one real number, such as pages, readers tested or sentence length.',
          ],
          solution: 'Wrote and fact-checked a two-page guide to the first year for a new parent, using CDC and AAP sources. Tested it with two readers and revised it, cutting average sentence length from 24 to 16 words.',
          review: 'Look for a strong verb, a named reader or source, a real number and no vague phrases.',
          after: 'Now put your own real numbers in, and you have a line you can use.',
        },
      },
    ],
    recap: [
      'A finished guide has a title, reader and date, a table, a red-flag box, sources and a not-medical-advice note.',
      'Hand it over with a few words, ask permission to keep a copy, and protect real children\'s privacy.',
      'A résumé bullet is a strong verb, what, for whom and a real result. An interview story has four beats.',
      'Date your guide, update it each year, and carry the habits forward.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work to show others' },
      { term: 'résumé bullet', means: 'one line about something you did, with a result' },
      { term: 'STAR story', means: 'a story told as situation, task, action and result' },
      { term: 'peer review', means: 'checking by another person before work is final' },
    ],
    homework: {
      deed: 'Finish your guide, give it to your reader, and write your résumé line',
      how: '1. Make the last fixes from your testing and add title, reader, date, source list and the not-medical-advice note.\n2. Save a PDF and print one copy.\n3. Give it to your reader. Ask whether you may keep a copy, and what they would change.\n4. Write one or two résumé bullets using your own real numbers, plus a four-sentence story in situation, task, action, result.\n5. Make a folder for your portfolio with the PDF, your source list and a short note about what testing changed.\n6. Write one thing you would learn next, and why.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which prenatal stage is when the organs take shape, and so is most sensitive to harmful substances?',
    replies: ['Germinal', 'Fetal', 'Embryonic', 'Neonatal'],
    right: 2,
    why: 'The embryonic stage, weeks 3 to 8, is when the organs form. A teratogen then can cause the most serious defects.',
  },
  {
    ask: 'A baby is shown two pictures and looks much longer at one. What can a researcher conclude?',
    replies: ['The baby understands the picture', 'The baby can tell them apart and finds one more interesting', 'The baby is bored by the other one forever', 'Nothing at all'],
    right: 1,
    why: 'Looking longer shows discrimination and a preference. It does not tell us what the baby understands about it.',
  },
  {
    ask: 'A 9-month-old reaches under a cloth for a toy that you hid. What does this show?',
    replies: ['Conservation', 'Egocentrism', 'Authoritative parenting', 'Object permanence'],
    right: 3,
    why: 'Searching for a hidden object shows she knows it still exists when out of sight, which is object permanence.',
  },
  {
    ask: 'In the Strange Situation, a baby is distressed when his mother leaves, goes to her on return, and calms quickly. This is which pattern?',
    replies: ['Secure', 'Avoidant', 'Ambivalent', 'Disorganized'],
    right: 0,
    why: 'Distress at parting, seeking comfort and quick recovery with the caregiver as a safe base is the secure pattern.',
  },
  {
    ask: 'A father sets clear limits, explains the reasons, and listens to his child\'s side. Which parenting style is this?',
    replies: ['Authoritarian', 'Permissive', 'Authoritative', 'Neglectful'],
    right: 2,
    why: 'High warmth with firm, explained limits is authoritative parenting.',
  },
  {
    ask: 'Two glasses hold the same juice. A six-year-old insists the tall thin one has more than the short wide one. Piaget would say she cannot yet:',
    replies: ['Conserve quantity', 'Pretend', 'Form attachments', 'Use language'],
    right: 0,
    why: 'Failing to see that quantity stays the same when shape changes marks the preoperational stage. Conservation arrives in the concrete operational stage.',
  },
  {
    ask: 'A student is trying out several majors and clubs and has not yet chosen a path. In Marcia\'s terms, this is:',
    replies: ['Foreclosure', 'Achievement', 'Diffusion', 'Moratorium'],
    right: 3,
    why: 'Active exploring without commitment is moratorium. Foreclosure is commitment without exploring; diffusion is neither.',
  },
  {
    ask: 'Two people both say the man should steal the drug. One fears jail if his wife dies; the other cites the value of life over property. What does Kohlberg score?',
    replies: ['Only their answer, which is the same', 'The reasoning, which is at different levels', 'Whether they feel guilty', 'Their age'],
    right: 1,
    why: 'Kohlberg scores the reason, not the choice. Avoiding punishment is preconventional; principles about life are postconventional.',
  },
  {
    ask: 'A 70-year-old scores below a 22-year-old on a timed puzzle task but higher on a vocabulary test. This is best explained by:',
    replies: ['Dementia in the older adult', 'Fluid ability declining while crystallized knowledge holds', 'Poor motivation', 'Identity diffusion'],
    right: 1,
    why: 'Timed, novel tasks lean on fluid ability, which slows with age. Vocabulary leans on crystallized knowledge, which accumulates.',
  },
  {
    ask: 'Which is the best thing to say to a friend whose mother just died?',
    replies: ['"She is in a better place."', '"Everything happens for a reason."', '"I am so sorry. Can I bring dinner Thursday?"', '"You should be over it soon."'],
    right: 2,
    why: 'A plain condolence and a specific offer help. Cliches and silver linings often leave grieving people feeling unheard.',
  },
  {
    ask: 'Two observers each marked 40 ten-second intervals. They matched in 34 of them. What is their percent agreement?',
    replies: ['75%', '85%', '90%', '94%'],
    right: 1,
    why: 'Agreement is matches divided by intervals. 34 ÷ 40 = 0.85, or 85%, above the common aim of 80%.',
  },
  {
    ask: 'Which is the best operational definition of "interrupting" in a study of classroom talk?',
    replies: [
      'Being rude when someone else is talking',
      'Talking at a bad moment',
      'Seeming impatient to speak',
      'Starting to speak while another person is still speaking',
    ],
    right: 3,
    why: 'Only the last describes something two observers could see and hear in the same way. The others are judgments about manners or feelings.',
  },
  {
    ask: 'A baby born 12 weeks early is 40 weeks old counted from her birthday. Her milestones should be compared with which age?',
    replies: ['40 weeks', '12 weeks', '52 weeks', '28 weeks'],
    right: 3,
    why: 'Corrected age is age since birth minus the weeks born early: 40 − 12 = 28 weeks.',
  },
  {
    ask: 'A one-time study finds people over 70 score lower on a reading test than people under 30, and also had fewer years of schooling. What is the best caution?',
    replies: [
      'The gap may reflect differences in schooling between birth cohorts, not aging',
      'Reading always declines sharply after 70',
      'The study must be longitudinal',
      'The result proves schooling caused the gap',
    ],
    right: 0,
    why: 'People born in different years differ in schooling, so age and cohort are mixed. A one-time study of different ages cannot separate them.',
  },
  {
    ask: 'A parent\'s questionnaire scores below the cutoff. Which statement is best for the clinic staff member to make?',
    replies: [
      'Your child has a developmental disorder.',
      'There is nothing to worry about.',
      'This was a screening, not a diagnosis. We will recheck it and the clinician will decide what comes next.',
      'You should have noticed this earlier.',
    ],
    right: 2,
    why: 'A screen only flags a closer look. Staff describe it plainly and let a qualified clinician decide. Labeling, brushing off or blaming would each be wrong.',
  },
  {
    ask: 'Which belongs in a teacher\'s anecdotal record?',
    replies: [
      'He is a withdrawn child.',
      'Mon 9:40, reading corner. He turned a page, looked at the door, and said, "Is it time yet?"',
      'He probably has trouble at home.',
      'He is obviously anxious.',
    ],
    right: 1,
    why: 'Only the second gives the day, time and place and what the child did and said. The others are labels and guesses.',
  },
  {
    ask: 'A colleague is back at work this week after his mother died. What is the best way for a manager to begin?',
    replies: [
      'Ask whether he is over it yet',
      'Give him double work to keep him busy',
      'Say nothing, to avoid upsetting him',
      'Welcome him back, ask what would help, and mention HR and EAP options',
    ],
    right: 3,
    why: 'It gives him control and offers practical help. Asking about getting over it, ignoring the loss or loading him with work all miss what he needs.',
  },
  {
    ask: 'A 79-year-old who is usually clear-headed becomes confused and very drowsy over one morning. What is the best step?',
    replies: [
      'Wait a week to see if it passes',
      'Assume it is normal aging',
      'Get medical care today, because a sudden change can signal a serious problem',
      'Quiz him with memory questions at home',
    ],
    right: 2,
    why: 'Sudden confusion is not normal aging and can come from infection or other illness. It needs prompt medical care. Quizzing him at home only delays that.',
  },
  {
    ask: 'Your guide says "every baby sits up alone by 6 months," but your source says most do. What is the best fix?',
    replies: [
      'Leave it, because it is simpler',
      'Change it to "most babies," keep the source, and add that some sit a little earlier or later',
      'Delete the source but keep the claim',
      'Add the word "normal" to the sentence',
    ],
    right: 1,
    why: 'A claim should never be stronger than its source. "Most" matches the evidence, and noting the range keeps readers from worrying needlessly.',
  },
  {
    ask: 'In a test, your reader hunts through two pages before finding the red-flag box. What is the best revision?',
    replies: [
      'Tell the reader to look more carefully',
      'Make the box smaller',
      'Add more pages of background first',
      'Move the red-flag box to the first page and give it a clear heading',
    ],
    right: 3,
    why: 'When readers cannot find the key part, the guide is at fault. Putting it first with a clear heading fixes what the reader struggled with.',
  },
];
