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
      link: 'https://www.cdc.gov/ncbddd/actearly/index.html',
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
];
