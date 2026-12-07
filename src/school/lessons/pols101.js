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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pols101-5',
    title: 'Sorting systems: put the tests to work',
    minutes: 11,
    goals: [
      'Apply four tests to a country and judge how democratic it is',
      'Spot the three usual mistakes in sorting governments',
      'Write a verdict that names its evidence',
    ],
    steps: [
      {
        say: "Last unit you learned the labels. Today you use them on messy cases, the way an analyst has to, with only the facts in front of her.",
        board: {
          title: 'Practice · Lesson 5: Sorting systems',
          lines: [
            'Real countries rarely fit one label.',
            'So ask tests, not names.',
            'Four tests, one case, one verdict',
            'Then catch the common mistakes',
          ],
        },
      },
      { say: "In my old job I never wrote 'he looks guilty.' I wrote what I saw and where. Sorting governments works the same way: evidence first, label last." },
      {
        say: 'Here are four tests analysts ask. Each one is a question you can answer from a news report or a country profile.',
        board: {
          title: 'Four tests',
          lines: [
            '1. Open contest: can the people in power actually lose?',
            '2. Free voice: can press and critics speak without fear?',
            '3. Independent courts: do judges ever rule against rulers?',
            '4. Limits: do rulers obey term limits and the law?',
          ],
        },
      },
      { say: "Test one is the sharpest. A real contest means the side in power can lose and will hand over office if it does. Hold that thought." },
      { say: 'Test two: reporters can print bad news about the government and opposition leaders can hold rallies, without being jailed or threatened.' },
      { say: 'Test three: a judge can order the government to do something, and the government does it. A court that always sides with the ruler is a prop.' },
      { say: "Test four: the rulers follow their own rules. They leave when their term ends and they do not rewrite the rules just to stay." },
      {
        say: "Let's work one case, step by step. I'll call the country Veldoria. It's made up, but every detail is the sort you would find in a real report.",
        board: {
          title: 'Case: Veldoria',
          lines: [
            'Elections every 4 years; the same party has won 6 times.',
            'Two TV channels are state-owned; one independent paper.',
            'Last year an editor was jailed for "insulting" the president.',
            'Courts have struck down two laws, and the government obeyed.',
            'The president\'s term limit was removed in 2020.',
          ],
        },
      },
      { say: "Go test by test. Contest: six wins is not proof of cheating, but we need more. Voice: jailing an editor fails test two. Courts: that passes." },
      { say: 'Limits: removing a term limit so one person can stay weakens test four. So: a mixed case. Elections exist, but the checks are eroding.' },
      {
        check: {
          ask: 'In Veldoria, which single fact most clearly fails the free-voice test?',
          replies: ['The same party has won six times', 'A newspaper editor was jailed for insulting the president', 'Courts struck down two laws', 'Elections are held every four years'],
          right: 1,
          why: 'Jailing an editor for what he printed chills every reporter. Winning often can be earned, striking down laws shows court independence, and regular elections are just a start.',
        },
      },
      {
        say: 'Now the mistakes. Mistake one: judging by elections alone. A country can hold a vote every year and still fail three of the four tests.',
        board: {
          title: 'Three mistakes to avoid',
          lines: [
            '1. Elections alone prove democracy',
            '2. A popular leader means a democratic system',
            '3. One bad act makes a country authoritarian',
            'Look for patterns across all four tests.',
          ],
        },
      },
      { say: "Mistake two: popularity. A leader can be loved and still rule without checks. Mistake three goes the other way: one bad decision is not a pattern." },
      { say: "To check your work, write a line of evidence per test, then a hedged verdict ('mostly', 'partly'), and one fact that would change your mind." },
      {
        solve: {
          title: 'Which test fails?',
          prompt: 'In Norvale, voters choose freely and the press is free, but the president ignores court orders he dislikes. Which test fails? Type: contest, voice, courts or limits.',
          answer: 'courts',
          accept: ['independent courts', 'court', 'test 3', '3'],
          hints: [
            'Which test asks whether the government obeys a judge?',
            'It is the one about independent courts.',
          ],
          solution: 'A president who ignores court orders fails the independent-courts test, test three. Contest and voice pass in this case, and nothing is said about limits.',
          after: 'Good. One failing test is a warning sign, not the whole verdict.',
        },
      },
      {
        solve: {
          title: 'How many tests pass?',
          prompt: 'Country X: the opposition won the last election and took office (contest passes). The press is free (voice passes). Judges rule against the government and it complies (courts pass). The president stayed two terms past the limit by rewriting it. How many of the four tests pass? Type a number.',
          answer: 3,
          hints: [
            'Count the tests that pass: contest, voice, courts.',
            'The fourth, limits, fails because the term limit was rewritten.',
          ],
          solution: 'Contest, voice and courts pass: three. Limits fails. That is a strong democracy with one worrying habit, which is worth watching.',
          after: "Right. Notice you gave a count, not a label. That's honest analysis.",
        },
      },
      {
        check: {
          ask: 'A leader polls at 80 percent approval but has shut down the opposition party. How should you sort the system?',
          replies: ['Democratic, because he is popular', 'Authoritarian leaning, because the contest test fails', 'Monarchy, because one man rules', 'Cannot be judged without his age'],
          right: 1,
          why: 'Popularity is not a test. If the opposition cannot compete, the first test fails, and that matters more than approval ratings.',
        },
      },
      {
        note: {
          prompt: 'Pick a country in the news. Write one line of evidence for each of the four tests, and a hedged verdict.',
          example: 'Contest: last election was close. Voice: reporters work freely. Verdict: mostly democratic.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sort governments with four tests: open contest, free voice, independent courts and limits on rulers.',
      'Judge by the pattern across all four, not by elections alone or by popularity.',
      'Write evidence per test, then a hedged verdict, and say what would change your mind.',
    ],
    words: [
      { term: 'open contest', means: 'an election the side in power can really lose' },
      { term: 'free press', means: 'news outlets that can report on the government without fear' },
      { term: 'judicial independence', means: 'judges who can rule against the government and be obeyed' },
      { term: 'term limit', means: 'a rule capping how long one person may hold an office' },
      { term: 'erosion', means: 'a slow weakening of checks on rulers, often one step at a time' },
    ],
    homework: {
      deed: 'Sort one country with the four tests and cite sources',
      how: '1) Pick a country that is in the news. 2) Find a country profile from two sources, such as the CIA World Factbook and a major news outlet. 3) Write one line of evidence for each of the four tests, with the source named. 4) Write a hedged verdict in one sentence. 5) Save the page.',
      link: 'https://www.cia.gov/the-world-factbook/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pols101-6',
    title: 'Rights in real cases',
    minutes: 12,
    goals: [
      'Ask four questions that sort most rights cases',
      'Tell when the First Amendment applies and when it does not',
      'Judge whether a search was lawful using a warrant and its exceptions',
    ],
    steps: [
      {
        say: "In unit one you met the Bill of Rights. Now we use it. Cops and lawyers do not recite rights. They ask the same few questions of every case.",
        board: {
          title: 'Practice · Lesson 6: Rights in real cases',
          lines: [
            'Four questions for any rights case:',
            '1. Who acted? Is it the government?',
            '2. Which right is involved?',
            '3. Does that right have limits?',
            '4. Was the proper process followed?',
          ],
        },
      },
      { say: "Question one catches the biggest mistake. The Bill of Rights restrains the government: Congress, police, public schools, your city." },
      { say: "It does not restrain your boss. A private company is not the government." },
      { say: "So if a company fires an employee for a post, the First Amendment is not what protects him. A state or local law might, but not the Constitution." },
      {
        check: {
          ask: 'A private store fires a clerk for a political post. Does the First Amendment stop the store?',
          replies: ['Yes, the Constitution covers every employer', 'No, it limits the government, though some state laws may add protection', 'Yes, but only on weekends', 'No, because posts are never speech'],
          right: 1,
          why: 'The First Amendment restrains government action. A private employer is not the government, so other laws, if any, are what apply.',
        },
      },
      { say: "Question three: limits. No right is unlimited. Speech is protected, but not speech meant to cause immediate violence." },
      {
        say: "The Supreme Court drew that line in Brandenburg v. Ohio in 1969: incitement is speech aimed at immediate lawless action and likely to cause it.",
        board: {
          title: 'Limits on speech (examples)',
          lines: [
            'Incitement: speech meant to spark immediate lawbreaking',
            'True threats against a person',
            'Time, place and manner rules, if neutral about the message',
          ],
        },
      },
      { say: "Here is the practical part. A city may say 'no amplified sound after 10 p.m.' for every group." },
      { say: "It may not say 'this group can march, that one cannot' because of its message. The rule must be neutral about what is said." },
      {
        say: 'Question four, process. The Fourth Amendment bars unreasonable searches. Usually police need a warrant from a judge, based on probable cause.',
        board: {
          title: 'The warrant, in four parts',
          lines: [
            'A judge signs it, not the officer',
            'Probable cause: facts, not a hunch',
            'It names the place to search',
            'It names the things to look for',
          ],
        },
      },
      { say: "There are exceptions. An emergency, or a person's own consent, can make a search lawful without a warrant." },
      { say: "Consent has to be voluntary, and a person may say no politely. At the evidence bench you decide at each stage whether the rules were followed." },
      {
        lab: {
          title: 'Was this search lawful?',
          at: 2,
          intro: 'Come to the evidence bench. Imani has a bag logged from a house search. We will check each step against the four questions.',
          steps: [
            {
              do: 'Read the warrant on the tag',
              see: 'The warrant lists "the garage at 14 Alder Lane" and "stolen power tools." A judge signed it after reading an officer\'s sworn statement.',
            },
            {
              do: 'Check where the bag was found',
              ask: 'The bag was found in the garage. Was this inside the warrant\'s place and scope?',
              replies: ['Yes, the garage was named', 'No, only the house was named', 'Cannot tell'],
              right: 0,
              why: 'The warrant named the garage, so a search of it was inside its limits. Officers must stay within the place the warrant names.',
            },
            {
              do: 'Open the second bag from the bedroom',
              see: 'Inside is a laptop. The warrant listed only power tools and named only the garage. Imani writes "outside scope" on the log.',
            },
            {
              do: 'Decide what to do with the laptop',
              ask: 'How should the laptop be treated?',
              replies: ['Used freely, since officers were already inside', 'It may be thrown out, because the search went beyond the warrant', 'Kept secret from the court'],
              right: 1,
              why: 'A warrant limits the place and the items. Evidence taken outside those limits can be excluded at trial, so careful officers stick to the warrant.',
            },
          ],
          record: 'In your own words: why does a warrant name both a place and the things to find?',
          after: 'That is the rule of law at work: officers have power, but only the power the paper gives them.',
        },
      },
      {
        say: "A related rule you hear on TV: the Miranda warning. It is required when police both hold someone in custody and question him, not in every chat.",
        board: {
          title: 'Miranda: both conditions',
          lines: [
            'Custody: not free to leave',
            'Questioning: by police, to get statements',
            'Both together: warnings come first',
          ],
        },
      },
      {
        check: {
          ask: 'Dale casually asks a neighbor on the sidewalk, who is free to leave, what he saw. Are Miranda warnings required first?',
          replies: ['Yes, any question needs them', 'No, because he is not in custody', 'Yes, because Dale is a police employee', 'No, because neighbors have no rights'],
          right: 1,
          why: 'Warnings apply when someone is in custody and being questioned. A free-to-go neighbor is not in custody, so the warning is not required.',
        },
      },
      {
        check: {
          ask: 'A city council refuses a march permit to a group only because it dislikes the group\'s message. Which of the four questions points to a problem?',
          replies: ['Who acted: a private company', 'Process: no warrant was issued', 'Limits: neutral time, place and manner rules were not used', 'Which right: none was involved'],
          right: 2,
          why: 'The city is the government, and speech is involved. A city may use neutral rules about time and place, but not pick a group because of its message.',
        },
      },
      {
        note: {
          prompt: 'Take a real news story about speech or police. Answer the four questions in your own words.',
          example: 'Who: a city. Right: speech. Limit: neutral rules only. Process: a permit rule.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask four questions: who acted, which right, what limits, what process.',
      'The Bill of Rights limits the government, not private employers or companies.',
      'A warrant needs a judge, probable cause, a named place and named things.',
      'Miranda warnings need custody and questioning together.',
    ],
    words: [
      { term: 'probable cause', means: 'enough real facts to make a search or arrest reasonable' },
      { term: 'warrant', means: 'a judge\'s written order allowing a search or arrest' },
      { term: 'consent search', means: 'a search that is lawful because a person freely agreed to it' },
      { term: 'incitement', means: 'speech meant to cause immediate lawless action and likely to do so' },
      { term: 'Miranda warning', means: 'a notice of rights given before questioning someone in custody' },
      { term: 'exclusion', means: 'a court throwing out evidence that was gathered unlawfully' },
    ],
    homework: {
      deed: 'Apply the four questions to one real rights story',
      how: '1) Find a news story from the last month about speech, a search, or a police stop. 2) Write the four questions: who acted, which right, what limits, what process. 3) Answer each in one sentence. 4) Add what you are unsure of, and what fact would settle it. 5) Save the page. Describe the story; do not give legal advice to anyone.',
      link: 'https://www.law.cornell.edu/constitution/billofrights',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pols101-7',
    title: 'Counting votes under three rules',
    minutes: 13,
    goals: [
      'Count the same ballots under plurality and instant runoff',
      'Divide seats by the D\'Hondt method',
      'Explain why the rule can change who wins',
    ],
    steps: [
      {
        say: "Unit one said plurality and proportional systems differ. Now you count. The same ballots can give different winners, and you will see it in numbers.",
        board: {
          title: 'Practice · Lesson 7: Counting votes',
          lines: [
            'Plurality: most first-place votes wins',
            'Instant runoff: rank choices, drop the last, repeat',
            'D\'Hondt: share seats by dividing the votes',
          ],
        },
      },
      { say: "Start with plurality. Count first-place votes. Whoever has the most wins, even without a majority. Simple, fast, and sometimes misleading." },
      { say: "Instant runoff voting, also called ranked choice, lets voters rank the candidates in order of preference." },
      {
        say: "If nobody has a majority, the last-place candidate is dropped and those ballots move to their next choice.",
        board: {
          title: 'Instant runoff, step by step',
          lines: [
            '1. Count first choices',
            '2. A majority (over half)? Done.',
            '3. If not, drop the lowest candidate',
            '4. Move those ballots to next choices; recount',
          ],
        },
      },
      { say: "Maine and a number of cities use ranked choice. Most American elections are still plain plurality, so both rules are worth knowing." },
      {
        say: "Let's count one election. 100 voters. A has 45 first choices, B has 35 and C has 20. Under plurality, A wins with 45. Is that the end?",
        board: {
          title: 'The ballots: 100 voters',
          lines: [
            'First choices: A 45, B 35, C 20',
            'Plurality winner: A (45)',
            'C\'s 20 ballots: 16 rank B next, 4 rank A next',
            'Now run the instant runoff.',
          ],
        },
      },
      { say: "Nobody has over 50, so we drop C, the lowest. Move C's 20 ballots: 16 go to B and 4 go to A. Now A has 49 and B has 51." },
      { say: "B wins under instant runoff, A under plurality. Same voters, same ballots, a different winner. That is why people argue about rules." },
      {
        check: {
          ask: 'Under plurality in that election, how many votes did A need to win?',
          replies: ['Over 50', 'Just more than anyone else', 'Exactly 45', 'Two-thirds'],
          right: 1,
          why: 'Plurality needs only the most votes, even if that is under half. A took 45, which was the largest count, so A won plurality.',
        },
      },
      {
        check: {
          ask: 'In the 100-voter election, how many first-choice votes did C have, and was C dropped first?',
          replies: ['35, and no', '45, and yes', '20, and yes, as the lowest', '20, and no, since it has the most'],
          right: 2,
          why: 'C had 20 first choices, the fewest, so C was dropped first. Its ballots then moved to their next choices.',
        },
      },
      { say: "Now proportional. D'Hondt is a common way to turn party votes into seats." },
      { say: "For each party, divide its votes by 1, 2, 3 and so on. Then give the seats to the biggest results, wherever they come from." },
      {
        say: "Example: five seats, three parties. Party A got 48,000 votes, B got 30,000 and C got 12,000. Here are the division tables.",
        board: {
          title: 'D\'Hondt: 5 seats',
          lines: [
            'A: 48,000 / 24,000 / 16,000 / 12,000',
            'B: 30,000 / 15,000 / 10,000',
            'C: 12,000 / 6,000',
            'Take the 5 biggest numbers overall',
          ],
        },
      },
      { say: "The biggest five: 48,000 (A), 30,000 (B), 24,000 (A), 16,000 (A) and 15,000 (B). So A wins three seats, B wins two, and C wins none." },
      {
        lab: {
          title: 'Hand out the vote tokens',
          at: 0,
          intro: 'Come to the demonstration table. Tokens are stacked for three parties, ten in all. Let us run a quick count.',
          steps: [
            {
              do: 'Set out the tokens: A 5, B 3, C 2',
              see: 'Ten tokens: five red for A, three blue for B, two green for C. Each token stands for a block of voters.',
            },
            {
              do: 'Count a plurality race for one seat',
              ask: 'With one seat, who wins by plurality?',
              replies: ['A, with five tokens', 'B, with three tokens', 'C, with two tokens'],
              right: 0,
              why: 'A has the most tokens, so A takes the one seat. The three parties each had a voice, but only one is heard.',
            },
            {
              do: 'Now deal out four seats by D\'Hondt',
              see: 'A divisions: 5, 2.5, 1.67. B: 3, 1.5. C: 2, 1. The four biggest: 5, 3, 2.5, 2. A gets two seats, B gets one, and C gets one.',
            },
            {
              do: 'Compare the two outcomes',
              ask: 'What did the small party C gain under proportional counting?',
              replies: ['Nothing, it still lost', 'A seat, since votes were shared out', 'It took over the largest party'],
              right: 1,
              why: 'Under proportional rules a smaller party can win seats in line with its votes. Under one-seat plurality it would have won nothing.',
            },
          ],
          record: 'In your own words: who is helped by plurality, and who is helped by proportional counting?',
          after: 'Same tokens, different winners. The rule is a choice, and every choice favors someone.',
        },
      },
      {
        solve: {
          title: 'Instant runoff winner',
          prompt: '100 ballots. First choices: A 38, B 34, C 28. C\'s voters rank next: 20 for B and 8 for A. Nobody has over 50, so C is dropped. After moving C\'s ballots, how many votes does the winner have?',
          answer: 54,
          unit: 'votes',
          hints: [
            'Add C\'s transferred ballots to the others: A 38 + 8, B 34 + 20.',
            'B has 34 + 20 = 54, A has 38 + 8 = 46.',
          ],
          solution: 'A gets 38 + 8 = 46. B gets 34 + 20 = 54. B is over half, so B wins with 54 votes.',
          after: 'Good. Plurality would have chosen A with 38, so the rule matters.',
        },
      },
      {
        solve: {
          title: 'D\'Hondt seats',
          prompt: 'Four seats. Party X got 60,000 votes, Y got 36,000 and Z got 15,000. Use D\'Hondt. How many seats does X win?',
          answer: 3,
          unit: 'seats',
          hints: [
            'Divide each party by 1, 2, 3: X 60,000 / 30,000 / 20,000. Y 36,000 / 18,000. Z 15,000.',
            'The four biggest numbers are 60,000 (X), 36,000 (Y), 30,000 (X) and 20,000 (X).',
          ],
          solution: 'Biggest four: 60,000 (X), 36,000 (Y), 30,000 (X), 20,000 (X). So X wins 3 seats, Y wins 1 and Z wins none.',
          after: 'Right. The biggest party gets slightly more than its share, a known feature of D\'Hondt.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can the same ballots give different winners under plurality and instant runoff?',
          look: ['first', 'majority', 'transfer', 'lowest', 'second'],
          model: 'Plurality counts only first choices. Instant runoff drops the last-place candidate and moves those ballots to their next choices, so a candidate with a lower first count can reach a majority and win.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plurality: the most first-place votes wins, even under half.',
      'Instant runoff: drop the lowest and move ballots until someone has a majority.',
      'D\'Hondt divides votes by 1, 2, 3 and gives seats to the biggest results.',
      'The rule can change the winner, so always ask which rule was used.',
    ],
    words: [
      { term: 'plurality', means: 'winning with the most votes, even if under half' },
      { term: 'majority', means: 'more than half of the votes' },
      { term: 'instant runoff', means: 'a ranked ballot where the lowest candidate is dropped in rounds' },
      { term: 'transfer', means: 'moving a dropped candidate\'s ballots to the next choice' },
      { term: 'D\'Hondt method', means: 'a way to divide seats by dividing party votes by 1, 2, 3 and so on' },
    ],
    homework: {
      deed: 'Count a mock election under two rules on paper',
      how: '1) Ask five friends or family members to rank three snacks, movies or cafés on a slip of paper. 2) Count plurality: first choices only. 3) Run instant runoff: drop the lowest and move the ballots. 4) Write whether the winner changed. 5) Photograph the page. It is a practice count, so no one needs to give a name.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pols101-8',
    title: 'Reading a bill and counting the votes',
    minutes: 12,
    goals: [
      'Read a bill summary and name who it affects',
      'Count the votes needed in each chamber',
      'Find where a bill is most likely to stall',
    ],
    steps: [
      {
        say: "In unit one you followed a bill down the road. Now you read one the way a congressional staffer would, and count the votes before anyone calls a vote.",
        board: {
          title: 'Practice · Lesson 8: Reading a bill',
          lines: [
            'Find the bill\'s summary first',
            'Name who it helps, who pays, who must act',
            'Count the votes in each chamber',
            'Find the weakest link',
          ],
        },
      },
      { say: "Nobody reads a whole bill on day one. Real bills run to hundreds of pages. Congress.gov gives each bill a short summary, and you start there." },
      {
        say: "Here is a made-up summary. It's the same kind of text you will see online. Read it with three questions in mind.",
        board: {
          title: 'Summary: Safe Routes Act',
          lines: [
            'Gives $50 million a year in grants to cities',
            'Pays for crossings, sidewalks and signs near schools',
            'Cities must apply and put up a 20 percent match',
            'The Department of Transportation runs the program',
          ],
        },
      },
      { say: "Who benefits? Cities and families near schools. Who pays? Taxpayers, plus each city's 20 percent match. Who must act? The Transportation Department." },
      { say: "A good summary lists those three. If you cannot find who pays, the bill is vague, and vague bills are hard to defend in committee." },
      {
        check: {
          ask: 'In the Safe Routes Act, who must put up a 20 percent match?',
          replies: ['Federal taxpayers', 'Cities that apply for grants', 'The Transportation Department', 'School children'],
          right: 1,
          why: 'The summary says cities apply and put up the match. Taxpayers fund the grants, and the department only runs the program.',
        },
      },
      { say: "Then the money. Every bill that spends has a cost estimate. The Congressional Budget Office, a nonpartisan staff agency, scores most bills." },
      {
        say: "Now count. The House has 435 members and the Senate has 100. Each chamber has to pass the same text. The thresholds are different, so write them down.",
        board: {
          title: 'The numbers to know',
          lines: [
            'House: a majority of those voting',
            'Senate: a majority, but 60 to end a filibuster',
            'Veto override: two-thirds of each chamber',
            'Budget "reconciliation" bills: a simple Senate majority',
          ],
        },
      },
      { say: "A majority of those voting is more than half of the members present who vote. If all 435 vote, you need 218. If 432 vote, you need 217." },
      { say: "Reconciliation is a special budget process. Certain tax and spending bills can pass the Senate by simple majority, with no 60-vote hurdle." },
      { say: "Notice what this means for a staffer. Before drafting she asks: can this move by reconciliation, or will it need sixty? That decides the plan." },
      {
        solve: {
          title: 'The cloture gap',
          prompt: 'Fifty-four senators support the Safe Routes Act. Cloture needs 60. How many more senators must be won over to end debate?',
          answer: 6,
          unit: 'senators',
          hints: [
            'Subtract: 60 minus the 54 who already support it.',
            '60 − 54 = 6.',
          ],
          solution: '60 − 54 = 6 more senators. Staff would list the six most likely votes and look for changes that win them without losing the 54.',
          after: 'Right. A count like that is how a whip, a party\'s vote counter, plans a week.',
        },
      },
      {
        solve: {
          title: 'House majority',
          prompt: '432 House members are present and voting. What is the smallest number of yes votes that is a majority?',
          answer: 217,
          unit: 'votes',
          hints: [
            'Half of 432 is 216, and a majority is more than half.',
            '216 is only half. One more makes it 217.',
          ],
          solution: 'Half of 432 is 216. A majority is more than half, so 217 yes votes is the smallest majority.',
          after: 'Good. Ties fail, so exactly half is never enough.',
        },
      },
      { say: "A count is a guess about people, so staffers keep it in pencil. Members change their minds when a bill is amended, and that is normal." },
      {
        say: "Last skill: find the weakest link. Take the bill and walk the road. At each stop ask who can block it and what they want in return.",
        board: {
          title: 'Where is it weakest?',
          lines: [
            'Committee: will the chair schedule it?',
            'Senate floor: can it reach 60?',
            'Two chambers: do the texts match?',
            'President: will it be signed?',
          ],
        },
      },
      {
        check: {
          ask: 'A bill has 230 House supporters of 435 and 52 Senate supporters of 100, and no reconciliation route. Where is it weakest?',
          replies: ['The House, where 230 is under a majority', 'The Senate, where 52 is short of the 60 for cloture', 'The President, always', 'The committee, always'],
          right: 1,
          why: '230 is already over the 218 House majority. In the Senate 52 falls well short of 60 to end a filibuster, so that is the weak link.',
        },
      },
      {
        note: {
          prompt: 'Pick a real bill on Congress.gov. Write who benefits, who pays, who must act, and where it is weakest.',
          example: 'Benefits: renters. Pays: taxpayers. Must act: HUD. Weakest: the Senate floor.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read the summary first: who benefits, who pays, who must act.',
      'House: a majority of those voting. Senate: a majority, but 60 to end a filibuster.',
      'Override takes two-thirds of each chamber; reconciliation avoids the 60-vote hurdle for some budget bills.',
      'Count the votes at each stop and name the weakest link before drafting.',
    ],
    words: [
      { term: 'bill summary', means: 'a short official description of what a bill does' },
      { term: 'whip', means: 'a party member who counts votes and urges members to vote with the party' },
      { term: 'reconciliation', means: 'a budget process that lets some bills pass the Senate by simple majority' },
      { term: 'grant', means: 'money given for a stated purpose, often with conditions' },
      { term: 'match', means: 'money a local government must add to a federal grant' },
    ],
    homework: {
      deed: 'Write a one-page vote count for one real bill',
      how: '1) Find a real bill on Congress.gov with a summary. 2) Write who benefits, who pays and who must act. 3) Look up how it did in committee or on the floor. 4) Write the votes needed in each chamber and where it is weakest. 5) Save the page.',
      link: 'https://www.congress.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pols101-9',
    title: 'A day in a legislator\'s office',
    minutes: 12,
    goals: [
      'Sort incoming constituent messages into casework, opinion and other',
      'Name the tools and rules a legislative aide works under',
      'Write a short, accurate briefing note to a boss',
    ],
    steps: [
      {
        say: "Unit two was practice. Now the job. Every member of Congress has a staff, and a young staffer's desk is where much of government really happens.",
        board: {
          title: 'On the Job · Lesson 9: The legislator\'s office',
          lines: [
            'Who works there: aides, caseworkers, a chief of staff',
            'What lands on the desk: messages from constituents',
            'Three kinds: casework, opinion, other',
            'The product: a short, honest briefing note',
          ],
        },
      },
      { say: "Picture a new legislative assistant on Monday morning. The inbox holds two hundred messages, and she cannot answer each in detail. So she sorts." },
      {
        say: "A constituent is anyone the member represents. Offices sort mail into piles, because each pile has a different job and a different clock.",
        board: {
          title: 'Sorting the inbox',
          lines: [
            'Casework: help with a federal agency (passport, benefits)',
            'Opinion: "Vote yes or no on this bill"',
            'Request: a flag, a meeting, a tour, a letter of greeting',
            'Other: out of district, or not about this office',
          ],
        },
      },
      { say: "Casework is the biggest surprise to newcomers. A woman writes that her passport is late, or a veteran says a benefit has stalled." },
      { say: "The office can ask the agency for a status. To do that it needs the person's signed permission, a privacy release." },
      { say: "Agencies protect personal files, so that form is not a formality. No release, no look at the file." },
      { say: "The office cannot order an agency to decide a case a certain way. It can ask for a status and press for a fair, timely answer." },
      {
        check: {
          ask: 'A constituent says a federal agency has not answered her request for months. What can the office do?',
          replies: ['Order the agency to approve it', 'Ask the agency for a status update, once she signs a privacy release', 'Change the law that day', 'Nothing, since casework is not allowed'],
          right: 1,
          why: 'Congressional casework means asking an agency for status and a fair answer, with the person\'s written permission. The office cannot dictate the outcome.',
        },
      },
      {
        say: "Opinion mail is different. Staff tally it by issue, for and against, and report the counts to the member.",
        board: {
          title: 'How opinion mail is used',
          lines: [
            'Tally: how many for, how many against, by issue',
            'Note any personal story that stands out',
            'Report counts, not guesses, to the member',
            'Reply with the member\'s position, not the aide\'s',
          ],
        },
      },
      { say: "The last line matters. A staffer speaks for the member, not for herself. Replies say what the member has said or voted, and nothing more." },
      { say: "Ethics rules bind staff too. They cannot do campaign work on office time or with office equipment, and gifts from lobbyists are tightly limited." },
      {
        say: "The product you will write most is a briefing note. The member has two minutes between meetings, so the note has to carry the point fast.",
        board: {
          title: 'The briefing note',
          lines: [
            'Top line: what this is and what you need to decide',
            'Two or three facts, with numbers and sources',
            'The strongest point for and against',
            'Your recommendation, labeled as yours',
          ],
        },
      },
      { say: "Put the answer first. 'A parent group asks for your support on the Safe Routes Act' beats three paragraphs of background." },
      {
        check: {
          ask: 'What belongs at the very top of a briefing note to a busy member?',
          replies: ['The aide\'s full career history', 'All the background, in order', 'What it is and what decision is needed', 'A list of every person who emailed'],
          right: 2,
          why: 'A busy reader needs the point and the decision first. Details follow for anyone who wants them.',
        },
      },
      {
        code: {
          title: 'Write the briefing note',
          kind: 'write',
          prompt: 'A local parent group emailed the office. It asks the member to support the Safe Routes Act, which gives cities $50 million a year for crossings near schools. Write a short briefing note to the member in two paragraphs. Use the word `recommend`.',
          starter: 'A group wrote in about crossings.',
          tests: [
            { name: 'At least 55 words, at most 130', words: [55, 130] },
            { name: 'Two or three paragraphs', paragraphs: [2, 3] },
            { name: 'Mentions the Safe Routes Act', uses: 'safe routes', flags: 'i' },
            { name: 'Gives a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Includes a number such as $50 million', uses: '50 million|\\$\\s?50' },
          ],
          hints: [
            'Put the ask first: a parent group asks for support of the Safe Routes Act.',
            'In paragraph two give one fact with a number, and then your recommendation.',
          ],
          solution: 'A local parent group asks you to support the Safe Routes Act, which would give cities $50 million a year for crossings and sidewalks near schools. They would like a public statement this month.\n\nCities must apply and put up a 20 percent match, which supporters say keeps the money focused. Opponents worry about cost to taxpayers. I recommend meeting the group and asking staff to check the bill\'s current cost estimate before you decide.',
          review: 'The professor looks for the ask first, one real fact with a number, and a clearly labeled recommendation.',
          after: 'That is a note a busy member can use. Short, ordered, with the decision on top.',
        },
      },
      {
        note: {
          prompt: 'Write a rule for yourself: what must a staffer never say in a reply to a constituent?',
          example: 'Never claim a position the member has not taken. Never promise a result from an agency.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An office sorts mail into casework, opinion, requests and other.',
      'Casework asks an agency for status with a signed release. It cannot dictate the result.',
      'A staffer speaks for the member, and staff follow ethics rules on gifts and campaign work.',
      'A briefing note leads with what it is and what is needed, then facts, then a labeled recommendation.',
    ],
    words: [
      { term: 'constituent', means: 'a person that a member of Congress represents' },
      { term: 'casework', means: 'an office helping a person with a federal agency' },
      { term: 'privacy release', means: 'a signed form letting an agency share a person\'s file with the office' },
      { term: 'briefing note', means: 'a short page that tells a busy leader what to know and decide' },
      { term: 'chief of staff', means: 'the senior aide who runs a member\'s office' },
    ],
    homework: {
      deed: 'Write a one-page briefing note on a real bill',
      how: '1) Pick a real bill on Congress.gov that interests you. 2) Write a top line: what it is and what decision it asks. 3) List two facts with numbers and name the source. 4) Write the strongest point for and against. 5) End with a labeled recommendation. 6) Keep it under one page and save it.',
      link: 'https://www.congress.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pols101-10',
    title: 'Open meetings and public records',
    minutes: 13,
    goals: [
      'Explain what open-meeting and public-records laws give a citizen',
      'Run a records request from request to log',
      'Draft a clear request and know common reasons for a denial',
    ],
    steps: [
      {
        say: "Here is a job that exists in every town: the clerk. She keeps the agenda, the minutes and the files. Citizens can see most of it, by law.",
        board: {
          title: 'On the Job · Lesson 10: Open government',
          lines: [
            'Open meetings: the public can attend and speak',
            'Public records: the public can ask to see documents',
            'The clerk keeps the agenda, minutes and the log',
            'Limits exist, and the clerk applies them',
          ],
        },
      },
      { say: "Start with meetings. Most states have an open-meetings law, often called a sunshine law. A council or school board must deliberate in public." },
      { say: "Details differ by state, so say 'check your state.' In general a meeting needs advance notice, a posted agenda and a place the public can attend." },
      {
        say: "The clerk's tools are plain. An agenda says what will be discussed, minutes record what was decided, and a sign-up sheet lets people speak.",
        board: {
          title: 'The clerk\'s three papers',
          lines: [
            'Agenda: posted ahead, lists each item',
            'Minutes: who was present, motions, votes',
            'Public comment: a short turn for residents',
          ],
        },
      },
      { say: "A council may meet privately, in 'executive session,' but only for a narrow list of topics." },
      {
        say: "It usually must still vote in public afterward. Most clerks can recite the usual reasons for closing a meeting.",
        board: {
          title: 'Typical reasons for a closed session',
          lines: [
            'Hiring, firing or disciplining a named employee',
            'Talks about a pending lawsuit with the lawyer',
            'Buying or selling land, before a deal is public',
            'Check your state: the lists differ',
          ],
        },
      },
      {
        check: {
          ask: 'A town council wants to hire a new police chief and discuss a lawsuit. In many states, which of these may be in executive session?',
          replies: ['Neither, all topics must be public', 'Both, since personnel and legal matters are common exceptions', 'Only the budget', 'Only things the mayor dislikes'],
          right: 1,
          why: 'Personnel and pending legal matters are the usual reasons for closed sessions. States differ, and the final vote is usually public.',
        },
      },
      { say: "Now records. The federal Freedom of Information Act, FOIA, lets anyone ask a federal executive agency for its records." },
      { say: "FOIA does not cover Congress or the courts. Your state and town fall under state public-records laws, which work much alike." },
      { say: "You write a request, and the agency has a set time to answer. For federal agencies the law says twenty business days, though many take longer." },
      {
        say: "A good request is specific. 'All emails' invites delay. 'The 2025 contract with Smith Paving, with the bid papers' gets a quick answer.",
        board: {
          title: 'A good records request',
          lines: [
            'Name the agency and the kind of record',
            'Give dates, names and topics to narrow it',
            'Say how you want it: PDF by email is easiest',
            'Keep a copy and the date you sent it',
          ],
        },
      },
      { say: "Agencies may deny or redact for set reasons: privacy, an ongoing investigation, security. A denial should name the reason, and you can usually appeal." },
      { say: "Ethics: records are for understanding government, not harassing people. Clerks redact private data, and you should not republish it." },
      {
        lab: {
          title: 'Log a records request',
          at: 2,
          intro: 'Come to the evidence bench. Imani logs every item in and out. A records office keeps the same kind of log, so let us run a request through it.',
          steps: [
            {
              do: 'Read the incoming request',
              see: 'A resident wrote: "Please send the 2025 contract between the city and Smith Paving, with bid papers, as a PDF." The clerk stamps it received.',
            },
            {
              do: 'Check the request for clarity',
              ask: 'Is this request specific enough to find the records quickly?',
              replies: ['Yes, it names the company, the year and the format', 'No, it should ask for all city emails', 'No, it needs a lawyer'],
              right: 0,
              why: 'It names a company, a year, the kind of record and a format. Specific requests are answered faster, with fewer fees and fewer disputes.',
            },
            {
              do: 'Open the contract file',
              see: 'The contract is public. A page lists a worker\'s home address and phone number. Imani blacks it out and writes "redacted: privacy" in the log.',
            },
            {
              do: 'Decide how to record the redaction',
              ask: 'Why does the log note what was redacted and why?',
              replies: ['So a requester can see the reason and appeal if needed', 'To hide the whole file', 'It is just a habit'],
              right: 0,
              why: 'A written reason lets the requester see what was withheld and challenge it. Open government depends on the paper trail.',
            },
          ],
          record: 'In your own words: why does a records office log requests and redactions?',
          after: 'A clear request and a careful log make open government work.',
        },
      },
      {
        check: {
          ask: 'You want your town\'s snow plowing contract. Which request is the best written?',
          replies: ['Send me everything the city has', 'Why is the city so wasteful?', 'Please send the city\'s 2025 snow plowing contract and its bid papers as a PDF', 'I demand the mayor\'s emails'],
          right: 2,
          why: 'It names a record, a year and a format. Questions and demands are not records, and "everything" is too broad to fulfill.',
        },
      },
      {
        note: {
          prompt: 'Name one record you would like to see from your town or school and write the one-sentence request.',
          example: 'Please send the 2025 school bus contract and its bid papers, as a PDF by email.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Open-meetings laws let the public attend, with notice, an agenda and public comment. Check your state for the details.',
      'Executive sessions cover narrow topics, and votes are usually public.',
      'FOIA covers federal executive agencies; state laws cover state and local ones.',
      'A specific request, a kept copy and a clear log make records work. Denials should name a reason.',
    ],
    words: [
      { term: 'open meetings law', means: 'a law requiring public bodies to meet in public' },
      { term: 'agenda', means: 'the posted list of items a body will discuss' },
      { term: 'minutes', means: 'the written record of a meeting\'s decisions' },
      { term: 'executive session', means: 'a closed meeting allowed for narrow topics' },
      { term: 'FOIA', means: 'the federal law letting anyone request records from federal agencies' },
      { term: 'redaction', means: 'blacking out private or protected parts of a record' },
    ],
    homework: {
      deed: 'Read a real agenda and draft one records request',
      how: '1) Find the website of your city council, county board or school board. 2) Open its latest agenda and minutes and note three items. 3) Write one specific records request, with the record, the year and the format. Do not send it unless you truly want the record. 4) Save the agenda notes and your draft.',
      link: 'https://www.foia.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pols101-11',
    title: 'Campaign field work and the rules',
    minutes: 12,
    goals: [
      'Work out a win number and a contact plan for a local race',
      'Name the rules that bind campaigns and volunteers',
      'Describe an honest conversation at a door',
    ],
    steps: [
      {
        say: "Many first political jobs are not in a capitol. They are on a sidewalk with a clipboard, on a local campaign. Let us see how that work is planned.",
        board: {
          title: 'On the Job · Lesson 11: Field work',
          lines: [
            'Goal: a win number',
            'Plan: how many people to reach, and how',
            'Tools: voter list, script, tally sheet',
            'Rules: honest talk, legal money, no vote buying',
          ],
        },
      },
      { say: "A field director starts with arithmetic. If about 20,000 people will vote in a two-way race, the winner needs more than half. That is the win number." },
      { say: "Turnout is a forecast. Directors look at the last few similar elections in the same town and plan for the middle of what they saw." },
      { say: "Half of 20,000 is 10,000, so the win number is 10,001. In a three-way plurality race the number can be lower, so always check how many candidates run." },
      {
        say: "Next the plan. Not everyone you meet will talk, so the director works backward from the goal using contact rates.",
        board: {
          title: 'Working backward',
          lines: [
            'Votes needed from our own supporters',
            'Contact rate: share of doors that answer',
            'Doors to knock = people to reach / contact rate',
            'Volunteer hours = doors / doors per hour',
          ],
        },
      },
      { say: "The voter list helps. In many states it is a public record, but who may get it, and for what use, is set by state law. Check yours." },
      {
        solve: {
          title: 'The win number',
          prompt: 'About 24,000 people are expected to vote in a two-candidate city race. What is the smallest number of votes that wins a majority?',
          answer: 12001,
          unit: 'votes',
          hints: [
            'Half of 24,000 is 12,000.',
            'A majority is more than half, so add one.',
          ],
          solution: 'Half of 24,000 is 12,000. A majority is more than half, so 12,001 votes is the smallest winning number.',
          after: 'Good. In the real world the director adds a cushion, but this is the base.',
        },
      },
      {
        solve: {
          title: 'Doors to knock',
          prompt: 'The campaign wants to talk with 1,000 voters. About one door in four is answered. How many doors must volunteers knock on?',
          answer: 4000,
          unit: 'doors',
          hints: [
            'One in four answers, so you need four times as many doors as conversations.',
            '1,000 × 4 = 4,000.',
          ],
          solution: 'If one door in four is answered, each conversation takes about four knocks: 1,000 × 4 = 4,000 doors.',
          after: 'Yes. And at 20 doors an hour, that is 200 volunteer hours, which is how a plan turns into a schedule.',
        },
      },
      { say: "Now the conversation. A good volunteer introduces herself, says who the candidate is and asks what matters to the voter. Mostly she listens." },
      {
        say: "Honesty is the rule. Never invent a fact, never claim to speak for someone you do not, and never pressure anyone.",
        board: {
          title: 'At the door',
          lines: [
            'Say your name and who you are with',
            'Ask what matters to them, then listen',
            'Share one true thing about the candidate',
            'Note their answer, thank them, move on',
          ],
        },
      },
      {
        say: "Now the legal rules. It is a crime to offer or take anything of value in return for a vote, so no gift cards or rides in exchange.",
        board: {
          title: 'The legal rules, in short',
          lines: [
            'No giving or taking value for a vote',
            'Campaigns file reports of money raised and spent',
            'Contribution limits are set by law and change',
            'Look up current rules; never trust memory',
          ],
        },
      },
      { say: "Money is regulated too. Campaigns file reports of what they raise and spend." },
      { say: "For federal races the Federal Election Commission publishes them. States and cities have their own offices for local races." },
      {
        check: {
          ask: 'A volunteer offers a free lunch to anyone who promises to vote for the candidate. Is this allowed?',
          replies: ['Yes, it is just a friendly gesture', 'Yes, if the lunch is cheap', 'No, giving something of value for a vote is illegal', 'Only on weekends'],
          right: 2,
          why: 'Offering something of value in exchange for a vote is vote buying, which is illegal. Friendly talk is fine; trades are not.',
        },
      },
      {
        check: {
          ask: 'Where can you look up what a federal candidate raised and spent?',
          replies: ['At the candidate\'s house', 'On the Federal Election Commission website', 'Only by asking the candidate', 'Nowhere, it is secret'],
          right: 1,
          why: 'The FEC publishes campaign finance reports for federal races. State and local candidates file with state or local offices.',
        },
      },
      { say: "Some people have extra limits. Federal employees fall under the Hatch Act, and charities cannot endorse candidates. Ask first." },
      {
        note: {
          prompt: 'Write the first two sentences you would say at a door for a candidate you support.',
          example: 'Hi, I am Sam, a volunteer with the Reyes for Council campaign. What matters most to you this year?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A win number is half the expected vote plus one in a two-way race.',
      'Work backward: voters needed, contact rate, doors to knock, hours of volunteers.',
      'Be honest at the door, and never give or take anything of value for a vote.',
      'Campaign money is regulated and reported; look up current rules, and check Hatch Act limits if you work for government.',
    ],
    words: [
      { term: 'win number', means: 'the number of votes needed to win an election' },
      { term: 'contact rate', means: 'the share of attempts that reach a person' },
      { term: 'canvass', means: 'going door to door to talk with voters' },
      { term: 'vote buying', means: 'offering something of value for a vote, which is illegal' },
      { term: 'FEC', means: 'the Federal Election Commission, which publishes federal campaign finance reports' },
      { term: 'Hatch Act', means: 'a federal law limiting political activity by federal employees' },
    ],
    homework: {
      deed: 'Make a one-page field plan for an imaginary race',
      how: '1) Pick your town and an imaginary two-way race. 2) Look up how many votes were cast in a recent local race and use it as the expected turnout. 3) Compute the win number. 4) Pick a goal of voters to reach, a contact rate and doors per hour; compute doors and volunteer hours. 5) Save the page. This is a paper plan only.',
      link: 'https://www.fec.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pols101-12',
    title: 'The policy memo',
    minutes: 13,
    goals: [
      'Lay out a one-page memo in the standard order',
      'Compare options with real costs and tradeoffs',
      'Write a recommendation that a decision-maker can act on',
    ],
    steps: [
      {
        say: "The city manager walks in. 'Residents want safer crossings near the elementary school. What should we do, and what will it cost?' You have two days.",
        board: {
          title: 'On the Job · Lesson 12: The policy memo',
          lines: [
            'The request: a decision-maker needs advice',
            'The tool: a spreadsheet for costs',
            'The product: a one-page memo',
            'The test: could a busy reader act on it?',
          ],
        },
      },
      { say: "This is the daily work of a policy analyst, in city hall, a state agency, a think tank or a campaign. The product is a short memo, not a long report." },
      {
        say: "Memos follow a standard order, so readers know where to look. Learn it once and every memo you read will be easier.",
        board: {
          title: 'The one-page memo',
          lines: [
            'Heading: To, From, Date, Re',
            'Issue: the problem and the decision, in two sentences',
            'Options: two or three, each with cost and tradeoff',
            'Recommendation: one choice, and why',
          ],
        },
      },
      { say: "Start with facts from sources you can name. For crossings: how many students walk, where crashes happened, and what similar towns spent." },
      { say: "Numbers go in a spreadsheet, Excel or Google Sheets. A row for each option, columns for cost, people helped and risks. It keeps your math checkable." },
      {
        say: "Then options. Offer at least two, and make the first one 'do nothing' or 'keep things as they are,' so the reader sees what is at stake.",
        board: {
          title: 'Three options, costed',
          lines: [
            'A. Do nothing: $0, risk stays',
            'B. Paint a high-visibility crosswalk and signs: $12,000 once',
            'C. Six guards, 2 hours a day, 180 days, $18 an hour',
            'Compare cost and how many students are protected',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of the guards',
          prompt: 'Option C: six crossing guards, each working 2 hours a day for 180 school days, paid $18 an hour. What is the yearly cost in dollars?',
          answer: 38880,
          unit: 'dollars',
          hints: [
            'One guard: 2 hours × 180 days = 360 hours.',
            'Six guards: 6 × 360 = 2,160 hours; times $18 is the cost.',
          ],
          solution: '6 guards × 2 hours × 180 days = 2,160 hours. 2,160 × $18 = $38,880 a year.',
          after: 'Right. Notice it recurs every year, unlike the one-time paint. A good memo says so.',
        },
      },
      { say: "Look at what you just did. Option B is a one-time cost, and option C repeats every year." },
      {
        check: {
          ask: 'Option B costs $12,000 once. Option C costs $38,880 a year. Over three years, which is cheaper?',
          replies: ['Option C by about $24,000', 'Option B, about $12,000 versus about $116,640', 'They cost the same', 'Cannot compare'],
          right: 1,
          why: 'Three years of Option C is 3 × $38,880 = $116,640, far more than $12,000. Always compare over the same time period.',
        },
      },
      { say: "Many memos go wrong by comparing a one-time cost with a yearly one. Always put both on the same time frame." },
      { say: "Cheaper is not the same as better. Paint may not stop a hurried driver, while an adult in the street makes a real difference. List tradeoffs honestly." },
      {
        say: "Then recommend. Pick one, say why in a sentence, and name the main risk. You may propose a mix, such as paint now and guards next year.",
        board: {
          title: 'A recommendation has three parts',
          lines: [
            'The choice: which option, and when',
            'The reason: one sentence with a number',
            'The risk: what could go wrong, and how to watch',
          ],
        },
      },
      { say: "Check your math before you send it. A wrong total in a memo is the quickest way to lose a reader's trust, so redo each sum a second way." },
      { say: "Keep a neutral tone. You are an adviser, not an advocate. Say what you know, what you do not know, and where the numbers came from." },
      {
        check: {
          ask: 'Which sentence best belongs in a recommendation?',
          replies: ['Everyone knows guards are best.', 'I recommend paint now, guards reviewed next year: it costs far less.', 'Option B, no reason given.', 'Whatever the mayor likes.'],
          right: 1,
          why: 'A good recommendation names the choice, the reason and the risk. Slogans and flattery do not help a decision.',
        },
      },
      {
        code: {
          title: 'Write the memo',
          kind: 'write',
          prompt: 'Write a short memo to the city manager about crossings near the school. Use the headings `Issue`, `Options` and `Recommendation`, with at least two options and their costs.',
          starter: 'Issue: crossings are unsafe.',
          tests: [
            { name: 'At least 70 words, at most 170', words: [70, 170] },
            { name: 'Has an Issue heading', uses: 'issue', flags: 'i' },
            { name: 'Has an Options heading', uses: 'options', flags: 'i' },
            { name: 'Has a Recommendation heading', uses: 'recommend', flags: 'i' },
            { name: 'Gives at least two dollar costs', count: '\\$\\s?\\d', min: 2 },
          ],
          hints: [
            'Put each heading on its own line, then the words under it.',
            'Under Options give two choices with costs, such as paint for $12,000 and guards for $38,880 a year.',
          ],
          solution: 'Issue: Residents want safer crossings near the elementary school. We need a decision on a fix before the fall term.\n\nOptions: A. Do nothing: $0, but the risk stays. B. Paint a high-visibility crosswalk and add signs for $12,000 once. It is cheap, but it relies on drivers paying attention. C. Hire six crossing guards at $38,880 a year. It puts an adult in the street, but the cost repeats every year.\n\nRecommendation: I recommend Option B now and a review of guards next year, because it costs far less and gives time to see whether crashes fall. The main risk is that paint alone may not slow hurried drivers.',
          review: 'The professor looks for the standard headings, costs with the right time frame, and a recommendation with a reason and a risk.',
          after: 'That is a memo a manager can act on, and a résumé line you can earn in real life.',
        },
      },
      {
        note: {
          prompt: 'Think of a real local problem. List two options and the cost or tradeoff of each in a line.',
          example: 'Problem: potholes. Option 1: patch now. Option 2: repave in two years.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A memo has a heading, the issue, options with costs and tradeoffs, and a recommendation.',
      'Do the math in a spreadsheet and compare options over the same time period.',
      'Include a do-nothing option, name the main risk, and keep a neutral, honest tone.',
    ],
    words: [
      { term: 'memo', means: 'a short written note that helps a reader make a decision' },
      { term: 'tradeoff', means: 'what you give up to get something else' },
      { term: 'recurring cost', means: 'a cost that repeats every year' },
      { term: 'one-time cost', means: 'a cost paid once' },
      { term: 'policy analyst', means: 'a person who studies options and advises decision-makers' },
    ],
    homework: {
      deed: 'Write a one-page memo on a real local problem',
      how: '1) Pick a real problem in your town or school, such as a dangerous crossing or a late bus. 2) Gather two numbers from a named source. 3) Write a memo with a heading, Issue, two Options with costs or tradeoffs, and a Recommendation. 4) Check that you compared over the same time period. 5) Save it, under one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pols101-13',
    title: 'Project: plan your civic guide',
    minutes: 12,
    goals: [
      'Describe the five parts of a one-page civic guide',
      'Plan four short sittings and a clear finish line',
      'Choose a local issue and one action you will really take',
    ],
    steps: [
      {
        say: "For these last four lessons you build one thing and keep it: a civic guide to your place. One page: 'who represents me, and what can I do?'",
        board: {
          title: 'Your Project · Lesson 13: Plan it',
          lines: [
            'Project: My Civic Guide, one page',
            'Lesson 13: plan it. Lesson 14: build it.',
            'Lesson 15: check and improve it.',
            'Lesson 16: finish it and show it.',
          ],
        },
      },
      { say: "Why this project? Everything in this class lands on you: your representatives, your next election, your town's agenda. A guide makes it usable." },
      { say: "It is also a real thing to show. Anyone can read one page, and you will keep it and update it every year." },
      {
        say: "Here are the five parts. Write them on a page now, and you have the skeleton of your guide.",
        board: {
          title: 'The five parts of the guide',
          lines: [
            '1. My representatives: federal, state, local',
            '2. My next election and exactly how I will vote',
            '3. One local issue, explained neutrally',
            '4. One action I will take, with a date',
            '5. Sources: name, link and the date I checked',
          ],
        },
      },
      { say: "Part one is a list of names and offices. Part two is dates and rules: registration, ID, early or mail voting, and where to go." },
      { say: "Part three is the thinking part. Pick a real issue your town or school board is deciding, and explain it fairly. Part four makes it real." },
      { say: "Part five is the habit that makes you trustworthy. Every fact gets a source and the date you checked it, because dates and rules change." },
      {
        say: "Pick your issue now. Good ones are local, live and small: zoning for a building, a school calendar, a bus route, a library budget.",
        board: {
          title: 'A good issue is...',
          lines: [
            'Local: your town, county or school',
            'Live: a decision is coming soon',
            'Small: you can explain it in a paragraph',
            'Documented: an agenda or news story exists',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best choice of issue for the guide?',
          replies: ['Everything wrong with the world', 'A school board vote next month on the bus routes', 'A rumor you heard about the mayor', 'Which party is better overall'],
          right: 1,
          why: 'A guide needs an issue that is local, live, small and documented. A bus route vote has an agenda, a date and clear sides.',
        },
      },
      { say: "Now the rules for the project. Stay nonpartisan: explain, do not campaign. Use official sources first. And keep private details out of what you share." },
      { say: "That last one matters. Your own copy may hold your address. In any copy you show others, leave the street off and use the city or district." },
      {
        say: "Plan your time. Four sittings, about thirty minutes each, is two hours. Spread them over a week so you can check and fix things.",
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1: plan and choose the issue',
            'Sitting 2: research and write the draft',
            'Sitting 3: check every fact and fix the wording',
            'Sitting 4: finish, share and act',
          ],
        },
      },
      {
        solve: {
          title: 'Time for research',
          prompt: 'You plan four sittings of 30 minutes. Half of the total time goes to research. How many minutes is that?',
          answer: 60,
          unit: 'minutes',
          hints: [
            'First find the total: 4 × 30 minutes.',
            'The total is 120 minutes, and half of 120 is the answer.',
          ],
          solution: 'Four sittings of 30 minutes are 120 minutes. Half is 60 minutes of research.',
          after: 'Good. A plan with numbers is a plan you can keep.',
        },
      },
      { say: "Define done now, not later. Your guide is done when it fits on one page, has all five parts, and every fact has a source and a date." },
      {
        check: {
          ask: 'Which belongs in the version of the guide you show other people?',
          replies: ['Your full home address and phone', 'Your city or district, but not your street address', 'Your neighbors\' names and addresses', 'Your passwords for election sites'],
          right: 1,
          why: 'Keep private details out of anything shared. The city or district is enough to be useful.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write three to six sentences saying what your civic guide will cover, which local issue you picked, and what action you will take. Use the words `guide`, `issue` and `action`.',
          starter: 'My project is about politics.',
          tests: [
            { name: 'At least 40 words, at most 110', words: [40, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Uses the word guide', uses: '\\bguide\\b', flags: 'i' },
            { name: 'Names an issue', uses: '\\bissue\\b', flags: 'i' },
            { name: 'Names an action', uses: '\\baction\\b', flags: 'i' },
          ],
          hints: [
            'Start with the guide: it will cover my representatives, my next election and one local issue.',
            'Then name the issue and the action, with a date, such as attending a council meeting.',
          ],
          solution: 'My civic guide will cover my representatives, my next election and one local issue. The issue is a school board vote on bus routes next month. I will explain what is proposed and what supporters and opponents say. My action is to attend the board meeting on the 14th and sign up for public comment. I will finish the guide in four short sittings this week.',
          review: 'The professor looks for a specific, local issue, a dated action and a plan that fits in four sittings.',
          after: 'That is a real brief. Keep it open, because lesson 14 starts from it.',
        },
      },
      {
        note: {
          prompt: 'Write the issue you chose and the date of the action you will take.',
          example: 'Issue: bus routes vote on the 14th. Action: attend the meeting.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The civic guide has five parts: representatives, next election, one issue, one action, sources.',
      'Choose an issue that is local, live, small and documented, and stay nonpartisan.',
      'Plan four short sittings and define done: one page, five parts, every fact sourced and dated.',
      'Keep private details out of any copy you share.',
    ],
    words: [
      { term: 'civic guide', means: 'a short page that tells a person who represents them and how to take part' },
      { term: 'nonpartisan', means: 'not favoring any party or candidate' },
      { term: 'primary source', means: 'an official or original document, not a summary of it' },
      { term: 'scope', means: 'what a project will and will not cover' },
      { term: 'deliverable', means: 'the finished thing you hand over' },
    ],
    homework: {
      deed: 'Plan your civic guide: five headings, an issue and a date',
      how: '1) On a page or in a document, write the five headings of the guide. 2) Choose a local issue that has an agenda or news story, and note the link. 3) Pick one action and a real date for it. 4) Put four sittings on your calendar. 5) Write your three-to-six sentence brief and save it.',
      link: 'https://www.usa.gov/elected-officials',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pols101-14',
    title: 'Project: build the guide',
    minutes: 13,
    goals: [
      'Find your representatives and your election rules from official sources',
      'Write a neutral summary of a local issue',
      'Keep a source log as you work',
    ],
    steps: [
      {
        say: "Today you build the guide. You already have the plan, so this sitting is all research and writing. Work from official sources and log each one.",
        board: {
          title: 'Your Project · Lesson 14: Build it',
          lines: [
            'Part 1: find my representatives',
            'Part 2: find my election and voting rules',
            'Part 3: summarize one issue fairly',
            'Keep a source log as you go',
          ],
        },
      },
      { say: "Start with who represents you. USA.gov has an elected-officials lookup. Type your address and it lists your federal, state and local officials." },
      { say: "Write each name, office and official website. Prefer .gov sites for contact details, not a page that merely looks official." },
      {
        say: "Now your election. Vote.gov points you to your own state's official election site, since the rules are set by the state.",
        board: {
          title: 'What to find for part 2',
          lines: [
            'Are you registered? Check your state\'s site',
            'Registration deadline for the next election',
            'ID rules, early and mail voting options',
            'Election day, polling place or drop-off',
          ],
        },
      },
      { say: "Deadlines and rules differ by state. Almost every state requires registration; North Dakota does not. Only your state's page is the final word." },
      {
        check: {
          ask: 'Why should the voting rules in your guide come from your own state\'s election site?',
          replies: ['Because states copy each other exactly', 'Because the rules and deadlines are set by each state and can change', 'Because federal sites are never right', 'Because news sites are banned'],
          right: 1,
          why: 'States run elections, and their rules and dates differ and change. The official state page is the best source and should carry a date checked.',
        },
      },
      { say: "Official does not mean perfect. If two official pages disagree, trust the more specific and newer one, and note the conflict in your log." },
      { say: "Next, the source log. For every fact, write the source name, the web address and the date you looked. Ninety seconds now saves an hour later." },
      {
        say: "Here is what a few log lines look like. Keep them plain, a single row for each fact.",
        board: {
          title: 'A source log, three rows',
          lines: [
            'Rep: name, office | usa.gov lookup | checked 3/2',
            'Deadline: Oct 7 | state election site | checked 3/2',
            'Vote date: Nov 3 | county clerk page | checked 3/2',
          ],
        },
      },
      {
        say: "Now part three, the issue. Go to the agenda or the news story you chose. Find what is proposed, who is for it, who is against, and what happens next.",
        board: {
          title: 'The issue, in four questions',
          lines: [
            'What exactly is proposed?',
            'Who supports it, and what is their reason?',
            'Who opposes it, and what is their reason?',
            'What happens next, and when?',
          ],
        },
      },
      { say: "One more rule. Quote or link the agenda itself where you can. A summary of a summary drifts from what was really proposed." },
      { say: "The test of neutrality: could a supporter and an opponent both read your paragraph and say, yes, that is my side, fairly put? If not, rewrite." },
      { say: "Use plain verbs like 'proposes' and 'says,' not loaded words like 'slams' or 'scheme.' Give each side its best reason, in one sentence." },
      {
        check: {
          ask: 'Which sentence is the most neutral way to describe a proposal?',
          replies: ['The council\'s reckless plan to raise fees', 'Supporters say the fee pays for repairs, while opponents say it burdens families', 'Everyone hates the fee', 'The brilliant fee will fix the roads'],
          right: 1,
          why: 'It names both sides and their reasons without loaded words. The other options judge the plan before the reader decides.',
        },
      },
      {
        code: {
          title: 'Write the issue summary',
          kind: 'write',
          prompt: 'Write a neutral paragraph on your local issue, or this one: the school board will vote on moving the start time from 7:30 to 8:30. Name what is proposed, what supporters say and what opponents say.',
          starter: 'The board is silly to change the time.',
          tests: [
            { name: 'At least 50 words, at most 120', words: [50, 120] },
            { name: 'Names what is proposed', uses: 'propos', flags: 'i' },
            { name: 'Gives the supporters\' view', uses: 'supporters', flags: 'i' },
            { name: 'Gives the opponents\' view', uses: 'opponents', flags: 'i' },
            { name: 'No loaded name-calling', lacks: '\\b(silly|stupid|idiots?|reckless|brilliant|scheme|slams)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what is proposed and when the vote is.',
            'Then write one sentence for supporters and one for opponents, each with a reason.',
          ],
          solution: 'The school board will vote next month on a proposal to move the school start time from 7:30 to 8:30. Supporters say later starts give teenagers more sleep, which can help them focus in class. Opponents say a later start makes after-school sports and jobs harder, and changes bus schedules for families. The board will take public comment before the vote.',
          review: 'The professor looks for a clear statement of the proposal, a fair reason for each side, and no loaded words.',
          after: 'That is a fair summary. Add your real issue in the same shape.',
        },
      },
      { say: "Last for today, part four: your action, in one line with a date. Attend a meeting, send a short message to an official, or check your registration." },
      {
        note: {
          prompt: 'Write your action in one line, with the date and what you will say or do.',
          example: 'On the 14th I will attend the school board meeting and listen to public comment.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Find officials at USA.gov, and your voting rules at Vote.gov and your state election site.',
      'Log each source with its address and the date you checked.',
      'Summarize an issue by what is proposed, each side\'s best reason and what happens next.',
      'A neutral summary passes the test: both sides could call it fair.',
    ],
    words: [
      { term: 'source log', means: 'a list of where each fact came from and when you checked it' },
      { term: 'official source', means: 'a government or original document, not a second-hand summary' },
      { term: 'neutral', means: 'fair to every side, without loaded words' },
      { term: 'public comment', means: 'a short turn residents get to speak at a public meeting' },
      { term: 'draft', means: 'a first version meant to be improved' },
    ],
    homework: {
      deed: 'Build the first full draft of your civic guide',
      how: '1) Open USA.gov\'s elected-officials page and list your officials, offices and official sites. 2) Open Vote.gov, go to your state\'s election site, and note the next deadline and your voting options. 3) Read your issue\'s agenda or story and write the neutral paragraph. 4) Add your action and date. 5) Log every source with its address and today\'s date. Save the draft.',
      link: 'https://www.vote.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pols101-15',
    title: 'Project: check and improve',
    minutes: 13,
    goals: [
      'Verify each fact in your guide against a dated, official source',
      'Test your writing for neutrality and clarity',
      'Fix the weak spots a reader would find first',
    ],
    steps: [
      {
        say: "A draft is not a finished guide. Today you do what an editor and an evidence clerk do: check every claim, then fix the weak spots.",
        board: {
          title: 'Your Project · Lesson 15: Check it',
          lines: [
            'Every fact has a source and a date',
            'Every source is official or well known',
            'Every sentence about an issue is fair',
            'Then read it as a stranger would',
          ],
        },
      },
      { say: "Editing is a skill that people are paid for. Reporters, analysts and clerks all have a second person check their facts before anything goes out." },
      { say: "In my old work, a bag with no signature was worthless in court. A fact with no source is the same in a guide. Nobody can trust it, even if it is true." },
      {
        say: "Four checks for each fact. Run them one at a time down your draft, with a pencil.",
        board: {
          title: 'The four fact checks',
          lines: [
            '1. Where did it come from? Name the source.',
            '2. Is it official, or a second-hand report?',
            '3. How old is it? Check the date.',
            '4. Can a second source confirm it?',
          ],
        },
      },
      { say: "Write the checks as a column beside each fact: S for source, O for official, D for date, 2 for second source. Gaps show up at a glance." },
      { say: "Dates need extra care. An election date or deadline can change, and a page from last year may be wrong. Re-check the date on the day you finish." },
      {
        lab: {
          title: 'Chain of custody for facts',
          at: 2,
          intro: 'Come to the evidence bench. Imani treats a fact like a bag: where it came from and whether it stayed clean. Let us check a sample guide.',
          steps: [
            {
              do: 'Read the claim tagged "Deadline: Oct 7"',
              see: 'The sample guide says the voter registration deadline is October 7. The source column reads: "a friend told me."',
            },
            {
              do: 'Decide what to do',
              ask: 'What should the guide\'s writer do with this claim?',
              replies: ['Keep it, since it sounds right', 'Check the state election site and record its date', 'Delete the whole guide'],
              right: 1,
              why: 'A friend is not a source for a deadline. The state election site is the official source, and the writer should log it with the date checked.',
            },
            {
              do: 'Read the second claim and its source',
              see: 'The claim: "The council meets on the second Tuesday." The source: the city website, checked three weeks ago. A newer notice on the page says the meeting moved.',
            },
            {
              do: 'Decide whether the source is still good',
              ask: 'What is wrong with relying on the old check?',
              replies: ['Nothing, the website is official', 'It is stale: the date changed after the check', 'City websites are never right'],
              right: 1,
              why: 'The source was official but the check was old. A fact like a meeting date should be re-checked just before the guide is shared.',
            },
            {
              do: 'Read the third claim, "Supporters are wrong"',
              see: 'The sample issue paragraph includes the sentence "Opponents are right and supporters are wrong." There is no source for that opinion.',
            },
            {
              do: 'Decide how to fix it',
              ask: 'How should the writer fix the sentence?',
              replies: ['Leave it, since it is strong', 'Rewrite it to state each side\'s reason and drop the verdict', 'Move it to the first line'],
              right: 1,
              why: 'A guide explains. A verdict about who is right turns it into persuasion and fails the neutrality test.',
            },
          ],
          record: 'In your own words: how is checking a fact like keeping a chain of custody?',
          after: 'Source, date, second source. That is how a clerk and a researcher keep their work honest.',
        },
      },
      {
        say: "A guide full of checked facts can still fail if it tilts. So the second pass is not about facts. It is about fairness.",
        board: {
          title: 'Second pass: fairness',
          lines: [
            'Does each side get its best reason?',
            'Are the two sides about the same length?',
            'Any word that judges instead of describes?',
          ],
        },
      },
      { say: "Now neutrality. Read your issue paragraph aloud. Circle any adjective that judges, such as 'reckless' or 'wise.' Replace it with a fact or a reason." },
      {
        say: "Then clarity. Pretend you are a neighbor who has never read this class. Could they follow each part, and find what to do next?",
        board: {
          title: 'Read it as a stranger',
          lines: [
            'No jargon without a plain word beside it',
            'Short sentences, one idea each',
            'Dates and places written out in full',
            'The action says what, when and where',
          ],
        },
      },
      {
        solve: {
          title: 'What share is sourced?',
          prompt: 'Your guide holds 12 facts. Nine have an official source with a date. What percent of the facts are properly sourced?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Divide the sourced facts by all facts: 9 ÷ 12.',
            '9 ÷ 12 = 0.75, which is 75 percent.',
          ],
          solution: '9 ÷ 12 = 0.75, so 75 percent are sourced. The other three need a source before the guide is done.',
          after: 'Good. The goal is a hundred percent, so go and fix the three.',
        },
      },
      {
        check: {
          ask: 'A fact in your guide has an official source, but you checked it two months ago. What now?',
          replies: ['Leave it, since the source is official', 'Delete the fact', 'Re-check it and update the date', 'Replace it with a friend\'s memory'],
          right: 2,
          why: 'Official sources change. Re-check anything that can move, such as deadlines, and update the date you checked.',
        },
      },
      {
        check: {
          ask: 'Which edit best improves neutrality?',
          replies: ['Change "reckless plan" to "plan to raise fees by 5 percent"', 'Add more adjectives', 'Remove the opponents\' side', 'Make the supporters\' side longer'],
          right: 0,
          why: 'Replacing a judging word with a plain fact keeps the reader free to decide. Dropping a side or adding adjectives makes it less fair.',
        },
      },
      { say: "Count the weak spots when you finish. Three or four fixes is a normal first draft. Nobody writes it right the first time, so do not be discouraged." },
      { say: "Finally, ask a real person. Show your draft to someone who sees the issue differently and ask: is it fair? That is the best test." },
      { say: "Fix what they say, within reason. If they only disagree with the issue itself, thank them. If they find a word that tilts, change it." },
      {
        note: {
          prompt: 'List the three weakest spots in your draft after your own check, and how you will fix each.',
          example: 'No source for the deadline. One loaded word. The action has no date.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Run four checks on every fact: source, official, date, second source.',
      'Re-check anything that can change, such as dates, just before you share.',
      'Replace judging words with facts and reasons, and read the guide as a stranger would.',
      'Ask someone who sees the issue differently whether it is fair.',
    ],
    words: [
      { term: 'verify', means: 'to check that a fact is true against a reliable source' },
      { term: 'second source', means: 'another independent source that confirms a fact' },
      { term: 'stale', means: 'out of date, and possibly wrong now' },
      { term: 'loaded word', means: 'a word that judges and tilts a reader toward one side' },
      { term: 'jargon', means: 'special words that a newcomer will not know' },
    ],
    homework: {
      deed: 'Fact-check your guide and have one person read it',
      how: '1) For each fact in your draft, run the four checks and mark each as verified. 2) Fix or delete anything unsourced. 3) Replace every loaded word with a fact. 4) Ask one person, ideally someone who sees the issue differently, if it is fair and clear. 5) Note what they said and what you changed. 6) Save the improved draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pols101-16',
    title: 'Project: finish and show it',
    minutes: 12,
    goals: [
      'Finish the guide and take your action',
      'Describe the project on a résumé and in a portfolio',
      'Say what you did in a short interview answer and plan what to learn next',
    ],
    steps: [
      {
        say: "Last lesson of the project. You finish the guide, take the action you promised, and learn to show the work so it helps your future.",
        board: {
          title: 'Your Project · Lesson 16: Finish and show',
          lines: [
            'Finish: one page, five parts, all sourced',
            'Act: do the one thing you planned',
            'Show: résumé, portfolio, interview',
            'Next: what to learn after this class',
          ],
        },
      },
      { say: "Finish first. Check your done list: one page, all five parts, every fact sourced and dated, and no private details in the copy you will show." },
      { say: "Put your name and the date on it. A date says 'this was true when I checked,' which is the honest way to publish a guide." },
      { say: "Do not worry if your action feels small. Showing up, writing one clear message, or checking a registration is what most civic life is." },
      { say: "Then act. The action is the point. Go to the meeting, send the message, or help a friend check their registration. Notice what it is like." },
      { say: "If you attend a meeting, arrive early, read the agenda, and keep any public comment under the time limit. Speaking is optional. Listening counts." },
      {
        say: "If you write to an official, keep it short and specific. That is the form that gets read.",
        board: {
          title: 'A message to an official',
          lines: [
            'Say who you are and that you live in the district',
            'Name the issue and the date of the decision',
            'Say what you ask, in one sentence',
            'Thank them, and give your name and city',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best message to a council member?',
          replies: ['You are ruining this town. Answer me now.', 'I live in Ward 3. Please keep Route 12 on the bus map in the vote on the 14th. Thank you.', 'Please read my 12-page essay on everything.', 'Hello.'],
          right: 1,
          why: 'It says who is writing, names the issue and the date, and makes one clear request politely. That is the kind of message a busy office can act on.',
        },
      },
      {
        say: "Now show the work. On a résumé, one line is enough, if it says what you did, how, and with what result. Use a number if you honestly have one.",
        board: {
          title: 'A résumé line, in three parts',
          lines: [
            'What you made: a one-page civic guide',
            'How: researched five official sources, checked dates',
            'Result: shared with a neighbor; attended a board meeting',
          ],
        },
      },
      { say: "In a portfolio, show the guide with private details left off, plus two sentences on what you learned and changed after checking." },
      { say: "In an interview, say it as a short story: the problem, what you did, what you found, what you would do next. Half a minute is plenty." },
      {
        check: {
          ask: 'Which résumé line is the strongest and most honest?',
          replies: ['Expert in all politics', 'Wrote a one-page civic guide using five official sources and shared it with a neighbor', 'Helped with stuff', 'Knows everything about government'],
          right: 1,
          why: 'It says what was made, how, and what happened, with a real number. Vague claims like expert in all politics cannot be checked and make readers doubtful.',
        },
      },
      {
        code: {
          title: 'Write the line and the answer',
          kind: 'write',
          prompt: 'Write one résumé line about your civic guide, then a two-sentence interview answer that starts with the problem. Include at least one real number, such as how many sources or meetings.',
          starter: 'I did a project.',
          tests: [
            { name: 'At least 40 words, at most 110', words: [40, 110] },
            { name: 'Mentions the guide', uses: '\\bguide\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says what you did, with a verb', uses: '\\b(wrote|researched|built|checked|attended|created)\\b', flags: 'i' },
            { name: 'Avoids vague boasting', lacks: '\\b(expert|genius|everything|best ever)\\b', flags: 'i' },
          ],
          hints: [
            'Start the line with a verb: Wrote, Researched, Built or Checked.',
            'Add a number: how many official sources you used, or how many facts you verified.',
          ],
          solution: 'Wrote a one-page civic guide to my city using 5 official sources and verified 12 facts with dated sources. Shared it with a neighbor and attended a school board meeting.\n\nMost people I know cannot find out who represents them or when to vote, so I built a one-page guide. I researched official sites, checked each fact twice, and next I will update it before every election.',
          review: 'The professor looks for a verb-led résumé line with a real number and a short interview answer that follows problem, action, next step.',
          after: 'That is honest, specific and short. It is the kind of line an employer remembers.',
        },
      },
      {
        say: "What next? This class was the doorway. POLS 201 goes deep on American institutions, POLS 202 compares countries, POLS 303 teaches research.",
        board: {
          title: 'Where to go next',
          lines: [
            'Classes: POLS 201 Institutions, POLS 302 Policy',
            'Practice: attend a council or school board meeting monthly',
            'Serve: poll worker, paid or volunteer; ask your county',
            'Keep the guide: update it before every election',
          ],
        },
      },
      { say: "Many county election offices need poll workers each election. It is a way to see voting from inside. Ask your county office, not a rumor." },
      {
        explain: {
          ask: 'In your own words: what did you build in this project, and what did you learn about how government and citizens meet?',
          look: ['guide', 'source', 'official', 'neutral', 'action'],
          model: 'I built a one-page civic guide with my representatives, my election rules, one local issue and an action. I learned that facts need dated, official sources, that a fair summary gives each side its reason, and that taking part is a small step.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish the guide: one page, five parts, sourced, dated, and with private details left off the shared copy.',
      'Take the action you planned, such as a meeting, a short message or helping someone check registration.',
      'Show it with a verb-led résumé line with a real number, a portfolio copy, and a half-minute interview story.',
      'Keep going: attend meetings, consider being a poll worker, and update the guide before each election.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work to show what you can do' },
      { term: 'résumé line', means: 'one short bullet that says what you did and the result' },
      { term: 'poll worker', means: 'a person who helps run voting places on election day' },
      { term: 'public comment', means: 'time set aside for residents to speak at a public meeting' },
    ],
    homework: {
      deed: 'Finish your guide, take your action and write your résumé line',
      how: '1) Check your done list: one page, five parts, every fact sourced and dated. 2) Remove private details from the copy you will share. 3) Take your action, such as attending the meeting or sending a short message. 4) Share the guide with one person. 5) Write a résumé line and a two-sentence interview answer, with a real number. 6) Save the guide and the line together.',
      link: 'https://www.usa.gov/voting',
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
  {
    ask: 'A country holds regular elections, but its main opposition leaders are often jailed. Press and courts are independent. Which test fails most clearly?',
    replies: ['Free voice', 'Independent courts', 'Open contest', 'Limits on rulers'],
    right: 2,
    why: 'If opposition leaders are jailed, the side in power cannot really lose, so the open-contest test fails. The press and courts pass in this case.',
  },
  {
    ask: 'A warrant names a garage and power tools. Officers also open a bedroom drawer and take a laptop. What is the likely result for the laptop?',
    replies: ['It may be excluded, since the search went beyond the warrant', 'It is always allowed, since they were inside already', 'The warrant is void for the tools too', 'It must be returned and the case closed'],
    right: 0,
    why: 'A warrant limits the place and the items. Evidence taken outside those limits can be thrown out, though the lawful finds may still stand.',
  },
  {
    ask: 'First choices: A 40, B 32, C 28. C\'s voters rank next: 22 for B and 6 for A. Under instant runoff, who wins and with how many votes?',
    replies: ['A with 46', 'A with 40', 'B with 32', 'B with 54'],
    right: 3,
    why: 'C is dropped. B gets 32 + 22 = 54 and A gets 40 + 6 = 46. B has a majority and wins.',
  },
  {
    ask: 'Three seats by the D\'Hondt method. Votes: P 50,000, Q 30,000, R 10,000. How many seats does Q win?',
    replies: ['0', '1', '2', '3'],
    right: 1,
    why: 'The biggest three numbers are 50,000 (P), 30,000 (Q) and 25,000 (P). So P wins 2 seats, Q wins 1 and R wins none.',
  },
  {
    ask: 'A constituent\'s passport is late. What can a congressional office do?',
    replies: ['Order the agency to issue it', 'Write a new law the same week', 'Ask the agency for a status update, with her signed privacy release', 'Issue the passport itself'],
    right: 2,
    why: 'Casework means asking the agency for status and a fair answer, with the person\'s permission. The office cannot dictate the result or issue passports.',
  },
  {
    ask: 'Which public records request is the clearest?',
    replies: ['Please send the library\'s 2025 budget as a PDF by email', 'Send everything the city has', 'Why does the city waste money?', 'I demand all the mayor\'s emails'],
    right: 0,
    why: 'It names the record, the year and the format. Broad demands and questions are slow or impossible to fill, and a question is not a record.',
  },
  {
    ask: 'About 18,000 people are expected to vote in a two-candidate race. What is the smallest winning vote count?',
    replies: ['9,000', '8,999', '9,001', '18,001'],
    right: 2,
    why: 'Half of 18,000 is 9,000, and a majority is more than half, so 9,001. Exactly 9,000 would be a tie.',
  },
  {
    ask: 'Option A costs $9,000 once. Option B costs $4,000 a year. Over three years, which is cheaper?',
    replies: ['Option B, since $4,000 is less', 'They cost the same', 'Neither, they cannot be compared', 'Option A, $9,000 against $12,000'],
    right: 3,
    why: 'Over three years B costs 3 × $4,000 = $12,000, while A is still $9,000. Compare costs over the same period.',
  },
  {
    ask: 'You finish your civic guide. Which step best tests whether your issue summary is neutral?',
    replies: ['Add more adjectives', 'Ask someone who sees the issue differently whether it is fair', 'Cut the opposing side', 'Post it online first'],
    right: 1,
    why: 'A fair summary is one both sides would accept. Asking a person who disagrees is a direct test, while adjectives or cutting a side makes it less fair.',
  },
  {
    ask: 'Which sentence belongs in a neutral summary of a fee increase?',
    replies: ['Supporters say it pays for repairs, while opponents say it burdens families.', 'The council\'s reckless fee will ruin families.', 'Only fools would oppose it.', 'It is obviously a good idea.'],
    right: 0,
    why: 'It gives each side its reason without loaded words. The others judge the issue before the reader can decide.',
  },
];
