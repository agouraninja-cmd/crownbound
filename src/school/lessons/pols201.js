// POLS 201 — American Politics & Institutions. Professor Ilhan Barutcu, the
// Council Chamber (the Agora, Highstrand Commons). The Constitution and
// federalism; Congress, the President and the courts; parties, campaigns and
// voting; media, money and public opinion — as an American second course in
// government teaches them. Its stations: 0 the demonstration table (tokens and
// cards), 1 the lectern (Odalys, the debate student, rehearsing), 2 the ballot
// table (the locked ballot box). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pols201-1',
    title: 'The Constitution and federalism',
    minutes: 13,
    goals: [
      'Explain how power is split among branches and between nation and states',
      'Sort a power into national, state or shared, and say what wins in a conflict',
      'Say how the Constitution is amended and work out the numbers',
    ],
    steps: [
      {
        say: 'Welcome back to the Council Chamber. Today is the rulebook: the Constitution, and how it splits power in two different ways.',
        board: {
          title: 'POLS 201 · Lesson 1: The Constitution, federalism',
          lines: [
            'Separation of powers: three branches',
            'Federalism: nation and states',
            'Who wins in a conflict, and how to amend',
          ],
        },
      },
      { say: 'The first government, under the Articles of Confederation in 1781, was too weak. Congress could not tax directly or make states obey.' },
      { say: 'In 1787 the framers wrote a stronger plan. They feared a weak center and a tyrant alike. Their answer: split power, then split it again.' },
      {
        say: 'The first split is across branches. This is separation of powers. Copy it down.',
        board: {
          title: 'Separation of powers',
          lines: [
            'Article I: Congress makes the laws',
            'Article II: the President carries them out',
            'Article III: the courts decide what they mean',
            'Each branch can check the others',
          ],
        },
      },
      { say: 'James Madison explained it in Federalist No. 51: “Ambition must be made to counteract ambition.” Give each branch a reason to guard its own turf.' },
      { say: 'Checks in action: a veto, an override, a Senate vote against a nominee, a court striking down a law. Every branch has a lever.' },
      {
        check: {
          ask: 'Which is Congress checking the President?',
          replies: ['The President vetoes a bill', 'The Senate rejects a Cabinet nominee', 'A court strikes down an executive order', 'The President pardons someone'],
          right: 1,
          why: 'The Senate’s power to confirm or reject nominees is a check on the executive. A veto is the President checking Congress, and a court ruling is the judiciary’s check.',
        },
      },
      {
        say: 'The second split is vertical: federalism. Power is divided between the national government and the fifty states.',
        board: {
          title: 'Federalism',
          lines: [
            'Delegated: powers the Constitution lists for Congress',
            'Reserved: 10th Amendment, left to the states or the people',
            'Concurrent: shared, like taxing and running courts',
            'Supremacy (Art. VI): valid federal law beats state law',
          ],
        },
      },
      { say: 'The Necessary and Proper Clause gives implied powers. In McCulloch v. Maryland, in 1819, Congress could charter a bank and Maryland could not tax it.' },
      { say: 'The Commerce Clause lets Congress regulate trade among the states. Since the 1930s it has covered a lot, though the Court has set some limits.' },
      { say: 'Money is a lever too. Congress cannot order a drinking age, but it can tie highway funds to one. The Court allowed that in South Dakota v. Dole.' },
      {
        check: {
          ask: 'Why is the drinking age 21 in every state when Congress cannot just order it?',
          replies: ['The Constitution sets it at 21', 'Congress ties some highway money to the age', 'Each county set it by vote', 'The President ordered it'],
          right: 1,
          why: 'Since 1984, Congress has withheld part of a state’s federal highway money unless it sets the drinking age at 21. Money lets Congress influence what it cannot directly command.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Whose power is it?',
          at: 0,
          intro: 'Come to the demonstration table. I have tokens marked Nation, State and Both. Place each power where it belongs.',
          steps: [
            {
              do: 'Pick up “Coin money”',
              ask: 'Who may coin money?',
              replies: ['The states', 'The national government', 'Both'],
              right: 1,
              why: 'Article I gives it to Congress, and Article I, Section 10 forbids states from coining money. One national currency makes trade simple.',
            },
            {
              do: 'Pick up “Issue driver’s licenses”',
              ask: 'Who issues licenses?',
              replies: ['The national government', 'The states', 'Neither'],
              right: 1,
              why: 'States license drivers. The federal government sets some standards, like REAL ID, but each state’s office issues the license.',
            },
            {
              do: 'Pick up “Levy taxes”',
              ask: 'Who may tax?',
              replies: ['Only the nation', 'Only the states', 'Both'],
              right: 2,
              why: 'Taxing is a concurrent power. The nation taxes income, and states and cities tax sales and property. Both can tax the same person.',
            },
            {
              do: 'Pick up “Run a public school”',
              see: 'It goes on the State pile. States and local districts run most public schools, though federal grants and civil rights laws still reach them.',
            },
            {
              do: 'Try a state law that conflicts with a valid federal law',
              ask: 'Which wins?',
              replies: ['The state law', 'The federal law', 'Whichever came first'],
              right: 1,
              why: 'The Supremacy Clause in Article VI makes valid federal law the supreme law of the land.',
            },
          ],
          record: 'In your own words: name one power that is national, one that is state and one that is shared.',
          after: 'Most of your daily life, from licenses to schools to taxes, runs on this split between nation and state.',
        },
      },
      { say: 'The 14th Amendment, from 1868, shifted the balance. States must respect due process and equal protection, and most of the Bill of Rights.' },
      {
        say: 'Last, the amendment process. It is hard on purpose. Copy the numbers.',
        board: {
          title: 'How to amend the Constitution',
          lines: [
            'Propose: two-thirds of the House AND the Senate',
            '  (or a convention called by two-thirds of the states)',
            'Ratify: three-fourths of the states',
            'The Bill of Rights, the first ten, were ratified in 1791',
            'There are 27 amendments',
          ],
        },
      },
      {
        solve: {
          title: 'Ratifying an amendment',
          prompt: 'There are 50 states. Three-fourths must ratify an amendment. How many states is that?',
          answer: 38,
          unit: 'states',
          hints: [
            'Three-fourths of 50 is 0.75 × 50.',
            '0.75 × 50 = 37.5. States come in whole numbers, so round up.',
          ],
          solution: '0.75 × 50 = 37.5. You cannot have half a state, and 37 is less than three-fourths, so 38 states must ratify.',
          after: 'Thirty-eight states. That bar is why only twenty-seven amendments have passed in over two centuries.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the two ways power is divided in the Constitution, with one example of each.',
          example: 'Branches: Congress makes laws and the President can veto. Federalism: the nation coins money while states issue driver’s licenses.',
        },
      },
    ],
    recap: [
      'Separation of powers splits government into Congress, the President and the courts, each checking the others.',
      'Federalism splits power between nation and states: delegated, reserved and shared powers. Valid federal law is supreme.',
      'Congress can use implied powers, the Commerce Clause and grant money to reach into areas the states run.',
      'An amendment needs two-thirds of Congress to propose it and three-fourths of the states, 38, to ratify it.',
    ],
    words: [
      { term: 'separation of powers', means: 'dividing government into branches with different jobs' },
      { term: 'checks and balances', means: 'each branch’s power to limit the others' },
      { term: 'federalism', means: 'a system that divides power between a national government and states' },
      { term: 'Supremacy Clause', means: 'Article VI: valid federal law overrides conflicting state law' },
      { term: 'Commerce Clause', means: 'Congress’s power to regulate trade among the states' },
      { term: 'ratify', means: 'to approve formally, as the states do with an amendment' },
    ],
    homework: {
      deed: 'Find which level of government handles three things in your life',
      how: 'Pick three things you used this week, like a road, your license and your school or job rules. For each, look up whether the city, state or federal government is responsible, and write one line each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pols201-2',
    title: 'Congress, the President and the courts',
    minutes: 13,
    goals: [
      'Describe what Congress, the President and the courts can each do',
      'Trace a bill through a veto and an override, with the numbers',
      'Explain judicial review and how a case reaches the Supreme Court',
    ],
    steps: [
      {
        say: 'Last time we saw the plan. Now we look at the three branches at work, one at a time, starting with the one the Constitution lists first.',
        board: {
          title: 'POLS 201 · Lesson 2: The three branches at work',
          lines: [
            'Congress: House, Senate and the power of the purse',
            'The President: executive, veto, appointments',
            'The courts: judicial review',
          ],
        },
      },
      {
        say: 'Congress has two chambers. Know their sizes and terms. These numbers come up all the time.',
        board: {
          title: 'The two chambers',
          lines: [
            'House: 435 members, two-year terms',
            '  seats set by population, counted every ten years',
            'Senate: 100 members, two per state, six-year terms',
            '  a third of seats up every two years',
          ],
        },
      },
      { say: 'Congress’s big powers, in Article I: taxing, spending, coining money, regulating trade, raising armies, declaring war. The purse is the biggest.' },
      {
        say: 'Each chamber also has jobs of its own.',
        board: {
          title: 'Special jobs',
          lines: [
            'House: starts revenue bills, impeaches (a majority)',
            'Senate: confirms nominees; treaties need two-thirds',
            'Senate: tries impeachments; two-thirds to convict',
            'No president has been removed by conviction',
          ],
        },
      },
      {
        check: {
          ask: 'Which chamber approves a treaty, and by how much?',
          replies: ['The House, by a majority', 'The Senate, by two-thirds', 'Both, by a majority', 'The Senate, by a majority'],
          right: 1,
          why: 'Treaties need two-thirds of the senators present. The House has no formal role in approving them.',
        },
      },
      {
        say: 'The President serves four years and is limited to two terms by the 22nd Amendment. The President signs or vetoes bills and names officials.',
        board: {
          title: 'The President',
          lines: [
            'Signs or vetoes bills; Congress can override with two-thirds',
            'Commander in chief, but only Congress declares war',
            'Nominates judges, ambassadors and Cabinet; Senate confirms',
            'Pardons federal crimes; issues executive orders',
          ],
        },
      },
      { say: 'An executive order directs the executive branch. It rests on the Constitution or on a law, and courts can strike it down if it goes beyond them.' },
      { say: 'Much of the real work happens in agencies, the bureaucracy. Congress writes the law, and the agency writes the detailed rules to carry it out.' },
      { say: 'Congress also oversees the executive. Committees hold hearings and can call officials to testify, and the Senate’s vote on a nominee is oversight too.' },
      { say: 'Notice the pull between the branches. Presidents want to act fast, and Congress is slow on purpose. The friction is the design, not a bug.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'A bill meets a veto',
          at: 1,
          intro: 'Come up to the lectern. Odalys will play the President. Walk a bill through the veto, an override and the courts.',
          steps: [
            {
              do: 'Pass the bill',
              see: 'The House passes it 230 to 205 and the Senate 55 to 45. Both are majorities, so it goes to the President.',
            },
            {
              do: 'Hear the veto',
              see: 'Odalys, as the President, writes “I veto this bill” with her objections. It goes back to Congress.',
            },
            {
              do: 'Count the Senate override',
              ask: 'All 100 senators vote. How many votes does an override need?',
              replies: ['51', '60', '67'],
              right: 2,
              why: 'An override needs two-thirds of each chamber. Of 100 senators that is 67. Fifty-one passes a bill, and 60 is for ending a filibuster, a different step.',
            },
            {
              do: 'A business sues over the new law',
              ask: 'It says the law violates the Constitution. Who decides?',
              replies: ['The President', 'The federal courts, through judicial review', 'The Senate leader'],
              right: 1,
              why: 'Courts decide whether a law fits the Constitution. That power, judicial review, goes back to Marbury v. Madison in 1803.',
            },
          ],
          record: 'In your own words: how does a bill become law over a veto?',
          after: 'Notice every branch got a turn. That is the design: no single branch has the last word.',
        },
      },
      {
        say: 'Now the courts. Article III creates a Supreme Court and lets Congress create lower ones. Judges serve for life, during good behavior.',
        board: {
          title: 'The federal courts',
          lines: [
            'District courts: trials',
            'Courts of appeals: review those trials',
            'Supreme Court: nine justices, set by Congress',
            'Judges nominated by the President, confirmed by the Senate',
          ],
        },
      },
      { say: 'In Marbury v. Madison, in 1803, Chief Justice John Marshall said it is the courts’ job to say what the law is. That is judicial review.' },
      { say: 'The Supreme Court gets thousands of petitions a year and hears only a small share. Four justices must agree to take a case. That is the rule of four.' },
      {
        check: {
          ask: 'How does a case usually reach the Supreme Court?',
          replies: ['The President chooses it', 'At least four justices vote to hear it', 'Congress assigns it', 'Any citizen may demand a hearing'],
          right: 1,
          why: 'A losing party petitions the Court. If four of the nine justices agree, the Court takes the case. Most petitions are turned down.',
        },
      },
      {
        solve: {
          title: 'Overriding in the House',
          prompt: 'All 435 House members vote on overriding a veto. Two-thirds are needed. What is the smallest number of votes that does it?',
          answer: 290,
          unit: 'votes',
          hints: [
            'Two-thirds of 435 is 435 × 2 ÷ 3.',
            '435 ÷ 3 = 145, and 145 × 2 = 290.',
          ],
          solution: '435 ÷ 3 = 145. Two-thirds is 2 × 145 = 290. Exactly two-thirds, 290, is enough.',
          after: 'Two hundred ninety. Overrides are rare because they need both chambers to unite against a president.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how each branch can check the other two. Give one example each.',
          look: ['veto', 'override', 'confirm', 'judicial review', 'impeach'],
          model: 'Congress can override a veto, impeach and refuse to confirm. The President can veto and nominate judges. The courts can strike down laws and orders through judicial review.',
        },
      },
    ],
    recap: [
      'The House has 435 members, the Senate 100. Each chamber has special jobs, such as impeaching and confirming.',
      'The President signs or vetoes bills, nominates officials, commands the military and issues executive orders.',
      'An override needs two-thirds of each chamber: 290 of 435 in the House, 67 of 100 in the Senate.',
      'Courts hold the power of judicial review, and the Supreme Court takes a case when four justices agree.',
    ],
    words: [
      { term: 'veto', means: 'the President’s refusal to sign a bill, sending it back to Congress' },
      { term: 'override', means: 'a two-thirds vote in both chambers that makes a bill law despite a veto' },
      { term: 'executive order', means: 'a directive from the President to the executive branch' },
      { term: 'judicial review', means: 'the courts’ power to decide whether a law fits the Constitution' },
      { term: 'impeachment', means: 'the House’s formal charge against an official, tried in the Senate' },
      { term: 'rule of four', means: 'the Supreme Court takes a case when four justices vote to hear it' },
    ],
    homework: {
      deed: 'Look up how your two senators and your House member voted on one bill',
      how: 'Go to congress.gov or your representative’s site. Find one recent bill, then write down how each of your three members voted and one sentence on what the bill does.',
      link: 'https://www.congress.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pols201-3',
    title: 'Parties, campaigns and voting behavior',
    minutes: 13,
    goals: [
      'Explain why the U.S. has two main parties',
      'Trace a candidate from primary to the White House, including the Electoral College',
      'Name the strongest influences on how people vote',
    ],
    steps: [
      {
        say: 'Now the people in the game. Who runs, who votes, and why? We begin with a puzzle: why does America have only two big parties?',
        board: {
          title: 'POLS 201 · Lesson 3: Parties, campaigns, voting',
          lines: [
            'Why two parties',
            'Primaries, the general election and the Electoral College',
            'Why people vote the way they do',
          ],
        },
      },
      {
        say: 'Look at the rules. Most U.S. elections are winner-take-all: one winner a district. Maurice Duverger noticed such rules tend toward two parties.',
        board: {
          title: 'Duverger’s law',
          lines: [
            'One winner per district, most votes wins (plurality)',
            'A third party splits a side and helps the other side win',
            'Voters drift to the two who can win',
            'A tendency, not a law of nature',
          ],
        },
      },
      { say: 'Parties do real jobs: recruit candidates, raise money, give voters a label and organize Congress. Our two main ones are Democrats and Republicans.' },
      { say: 'Every ten years the census recounts the country and states redraw House districts. Usually the legislature draws them, which invites gerrymandering.' },
      { say: 'To win a party’s nomination, a candidate competes in primaries or caucuses. Primary voters are fewer and more partisan than the general electorate.' },
      { say: 'Primaries are open or closed. In a closed one only registered party members vote. In an open one, any voter may pick a ballot. Rules vary by state.' },
      {
        say: 'The presidency is chosen by the Electoral College. Copy the numbers.',
        board: {
          title: 'The Electoral College',
          lines: [
            '538 electors; 270 wins',
            'A state’s electors = its House seats + 2 senators',
            'D.C. has 3 (23rd Amendment)',
            '48 states give all electors to the statewide winner',
            'Maine and Nebraska split some by district',
          ],
        },
      },
      { say: 'So the popular-vote winner can lose. It has happened a handful of times, most recently in 2016. Campaigns focus on closely divided swing states.' },
      {
        check: {
          ask: 'Why do presidential candidates visit swing states so much?',
          replies: ['They are the largest states', 'Winner-take-all makes close states decisive', 'The law requires it', 'They vote first'],
          right: 1,
          why: 'In most states the winner takes all electors. A close state could go either way, so a few thousand votes there can swing the whole election.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'The same votes, two rules',
          at: 2,
          intro: 'Come to the ballot table. The box holds 100 ranked ballots for three candidates. We will count them under two rules.',
          steps: [
            {
              do: 'Count the first choices',
              see: 'You tip out the ballots. Candidate A has 40 first choices, B has 35 and C has 25. Total: 100.',
            },
            {
              do: 'Apply plurality rules',
              ask: 'Under plurality rules, who wins?',
              replies: ['A, with 40 votes', 'B, with 35', 'No one, since no one has a majority'],
              right: 0,
              why: 'Plurality means the most votes, even without a majority. Most U.S. general elections for Congress work this way.',
            },
            {
              do: 'Read C voters’ second choices',
              see: 'Of C’s 25 voters, 20 marked B second and 5 marked A second.',
            },
            {
              do: 'Run a top-two runoff, A against B',
              ask: 'Counting C’s voters for their second choice, who wins?',
              replies: ['A, 45 to 55', 'B, 55 to 45', 'A, 40 to 35'],
              right: 1,
              why: 'A gets 40 + 5 = 45. B gets 35 + 20 = 55. The same voters elect B once a runoff is used. Georgia’s runoffs and ranked-choice voting in some places work on this idea.',
            },
            {
              do: 'Compare the two results',
              ask: 'What does the pair of results show?',
              replies: ['The voting rule can change the winner', 'Voters change their minds in the box', 'The count was wrong'],
              right: 0,
              why: 'Same ballots, different winner. Election rules are not neutral, which is why parties fight over them.',
            },
          ],
          record: 'In your own words: why might a party prefer plurality rules, and why might its rival prefer a runoff?',
          after: 'The rule decides who wins as surely as the voters do. Remember this when you see a fight over election law.',
        },
      },
      {
        say: 'Now voters. What best predicts a vote? Not issues, mostly. Party identification, a lasting loyalty, usually comes first.',
        board: {
          title: 'What shapes the vote',
          lines: [
            'Party identification: the strongest single clue',
            'The economy: voters reward or punish those in office',
            'Incumbency: sitting officeholders usually have an edge',
            'The candidate, the issues and the campaign matter at the margin',
          ],
        },
      },
      { say: 'Why do independents matter if loyalties are strong? Many “independents” lean to a party, but the true swing voters are few and heavily courted.' },
      { say: 'This is retrospective voting. Voters judge the record. In midterm elections the President’s party usually loses House seats, partly for this reason.' },
      { say: 'Turnout matters too. Older, more educated, higher-income people vote more. About two-thirds of eligible voters voted in 2020; midterms, about half.' },
      {
        solve: {
          title: 'What a candidate needs',
          prompt: 'With all 538 electoral votes in play, a candidate has 226 and her rival 235. Seventy-seven remain. How many of the 77 must she win to reach 270?',
          answer: 44,
          unit: 'electoral votes',
          hints: [
            'She needs 270 in total, and she has 226.',
            '270 − 226 = 44. Check that 44 is no more than the 77 left.',
          ],
          solution: 'She needs 270 − 226 = 44 more. There are 77 left, so it is possible. Her rival needs 270 − 235 = 35, a smaller number, so he has the easier road.',
          after: 'Forty-four of seventy-seven. Notice her rival needs fewer. That is how campaigns read the map.',
        },
      },
      {
        check: {
          ask: 'A voter has voted for one party all her life and says “I vote for the person.” What do studies usually find?',
          replies: ['She is right; party does not matter', 'Her loyalty to the party probably still guides most of her choices', 'She will vote for the other party next time', 'She will not vote'],
          right: 1,
          why: 'Party identification is the most reliable predictor, even for people who say they pick the person. Habit and group loyalty are strong.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does plurality voting favor two parties, and what could change that?',
          example: 'With one winner per district, a small party splits a side’s vote, so voters pick between the two big ones. A runoff or ranked choice would lessen that.',
        },
      },
    ],
    recap: [
      'Winner-take-all districts tend to produce two main parties (Duverger’s law).',
      'A candidate wins a party’s nomination in primaries, then the presidency with 270 of 538 electoral votes.',
      'The election rule can change the winner: plurality, runoff and ranked choice can produce different results.',
      'Party identification is the strongest predictor of a vote, followed by the economy and incumbency.',
    ],
    words: [
      { term: 'plurality', means: 'the most votes, even if not a majority' },
      { term: 'primary', means: 'an election in which a party chooses its nominee' },
      { term: 'Electoral College', means: 'the 538 electors who formally choose the President; 270 wins' },
      { term: 'swing state', means: 'a state both parties have a real chance of winning' },
      { term: 'party identification', means: 'a voter’s lasting loyalty to a party' },
      { term: 'retrospective voting', means: 'judging candidates by the record of those in office' },
    ],
    homework: {
      deed: 'Find your state’s voter registration deadline and your next election',
      how: 'Go to vote.gov, choose your state and write down: how to register, the deadline, whether primaries are open or closed, and the date of the next election.',
      link: 'https://vote.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pols201-4',
    title: 'Media, money and public opinion',
    minutes: 13,
    goals: [
      'Explain how the media shapes what people think about',
      'Read a poll’s margin of error and judge its sample',
      'Judge a claim about money in politics against the facts and rules',
    ],
    steps: [
      {
        say: 'Last lesson. Between voters and government stand three forces: the media, public opinion and money. Each is easy to talk about and hard to judge well.',
        board: {
          title: 'POLS 201 · Lesson 4: Media, money, opinion',
          lines: [
            'How the media shapes the agenda',
            'Polls and their limits',
            'Money: the rules, and how to judge a claim',
          ],
        },
      },
      { say: 'Start with the media. Editors cannot cover everything, so they choose. That choosing is called gatekeeping, and it shapes what the public sees.' },
      {
        say: 'Researchers describe three effects. Copy them.',
        board: {
          title: 'Three media effects',
          lines: [
            'Gatekeeping: choosing what becomes news',
            'Agenda setting: telling people what to think ABOUT',
            'Framing: how a story is told changes how it is read',
            'Selective exposure: people pick sources they already agree with',
          ],
        },
      },
      { say: 'Each outlet also has a market. Stories that get clicks and shares get more attention, which can reward the dramatic over the important.' },
      { say: 'Social media changed the picture. Anyone can publish, and algorithms feed people more of what they already click. Local newsrooms have also shrunk.' },
      {
        check: {
          ask: 'A channel covers one crime story all week and ignores a budget vote. Which effect is this?',
          replies: ['Framing', 'Agenda setting', 'Selective exposure', 'Retrospective voting'],
          right: 1,
          why: 'Agenda setting is about which topics get attention, so the public thinks that story matters most. Framing would be how the story is told.',
        },
      },
      { say: 'Now public opinion, which pollsters measure with samples. A random sample gives every person in the group an equal chance to be chosen.' },
      {
        say: 'A poll comes with a margin of error. Here is the rule of thumb. Copy it.',
        board: {
          title: 'Margin of error',
          lines: [
            'Roughly 1 ÷ √n, for a random sample of n people',
            'n = 1,000: about ±3 points',
            'n = 400: about ±5 points',
            'Four times the sample halves the margin',
          ],
        },
      },
      { say: 'Opinion is often steadier than headlines suggest. On many issues, answers shift little for years, but the wording of a question can move them a lot.' },
      { say: 'The margin covers only random sampling. It does not cover loaded questions, people who do not answer, or a poor guess at who will vote.' },
      {
        lab: {
          title: 'Reading a poll',
          at: 0,
          intro: 'Come to the demonstration table. A poll sheet is laid out here. Read it the way a campaign staffer would.',
          steps: [
            {
              do: 'Read the headline numbers',
              see: 'Candidate A 52%, Candidate B 48%. The note reads: “Random sample of 600 likely voters, margin of error about ±4 points.”',
            },
            {
              do: 'Judge the lead',
              ask: 'What is the fair reading of A’s lead?',
              replies: ['A is clearly ahead', 'Too close to call: the lead is within the margin of error', 'B is actually ahead'],
              right: 1,
              why: 'A’s share could really be 48 and B’s 52, within the margin. The error on the gap itself is about twice as large, so a 4-point lead cannot show who is ahead.',
            },
            {
              do: 'Read the question wording',
              see: 'The sheet shows: “Do you support Candidate A’s plan to protect your family’s future?” A fair poll would ask the question without loaded words.',
            },
            {
              do: 'Decide what to trust',
              ask: 'What is the weakest part of this poll?',
              replies: ['The sample is random', 'The loaded question wording', 'The margin of error is stated'],
              right: 1,
              why: 'Wording can push answers. A good poll uses neutral words, tells you the sample and margin, and ideally the dates and the pollster.',
            },
          ],
          record: 'In your own words: three things to check before you trust a poll.',
          after: 'Good habit. Check the sample, the wording and the margin before you quote a poll.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now money. In Buckley v. Valeo, in 1976, the Court held that spending is protected speech and can’t be capped, though gifts to candidates can.',
        board: {
          title: 'Money in politics: the rules',
          lines: [
            'Gifts to candidates are capped (adjusted every two years)',
            'Citizens United (2010): independent spending is not capped',
            'Super PACs: unlimited, but may not coordinate with a campaign',
            'Some groups need not name their donors (“dark money”)',
          ],
        },
      },
      { say: 'Many assume money buys votes. The evidence is mixed. Donors often give to candidates who already agree with them, and to likely winners.' },
      { say: 'Money seems to matter most for unknown challengers, who need it to be heard. Bribery, pay for an official act, is a crime; a donation alone is not.' },
      {
        check: {
          ask: 'A super PAC runs ads praising a candidate and tells the campaign its plan. What rule does it break?',
          replies: ['None; super PACs can do anything', 'The ban on coordinating with the campaign', 'The cap on spending', 'The ban on advertising'],
          right: 1,
          why: 'Super PACs may spend without limit but must act independently. Sharing plans with the campaign is coordination, which turns spending into a limited gift.',
        },
      },
      {
        solve: {
          title: 'A poll’s margin of error',
          prompt: 'A random poll surveys 400 people. Using the rule of thumb 1 ÷ √n, what is its margin of error in percentage points?',
          answer: 5,
          unit: 'points',
          hints: [
            'The square root of 400 is 20.',
            '1 ÷ 20 = 0.05, which is 5 percentage points.',
          ],
          solution: '√400 = 20. 1 ÷ 20 = 0.05, so the margin is about ±5 percentage points.',
          after: 'Five points. To cut the margin in half you would need a sample four times as large.',
        },
      },
      {
        code: {
          title: 'Judge a claim about money',
          kind: 'write',
          prompt: 'A flyer says: “Senator Hale took $2 million from oil PACs, so she cannot be trusted.” In four to nine sentences, say what you would check before believing it.',
          starter: 'That flyer proves she is corrupt.',
          tests: [
            { name: 'Between 50 and 170 words', words: [50, 170] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Asks for the source or the records', uses: '\\b(source|records?|filings?|data|FEC)\\b', flags: 'i' },
            { name: 'Looks at the share of her total money', uses: '\\b(percent|share|fraction|total|out of)\\b', flags: 'i' },
            { name: 'Looks at votes or actions', uses: '\\b(vote|votes|voted|bill|bills)\\b', flags: 'i' },
            { name: 'Does not treat the claim as proven', lacks: '\\b(proves (she|that|her)|clearly corrupt)\\b', flags: 'i' },
          ],
          hints: [
            'Where did the number come from? Federal filings are public.',
            'Is $2 million a big share of everything she raised? And did her votes change?',
          ],
          solution: 'First I would check the source of the number, because campaign finance filings are public records. Then I would ask how much $2 million is out of her total fundraising, since a small share tells a different story than a big one. I would also check whether the money came from a PAC or from individual employees. Next I would look at her votes on energy bills. If she voted against her past views after the money arrived, that would be a clue. If she always voted that way, the donors may simply support her. Donations alone do not prove she was bought.',
          review: 'Look for the source of the number, the share of her total money, the PAC type, her actual votes or actions, and caution about calling a correlation corruption.',
          after: 'That is the habit that matters: find the number, find the share and look at what the official did.',
        },
      },
      {
        explain: {
          ask: 'Explain why a poll’s margin of error does not cover every way a poll can be wrong.',
          look: ['sampling', 'wording', 'nonresponse', 'likely voters', 'random'],
          model: 'The margin of error only measures chance in a random sample. A poll can still be wrong from loaded wording, from people who do not answer, or from guessing wrong about who will vote.',
        },
      },
    ],
    recap: [
      'The media shapes politics through gatekeeping, agenda setting and framing. People also choose sources that agree with them.',
      'A poll’s margin of error is about 1 ÷ √n. It covers sampling chance but not bad wording or who answers.',
      'Under Buckley and Citizens United, gifts are limited but independent spending is not. Super PACs cannot coordinate.',
      'To judge a claim about money, check the source, the share of the total, and what the official actually did.',
    ],
    words: [
      { term: 'agenda setting', means: 'the media’s power to shape which issues the public thinks about' },
      { term: 'framing', means: 'the way a story is told, which shapes how people read it' },
      { term: 'margin of error', means: 'the range within which a poll’s result likely holds, from random sampling' },
      { term: 'random sample', means: 'a sample in which everyone has an equal chance of being picked' },
      { term: 'super PAC', means: 'a group that can spend without limit on politics, but not coordinate with a campaign' },
      { term: 'dark money', means: 'political spending by groups that need not reveal their donors' },
    ],
    homework: {
      deed: 'Look up one candidate’s donors on OpenSecrets or the FEC site',
      how: 'Pick a member of Congress or a candidate you know. On opensecrets.org or fec.gov, find their top donors and what share of their total comes from small donors, PACs and individuals. Write four lines.',
      link: 'https://www.opensecrets.org',
    },
  },
  // ─────────────────────────────────────────────── Lesson 5
  {
    id: 'pols201-5',
    title: 'Counting votes: from bill to law',
    minutes: 12,
    goals: [
      'State the exact vote each step of the lawmaking process needs',
      'Work out a threshold when seats are empty or members are absent',
      'Read a roll call and say whether it passed, failed or stalled',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned the rules. Now you use them on real numbers, the way a staffer counting votes does.',
        board: {
          title: 'POLS 201 · Lesson 5: Counting votes',
          lines: [
            'The numbers: 435, 100, 218, 51, 290, 67, 60',
            'Absences and vacancies change the math',
            'Reading a roll call',
          ],
        },
      },
      { say: 'Every office keeps a whip count: a list of who will vote yes, no or maybe. The job is arithmetic plus knowing which threshold applies.' },
      {
        say: 'Here are the numbers. Copy them. You should know them without looking.',
        board: {
          title: 'The numbers to know',
          lines: [
            'House: 435 voting members; a majority of all is 218',
            'Senate: 100; a majority of all is 51, and the VP breaks ties',
            'Two-thirds of all: House 290, Senate 67',
            'Cloture, to end a Senate filibuster: 60 senators',
            'Reconciliation (budget bills only): 51, no filibuster',
          ],
        },
      },
      { say: 'Now the catch. Most votes need a majority of those voting, not of all members. If some are absent or seats are empty, the bar drops.' },
      {
        say: 'Override votes work the same way: two-thirds of those present and voting. If 400 House members vote, two-thirds is 266.7, so you need 267.',
        board: {
          title: 'Thresholds when not everyone votes',
          lines: [
            'Simple majority: more than half of those voting',
            'Two-thirds: multiply voters by 2/3, then round UP',
            '400 voting: 400 × 2/3 = 266.7, so 267',
            'Rounding down is the classic mistake',
          ],
        },
      },
      {
        check: {
          ask: 'Four senators are absent, so 96 vote on a veto override. How many yes votes are needed?',
          replies: ['67', '61', '64', '49'],
          right: 2,
          why: 'Two-thirds of 96 is exactly 64. The famous 67 only applies when all 100 senators vote.',
        },
      },
      { say: 'Reconciliation is narrow. It covers taxes and spending, and the Senate’s parliamentarian can strike anything that is not budget policy.' },
      {
        say: 'The Senate adds a twist. Most bills face a filibuster, so they need 60 votes to end debate, called cloture, and then a simple majority to pass.',
        board: {
          title: 'A bill with 55 supporters in the Senate',
          lines: [
            '55 yes, 45 no on the bill itself: it would pass',
            'But debate first needs cloture: 60 votes',
            '55 is five short, so the minority can block it',
            'Exception: budget reconciliation needs only 51',
          ],
        },
      },
      {
        solve: {
          title: 'A House with empty seats',
          prompt: 'The House has 3 vacancies, so 432 members can vote. All 432 vote on an ordinary bill. How many yes votes make a majority?',
          answer: 217,
          unit: 'votes',
          hints: [
            'Half of 432 is 216. A majority is more than half.',
            'More than 216 means 217.',
          ],
          solution: 'Half of 432 is 216. A majority needs more than half, so 217. With all 435 seated it would be 218.',
          after: 'Right. Vacancies and absences move the number, so always ask who is actually voting.',
        },
      },
      { say: 'A vacancy is an empty seat, from a resignation or death, until a special election. An absence is different: the member is simply not voting.' },
      {
        check: {
          ask: 'A regular bill ties 50 to 50 in the Senate. Who can break the tie?',
          replies: ['The Vice President', 'The Senate majority leader', 'The Chief Justice', 'The Speaker of the House'],
          right: 0,
          why: 'The Constitution makes the Vice President the Senate’s president, with a vote only to break a tie. If nobody breaks it, the measure fails.',
        },
      },
      { say: 'Watch for three traps: mixing the House and Senate numbers, forgetting that a veto override is two-thirds and not a majority, and rounding down.' },
      { say: 'Staffers watch the exact margin. With 430 voting, 286 yes votes fall one short of the 287 needed, so a single member can decide the outcome.' },
      { say: 'Hold on to this habit: write the threshold next to the count before you say whether a vote passed. It stops most errors.' },
      { say: 'Now go to the ballot table. I have roll call tallies for you to read, like the ones the Clerk of the House posts after every vote.' },
      {
        lab: {
          title: 'Reading roll calls',
          at: 2,
          intro: 'Come to the ballot table. Four tallies are laid out. Decide for each one what happened.',
          steps: [
            {
              do: 'Read the first tally',
              ask: 'Ordinary House bill: 228 yes, 205 no, 2 not voting. What happened?',
              replies: ['It passed, a majority of those voting', 'It failed, it needs 290', 'It failed, it needs 60', 'It is a tie'],
              right: 0,
              why: 'An ordinary bill needs a majority of those voting. 228 beats 205, so it passed.',
            },
            {
              do: 'Read the veto override tally',
              ask: 'House override: 280 yes, 150 no, 430 voting. Does it succeed?',
              replies: ['Yes, 280 is a majority', 'No, it needs 287', 'No, it always needs 290', 'Yes, it is over 200'],
              right: 1,
              why: 'Two-thirds of 430 is 286.7, so 287. The 290 figure only applies if all 435 vote. 280 falls short.',
            },
            {
              do: 'Read the cloture tally',
              ask: 'Senate cloture vote on a bill: 59 yes, 41 no. What happens?',
              replies: ['Debate ends and the bill passes', 'Debate ends, a vote follows', 'Debate continues, one vote short', 'The Vice President breaks a tie'],
              right: 2,
              why: 'Cloture needs 60 of the 100 senators. 59 is one short, so the filibuster holds.',
            },
            {
              do: 'Read the Senate override tally',
              see: 'Senate override, all 100 voting: 66 yes, 34 no. Two-thirds of 100 is 66.7, so 67 were needed. The veto stands by a single vote.',
            },
          ],
          record: 'In your own words: why does one vote short matter so much in a Senate override?',
          after: 'You just did what every whip does. Same numbers, every session, with real consequences.',
        },
      },
      { say: 'Back at your desk. One more thing: always check your own work by recomputing from the totals. Yes plus no plus not voting must equal who was present.' },
      {
        explain: {
          ask: 'Explain how a bill with 55 supporters in the Senate can fail, and one way it could still pass.',
          look: ['cloture', '60', 'filibuster', 'reconciliation', 'majority'],
          model: 'The minority can filibuster, and ending debate takes cloture, 60 votes. With 55 the bill is five short. It could pass if a few more join, or if it is budget reconciliation, which needs only 51.',
        },
      },
      { pause: 'Any questions? Ask about any threshold or tally we used today.' },
    ],
    recap: [
      'Know the numbers: 435, 100, 218, 51, 290, 67 and 60 for cloture.',
      'Thresholds depend on who is voting. Compute from the votes cast, and round two-thirds up.',
      'Most Senate bills need 60 to end debate. Reconciliation is the budget exception at 51.',
      'Check a roll call by adding yes, no and not voting back to the total.',
    ],
    words: [
      { term: 'whip count', means: 'a list of how each member is expected to vote' },
      { term: 'roll call vote', means: 'a vote where each member’s name and vote is recorded' },
      { term: 'quorum', means: 'the number of members who must be present to do business, a majority' },
      { term: 'cloture', means: 'the Senate vote, usually 60, that ends a filibuster' },
      { term: 'reconciliation', means: 'a budget process in the Senate that needs only 51 votes' },
    ],
    homework: {
      deed: 'Make a vote-count sheet for one real roll call vote',
      how: '1. Go to the Clerk of the House votes page, or senate.gov roll call votes. 2. Pick one recent roll call. 3. Write yes, no, not voting and the total. 4. Write which threshold applied and whether it passed. 5. Recompute the threshold yourself and check it matches.',
      link: 'https://clerk.house.gov/Votes',
    },
  },

  // ─────────────────────────────────────────────── Lesson 6
  {
    id: 'pols201-6',
    title: 'Briefing a Supreme Court case',
    minutes: 13,
    goals: [
      'Split a court opinion into facts, question, holding and reasoning',
      'Tell a holding, which binds, from a dissent, which does not',
      'Write a short, accurate case brief',
    ],
    steps: [
      {
        say: 'Reading a court case is a skill. Lawyers, judges, reporters and staffers all use the same habit: they brief it. Today you practice it.',
        board: {
          title: 'POLS 201 · Lesson 6: Briefing a case',
          lines: [
            'Facts · Question · Holding · Reasoning',
            'Holding versus dissent',
            'Case study: Tinker v. Des Moines',
          ],
        },
      },
      { say: 'A word of warning. Lawyers also call the argument they file in court a brief. Here, a brief is a short study summary you write for yourself.' },
      { say: 'Why brief at all? An opinion can run fifty pages. A brief puts the answer, the rule and the reasoning on one page you can use months later.' },
      {
        say: 'A good brief has four parts. Copy them down.',
        board: {
          title: 'The four parts of a case brief',
          lines: [
            'Facts: who did what, what happened, who sued',
            'Question: the yes or no issue the court must answer',
            'Holding: the answer, as a rule',
            'Reasoning: why the court said so',
          ],
        },
      },
      { say: 'Keep facts to what the court states, with no opinions of your own. Phrase the question so the answer is yes or no, like “Does X violate Y?”' },
      {
        say: 'In December 1965, Des Moines students wore black armbands to protest the Vietnam War. Schools had banned them. They were suspended.',
        board: {
          title: 'Tinker v. Des Moines (1969): facts',
          lines: [
            'December 1965: students wear black armbands to class',
            'It is a silent protest of the Vietnam War',
            'Schools ban armbands ahead of time',
            'Students are suspended; their families sue',
          ],
        },
      },
      { say: 'The question: does the First Amendment protect a student’s silent, symbolic protest at a public school?' },
      {
        say: 'The Court said yes, 7 to 2. Schools may limit student speech only if it would materially disrupt school work or discipline, or invade others’ rights.',
        board: {
          title: 'Tinker: holding and reasoning',
          lines: [
            'Holding: yes, 7–2; the speech was protected',
            'Rule: a school needs real disruption to limit speech',
            'Reasoning: the armbands caused no disruption',
            'Fear of controversy alone is not enough',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the HOLDING in Tinker?',
          replies: [
            'Students wore armbands to protest a war',
            'Does the First Amendment protect silent protest in school?',
            'Schools need real disruption to limit student speech',
            'The school feared the armbands might cause trouble',
          ],
          right: 2,
          why: 'The holding is the rule the Court announced. The first reply is a fact, the second is the question, and the last is part of the school’s argument.',
        },
      },
      { say: 'A holding binds lower courts. A dissent is a judge who disagreed, and a concurrence agrees with the result for other reasons. Neither one is the rule.' },
      { say: 'Law keeps growing. Later cases narrowed Tinker: Bethel in 1986 on lewd speech, Morse in 2007 on a drug banner, Mahanoy in 2021 on off-campus posts.' },
      { say: 'Notice what the Court did not say. Students do not have unlimited speech at school. Schools may still stop speech that truly disrupts.' },
      {
        check: {
          ask: 'A justice writes a dissent in a 7 to 2 case. What is its legal effect?',
          replies: ['It binds lower courts', 'It becomes law in two states', 'It reverses the decision', 'It is not binding, but can influence later cases'],
          right: 3,
          why: 'Only the majority opinion’s holding binds. A dissent can still matter, since later courts sometimes adopt its arguments.',
        },
      },
      { say: 'Your turn to sort. Odalys is rehearsing a debate at the lectern and is using these same four parts. Go and help her sort statements.' },
      {
        lab: {
          title: 'Sorting a case into its parts',
          at: 1,
          intro: 'Come to the lectern. Odalys has strips of paper from a case about a school locker search. Sort each into its part.',
          steps: [
            {
              do: 'Read strip one',
              ask: '“A principal searched a student’s locker after a tip.” Which part?',
              replies: ['Facts', 'Question', 'Holding', 'Reasoning'],
              right: 0,
              why: 'It tells what happened, with no rule or argument in it. That makes it a fact.',
            },
            {
              do: 'Read strip two',
              ask: '“Did the search violate the Fourth Amendment?” Which part?',
              replies: ['Facts', 'Question', 'Holding', 'Reasoning'],
              right: 1,
              why: 'It is a yes or no issue the court must decide. That is the question.',
            },
            {
              do: 'Read strip three',
              ask: '“Because the tip was specific, the search was reasonable.” Which part?',
              replies: ['Facts', 'Question', 'Holding', 'Reasoning'],
              right: 3,
              why: 'It starts with “because” and says why. That is reasoning.',
            },
            {
              do: 'Read strip four',
              see: '“A school may search a student’s locker when it has reasonable grounds to suspect a violation.” That one is the holding: the answer stated as a rule others can use.',
            },
          ],
          record: 'In your own words: how do you tell a holding from reasoning?',
          after: 'Good sorting. If you can do that, you can read any opinion without drowning in it.',
        },
      },
      {
        code: {
          title: 'Brief Tinker in four parts',
          kind: 'write',
          prompt: 'Write a short brief of Tinker v. Des Moines using the labels Facts, Question, Holding and Reasoning. Use the First Amendment and say the vote. State what the Court said, not your opinion.',
          starter: 'Facts:\n\nQuestion:\n\nHolding:\n\nReasoning:',
          tests: [
            { name: 'has all four labels', count: '(Facts|Question|Holding|Reasoning):', min: 4 },
            { name: 'names the armbands', uses: 'armband' },
            { name: 'names the First Amendment', uses: 'First Amendment', flags: 'i' },
            { name: 'gives the 7–2 vote', uses: '7\\s*(to|–|-)\\s*2' },
            { name: 'keeps your own opinion out', lacks: '\\bI (think|believe|feel)\\b', flags: 'i' },
            { name: 'about 60 to 170 words', words: [60, 170] },
          ],
          hints: [
            'Start each paragraph with its label and a colon, like “Facts:”.',
            'Facts: students wore black armbands to protest the Vietnam War and were suspended.',
            'Holding: the Court ruled 7 to 2 that the armbands were protected unless they caused real disruption.',
          ],
          solution: 'Facts: In 1965, students in Des Moines wore black armbands to protest the Vietnam War. Their schools had banned the armbands, and the students were suspended.\n\nQuestion: Does the First Amendment protect a student’s silent, symbolic protest at a public school?\n\nHolding: Yes. The Court ruled 7 to 2 that a school may limit student speech only if it would materially disrupt school work or discipline.\n\nReasoning: The armbands caused no disruption, and a fear of controversy alone was not enough to justify banning them.',
          review: 'Each part is in its own label and keeps to the right job: facts are events, the question is yes or no, the holding is a rule, the reasoning says why.',
          after: 'That is a real brief. Law students write hundreds of these.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a holding matter more than a dissent when a lower court decides a case?',
          example: 'Lower courts must follow the holding. A dissent only shows a disagreement and does not bind anyone.',
        },
      },
      { pause: 'Any questions about briefing, or about how a case becomes precedent?' },
    ],
    recap: [
      'A brief has four parts: facts, question, holding and reasoning.',
      'The holding is the rule that binds lower courts. A dissent or a concurrence does not.',
      'Tinker held that schools need real disruption to limit student speech, and later cases have narrowed it.',
      'Keep facts neutral, write the question as yes or no, and leave your opinion out.',
    ],
    words: [
      { term: 'holding', means: 'the rule of law a court announces to decide a case' },
      { term: 'precedent', means: 'an earlier decision that courts follow in similar cases' },
      { term: 'dissent', means: 'an opinion by a judge who disagrees with the majority' },
      { term: 'concurrence', means: 'an opinion that agrees with the result for different reasons' },
      { term: 'case brief', means: 'a short study summary of a case’s facts, question, holding and reasoning' },
    ],
    homework: {
      deed: 'Brief one real Supreme Court case in four parts',
      how: '1. Go to Oyez and choose a landmark case with a short summary, such as Marbury v. Madison or Gideon v. Wainwright. 2. Read the facts and the conclusion. 3. Write a half-page brief with Facts, Question, Holding and Reasoning. 4. Check that the question is a yes or no.',
      link: 'https://www.oyez.org',
    },
  },

  // ─────────────────────────────────────────────── Lesson 7
  {
    id: 'pols201-7',
    title: 'Elections by the numbers',
    minutes: 13,
    goals: [
      'Work out a state’s electors and what a candidate needs from toss-ups',
      'Show how district lines turn the same votes into different seats',
      'Tell turnout of registered voters from turnout of eligible voters',
    ],
    steps: [
      {
        say: 'Election night is arithmetic. Today you practice the math behind it: electors, district lines and turnout.',
        board: {
          title: 'POLS 201 · Lesson 7: Elections by the numbers',
          lines: [
            'Electors: House seats plus two',
            'Packing, cracking and seats',
            'Two kinds of turnout',
          ],
        },
      },
      {
        say: 'Each state’s electoral votes equal its House seats plus its two senators. DC gets three. That is how 435 plus 100 plus 3 makes 538.',
        board: {
          title: 'Counting electors',
          lines: [
            'Electors = House seats + 2 senators',
            'DC has 3 (23rd Amendment)',
            '435 + 100 + 3 = 538 in all; 270 wins',
            'Most states are winner-take-all',
            'Maine and Nebraska split by district',
          ],
        },
      },
      { say: 'The House has been capped at 435 seats by a 1929 law. After each census, seats are redistributed by population. Every state keeps at least one.' },
      {
        solve: {
          title: 'Electors for one state',
          prompt: 'After the census a state has 9 seats in the House. How many electoral votes does it have?',
          answer: 11,
          unit: 'electoral votes',
          hints: [
            'Electors equal House seats plus senators.',
            'Every state has two senators.',
          ],
          solution: '9 House seats + 2 senators = 11 electoral votes.',
          after: 'Eleven. Small states get a boost because every state has two senators.',
        },
      },
      { say: 'Winner-take-all matters. A candidate who wins a state by one vote gets all its electors, so campaigns spend their time where the race is close.' },
      {
        say: 'Now a map problem. Campaign staffers do this all night: add up the safe states, then see which toss-ups are needed.',
        board: {
          title: 'Reading a map',
          lines: [
            'Safe votes: the states already counted',
            'Need: 270 minus safe votes',
            'List the toss-ups; find which combinations reach it',
          ],
        },
      },
      {
        solve: {
          title: 'The toss-ups she needs',
          prompt: 'A candidate has 226 safe electoral votes. Three toss-up states are worth 19, 16 and 10. How many of the three must she win to reach 270?',
          answer: 3,
          unit: 'states',
          hints: [
            'She needs 270 − 226 = 44 more votes.',
            'The best two toss-ups, 19 and 16, give 35. Is that enough?',
          ],
          solution: 'She needs 44 more. 19 + 16 = 35, which is not enough, and the three together give 45. She must win all three.',
          after: 'All three. That is how one narrow state decides a whole election.',
        },
      },
      { say: 'Notice the method: subtract, list the options, test the combinations. A campaign analyst does the same on election night with many more states.' },
      {
        check: {
          ask: 'Why does a state’s electoral vote count include 2 beyond its House seats?',
          replies: ['Two for the governor', 'Two for its largest cities', 'Two for its senators', 'Two for the state capital'],
          right: 2,
          why: 'Every state has two senators, so it gets those two electors plus one for each House seat.',
        },
      },
      {
        say: 'District lines matter too. In most states the legislature draws them, in a few a commission does. Districts must hold nearly equal numbers of people.',
        board: {
          title: 'Packing and cracking',
          lines: [
            'Packing: cram one side’s voters into a few districts',
            'Cracking: split a side’s voters across many',
            'Same votes, different seats',
            'Federal courts: no ruling on partisan lines (2019)',
          ],
        },
      },
      { say: 'Packing wastes votes. A district won 90 to 10 uses far more votes than it needed to win, so most of the winner’s votes there help nobody elsewhere.' },
      { say: 'In 2019, in Rucho v. Common Cause, the Supreme Court held that federal courts will not decide partisan gerrymandering claims. State courts still can.' },
      { say: 'Racial gerrymandering is separate. The Voting Rights Act and the Constitution limit lines that dilute minority votes, and courts hear those claims.' },
      {
        solve: {
          title: 'Seats from a minority of votes',
          prompt: 'A state has 100 voters in 5 districts of 20. Red has 40 voters and Blue has 60. A district is won by whoever has more voters in it. What is the most seats Red can win with perfect lines?',
          answer: 3,
          unit: 'seats',
          hints: [
            'To win a district of 20, Red needs 11 voters.',
            'Red has 40. How many districts can 11 voters each fill?',
          ],
          solution: 'Red needs 11 per winning district. 3 × 11 = 33, and 4 × 11 = 44 is more than 40. So Red can win 3 districts, packing its 7 spare voters into losing ones.',
          after: 'Three of five seats on 40 percent of the vote. That is why lines matter.',
        },
      },
      { say: 'Redistricting normally follows each census. A court can order a redraw sooner, and some legislatures have redrawn mid-decade.' },
      {
        check: {
          ask: 'A party’s voters are spread so that they are a minority in every district. What is that technique?',
          replies: ['Cracking', 'Packing', 'Apportionment', 'Canvassing'],
          right: 0,
          why: 'Cracking splits a group’s voters across many districts so they never reach a majority. Packing does the opposite.',
        },
      },
      { say: 'Last, turnout. Two numbers get called turnout, and they are different. Always ask which one someone means.' },
      { say: 'In most states you must register first, so the gap between registered and eligible is people who could vote but had not signed up. Check your state.' },
      {
        lab: {
          title: 'Turnout at the ballot table',
          at: 2,
          intro: 'Come to the ballot table. A county clerk left a sheet. 80,000 are registered, 100,000 are eligible, and 52,000 voted.',
          steps: [
            {
              do: 'Compute turnout of registered voters',
              ask: '52,000 of 80,000 registered voted. What is the rate?',
              replies: ['52 percent', '35 percent', '80 percent', '65 percent'],
              right: 3,
              why: '52,000 divided by 80,000 is 0.65, or 65 percent.',
            },
            {
              do: 'Compute turnout of eligible voters',
              ask: '52,000 of 100,000 eligible voted. What is the rate?',
              replies: ['65 percent', '52 percent', '48 percent', '152 percent'],
              right: 1,
              why: '52,000 divided by 100,000 is 52 percent. It is lower because 20,000 eligible people never registered.',
            },
            {
              do: 'Compare the two numbers',
              see: 'The same election is 65 percent or 52 percent, depending on the denominator. A candidate boasting “record turnout” may be choosing the bigger one.',
            },
            {
              do: 'Read the district map on the wall',
              ask: 'One district is odd, long and thin, and joins distant towns. What does that suggest?',
              replies: ['Nothing at all', 'A federal mandate', 'A census error', 'Lines may be drawn for advantage'],
              right: 3,
              why: 'Strange shapes can be a warning sign, but only a sign. Check who drew the lines and the vote results before you decide.',
            },
          ],
          record: 'In your own words: why should you ask what denominator a turnout number uses?',
          after: 'Good habit. Numbers in politics are often true and still misleading until you know what they divide by.',
        },
      },
      {
        explain: {
          ask: 'Explain how the same votes can give a party a different number of seats depending on district lines.',
          look: ['packing', 'cracking', 'districts', 'majority', 'seats'],
          model: 'Packing puts one side’s voters into a few districts they win by a lot, and cracking spreads them so they lose many by a little. With the same votes, lines change how many districts each side wins.',
        },
      },
      { pause: 'Any questions? Ask about electors, redistricting or turnout.' },
    ],
    recap: [
      'Electors equal House seats plus two. All the states plus DC make 538, and 270 wins.',
      'On a map, subtract safe votes from 270 and see which toss-ups you must have.',
      'Packing and cracking let a party win more seats than its share of votes.',
      'Always ask what a turnout number divides by: registered or eligible voters.',
    ],
    words: [
      { term: 'apportionment', means: 'dividing the 435 House seats among the states by population' },
      { term: 'redistricting', means: 'redrawing district lines after the census' },
      { term: 'gerrymandering', means: 'drawing lines to help one party or group' },
      { term: 'packing', means: 'putting a group’s voters into as few districts as possible' },
      { term: 'cracking', means: 'splitting a group’s voters across many districts' },
      { term: 'turnout', means: 'the share of people who voted, of registered or eligible voters' },
    ],
    homework: {
      deed: 'Map your own districts and who draws the lines',
      how: '1. Look up your U.S. House district and state legislative districts. 2. Save or sketch the district map. 3. Find out who draws district lines in your state: the legislature or a commission. 4. Find the last winner’s margin in votes. 5. Write five lines about it.',
      link: 'https://www.house.gov/representatives/find-your-representative',
    },
  },

  // ─────────────────────────────────────────────── Lesson 8
  {
    id: 'pols201-8',
    title: 'Checking a political claim',
    minutes: 13,
    goals: [
      'Break a political claim into its number, comparison and source',
      'Compute percent change and percentage points correctly',
      'Write a short, fair fact-check using a primary source',
    ],
    steps: [
      {
        say: 'You will hear hundreds of political claims. Today you learn to check one in ten minutes, with arithmetic and a good source.',
        board: {
          title: 'POLS 201 · Lesson 8: Checking a claim',
          lines: [
            'Take the claim apart',
            'Percent change versus percentage points',
            'Find the original source',
          ],
        },
      },
      {
        say: 'Start by making the claim exact. Vague claims cannot be checked. Write down the number, what it compares, and the time period.',
        board: {
          title: 'Anatomy of a claim',
          lines: [
            'What exactly is counted?',
            'Compared with what, and over what time?',
            'Per person, or a total?',
            'Who says so: the original source?',
          ],
        },
      },
      { say: 'Example: “Crime doubled.” Where, since when, and counted how, by police reports or by surveys of victims? Each choice gives a different answer.' },
      { say: 'Next, go to a primary source: the data itself, like congress.gov, the Census Bureau, the Labor Statistics bureau, the FEC or a city’s budget document.' },
      { say: 'A news story about a report is a secondary source. It is useful for finding the report, but the report is what you check.' },
      {
        say: 'Two traps catch almost everyone. Percent change compares to the starting value. Percentage points are a plain subtraction of two percentages.',
        board: {
          title: 'Two ways to describe change',
          lines: [
            'Percent change = (new − old) ÷ old × 100',
            'Percentage points = new % − old %',
            'Rate 4% to 5%: up 1 point, but up 25 percent',
            'A claim can be true and still mislead',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change',
          prompt: 'A city’s parks budget goes from $2.0 million to $2.6 million. By what percent did it rise?',
          answer: 30,
          unit: 'percent',
          hints: [
            'The change is 2.6 − 2.0 = 0.6 million.',
            'Divide the change by the old value: 0.6 ÷ 2.0.',
          ],
          solution: '(2.6 − 2.0) ÷ 2.0 = 0.6 ÷ 2.0 = 0.30, which is 30 percent.',
          after: 'Thirty percent. Always divide by where you started.',
        },
      },
      { say: 'Notice the direction. Going from $2.6 million back down to $2.0 million is a drop of about 23 percent, not 30. The starting value changed.' },
      {
        solve: {
          title: 'Percentage points',
          prompt: 'Support for a ballot measure was 40 percent in March and 46 percent in June. By how many percentage points did it change?',
          answer: 6,
          unit: 'points',
          hints: [
            'These are already percentages, so just subtract.',
            '46 − 40.',
          ],
          solution: '46 − 40 = 6 percentage points. As a percent change it would be 6 ÷ 40, or 15 percent, which is a different number.',
          after: 'Six points. Reporters and candidates mix the two up all the time.',
        },
      },
      {
        check: {
          ask: 'A tax rate rises from 2% to 4%. A candidate says “taxes rose 100 percent.” Is that true?',
          replies: ['No, it rose 2 points, so 2 percent', 'No, it rose 4 percent', 'Yes as a percent change, and 2 points', 'Yes, but only as points'],
          right: 2,
          why: '2 to 4 is a change of 2 percentage points and a 100 percent increase over the starting rate. It is true, but it sounds bigger than the 2 points a taxpayer feels.',
        },
      },
      { say: 'Charts mislead too. If the vertical axis starts at 90 instead of 0, a small rise looks like a cliff. Check the axis and scale first.' },
      { say: 'Always check the denominator and the time frame. “Crime up” can mean a month or a decade. “Per person” can change the whole story.' },
      { say: 'If you cannot verify a claim, say so. “I could not find a source” is an honest verdict. Do not guess to fill the gap.' },
      { say: 'And check your own bias. If a claim pleases you, check it harder, because that is when you are least likely to.' },
      {
        say: 'A fair check ends with a verdict and context. Say what is true, what is missing, and avoid guessing at motives.',
        board: {
          title: 'Writing the fact-check',
          lines: [
            '1. Quote the claim exactly',
            '2. Give the real numbers and the source',
            '3. Say what is accurate and what is not',
            '4. Add context and keep a calm tone',
          ],
        },
      },
      {
        code: {
          title: 'Fact-check a claim about potholes',
          kind: 'write',
          prompt: 'A mayor says, “Pothole repairs tripled this year!” City records show 300 repairs last year and 450 this year. Write a fact-check of 3 to 5 sentences: say what the records show, the percent change, and your verdict.',
          starter: 'The mayor is lying about potholes.',
          tests: [
            { name: 'uses the real numbers', uses: '300', },
            { name: 'uses this year’s number', uses: '450' },
            { name: 'gives the 50 percent change', uses: '50\\s*(%|percent)' },
            { name: 'cites the city records', uses: 'records?|according to|source', flags: 'i' },
            { name: 'does not accuse anyone of lying', lacks: '\\b(lying|liar|lies)\\b', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
          ],
          hints: [
            'Percent change is (450 − 300) ÷ 300.',
            'That is 150 ÷ 300 = 0.5, so 50 percent. Tripled would be 200 percent.',
            'Say “the claim overstates,” not “the mayor lied.” You cannot know what the mayor intended.',
          ],
          solution: 'The mayor said pothole repairs tripled this year. City records show 300 repairs last year and 450 this year. That is an increase of 150, or 50 percent, not a tripling. Repairs did rise by half, but the claim overstates the change.',
          review: 'Check that the real numbers and the percent change are right, the source is named, the verdict is clear, and the tone sticks to what is known.',
          after: 'Clear and fair. You corrected the claim without guessing at motives.',
        },
      },
      {
        check: {
          ask: 'Which is the best primary source for a claim about how a member of Congress voted?',
          replies: ['The roll call record on congress.gov or the Clerk’s site', 'A campaign flyer', 'A friend’s summary', 'A social media thread'],
          right: 0,
          why: 'The official roll call record is the original data. Flyers, summaries and threads are secondhand and may be slanted.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list your steps for checking a claim, in order, from the exact claim to the verdict.',
          example: 'Make the claim exact, find the primary source, check the numbers and the time frame, then write a calm verdict.',
        },
      },
      { pause: 'Any questions about checking claims, or about a claim you have heard lately?' },
    ],
    recap: [
      'Make the claim exact: what is counted, compared with what, over what time.',
      'Percent change divides by the starting value. Percentage points are a plain subtraction.',
      'Check against a primary source, not a story about it.',
      'A fair fact-check quotes the claim, gives the numbers and source, and keeps a calm tone.',
    ],
    words: [
      { term: 'primary source', means: 'the original record or data, not a report about it' },
      { term: 'percent change', means: 'the change divided by the starting value, times 100' },
      { term: 'percentage points', means: 'the plain difference between two percentages' },
      { term: 'denominator', means: 'the number you divide by, like the total population' },
      { term: 'context', means: 'the surrounding facts that show what a number really means' },
    ],
    homework: {
      deed: 'Fact-check one real political claim in five lines',
      how: '1. Find a claim with a number in a real speech, ad or post. 2. Write the claim exactly. 3. Find the primary source and note its address. 4. Compute the percent change or share yourself. 5. Write five lines: the claim, the real number, the source, your verdict and the context.',
      link: 'https://www.factcheck.org',
    },
  },
  // ─────────────────────────────────────────────── Lesson 9
  {
    id: 'pols201-9',
    title: 'Constituent casework in a congressional office',
    minutes: 12,
    goals: [
      'Follow a casework case from intake to a status inquiry',
      'Say what an office can do for a constituent and what it cannot',
      'Write a clear, polite inquiry to a federal agency',
    ],
    steps: [
      {
        say: 'Welcome to the On the Job unit. We will look at how people paid to do politics actually work. First case: the district office of a member of Congress.',
        board: {
          title: 'POLS 201 · Lesson 9: Casework',
          lines: [
            'Intake and the privacy release',
            'What an office can and cannot do',
            'The inquiry to the agency',
          ],
        },
      },
      { say: 'Picture it. Maria Rivera calls. Her passport application has sat for weeks, and she travels in June. She does not know who else to call.' },
      { say: 'Helping people with federal agencies is called casework. Every House and Senate office has caseworkers, and it is much of a district office’s day.' },
      {
        say: 'A caseworker follows the same steps every time. Copy them down.',
        board: {
          title: 'The casework steps',
          lines: [
            '1. Intake: name, contact, what, and any deadline',
            '2. A signed privacy release from the constituent',
            '3. A written inquiry to the agency’s congressional liaison',
            '4. Log it and follow up on a set date',
            '5. Report back, even if the news is slow',
          ],
        },
      },
      { say: 'Step two matters. Agencies usually want the person’s written permission before they discuss a file with anyone else, even a member of Congress.' },
      {
        check: {
          ask: 'Before an office asks an agency about Maria’s application, what should it have?',
          replies: ['A call from the member', 'Her signed privacy release', 'Her passport number only', 'A press release'],
          right: 1,
          why: 'The signed release is her written permission to discuss her file. The office usually also needs identifying details, but the release comes first.',
        },
      },
      {
        say: 'Be honest about the limits. An office can ask for a status and a fair review. It cannot change a law, force an approval or give legal advice.',
        board: {
          title: 'Can and cannot',
          lines: [
            'Can: ask for status, fix lost paperwork, ask for review',
            'Can: explain the next step and who decides',
            'Cannot: guarantee or force a decision',
            'Cannot: give legal advice or break the law for you',
          ],
        },
      },
      { say: 'Fair treatment is the rule. Good offices help constituents the same way whatever their party, and whether or not they voted for the member.' },
      { say: 'Also check residency. A member can help only people who live in the district. Everyone else should be referred to their own representative.' },
      {
        check: {
          ask: 'A caller lives in the next district over and has a Social Security problem. What should the caseworker do?',
          replies: ['Open the case anyway', 'Tell her to hire a lawyer', 'Refer her to her own representative', 'Ask the agency to move her'],
          right: 2,
          why: 'Each member serves the people in their own district. Referring her to her own representative gets her real help and respects the office’s limits.',
        },
      },
      {
        say: 'The inquiry itself is short and plain. Say who, what, by when, and what you attach. Ask for a status, not for a favor.',
        board: {
          title: 'A good inquiry',
          lines: [
            'Subject line: name and kind of case',
            'Say who the constituent is and what is pending',
            'Give the dates: filed, and the deadline',
            'Say the privacy release is attached',
            'Ask for a status and thank them',
          ],
        },
      },
      { say: 'Keep a calm voice on the phone. People who call a congressional office are often stressed, and being heard carefully is already a help.' },
      { say: 'Offices keep a log: a spreadsheet or a constituent management system. Note the date of every contact, so any caseworker can pick up the file.' },
      { say: 'Now try it. Go to the demonstration table, where a caseworker’s intake sheet and three tricky calls are waiting.' },
      {
        lab: {
          title: 'Three tricky calls',
          at: 0,
          intro: 'Come to the demonstration table. Three constituents have called the district office. Decide what the caseworker does each time.',
          steps: [
            {
              do: 'Take the first call',
              ask: 'A caller says “Get my claim approved or I will tell everyone you did nothing.” What is the best reply?',
              replies: ['Promise the member will force it', 'Say you cannot help anyone', 'Hang up', 'Explain what the office can do, which is ask for a status'],
              right: 3,
              why: 'Stay calm and honest. The office can ask about status and request review, but cannot promise a result.',
            },
            {
              do: 'Take the second call',
              ask: 'A constituent says a friend of the member gets faster service. What is the right answer?',
              replies: ['Everyone gets the same process', 'That is how it works', 'Only donors get help', 'Only party members get help'],
              right: 0,
              why: 'Casework is not a favor for friends. A fair office uses the same steps for every constituent.',
            },
            {
              do: 'Take the third call',
              ask: 'A caller wants you to talk to the agency but refuses to sign anything. What now?',
              replies: ['Call the agency anyway', 'Send her a refund', 'Explain you need written permission first', 'Ask for her full password'],
              right: 2,
              why: 'Without a signed release the agency usually will not discuss her file, and the office should not pretend otherwise.',
            },
            {
              do: 'Log all three cases',
              see: 'Each log gets a date, the issue, what was done, what comes next and a follow-up date. The next caseworker can pick any of them up cold.',
            },
          ],
          record: 'In your own words: why do offices use the same steps for every constituent?',
          after: 'That is the daily work of a district office. It is mostly patience and good records.',
        },
      },
      {
        code: {
          title: 'Write the inquiry for Maria Rivera',
          kind: 'write',
          prompt: 'Write a polite 70 to 150 word email to a passport agency liaison. Maria Rivera filed her application on April 2 and travels on June 20. Say her privacy release is attached, ask for a status update, and thank them.',
          starter: 'Approve Maria Rivera’s passport now!',
          tests: [
            { name: 'names the constituent', uses: 'Rivera' },
            { name: 'gives her dates', uses: 'April 2', },
            { name: 'gives her travel date', uses: 'June 20' },
            { name: 'mentions the privacy release', uses: 'privacy release|release form|signed release', flags: 'i' },
            { name: 'asks for a status update', uses: 'status', flags: 'i' },
            { name: 'thanks the reader', uses: 'thank', flags: 'i' },
            { name: 'does not demand or promise', lacks: 'demand|guarantee|must approve|immediately', flags: 'i' },
            { name: '70 to 150 words', words: [70, 150] },
          ],
          hints: [
            'Open with who you are and who the constituent is.',
            'Give both dates and say the release is attached.',
            'Ask for a status update, not for an approval.',
          ],
          solution: 'Subject: Status request for Maria Rivera, passport application\n\nDear Liaison,\n\nI am writing from the district office on behalf of our constituent, Maria Rivera. She filed her passport application on April 2 and has not yet had an update. She plans to travel on June 20.\n\nHer signed privacy release is attached. Could you please tell us the current status of her application and whether anything more is needed from her?\n\nThank you for your help. We will follow up in two weeks if we have not heard from you.\n\nSincerely,\nDistrict Office',
          review: 'Check it is polite and specific: the dates, the attached release and a request for a status, with no demand and no promise of an outcome.',
          after: 'Short, specific and polite. A liaison can answer that in one reply.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does a caseworker promise a constituent, and what does a caseworker never promise?',
          example: 'Promise to ask for a status and follow up. Never promise a decision, because the agency decides.',
        },
      },
      { pause: 'Any questions about casework, or about what a district office does?' },
    ],
    recap: [
      'Casework is helping constituents with federal agencies: intake, a signed release, an inquiry, a log and follow-up.',
      'An office can ask for a status and a fair review. It cannot force a decision or give legal advice.',
      'Treat everyone the same way, and refer people outside the district to their own representative.',
      'A good inquiry gives who, what, dates and the attached release, and asks for a status.',
    ],
    words: [
      { term: 'casework', means: 'help a congressional office gives constituents with federal agencies' },
      { term: 'constituent', means: 'a person who lives in an official’s district or state' },
      { term: 'privacy release', means: 'a signed permission for an office to discuss your file with an agency' },
      { term: 'liaison', means: 'a person an agency names to deal with congressional offices' },
    ],
    homework: {
      deed: 'Find your member’s casework page and draft a practice inquiry',
      how: '1. Find your U.S. House member’s website and open its services or casework page. 2. Write down three agencies they help with. 3. Invent a made-up case, with no real person’s details. 4. Draft a 100-word inquiry email using the five parts we learned. 5. Save it as a file.',
      link: 'https://www.house.gov/representatives/find-your-representative',
    },
  },

  // ─────────────────────────────────────────────── Lesson 10
  {
    id: 'pols201-10',
    title: 'The staffer’s one-page memo',
    minutes: 13,
    goals: [
      'Organize a one-page policy memo with the bottom line first',
      'Find and cite the documents a staffer checks before writing',
      'Write a neutral memo that includes cost and a recommendation',
    ],
    steps: [
      {
        say: 'Second case. A city council member, Ortiz, asks you for one page by Thursday on a proposed ordinance. The vote is Monday. What do you hand her?',
        board: {
          title: 'POLS 201 · Lesson 10: The one-page memo',
          lines: [
            'Bottom line first',
            'Read the real documents',
            'Neutral, sourced and short',
          ],
        },
      },
      { say: 'A staffer does not decide. The job is to help the member decide fast and well. A memo that cannot be read in two minutes will not be read.' },
      {
        say: 'Most offices use the same shape. Copy it. The bottom line comes first because the reader may stop after two sentences.',
        board: {
          title: 'The one-page memo',
          lines: [
            'Bottom line (BLUF): what it is and what you recommend',
            'Background: why this is on the agenda',
            'Arguments for and against, fairly stated',
            'Cost and who pays',
            'Recommendation and what you do not know',
          ],
        },
      },
      { say: 'BLUF stands for bottom line up front. If Ortiz reads only the first two sentences, she should know what the ordinance does and what you advise.' },
      { say: 'Before writing, read the actual text. A news story about a bill is not the bill. Then find the cost estimate and any staff report.' },
      {
        say: 'In Congress, staffers read the bill text, committee reports, cost estimates from the CBO and nonpartisan CRS reports. Locally it is the staff report.',
        board: {
          title: 'What a staffer reads first',
          lines: [
            'The bill or ordinance text, in full',
            'The staff report or fiscal note: cost',
            'Congress: CBO estimate; CRS nonpartisan reports',
            'Who supports it and who opposes it, by name',
          ],
        },
      },
      { say: 'Do the same locally. Your city posts the ordinance, the staff report and often a fiscal note online, free, before the vote.' },
      {
        say: 'Here is the case. Ordinance 24-17 would cut the speed limit from 25 to 20 mph in 24 school zones. Police support it. Some commuters worry about delay.',
        board: {
          title: 'Ordinance 24-17 (a practice case)',
          lines: [
            'Limit drops from 25 to 20 mph in 24 school zones',
            'Signs: $450 each, plus $6,000 for installation',
            'Police support; the school board supports',
            'Some commuters fear slower trips',
            'Vote is Monday',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of the signs',
          prompt: 'Ordinance 24-17 needs one new sign at each of 24 zones, at $450 per sign, plus $6,000 for installation. What is the total cost?',
          answer: 16800,
          unit: 'dollars',
          accept: ['$16,800', '16,800'],
          hints: [
            'First find the cost of the signs: 24 × $450.',
            '24 × 450 = 10,800. Now add the installation.',
          ],
          solution: '24 signs × $450 = $10,800. Add $6,000 for installation: $16,800 total.',
          after: 'Sixteen thousand eight hundred. Every number in a memo should be one you computed and checked.',
        },
      },
      {
        check: {
          ask: 'Which opening sentence best fits the bottom line of Ortiz’s memo?',
          replies: [
            'Many people have opinions about speed limits.',
            'Ordinance 24-17 cuts school-zone limits to 20 mph for $16,800; I recommend a yes vote.',
            'Speed limits were first set in the 1900s.',
            'This memo was written on Tuesday.',
          ],
          right: 1,
          why: 'A bottom line says what the measure is, what it costs and what you advise. The others are filler or background.',
        },
      },
      { say: 'Stay neutral about each side. State the strongest honest version of the opposing view. Flag what you could not confirm instead of guessing.' },
      { say: 'Cite your numbers. A short source in parentheses, like “(city staff report)”, lets the member check you, and it protects you if something is wrong.' },
      {
        check: {
          ask: 'A memo says “Opponents are obviously just trying to speed.” What is the main problem?',
          replies: ['It is too short', 'It leads with the bottom line', 'It cites too many sources', 'It is slanted and unfair to the other side'],
          right: 3,
          why: '“Obviously” and a guess at motives are spin. A memo should state what opponents actually argue and let the member decide.',
        },
      },
      { say: 'Watch the deadline. A perfect memo that arrives after the vote helps no one. Say what you can finish by when, and send the short version first.' },
      { say: 'Odalys is at the lectern editing memos for her class. Go and help her mark them up.' },
      {
        lab: {
          title: 'Mark up a memo',
          at: 1,
          intro: 'Come to the lectern. Odalys has sentences from draft memos. Mark which are good and which need fixing.',
          steps: [
            {
              do: 'Read the first sentence',
              ask: '“Recommend a yes vote; the cost is $16,800 (staff report).” What is this?',
              replies: ['A good bottom line with a source', 'Spin', 'Background only', 'A missing source'],
              right: 0,
              why: 'It states a recommendation and a cost and names its source. That is exactly what a bottom line does.',
            },
            {
              do: 'Read the second sentence',
              ask: '“Everyone knows this is a great idea.” What is wrong with it?',
              replies: ['Nothing', 'It is too specific', 'It is unsupported and slanted', 'It has a source'],
              right: 2,
              why: '“Everyone knows” is a claim with no evidence. State who supports it and why, with sources.',
            },
            {
              do: 'Read the third sentence',
              ask: '“The fiscal note was not available, so I could not confirm the cost.” What is this?',
              replies: ['An honest flag of what is unknown', 'A weakness to hide', 'A bottom line', 'Slanted'],
              right: 0,
              why: 'Saying what you could not confirm is part of the job. It stops the member from relying on a guess.',
            },
          ],
          record: 'In your own words: what makes a memo trustworthy to the person who reads it?',
          after: 'Trust is the staffer’s only real asset. Members keep staffers who tell them the truth, including what they do not know.',
        },
      },
      {
        code: {
          title: 'Write the memo for Council Member Ortiz',
          kind: 'write',
          prompt: 'Write a one-page memo to Council Member Ortiz on Ordinance 24-17 in 3 to 5 short paragraphs: the bottom line first, then background, one argument for and one against, the cost, and a recommendation. Use the facts on the board.',
          starter: 'Ortiz, this ordinance is obviously a good idea.',
          tests: [
            { name: 'names the member', uses: 'Ortiz' },
            { name: 'gives the correct cost', uses: '16,800' },
            { name: 'names the ordinance', uses: '24-17' },
            { name: 'makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'avoids spin words', lacks: '\\b(obviously|clearly|everyone knows)\\b', flags: 'i' },
            { name: '3 to 5 paragraphs', paragraphs: [3, 5] },
            { name: 'about 110 to 220 words', words: [110, 220] },
          ],
          hints: [
            'Put the bottom line in the first paragraph: what the ordinance does, the cost and your advice.',
            'Cost: 24 signs at $450 is $10,800, plus $6,000 installation, so $16,800.',
            'Give one honest argument on each side, then say what you recommend.',
          ],
          solution: 'To: Council Member Ortiz\n\nBottom line: Ordinance 24-17 lowers the speed limit from 25 to 20 mph in 24 school zones at a cost of $16,800. I recommend a yes vote.\n\nBackground: The ordinance covers zones near schools during school hours. The police and the school board both support it.\n\nFor and against: Supporters say slower traffic is safer for children. Some commuters worry that trips will take a little longer, though the zones are short.\n\nCost: The city needs 24 signs at $450 each, or $10,800, plus $6,000 for installation, for a total of $16,800 (city staff report). I could not confirm whether any state or federal grants might cover part of it, so staff should be asked before the vote on Monday.',
          review: 'Check the bottom line comes first, the cost is correct, both sides are stated fairly, there is no spin and what is unknown is flagged.',
          after: 'That memo can be read in two minutes and acted on. That is the whole craft.',
        },
      },
      {
        explain: {
          ask: 'Explain what a staffer’s job is when writing a memo for a member who must vote soon.',
          look: ['bottom line', 'neutral', 'sources', 'recommend', 'decide'],
          model: 'The staffer helps the member decide quickly and well: the bottom line first, fair accounts of both sides, sourced numbers, a recommendation and what is unknown. The member decides.',
        },
      },
      { pause: 'Any questions about memos, or about working for an elected official?' },
    ],
    recap: [
      'A one-page memo opens with the bottom line: what it is and what you recommend.',
      'Read the actual text and the cost estimate, and cite each number.',
      'Be neutral about both sides and flag what you could not confirm.',
      'The staffer informs; the member decides.',
    ],
    words: [
      { term: 'BLUF', means: 'bottom line up front: the main point and advice in the first sentences' },
      { term: 'fiscal note', means: 'an official estimate of what a measure will cost' },
      { term: 'ordinance', means: 'a law passed by a city or county government' },
      { term: 'CBO', means: 'the Congressional Budget Office, which estimates costs of federal bills' },
      { term: 'CRS', means: 'the Congressional Research Service, which writes nonpartisan reports for Congress' },
    ],
    homework: {
      deed: 'Write a one-page memo on a real bill or ordinance',
      how: '1. Choose a real bill on congress.gov or a proposed ordinance on your city’s website. 2. Read the text and any cost estimate or staff report. 3. Write a one-page memo with a bottom line, background, one argument each way, the cost and your recommendation. 4. Cite each number. 5. Save it.',
      link: 'https://www.congress.gov',
    },
  },

  // ─────────────────────────────────────────────── Lesson 11
  {
    id: 'pols201-11',
    title: 'Inside a campaign: win numbers and rules',
    minutes: 13,
    goals: [
      'Work out a win number and a vote goal from past turnout',
      'Plan how many supporters a campaign must identify',
      'Spot the rules that keep a campaign honest and legal',
    ],
    steps: [
      {
        say: 'Third case. Dana Whitfield runs for city council in Ward 4. Two candidates, one seat. She asks her manager one question: how many votes do we need?',
        board: {
          title: 'POLS 201 · Lesson 11: Inside a campaign',
          lines: [
            'The win number and the vote goal',
            'Voter file and contacts',
            'The rules every campaign follows',
          ],
        },
      },
      { say: 'Every campaign starts with arithmetic. Not slogans: a number of votes, worked back from how many people usually vote.' },
      {
        say: 'Look at past turnout in a comparable election. Estimate how many will vote, then take half plus one. Add a cushion, and you have a goal.',
        board: {
          title: 'From voters to a goal',
          lines: [
            'Registered voters in the ward',
            'Expected turnout: use past comparable elections',
            'Win number: half of expected voters, plus one',
            'Vote goal: win number plus a cushion',
          ],
        },
      },
      {
        solve: {
          title: 'The win number',
          prompt: 'Ward 4 has 14,000 registered voters. In similar past elections about 28 percent voted. With two candidates, how many votes win?',
          answer: 1961,
          unit: 'votes',
          accept: ['1,961'],
          hints: [
            'Expected voters: 28 percent of 14,000.',
            '0.28 × 14,000 = 3,920. Half of that is 1,960, and winning takes one more.',
          ],
          solution: '0.28 × 14,000 = 3,920 expected voters. Half is 1,960, and a majority is more than half, so 1,961.',
          after: '1,961. Campaigns then add a cushion, because turnout is a guess.',
        },
      },
      { say: 'Turnout is a guess. A small local race can draw far fewer voters than a presidential year, so use a comparable election, not the biggest one.' },
      { say: 'Next, the voter file: the county’s list of registered voters. Many states limit its use to political and election purposes, so check your state.' },
      { say: 'A campaign contacts voters by knocking on doors, calling or texting, and records each answer in a spreadsheet or app: supporter, undecided or opposed.' },
      {
        say: 'Not every supporter turns up. So the campaign needs to identify more supporters than its goal. Here is how to work it out.',
        board: {
          title: 'Supporters to identify',
          lines: [
            'Supporters needed = vote goal ÷ share who will vote',
            'Goal 2,100 votes; 70% of supporters vote',
            '2,100 ÷ 0.70 = 3,000 supporters',
            'Plan contacts to find that many',
          ],
        },
      },
      {
        solve: {
          title: 'How many supporters to find',
          prompt: 'Dana’s vote goal is 2,100. The manager expects 70 percent of identified supporters to actually vote. How many supporters must the campaign identify?',
          answer: 3000,
          unit: 'supporters',
          accept: ['3,000'],
          hints: [
            'Divide the goal by the share who will vote.',
            '2,100 ÷ 0.70.',
          ],
          solution: '2,100 ÷ 0.70 = 3,000. Identifying exactly 2,100 would leave the campaign short by about 30 percent.',
          after: 'Three thousand. That is why field work starts months before the election.',
        },
      },
      { say: 'Time is the other budget. Count the weeks left and divide: 3,000 supporters over 12 weeks is 250 a week, or about 50 a weekday.' },
      {
        check: {
          ask: 'Why does a campaign identify more supporters than its vote goal?',
          replies: ['Donors expect it', 'The law requires it', 'Voters cannot change their minds', 'Some supporters will not vote'],
          right: 3,
          why: 'A supporter is not a vote until they cast a ballot. Planning for turnout loss keeps the campaign from falling short.',
        },
      },
      {
        say: 'Now the rules. In federal races the Federal Election Commission runs the system. Corporations and foreign nationals cannot give to federal candidates.',
        board: {
          title: 'Rules to know',
          lines: [
            'Keep records of every donor and amount; report on time',
            'Ads and mailers say who paid for them',
            'Federal: no corporate or foreign national contributions',
            'Local and state rules vary: check your state',
            'No campaigning on government time or equipment',
          ],
        },
      },
      { say: 'Honesty is a rule too. Deliberately giving voters the wrong date or place to vote is a crime in many states. Honest campaigns correct mistakes fast.' },
      {
        check: {
          ask: 'A city employee wants to make campaign calls from her desk at city hall. What is the right answer?',
          replies: ['Fine, if it is quiet', 'No, never use government time or equipment for campaigning', 'Yes, she is a taxpayer', 'Only on lunch break from city phones'],
          right: 1,
          why: 'Government time, phones and offices belong to the public. Campaign work must be done on the person’s own time and equipment.',
        },
      },
      { say: 'Volunteers are the engine of a local race. Training them, giving them small jobs and thanking them keeps a field team going until election day.' },
      { say: 'Go to the ballot table. A treasurer’s folder is there with the kinds of questions a campaign faces every week.' },
      {
        lab: {
          title: 'The treasurer’s folder',
          at: 2,
          intro: 'Come to the ballot table. The treasurer’s folder holds four situations. Decide what the campaign does in each.',
          steps: [
            {
              do: 'Open the first situation',
              ask: 'A supporter hands the treasurer $200 in cash. What should the campaign do?',
              replies: ['Keep it quiet', 'Spend it before reporting', 'Give it back and never mention it', 'Record the donor’s name and amount, and follow your state’s limits'],
              right: 3,
              why: 'Every gift must be recorded with the donor’s details. Federal races cap cash at $100, and state and local limits differ, so check yours.',
            },
            {
              do: 'Open the second situation',
              ask: 'A person who is not a U.S. citizen or green card holder offers to donate to a federal candidate. What now?',
              replies: ['Accept it', 'Accept half', 'Decline it, since it is banned', 'Accept it as a loan'],
              right: 2,
              why: 'Federal law bans contributions from foreign nationals. The exception is green card holders, who may give.',
            },
            {
              do: 'Open the third situation',
              ask: 'A flyer is ready to print. What must it include in most races?',
              replies: ['A line saying who paid for it', 'Nothing', 'The candidate’s home address', 'A coupon'],
              right: 0,
              why: 'Campaign materials generally need a “paid for by” disclaimer. Check your state’s exact wording for local races.',
            },
            {
              do: 'Open the last situation',
              see: 'A volunteer proposes telling voters the election is a day later than it is. The campaign refuses and reports it. Deceiving voters about when or where to vote is a crime in many states.',
            },
          ],
          record: 'In your own words: why do campaigns keep careful records of money and contacts?',
          after: 'Campaigns that follow these rules last longer and earn more trust. Most are won on careful arithmetic and clean paperwork.',
        },
      },
      {
        explain: {
          ask: 'Explain how a campaign goes from the number of registered voters to a plan for how many supporters to find.',
          look: ['turnout', 'win number', 'goal', 'supporters', 'identify'],
          model: 'It estimates turnout from past elections, finds half plus one as the win number, adds a cushion for a goal, and then divides by the share of supporters who will vote to see how many supporters to identify.',
        },
      },
      { pause: 'Any questions about campaigns, or about working for one?' },
    ],
    recap: [
      'The win number is half the expected voters plus one. The vote goal adds a cushion.',
      'Supporters needed equal the goal divided by the share who will actually vote.',
      'Campaigns keep records, say who paid, and follow contribution rules that vary by state.',
      'Never use government time or equipment for campaigning, and never mislead voters about the vote.',
    ],
    words: [
      { term: 'win number', means: 'the votes needed to win: half the expected voters, plus one' },
      { term: 'vote goal', means: 'a campaign’s target, the win number plus a cushion' },
      { term: 'voter file', means: 'the official list of registered voters, used to plan contacts' },
      { term: 'canvass', means: 'to knock on doors or call voters to talk about a campaign' },
      { term: 'disclaimer', means: 'the line on an ad that says who paid for it' },
    ],
    homework: {
      deed: 'Compute a win number and goal for a real local race',
      how: '1. Choose a local race, like a city council or school board seat. 2. Find the number of votes cast in the last comparable election on the county elections website. 3. Compute a win number and add a 5 percent cushion. 4. Compute how many supporters a campaign would need to identify if 70 percent vote. 5. Show the arithmetic on one page.',
      link: 'https://www.usa.gov/election-office',
    },
  },

  // ─────────────────────────────────────────────── Lesson 12
  {
    id: 'pols201-12',
    title: 'City hall: agendas, meetings and public comment',
    minutes: 12,
    goals: [
      'Read a city council agenda and find the items that matter to you',
      'Explain what open meetings and public records laws guarantee',
      'Write a three-minute public comment that makes one clear request',
    ],
    steps: [
      {
        say: 'Last case in this unit, and the one you can use this month. A city council is voting on a bike lane on Maple Street. How do you find out and speak up?',
        board: {
          title: 'POLS 201 · Lesson 12: City hall',
          lines: [
            'Reading the agenda packet',
            'Open meetings and public records',
            'Giving public comment',
          ],
        },
      },
      { say: 'Local government decides things you feel daily: zoning, roads, police, parks, water. Most of it happens in public meetings that few people attend.' },
      {
        say: 'Start with the agenda, usually posted a few days ahead on the city’s website, with an agenda packet attached. Copy the common parts.',
        board: {
          title: 'Parts of an agenda packet',
          lines: [
            'Agenda: the list of items, in order',
            'Staff report: the facts and a recommendation',
            'Consent agenda: routine items voted together',
            'Public comment: the time set aside to speak',
            'Minutes: the record of past meetings',
          ],
        },
      },
      { say: 'The staff report is gold. It states the proposal, the costs and the staff’s advice. Councils often follow it, so read it.' },
      {
        check: {
          ask: 'Where is a council’s routine business, voted on all at once, usually listed?',
          replies: ['The minutes', 'The consent agenda', 'The public comment list', 'The budget'],
          right: 1,
          why: 'The consent agenda bundles routine items for one vote. A council member, and in many cities a resident, can ask for an item to be pulled off it for separate discussion.',
        },
      },
      {
        say: 'Every state has an open meetings law. In general, councils must give notice, meet in public and publish an agenda. Closed sessions are narrow.',
        board: {
          title: 'Your rights to see government at work',
          lines: [
            'Open meetings law: notice, agenda, meet in public',
            'Closed sessions only for narrow reasons',
            'Public records act: ask for documents in writing',
            'Rules and fees differ: check your state',
          ],
        },
      },
      { say: 'Public records laws let you request emails, contracts and reports. Governments usually must answer within a set time, which differs by state.' },
      {
        check: {
          ask: 'You want a copy of a city contract for the new bike lane. What do you file?',
          replies: ['A lawsuit', 'A petition for impeachment', 'A public records request', 'A subpoena'],
          right: 2,
          why: 'A public records request, in writing, is the standard first step. Many cities have an online form.',
        },
      },
      {
        say: 'Public comment usually runs about three minutes, sometimes less. People sign up on a card or online and speak on an item or any city matter.',
        board: {
          title: 'A good three-minute comment',
          lines: [
            'Say your name and which item you are speaking on',
            'Make one clear request',
            'Give one or two facts or a short story',
            'Thank the council',
          ],
        },
      },
      { say: 'Most people talk at about 130 words a minute. That means three minutes is far fewer words than you expect, so write it out and time it aloud.' },
      {
        solve: {
          title: 'How many words fit',
          prompt: 'You get 3 minutes of public comment and speak about 130 words a minute. About how many words can you say?',
          answer: 390,
          unit: 'words',
          tolerance: 15,
          hints: [
            'Multiply the minutes by the words per minute.',
            '3 × 130.',
          ],
          solution: '3 minutes × 130 words a minute = 390 words. Aim for about 350 so you are not rushed.',
          after: 'Around 390. Aim a little lower, so you can pause and still finish on time.',
        },
      },
      { say: 'Watch the clock in the room. Many councils use a timer and a light or bell, so lead with your request in case you are cut off.' },
      { say: 'Tone matters. Councils remember the speaker who was specific, calm and fair. Insults make a request easier to ignore.' },
      { say: 'You can also write. Most councils take emails and letters before a meeting and keep them with the record, a good choice if speaking is hard.' },
      { say: 'Go to the lectern. Odalys has a council agenda there and wants help with it before her practice session.' },
      {
        lab: {
          title: 'Reading an agenda',
          at: 1,
          intro: 'Come to the lectern. Odalys has an agenda with six items. Help her work out what she needs to do.',
          steps: [
            {
              do: 'Look at item 3',
              ask: 'Item 3 is on the consent agenda and she wants to discuss it. What can she do?',
              replies: ['Nothing', 'Wait a year', 'Sue the city', 'Ask to have it pulled for separate discussion'],
              right: 3,
              why: 'Consent items pass together unless someone asks for one to be removed for its own discussion.',
            },
            {
              do: 'Look at item 7',
              ask: 'Item 7 is the Maple Street bike lane. Which document gives the facts and the staff’s advice?',
              replies: ['The staff report', 'The minutes', 'The public comment card', 'The ballot'],
              right: 0,
              why: 'The staff report describes the proposal, its cost and the staff’s recommendation, which makes it the best place to start.',
            },
            {
              do: 'Look at the sign-up card',
              ask: 'The card asks for a name, item number and position. Why does the item number matter?',
              replies: ['It sets your pay', 'It limits your words', 'It tells the clerk when to call you', 'It is a fee'],
              right: 2,
              why: 'The clerk calls speakers by item, so the council hears comments when that item comes up.',
            },
          ],
          record: 'In your own words: which three documents would you read before a council vote?',
          after: 'A prepared speaker is a persuasive one. Odalys will do well.',
        },
      },
      {
        code: {
          title: 'Write a public comment on item 7',
          kind: 'write',
          prompt: 'Write a public comment of 70 to 150 words on agenda item 7, the Maple Street bike lane. Give your position, make one clear request, offer one fact or short story, stay civil and thank the council.',
          starter: 'This council is clueless about bike lanes.',
          tests: [
            { name: 'names the item', uses: 'item 7|agenda item', flags: 'i' },
            { name: 'names Maple Street', uses: 'Maple Street' },
            { name: 'makes a clear request', uses: '\\b(I ask|I urge|I request|please vote|I am asking)\\b', flags: 'i' },
            { name: 'thanks the council', uses: 'thank', flags: 'i' },
            { name: 'stays civil', lacks: '\\b(idiot|stupid|clueless|corrupt)\\b', flags: 'i' },
            { name: '70 to 150 words', words: [70, 150] },
          ],
          hints: [
            'Start with your name, the item and your position.',
            'State one request: “I urge you to vote yes on item 7.”',
            'Add one fact or a short story, such as a commute you take, then thank them.',
          ],
          solution: 'Good evening. My name is Sam Lee, and I live two blocks from Maple Street. I am speaking about agenda item 7, the Maple Street bike lane.\n\nI urge you to vote yes. I walk my daughter to school along Maple Street, and cars regularly pass within a few feet of us. A protected lane would make that walk and the ride to the library safer for everyone, including drivers.\n\nI also ask that you keep two parking spaces near the shops. Thank you for your time and for your service.',
          review: 'Check there is one clear request, one concrete fact or story, a civil tone and a thanks, in about three minutes of speaking.',
          after: 'Clear, civil and specific. Councils remember speakers like that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you find out about, and speak on, one item at your own city council?',
          example: 'Find the agenda online, read the staff report for the item, sign up for public comment and speak for three minutes.',
        },
      },
      { pause: 'Any questions about local government, meetings or public records?' },
    ],
    recap: [
      'Read the agenda and the staff report before a meeting. Consent items can be pulled for discussion.',
      'Open meetings and public records laws let you watch and request documents, with rules that vary by state.',
      'Public comment is short: about 130 words a minute, so three minutes is about 390 words.',
      'A good comment names the item, makes one clear request, gives a fact and stays civil.',
    ],
    words: [
      { term: 'agenda packet', means: 'the agenda plus the reports a council reads before a meeting' },
      { term: 'consent agenda', means: 'a bundle of routine items voted on together' },
      { term: 'open meetings law', means: 'a state law requiring government bodies to meet in public' },
      { term: 'public records request', means: 'a written request for government documents under state law' },
      { term: 'public comment', means: 'time at a meeting when residents may address the council' },
    ],
    homework: {
      deed: 'Read your city’s next agenda and draft a public comment',
      how: '1. Find your city, county or school board’s next meeting agenda on its website. 2. Read one item and its staff report. 3. Write a public comment of about 150 words with one request and one fact. 4. Read it aloud and time it. 5. Save it. Attend, or watch the meeting online if you can.',
    },
  },
  // ─────────────────────────────────────────────── Lesson 13
  {
    id: 'pols201-13',
    title: 'Project: choose an issue and find who decides',
    minutes: 12,
    goals: [
      'Choose a local issue with a real decision coming and a clear decider',
      'Map who decides it: the level, the body and the next meeting',
      'State your project and your one request in plain words',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. In four lessons you will do one real project and keep it: a civic brief on a local issue, sent to those who decide it.',
        board: {
          title: 'POLS 201 · Lesson 13: Plan your project',
          lines: [
            'The project in four sittings',
            'A good issue: local, small, with a decision coming',
            'Who decides, and one clear request',
          ],
        },
      },
      {
        say: 'Here is the whole plan. Each homework is one step. By the end you will have a brief, a decider map, a sent message and a line for a résumé.',
        board: {
          title: 'Your civic brief: four sittings',
          lines: [
            '13: pick the issue; map who decides; write your ask',
            '14: gather three sourced facts; draft a two-page brief',
            '15: check every number; test it on a reader; revise',
            '16: send your message; save a portfolio page',
          ],
        },
      },
      { say: 'You do not need to be an expert on day one. The next lessons show how to learn the facts quickly from official records.' },
      { say: 'Everything in this project uses what you have learned: who has power, how votes work, how to check a claim, and how a memo is written.' },
      { say: 'Why one issue? A project that tries to fix everything finishes nothing. A narrow one fits four sittings and can reach a real decision.' },
      {
        say: 'Pick the issue carefully. A good one passes four tests. Copy them.',
        board: {
          title: 'Four tests for a project issue',
          lines: [
            'Local: your city, county, school district or state',
            'Decision coming: a vote, a budget or a rule soon',
            'Small: one problem, not “fix education”',
            'One ask: a yes or no that someone can give',
          ],
        },
      },
      { say: 'Good: a crosswalk, library hours, park lighting, a bus route, a school start time. Bad: “end poverty,” or anything no local body controls.' },
      {
        check: {
          ask: 'Which is the best issue for this project?',
          replies: [
            'Make everyone happier',
            'Whether the city should add a crosswalk at Pine and 5th before the June vote',
            'Fix the national debt',
            'Change how the Supreme Court works',
          ],
          right: 1,
          why: 'It is local, specific, tied to a coming decision, and one body can say yes or no. The others are too big or out of local reach.',
        },
      },
      { say: 'Now find who decides. Use unit one: city, county, school district or state? Surprises hide here, like a road that is really the county’s.' },
      {
        say: 'A decider map is one page: the body, the people, the next date, how to reach them. If you cannot tell who decides, call the clerk’s office.',
        board: {
          title: 'The decider map',
          lines: [
            'Level: city, county, school district or state',
            'Body: council, board, commission',
            'People: the members and the staff contact',
            'Next meeting date and how to give comment',
          ],
        },
      },
      { say: 'Your request should fit in one sentence, starting with a verb: “Add a crosswalk,” “Keep the library open Sundays.” If it needs “and,” split it.' },
      {
        check: {
          ask: 'You want to change a speed limit on a county road. Who most likely decides?',
          replies: ['The Supreme Court', 'The U.S. Senate', 'Your state’s governor alone', 'The county’s board or road department'],
          right: 3,
          why: 'County roads are usually set by the county board or road department. Always confirm who owns the road, since cities, counties and the state each own different ones.',
        },
      },
      { say: 'Safety and fairness for this project: use your own name, be civil, and never pretend to speak for a group you do not represent.' },
      { say: 'Go to the demonstration table. I have six possible project ideas on cards. Sort the good from the weak.' },
      {
        lab: {
          title: 'Good project, weak project',
          at: 0,
          intro: 'Come to the demonstration table. Four project cards are laid out. Judge each against the four tests.',
          steps: [
            {
              do: 'Pick up card one',
              ask: '“Stop all corruption.” What is wrong with it?',
              replies: ['It is not small, local or one ask', 'Nothing', 'It is too specific', 'It names a date'],
              right: 0,
              why: 'It fails three tests. A good project names one problem a local body can act on.',
            },
            {
              do: 'Pick up card two',
              ask: '“Ask the school board to move the high school start time to 8:30 at its May vote.” How is it?',
              replies: ['Weak: not political', 'Weak: too small', 'Strong: local, one ask, a date', 'Weak: no decider'],
              right: 2,
              why: 'It names the body, the decision, the date and one request. Anyone can tell if the answer is yes or no.',
            },
            {
              do: 'Pick up card three',
              ask: '“Persuade the city to add lights and a gate at the park.” What should you fix?',
              replies: ['Split it into one ask, lights or a gate', 'Nothing', 'Make it national', 'Remove the city'],
              right: 0,
              why: 'Two asks make a muddy request. Choose the one that matters most and make that your ask.',
            },
            {
              do: 'Pick up card four',
              see: '“The council votes on the library budget in June. I will ask them to restore Sunday hours.” Strong. It is local, dated, and one request.',
            },
          ],
          record: 'In your own words: what makes an issue a good project for you?',
          after: 'Good eye. A narrow, dated issue is much easier to research and to win a hearing for.',
        },
      },
      {
        code: {
          title: 'Write your project in one paragraph',
          kind: 'write',
          prompt: 'Write one paragraph of 60 to 150 words stating your project: the issue, who decides it, when they decide, and your one request. Use your own real issue, or a practice one.',
          starter: 'I want to fix politics.',
          tests: [
            { name: 'says who decides', uses: '\\b(decide|decides|decision|vote|votes)\\b', flags: 'i' },
            { name: 'names a meeting or date', uses: '\\b(meeting|hearing|vote|June|May|July|April|August|September|October|November|December|January|February|March)\\b', flags: 'i' },
            { name: 'states one request', uses: '\\b(I will ask|I will urge|my ask|my request|I am asking|I will request)\\b', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Start with the issue in one sentence.',
            'Name the body that decides and the date of its meeting or vote.',
            'End with “My ask is…” and one request.',
          ],
          solution: 'My project is about the missing crosswalk at Pine Street and 5th Avenue, near the elementary school. The city council decides whether to add it, and it votes on the transportation budget at its June meeting. I will gather three facts from city records about crashes and foot traffic, and write a two-page brief. My ask is that the council add a marked crosswalk with a flashing signal at that corner in this year’s budget.',
          review: 'Check it names one issue, who decides, when, and one clear request in plain words.',
          after: 'That paragraph is your project’s north star. Keep it in view for the next three lessons.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is your issue, who decides it, and what is your one request?',
          example: 'Crosswalk at Pine and 5th; the city council decides; I will ask them to fund it in the June budget.',
        },
      },
      { pause: 'Any questions about picking your issue or finding who decides?' },
    ],
    recap: [
      'The project has four sittings: plan, draft, check and finish and send.',
      'A good issue is local, small, has a decision coming and one ask.',
      'Map who decides: the level, the body, the people and the next meeting.',
      'State your request in one sentence that starts with a verb.',
    ],
    words: [
      { term: 'decider', means: 'the body or person with the power to say yes or no' },
      { term: 'decider map', means: 'a one-page list of who decides, who they are and when' },
      { term: 'ask', means: 'the single request you make to the people who decide' },
      { term: 'stakeholder', means: 'a person or group affected by a decision' },
    ],
    homework: {
      deed: 'Pick your local issue and draw your one-page decider map',
      how: '1. List five local concerns you care about. 2. Choose one with a vote or decision coming soon. 3. Find the deciding body on your city, county or school website. Write its members, a staff contact and its next meeting date. 4. Write your one-sentence ask. 5. Save it as a one-page decider map.',
      link: 'https://www.usa.gov/elected-officials',
    },
  },

  // ─────────────────────────────────────────────── Lesson 14
  {
    id: 'pols201-14',
    title: 'Project: gather the evidence and draft your brief',
    minutes: 13,
    goals: [
      'Gather three sourced facts that support your request',
      'Put your evidence in a source log you can check later',
      'Draft a two-page brief with the other side stated fairly',
    ],
    steps: [
      {
        say: 'Last time you chose your issue and your ask. Today you build the case: facts you can check, and a first draft that states both sides fairly.',
        board: {
          title: 'POLS 201 · Lesson 14: Evidence and a draft',
          lines: [
            'Three kinds of evidence',
            'The source log',
            'Drafting with the other side in view',
          ],
        },
      },
      {
        say: 'Aim for three kinds of evidence. One strong item of each beats ten weak ones.',
        board: {
          title: 'Three kinds of evidence',
          lines: [
            'Data: counts, costs, budgets from official records',
            'Rules: the ordinance, law or policy that applies',
            'Voices: people affected, quoted with permission',
          ],
        },
      },
      { say: 'Start with official sources: the staff report, the budget, the city’s data page, county records, Census QuickFacts. They are free and checkable.' },
      { say: 'Your own observations count too. If you counted people crossing for ten minutes on two days, note the date, time and number, and say it is your count.' },
      { say: 'Ask for what you cannot find. City staff answer questions from residents, and a public records request is your right if a document is not posted.' },
      { say: 'Interviews help. Ask a neighbor, a teacher or a business owner a short question, and ask permission before you quote them by name.' },
      {
        say: 'Keep a source log from the first fact. It saves hours in lesson 15 and makes your brief honest. Copy the columns.',
        board: {
          title: 'The source log',
          lines: [
            'Claim: the fact in one sentence',
            'Number: exact, with the unit',
            'Source: the document and its address',
            'Date: when it was published or checked',
          ],
        },
      },
      {
        check: {
          ask: 'You find a crash count in a news story. What should you do before using it?',
          replies: ['Use it as it is', 'Skip it', 'Round it up', 'Find the original record the story used'],
          right: 3,
          why: 'A story is a secondhand source. The original record lets you check the number, its dates and what it counts.',
        },
      },
      { say: 'Use numbers to give a sense of size. A single number has no meaning alone, so compare: this year with last year, or this corner with a similar one.' },
      {
        solve: {
          title: 'The average of three years',
          prompt: 'City records show crashes at the corner: 12 in 2022, 9 in 2023 and 15 in 2024. What is the average per year over the three years?',
          answer: 12,
          unit: 'crashes a year',
          hints: [
            'Add the three years, then divide by 3.',
            '12 + 9 + 15 = 36, and 36 ÷ 3.',
          ],
          solution: '12 + 9 + 15 = 36. Divided by 3 years, that is 12 crashes a year.',
          after: 'Twelve a year. An average helps when a single year jumps up or down.',
        },
      },
      {
        say: 'Now the draft. Use the memo shape from lesson 10: bottom line first, then evidence, the other side, and your ask. Two pages at most.',
        board: {
          title: 'Your brief: the structure',
          lines: [
            'Bottom line: the issue, the decider and your ask',
            'Evidence: your three sourced facts',
            'The other side: its strongest honest point',
            'Cost and what you do not know',
            'The ask, repeated in one sentence',
          ],
        },
      },
      { say: 'Write the facts plainly: one fact a sentence, the number first, the source named. Save adjectives for claims you can support.' },
      { say: 'State the other side fairly. Name who might disagree and why, in terms they would accept. A reader trusts a brief that does not hide the objections.' },
      {
        check: {
          ask: 'Which best states the other side fairly?',
          replies: [
            'Opponents just do not care',
            'Some residents worry the crosswalk will cost $25,000 and remove two parking spaces',
            'Only foolish people disagree',
            'There is no real opposition',
          ],
          right: 1,
          why: 'It gives a specific, believable concern a real opponent might have. The others dismiss opponents or invent that none exist.',
        },
      },
      { say: 'Odalys is at the lectern practicing the opposing side. Hear her out, because your reader will have the same questions.' },
      {
        lab: {
          title: 'Argue the other side',
          at: 1,
          intro: 'Come to the lectern. Odalys must argue against your project. Listen to her points and plan your answers.',
          steps: [
            {
              do: 'Hear her first argument',
              ask: '“It costs too much.” What is the best way to answer?',
              replies: ['Ignore it', 'Say it will cost nothing', 'Say cost is unimportant', 'Give the actual cost and compare it with the benefit or another city’s cost'],
              right: 3,
              why: 'Meet a cost objection with the real number and a comparison. A vague promise that it is cheap loses trust.',
            },
            {
              do: 'Hear her second argument',
              ask: '“It will not be used.” What would answer it?',
              replies: ['An insult', 'A promise', 'A count of people who cross there now', 'Silence'],
              right: 2,
              why: 'A count of current use is a fact from records or your own observation. It answers her directly.',
            },
            {
              do: 'Hear her third argument',
              see: '“There are higher priorities.” You cannot win this by argument alone. Say what the decision is for this meeting and what the council would give up, and let them judge.',
            },
          ],
          record: 'In your own words: what is the strongest argument against your ask, and how would you answer it?',
          after: 'Stating the other side well is a sign of strength. It is what makes the council trust you.',
        },
      },
      {
        code: {
          title: 'Write your evidence paragraph',
          kind: 'write',
          prompt: 'Write the evidence section of your brief in 70 to 160 words. Give at least three facts with numbers, name each source, and keep a neutral tone. Use your real issue or the crosswalk practice case.',
          starter: 'There are lots of problems and everyone knows it.',
          tests: [
            { name: 'has at least three numbers', count: '\\d+', min: 3 },
            { name: 'names a source', uses: '(according to|source|records?|staff report|data)', flags: 'i' },
            { name: 'avoids loaded words', lacks: '\\b(obviously|everyone knows|always|never)\\b', flags: 'i' },
            { name: '70 to 160 words', words: [70, 160] },
          ],
          hints: [
            'Give each fact its own sentence with a number and a source.',
            'Example: “According to city records, there were 15 crashes in 2024.”',
            'End with one sentence that says what the facts add up to.',
          ],
          solution: 'According to city records, there were 12 crashes at Pine Street and 5th Avenue in 2022, 9 in 2023 and 15 in 2024, an average of 12 a year. A traffic count by the city, published in the staff report, found about 340 pedestrians cross the corner on a school day. The city’s own traffic standard calls for a marked crosswalk where more than 300 people cross daily. Taken together, these facts show the corner meets the city’s own standard and has a steady record of crashes.',
          review: 'Check that each fact has a number and a named source, that the tone stays neutral, and that the closing sentence follows from the facts.',
          after: 'Strong. Specific numbers and named sources make a reader trust the rest. The crosswalk figures here are invented for practice: in your real brief every number must come from a real record.',
        },
      },
      {
        explain: {
          ask: 'Explain why a brief should state the other side’s best argument, and how a source log helps.',
          look: ['other side', 'trust', 'source', 'check', 'fair'],
          model: 'Stating the other side fairly makes readers trust the brief, since it shows you did not hide objections. A source log lets you and anyone else check each number back to its original record.',
        },
      },
      { pause: 'Any questions about evidence, the source log or the draft?' },
    ],
    recap: [
      'Gather three kinds of evidence: data, the rule that applies and the voices of people affected.',
      'Keep a source log with the claim, number, source and date from the first fact.',
      'A brief puts the bottom line first, then evidence, the other side, cost and the ask.',
      'State the other side’s strongest honest point, and answer it with facts.',
    ],
    words: [
      { term: 'source log', means: 'a list of each claim with its number, source and date' },
      { term: 'evidence', means: 'facts and records you use to support a request' },
      { term: 'average', means: 'the total divided by how many numbers were added' },
      { term: 'counterargument', means: 'the strongest point made by the other side' },
    ],
    homework: {
      deed: 'Gather three sourced facts and draft your two-page brief',
      how: '1. Open your decider map. 2. Find three facts on official sites such as your city’s data page, a staff report or Census QuickFacts. 3. Record each in a source log with the claim, number, source address and date. 4. Draft a brief: bottom line, three facts, the other side, cost and your ask, in two pages or less. 5. Save both files.',
      link: 'https://www.census.gov/quickfacts',
    },
  },

  // ─────────────────────────────────────────────── Lesson 15
  {
    id: 'pols201-15',
    title: 'Project: check and improve your brief',
    minutes: 12,
    goals: [
      'Check every number and source in a draft against the original',
      'Use a fresh reader to find what is unclear or unfair',
      'Revise a draft so it is shorter, plainer and more accurate',
    ],
    steps: [
      {
        say: 'You have a draft. Now comes the step that separates a trusted brief from a forgotten one: checking and revising. Most good writing happens here.',
        board: {
          title: 'POLS 201 · Lesson 15: Check and improve',
          lines: [
            'Check the numbers',
            'Test it on a reader',
            'Cut, clarify and fix the tone',
          ],
        },
      },
      {
        say: 'Run a four-part check. Copy it. Do it on a different day than you wrote the draft if you can, since fresh eyes catch more.',
        board: {
          title: 'The four-part check',
          lines: [
            '1. Numbers: recompute each one from the source',
            '2. Sources: open each link; confirm the date',
            '3. Fairness: is the other side stated well?',
            '4. Ask: could the council say yes tomorrow?',
          ],
        },
      },
      { say: 'Numbers first. Go to your source log and recompute each figure from the original. Check the units, the years and what the number counts.' },
      {
        solve: {
          title: 'Check a “doubled” claim',
          prompt: 'A draft says crashes “doubled” from 9 in 2023 to 15 in 2024. By what percent did crashes actually rise? Round to the nearest whole percent.',
          answer: 67,
          unit: 'percent',
          tolerance: 1,
          hints: [
            'The change is 15 − 9 = 6 crashes.',
            'Divide by the starting value: 6 ÷ 9.',
          ],
          solution: '(15 − 9) ÷ 9 = 6 ÷ 9 = 0.667, about 67 percent. Doubling would be 100 percent, so “doubled” overstates it. Say “rose by two-thirds.”',
          after: 'Sixty-seven percent. A precise claim you can defend beats a dramatic one you cannot.',
        },
      },
      { say: 'Next, sources. Open every link you cite. Pages move, and a number can be revised. Write down the date you checked it.' },
      {
        check: {
          ask: 'A source says 15 crashes in “fiscal year 2024,” but your draft says “in 2024.” What should you do?',
          replies: ['Say fiscal year 2024, or the exact dates', 'Leave it', 'Change the number', 'Delete the claim'],
          right: 0,
          why: 'A fiscal year can run from July to June. Naming the exact period is the honest way to give the number.',
        },
      },
      { say: 'Third, fairness. Read your draft as someone who disagrees. Is anything loaded, absolute or insulting? Words like always, never and obviously go.' },
      {
        say: 'Fourth, the reader test. Give your brief to a friend or family member who knows nothing of the issue. Ask them three questions. Copy them.',
        board: {
          title: 'The thirty-second reader test',
          lines: [
            'What is this about?',
            'What does the writer want?',
            'What is the one fact that stuck?',
            'If they miss any, revise that part',
          ],
        },
      },
      { say: 'Do not defend your draft to your reader. If a person is confused, the draft is confused. Fix the page, not the person.' },
      {
        check: {
          ask: 'Your reader says, “I am not sure what you want.” What is the fix?',
          replies: ['Explain it aloud and leave the draft', 'Move the ask to the first paragraph and make it one sentence', 'Make the brief longer', 'Add more statistics'],
          right: 1,
          why: 'If the ask is unclear, put it at the top in one plain sentence. A reader should know what you want within thirty seconds.',
        },
      },
      {
        say: 'Then cut. Take out every sentence that does not support your ask. A brief that shrinks from two pages to one and a half is almost always better.',
        board: {
          title: 'Cutting the draft',
          lines: [
            'Cut any sentence that does not support the ask',
            'Swap long words for short ones',
            'Put each number in a sentence with its source',
            'Aim to be about 10 percent shorter',
          ],
        },
      },
      { say: 'Check your own bias. If a fact helps your side, check it harder than the ones that do not. That is where mistakes hide.' },
      { say: 'Read the final draft aloud. Your ear catches long sentences, repeated words and missing steps that your eye skims past.' },
      { say: 'Check names and titles twice. A misspelled name tells a reader you did not take care, and then they doubt the rest.' },
      { say: 'Go to the ballot table. I have a draft marked up by a reviewer, and you will audit it.' },
      {
        lab: {
          title: 'Audit a draft',
          at: 2,
          intro: 'Come to the ballot table. A draft brief is laid out with three claims circled. Audit each one.',
          steps: [
            {
              do: 'Check the first claim',
              ask: '“Crashes tripled.” The records show 4 then 12. Is the claim right?',
              replies: ['No, it doubled', 'No, it rose 8, or 67 percent', 'Yes, 12 is three times 4', 'No, it rose 400 percent'],
              right: 2,
              why: '12 is three times 4, so “tripled” is accurate. It is a 200 percent increase. A small base can make a big ratio, so also give the counts.',
            },
            {
              do: 'Check the second claim',
              ask: '“Everyone in the neighborhood wants the crosswalk.” What is the problem?',
              replies: ['Nothing', 'It is too specific', 'It is too short', 'It is unsupported; use a count or a survey'],
              right: 3,
              why: '“Everyone” is an absolute with no evidence. Say how many people you talked to or signed, if you did.',
            },
            {
              do: 'Check the third claim',
              see: '“The city paid $25,000 for a similar crosswalk (city budget, 2023).” Accurate and sourced. A reader can look it up. That is the model for every claim in your brief.',
            },
          ],
          record: 'In your own words: which of your own claims is weakest, and how will you fix it?',
          after: 'Every strong brief has had its weak claims found and fixed. Do the same to yours.',
        },
      },
      {
        code: {
          title: 'Revise a flawed paragraph',
          kind: 'write',
          prompt: 'This paragraph is vague and loaded: “Everyone knows the corner is dangerous. Crashes have doubled and the city never does anything.” Rewrite it in 50 to 130 words with real numbers (use 9 in 2023 and 15 in 2024), a named source, and a neutral tone.',
          starter: 'Everyone knows the corner is dangerous. Crashes have doubled and the city never does anything.',
          tests: [
            { name: 'avoids loaded words', lacks: '\\b(everyone knows|never|always|obviously|doubled)\\b', flags: 'i' },
            { name: 'uses the real numbers', uses: '\\b15\\b' },
            { name: 'uses the earlier number', uses: '\\b9\\b' },
            { name: 'names a source', uses: '(according to|source|records?|staff report|data)', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Replace “everyone knows” with a number and who counted it.',
            'Replace “doubled” with the percent change: from 9 to 15 is about 67 percent.',
            'Describe what the city has done without an absolute word like “never.”',
          ],
          solution: 'According to city records, crashes at the corner rose from 9 in 2023 to 15 in 2024, an increase of about 67 percent. The staff report lists the corner among the five locations with the most pedestrian incidents. The city has installed signs and restriped the street since 2022, but it has not yet added a marked crosswalk with a signal. This brief asks the council to fund one in the coming budget.',
          review: 'Check the loaded words are gone, the numbers are real and correctly summarized, the source is named, and the tone is calm and specific.',
          after: 'Much stronger. It is shorter, accurate and can be checked.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the four checks you will run on your own brief before you send it?',
          example: 'Numbers, sources, fairness and the ask, plus a reader who tells me what I want within thirty seconds.',
        },
      },
      { pause: 'Any questions about checking and revising your brief?' },
    ],
    recap: [
      'Run a four-part check: numbers, sources, fairness and whether the council could say yes.',
      'Recompute every number from its original, and name exact dates and units.',
      'A reader who is confused shows where the draft is confused. Fix the page.',
      'Cut what does not support your ask, and remove loaded or absolute words.',
    ],
    words: [
      { term: 'fiscal year', means: 'a government’s budget year, which often does not match the calendar' },
      { term: 'absolute', means: 'a word like always or never that claims no exceptions' },
      { term: 'reader test', means: 'asking a fresh reader what the writing is about and what it wants' },
      { term: 'revise', means: 'to rework a draft to be clearer, shorter and more accurate' },
    ],
    homework: {
      deed: 'Check every number and test your brief on one reader',
      how: '1. Recompute each number in your brief from its source. Fix errors and note any you fixed. 2. Open every link and add the date you checked it. 3. Give the brief to one person who does not know the issue and ask the three reader-test questions. 4. Write down what they said. 5. Revise and cut at least 10 percent. Save the new version.',
    },
  },

  // ─────────────────────────────────────────────── Lesson 16
  {
    id: 'pols201-16',
    title: 'Project: send it, show it and carry it forward',
    minutes: 12,
    goals: [
      'Send your brief or comment to the people who decide it',
      'Describe the project truthfully on a résumé and in an interview',
      'Name your next steps in learning and in civic life',
    ],
    steps: [
      {
        say: 'You have a checked brief. Today you finish the project: you send it, you save it in a way you can show, and you learn how to talk about it honestly.',
        board: {
          title: 'POLS 201 · Lesson 16: Send it and show it',
          lines: [
            'Sending to the decider',
            'Your portfolio page and résumé line',
            'The interview story, and what comes next',
          ],
        },
      },
      {
        say: 'Send the right piece to the right people. A short email or letter works for most deciders. Public comment is another way, and you can do both.',
        board: {
          title: 'Ways to deliver your ask',
          lines: [
            'Email or letter to each decider and the staff contact',
            'Public comment at the meeting, about three minutes',
            'Attach the brief; the message is short',
            'Keep a copy and note the date you sent it',
          ],
        },
      },
      { say: 'Keep the message to a few sentences: who you are, your issue, your one ask, the brief attached and thanks. The brief carries the detail.' },
      {
        check: {
          ask: 'Which opening line works best for an email to a council member?',
          replies: [
            'I live near Pine and 5th and am asking the council to fund a crosswalk in the June budget.',
            'You are failing our neighborhood.',
            'Please read my five-page essay on traffic.',
            'I have some thoughts.',
          ],
          right: 0,
          why: 'It says who you are, the issue and the request in one line, politely. The others attack, ramble or do not say what is wanted.',
        },
      },
      { say: 'Follow the ground rules. Use your own name, be civil, and do not claim to speak for a group. Never send anything threatening.' },
      { say: 'What you send a public body is usually a public record. Leave out private details like your home phone.' },
      { say: 'If you work for a government or nonprofit, check its political activity rules first. Federal employees, for example, fall under the Hatch Act.' },
      {
        say: 'Follow up. Officials are busy and replies can take weeks. Pick a date, such as two weeks out, and send a brief, friendly nudge if you hear nothing.',
        board: {
          title: 'After you send',
          lines: [
            'Note the date; set a reminder for two weeks',
            'Thank anyone who replies, even to say no',
            'Go to the meeting, or watch it online',
            'Record what the decision was',
          ],
        },
      },
      {
        check: {
          ask: 'You hear nothing after two weeks. What is a good next step?',
          replies: ['Send an angry second message', 'Give up', 'Send a short, friendly follow-up', 'Post an attack online'],
          right: 2,
          why: 'A brief, polite follow-up is normal and often works. Anger makes people less likely to help.',
        },
      },
      {
        say: 'Now show your work. Put the brief, decider map, source log and sent message in one folder with a one-page summary. That is a portfolio.',
        board: {
          title: 'Your portfolio page',
          lines: [
            'The issue and your ask, in two sentences',
            'The brief and the decider map, attached',
            'The message sent and the date',
            'What happened, or what you learned',
          ],
        },
      },
      {
        say: 'A résumé line names what you did, with an action verb and a number. Be exact. Never claim an outcome you did not get.',
        board: {
          title: 'A truthful résumé line',
          lines: [
            'Researched a local traffic-safety issue using city records',
            'Wrote a two-page policy brief with three sourced facts',
            'Sent it to 5 officials and gave public comment',
            'Say what happened, or leave the result out',
          ],
        },
      },
      {
        say: 'For interviews, use the STAR shape: Situation, Task, Action, Result. Keep it to about a minute. If the result is still pending, say so honestly.',
        board: {
          title: 'The interview story: STAR',
          lines: [
            'Situation: the corner and its crashes',
            'Task: I set out to ask the council for a crosswalk',
            'Action: researched, wrote, checked and sent a brief',
            'Result: what happened, or what you learned',
          ],
        },
      },
      { say: 'Results are not always yes. “The council delayed the vote, and I learned how budgets are scheduled” is an honest answer. Interviewers value that.' },
      {
        code: {
          title: 'Write your résumé line and your interview answer',
          kind: 'write',
          prompt: 'In 70 to 160 words, write one résumé bullet and a 3 to 5 sentence interview answer about your project. Use action verbs and at least one number, and be honest about the result.',
          starter: 'Did politics stuff.',
          tests: [
            { name: 'uses an action verb', uses: '\\b(researched|wrote|analyzed|presented|organized|drafted|surveyed|compiled|sent)\\b', flags: 'i' },
            { name: 'has at least one number', uses: '\\d' },
            { name: 'avoids vague words', lacks: '\\b(stuff|things)\\b', flags: 'i' },
            { name: 'a 3 to 6 sentence answer', sentences: [3, 6] },
            { name: '70 to 160 words', words: [70, 160] },
          ],
          hints: [
            'Start the bullet with a verb: “Researched…”, “Wrote…”, “Presented…”.',
            'Put in a number such as three sourced facts or five officials.',
            'Give the interview answer in order: situation, task, action, result.',
          ],
          solution: 'Résumé bullet: Researched a local pedestrian-safety issue using city crash records and wrote a two-page policy brief with three sourced facts, then sent it to five city officials.\n\nInterview answer: A corner near my school had 15 crashes in 2024, and the city had no marked crosswalk there. I decided to ask the council to fund one. I gathered data from the city’s records, wrote a brief that stated the cost and the other side’s concerns, checked every number, and emailed it to five officials. The council has not yet voted, but a staff member replied and I learned how the budget calendar works.',
          review: 'Check it begins with an action verb, has a number, is specific and honest, and tells the result as it truly stands. The model answer is an example: only write what you really did and what really happened.',
          after: 'Honest, specific and short. That is a project an interviewer can believe.',
        },
      },
      {
        explain: {
          ask: 'Explain how you will send your ask to the deciders and what you will do after you send it.',
          look: ['email', 'brief', 'civil', 'follow up', 'meeting'],
          model: 'I will send a short, civil email with the brief attached to each decider and give public comment at the meeting. I will note the date, follow up in about two weeks, thank anyone who replies and record the decision.',
        },
      },
      { say: 'Be proud of finishing. Most people never write to an official. You researched, checked and asked, and that is the real skill of a citizen.' },
      { say: 'Your decider map and source log are reusable. For the next issue, copy the folder and start from your own template.' },
      { say: 'Where next? POLS 302 covers how policy is made and measured, and POLS 303 covers research and polling. Local groups welcome volunteers.' },
      { pause: 'Any questions about sending your brief, your résumé line or what to learn next?' },
    ],
    recap: [
      'Send a short, civil message with the brief attached, keep a copy and follow up politely.',
      'Save the brief, decider map, source log and message as a portfolio page.',
      'Write a truthful résumé line with an action verb and a number, and tell the result honestly.',
      'Use STAR in an interview, and take your next steps in POLS 302, 303 and local civic work.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work you can show others' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell an interview story' },
      { term: 'follow-up', means: 'a short polite message sent later to ask for a reply' },
      { term: 'Hatch Act', means: 'a federal law limiting political activity by certain government employees' },
    ],
    homework: {
      deed: 'Send your brief, save your portfolio page and write your résumé line',
      how: '1. Write a five-sentence email or letter with your ask, the brief attached and thanks. 2. Send it to your decider and a staff contact, using your own name. 3. Save a copy and note the date. 4. Put the brief, decider map, source log and message in one folder with a one-page summary. 5. Write one honest résumé bullet and a one-minute STAR answer.',
    },
  },
];

export const EXAM = [
  {
    ask: 'The President vetoes a bill. Congress then passes it again with the votes needed to overcome the veto. Which principle does this show?',
    replies: ['Federalism', 'Checks and balances', 'Judicial review', 'Popular sovereignty'],
    right: 1,
    why: 'Each branch can check the others: the President’s veto checks Congress, and the override checks the President. Federalism concerns nation and states.',
  },
  {
    ask: 'A state law conflicts with a valid federal law on the same subject. Which rule decides which one applies?',
    replies: ['The Tenth Amendment', 'The Commerce Clause', 'The First Amendment', 'The Supremacy Clause'],
    right: 3,
    why: 'Article VI’s Supremacy Clause makes valid federal law supreme over conflicting state law. The Tenth Amendment reserves other powers to the states.',
  },
  {
    ask: 'Congress wants every state to adopt a rule but cannot order it. What tool does it often use instead?',
    replies: ['Grants of money with conditions attached', 'A presidential veto', 'A treaty with the states', 'Impeachment'],
    right: 0,
    why: 'Conditional grants, like highway money tied to the drinking age, let Congress influence state policy. The Court allowed this in South Dakota v. Dole.',
  },
  {
    ask: 'How many states must ratify a proposed constitutional amendment?',
    replies: ['26', '34', '38', '50'],
    right: 2,
    why: 'Three-fourths of 50 is 37.5, so 38 states. Proposal takes two-thirds of each chamber of Congress.',
  },
  {
    ask: 'In a Senate of 100 members, all voting, how many votes are needed to override a presidential veto?',
    replies: ['67', '51', '60', '75'],
    right: 0,
    why: 'Overrides take two-thirds of each chamber, which is 67 of 100. Sixty is the number for ending a filibuster, a separate step.',
  },
  {
    ask: 'A federal court decides a law passed by Congress violates the Constitution and strikes it down. Which power is this?',
    replies: ['Executive privilege', 'The power of the purse', 'Advice and consent', 'Judicial review'],
    right: 3,
    why: 'Judicial review, established in Marbury v. Madison in 1803, lets courts decide whether laws fit the Constitution.',
  },
  {
    ask: 'Why do most U.S. elections tend to produce two main parties?',
    replies: ['The Constitution requires two parties', 'Winner-take-all districts make third parties split a side’s vote', 'Voters dislike new ideas', 'Only two parties may register'],
    right: 1,
    why: 'Duverger’s idea: when only the top vote-getter in a district wins, a third party tends to help the opposite side win, so voters drift to the two main ones.',
  },
  {
    ask: 'A candidate has 240 electoral votes after most states report. What is the fewest additional electoral votes she needs to win the presidency?',
    replies: ['20', '270', '30', '298'],
    right: 2,
    why: 'The winner needs 270 of 538. Subtract: 270 − 240 = 30.',
  },
  {
    ask: 'A poll of 1,000 random adults has a margin of error of about 3 points. A poll of 250 random adults would have a margin of about:',
    replies: ['1.5 points', '3 points', '12 points', '6 points'],
    right: 3,
    why: 'The margin is about 1 ÷ √n. For n = 250, √250 is about 16, so 1 ÷ 16 is about 6 points. A quarter of the sample doubles the margin.',
  },
  {
    ask: 'A news site covers a scandal for days and ignores the budget debate, so more people say the scandal is the biggest issue. Which effect is this?',
    replies: ['Agenda setting', 'Framing', 'Selective exposure', 'Retrospective voting'],
    right: 0,
    why: 'Agenda setting means the media shapes which topics people think about, even if it does not tell them what to conclude.',
  },
  {
    ask: 'A Senate vote on a veto override has 94 senators voting. How many yes votes are needed to override?',
    replies: ['62', '63', '64', '47'],
    right: 1,
    why: 'Two-thirds of 94 is 62.67, so round up to 63. The 67 figure only applies when all 100 senators vote.',
  },
  {
    ask: 'A regular Senate bill has 57 senators for it and 43 against on the cloture vote. What happens?',
    replies: ['Debate continues, since cloture needs 60', 'The bill passes by a majority', 'The Vice President breaks a tie', 'The House takes it over'],
    right: 0,
    why: 'Ending a filibuster takes 60 votes, and 57 is three short. A simple majority only matters after debate ends.',
  },
  {
    ask: 'In Gideon v. Wainwright, the Court ruled that states must provide a lawyer to felony defendants who cannot afford one. Which part of a case brief is that?',
    replies: ['The facts', 'The question', 'The holding', 'A dissent'],
    right: 2,
    why: 'The holding is the rule the Court announced to decide the case. Facts are events, and the question is the issue asked.',
  },
  {
    ask: 'Support for a measure rises from 30 percent to 36 percent. Which statement is accurate?',
    replies: ['It rose 6 percent', 'It rose 36 percent', 'It rose 20 points', 'It rose 6 points, which is a 20 percent increase'],
    right: 3,
    why: '36 − 30 is 6 percentage points. Divided by the starting 30, that is a 20 percent increase. Both are true; they are different measures.',
  },
  {
    ask: 'A state has 6 seats in the House of Representatives. How many electoral votes does it have?',
    replies: ['6', '8', '7', '12'],
    right: 1,
    why: 'Electoral votes equal House seats plus two senators: 6 + 2 = 8.',
  },
  {
    ask: 'A county has 60,000 registered voters and 75,000 eligible voters. 30,000 voted. What was turnout of eligible voters?',
    replies: ['40 percent', '50 percent', '25 percent', '80 percent'],
    right: 0,
    why: '30,000 ÷ 75,000 = 0.40. The 50 percent figure is turnout of registered voters, which uses a smaller base.',
  },
  {
    ask: 'A constituent asks a congressional caseworker for help with a federal agency. Which promise may the office honestly make?',
    replies: ['The member will make the agency approve it', 'You will have a decision this week', 'We will ask for a status and follow up on a set date', 'We can waive the rule for you'],
    right: 2,
    why: 'An office can ask for a status and follow up, but cannot force a decision or waive rules. Promising more is dishonest.',
  },
  {
    ask: 'A member has two minutes to read your memo. What should the first two sentences tell her?',
    replies: ['The history of the issue', 'Who wrote the memo and when', 'The sources you used', 'What the measure does, what it costs and what you recommend'],
    right: 3,
    why: 'Put the bottom line first: what it is, the cost and your advice. History and sources come after, for those who read on.',
  },
  {
    ask: 'A ward expects 20,000 voters in a two-candidate city council race. How many votes make the win number?',
    replies: ['10,000', '10,001', '9,999', '20,001'],
    right: 1,
    why: 'The win number is half the expected voters plus one: 10,000 + 1 = 10,001. Exactly 10,000 could be a tie.',
  },
  {
    ask: 'Your brief says crashes “doubled” from 8 to 12. Which wording is accurate?',
    replies: ['Crashes rose by half, or 50 percent', 'Crashes doubled', 'Crashes rose 4 percent', 'Crashes rose 12 percent'],
    right: 0,
    why: 'The rise is 12 − 8 = 4, and 4 ÷ 8 is 50 percent. Doubling would take the count to 16.',
  },
];
