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
];
