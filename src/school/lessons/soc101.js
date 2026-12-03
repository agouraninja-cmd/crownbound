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
];
