// NURS 311 — Community & Public Health Nursing. Professor Andre Villaverde, the
// Rounds Room in the Teaching Infirmary at Heartsease (stations: the
// demonstration table, the evidence board; the community map; Carla the
// returning nurse). Nursing beyond the hospital: populations and the social
// determinants of health (prevalence and incidence), assessing a community
// (windshield survey, existing data, rates, the community diagnosis),
// screening, the three levels of prevention and investigating an outbreak
// (attack rates, the epi curve, herd immunity), and planning a small community
// program (SMART objectives, the logic model, evaluation). Introductory
// level; U.S. practice. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nurs311-1',
    title: 'Populations and the determinants of health',
    minutes: 13,
    goals: [
      'Explain how a population is the client in public health nursing',
      'Name the five domains of the social determinants of health',
      'Work out a prevalence and an incidence from a town’s numbers',
    ],
    steps: [
      {
        say: 'Welcome to NURS 311. I’m Professor Villaverde. At the bedside you care for one patient at a time. Today the patient is a whole town.',
        board: {
          title: 'NURS 311 · Lesson 1: Populations and Determinants',
          lines: [
            'The population as the client',
            'The upstream story',
            'The social determinants of health',
            'Counting health: prevalence and incidence',
          ],
        },
      },
      { say: 'Picture a man with a bleeding foot in your emergency room. You treat the foot. That is the work, and it is good work.' },
      { say: 'Now picture the tenth man that month from one neighborhood, with the same untreated diabetes. You start to ask why the town keeps sending them.' },
      {
        say: 'That question is public health nursing. A population is a group that shares something: a place, an age, a condition.',
        board: {
          title: 'Two ways to be a nurse',
          lines: [
            'BEDSIDE: the client is one person',
            '  You treat the foot that is bleeding',
            'POPULATION: the client is a group or a whole town',
            '  You ask why the same foot keeps bleeding',
            'Both matter. The second changes who gets sick.',
          ],
        },
      },
      { say: 'There is an old story that makes the point. You are standing by a river and people keep floating by, drowning. You pull them out one by one.' },
      { say: 'Eventually somebody goes upstream to see who is pushing them in. Public health is the walk upstream.' },
      {
        say: 'What is upstream? The conditions in which people live, work, learn and play. The government’s Healthy People 2030 goals group them in five domains.',
        board: {
          title: 'Social determinants of health: five domains',
          lines: [
            'Economic stability: income, jobs, food, housing',
            'Education access and quality: school, reading, language',
            'Health care access and quality: insurance, clinics, trust',
            'Neighborhood and built environment: air, water, safety',
            'Social and community context: family, community, bias',
          ],
        },
      },
      { say: 'Research suggests they shape health as much as medical care does. A pill cannot help if you cannot afford it, reach the clinic or read the label.' },
      {
        check: {
          ask: 'A neighborhood has no sidewalks, no park and heavy truck traffic. Which determinant domain is that?',
          replies: ['Economic stability', 'Education access and quality', 'Neighborhood and built environment', 'Health care access and quality'],
          right: 2,
          why: 'Sidewalks, parks, air and traffic are the built environment. They shape how much people can walk, play and breathe clean air.',
        },
      },
      { say: 'Two words to know. A health disparity is a preventable difference in health between groups, tied to disadvantage such as poverty or racism.' },
      { say: 'Health equity is a fair chance for everyone to be as healthy as possible. Closing disparities is how you move toward it.' },
      { say: 'Equal is not always equitable. A clinic open 9 to 5 is open equally to all, but a worker with no paid leave cannot reach it.' },
      {
        say: 'To work on a population you must count it. Two counts do most of the work, and they are easy to mix up.',
        board: {
          title: 'Prevalence and incidence',
          lines: [
            'PREVALENCE: how many HAVE it now ÷ the whole population',
            'INCIDENCE: how many NEW cases ÷ those who could get it',
            'Prevalence is a snapshot. Incidence is a film.',
            'Example: 640 of 8,000 have asthma → 640 ÷ 8,000 = 8%',
          ],
        },
      },
      { say: 'Look at the bottom of incidence. People who already have the condition cannot get a new case, so they are left out of it.' },
      {
        check: {
          ask: 'A clinic counts every patient it saw this week who has high blood pressure, old or new, and divides by all the patients it saw. Which count is that?',
          replies: ['Incidence', 'Prevalence', 'A rate of cure', 'A disparity'],
          right: 1,
          why: 'It counts everyone who has the condition right now, new or old. Incidence would count only people who developed it during the period.',
        },
      },
      {
        solve: {
          title: 'A year of new cases',
          prompt: 'A town has 10,000 people. On January 1, 500 have diabetes. During the year, 190 others are newly diagnosed. What is the incidence for the year, as a percent of those who could get it?',
          answer: 2,
          unit: 'percent',
          hints: [
            'Only people without diabetes on January 1 could become new cases. How many is that?',
            '10,000 − 500 = 9,500 people were at risk.',
            '190 ÷ 9,500 = 0.02, which is 2 percent.',
          ],
          solution: 'The 500 who already have diabetes cannot become new cases, so 9,500 were at risk. Incidence = 190 ÷ 9,500 = 0.02, which is 2 percent for the year.',
          after: 'Using 10,000 would give 1.9 percent and quietly understate the risk. Always ask who could get it.',
        },
      },
      {
        lab: {
          title: 'Reading the community map',
          at: 0,
          intro: 'Come to the demonstration table. Carla has spread out the map of Eastvale, a town of 12,000. Read it as a public health nurse would.',
          steps: [
            {
              do: 'Find the clinics',
              see: 'Three clinics and the only hospital sit in the north and center of town. The east end, called Millbrook, has none. Its nearest clinic is across the river.',
            },
            {
              do: 'Trace the bus lines',
              ask: 'Line 4 serves Millbrook on weekdays only, 7 AM to 6 PM. What might that mean for a Saturday fever?',
              replies: ['Nothing: parents can use the weekday clinic', 'A family without a car may have only the emergency room', 'Children with fevers always recover alone'],
              right: 1,
              why: 'No bus on the weekend means distance becomes a barrier. Families without a car may skip care or go to the emergency room, which costs more.',
            },
            {
              do: 'Look at the food',
              see: 'Millbrook has two gas-station stores and a row of fast-food shops. The nearest full grocery store is on the far side of the river, and bus line 4 does not reach it.',
            },
            {
              do: 'Pick an upstream step',
              ask: 'Which action changes the condition behind many visits, rather than rescuing people one at a time?',
              replies: ['Treat each Saturday fever at the emergency room', 'Ask the transit board for weekend service on line 4', 'Hand out a flyer on when to see a doctor'],
              right: 1,
              why: 'It changes how far the clinic and the grocery store are. Treating fevers is needed but downstream, and a flyer teaches without changing distance.',
            },
          ],
          record: 'In your own words: how can where someone lives change their health?',
          after: 'You never looked at one chart, yet you learned a lot about who gets sick in Eastvale. That is the point of the map.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A neighbor says, “If people ate better and exercised, they wouldn’t get diabetes. It’s a choice.” How would you reply?',
          look: ['determinants', 'access', 'afford', 'neighborhood', 'upstream'],
          model: 'Choices matter, but they are made inside conditions. If the only store sells chips, the sidewalks are unsafe and the clinic is far, healthy choices are harder. Public health changes those conditions.',
        },
      },
      { say: 'Next time we get out of the classroom and learn how to assess a community: what to look at, what to ask, and what to count.' },
    ],
    recap: [
      'In public health nursing the client is a population. You ask why a problem keeps arriving and work upstream.',
      'The five determinant domains: economy, education, health care, neighborhood and built environment, and social context.',
      'Equity means a fair chance at health for all, and it often means giving more help where barriers are greater.',
      'Prevalence counts who has it now. Incidence counts new cases among those who could get it.',
    ],
    words: [
      { term: 'population', means: 'a group of people who share a place, age, condition or other trait' },
      { term: 'upstream', means: 'the causes behind a health problem, such as housing, income and neighborhood' },
      { term: 'social determinants of health', means: 'the conditions where people live, learn, work and play that shape their health' },
      { term: 'health disparity', means: 'a preventable difference in health between groups, tied to social or economic disadvantage' },
      { term: 'health equity', means: 'a fair chance for everyone to be as healthy as possible' },
      { term: 'prevalence', means: 'the share of a population that has a condition right now' },
      { term: 'incidence', means: 'the new cases in a period among people who could get the condition' },
    ],
    homework: {
      deed: 'Look up the determinants for your own ZIP code or county',
      how: 'Find your county on the County Health Rankings site and open its page. Write down three things that could affect health there: for example, the share of children in poverty, the number of people per primary care doctor, and air quality. Note which determinant domain each belongs to.',
      link: 'https://www.countyhealthrankings.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nurs311-2',
    title: 'Assessing a community',
    minutes: 13,
    goals: [
      'Name the three sources of data for a community assessment',
      'Compare two communities with rates, not raw counts',
      'Write a community nursing diagnosis in the standard form',
    ],
    steps: [
      {
        say: 'Last time we looked at a map. Today you step into the town. A community assessment is how a public health nurse learns what a place needs.',
        board: {
          title: 'Lesson 2: Assessing a Community',
          lines: [
            'The community as the client',
            'Three sources of data',
            'Rates, not counts',
            'The community nursing diagnosis',
          ],
        },
      },
      { say: 'You would never plan a patient’s care before assessing her. A community is no different. Assess first, then diagnose, then plan.' },
      {
        say: 'One common model, Community as Partner, sees a community as people at the core, surrounded by parts of daily life that help or hurt their health.',
        board: {
          title: 'Look at the whole community',
          lines: [
            'People: ages, income, culture, health status',
            'Physical environment: housing, air, water, green space',
            'Education, safety and transportation',
            'Government, health and social services',
            'Communication, economy and recreation',
          ],
        },
      },
      { say: 'No one source shows all of that. You need three kinds of data. Each catches something the others miss.' },
      {
        say: 'First, look with your own eyes. Second, use numbers others have collected. Third, ask people who live there.',
        board: {
          title: 'Three sources of data',
          lines: [
            'OBSERVE: a windshield survey, a walk or drive through',
            'EXISTING DATA: census, health department, hospital reports',
            'ASK: surveys, interviews, focus groups, key informants',
            'A key informant is a person who knows the place well',
            'Use all three and see where they agree',
          ],
        },
      },
      { say: 'A windshield survey means riding or walking through slowly. You note housing, sidewalks, stores, schools, parks, who is out, and what is missing.' },
      { say: 'Existing (secondary) data is cheap. The Census Bureau’s American Community Survey, your county health department and County Health Rankings are free.' },
      { say: 'And ask. School nurses, pastors, bus drivers and shop owners know things no table will tell you.' },
      {
        check: {
          ask: 'You want to know why mothers in one neighborhood skip well-baby visits. What source is most likely to tell you?',
          replies: ['A county mortality table', 'A talk with the mothers and the local pediatric office', 'A drive through at night', 'The census total'],
          right: 1,
          why: 'Reasons live in people’s experience. Numbers show that visits are missed. Only asking tells you whether the cause is a bus, a work shift, or fear.',
        },
      },
      {
        lab: {
          title: 'A windshield survey of Eastvale',
          at: 0,
          intro: 'Come to the demonstration table. Carla has drive-through notes for two parts of Eastvale. Read them as a nurse would.',
          steps: [
            {
              do: 'Ride the north route',
              see: 'Tidy houses and wide sidewalks. A park with a playground. A pharmacy and a clinic stand beside the bus stop. Residents walk dogs and jog on the paths.',
            },
            {
              do: 'Ride the east route',
              see: 'Many rental buildings, some with boarded windows. No sidewalks on the main road, and children walk on its shoulder. A corner store and a pharmacy with a “closed” sign.',
            },
            {
              do: 'Separate seeing from judging',
              ask: 'Which note is an observation, not a conclusion?',
              replies: ['Children walk on the shoulder of the main road', 'Parents in the east end don’t care about safety', 'The east end is dangerous'],
              right: 0,
              why: 'It is something you saw. “Don’t care” and “dangerous” are judgments that need evidence and may be wrong. Record what you see, and test what you think.',
            },
            {
              do: 'Plan your next step',
              ask: 'What should you do after the drive?',
              replies: ['Announce that the east end needs a clinic', 'Ask the county for pedestrian injury data and talk with the school nurse', 'Write a new program tonight'],
              right: 1,
              why: 'Observation raises questions. Existing data and key informants check them before you plan. Jumping to a program risks fixing the wrong problem.',
            },
          ],
          record: 'In your own words: what would you want to ask people in the east end?',
          after: 'Good. You saw first, and you did not decide first. That discipline is most of the job.',
        },
      },
      {
        say: 'Now numbers. Suppose two towns report asthma emergency visits. Which is worse? Raw counts mislead because towns differ in size.',
        board: {
          title: 'Compare with rates, not counts',
          lines: [
            'Rate = cases ÷ population × a base (per 1,000, 10,000…)',
            'Town A: 45 visits among 15,000 children',
            '45 ÷ 15,000 × 10,000 = 30 per 10,000',
            'Town B: 36 visits among 6,000 children',
            '36 ÷ 6,000 × 10,000 = 60 per 10,000',
          ],
        },
      },
      { say: 'Town A has more visits, 45 against 36. But Town B’s rate is double. Town B has twice as many asthma emergency visits for every child.' },
      {
        solve: {
          title: 'High lead levels per 10,000',
          prompt: 'In Town C, 7,000 children had a blood lead test, and 28 had a level above the CDC’s blood lead reference value. What is the rate per 10,000 children tested?',
          answer: 40,
          unit: 'per 10,000',
          hints: [
            'Divide the cases by the number of children.',
            '28 ÷ 7,000 = 0.004.',
            'Multiply by 10,000: 0.004 × 10,000 = 40.',
          ],
          solution: '28 ÷ 7,000 = 0.004. Multiply by 10,000 to put it on the same base as other towns: 40 per 10,000 children tested.',
          after: 'A rate puts towns on the same scale. Whenever you compare places, ask what the denominator is.',
        },
      },
      {
        say: 'When the data is in, you write what you found as a community nursing diagnosis. It has a standard shape, and it is short.',
        board: {
          title: 'A community nursing diagnosis',
          lines: [
            'Risk of (or: increased) [problem]',
            'in [the group or community]',
            'related to [the cause you found]',
            'as evidenced by [the data that shows it]',
            '“Related to” points upstream. “As evidenced by” cites numbers.',
          ],
        },
      },
      { say: 'You will find more problems than you can fix. Weigh each: how big, how serious, can we change it, does the community care, can we afford it?' },
      {
        check: {
          ask: 'A team lists three problems. One is large and serious and the community asks for help, but nobody has the money or partners. What should they do?',
          replies: ['Take it on anyway', 'Look for partners and funds, or pick a smaller piece they can finish', 'Drop all three', 'Pick whichever is easiest'],
          right: 1,
          why: 'A problem can be important and still not be ready. Seek partners, or take a piece you can actually finish. Easy or hopeless are both poor ways to choose.',
        },
      },
      { say: 'Your turn. Write a diagnosis for what Carla found in the east end.' },
      {
        code: {
          title: 'Write a community diagnosis',
          kind: 'write',
          prompt: 'In Eastvale’s east end, children walk on a road with no sidewalks, and the county reports a high rate of child pedestrian injuries. Write a one-sentence community diagnosis in the standard form.',
          starter: 'The east end has dangerous roads.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 20 and 55 words', words: [20, 55] },
            { name: 'Starts as a risk (“Risk of” or “Increased risk of”)', uses: '^\\s*(increased\\s+)?risk\\s+(of|for)\\b', flags: 'i' },
            { name: 'Names the group (children, residents…)', uses: '\\b(children|youth|residents|families|adults)\\b', flags: 'i' },
            { name: 'Says “related to” for the cause', uses: '\\brelated to\\b', flags: 'i' },
            { name: 'Says “as evidenced by” and cites data', uses: '\\bas evidenced by\\b', flags: 'i' },
            { name: 'Cites the data (rate, report, count…)', uses: '\\b(rate|report|reported|data|count|number|percent)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with the form: “Increased risk of pedestrian injury among…”',
            'Then the cause, upstream: “related to” the road having no what?',
            'Close with the evidence: “as evidenced by” the county’s reported rate.',
          ],
          solution: 'Increased risk of pedestrian injury among children in the east end related to a main road with no sidewalks, as evidenced by the county’s report of a high rate of child pedestrian injuries and by children walking on the road shoulder.',
          review: 'The professor wants the standard form: risk of a problem, in a named group, related to an upstream cause, as evidenced by cited data. A vague opinion like dangerous roads fails.',
          after: 'Look at the cause. “No sidewalks” is something a city can build. Naming the cause that way points to action.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A colleague plans a program after only a drive-through. What would you tell her?',
          look: ['data', 'ask', 'residents', 'assessment', 'observation'],
          model: 'A drive shows what is visible but not why. I would check existing data, such as county rates, and talk with residents and key informants, so the program fits the real need.',
        },
      },
      { say: 'Next time: the work of preventing disease, from vaccines to screening, and what to do when an outbreak starts.' },
    ],
    recap: [
      'Assess a community three ways: observe it, use existing data, and ask the people who live there.',
      'Compare places with rates on the same base, never raw counts. Always ask what the denominator is.',
      'A community nursing diagnosis: risk of a problem in a group, related to a cause, as evidenced by data.',
      'You will find more needs than you can meet. Weigh size, seriousness, changeability, community interest and resources.',
    ],
    words: [
      { term: 'windshield survey', means: 'a slow drive or walk through a community to observe it' },
      { term: 'key informant', means: 'a person who knows a community well and can tell you about it' },
      { term: 'secondary data', means: 'data someone else already collected, such as census numbers' },
      { term: 'rate', means: 'cases divided by the population, times a base such as 10,000' },
      { term: 'community diagnosis', means: 'a statement of a group’s health problem, its cause and the evidence' },
      { term: 'focus group', means: 'a guided talk with a small group of residents about a topic' },
    ],
    homework: {
      deed: 'Do a 20-minute windshield survey of your own neighborhood',
      how: 'Walk or drive a route near home. Note housing, sidewalks, food stores, clinics, parks, bus stops and who is outdoors. Write ten observations, with no judgments. Then circle two and write one question for a neighbor or a county website about each.',
      link: 'https://www.countyhealthrankings.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nurs311-3',
    title: 'Screening, prevention and outbreaks',
    minutes: 14,
    goals: [
      'Sort actions into primary, secondary and tertiary prevention',
      'Say what screening does and does not tell you',
      'Follow the steps of an outbreak investigation, with an attack rate and herd immunity',
    ],
    steps: [
      {
        say: 'Everything this class has built leads here: stopping disease before it spreads, finding it early, and acting fast when it breaks out.',
        board: {
          title: 'Lesson 3: Prevention and Outbreaks',
          lines: [
            'Three levels of prevention',
            'Screening: what it is, what it is not',
            'Investigating an outbreak',
            'Attack rate and herd immunity',
          ],
        },
      },
      {
        say: 'Prevention comes at three levels. The level depends on where the person is on the road to illness.',
        board: {
          title: 'Three levels of prevention',
          lines: [
            'PRIMARY: stop it before it starts (vaccines, seat belts)',
            'SECONDARY: find it early (blood pressure checks, mammograms)',
            'TERTIARY: limit damage after it is here (rehab, foot care)',
            'Screening is secondary prevention',
          ],
        },
      },
      { say: 'Primary reaches healthy people. Secondary reaches people who have the disease but no symptoms yet. Tertiary reaches people already living with it.' },
      {
        check: {
          ask: 'A nurse teaches a patient with diabetes to inspect her feet daily and gets her a foot exam each year. What level is that?',
          replies: ['Primary prevention', 'Secondary prevention', 'Tertiary prevention', 'Not prevention'],
          right: 2,
          why: 'She already has the disease. The aim is to prevent its complications, such as ulcers and amputation. That is tertiary prevention.',
        },
      },
      { say: 'Screening means testing people with no symptoms to find a disease early. It must be paired with treatment that works better when started early.' },
      { say: 'A screening test is not a diagnosis. A positive result says “look closer.” A diagnostic test then confirms or rules it out.' },
      {
        check: {
          ask: 'A screening test for a disease comes back positive in a woman with no symptoms. What does that tell you?',
          replies: ['She definitely has the disease', 'She needs a diagnostic test to confirm or rule it out', 'She is immune', 'Nothing; screening results are never used'],
          right: 1,
          why: 'A screening test only says look closer. Some positives are false alarms, so a diagnostic test confirms the result before any treatment.',
        },
      },
      {
        say: 'Now the other half of the day. Sometimes disease is not a trickle but a wave. Learn four words.',
        board: {
          title: 'How much disease is too much?',
          lines: [
            'Endemic: the usual level in a place',
            'Outbreak: more than usual, in a place or group',
            'Epidemic: a large outbreak over a wider area',
            'Pandemic: an epidemic across many countries or continents',
          ],
        },
      },
      { say: 'Infection needs a chain: an agent, a place it lives, a way out, a way of travel, a way in, and a person who can catch it. Break one link and it stops.' },
      {
        say: 'Investigating an outbreak is detective work, and the steps are the same whether it is a school or a state.',
        board: {
          title: 'Outbreak investigation, in short',
          lines: [
            'Confirm the diagnosis and that it really is an outbreak',
            'Define a case, then find and list the cases',
            'Describe by time, place and person; draw an epi curve',
            'Form a guess, and test it by comparing groups',
            'Act: control the source, tell people and the health department',
          ],
        },
      },
      { say: 'An epi curve is a bar chart of new cases by hour or day. Its shape hints at how the disease spread: from one source, or person to person.' },
      { say: 'Control starts as early as you can, even before you know the cause. Do not wait for proof if people are being harmed.' },
      { say: 'Two control tools: isolation separates people who are sick, and quarantine separates people who were exposed but are not yet ill.' },
      { say: 'In the U.S., states require certain diseases to be reported to the health department. The list differs by state, so check yours.' },
      {
        say: 'One number does a lot of work in an outbreak. The attack rate is the share of exposed people who got sick.',
        board: {
          title: 'The attack rate',
          lines: [
            'Attack rate = ill ÷ exposed × 100',
            'Church supper: 40 people ate the ham; 10 got ill',
            '10 ÷ 40 × 100 = 25% attack rate among ham eaters',
            'Compare with those who did not eat it',
            'A big gap points to the likely source',
          ],
        },
      },
      {
        solve: {
          title: 'Who got sick?',
          prompt: 'At a church supper, 60 people ate the potato salad and 24 became ill. What is the attack rate among those who ate it?',
          answer: 40,
          unit: 'percent',
          hints: [
            'Attack rate is the ill divided by the exposed.',
            'The exposed are those who ate the salad: 60.',
            '24 ÷ 60 = 0.40, which is 40 percent.',
          ],
          solution: 'Attack rate = ill ÷ exposed × 100 = 24 ÷ 60 × 100 = 40 percent among those who ate the potato salad.',
          after: 'A 40 percent attack rate alone means little. You also need the rate among people who did not eat it. That comparison finds the culprit.',
        },
      },
      {
        lab: {
          title: 'The wedding supper outbreak',
          at: 0,
          intro: 'Come to the demonstration table. Carla has a case list from a wedding reception: 55 guests, 21 of them ill. Let’s investigate.',
          steps: [
            {
              do: 'Read the case list',
              see: 'All 21 got ill, with vomiting and cramps, between 6 and 30 hours after the Saturday supper. Most were sick Sunday morning. Nobody was ill before the party.',
            },
            {
              do: 'Draw the epi curve',
              ask: 'Cases cluster in a single short window after one shared event. What does that curve suggest?',
              replies: ['One shared source, such as a meal', 'A slow spread from person to person over weeks', 'A usual, endemic level of illness'],
              right: 0,
              why: 'A sharp rise and fall after one shared exposure is typical of a point source. Person-to-person spread builds in waves over a longer time.',
            },
            {
              do: 'Compare the foods',
              see: 'Chicken salad: 25 ate it, 20 ill. 30 did not, 1 ill. Wedding cake: 50 ate it, 19 ill. 5 did not, 2 ill. Check: each food’s ill guests add up to 21.',
            },
            {
              do: 'Find the likely source',
              ask: 'Which food shows a big gap in attack rates between eaters and non-eaters?',
              replies: ['The wedding cake: 38% against 40%', 'The chicken salad: 80% against about 3%', 'Neither stands out'],
              right: 1,
              why: 'Chicken salad: 20 ÷ 25 = 80 percent, against 1 ÷ 30, about 3 percent. The cake’s rates are nearly equal, so it explains nothing.',
            },
            {
              do: 'Act',
              ask: 'What do you do now?',
              replies: ['Wait for more cases before telling anyone', 'Pull any leftover salad, keep it for testing and report to the health department', 'Close the town'],
              right: 1,
              why: 'Remove the likely source, save it for lab tests, and report so others can be warned. You do not need to wait for proof, nor to overreact.',
            },
          ],
          record: 'In your own words: why did you compare people who ate the salad with those who did not?',
          after: 'That comparison is how real investigators find a source. The method is the same for a wedding or a city.',
        },
      },
      { say: 'Last, vaccines. When enough people are immune, the disease struggles to find its next host, so those who are not immune are shielded too.' },
      { say: 'That protection of the whole group is called herd immunity.' },
      {
        board: {
          title: 'Herd immunity threshold',
          lines: [
            'R0: how many one case infects, on average, when no one is immune',
            'Threshold = 1 − (1 ÷ R0)',
            'R0 = 2 → 1 − 0.5 = 50% must be immune',
            'R0 = 4 → 1 − 0.25 = 75% must be immune',
            'The more contagious, the higher the share needed',
          ],
        },
        say: 'The more contagious the disease, the higher the share who must be immune. Measles is among the most contagious. This formula is a simple estimate.',
      },
      {
        solve: {
          title: 'The immune share needed',
          prompt: 'A disease has an R0 of 5. Using 1 − (1 ÷ R0), what percent of the population must be immune to stop it spreading?',
          answer: 80,
          unit: 'percent',
          hints: [
            'Put the number in the formula: 1 − (1 ÷ 5).',
            '1 ÷ 5 = 0.2, so the result is 1 − 0.2.',
            '1 − 0.2 = 0.8, which is 80 percent.',
          ],
          solution: '1 ÷ 5 = 0.2. Then 1 − 0.2 = 0.8, so 80 percent of the population must be immune.',
          after: 'This is why community vaccination rates matter, even for people who never meet a given patient.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A parent says, “My child is healthy, so vaccines are just my own choice.” How could you explain the community side?',
          look: ['herd', 'immune', 'protect', 'infants', 'spread'],
          model: 'Vaccines protect the child, and when enough people are immune they also protect people who cannot be vaccinated, such as newborns or patients on chemotherapy, because the disease cannot spread easily.',
        },
      },
      { say: 'Next time we put it all together and plan a program of your own for a community like Eastvale.' },
    ],
    recap: [
      'Primary prevention stops disease before it starts, secondary finds it early, and tertiary limits harm in people who have it.',
      'Screening finds possible disease in people with no symptoms. A positive result needs a diagnostic test to confirm.',
      'An outbreak investigation confirms the outbreak, defines and counts cases, describes them, tests a guess and acts early.',
      'Attack rate is the ill divided by those exposed. Herd immunity needs 1 − (1 ÷ R0) of people immune.',
    ],
    words: [
      { term: 'primary prevention', means: 'stopping disease before it starts, as with vaccines' },
      { term: 'secondary prevention', means: 'finding disease early through screening' },
      { term: 'tertiary prevention', means: 'limiting disability and complications in people who already have a disease' },
      { term: 'outbreak', means: 'more cases of a disease than usual in a place or group' },
      { term: 'epi curve', means: 'a graph of new cases by day or hour, showing the shape of an outbreak' },
      { term: 'attack rate', means: 'the share of exposed people who became ill' },
      { term: 'herd immunity', means: 'protection of a community when enough people are immune to stop spread' },
      { term: 'isolation and quarantine', means: 'separating the sick, and separating the exposed who are not yet ill' },
    ],
    homework: {
      deed: 'Look up your state’s reportable diseases and how to report one',
      how: 'Search “[your state] reportable diseases” and open the health department’s list. Write down five diseases on it, who must report (provider, lab, school?), and the phone number or website for reporting. Keep the page where you can find it on shift.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nurs311-4',
    title: 'Planning a community program',
    minutes: 14,
    goals: [
      'Write a SMART objective for a community program',
      'Lay out a program as a logic model: inputs to outcomes',
      'Tell a process evaluation from an outcome evaluation',
    ],
    steps: [
      {
        say: 'Now you build something. You have assessed Eastvale and named a problem. Today you plan a small program to meet it.',
        board: {
          title: 'Lesson 4: Planning a Community Program',
          lines: [
            'The planning cycle',
            'Goals and SMART objectives',
            'The logic model',
            'Process and outcome evaluation',
          ],
        },
      },
      { say: 'A program is the nursing process at a larger scale. Assess, diagnose, plan, do and evaluate. You have done the first two.' },
      { say: 'The danger is jumping to a plan that sounds nice. Hand out brochures, host a fair. A plan must trace back to the diagnosis and its cause.' },
      {
        say: 'Start with a goal, a broad aim, and then objectives, which are the measurable steps toward it.',
        board: {
          title: 'Goals and objectives',
          lines: [
            'GOAL: where we want to be (fewer child pedestrian injuries)',
            'OBJECTIVE: a measurable step toward the goal',
            'Good objectives are SMART:',
            'Specific · Measurable · Achievable · Relevant · Time-bound',
          ],
        },
      },
      { say: 'A weak objective: “Improve flu vaccination.” A SMART one: “By October 31, 60 percent of the 250 older adults at Maple Court will have had a flu shot.”' },
      { say: 'The second says who, how many, how much, and by when. Anyone can check on October 31 whether it was met.' },
      {
        check: {
          ask: 'Which is the best SMART objective?',
          replies: [
            'Teach families about helmets',
            'Reduce childhood injuries in the future',
            'By May 31, 80 of 120 children at Hill School will have a free helmet and a fitting',
            'Increase community awareness of safety',
          ],
          right: 2,
          why: 'It names who, how many, what, and a date. The others sound good but cannot be checked as done or not done.',
        },
      },
      {
        say: 'To see a whole program on one page, draw a logic model. It follows what you put in to what you hope changes.',
        board: {
          title: 'The logic model',
          lines: [
            'INPUTS: what you bring (nurse time, money, a room, partners)',
            'ACTIVITIES: what you do (a clinic, classes, home visits)',
            'OUTPUTS: what you count that was done (shots given)',
            'OUTCOMES: what changes for people (fewer illnesses)',
          ],
        },
      },
      { say: 'Outputs are the work, and outcomes are the change. Handing out 500 helmets is an output. Fewer head injuries is an outcome. Funders want outcomes.' },
      {
        lab: {
          title: 'Sorting a flu-shot program',
          at: 1,
          intro: 'Come to the evidence board. Carla has pinned cards for a senior housing flu clinic. Sort each one into the logic model.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'A card reads: “Two nurses, a room, and 300 doses donated by the health department.” Where does it go?',
              replies: ['Inputs', 'Outputs', 'Outcomes'],
              right: 0,
              why: 'These are the resources you bring. They are inputs, which exist before any work is done.',
            },
            {
              do: 'Read the second card',
              ask: 'A card reads: “Hold a Saturday clinic in the lobby with a sign-up sheet.” Where does it go?',
              replies: ['Activities', 'Inputs', 'Outcomes'],
              right: 0,
              why: 'It is something you do. Activities are the actions of the program.',
            },
            {
              do: 'Read the third card',
              ask: 'A card reads: “138 flu shots given at the clinic.” Where does it go?',
              replies: ['Inputs', 'Outputs', 'Outcomes'],
              right: 1,
              why: 'It counts what was done. It is an output. It tells you the program ran, but not yet that anyone stayed well.',
            },
            {
              do: 'Read the fourth card',
              ask: 'A card reads: “Fewer residents hospitalized with flu this winter.” Where does it go?',
              replies: ['Outcomes', 'Activities', 'Outputs'],
              right: 0,
              why: 'It is a change in health. Outcomes are the reason for the program, and they are the hardest to measure.',
            },
            {
              do: 'Check the chain',
              see: 'Read left to right: nurses and doses (inputs) make a lobby clinic (activity), which gives 138 shots (output), which should mean fewer flu hospital stays (outcome). If a link is weak, the chain breaks there.',
            },
          ],
          record: 'In your own words: why are “138 shots given” not yet an outcome?',
          after: 'A logic model is just this: one honest chain on one page. If you cannot draw it, the plan is not ready.',
        },
      },
      {
        say: 'Evaluation comes in two kinds, and you need both. Process asks whether you did what you planned. Outcome asks whether it made a difference.',
        board: {
          title: 'Two kinds of evaluation',
          lines: [
            'PROCESS: did the program run as planned? Who came?',
            '  Sessions held, attendance, how well it was received',
            'OUTCOME: did health or behavior change?',
            '  Fewer injuries, fewer flu stays, lower rates',
            'Process tells you why; outcome tells you whether',
          ],
        },
      },
      {
        solve: {
          title: 'Did we reach our goal?',
          prompt: 'The objective was for 60 percent of 250 older adults to be vaccinated. On October 31, 138 had been. What percent was reached?',
          answer: 55.2,
          unit: 'percent',
          tolerance: 0.2,
          hints: [
            'Divide the number vaccinated by the number of older adults.',
            '138 ÷ 250 = 0.552.',
            'As a percent that is 55.2, a little short of 60.',
          ],
          solution: '138 ÷ 250 = 0.552, or 55.2 percent. The objective of 60 percent (150 people) was not quite met: 12 people short.',
          after: 'Not met is information, not failure. Now you ask why, such as a flu clinic on a day many were away.',
        },
      },
      { say: 'Who should help plan? The community itself. Programs built with residents last. Programs built for them tend to stop when the funding does.' },
      { say: 'Use plain words, and check by asking people to say it back. Respect culture and language. Ask what matters to them before deciding what they need.' },
      {
        check: {
          ask: 'A nurse designs a diabetes class for Millbrook and plans to start it next week without asking anyone there. What is the main risk?',
          replies: ['It will cost too much', 'It may not fit residents’ needs, hours or trust, so few will come', 'It will be too short', 'Residents will already know everything'],
          right: 1,
          why: 'Skipping the community risks a class at the wrong time, in the wrong language, on the wrong topic. Involve residents from the start.',
        },
      },
      {
        say: 'You need not invent everything. The Community Guide reviews what works. Start with programs that have evidence, then fit them to your town.',
      },
      {
        say: 'Now write an objective of your own.',
      },
      {
        code: {
          title: 'Write a SMART objective',
          kind: 'write',
          prompt: 'Carla’s unit plans a free blood-pressure check at the Millbrook library for adults. Write ONE objective that is specific, measurable and time-bound. Include a number and a date or deadline.',
          starter: 'Check more blood pressures.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 15 and 50 words', words: [15, 50] },
            { name: 'Has a deadline (by, before, within a date or time)', uses: '\\b(by|before|within|until)\\b', flags: 'i' },
            { name: 'Names a month, date or length of time', uses: '\\b(january|february|march|april|may|june|july|august|september|october|november|december|\\d+\\s+(days?|weeks?|months?))\\b', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names who (adults, residents…)', uses: '\\b(adults|residents|people|older|patients)\\b', flags: 'i' },
            { name: 'No vague aims (more, improve, increase awareness)', lacks: '\\b(more|improve[sd]?|better|awareness)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a deadline: “By June 30,…”',
            'Then who and how many: “…150 adults living in Millbrook will…”',
            'Then the measurable act: “…have had a free blood-pressure check at the library.”',
          ],
          solution: 'By June 30, 150 adults who live in Millbrook will have had a free blood-pressure check at the library, as counted on the sign-in sheets.',
          review: 'The professor looks for an objective that names who, how many, what and when, so that anyone can check on the date whether it was met. Vague words like more or awareness do not count.',
          after: 'Anyone could check that on June 30. That is the whole value of a SMART objective.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A program gave out 500 helmets, yet injury rates did not change. What could explain it, and what would you do next?',
          look: ['output', 'outcome', 'process', 'wearing', 'evaluate'],
          model: 'Handing out 500 helmets is an output. The outcome, fewer injuries, did not move. I would check the process: were helmets worn, fitted and used on bikes? Then I would change the plan and measure again.',
        },
      },
      { say: 'That closes the class. You can read a town, name its problem, plan to meet it and tell whether you did. Take that back to your own community.' },
    ],
    recap: [
      'Plan from the diagnosis: a goal, then SMART objectives that name who, how many, what and by when.',
      'A logic model links inputs, activities, outputs and outcomes. Outputs are the work done; outcomes are the change in health.',
      'Evaluate the process (did it run as planned?) and the outcome (did health change?).',
      'Plan with the community, in plain words, and start from programs that already have evidence.',
    ],
    words: [
      { term: 'goal', means: 'a broad aim for the program, such as fewer injuries' },
      { term: 'SMART objective', means: 'an objective that is specific, measurable, achievable, relevant and time-bound' },
      { term: 'logic model', means: 'a one-page chain from inputs to activities, outputs and outcomes' },
      { term: 'output', means: 'a count of work done, such as the number of shots given' },
      { term: 'outcome', means: 'a change in health or behavior that the program aims for' },
      { term: 'process evaluation', means: 'checking whether a program ran as planned and who took part' },
      { term: 'outcome evaluation', means: 'checking whether the program changed health or behavior' },
    ],
    homework: {
      deed: 'Write one SMART objective and a logic model for a small program',
      how: 'Pick a health need in your own community, such as flu shots at a senior center. Write one SMART objective for it, then draw a four-box logic model: inputs, activities, outputs, outcomes. Add one process measure and one outcome measure.',
      link: 'https://www.thecommunityguide.org',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'nurs311-5',
    title: 'Comparing communities with rates and ratios',
    minutes: 13,
    goals: [
      'Turn counts into rates on a common base and compare two places',
      'Work out a rate ratio and a rate difference and say what each means',
      'Spot the traps: tiny numbers, mismatched ages and a missing denominator',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you the ideas. Now you practice on messier numbers until the habits are automatic. Today: rates.',
        board: {
          title: 'NURS 311 · Practice: Rates and Ratios',
          lines: [
            'Counts tell you how much. Rates tell you how likely.',
            'Compare two groups: rate ratio and rate difference',
            'Three traps: small numbers, age, the wrong denominator',
            'Check your own work before anyone else does',
          ],
        },
      },
      { say: 'A health department gives you two lines. Millbrook: 18 child asthma emergency visits. The rest of Eastvale: 42. Which group is worse off?' },
      { say: 'You cannot say yet. Millbrook has 1,500 children. The rest of Eastvale has 10,500. You have to put both on the same footing first.' },
      {
        say: 'Step one is always the rate. Cases divided by the people who could have them, times a base like 1,000 so the number is easy to say.',
        board: {
          title: 'Worked case: asthma visits per 1,000 children',
          lines: [
            'Millbrook: 18 ÷ 1,500 = 0.012 → 12 per 1,000',
            'Rest of Eastvale: 42 ÷ 10,500 = 0.004 → 4 per 1,000',
            'Rate ratio = 12 ÷ 4 = 3.0',
            'Rate difference = 12 − 4 = 8 per 1,000 children',
          ],
        },
      },
      { say: 'The rate ratio says how many times as high. Millbrook children go to the emergency room for asthma three times as often. A ratio of 1 means equal.' },
      { say: 'The rate difference says how many extra cases per 1,000. It is what a program could hope to remove: eight visits for every thousand children.' },
      { say: 'Use both. A ratio of 3 on a rare condition may be a few cases. A small ratio on a common one can be a lot of people.' },
      {
        check: {
          ask: 'Group A has a rate of 30 per 10,000 and group B has 12 per 10,000. What is the rate ratio of A to B?',
          replies: ['18', '0.4', '2.5', '42'],
          right: 2,
          why: 'Ratio means divide: 30 ÷ 12 = 2.5. The 18 is the rate difference. The 0.4 turns it upside down, which compares B to A.',
        },
      },
      {
        say: 'Now the first trap: small numbers. A rate built on two cases can jump around for no reason at all.',
        board: {
          title: 'Trap 1: small numbers',
          lines: [
            'A village of 400 had 2 cases: 5 per 1,000',
            'One more case makes 3: 7.5 per 1,000',
            'One person made the rate go up 50 percent',
            'Use more years or a larger area, and say how few cases',
          ],
        },
      },
      {
        say: 'A common fix is to pool three to five years of data, so one bad year does not drive the story. Always say how many cases sit behind a rate.',
        board: {
          title: 'Trap 2 and 3: age and the denominator',
          lines: [
            'Retirees die more often than students, healthy or not',
            'Look for “age-adjusted” when you compare places',
            'Per 1,000 in town ≠ per 1,000 tested',
            'Write down the denominator you used',
          ],
        },
      },
      { say: 'Second trap: age. A town of retirees will have more deaths than a college town, even if both are equally healthy for their ages.' },
      { say: 'When you compare death or disease rates between places, look for “age-adjusted.” It means ages were evened out so the comparison is fair.' },
      { say: 'Third trap: the wrong denominator. Lead cases per 1,000 children in town is not the same as per 1,000 children tested. Say which one you used.' },
      {
        solve: {
          title: 'Flu hospitalizations per 100,000',
          prompt: 'In a county of 24,000 people, 36 were hospitalized with flu this season. What is the hospitalization rate per 100,000 people?',
          answer: 150,
          unit: 'per 100,000',
          hints: [
            'Divide the cases by the population first.',
            '36 ÷ 24,000 = 0.0015.',
            'Multiply by 100,000: 0.0015 × 100,000 = 150.',
          ],
          solution: '36 ÷ 24,000 = 0.0015. Times 100,000 is 150 hospitalizations per 100,000 people.',
          after: 'Good. Many national reports use per 100,000, so you can now line your county up beside them.',
        },
      },
      {
        check: {
          ask: 'A town reports 3 child injuries this year and 2 last year. A reporter writes “injuries up 50 percent.” What is the best response?',
          replies: ['Accept it: 50 percent is a big rise', 'Say the counts are too small to call a trend, and look at more years', 'Say injuries doubled', 'Divide by the number of reporters'],
          right: 1,
          why: 'One extra case is 50 percent of a tiny number. Small counts bounce around, so look at several years before calling it a trend.',
        },
      },
      {
        solve: {
          title: 'Percent change in a rate',
          prompt: 'A program ran in Millbrook. The child asthma emergency rate was 12 per 1,000 before and 9 per 1,000 after. By what percent did the rate fall?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Percent change is the change divided by where you started.',
            '12 − 9 = 3 fewer per 1,000.',
            '3 ÷ 12 = 0.25, which is 25 percent.',
          ],
          solution: 'The rate fell by 12 − 9 = 3. Divide by the starting rate: 3 ÷ 12 = 0.25, a 25 percent fall.',
          after: 'Divide by the starting rate, not the ending one. That is the usual slip.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A manager says, “The north side has 40 cases and the east side has 25, so the north side is worse.” Explain what you would check first.',
          look: ['population', 'rate', 'denominator', 'per', 'size'],
          model: 'I would ask how many people live in each area. Counts depend on size. I would turn each into a rate per 1,000 or 10,000 and compare the rates, then check how many cases sit behind them.',
        },
      },
      { say: 'Next we turn from counting to testing: how to read a screening result without being fooled by a positive.' },
    ],
    recap: [
      'Counts need a denominator. Turn them into a rate on a common base before comparing places.',
      'Rate ratio is a ratio (divide): how many times as high. Rate difference is a subtraction: how many extra cases.',
      'Percent change is the change divided by the starting value.',
      'Three traps: tiny numbers, age differences and the wrong denominator. Say which you used.',
    ],
    words: [
      { term: 'rate', means: 'cases divided by the population at risk, times a base such as 1,000' },
      { term: 'rate ratio', means: 'one group’s rate divided by another’s: how many times as high' },
      { term: 'rate difference', means: 'one group’s rate minus another’s: how many extra cases per base' },
      { term: 'denominator', means: 'the bottom of a rate: the people who could have the condition' },
      { term: 'age-adjusted', means: 'a rate evened out for differences in age so places can be compared fairly' },
    ],
    homework: {
      deed: 'Compare two places by rate, not count, and show your steps',
      how: '1. On the County Health Rankings site, pick two counties, yours and one nearby, and one measure such as low birth weight or premature death. 2. Write down each county’s rate and its population. 3. Work out the rate ratio and the rate difference on paper. 4. Write two sentences saying which county is higher, by how much, and one thing about the data that could mislead. 5. Save the page.',
      link: 'https://www.countyhealthrankings.org',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'nurs311-6',
    title: 'Screening results: sensitivity and predictive value',
    minutes: 14,
    goals: [
      'Fill a two-by-two table from a screening test’s numbers',
      'Work out sensitivity, specificity and positive predictive value',
      'Explain to a client why a positive screen is not yet a diagnosis',
    ],
    steps: [
      {
        say: 'Last lesson you counted. Today you test. Screening is a big part of community nursing, and the numbers behind it surprise almost everyone.',
        board: {
          title: 'NURS 311 · Practice: Reading a Screen',
          lines: [
            'A screening test finds possible disease early',
            'It is not the same as a diagnostic test',
            'Sensitivity, specificity, predictive value',
            'One table does all the work',
          ],
        },
      },
      { say: 'A clinic screens 1,000 adults. Ten percent truly have the condition. The test is good but not perfect. What does a positive result mean?' },
      { say: 'Most people guess she almost surely has it. Often she does not. Let me show you why, with a table.' },
      {
        say: 'Every person falls in one of four boxes: has the disease or not, and tests positive or not. Everything flows from those four numbers.',
        board: {
          title: 'The two-by-two table',
          lines: [
            'TP: has it, tests positive (true positive)',
            'FN: has it, tests negative (missed)',
            'FP: does not have it, tests positive (false alarm)',
            'TN: does not have it, tests negative (correct)',
          ],
        },
      },
      {
        say: 'Two properties belong to the test. Sensitivity: the share of people with the disease it catches. Specificity: the share without it that it clears.',
        board: {
          title: 'Sensitivity and specificity',
          lines: [
            'Sensitivity = TP ÷ (TP + FN)',
            '  Of people WITH the disease, how many test positive?',
            'Specificity = TN ÷ (TN + FP)',
            '  Of people WITHOUT it, how many test negative?',
          ],
        },
      },
      { say: 'A very sensitive test rarely misses a case, so a negative reassures. A very specific test rarely raises a false alarm, so a positive means something.' },
      {
        check: {
          ask: 'Of 60 people who truly have a disease, a test is positive in 45. What is the test’s sensitivity?',
          replies: ['45%', '60%', '75%', '15%'],
          right: 2,
          why: 'Sensitivity is the share of people with the disease who test positive: 45 ÷ 60 = 0.75. The test missed 15, a quarter of the cases.',
        },
      },
      {
        say: 'Now the part that surprises people. What a positive means to the person in front of you is the positive predictive value, the PPV.',
        board: {
          title: 'Worked case: 1,000 adults, 10% have it',
          lines: [
            'Sensitivity 90%, specificity 95%',
            '100 have it: 90 test positive (TP), 10 missed (FN)',
            '900 do not: 45 false alarms (FP), 855 cleared (TN)',
            'Positives = 90 + 45 = 135',
            'PPV = TP ÷ all positives = 90 ÷ 135 = 67%',
          ],
        },
      },
      { say: 'So two of three people with a positive have the disease, and one in three does not. That is a good test in a group where the disease is common.' },
      {
        say: 'Now change only one thing: how common the disease is. Same test, but now only 1 percent of 10,000 people have it.',
        board: {
          title: 'Same test, rarer disease: 10,000 adults, 1%',
          lines: [
            '100 have it: 90 positive (TP), 10 missed (FN)',
            '9,900 do not: 495 false alarms (FP)',
            'Positives = 90 + 495 = 585',
            'PPV = 90 ÷ 585 = 15%',
          ],
        },
      },
      { say: 'Same test, same sensitivity and specificity, yet only 15 in 100 positives are real. When a disease is rare, false alarms outnumber true cases.' },
      { say: 'That is why we screen higher-risk groups, and why a positive screen gets a follow-up diagnostic test. Screening raises a flag, not a diagnosis.' },
      {
        solve: {
          title: 'How many positives?',
          prompt: 'A screen has sensitivity 80% and specificity 90%. It is given to 1,000 people, and 5% truly have the condition. How many people test positive in all, true and false together?',
          answer: 135,
          unit: 'people',
          hints: [
            '5% of 1,000 is 50 people with the condition. 80% of them test positive.',
            '950 do not have it. 10% of them (100 − 90) test positive anyway.',
            '40 true positives + 95 false positives = 135.',
          ],
          solution: '50 have it, and 80% of 50 = 40 test positive. 950 do not, and 10% of 950 = 95 are false positives. 40 + 95 = 135 test positive.',
          after: 'Notice there are more false alarms than real cases. Keep that number, because we use it next.',
        },
      },
      {
        solve: {
          title: 'Positive predictive value',
          prompt: 'In that same group, what percent of the people who test positive truly have the condition? Round to one decimal place.',
          answer: 29.6,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'PPV is true positives divided by all positives.',
            'True positives were 40, and all positives were 135.',
            '40 ÷ 135 = 0.296, which is 29.6 percent.',
          ],
          solution: 'PPV = TP ÷ (TP + FP) = 40 ÷ 135 = 0.296, or 29.6 percent. Fewer than one in three positives is real.',
          after: 'Now you can tell a worried client why more testing comes next, and say it kindly.',
        },
      },
      {
        check: {
          ask: 'A woman gets a positive screening result and panics. What is the best first thing a nurse says?',
          replies: ['“You have the disease.”', '“A screen only raises a flag. The next test tells us for sure.”', '“Ignore it; screens are often wrong.”', '“Nothing more is needed.”'],
          right: 1,
          why: 'Honest and calm: a positive screen means more testing, not a diagnosis. Telling her to ignore it, or that she has the disease, are both wrong.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, write how you would explain to a worried client why a positive screen is not yet a diagnosis.',
          example: 'This test is built to catch everyone who might have it, so it also flags some who do not. The next test is more exact and will tell us.',
        },
      },
      { say: 'Next we work an outbreak with the same kind of table, to find which food made people sick.' },
    ],
    recap: [
      'A two-by-two table has four boxes: true positive, false negative, false positive and true negative.',
      'Sensitivity is the share of people with the disease the test catches. Specificity is the share without it that the test clears.',
      'PPV is true positives divided by all positives. It falls when the disease is rare.',
      'A positive screen raises a flag. Say so plainly, then arrange the diagnostic test.',
    ],
    words: [
      { term: 'sensitivity', means: 'the share of people who have the disease whom the test catches' },
      { term: 'specificity', means: 'the share of people without the disease whom the test clears' },
      { term: 'false positive', means: 'a positive result in a person who does not have the condition' },
      { term: 'false negative', means: 'a negative result in a person who does have the condition' },
      { term: 'positive predictive value', means: 'of everyone who tests positive, the share who truly have the condition' },
    ],
    homework: {
      deed: 'Build the two-by-two table for a screening test of your choice',
      how: '1. Choose a screening test you have heard of and look up its sensitivity and specificity on a trusted site, such as MedlinePlus, the CDC or the evidence summaries of the U.S. Preventive Services Task Force. 2. Invent a group of 10,000 people and pick a prevalence. 3. Fill the four boxes on paper. 4. Work out the PPV. 5. Write two sentences on what a positive means. Do not use any real person’s results.',
      link: 'https://www.uspreventiveservicestaskforce.org',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'nurs311-7',
    title: 'Working an outbreak: the table and the curve',
    minutes: 14,
    goals: [
      'Write a case definition with person, place, time and symptoms',
      'Compare attack rates between eaters and non-eaters and find the likely food',
      'Read an epidemic curve for source type and time of exposure',
    ],
    steps: [
      {
        say: 'Two people call the school nurse, then ten, then thirty. Everyone ate at the same supper. Today you work an outbreak, step by step.',
        board: {
          title: 'NURS 311 · Practice: Outbreak at the Supper',
          lines: [
            'Define a case, then count cases',
            'Compare eaters and non-eaters',
            'Read the epidemic curve',
            'Tell the health department early, and stop it',
          ],
        },
      },
      { say: 'The first step is to confirm there really is an outbreak, more cases than usual. Here there is no doubt: 36 of 80 supper guests are ill.' },
      {
        say: 'Next you write a case definition, so everyone counts the same way. It must say who, where, when and what symptoms.',
        board: {
          title: 'A case definition',
          lines: [
            'PERSON: attended the church supper on Saturday',
            'PLACE: Eastvale Methodist Hall',
            'TIME: onset between Saturday 8 PM and Monday 8 AM',
            'CLINICAL: vomiting or diarrhea (3 or more loose stools)',
          ],
        },
      },
      { say: 'A good definition is clear enough that two nurses sort the same person the same way. Keep it simple, and do not include the cause you suspect.' },
      { say: 'Now ask each guest what they ate. You list every dish, and for each one you build a table of eaters and non-eaters.' },
      {
        say: 'For each food, work out the attack rate in each group. The food with the biggest gap is the prime suspect.',
        board: {
          title: 'Worked case: chicken salad',
          lines: [
            'Ate it: 50 people, 33 ill → 33 ÷ 50 = 66%',
            'Did not eat it: 30 people, 3 ill → 3 ÷ 30 = 10%',
            'Relative risk = 66 ÷ 10 = 6.6',
            'Ill in total: 33 + 3 = 36 of 80 guests',
          ],
        },
      },
      { say: 'The ratio of the two attack rates is the relative risk. Eaters were 6.6 times as likely to fall ill. A value near 1 means the food made no difference.' },
      {
        say: 'Here is the other dish. Check it the same way before you blame the first.',
        board: {
          title: 'Worked case: potato salad',
          lines: [
            'Ate it: 40 people, 20 ill → 20 ÷ 40 = 50%',
            'Did not eat it: 40 people, 16 ill → 16 ÷ 40 = 40%',
            'Relative risk = 50 ÷ 40 = 1.25',
            'A small gap: not the likely source',
          ],
        },
      },
      {
        check: {
          ask: 'Eaters of a food had an attack rate of 45% and non-eaters 40%. What does that suggest?',
          replies: ['This food is almost surely the cause', 'This food is probably not the source', 'Everyone should be tested', 'The food was undercooked'],
          right: 1,
          why: 'The gap is small, a relative risk of about 1.1. Many ill people simply ate it because many guests did. Look for a food with a bigger gap.',
        },
      },
      {
        solve: {
          title: 'The attack rate in eaters',
          prompt: 'At a different supper, 60 guests ate the lasagna and 27 of them became ill. What is the attack rate among those who ate it?',
          answer: 45,
          unit: 'percent',
          hints: [
            'Attack rate is the number ill divided by the number exposed.',
            '27 ÷ 60 = 0.45.',
            'That is 45 percent.',
          ],
          solution: 'Attack rate = ill ÷ exposed = 27 ÷ 60 = 0.45, which is 45 percent.',
          after: 'Do the same for every dish, and do the non-eaters as well, or you cannot compare.',
        },
      },
      {
        say: 'Now time. An epidemic curve plots the number of cases against the hour or day each person fell ill. Its shape tells a story.',
        board: {
          title: 'Reading an epi curve',
          lines: [
            'One sharp peak within hours: a point source',
            'Peak a few hours after the meal: likely toxin in the food',
            'Many waves over weeks: person-to-person spread',
            'The gap from exposure to illness is the incubation time',
          ],
        },
      },
      { say: 'Here, the supper was at 6 PM on Saturday. Most guests fell ill between 10 PM and 2 AM. That is four to eight hours, one sharp peak, all from one meal.' },
      { say: 'A short window like that fits a toxin already in the food. A longer one of a day or two fits germs that must first grow in the body.' },
      {
        check: {
          ask: 'Cases appear in three waves, each about two weeks after the last, at a school. What does that curve suggest?',
          replies: ['A single shared meal', 'Spread from person to person', 'A false alarm', 'A reporting error only'],
          right: 1,
          why: 'Waves spaced by about one incubation period mean each group of cases infects the next. A single meal gives one sharp peak instead.',
        },
      },
      { say: 'Next, save a sample of the suspect food if any is left, keep it cold, and tell the local health department. It can test the food and help.' },
      { say: 'Then control: remove the food, clean surfaces, tell guests what to watch for, and keep ill food handlers home 48 hours after symptoms stop.' },
      {
        solve: {
          title: 'Relative risk',
          prompt: 'At a lunch, 40 people ate the tuna and 24 became ill. Of the 20 who did not, 3 became ill. What is the relative risk for the tuna? Round to one decimal place.',
          answer: 4,
          tolerance: 0.05,
          hints: [
            'Find each attack rate first: ill ÷ group size.',
            'Eaters: 24 ÷ 40 = 60%. Non-eaters: 3 ÷ 20 = 15%.',
            'Relative risk = 60 ÷ 15 = 4.0.',
          ],
          solution: 'Eaters: 24 ÷ 40 = 0.60. Non-eaters: 3 ÷ 20 = 0.15. Relative risk = 0.60 ÷ 0.15 = 4.0.',
          after: 'Four times as likely. Next you would ask who made the tuna and how it was kept.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why compare the people who ate a food with the people who did not, instead of just counting how many ill people ate it?',
          look: ['compare', 'rate', 'most', 'everyone', 'gap'],
          model: 'If most guests ate a food, most ill people will have eaten it too, whether or not it was the cause. Comparing attack rates between eaters and non-eaters shows which food really carries extra risk.',
        },
      },
      { say: 'Next we practice the last skill of the unit: writing objectives that can actually be measured.' },
    ],
    recap: [
      'A case definition names person, place, time and symptoms, and leaves out the suspected cause.',
      'For each food, compare the attack rate in eaters with that in non-eaters. The big gap points to the source.',
      'The epi curve’s shape shows a single source or spread from person to person, and the gap to exposure shows the incubation time.',
      'Tell the health department, keep samples cold and take control steps while you investigate.',
    ],
    words: [
      { term: 'case definition', means: 'a set of rules for who counts as a case: person, place, time and symptoms' },
      { term: 'relative risk', means: 'the attack rate in the exposed divided by the attack rate in the unexposed' },
      { term: 'point source', means: 'an outbreak from one exposure at one time, such as a shared meal' },
      { term: 'incubation period', means: 'the time from exposure to the first symptoms' },
    ],
    homework: {
      deed: 'Draw an epidemic curve from a made-up outbreak',
      how: '1. Invent 20 cases of a stomach illness after one gathering, giving each an hour of onset. 2. Make a tally table by hour on paper or in a spreadsheet. 3. Draw a bar chart with hours across the bottom and number of cases up the side. 4. Write two sentences saying what kind of outbreak the shape suggests and why. 5. Save the chart. Use invented data only.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'nurs311-8',
    title: 'Sharper objectives and the logic model',
    minutes: 13,
    goals: [
      'Turn a vague goal into an objective with a baseline, a target and a date',
      'Work out how many more people a target means',
      'Sort program items into inputs, activities, outputs and outcomes',
    ],
    steps: [
      {
        say: 'You can find a problem and size it. Now you plan. A plan that cannot be measured cannot be called a success or a failure. Today we sharpen.',
        board: {
          title: 'NURS 311 · Practice: Sharper Objectives',
          lines: [
            'Goal: where we want to go',
            'Objective: a number, a date, a baseline',
            'Logic model: inputs to outcomes in a row',
            'Measure what you did and what changed',
          ],
        },
      },
      { say: 'Here is a vague line from a real kind of grant draft: “Improve community health.” Nobody could ever tell you whether that was met.' },
      {
        say: 'A strong objective has a who, a change in a number, and a date. You need the baseline, where you start, or the target means nothing.',
        board: {
          title: 'The anatomy of an objective',
          lines: [
            'WHO: adults 65 and older in Millbrook',
            'CHANGE: flu shot coverage from 48% to 60%',
            'WHEN: by March 31',
            'MEASURE: the clinic’s vaccine records',
            'Is it reachable? It should be a stretch, not a fantasy',
          ],
        },
      },
      { say: 'Notice “from 48% to 60%.” Without the 48 we would not know if 60 was a leap or a crawl. Always carry the baseline in the objective.' },
      { say: 'The date matters too. “Someday” never arrives. A date lets the team pace itself and lets you ask, honestly, at the end, whether it worked.' },
      {
        check: {
          ask: 'Which is the stronger objective?',
          replies: ['Teach more people about handwashing', 'By June 30, raise handwashing at lunch from 40% to 70% of observed students', 'Make students healthier', 'Hold six classes next spring'],
          right: 1,
          why: 'It names who, the baseline, the target, the date and how it is measured. “Hold six classes” counts work done, not change.',
        },
      },
      {
        solve: {
          title: 'What does a target mean in people?',
          prompt: 'Millbrook has 500 older adults. 40% are vaccinated now. The objective is to reach 55%. How many more people must be vaccinated?',
          answer: 75,
          unit: 'people',
          hints: [
            'Find how many are vaccinated now: 40% of 500.',
            '40% of 500 = 200, and 55% of 500 = 275.',
            '275 − 200 = 75 more people.',
          ],
          solution: '40% of 500 = 200 vaccinated now. 55% of 500 = 275 at the target. The program must reach 275 − 200 = 75 more people.',
          after: 'Seventy-five people is a number a team can plan around: staff, supplies, days and a sign-up list.',
        },
      },
      {
        say: 'Now the logic model, which lays the program out left to right. We used it in unit one. Let us practice it on a full case.',
        board: {
          title: 'The logic model',
          lines: [
            'INPUTS: staff, money, supplies, partners',
            'ACTIVITIES: what you do with them',
            'OUTPUTS: what you produce, counted (clinics held)',
            'OUTCOMES: what changes for people (fewer cases)',
          ],
        },
      },
      { say: 'The test for an outcome is whether the health of someone changed. If it counts what you did, it is an output, however impressive the number.' },
      {
        check: {
          ask: 'A program card says “Reading levels of take-home flyers dropped to grade 6.” Where does it sit in a logic model?',
          replies: ['Input', 'Output', 'Outcome', 'Evaluation only'],
          right: 1,
          why: 'It is something the program produced, a better flyer. An outcome would be a change in what people know or do because of it.',
        },
      },
      {
        say: 'Here is a full case: a Saturday vaccine clinic in Millbrook, laid out left to right. Read each box and ask what kind it is.',
        board: {
          title: 'Worked case: Saturday vaccine clinic',
          lines: [
            'INPUTS: two nurses, a church hall, 300 donated doses',
            'ACTIVITIES: flyers, a sign-up sheet, a Saturday clinic',
            'OUTPUTS: 4 clinics held, 210 shots given',
            'OUTCOMES: coverage 48% → 60%, fewer flu admissions',
          ],
        },
      },
      { say: 'Two kinds of measurement go with it. Process measures ask whether you did what you planned. Outcome measures ask whether it changed anything.' },
      { say: 'Both matter. If outcomes are poor, process tells you why. Did the clinics happen, and did people come, or did the plan itself not work?' },
      {
        say: 'One more habit: check the measure itself. Where will the number come from, who collects it, and will it be the same source next year?',
        board: {
          title: 'Check the measure',
          lines: [
            'Source: clinic records, a survey, a county report',
            'Who collects it, and how often?',
            'Same definition at the start and at the end',
            'No measure, no objective',
          ],
        },
      },
      { say: 'Before you write, ask yourself who is missing from the table. A plan for Millbrook that Millbrook did not help shape often goes unused.' },
      { say: 'Your turn: take a vague line and make it an objective. Use the numbers I give you.' },
      {
        code: {
          title: 'Write a measurable objective',
          kind: 'write',
          prompt: 'Fix this vague goal: “Help more Millbrook adults get vaccinated.” Facts: adults 65 and older, flu vaccine coverage now 48%, target 60%, by March 31, measured by clinic records. Write the objective in one or two sentences.',
          starter: 'Help more people get vaccinated.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'Names the group (adults 65 and older, older adults)', uses: '\\b(65|older adults|seniors)\\b', flags: 'i' },
            { name: 'Gives the baseline and the target (48 and 60)', uses: '\\b48\\b.*\\b60\\b', flags: 'i' },
            { name: 'Gives a date (March 31)', uses: '\\b(march|mar\\.?)\\s*31\\b', flags: 'i' },
            { name: 'Says how it is measured (records)', uses: '\\b(record|records|measured|log|data)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who and the change: “Raise flu vaccine coverage among adults 65 and older in Millbrook from 48% to 60%…”',
            'Then add the date: “… by March 31 …”',
            'Finish with how you will know: “… as measured by clinic vaccine records.”',
          ],
          solution: 'Raise flu vaccine coverage among Millbrook adults 65 and older from 48% to 60% by March 31, as measured by clinic vaccine records.',
          review: 'The professor looks for who, a baseline and a target, a date and a source of measurement. A line that only says to help or educate more people fails.',
          after: 'That one sentence can be checked by anyone with the clinic’s records. That is what a good objective does.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one goal you have for your own health or studies and make it an objective with a baseline, a target and a date.',
          example: 'Raise my weekly walking from 60 minutes to 150 minutes by December 15, tracked in my phone’s step log.',
        },
      },
      { say: 'Unit three takes all of this to the job: a school nurse, a health department and a hospital’s needs assessment.' },
    ],
    recap: [
      'A measurable objective names who, a baseline and a target, a date and how it will be measured.',
      'Turn a target percent into a number of people so a team can plan staff and supplies.',
      'Outputs count what you did. Outcomes count what changed for people’s health.',
      'Measure process (did we do it?) and outcome (did it work?), and ask who is missing from the table.',
    ],
    words: [
      { term: 'baseline', means: 'where a measure stands before the program starts' },
      { term: 'target', means: 'the number you aim to reach by the deadline' },
      { term: 'process measure', means: 'a measure of whether the program was carried out as planned' },
      { term: 'outcome measure', means: 'a measure of whether health or behavior actually changed' },
    ],
    homework: {
      deed: 'Write two measurable objectives for one health problem',
      how: '1. Pick one health problem from your own community. 2. Find a baseline number for it, for example from County Health Rankings or your state health department. 3. Write one objective with a who, a baseline, a target, a date and a source of measurement. 4. Write a second objective for a different group. 5. Save both on one page.',
      link: 'https://www.countyhealthrankings.org',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'nurs311-9',
    title: 'The school nurse and the immunization audit',
    minutes: 13,
    goals: [
      'Audit a class’s immunization records in a spreadsheet and report coverage',
      'Compare coverage with the 95 percent target and say how many children it takes to reach it',
      'Handle records privately and write a short, plain report to a principal',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are the school nurse at Eastvale Elementary, and it is October. The state wants a kindergarten report.',
        board: {
          title: 'NURS 311 · On the Job: The Immunization Audit',
          lines: [
            'Case: 120 kindergartners, one nurse, one spreadsheet',
            'Tools: records, Excel or Google Sheets, a state form',
            'The target: 95 percent for measles protection',
            'The result: a short report to the principal',
          ],
        },
      },
      { say: 'Every state sets its own school vaccine rules and its own rules on exemptions. In the U.S. you check your state health department’s list.' },
      { say: 'Your files are paper and a few scanned forms. Your first job is to turn them into one table you can count.' },
      {
        say: 'One row per child, one column per fact. Use a code or a student number in place of names whenever you can, and keep the sheet locked away.',
        board: {
          title: 'The audit sheet',
          lines: [
            'ID | Grade | MMR doses | Status | Note',
            'Status: up to date, conditional entry, exemption',
            'Conditional: a dose is due soon and a plan is set',
            'Exemption: medical, or others where your state allows',
            'Blank cell = go find the record, never guess',
          ],
        },
      },
      { say: 'Then you count. In Excel or Google Sheets, a formula such as COUNTIF counts the rows that say “up to date.” You do not tally by hand and hope.' },
      {
        say: 'Coverage is the number up to date divided by the number enrolled. That is the prevalence idea from unit one, applied to protection.',
        board: {
          title: 'Coverage, step by step',
          lines: [
            'Coverage = up to date ÷ enrolled × 100',
            'Count only children enrolled on the audit date',
            'Report conditional entries and exemptions separately',
            'Compare with 95 percent, then work out the gap',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet shows 108 of 120 kindergartners up to date on MMR. What is the coverage?',
          replies: ['80%', '90%', '95%', '108%'],
          right: 1,
          why: 'Coverage is 108 ÷ 120 = 0.90, which is 90 percent. Dividing by the wrong number is the common slip, so always divide by those enrolled.',
        },
      },
      { say: 'The national target for kindergartners’ MMR coverage is 95 percent. Measles spreads so easily that about that share must be immune to hold it back.' },
      {
        solve: {
          title: 'How many more children?',
          prompt: 'The school has 120 kindergartners and 108 are up to date on MMR. To reach 95 percent coverage, how many more children must be up to date?',
          answer: 6,
          unit: 'children',
          hints: [
            'Find the number that is 95 percent of 120.',
            '0.95 × 120 = 114 children.',
            '114 − 108 = 6 more.',
          ],
          solution: '95 percent of 120 is 0.95 × 120 = 114. The school has 108, so it needs 114 − 108 = 6 more children up to date.',
          after: 'Six children is a short list a nurse can call, one family at a time.',
        },
      },
      { say: 'Look closer at the twelve not up to date. Some are conditional, one dose short but scheduled. Some have an exemption. Some are simply missing a form.' },
      { say: 'The missing form is the cheapest fix of all. A call to the clinic or the state immunization registry may turn a “not up to date” into an “up to date.”' },
      {
        say: 'Now privacy. School health records are usually education records under FERPA, not HIPAA. Your district sets the details, so ask before sharing.',
        board: {
          title: 'Privacy on the job',
          lines: [
            'Report numbers and percents, never names',
            'Share a child’s record only with those who need it',
            'Keep sheets in a locked drawer or a secure drive',
            'When unsure, ask your supervisor, not a friend',
          ],
        },
      },
      {
        check: {
          ask: 'A teacher asks, “Which kids in my room are unvaccinated?” What do you do?',
          replies: ['Hand her the list', 'Give her the class percent and explain you share names only when needed', 'Post it on the staff board', 'Email the list to parents'],
          right: 1,
          why: 'Counts and percents help planning. Names go only to those who need them for a child’s care or safety, and your policy tells you who that is.',
        },
      },
      { pause: PAUSE },
      { say: 'The last step is the report. The principal is busy. She needs the number, the target, the gap and one clear request, all in a short email.' },
      {
        code: {
          title: 'Report to the principal',
          kind: 'write',
          prompt: 'Write a short email to the principal. Facts: 120 kindergartners, 108 up to date on MMR (90%), target 95%, 6 more children needed. Ask for her help to send a reminder letter home. Use no names of children.',
          starter: 'Hi, some kids are missing shots.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Opens with a greeting', uses: '^\\s*(dear|hello|hi|good (morning|afternoon))\\b', flags: 'i' },
            { name: 'Gives the coverage (90%)', uses: '90\\s*(%|percent)', flags: 'i' },
            { name: 'Gives the target (95%)', uses: '95\\s*(%|percent)', flags: 'i' },
            { name: 'Says how many more are needed (6 or six)', uses: '\\b(6|six)\\b', flags: 'i' },
            { name: 'Makes a clear request (please, could you, would you)', uses: '\\b(please|could you|would you|can you|i would like)\\b', flags: 'i' },
            { name: 'Gives no student names (says no names or uses a count)', lacks: '\\b(jacob|emma|liam|olivia|noah|sophia)\\b', flags: 'i' },
          ],
          hints: [
            'Greet her, then lead with the result: “108 of our 120 kindergartners are up to date on MMR, which is 90 percent.”',
            'Add the target and the gap: “The target is 95 percent, so we need six more children up to date.”',
            'End with one request: “Could you send the reminder letter home this week?” Then sign it.',
          ],
          solution: 'Dear Ms. Alvarez, I finished the kindergarten immunization audit. 108 of our 120 kindergartners are up to date on MMR, which is 90 percent. The target is 95 percent, so we need six more children up to date. Could you please approve a reminder letter to those families this week? I will call the clinics for any missing records. Thank you, Nurse Reyes',
          review: 'The professor wants a result first, a target and gap, one clear request, and no names of children. A long story or a list of children’s names weakens it.',
          after: 'That email respects her time. She can say yes in one line, and that is what a good report does.',
        },
      },
      {
        explain: {
          ask: 'Explain why the school nurse reports a coverage percent to the principal rather than a list of unvaccinated children.',
          look: ['privacy', 'names', 'percent', 'plan', 'need'],
          model: 'A percent shows the size of the gap and lets the school plan, while a list of names would expose private health information to people who do not need it. Names are shared only when a child’s care or safety needs it.',
        },
      },
      { say: 'Next you move from the school to the health department, where one case of a serious disease starts an investigation.' },
    ],
    recap: [
      'An audit turns records into one table: a row per child, a column per fact, and no names where a code will do.',
      'Coverage is the number up to date divided by the number enrolled. The kindergarten MMR target is 95 percent.',
      'Turn a target into people: 95 percent of 120 is 114, so 108 up to date means six more.',
      'Report counts, not names. Keep records private and send the principal one clear request.',
    ],
    words: [
      { term: 'coverage', means: 'the share of a group that is up to date on a vaccine' },
      { term: 'exemption', means: 'official permission to skip a required vaccine, for reasons the state allows' },
      { term: 'conditional entry', means: 'attending school while a dose is due and a plan to get it is in place' },
      { term: 'immunization registry', means: 'a confidential state or local database of people’s vaccines' },
      { term: 'FERPA', means: 'a U.S. law that protects the privacy of students’ education records' },
    ],
    homework: {
      deed: 'Build a practice immunization audit sheet with invented children',
      how: '1. Open a new Google Sheet or Excel file. 2. Make columns: ID, Grade, MMR doses, Status. 3. Invent 40 children with only ID numbers and fill in statuses at random. 4. Use COUNTIF to count how many are up to date, then work out the coverage percent. 5. Add one line stating how many more children it would take to reach 95 percent. Use invented data only.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'nurs311-10',
    title: 'The health department: one case, one investigation',
    minutes: 14,
    goals: [
      'Describe what happens after a reportable disease is reported',
      'Work out a case’s infectious period and the window for post-exposure care',
      'Make a confidential contact call with the right words',
    ],
    steps: [
      {
        say: 'Now the health department. A doctor calls with a child who has measles. For you, one case is the start of an investigation, not the end of a chart.',
        board: {
          title: 'NURS 311 · On the Job: One Case',
          lines: [
            'Case report comes in from a clinic or lab',
            'Interview the case, list the contacts',
            'Check who is protected, act on those who are not',
            'Keep every name confidential',
          ],
        },
      },
      { say: 'States keep a list of reportable diseases that clinicians and labs must report to the health department. Measles is one, often by phone.' },
      { say: 'Check your own state’s list and its time limits. They differ, and the rule that applies is the one where the patient lives.' },
      {
        say: 'Your first call is to the family. You ask when the rash began, where the child has been, and who has been near the child while infectious.',
        board: {
          title: 'The case interview',
          lines: [
            'Onset: date of first symptoms and of rash',
            'Vaccine history: doses and dates, from the registry',
            'Places: school, clinic, shops, a gathering',
            'People: household, classmates, anyone close',
          ],
        },
      },
      { say: 'Be warm. A parent is frightened and may be afraid of blame. You are there for the community and for her child, and you say so.' },
      {
        say: 'Measles has a known infectious period: four days before the rash starts through four days after. That tells you whose exposure counts.',
        board: {
          title: 'Worked case: the infectious period',
          lines: [
            'Rash begins October 12',
            'Infectious from 4 days before: October 8',
            'Until 4 days after: October 16',
            'Anyone near the child on those days is a contact',
          ],
        },
      },
      {
        solve: {
          title: 'When did the infectious period begin?',
          prompt: 'A child’s measles rash began on March 20. The infectious period starts 4 days before the rash. On what day of March did it start?',
          answer: 16,
          unit: 'March',
          hints: [
            'Count four days back from the rash date.',
            'March 19, 18, 17, then 16.',
            'March 16.',
          ],
          solution: 'Four days before March 20 is March 16. Anyone near the child from March 16 on may have been exposed.',
          after: 'Now you know how far back to ask. Most people will remember only the last few days, so you probe gently.',
        },
      },
      {
        check: {
          ask: 'The child attended school on October 9, within the infectious period. Who is a contact?',
          replies: ['Only the child’s family', 'Classmates, teachers and others close to the child that day', 'Only children who are ill', 'Nobody, since school was cleaned'],
          right: 1,
          why: 'Measles spreads through the air and can linger in a room. Everyone who shared that space on an infectious day is a contact, whether or not they feel ill.',
        },
      },
      {
        check: {
          ask: 'A contact says she had two MMR doses as a child, with dates in her records. What do you conclude?',
          replies: ['She is unprotected and must stay home', 'She is usually counted as protected, and you note it', 'She needs no follow-up call ever', 'She must be tested for measles today'],
          right: 1,
          why: 'Two documented MMR doses usually count as immunity. You note it and still tell her to call if a fever or rash appears.',
        },
      },
      { say: 'Ask each contact first: are you protected? Two MMR doses, lab-confirmed past measles, or a blood test showing immunity usually count.' },
      { say: 'An unprotected person may still be helped. MMR within 72 hours of exposure can help. Immune globulin within six days suits babies and the high-risk.' },
      {
        solve: {
          title: 'The 72-hour window',
          prompt: 'A child was exposed on October 9. MMR can help if given within 72 hours of exposure. What is the last day of October on which it can still be given?',
          answer: 12,
          unit: 'October',
          hints: [
            'There are 3 days in 72 hours.',
            'Count three days on from October 9.',
            'October 10, 11, 12. So by October 12.',
          ],
          solution: '72 hours is 3 days. Three days after October 9 is October 12. The health department tells exposed families to act well before that last day.',
          after: 'Time is the whole game in a measles case. That is why the first call matters.',
        },
      },
      { say: 'Unprotected contacts may be asked to stay away from school and work for the incubation period. The health department decides and tells the school.' },
      { say: 'And all the time, confidentiality. When you call a contact, you say they may have been exposed. You never say who the case is.' },
      {
        say: 'Here is the shape of a good contact call: short, warm and clear about what to do, including calling ahead before they visit a clinic.',
        board: {
          title: 'A contact call, in five parts',
          lines: [
            '1. Who you are: the health department',
            '2. Why: exposure to a case, no name given',
            '3. Ask: vaccine history and any symptoms',
            '4. Advise: what to do, and call ahead before going in',
            '5. Give a number and the next step',
          ],
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Script for a contact call',
          kind: 'write',
          prompt: 'Write what you say to a parent whose child sat near a measles case at school. Say who you are, that the child may have been exposed, ask about vaccines and symptoms, tell them to call ahead before going to a clinic, and give no name.',
          starter: 'Hello, your child was near a sick child.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says who you are (the health department)', uses: 'health department', flags: 'i' },
            { name: 'Says the child may have been exposed', uses: '\\bexposed\\b', flags: 'i' },
            { name: 'Asks about vaccines', uses: '\\b(vaccin\\w*|immuniz\\w*|MMR)\\b', flags: 'i' },
            { name: 'Asks about or names symptoms (fever, rash)', uses: '\\b(symptom\\w*|fever|rash)\\b', flags: 'i' },
            { name: 'Says to call ahead before going to a clinic', uses: '\\bcall\\b.{0,25}\\b(ahead|first|before)\\b', flags: 'i' },
            { name: 'Gives no name of the case (no “the sick child” or a name)', lacks: '\\b(the sick child|the case is|his name|her name)\\b', flags: 'i' },
          ],
          hints: [
            'Open: “Hello, this is Nurse Lee from the county health department.”',
            'Then why: “A child in your child’s classroom had measles, so your child may have been exposed.” No name. Ask about MMR doses and any fever or rash.',
            'Close with action: “Please call your clinic before you go in, and here is my number.”',
          ],
          solution: 'Hello, this is Nurse Lee from the county health department. A person in your child’s classroom had measles, so your child may have been exposed. I am sorry to worry you. Has your child had two doses of MMR? Any fever or rash so far? If symptoms start, please call your clinic before you go in, so they can protect others. My number is on the letter, and I can help with any questions.',
          review: 'The professor looks for who you are, the word exposed, a question on vaccines and symptoms, advice to call ahead, and no identity of the case. Naming the case breaks confidentiality.',
          after: 'Warm, short and private. Parents remember how you made them feel as much as what you said.',
        },
      },
      {
        explain: {
          ask: 'Why do you ask an exposed person to call ahead before going to a clinic, rather than just walking in?',
          look: ['waiting room', 'others', 'spread', 'protect', 'mask'],
          model: 'A person with measles can spread it through the air to others in a waiting room, including babies. Calling ahead lets the clinic bring the person in through a separate door or room and protect everyone else.',
        },
      },
      { say: 'Next you work for a hospital or health system that must study its whole community every few years, and decide where to put its effort.' },
    ],
    recap: [
      'A report of a reportable disease starts a case interview: onset, vaccine history, places and people.',
      'Measles is infectious from four days before the rash to four days after. That window tells you whose exposure counts.',
      'MMR within 72 hours of exposure can help. Time is the whole game.',
      'Call contacts warmly, tell them to call ahead before a clinic visit, and never name the case.',
    ],
    words: [
      { term: 'reportable disease', means: 'a disease the law requires clinicians and labs to report to the health department' },
      { term: 'case investigation', means: 'the interviews and checks that trace a case’s illness and contacts' },
      { term: 'contact', means: 'a person who was near a case while the case was infectious' },
      { term: 'post-exposure prophylaxis', means: 'a vaccine or medicine given soon after exposure to prevent illness' },
      { term: 'infectious period', means: 'the days during which a person with an illness can spread it' },
    ],
    homework: {
      deed: 'Find your state’s reportable disease list and who to call',
      how: '1. Search for your state health department’s “reportable diseases” page. 2. Write down five diseases on the list and the time limit for reporting each. 3. Find the phone number of your local or county health department. 4. Write two sentences on what happens after a clinic reports a case. 5. Save the page. Call no one about a real case; this is practice only.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'nurs311-11',
    title: 'The community health needs assessment',
    minutes: 14,
    goals: [
      'Say what a community health needs assessment is and who must do one',
      'Name the data sources a team combines and what each adds',
      'Rank problems with a weighted score and explain the result to a board',
    ],
    steps: [
      {
        say: 'Our hospital in Eastvale wants to understand its community. Today you join the team that does it, and at the end you present to the board.',
        board: {
          title: 'NURS 311 · On the Job: The Needs Assessment',
          lines: [
            'Case: a community hospital studies Eastvale',
            'Tools: County Health Rankings, CDC PLACES, a survey',
            'Method: gather, listen, score, choose',
            'Result: a short summary for the board',
          ],
        },
      },
      { say: 'In the U.S., tax-exempt nonprofit hospitals must do a community health needs assessment at least every three years, and act on what they learn.' },
      { say: 'They must also hear from the community, including people who live with health problems. It is a public report, not a private memo.' },
      {
        say: 'The team uses tools you now know. Each source adds something the others cannot, and the best reports use all of them.',
        board: {
          title: 'Sources a team combines',
          lines: [
            'County Health Rankings: county measures and trends',
            'CDC PLACES: estimates down to the census tract',
            'American Community Survey: income, age, insurance',
            'A community survey and focus groups: reasons, voices',
            'Hospital data: visits and admissions',
          ],
        },
      },
      {
        say: 'The numbers show where. The conversations show why. A team that only has numbers writes a map with no roads.',
        board: {
          title: 'The assessment sheet',
          lines: [
            'One row per indicator',
            'Columns: source, year, Eastvale, state, gap',
            'Same year and same definition in every row',
            'Flag any number resting on very few cases',
          ],
        },
      },
      { say: 'You will keep it all in a spreadsheet: one row per indicator, with columns for the source, the year, the Eastvale value, the state value and the gap.' },
      {
        check: {
          ask: 'Why does the team hold focus groups when it already has county data?',
          replies: ['To save money', 'To hear reasons and details the numbers cannot show', 'Because the law forbids using data', 'To count the population'],
          right: 1,
          why: 'Data can say that a gap exists. People who live with it say why, such as bus times or distrust, which tells you what to change.',
        },
      },
      { say: 'The team now has a list of eight problems. It cannot take on all eight. It scores them, openly, so the choice is fair and can be explained.' },
      {
        say: 'Each problem gets a score of 1 to 5 on four criteria, and each criterion has a weight that reflects what the team cares about most.',
        board: {
          title: 'A weighted score',
          lines: [
            'Size (30%): how many people are affected',
            'Seriousness (30%): how bad the harm is',
            'Changeability (20%): can we make a difference',
            'Community concern (20%): do residents want it addressed',
            'Score = sum of (weight × rating)',
          ],
        },
      },
      {
        solve: {
          title: 'Score problem A',
          prompt: 'Diabetes is rated Size 4, Seriousness 5, Changeability 3, Community concern 5. Weights: Size 0.30, Seriousness 0.30, Changeability 0.20, Community concern 0.20. What is its weighted score?',
          answer: 4.3,
          tolerance: 0.05,
          hints: [
            'Multiply each rating by its weight.',
            '0.30 × 4 = 1.2, 0.30 × 5 = 1.5, 0.20 × 3 = 0.6, 0.20 × 5 = 1.0.',
            'Add them: 1.2 + 1.5 + 0.6 + 1.0 = 4.3.',
          ],
          solution: '0.30 × 4 = 1.2. 0.30 × 5 = 1.5. 0.20 × 3 = 0.6. 0.20 × 5 = 1.0. The total is 4.3.',
          after: 'Now do the same for another problem, because a score means nothing until you compare it.',
        },
      },
      {
        solve: {
          title: 'Score problem B',
          prompt: 'Teen vaping is rated Size 5, Seriousness 3, Changeability 4, Community concern 2, with the same weights. What is its weighted score?',
          answer: 3.6,
          tolerance: 0.05,
          hints: [
            'Use the same weights as before.',
            '0.30 × 5 = 1.5, 0.30 × 3 = 0.9, 0.20 × 4 = 0.8, 0.20 × 2 = 0.4.',
            '1.5 + 0.9 + 0.8 + 0.4 = 3.6.',
          ],
          solution: '0.30 × 5 = 1.5. 0.30 × 3 = 0.9. 0.20 × 4 = 0.8. 0.20 × 2 = 0.4. The total is 3.6, below diabetes at 4.3.',
          after: 'Diabetes ranks higher. Notice the weights did the work, which is why the team states them openly.',
        },
      },
      { say: 'Say the weights out loud before you score anything. If you pick them after, people will suspect you chose them to get the answer you liked.' },
      { say: 'A score is a tool for discussion, not an oracle. If the ranking surprises the board, ask which rating or weight they would change, and why.' },
      {
        check: {
          ask: 'After scoring, a top problem has no partners and no money. What is a sensible next step?',
          replies: ['Ignore it permanently', 'Look for partners or choose a part of it the hospital can address', 'Hide the score', 'Drop the weights'],
          right: 1,
          why: 'Serious problems do not vanish when funds are short. Seek partners, or take a piece you can really do, and say openly what remains.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the board. They will not read a forty-page report. They read a paragraph. Say what you found, what ranked first, and what you ask them to do.' },
      {
        code: {
          title: 'The summary for the board',
          kind: 'write',
          prompt: 'Write one short paragraph for the hospital board. Facts: the top-ranked problem is diabetes (score 4.3) in Millbrook, found by data, a survey and focus groups. Ask the board to fund a diabetes prevention program.',
          starter: 'We found problems in the community.',
          tests: [
            { name: 'One paragraph', paragraphs: [1, 1] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names the top problem (diabetes)', uses: '\\bdiabetes\\b', flags: 'i' },
            { name: 'Names the place (Millbrook or Eastvale)', uses: '\\b(millbrook|eastvale)\\b', flags: 'i' },
            { name: 'Says how it was found (data, survey, focus groups)', uses: '\\b(data|survey|focus group\\w*)\\b', flags: 'i' },
            { name: 'Gives the score (4.3)', uses: '4\\.3', flags: 'i' },
            { name: 'Makes a clear ask (we ask, please fund, we recommend)', uses: '\\b(we ask|asks?|asking|recommend\\w*|please fund|request\\w*|should fund|urge\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the finding: “Our assessment ranked diabetes in Millbrook as the top priority, with a score of 4.3.”',
            'Say how you know: “It rests on county data, a community survey and focus groups.”',
            'End with the ask: “We recommend that the board fund a diabetes prevention program.”',
          ],
          solution: 'Our community assessment ranked diabetes in Millbrook as the top priority, with a weighted score of 4.3. The finding rests on county and CDC data, a community survey and three focus groups, in which residents named distance and cost as barriers. We recommend that the board fund a diabetes prevention program based in Millbrook, with a progress report in one year.',
          review: 'The professor looks for the top problem, the place, how it was found, the score and a plain ask. A paragraph that only lists problems, with no recommendation, fails.',
          after: 'The board can say yes or no to that. A report that asks something gets an answer.',
        },
      },
      {
        explain: {
          ask: 'A board member asks, “Why diabetes and not teen vaping?” Explain how the team decided.',
          look: ['score', 'weights', 'size', 'seriousness', 'community'],
          model: 'We scored each problem on size, seriousness, changeability and community concern, using weights we set in the open. Diabetes scored 4.3 and vaping 3.6, mainly because diabetes was more serious and residents asked for help with it.',
        },
      },
      { say: 'Last in the unit, the nurse who teaches and refers: how to say the right thing in a way people can use.' },
    ],
    recap: [
      'Tax-exempt nonprofit hospitals in the U.S. must assess their community’s health needs at least every three years, with community input.',
      'Numbers show where. Surveys and focus groups show why. Use both.',
      'A weighted score ranks problems openly. Weights are chosen by people, so state them and be ready to defend them.',
      'End with a short summary that says what you found, what ranked first and what you ask.',
    ],
    words: [
      { term: 'community health needs assessment', means: 'a study of a community’s health problems, strengths and needs, done every few years' },
      { term: 'focus group', means: 'a guided small-group conversation used to learn people’s views and reasons' },
      { term: 'indicator', means: 'a measure of health or of a condition that affects health' },
      { term: 'weighted score', means: 'a total in which each rating is multiplied by how much that criterion matters' },
      { term: 'implementation strategy', means: 'the plan that says how an organization will act on what it found' },
    ],
    homework: {
      deed: 'Score three health problems in your own community with weights',
      how: '1. Pick three health problems in your town or campus. 2. Open a spreadsheet and make columns for size, seriousness, changeability and concern. 3. Rate each problem 1 to 5 on each, and choose weights that add to 1. 4. Use a formula to find each weighted score. 5. Write two sentences on which ranks first and why. Save the sheet.',
      link: 'https://www.cdc.gov/places',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'nurs311-12',
    title: 'Teaching and referring in plain language',
    minutes: 13,
    goals: [
      'Rewrite health information in plain language people can use',
      'Use teach-back and a qualified interpreter, not a child or a bystander',
      'Make a warm referral to a service and write down what was agreed',
    ],
    steps: [
      {
        say: 'Last case of the unit. You are the public health nurse at a health fair in Millbrook. Your job today is teaching and getting people to the right help.',
        board: {
          title: 'NURS 311 · On the Job: Teaching and Referring',
          lines: [
            'Case: a health fair table in the Millbrook library',
            'Tools: a handout, teach-back, an interpreter line',
            'Check: can the person say it back?',
            'Result: a referral they actually use',
          ],
        },
      },
      { say: 'A handout can be perfectly correct and still fail. If people cannot read it or act on it, it does nothing, and the nurse’s time is lost.' },
      { say: 'Health literacy is how well a person can find, understand and use health information. It is not about intelligence. Anyone struggles when scared.' },
      {
        say: 'Plain language is a skill with rules. Many guides suggest a sixth- to eighth-grade reading level for public materials.',
        board: {
          title: 'Plain language rules',
          lines: [
            'Short sentences, common words',
            'Say “you,” and say what to do first',
            'One main idea at a time',
            'Say “salt,” not “sodium intake”',
            'Use a picture or a number people can picture',
          ],
        },
      },
      {
        say: 'Compare two versions. “Hypertensive individuals should reduce dietary sodium.” Or: “If your blood pressure is high, eat less salt.” Only one works.',
        board: {
          title: 'Same message, two ways',
          lines: [
            'Hard: Hypertensive individuals should reduce sodium',
            'Plain: If your blood pressure is high, eat less salt',
            'Hard: Seek immediate medical evaluation',
            'Plain: Get help right away',
          ],
        },
      },
      { say: 'Plain language is not talking down. Doctors write plainly for each other when they are tired and busy, because plain words are faster to read.' },
      {
        check: {
          ask: 'Which sentence is the best plain-language version for a flyer?',
          replies: ['Individuals should maintain adequate hydration', 'Drink water often when it is hot, even if you are not thirsty', 'Fluids are recommended in elevated temperatures', 'Hydration is of paramount importance'],
          right: 1,
          why: 'It uses short common words, speaks to “you” and says what to do. The others use jargon that readers must decode before they can act.',
        },
      },
      {
        lab: {
          title: 'Check a handout before it goes out',
          at: 1,
          intro: 'Come to the evidence board. Carla pinned up a draft handout on heat safety for Millbrook. Test it before it is printed.',
          steps: [
            {
              do: 'Read the draft aloud',
              see: 'It says: “Individuals experiencing hyperthermia should seek immediate medical evaluation.” It is one long sentence with three hard words and no picture.',
            },
            {
              do: 'Test the words',
              ask: 'Which change helps most?',
              replies: ['Make the type bigger only', 'Say: “If you feel very hot, dizzy or sick, get help right away.”', 'Add more statistics'],
              right: 1,
              why: 'It swaps jargon for common words and says what to do. Big type helps, but it will not fix words people do not know.',
            },
            {
              do: 'Test it on a neighbor',
              see: 'A resident reads it and says, “I thought hyperthermia was when you are too cold.” The old word would have sent her to the wrong place.',
            },
            {
              do: 'Choose the languages',
              ask: 'About one in four Millbrook households speaks Spanish at home. What should you do?',
              replies: ['Print English only', 'Have the handout translated and checked by a fluent reader', 'Ask a child to translate'],
              right: 1,
              why: 'A fluent reader should check any translation. Machine translation can be wrong, and a child should not carry adult health information.',
            },
          ],
          record: 'In your own words: why is testing a handout on a real reader worth the time?',
          after: 'You found the problem in a minute at the board, before a thousand copies went out. That is the point of testing.',
        },
      },
      { say: 'Teaching face to face has its own check. After you explain, ask the person to say it back in her own words. This is called teach-back.' },
      {
        check: {
          ask: 'After you explain how to take a medicine, the patient says, “Okay, I understand.” What is the best next move?',
          replies: ['Move on, she said she understands', 'Ask her to tell you in her own words how she will take it', 'Repeat the same words louder', 'Hand her another handout'],
          right: 1,
          why: 'Saying “I understand” is not proof. Asking her to explain it back shows whether your teaching worked, and it is not a quiz of her.',
        },
      },
      { say: 'Teach-back tests you, not her. If she cannot say it back, you did not explain it well enough yet. Try again a different way, without blame.' },
      { say: 'If a person does not speak your language, use a qualified interpreter, by phone or video if needed. Never a child or a passerby.' },
      {
        say: 'Last, the referral. A good one is warm and specific. In the U.S., 211 connects people to local help with food, housing and rent.',
        board: {
          title: 'A good referral',
          lines: [
            'Say why: what this service can do for them',
            'Give one name, one number, one next step',
            'Offer to call together if they want',
            'Write down what was agreed, and follow up',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Here is your own writing test. Take a sentence from a real clinic handout and make it something a neighbor could use today.' },
      {
        code: {
          title: 'Rewrite it in plain language',
          kind: 'write',
          prompt: 'Rewrite for a flyer: “Individuals with hypertension should limit their sodium intake to less than 2,300 mg daily and consume additional potassium-rich foods.” Use short sentences, say “you,” and say “salt.”',
          starter: 'Hypertensive individuals should limit their sodium intake.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Says “you”', uses: '\\byou(r)?\\b', flags: 'i' },
            { name: 'Says “blood pressure”', uses: 'blood pressure', flags: 'i' },
            { name: 'Says “salt”', uses: '\\bsalt\\b', flags: 'i' },
            { name: 'Drops the jargon (hypertension, sodium intake, consume, individuals)', lacks: '\\b(hypertens\\w*|sodium intake|consume|individuals)\\b', flags: 'i' },
          ],
          hints: [
            'Start with who it is for: “If your blood pressure is high, eat less salt.”',
            'Say how much in a way people can picture. 2,300 mg of sodium is about a teaspoon of salt in a day, counting salt in packaged food.',
            'Add the helpful part: “Eat more fruits and vegetables, like bananas and beans.”',
          ],
          solution: 'If your blood pressure is high, eat less salt. Try to stay under about one teaspoon of salt in a whole day. Remember that much of it hides in canned soup, chips and bread. Eat more foods like bananas, beans and potatoes. Ask your nurse or doctor what is right for you.',
          review: 'The professor looks for short sentences, “you,” and the plain words blood pressure and salt, with no jargon and a way to picture the amount. The advice must stay true and carry a pointer to a clinician.',
          after: 'A neighbor could use every line of that. Notice you also said where to ask for more, which keeps it safe.',
        },
      },
      {
        note: {
          prompt: 'Pick one piece of health information and write it in two short plain sentences, then how you would check it was understood.',
          example: 'If you cough for more than three weeks, see a clinic. Can you tell me when you would come in?',
        },
      },
      { say: 'In unit four you put it all into one real project of your own, in your own community. Start thinking about which one.' },
    ],
    recap: [
      'Health literacy is about how information is delivered, not how smart the reader is. Use short sentences and common words.',
      'Test a handout on a real reader before it is printed, and have any translation checked by a fluent reader.',
      'Use teach-back to check yourself, and a qualified interpreter, never a child or a passerby.',
      'A good referral names one service, one number and one next step. Write down what was agreed.',
    ],
    words: [
      { term: 'health literacy', means: 'how well a person can find, understand and use health information' },
      { term: 'plain language', means: 'clear writing with short sentences and common words that readers can act on' },
      { term: 'teach-back', means: 'asking a person to explain the advice in their own words to check it was understood' },
      { term: 'qualified interpreter', means: 'a trained person who converts spoken words between languages accurately' },
      { term: 'referral', means: 'sending a person to another service that can help, with a clear next step' },
    ],
    homework: {
      deed: 'Rewrite a health handout in plain language and test it on someone',
      how: '1. Find a health handout, such as a CDC fact sheet on handwashing or heat safety. 2. Pick one paragraph and rewrite it in short sentences and common words. 3. Ask a friend or family member to read it and tell you what to do in their own words. 4. Note what they missed and fix it. 5. Save the before and after on one page.',
      link: 'https://www.plainlanguage.gov',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'nurs311-13',
    title: 'Project: plan your neighborhood health brief',
    minutes: 13,
    goals: [
      'Choose a community you can really study and write a clear project question',
      'Plan the three kinds of data and a table to hold them',
      'Set safe, respectful ground rules for observing and asking',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry out one real project in your own life: a neighborhood health brief. Today you plan it.',
        board: {
          title: 'NURS 311 · Project: The Neighborhood Health Brief',
          lines: [
            'The product: a one-page brief on one community',
            'Lesson 13: plan it. Lesson 14: gather it.',
            'Lesson 15: check and improve it. Lesson 16: show it.',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Here is what you will make: a one-page brief on the health of a place you know, with numbers, what you saw, what one person said and one proposal.' },
      { say: 'It is a real thing. A student health center, a neighborhood association or a county staff member could actually read it. And you keep it.' },
      { say: 'First choice: the community. Your ZIP code, town, campus or neighborhood will do. Pick a place you can walk through and find data for.' },
      {
        say: 'Next, a question. A good question is narrow enough to answer in four short sittings. A broad one, like “How healthy is my town?” will swallow you.',
        board: {
          title: 'From a vague idea to a project question',
          lines: [
            'Vague: How healthy is my town?',
            'Better: What stands between older adults here and care?',
            'Better: How easy is it to be active safely on campus?',
            'A good question names a group and a barrier or a need',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best project question for four short sittings?',
          replies: ['How can I fix all of public health?', 'What makes it hard for older adults in my ZIP code to reach a clinic?', 'Is my town good?', 'What diseases exist?'],
          right: 1,
          why: 'It names a group, a place and a barrier, so you can find data, observe and ask. The others are too broad to finish, or too vague to test.',
        },
      },
      {
        say: 'Now the data plan, from unit two. Three sources: what you see, existing numbers, and what a person who knows the place tells you.',
        board: {
          title: 'Your three sources',
          lines: [
            'OBSERVE: a daytime walk with a notes sheet',
            'NUMBERS: County Health Rankings, CDC PLACES, Census',
            'ASK: one key informant who agrees to talk',
            'Pick about 6 indicators and 3 places to compare',
          ],
        },
      },
      { say: 'For the numbers, compare your place with the county and the state. A value means little alone. The comparison gives it a meaning.' },
      {
        solve: {
          title: 'How big is the table?',
          prompt: 'You will collect 6 indicators for 3 places: your ZIP code, your county and your state. How many separate numbers will your table hold?',
          answer: 18,
          unit: 'numbers',
          hints: [
            'Each indicator needs one number for every place.',
            '6 indicators × 3 places.',
            '6 × 3 = 18.',
          ],
          solution: 'Six indicators for each of three places is 6 × 3 = 18 numbers. Each also needs its source and its year, so the table has three columns of facts beside every number.',
          after: 'Eighteen numbers is plenty for one sitting. A neat table keeps it that way.',
        },
      },
      { say: 'Make a plan table now. One row per indicator. Columns: indicator, source, year, denominator and the three values. Fill the source first.' },
      {
        say: 'Ground rules next. A public health student is a guest in a place, not an inspector. A few rules keep you safe and keep people’s trust.',
        board: {
          title: 'Ground rules for the project',
          lines: [
            'Walk in daylight, in public places, with a friend if unsure',
            'Never photograph people or their homes',
            'Ask adults who agree; talk about the place, not their health',
            'Use public data only; collect nobody’s private records',
            'Practice no nursing: do not advise or treat anyone',
          ],
        },
      },
      {
        check: {
          ask: 'For your interview, which question is appropriate to ask a neighbor?',
          replies: ['What medicines do you take?', 'What makes it hard for people around here to get to a clinic?', 'Do you have a chronic disease?', 'How much money do you earn?'],
          right: 1,
          why: 'It asks about the place and its barriers, not about a person’s private health or income. People answer it freely, and it gives you what you need.',
        },
      },
      { say: 'A last word on time. Four sittings is short. Plan one job per sitting and stop when it is done, so you finish with something real.' },
      { pause: PAUSE },
      { say: 'Write your plan down in a few sentences now. A plan in your own words is the first real piece of the project.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a short plan for your own neighborhood health brief: the place, your question, the three sources you will use and one safety rule you will follow.',
          starter: 'I will study my town.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Names a question (starts with what, how, why, or contains a question mark)', uses: '(\\?|\\b(what|how|why|which)\\b)', flags: 'i' },
            { name: 'Mentions observing or a walk', uses: '\\b(observe|observ\\w*|walk|windshield)\\b', flags: 'i' },
            { name: 'Mentions existing data (County Health Rankings, PLACES, Census, data)', uses: '\\b(county health rankings|places|census|data|numbers)\\b', flags: 'i' },
            { name: 'Mentions asking a person (interview, key informant, ask)', uses: '\\b(interview|key informant|ask|talk with|talk to)\\b', flags: 'i' },
            { name: 'States a safety or ethics rule', uses: '\\b(daylight|permission|agree|consent|public|private|photograph|safe\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the place and the question: “I will study … in my ZIP code and ask what makes it hard for …”',
            'Name your three sources: a daytime walk, County Health Rankings and Census numbers, and an interview with one person who agrees.',
            'Finish with a rule: “I will walk in daylight and photograph no one.”',
          ],
          solution: 'I will study the 02139 ZIP code and ask what makes it hard for older adults to reach a clinic. I will walk the area in daylight and take notes, pull numbers from County Health Rankings, CDC PLACES and the Census, and interview one pharmacist who agrees to talk. I will keep to public places and public data, and I will photograph no one.',
          review: 'The professor looks for a place, a narrow question, three sources and one safety rule. A plan that is only a topic, with no way to find answers, falls short.',
          after: 'You now have a place, a question, a plan and a rule. That is most of what a real assessment starts with.',
        },
      },
      {
        explain: {
          ask: 'Why do you compare your neighborhood’s numbers with the county and the state, instead of reporting your own values alone?',
          look: ['compare', 'meaning', 'higher', 'lower', 'context'],
          model: 'A value alone has no meaning. Comparing with the county and state shows whether my place is higher, lower or the same, which tells me whether it is a real gap or just a typical number.',
        },
      },
      { say: 'Next lesson you do the gathering: the walk, the numbers and one conversation. Come with your plan table ready.' },
    ],
    recap: [
      'The project is a one-page neighborhood health brief: numbers, observation, one voice and one proposal.',
      'Choose a place you can walk and find data for, and a question that names a group and a need or barrier.',
      'Plan three sources, about six indicators and three places to compare. The table holds one number per indicator per place.',
      'Follow ground rules: daylight, public places, no photos of people, no private health questions and no nursing care.',
    ],
    words: [
      { term: 'project question', means: 'a narrow question about a group and a need or barrier that the project will answer' },
      { term: 'indicator', means: 'a measure of health or of a condition that affects health' },
      { term: 'key informant', means: 'a person who knows a community well and agrees to share what they know' },
      { term: 'comparison group', means: 'the county or state values you set your place beside to give its numbers meaning' },
    ],
    homework: {
      deed: 'Project step 1: choose your place and question and build the plan table',
      how: '1. Choose your community: a ZIP code, town, campus or neighborhood you can walk. 2. Write your project question in one sentence. 3. Open a spreadsheet and make columns: indicator, source, year, denominator, my place, county, state. 4. List six indicators and the source of each, using County Health Rankings, CDC PLACES or the Census. 5. Write your three ground rules at the top. Save the sheet.',
      link: 'https://www.cdc.gov/places',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'nurs311-14',
    title: 'Project: gather your numbers, your walk, one voice',
    minutes: 14,
    goals: [
      'Fill your plan table with numbers, sources, years and denominators',
      'Record what you see on a walk as observations, not judgments',
      'Run one short, respectful interview and record the answers',
    ],
    steps: [
      {
        say: 'Gathering day. You have a place, a question and a table. Today you fill it, and you do it with discipline, because sloppy data wrecks good plans.',
        board: {
          title: 'NURS 311 · Project: Gather',
          lines: [
            'Numbers: fill the table with source, year, denominator',
            'Walk: record what you see, in daylight',
            'Voice: one short interview with a key informant',
            'Do all three, and keep every note',
          ],
        },
      },
      { say: 'Start with the numbers: County Health Rankings, CDC PLACES, Census QuickFacts. For each, copy the value, the year and what it is a percent of.' },
      {
        say: 'Write down the year every time. A table that mixes 2019 and 2023 compares apples with oranges, and nobody can tell afterward which was which.',
        board: {
          title: 'Three habits for numbers',
          lines: [
            'Copy the exact value, never round in your head',
            'Write the year and the source beside every number',
            'Say “estimate” when the source gives one',
            'Keep the page address so you can find it again',
            'Read the label: QuickFacts counts under 65 uninsured',
          ],
        },
      },
      { say: 'Some tools report estimates, not counts. CDC PLACES gives model-based estimates for small areas, which is fine, but say “estimate” in your notes.' },
      {
        say: 'Here is a tidy row. Copy its habits: the indicator, the source, the year, a clear denominator, and the three values lined up.',
        board: {
          title: 'A tidy row',
          lines: [
            'Adults 18–64 without insurance',
            'Source: Census ACS, 5-year 2018–2022',
            'Denominator: adults 18–64',
            'My ZIP 6.5% · County 7.1% · State 8.0%',
          ],
        },
      },
      {
        solve: {
          title: 'Turn counts into a percent',
          prompt: 'Your ZIP code has 4,800 adults aged 18 to 64, and 312 of them have no health insurance. What percent are uninsured?',
          answer: 6.5,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Divide the uninsured by the adults aged 18 to 64.',
            '312 ÷ 4,800 = 0.065.',
            'That is 6.5 percent.',
          ],
          solution: '312 ÷ 4,800 = 0.065, which is 6.5 percent. The denominator is adults aged 18 to 64, not the whole population.',
          after: 'If you had divided by everyone in the ZIP code, you would have got a smaller number and a wrong one.',
        },
      },
      {
        solve: {
          title: 'Compare with the state',
          prompt: 'Your ZIP code’s uninsured rate is 6.5 percent and the state’s is 8.0 percent. What is the ratio of your ZIP code’s value to the state’s? Round to two decimals.',
          answer: 0.81,
          tolerance: 0.01,
          hints: [
            'A ratio means divide your value by the state’s value.',
            '6.5 ÷ 8.0 = 0.8125.',
            'Rounded to two decimals: 0.81.',
          ],
          solution: '6.5 ÷ 8.0 = 0.8125, or about 0.81. Your ZIP code’s uninsured rate is about four-fifths of the state’s, so a bit lower.',
          after: 'A ratio below 1 means lower than the comparison. Say it in words as well as a number.',
        },
      },
      {
        check: {
          ask: 'Your county table shows one measure from 2019 and another from 2023. What should you do?',
          replies: ['Compare them as they are', 'Write each year beside its number and note that the years differ', 'Delete the older one', 'Average the two years'],
          right: 1,
          why: 'Always record the year. If years differ, say so, and prefer matching years where you can. Averaging unlike years hides what really happened.',
        },
      },
      { say: 'Now the walk. Do it in daylight, in public places, on foot or by bus, and with a friend if you feel unsure. Bring a sheet and a pen, not a camera.' },
      {
        say: 'Look for what a health-minded visitor would look for. Write what you actually see. Leave out what you think it means until later.',
        board: {
          title: 'The walk sheet',
          lines: [
            'Housing, sidewalks, crossings, lighting',
            'Food: grocery, markets, fast food, corner stores',
            'Care: clinics, pharmacies, bus stops, signs in other languages',
            'Parks, places to be active, who is out',
            'Write what you see, with times and counts',
          ],
        },
      },
      {
        check: {
          ask: 'Which walk note is an observation, not a judgment?',
          replies: ['People here don’t care about their health', 'Two crossings of the main road have no signal; I counted 6 children cross at 3:30 PM', 'The east end is run-down', 'The park is dangerous'],
          right: 1,
          why: 'It says what was seen, where and when, with a count. Don’t-care, run-down and dangerous are conclusions that need evidence, and they may be unfair.',
        },
      },
      { say: 'Then one voice: a pharmacist, a librarian, a school secretary, a garden volunteer. Ask politely, say what it is for, and let them say no.' },
      { say: 'Prepare four questions about the place, not their health: What do people need? What makes care hard to reach? What works? What would you change?' },
      { say: 'Thank them at the end, and tell them what will happen to the notes. Then write your own notes within the hour, while you still remember the details.' },
      { say: 'Take notes in their words. Put quotation marks only around words they really said. If you want to record them, ask their permission first.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite your walk note as observations',
          kind: 'write',
          prompt: 'Rewrite this walk note so it holds only observations with places, times or counts: “The east end is run-down and dangerous. Nobody there cares about their kids’ safety.”',
          starter: 'The east end is run-down and dangerous. Nobody there cares about their kids’ safety.',
          tests: [
            { name: 'Between 25 and 75 words', words: [25, 75] },
            { name: 'Uses numbers (counts or times)', uses: '\\d', flags: 'i' },
            { name: 'Names a place or street feature (road, sidewalk, crossing, park, lighting)', uses: '\\b(road|street|sidewalk|crossing|park|light\\w*|stop|corner)\\b', flags: 'i' },
            { name: 'Drops the judgments', lacks: '\\b(run-?down|dangerous|nobody|don.?t care|bad|ugly|lazy)\\b', flags: 'i' },
            { name: 'Says what you saw (saw, observed, counted, noted)', uses: '\\b(saw|observed|counted|noted|noticed)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you saw, with a time: “At 3:30 PM on Tuesday I counted…”',
            'Name the feature: “… children crossing the main road where there is no sidewalk or signal.”',
            'Leave out words like dangerous or nobody. Let the facts speak.',
          ],
          solution: 'On Tuesday at 3:30 PM I counted 6 children walking on the shoulder of the main road, where there is no sidewalk. I noted two crossings with no signal and one streetlight out near the corner. I saw 2 boarded windows on one block.',
          review: 'The professor looks for what was seen, where and when, with numbers, and no judgment words such as dangerous, run-down or uncaring.',
          after: 'Now anyone can check your note. Observations can be tested, and judgments can only be argued.',
        },
      },
      {
        explain: {
          ask: 'Why is it better to ask a key informant about the place and its barriers than about a person’s own health?',
          look: ['private', 'place', 'comfortable', 'barriers', 'answer'],
          model: 'Questions about the place are comfortable, honest to answer and give me what I need. Questions about someone’s own health are private, can make them uneasy, and are not my business in a project like this.',
        },
      },
      { say: 'Next lesson you check your work, because the first draft of any data table has mistakes in it. Finding them is the skill.' },
    ],
    recap: [
      'For every number record the source, the year and the denominator. Say “estimate” when a source gives one.',
      'Turn counts into a percent with the right denominator, and compare with the county and state using a ratio.',
      'On a walk, write observations with places, times and counts, and keep judgments out of the notes.',
      'Interview one key informant who agrees, about the place and not their own health, and write down their own words.',
    ],
    words: [
      { term: 'observation', means: 'a plain note of what you saw, with a place, a time or a count' },
      { term: 'judgment', means: 'a conclusion about what something means, which needs evidence before you trust it' },
      { term: 'estimate', means: 'a value calculated from a model or sample rather than counted directly' },
      { term: 'secondary data', means: 'numbers someone else collected, such as census or health department tables' },
    ],
    homework: {
      deed: 'Project step 2: fill your table, take your walk and do one interview',
      how: '1. Fill your plan table with six indicators for your place, county and state, with the source and year of each. 2. Walk your area in daylight for 30 minutes and fill a notes sheet with observations only. 3. Ask one adult who knows the place if they will answer four short questions about the area. 4. Write down their answers in their own words. 5. Save the table, the notes and the interview together.',
      link: 'https://www.census.gov/quickfacts',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'nurs311-15',
    title: 'Project: check your work and find the story',
    minutes: 13,
    goals: [
      'Check your table for wrong denominators, mixed years and small numbers',
      'See whether your three sources agree and what that means',
      'Write a community diagnosis and rank two problems for your brief',
    ],
    steps: [
      {
        say: 'You have a table, a walk sheet and an interview. Now you test them. Every analyst, from school nurse to epidemiologist, checks before sharing.',
        board: {
          title: 'NURS 311 · Project: Check and Improve',
          lines: [
            'Check the table: years, denominators, units',
            'Check the story: do the three sources agree?',
            'Find a problem and write the diagnosis',
            'Get one real person to read it',
          ],
        },
      },
      { say: 'Start with a checklist, a short one you can run in five minutes. Most mistakes are boring ones, and boring ones are easy to catch.' },
      {
        say: 'Go down your table with a pencil and ask the same six questions of every row. Mark each row that fails one.',
        board: {
          title: 'The six-question check',
          lines: [
            '1. Is the source named, and the year written down?',
            '2. Is the denominator the right one?',
            '3. Are my place, county and state the same year?',
            '4. Is any number built on very few cases?',
            '5. Did I copy the digits correctly?',
          ],
        },
      },
      { say: 'The sixth question, which I could not fit on the board: does the number make sense? A rate of 95 percent uninsured should make you look again.' },
      { say: 'When a number looks odd, trace it back to the source and read the notes on the page. A footnote may explain it, or reveal your typo.' },
      {
        check: {
          ask: 'Your ZIP’s median age comes out at 3.4 years. What is the most likely explanation?',
          replies: ['Your area is full of toddlers', 'A typing or unit error; check the source', 'It is a correct and interesting result', 'The census made an error'],
          right: 1,
          why: 'A number that cannot be true is a flag to recheck. A decimal slip or a copied column is far more likely than a town of toddlers.',
        },
      },
      { say: 'Now the bigger check: do your three sources tell one story? The numbers, the walk and the interview should line up, or you have something to explain.' },
      {
        say: 'When they agree, you can speak with more confidence. When they disagree, that is not a failure. It is a question, and often the best part of a brief.',
        board: {
          title: 'Do the sources agree?',
          lines: [
            'Numbers show many older adults live alone',
            'Walk shows no bench or shade at the bus stops',
            'Interview: “Many skip appointments; the bus is far”',
            'Three sources, one story: reaching care is hard',
          ],
        },
      },
      {
        solve: {
          title: 'A ratio for your brief',
          prompt: 'Your county’s adult diabetes prevalence is 14 percent and the state’s is 11 percent. What is the ratio of the county’s value to the state’s? Round to two decimals.',
          answer: 1.27,
          tolerance: 0.01,
          hints: [
            'Divide the county value by the state value.',
            '14 ÷ 11 = 1.2727.',
            'Rounded to two decimals: 1.27.',
          ],
          solution: '14 ÷ 11 = 1.2727, or about 1.27. The county’s diabetes prevalence is about 27 percent higher than the state’s.',
          after: 'Say it in words in your brief: “27 percent higher than the state.” Numbers need plain sentences beside them.',
        },
      },
      { say: 'Also note what you could not find. A gap in the data, such as no tract-level number for your block, belongs in your limits line, not hidden.' },
      { say: 'Now pick your problem. You will probably find two or three. Rank them with the weighted score from lesson 11, and state your weights openly.' },
      {
        say: 'Then write the diagnosis, in the form you learned in unit one. It carries your brief, so make every part earn its place.',
        board: {
          title: 'Your community diagnosis',
          lines: [
            'Increased risk of [problem]',
            'in [group] of [your place]',
            'related to [an upstream cause you found]',
            'as evidenced by [numbers and what you saw or heard]',
          ],
        },
      },
      {
        check: {
          ask: 'Which “related to” clause points properly upstream?',
          replies: ['Related to people not trying', 'Related to the bus route ending 2 miles from the clinic', 'Related to the town being unlucky', 'Related to old age alone'],
          right: 1,
          why: 'It names a condition that can be changed, a bus route. The other clauses blame people or give a cause nobody can act on.',
        },
      },
      { pause: PAUSE },
      { say: 'Write your own now. If you do not have your final numbers, use the sample facts below. The shape is what you are practicing.' },
      {
        code: {
          title: 'Write your community diagnosis',
          kind: 'write',
          prompt: 'Write a community nursing diagnosis in the standard form. Sample facts if you need them: older adults in a ZIP code, the nearest clinic 2 miles from the last bus stop, 31 percent of older adults in a county survey report skipping appointments.',
          starter: 'Older adults miss appointments.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 22 and 60 words', words: [22, 60] },
            { name: 'Names a risk (“risk of” or “increased risk of”)', uses: '\\brisk\\s+(of|for)\\b', flags: 'i' },
            { name: 'Says “related to”', uses: '\\brelated to\\b', flags: 'i' },
            { name: 'Says “as evidenced by”', uses: '\\bas evidenced by\\b', flags: 'i' },
            { name: 'Cites a number', uses: '\\d', flags: 'i' },
          ],
          hints: [
            'Begin: “Increased risk of missed medical care among older adults in…”',
            'Add the cause: “related to” what about the bus and the clinic?',
            'End with evidence: “as evidenced by” the percent who skip, and what you saw.',
          ],
          solution: 'Increased risk of missed medical care among older adults in the ZIP code related to a bus route ending 2 miles from the nearest clinic, as evidenced by 31 percent of older adults in a county survey reporting skipped appointments and by bus stops with no seats or shade.',
          review: 'The professor wants the standard form: a risk, a named group, an upstream cause, and cited evidence with at least one number.',
          after: 'That one sentence is the spine of your brief. Everything else supports it.',
        },
      },
      {
        explain: {
          ask: 'Why do you ask someone else to read your draft before you finish, even if you have checked it yourself?',
          look: ['fresh', 'eyes', 'mistake', 'confusing', 'miss'],
          model: 'I have read my own draft so many times that I no longer see its mistakes or its confusing parts. A fresh reader catches them and shows whether the point is clear to someone who was not there.',
        },
      },
      { say: 'Next lesson you finish: the one-page brief, how to deliver it, and how to name it on a résumé or in an interview.' },
    ],
    recap: [
      'Run a short check on every row: source, year, denominator, matching years, small numbers and digits copied right.',
      'If a number cannot be true, trace it to its source before you trust it.',
      'Compare your three sources. Agreement builds confidence, and disagreement is a question worth putting in your brief.',
      'Write the community diagnosis in the standard form with an upstream cause and cited evidence, then ask a fresh reader to check it.',
    ],
    words: [
      { term: 'triangulation', means: 'using several different sources to check whether they tell the same story' },
      { term: 'upstream cause', means: 'a condition behind a health problem that could be changed, such as a bus route' },
      { term: 'prioritize', means: 'to rank problems so effort goes first to the most important and workable' },
      { term: 'sanity check', means: 'a quick look to see whether a result is even possible' },
    ],
    homework: {
      deed: 'Project step 3: check your table, write your diagnosis and get feedback',
      how: '1. Go down your table with the six-question check and fix every error you find. 2. Write one sentence on whether your three sources agree. 3. Rank two problems with a weighted score and state your weights. 4. Write your community nursing diagnosis in the standard form. 5. Ask one friend or family member to read it, and write down what confused them. Save the table, the ranking and the diagnosis.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'nurs311-16',
    title: 'Project: finish, show it and what comes next',
    minutes: 14,
    goals: [
      'Build a one-page brief with findings, a diagnosis and a measurable proposal',
      'Send it to a real reader with a short cover note',
      'Describe the project on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the project. Today you turn your table, notes and diagnosis into one page that someone else can read in two minutes.',
        board: {
          title: 'NURS 311 · Project: Finish and Show',
          lines: [
            'Build the one-page brief',
            'Send it to a real person',
            'Put it on a résumé and tell it in an interview',
            'Choose what to learn next',
          ],
        },
      },
      { say: 'One page is the rule. A reader with ten other messages will read one page. Long reports are often the reports that nobody reads.' },
      {
        say: 'Here is the layout. Lead with the point, back it up with three findings, give the diagnosis, then make one proposal that can be measured.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Title and place: who and where this is about',
            'Three findings, each with a number, year and source',
            'What I saw and heard: one line each',
            'Diagnosis, then one proposal with a baseline and date',
            'Limits: what this does not show',
          ],
        },
      },
      { say: 'The proposal is a single SMART objective from unit two: a group, a baseline, a target, a date and a measure. One, not a list of ten wishes.' },
      { say: 'Add a small logic model under it, four boxes in a row: inputs, activities, outputs, outcomes. It shows the reader the path from your idea to a change.' },
      {
        check: {
          ask: 'Which belongs in the “limits” line of your brief?',
          replies: ['Nothing; limits make it look weak', 'This used public data and one interview, so it shows a picture, not proof', 'An apology for taking their time', 'A list of everyone who disagreed with you'],
          right: 1,
          why: 'Honest limits build trust. Saying what the data cannot show tells the reader how far to lean on it, and that is a strength.',
        },
      },
      { say: 'Next, deliver it. A brief in a drawer helps nobody. Pick a real reader: a campus health center, a neighborhood association or a teacher.' },
      { say: 'You can also use the county health department’s public contact page. Send a short, polite note, and expect that a busy person may not reply.' },
      {
        say: 'Your cover note is short: who you are, what is attached, what you hope they will do with it, and thanks. Three or four sentences.',
        board: {
          title: 'The cover note',
          lines: [
            'Who you are and why you wrote it',
            'What is attached, in one line',
            'One small ask: read it, or tell me what is missing',
            'Thanks, and your contact',
          ],
        },
      },
      {
        check: {
          ask: 'What is the best small ask for a stranger in a cover note?',
          replies: ['Please fund my project', 'Would you tell me whether anything here looks wrong or missing?', 'Please hire me', 'Please share this with everyone you know'],
          right: 1,
          why: 'It is easy to say yes to and invites help. Big asks from a stranger are usually declined, and a small one often starts a useful conversation.',
        },
      },
      {
        say: 'Now name it. On a résumé a bullet works best with a verb, what you did, how, and a number. Compare a weak line with a strong one.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: Responsible for a community health project',
            'Strong: Assessed older adults’ access to care in one ZIP',
            'code using 6 public indicators, a walk and an interview;',
            'proposed a measurable program to raise screening 10 points',
          ],
        },
      },
      { say: 'Only claim what you did. If you did the project as a student, say so honestly, and say it was your own. Honest lines stand up to a follow-up question.' },
      { say: 'In an interview, tell it in four beats: the situation, what you did, what you found, and what you would do next. Keep it under a minute.' },
      { say: 'What next? An RN-to-BSN builds this skill, and a Master of Public Health goes further. Some public health workers also sit the CPH exam.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project. Sample facts if you need them: assessed access to care for older adults in one ZIP code, six public indicators, a walk and one interview, proposed a program with a measurable target.',
          starter: 'Responsible for a community health project.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'Starts with a past-tense action verb', uses: '^\\s*(assessed|analyzed|analysed|surveyed|investigated|compiled|designed|developed|evaluated|researched|mapped|prepared|conducted|created|led|wrote|produced|identified|measured|planned|built|presented|proposed|drafted|reviewed|examined|studied|collected)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten)\\b', flags: 'i' },
            { name: 'Names the method (data, indicators, interview, walk)', uses: '\\b(data|indicator\\w*|interview\\w*|survey\\w*|walk|observ\\w*)\\b', flags: 'i' },
            { name: 'Drops vague phrases', lacks: '\\b(responsible for|helped with|various|worked on|assisted)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a verb: “Assessed access to care for older adults in…”',
            'Add how, with a number: “… using six public health indicators, a neighborhood walk and an interview…”',
            'Close with the result: “… and proposed a program with a measurable target.”',
          ],
          solution: 'Assessed access to care for older adults in one ZIP code using six public health indicators, a neighborhood walk and an interview, and proposed a program with a measurable screening target.',
          review: 'The professor looks for a strong past-tense verb, the method, a number and an honest, specific claim. Responsible for or helped with are too vague, and any claim must be true.',
          after: 'Every part of that line is something you did. That is what makes it solid in an interview.',
        },
      },
      {
        note: {
          prompt: 'Tell the project in four short beats for an interview: the situation, what you did, what you found, what you would do next.',
          example: 'I wanted to know why older adults here skip care. I used public data, a walk and an interview. Distance was the barrier. Next I would pilot a ride program.',
        },
      },
      { say: 'You began this class counting a town. Now you can size a problem, check it, plan against it and tell someone. That is real public health work.' },
    ],
    recap: [
      'A one-page brief leads with the point: three findings with numbers, a diagnosis, one measurable proposal and honest limits.',
      'Send it to a real reader with a short cover note and one small ask. A brief in a drawer helps no one.',
      'A résumé bullet uses a verb, a method, a number and an honest result. Claim only what you did.',
      'Next steps include RN-to-BSN study, an MPH and the CPH credential, plus more projects of your own.',
    ],
    words: [
      { term: 'brief', means: 'a short document that gives a reader what they need to know and decide' },
      { term: 'cover note', means: 'a short message sent with a document saying who you are, what is attached and what you ask' },
      { term: 'MPH', means: 'Master of Public Health, a graduate degree in the field' },
      { term: 'CPH', means: 'Certified in Public Health, a credential from the National Board of Public Health Examiners' },
    ],
    homework: {
      deed: 'Project step 4: finish the one-page brief and send it to a real person',
      how: '1. Put your three findings, what you saw and heard, your diagnosis, one SMART objective and a limits line on one page. 2. Add a four-box logic model under the objective. 3. Ask one person to read it for mistakes and fix what they find. 4. Write a four-sentence cover note and send the page to a real reader, such as a campus health center or a neighborhood group. 5. Write your résumé bullet and keep the page in a folder.',
      link: 'https://www.countyhealthrankings.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A neighborhood has few grocery stores, no bus line to one, and high rates of diabetes. Which idea best describes the cause?',
    replies: ['Individual choice alone', 'Social determinants of health, such as neighborhood and economic factors', 'Bad luck', 'Lack of medical technology'],
    right: 1,
    why: 'Where people live shapes what they can buy and reach. Food access and transport belong to the determinants, which public health works upstream to change.',
  },
  {
    ask: 'A town of 5,000 has 250 people with asthma on January 1. During the year, 95 more are diagnosed. What is the year’s incidence among those who could get it?',
    replies: ['1.9%', '5.0%', '2.0%', '7.0%'],
    right: 2,
    why: 'People who already have asthma cannot become new cases, so 5,000 − 250 = 4,750 were at risk. 95 ÷ 4,750 = 0.02, which is 2.0 percent.',
  },
  {
    ask: 'A nurse wants to know why parents skip a school’s vision screening. Which data source is the best fit?',
    replies: ['Talking with parents and the school nurse', 'The census population table', 'A map of the county', 'The hospital’s bed count'],
    right: 0,
    why: 'Reasons are found by asking people. Existing tables count what happened, but only residents can say that the cause is a work shift or a language barrier.',
  },
  {
    ask: 'City X had 60 teen injuries among 20,000 teens. City Y had 45 among 10,000. Which city has the higher rate per 10,000 teens?',
    replies: ['City X, at 30', 'City X, because it has more injuries', 'They are equal', 'City Y, at 45'],
    right: 3,
    why: 'City X: 60 ÷ 20,000 × 10,000 = 30. City Y: 45 ÷ 10,000 × 10,000 = 45. Raw counts mislead when the towns differ in size.',
  },
  {
    ask: 'Which is a properly built community nursing diagnosis?',
    replies: [
      'Risk of falls in older adults related to icy walks, as evidenced by 14 falls reported in January',
      'The senior center should hold a fall class',
      'Older adults are careless on ice',
      'Falls are a problem in the community',
    ],
    right: 0,
    why: 'It names a risk, a group, an upstream cause and the data. The others are a plan, a judgment, or a topic with no cause or evidence.',
  },
  {
    ask: 'A school nurse checks the vision of every kindergartner before anyone has complained of a problem. What level of prevention is that?',
    replies: ['Primary', 'Tertiary', 'Secondary', 'None; screening is not prevention'],
    right: 2,
    why: 'Screening finds disease early in people with no symptoms. That is secondary prevention. A positive screen would then need a diagnostic test.',
  },
  {
    ask: 'At a picnic, 50 people ate the coleslaw and 30 became ill. Of the 40 who did not, 2 became ill. What is the attack rate among those who ate the coleslaw?',
    replies: ['5%', '33%', '75%', '60%'],
    right: 3,
    why: 'Attack rate = ill ÷ exposed × 100 = 30 ÷ 50 × 100 = 60 percent. The 5 percent is the rate among those who did not eat it, and the gap points to the coleslaw.',
  },
  {
    ask: 'In an outbreak, cases climb sharply within a few hours of one shared meal and then fall. What does that shape suggest?',
    replies: ['A common single source', 'Person-to-person spread over weeks', 'A usual yearly level of disease', 'No real outbreak'],
    right: 0,
    why: 'A sharp peak after one shared exposure is typical of a point source, such as a contaminated food. Person-to-person spread builds over a longer time.',
  },
  {
    ask: 'A disease has an R0 of 4. About what share of a population must be immune to stop it spreading?',
    replies: ['25%', '75%', '50%', '100%'],
    right: 1,
    why: 'Threshold = 1 − (1 ÷ R0) = 1 − 0.25 = 0.75, so about 75 percent. More contagious diseases need a higher share.',
  },
  {
    ask: 'A program gave 300 bike helmets and ran four classes. Which of these is an outcome rather than an output?',
    replies: ['Four classes held', '300 helmets handed out', 'Fifty families attended', 'A drop in bike-related head injuries among children'],
    right: 3,
    why: 'Outputs count work done: classes, helmets, attendance. An outcome is a change in health, such as fewer head injuries.',
  },
  {
    ask: 'Zone A had 24 cases per 1,000 people and Zone B had 8 per 1,000. What is the rate ratio of A to B?',
    replies: ['16', '0.33', '3.0', '32'],
    right: 2,
    why: 'A ratio is a division: 24 ÷ 8 = 3.0, so Zone A is three times as high. The 16 is the rate difference, and 0.33 compares B to A.',
  },
  {
    ask: 'A village reports 2 cases last year and 3 this year, and a headline says cases rose 50 percent. What is the best reading?',
    replies: ['The counts are too small to call a trend, so look at several years', 'A 50 percent rise is certain proof of an outbreak', 'The village should close its school', 'Rates cannot be used for villages'],
    right: 0,
    why: 'One extra case on a tiny base makes a big percent. Pool several years, or report the count with its caution, before calling it a trend.',
  },
  {
    ask: 'A good screening test is used for a rare disease. What is likely true of the people who test positive?',
    replies: ['Almost all truly have the disease', 'None have the disease', 'All need no further testing', 'Many are false positives, so a diagnostic test must follow'],
    right: 3,
    why: 'When a disease is rare, false alarms can outnumber true cases even for a good test. The positive predictive value falls, so a follow-up test confirms.',
  },
  {
    ask: 'For your neighborhood health brief, which interview question is appropriate for a key informant?',
    replies: ['What illnesses do you have?', 'What makes it hard for people around here to reach care?', 'What are your neighbors’ diagnoses?', 'How much do you earn?'],
    right: 1,
    why: 'Ask about the place and its barriers, not about private health or income. It is comfortable to answer, respectful, and gives you what the project needs.',
  },
  {
    ask: 'At a banquet, 30 of 40 who ate the fish became ill, and 4 of 40 who did not eat it became ill. What is the best conclusion?',
    replies: ['The fish is an unlikely cause', 'Attack rates are not useful here', 'The fish was fine but the guests were not', 'The fish is a likely source: 75% against 10% attack rates'],
    right: 3,
    why: 'Attack rate in eaters is 30 ÷ 40 = 75 percent, and in non-eaters 4 ÷ 40 = 10 percent. A big gap points to the fish as the likely vehicle.',
  },
  {
    ask: 'Which is the strongest program objective?',
    replies: [
      'By May 31, raise asthma action plans on file from 35% to 60% of students with asthma, per the nurse’s log',
      'Improve asthma care at school',
      'Hold several asthma classes',
      'Make children healthier',
    ],
    right: 0,
    why: 'It names who, a baseline, a target, a date and a source of measurement. The others name only a wish or an activity, so success could never be judged.',
  },
  {
    ask: 'A school has 180 kindergartners and 171 are up to date on MMR. What is its coverage, and how does it compare with the 95 percent target?',
    replies: ['85%, below target', '90%, below target', '95%, exactly at the target', '105%, above target'],
    right: 2,
    why: 'Coverage is 171 ÷ 180 = 0.95, or 95 percent. The target of 95 percent is 0.95 × 180 = 171 children, so it is met exactly.',
  },
  {
    ask: 'A child’s measles rash began on June 10. The infectious period starts 4 days before the rash. On what date does it start?',
    replies: ['June 4', 'June 6', 'June 14', 'June 9'],
    right: 1,
    why: 'Four days before June 10 is June 6, and anyone near the child from then on may be a contact. June 14 is the end of the period, 4 days after the rash.',
  },
  {
    ask: 'A hospital team scores problem X (Size 5, Seriousness 4, Changeability 2, Concern 3) with weights 0.3, 0.3, 0.2, 0.2. What is its weighted score?',
    replies: ['3.7', '3.5', '4.0', '3.0'],
    right: 0,
    why: 'Multiply each rating by its weight: 1.5 + 1.2 + 0.4 + 0.6 = 3.7. The weights must be stated openly so the ranking can be questioned.',
  },
  {
    ask: 'After you explain a care plan, a patient says “Yes, I understand.” What is the best plain-language check?',
    replies: ['Move on to the next patient', 'Hand over a longer pamphlet', 'Speak more loudly and slowly', 'Ask her to tell you in her own words what she will do'],
    right: 3,
    why: 'Teach-back shows whether your explaining worked. “I understand” can be politeness, but a patient who can say it back usually can do it.',
  },
];
