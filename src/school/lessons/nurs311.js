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
];
