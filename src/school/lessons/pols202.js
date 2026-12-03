// POLS 202 — Comparative Politics. Professor Ilhan Barutcu, the Council
// Chamber (the Agora, Highstrand Commons). How to compare countries; democracies,
// parliaments and presidents; authoritarian rule and its limits; why states
// succeed, fail or change — as a comparative politics course teaches them.
// Its stations: 0 the demonstration table (case cards and tokens), 1 the lectern
// (Odalys, the debate student), 2 the ballot table (the locked ballot box).
// The shape of a lesson is in ./index.js.

// Country names the writing checks look for (a regex source: \b around each, the dot of U.S. escaped).
const COUNTRIES = [
  'Canada', 'United States', 'United Kingdom', 'Britain', 'Mexico', 'Brazil', 'Argentina', 'Chile', 'Colombia', 'Peru',
  'Venezuela', 'Cuba', 'Costa Rica', 'Uruguay', 'France', 'Germany', 'Italy', 'Spain', 'Portugal', 'Poland', 'Hungary',
  'Sweden', 'Norway', 'Denmark', 'Finland', 'Netherlands', 'Switzerland', 'Ireland', 'Greece', 'Ukraine', 'Russia',
  'Soviet', 'USSR', 'Turkey', 'Israel', 'Iran', 'Iraq', 'Egypt', 'Tunisia', 'Saudi Arabia', 'Syria', 'India', 'Pakistan',
  'China', 'Japan', 'Korea', 'Taiwan', 'Vietnam', 'Thailand', 'Singapore', 'Indonesia', 'Philippines', 'Myanmar',
  'Australia', 'New Zealand', 'Nigeria', 'Kenya', 'Ghana', 'Botswana', 'South Africa', 'Rwanda', 'Ethiopia', 'Uganda',
  'Zimbabwe', 'Senegal', 'Morocco', 'Libya', 'Somalia', 'Belarus', 'Cambodia', 'East Germany',
].map((c) => `\\b${c}\\b`).concat(['\\bU\\.S\\.', '\\bUK\\b', '\\bUSA\\b']).join('|');

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pols202-1',
    title: 'How to compare countries',
    minutes: 12,
    goals: [
      'Tell a state, a regime and a government apart',
      'Choose cases with the most-similar and most-different designs',
      'Spot the common traps in comparing countries',
    ],
    steps: [
      {
        say: 'Welcome. Last term we studied the United States. This term we look at the rest of the world, and the first question is how to compare honestly.',
        board: {
          title: 'POLS 202 · Lesson 1: How to compare countries',
          lines: [
            'Why compare at all',
            'State, regime, government',
            'Two designs for choosing cases',
            'Traps to avoid',
          ],
        },
      },
      { say: 'A chemist can run an experiment. We cannot rerun history. So we use countries as natural experiments: look at who differs, and what differs with them.' },
      { say: 'Comparison also guards against a trap: explaining a country only by its own story. Put it beside another, and what looked special may be common.' },
      { say: 'Be careful with words. People say “the government” for three different things. Mixing them up muddies every argument that follows.' },
      {
        say: 'Copy these three definitions. They are the vocabulary of the whole course.',
        board: {
          title: 'State, regime, government',
          lines: [
            'State: the lasting organization that rules a territory',
            'Regime: the rules for getting and using power',
            '  (democracy, monarchy, one-party rule)',
            'Government: the people in office right now',
            'Governments change; regimes less often; states rarely',
          ],
        },
      },
      { say: 'Example. When voters in France elect a new president, the government changes. The regime, a democratic republic, and the French state stay the same.' },
      {
        check: {
          ask: 'A coup replaces an elected president with generals, who then ban elections. What changed?',
          replies: ['Only the government', 'The regime, as well as the government', 'The state ceased to exist', 'Nothing important'],
          right: 1,
          why: 'The people in office changed, so the government did, and so did the rules for gaining power. That is a change of regime. The state, with its territory and offices, stays.',
        },
      },
      { say: 'Another example: in the United Kingdom the monarch is head of state, but the prime minister heads the government. The state outlasts them both.' },
      {
        say: 'Now choosing cases. Suppose you want to know what causes an outcome. There are two classic designs, and both grew out of John Stuart Mill’s methods.',
        board: {
          title: 'Two designs',
          lines: [
            'Most similar: cases alike in nearly everything but the outcome',
            '  Find the one difference that tracks the outcome',
            'Most different: cases unlike in nearly all but the outcome',
            '  Find the one thing they share',
          ],
        },
      },
      { say: 'Most similar: Canada and the U.S. Both are rich, federal, English-speaking democracies, yet Canada insures doctor and hospital care publicly. Why?' },
      { say: 'Most different: Skocpol studied the revolutions in France in 1789, Russia in 1917 and China in 1949. Each had a state in crisis and a mass uprising.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Choosing cases',
          at: 0,
          intro: 'Come to the demonstration table. Cards for four countries are laid out. Choose the right pair for each question.',
          steps: [
            {
              do: 'Read the four cards',
              see: 'Canada and the U.S.: rich, federal, English-speaking democracies. Costa Rica: a small, middle-income democracy with no army since 1949. North Korea: a closed one-party state. Each card lists size, income and regime.',
            },
            {
              do: 'Pick a pair: similar democracies, different health care',
              ask: 'Which pair fits a most-similar design?',
              replies: ['Canada and the U.S.', 'Costa Rica and North Korea', 'Canada and North Korea'],
              right: 0,
              why: 'They are alike in income, language and regime, so the differences left over, such as party systems and institutions, are the likely causes.',
            },
            {
              do: 'Pick a design for “What do stable democracies share?”',
              ask: 'Which design fits better?',
              replies: ['Most similar: choose countries like each other', 'Most different: choose very unlike democracies and find what they share', 'No design needed'],
              right: 1,
              why: 'Most different looks for what survives across very unlike cases. If middle-income Costa Rica and rich Canada both stay democratic, wealth alone does not explain it.',
            },
            {
              do: 'Test a claim using only success stories',
              ask: 'A student studies only wealthy democracies to ask what makes democracy work. What is the flaw?',
              replies: ['None; success stories are enough', 'Selecting only cases with the outcome hides the cases that failed', 'The sample is too large'],
              right: 1,
              why: 'This is selection on the dependent variable. Without the countries that lost their democracy, you cannot tell which traits really matter.',
            },
          ],
          record: 'In your own words: how would you choose two cases to learn why one country stayed democratic and its neighbor did not?',
          after: 'Case choice decides what you can learn. A bad choice produces an answer that sounds smart and is wrong.',
        },
      },
      {
        say: 'Watch for these traps.',
        board: {
          title: 'Traps in comparing',
          lines: [
            'Selecting only cases that have the outcome',
            'Too few cases and too many possible causes',
            'Judging others by your own country’s habits',
            'Stretching a word like “democracy” until it means anything',
          ],
        },
      },
      { say: 'Comparison needs measurement. Freedom House rates countries Free, Partly Free or Not Free, and scholars use V-Dem. Know what each counts.' },
      {
        check: {
          ask: 'Two datasets rate the same country differently. What is the wisest response?',
          replies: ['Pick the one you like', 'Average them without looking', 'Check how each defines and measures the concept, then explain the gap', 'Ignore both'],
          right: 2,
          why: 'Different definitions yield different scores. A careful scholar finds the source of the gap, and often reports both.',
        },
      },
      {
        code: {
          title: 'Write a comparison',
          kind: 'write',
          prompt: 'Name one outcome you would like to explain. In four to eight sentences, say which two countries you would compare, which design that is and why.',
          starter: 'I would compare two countries.',
          tests: [
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names the outcome or the difference to explain', uses: '\\b(outcome|difference|explain|why)\\b', flags: 'i' },
            { name: 'Names the design', uses: 'most[- ](similar|different)', flags: 'i' },
            { name: 'Gives a reason for the choice', uses: '\\b(because|since|so that|therefore)\\b', flags: 'i' },
            { name: 'Names two countries', uses: `(${COUNTRIES}).*(${COUNTRIES})`, flags: 'is' },
          ],
          hints: [
            'Start with the outcome: “I want to explain why one country’s economy grew faster.”',
            'Then name the pair and say which design: “This is a most-similar design because…”',
          ],
          solution: 'I want to explain why Canada has public health insurance and the United States does not. I would compare Canada and the United States. This is a most-similar design because both are rich, federal, English-speaking democracies, so many other causes are held steady. The differences left over, such as how their parties and legislatures work, become the likely explanations. I would also check how each country’s history and voters shaped the choice.',
          review: 'Look for a clear outcome, two countries, the design named correctly, and a reason the cases are similar or different in the right ways.',
          after: 'That is a research design in miniature. Real scholars do exactly this before they write anything.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a state, a regime and a government.',
          look: ['state', 'regime', 'government', 'rules', 'office'],
          model: 'The state is the lasting organization that rules a territory. The regime is the set of rules for getting and using power. The government is the particular people in office now.',
        },
      },
    ],
    recap: [
      'State, regime and government are different: the lasting organization, the rules for power and the people now in office.',
      'A most-similar design compares alike cases that differ in outcome. A most-different design finds what unlike cases share.',
      'Watch for selection on the dependent variable, too few cases, judging others by your own habits and stretching concepts.',
      'Datasets like Freedom House and V-Dem measure concepts differently, so know what each one counts.',
    ],
    words: [
      { term: 'state', means: 'the lasting organization that rules a territory and claims legitimate force' },
      { term: 'regime', means: 'the rules and institutions for gaining and using political power' },
      { term: 'government', means: 'the officials holding office at a given time' },
      { term: 'most-similar design', means: 'comparing alike cases whose outcomes differ, to find the cause' },
      { term: 'most-different design', means: 'comparing unlike cases with the same outcome, to find what they share' },
      { term: 'selection on the dependent variable', means: 'choosing only cases that show the outcome, which hides what causes it' },
    ],
    homework: {
      deed: 'Pick two countries and write why one design fits them',
      how: 'Choose two countries in the news. Write one sentence on an outcome you would explain, a most-similar or most-different pair for it, and what you would check first. Fifteen minutes.',
      link: 'https://freedomhouse.org/countries/freedom-world/scores',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pols202-2',
    title: 'Democracies, parliaments and presidents',
    minutes: 13,
    goals: [
      'Tell parliamentary, presidential and semi-presidential systems apart',
      'Work out how a voting system turns votes into seats',
      'Weigh the strengths and risks of each system',
    ],
    steps: [
      {
        say: 'Democracies are not all alike. They differ in how they pick leaders and how leaders stay in office. These choices change politics a great deal.',
        board: {
          title: 'POLS 202 · Lesson 2: Democracies compared',
          lines: [
            'Parliamentary, presidential, semi-presidential',
            'How votes become seats',
            'Strengths and risks',
          ],
        },
      },
      {
        say: 'In a parliamentary system, voters elect a legislature, and the legislature’s majority picks the government. The Prime Minister comes from it.',
        board: {
          title: 'Parliamentary',
          lines: [
            'Voters elect parliament, not the PM directly',
            'The PM and cabinet come from parliament',
            'A vote of no confidence can remove them any time',
            'Examples: United Kingdom, Canada, Germany, India',
          ],
        },
      },
      { say: 'The head of state is a separate office, often a monarch or a ceremonial president. Real power sits with the prime minister, who answers to parliament.' },
      { say: 'Germany adds a safeguard: parliament can remove the chancellor only by electing a successor at once. That is a constructive no-confidence vote.' },
      {
        say: 'In a presidential system, voters elect the president separately, for a fixed term. The president cannot be removed by an ordinary vote.',
        board: {
          title: 'Presidential',
          lines: [
            'The president is elected separately, for a fixed term',
            'Parliament cannot dismiss the president (except by impeachment)',
            'Two separate mandates: president and legislature',
            'Examples: United States, Mexico, Brazil',
          ],
        },
      },
      { say: 'France mixes them. An elected president picks a prime minister who must hold parliament’s confidence. That is semi-presidential.' },
      {
        check: {
          ask: 'In which system can the legislature remove the head of government with a vote of no confidence?',
          replies: ['Presidential', 'Parliamentary', 'Neither', 'Only a monarchy'],
          right: 1,
          why: 'In parliamentary systems the government depends on parliament’s confidence. In presidential systems, the president serves a fixed term and is removed only by impeachment.',
        },
      },
      { say: 'In a parliamentary system voters often choose a party, and its leader becomes prime minister. In a presidential one they choose the person.' },
      {
        say: 'Now electoral systems. How votes become seats shapes the whole party system. Copy the three main kinds.',
        board: {
          title: 'Electoral systems',
          lines: [
            'Plurality, one seat per district: UK, U.S., Canada, India',
            'Proportional (PR): seats follow vote share: Netherlands, Israel',
            'Mixed: both: Germany, New Zealand',
            'Germany adds a 5% threshold to enter parliament',
          ],
        },
      },
      { say: 'Plurality can give odd results. In the UK in 2019 the Conservatives won about 44 percent of the votes but 365 of the 650 seats, a clear majority.' },
      { say: 'PR is closer to fair shares, but it often leaves no single party with a majority. The parties then bargain over a coalition government.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'The same votes, two systems',
          at: 2,
          intro: 'Come to the ballot table. We have five districts, each with identical results. Count the seats under two systems.',
          steps: [
            {
              do: 'Open the five district bags',
              see: 'In every district the votes are the same: Party X 40%, Party Y 36%, Party Z 24%.',
            },
            {
              do: 'Run plurality, one seat per district',
              ask: 'Each district elects one member by plurality. How many of the five seats does X win?',
              replies: ['0', '2', '5'],
              right: 2,
              why: 'X leads in every district, 40 to 36 to 24, so it takes all five. Party X holds 100 percent of the seats on 40 percent of the votes.',
            },
            {
              do: 'Switch to PR for a 25-seat parliament',
              see: 'Seats follow votes: X gets 40% of 25 = 10 seats, Y gets 36% = 9 seats and Z gets 24% = 6 seats.',
            },
            {
              do: 'Count Y’s seats in the PR parliament',
              ask: 'How many seats does Y win, and does anyone have a majority?',
              replies: ['9; no, a coalition is needed', '5; yes, X has one', '9; yes, X has one'],
              right: 0,
              why: 'Y gets 9 of 25. X has 10, but a majority is 13, so no party has one. X, Y and Z must bargain to form a coalition.',
            },
            {
              do: 'Compare what each system produced',
              ask: 'Which system gives smaller parties a fairer chance?',
              replies: ['Plurality', 'Proportional representation', 'Neither'],
              right: 1,
              why: 'PR gives seats close to vote share, so smaller parties win some. Plurality rewards the biggest and leaves the rest with none.',
            },
          ],
          record: 'In your own words: one advantage and one disadvantage of each system.',
          after: 'Plurality gives clear winners and PR gives fair shares. No system gives both, and every country chooses.',
        },
      },
      {
        solve: {
          title: 'Seats from votes under PR',
          prompt: 'A parliament has 120 seats elected by proportional representation. A party wins 35% of the votes and passes the threshold. How many seats does it get?',
          answer: 42,
          unit: 'seats',
          hints: [
            'Its share of seats equals its share of votes: 35% of 120.',
            '0.35 × 120 = 42.',
          ],
          solution: '0.35 × 120 = 42 seats. Real systems use formulas to handle fractions and thresholds, but the idea is that seats follow votes.',
          after: 'Forty-two. Short of the 61 seats needed for a majority, so it would need partners to govern.',
        },
      },
      { say: 'Juan Linz argued presidentialism is risky: a president and a legislature each claim a mandate, and neither can remove the other.' },
      { say: 'Others reply that it is not so simple. Many presidential democracies are stable, and parliaments can fall into crisis too. The evidence is mixed.' },
      {
        check: {
          ask: 'A country’s president and legislature are from opposing parties, and each claims to speak for the people. What problem is this?',
          replies: ['A vote of no confidence', 'Dual legitimacy in a presidential system', 'A coalition government', 'A mixed electoral system'],
          right: 1,
          why: 'Because both are elected separately for fixed terms, each has its own mandate. With no way to settle disputes, deadlock can follow. That is Linz’s worry.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one thing a parliamentary system does better than a presidential one, and one thing it does worse.',
          example: 'A parliament can remove a failing PM quickly, but a coalition can be unstable. A presidency gives a fixed term, but a bad president stays.',
        },
      },
    ],
    recap: [
      'In a parliamentary system the government depends on parliament’s confidence. A president is elected separately, for a fixed term.',
      'France is semi-presidential: an elected president and a prime minister answerable to parliament.',
      'Plurality can turn under half the votes into a majority of seats. PR gives seats close to vote share, and often coalitions.',
      'Linz warned that presidentialism risks deadlock between two mandates. Evidence on this is mixed.',
    ],
    words: [
      { term: 'parliamentary system', means: 'a system where the government depends on the legislature’s confidence' },
      { term: 'presidential system', means: 'a system with a separately elected president serving a fixed term' },
      { term: 'vote of no confidence', means: 'a parliamentary vote that can force a government to resign' },
      { term: 'proportional representation', means: 'a system where parties win seats in proportion to their votes' },
      { term: 'coalition government', means: 'a government made of several parties that share power' },
      { term: 'electoral threshold', means: 'the minimum vote share a party needs to win seats' },
    ],
    homework: {
      deed: 'Find out how one other democracy chooses its leader and write it up',
      how: 'Pick one: the UK, Germany, Canada, Brazil, France or Japan. In six lines, say whether it is parliamentary or presidential, how the legislature is elected and what happens if the leader loses support.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pols202-3',
    title: 'Authoritarian rule and its limits',
    minutes: 13,
    goals: [
      'Name the main kinds of authoritarian regime',
      'Describe the tools such regimes use to stay in power',
      'Explain what can make an authoritarian regime fall',
    ],
    steps: [
      {
        say: 'Not every country is a democracy. Most of the world’s people have lived under rulers who were never voted out. We need to understand how that works.',
        board: {
          title: 'POLS 202 · Lesson 3: Authoritarian rule',
          lines: [
            'Kinds of authoritarian regime',
            'The tools of survival',
            'The limits: why regimes fall',
          ],
        },
      },
      {
        say: 'An authoritarian regime concentrates power and limits real competition and freedom. Scholars sort them by who holds the power.',
        board: {
          title: 'Kinds of authoritarian rule',
          lines: [
            'Personalist: one leader, loyal circle',
            'Single-party: a party runs the state (China, Vietnam)',
            'Military: officers rule directly',
            'Monarchy: a ruling family (Saudi Arabia)',
          ],
        },
      },
      { say: 'Totalitarian is the extreme: a state that tries to control nearly all of life, like Nazi Germany or Stalin’s USSR. It is rare and hard to sustain.' },
      { say: 'Many modern regimes hold elections but tilt them. Levitsky and Way call this competitive authoritarianism. A vote is held, but the field is not level.' },
      {
        say: 'How do they last? Rulers use a set of tools, usually several together.',
        board: {
          title: 'Tools of survival',
          lines: [
            'Repression: police, arrests, fear',
            'Co-optation: jobs, contracts and party posts for allies',
            'Legitimation: ideology, nationalism, good economic news',
            'Control of information: censorship, state media',
            'Divide the opposition; manage the elections',
          ],
        },
      },
      { say: 'Single-party rule is the Soviet pattern: the Communist Party held every important office, and a career meant a party card.' },
      { say: 'Co-optation matters as much as fear. A ruler who gives the army and the party a stake in the system makes them want it to survive.' },
      {
        check: {
          ask: 'A regime gives army officers lucrative contracts to keep them loyal. Which tool is this?',
          replies: ['Repression', 'Censorship', 'Co-optation', 'Free elections'],
          right: 2,
          why: 'Co-optation gives potential rivals a stake in the regime through jobs, money or power, so they gain by it surviving.',
        },
      },
      { say: 'Resources help. Oil money lets some monarchies and states pay citizens off with jobs and subsidies, which is co-optation on a national scale.' },
      { say: 'But repression has a cost, called the dictator’s dilemma. If people fear speaking, nobody tells the ruler the truth, and he cannot see trouble coming.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Advise the ruler',
          at: 1,
          intro: 'Come up to the lectern. Odalys will play a ruler facing trouble, and you are the adviser. Pick advice, and see what follows.',
          steps: [
            {
              do: 'Hear the ruler’s problem',
              see: 'Odalys, as the ruler: “Prices are rising and crowds are gathering. My generals are restless. Tell me how we stay in power.”',
            },
            {
              do: 'Choose a way to keep the generals loyal',
              ask: 'Which is co-optation?',
              replies: ['Arrest the newspaper editors', 'Give officers shares in state companies and good posts', 'Cancel the election'],
              right: 1,
              why: 'It gives the generals a stake in the regime’s survival. The other two are repression and election manipulation.',
            },
            {
              do: 'Look at the ruler’s censorship',
              ask: 'The ruler jails critics and bans criticism. What problem does he now have?',
              replies: ['Nobody tells him the truth, so he cannot see trouble coming', 'Nothing; repression always works', 'He loses the army'],
              right: 0,
              why: 'This is the dictator’s dilemma. Fear makes people hide their views, so the ruler is the last to learn that discontent is rising.',
            },
            {
              do: 'Ask what endangers the regime most',
              ask: 'Which is usually the greatest threat to such a ruler?',
              replies: ['A split among the elite and the army', 'A critical newspaper abroad', 'A foreign tourist'],
              right: 0,
              why: 'Research finds that dictators usually fall to insiders or to elite splits. The army deciding not to shoot protesters can end a regime in days.',
            },
          ],
          record: 'In your own words: why is repression not enough, and what else keeps a regime going?',
          after: 'Fear holds a regime up only while the people who carry the guns still support it.',
        },
      },
      {
        say: 'So what brings regimes down? A few causes repeat. Copy them, with cases.',
        board: {
          title: 'How regimes fall',
          lines: [
            'Economic crisis shrinks the money for co-optation',
            'The elite or the army splits or defects',
            'Mass protest, especially if the army will not shoot',
            'USSR 1991; East Germany 1989; Tunisia and Egypt 2011',
          ],
        },
      },
      { say: 'Chenoweth and Stephan studied campaigns from 1900 to 2006. Nonviolent mass campaigns succeeded more often than violent ones, but far from always.' },
      { say: 'Regimes can adapt. China’s Communist Party has lasted by growing the economy, promoting capable officials and controlling information.' },
      {
        check: {
          ask: 'Soldiers refuse an order to fire on a huge crowd, and the ruler leaves days later. What does this show?',
          replies: ['Protests always succeed', 'The regime depended on the army’s loyalty', 'Repression never works', 'Elections cause revolutions'],
          right: 1,
          why: 'A regime that leans on force falls when the force stops obeying. That is why rulers spend so much on keeping the army loyal.',
        },
      },
      {
        code: {
          title: 'Test a claim with cases',
          kind: 'write',
          prompt: 'A student claims, “Dictators stay in power only through terror.” In four to eight sentences, test that claim using at least one real country and at least one tool besides fear.',
          starter: 'Dictators stay in power only through terror.',
          tests: [
            { name: 'Between 50 and 170 words', words: [50, 170] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Names a real country', uses: `(${COUNTRIES})`, flags: 'i' },
            { name: 'Names a tool besides fear', uses: '(co-?opt|legitima|patronage|propaganda|censor|jobs|contracts|growth|nationalis)', flags: 'i' },
            { name: 'Weighs the claim, not just repeats it', uses: '\\b(however|but|although|yet|while)\\b', flags: 'i' },
            { name: 'Does not use all-or-nothing words', lacks: '\\b(always|never)\\b', flags: 'i' },
          ],
          hints: [
            'Pick a case, such as China, and say what keeps its Communist Party in power besides fear.',
            'Show where the claim holds and where it breaks, with words like “but” or “however.”',
          ],
          solution: 'The claim says dictators survive only through terror, but cases suggest otherwise. In China, the Communist Party does arrest critics and censor the press. However, it has also grown the economy and given officials and business leaders a stake in the system. That co-optation and rising incomes give many people a reason to accept it. In the Soviet Union, by contrast, the economy stagnated and the elite lost faith, and fear alone did not save the regime in 1991. So terror is one tool, and a regime needs more to last.',
          review: 'Look for a real case, a tool besides fear, a balanced weighing of the claim, and cautious wording.',
          after: 'That is how a scholar tests a claim: one clear case, and an honest look at what the case shows.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the dictator’s dilemma.',
          look: ['repress', 'truth', 'fear', 'information', 'trouble'],
          model: 'When a ruler punishes criticism, people stop telling the truth, so the ruler loses the information he needs to see trouble coming. Repression makes him safer in the short term and blinder in the long term.',
        },
      },
    ],
    recap: [
      'Authoritarian regimes include personalist, single-party, military and monarchy types. Totalitarian regimes are the extreme case.',
      'Rulers survive with repression, co-optation, legitimation, control of information and manipulated elections, usually combined.',
      'The dictator’s dilemma: repression stops people from telling the ruler the truth.',
      'Regimes tend to fall through economic crisis, elite or army splits and mass protest. Some adapt and last.',
    ],
    words: [
      { term: 'authoritarian regime', means: 'a regime that concentrates power and limits real competition and freedoms' },
      { term: 'co-optation', means: 'giving potential rivals jobs, money or power so they support the regime' },
      { term: 'legitimation', means: 'building popular belief that the rulers have a right to rule' },
      { term: 'competitive authoritarianism', means: 'a regime that holds elections but tilts them toward the ruler' },
      { term: 'dictator’s dilemma', means: 'the problem that repression stops a ruler from learning the truth' },
      { term: 'totalitarian', means: 'a regime that tries to control nearly all of public and private life' },
    ],
    homework: {
      deed: 'Write a one-page profile of how one authoritarian state survives',
      how: 'Pick one country that Freedom House rates Not Free. Write six lines: its regime type, two tools it uses, one threat to it and what you would watch to see if it weakens.',
      link: 'https://freedomhouse.org/countries/freedom-world/scores',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pols202-4',
    title: 'Why states succeed, fail or change',
    minutes: 13,
    goals: [
      'Say what makes a state strong or weak and what a fragile state looks like',
      'Describe main theories of why democracies rise and fall',
      'Test an argument, such as the resource curse, against cases',
    ],
    steps: [
      {
        say: 'Last lesson. Why do some states thrive, some collapse and some change completely? We will use what we know about cases to find out.',
        board: {
          title: 'POLS 202 · Lesson 4: Success, failure, change',
          lines: [
            'State capacity, and what failure looks like',
            'Why democracies rise and fall',
            'Revolutions, and testing an argument',
          ],
        },
      },
      {
        say: 'Start with capacity. A strong state can do a few basic jobs. Copy them.',
        board: {
          title: 'State capacity',
          lines: [
            'Keep order and a monopoly on force',
            'Collect taxes',
            'Enforce laws and contracts',
            'Provide basic services',
          ],
        },
      },
      { say: 'A failed or fragile state cannot do these. In Somalia, after the government fell in 1991, no central authority held the country for many years.' },
      { say: 'Not every weak state collapses outright. Many simply govern poorly in places: a capital that works, and a countryside the government cannot reach.' },
      { say: 'Causes vary. War, corruption, poverty and weak institutions feed one another. Some borders were drawn by colonial powers, ignoring the people.' },
      { say: 'The Fund for Peace publishes a Fragile States Index each year to rank them. A ranking is a starting point. Always ask what it measures.' },
      {
        check: {
          ask: 'A government cannot collect taxes outside its capital city. Which state task is failing?',
          replies: ['Providing services', 'Collecting taxes, and so its capacity', 'Holding elections', 'Defining citizenship'],
          right: 1,
          why: 'Without taxes a state cannot pay for police, courts or services. Revenue is the base of state capacity.',
        },
      },
      {
        say: 'Now the resource curse: the idea that oil and minerals can harm a country’s politics. Here is the argument, written out.',
        board: {
          title: 'The resource curse argument',
          lines: [
            'Oil money flows to the state, not from taxing citizens',
            'Rulers need citizens less, so answer to them less',
            'They can buy loyalty, so repression and corruption rise',
            'A claim like this must be tested with cases',
          ],
        },
      },
      { say: 'A good argument can still be wrong, so test it. Look for cases that fit and, especially, cases that do not.' },
      {
        solve: {
          title: 'How exposed is an oil state?',
          prompt: 'Oil provides 80% of a government’s revenue. The world price of oil halves, and nothing else changes. By what percent does total government revenue fall?',
          answer: 40,
          unit: 'percent',
          hints: [
            'Oil revenue halves: half of 80% is 40% of the old total.',
            'The rest, 20%, does not change, so the loss is 40% of the old total.',
          ],
          solution: 'Oil is 80% of revenue. Halving the price cuts that part in half, losing 40% of the old total. Non-oil revenue (20%) stays. Total revenue falls by 40%.',
          after: 'A forty percent drop in one move. That is why oil states are exposed to prices they do not control.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Does oil cause dictatorship?',
          at: 0,
          intro: 'Come to the demonstration table. Four cards are laid out in a grid. Let’s test the oil claim against real cases.',
          steps: [
            {
              do: 'Read the grid',
              see: 'Saudi Arabia: oil, authoritarian. Norway: oil, democracy. Japan: little oil, democracy. North Korea: little oil, authoritarian.',
            },
            {
              do: 'Find the case that fits the claim',
              ask: 'Which card supports “oil leads to dictatorship”?',
              replies: ['Saudi Arabia', 'Norway', 'Japan'],
              right: 0,
              why: 'Saudi Arabia has oil and an authoritarian regime, as the claim predicts.',
            },
            {
              do: 'Find the case that challenges it',
              ask: 'Which card is the strongest challenge?',
              replies: ['Saudi Arabia', 'North Korea', 'Norway'],
              right: 2,
              why: 'Norway has plenty of oil and is a stable democracy. One such case is enough to show that oil alone does not decide the regime.',
            },
            {
              do: 'Look at the no-oil cases',
              ask: 'North Korea is authoritarian without oil. What does it suggest?',
              replies: ['Oil is the only cause of dictatorship', 'Dictatorship has other causes besides oil', 'Norway’s data is wrong'],
              right: 1,
              why: 'Dictatorship can arise without oil, so oil is not the only cause. A good claim says what else matters.',
            },
            {
              do: 'Offer a refined claim',
              ask: 'Which version is the most defensible?',
              replies: ['Oil always ruins a country', 'Oil can weaken accountability where strong institutions did not exist before it', 'Oil has no effect on politics'],
              right: 1,
              why: 'Norway had strong institutions before it found oil; many oil states did not. The refined claim fits both and is testable.',
            },
          ],
          record: 'In your own words: one claim you tested today, and what the cases did to it.',
          after: 'Cases do not just confirm a claim. They sharpen it. That is how comparative politics makes progress.',
        },
      },
      {
        say: 'Now democracy. Why do some countries become democracies and stay that way? Two old ideas, and one important finding.',
        board: {
          title: 'Why democracies rise and last',
          lines: [
            'Modernization (Lipset, 1959): richer countries lean democratic',
            'Wealth seems to help democracies SURVIVE (Przeworski)',
            'Waves (Huntington): the third began in Portugal in 1974',
            'Backsliding: elected leaders erode the checks on them',
          ],
        },
      },
      { say: 'Backsliding is slower than a coup. Elected leaders pack courts, tilt the press and change election rules step by step, each move looking legal.' },
      { say: 'Note the finding. Rich democracies almost never collapse. Poorer ones are much more fragile. Wealth helps democracy last more than it triggers one.' },
      { say: 'Revolutions are rare. Skocpol argued they need a state in crisis and a mass uprising together. Iran in 1979 is a harder fit; scholars still debate it.' },
      {
        check: {
          ask: 'A poor country becomes a democracy and then collapses back into dictatorship within a few years. Which finding fits?',
          replies: ['Rich democracies are fragile', 'Poor democracies are more fragile than rich ones', 'Democracy never lasts', 'Wealth always creates democracy'],
          right: 1,
          why: 'Studies find democracies in poor countries break down far more often than those in rich ones. Wealth does not guarantee democracy, but it protects it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one reason a state might fail, and one thing that helps a democracy last.',
          example: 'A state fails when it cannot collect taxes or keep order. A democracy lasts longer when the country is richer and its institutions are strong.',
        },
      },
    ],
    recap: [
      'A strong state keeps order, collects taxes, enforces law and provides services. A fragile state cannot.',
      'The resource curse says oil weakens accountability, but cases like Norway show institutions matter.',
      'Rich democracies seldom collapse. Poorer ones are fragile. Wealth helps democracy last more than it starts one.',
      'Revolutions tend to need a state in crisis and a mass uprising. Test claims against cases that fit and cases that do not.',
    ],
    words: [
      { term: 'state capacity', means: 'a state’s ability to keep order, collect taxes, enforce laws and provide services' },
      { term: 'fragile state', means: 'a state that struggles to perform its basic tasks' },
      { term: 'resource curse', means: 'the argument that natural resource wealth can harm a country’s politics' },
      { term: 'modernization theory', means: 'the idea that economic development makes democracy more likely' },
      { term: 'democratic backsliding', means: 'elected leaders gradually weakening the checks that limit them' },
      { term: 'revolution', means: 'a rapid, large-scale change of a regime through mass uprising' },
    ],
    homework: {
      deed: 'Test one claim about countries against four real cases',
      how: 'Write one claim, like “wealth leads to democracy.” List four countries, two that fit and two that challenge it, then rewrite the claim so all four fit. Twenty minutes.',
      link: 'https://fragilestatesindex.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Voters in a stable democracy elect a new president, and the old one leaves. Which has changed?',
    replies: ['The government', 'The state', 'The regime', 'The constitution'],
    right: 0,
    why: 'The government is the people in office. The regime, the rules for gaining power, and the state, the organization, stay the same.',
  },
  {
    ask: 'A researcher compares Canada and the U.S. to explain why their health systems differ. Which design is this?',
    replies: ['Most different', 'Most similar', 'Totalitarian', 'Random'],
    right: 1,
    why: 'The two countries are alike in income, language and regime, so the remaining differences are the likely causes.',
  },
  {
    ask: 'A student studies only countries that became rich and asks what made them rich. What is the main flaw?',
    replies: ['The sample is too small to count', 'Rich countries are too different', 'It selects on the outcome and ignores countries that did not become rich', 'Money cannot be measured'],
    right: 2,
    why: 'Choosing only cases with the outcome hides whether the same traits appeared in cases without it.',
  },
  {
    ask: 'In which system can the legislature force the government to resign with a vote of no confidence?',
    replies: ['Presidential', 'Neither type', 'Both, equally', 'Parliamentary'],
    right: 3,
    why: 'A parliamentary government depends on the legislature’s confidence. A president serves a fixed term and cannot be dismissed that way.',
  },
  {
    ask: 'Four districts each elect one member by plurality. A party wins 40 percent in every district, and each of two rivals wins 30 percent. What does it get?',
    replies: ['40 percent of the seats', 'All the seats', 'About a quarter of the seats', 'No seats'],
    right: 1,
    why: 'It leads in every district, so it wins them all. Plurality can turn a minority of votes into every seat, unlike proportional representation.',
  },
  {
    ask: 'A parliament has 200 seats elected by proportional representation. A party wins 30 percent of the vote and clears the threshold. About how many seats?',
    replies: ['30', '100', '120', '60'],
    right: 3,
    why: 'Seats follow votes: 0.30 × 200 = 60. Fewer than the 101 needed for a majority, so it would need partners.',
  },
  {
    ask: 'A regime gives party members and the army secure jobs, so they want it to last. Which tool is this?',
    replies: ['Co-optation', 'Repression', 'Censorship', 'Election monitoring'],
    right: 0,
    why: 'Co-optation gives potential rivals a stake in the regime through jobs, contracts or power.',
  },
  {
    ask: 'A ruler jails all critics, and then is shocked by a mass protest. Which idea explains his surprise?',
    replies: ['Modernization theory', 'The resource curse', 'The dictator’s dilemma', 'Duverger’s law'],
    right: 2,
    why: 'Repression makes people hide their real views, so the ruler loses the information he needs to see unrest coming.',
  },
  {
    ask: 'Norway has large oil revenue and is a stable democracy. What does this case do to the claim that oil causes dictatorship?',
    replies: ['It proves the claim', 'It is irrelevant to the claim', 'It proves that democracy causes oil', 'It shows oil alone does not decide the regime'],
    right: 3,
    why: 'One strong counter-case shows that oil alone does not produce dictatorship. Institutions that existed before oil may matter.',
  },
  {
    ask: 'Which finding about democracy do studies support?',
    replies: ['Rich democracies almost never collapse', 'Poor democracies are as stable as rich ones', 'Democracy always spreads once begun', 'Wealth immediately creates democracy'],
    right: 0,
    why: 'Wealthy democracies rarely break down, while poor ones are much more fragile. Wealth helps democracy last, though it does not guarantee one starts.',
  },
];
