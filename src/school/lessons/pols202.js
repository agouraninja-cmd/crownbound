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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pols202-5',
    title: 'Building a comparison table',
    minutes: 13,
    goals: [
      'Turn two countries into a table of like-for-like facts',
      'Catch unfair comparisons such as totals set against per-person figures',
      'Write a short comparison that says what is alike and what is not',
    ],
    steps: [
      {
        say: 'Unit one gave you the ideas. Now you practice. First skill: put two countries side by side so that the comparison is fair.',
        board: {
          title: 'POLS 202 · Lesson 5: Building a comparison table',
          lines: [
            'Choose the rows before you read the facts',
            'Fill each row from a named source',
            'Check that the numbers are like for like',
          ],
        },
      },
      { say: 'Most weak comparisons fail before any writing starts. The writer picks facts that suit a story, and leaves out the rows that would spoil it.' },
      { say: 'The fix is dull and it works: decide the rows first. Then fill both columns the same way, even when a row is boring or unflattering.' },
      {
        say: 'Here is a starter set of rows. Copy it. You can add rows for your own question, but do not remove these without a reason.',
        board: {
          title: 'Starter rows',
          lines: [
            'Regime type, and who rates it (source and year)',
            'Head of state and head of government',
            'How the legislature is elected',
            'Number of parties with seats',
            'The outcome you want to explain',
          ],
        },
      },
      { say: 'Worked case: the United Kingdom and Germany. Both are parliamentary democracies, so the regime row matches. The interesting rows are the others.' },
      {
        say: 'Fill it in. Notice every cell is short and checkable.',
        board: {
          title: 'UK and Germany',
          lines: [
            'Head of state: UK monarch · Germany federal president',
            'Head of government: PM · chancellor',
            'Elections: UK plurality · Germany mixed, 5% threshold',
            'Structure: UK unitary with devolution · Germany federal',
            'Common ground: both parliamentary democracies',
          ],
        },
      },
      {
        check: {
          ask: 'In the UK-Germany table, which row do the two countries share?',
          replies: ['How the legislature is elected', 'Whether the country is federal', 'The type of head of state', 'Being a parliamentary democracy'],
          right: 3,
          why: 'Both governments depend on the legislature’s confidence. They differ in head of state, in electoral rules and in federal structure.',
        },
      },
      { say: 'Now the numbers. A table of figures is only fair when each figure measures the same thing, in the same year, in the same units.' },
      {
        say: 'Three mistakes catch beginners again and again. Learn to spot them in a table before you trust it.',
        board: {
          title: 'Unfair comparisons',
          lines: [
            'Totals against per-person figures',
            'Different years in each column',
            'Different definitions under the same label',
            'A source for one country, a guess for the other',
          ],
        },
      },
      { say: 'Example: India’s economy is far larger than Denmark’s in total dollars, but per person Denmark is far richer. Your question picks the fact.' },
      {
        solve: {
          title: 'Make it per person',
          prompt: 'Country A’s economy is $600 billion and it has 12 million people. What is its output per person, in dollars?',
          answer: 50000,
          unit: 'dollars per person',
          hints: [
            'Divide the total by the number of people. Write both in the same units first.',
            '$600 billion is 600,000 million dollars, divided by 12 million people.',
          ],
          solution: '600,000 million ÷ 12 million = 50,000. Country A produces $50,000 per person. Always divide before comparing countries of different sizes.',
          after: 'Fifty thousand. Now it can sit in a column next to a country of any size.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Fill the table',
          at: 0,
          intro: 'Come to the demonstration table. Case cards for two countries lie beside a blank table. Fill it in, and catch the unfair cells.',
          steps: [
            {
              do: 'Read the two cards',
              see: 'Country X: parliamentary, plurality elections, three parties in the legislature, figures from 2022. Country Y: presidential, proportional elections, seven parties, figures from 2015, total output only.',
            },
            {
              do: 'Check the regime row',
              ask: 'How should the regime row read?',
              replies: ['Both parliamentary', 'X parliamentary, Y presidential', 'Leave it blank'],
              right: 1,
              why: 'The row records what each card says. Writing the difference down is the whole point of the table.',
            },
            {
              do: 'Check the output row',
              ask: 'Y’s card gives total output, X’s gives output per person. What do you do?',
              replies: ['Compare them as they are', 'Find the same measure for both, in the same year', 'Drop the row and say nothing'],
              right: 1,
              why: 'A total and a per-person figure measure different things. Find per-person figures from one source for both countries.',
            },
            {
              do: 'Check the years',
              ask: 'X’s figures are from 2022 and Y’s from 2015. What is the fix?',
              replies: ['Use the same year for both, or label the gap clearly', 'Average the two years', 'Use only X’s year'],
              right: 0,
              why: 'A gap of seven years can swamp the difference you want to explain. Match the year, or say plainly that you could not.',
            },
          ],
          record: 'In your own words: which of the three unfair-comparison mistakes would you most likely make yourself?',
          after: 'A fair table is half the research. The rest is only reading it carefully.',
        },
      },
      { say: 'Now read your table. Look first for rows where the two countries match, because those are held steady. Then look at rows that differ.' },
      { say: 'Be modest about what a table shows. Two countries and one difference can suggest a cause. They cannot prove it. We test causes in lesson eight.' },
      {
        check: {
          ask: 'A table puts Country A’s 2023 figures beside Country B’s 2016 figures. What should you do first?',
          replies: ['Trust it, since both are real numbers', 'Find figures for the same year, or state the gap', 'Delete Country B', 'Average the two years'],
          right: 1,
          why: 'Years that differ can make countries look different when only time has changed. Match them, or say what the gap does to the comparison.',
        },
      },
      {
        say: 'Last step: say it in words. A table nobody reads helps nobody. Keep to this pattern.',
        board: {
          title: 'Write the comparison',
          lines: [
            '1. What the two countries share',
            '2. The differences that bear on your question',
            '3. What you cannot tell from the table',
          ],
        },
      },
      {
        code: {
          title: 'Write a short comparison',
          kind: 'write',
          prompt: 'Use two countries. In four to seven sentences, say what they share, where they differ, and what the comparison cannot tell you.',
          starter: 'These two countries are similar.',
          tests: [
            { name: 'Between 55 and 160 words', words: [55, 160] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names two countries', uses: `(${COUNTRIES}).*(${COUNTRIES})`, flags: 'is' },
            { name: 'Says what they share', uses: '\\b(both|share|shares|alike|same|similar)\\b', flags: 'i' },
            { name: 'Says where they differ', uses: '\\b(whereas|while|differ|differs|unlike|but)\\b', flags: 'i' },
            { name: 'Says what cannot be told', uses: '\\b(cannot|can’t|does not show|do not show|would need|not enough)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what is common: “Both countries are parliamentary democracies.”',
            'Then contrast with a word like “whereas,” and end with what you would need to check next.',
          ],
          solution: 'The United Kingdom and Germany are both parliamentary democracies, so the prime minister or chancellor depends on the legislature. They differ in how members are elected, whereas the UK uses plurality districts, Germany uses a mixed system with a five percent threshold. They also differ in structure, because Germany is federal and the UK is unitary with devolution. This table cannot show whether the electoral rules caused any difference in their party systems. I would need more cases, and the years in which each system changed.',
          review: 'Look for two named countries, a shared feature, a real difference, and an honest line about what the table cannot show.',
          after: 'Short, fair and modest. That is a comparison an employer or a professor would trust.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three checks you will run on any table of country facts before you trust it.',
          example: 'Same measure, same year, same source for both. Total or per person? Does the label mean the same thing in each country?',
        },
      },
    ],
    recap: [
      'Choose the rows first, then fill both columns from named sources the same way.',
      'Check for like-for-like: the same measure, the same year, the same definition, per-person figures where sizes differ.',
      'Read the matching rows as held steady and the differing rows as possible causes, not proof.',
      'Write the comparison as what is shared, what differs and what the table cannot tell you.',
    ],
    words: [
      { term: 'comparison table', means: 'a grid of the same rows filled in for each country, so differences are easy to see' },
      { term: 'per capita', means: 'per person: a total divided by the population' },
      { term: 'like for like', means: 'measured the same way, in the same year and the same units' },
      { term: 'held steady', means: 'a feature two cases share, so it cannot explain a difference between them' },
      { term: 'source', means: 'the named place a fact came from, so another person can check it' },
    ],
    homework: {
      deed: 'Fill a six-row comparison table for two countries',
      how: '1) Pick two countries you know a little about. 2) Write six rows using the starter rows from today. 3) Fill both columns from one source, such as IPU Parline or the CIA World Factbook, and note the year. 4) Write three sentences on what the table does and does not show. Save it as a page or file.',
      link: 'https://data.ipu.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pols202-6',
    title: 'Counting seats and building coalitions',
    minutes: 14,
    goals: [
      'Allocate seats from votes using the D’Hondt method',
      'Find which coalitions can reach a majority',
      'Avoid the usual slips when working with thresholds and totals',
    ],
    steps: [
      {
        say: 'You saw in unit one that proportional systems turn votes into seats. Today you do the arithmetic yourself, and then work out who can govern.',
        board: {
          title: 'POLS 202 · Lesson 6: Seats and coalitions',
          lines: [
            'Apply a threshold',
            'Allocate seats with D’Hondt',
            'Find the majority and the coalitions',
          ],
        },
      },
      { say: 'Why learn it by hand? Analysts, journalists and campaign staff do this on election night, and the method is the same one many parliaments use.' },
      {
        say: 'Step one is the threshold. A party below it gets no seats, and its votes drop out of the count. Copy the three steps.',
        board: {
          title: 'The method',
          lines: [
            '1. Remove parties below the threshold',
            '2. Divide each party’s votes by 1, 2, 3, 4 …',
            '3. Give seats to the largest results, one at a time',
          ],
        },
      },
      { say: 'This is the D’Hondt method, used in Spain, Belgium, Portugal and many other countries. Each result is called a quotient.' },
      { say: 'Worked case. Eight seats. Party A has 100,000 votes, B has 80,000, C has 30,000 and D has 20,000. Assume no threshold, to keep it clean.' },
      {
        say: 'Divide each total by 1, 2, 3 and 4. Then circle the eight largest quotients in the whole table.',
        board: {
          title: 'Quotients, 8 seats',
          lines: [
            'A: 100,000 · 50,000 · 33,333 · 25,000',
            'B: 80,000 · 40,000 · 26,667 · 20,000',
            'C: 30,000 · 15,000 · 10,000',
            'D: 20,000 · 10,000',
            'Top eight: 100k 80k 50k 40k 33k 30k 27k 25k',
          ],
        },
      },
      { say: 'Count the circled ones. A holds four, B holds three, C holds one and D holds none. That is eight seats, so we are done.' },
      {
        check: {
          ask: 'In the worked case, what is the ninth-largest quotient, the first one left out?',
          replies: ['100,000', '30,000', '25,000', '20,000'],
          right: 3,
          why: 'After the eight circled results, the next largest is 20,000, which A (100,000 ÷ 5), B (80,000 ÷ 4) and D (20,000 ÷ 1) tie on. Real laws have a rule for ties, often drawing lots.',
        },
      },
      { say: 'Notice what happened. D won 8.7 percent of the votes and no seat. D’s votes went to waste, and the largest parties gained a little.' },
      {
        solve: {
          title: 'D’Hondt on your own',
          prompt: 'Six seats. Party X has 60,000 votes, Y has 30,000 and Z has 10,000. Use D’Hondt. How many seats does Party X win?',
          answer: 4,
          unit: 'seats',
          hints: [
            'X’s quotients are 60,000, 30,000, 20,000, 15,000, 12,000. Y’s are 30,000, 15,000, 10,000. Z’s are 10,000.',
            'The six largest are 60,000 (X), 30,000 (X), 30,000 (Y), 20,000 (X), 15,000 (X), 15,000 (Y).',
          ],
          solution: 'Top six quotients: 60,000 X, 30,000 X, 30,000 Y, 20,000 X, 15,000 X, 15,000 Y. X wins 4, Y wins 2 and Z wins none. Next in line is 12,000, which is X’s, but only six seats exist.',
          after: 'Four for X, two for Y. Z’s ten percent bought nothing here, because the district was small.',
        },
      },
      { pause: PAUSE },
      { say: 'One more habit. Write the total of your seats at the bottom of the page. If it does not equal the number of seats, you have miscounted a quotient.' },
      { say: 'Small districts and low thresholds interact. With few seats, even a party near 10 percent can miss out. Large districts treat small parties better.' },
      { say: 'Thresholds bite too. Germany’s is five percent. In 2013 the FDP won 4.8 percent and no seats, though it had sat in the previous parliament.' },
      {
        lab: {
          title: 'Who can govern?',
          at: 2,
          intro: 'Come to the ballot table. The results of a 100-seat parliament are on the table, with party tokens beside them. Find who can govern.',
          steps: [
            {
              do: 'Read the results',
              see: 'North 41 seats, Union 29, Green 17, Liberal 13. Total 100. A majority needs 51.',
            },
            {
              do: 'Test the largest party alone',
              ask: 'Can North govern alone?',
              replies: ['Yes, it is the largest', 'No, 41 is short of 51', 'Yes, if Union stays out'],
              right: 1,
              why: 'The largest party is not always a majority. North needs ten more seats, so it must find a partner.',
            },
            {
              do: 'Test two-party coalitions',
              ask: 'Which of these pairs reaches 51 seats?',
              replies: ['Union and Green: 46', 'North and Liberal: 54', 'Green and Liberal: 30'],
              right: 1,
              why: 'North and Liberal make 41 + 13 = 54. Union and Green reach only 46, and Green and Liberal only 30.',
            },
            {
              do: 'Count the pivot',
              ask: 'North and Union will not work together. Can North still govern?',
              replies: ['No; Union is the only possible partner', 'Only with all three other parties', 'Yes, with Green alone (58) or Liberal alone (54)'],
              right: 2,
              why: 'Either small party gives North a majority: 41 + 17 = 58 or 41 + 13 = 54. A small party can decide who governs, which gives it more power than its size suggests.',
            },
          ],
          record: 'In your own words: why can a party with only 13 or 17 seats matter so much?',
          after: 'Seats decide who can govern, not just who came first. That is why coalition bargaining dominates PR politics.',
        },
      },
      {
        check: {
          ask: 'A 120-seat parliament has parties with 55, 40, 15 and 10 seats. What is the smallest majority?',
          replies: ['60', '61', '65', '55'],
          right: 1,
          why: 'Half of 120 is 60, and a majority needs more than half, so 61. A party with 60 would be tied, not in control.',
        },
      },
      {
        say: 'Before you trust any seat count, run these checks. Most errors in election analysis are arithmetic or definition slips.',
        board: {
          title: 'Check your count',
          lines: [
            'Do the seats add to the total?',
            'Did you remove parties under the threshold first?',
            'Majority means more than half, not half',
            'Do the quotients match the votes you started with?',
          ],
        },
      },
      {
        code: {
          title: 'Explain an election result',
          kind: 'write',
          prompt: 'Eight seats went 4, 3, 1 and 0 for parties with 43, 35, 13 and 9 percent. In four to seven sentences, explain why the smallest party won nothing.',
          starter: 'The smallest party won nothing.',
          tests: [
            { name: 'Between 45 and 140 words', words: [45, 140] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Mentions the number of seats', uses: '\\b(eight|8|few seats|small district|only)\\b', flags: 'i' },
            { name: 'Mentions votes dividing or quotients', uses: '(quotient|divid|D’Hondt|D\'Hondt)', flags: 'i' },
            { name: 'Mentions waste or thresholds', uses: '(waste|threshold|no seat|too few)', flags: 'i' },
            { name: 'Avoids calling the result unfair or cheating', lacks: '\\b(rigged|cheat|cheated|fraud|stolen)\\b', flags: 'i' },
          ],
          hints: [
            'Say how many seats there are, and what share of the votes one seat takes.',
            'With eight seats, a party needs roughly one-ninth of the votes, about 11 percent, to be sure of a seat. Nine percent falls short.',
          ],
          solution: 'With only eight seats, each seat needs a large share of the votes. Under D’Hondt, each party’s votes are divided by 1, 2, 3 and so on, and the eight largest quotients win. The smallest party’s best quotient was lower than eight others, so it won no seat. Its votes were wasted, which is common in small districts. This is not cheating, because the same rule was applied to every party. Larger districts, or a lower threshold, would give small parties a better chance.',
          review: 'Look for the small number of seats, the quotient method, a plain explanation of waste, and a fair tone about the rules.',
          after: 'Rules, not tricks. Explaining that clearly is a real skill in a newsroom or on a campaign.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three steps of D’Hondt and one slip to watch for.',
          example: 'Drop parties under the threshold, divide by 1, 2, 3, give seats to the largest results. A slip: using half instead of more than half for a majority.',
        },
      },
    ],
    recap: [
      'D’Hondt: drop parties under the threshold, divide each total by 1, 2, 3 and so on, and give seats to the largest quotients.',
      'Small districts and thresholds can leave a party with real votes and no seat.',
      'A majority is more than half the seats. The largest party often has to find a partner.',
      'Check that seats add up, the threshold came first and the majority is counted correctly.',
    ],
    words: [
      { term: 'D’Hondt method', means: 'a seat formula: divide each party’s votes by 1, 2, 3 … and award seats to the largest results' },
      { term: 'quotient', means: 'the result of dividing a party’s votes by 1, 2, 3 … in a seat formula' },
      { term: 'wasted vote', means: 'a vote for a party that wins no seat' },
      { term: 'majority', means: 'more than half of the seats' },
      { term: 'pivotal party', means: 'a party whose seats decide which coalition can reach a majority' },
    ],
    homework: {
      deed: 'Allocate seats for a real or made-up election by hand',
      how: '1) Pick eight seats and four parties, with vote totals you invent or take from a real election. 2) Divide each total by 1, 2, 3 and 4. 3) Circle the eight largest quotients and count seats. 4) Write which coalitions reach a majority. Photograph or save the page.',
      link: 'https://www.idea.int',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pols202-7',
    title: 'Classifying regimes from evidence',
    minutes: 13,
    goals: [
      'Use a short checklist to place a country on the democracy-to-autocracy range',
      'Explain why elections alone do not make a democracy',
      'Compare your own judgment with a published rating and explain the gap',
    ],
    steps: [
      {
        say: 'Call a country a democracy and someone will argue. Today you classify a regime from evidence you can name, not from labels or feelings.',
        board: {
          title: 'POLS 202 · Lesson 7: Classifying regimes',
          lines: [
            'A checklist, not a hunch',
            'The range between democracy and autocracy',
            'Checking your answer against a dataset',
          ],
        },
      },
      { say: 'A warning about names: the Democratic People’s Republic of Korea is not democratic, and the Democratic Republic of the Congo has struggled to be.' },
      {
        say: 'Here is a working checklist. Copy it. Every item is something a reporter or an analyst can look up.',
        board: {
          title: 'Regime checklist',
          lines: [
            'Are top offices filled by competitive elections?',
            'Could the opposition win, and take office if it did?',
            'Can people speak, organize and vote freely?',
            'Are the press and courts independent of the ruler?',
            'Do unelected bodies, such as the army, overrule voters?',
          ],
        },
      },
      { say: 'Score each item yes, partly or no. Then read the pattern. A few partly marks do not make an autocracy, and a few noes do not leave a democracy.' },
      { say: 'A name is not evidence. Neither is a speech. Ask what happened at the last election and what happened to the people who ran against the ruler.' },
      { say: 'Most real regimes sit between the extremes. Scholars call the middle ground hybrid regimes, or competitive authoritarianism, as you saw in unit one.' },
      {
        check: {
          ask: 'A country holds regular elections, but the main opposition leader is jailed and state media backs the ruler. How should you classify it?',
          replies: ['Democracy, because elections are held', 'Likely a hybrid or competitive authoritarian regime', 'A monarchy', 'A failed state'],
          right: 1,
          why: 'Elections are held, but the contest is tilted. Look at the whole checklist, not at one item. This is the middle ground scholars call hybrid.',
        },
      },
      {
        say: 'Next, how do datasets do it? They turn a checklist into numbers. Copy what each one reports, so you can read them correctly.',
        board: {
          title: 'Published ratings',
          lines: [
            'Freedom House: 0–100 score; Free, Partly Free, Not Free',
            'V-Dem: many indicators, rated by country experts',
            'Polity: scale from −10 to +10 (autocracy to democracy)',
            'Different definitions mean different scores',
          ],
        },
      },
      { say: 'Freedom House scores political rights and civil liberties and adds them to a total of 100. Treat the label as a summary, the score as detail.' },
      {
        solve: {
          title: 'Score a country',
          prompt: 'A rubric has five questions, each scored 2 for yes, 1 for partly, 0 for no. A country scores 2, 1, 1, 0 and 1. What is its total out of 10?',
          answer: 5,
          unit: 'points',
          hints: [
            'Add the five scores.',
            '2 + 1 + 1 + 0 + 1.',
          ],
          solution: '2 + 1 + 1 + 0 + 1 = 5 out of 10. Halfway: the middle of the range, so a hybrid. Say which items pulled the score down, not only the total.',
          after: 'Five of ten. The total places it, but the pattern behind it is the real finding.',
        },
      },
      { say: 'Direction matters as well as position. A country at the middle but sliding down the range is a different story from one climbing it.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Classify three countries',
          at: 0,
          intro: 'Come to the demonstration table. Three case cards sit in a row, with the names removed. Classify each from its evidence.',
          steps: [
            {
              do: 'Read card one',
              ask: 'Card one: open elections, a free press, independent courts, the opposition won last time. Classification?',
              replies: ['Autocracy', 'Hybrid regime', 'Democracy'],
              right: 2,
              why: 'Every item on the checklist is met, and power changed hands through an election.',
            },
            {
              do: 'Read card two',
              ask: 'Card two: elections with one ruling party and no real rivals, a censored press. Classification?',
              replies: ['Autocracy', 'Democracy', 'Hybrid regime'],
              right: 0,
              why: 'The elections are not competitive and the opposition cannot win, so the vote is for show.',
            },
            {
              do: 'Read card three',
              ask: 'Card three: real opposition parties and fair counting, but a ruler who has packed the courts and jails journalists. Classification?',
              replies: ['Clear democracy', 'Clear autocracy', 'Between them, sliding down the range'],
              right: 2,
              why: 'Some items are still met and others have eroded. That is a regime in the middle, and the direction of change matters as much as the score.',
            },
            {
              do: 'Compare with a dataset',
              ask: 'Your judgment on card three is “hybrid,” but a dataset says “free.” What is the best next step?',
              replies: ['Assume the dataset is wrong', 'Check the year and how the dataset defines and scores each item', 'Average the two'],
              right: 1,
              why: 'The rating may be a year old, or it may weight things differently. Find the source of the gap before you pick a side.',
            },
          ],
          record: 'In your own words: which checklist item did you rely on most, and why?',
          after: 'You classified from evidence and noticed the direction of change. That is how analysts do it.',
        },
      },
      { say: 'Different sources will sometimes disagree. When they do, you have not failed. You have found a question worth a paragraph.' },
      { say: 'Mistakes to avoid: judging by a name, trusting a single year, mixing the law with what happens in practice, and believing the first source you read.' },
      {
        check: {
          ask: 'A country’s constitution guarantees a free press, but journalists are regularly jailed. Which counts?',
          replies: ['The constitution, since it is the law', 'What actually happens, with the law noted', 'Neither', 'Only the ruler’s words'],
          right: 1,
          why: 'Analysts score practice, not only the written rule. The gap between law and practice is itself a finding.',
        },
      },
      {
        say: 'Last, say it carefully. Hedge only as much as the evidence demands, and give your reason in the same sentence as your label.',
        board: {
          title: 'Write the classification',
          lines: [
            'Name the country and the year',
            'Give your label',
            'Give two or three checklist items as evidence',
            'Say what would change your mind',
          ],
        },
      },
      {
        code: {
          title: 'Classify a country in writing',
          kind: 'write',
          prompt: 'Pick a real country. In four to seven sentences, classify its regime, give two pieces of evidence and say what would change your mind.',
          starter: 'I think this country is a democracy.',
          tests: [
            { name: 'Between 55 and 160 words', words: [55, 160] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names a real country', uses: `(${COUNTRIES})`, flags: 'i' },
            { name: 'Gives a label', uses: '(democra|authoritarian|autocra|hybrid|competitive)', flags: 'i' },
            { name: 'Gives evidence', uses: '(election|press|court|opposition|army|military|rights|media)', flags: 'i' },
            { name: 'Says what would change the view', uses: '(would change|if |unless|evidence of|I would revise)', flags: 'i' },
          ],
          hints: [
            'Start with the label and the country: “In 2023, Hungary was best described as…”',
            'Give two checklist items, then finish with “I would change my view if…”',
          ],
          solution: 'I would classify Singapore as a hybrid regime that leans authoritarian. Elections are held regularly and counted, but one party has governed since 1959. Its opponents face real limits on speech and organizing, and the press operates under strict rules. A strong economy and honest officials give it wide support, so the question is competition, not corruption. I would change my view if opposition parties were able to compete on equal terms and a change of government became possible.',
          review: 'Look for a named country, a defensible label, two items of evidence from the checklist, and a stated condition that would change the view.',
          after: 'A label, a reason and a way to be wrong. That is honest analysis.',
        },
      },
      {
        explain: {
          ask: 'Explain why holding elections is not enough to call a country a democracy.',
          look: ['elections', 'opposition', 'free', 'win', 'press', 'competitive'],
          model: 'Elections count only if they are competitive: the opposition can campaign, speak and win, and the winner takes office. A regime can hold elections that the ruler controls, so the checklist asks about the whole contest and not only the vote.',
        },
      },
    ],
    recap: [
      'Classify from a checklist of evidence: competition, a real chance to win, freedoms, independent press and courts, and unelected vetoes.',
      'Most regimes sit between democracy and autocracy. Elections alone do not decide it.',
      'Datasets such as Freedom House, V-Dem and Polity turn the same questions into numbers, defined differently.',
      'Score what happens, not only the law, and say what evidence would change your mind.',
    ],
    words: [
      { term: 'hybrid regime', means: 'a regime in the middle ground, with some democratic features and some authoritarian ones' },
      { term: 'checklist', means: 'a set of fixed questions you ask of every case, so each is judged the same way' },
      { term: 'Polity score', means: 'a scale from −10 (autocracy) to +10 (democracy) that rates a country’s institutions' },
      { term: 'de facto', means: 'what actually happens in practice, as against what the law says' },
      { term: 'indicator', means: 'a specific, checkable fact used to measure a larger idea like democracy' },
    ],
    homework: {
      deed: 'Classify a country with the checklist, then check a dataset',
      how: '1) Pick a country you have read news about. 2) Score the five checklist items yes, partly or no, with one fact each. 3) Write a one-line classification. 4) Look up its Freedom House score and note where you agree or differ. Save the page.',
      link: 'https://freedomhouse.org/countries/freedom-world/scores',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pols202-8',
    title: 'Testing an argument with cases',
    minutes: 13,
    goals: [
      'Find the counter-case that tests a claim',
      'Spot a confounder, a third factor behind both sides of a pattern',
      'Rewrite a claim so it survives the evidence',
    ],
    steps: [
      {
        say: 'Anyone can offer a theory. The skill is testing it. Today you take claims about politics and try, fairly, to break them.',
        board: {
          title: 'POLS 202 · Lesson 8: Testing an argument',
          lines: [
            'Turn a claim into a prediction',
            'Look for counter-cases',
            'Look for a hidden third factor',
          ],
        },
      },
      { say: 'First make the claim exact. “Presidents are dangerous” cannot be tested. “Presidential democracies collapse more often than parliamentary ones” can.' },
      {
        say: 'A testable claim says what you would see if it were true, and what you would see if it were false. Copy the pattern.',
        board: {
          title: 'From claim to test',
          lines: [
            'Claim: X leads to Y',
            'If true: cases with X usually show Y',
            'If false: many cases with X lack Y, or Y appears without X',
            'Then ask: what else could explain both?',
          ],
        },
      },
      { say: 'Worked case. Claim: wealthy countries are democratic because wealth creates democracy. Prediction: as countries grow rich, they turn democratic.' },
      { say: 'Counter-case: Saudi Arabia is rich and an absolute monarchy. Such a case is not fatal; it tells you the claim needs refining.' },
      {
        check: {
          ask: 'Which counter-case most directly challenges “every rich country is a democracy”?',
          replies: ['A poor democracy', 'A rich country that is not a democracy', 'A poor dictatorship', 'A small democracy'],
          right: 1,
          why: 'The claim says rich implies democracy. One rich non-democracy contradicts it. A poor democracy would not, because the claim says nothing about poor countries.',
        },
      },
      { say: 'Next trap: the confounder. Two things move together because a third drives both. Ice cream sales and sunburn rise together; summer is the third thing.' },
      {
        say: 'In politics, confounders are everywhere. Copy this example.',
        board: {
          title: 'A confounder at work',
          lines: [
            'Pattern: countries with PR have more women in parliament',
            'Maybe PR helps. Or culture shapes both the voting rules',
            '  and who is elected',
            'Test: look at countries with the same culture but',
            '  different electoral rules',
          ],
        },
      },
      { say: 'A pattern, then, is where a question starts. Before you believe an arrow from X to Y, ask what else could point at both.' },
      { say: 'That test is the most-similar design again. You now see why it exists: it holds the confounders steady so the difference you care about can show.' },
      {
        solve: {
          title: 'Compare two rates',
          prompt: 'Suppose 5 of 20 presidential democracies in a sample broke down, and 2 of 20 parliamentary ones did. By how many percentage points do the breakdown rates differ?',
          answer: 15,
          unit: 'percentage points',
          hints: [
            'Find each rate: 5 of 20 is 25%, and 2 of 20 is 10%.',
            'Subtract: 25 − 10.',
          ],
          solution: '5 ÷ 20 = 25%. 2 ÷ 20 = 10%. The gap is 15 percentage points. This is only a made-up sample; the next step is to ask whether poverty or history explains both the system and the breakdowns.',
          after: 'Fifteen points. It is a pattern worth testing, and nothing more yet.',
        },
      },
      { say: 'Debaters do this on purpose. They argue the side they dislike, because that is the fastest way to find the weak joint in an argument.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Break the claim',
          at: 1,
          intro: 'Come to the lectern. Odalys has four minutes and a claim. You are the opposition, so find where it breaks.',
          steps: [
            {
              do: 'Hear her claim',
              see: 'Odalys: “Federal countries are better governed than unitary ones. Look at Germany and Switzerland, both federal and both well run.”',
            },
            {
              do: 'Find the counter-case',
              ask: 'Which case best challenges her?',
              replies: ['Two federal countries that are badly governed, or a well-run unitary one', 'More examples of well-run federal countries', 'Neither'],
              right: 0,
              why: 'Her cases only confirm the claim. A badly run federal country, or a well-run unitary one such as Denmark, would test it.',
            },
            {
              do: 'Look for a hidden third factor',
              ask: 'Germany and Switzerland are also rich. What does that raise?',
              replies: ['A confounder: wealth may explain good government', 'Nothing relevant', 'That federalism is bad'],
              right: 0,
              why: 'Wealth may explain both federal structure and good government, or good government alone. Hold wealth steady to test federalism fairly.',
            },
            {
              do: 'Rewrite the claim',
              ask: 'Which version is the most defensible?',
              replies: ['Federalism guarantees good government', 'Among countries of similar wealth, federal structure may help local services in some cases', 'Federalism is irrelevant'],
              right: 1,
              why: 'It is narrow, names what is held steady, and says may. A claim that fits the evidence is stronger than one that overreaches.',
            },
          ],
          record: 'In your own words: one claim you would test next, and the case you would pick to test it.',
          after: 'You attacked her claim and then repaired it. That is how scholars and debaters actually work.',
        },
      },
      { say: 'Repair is part of testing. When a counter-case breaks a claim, narrow it: name the conditions where it holds, and drop the rest.' },
      {
        check: {
          ask: 'A study finds that countries with more newspapers have less corruption. What is the best next question?',
          replies: ['Does a third factor, such as wealth or education, explain both?', 'Should we ban newspapers?', 'Is corruption good?', 'Do newspapers cost money?'],
          right: 0,
          why: 'A pattern between two things does not show that one causes the other. Look for a factor behind both before you draw the arrow.',
        },
      },
      {
        say: 'Finally, how to write an honest claim. Use the strength of your evidence and no more.',
        board: {
          title: 'Strength of a claim',
          lines: [
            'One case: “suggests”',
            'A pattern across many cases: “tends to”',
            'A pattern with confounders held steady: “is linked to”',
            'Avoid “proves,” “always” and “never”',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite an overreaching claim',
          kind: 'write',
          prompt: 'Claim: “Democracies never fight each other, so spreading democracy ends war.” In four to seven sentences, test it with one counter-case or limit, and rewrite the claim.',
          starter: 'Democracies never fight each other.',
          tests: [
            { name: 'Between 55 and 160 words', words: [55, 160] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Offers a counter-case or limit', uses: '(counter|exception|young democra|new democra|civil war|non-democra|limit)', flags: 'i' },
            { name: 'Names a possible third factor', uses: '(wealth|trade|alliance|allies|third factor|confound|culture|economic)', flags: 'i' },
            { name: 'Gives a rewritten claim', uses: '(rewrite|better claim|more careful|a safer claim|tends|may|rarely|seldom)', flags: 'i' },
            { name: 'Does not use all-or-nothing words in the new claim', lacks: '\\b(proves|proof|guarantees)\\b', flags: 'i' },
          ],
          hints: [
            'Name a limit, such as that democracies still fight wars with non-democracies, or that civil wars happen inside them.',
            'End with a safer claim using “tends to” or “rarely.”',
          ],
          solution: 'The claim is stronger than the evidence. Pairs of established democracies have rarely fought each other, but that does not make the pattern a law. Democracies do fight wars with non-democracies, and young democracies can slide into conflict. Wealth, trade and shared alliances may also explain why such pairs keep the peace. A safer claim is that established democracies rarely fight each other, and the cause is still debated. That would not support the idea that spreading democracy alone ends war.',
          review: 'Look for a limit or counter-case, a possible third factor, and a rewritten claim that fits the evidence in measured words.',
          after: 'That is the scholar’s habit: respect the pattern, and do not overreach beyond it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a confounder is, with one example from politics.',
          look: ['third', 'both', 'cause', 'wealth', 'pattern'],
          model: 'A confounder is a third factor that drives both things in a pattern, so one looks like it causes the other when it does not. For example, wealth might explain both a country’s stable democracy and its high education, so education may not be the cause.',
        },
      },
    ],
    recap: [
      'Make a claim exact, then say what you would see if it were true and if it were false.',
      'A counter-case is a case that fits the cause but lacks the effect, or has the effect without the cause.',
      'A confounder is a third factor behind both sides of a pattern. Hold it steady with a most-similar design.',
      'Match your wording to your evidence: suggests, tends to, is linked to. Avoid proves, always and never.',
    ],
    words: [
      { term: 'counter-case', means: 'a case that goes against a claim and so tests it' },
      { term: 'confounder', means: 'a third factor that drives both things in a pattern' },
      { term: 'testable claim', means: 'a claim exact enough that evidence could show it false' },
      { term: 'correlation', means: 'two things moving together, which does not by itself show that one causes the other' },
      { term: 'overreach', means: 'claiming more than the evidence supports' },
    ],
    homework: {
      deed: 'Test one claim from the news with a counter-case and a confounder',
      how: '1) Find one claim in a news story or opinion piece that says X causes Y in politics. 2) Write it as a testable sentence. 3) Name one counter-case and one possible confounder. 4) Rewrite the claim in measured words. Save it as a page.',
      link: 'https://ourworldindata.org/democracy',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pols202-9',
    title: 'The country risk brief',
    minutes: 14,
    goals: [
      'Name the main kinds of political risk a company faces abroad',
      'Weigh a risk by how likely it is and how much it would cost',
      'Write a short risk email that gives the bottom line first',
    ],
    steps: [
      {
        say: 'Unit three is the working world. Companies, charities and governments hire people who can read a country’s politics. Today: the risk brief.',
        board: {
          title: 'POLS 202 · Lesson 9: The country risk brief',
          lines: [
            'The case: a supplier in an unfamiliar country',
            'Kinds of political risk',
            'Likelihood times cost',
            'Writing the email',
          ],
        },
      },
      { say: 'The case. Harbor & Pine, a furniture company, wants wood from a new supplier in a made-up country, Zandia. Your manager asks: is it safe?' },
      { say: 'Safe from what? The first job of an analyst is to turn a vague worry into named risks. Politics can hurt a business in a handful of repeating ways.' },
      {
        say: 'Copy the main kinds. Every country brief you ever write will sort its worries into some of these boxes.',
        board: {
          title: 'Kinds of political risk',
          lines: [
            'Seizure: a government takes assets or cancels a deal',
            'Money: limits on moving currency out of the country',
            'Violence: unrest, conflict, attacks on workers or goods',
            'Rules: sudden new taxes, tariffs or sanctions',
            'Courts: contracts that cannot be enforced in practice',
          ],
        },
      },
      { say: 'Notice that a democracy can carry risk too. A new government may change tariffs or taxes overnight, completely legally.' },
      {
        say: 'To compare risks you need one yardstick. Analysts weigh each by how likely it is and how costly it would be. Copy it.',
        board: {
          title: 'Weighing a risk',
          lines: [
            'Likelihood: how probable in the period you care about',
            'Impact: what it would cost the company if it happened',
            'Expected loss = likelihood × impact',
            'Rank risks by expected loss, then read the top ones',
          ],
        },
      },
      {
        solve: {
          title: 'Expected loss',
          prompt: 'There is a 10% chance this year that Zandia freezes foreign payments, which would lock up $2,000,000 of Harbor & Pine’s money. What is the expected loss, in dollars?',
          answer: 200000,
          unit: 'dollars',
          hints: [
            'Expected loss is the likelihood times the impact. Write 10% as 0.10.',
            '0.10 × 2,000,000.',
          ],
          solution: '0.10 × $2,000,000 = $200,000. It is not what will happen. It is a way to compare risks of different size and likelihood on one scale.',
          after: 'Two hundred thousand. A rare disaster and a common nuisance can now sit on the same list.',
        },
      },
      { say: 'Where do the numbers come from? Nowhere perfect. Analysts use several public sources and say how sure they are.' },
      {
        say: 'Copy a starter kit. No single source decides anything. You triangulate, which means you check whether different sources point the same way.',
        board: {
          title: 'Where analysts look',
          lines: [
            'World Bank and IMF: growth, debt, currency reserves',
            'Freedom House and V-Dem: regime and freedoms',
            'U.S. State Department travel advisories: safety',
            'Local news and trade groups: what is happening now',
            'A local lawyer or partner: how contracts really work',
          ],
        },
      },
      {
        check: {
          ask: 'Zandia’s government has just limited how much foreign currency firms can send out. Which kind of risk is that?',
          replies: ['Violence', 'Money transfer', 'Seizure of assets', 'Court delay'],
          right: 1,
          why: 'Limits on moving currency out are a transfer risk. A company can be paid in full on paper and still not be able to bring the money home.',
        },
      },
      { say: 'A brief also needs a signal for the reader. Many firms use red, amber and green. Say what each color means before you use it.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Score Zandia',
          at: 0,
          intro: 'Come to the demonstration table. A case card for Zandia lies beside a blank risk grid. Score it like an analyst.',
          steps: [
            {
              do: 'Read the Zandia card',
              see: 'Zandia: elections held, but the next one has been delayed. Foreign currency limits began last year. A border dispute simmers. Contract courts are slow, but have not seized anything.',
            },
            {
              do: 'Sort the first fact',
              ask: 'The delayed election belongs mainly in which box?',
              replies: ['Money', 'Rules and stability of the regime', 'Seizure'],
              right: 1,
              why: 'A delayed election signals that the rules of power may change. That makes everything else harder to predict.',
            },
            {
              do: 'Rank the risks',
              ask: 'Currency limits are likely and costly. The border dispute is unlikely to reach the supplier. Which goes first on your list?',
              replies: ['The border dispute, because it sounds dramatic', 'The currency limits, because the expected loss is higher', 'Neither; one risk cannot be ranked'],
              right: 1,
              why: 'Rank by likelihood times impact, not by how dramatic a risk sounds. The one that is already happening usually ranks first.',
            },
            {
              do: 'Choose a rating',
              ask: 'Given the card, which overall rating is most defensible?',
              replies: ['Low risk', 'Moderate to high, with the money risk the main concern', 'Impossible to say'],
              right: 1,
              why: 'There is a live money problem and an unstable political calendar. Say the rating and name the main reason in the same sentence.',
            },
          ],
          record: 'In your own words: how would you decide which political risk goes at the top of the list?',
          after: 'You sorted the facts, ranked by cost and chose a rating. A manager can work with that.',
        },
      },
      { say: 'Now the email. Your manager is busy. The first line must give the answer, because many readers will not read the second.' },
      {
        say: 'Copy the order. The rating comes first, the reasons second, the action third.',
        board: {
          title: 'The risk email',
          lines: [
            'Bottom line: the rating, in one sentence',
            'Two or three reasons, each with a fact',
            'One recommended action',
            'How sure you are, and what would change it',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line serves a busy manager best?',
          replies: ['Zandia has a long and interesting history', 'I looked at many sources this week', 'My rating for Zandia is moderate to high risk, mainly from currency limits', 'First, some background on the region'],
          right: 2,
          why: 'It states the answer and the main reason at once. Background can follow for those who want it.',
        },
      },
      { say: 'Be honest about limits. Analysts do not predict; they estimate. Say how sure you are, and what new facts would change your rating.' },
      {
        code: {
          title: 'Write the risk email',
          kind: 'write',
          prompt: 'To your manager, in six to nine sentences: give a rating for Zandia, two reasons from the case card, one recommended action and what would change your view.',
          starter: 'Hi, here is my view.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Six to nine sentences', sentences: [6, 9] },
            { name: 'Gives a rating', uses: '(low|moderate|high|medium)\\W+(to\\W+)?(risk|rating)?|rating', flags: 'i' },
            { name: 'Uses facts from the case', count: '(currency|election|border|court)', min: 2, flags: 'i' },
            { name: 'Recommends an action', uses: '(recommend|suggest|should|propose|I would)', flags: 'i' },
            { name: 'Says what would change the view', uses: '(change my|would change|if |unless|revise)', flags: 'i' },
            { name: 'Avoids false certainty', lacks: '\\b(guarantee|guaranteed|definitely|certain|certainly)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the rating and the main reason: “My rating is moderate to high risk, mainly because of currency limits.”',
            'Then give two facts, one action such as splitting orders between two suppliers, and “I would change my view if…”',
          ],
          solution: 'My rating for Zandia is moderate to high risk, mainly because of its currency limits. Foreign currency limits began last year, so we could be paid on paper and still be unable to bring the money home. The next election has also been delayed, which makes the rules of power harder to predict. The border dispute is a smaller concern for a supplier inland. I recommend we place a small first order and split future orders with a second supplier elsewhere. I would change my view if the election were held fairly and the limits were lifted.',
          review: 'Look for the rating first, two facts from the case, one clear action, and a statement of what would change the view, in measured words.',
          after: 'Answer first, reasons second, action third. That is the email a manager actually reads.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would rank two political risks, and why you would not rank by how scary they sound.',
          look: ['likely', 'cost', 'impact', 'expected', 'rank'],
          model: 'I would weigh each risk by how likely it is and how much it would cost, and rank by the product. A dramatic risk that is unlikely to touch us can matter less than a dull one that is already happening.',
        },
      },
    ],
    recap: [
      'Political risk comes in repeating kinds: seizure, money transfer, violence, rule changes and weak courts.',
      'Weigh each risk by likelihood times impact, and rank by that, not by how dramatic it sounds.',
      'Check several sources, such as the World Bank, Freedom House and travel advisories, and compare them.',
      'Write the bottom line first, then reasons, one action and what would change your view.',
    ],
    words: [
      { term: 'political risk', means: 'the chance that politics will cost a business money or safety abroad' },
      { term: 'transfer risk', means: 'the chance a government limits moving money out of the country' },
      { term: 'expected loss', means: 'likelihood times impact: a way to compare risks of different sizes' },
      { term: 'triangulate', means: 'check several different sources to see whether they point the same way' },
      { term: 'bottom line up front', means: 'putting the answer in the first sentence so the reader gets it at once' },
    ],
    homework: {
      deed: 'Write a one-page risk brief on a real country for a made-up firm',
      how: '1) Invent a small firm and a reason to buy from or sell to one real country. 2) List three political risks and score likelihood and impact from 1 to 5 each. 3) Use at least two public sources and note them. 4) Write the email: rating, two reasons, one action. This is practice only, not advice to anyone.',
      link: 'https://data.worldbank.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pols202-10',
    title: 'Election observation and reporting',
    minutes: 14,
    goals: [
      'Explain what election observers do and what they must not do',
      'Check a polling station against a checklist and reconcile its numbers',
      'Write a neutral incident note that someone else can verify',
    ],
    steps: [
      {
        say: 'Elections are where comparative politics meets real life. Observers watch them worldwide. Today you learn the job and the discipline behind it.',
        board: {
          title: 'POLS 202 · Lesson 10: Election observation',
          lines: [
            'What observers do, and must not do',
            'A polling-station checklist',
            'Reconciling the numbers',
            'Neutral reporting',
          ],
        },
      },
      { say: 'The case. You are an observer at a polling station in a made-up country, Verita. Every vote has the same parts: people, a box, a list and a count.' },
      { say: 'Observers come from groups such as the OSCE’s election office, the Carter Center and the European Union, and from civic groups inside the country.' },
      {
        say: 'The rules matter more than the tools. Observers follow a code of conduct. Copy its core.',
        board: {
          title: 'The observer’s code',
          lines: [
            'Be impartial: no favorite party or candidate',
            'Do not interfere: never give orders to officials',
            'Be accurate: record only what you saw yourself',
            'Respect the secret ballot and voters’ privacy',
          ],
        },
      },
      { say: 'This code comes from the Declaration of Principles for International Election Observation, endorsed in 2005 and now used by most major groups.' },
      { say: 'Why no interference? An observer who steps in becomes part of the event. The aim is to report what happens, not to run the polling station.' },
      {
        say: 'Observers carry a checklist for each stage of the day, so that every station is judged the same way. Copy the stages.',
        board: {
          title: 'The day at a polling station',
          lines: [
            'Opening: the box shown empty, then sealed',
            'Voting: identity checked, ballot secret, no pressure',
            'Closing: last voters in line may still vote',
            'Counting: ballots shown, counted aloud, results posted',
            'Complaints: recorded, and how they were answered',
          ],
        },
      },
      {
        check: {
          ask: 'At a polling station, an official tells a voter how to mark her ballot. Which part of the checklist is that?',
          replies: ['Opening', 'Secrecy and freedom from pressure while voting', 'Counting', 'Complaints'],
          right: 1,
          why: 'Voters must choose in secret and without pressure. An official guiding a vote breaks both. The observer records it and does not step in.',
        },
      },
      {
        solve: {
          title: 'Reconcile the numbers',
          prompt: 'A station has 800 registered voters. Its ballot box holds 560 ballots. What is the turnout, as a percent of registered voters?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Turnout is ballots cast divided by registered voters, times 100.',
            '560 ÷ 800 = 0.7.',
          ],
          solution: '560 ÷ 800 = 0.70, which is 70 percent. Observers also check that the number of ballots matches the number of signatures on the voter list. A gap is something to record.',
          after: 'Seventy percent. A normal number can still hide a mismatch, so check the signatures too.',
        },
      },
      { say: 'Now a second number. The list has 556 signatures but the box holds 560 ballots. A gap of four is not proof of fraud. It could be a miscount.' },
      { say: 'Your job is to write down the gap, the time, and what officials said about it. Judging why is for investigators, not for you at the station.' },
      { say: 'Observers also tell the stations apart by number, so a report can say exactly which of hundreds of stations a fact came from.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Observe a polling station',
          at: 2,
          intro: 'Come to the ballot table. This is a model of a polling station in Verita, with its box, list and a checklist. Observe, and decide what to record.',
          steps: [
            {
              do: 'Check the opening',
              see: 'The box is shown to the room as empty and sealed with a numbered strip. The strip number is written in the book. Everyone watches.',
            },
            {
              do: 'Notice a problem during voting',
              ask: 'A man stands near the booth and watches voters mark their ballots. What do you do?',
              replies: ['Order him away', 'Record what you saw, the time and who responded', 'Ignore it'],
              right: 1,
              why: 'Observers do not give orders. Record the facts exactly, and mention it to the station chair only if the code of conduct for your group allows it.',
            },
            {
              do: 'Compare the counts',
              ask: 'At closing, signatures total 556 and ballots total 560. What belongs in your report?',
              replies: ['“Fraud occurred here”', 'The two numbers, the gap of four and any explanation officials gave', 'Nothing, since four is small'],
              right: 1,
              why: 'Report the numbers and the explanation as facts. Do not label it fraud, since you cannot know the cause from the station.',
            },
            {
              do: 'Choose the better note',
              ask: 'Which note is neutral and checkable?',
              replies: ['The officials were obviously biased', 'At 2:10 p.m., an official pointed to a party symbol while a voter marked her ballot', 'It was a messy, unfair day'],
              right: 1,
              why: 'It names a time, an action and a place. Another person could verify it. The other two are opinions.',
            },
          ],
          record: 'In your own words: why does an observer record facts rather than conclusions?',
          after: 'Observers earn trust by being precise and fair, and by never taking sides.',
        },
      },
      {
        say: 'Good notes follow one pattern. Copy it. A stranger reading your note a month later should be able to see what you saw.',
        board: {
          title: 'The incident note',
          lines: [
            'Where and when: station, date and exact time',
            'What happened: one action, in plain words',
            'Who was involved: by role, not by guess',
            'What you did: usually nothing but watch and record',
          ],
        },
      },
      {
        check: {
          ask: 'Which wording belongs in an observer’s incident note?',
          replies: ['The chair was clearly cheating for the governing party', 'At 4:35 p.m. the chair let seven people vote after the doors closed at 4:00', 'The voters looked afraid', 'Elections here are not honest'],
          right: 1,
          why: 'It gives a time, a count and an action anyone can check. The others judge motives or the whole country without evidence.',
        },
      },
      { say: 'Privacy is part of the job. Never write down how someone voted, and do not photograph ballots or voters. A secret ballot protects the voter first.' },
      {
        code: {
          title: 'Write an incident note',
          kind: 'write',
          prompt: 'At Verita station 14, at 3:20 p.m., a party worker handed small gifts to voters in line, about 20 meters from the door. In three to six sentences, write a neutral incident note.',
          starter: 'The party worker was bribing voters.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the place', uses: '(station 14|Station 14|Verita)', flags: '' },
            { name: 'Gives the time', uses: '(3:20|3.20|twenty past three)', flags: 'i' },
            { name: 'Describes the action in plain words', uses: '(handed|gave|gifts|line|voters)', flags: 'i' },
            { name: 'Says what the observer did', uses: '(I recorded|I noted|I did not|did not intervene|I watched|observed)', flags: 'i' },
            { name: 'Avoids accusations and opinion', lacks: '\\b(bribe|bribing|bribed|corrupt|cheating|crooked|obviously|clearly)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the where and the when: “At 3:20 p.m. at Verita station 14…”',
            'Describe the act, say you recorded it and did not intervene, and leave out words like “bribe.”',
          ],
          solution: 'At 3:20 in the afternoon at Verita station 14, a person wearing a party badge handed small gifts to several voters in the line. The line was about 20 meters from the polling station door. I counted six people who received something before I looked away. I did not speak to the worker or to voters, in keeping with my group’s code. I recorded the time, the place and what I saw, and I will pass the note to my team leader. Whether the gifts broke the law is for others to decide.',
          review: 'Look for a place, a time, a plain description of the act, what the observer did, and no accusation or opinion.',
          after: 'Exact, fair and checkable. A team leader can build a report on a note like that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four rules of the observer’s code, and which you think is hardest to keep.',
          example: 'Be impartial, do not interfere, be accurate, protect the secret ballot. Not interfering is hardest, because you may see something wrong and want to act.',
        },
      },
    ],
    recap: [
      'Observers are impartial, do not interfere, record only what they saw and protect the secret ballot.',
      'A checklist covers each stage: opening, voting, closing, counting and complaints.',
      'Reconcile the numbers: turnout, and whether ballots match signatures. Record any gap and the explanation.',
      'An incident note gives where, when, what, who and what you did, with no accusations.',
    ],
    words: [
      { term: 'election observer', means: 'a trained, impartial person who watches an election and reports what they see' },
      { term: 'impartiality', means: 'taking no side in a contest' },
      { term: 'turnout', means: 'the share of registered voters who cast a ballot' },
      { term: 'reconcile', means: 'check that two sets of numbers that should agree actually do' },
      { term: 'incident note', means: 'a short, factual record of one event, with time and place' },
    ],
    homework: {
      deed: 'Read one election observation report and fill a checklist from it',
      how: '1) Open one published election observation report from a group such as the OSCE or the Carter Center, and read its summary. 2) Make a five-row checklist: opening, voting, closing, counting, complaints. 3) Fill each row with one fact from the report and note the page. 4) Write two neutral sentences on what stood out.',
      link: 'https://www.osce.org/odihr/elections',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pols202-11',
    title: 'Aid work: reading the local politics',
    minutes: 14,
    goals: [
      'Map who holds power and who has a stake in a development project',
      'Apply “do no harm” to a program in a divided or fragile place',
      'Write a short memo with a stakeholder map and three risks',
    ],
    steps: [
      {
        say: 'Aid workers never arrive to a blank page. They arrive to rulers, rivals and rules. Today you practice reading those before a project starts.',
        board: {
          title: 'POLS 202 · Lesson 11: Aid and local politics',
          lines: [
            'The case: a school in a divided region',
            'Mapping stakeholders',
            'Do no harm',
            'The memo',
          ],
        },
      },
      { say: 'The case. A charity wants a school in Norland, a made-up country with a weak state and two rival communities. Size up the politics.' },
      { say: 'Local politics decides more than money does. A school with no permit, no teachers or no safe road is a building, not a school.' },
      { say: 'Good intentions are not a plan. Even a simple school raises questions: who owns the land, who picks the teachers and which community gets the seats?' },
      {
        say: 'Start with a stakeholder list, which means everyone who can help the project, block it or be affected by it. Copy the usual groups.',
        board: {
          title: 'Who counts as a stakeholder',
          lines: [
            'Central and local officials',
            'Traditional or religious leaders',
            'Armed groups and local strongmen',
            'Families and teachers who will use the school',
            'Donors and your own organization',
          ],
        },
      },
      { say: 'Next sort them. Two questions: how much power does each have over the project, and how much does each care? Plot them on a grid.' },
      {
        say: 'This power and interest grid is a standard tool in business, aid and government. Copy its four boxes and what you do in each.',
        board: {
          title: 'Power and interest grid',
          lines: [
            'High power, high interest: work closely with them',
            'High power, low interest: keep them informed and onside',
            'Low power, high interest: listen and involve them',
            'Low power, low interest: keep watching',
          ],
        },
      },
      {
        check: {
          ask: 'A local commander has no interest in schools but could block the road to the site. Where does he go on the grid?',
          replies: ['Low power, low interest', 'Low power, high interest', 'High power, high interest', 'High power, low interest'],
          right: 3,
          why: 'He has the power to stop the project and little interest in it. You keep him informed and onside so that he does not block it.',
        },
      },
      { say: 'Now the field’s key idea, from Mary Anderson’s “Do No Harm” work: aid is never neutral. Resources and jobs change who is strong in a divided place.' },
      {
        say: 'Ask four questions about any program. Copy them. They are the heart of what is called a conflict-sensitive approach.',
        board: {
          title: 'Do no harm: four questions',
          lines: [
            'Who gets the benefit, and who is left out?',
            'Does it feed an armed group or a local strongman?',
            'Does it bring divided groups together or push them apart?',
            'Could it make the people we help less safe?',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per person',
          prompt: 'The school costs $24,000 to build and will serve 600 children. What is the cost per child, in dollars?',
          answer: 40,
          unit: 'dollars per child',
          hints: [
            'Divide the total cost by the number of children.',
            '24,000 ÷ 600.',
          ],
          solution: '24,000 ÷ 600 = 40. The school costs $40 per child at the start. Donors ask this, but it is only a starting point, since upkeep and teachers cost more.',
          after: 'Forty dollars each. Donors will ask, and you should know what the number leaves out.',
        },
      },
      { say: 'Know the common documents. A logframe sets out goals and measures. A risk register lists what could go wrong. A donor report says what happened.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Place the stakeholders',
          at: 0,
          intro: 'Come to the demonstration table. Stakeholder cards for Norland lie beside a blank power and interest grid. Place them, then judge the program.',
          steps: [
            {
              do: 'Read the cards',
              see: 'The regional governor controls land permits. The women’s association wants a school badly but has little formal power. A militia leader controls the road. The two communities each want the school on their side.',
            },
            {
              do: 'Place the governor',
              ask: 'The governor controls permits and cares about the project’s politics. Which box?',
              replies: ['High power, high interest', 'Low power, low interest', 'Low power, high interest'],
              right: 0,
              why: 'He can approve or block it, and he cares. Work closely with him and keep a record of what you agree.',
            },
            {
              do: 'Place the women’s association',
              ask: 'The association has little power but a strong interest. What do you do?',
              replies: ['Ignore them', 'Listen to them and involve them in planning', 'Ask them to leave it to the officials'],
              right: 1,
              why: 'They will use the school and know local needs. Involving low-power, high-interest groups also makes a project fairer and more lasting.',
            },
            {
              do: 'Apply do no harm',
              ask: 'The only site that the militia will allow is in one community’s area. What is the main worry?',
              replies: ['The cost of the land', 'That the school favors one community and deepens the split', 'That the building will be too small'],
              right: 1,
              why: 'Where a school stands says who it is for. A site that only one side can reach may widen the divide, so discuss alternatives with both.',
            },
          ],
          record: 'In your own words: how could a well-meant project do harm in a divided place?',
          after: 'You mapped power and tested the plan against harm. That is how careful agencies work.',
        },
      },
      { say: 'Honesty about limits is part of the work. You will not know everyone’s motives. State what you know, what you are guessing and how you will check.' },
      {
        check: {
          ask: 'Which is the best way to handle a stakeholder whose motives you are unsure of?',
          replies: ['Assume the worst and say so', 'Assume the best and say nothing', 'State what you know and what you are guessing, and plan to check', 'Leave them off the map'],
          right: 2,
          why: 'A map that shows its guesses can be improved. Leaving someone off, or assuming, builds your plan on a hidden error.',
        },
      },
      {
        say: 'The result goes in a short memo to the program director. Copy its parts. A busy director should see the risks in under a minute.',
        board: {
          title: 'The program memo',
          lines: [
            'Recommendation: go, change or wait, in one line',
            'The map: who matters most, and what each wants',
            'Three risks, each with a first step to reduce it',
            'What you still need to find out, and from whom',
          ],
        },
      },
      {
        code: {
          title: 'Write the program memo',
          kind: 'write',
          prompt: 'To the director, in six to nine sentences: recommend go, change or wait for the Norland school, name two stakeholders and what they want, and give two risks with a step for each.',
          starter: 'I think we should build the school.',
          tests: [
            { name: 'Between 75 and 190 words', words: [75, 190] },
            { name: 'Six to nine sentences', sentences: [6, 9] },
            { name: 'Gives a recommendation', uses: '(recommend|we should|I suggest|go ahead|wait|change)', flags: 'i' },
            { name: 'Names two stakeholders', count: '(governor|militia|women|association|community|communities|commander)', min: 2, flags: 'i' },
            { name: 'Names risks', uses: '(risk|worry|concern|could|might)', flags: 'i' },
            { name: 'Gives a step to reduce a risk', uses: '(first step|to reduce|we can|talk to|meet with|consult|ask both|alternative site)', flags: 'i' },
            { name: 'Says what is still unknown', uses: '(do not know|don’t know|still need|unknown|need to find out|check)', flags: 'i' },
          ],
          hints: [
            'Open with “I recommend we go ahead, with changes,” then say why in one sentence.',
            'Name the governor and the women’s association, give two risks, and say what you still need to find out.',
          ],
          solution: 'I recommend we go ahead with changes to the site plan. The regional governor controls land permits, and he wants to be seen as an ally of the project. The women’s association has little formal power but knows what families need, so we should involve it early. The main risk is that a site in one community’s area will deepen the split, so a first step is to meet both communities about an alternative site. A second risk is that the militia leader who controls the road could demand payment, so we should ask local leaders how others have handled it. We still need to find out who owns the land.',
          review: 'Look for a clear recommendation, two named stakeholders with their interests, two risks with a step each, and an honest line on what is unknown.',
          after: 'A recommendation, a map and a plan for harm. A director can act on that.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why aid is never neutral in a divided place.',
          look: ['resources', 'jobs', 'power', 'groups', 'harm', 'who'],
          model: 'Aid brings money, jobs and status, and those change who is strong in a place. In a divided community, who benefits or is left out can deepen a split, so a good plan asks who gains and who loses.',
        },
      },
    ],
    recap: [
      'List every stakeholder, then place each on a grid of power and interest to decide how to work with them.',
      'Aid is never neutral: ask who benefits, who is left out, and whether the program feeds a strongman or deepens a divide.',
      'Know the common documents: a logframe, a risk register and a donor report.',
      'A good memo recommends, maps who matters, names three risks with a first step each and says what is unknown.',
    ],
    words: [
      { term: 'stakeholder', means: 'anyone who can help, block or be affected by a project' },
      { term: 'power and interest grid', means: 'a four-box chart that sorts stakeholders by their power and their concern' },
      { term: 'do no harm', means: 'the principle that aid should not make a conflict or a hardship worse' },
      { term: 'logframe', means: 'a planning table of a project’s goals, activities and how success will be measured' },
      { term: 'risk register', means: 'a list of what could go wrong, how likely each is and what to do about it' },
    ],
    homework: {
      deed: 'Map the stakeholders in a real local issue and name one possible harm',
      how: '1) Pick a local issue you can read about, such as a new bus route or a school boundary change. 2) List at least six stakeholders. 3) Draw a four-box power and interest grid on paper and place each one. 4) Write one way a decision could hurt a group and one step to reduce it. Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pols202-12',
    title: 'Briefing a decision-maker',
    minutes: 14,
    goals: [
      'Structure a one-page briefing with the bottom line first',
      'State how sure you are in words a decision-maker can use',
      'Keep a briefing fair, sourced and honest about what is unknown',
    ],
    steps: [
      {
        say: 'Every skill so far ends in the same place: a busy person who has to decide. Today you learn to brief them, in writing and out loud.',
        board: {
          title: 'POLS 202 · Lesson 12: Briefing a decision-maker',
          lines: [
            'The case: a legislator before a trip',
            'Bottom line first',
            'How sure are you',
            'Fair, sourced, honest',
          ],
        },
      },
      { say: 'The case. Legislator Ms. Ortega leaves Monday for meetings in a country she barely knows. She asks for one page and ten minutes of your time.' },
      { say: 'Staff, diplomats and analysts do this daily. The reader is smart but short of time, and cannot stop mid-meeting to ask the writer questions.' },
      {
        say: 'A briefing memo has a standard shape in government and in business. Copy it.',
        board: {
          title: 'The briefing memo',
          lines: [
            'Heading: to, from, date, subject',
            'Bottom line: what she most needs to know',
            'Background: only what she needs to follow it',
            'Options or questions to raise, with a recommendation',
            'What we do not know, and sources',
          ],
        },
      },
      { say: 'The bottom line goes first. If she reads only that, she should walk into the room prepared. Everything after is for anyone who has the time.' },
      { say: 'Keep it to one page. This is not a lack of rigor. It forces you to decide what matters, and that is the real work.' },
      {
        check: {
          ask: 'Which belongs first in a one-page briefing?',
          replies: ['The history of the country', 'The bottom line the reader most needs', 'A list of sources', 'Your methods'],
          right: 1,
          why: 'If the reader stops after the first lines, those lines should carry the point. History, sources and method can follow for those who want them.',
        },
      },
      { say: 'Now certainty. A decision-maker needs to know how firmly you hold a view. “Might” and “probably” mean different things to different people.' },
      {
        say: 'Many analysts state confidence as low, moderate or high, and say what it rests on. Copy the habit.',
        board: {
          title: 'Saying how sure you are',
          lines: [
            'High confidence: strong evidence from several sources',
            'Moderate: good evidence, but gaps or some conflict',
            'Low: thin or disputed evidence; a best guess',
            'Always add the reason for the level',
          ],
        },
      },
      {
        solve: {
          title: 'Count the talking time',
          prompt: 'Ms. Ortega gives you a 10-minute slot. A good oral brief uses half of it and leaves the rest for her questions. How many seconds should your brief last?',
          answer: 300,
          unit: 'seconds',
          hints: [
            'Half of 10 minutes is 5 minutes.',
            '5 minutes × 60 seconds.',
          ],
          solution: 'Half of 10 minutes is 5 minutes, and 5 × 60 = 300 seconds. Practice it aloud with a timer. Most people talk longer than they think.',
          after: 'Three hundred seconds. The rest is hers, because questions show what she most wants to know.',
        },
      },
      { say: 'Fairness is part of the craft. Give the strongest case for more than one view, even if you favor one. A briefing that spins loses trust.' },
      { say: 'Credit your sources. Say where a claim comes from, and when. “According to the World Bank’s 2023 data” helps her far more than “experts say.”' },
      {
        say: 'Out loud, use the same order. Three beats are enough for a minute. Copy them.',
        board: {
          title: 'A sixty-second brief',
          lines: [
            'Point: the one thing she must know',
            'Proof: two facts, each with its source',
            'Ask: what to raise or request in the room',
          ],
        },
      },
      { say: 'Practice with a timer. Then cut a sentence and practice again. Most first drafts of a brief are a third too long.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'The sixty-second brief',
          at: 1,
          intro: 'Come to the lectern. Odalys plays Ms. Ortega, who has sixty seconds before her car arrives. Put your brief in order.',
          steps: [
            {
              do: 'Hear her request',
              see: 'Odalys, as Ms. Ortega: “I have sixty seconds. What must I know about the country I am visiting, and what should I raise?”',
            },
            {
              do: 'Choose your first sentence',
              ask: 'Which opening serves her best?',
              replies: ['The country has a long and complex history', 'Its coalition may fall within months, so push for commitments that outlast it', 'I have a lot of background to share'],
              right: 1,
              why: 'It gives the finding and what to do about it, in one line. The other two spend her sixty seconds without telling her anything.',
            },
            {
              do: 'Say how sure you are',
              ask: 'You have two good sources, but they disagree on the coalition’s strength. Which fits?',
              replies: ['“I am certain.”', '“Moderate confidence: two good sources disagree on how fragile it is.”', '“Nobody can know.”'],
              right: 1,
              why: 'It gives a level and the reason for it. She now knows to hold the point loosely and to ask for more.',
            },
            {
              do: 'Decide what to leave out',
              ask: 'You have a fascinating fact about the country’s history. What do you do?',
              replies: ['Include it; it shows your knowledge', 'Cut it unless it bears on the decision', 'Put it first'],
              right: 1,
              why: 'A briefing serves the reader’s decision, not the writer’s knowledge. Keep what helps her act, and cut the rest.',
            },
          ],
          record: 'In your own words: what makes a briefing useful to someone who has only a minute?',
          after: 'The shortest briefings are often the hardest to write, and the most useful to read.',
        },
      },
      {
        check: {
          ask: 'Your two sources disagree about a country’s growth. What do you tell the decision-maker?',
          replies: ['Pick the one you like and say nothing', 'Report that sources differ, say which you trust more and why', 'Leave growth out', 'Average them and call it certain'],
          right: 1,
          why: 'Naming the disagreement and your reasoning is honest and useful. Hiding it risks her repeating a figure someone else can challenge.',
        },
      },
      { say: 'One last piece: ethics. Do not spin, do not leak confidential material, and protect people who gave you information. Public service runs on trust.' },
      {
        code: {
          title: 'Write the briefing',
          kind: 'write',
          prompt: 'For Ms. Ortega, in six to nine sentences: begin with the bottom line, give two supporting facts with a source named, say your confidence level and give one question to raise. Use the country of your choice.',
          starter: 'Here is some background on the country.',
          tests: [
            { name: 'Between 80 and 190 words', words: [80, 190] },
            { name: 'Six to nine sentences', sentences: [6, 9] },
            { name: 'Names a real country', uses: `(${COUNTRIES})`, flags: 'i' },
            { name: 'Opens with a bottom line', uses: '^(Bottom line|The key point|Ms\\. Ortega|The main point|In short)', flags: 'i' },
            { name: 'Names a source', uses: '(according to|source|report|data|survey|World Bank|Freedom House)', flags: 'i' },
            { name: 'States a confidence level', uses: '(high|moderate|low) confidence', flags: 'i' },
            { name: 'Gives a question to raise', uses: '(\\bask\\b|\\braise\\b|question)', flags: 'i' },
          ],
          hints: [
            'Start with “Bottom line:” and give the one thing she most needs to know.',
            'Name a source for each fact, say “moderate confidence” and why, and end with a question she can ask.',
          ],
          solution: 'Bottom line: Germany’s federal governments are usually coalitions, so Ms. Ortega’s counterparts will need partners’ consent before they commit to anything. According to Freedom House, Germany is rated Free, so officials will expect open questions in public. Its federal structure also means that some matters are settled by the states, not by the national government. I have moderate confidence in this picture, since sources agree on the structure but differ on how much room a coalition leaves for quick decisions. A question to raise is how the coalition partners would handle a commitment made in this meeting. I would not ask about private party talks.',
          review: 'Look for the bottom line first, two sourced facts, a stated confidence level with its reason, and a useful question, written fairly and without spin.',
          after: 'Answer first, sources named, confidence stated. A decision-maker can rely on that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the order of a briefing, and the one habit that keeps it honest.',
          example: 'Bottom line, background, options, unknowns. Say how sure you are and why, and credit your sources.',
        },
      },
    ],
    recap: [
      'A briefing memo has a heading, bottom line first, background, options with a recommendation, and what is not known.',
      'State confidence as low, moderate or high, with the reason for the level.',
      'Be fair to more than one view, credit sources and say where they disagree.',
      'Keep to one page and about half of any time slot, and cut whatever does not help the reader decide.',
    ],
    words: [
      { term: 'briefing memo', means: 'a short document that gives a decision-maker what they need to act' },
      { term: 'bottom line up front', means: 'putting the key point first so the reader gets it at once' },
      { term: 'confidence level', means: 'a stated degree of certainty, such as low, moderate or high, with its reason' },
      { term: 'spin', means: 'shaping facts to push a view rather than to inform' },
      { term: 'source', means: 'where a claim comes from, named so the reader can check it' },
    ],
    homework: {
      deed: 'Write a one-page briefing for a real official on a country question',
      how: '1) Pick a real official, such as your city council member, and a question about another country, like how it runs elections. 2) Write a one-page memo: heading, bottom line, three facts with sources, your confidence and one question. 3) Time yourself reading it aloud in under five minutes. Save it. Sending it is optional.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pols202-13',
    title: 'Your project: plan a two-country brief',
    minutes: 14,
    goals: [
      'Choose a question that two real countries can help you answer',
      'Pick the pair and the rows you will compare, and the sources for each',
      'Write a plan small enough to finish in four sittings',
    ],
    steps: [
      {
        say: 'This last unit is yours. Over four lessons you will build one real piece of work, a two-page comparison of two countries, and you will keep it.',
        board: {
          title: 'POLS 202 · Lesson 13: Plan your project',
          lines: [
            'The project: a two-page two-country brief',
            'Today: question, pair, rows, sources',
            'Then: gather, check, finish and show',
          ],
        },
      },
      { say: 'Each lesson ends with the next project step as homework. Do it in real life, and by lesson sixteen you will have something to show an employer.' },
      {
        say: 'Here is the whole path. Copy it, because the plan you write today has to fit inside it.',
        board: {
          title: 'Four sittings',
          lines: [
            '13 Plan: question, pair, rows, sources',
            '14 Do: fill the table with sourced facts',
            '15 Check: test your explanation and your numbers',
            '16 Finish: write the brief and show it',
          ],
        },
      },
      { say: 'Do not worry yet about being right. A plan is a bet you are willing to check. You will change it as the evidence comes in, and that is normal.' },
      { say: 'Everything starts with the question. A good one is about a difference: two countries that look alike in some ways and differ in one outcome.' },
      {
        say: 'Copy this test for a question. If yours fails any line, shrink it or sharpen it.',
        board: {
          title: 'A good project question',
          lines: [
            'It asks why or how two countries differ in one outcome',
            'Public data exist for both countries',
            'It can be answered in two pages, not a book',
            'You are curious enough to enjoy it',
          ],
        },
      },
      { say: 'An example. Australia requires citizens to vote, and turnout is usually near nine in ten. In UK general elections it has been nearer 60 to 70 percent.' },
      { say: 'The question: does compulsory voting explain the gap in turnout? It is narrow, it has a clear outcome and the data are public. That is the right size.' },
      {
        check: {
          ask: 'Which of these is the best size for a two-page project question?',
          replies: ['Why do some countries succeed and others fail?', 'Why has turnout differed between two named democracies?', 'What is the best form of government?', 'How did every revolution begin?'],
          right: 1,
          why: 'It names two countries and one outcome you can measure. The others are too broad for two pages, and some cannot be answered with evidence at all.',
        },
      },
      { say: 'Be strict with scope. Two countries, one outcome, eight rows. If you feel the urge to add a third country, write it down for a later project instead.' },
      { say: 'Now pick the pair. Use the designs from unit one. If you want a cause, a most-similar pair holds many things steady, so the difference stands out.' },
      { say: 'Next, write candidate explanations before you look at data. Include a rival to your favorite, because you will test them against each other.' },
      {
        solve: {
          title: 'Budget your sittings',
          prompt: 'Your table will have 8 rows for 2 countries, so 16 cells. Each cell takes about 3 minutes to find and note with its source. How many minutes will the table take?',
          answer: 48,
          unit: 'minutes',
          hints: [
            'First count the cells: 8 rows times 2 countries.',
            '16 cells × 3 minutes.',
          ],
          solution: '8 × 2 = 16 cells. 16 × 3 = 48 minutes. That fits a single sitting of 45 to 60 minutes, so 8 rows is about the most you should plan.',
          after: 'Forty-eight minutes. Plans that count the minutes are the plans that get finished.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Judge the questions',
          at: 0,
          intro: 'Come to the demonstration table. Four draft project questions lie on cards. Pick the keepers and sharpen the rest.',
          steps: [
            {
              do: 'Read the four cards',
              see: 'Card A: Why is democracy good? Card B: Why did Costa Rica keep its democracy while some neighbors did not? Card C: Compare all countries on everything. Card D: Why is the UK’s turnout lower than Australia’s?',
            },
            {
              do: 'Choose the cause-seeking question',
              ask: 'Which card is the best kind for a two-page project?',
              replies: ['Card A', 'Card C', 'Card D'],
              right: 2,
              why: 'It names two countries and one measurable outcome. Card B is good but needs care, and A and C are far too broad.',
            },
            {
              do: 'Sharpen Card B',
              ask: 'Card B is promising but wide. What is the best way to narrow it?',
              replies: ['Add more countries', 'Pick one neighbor and one period, and name the outcome', 'Remove the word “democracy”'],
              right: 1,
              why: 'One neighbor and a period turn a huge topic into a clear most-similar comparison.',
            },
            {
              do: 'List a rival explanation',
              ask: 'For Card D, one explanation is compulsory voting. Which is a good rival?',
              replies: ['Voting is more enjoyable in Australia', 'Differences in how easy it is to register and vote, or in party competition', 'Australia has more rain'],
              right: 1,
              why: 'A rival must be a real, testable cause that could also explain the gap. That is what makes your final claim worth believing.',
            },
          ],
          record: 'In your own words: the question you are leaning toward for your project, and why it is the right size.',
          after: 'You judged, narrowed and found a rival. That is half of a good plan.',
        },
      },
      {
        say: 'Last, the plan itself. It is a one-page note to yourself, and a promise about what you will do. Copy its parts.',
        board: {
          title: 'The project plan',
          lines: [
            'Question: one sentence',
            'Pair and design: why these two countries',
            'Candidate explanations: your favorite and one rival',
            'Eight rows, and a named source for each',
            'Sittings: what you will do in each',
          ],
        },
      },
      {
        check: {
          ask: 'Why write a rival explanation into the plan before gathering data?',
          replies: ['To make the paper longer', 'So that you test your idea fairly instead of only collecting support', 'Because sources require it', 'To avoid using numbers'],
          right: 1,
          why: 'If you only look for evidence for your favorite idea, you will find it. A rival forces a fair test and a more honest conclusion.',
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'In six to nine sentences, write your project plan: the question, the two countries and why, a favorite explanation, a rival, and two sources you will use.',
          starter: 'My project is about two countries.',
          tests: [
            { name: 'Between 80 and 200 words', words: [80, 200] },
            { name: 'Six to nine sentences', sentences: [6, 9] },
            { name: 'States a question', uses: '(why|how|whether|\\?)', flags: 'i' },
            { name: 'Names two countries', uses: `(${COUNTRIES}).*(${COUNTRIES})`, flags: 'is' },
            { name: 'Gives a reason for the pair', uses: '(because|since|both|similar|alike)', flags: 'i' },
            { name: 'Names a rival explanation', uses: '(rival|alternative|another explanation|could also|instead)', flags: 'i' },
            { name: 'Names sources', uses: '(World Bank|Freedom House|Factbook|IPU|IDEA|V-Dem|election commission|source|data)', flags: 'i' },
          ],
          hints: [
            'Start with the question and the two countries: “Why does Australia’s turnout exceed the United Kingdom’s?”',
            'Then say why the pair fits, name a favorite and a rival explanation, and list two sources.',
          ],
          solution: 'My question is why Australia’s voter turnout is higher than the United Kingdom’s. I chose them because both are parliamentary democracies with long traditions of elections, so many other factors are alike. My favorite explanation is that voting is compulsory in Australia. A rival explanation is that registration is easier there or that the party contest feels closer. I will gather turnout and registration rules from the Inter-Parliamentary Union’s data and from International IDEA. I will also use the CIA World Factbook for basic facts. In my first sitting I will build an eight-row table and fill it from these sources.',
          review: 'Look for a clear question, a well-reasoned pair, a favorite and a rival explanation, named sources and a doable plan.',
          after: 'That plan is small enough to finish and honest enough to be tested.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the question you chose and the rival explanation you will test against your favorite.',
          example: 'Question: why does one country’s turnout beat another’s? Favorite: compulsory voting. Rival: easier registration.',
        },
      },
    ],
    recap: [
      'A good project question asks why two countries differ in one measurable outcome, with public data, small enough for two pages.',
      'Pick the pair with a design from unit one, and write a favorite explanation and a rival before you gather any data.',
      'Plan the sittings by counting cells and minutes. About eight rows for two countries fits one sitting.',
      'The plan is one page: question, pair, explanations, eight rows with sources, and what you will do each sitting.',
    ],
    words: [
      { term: 'research question', means: 'the one clear question your project sets out to answer' },
      { term: 'outcome', means: 'the thing that differs between your cases and that you want to explain' },
      { term: 'rival explanation', means: 'a different, testable cause for the same outcome' },
      { term: 'scope', means: 'how much a project covers, which must fit the time you have' },
    ],
    homework: {
      deed: 'Write your one-page project plan',
      how: '1) Pick a question about why two countries differ in one outcome. 2) Choose the pair and say which design it is. 3) Write your favorite explanation and a rival. 4) List eight rows and a named public source for each. 5) Write what you will do in each of the next three sittings. Save it as a page.',
      link: 'https://data.ipu.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pols202-14',
    title: 'Your project: gather sourced evidence',
    minutes: 14,
    goals: [
      'Fill a comparison table with facts that each carry a named source and year',
      'Judge a source by who made it and how it measured things',
      'Paraphrase and cite instead of copying',
    ],
    steps: [
      {
        say: 'You have a plan. Today you do the plain, necessary work of a researcher: gathering facts you can defend, each with its source written next to it.',
        board: {
          title: 'POLS 202 · Lesson 14: Gather evidence',
          lines: [
            'Fill the table, one cell at a time',
            'Log every source as you go',
            'Judge the source, then paraphrase and cite',
          ],
        },
      },
      { say: 'Work row by row, not country by country, so that both columns use the same source and the same year each time. That keeps the table fair.' },
      {
        say: 'Keep a source log beside the table. It costs thirty seconds a fact now and saves hours later. Copy what goes in it.',
        board: {
          title: 'The source log',
          lines: [
            'Who made it: the organization or author',
            'Title, year and the web address',
            'The date you looked at it',
            'The exact fact you took from it',
          ],
        },
      },
      { say: 'Without a log, you will reach the end with a table of numbers you cannot trace. Then you cannot check them, and nobody else can either.' },
      { say: 'Start with easy rows, such as the type of government and the legislature’s size. Early wins build speed and show how each source is laid out.' },
      { say: 'Not all sources are equal. Rank them by who stands behind the numbers and how they were collected.' },
      {
        say: 'Copy a rough ladder. Higher is usually stronger, though you should always ask who is speaking and why.',
        board: {
          title: 'A source ladder',
          lines: [
            'Official statistics and election commissions',
            'International bodies: World Bank, IPU, IDEA, UN',
            'Academic datasets and journals: V-Dem, Polity',
            'Quality news reports that name their sources',
            'Blogs, social posts and party sites: use with care',
          ],
        },
      },
      {
        check: {
          ask: 'You need one country’s turnout at its last election. Which source is strongest?',
          replies: ['A blog post summarizing the vote', 'A party website', 'The country’s election commission, cross-checked with an international dataset', 'A social media post'],
          right: 2,
          why: 'The official body that ran the count is the primary source, and an international dataset lets you check it. A blog or party site may be right but must be verified.',
        },
      },
      { say: 'Also write each fact’s year beside it. A figure without a year is half a fact, and comparing two such figures can quietly mislead.' },
      { say: 'Watch for missing data. Sometimes a number does not exist for a country or year. Write “not available” and say why. Never fill it with a guess.' },
      {
        solve: {
          title: 'Compute a gap',
          prompt: 'Country A’s turnout is 88%. Country B’s is 64%. By how many percentage points does A’s turnout exceed B’s?',
          answer: 24,
          unit: 'percentage points',
          hints: [
            'Subtract the smaller percentage from the larger.',
            '88 − 64.',
          ],
          solution: '88 − 64 = 24 percentage points. Say “percentage points” for the difference between two percentages. Saying “24 percent” would mean something else.',
          after: 'Twenty-four points. Say it that way, so no reader mistakes it for a percentage change.',
        },
      },
      { say: 'Save your work in two places, such as your computer and a cloud folder. A table lost an hour before the deadline is a lesson nobody needs.' },
      { pause: PAUSE },
      {
        lab: {
          title: 'Weigh the sources',
          at: 0,
          intro: 'Come to the demonstration table. Four source cards lie beside a half-filled table. Decide which to trust for each cell.',
          steps: [
            {
              do: 'Read the four cards',
              see: 'Card 1: the election commission’s results page. Card 2: a news article quoting turnout with no source. Card 3: an international dataset for the same election. Card 4: a party’s post claiming record turnout.',
            },
            {
              do: 'Choose the main source',
              ask: 'Which card should fill the turnout cell?',
              replies: ['Card 2', 'Card 4', 'Card 1, checked against Card 3'],
              right: 2,
              why: 'Cards 1 and 3 are official and international, and they let you check each other. A claim with no source, or from a party with a stake, needs checking.',
            },
            {
              do: 'Handle a disagreement',
              ask: 'Card 1 says 66.2% and Card 3 says 66.0%. What do you write?',
              replies: ['66.2%, from the commission, noting the dataset’s 66.0%', 'Average them: 66.1%', 'Leave the cell empty'],
              right: 0,
              why: 'Take the primary source, and note the small gap. Small differences often come from rounding or from counting registered voters differently.',
            },
            {
              do: 'Handle a missing cell',
              ask: 'No source gives registration rules for one country. What do you do?',
              replies: ['Guess from similar countries', 'Write “not available,” say what you tried, and say what it limits', 'Delete the row silently'],
              right: 1,
              why: 'An honest gap is part of the finding. A guess dressed as a fact, or a quietly removed row, makes the table less trustworthy.',
            },
          ],
          record: 'In your own words: how you will decide which source to trust for a number.',
          after: 'You ranked sources, handled a disagreement and admitted a gap. That is real research practice.',
        },
      },
      { say: 'Now words, not just numbers. When you use a source’s explanation, put it in your own words and say whose it is. Copying without credit is plagiarism.' },
      {
        say: 'Copy the three moves of a good paraphrase. They protect you and they make your own thinking visible.',
        board: {
          title: 'Paraphrase and cite',
          lines: [
            'Read it, close it, then write what it said from memory',
            'Change the wording and the sentence shape, not just a few words',
            'Name the source in the same sentence',
          ],
        },
      },
      {
        check: {
          ask: 'Which version correctly handles a source’s sentence?',
          replies: ['Copy it exactly, without a name', 'Swap three words and leave out the source', 'Write it in your words and say, “According to the World Bank…”', 'Leave it out'],
          right: 2,
          why: 'Your own wording plus a named source is honest and clear. Copying or lightly swapping words without credit is plagiarism.',
        },
      },
      {
        code: {
          title: 'Paraphrase and cite',
          kind: 'write',
          prompt: 'A report says: “Voter turnout measures the share of registered voters who cast a ballot, and it varies widely, from under half in some elections to over nine in ten where voting is compulsory.” In two to four sentences, paraphrase it and name the source as “the report.”',
          starter: 'Voter turnout measures the share of registered voters who cast a ballot.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names the source', uses: '(the report|according to|reports|states|says)', flags: 'i' },
            { name: 'Keeps the idea about registered voters and wide variation', uses: '(registered|eligible)[\\s\\S]*(vary|varies|range|differ)|((vary|varies|range|differ)[\\s\\S]*(registered|eligible))', flags: 'i' },
            { name: 'Does not copy the first sentence word for word', lacks: 'Voter turnout measures the share of registered voters who cast a ballot', flags: 'i' },
            { name: 'Mentions compulsory voting', uses: '(compulsory|required|mandatory)', flags: 'i' },
          ],
          hints: [
            'Start with “According to the report,” and say what turnout means in your words.',
            'Then add that it varies a lot, and that it is highest where voting is compulsory.',
          ],
          solution: 'According to the report, turnout tells us how many of the people on the voting list actually voted. It differs a great deal from one election to another. Some elections see fewer than half of registered people take part. Where voting is compulsory, the report says, more than nine in ten do.',
          review: 'Look for the idea kept intact, new wording and sentence shape, a named source and the point about compulsory voting.',
          after: 'Your words, their credit. That is the habit that keeps a researcher’s name clean.',
        },
      },
      {
        explain: {
          ask: 'Explain why you log the source of every fact as you collect it, not at the end.',
          look: ['source', 'trace', 'check', 'later', 'cite'],
          model: 'If I log the source as I go, I can trace and check every number and cite it correctly. If I wait until the end, I forget where facts came from, and I cannot defend the table.',
        },
      },
    ],
    recap: [
      'Fill the table row by row so both countries use the same source and year, and log each source as you take it.',
      'Rank sources by who stands behind the numbers: official statistics, international bodies, academic datasets, then news and blogs.',
      'When sources disagree, take the primary one, note the gap and say why. When data are missing, write “not available.”',
      'Paraphrase in your own words and name the source in the same sentence. Say “percentage points” for gaps.',
    ],
    words: [
      { term: 'primary source', means: 'the body that produced the original data, such as an election commission' },
      { term: 'source log', means: 'a running list of where each fact came from, with date and address' },
      { term: 'paraphrase', means: 'restating an idea in new wording and sentence shape, with credit to the source' },
      { term: 'plagiarism', means: 'presenting someone else’s words or ideas as your own' },
      { term: 'percentage points', means: 'the unit for the difference between two percentages' },
    ],
    homework: {
      deed: 'Fill your eight-row table, with a source and year for every cell',
      how: '1) Open your plan from last time. 2) Fill the table row by row for both countries, using public sources such as the CIA World Factbook, IPU Parline, International IDEA, Freedom House and the World Bank. 3) Beside each cell write the source, year and web address. 4) Mark any gaps “not available.” Save the table and the source log.',
      link: 'https://data.ipu.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pols202-15',
    title: 'Your project: check and improve it',
    minutes: 13,
    goals: [
      'Test your favorite explanation against a rival and a counter-case',
      'Recheck your numbers and sources for slips',
      'Get a fair reading from another person and use it',
    ],
    steps: [
      {
        say: 'Your table is full. Now comes the step that separates a school exercise from real work: you try to prove yourself wrong, and you fix what you find.',
        board: {
          title: 'POLS 202 · Lesson 15: Check and improve',
          lines: [
            'Test the explanation against a rival',
            'Recheck the numbers and sources',
            'Ask a reader, then revise',
          ],
        },
      },
      { say: 'People believe their favorite idea too easily. The cure is to give the rival explanation a fair chance, as a lawyer for the other side would.' },
      {
        say: 'Go back to the tools of lesson eight. Run your project through this list, and write one line for each answer.',
        board: {
          title: 'The stress test',
          lines: [
            'What would I see if my favorite were wrong?',
            'Does the rival explain the table as well or better?',
            'Is there a counter-case I left out?',
            'Is a third factor behind both sides of my pattern?',
          ],
        },
      },
      { say: 'Say yours is the turnout case. Favorite: compulsory voting. Rival: easier registration. Which does the table support? Perhaps both. Then say so.' },
      { say: 'An honest finding can be “the evidence fits both explanations and cannot separate them.” That is a result, and it says what data would settle it.' },
      {
        check: {
          ask: 'Your table fits your favorite explanation and the rival equally well. What should your brief say?',
          replies: ['Only the favorite, since you chose it', 'That the evidence fits both, and what more evidence would separate them', 'Nothing about the rival', 'That the rival is false'],
          right: 1,
          why: 'Saying what the evidence can and cannot settle is honest and useful. Hiding the rival would mislead the reader, and calling it false would claim too much.',
        },
      },
      {
        say: 'Rechecking has its own routine. Copy it. It takes ten minutes and catches most slips before a reader does.',
        board: {
          title: 'The recheck routine',
          lines: [
            'Recompute one figure from the others',
            'Look at every year and unit in the table',
            'Open two sources again and compare to your cells',
            'Read the bottom line against the table',
          ],
        },
      },
      { say: 'Next, recheck. Most errors in student and professional work are small: a swapped column, a wrong year or a misread decimal.' },
      {
        solve: {
          title: 'Recheck a figure',
          prompt: 'Your table says turnout was 66%, with 45,000,000 registered voters and 29,700,000 ballots. Recompute turnout from the other two numbers. What percent do you get?',
          answer: 66,
          unit: 'percent',
          hints: [
            'Turnout is ballots divided by registered voters, times 100.',
            '29,700,000 ÷ 45,000,000 = 0.66.',
          ],
          solution: '29,700,000 ÷ 45,000,000 = 0.66, which is 66 percent. The three numbers agree. If they had not, one of them would be a copying slip to track down.',
          after: 'Sixty-six. The numbers agree, and checking took one minute.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Red-team the project',
          at: 1,
          intro: 'Come to the lectern. Odalys will attack a sample project the way a hard-nosed reviewer would. You respond, and fix what is weak.',
          steps: [
            {
              do: 'Hear her first objection',
              see: 'Odalys: “Your two countries also differ in how many parties compete. You credit compulsory voting, but maybe party competition drives turnout.”',
            },
            {
              do: 'Respond to the third factor',
              ask: 'What is the best response?',
              replies: ['Ignore it; the idea is already settled', 'Add a row for party competition and say what the data show', 'Remove the row about parties'],
              right: 1,
              why: 'A real objection is a gift. Adding the row tests it, and your brief becomes stronger whichever way the data fall.',
            },
            {
              do: 'Hear her second objection',
              see: 'Odalys: “Your table’s turnout figures come from different years, and one is not sourced.”',
            },
            {
              do: 'Decide what to fix',
              ask: 'What do you do first?',
              replies: ['Defend the table as it is', 'Match the years and source the cell, or mark it not available', 'Delete the turnout row'],
              right: 1,
              why: 'A gap you can fix, you fix. Mismatched years or a missing source are exactly what a reviewer will catch.',
            },
          ],
          record: 'In your own words: the weakest point in your own project, and how you will repair it.',
          after: 'She found two weak points and you repaired both. Do the same to yourself, and your readers will have less to find.',
        },
      },
      { say: 'Expect to find mistakes. Everyone does. Finding one before your reader does is the whole point of this lesson, so be pleased, not discouraged.' },
      { say: 'Fix the big things first: the point, the table and the limits. Polish the wording only after those hold, or you will polish sentences you later cut.' },
      { say: 'Then get a reader. Pick a friend or family member who has not studied this. Ask them to read your plan and your table and tell you what is unclear.' },
      {
        say: 'Ask three specific questions. Copy them. They get far better feedback than “Is it good?”',
        board: {
          title: 'Questions for your reader',
          lines: [
            'What do you think my main point is?',
            'Where did you get lost or bored?',
            'What would you want to know that I did not say?',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader says, “I could not tell what your main point was.” What is the best response?',
          replies: ['Tell them they did not read closely', 'Rewrite the opening so the main point comes first', 'Make the table longer', 'Ignore them; they are not an expert'],
          right: 1,
          why: 'A reader’s confusion is the most useful signal you will get. Usually it means the point is buried, so move it to the top.',
        },
      },
      { say: 'Log each change in two lines: the problem and what you did. That log is also good material for the interview story you will tell next lesson.' },
      {
        code: {
          title: 'Write the limits paragraph',
          kind: 'write',
          prompt: 'Write the “limits” paragraph of your brief: in four to seven sentences, name one rival explanation, one thing the data cannot show and one step that would give a stronger answer.',
          starter: 'My project has some limits.',
          tests: [
            { name: 'Between 60 and 170 words', words: [60, 170] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Names a rival explanation', uses: '(rival|alternative|another explanation|could also|may also)', flags: 'i' },
            { name: 'Says what the data cannot show', uses: '(cannot|can’t|does not show|do not show|cannot tell|not enough)', flags: 'i' },
            { name: 'Names a step for a stronger answer', uses: '(would need|a stronger|more cases|further|next step|to test this)', flags: 'i' },
            { name: 'Avoids overclaiming', lacks: '\\b(prove|proves|proved|proof|certainly|always|never)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the rival: “Another explanation is that registration rules differ.”',
            'Then say what two countries cannot show, and what extra cases or data you would add.',
          ],
          solution: 'This comparison has clear limits. Another explanation for the turnout gap is that registration is easier in one country, and my table cannot separate that from compulsory voting. Two countries also cannot show whether the pattern holds elsewhere. The figures come from different election years, which may blur the gap slightly. A stronger answer would need more cases, including countries that changed their voting rules. It would also help to compare turnout before and after such a change.',
          review: 'Look for a named rival explanation, an honest statement of what the data cannot show, a next step and no overclaiming.',
          after: 'Naming your limits is not weakness. It is why a reader trusts the rest.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three changes you will make to your project after this stress test.',
          example: 'Match the years, add a row for party competition, and move my main point to the first line.',
        },
      },
    ],
    recap: [
      'Stress-test your favorite explanation: what would show it wrong, does the rival fit as well, is there a counter-case or a third factor?',
      'Honest findings can be “the evidence fits both and cannot separate them,” with the evidence that would.',
      'Recheck numbers by recomputing one figure from the others, and check years, units and sources for slips.',
      'Ask a reader three specific questions, treat confusion as a signal, and log what you changed.',
    ],
    words: [
      { term: 'stress test', means: 'deliberately trying to break your own argument to find its weak points' },
      { term: 'red team', means: 'a person or group assigned to challenge a plan as an opponent would' },
      { term: 'limitation', means: 'something your evidence cannot show, stated openly' },
      { term: 'revise', means: 'change your work after finding what is weak or unclear' },
    ],
    homework: {
      deed: 'Stress-test your project and have a real person read it',
      how: '1) Write what you would see if your favorite were wrong, and add one row to test your rival. 2) Recompute two figures from other figures in your table. 3) Ask someone to read your plan and table and answer the three questions from today. 4) Write a change log of what you fixed. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pols202-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Assemble a two-page brief with the bottom line first',
      'Describe the project on a résumé and in an interview without overclaiming',
      'Choose a next step for learning more',
    ],
    steps: [
      {
        say: 'Last lesson. You have a plan, a sourced table and a stress-tested argument. Now you turn them into a finished brief and learn how to show it.',
        board: {
          title: 'POLS 202 · Lesson 16: Finish and show it',
          lines: [
            'Assemble the two-page brief',
            'Résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Think of the reader first. Someone opens your file with a minute to spare. What must they find in the first ten lines?' },
      {
        say: 'Copy the layout. It is the same shape as the briefing memo from lesson twelve, grown to two pages.',
        board: {
          title: 'The two-page brief',
          lines: [
            'Title and one-line question',
            'Bottom line: your answer and how sure you are',
            'The table, with sources and years',
            'Explanation, rival and limits, in short paragraphs',
            'Source list',
          ],
        },
      },
      { say: 'Write the bottom line last, even though it appears first. Only when everything else is done do you know exactly what you can claim.' },
      { say: 'Cut anything that does not help the reader decide whether to believe your answer. A shorter brief with every line earning its place beats a long one.' },
      {
        check: {
          ask: 'Where does the bottom line go, and when do you write it?',
          replies: ['First on the page, and written last', 'Last on the page, and written first', 'In the middle, written second', 'Left out; the table speaks for itself'],
          right: 0,
          why: 'The reader needs the answer first. You can only state it truthfully once the analysis is done, so you write it last.',
        },
      },
      { say: 'Check the format. Label the columns, give the table a title, put the year and source under each figure, and keep one font and clean spacing.' },
      {
        say: 'Now to show it. A project helps you only if people can see it and understand it quickly. Copy the places it can live.',
        board: {
          title: 'Where to show it',
          lines: [
            'A portfolio folder or a simple personal page',
            'A line under Projects on your résumé',
            'A story ready for interviews',
            'A sample you can send when asked',
          ],
        },
      },
      { say: 'A résumé line has a pattern: a strong verb, what you did, with what, and a result or a skill. Never claim more than you did.' },
      {
        solve: {
          title: 'Fit it in a page',
          prompt: 'Your brief has 5 parts. The two pages hold about 1,000 words, and the table and source list use 300 of them. If the three remaining parts split the rest evenly, how many words does each get?',
          answer: 233,
          tolerance: 1,
          unit: 'words',
          hints: [
            'Subtract the table and source list: 1,000 − 300.',
            '700 words shared among 3 parts is about 233 each.',
          ],
          solution: '1,000 − 300 = 700 words left. 700 ÷ 3 is about 233 words per part. Plan lengths like this, and you will not run out of room at the end.',
          after: 'About 233 words each. That is roughly one tight paragraph per part.',
        },
      },
      { pause: PAUSE },
      {
        lab: {
          title: 'Strengthen the line',
          at: 0,
          intro: 'Come to the demonstration table. Four résumé lines about the same project lie on cards. Pick the best and fix the others.',
          steps: [
            {
              do: 'Read the four lines',
              see: 'A: Did a politics project. B: Wrote a two-page comparison of voter turnout in two democracies, using IPU and World Bank data. C: Proved that compulsory voting explains turnout. D: Expert in comparative politics.',
            },
            {
              do: 'Choose the strongest honest line',
              ask: 'Which line should go on the résumé?',
              replies: ['Line A', 'Line B', 'Line D'],
              right: 1,
              why: 'It has a verb, a clear product and the sources used, and it claims nothing it cannot support. Line C overclaims and D is not earned.',
            },
            {
              do: 'Fix the overclaim',
              ask: 'Line C says the project “proved” a cause. What is the best repair?',
              replies: ['Keep it; it sounds strong', 'Use “compared” or “tested” and say what the evidence showed', 'Delete the project'],
              right: 1,
              why: 'Two cases cannot prove a cause. An interviewer may ask you to defend a word like that, and “tested” is both true and strong.',
            },
            {
              do: 'Prepare the question',
              ask: 'An interviewer asks, “What was the hardest part?” What is the best kind of answer?',
              replies: ['“Nothing was hard”', 'A real problem you hit, what you did and what you learned', 'A long summary of the whole project'],
              right: 1,
              why: 'It shows how you work. Pick one real moment, such as mismatched years or a missing source, and tell it briefly.',
            },
          ],
          record: 'In your own words: the line you would put on a résumé about this project.',
          after: 'Strong verb, real product, honest claim. That line will survive a follow-up question.',
        },
      },
      { say: 'Practice it twice aloud before any interview. The story you tell fluently is the one you actually did, so keep every detail true.' },
      { say: 'Prepare a sixty-second story. Say the question, what you found, one thing that surprised you and what you would do next. Practice it aloud.' },
      {
        say: 'One more point on honesty. Say plainly that it is a student project, and what the sources were. Employers respect candor and notice padding.',
        board: {
          title: 'The interview story',
          lines: [
            'The question, in one sentence',
            'What you found, and how sure you are',
            'One problem you hit, and what you did',
            'What you would do next',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a limit of your project. What is the strongest reply?',
          replies: ['Say there are none', 'Name a real limit, such as two cases, and what you would add to fix it', 'Change the subject', 'Say the sources were perfect'],
          right: 1,
          why: 'Knowing your own project’s limits is a sign of skill. A candid answer, with a next step, builds more trust than a claim of perfection.',
        },
      },
      {
        code: {
          title: 'Write your résumé line and story',
          kind: 'write',
          prompt: 'In four to seven sentences: write one résumé line for your project, and then the first three sentences of a sixty-second interview story.',
          starter: 'I did a project on politics.',
          tests: [
            { name: 'Between 55 and 150 words', words: [55, 150] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Starts the line with a strong verb', uses: '^\\W*(Wrote|Compared|Analyzed|Built|Researched|Tested|Produced|Prepared|Created)', flags: 'i' },
            { name: 'Names what was produced or used', uses: '(brief|table|comparison|report|data|sources|source)', flags: 'i' },
            { name: 'Names a problem or a limit', uses: '(problem|challenge|limit|hardest|gap|mismatch|missing)', flags: 'i' },
            { name: 'Says what next', uses: '(next|would add|would like to|plan to|more cases)', flags: 'i' },
            { name: 'Avoids overclaiming', lacks: '\\b(proved|proves|expert|perfect|best ever|always)\\b', flags: 'i' },
          ],
          hints: [
            'Start the résumé line with a verb: “Wrote a two-page comparison of…”',
            'Then tell the story: your question, one problem you hit and what you would do next.',
          ],
          solution: 'Wrote a two-page comparison of voter turnout in two democracies, using IPU, World Bank and election commission data. My question was why turnout differs between them. The hardest problem was that two figures came from different years, so I matched them and noted the gap. I found that compulsory voting fits the pattern but could not rule out easier registration. Next I would add more cases, especially countries that changed their voting rules.',
          review: 'Look for a strong verb, a real product and sources, a genuine problem and its fix, an honest finding and a next step, with no overclaiming.',
          after: 'A line and a story that are both true. Say them with confidence, because you did the work.',
        },
      },
      {
        say: 'And what next? Comparative politics leads in three directions. Pick one and begin this month.',
        board: {
          title: 'What to learn next',
          lines: [
            'POLS 203: how states deal with each other',
            'POLS 303: polls, data and research writing',
            'POLS 301 and 302: theory, policy and administration',
            'A language, or real contact: a local election office',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: where you will keep this project, and the one next step in politics you will take this month.',
          example: 'In a portfolio folder and on my résumé. Next: take POLS 303 and ask about volunteering as a poll worker.',
        },
      },
    ],
    recap: [
      'A two-page brief has a title, a bottom line first (written last), the sourced table, explanation with limits, and a source list.',
      'Put the project where people can see it: a portfolio, a résumé line, and an interview story.',
      'A résumé line uses a strong verb, a real product and sources, and claims no more than you did.',
      'Prepare a sixty-second story: the question, the finding, one problem you hit and what you would do next.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'bottom line', means: 'the answer or main finding, stated plainly at the top' },
      { term: 'overclaiming', means: 'saying your work shows more than it does' },
      { term: 'next step', means: 'the one concrete thing you will do after finishing' },
    ],
    homework: {
      deed: 'Finish your two-page brief and write your résumé line',
      how: '1) Assemble the brief: title, bottom line, table with sources, explanation, rival and limits, source list. 2) Read it aloud once and cut anything that does not help. 3) Write your résumé line and a sixty-second story. 4) Save the brief as a file in a folder you will keep, and send it to one person for a last read.',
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
  {
    ask: 'A table lists Country A’s economy as $900 billion and Country B’s as $60,000 per person. What is the problem?',
    replies: ['Nothing; both are in dollars', 'The countries are too different to compare', 'One is a total and the other is per person, so they are not like for like', 'Dollar figures are never reliable'],
    right: 2,
    why: 'A total and a per-person figure measure different things. Use the same measure, for the same year, from one source, for both countries.',
  },
  {
    ask: 'Four seats are filled by D’Hondt. Party P wins 90,000 votes, Q 50,000 and R 20,000. How many seats does P win?',
    replies: ['3', '2', '4', '1'],
    right: 0,
    why: 'The four largest quotients are 90,000 (P), 50,000 (Q), 45,000 (P) and 30,000 (P). So P gets three seats and Q one.',
  },
  {
    ask: 'A country holds elections, but the ruling party wins every seat, rivals are barred from running, and the press is censored. How should an analyst classify it?',
    replies: ['A democracy, since voting occurs', 'A hybrid regime close to democracy', 'A weak state', 'An authoritarian regime with elections that are not competitive'],
    right: 3,
    why: 'Elections count only when the opposition can compete and win. Here the checklist fails on competition, freedoms and the press.',
  },
  {
    ask: 'Countries with more televisions per person tend to be more democratic. Which is the best next question?',
    replies: ['Do televisions cause democracy?', 'Does a third factor, such as national wealth, explain both?', 'Should countries buy more televisions?', 'Is democracy bad for television?'],
    right: 1,
    why: 'A pattern between two things may come from a third factor behind both. Wealth plausibly raises both television ownership and the chance of democracy.',
  },
  {
    ask: 'There is a 20 percent chance a government freezes foreign payments, which would lock up $500,000. What is the expected loss?',
    replies: ['$20,000', '$250,000', '$100,000', '$500,000'],
    right: 2,
    why: 'Expected loss is likelihood times impact: 0.20 × $500,000 = $100,000. It is a way to compare risks, not a forecast.',
  },
  {
    ask: 'An election observer sees an official pointing voters to a party symbol on the ballot. What should the observer do?',
    replies: ['Record the facts, including the time, and not intervene', 'Order the official to stop', 'Say publicly that the election is rigged', 'Ignore it, since it is only one official'],
    right: 0,
    why: 'Observers are impartial and do not interfere. They record exact, checkable facts and pass them to their team, and others judge what they mean.',
  },
  {
    ask: 'An aid agency plans to hand out food only in villages of one of two rival communities. What is the main concern under “do no harm”?',
    replies: ['The food might spoil', 'It may favor one community and deepen the division', 'The villages are too small', 'The donors will want a report'],
    right: 1,
    why: 'Aid changes who is strong and who is left out. Help that reaches only one side can widen a divide, so plan with both communities.',
  },
  {
    ask: 'Which opening sentence best serves a busy decision-maker reading a one-page briefing?',
    replies: ['The country has a long and varied history', 'I spent a week reading many sources', 'First, a few background facts about geography', 'The coalition may fall within months, so seek commitments that outlast it'],
    right: 3,
    why: 'It gives the key finding and the action in one line. Background, methods and history can follow for readers who want them.',
  },
  {
    ask: 'Which is the best research question for a two-page, two-country project?',
    replies: ['What is the best system of government?', 'Why do countries rise and fall?', 'Why has voter turnout differed between two named democracies?', 'How has politics changed everywhere?'],
    right: 2,
    why: 'It names two countries and one measurable outcome, with public data available. The others are too broad for two pages or cannot be settled by evidence.',
  },
  {
    ask: 'Which résumé line about a student comparison project is strongest and honest?',
    replies: ['Expert in comparative politics', 'Wrote a two-page comparison of turnout in two democracies using IPU and World Bank data', 'Proved that one voting rule explains turnout', 'Did a politics project'],
    right: 1,
    why: 'It has a strong verb, a real product and named sources, and claims no more than the work shows. The others are vague, unearned or overclaimed.',
  },
];
