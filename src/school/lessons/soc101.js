// SOC 101 — Intro to Sociology. Professor Anneliese Sjoberg, the Observation Lab
// (the Agora, Highstrand Commons). The sociological eye, culture, groups and
// socialization, inequality (class, race, gender), and the institutions of
// family, school, work and government — the first term of sociology as it is
// taught today. Its stations: 0 the demonstration table (norms broken and kept),
// 1 the one-way glass (a waiting room, a classroom), 2 the testing table (the
// paired résumés). Dana and Tomas help. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'soc101-1',
    title: 'Seeing the social world: the sociological eye',
    minutes: 12,
    goals: [
      'Tell a personal trouble from a public issue',
      'Explain what a social fact is and how it shapes a person',
      'Compare two groups fairly with a rate instead of a raw count',
    ],
    steps: [
      {
        say: "Welcome to the Observation Lab. I'm Professor Sjoberg. Sit anywhere. Today you learn to see something most people never notice.",
        board: {
          title: 'SOC 101 · Lesson 1: The sociological eye',
          lines: [
            'Personal troubles and public issues',
            'Social facts: forces we cannot see',
            'Rates, not raw counts',
            'Three lenses on the same scene',
          ],
        },
      },
      { say: 'I study how toddlers learn to share. Put one child alone in a room and you learn little. Put her with a friend, and she acts differently.' },
      { say: 'Put her with a stranger and she acts differently again. Same child, three behaviors. Other people are part of every choice she makes.' },
      {
        say: 'Sociology studies that: how groups and society shape what people do and become. C. Wright Mills called the skill the sociological imagination.',
        board: {
          title: 'The sociological imagination (Mills, 1959)',
          lines: [
            'Personal trouble: it hits one person, in his own life',
            'Public issue: it reaches many, and has social causes',
            'Skill: see how a life and its society connect',
            'Ask: what is happening to many people, not just me?',
          ],
        },
      },
      { say: 'Sociology is a science of patterns. It does not ask whether one person is good or bad. It asks what pattern a person is part of.' },
      { say: 'Here is a case. Your rent goes up and you cannot pay. It feels personal. You blame your budget, your job, yourself.' },
      { say: 'Now suppose rents have climbed faster than pay across a whole city, and thousands are behind. That is no longer one budget. It is a pattern.' },
      {
        check: {
          ask: 'A town of 5,000 loses its one factory, and 400 workers lose their jobs at once. How would a sociologist read it?',
          replies: [
            'Each of the 400 made a personal mistake',
            'The 400 all happened to be unlucky in the same week',
            'A public issue: one event in the town’s economy hit many lives',
          ],
          right: 2,
          why: 'When a pattern hits many people at once, the cause is in the setting, not in each person. The sociologist looks at the factory and the town’s job market.',
        },
      },
      {
        say: 'Émile Durkheim showed this in 1897. He studied suicide, the most private act there is, and found rates differed from group to group.',
        board: {
          title: 'Social facts (Durkheim)',
          lines: [
            'A social fact: a way of acting that exists outside you',
            'It pushes on you, and you often do not notice',
            'Examples: language, money, a school bell, a dress code',
            'Groups have patterns that no single person explains',
          ],
        },
      },
      { say: 'A hard subject, and a real lesson. You can study a pattern of a group even when each person has private reasons that no study can see.' },
      { say: 'To compare groups you need a fair measure. A bigger town has more of everything. So sociologists use a rate: cases per 1,000 people.' },
      {
        solve: {
          title: 'Which town has more burglary?',
          prompt: 'Town A has 15,000 people and reported 45 burglaries last year. Town B has 40,000 people and reported 60. What is Town A’s rate, in burglaries per 1,000 people?',
          answer: 3,
          unit: 'per 1,000',
          hints: [
            'First find how many thousands of people live in Town A: 15,000 ÷ 1,000 = 15.',
            'Divide the cases by the thousands of people: 45 ÷ 15 = ?',
          ],
          solution: 'Town A: 45 ÷ 15 = 3 per 1,000. Town B: 60 ÷ 40 = 1.5 per 1,000. Town B has more burglaries in all, but Town A has double the rate.',
          after: 'Raw counts follow population. Rates let you compare towns of any size.',
        },
      },
      {
        say: 'One scene can be read three ways. Sociologists use three lenses. You will study each properly in a later class. For now, just meet them.',
        board: {
          title: 'Three lenses on one scene',
          lines: [
            'Functionalist: what job does this do for society?',
            'Conflict: who gains, who loses, who holds power?',
            'Symbolic interactionist: what does it mean to the people in it?',
            'Take a school: sorting? advantage? a shared identity?',
          ],
        },
      },
      {
        check: {
          ask: 'A student says, "Schools mostly help kids from rich families stay on top." Which lens is that?',
          replies: ['Functionalist', 'Symbolic interactionist', 'Conflict', 'None of the three'],
          right: 2,
          why: 'It asks who gains and who loses, and it points at advantage and power. That is the conflict lens. A functionalist would ask what the school does for society.',
        },
      },
      {
        lab: {
          title: 'The waiting room',
          at: 1,
          intro: 'Come over to the one-way glass. Tomas has a waiting room set up next door. They cannot see us. Watch what no one tells them to do.',
          steps: [
            {
              do: 'Look through the glass',
              see: 'Our side is dim and theirs is bright, so the mirror turns clear. Next door: a plain waiting room, eight chairs in a row along one wall, a table of magazines.',
            },
            {
              do: 'Watch the first person arrive',
              see: 'A woman comes in and looks along the row. She sits down in the chair at one end and takes out her phone.',
            },
            {
              do: 'Watch the second person arrive',
              ask: 'A man arrives. The room is empty except for her chair. Where is he most likely to sit?',
              replies: ['In the chair right next to her', 'At the far end of the row', 'In the middle of the row'],
              right: 1,
              why: 'In the U.S., strangers usually put as much space as they can between themselves. No sign tells them so. It is an unwritten rule.',
            },
            {
              do: 'Watch the third person arrive',
              see: 'A third person comes in and takes a seat about halfway between the first two. The row fills from the ends and the middle before anyone sits shoulder to shoulder.',
            },
            {
              do: 'Send Tomas in to sit close',
              see: 'Tomas, who is in on it, sits one chair from a man in a nearly empty row. The man shifts his bag, looks away, and a minute later moves a seat farther along.',
            },
            {
              do: 'Think it through',
              ask: 'Tomas broke no law, and nobody spoke to him. Why did the man move?',
              replies: [
                'A law says to keep two seats apart',
                'He disliked Tomas personally',
                'An unwritten rule about personal space was broken',
              ],
              right: 2,
              why: 'That is a social fact at work. The rule lives in the group, not in the man, and he felt it even though he could not name it.',
            },
          ],
          record: 'In your own words: name one unwritten rule you followed today, and how you would feel if you broke it.',
          after: 'You just saw a social force with your own eyes. Sociologists spend careers finding rules like that one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a personal trouble different from a public issue? Give an example.',
          look: ['personal', 'public', 'many', 'social'],
          model: 'A personal trouble is felt by one person and seems to come from their own choices. A public issue reaches many people because of how society is arranged, like a city where rents outrun pay.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: when you see a person, ask what is behind them. A group, a rule, a setting. That is the sociological eye.' },
    ],
    recap: [
      'A personal trouble hits one life. A public issue reaches many and has social causes. Seeing both is the sociological imagination.',
      'A social fact is a way of acting that lives outside any one person and still presses on all of them.',
      'Compare groups with rates, such as cases per 1,000 people, not raw counts.',
      'Functionalist, conflict and interactionist lenses ask three different questions about the same scene.',
    ],
    words: [
      { term: 'sociology', means: 'the study of how groups and society shape what people do and become' },
      { term: 'sociological imagination', means: 'seeing how one life connects to the society around it' },
      { term: 'personal trouble', means: 'a problem felt by one person in their own life' },
      { term: 'public issue', means: 'a problem reaching many people, with social causes' },
      { term: 'social fact', means: 'a way of acting that exists outside the individual and presses on them' },
      { term: 'rate', means: 'how many cases per fixed number of people, such as per 1,000' },
    ],
    homework: {
      deed: 'Watch one public place for 15 minutes and list its unwritten rules',
      how: 'Sit in a cafeteria, bus stop or waiting area for fifteen minutes. Write down five unwritten rules you see people follow: where they stand, sit or look, how they queue. Then name one rule that, if broken, would make people uncomfortable.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'soc101-2',
    title: 'Culture, groups and socialization',
    minutes: 13,
    goals: [
      'Tell values, folkways, mores and laws apart',
      'Explain how family, peers, school and media socialize a person',
      'Tell primary groups from secondary groups, and in-groups from out-groups',
    ],
    steps: [
      {
        say: "Welcome back. Today: where all those unwritten rules come from, and how each of us ends up carrying them without a single lecture.",
        board: {
          title: 'SOC 101 · Lesson 2: Culture, groups, socialization',
          lines: [
            'Culture: values, norms, symbols',
            'Folkways, mores and laws',
            'Socialization: how we learn it',
            'Groups: who we belong with',
          ],
        },
      },
      {
        say: 'Culture is the shared way of life of a group: what its people believe, value, make and do. It has things, and it has ideas.',
        board: {
          title: 'What culture is made of',
          lines: [
            'Material culture: tools, clothes, buildings, phones',
            'Nonmaterial culture: ideas and rules',
            'Values: what a group thinks is good (honesty, privacy)',
            'Norms: rules for how to act. Symbols: signs with meaning',
            'Language is the biggest symbol system',
          ],
        },
      },
      { say: 'A value is a belief about what is good. A norm is the rule that follows from it. If privacy is a value, knocking before you enter is a norm.' },
      {
        say: 'Norms come in strengths. William Graham Sumner, an early American sociologist, named the two big kinds more than a century ago.',
        board: {
          title: 'Norms and sanctions',
          lines: [
            'Folkway: a mild custom (say thanks, wait in line)',
            'Mores (MOR-ayz): norms with moral weight (betraying a trust)',
            'Law: a norm the state writes down and enforces',
            'Sanction: the reward or punishment for following a norm',
            'Formal (a fine, a prize) or informal (a glare, a smile)',
          ],
        },
      },
      {
        check: {
          ask: 'A man takes a loud speakerphone call in a silent library. People glare and shush him. What is happening?',
          replies: [
            'A formal positive sanction',
            'An informal negative sanction for breaking a folkway',
            'A law is being enforced',
          ],
          right: 1,
          why: 'Nobody has the power to fine him. The glares are an informal sanction, and the rule he broke is a mild custom, so it is a folkway.',
        },
      },
      { say: 'Cultures differ, and it is easy to judge a different one by your own. Sumner named that habit ethnocentrism: seeing your own way as the right one.' },
      { say: 'Sociologists try cultural relativism instead. First understand a practice in its own setting. That does not mean approving everything.' },
      {
        lab: {
          title: 'Norms show when they are broken',
          at: 0,
          intro: 'Come to the demonstration table. Dana and Tomas laid out cards and a few objects. We will find out how much of daily life runs on unspoken rules.',
          steps: [
            {
              do: 'Read the first card',
              see: 'The card says: "Face the doors in an elevator." Dana says no one ever taught her that. Everyone just does it, and it feels odd to stand any other way.',
            },
            {
              do: 'Read the second card',
              see: 'In the 1960s the sociologist Harold Garfinkel asked his students to act like polite boarders in their own homes for a while. Families were puzzled, then upset, and some thought the student was ill.',
            },
            {
              do: 'Think about what it showed',
              ask: 'The students broke no law, yet the families reacted strongly. What did that show?',
              replies: [
                'Families are easily angered',
                'Daily routines run on unspoken rules that people care about',
                'The students were rude on purpose',
              ],
              right: 1,
              why: 'Because the rules are unspoken, we notice them only when someone breaks them. Garfinkel used the reaction to bring the hidden rules to light.',
            },
            {
              do: 'Sort Tomas’s three cards',
              ask: 'Which card breaks one of the mores, the norms with moral weight?',
              replies: [
                'Wearing mismatched socks to class',
                'Parking in a spot marked No Parking',
                'Telling everyone a secret a friend trusted you with',
              ],
              right: 2,
              why: 'Socks are a folkway. The parking rule is a law. Betraying a friend’s trust carries moral weight, with no law needed: that breaks the mores.',
            },
            {
              do: 'Look at the wedding ring on the table',
              ask: 'The ring is material culture. What is the nonmaterial culture that goes with it?',
              replies: [
                'What marriage means and promises, which the ring stands for',
                'The gold it is made of',
                'The price on the jeweler’s receipt',
              ],
              right: 0,
              why: 'The ring is a thing. Its meaning is a shared idea, and a ring only works as a symbol because a group agrees on that meaning.',
            },
          ],
          record: 'In your own words: which was more surprising to you, a rule nobody taught you, or how strongly people reacted when it was broken?',
          after: 'Rules you never noticed are still rules. Learning to see them is half of this course.',
        },
      },
      {
        say: 'So how do we pick up all this? Socialization: the lifelong process of learning a culture and becoming a member of society.',
        board: {
          title: 'Agents of socialization',
          lines: [
            'Family: the first and often the strongest',
            'Peers: friends teach styles, slang, and what is cool',
            'School: knowledge, schedules, and unwritten rules',
            'Media: stories and images about who to be',
            'Work and religion teach too, all through life',
          ],
        },
      },
      { say: 'Charles Cooley said we learn who we are from other people. He called it the looking-glass self, around 1902.' },
      {
        say: 'You imagine how others see you. You imagine how they judge you. Then you feel something about it, and it shapes who you become.',
        board: {
          title: 'The looking-glass self (Cooley)',
          lines: [
            '1. I imagine how you see me',
            '2. I imagine how you judge what you see',
            '3. I feel proud or ashamed, and I adjust',
            'Example: friends laugh, so "I am the funny one"',
          ],
        },
      },
      {
        check: {
          ask: 'A girl is praised as "the quiet, serious one" by her teachers and classmates. She begins to see herself that way. This is…',
          replies: [
            'The looking-glass self',
            'Ethnocentrism',
            'A formal sanction',
            'Cultural relativism',
          ],
          right: 0,
          why: 'She is learning her self-image from how others see her. That is Cooley’s looking-glass self, step by step.',
        },
      },
      { say: 'George Herbert Mead added that children learn by playing roles. A child plays "doctor" or "parent" and learns to see through someone else’s eyes.' },
      { say: 'In time she learns the rules of the game as a whole, what the whole group expects. Mead called that the generalized other.' },
      {
        say: 'Now groups. People belong to groups, and groups shape how we act. Sociologists sort them by closeness and by who is in or out.',
        board: {
          title: 'Kinds of groups',
          lines: [
            'Primary group: small, close, lasting (family, close friends)',
            'Secondary group: larger, goal-based (a class, a workplace)',
            'In-group: "us". Out-group: "them"',
            'Reference group: the group we measure ourselves against',
          ],
        },
      },
      {
        check: {
          ask: 'A 200-person lecture course meets for one semester for credit. Which group is it?',
          replies: ['A primary group', 'A secondary group', 'An out-group'],
          right: 1,
          why: 'It is large, formal and goal-based, and it will end. Those are secondary groups. A primary group is small and personal and lasts.',
        },
      },
      {
        note: {
          prompt: 'Name one norm you follow without thinking, and say who or what taught it to you.',
          example: 'I take my shoes off at a friend’s door. My parents did it, and I learned it before I could explain it.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: culture is the rulebook nobody hands you, and socialization is how you learned it anyway.' },
    ],
    recap: [
      'Values say what is good. Norms say how to act. Folkways are mild, mores carry moral weight, and laws are enforced by the state.',
      'Sanctions reward or punish following norms. They can be formal, like a fine, or informal, like a glare.',
      'Socialization is how we learn culture, through family, peers, school and media. Cooley and Mead showed we learn our selves from others.',
      'Primary groups are close and lasting. Secondary groups are larger and goal-based. In-groups are "us", out-groups "them".',
    ],
    words: [
      { term: 'culture', means: 'the shared beliefs, values, norms, symbols and things of a group' },
      { term: 'norm', means: 'a rule about how to act in a group' },
      { term: 'folkway', means: 'a mild custom that is expected but not strictly enforced' },
      { term: 'mores', means: 'strong norms with moral weight; breaking one is seen as wrong' },
      { term: 'sanction', means: 'a reward or punishment that backs up a norm' },
      { term: 'socialization', means: 'the lifelong process of learning a culture and one’s place in society' },
      { term: 'looking-glass self', means: 'Cooley’s idea that we form our self-image from how we imagine others see us' },
      { term: 'primary group', means: 'a small, close, lasting group like family or close friends' },
    ],
    homework: {
      deed: 'Interview someone about a norm that is different where they grew up',
      how: 'Talk with a classmate, relative or friend who grew up in another place or country. Ask what everyday custom surprised them most when they came here, and what it was like where they grew up. Take notes. Then say what the norm tells you about that group’s values.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'soc101-3',
    title: 'Inequality: class, race and gender',
    minutes: 14,
    goals: [
      'Tell income from wealth, and read a median against a mean',
      'Explain why race and gender are social constructions that still have real effects',
      'Tell personal discrimination from structural discrimination',
    ],
    steps: [
      {
        say: 'Welcome back. Today is the hardest topic in the course, and the most useful. We will go slowly, and we will use evidence.',
        board: {
          title: 'SOC 101 · Lesson 3: Inequality',
          lines: [
            'Class: income, wealth, jobs, education',
            'Race and gender as social ideas',
            'Prejudice and structural discrimination',
            'Intersections',
          ],
        },
      },
      {
        say: 'Social stratification means a society ranks people in layers, like layers of rock. Where you start affects where you can go.',
        board: {
          title: 'What puts people in layers',
          lines: [
            'Class: money, job and schooling (what you can buy and do)',
            'Status: social honor and respect',
            'Power: getting your way, even against others',
            '(Max Weber named these three)',
          ],
        },
      },
      {
        say: 'Class has two money parts that people mix up. Income is what flows in. Wealth is what you own, minus what you owe.',
        board: {
          title: 'Income and wealth',
          lines: [
            'Income: money coming in over a period (pay, interest)',
            'Wealth: assets minus debts (home, savings, loans owed)',
            'A new doctor: high income, large loans, little wealth',
            'Wealth can be passed down; income usually cannot',
          ],
        },
      },
      {
        check: {
          ask: 'Maya earns $30,000 a year. She owns her house, worth $300,000, with no mortgage, and owes nothing else. How do you describe her?',
          replies: [
            'High income and high wealth',
            'Low income, but real wealth',
            'Low income and no wealth',
          ],
          right: 1,
          why: 'Her yearly flow of money is small, but she owns an asset worth as much as ten years of her pay. Income and wealth are different measures.',
        },
      },
      { say: 'Wealth is far more unevenly spread than income. And a few very high numbers can fool an average. So how do we describe a typical household?' },
      {
        say: 'The mean adds everything up and divides by the count. The median is the middle value in line. One giant income drags the mean up, not the median.',
        board: {
          title: 'Mean and median',
          lines: [
            'Mean: add all the values, divide by how many',
            'Median: sort them, take the middle one',
            'A few very rich households pull the mean up',
            'So reports of "typical" income usually give the median',
          ],
        },
      },
      {
        solve: {
          title: 'The typical household',
          prompt: 'Five households on one street earn $28,000, $35,000, $41,000, $52,000 and $344,000 a year. What is the median income?',
          answer: 41000,
          unit: 'dollars',
          accept: ['$41,000', '41000.00'],
          hints: [
            'Put the incomes in order. They already are. Which one is in the middle of five?',
            'The third of the five incomes is the median: $41,000.',
          ],
          solution: 'Sorted, the middle (third) of five is $41,000. The mean is (28 + 35 + 41 + 52 + 344) thousand ÷ 5 = $100,000. The one big income makes the mean look rich.',
          after: 'Four of the five households earn well under the mean. Which number you quote changes the story.',
        },
      },
      { say: 'Can a person move between layers? That is social mobility. Some move up, some down, and a child can end up in a different class than her parents.' },
      { say: 'Mobility is real, but starting points matter. Family wealth, schools and neighbors all make the climb easier for some than for others.' },
      {
        say: 'Now race. Most human traits vary gradually from place to place, with no clean lines between groups. Racial categories are lines societies drew.',
        board: {
          title: 'Race as a social construction',
          lines: [
            'The lines between racial categories change across time',
            'The U.S. Census has changed its race categories many times',
            'Constructed does not mean unreal or harmless',
            'Ethnicity: shared ancestry, culture, language',
          ],
        },
      },
      { say: 'W. I. Thomas put it this way: if people define situations as real, they are real in their consequences. A made-up line can still shape a life.' },
      {
        say: 'Gender works the same way. Sex is about biological categories. Gender is the set of social expectations that a society attaches to them.',
      },
      { say: 'In the U.S., the median full-time woman earns less than the median full-time man. Studies find part of that gap remains even after job and hours.' },
      {
        lab: {
          title: 'The paired résumés',
          at: 2,
          intro: 'Come to the testing table. Dana and Tomas laid out two stacks of résumés. This is how researchers measure discrimination that nobody admits to.',
          steps: [
            {
              do: 'Lay out the two stacks',
              see: 'Each résumé in stack A has a near-twin in stack B: the same kind of schooling, jobs and skills. Only the first and last names at the top are different.',
            },
            {
              do: 'Ask why the twins are identical',
              ask: 'Why do researchers make the résumés match in everything but the name?',
              replies: [
                'To save the researchers paper',
                'So employers see fewer résumés',
                'So any gap in callbacks can be traced to the name',
              ],
              right: 2,
              why: 'If only one thing differs, a difference in the results is hard to blame on anything else. That is the logic of a controlled comparison.',
            },
            {
              do: 'Make a prediction',
              ask: 'If names did not matter to employers at all, what should the callbacks look like?',
              replies: [
                'About equal for both stacks',
                'Stack A far ahead',
                'Stack B far ahead',
              ],
              right: 0,
              why: 'Identical qualifications, equal treatment: about equal callbacks. A big gap would be the surprise.',
            },
            {
              do: 'Read the result card',
              see: 'In a 2004 study, Bertrand and Mullainathan sent about 5,000 résumés to job ads in Boston and Chicago. Names common among white Americans drew about 50 percent more callbacks than names common among Black Americans.',
            },
            {
              do: 'Discuss it with Tomas',
              ask: 'No one asked employers about race. What kind of evidence is this?',
              replies: [
                'Proof that every single employer is prejudiced',
                'Behavior, measured across many employers, which opinion surveys would miss',
                'A fluke that proves nothing',
              ],
              right: 1,
              why: 'It shows an average pattern in what employers did. It does not say every employer discriminated or why. But behavior is harder to hide than opinion.',
            },
          ],
          record: 'In your own words: why is a study of what people do, not what they say, useful for finding discrimination?',
          after: 'Careful design makes a hard question answerable. You will learn to design your own in the research methods classes.',
        },
      },
      {
        say: 'Discrimination can be personal: one person treating another unfairly. It can also be structural: built into rules that work without hatred.',
        board: {
          title: 'Personal and structural',
          lines: [
            'Prejudice: a prejudging attitude toward a group',
            'Discrimination: unequal treatment of people',
            'Structural: built into rules, markets and institutions',
            'Example: 1930s mortgage maps, "redlining"',
          ],
        },
      },
      { say: 'In the 1930s a federal agency mapped neighborhoods by risk, and marked many Black neighborhoods in red as risky. Lenders often refused loans there.' },
      {
        check: {
          ask: 'A bank refuses loans in every neighborhood on an old risk map, whatever the applicant earns. Which kind of discrimination is it?',
          replies: [
            'Structural: a rule that works the same way no matter who applies',
            'Personal: only an individual loan officer’s attitude',
            'Neither, because no one used a hateful word',
          ],
          right: 0,
          why: 'The rule itself sorted people, so the result held even if no officer felt any prejudice. That is what makes it structural.',
        },
      },
      { say: 'A home is the biggest asset for most families. A family kept from buying one in 1940 had less wealth to pass down. The effects reach today.' },
      { say: 'One more word: intersectionality, from Kimberlé Crenshaw in 1989. Race, class and gender overlap, so one person can face several at once.' },
      {
        explain: {
          ask: 'Someone says, "If race is a social construction, then it is not real." Explain what is wrong with that claim.',
          look: ['construction', 'consequences', 'real', 'categories'],
          model: 'The categories are made by societies and change over time, but people act on them, so they have real consequences in jobs, housing and treatment. A thing can be socially made and still shape lives.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: inequality is not only about who tries harder. It is about where you start, and what rules you meet along the way.' },
    ],
    recap: [
      'Income is a flow of money. Wealth is what you own minus what you owe, and it is spread more unevenly.',
      'A few very high values pull the mean up. The median is a better guide to the typical household.',
      'Race and gender are social constructions: the lines are drawn by societies, yet people act on them, so the effects are real.',
      'Discrimination can be personal or structural. Careful designs, like paired résumés, can measure it.',
    ],
    words: [
      { term: 'stratification', means: 'the ranking of people into layers of unequal wealth, status and power' },
      { term: 'income', means: 'money coming in over a period, such as pay' },
      { term: 'wealth', means: 'what a person or family owns minus what it owes' },
      { term: 'social mobility', means: 'movement up or down the class ladder' },
      { term: 'social construction', means: 'an idea or category made by a society rather than found in nature' },
      { term: 'structural discrimination', means: 'unequal treatment built into rules and systems' },
      { term: 'intersectionality', means: 'the overlap of race, class, gender and other positions in one life' },
    ],
    homework: {
      deed: 'Look up your county’s median and mean household income and compare them',
      how: 'On data.census.gov, search for table S1901, Income in the Past 12 Months, for your county. It lists both the median and the mean household income. Write three sentences on why the two differ, and one thing the median does not tell you.',
      link: 'https://data.census.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'soc101-4',
    title: 'Institutions: family, school, work',
    minutes: 13,
    goals: [
      'Define an institution and tell its manifest functions from its latent ones',
      'Describe what family, school and work do for people and for society',
      'Name the three kinds of authority and give a case of each',
    ],
    steps: [
      {
        say: 'Welcome back. You have met culture, groups and inequality. Today they come together in the big institutions that organize everyday life.',
        board: {
          title: 'SOC 101 · Lesson 4: Institutions',
          lines: [
            'What an institution is',
            'Manifest and latent functions',
            'Family, school, work',
            'Government and authority',
          ],
        },
      },
      {
        say: 'An institution is a lasting set of norms and roles built around a basic social need: raising children, teaching, producing goods, governing.',
        board: {
          title: 'Five basic institutions',
          lines: [
            'Family: raising and caring for children',
            'Education: teaching the next generation',
            'Economy: making and sharing goods and work',
            'Government: making rules and keeping order',
            'Religion: meaning and shared belief',
          ],
        },
      },
      { say: 'Robert Merton, in 1949, pointed out that an institution does more than it says it does. He split its jobs into two kinds.' },
      {
        say: 'A manifest function is the one that is intended and openly recognized. A latent function is a by-product, unintended and often unnoticed.',
        board: {
          title: 'Manifest and latent (Merton)',
          lines: [
            'Manifest: the stated, intended job',
            'Latent: the unplanned, unnoticed effect',
            'College, manifest: teach and award degrees',
            'College, latent: friendships, partners, networks',
          ],
        },
      },
      {
        check: {
          ask: 'A company throws a Friday pizza lunch to thank staff. Workers from different departments end up meeting. What is the meeting?',
          replies: [
            'The manifest function',
            'A formal sanction',
            'A latent function',
          ],
          right: 2,
          why: 'The stated purpose was a thank-you. Staff getting to know one another across departments is a useful by-product no one planned.',
        },
      },
      {
        say: 'The family comes first. It raises children, gives care and teaches the first lessons. It also passes on a class position and a name.',
      },
      { say: 'Families take many forms: nuclear, extended, single-parent, blended. The "typical" family has always varied by place and era.' },
      { say: 'In the U.S., households with two paychecks have become common. Work and family keep reshaping each other.' },
      { say: 'Be careful with the word "normal." Family forms vary across cultures and change within one. Sociologists describe them before they judge.' },
      {
        say: 'Next, school. It teaches subjects. It also teaches things no lesson plan lists. Philip Jackson called that the hidden curriculum.',
        board: {
          title: 'School',
          lines: [
            'Manifest: reading, math, science',
            'Hidden curriculum: wait your turn, follow the bell, obey',
            'It sorts students and hands out credentials',
            'In the U.S., school funding often leans on local property taxes',
          ],
        },
      },
      {
        lab: {
          title: 'The classroom behind the glass',
          at: 1,
          intro: 'Come back to the one-way glass. Tomas has a classroom of second graders next door. You are watching for what the lesson plan does not say.',
          steps: [
            {
              do: 'Look through the glass',
              see: 'A classroom with desks in rows, a teacher at the front, a clock over the door and a row of coat hooks. Everyone is looking at the board.',
            },
            {
              do: 'Watch the lesson begin',
              see: 'A bell rings and everyone sits. The teacher says, "Raise your hand if you want to talk." A boy blurts out an answer and is reminded to wait his turn.',
            },
            {
              do: 'Watch the move to the next room',
              see: 'A second bell. The children line up quietly, hands at their sides, and walk in a row to the next room. One asks permission to use the bathroom.',
            },
            {
              do: 'Name what you just saw',
              ask: 'No reading lesson mentions waiting your turn or lining up quietly. What are these lessons?',
              replies: [
                'The hidden curriculum',
                'The manifest function',
                'A formal sanction',
              ],
              right: 0,
              why: 'They are taught by routine, not by lecture. Students learn to follow a schedule, wait, and ask permission.',
            },
            {
              do: 'Connect it to work',
              ask: 'Why might that hidden curriculum fit what jobs ask later?',
              replies: [
                'It teaches no skill that a job would need',
                'It prepares students for punctuality, schedules and taking direction',
                'It makes sure all students end up in the same job',
              ],
              right: 1,
              why: 'Bells, schedules and following direction look a lot like a workplace. Whether that is good or bad, it is a latent link between school and work.',
            },
          ],
          record: 'In your own words: what is one thing school taught you that was never on a syllabus?',
          after: 'Now you can see why sociologists say school teaches more than subjects.',
        },
      },
      {
        say: 'Work is next. A job gives income, but also identity, status and a social circle. Ask someone you meet "what do you do?" and watch how they answer.',
        board: {
          title: 'Work and the bureaucracy (Weber)',
          lines: [
            'Division of labor: each person does a specialized task',
            'Hierarchy: clear levels of authority',
            'Written rules and records',
            'Hiring and promotion by qualification, in theory',
            'Most U.S. jobs are now in services, not farms or factories',
          ],
        },
      },
      {
        check: {
          ask: 'A clerk says, "I can’t bend the rule. It’s the written policy, and the same for everyone." Which feature of bureaucracy is that?',
          replies: [
            'Charismatic leadership',
            'Impersonal written rules',
            'A lack of hierarchy',
          ],
          right: 1,
          why: 'Bureaucracies run on written rules applied to everyone alike. That can be fair and also frustrating. It is the same rule behind both feelings.',
        },
      },
      {
        say: 'Finally, government. Max Weber defined the state as the body that claims the sole legitimate use of force in a territory. Why do people obey it?',
        board: {
          title: 'Three kinds of authority (Weber)',
          lines: [
            'Traditional: "it has always been done this way" (a monarch)',
            'Charismatic: personal magnetism (a gifted leader)',
            'Legal-rational: rules and offices (a mayor, a judge)',
            'Modern governments rest mostly on legal-rational authority',
          ],
        },
      },
      {
        check: {
          ask: 'A police officer is obeyed because of the office held, under laws that apply to everyone. Which kind of authority is that?',
          replies: [
            'Legal-rational',
            'Charismatic',
            'Traditional',
          ],
          right: 0,
          why: 'The power comes from the position and the rules behind it, not from the person’s charm or from custom. That is legal-rational authority.',
        },
      },
      { say: 'Institutions overlap. Your family chooses your school. Your school shapes your job. Your job decides your family’s hours and income.' },
      {
        code: {
          title: 'Two functions of one institution',
          kind: 'write',
          prompt: 'Pick one institution: family, school or work. In four to seven sentences, name one manifest function and one latent function, and explain why the second is latent.',
          starter: '',
          tests: [
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Uses the word manifest', uses: '\\bmanifest\\b', flags: 'i' },
            { name: 'Uses the word latent', uses: '\\blatent\\b', flags: 'i' },
            { name: 'Names the institution you chose', uses: '\\b(family|school|work|workplace|job)\\b', flags: 'i' },
          ],
          hints: [
            'Start by naming the institution, then its stated purpose. That is the manifest function.',
            'Then give an unplanned effect, like friendships, networks or learning to follow a schedule, and say why nobody planned it.',
          ],
          solution: 'I chose school. The manifest function of school is to teach reading, math and science, and everyone openly agrees that is its job. A latent function is that students meet their future friends, and some meet partners. It is latent because no school lists friendship in its mission or tests it on an exam. It happens as a by-product of putting many young people in one place every day. Sociologists look for effects like this because they explain why schools matter beyond grades.',
          review: 'The professor looks for a real manifest function (stated, intended) and a real latent one (unplanned), and for the reason the second is latent.',
          after: 'Notice that the second function mattered even though nobody planned it. That is the point of Merton’s idea.',
        },
      },
      {
        note: {
          prompt: 'Pick one institution in your life. What does it say it does, and what else does it quietly do for you?',
          example: 'My workplace says it sells coffee. It also gives me friends and a reason to keep a schedule.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: institutions do what they say, and a lot more, and the "more" is where sociologists do their best work.' },
    ],
    recap: [
      'An institution is a lasting set of norms and roles around a basic need: family, education, economy, government, religion.',
      'A manifest function is the intended, open one. A latent function is an unplanned by-product, like friendships made at college.',
      'School teaches a hidden curriculum of waiting, schedules and obedience. Work often runs on Weber’s bureaucracy: rules, hierarchy, specialization.',
      'Authority can be traditional, charismatic or legal-rational. Modern governments rest mostly on the last.',
    ],
    words: [
      { term: 'institution', means: 'a lasting set of norms and roles built around a basic social need' },
      { term: 'manifest function', means: 'the intended, openly recognized job of a social pattern' },
      { term: 'latent function', means: 'an unintended, often unnoticed effect of a social pattern' },
      { term: 'hidden curriculum', means: 'what school teaches through its routines rather than its lessons' },
      { term: 'bureaucracy', means: 'an organization run by written rules, a hierarchy and specialized roles' },
      { term: 'legal-rational authority', means: 'power that rests on rules and offices, not on custom or charm' },
    ],
    homework: {
      deed: 'Find the latent functions of one place you spend time in',
      how: 'Choose a place you go often: a gym, a job, a club, a class. Write down its stated purpose. Then list three other things it does for people that nobody planned. Ask one other person there what they get out of it, and add their answer.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'soc101-5',
    title: 'Rates and percent change on a real table',
    minutes: 12,
    goals: [
      'Work out a rate per 1,000 and compare two places fairly',
      'Calculate a percent change and tell it from a change in percentage points',
      'Catch the usual mistakes in a table before you trust it',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the eye. Now we practice the numbers behind it, because people argue about tables all the time.',
        board: {
          title: 'SOC 101 · Lesson 5: Rates and change',
          lines: [
            'Rate per 1,000, step by step',
            'Percent change',
            'Percent versus percentage points',
            'Checking a table before you trust it',
          ],
        },
      },
      { say: 'In lesson one you met the rate. Today you use it on harder cases, the kind a newspaper or a city office would hand you.' },
      { say: 'A rate needs two numbers: how many cases, and how many people could have been a case. The second number is called the denominator.' },
      {
        say: 'Here is the whole method. Three steps, same every time.',
        board: {
          title: 'A rate per 1,000 people',
          lines: [
            '1. Cases: how many happened',
            '2. Population: how many people were there',
            '3. Rate = cases ÷ population × 1,000',
            'Example: 72 thefts, 24,000 people',
            '72 ÷ 24,000 × 1,000 = 3 per 1,000',
          ],
        },
      },
      { say: 'Try one yourself. Town D has 18,000 people and reported 63 thefts last year. Work it on paper, then type the answer.' },
      {
        solve: {
          title: 'Town D’s theft rate',
          prompt: 'Town D has 18,000 people and reported 63 thefts last year. What is its theft rate per 1,000 people?',
          answer: 3.5,
          unit: 'per 1,000',
          hints: [
            'Divide the cases by the population: 63 ÷ 18,000.',
            'Then multiply by 1,000. Or divide 63 by 18, since 18,000 is 18 thousands.',
          ],
          solution: '63 ÷ 18,000 = 0.0035. Times 1,000 is 3.5 per 1,000. The town in the 72-thefts example, at 3 per 1,000, has a slightly lower rate.',
          after: 'Good. Town D has fewer thefts than a bigger town might, but the rate shows how common they are per person.',
        },
      },
      {
        say: 'Rates tell you how common something is. Percent change tells you how fast it is moving. People mix the two up constantly.',
        board: {
          title: 'Percent change',
          lines: [
            'Change = new − old',
            'Percent change = change ÷ old × 100',
            'Always divide by the OLD number',
            'Rent $1,000 → $1,150: 150 ÷ 1,000 = 15% up',
            'Rent $1,150 → $1,000 is not 15% down',
          ],
        },
      },
      { say: 'That last line surprises people. Going from $1,150 down to $1,000 is a drop of 150 on a base of 1,150, which is about 13 percent.' },
      {
        check: {
          ask: 'A neighborhood had 200 evictions filed one year and 250 the next. What is the percent change?',
          replies: ['20% up', '25% up', '50% up', '25% down'],
          right: 1,
          why: 'The change is 50. Divide by the old number, 200: 50 ÷ 200 = 0.25, or 25 percent up. Dividing by 250 gives 20, a common slip.',
        },
      },
      {
        say: 'One more trap. When a rate is already a percent, such as unemployment, you can describe a change in two different ways.',
        board: {
          title: 'Percentage points versus percent',
          lines: [
            'Unemployment: 5% last year, 8% this year',
            'Change in points: 8 − 5 = 3 percentage points',
            'Percent change: 3 ÷ 5 = 60% increase',
            'Both are true. They answer different questions.',
            'Say which one you mean',
          ],
        },
      },
      { say: 'A headline that says "unemployment jumped 60 percent" sounds frightening. "Up three points, from five to eight" sounds more exact.' },
      {
        check: {
          ask: 'A poll shows support for a plan at 40 percent last month and 50 percent now. Which statement is exact?',
          replies: [
            'Support rose 10 percent',
            'Support rose 10 percentage points',
            'Support rose 50 percent',
            'Support rose by one tenth of a point',
          ],
          right: 1,
          why: 'From 40 to 50 is 10 percentage points. As a percent change it is 25 percent. "10 percent" mixes the two and is the classic slip.',
        },
      },
      { say: 'Now the mistakes that ruin real tables. Watch for a missing denominator, a raw count where a rate belongs, and a base that changed.' },
      {
        say: 'Before you trust any figure, run this short check. It takes a minute and saves you from most errors.',
        board: {
          title: 'Check a table before you trust it',
          lines: [
            'Is it a count or a rate? Per what?',
            'What is the population, and is it the same one?',
            'Does the percent divide by the OLD number?',
            'Do the parts add up to the total?',
            'Does the number pass a sniff test?',
          ],
        },
      },
      {
        solve: {
          title: 'A percent change on a food bank table',
          prompt: 'A food bank served 1,600 households in March and 2,000 in April. By what percent did the number rise? Type just the number.',
          answer: 25,
          unit: 'percent',
          hints: [
            'Change = 2,000 − 1,600 = 400.',
            'Divide by the old number, 1,600: 400 ÷ 1,600 = 0.25. Then times 100.',
          ],
          solution: '2,000 − 1,600 = 400. 400 ÷ 1,600 = 0.25, so 25 percent up. If the food bank served fewer in May, the percent drop would use 2,000 as its base.',
        },
      },
      {
        note: {
          prompt: 'Write the three-step method for a rate, and the one sentence that tells percent change from percentage points.',
          example: 'Rate = cases ÷ population × 1,000. Points are the plain gap; percent change divides by the old number.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: always ask per what, and always divide by the old number. Those two habits catch most bad statistics.' },
    ],
    recap: [
      'A rate is cases ÷ population × 1,000. It lets you compare places of different sizes.',
      'Percent change is the change divided by the OLD number. A rise and the same fall in dollars are different percents.',
      'A change in a percent can be told in percentage points or in percent. Say which you mean.',
      'Before trusting a table, check the denominator, the base, and whether the parts add up.',
    ],
    words: [
      { term: 'denominator', means: 'the bottom number in a fraction or rate, the group the cases are counted against' },
      { term: 'percent change', means: 'the change divided by the old value, times 100' },
      { term: 'percentage point', means: 'one unit of difference between two percentages, such as 5% to 8%' },
      { term: 'base', means: 'the starting number a percent change is measured from' },
      { term: 'raw count', means: 'a plain number of cases that ignores how large the population is' },
    ],
    homework: {
      deed: 'Find one news statistic and check its rate, its base and its wording',
      how: '1. Find one article or report with a number about a social issue, such as crime, rent or unemployment.\n2. Write down whether it is a count or a rate, and per what.\n3. If it claims a change, recompute it yourself and note whether it is in percent or percentage points.\n4. Write two sentences on whether the headline was exact. Save the page and your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'soc101-6',
    title: 'Mean, median and who gets left out',
    minutes: 13,
    goals: [
      'Find a median from a list of any length, even or odd',
      'Choose between mean and median for a skewed set of numbers',
      'Ask who is left out of a statistic before you quote it',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson three you saw that one very high income can drag a mean upward. Today you practice choosing the right measure.',
        board: {
          title: 'SOC 101 · Lesson 6: Mean, median, who is left out',
          lines: [
            'Median with an even or odd list',
            'When the mean misleads',
            'Shares of the total',
            'Who is missing from the number?',
          ],
        },
      },
      { say: 'First a reminder. The median is the middle value when you sort the list. Half the people are above it and half below.' },
      {
        say: 'With an odd number of values the median is the one in the middle. With an even number there are two in the middle, so you average them.',
        board: {
          title: 'Finding the median',
          lines: [
            'Sort from smallest to largest',
            'Odd count: take the middle value',
            'Even count: average the middle two',
            '$20k, $30k, $40k, $50k, $200k → median $40k',
            '$20k, $30k, $40k, $50k → median $35k',
          ],
        },
      },
      { say: 'The mean is the sum divided by the count. Add every value, then divide. It uses all of them, which is its strength and its weakness.' },
      { say: 'Your turn. Rents on one block, in dollars a month, are 900, 1,000, 1,100, 1,200, 1,300 and 3,000. Sort first, then find the median.' },
      {
        solve: {
          title: 'The median rent',
          prompt: 'Monthly rents on one block are $900, $1,000, $1,100, $1,200, $1,300 and $3,000. What is the median rent?',
          answer: 1150,
          unit: 'dollars',
          hints: [
            'There are six values, an even count, so the median is the average of the middle two.',
            'The middle two are 1,100 and 1,200. Add them and divide by 2.',
          ],
          solution: 'The list is already sorted. The middle two values are $1,100 and $1,200. (1,100 + 1,200) ÷ 2 = $1,150. The mean is $8,500 ÷ 6, about $1,417, pulled up by the $3,000 unit.',
          after: 'Right. The median ignores how extreme the top value is, which is why it is the usual choice for rent and income.',
        },
      },
      {
        check: {
          ask: 'Five friends earn $30k, $32k, $34k, $36k and $38k. A sixth earns $500k. What happens to the mean and the median?',
          replies: [
            'Both barely move',
            'The mean jumps a lot and the median moves a little',
            'The median jumps a lot and the mean moves a little',
            'Both jump by the same amount',
          ],
          right: 1,
          why: 'The mean uses every value, so one huge number drags it up. The median only needs the middle, so it moves to the next value over. It is the steadier measure for skewed data.',
        },
      },
      {
        say: 'The mean is not wrong. It suits fairly even values, and totals. A town budget uses the mean. A typical family is better told by the median.',
        board: {
          title: 'Which one to report',
          lines: [
            'Skewed data (income, rent, house prices): median',
            'Fairly even data (test scores, heights): mean is fine',
            'Totals and budgets: mean helps',
            'When unsure, give both and say which is which',
          ],
        },
      },
      { say: 'Notice what happened in that block. One $3,000 unit moved the mean about $270 above the median. Always compare the two when numbers look odd.' },
      { say: 'Another way to describe inequality is to ask what share of the total goes to each group. Split the people into five equal groups by income.' },
      {
        say: 'Say the top fifth of households get 50 percent of all income, and the bottom fifth get 3 percent. The gap shows in the shares.',
        board: {
          title: 'Shares of total income, by fifths',
          lines: [
            'Bottom fifth of households: 3%',
            'Middle three fifths together: 47%',
            'Top fifth: 50%',
            'Total: 100%',
            'Made-up round numbers to practice with',
          ],
        },
      },
      {
        solve: {
          title: 'Share of the middle',
          prompt: 'A county’s total income is $2 billion. Its top fifth of households earn 50 percent of it. How many billions of dollars go to everyone else together?',
          answer: 1,
          unit: 'billion dollars',
          hints: [
            'Find the share left for everyone else: 100% − 50% = 50%.',
            'Fifty percent of $2 billion is half of it.',
          ],
          solution: 'Everyone outside the top fifth gets 100% − 50% = 50% of the total. Half of $2 billion is $1 billion. That one group, a fifth of the households, earns as much as the other four fifths combined.',
        },
      },
      { say: 'Last skill: who is left out. A number is only as good as the people it counts. Always ask who was in the sample and who was not.' },
      {
        say: 'Example: an average from a survey of customers leaves out everyone who left. Wage data from the employed leaves out the unemployed.',
        board: {
          title: 'Who is left out?',
          lines: [
            'Official wage figures: only people with jobs',
            'Phone surveys: people who answer unknown calls',
            'App reviews: people who care enough to post',
            'Ask: who is missing, and would they change the answer?',
          ],
        },
      },
      {
        check: {
          ask: 'A report says the average pay in a town’s main industry is $62,000. Which question best tests it?',
          replies: [
            'What color is the report cover?',
            'Is that the mean or the median, and who counted?',
            'How many pages is the report?',
            'Is the town small?',
          ],
          right: 1,
          why: 'Mean and median can differ widely, and the count may leave out part-time or contract workers. Those two questions often change what a statistic means.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when would you report the median instead of the mean, and why?',
          look: ['skewed', 'extreme', 'middle', 'income'],
          model: 'I would use the median when a few very large or small values would drag the mean, as with incomes or rents. The median shows the middle, so it better describes a typical person.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: sort first, choose the measure that fits the shape, and always ask who is not in the number.' },
    ],
    recap: [
      'The median is the middle of a sorted list. With an even count, average the middle two.',
      'One extreme value drags the mean but hardly moves the median, so skewed data such as income uses the median.',
      'Shares of the total show inequality that a single average hides.',
      'Before quoting a number, ask who was counted and who was left out.',
    ],
    words: [
      { term: 'median', means: 'the middle value of a sorted list' },
      { term: 'mean', means: 'the average: the sum divided by how many values there are' },
      { term: 'skewed', means: 'pulled to one side by a few very large or very small values' },
      { term: 'outlier', means: 'a value far from the rest of the list' },
      { term: 'quintile', means: 'one fifth of a population ranked from lowest to highest' },
    ],
    homework: {
      deed: 'Find a median and a mean for ten real prices and say which is typical',
      how: '1. Look up ten prices of one thing near you: apartments for rent, used cars, or concert tickets. Use an ordinary listings site.\n2. Write them in a list and sort them.\n3. Work out the median and the mean.\n4. Write two sentences saying which one is more typical and why. Save the list and your sentences.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'soc101-7',
    title: 'Three lenses on a new case',
    minutes: 13,
    goals: [
      'Apply the functionalist, conflict and interactionist lenses to a fresh case',
      'Write a short, fair paragraph that uses all three',
      'Say what each lens misses so you do not lean on one',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson one you met the three lenses. Today you use them on something new, which is the real skill.',
        board: {
          title: 'SOC 101 · Lesson 7: Three lenses, one case',
          lines: [
            'A new case: the school start time',
            'Ask each lens its own question',
            'What each lens misses',
            'Write it up in one paragraph',
          ],
        },
      },
      { say: 'A lens is a question to ask, not a verdict. Today we pick a narrow case, so each lens has something definite to look at.' },
      { say: 'The case: a town moves high school start time from 7:30 to 8:30 in the morning. Parents argue. Bus drivers complain. Teens cheer.' },
      {
        say: 'Remember the three questions. Each lens asks its own, and none is the whole truth.',
        board: {
          title: 'The three questions',
          lines: [
            'Functionalist: what does it do for the whole society?',
            'Conflict: who gains, who loses, who has power?',
            'Interactionist: what does it mean to the people in it?',
          ],
        },
      },
      {
        say: 'A functionalist asks what the school day does. It keeps young people busy while parents work and gets everyone on the same clock.',
        board: {
          title: 'Functionalist reading',
          lines: [
            'The start time fits parents’ work hours',
            'A shared schedule keeps a town in sync',
            'Change it, and bus routes and jobs must change too',
            'Strength: sees how parts depend on each other',
          ],
        },
      },
      { say: 'Writing it in two sentences helps: first name what the lens notices, then name one person it affects.' },
      { say: 'A conflict reader asks who wins. Families with flexible jobs adjust easily. A parent on an early shift may have no one to watch the kids.' },
      {
        say: 'An interactionist asks what the hour means. To teens it may mean respect for sleep. To some adults it may mean being soft.',
        board: {
          title: 'Interactionist reading',
          lines: [
            'Meaning: a later bell can say "we trust teens"',
            'Or it can say "school is becoming easy"',
            'People act on what they think things mean',
            'Strength: sees how people read the situation',
          ],
        },
      },
      {
        check: {
          ask: 'A speaker says, "Poorer families can’t easily change work shifts, so a later start hurts them most." Which lens?',
          replies: ['Functionalist', 'Conflict', 'Interactionist', 'None of them'],
          right: 1,
          why: 'It asks who gains and who loses and points to unequal power over time and money. That is the conflict lens.',
        },
      },
      {
        lab: {
          title: 'Sorting statements by lens',
          at: 0,
          intro: 'Come to the demonstration table. Dana and Tomas wrote six statements about the start time on cards. Sort each under the lens it belongs to.',
          steps: [
            {
              do: 'Pick up the first card',
              ask: 'It reads: "A fixed bell keeps buses, jobs and meals running on schedule." Which lens?',
              replies: ['Functionalist', 'Conflict', 'Interactionist'],
              right: 0,
              why: 'It looks at how a schedule keeps a society’s parts working together. That is a functionalist view.',
            },
            {
              do: 'Pick up the second card',
              ask: 'It reads: "Wealthier parents can lobby the board and shape the decision." Which lens?',
              replies: ['Functionalist', 'Conflict', 'Interactionist'],
              right: 1,
              why: 'It is about who has the power to decide. That is the conflict lens.',
            },
            {
              do: 'Pick up the third card',
              ask: 'It reads: "To one student a later bell means being treated like an adult." Which lens?',
              replies: ['Functionalist', 'Conflict', 'Interactionist'],
              right: 2,
              why: 'It is about the meaning a person gives to the change. That is the interactionist lens.',
            },
            {
              do: 'Find the card that fits no lens well',
              see: 'One card says: "Sleep needs of teens differ from adults." Tomas says that is a biology fact. A sociologist then asks how society organizes the day around it, and that question uses a lens.',
            },
            {
              do: 'Place the last two cards',
              see: 'Tomas shows you "Bus contracts grow expensive" for functionalism and "Some neighbors feel the town ignored them" for conflict. Two lenses can touch the same fact from different sides.',
            },
          ],
          record: 'In your own words: which lens came most naturally to you, and which was hardest to use?',
          after: 'Sorting is how you learn the lenses. The aim is not picking a winner. The aim is seeing more of the case.',
        },
      },
      { say: 'Good analysts do not stop at naming lenses. They also ask what evidence would show which reading fits, such as a survey of parents or bus costs.' },
      { say: 'Now write. A good paragraph uses all three lenses on the case and stays fair. Keep it short, around sixty to a hundred and twenty words.' },
      {
        code: {
          title: 'Three lenses on the start time',
          kind: 'write',
          prompt: 'In one paragraph, apply the functionalist, conflict and interactionist lenses to a town moving its school start time later. Name each lens and say what it notices.',
          starter: '',
          tests: [
            { name: 'Uses the word functionalist', uses: 'functionalist', flags: 'i' },
            { name: 'Uses the word conflict', uses: 'conflict', flags: 'i' },
            { name: 'Uses the word interactionist', uses: 'interactionist|symbolic interaction', flags: 'i' },
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'One paragraph', paragraphs: [1, 1] },
          ],
          hints: [
            'Start with the functionalist: what does the start time do for the town?',
            'Then conflict: who gains, who loses? Then interactionist: what does the change mean to students and parents?',
          ],
          solution: 'A functionalist would notice that the start time keeps buses, work hours and family meals in step, so a change forces many parts to adjust. A conflict reading asks who wins and loses: families with flexible jobs can adapt, while a parent on an early shift may struggle to find care. An interactionist asks what the change means to people. To teens a later bell may say the town respects their sleep, while some adults may read it as going easy on them. Together the three show a schedule that works, a shift in advantage, and a fight over meaning.',
          review: 'Check that each lens is named and asks its own question, that the paragraph names a gain and a loss without taking a side too hard, and that it does not simply repeat the case.',
          after: 'That is a compact sociological analysis. Notice how three questions turned one headline into three findings.',
        },
      },
      {
        say: 'Now the warning. Every lens has a blind spot. Functionalism can make everything look useful. Conflict can hide cooperation.',
        board: {
          title: 'What each lens can miss',
          lines: [
            'Functionalist: can hide who pays the cost',
            'Conflict: can hide shared goals and cooperation',
            'Interactionist: can hide big forces like money and law',
            'Use two or three, and say what each shows',
          ],
        },
      },
      {
        check: {
          ask: 'An analyst uses only the conflict lens on a bake sale and reports it only as a power struggle. What is the risk?',
          replies: [
            'She will see too much of the case',
            'She may miss the cooperation and meaning in it',
            'She cannot use evidence',
            'Nothing, since one lens is enough',
          ],
          right: 1,
          why: 'Any one lens can drown out what the others would show. That is why working sociologists often combine lenses.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is using more than one lens better than using only one?',
          look: ['lens', 'miss', 'different', 'question'],
          model: 'Each lens asks a different question and shows part of the picture. Used alone, one lens hides what the others would show. Using two or three gives a fuller and fairer view.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: pick a case, ask each lens its own question, and name what each one misses.' },
    ],
    recap: [
      'Each lens asks its own question: what it does for society, who gains and loses, and what it means to people.',
      'You can apply all three to the same new case, such as a school start time.',
      'Every lens has a blind spot, so good analysis uses two or three of them.',
      'A fair paragraph names each lens and says what it notices, without choosing a villain.',
    ],
    words: [
      { term: 'functionalism', means: 'a lens asking what each part of society does for the whole' },
      { term: 'conflict theory', means: 'a lens asking who gains, who loses and who holds power' },
      { term: 'symbolic interactionism', means: 'a lens asking what things mean to the people involved' },
      { term: 'blind spot', means: 'what a point of view cannot easily see' },
    ],
    homework: {
      deed: 'Write one paragraph applying three lenses to a real local issue',
      how: '1. Pick a real issue in your town, school or workplace, such as a parking rule, a new bus schedule or a dress code.\n2. Write one paragraph, about 100 words, using the functionalist, conflict and interactionist lenses by name.\n3. Add one sentence on what the paragraph still misses.\n4. Save it as a document you could show someone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'soc101-8',
    title: 'Correlation, cause and fair samples',
    minutes: 13,
    goals: [
      'Tell a correlation from a cause and spot a hidden third factor',
      'Say why a sample may not represent a group',
      'Work out a rough margin of error for a simple poll',
    ],
    steps: [
      {
        say: 'Welcome back. Most claims you will hear about people say "this goes with that." Today you learn how to test those claims.',
        board: {
          title: 'SOC 101 · Lesson 8: Cause and samples',
          lines: [
            'Correlation is not cause',
            'The hidden third factor',
            'Samples that mislead',
            'A rough margin of error',
          ],
        },
      },
      { say: 'Two things are correlated when they move together. Where one is high, the other tends to be high. That alone does not say why.' },
      {
        say: 'Example: neighborhoods with more libraries have higher test scores. It is tempting to say libraries cause the scores. Be careful.',
        board: {
          title: 'The libraries example',
          lines: [
            'Pattern: more libraries, higher test scores',
            'Maybe libraries help kids learn',
            'Maybe both come from wealth',
            'Wealth is a third factor, also called a confounder',
          ],
        },
      },
      { say: 'A confounder is a third thing that pushes on both. Richer areas can afford more libraries, and their kids have more books at home.' },
      {
        check: {
          ask: 'Cities with more ice cream sales also have more sunburn cases. What is the best explanation?',
          replies: [
            'Ice cream causes sunburn',
            'Sunburn causes people to buy ice cream',
            'Hot, sunny weather drives both',
            'The two numbers are unrelated',
          ],
          right: 2,
          why: 'Sunny weather is the hidden third factor that raises both ice cream sales and sunburn. The two numbers are correlated, but neither causes the other.',
        },
      },
      {
        say: 'How do researchers get closer to cause? They compare groups that are alike except for one thing, as the résumé study did in lesson three.',
        board: {
          title: 'Getting closer to cause',
          lines: [
            'Hold other things equal (matched résumés)',
            'Random assignment, where it is possible and ethical',
            'Look at the order in time: cause comes first',
            'Look for a plausible way it could work',
          ],
        },
      },
      { say: 'Order in time matters too. If the library was built after the scores rose, the library cannot be the cause.' },
      { say: 'In everyday work you rarely run an experiment. So you word claims carefully. Say "is linked to" unless you have strong evidence of cause.' },
      {
        check: {
          ask: 'A study finds that students who eat breakfast score higher. Which sentence is the most careful?',
          replies: [
            'Breakfast makes students score higher',
            'Skipping breakfast ruins grades',
            'Eating breakfast is linked to higher scores, though other factors may play a part',
            'Every student should eat breakfast',
          ],
          right: 2,
          why: 'The careful wording reports the link and leaves room for other factors, such as family income or sleep. The other answers claim a cause the study did not show.',
        },
      },
      { say: 'Sociologists meet this problem all the time. Many outcomes have a dozen causes at once, and a study of one may leave the rest untouched.' },
      { say: 'Next, samples. Nobody can ask everyone, so we ask some. The question is whether the some look like the all.' },
      {
        say: 'A good sample is chosen at random, so everyone in the group has a fair chance. A bad sample picks whoever is easy to reach.',
        board: {
          title: 'Samples that mislead',
          lines: [
            'Survey at a gym about exercise habits: not typical',
            'Online poll anyone can click: only the eager',
            'Asking friends: people like you',
            'Random sample: everyone has a chance to be picked',
          ],
        },
      },
      {
        lab: {
          title: 'The two samples',
          at: 2,
          intro: 'Come to the testing table. Dana and Tomas ran two surveys on the same question, "Do you walk to work?". Compare how they picked people.',
          steps: [
            {
              do: 'Read survey A',
              see: 'Survey A was a poster in the lobby of an apartment building next to the train station. Eighty people filled it in, and 60 said they walk or take transit.',
            },
            {
              do: 'Read survey B',
              see: 'Survey B called 400 households picked at random from the whole city. A sample like this is much more likely to look like the city.',
            },
            {
              do: 'Judge survey A',
              ask: 'What is the main reason survey A may mislead about the city?',
              replies: [
                'It had too few questions',
                'The people who answered live near the train and chose to reply',
                'It used a poster, so it must be wrong',
              ],
              right: 1,
              why: 'The sample was people near transit who chose to respond, not the city. That is selection bias.',
            },
            {
              do: 'Think about survey B',
              ask: 'Which statement about survey B is fair?',
              replies: [
                'It is perfect and has no error at all',
                'It likely represents the city better, though it still has some error',
                'It tells us nothing',
              ],
              right: 1,
              why: 'Random selection helps a lot. Some error always remains because we asked only some people, and some may not answer.',
            },
          ],
          record: 'In your own words: why does it matter who is in a sample?',
          after: 'The best question in the world gives a poor answer when asked of the wrong people.',
        },
      },
      {
        say: 'Last tool: a rough margin of error. For a simple random sample, at 95 percent confidence, it is about 1 divided by the square root of the sample size.',
        board: {
          title: 'A rough margin of error',
          lines: [
            'Rough margin ≈ 1 ÷ √n, as a percent',
            'n = 100 people → about ±10 points',
            'n = 400 people → about ±5 points',
            'n = 1,600 → about ±2.5 points',
            'More people help, but slowly',
          ],
        },
      },
      {
        solve: {
          title: 'A rough margin of error',
          prompt: 'A random poll asks 400 voters. Using the rule of thumb, margin ≈ 1 ÷ √n, about how many percentage points is the margin of error?',
          answer: 5,
          unit: 'points',
          hints: [
            'The square root of 400 is 20.',
            'One divided by 20 is 0.05, which is 5 percentage points.',
          ],
          solution: '√400 = 20. 1 ÷ 20 = 0.05, so about ±5 percentage points. If the poll finds 52% for a plan, the true figure could easily be anywhere from 47% to 57%.',
          after: 'So a 52–48 split in a poll of 400 is a tie, not a lead. Good pollsters say so.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence on how to word a finding when you only know two things are linked.',
          example: 'I say "linked to" and name one other factor that could explain it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: link is not cause, look for the hidden third factor, and ask who was in the sample.' },
    ],
    recap: [
      'Two things can move together without one causing the other. A hidden third factor, a confounder, can push on both.',
      'To get closer to cause, hold other things equal and check that the cause came first.',
      'A sample that is easy to reach, not random, can mislead about the whole group.',
      'A rough margin of error is 1 ÷ √n: about ±5 points for 400 people, which can turn a small lead into a tie.',
    ],
    words: [
      { term: 'correlation', means: 'two things moving together, with no promise that one causes the other' },
      { term: 'confounder', means: 'a hidden third factor that affects both things you are comparing' },
      { term: 'sample', means: 'the part of a group actually asked or measured' },
      { term: 'selection bias', means: 'a sample that misses part of the group because of how people were picked' },
      { term: 'margin of error', means: 'how far a survey result may be from the true value because only some were asked' },
    ],
    homework: {
      deed: 'Find a "linked" claim; name one hidden third factor and the sample',
      how: '1. Find a news story or article that says one thing goes with another, such as sleep and grades or screen time and mood.\n2. Write the claim in one sentence.\n3. Name one hidden third factor that might explain it, and say who was in the sample if the article tells you.\n4. Rewrite the claim more carefully using "is linked to". Save your notes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'soc101-9',
    title: 'The community brief: who lives here?',
    minutes: 13,
    goals: [
      'Pull a few public numbers about a place and compare them with the state and the nation',
      'Say what an estimate and its margin of error mean',
      'Turn the numbers into a short email a director could act on',
    ],
    steps: [
      {
        say: 'Welcome to unit three. Now we do the job. People with a sociology background work like this at nonprofits, schools and city offices.',
        board: {
          title: 'SOC 101 · Lesson 9: The community brief',
          lines: [
            'The request: who lives in our service area?',
            'Public data: the Census Bureau',
            'Compare place, state and nation',
            'Estimates and margins of error',
            'Write it up as an email',
          ],
        },
      },
      { say: 'The case. You work at a nonprofit with a free adult reading program. Your director writes: "Before the grant meeting, who lives in our county?"' },
      { say: 'Nobody expects a research paper. They want three or four solid numbers, what they mean for the program, and an honest note on what you could not tell.' },
      {
        say: 'Your first tool is free. The U.S. Census Bureau has a site called QuickFacts that gives a county, a city or a state at a glance.',
        board: {
          title: 'The tool: Census QuickFacts',
          lines: [
            'Type a county or city; it shows a table of facts',
            'You can compare it with the state and the U.S.',
            'Each row says where the number comes from',
            'Some rows are counts, many are percents',
            'Copy the numbers into a spreadsheet',
          ],
        },
      },
      { say: 'Which numbers? Match them to the question. For a reading program: adults without a diploma, a language other than English at home, and poverty.' },
      { say: 'Put your county next to the state and the nation. A number alone means little. "12 percent of adults" only matters against a yardstick.' },
      {
        check: {
          ask: 'Your county’s poverty rate is 14%. The state’s is 11%. What is the gap in percentage points?',
          replies: ['3 points', '3 percent', '27 percent', '14 points'],
          right: 0,
          why: '14 minus 11 is 3 percentage points. As a percent change it would be about 27 percent, but the plain gap in points is clearest for a short brief.',
        },
      },
      {
        say: 'Now a fact many people miss. Most of this data comes from surveys, so each figure is an estimate with a margin of error.',
        board: {
          title: 'Estimates and margins of error',
          lines: [
            'The American Community Survey asks a sample, not everyone',
            'So a figure like 12.4% really means "about 12.4%"',
            'Small places have bigger margins of error',
            'A tiny gap between two places may not be real',
            'Report ranges, or say "about"',
          ],
        },
      },
      { say: 'Keep a note of where each number came from and the year. A figure with no source is hard to defend in a meeting.' },
      { say: 'The Census also counts everyone every ten years. That count is the basis for the population numbers. The survey fills in the details between counts.' },
      {
        check: {
          ask: 'Your county’s adult literacy figure is 1.5 points above the state’s, with a margin of error of 3 points. How should you word it?',
          replies: [
            'Our county is clearly worse than the state',
            'Our county is slightly above the state, but the gap is within the margin of error',
            'Our county is far better than the state',
            'The figure is meaningless',
          ],
          right: 1,
          why: 'A gap smaller than the margin of error could be chance. Saying so is honest and still useful. The figure is not meaningless, just uncertain.',
        },
      },
      { say: 'Let us do the arithmetic before writing. Your county has a poverty rate of 12.5 percent. The U.S. rate in this example is 10 percent.' },
      {
        solve: {
          title: 'The county against the nation',
          prompt: 'In this made-up example a county’s poverty rate is 12.5% and the national rate is 10%. By how many percentage points is the county higher?',
          answer: 2.5,
          unit: 'points',
          hints: [
            'Subtract the nation from the county: 12.5 − 10.',
            'The answer is in percentage points, not percent.',
          ],
          solution: '12.5 − 10 = 2.5 percentage points higher. As a percent change it is 2.5 ÷ 10 = 25 percent higher, but "2.5 points" is the cleaner way to say it.',
        },
      },
      {
        say: 'A good brief has a clear shape. Lead with the answer, then give two or three numbers, one meaning, and one limit.',
        board: {
          title: 'Shape of a short brief',
          lines: [
            '1. Answer in one sentence',
            '2. Two or three numbers with their yardsticks',
            '3. What it suggests for the program',
            '4. One limit: what the data cannot tell us',
            '5. Source and date',
          ],
        },
      },
      {
        code: {
          title: 'Email to the director',
          kind: 'write',
          prompt: 'Write a short email to a director using these made-up facts: your county’s adult poverty rate is 12.5 percent and the nation’s is 10 percent, and 9 percent of adults here speak little English. Give the answer first, then one limit.',
          starter: '',
          tests: [
            { name: 'Mentions the county', uses: 'county', flags: 'i' },
            { name: 'Gives the number 12.5', uses: '12\\.5' },
            { name: 'Names a limit, such as an estimate, survey or margin', uses: 'estimate|survey|margin|limit|sample', flags: 'i' },
            { name: 'Between 60 and 150 words', words: [60, 150] },
          ],
          hints: [
            'Start with the answer: our county has a somewhat higher poverty rate than the nation.',
            'Then give the numbers, say what they mean for a reading program, and end with one limit, such as that these figures are survey estimates.',
          ],
          solution: 'Hi Dana, here is a quick picture of our county for the grant meeting. In short, more of our adults live in poverty than the national average. Our county’s rate is 12.5 percent against 10 percent for the nation, a gap of 2.5 points, and about 9 percent of adults here speak little English. That suggests many adults could use a free program and may need help in more than one language. One limit: these numbers are survey estimates from the Census Bureau, so small gaps may not be real. I can add the source and year to a one-page handout if that would help. Thanks, Sam',
          review: 'Look for the answer first, numbers set against a yardstick, one practical meaning for the program, an honest limit, and a short friendly tone.',
          after: 'That is a real work product: short, honest, and ready for a meeting.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a brief name a limit of the data, even when it makes the numbers look weaker?',
          look: ['estimate', 'honest', 'trust', 'limit'],
          model: 'Most numbers are estimates and some gaps could be chance. Naming the limit is honest and builds trust, because the reader will not be caught out later. It also tells them how far to rely on the number.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: pick a few numbers that match the question, set each against a yardstick, and be honest about the margin.' },
    ],
    recap: [
      'A community brief answers one question with two or three numbers, each set against the state or the nation.',
      'Census QuickFacts is a free place to start. Copy the numbers into a spreadsheet and keep the source and year.',
      'Survey figures are estimates with margins of error, and small gaps may not be real.',
      'Lead with the answer, say what it suggests, and name one limit.',
    ],
    words: [
      { term: 'QuickFacts', means: 'the Census Bureau’s free site with a one-page table for a county, city or state' },
      { term: 'American Community Survey', means: 'a yearly Census survey that estimates things like income and education' },
      { term: 'estimate', means: 'a figure from a sample, close to the truth but not exact' },
      { term: 'yardstick', means: 'a comparison number, such as the state or national figure' },
      { term: 'service area', means: 'the place an organization serves' },
    ],
    homework: {
      deed: 'Pull four facts about your own county and compare them with the U.S.',
      how: '1. Search for "Census QuickFacts" and open the Census Bureau page.\n2. Type your county or town. Add the state and "United States" to compare.\n3. In a spreadsheet or on paper, copy four facts: for example poverty rate, high school graduates, language spoken at home and median household income.\n4. Next to each, note the gap with the U.S. in points, and write three sentences summing up what you found. Save the file.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'soc101-10',
    title: 'Hiring fairness: reading the numbers',
    minutes: 13,
    goals: [
      'Work out selection rates for two groups and compare them',
      'Use the four-fifths rule of thumb and say what it can and cannot show',
      'Report a pattern to a manager without accusing anyone',
    ],
    steps: [
      {
        say: 'Welcome back. Lesson three showed that names can change callbacks. Today you see how an employer checks its own hiring for the same pattern.',
        board: {
          title: 'SOC 101 · Lesson 10: Hiring fairness',
          lines: [
            'The request from HR',
            'Selection rate for each group',
            'The four-fifths rule of thumb',
            'What it cannot tell you',
            'Reporting it carefully',
          ],
        },
      },
      { say: 'The case. A mid-sized company wants to know whether its hiring treats groups fairly. The HR manager hands you last year’s applicant spreadsheet.' },
      { say: 'This is real work in the U.S. Federal guidelines expect employers to keep records on how hiring affects groups, and many review them yearly.' },
      {
        say: 'The sheet has one row per applicant: group, applied, and hired. Your first number is the selection rate for each group.',
        board: {
          title: 'The selection rate',
          lines: [
            'Selection rate = hired ÷ applied',
            'Do it for each group separately',
            'Example: 40 hired of 100 applied = 40%',
            'Compare the rates, not the raw hires',
            'Raw hires follow how many applied',
          ],
        },
      },
      { say: 'Why rates? If 60 men and 30 women were hired, that looks lopsided. But if 150 men and 75 women applied, both groups were hired at the same rate.' },
      {
        check: {
          ask: 'Group X had 50 hired out of 200 applicants. Group Y had 30 hired out of 100. Which statement is true?',
          replies: [
            'Group X was selected at a higher rate because more were hired',
            'Group Y was selected at a higher rate: 30% against 25%',
            'The groups were selected at the same rate',
            'Nothing can be said without more data',
          ],
          right: 1,
          why: 'X: 50 ÷ 200 = 25%. Y: 30 ÷ 100 = 30%. Group X had more hires but a lower rate. Rates, not counts, show how each group fared.',
        },
      },
      {
        say: 'A screening tool used in the U.S.: the four-fifths rule. A rate under 80 percent of the highest group’s may draw a closer look.',
        board: {
          title: 'The four-fifths rule of thumb',
          lines: [
            'Highest group’s selection rate = the benchmark',
            'Ratio = another group’s rate ÷ benchmark',
            'A ratio under 0.80 is a flag, not a verdict',
            'Example: 30% ÷ 40% = 0.75: look closer',
            'It is a rough guide used in U.S. practice',
          ],
        },
      },
      { say: 'Keep the order straight. The ratio always puts the lower rate on top and the highest group’s rate on the bottom.' },
      { say: 'A flag only means "ask questions." There may be good reasons, such as a required license. A flag also does not prove anyone meant to discriminate.' },
      {
        lab: {
          title: 'A hiring audit at the testing table',
          at: 2,
          intro: 'Come to the testing table. Dana and Tomas set out last year’s applicant sheet for one job. We will run the audit the way an analyst would.',
          steps: [
            {
              do: 'Read the sheet',
              see: 'Men: 100 applied, 40 were hired. Women: 80 applied, 24 were hired. All the numbers are made up for practice.',
            },
            {
              do: 'Work out the men’s selection rate',
              ask: 'What is the selection rate for the men?',
              replies: ['40%', '24%', '60%'],
              right: 0,
              why: 'Hired divided by applied: 40 ÷ 100 is 0.40, or 40 percent.',
            },
            {
              do: 'Work out the women’s selection rate',
              ask: 'What is the selection rate for the women?',
              replies: ['24%', '30%', '80%'],
              right: 1,
              why: '24 ÷ 80 is 0.30, or 30 percent.',
            },
            {
              do: 'Divide the lower rate by the higher',
              ask: 'The women’s 30% divided by the men’s 40% is what ratio?',
              replies: ['0.60', '0.75', '0.90'],
              right: 1,
              why: '30 ÷ 40 = 0.75. That is under 0.80, so it is a flag to look closer, not a finding of discrimination.',
            },
            {
              do: 'Check the size of the groups',
              see: 'Tomas points out that 80 applicants is a small group. A change of just two hires would move the women’s rate by about 2.5 points. Small numbers make rates jumpy.',
            },
            {
              do: 'List what to check next',
              see: 'Tomas writes: were all the jobs the same? Did one stage of hiring drop more women? Was a skill truly required? An audit points at questions, then people look for causes.',
            },
          ],
          record: 'In your own words: why is a ratio under 0.80 a flag and not proof?',
          after: 'You found a pattern worth a conversation. Notice you described what the numbers show, not what anyone intended.',
        },
      },
      {
        say: 'Now the telling. A manager will read this. Say what you found in neutral words, give the numbers, and name what you cannot say.',
        board: {
          title: 'Reporting a flag',
          lines: [
            'Say what the numbers show, plainly',
            'Do not say "bias" or "illegal"; you cannot know',
            'Name the group sizes and any gaps in data',
            'Suggest a next step, such as reviewing the stages',
            'For legal questions, send it to HR or counsel',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence would best fit your note to the manager?',
          replies: [
            'Our hiring is biased against women',
            'Women: 30% selected against 40% for men, a ratio of 0.75. Review each stage',
            'The numbers are fine, nothing to see',
            'The company should be sued',
          ],
          right: 1,
          why: 'It states facts and a next step without accusing anyone. A flag calls for review, and questions of law belong to counsel.',
        },
      },
      { say: 'The analyst’s habit is to write the arithmetic beside every number, so a manager or a lawyer can redo it and get the same answer.' },
      { say: 'One more caution. You see only the data you have. Hiring has many stages, and the answer may lie in who applied, not in who was picked.' },
      {
        solve: {
          title: 'The impact ratio',
          prompt: 'For one job, 50 applied from group P and 20 were hired; 60 applied from group Q and 15 were hired. Q’s rate divided by P’s rate is what ratio?',
          answer: 0.625,
          tolerance: 0.01,
          hints: [
            'P: 20 ÷ 50 = 0.40. Q: 15 ÷ 60 = 0.25.',
            'Divide Q’s rate by P’s: 0.25 ÷ 0.40.',
          ],
          solution: 'P’s rate is 20 ÷ 50 = 40%. Q’s rate is 15 ÷ 60 = 25%. 25 ÷ 40 = 0.625, under the 0.80 line, so it is flagged for a closer look.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does the four-fifths rule tell you, and what does it not tell you?',
          look: ['flag', 'ratio', 'proof', 'review'],
          model: 'It flags when one group’s selection rate is under 80 percent of the top group’s, so the hiring deserves a closer look. It does not prove discrimination or show intent, and small groups can make it jumpy.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: compare rates, flag a ratio under 0.80, and report the pattern without accusing anyone.' },
    ],
    recap: [
      'A selection rate is the number hired divided by the number who applied, worked out for each group.',
      'In U.S. practice a ratio under 0.80 to the top group’s rate is a flag for a closer look, not a verdict.',
      'Small groups make rates jumpy, and a flag points to questions, not to causes.',
      'Report what the numbers show in neutral words, name the limits, and leave questions of law to HR or counsel.',
    ],
    words: [
      { term: 'selection rate', means: 'the share of a group’s applicants who were hired' },
      { term: 'four-fifths rule', means: 'a U.S. rule of thumb that flags a ratio under 0.80 to the top group’s rate' },
      { term: 'impact ratio', means: 'one group’s selection rate divided by the highest group’s rate' },
      { term: 'applicant pool', means: 'the people who applied for a job' },
      { term: 'audit', means: 'a careful check of records to find patterns or problems' },
    ],
    homework: {
      deed: 'Run a selection-rate check on a made-up applicant table',
      how: '1. In a spreadsheet, make a table with two groups, how many applied and how many were hired. Invent the numbers, with at least 40 applicants in each group.\n2. Work out each group’s selection rate and the ratio of the lower to the higher.\n3. Write a three-sentence note to an imaginary manager that states the numbers, whether the ratio is under 0.80 and one limit. Do not use real people’s data. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'soc101-11',
    title: 'A short survey for a team',
    minutes: 13,
    goals: [
      'Write survey questions that are clear, neutral and ask one thing',
      'Choose who to ask and work out a response rate',
      'Protect people’s privacy and report results fairly',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson eight you saw how samples mislead. Today you build a small survey yourself, as a team lead or program manager would.',
        board: {
          title: 'SOC 101 · Lesson 11: A short survey',
          lines: [
            'The request: how are people finding the new schedule?',
            'Good and bad questions',
            'Who to ask, and the response rate',
            'Privacy and consent',
            'Reporting what came back',
          ],
        },
      },
      { say: 'The case. A manager at a clinic changed the shift schedule a month ago. She asks you: "Can you find out how staff feel about it?" That is a survey.' },
      { say: 'Real tools are simple. A free form builder, such as Google Forms, lets you write questions, send a link and see the answers in a spreadsheet.' },
      {
        say: 'The questions are the hard part. A badly worded question gives a number that looks solid and means nothing.',
        board: {
          title: 'Four question traps',
          lines: [
            'Leading: "Don’t you agree the new shifts are better?"',
            'Double-barreled: asks two things in one question',
            'Vague: "Is it okay?" Okay for what?',
            'Loaded words that push the answer',
            'Fix: one idea, neutral, clear',
          ],
        },
      },
      { say: 'Look at this one: "How satisfied are you with the new schedule and the new manager?" It asks two things. A person might like one and not the other.' },
      {
        check: {
          ask: 'Which question is the best for the survey?',
          replies: [
            'Don’t you agree the new schedule is a big improvement?',
            'How satisfied are you with the new schedule and your manager?',
            'How satisfied are you with the new shift schedule?',
            'Is the schedule okay?',
          ],
          right: 2,
          why: 'It asks one thing, uses neutral words and names what it is about. The first leads, the second is double-barreled, and the last is vague.',
        },
      },
      {
        say: 'Answer choices matter too. Give a balanced scale, very dissatisfied to very satisfied, with a middle option, in the same order for everyone.',
        board: {
          title: 'A balanced answer scale',
          lines: [
            '1 Very dissatisfied',
            '2 Dissatisfied',
            '3 Neither',
            '4 Satisfied',
            '5 Very satisfied',
          ],
        },
      },
      { say: 'Add one open question at the end: "What would you change?" People often say the most useful thing in their own words.' },
      { say: 'Who do you ask? Every staff member, if it is a small team. With 80 people you do not need a sample. You want as many as possible to answer.' },
      {
        solve: {
          title: 'The response rate',
          prompt: 'You sent the survey to 80 staff and 62 answered. What is the response rate, in percent?',
          answer: 77.5,
          unit: 'percent',
          hints: [
            'Response rate = answers ÷ people asked.',
            '62 ÷ 80 = 0.775. Times 100 for a percent.',
          ],
          solution: '62 ÷ 80 = 0.775, so the response rate is 77.5 percent. That is good for a workplace survey, but still note the 22.5 percent who did not answer.',
          after: 'Right. A high response rate makes the result more trustworthy, since fewer voices are missing.',
        },
      },
      {
        say: 'Now people. A survey asks real people about their lives and jobs, so there are rules of care, even in a small workplace.',
        board: {
          title: 'Care for the people who answer',
          lines: [
            'Say who is asking and why, in one or two lines',
            'Make it voluntary; no one is forced',
            'Say whether answers are anonymous or confidential',
            'Never report a group so small it names someone',
            'Keep the data safe and share only what you promised',
          ],
        },
      },
      { say: 'Here is a trap. If only two nurses work nights, a "night shift" result shows who said what. Combine small groups or leave them out.' },
      {
        check: {
          ask: 'Only 3 staff work on the weekend crew. What is the best way to report their answers?',
          replies: [
            'Report their answers by name',
            'Report the weekend crew separately with exact scores',
            'Merge them into a larger group or leave them out so no one can be identified',
            'Skip the survey',
          ],
          right: 2,
          why: 'With three people, results can point to one person. Merging or leaving them out keeps the promise of privacy and still lets the manager see the larger picture.',
        },
      },
      {
        code: {
          title: 'Fix a bad survey question',
          kind: 'write',
          prompt: 'Rewrite this question so it asks one thing in neutral words, and add an answer scale: "Don’t you agree the new schedule is better for patients and for staff?"',
          starter: 'Don’t you agree the new schedule is better for patients and for staff?',
          tests: [
            { name: 'Drops the leading "Don’t you agree"', lacks: 'don.t you agree', flags: 'i' },
            { name: 'Asks about only one thing: no "and" joining two topics', lacks: 'patients and (for )?staff|staff and (for )?patients', flags: 'i' },
            { name: 'Names a scale', uses: 'satisfied|scale|agree|1', flags: 'i' },
            { name: 'At least 8 words', words: [8, null] },
          ],
          hints: [
            'Pick one topic, such as how staff feel, and write a neutral question about it.',
            'Then add the scale on a new line, for example 1 very dissatisfied up to 5 very satisfied.',
          ],
          solution: 'How satisfied are you with the new shift schedule?\n1 Very dissatisfied\n2 Dissatisfied\n3 Neither\n4 Satisfied\n5 Very satisfied',
          review: 'The question should be neutral, ask one thing, and come with a balanced scale. Patients and staff would be two separate questions.',
          after: 'Exactly. One idea, neutral words, a balanced scale. That is most of good survey writing.',
        },
      },
      { say: 'When results come back, give the numbers, how many answered, and the words people wrote. Do not stretch a small survey into a big claim.' },
      {
        explain: {
          ask: 'In your own words: name two ways a survey question can mislead, and how you would fix each.',
          look: ['leading', 'double', 'neutral', 'one'],
          model: 'A leading question pushes the answer, so I would use neutral words. A double-barreled question asks two things at once, so I would split it. Vague questions need a clear subject.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: one idea per question, neutral words, tell people how answers are used, and never report a group small enough to name someone.' },
    ],
    recap: [
      'Good questions are neutral and ask one thing. Avoid leading, double-barreled and vague questions.',
      'Use a balanced answer scale, and add one open question for people’s own words.',
      'Response rate is answers ÷ people asked. Say how many answered and who might be missing.',
      'Tell people why you ask, keep it voluntary, and never report a group so small it identifies someone.',
    ],
    words: [
      { term: 'leading question', means: 'a question worded to push the answer in one direction' },
      { term: 'double-barreled question', means: 'one question that asks two things at once' },
      { term: 'response rate', means: 'the share of people asked who answered' },
      { term: 'anonymous', means: 'with no way to tell who gave an answer' },
      { term: 'confidential', means: 'known to the researcher but not shared with others' },
      { term: 'open question', means: 'a question answered in the person’s own words' },
    ],
    homework: {
      deed: 'Write a five-question survey and test it on two friends',
      how: '1. Pick a small, harmless topic, such as a club meeting time or a study-group plan.\n2. Write five questions in a free form builder or on paper: four with a balanced scale and one open question. Check each is neutral and asks one thing.\n3. Ask two friends or family members to answer, telling them it is voluntary and how you will use it.\n4. Note which question confused anyone and fix it. Save the final survey and the changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'soc101-12',
    title: 'Field notes, consent and care',
    minutes: 14,
    goals: [
      'Write field notes that describe what happened rather than judge it',
      'Explain informed consent, confidentiality and why researchers get ethical review',
      'Hand a short, fair observation report to a manager',
    ],
    steps: [
      {
        say: 'Welcome back. Surveys give numbers. Observation gives the story behind them. Today you learn how an evaluator watches and writes down what she sees.',
        board: {
          title: 'SOC 101 · Lesson 12: Field notes and care',
          lines: [
            'The request: how does the after-school program run?',
            'Describe, do not judge',
            'Consent and confidentiality',
            'Why researchers face ethical review',
            'Handing off a short report',
          ],
        },
      },
      { say: 'The case. A nonprofit runs an after-school tutoring room and wants an outside look. You are asked to visit twice and report what you see.' },
      { say: 'Before you ever walk in, you ask permission. The director agrees, the families have been told, and you promise to keep names out of your notes.' },
      {
        say: 'Field notes are what you write while you watch. Their rule is simple: write what happened, not what you decided about it.',
        board: {
          title: 'Describe, do not judge',
          lines: [
            'Judging: "The tutor was rude."',
            'Describing: "The tutor checked her phone twice in 5 minutes."',
            'Note time, place, who, what was said',
            'Put your feelings in a separate column',
            'Write notes soon after, while you remember',
          ],
        },
      },
      { say: 'Good notes are boring to read and very useful to use. Expect to fill a page with small facts, and to find the point later.' },
      { say: 'Why? A judgment closes a question. A description lets you and your manager read it again later and see something you missed.' },
      {
        check: {
          ask: 'Which field note is a description rather than a judgment?',
          replies: [
            'The kids were lazy and bored',
            'The room was chaotic',
            'Four of the nine children were looking at the clock; one put her head down',
            'The program is not working',
          ],
          right: 2,
          why: 'It says what was visible and can be counted. The others are conclusions, and a different observer could disagree with every one of them.',
        },
      },
      {
        lab: {
          title: 'Reading a page of notes',
          at: 1,
          intro: 'Come to the one-way glass. Next door a volunteer runs a practice tutoring session. Tomas is taking notes and wants your help sorting them.',
          steps: [
            {
              do: 'Look through the glass for two minutes',
              see: 'A tutor sits at a table with three children. One child reads aloud while the others follow. The tutor nods, says "Try that word again," and waits about ten seconds. A bell rings and a child gets up.',
            },
            {
              do: 'Read Tomas’s first line',
              ask: 'It says "The tutor was kind and patient." Is this a description or a judgment?',
              replies: ['A description', 'A judgment', 'Neither'],
              right: 1,
              why: 'Kind and patient are conclusions. A description would say what she did, such as "she waited while the child sounded out the word."',
            },
            {
              do: 'Read Tomas’s second line',
              ask: 'It says "The tutor said ‘Try that word again’ and waited about ten seconds." Which is it?',
              replies: ['A description', 'A judgment', 'A guess about feelings'],
              right: 0,
              why: 'It records words and timing that anyone watching could check. That makes it a good field note.',
            },
            {
              do: 'Fix the first line',
              see: 'Tomas rewrites it: "When a child stumbled, the tutor waited about ten seconds, then said the first sound of the word." A reader can now decide for themselves whether that is patient.',
            },
            {
              do: 'Check the notes for names',
              ask: 'Tomas wrote "Marcus got up when the bell rang." What should he do before he shares the notes?',
              replies: [
                'Leave it, names make notes lively',
                'Change the name to a code, such as "Child 3"',
                'Add the child’s last name too',
              ],
              right: 1,
              why: 'Notes about children, or anyone, should not carry names when shared. A code protects the person and still lets you follow the same child through the notes.',
            },
          ],
          record: 'In your own words: how does a description let a reader decide for themselves?',
          after: 'Good notes let other people check your thinking. That is what makes your report trusted.',
        },
      },
      {
        say: 'Now ethics. People who study people follow rules, and the rules grew out of real harms in past research that treated people badly.',
        board: {
          title: 'Three ideas from the Belmont Report',
          lines: [
            'Respect for persons: free, informed choice (consent)',
            'Beneficence: do no harm, and weigh benefits and risks',
            'Justice: share the burdens and benefits fairly',
            'A U.S. report of 1979 that guides research',
            'Used in review boards at universities',
          ],
        },
      },
      { say: 'Informed consent means people know what you are doing, why, what it asks of them and that they may say no or stop at any time without penalty.' },
      { say: 'Universities and many agencies have an ethics panel, an institutional review board or IRB. It reads a study plan before anyone is asked to join.' },
      {
        check: {
          ask: 'You want to watch a public park for an hour and take notes without names. What is the most careful first step?',
          replies: [
            'Photograph everyone so you remember',
            'Write down faces and nicknames',
            'Check the rules, take notes with no names, and stay out of private talk',
            'Skip notes and rely on memory',
          ],
          right: 2,
          why: 'Watching public behavior without identifying anyone is low risk. Photos and names would raise the risk, and private talk is not yours to record without consent.',
        },
      },
      {
        say: 'One more rule for work. If your notes show that a child or adult may be in danger, you do not keep it to yourself. You tell the right person at once.',
        board: {
          title: 'When care comes first',
          lines: [
            'Safety outranks the project',
            'If someone may be hurt, tell the director or supervisor',
            'Know the program’s own rule before you start',
            'Do not investigate or promise secrecy you cannot keep',
          ],
        },
      },
      { say: 'Last, the handoff. Your manager does not want forty pages of notes. She wants a short report she can read in five minutes and act on.' },
      {
        explain: {
          ask: 'In your own words: why is "describe, do not judge" a rule for field notes, and why must names stay out?',
          look: ['describe', 'judge', 'names', 'privacy'],
          model: 'Descriptions can be checked by other people, while judgments close the question. Names stay out so that the people watched are protected if the notes are shared or lost.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: describe, do not judge; get permission; keep names out; and put safety first.' },
    ],
    recap: [
      'Field notes describe what happened, with time and place, and keep judgments in a separate column.',
      'Informed consent means people know what you are doing and may say no or stop at any time.',
      'Keep names out of shared notes, and never report anything small enough to point at one person.',
      'If someone may be in danger, tell the right person right away. A short, fair report goes to the manager.',
    ],
    words: [
      { term: 'field notes', means: 'written records of what a researcher sees and hears while observing' },
      { term: 'informed consent', means: 'a person’s free choice to take part, made knowing what it involves' },
      { term: 'confidentiality', means: 'keeping what people tell you from being shared in a way that identifies them' },
      { term: 'institutional review board', means: 'a panel that reviews a study to protect the people in it, also called an IRB' },
      { term: 'Belmont Report', means: 'a 1979 U.S. report setting out respect, beneficence and justice for research' },
    ],
    homework: {
      deed: 'Take 20 minutes of field notes in a public place, with no names',
      how: '1. Choose a public place where watching is normal, such as a library, food court or bus stop. Do not photograph or record anyone.\n2. Spend 20 minutes writing notes in two columns: what you see and hear on the left, your own thoughts on the right.\n3. Do not write names or anything that identifies a person, and do not write down private conversations.\n4. Rewrite two judgments in your left column as descriptions. Save the page.',
      link: 'https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/index.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'soc101-13',
    title: 'Project: plan a neighborhood profile',
    minutes: 12,
    goals: [
      'Choose a place and a question you can answer in four sittings',
      'List the data, the observation and the people you will use, and in what order',
      'Write a one-page plan with an ethics check',
    ],
    steps: [
      {
        say: 'Welcome to unit four. Over four lessons you carry out one real project of your own and keep it. It is a profile of a place you know.',
        board: {
          title: 'SOC 101 · Lesson 13: Plan the project',
          lines: [
            'The project: a two-page neighborhood profile',
            'Lesson 13: plan it',
            'Lesson 14: do it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish and show it',
          ],
        },
      },
      { say: 'Here is the whole project in a sentence. You will describe your own town or neighborhood with public numbers, your own observation, and one finding.' },
      {
        say: 'By the end you will have a two-page brief you can show a teacher, a boss or an employer. It uses everything from units one, two and three.',
        board: {
          title: 'What the finished profile holds',
          lines: [
            'A one-sentence question',
            'Four public facts against the state and the nation',
            'Notes from one 30-minute public observation',
            'Optional: two short talks with willing adults',
            'One finding, one limit, one open question',
          ],
        },
      },
      { say: 'Planning comes first, and it saves the most time. A vague project grows forever. A clear one finishes.' },
      {
        say: 'Start with the place. Pick one you can reach on foot or by bus, and one you can describe with public data, like your town or county.',
        board: {
          title: 'Choose the place and the question',
          lines: [
            'Place: your town, county or school area',
            'Question: one sentence a stranger could understand',
            'Good: "Who lives in my town, and how do we compare?"',
            'Good: "How is my campus used at noon?"',
            'Too big: "Why is society unequal?"',
          ],
        },
      },
      { say: 'Use lessons three and nine. A question that begins "who lives here" or "how is this place used" is easy to answer with evidence.' },
      {
        check: {
          ask: 'Which project question is the best fit for four short sittings?',
          replies: [
            'Why does inequality exist everywhere in the world?',
            'What are the people of my town like, compared with the state?',
            'Is my town a good town?',
            'How would I fix every problem here?',
          ],
          right: 1,
          why: 'It names a place, can be answered with public numbers and a short observation, and has a clear yardstick. The others are too large, too vague, or ask for opinion.',
        },
      },
      {
        say: 'Next, the sources. Each part of the profile uses a skill you have practiced. Match each to a tool, and decide the order.',
        board: {
          title: 'Parts, tools and order',
          lines: [
            '1. Census QuickFacts: four numbers, a spreadsheet',
            '2. Observation: 30 minutes, two-column notes',
            '3. Optional talks: two adults, short, with consent',
            '4. Check: recompute rates, look for what is missing',
            '5. Write two pages, then show one person',
          ],
        },
      },
      { say: 'Write down what a good result looks like, such as "a table of four facts and one page of notes." You then know when you are done.' },
      { say: 'Choose your four numbers now, and match them to your question. For "who lives here," try income, education, language at home and the share who rent.' },
      { say: 'Plan the time as well. The data takes about 40 minutes, the observation 30 plus notes, and each talk 15. The writing is the last sitting.' },
      {
        solve: {
          title: 'Plan the time',
          prompt: 'Your plan: 40 minutes for the data, 45 for the observation and notes, two talks at 15 minutes each, and 60 minutes for writing. How many minutes in total?',
          answer: 175,
          unit: 'minutes',
          hints: [
            'Add the parts: 40 + 45 + (2 × 15) + 60.',
            'Two talks at 15 minutes is 30 minutes.',
          ],
          solution: '40 + 45 + 30 + 60 = 175 minutes, a little under three hours. Spread across four sittings, that is easy: about 45 minutes each.',
          after: 'That is a plan you can finish. Now put it in writing.',
        },
      },
      {
        say: 'Before you collect anything, run the ethics check from lesson twelve. It takes two minutes and keeps you and other people safe.',
        board: {
          title: 'Ethics check before you start',
          lines: [
            'Observe only public places; no photos or recordings',
            'No names in notes; use codes',
            'Talks are voluntary; say why you ask',
            'Adults only; no talks with children',
            'Stop if someone seems uncomfortable',
          ],
        },
      },
      {
        check: {
          ask: 'A neighbor says yes to a short chat for your project. What do you do first?',
          replies: [
            'Start recording, and ask later',
            'Say who you are and what it is for, that it is voluntary, and that you keep no names',
            'Ask their full name and address',
            'Promise to share their answers with the whole street',
          ],
          right: 1,
          why: 'That is informed consent: they know the purpose, may say no, and are protected. Names, addresses and secret recordings break the rules you learned.',
        },
      },
      {
        code: {
          title: 'Your one-page plan',
          kind: 'write',
          prompt: 'Write your plan in a few sentences: your place, your question in one sentence, the four facts you will pull, where you will observe and for how long, and how you will protect people.',
          starter: '',
          tests: [
            { name: 'Names a question', uses: 'question|who|how|what', flags: 'i' },
            { name: 'Mentions Census or QuickFacts', uses: 'census|quickfacts', flags: 'i' },
            { name: 'Mentions the observation, with a time', uses: 'observ[a-z]*.*\\d+|\\d+.*observ', flags: 'i' },
            { name: 'Mentions protecting people (names, consent, privacy)', uses: 'name|consent|privacy|anonymous|confidential', flags: 'i' },
            { name: 'Between 60 and 200 words', words: [60, 200] },
          ],
          hints: [
            'Open with your place and a one-sentence question.',
            'Then list the four numbers, the 30-minute observation, and one sentence on privacy, such as no names and no photographs.',
          ],
          solution: 'My place is Maple Falls, the town where I live. My question is: who lives in Maple Falls, and how does it compare with the state? I will use Census QuickFacts to pull four facts: median household income, high school graduation, language spoken at home and the share who rent. I will observe the town library entrance for 30 minutes on a weekday afternoon and write two-column notes. I will not take photos or write names, and any short talk with an adult will be voluntary, with my purpose explained and no names kept. My finished brief will be two pages.',
          review: 'It should state a clear question, name the data and the observation with a time, and say how privacy is protected. It should be doable in about three hours.',
          after: 'That plan is your contract with yourself. Keep it. The next three lessons follow it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a narrow question better than a broad one for a project this size?',
          look: ['narrow', 'finish', 'evidence', 'answer'],
          model: 'A narrow question can be answered with the data and time I have, so the project actually gets finished. A broad one has no end, and it is hard to find evidence that settles it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: a clear place, a clear question, a time plan and an ethics check make a project that finishes.' },
    ],
    recap: [
      'A good project question names a place, is one sentence, and can be answered with public data and a short observation.',
      'Match each part to a tool and an order: data, observation, optional talks, checking, writing.',
      'Add up your time, so the work fits four sittings.',
      'Run the ethics check first: public places, no names, voluntary talks, adults only.',
    ],
    words: [
      { term: 'research question', means: 'the one sentence a project sets out to answer' },
      { term: 'scope', means: 'how much a project tries to cover, kept small enough to finish' },
      { term: 'yardstick', means: 'a comparison number, such as the state or national figure' },
      { term: 'ethics check', means: 'a short list of questions to protect people before research begins' },
    ],
    homework: {
      deed: 'Write your one-page project plan: place, question, four facts, observation',
      how: '1. Choose your place, such as your town, county or school area.\n2. Write your question in one sentence.\n3. List the four facts you will pull from Census QuickFacts and the place, time and length of your observation.\n4. Add two sentences on how you will protect people, with no names, no photos and voluntary talks only.\n5. Add up the minutes, and save the plan as a page you can show.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'soc101-14',
    title: 'Project: gather the numbers and the notes',
    minutes: 13,
    goals: [
      'Pull your four facts into a table with their yardsticks and sources',
      'Take careful two-column field notes in a public place',
      'Keep the work organized so you can check it later',
    ],
    steps: [
      {
        say: 'Welcome back. You have a plan. Today is the doing: the numbers first, then the observation, and the habits that keep it all in order.',
        board: {
          title: 'SOC 101 · Lesson 14: Do the project',
          lines: [
            'A table with source and date',
            'Place, state, nation side by side',
            'A 30-minute observation',
            'Optional short talks',
            'Keep a project folder',
          ],
        },
      },
      { say: 'Do the numbers in one sitting if you can. A table built over many days is likelier to mix up years and sources.' },
      { say: 'Open your plan beside you. Do exactly what it says. If you change it, write down what changed and why.' },
      {
        say: 'First the table. One row per fact, with the place, the state, the nation, the source and the date. This is your evidence sheet.',
        board: {
          title: 'The evidence table',
          lines: [
            'Fact | Place | State | U.S. | Source, year',
            'Median household income',
            'High school graduates, age 25+',
            'Language other than English at home',
            'Owner-occupied homes, percent',
          ],
        },
      },
      { say: 'Copy each number exactly as shown, with its unit. Mixing units is the commonest slip. For renters, take 100 minus the owner-occupied rate.' },
      {
        check: {
          ask: 'QuickFacts shows a town’s median household income as $62,400 and the U.S. as $75,000. Which entry in your table is correct?',
          replies: [
            'Place 62.4%, U.S. 75%',
            'Place $62,400, U.S. $75,000, with source and year',
            'Place 62,400 people, U.S. 75,000 people',
            'Place $75,000, U.S. $62,400',
          ],
          right: 1,
          why: 'It is a dollar figure, so keep the unit, keep the place and the nation in the right columns, and write the source and year. The other rows mix up the unit or the columns.',
        },
      },
      {
        solve: {
          title: 'Turn a count into a share',
          prompt: 'Your town has 4,500 households and the source says 1,350 of them rent. What percent of households rent?',
          answer: 30,
          unit: 'percent',
          hints: [
            'Share = part ÷ whole.',
            '1,350 ÷ 4,500 = 0.30. Times 100 for a percent.',
          ],
          solution: '1,350 ÷ 4,500 = 0.30, so 30 percent of households rent. If the state figure were 34 percent, the town would be 4 percentage points lower.',
        },
      },
      {
        lab: {
          title: 'Practice the observation at the table',
          at: 0,
          intro: 'Come to the demonstration table. Dana and Tomas set up a short scene from a library entrance. We will practice taking notes before you do it for real.',
          steps: [
            {
              do: 'Read the scene card',
              see: 'At 3:10 on a weekday, a library entrance. Seven people go in over ten minutes, three leave. Two carry backpacks. One holds the door open for someone with a stroller. A man reads the notice board for about a minute.',
            },
            {
              do: 'Fill the left column',
              ask: 'Which line belongs in the left column, the description?',
              replies: [
                'Seven people entered in ten minutes; one held the door for a stroller',
                'People here are friendly',
                'The library is the best place in town',
              ],
              right: 0,
              why: 'It records what happened and can be counted. The others are judgments, which belong in the right column, labeled as your impressions.',
            },
            {
              do: 'Fill the right column',
              ask: 'Which line belongs in the right-hand column, as your own thought?',
              replies: [
                'Three people left',
                'Maybe many come after school or work, so I should check another hour',
                'It was 3:10',
              ],
              right: 1,
              why: 'It is a guess to test later. Keeping guesses apart from facts is what makes notes useful.',
            },
            {
              do: 'Count something',
              see: 'Tomas shows how to tally with marks: people in, people out, with a backpack, with a child. A count makes the scene comparable to another hour or another place.',
            },
            {
              do: 'Check for names',
              see: 'There are none in the notes. A code like "Man 1, reading the board" is enough. Tomas also leaves out faces, license plates and anything private.',
            },
          ],
          record: 'In your own words: what will you count during your own observation?',
          after: 'You are ready for the real thing. Remember: public place, no photographs, no names, and leave if anyone is uneasy.',
        },
      },
      {
        say: 'Now your observation. Stay thirty minutes at a bench or library table, where writing is normal, away from private talk.',
        board: {
          title: 'Your 30-minute observation',
          lines: [
            'Write the place, date, start and end time',
            'Left column: what you see and hear, counted',
            'Right column: your thoughts and guesses',
            'No photos, no recordings, no names',
            'Write up the page the same day',
          ],
        },
      },
      { say: 'If a number you need is not in QuickFacts, write "not available" in the cell. An honest blank is better than a guess.' },
      { say: 'Look at the clock when the thirty minutes are up and stop, even if it was quiet. A dull half hour is still a result.' },
      { say: 'Talks are optional. If you do them, ask two adults you know who agree. Keep each to fifteen minutes and ask the same two or three questions.' },
      {
        say: 'A good question for a talk is open and about the place, not about private matters. For example: what has changed here over the years?',
        board: {
          title: 'Talks: questions and care',
          lines: [
            'Tell them the purpose and that it is voluntary',
            'Ask: "What do you like about living here?"',
            'Ask: "What has changed here in the last few years?"',
            'No names saved; write "Adult 1"',
            'Thank them, and stop if they wish',
          ],
        },
      },
      {
        check: {
          ask: 'Which would be a poor question for a short talk about the town?',
          replies: [
            'What has changed here in the last few years?',
            'What do you like about living here?',
            'How much money do you earn and what do you owe?',
            'Where do you usually shop?',
          ],
          right: 2,
          why: 'Money and debt are private and not needed for the question. Keep talks to the place and be ready to stop if anyone is uncomfortable.',
        },
      },
      { say: 'Last, organization. Make one folder with the plan, table, notes and a list of sources. A project you cannot find is a project you cannot check.' },
      {
        note: {
          prompt: 'Write the three things you will have by the end of this lesson’s homework: the table, the notes and what else?',
          example: 'The evidence table, my two-column field notes, and a source list in one folder.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: copy exactly, count what you see, keep guesses apart from facts, and keep everything in one folder.' },
    ],
    recap: [
      'Build the evidence table with place, state, nation, source and year, and keep each unit exactly as the source gives it.',
      'Turn counts into shares with part ÷ whole.',
      'Take two-column notes in a public place for 30 minutes: counted descriptions on the left, guesses on the right.',
      'Keep talks short, voluntary and about the place, with no names saved, and keep everything in one folder.',
    ],
    words: [
      { term: 'evidence table', means: 'a sheet of your facts, each with its comparison numbers, source and year' },
      { term: 'tally', means: 'a running count kept with marks' },
      { term: 'unit', means: 'what a number measures, such as dollars, percent or people' },
      { term: 'source list', means: 'a record of where each fact came from' },
    ],
    homework: {
      deed: 'Fill the evidence table and take 30 minutes of field notes',
      how: '1. In a spreadsheet, make your table: four facts, each with place, state, U.S., source and year, using Census QuickFacts.\n2. Visit your planned public place and take 30 minutes of two-column notes with counts. No photos, no names.\n3. Optional: two short, voluntary talks with adults you know, 15 minutes each, no names saved.\n4. Put the plan, table, notes and source list in one folder.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'soc101-15',
    title: 'Project: check and improve your profile',
    minutes: 12,
    goals: [
      'Recompute your numbers and catch unit and base mistakes',
      'Look for what your evidence leaves out and what else could explain it',
      'Get a fresh reader’s eyes on the draft and use what they say',
    ],
    steps: [
      {
        say: 'Welcome back. You have a table and notes. Today you test your own work, the way a careful analyst does before anyone else sees it.',
        board: {
          title: 'SOC 101 · Lesson 15: Check and improve',
          lines: [
            'Recompute every number',
            'Units and bases',
            'What is missing?',
            'Other explanations',
            'A fresh reader',
          ],
        },
      },
      { say: 'Do your check on a different day or after a break if you can. Fresh eyes on your own work catch more than tired ones.' },
      { say: 'Keep a list of every change you make and why. If a number moves, you can explain it in a sentence.' },
      { say: 'Checking is not a sign that you did badly. Everyone makes slips with numbers. The skill is catching them before they reach a reader.' },
      {
        say: 'Start with arithmetic. Redo every gap, every percent and every share from the raw numbers, not from your memory of them.',
        board: {
          title: 'Recompute and cross-check',
          lines: [
            'Redo each gap: place minus state, in points',
            'Redo each share: part ÷ whole',
            'Is each unit the same in both columns?',
            'Does each number match the source?',
            'Fix, then date the fix',
          ],
        },
      },
      {
        solve: {
          title: 'Catch the slip',
          prompt: 'A draft says: "Rent rose from $1,000 to $1,250, a 20% increase." What is the correct percent increase?',
          answer: 25,
          unit: 'percent',
          hints: [
            'The change is 250. Divide by the old number, which is 1,000.',
            '250 ÷ 1,000 is 0.25.',
          ],
          solution: 'The change is $250 and the old rent was $1,000, so 250 ÷ 1,000 = 25 percent. The draft divided by the new number, $1,250, and got 20. Always divide by the old number.',
          after: 'That is the most common slip in public statistics. You just caught it.',
        },
      },
      {
        check: {
          ask: 'Your table says the town’s graduation rate is 91% and the state’s is 89. What should you check first?',
          replies: [
            'Whether the town is bigger',
            'Whether both numbers are percents of the same group and year, then restate with the unit',
            'Whether 91 is a good number',
            'Nothing, since they look similar',
          ],
          right: 1,
          why: 'A missing unit or a mismatch in group or year is the most common slip. Fix it so that each row compares the same thing in the same units.',
        },
      },
      {
        say: 'Next, what is missing. Look again at your evidence and ask who is not in it. Your observation was one place at one time.',
        board: {
          title: 'What does my evidence leave out?',
          lines: [
            'One place, one hour: would another hour differ?',
            'Who was not there? Who does not use this place?',
            'Census figures are estimates; are the gaps small?',
            'Willing talkers are not typical of everyone',
            'Say these limits in the brief',
          ],
        },
      },
      {
        lab: {
          title: 'The reviewer’s checklist',
          at: 2,
          intro: 'Come to the testing table. Dana and Tomas laid out a draft profile with a few mistakes. Play the reviewer and mark what needs fixing.',
          steps: [
            {
              do: 'Read the draft’s opening',
              see: 'It says: "Our town is much poorer than the state." The table shows a poverty rate of 11.2 percent for the town and 10.8 for the state, with a margin of error of 1.5 points.',
            },
            {
              do: 'Judge the claim',
              ask: 'What is wrong with "much poorer"?',
              replies: [
                'Nothing, the town’s number is higher',
                'The gap, 0.4 points, is smaller than the margin of error, so the wording overreaches',
                'The state is always poorer',
              ],
              right: 1,
              why: 'A gap smaller than the margin of error may not be real. A fair line says the two are about the same.',
            },
            {
              do: 'Read the observation paragraph',
              see: 'It says: "Everyone at the library was young and in a hurry." The notes show 7 people counted, two of them with backpacks, in one half hour.',
            },
            {
              do: 'Judge the generalization',
              ask: 'What is the best fix?',
              replies: [
                'Leave it, it is probably true',
                'Say "Of seven people counted in 30 minutes, two had backpacks," and note the limit',
                'Delete the observation entirely',
              ],
              right: 1,
              why: 'Report exactly what you saw and how long you watched. Seven people in one half hour cannot speak for everyone in town.',
            },
            {
              do: 'Check for a hidden third factor',
              see: 'The draft says libraries in the town "cause" higher graduation. Tomas circles it and writes "linked to" with a note that income may drive both.',
            },
          ],
          record: 'In your own words: which of these three fixes would your own draft need most?',
          after: 'Good reviewers fix words and numbers so they match the evidence. Now you do the same for your own draft.',
        },
      },
      { say: 'Watch your verbs. "Shows" and "proves" are strong. "Suggests" and "is linked to" are honest when the evidence is small.' },
      { say: 'Next ask whether something else could explain the pattern. Income, age and where people live often push on many things at once.' },
      { say: 'Write your limits as short plain sentences, one per limit. A reader should be able to skim them in half a minute.' },
      { say: 'After your own check, give the draft to one fresh reader. Pick someone who has not seen it, and ask what they understood and what confused them.' },
      {
        say: 'Ask three plain questions. Do not defend your work while they read. Take notes and thank them.',
        board: {
          title: 'Three questions for a fresh reader',
          lines: [
            'What is the main point?',
            'Which sentence or number confused you?',
            'What would you want to know that is not here?',
            'Do not argue; write down what they say',
            'Fix the top two things',
          ],
        },
      },
      {
        check: {
          ask: 'A reader says your main finding is unclear. What is the best response?',
          replies: [
            'Explain why they are wrong',
            'Ignore it, since only one person said it',
            'Rewrite so the finding is the first sentence, then ask them to read it again',
            'Add more numbers to the table',
          ],
          right: 2,
          why: 'If a reader cannot find the point, a reader of the finished work will not either. Put the finding first, and test it again.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name two ways you checked or improved your draft, and what each one caught.',
          look: ['recompute', 'reader', 'limit', 'unit'],
          model: 'I recomputed each number and caught a percent divided by the wrong base. I also had a fresh reader, who showed me the main finding was buried. I added the limits so the brief did not overreach.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: recompute, name what is missing, match your words to your evidence, and let a fresh reader find what you cannot.' },
    ],
    recap: [
      'Recompute every gap, percent and share from the raw numbers, and check each unit, base, group and year.',
      'Ask what your evidence leaves out: one place, one time, estimates with margins, and willing talkers.',
      'Match your words to the evidence: say "about the same" or "linked to" when that is all it shows.',
      'Give the draft to a fresh reader, ask three plain questions, and fix the top two things.',
    ],
    words: [
      { term: 'cross-check', means: 'comparing a number against its source or another route to the same answer' },
      { term: 'overreach', means: 'claiming more than the evidence supports' },
      { term: 'generalize', means: 'say something about a whole group from a small part of it' },
      { term: 'fresh reader', means: 'someone who has not seen the work and reads it with no background' },
    ],
    homework: {
      deed: 'Check your numbers, list three limits and get one fresh reader’s notes',
      how: '1. Recompute every gap, percent and share in your table from the raw numbers. Fix and date any slip.\n2. Write three limits of your evidence, such as one place, one hour and estimates with margins of error.\n3. Write a 150-word draft summary and give it to one person who has not seen it. Ask the three questions from the board.\n4. Write down what they said and the two changes you will make. Save everything in your folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'soc101-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a two-page brief with the finding first and the limits named',
      'Turn the project into a résumé line and a one-minute interview answer',
      'Choose your next step in the study of society',
    ],
    steps: [
      {
        say: 'Welcome back. This is the last lesson of the project. You will write it up, learn to talk about it, and decide what to do next.',
        board: {
          title: 'SOC 101 · Lesson 16: Finish and show',
          lines: [
            'The two-page brief',
            'A one-minute spoken version',
            'The résumé line',
            'The interview answer',
            'What to study next',
          ],
        },
      },
      { say: 'A finished project is short, clear and honest. A reader should get your point in the first paragraph and trust it by the last.' },
      {
        say: 'Here is a layout that works on two pages. The finding leads. The evidence follows. The limits are named, not hidden.',
        board: {
          title: 'The two-page brief',
          lines: [
            'Title and one-sentence question',
            'Finding: the answer in two sentences',
            'Evidence: your table, and what you observed',
            'Limits: what the evidence cannot tell',
            'Next step: one open question; sources at the end',
          ],
        },
      },
      { say: 'Write in plain words. Use the numbers you checked in lesson fifteen, set each against its yardstick, and keep the observation to what you counted.' },
      {
        check: {
          ask: 'Which opening for your brief is best?',
          replies: [
            'In this paper I will discuss many aspects of my town',
            'My town’s income matches the state’s, but more homes are rented: 30% to 24%',
            'There are lots of numbers here',
            'Everyone should know about my town',
          ],
          right: 1,
          why: 'It leads with the finding, gives numbers against a yardstick, and is short. The others promise a discussion without saying anything.',
        },
      },
      {
        say: 'Do not hide the limits. A reader who finds them in your brief trusts it. A reader who finds them alone does not.',
        board: {
          title: 'Naming limits well',
          lines: [
            '"These numbers are survey estimates with margins."',
            '"I observed one place for 30 minutes."',
            '"The two adults I spoke to cannot speak for the town."',
            'Short, plain and specific',
            'End with one question to explore next',
          ],
        },
      },
      { say: 'Then show it to someone. A brief nobody reads does nothing. Give it to a teacher, a family member, a neighbor, or a local group that might use it.' },
      {
        say: 'Now the part that helps with a job. You did real work, so say what you did in the language employers read. Start with a verb, and name a number.',
        board: {
          title: 'A résumé line for the project',
          lines: [
            'Start with an action verb: analyzed, compiled, observed',
            'Say what, with a number',
            'Name the tool: Census data, a spreadsheet',
            '"Compiled a two-page profile from Census data and field notes"',
            'Be accurate; never stretch it',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write two résumé bullets about your project: one on the data work, one on the observation or the writing. Start each with an action verb and include a number.',
          starter: '',
          tests: [
            { name: 'Starts with an action verb', uses: '^(\\W*)(analyzed|compiled|observed|researched|wrote|prepared|compared|collected|created|designed|summarized|presented|conducted)', flags: 'im' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions the data or tools', uses: 'census|data|spreadsheet|notes|survey', flags: 'i' },
            { name: 'Two lines or more', uses: '\\n', flags: '' },
            { name: 'Between 20 and 80 words', words: [20, 80] },
          ],
          hints: [
            'Begin each bullet with a verb such as Compiled or Observed.',
            'Include something countable: four Census indicators, 30 minutes of notes, a two-page brief.',
          ],
          solution: '- Compiled four Census indicators for my town and compared each with state and national figures in a spreadsheet.\n- Observed a public library entrance for 30 minutes and wrote a two-page brief with the finding, evidence and limits.',
          review: 'Each bullet should start with a strong verb, say what was done with a number, name the tool or data, and be fully accurate.',
          after: 'Those two lines are honest, specific and ready for a résumé or an application.',
        },
      },
      {
        say: 'Employers often ask, "Tell me about a project you did." Use a short shape: the question, what you did, what you found, and what you learned.',
        board: {
          title: 'The one-minute interview answer',
          lines: [
            'Question: what I wanted to know',
            'Method: the data and the observation',
            'Finding: the one thing I learned',
            'Limit and lesson: what I would do next time',
            'Practice it out loud twice',
          ],
        },
      },
      {
        check: {
          ask: 'In an interview, which answer about your limits is strongest?',
          replies: [
            'I had no limits; my numbers were exact',
            'I would rather not talk about the problems',
            'My data were estimates and I watched half an hour: a first look, to repeat later',
            'The data was bad',
          ],
          right: 2,
          why: 'It shows you know the limits of your evidence and what you would do about them. That honesty is what a hiring manager is looking for.',
        },
      },
      {
        say: 'Last, what next. The sociology classes ahead build on this project. Social problems goes deeper, and research methods trains you for careful studies.',
        board: {
          title: 'Where to go from here',
          lines: [
            'SOC 201 Social Problems: poverty, work, housing',
            'SOC 202 Race, Ethnicity and Gender',
            'SOC 203 Social Research Methods: surveys, interviews',
            'SOC 301 Sociological Theory; SOC 302 Social Movements',
            'Or use these skills in a job or a volunteer role',
          ],
        },
      },
      { say: 'Keep a copy of the brief and the table somewhere safe, with the date. In a year you can repeat it and see what changed.' },
      { say: 'You have now looked at a society the way a researcher does, with public numbers and your own eyes, and you can show the proof.' },
      {
        explain: {
          ask: 'In your own words: describe your project in the one-minute interview shape: question, method, finding, limit.',
          look: ['question', 'Census', 'observ', 'limit'],
          model: 'I wanted to know who lives in my town and how it compares with the state. I pulled four Census numbers into a table and observed a public place for thirty minutes. I found my town matched the state on income but had more renters. My limits were survey estimates and one short observation.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Today in one line: lead with the finding, name the limits, show it to someone, and say what you did in plain words.' },
    ],
    recap: [
      'A finished brief leads with the finding, shows the evidence against yardsticks, names the limits and ends with one open question.',
      'Show the finished work to a real reader, such as a teacher, a neighbor or a local group.',
      'A résumé line starts with an action verb, says what you did with a number, and is fully accurate.',
      'Tell the project in a minute: the question, the method, the finding, the limit and what you would do next.',
    ],
    words: [
      { term: 'brief', means: 'a short written report meant to be read quickly and acted on' },
      { term: 'finding', means: 'what the evidence shows, stated plainly' },
      { term: 'limits', means: 'the things the evidence cannot tell you' },
      { term: 'action verb', means: 'a strong verb that opens a résumé line, such as compiled or analyzed' },
      { term: 'portfolio', means: 'a small collection of your work you can show to others' },
    ],
    homework: {
      deed: 'Finish the two-page profile, show it to one person, add a résumé line',
      how: '1. Write the final two-page brief from the layout: question, finding, evidence, limits, next step and sources.\n2. Give or send it to one real reader, such as a teacher, family member or a local group, and ask for one comment.\n3. Write two résumé bullets about the project, each starting with an action verb and holding a number.\n4. Practice your one-minute spoken answer twice out loud, and save the brief, the bullets and the comment in your portfolio folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Town A has 20,000 people and 60 reported thefts. Town B has 8,000 people and 40 reported thefts. Which statement is right?',
    replies: [
      'Town A has the higher rate, because it has more thefts',
      'Town B has the higher rate: 5 per 1,000 against 3 per 1,000',
      'The two towns have equal rates',
      'The rates cannot be compared at all',
    ],
    right: 1,
    why: 'A: 60 ÷ 20 = 3 per 1,000. B: 40 ÷ 8 = 5 per 1,000. Rates remove the effect of town size, so B is higher even though A has more cases.',
  },
  {
    ask: 'Rents have risen faster than wages across a whole city, and thousands of renters have fallen behind. How would a sociologist describe this?',
    replies: [
      'A public issue: a pattern of social conditions behind many personal troubles',
      'Thousands of private budgeting mistakes that happened to coincide',
      'A folkway',
      'A latent function of the family',
    ],
    right: 0,
    why: 'When many lives are hit together, the cause lies in the setting, here the city’s housing market. That is the difference between a personal trouble and a public issue.',
  },
  {
    ask: 'Which is the best example of structural, rather than personal, discrimination?',
    replies: [
      'A manager who will not hire women because he dislikes them',
      'A rude comment at a party',
      'A mortgage map that marks a neighborhood too risky, so every applicant there is refused',
      'A shopkeeper who treats one customer unkindly',
    ],
    right: 2,
    why: 'Structural discrimination is built into rules and systems and works whatever any one person feels. The other three are individual acts or attitudes.',
  },
  {
    ask: 'A teenager begins to see himself as "the funny one" because friends laugh at his jokes and call him that. Which idea describes this?',
    replies: [
      'Ethnocentrism',
      'Cultural relativism',
      'A secondary group',
      'The looking-glass self',
    ],
    right: 3,
    why: 'He is forming his self-image from how he imagines others see him. That is Cooley’s looking-glass self.',
  },
  {
    ask: 'A mother, father and two sisters have lived together for decades and eat dinner together every night. Which kind of group is this?',
    replies: [
      'A primary group',
      'A secondary group',
      'An out-group by definition',
      'A formal organization',
    ],
    right: 0,
    why: 'It is small, close and lasting. Those are the marks of a primary group. A secondary group is larger, goal-based and often temporary.',
  },
  {
    ask: 'On one street the household incomes are $20,000, $25,000, $30,000, $35,000 and $190,000. What is the median?',
    replies: [
      '$60,000',
      '$30,000',
      '$190,000',
      '$25,000',
    ],
    right: 1,
    why: 'Sorted, the middle of five is $30,000. The mean is $300,000 ÷ 5 = $60,000, which one very high income pulls up.',
  },
  {
    ask: 'Which fact best supports the claim that race is a social construction?',
    replies: [
      'People differ in height and skin tone',
      'Race has no effect on how anyone is treated',
      'The lines between racial categories have been drawn differently in different times and places',
      'Everyone belongs to exactly one category throughout history',
    ],
    right: 2,
    why: 'If the categories change across eras and countries, they are made by societies, not fixed by nature. They still have real effects, because people act on them.',
  },
  {
    ask: 'A researcher sends matching rental applications that differ only in the applicant’s name. One name gets noticeably fewer replies. What can she conclude?',
    replies: [
      'Every landlord is prejudiced',
      'Nothing, since landlords were never asked about race',
      'The applicants’ qualifications differed',
      'On average, the name, not the qualifications, likely explains the gap',
    ],
    right: 3,
    why: 'Everything else was held equal, so the name is the likely cause on average. It does not show that every landlord acted this way, or why.',
  },
  {
    ask: 'A school’s stated job is teaching. Students also learn to wait their turn, follow a bell and ask permission. What is that learning called?',
    replies: [
      'The manifest function',
      'The hidden curriculum',
      'A formal sanction',
      'An out-group',
    ],
    right: 1,
    why: 'These lessons come from routines, not lesson plans. That is Jackson’s hidden curriculum, a kind of latent function.',
  },
  {
    ask: 'A crowd follows a speaker because of her personal magnetism, not because of any office or tradition. Which kind of authority is that?',
    replies: [
      'Legal-rational',
      'Traditional',
      'Charismatic',
      'Bureaucratic',
    ],
    right: 2,
    why: 'Weber called authority that rests on a leader’s personal qualities charismatic. Tradition rests on custom, and legal-rational on rules and offices.',
  },
  {
    ask: 'A club grew from 40 members to 50. What is the percent change?',
    replies: ['10%', '20%', '25%', '125%'],
    right: 2,
    why: 'The change is 10. Divide by the old number, 40: 10 ÷ 40 = 0.25, or 25 percent. Dividing by 50 gives 20, a common slip.',
  },
  {
    ask: 'Voter turnout in a town was 55% one year and 61% the next. Which statement is exact?',
    replies: [
      'Turnout rose 6 percentage points',
      'Turnout rose 6 percent',
      'Turnout rose 61 percent',
      'Turnout fell slightly',
    ],
    right: 0,
    why: 'From 55 to 61 is a plain gap of 6 percentage points. As a percent change it is about 11 percent, so saying "6 percent" mixes the two.',
  },
  {
    ask: 'Four households earn $4,000, $6,000, $10,000 and $100,000 a month. What is the median?',
    replies: ['$30,000', '$8,000', '$10,000', '$6,000'],
    right: 1,
    why: 'With four values, the median is the average of the middle two: (6,000 + 10,000) ÷ 2 = $8,000. The mean, $30,000, is pulled up by the one very high income.',
  },
  {
    ask: 'Children with bigger shoes read better. What is the most likely hidden third factor?',
    replies: [
      'Bigger shoes cause better reading',
      'Better reading makes feet grow',
      'It is pure chance',
      'Age, since older children have bigger feet and read better',
    ],
    right: 3,
    why: 'Age pushes on both shoe size and reading skill. When a third factor explains two things moving together, the link is not a cause.',
  },
  {
    ask: 'A random poll of 100 voters finds 53% for a plan and 47% against. With a rough margin of ±10 points, what is the fair reading?',
    replies: [
      'The plan is clearly winning',
      'The plan is clearly losing',
      'Too close to call: the gap is well inside the margin of error',
      'The poll is useless in every case',
    ],
    right: 2,
    why: 'A 6-point gap with a ±10-point margin could easily reverse. A larger sample would shrink the margin. The poll is useful, just not decisive.',
  },
  {
    ask: 'A job drew 100 applicants from group A, 30 hired, and 100 from group B, 20 hired. What is B’s rate divided by A’s rate?',
    replies: ['0.30', '0.67', '0.80', '1.50'],
    right: 1,
    why: 'B’s rate is 20% and A’s is 30%. 20 ÷ 30 is about 0.67, which is under 0.80. That flags the hiring for a closer look, but it does not prove discrimination.',
  },
  {
    ask: 'Which survey question is the best for a staff survey about a new shift schedule?',
    replies: [
      'How satisfied are you with the new shift schedule?',
      'Don’t you agree the new schedule is an improvement?',
      'How satisfied are you with the schedule and your manager?',
      'Is it okay?',
    ],
    right: 0,
    why: 'It is neutral, names its subject and asks one thing. The second leads, the third asks two things at once, and the last is vague.',
  },
  {
    ask: 'Which is a good field note, as opposed to a judgment?',
    replies: [
      'The staff were unfriendly',
      'The room was a mess',
      'The program needs help',
      'At 3:10 two of the nine children were looking at the clock and one had her head down',
    ],
    right: 3,
    why: 'It records what was seen, with a time and a count, and can be checked. The others are conclusions another observer might not share.',
  },
  {
    ask: 'A friend agrees to a short talk for your project. What should you do?',
    replies: [
      'Record them, and ask permission later',
      'Write down their full name and address for your records',
      'Explain the purpose and that it is voluntary, keep no names, and stop if they wish',
      'Promise to publish everything they say',
    ],
    right: 2,
    why: 'That is informed consent with confidentiality. Hidden recordings and personal details break the care owed to the people you study.',
  },
  {
    ask: 'Which is the strongest résumé line for a small community profile project?',
    replies: [
      'Good at research',
      'Compiled four Census indicators for my town and compared each with state and national figures in a spreadsheet',
      'Did a project about my town',
      'Studied society with great success',
    ],
    right: 1,
    why: 'It opens with an action verb, says what was done, names the data and tool, and includes a number. It is specific and honest, so an employer can picture the work.',
  },
];
