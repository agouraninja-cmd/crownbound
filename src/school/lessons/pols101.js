// POLS 101 — Intro to Government & Politics. Professor Renata Ostrowski, the
// Crime Scene Room (the Agora, Highstrand Commons). Power and legitimacy,
// constitutions and rights, elections and parties, and how a bill becomes a
// law — as an American first course teaches them. Its stations: 0 the
// demonstration table (vote tokens), 1 the staged scene (who has authority;
// the numbered markers as a bill's road), 2 the evidence bench (chain of
// custody, the warrant: rule of law at work). Dale and Imani are there.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pols101-1',
    title: 'Power, states and governments',
    minutes: 12,
    goals: [
      'Define a state and explain why people obey it',
      'Name the three sources of legitimate authority',
      'Tell a democracy from a monarchy, an oligarchy and an authoritarian state',
    ],
    steps: [
      {
        say: "Welcome to the Crime Scene Room. I'm Professor Ostrowski, a detective for twenty years. Police and courts are government at work, so I teach it.",
        board: {
          title: 'POLS 101 · Lesson 1: Power, states, governments',
          lines: [
            'Who gets to make people obey, and why do they?',
            'The state and its government',
            'Legitimacy: three sources',
            'Who rules: one, few or many',
          ],
        },
      },
      { say: "Politics sounds big and distant. Start with a small thing. A chair is tipped over in a room, and somebody has to find out why." },
      { say: 'Who may seal the room, question people and, if the evidence says so, take someone away? Not you. Not me now. A specific office holds that right.' },
      {
        say: 'A German scholar, Max Weber, put it in a famous sentence in 1919. Memorize the idea, because the whole course hangs on it.',
        board: {
          title: 'What a state is (Max Weber)',
          lines: [
            'A state is the organization that claims the monopoly of',
            'the legitimate use of physical force',
            'within a given territory.',
            'Note the word legitimate. Force alone is not enough.',
          ],
        },
      },
      { say: 'A monopoly of force does not mean nobody else is ever violent. It means only the state is recognized as allowed to enforce the rules by force.' },
      { say: "Why do millions obey? There are not enough officers to make everyone comply. Most people obey because they think the rule is rightful." },
      {
        say: 'That belief has a name: legitimacy. Weber found three sources of it.',
        board: {
          title: 'Three sources of legitimate authority',
          lines: [
            'Traditional: "it has always been this way" (a hereditary king)',
            'Charismatic: devotion to a leader\'s personal gifts',
            'Legal-rational: authority from rules and offices',
            '  (a president, a judge, a police officer)',
          ],
        },
      },
      {
        check: {
          ask: 'An officer tells a crowd to step back. They obey because she holds a police office created by law, not because of who she is. Which source is that?',
          replies: ['Traditional authority', 'Legal-rational authority', 'Charismatic authority', 'No legitimacy, only fear'],
          right: 1,
          why: 'Her power comes from an office and rules, and it would pass to whoever holds the job next. That is legal-rational authority, the main kind in modern democracies.',
        },
      },
      {
        say: 'Two words people mix up. The state is the lasting institutions, territory and people. The government is the officials running it right now.',
        board: {
          title: 'State vs. government',
          lines: [
            'State: lasting institutions, territory, people, sovereignty',
            'Government: the officials in charge at this moment',
            'Governments change after an election. The state stays.',
          ],
        },
      },
      { say: 'Sovereignty means the final say inside the territory. A state answers to no higher authority at home, and other states are supposed to respect that.' },
      {
        say: 'Next question: who runs the government? Political scientists sort systems by how many rule, and by whether the rest can hold them to account.',
        board: {
          title: 'Who rules?',
          lines: [
            'Monarchy: one person, usually by birth',
            'Oligarchy: a small group (families, a party, the wealthy)',
            'Democracy: the people, directly or through representatives',
            'Authoritarian: rulers answer to no fair election or court',
          ],
        },
      },
      { say: 'Most democracies are representative: we choose officials to decide for us. Ancient Athens voted directly, as New England town meetings still do.' },
      { say: 'Most monarchs now are figureheads: the United Kingdom has a king, but elected lawmakers govern. In a few, like Saudi Arabia, the monarch rules.' },
      {
        check: {
          ask: 'A country holds elections, but the main opposition leaders are in jail and the state runs all the TV news. What fits best?',
          replies: ['A full democracy, since it holds votes', 'A monarchy, since one party wins', 'An authoritarian system with elections for show', 'A direct democracy'],
          right: 2,
          why: 'Elections alone do not make a democracy. Voters need real choices, a free press and the right to organize. Take those away and the vote is a ritual.',
        },
      },
      {
        lab: {
          title: 'Whose word counts at the scene?',
          at: 1,
          intro: 'Come over to the staged scene. Dale has the tape up. We are going to ask why anyone steps back when he asks.',
          steps: [
            {
              do: 'Read the sign on the tape',
              see: 'The tape says POLICE LINE — DO NOT CROSS. A bystander with a coffee reads it, shrugs and steps back. No one is touching her.',
            },
            {
              do: 'Ask why she stepped back',
              ask: 'Nobody forced her. What is the likeliest reason she obeyed?',
              replies: ['She fears being tackled', 'She accepts the rule as rightful', 'She cannot read the sign'],
              right: 1,
              why: 'Almost all obedience works like this. People follow rules they see as rightful. Force sits in the background and is rarely used. That is legitimacy at work.',
            },
            {
              do: 'Watch a stranger put up his own tape',
              see: 'A man in a bright vest strings yellow ribbon across the door. People glance at it and walk right through. Nobody takes him seriously.',
            },
            {
              do: 'Compare the two lines of tape',
              ask: 'Both are yellow plastic. What makes Dale\'s tape different?',
              replies: ['It is a stronger material', 'Dale is stronger than the stranger', 'It carries the authority of an office the law created'],
              right: 2,
              why: 'The tape is just plastic. What it stands for is the authority the law gives Dale and the department behind him. Remove that and it is only ribbon.',
            },
          ],
          record: 'In your own words: why do most people obey a rule when nobody is making them?',
          after: 'Remember that tape. Power that people accept is cheap to run. Power that needs force at every step does not last.',
        },
      },
      {
        solve: {
          title: 'Which kind of legitimacy?',
          prompt: 'A king rules because his father was king, and his father before him. Which of Weber\'s three sources is this: traditional, charismatic or legal-rational? Type one word.',
          answer: 'traditional',
          accept: ['traditional authority', 'tradition', 'traditional legitimacy'],
          hints: [
            'Think of the phrase "it has always been done this way."',
            'Authority passed down by custom and birth is the traditional kind.',
          ],
          solution: 'The king rules through inherited custom, so his legitimacy is traditional. A leader loved for personal gifts is charismatic. A president or judge holding an office under written rules is legal-rational.',
          after: 'Good. Most real governments mix the three kinds.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a state and a government, and why does legitimacy matter to both?',
          look: ['state', 'government', 'legitimacy', 'obey', 'force'],
          model: 'The state is the lasting set of institutions and territory. The government is whoever runs it now. Both depend on legitimacy: if people think the rules are rightful they obey without force, which is far more stable.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A state claims the monopoly of the legitimate use of force in a territory.',
      'Most obedience comes from legitimacy, not force. Its sources: tradition, charisma, or law and office.',
      'The state is lasting. A government is who runs it now, and it changes.',
      'Systems differ in who rules and whether rulers answer to fair elections, a free press and courts.',
    ],
    words: [
      { term: 'state', means: 'the lasting institutions that claim the legitimate use of force in a territory' },
      { term: 'government', means: 'the officials running the state at a given time' },
      { term: 'legitimacy', means: 'the widespread belief that authority is rightful' },
      { term: 'sovereignty', means: 'the final authority within a territory' },
      { term: 'legal-rational authority', means: 'power that comes from rules and offices, not a person' },
      { term: 'oligarchy', means: 'rule by a small group' },
      { term: 'authoritarian', means: 'rule without real accountability to voters or courts' },
    ],
    homework: {
      deed: 'List 5 rules you obeyed today and why',
      how: 'Write down five rules you followed today (a speed limit, a school or work policy, a tax, a line you waited in). Beside each, note whether you obeyed from fear of penalty, habit, or because you think the rule is rightful. Which kind came up most?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pols101-2',
    title: 'Constitutions, rights and the rule of law',
    minutes: 13,
    goals: [
      'Explain what a constitution does and how the U.S. one divides power',
      'Describe four key rights in the Bill of Rights in plain words',
      'Say what the rule of law requires of officials',
    ],
    steps: [
      {
        say: 'Last time we asked who may use force. Now we ask who limits that power. The answer is a constitution, backed by the rule of law.',
        board: {
          title: 'POLS 101 · Lesson 2: Constitutions and rights',
          lines: [
            'A constitution: the rules about the rules',
            'Dividing and checking power',
            'The Bill of Rights, in plain words',
            'The rule of law: nobody above it',
          ],
        },
      },
      { say: "A constitution sets up the government's offices, says what each may do and what none may do, and says how the rules themselves can change." },
      {
        say: 'The U.S. Constitution was written in Philadelphia in 1787 and took effect in 1789. It is short, and every American should read it once.',
        board: {
          title: 'The U.S. Constitution',
          lines: [
            'Written 1787, in effect 1789',
            'Article I: Congress (makes laws)',
            'Article II: the President (carries them out)',
            'Article III: the courts (decide what they mean)',
            '27 amendments so far; the first ten are the Bill of Rights',
          ],
        },
      },
      { say: 'Not every country uses one document. The United Kingdom\'s constitution is uncodified: laws, court decisions and customs never gathered into one text.' },
      { say: "The framers feared concentrated power. So they split it in three, and each branch can stop the others: separation of powers, checks and balances." },
      { say: 'A second split runs between the nation and the states. That is federalism. The Tenth Amendment leaves other powers to the states or the people.' },
      {
        check: {
          ask: 'Congress passes a bill, and the President vetoes it. Which idea does this show?',
          replies: ['Judicial review', 'A check by one branch on another', 'Federalism', 'The Bill of Rights'],
          right: 1,
          why: 'A veto is the executive checking the legislature. Judicial review is courts voiding laws, federalism is the split between nation and states, and the Bill of Rights protects individuals.',
        },
      },
      {
        say: 'Now the rights. The first ten amendments, ratified in 1791, mostly limit what government may do to you.',
        board: {
          title: 'Four rights to know',
          lines: [
            '1st: speech, press, religion, assembly, petition',
            '4th: no unreasonable searches; warrants need probable cause',
            '5th: due process; no forced self-incrimination',
            '6th: speedy public trial, a jury, a lawyer',
          ],
        },
      },
      { say: 'These rights restrain government, not private parties. The First Amendment stops government punishing your speech. It does not bind your employer.' },
      { say: 'Rights have limits. Courts draw lines: true threats and fraud are not protected speech, for example. Big legal fights are about where the line falls.' },
      { say: 'The Fourteenth Amendment (1868) added equal protection and bound the states to due process. Courts later applied most of the Bill of Rights to them.' },
      {
        say: 'Rights on paper mean little unless officials obey them. That is the rule of law, and a detective lives by it.',
        board: {
          title: 'The rule of law',
          lines: [
            'Laws are public and clear before they are enforced',
            'The same laws apply to everyone, officials included',
            'Punishment comes through fair process, not whim',
            'Independent courts can say no to the powerful',
          ],
        },
      },
      { say: 'In Marbury v. Madison (1803), the Supreme Court claimed the power to strike down laws that break the Constitution. That is judicial review.' },
      {
        check: {
          ask: 'A mayor jails a newspaper critic for a month with no charge and no hearing. Which principle does this break most directly?',
          replies: ['Federalism', 'Separation of powers only', 'The rule of law and due process', 'Majority rule'],
          right: 2,
          why: 'Punishment without a charge or hearing is whim, not law. Due process and the rule of law say even a mayor must follow a fair, known procedure.',
        },
      },
      {
        lab: {
          title: 'Chain of custody and the warrant',
          at: 2,
          intro: "Come over to the evidence bench. Imani keeps the log. Let's see how a free country makes its police prove their case.",
          steps: [
            {
              do: 'Look at a sealed evidence bag',
              see: 'The bag is signed and dated across the seal. Imani logs each handoff: who took it, when, and where it went. That record is the chain of custody.',
            },
            {
              do: 'Find the gap in this log',
              ask: 'One bag shows pickup Monday 9 a.m., then lab receipt Wednesday 2 p.m., with no entry between. What can the defense argue?',
              replies: ['Nothing, since the bag is sealed', 'Someone could have tampered with it in the gap', 'The bag proves the defendant guilty'],
              right: 1,
              why: 'A missing entry lets the defense say the evidence might have been changed. The state has to prove the case under fair rules, and that includes how it handled the evidence.',
            },
            {
              do: 'Read the warrant on the bench',
              see: 'It names one address, 12 Elm Street, and the items sought: a stolen bicycle and its lock. A judge signed it after reading an officer\'s sworn statement of why.',
            },
            {
              do: 'Compare it to a vague warrant',
              ask: 'Another draft reads "search anyone and anywhere in town for anything suspicious." Which Amendment idea does it ignore?',
              replies: ['Warrants need probable cause and must name the place and things', 'The right to a speedy trial', 'Freedom of the press'],
              right: 0,
              why: 'The Fourth Amendment requires probable cause and a description of the place to be searched and the things to be seized. A blank-check warrant is exactly what it was written to stop.',
            },
          ],
          record: 'In your own words: how do a signed log and a specific warrant keep the police under the law?',
          after: 'That is the rule of law in paperwork. It is slower, and it is why a verdict can be trusted.',
        },
      },
      {
        solve: {
          title: 'Amending the Constitution',
          prompt: 'To ratify an amendment, three-fourths of the 50 states must approve it. How many states is that? Round up to a whole state.',
          answer: 38,
          unit: 'states',
          hints: [
            'Three-fourths of 50 is 50 × 0.75.',
            '50 × 0.75 = 37.5. You cannot have half a state, so go up.',
          ],
          solution: '50 × 3/4 = 37.5. A state is either in or out, and 37 is not enough, so 38 states must ratify. Proposing is also hard: two-thirds of both houses of Congress, or a convention called by two-thirds of the states.',
          after: 'That high bar is a big reason the Constitution has only 27 amendments.',
        },
      },
      {
        note: {
          prompt: 'In your own words: pick one right from the Bill of Rights and say who it protects you from.',
          example: 'The Fourth Amendment protects me from police searching my home without a warrant based on good reason.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A constitution sets up offices, limits their power and says how it can be changed.',
      'Power is split three ways between branches, and again between nation and states.',
      'The Bill of Rights mostly limits government: speech, searches, due process, a fair trial.',
      'The rule of law means public rules, applied to all, enforced through fair process and independent courts.',
    ],
    words: [
      { term: 'constitution', means: 'the basic rules that set up a government and limit its power' },
      { term: 'separation of powers', means: 'dividing government into branches with different jobs' },
      { term: 'checks and balances', means: 'ways each branch can limit the others' },
      { term: 'federalism', means: 'power divided between a national government and states' },
      { term: 'due process', means: 'fair, known procedures before the government takes life, liberty or property' },
      { term: 'rule of law', means: 'everyone, including officials, is bound by public, fairly applied law' },
      { term: 'judicial review', means: 'courts striking down laws or acts that break the constitution' },
    ],
    homework: {
      deed: 'Read the Bill of Rights and summarize four of them',
      how: 'Read the ten amendments at the National Archives (about ten minutes). Pick the First, Fourth, Fifth and Sixth, and write one plain sentence for each saying what it protects. Then name one situation in daily life where one of them applies.',
      link: 'https://www.archives.gov/founding-docs/bill-of-rights-transcript',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pols101-3',
    title: 'Elections, parties and interest groups',
    minutes: 13,
    goals: [
      'Compare plurality and proportional ways of turning votes into seats',
      'Explain why plurality voting tends to produce two parties',
      'Tell a political party from an interest group',
    ],
    steps: [
      {
        say: 'Constitutions say who holds power. Elections decide who does. Today: how votes become seats, and who organizes the voters.',
        board: {
          title: 'POLS 101 · Lesson 3: Elections and parties',
          lines: [
            'Why we hold elections',
            'Plurality vs. proportional rules',
            'Parties and what they do',
            'Interest groups and how they differ',
          ],
        },
      },
      { say: 'Elections do two jobs. They let people pick leaders, and they let people remove them. The second job is what keeps rulers careful.' },
      { say: 'But the same votes can give very different results depending on the rules. The counting method is not neutral. It shapes the whole system.' },
      {
        say: 'Most American elections use plurality in single-member districts. Each district sends one winner: whoever has the most votes, even without a majority.',
        board: {
          title: 'Plurality (first past the post)',
          lines: [
            'One seat per district',
            'Most votes wins, even if under 50%',
            'Example: A 40%, B 35%, C 25% → A wins with 40%',
            'Majority = over half. Plurality = the most.',
          ],
        },
      },
      { say: 'Political scientist Maurice Duverger saw a pattern: plurality in single-member districts tends toward two big parties. It is called Duverger\'s law.' },
      { say: 'The logic is simple. A vote for a small party often helps the candidate you like least win. So many voters choose between the two with a real chance.' },
      {
        say: 'The other family is proportional representation. Voters pick a party, and the legislature\'s seats are split to match the vote shares.',
        board: {
          title: 'Proportional representation (PR)',
          lines: [
            'Seats follow vote share',
            '30% of the votes → about 30% of the seats',
            'Small parties can win seats',
            'Common in Europe; coalitions are common too',
          ],
        },
      },
      {
        check: {
          ask: 'In a plurality race, A gets 42%, B gets 33% and C gets 25%. Who wins, and with what?',
          replies: ['Nobody; no one has a majority', 'A, with a plurality', 'B and C combine to win', 'A, with a majority'],
          right: 1,
          why: 'A has the most votes, so A wins. 42% is a plurality, not a majority, since a majority is over 50%. Some places add a runoff when nobody tops half.',
        },
      },
      { say: 'The presidency adds a twist. A state\'s electors equal its House seats plus two senators. With three for D.C. there are 538, and a candidate needs 270.' },
      { say: 'In nearly every state, the candidate who wins the state\'s vote takes all of its electors. So the presidential race is won state by state.' },
      { say: 'Before November, parties pick their nominees in primaries or caucuses. Then the general election pits the nominees against each other.' },
      {
        say: 'Parties are the machinery of politics. They do four jobs that voters rarely notice.',
        board: {
          title: 'What parties do',
          lines: [
            'Recruit and nominate candidates',
            'Give voters a shortcut (a label and a platform)',
            'Organize lawmakers once they are elected',
            'Run campaigns and turn out voters',
          ],
        },
      },
      {
        say: 'Interest groups differ. A party tries to win office. An interest group tries to influence policy and does not put its own candidates on the ballot.',
        board: {
          title: 'Parties vs. interest groups',
          lines: [
            'Party: wins office, runs a whole slate of candidates',
            'Interest group: pushes one cause or industry',
            'Tools: lobbying, endorsements, donations, member drives',
            'Examples: a teachers\' union, a gun group, a trade group',
          ],
        },
      },
      {
        check: {
          ask: 'A national group of dentists lobbies Congress on a rule but never runs candidates. What is it?',
          replies: ['A political party', 'A government agency', 'An interest group', 'A political machine'],
          right: 2,
          why: 'It seeks to shape policy without running for office. A party nominates candidates. An agency is part of government. Lobbying is the classic interest group tool.',
        },
      },
      { say: 'Small groups with much at stake organize. A thousand makers who each lose thousands to a rule will lobby. Millions of buyers losing pennies rarely do.' },
      {
        lab: {
          title: 'Count the ballots',
          at: 0,
          intro: 'Come over to the demonstration table. There are a hundred colored tokens, one per voter, and three piles of candidates.',
          steps: [
            {
              do: 'Count the tokens by color',
              see: 'Red (candidate A) has 40 tokens. Blue (B) has 35. Green (C) has 25. Dale tells you the green voters all prefer B to A if C is out.',
            },
            {
              do: 'Run a plurality election',
              ask: 'Single seat, most votes wins. Who wins?',
              replies: ['Candidate A, with 40', 'Candidate B, with 35', 'Candidate C, with 25'],
              right: 0,
              why: 'A has the most tokens, 40, so A wins with only 40% of the vote. Sixty percent of voters preferred someone else.',
            },
            {
              do: 'Hold a runoff between the top two',
              see: 'C is out. The 25 green tokens move to B. Now it is A with 40 and B with 35 + 25 = 60. B wins with a true majority.',
            },
            {
              do: 'Try three seats by proportional rule',
              ask: 'Three seats are split by vote share, 40, 35 and 25. About how many does candidate C get?',
              replies: ['0 seats', '1 seat', '3 seats'],
              right: 1,
              why: 'Seats follow shares: about 1.2, 1.05 and 0.75 seats, which rounds to 1, 1 and 1. Under plurality A alone would take everything. Rules change who is represented.',
            },
          ],
          record: 'In your own words: which result seems fairer, plurality or the runoff, and why?',
          after: 'Same hundred voters, three different outcomes. The rules decide as much as the voters do.',
        },
      },
      {
        solve: {
          title: 'Seats by vote share',
          prompt: 'A country uses proportional representation for 100 seats. Party A gets 45% of the votes, B gets 35% and C gets 20%. How many seats does B win?',
          answer: 35,
          unit: 'seats',
          hints: [
            'Under PR, a party\'s share of seats matches its share of votes.',
            '35% of 100 seats is 35 seats.',
          ],
          solution: 'Seat share equals vote share: A wins 45 seats, B wins 35 and C wins 20. In 100 single-member districts, if A narrowly led in each, A could win all 100.',
          after: 'Exactly. Now you can see why small parties like PR and large ones like plurality.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does plurality voting tend to produce two big parties?',
          look: ['plurality', 'two', 'party', 'wasted', 'vote'],
          model: 'In single-member plurality races only the top finisher wins, so a vote for a small party feels wasted and can help the candidate you like least. Voters shift to the two with real chances.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plurality: the most votes wins a single seat. It tends toward two parties (Duverger\'s law).',
      'Proportional representation splits seats by vote share and lets smaller parties in.',
      'The same votes can give different winners under different rules.',
      'Parties nominate and run candidates. Interest groups push policy and do not run candidates.',
    ],
    words: [
      { term: 'plurality', means: 'the most votes, even if under half' },
      { term: 'majority', means: 'more than half of the votes' },
      { term: 'proportional representation', means: 'seats are divided to match each party\'s share of votes' },
      { term: 'primary', means: 'an election to choose a party\'s nominee' },
      { term: 'Electoral College', means: 'the 538 electors who formally choose the president; 270 wins' },
      { term: 'political party', means: 'an organization that nominates candidates to win office' },
      { term: 'interest group', means: 'an organization that tries to shape policy on an issue' },
    ],
    homework: {
      deed: 'Check your voter registration and find your representative',
      how: 'Use vote.gov to find how to register or check your registration in your state, and the next election date. Then find your U.S. House member at house.gov. Write down their party, their district, and one interest group that you think tries to influence them.',
      link: 'https://vote.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pols101-4',
    title: 'How a bill really becomes a law',
    minutes: 13,
    goals: [
      'Trace a bill through committee, both chambers and the President',
      'Explain how the filibuster and cloture work in the Senate',
      'Work out the votes needed to pass, end debate and override a veto',
    ],
    steps: [
      {
        say: 'Now we put it all together. Congress writes the laws, and the road a bill travels is full of places to stop it. Most bills never finish.',
        board: {
          title: 'POLS 101 · Lesson 4: How a bill becomes law',
          lines: [
            'A member introduces it',
            'Committee: hearings and changes',
            'The House and the Senate, each its own way',
            'The President: sign, veto, override',
          ],
        },
      },
      { say: 'Think of an investigation: many steps, each with a chance to fall apart. A bill is the same. Every step is a place where it can die.' },
      { say: 'Only a member of Congress can introduce a bill. The President can ask for one and the White House can draft it, but a member has to put it forward.' },
      { say: 'The bill gets a number: H.R. for the House, S. for the Senate. Thousands are introduced each Congress, and only a small share becomes law.' },
      {
        say: 'First stop is a committee. Committees hold hearings, hear from experts and the public, and rewrite the bill in a session called a markup.',
        board: {
          title: 'The road, part one',
          lines: [
            '1. Introduced by a member (H.R. 1234 or S. 567)',
            '2. Sent to a committee',
            '3. Hearings, then markup (amendments)',
            '4. Committee votes to send it on, or lets it die',
          ],
        },
      },
      { say: 'Committee chairs hold great power. If a chair never schedules the bill, it simply sits. Most bills die here, and nobody ever votes against them.' },
      { say: 'In the House, the Rules Committee sets the terms of debate. Then members vote, and a simple majority of those voting passes it.' },
      {
        say: 'The Senate is different on purpose. Debate can run on without a time limit, and one tactic to block a bill by talking is called a filibuster.',
        board: {
          title: 'Filibuster and cloture',
          lines: [
            'Senate debate has no automatic time limit',
            'Cloture ends debate: 3/5 of all senators = 60 of 100',
            'Then a simple majority (51 with all voting) passes it',
            'So a determined minority of 41 can often stop a bill',
            'Exceptions: nominations, budget reconciliation (majority)',
          ],
        },
      },
      {
        check: {
          ask: 'A bill has 56 senators in favor and 44 against. A filibuster begins. Can the 56 end it by cloture?',
          replies: ['Yes, 56 is a majority', 'No, cloture takes 60 votes', 'Yes, with the Vice President', 'No, it takes 67 votes'],
          right: 1,
          why: 'Cloture needs three-fifths of the Senate, or 60 votes. A majority of 56 is not enough. The 67 figure is for overriding a veto.',
        },
      },
      { say: 'Both chambers must pass the same text. If they differ, a conference committee or back-and-forth votes settle one version.' },
      {
        check: {
          ask: 'The House and Senate pass bills on the same topic, with different wording. What must happen before the President can sign one?',
          replies: ['Nothing; either bill can be signed', 'The Supreme Court picks the better one', 'Both chambers pass identical text', 'The President writes a blend'],
          right: 2,
          why: 'A bill goes to the President only after both chambers pass exactly the same text, by a conference committee or by one chamber accepting the other\'s version.',
        },
      },
      { say: 'The President then has ten days, not counting Sundays. Sign it, and it is law. Do nothing while Congress is in session and it becomes law anyway.' },
      {
        say: 'Veto it, and it goes back. If Congress adjourns and the President does nothing, that is a pocket veto. An override takes two-thirds of each house.',
        board: {
          title: 'The road, part two',
          lines: [
            '5. House passes (simple majority of those voting)',
            '6. Senate passes (cloture 60, then a majority)',
            '7. Same text in both; the President signs or vetoes',
            '8. Override: 2/3 of the House and 2/3 of the Senate',
          ],
        },
      },
      {
        lab: {
          title: 'Follow the markers',
          at: 1,
          intro: 'Come back to the staged scene. Dale numbered six markers on the floor. Each one is a stop on a bill\'s road, and a place it can die.',
          steps: [
            {
              do: 'Step to marker 1, the introduction',
              see: 'A card reads "H.R. 800 — a bill to fund school crossing guards." One member\'s name is on it. Thousands of cards like it are stacked nearby.',
            },
            {
              do: 'Move to marker 2, the committee',
              ask: 'The committee chair never schedules a hearing. What happens to the bill?',
              replies: ['It passes by default', 'It sits and dies, with no vote taken', 'The President decides'],
              right: 1,
              why: 'A bill that never leaves committee simply expires at the end of that Congress. This is the quiet way that most bills end.',
            },
            {
              do: 'Move to marker 3, the Senate floor',
              see: 'A senator holds the floor, talking. Dale counts 57 supporters on a clipboard. Cloture needs 60.',
            },
            {
              do: 'Count the cloture vote',
              ask: 'The vote is 57 for cloture and 43 against. What happens?',
              replies: ['Debate ends and the bill passes', 'Cloture fails and the bill stays stuck', 'The bill goes to the President'],
              right: 1,
              why: 'Cloture needs 60. With 57, debate does not end. The bill stays stalled unless supporters win three more votes or the sponsors compromise.',
            },
          ],
          record: 'In your own words: which stop on the road seems most likely to kill a good bill, and why?',
          after: 'Each marker is a veto point. That is partly the design: laws should be hard to pass, and a change needs broad support.',
        },
      },
      {
        solve: {
          title: 'Overriding a veto in the House',
          prompt: 'The President vetoes a bill. The House has 435 members, and all vote. How many votes does it take there to override, at two-thirds?',
          answer: 290,
          unit: 'votes',
          hints: [
            'Two-thirds of 435 is 435 × 2 ÷ 3.',
            '435 ÷ 3 = 145, and 145 × 2 = 290.',
          ],
          solution: '435 ÷ 3 = 145, and 145 × 2 = 290 votes. The Senate needs two-thirds of its 100 members, rounded up: 67. Both chambers must override for the bill to become law.',
          after: 'Overrides are rare, because few bills can win that many votes from both parties.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe one place where a bill can die, and who has the power there.',
          example: 'A committee chair can leave a bill unscheduled, and then it never gets a vote.',
        },
      },
      { say: 'A law is not the end. Agencies write detailed rules to carry it out, and courts can review both. But this road is where most politics happens.' },
      { pause: PAUSE },
    ],
    recap: [
      'A member introduces a bill. A committee holds hearings and a markup, and most bills die there.',
      'The House passes by majority. In the Senate, cloture (60 votes) ends debate, and then a majority passes it.',
      'Both chambers must pass the same text. The President signs or vetoes.',
      'A veto is overridden by two-thirds of each chamber: 290 if all 435 House members vote, 67 if all 100 senators do.',
    ],
    words: [
      { term: 'bill', means: 'a proposed law, introduced by a member of Congress' },
      { term: 'committee', means: 'a small group of lawmakers that studies and rewrites bills' },
      { term: 'markup', means: 'the committee session where a bill is amended' },
      { term: 'filibuster', means: 'using long debate to delay or block a vote in the Senate' },
      { term: 'cloture', means: 'a vote to end Senate debate; it takes 60 votes' },
      { term: 'veto', means: 'the President\'s rejection of a bill' },
      { term: 'override', means: 'passing a bill over a veto by two-thirds of each chamber' },
    ],
    homework: {
      deed: 'Follow one real bill on Congress.gov',
      how: 'Go to Congress.gov and search for a bill on a topic you care about. Open it and find its sponsor, its committee, and its latest action. Write three sentences saying how far it has come on the road and where it might stall.',
      link: 'https://www.congress.gov',
    },
  },
];

export const EXAM = [
  {
    ask: 'A neighbor obeys the speed limit even on an empty road at night. Which idea explains this best?',
    replies: ['The state sees him through cameras', 'He accepts the rule as rightful, which is legitimacy', 'Traditional authority of a king', 'The monopoly of private force'],
    right: 1,
    why: 'Most obedience comes from accepting rules as rightful. Force and fines sit in the background, but people mostly follow rules because they think they should.',
  },
  {
    ask: 'A leader wins loyalty through speeches and personal magnetism rather than office or heritage. Which source of authority is this?',
    replies: ['Legal-rational', 'Traditional', 'Constitutional', 'Charismatic'],
    right: 3,
    why: 'Authority resting on a leader\'s personal gifts is charismatic. Traditional rests on custom or birth, and legal-rational rests on rules and offices.',
  },
  {
    ask: 'An election is held and a new party takes office. What changed, and what stayed the same?',
    replies: ['The government changed; the state stayed', 'The state changed; the government stayed', 'Both changed completely', 'Neither changed'],
    right: 0,
    why: 'The government is the team in charge now, and it changes with elections. The state, meaning the lasting institutions and territory, continues.',
  },
  {
    ask: 'Congress passes a law, and the Supreme Court rules that it violates the Constitution. Which principle is at work?',
    replies: ['Cloture', 'Federalism', 'Judicial review', 'A pocket veto'],
    right: 2,
    why: 'Judicial review is the courts\' power to void laws that conflict with the Constitution, asserted in Marbury v. Madison in 1803.',
  },
  {
    ask: 'A company fires a worker for a post criticizing its CEO. Why is this usually not a First Amendment violation?',
    replies: ['Speech is never protected', 'Employers are exempt by law', 'The post was not speech', 'The First Amendment limits government, not private employers'],
    right: 3,
    why: 'The Bill of Rights mostly restrains government. A private employer can have other legal limits on it, but the First Amendment itself is aimed at government action.',
  },
  {
    ask: 'Officers want to search a home. Under the Fourth Amendment, what must they usually show a judge first?',
    replies: ['That the owner has a record', 'Probable cause, naming the place and things sought', 'That a neighbor complained', 'That the home is large'],
    right: 1,
    why: 'Warrants require probable cause, supported by sworn statements, and a description of the place to be searched and the things to be seized. There are some exceptions.',
  },
  {
    ask: 'Five districts each elect one winner by plurality. Party X wins every district 51–49. What is the likely result?',
    replies: ['X gets 51% of seats', 'The parties split the seats', 'X gets all five seats with about half the votes', 'A runoff is always needed'],
    right: 2,
    why: 'Winner-take-all districts give each seat to whoever leads, however narrowly. X could take 100% of the seats with only a bit over half of the votes.',
  },
  {
    ask: 'Why does a voter in a plurality system often avoid a small party, even one they like best?',
    replies: ['A vote for it can be wasted and help their least favorite win', 'Small parties are illegal', 'Small parties never have a platform', 'Voting is secret'],
    right: 0,
    why: 'Because only the top finisher wins, a vote for a long shot may split their side. That pressure pushes voters toward two parties, as Duverger\'s law says.',
  },
  {
    ask: 'Fifty-nine senators back a bill and 41 oppose it. Why can the 41 still keep it from passing?',
    replies: ['The Vice President must side with the minority', 'The House can overrule the Senate', 'Bills need two-thirds of the Senate to pass', 'Cloture takes 60 votes, so they can keep debate going'],
    right: 3,
    why: 'Ending a filibuster takes three-fifths of the Senate, or 60 votes. Supporters have only 59, so debate can go on. Passing a bill takes just a majority; ending debate takes more.',
  },
  {
    ask: 'A bill is vetoed. All 100 senators vote on an override. How many yes votes are needed in the Senate?',
    replies: ['51', '60', '67', '75'],
    right: 2,
    why: 'Override takes two-thirds of each chamber. Two-thirds of 100 rounds up to 67. Sixty is the cloture number, and 51 is a bare majority.',
  },
];
