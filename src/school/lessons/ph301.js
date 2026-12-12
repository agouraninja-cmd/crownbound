// PH 301 — Epidemiology. Professor Ingrid Halvorsrud, the Outbreak Room
// (the Commonweal Hall, Heartsease). Counting disease, the three classic study
// designs, the steps of an outbreak investigation, and bias, confounding and
// cause. Its stations: 0 the demonstration table (the bathtub of prevalence,
// the stratified table), 1 the outbreak map (Lupe: the church supper), 2 the
// survey desk (Amir: choosing controls). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ph301-1',
    title: 'Counting disease: rates, incidence, prevalence',
    minutes: 12,
    goals: [
      'Say why a count of cases is not enough without a denominator',
      'Calculate incidence and prevalence and tell them apart',
      'Explain how incidence, duration and prevalence are linked',
    ],
    steps: [
      {
        say: "Welcome to the Outbreak Room. I'm Professor Halvorsrud. Epidemiology starts with one humble skill: counting properly.",
        board: {
          title: 'PH 301 · Lesson 1: Counting disease',
          lines: [
            'A count of cases is not a rate',
            'Incidence: how many NEW cases',
            'Prevalence: how many cases EXIST right now',
            'Every rate needs a denominator',
          ],
        },
      },
      { say: 'I once got a call: "Forty cases of a stomach bug in our county!" Is that a lot? I could not say, and neither could you. Not yet.' },
      { say: 'Forty cases in a town of four hundred is a crisis. Forty in a county of four hundred thousand is a quiet week. The denominator decides.' },
      {
        say: 'The first measure is incidence: how often NEW disease appears in people who could get it. The simplest form is a proportion.',
        board: {
          title: 'Incidence proportion (risk)',
          lines: [
            'new cases in a period ÷ people at risk at the start',
            '"At risk" means not already sick, and able to get it',
            'State the period: "per year", "over 5 years"',
            'Usually shown per 1,000 or per 100,000 people',
          ],
        },
      },
      { say: 'Notice who is NOT in the denominator: people who already have the disease. They cannot become a new case, so they are not at risk.' },
      {
        say: 'Sometimes people are watched for different lengths of time. Then we divide by person-time, the total time each person was at risk.',
        board: {
          title: 'Incidence rate (person-time)',
          lines: [
            'new cases ÷ total person-years at risk',
            'A: 3 yrs, well · B: 2 yrs, then ill · stops counting',
            'C: 1 yr, then moved away · D: 4 yrs, well',
            'Person-years = 3+2+1+4 = 10; 1 case → 0.1 per person-year',
          ],
        },
      },
      { say: 'A person stops adding time when they get the disease, leave the study or the study ends. That is fair to everyone, however long they stayed.' },
      {
        check: {
          ask: 'Town A has 1,000 people and 30 new Lyme disease cases this year. Town B has 100,000 people and 300 new cases. What can you say?',
          replies: [
            'Town B has the bigger problem, since it has more cases',
            'Town A has the higher rate: 30 per 1,000 against 3 per 1,000',
            'The towns cannot be compared at all',
          ],
          right: 1,
          why: 'Rates make towns comparable. A: 30 ÷ 1,000 = 30 per 1,000. B: 300 ÷ 100,000 = 3 per 1,000. Town B has more cases but a much lower rate.',
        },
      },
      {
        say: 'Prevalence asks a different question: of everyone in the population right now, how many HAVE the disease? It is a snapshot.',
        board: {
          title: 'Prevalence',
          lines: [
            'everyone with the disease at one time ÷ whole population',
            'Counts new AND old cases, both together',
            '"On March 1, 4% of adults had asthma"',
            'Incidence is a movie; prevalence is a photograph',
          ],
        },
      },
      {
        say: 'Here is a worked case. A town of 10,000 people. On January 1, 400 have asthma. Over the year, 96 more people develop it.',
        board: {
          title: 'Worked example: asthma in one town',
          lines: [
            'Prevalence, Jan 1: 400 ÷ 10,000 = 4%',
            'At risk: 10,000 − 400 = 9,600 people',
            'Incidence: 96 ÷ 9,600 = 1%, or 10 per 1,000 per year',
            'End of year, if no one dies or recovers: 496 ÷ 10,000 = 4.96%',
          ],
        },
      },
      { say: 'See what happened? Incidence was 1%, but prevalence is 4%. They answer different questions, and they are not the same number.' },
      {
        check: {
          ask: 'A survey on one day finds that 80 of 2,000 college students have an anxiety diagnosis. What did it measure?',
          replies: [
            'Incidence, 4% a year',
            'Prevalence, 4% on that day',
            'Prevalence, 80%',
          ],
          right: 1,
          why: 'One day, everyone counted, new and old cases together: that is prevalence. 80 ÷ 2,000 = 4%. Incidence would need new cases over a period.',
        },
      },
      {
        lab: {
          title: 'The bathtub of prevalence',
          at: 0,
          intro: 'Come to the demonstration table. I have a bathtub with a tap and a drain. The water level is the prevalence. Watch what moves it.',
          steps: [
            {
              do: 'Open the tap a little',
              see: 'Water drips in and the level creeps up. The tap is incidence: new cases arriving. More flow in means a higher level.',
            },
            {
              do: 'Open the drain a little',
              see: 'The level stops rising and settles where inflow equals outflow. The drain is people leaving the pool: cured, or dead.',
            },
            {
              do: 'Narrow the drain, leave the tap alone',
              ask: 'A new drug keeps patients alive longer but does not cure them. New cases are unchanged. What happens to prevalence?',
              replies: ['It rises', 'It stays the same', 'It falls'],
              right: 0,
              why: 'Longer disease means the drain is slower. With the same inflow, the water level rises. Prevalence goes up even though no one is getting sick faster.',
            },
            {
              do: 'Open the tap wide and the drain wide',
              see: 'The water pours in and runs straight out. The level stays low even though plenty of water passes through. That is flu: lots of new cases, each over in a week.',
            },
            {
              do: 'Read the rule off the side of the tub',
              ask: 'A disease has high incidence but a very short duration. What do you expect of its prevalence?',
              replies: ['Low', 'High', 'Equal to incidence'],
              right: 0,
              why: 'Prevalence is roughly incidence times average duration. A short illness keeps the tub low however fast it fills.',
            },
          ],
          record: 'In your own words: why can a disease have a high prevalence but a low incidence?',
          after: 'Remember the tub. It explains why chronic diseases fill the clinics and sudden ones fill the news.',
        },
      },
      {
        say: 'In the tub, the relation is neat. When things are steady and the disease is not too common: prevalence ≈ incidence × average duration.',
        board: {
          title: 'The tub in a formula',
          lines: [
            'prevalence ≈ incidence × average duration',
            'Steady state, and the disease is fairly rare',
            'Case fatality = deaths ÷ people with the disease',
            'Mortality rate = deaths ÷ whole population',
          ],
        },
      },
      {
        solve: {
          title: 'Incidence in one town',
          prompt: 'A town has 5,000 people. On January 1, 200 of them already have a disease. During the year, 120 more develop it. What is the incidence proportion, in new cases per 1,000 people at risk?',
          answer: 25,
          tolerance: 0.5,
          unit: 'per 1,000',
          hints: [
            'Who is at risk at the start? Take away the 200 who already have it.',
            '5,000 − 200 = 4,800 people at risk. Now divide the 120 new cases by 4,800 and multiply by 1,000.',
          ],
          solution: 'At risk: 5,000 − 200 = 4,800. Incidence proportion = 120 ÷ 4,800 = 0.025, which is 25 per 1,000 people at risk per year.',
          after: 'Careful with that denominator. Dividing by 5,000 gives 24 per 1,000. Close, but the wrong question.',
        },
      },
      {
        solve: {
          title: 'Prevalence at year end',
          prompt: 'Same town, 5,000 people: 200 had the disease on January 1 and 120 more developed it. Nobody recovered, died or moved. What percent of the town has it on December 31?',
          answer: 6.4,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Prevalence counts everyone who has it, old cases and new together.',
            '200 + 120 = 320 people with it. Divide by the whole town, 5,000.',
          ],
          solution: '200 existing + 120 new = 320 people with the disease. 320 ÷ 5,000 = 0.064, which is 6.4%.',
        },
      },
      {
        check: {
          ask: 'A town has 50 cases of a disease and 5 of them die. The town has 10,000 people. Which number is 10%?',
          replies: [
            'The mortality rate',
            'The case fatality: 5 deaths among 50 cases',
            'The prevalence',
          ],
          right: 1,
          why: 'Case fatality is deaths among people who HAVE the disease: 5 ÷ 50 = 10%. The mortality rate divides by everyone: 5 ÷ 10,000.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between incidence and prevalence, and why does a rate need a denominator?',
          look: ['new', 'existing', 'denominator', 'population', 'at risk'],
          model: 'Incidence counts new cases over a period among people at risk. Prevalence counts everyone who has the disease at one time. A rate needs a denominator, or you cannot compare places of different sizes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, we ask how to find out what CAUSES a disease. First, always ask: how many, out of how many, over what time?' },
    ],
    recap: [
      'A count is not a rate: divide by the people at risk, over a stated period, to compare places.',
      'Incidence counts new cases among people at risk. Prevalence counts all existing cases at one moment.',
      'Prevalence rises with incidence and with how long the disease lasts: prevalence ≈ incidence × duration.',
      'Case fatality divides deaths by people with the disease. Mortality divides deaths by everyone.',
    ],
    words: [
      { term: 'incidence', means: 'how many new cases of a disease appear in a period among people at risk' },
      { term: 'prevalence', means: 'the share of a population that has a disease at one point in time' },
      { term: 'denominator', means: 'the bottom of a fraction; here, the population that the cases come from' },
      { term: 'person-time', means: 'the total time each person was followed and at risk, such as person-years' },
      { term: 'at risk', means: 'able to develop the disease and not already sick with it' },
      { term: 'case fatality', means: 'the share of people with a disease who die of it' },
    ],
    homework: {
      deed: 'Find one rate for your county and name its denominator',
      how: 'Open County Health Rankings in a browser and look up your county. Pick one health measure, such as adult smoking or premature death. Write down the number, say whether it is incidence, prevalence or another rate, and say what the denominator is. Compare with your state.',
      link: 'https://www.countyhealthrankings.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ph301-2',
    title: 'Study designs: cohort, case-control, trial',
    minutes: 13,
    goals: [
      'Describe how a cohort study, a case-control study and a trial each work',
      'Calculate a relative risk and an odds ratio from a two-by-two table',
      'Choose a design that fits a question',
    ],
    steps: [
      {
        say: 'Last time we counted disease. Now the big question: what causes it? You cannot just look. You have to design a study.',
        board: {
          title: 'PH 301 · Lesson 2: Study designs',
          lines: [
            'Exposure: something people may meet (smoking, a food)',
            'Outcome: the disease or event we care about',
            'Cohort: start from the exposure',
            'Case-control: start from the outcome',
            'Trial: we assign the exposure',
          ],
        },
      },
      { say: 'The Framingham Heart Study began in 1948 in Framingham, Massachusetts. It followed thousands of residents for decades. That is a cohort study.' },
      {
        say: 'In a cohort, you pick people free of the disease, record who is exposed, then follow them forward and count who gets sick.',
        board: {
          title: 'Cohort study',
          lines: [
            'Start: healthy people, sorted by exposure',
            'Follow forward in time',
            'Compare the risk in exposed and unexposed',
            'Relative risk (RR) = risk exposed ÷ risk unexposed',
          ],
        },
      },
      {
        say: 'Worked example. 1,000 smokers and 1,000 non-smokers, followed for ten years. Smokers: 100 get lung disease. Non-smokers: 20.',
        board: {
          title: 'Worked cohort example',
          lines: [
            'Risk in smokers: 100 ÷ 1,000 = 0.10',
            'Risk in non-smokers: 20 ÷ 1,000 = 0.02',
            'RR = 0.10 ÷ 0.02 = 5',
            'Risk difference = 0.10 − 0.02 = 8 more per 100',
          ],
        },
      },
      { say: 'A relative risk of 5 says the exposed group had five times the risk. A relative risk of 1 means no difference. Below 1 means protective.' },
      {
        check: {
          ask: '500 people took a new supplement and 50 caught a cold. 500 did not, and 25 caught a cold. What is the relative risk?',
          replies: ['0.5', '2', '25', '1.1'],
          right: 1,
          why: 'Risk with the supplement: 50 ÷ 500 = 0.10. Without: 25 ÷ 500 = 0.05. RR = 0.10 ÷ 0.05 = 2. The takers caught colds twice as often, which is hardly a benefit.',
        },
      },
      {
        say: 'Now suppose the disease is rare. A cohort would need a million people. So flip it: start with people who ALREADY have it.',
        board: {
          title: 'Case-control study',
          lines: [
            'Start: cases (have the disease) and controls (do not)',
            'Look BACK: how many in each group were exposed?',
            'Compare the odds of exposure',
            'Odds ratio (OR) = (a × d) ÷ (b × c)',
          ],
        },
      },
      {
        say: 'Here is the table. 100 cases and 100 controls. Of the cases, 60 had the exposure. Of the controls, 30 did.',
        board: {
          title: 'Worked case-control example',
          lines: [
            'a = exposed cases 60 · c = unexposed cases 40',
            'b = exposed controls 30 · d = unexposed controls 70',
            'OR = (60 × 70) ÷ (30 × 40) = 4,200 ÷ 1,200 = 3.5',
            'Cases had 3.5 times the odds of exposure',
          ],
        },
      },
      { say: 'Why not a risk? Because YOU chose how many cases and controls to enroll. Those numbers say nothing about how common the disease is.' },
      { say: 'Strengths: fast, cheap, good for rare diseases and many exposures at once. Weaknesses: memory errors, and choosing controls well.' },
      {
        lab: {
          title: 'Choosing controls at the survey desk',
          at: 2,
          intro: 'Come over to the survey desk. Amir has the files for a rare liver illness. We are going to build a case-control study from them.',
          steps: [
            {
              do: 'Read the case files',
              see: 'Forty patients, all with the same rare liver illness. Each file lists medicines, supplements, foods and jobs over the past year.',
            },
            {
              do: 'Decide who the controls should be',
              ask: 'Which group makes the best controls?',
              replies: [
                'Healthy volunteers from a gym',
                'People from the same community who do not have the illness',
                'The patients’ own doctors',
              ],
              right: 1,
              why: 'Controls should come from the same population that the cases came from, and could have become cases. Gym volunteers are a different, healthier group.',
            },
            {
              do: 'Tally the exposure to a herbal supplement',
              see: 'Of the 40 cases, 28 took the supplement and 12 did not. Of the 40 controls, 10 took it and 30 did not.',
            },
            {
              do: 'Work out the odds ratio',
              ask: 'Using (a × d) ÷ (b × c), what is the odds ratio?',
              replies: ['7', '2.8', '1.4'],
              right: 0,
              why: 'a = 28, b = 10, c = 12, d = 30. (28 × 30) ÷ (10 × 12) = 840 ÷ 120 = 7. The cases had seven times the odds of using the supplement.',
            },
            {
              do: 'Ask Amir what could go wrong',
              see: 'Amir taps the clipboard. "Sick people search their memories for a reason. Healthy ones do not. People with the illness may remember the supplement better."',
            },
          ],
          record: 'In your own words: what is recall bias, and why does it hit case-control studies hardest?',
          after: 'An odds ratio of 7 is a strong lead, not proof. It is where a good investigator starts to dig.',
        },
      },
      {
        say: 'The third design is the trial. Here the investigators assign the exposure, and they do it by chance. That is randomization.',
        board: {
          title: 'Randomized controlled trial',
          lines: [
            'Volunteers are randomly put in treatment or control',
            'Control gets a placebo or the usual care',
            'Blinding: people (and often doctors) do not know who got what',
            'Compare outcomes between groups',
          ],
        },
      },
      { say: 'Chance does something clever: it tends to balance the groups, even on things you never measured. That is why a trial is the strongest design.' },
      { say: 'But you cannot randomize people to smoke or to live near a toxic site. When an exposure is harmful, you need cohort and case-control studies.' },
      {
        check: {
          ask: 'You want to know whether any of twelve different jobs is linked to a rare cancer. Which design is the best fit?',
          replies: [
            'A trial that assigns people to jobs',
            'A cohort of a million workers',
            'A case-control study of people with the cancer and matched controls',
          ],
          right: 2,
          why: 'A rare outcome with many possible exposures is what case-control studies are for. You cannot assign jobs, and a cohort would need an enormous group.',
        },
      },
      {
        solve: {
          title: 'Relative risk in a cohort',
          prompt: 'A cohort follows 200 workers exposed to a solvent and 250 unexposed workers for five years. In the exposed, 30 develop a skin condition. In the unexposed, 10 do. What is the relative risk?',
          answer: 3.75,
          tolerance: 0.02,
          hints: [
            'Work out the risk in each group first: cases divided by the group size.',
            'Exposed risk: 30 ÷ 200 = 0.15. Unexposed risk: 10 ÷ 250 = 0.04. Divide exposed by unexposed.',
          ],
          solution: 'Exposed: 30 ÷ 200 = 0.15. Unexposed: 10 ÷ 250 = 0.04. RR = 0.15 ÷ 0.04 = 3.75. The exposed had nearly four times the risk.',
          after: 'The group sizes differ, so always turn counts into risks before dividing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does randomizing people to a treatment make a trial more trustworthy than a cohort study?',
          look: ['random', 'chance', 'balance', 'groups', 'confound'],
          model: 'Random assignment tends to balance the two groups on everything, including things nobody measured, so a difference in outcome is likely due to the treatment. In a cohort, exposed and unexposed people may differ in other ways.',
        },
      },
      { pause: PAUSE },
      { say: 'One more design to know: a cross-sectional survey, a snapshot of exposure and disease at one time. It gives prevalence, not cause.' },
    ],
    recap: [
      'A cohort study starts with the exposure and follows people forward. It gives risks and a relative risk.',
      'A case-control study starts with cases and controls and looks back. It gives an odds ratio, never a risk.',
      'Controls must come from the same population the cases came from.',
      'A randomized trial assigns the exposure by chance, which tends to balance the groups. It is the strongest design for treatments.',
    ],
    words: [
      { term: 'cohort', means: 'a group of people followed forward in time' },
      { term: 'case-control study', means: 'a study that compares past exposures in people with a disease and people without it' },
      { term: 'relative risk', means: 'the risk in the exposed group divided by the risk in the unexposed group' },
      { term: 'odds ratio', means: 'the odds of exposure in cases divided by the odds of exposure in controls' },
      { term: 'randomization', means: 'assigning people to groups by chance' },
      { term: 'placebo', means: 'a look-alike treatment with no active ingredient' },
    ],
    homework: {
      deed: 'Name the study design in a health news story',
      how: 'Find a news story about a new health study. Open the study or its press release and find its design: cohort, case-control, trial or survey. Write down the exposure, the outcome and one reason the design could be misleading. Say whether it can show cause.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ph301-3',
    title: 'Outbreak investigation, step by step',
    minutes: 13,
    goals: [
      'List the main steps of an outbreak investigation in order',
      'Write a working case definition using person, place, time and symptoms',
      'Use an epidemic curve and attack rates to point at a likely source',
    ],
    steps: [
      {
        say: 'This is the part of my job I love. An outbreak is more cases than we expect in a place and time. How do we find the cause fast?',
        board: {
          title: 'PH 301 · Lesson 3: Outbreak investigation',
          lines: [
            '1. Is it real? Verify the diagnosis',
            '2. Define a case, then find cases',
            '3. Describe: time, place, person',
            '4. Make a hypothesis, test it',
            '5. Control it, then tell people',
          ],
        },
      },
      { say: 'In 1854, cholera hit Soho in London. Dr. John Snow mapped the deaths and saw them cluster around one water pump on Broad Street.' },
      { say: 'He asked the authorities to take the pump handle off. The germ was not yet known. A map and a question were enough to act on.' },
      {
        say: 'The usual list runs about ten steps. Before the first call you prepare. Then you ask whether you really have an outbreak at all.',
        board: {
          title: 'Steps 1 to 3',
          lines: [
            'Prepare: team, supplies, who to call',
            'Establish that it is an outbreak: more than usual?',
            'Compare with the usual number from past years',
            'Verify the diagnosis: lab tests, and rule out a lab error',
          ],
        },
      },
      { say: 'Sometimes the "outbreak" is a new lab test, a new reporting rule, or one mistaken result. Rule that out before anyone goes into the field.' },
      {
        say: 'Next, a case definition. It is a short, fixed rule so that every investigator counts the same way.',
        board: {
          title: 'A working case definition',
          lines: [
            'Person: who (attended the church supper)',
            'Place: where (county, or the event)',
            'Time: when (illness began Sunday to Tuesday)',
            'Clinical: what (vomiting or diarrhea, 3+ loose stools)',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best working case definition for a stomach illness after a church supper?',
          replies: [
            'Anyone who looks sick',
            'Attended the supper Sunday and had vomiting or diarrhea within 3 days',
            'Anyone in town who ate chicken',
          ],
          right: 1,
          why: 'A good definition gives person, place, time and symptoms. It uses no guess about the cause, so it does not bias who gets counted.',
        },
      },
      { say: 'Then you find cases and interview each one with the same form: when did you get sick, what did you eat, who were you with? That list is the line list.' },
      {
        say: 'Now describe the cases three ways: by time, by place, and by person. Time is drawn as an epidemic curve, new cases by day.',
        board: {
          title: 'Reading an epidemic curve',
          lines: [
            'One sharp peak, then it falls: a single shared exposure',
            'Peak minus exposure time = the typical incubation period',
            'Waves, each higher, one incubation apart: person to person',
            'A long flat stretch: continuing exposure, like a water supply',
          ],
        },
      },
      {
        check: {
          ask: 'An epidemic curve shows 25 cases in two days, then almost none. What does this most suggest?',
          replies: [
            'Spread from person to person over many weeks',
            'One shared exposure, such as a meal',
            'The disease has been present for years',
          ],
          right: 1,
          why: 'A tall peak that rises and falls fast means many people were exposed at about the same time, a point source. Person-to-person spread comes in waves.',
        },
      },
      {
        lab: {
          title: 'The church supper at the outbreak map',
          at: 1,
          intro: 'Come to the outbreak map. Lupe is pinning new cases. Three of them are from the same church supper. Let us see what the data say.',
          steps: [
            {
              do: 'Read Lupe’s line list',
              see: 'Twelve cases so far, all with vomiting, cramps and diarrhea. All but one ate at the Sunday church supper. Illness began Sunday night to Tuesday morning.',
            },
            {
              do: 'Pin each case’s home on the map',
              ask: 'The homes are scattered across the district, but all the patients went to the church. What does that tell you?',
              replies: [
                'The exposure was at the shared place, not near each home',
                'The illness spreads through the district’s water',
                'The map is wrong',
              ],
              right: 0,
              why: 'When homes are scattered yet one place is common to nearly everyone, look at that place. The homes are where people went home, not where they got sick.',
            },
            {
              do: 'Plot the epidemic curve',
              see: 'A tall peak Sunday night and Monday. Only a few cases on Tuesday. No second wave.',
            },
            {
              do: 'Read the curve',
              ask: 'What shape of spread does the curve suggest?',
              replies: [
                'Person to person, in waves',
                'One shared exposure, all at once',
                'It cannot say anything without a lab test',
              ],
              right: 1,
              why: 'One sharp peak with no second wave points to a single shared exposure, the supper. The lab confirms later; the curve tells you where to look first.',
            },
            {
              do: 'Check the interview forms',
              ask: 'Eleven of the twelve patients ate the chicken salad. Is that enough to blame it?',
              replies: [
                'Yes, nearly everyone ate it',
                'No: also compare with how many well people ate it',
                'No: only a lab can say',
              ],
              right: 1,
              why: 'If almost everyone at the supper ate chicken salad, it would show up in the sick too. You must compare the sick with the well. That is an attack rate.',
            },
          ],
          record: 'In your own words: why did Lupe look at the shared place instead of where the patients lived?',
          after: 'That is how most food outbreaks are found. A shared meal, a curve, and the right comparison.',
        },
      },
      {
        say: 'To test the hypothesis, compare the attack rate among people who ate a food with the rate among people who did not.',
        board: {
          title: 'Attack rate by food',
          lines: [
            'attack rate = ill ÷ all people exposed (as a %)',
            '40 people ate. Potato salad: 15 of 20 ill (75%)',
            'No potato salad: 11 of 20 ill (55%)',
            'Rate ratio 75 ÷ 55 = 1.4: a weak link',
          ],
        },
      },
      { say: 'The food to suspect shows a big gap: a high rate in the people who ate it, a low rate in the people who did not.' },
      {
        solve: {
          title: 'Attack rates at the supper',
          prompt: 'Lupe’s team later interviews all 40 people who attended. Chicken salad: 30 people ate it and 24 became ill. 10 did not eat it and 2 became ill. How many times higher is the attack rate in those who ate it?',
          answer: 4,
          tolerance: 0.05,
          unit: 'times',
          hints: [
            'Attack rate among those who ate: 24 ÷ 30. Among those who did not: 2 ÷ 10.',
            '24 ÷ 30 = 80% and 2 ÷ 10 = 20%. Now divide the first by the second.',
          ],
          solution: 'Ate: 24 ÷ 30 = 80%. Did not eat: 2 ÷ 10 = 20%. Rate ratio = 80 ÷ 20 = 4. A big gap, compared with 1.4 for the potato salad.',
          after: 'A ratio of 4 against 1.4: that is the chicken salad. The lab may find the germ, but the people already know where to look.',
        },
      },
      { say: 'Then comes control. You do not wait for proof. If a food is the likely source, take it off the table, and tell people to wash their hands.' },
      { say: 'You also compare with the lab and the kitchen: stool samples from patients, and how the salad was made and kept.' },
      { say: 'Last, communicate: write up what you found. In the U.S., clinicians and labs must report certain diseases to health departments. Check your state.' },
      {
        check: {
          ask: 'An investigator starts testing every food in the kitchen before defining a case or interviewing anyone. What went wrong?',
          replies: [
            'Nothing; labs should always go first',
            'No case definition or descriptive step, so testing has nothing to aim at',
            'The kitchen should have been closed',
          ],
          right: 1,
          why: 'Cases and a description by time, place and person generate the hypothesis. Without them, the lab testing is a guess. The lab is for confirming.',
        },
      },
      {
        explain: {
          ask: 'In your own words: put the main steps of an outbreak investigation in order, from the first call to the final report.',
          look: ['verify', 'case definition', 'find cases', 'describe', 'hypothesis', 'control', 'report'],
          model: 'Verify that it is an outbreak, define a case, find cases, describe them by time, place and person, make and test a hypothesis, control the source, and then report. Control starts as soon as you have a good lead.',
        },
      },
      { pause: PAUSE },
      { say: 'You now know the order of battle. Next time we ask why a good-looking answer can still be wrong.' },
    ],
    recap: [
      'First verify that it is an outbreak and the diagnosis is right. Then define a case by person, place, time and symptoms.',
      'Describe cases by time, place and person. An epidemic curve with one sharp peak points to a shared exposure.',
      'Attack rate = ill ÷ exposed. Compare the rate in those who ate a food with the rate in those who did not.',
      'Control and prevention start as soon as a source is likely. Lab results confirm, and the findings are reported.',
    ],
    words: [
      { term: 'outbreak', means: 'more cases of a disease than expected in a place and time' },
      { term: 'case definition', means: 'a fixed rule for who counts as a case: person, place, time and symptoms' },
      { term: 'line list', means: 'a table with one row per case and columns for key facts' },
      { term: 'epidemic curve', means: 'a bar chart of new cases over time' },
      { term: 'attack rate', means: 'the share of exposed people who become ill' },
      { term: 'point source', means: 'a single shared exposure that affects many at once' },
    ],
    homework: {
      deed: 'Write a case definition and a six-question survey',
      how: 'Imagine ten people at a potluck got sick. On paper, write a working case definition (person, place, time, symptoms). Then write six interview questions that Amir could use for every patient. Ask a friend or family member to read them and tell you which is unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ph301-4',
    title: 'Bias, confounding and causes',
    minutes: 13,
    goals: [
      'Tell selection bias from information bias with an example of each',
      'Say what confounding is and name the three conditions of a confounder',
      'Judge whether an association is likely a cause',
    ],
    steps: [
      {
        say: 'Here is the hardest lesson in the class. A study can be done carefully and still give a wrong answer. Why?',
        board: {
          title: 'PH 301 · Lesson 4: Bias, confounding, causes',
          lines: [
            'Chance: a fluke in a small sample',
            'Bias: a systematic error in who or how we measure',
            'Confounding: a third thing mixes two together',
            'All three can fake or hide a cause',
          ],
        },
      },
      { say: 'Chance is fixed with bigger samples and statistics. Bias and confounding are not. A million people will not fix a bad design.' },
      {
        say: 'Bias is a systematic error that pushes results one way. Two big families: who gets into the study, and how we measure them.',
        board: {
          title: 'Two kinds of bias',
          lines: [
            'Selection bias: the people studied are not like the target',
            'Example: healthy worker effect',
            'Information bias: exposure or illness measured wrongly',
            'Example: recall bias in case-control studies',
          ],
        },
      },
      { say: 'The healthy worker effect: people with jobs are healthier than the public, since the sick cannot work. Compare workers to everyone and a hazard hides.' },
      { say: 'Recall bias: a mother of a child with a birth defect searches her memory harder than a mother of a healthy child. The first remembers more exposures.' },
      {
        check: {
          ask: 'Researchers ask mothers of children with a rare condition and mothers of healthy children about medicines taken in pregnancy. What bias worries you?',
          replies: [
            'Selection bias, because the mothers are too old',
            'Chance, because the sample is small',
            'Recall bias: the mothers of ill children may remember more',
          ],
          right: 2,
          why: 'The groups remember differently. That is an information bias that can create a link out of nothing. Medical records instead of memory would help.',
        },
      },
      {
        say: 'Confounding is a different problem. A third factor is tied to both the exposure and the outcome, and it makes a link appear, or disappear.',
        board: {
          title: 'A confounder must be…',
          lines: [
            '1. Associated with the exposure',
            '2. Associated with the outcome (a risk factor itself)',
            '3. NOT on the path between them (not a mediator)',
            'Classic: age, sex, smoking, income',
          ],
        },
      },
      { say: 'Ice cream sales and drownings both rise in summer. Ice cream does not drown anyone. Hot weather drives both. Weather is the confounder.' },
      {
        say: 'Here is a table. Coffee drinkers seem to get more lung disease than non-drinkers. Is coffee the cause? Look at who drinks it.',
        board: {
          title: 'Coffee and lung disease: crude data',
          lines: [
            '1,000 coffee drinkers: 800 smokers, 200 non-smokers',
            '1,000 non-drinkers: 200 smokers, 800 non-smokers',
            'Smokers: 30% get disease. Non-smokers: 5%',
            'Drinkers 250 ÷ 1,000 = 25% · Non-drinkers 100 ÷ 1,000 = 10%',
          ],
        },
      },
      {
        lab: {
          title: 'Splitting the table by smoking',
          at: 0,
          intro: 'Come to the demonstration table. I have laid the coffee data out in two piles, smokers on one side and non-smokers on the other.',
          steps: [
            {
              do: 'Look at the crude comparison',
              see: 'Coffee drinkers: 25% got disease. Non-drinkers: 10%. The crude relative risk is 25 ÷ 10 = 2.5. Coffee looks bad.',
            },
            {
              do: 'Pull out the smokers',
              see: '800 coffee smokers and 200 non-coffee smokers. Disease in both piles: 30%. Within smokers, coffee makes no difference at all.',
            },
            {
              do: 'Pull out the non-smokers',
              ask: 'Among non-smokers, the risk is 5% in drinkers and 5% in non-drinkers. What is the relative risk for coffee here?',
              replies: ['1.0', '2.5', '5.0'],
              right: 0,
              why: '5% ÷ 5% = 1.0, no association. Within each smoking group coffee does nothing. The crude 2.5 came from smokers being more common among drinkers.',
            },
            {
              do: 'Name the confounder',
              ask: 'Smoking is linked to coffee drinking and to lung disease. What is smoking in this study?',
              replies: ['A confounder', 'A mediator', 'An outcome'],
              right: 0,
              why: 'It is tied to the exposure (coffee) and to the outcome (lung disease), and it does not sit between them on a causal path. That is a confounder.',
            },
          ],
          record: 'In your own words: how did splitting the data by smoking show that coffee was not the cause?',
          after: 'That is stratification: compare like with like. The crude answer was wrong, and the split answer was right.',
        },
      },
      {
        check: {
          ask: 'A study finds people who carry lighters have more lung cancer. What is the likely confounder?',
          replies: ['Smoking', 'Age of the lighter', 'The number of lighters sold'],
          right: 0,
          why: 'Smokers carry lighters and smokers get lung cancer. The lighter does nothing. Smoking is tied to both, and is not caused by the lighter.',
        },
      },
      { say: 'You can handle confounding in the design: randomize, restrict (study only non-smokers), or match controls to cases on age and sex.' },
      { say: 'Or in the analysis: stratify, as we just did, or use a regression that adjusts for the confounder. Adjusting only works for what you measured.' },
      {
        solve: {
          title: 'The crude risk ratio',
          prompt: '400 exposed people: 300 are older and 100 younger. 400 unexposed: 100 older and 300 younger. Disease risk: 20% in older, 5% in younger, in both groups. What is the crude risk ratio, exposed to unexposed?',
          answer: 1.86,
          tolerance: 0.01,
          hints: [
            'Exposed cases: 300 × 0.20 + 100 × 0.05. Unexposed cases: 100 × 0.20 + 300 × 0.05.',
            'Exposed: 60 + 5 = 65 of 400 = 16.25%. Unexposed: 20 + 15 = 35 of 400 = 8.75%. Divide 16.25 by 8.75.',
          ],
          solution: 'Exposed: 65 ÷ 400 = 16.25%. Unexposed: 35 ÷ 400 = 8.75%. Crude RR = 16.25 ÷ 8.75 = 1.86. Within each age group the ratio is 1.0: age is the confounder.',
          after: 'The crude ratio says 1.86, but the true effect of the exposure here is none. Age made the difference.',
        },
      },
      {
        say: 'So how do we get from "linked" to "causes"? In 1965 Sir Austin Bradford Hill listed things to weigh. They are guides, not a checklist.',
        board: {
          title: 'Weighing a cause (Bradford Hill)',
          lines: [
            'Temporality: the cause comes BEFORE the effect (a must)',
            'Strength: a big relative risk is harder to explain away',
            'Dose-response: more exposure, more disease',
            'Consistency: other studies find it too',
            'Plausibility: a believable mechanism',
          ],
        },
      },
      { say: 'Only temporality is required; the rest add up. Smoking and lung cancer passed them all: strong, consistent and dose-dependent, study after study.' },
      {
        check: {
          ask: 'Which one of Bradford Hill’s considerations must be true for a cause, whatever the others say?',
          replies: [
            'The association is strong',
            'It is plausible',
            'The exposure came before the disease',
            'Every study agrees',
          ],
          right: 2,
          why: 'A cause cannot come after its effect. The other considerations make a cause more or less likely, but temporality is the one that cannot be skipped.',
        },
      },
      {
        note: {
          prompt: 'Think of a health headline you have seen that says X is linked to Y. Name one possible confounder and one possible bias.',
          example: 'Headline: "People who eat breakfast do better in school." Confounder: family income. Bias: kids who skip breakfast may be less likely to be in the survey.',
        },
      },
      { pause: PAUSE },
      { say: 'The next time a headline says "linked to", ask: who was studied, how was it measured, and what else could explain it? That is epidemiology.' },
    ],
    recap: [
      'Chance, bias and confounding can each fake or hide a cause. Larger samples fix only chance.',
      'Selection bias is about who is studied; information bias is about how they are measured, such as recall bias.',
      'A confounder is tied to both exposure and outcome and is not on the path between. Stratify, match, restrict, randomize or adjust.',
      'Judge cause by weighing evidence. Temporality is a must; strength, dose-response, consistency and plausibility add up.',
    ],
    words: [
      { term: 'bias', means: 'a systematic error that pushes a result one way' },
      { term: 'selection bias', means: 'error from the people studied not matching the people we want to describe' },
      { term: 'recall bias', means: 'error from cases and controls remembering their past differently' },
      { term: 'confounding', means: 'mixing of an exposure’s effect with another factor tied to both it and the outcome' },
      { term: 'stratification', means: 'splitting data into groups, such as smokers and non-smokers, and comparing like with like' },
      { term: 'temporality', means: 'the cause has to come before the effect' },
    ],
    homework: {
      deed: 'Pick a health headline and name a confounder and a bias',
      how: 'Find a news headline that claims a health link, such as a food or habit and a disease. Read the story. On paper, write the exposure and outcome, one confounder that could explain the link, one bias that could affect the study, and which of Bradford Hill’s considerations the story mentions.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ph301-5',
    title: 'Comparing rates: ratios, differences, adjusting',
    minutes: 13,
    goals: [
      `Explain why a crude rate can mislead and adjust a rate for age`,
      `Calculate a risk ratio, a risk difference and an attributable fraction`,
      `Report a relative effect and an absolute effect together, honestly`,
    ],
    steps: [
      {
        say: `Welcome back. Unit one taught you to count disease. Now you compare, and comparing is where most health headlines go wrong.`,
        board: {
          title: 'PH 301 · Lesson 5: Comparing rates',
          lines: [
            'Crude rate: all deaths ÷ all people',
            'Adjusted rate: puts two places on equal footing',
            'Relative effect: a ratio (how many times)',
            'Absolute effect: a difference (how many more)',
          ],
        },
      },
      { say: `Two towns of 10,000 people each. Town Y has a death rate of 16 per 1,000 a year. Town X has 5. Is Y a more dangerous place to live?` },
      {
        say: `Look inside those numbers. At every age, the two towns carry the same risk. What differs is who lives there.`,
        board: {
          title: 'Same risk at each age, different towns',
          lines: [
            'Both towns: 1 death per 1,000 young, 20 per 1,000 old',
            'Town X: 8,000 young + 2,000 old = 48 deaths',
            'Town Y: 2,000 young + 8,000 old = 162 deaths',
            'Crude rates: X 4.8 per 1,000, Y 16.2 per 1,000',
          ],
        },
      },
      { say: `Y is a retirement town. No one there is at higher risk than a person of the same age in X. Age confounds the comparison, as in lesson 4.` },
      {
        say: `The fix is direct standardization. Apply each town's age-specific rates to one shared standard population, then compare the results.`,
        board: {
          title: 'Direct age adjustment',
          lines: [
            '1. Pick one standard population for every town',
            '2. Age rate × standard people in that age group',
            '3. Add the expected deaths; divide by the standard total',
            'Real work uses many age bands, not two',
          ],
        },
      },
      { say: `In the U.S., agencies often use the 2000 U.S. standard population. For practice we will use a simple one: 5,000 young people and 5,000 old.` },
      {
        say: `Worked case. Here is Town Y put through the standard population. Watch what the age mix does, and what it stops doing.`,
        board: {
          title: 'Worked: adjusting Town Y',
          lines: [
            'Young: 1 per 1,000 × 5,000 = 5 expected deaths',
            'Old: 20 per 1,000 × 5,000 = 100 expected deaths',
            'Total: 105 ÷ 10,000 = 10.5 per 1,000',
            'Town X works out the same: 10.5. No real gap.',
          ],
        },
      },
      { say: `An adjusted rate is a comparison tool, not a count of anything real. Always label it age-adjusted, and never set an adjusted rate beside a crude one.` },
      {
        check: {
          ask: `Town M has a crude death rate of 12 per 1,000 and Town N has 6. M has far more older residents. What do you do before calling M less healthy?`,
          replies: [
            'Nothing; the crude rates already settle it',
            'Compare age-adjusted rates, or rates within each age group',
            'Compare only the number of deaths',
          ],
          right: 1,
          why: `Age differs between the towns, so the crude gap may be age alone. Adjusted rates, or age-specific rates, compare like with like.`,
        },
      },
      {
        solve: {
          title: 'Age-adjust a town',
          prompt: `Town P has 6,000 young people with 12 deaths a year and 4,000 old people with 80 deaths. Use the standard population of 5,000 young and 5,000 old. What is the age-adjusted death rate per 1,000?`,
          answer: 11,
          tolerance: 0.1,
          unit: 'per 1,000',
          hints: [
            `First find each age group's own rate per 1,000: 12 ÷ 6,000 and 80 ÷ 4,000.`,
            `Young: 2 per 1,000. Old: 20 per 1,000. Apply them to 5,000 each: 10 and 100 expected deaths.`,
          ],
          solution: `Young rate: 12 ÷ 6,000 = 2 per 1,000. Old rate: 80 ÷ 4,000 = 20 per 1,000. Expected deaths: 0.002 × 5,000 = 10 and 0.02 × 5,000 = 100. Total 110 ÷ 10,000 = 11 per 1,000.`,
          after: `Town P's crude rate is 9.2 per 1,000 (92 ÷ 10,000). Adjusting moved it up, because P is younger than the standard.`,
        },
      },
      {
        say: `Now the measures that compare an exposed group with an unexposed one. A ratio tells you how many times as much. A difference tells you how many more.`,
        board: {
          title: 'Relative and absolute measures',
          lines: [
            'Risk ratio = risk exposed ÷ risk unexposed',
            'Risk difference = risk exposed − risk unexposed',
            'Attributable fraction = difference ÷ risk exposed',
            'Number needed to treat = 1 ÷ risk difference',
          ],
        },
      },
      {
        say: `Worked case. A drug lowers five-year stroke risk from 4 in 1,000 to 2 in 1,000. A headline says it halves your risk. Is that fair?`,
        board: {
          title: 'Worked: the headline that halves risk',
          lines: [
            'Risk ratio: 2 ÷ 4 = 0.5, a 50% relative cut',
            'Risk difference: 4 − 2 = 2 fewer per 1,000',
            'Number needed to treat: 1,000 ÷ 2 = 500',
            '500 people take it 5 years to prevent 1 stroke',
          ],
        },
      },
      { say: `Both statements are true. "Halves your risk" sounds big and "2 in 1,000" sounds small. An honest report gives the ratio and the difference together.` },
      {
        check: {
          ask: `A second drug lowers a risk from 40 in 1,000 to 20 in 1,000. Both drugs halve the risk. How do their absolute benefits compare?`,
          replies: [
            'The same, because both halve the risk',
            'The second is ten times bigger: 20 fewer per 1,000 against 2',
            'The second is smaller, because its risk is higher',
          ],
          right: 1,
          why: `Same ratio, different baseline. The second saves 20 per 1,000 (NNT 50); the first saves 2 per 1,000 (NNT 500). Always ask what the starting risk was.`,
        },
      },
      {
        solve: {
          title: 'How much of the disease is the exposure?',
          prompt: `In a cohort, 12% of exposed people and 4% of unexposed people develop a disease over ten years. What percent of the disease in the exposed is attributable to the exposure?`,
          answer: 66.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            `Attributable fraction = risk difference ÷ risk in the exposed.`,
            `Risk difference: 12% − 4% = 8%. Divide by the exposed risk, 12%.`,
          ],
          solution: `Risk difference = 12% − 4% = 8 points. Attributable fraction = 8 ÷ 12 = 0.667, or 66.7%. About two in three cases among the exposed are due to the exposure.`,
          after: `That assumes the exposure caused the extra risk. Lesson 4's cautions about confounding still apply.`,
        },
      },
      { say: `Catch these mistakes first: mixing time periods in a ratio, comparing crude with adjusted, and quoting a ratio without the baseline risk.` },
      {
        explain: {
          ask: `In your own words: why can a crude rate mislead, and what does age adjustment do about it?`,
          look: ['age', 'standard', 'crude', 'compare', 'same'],
          model: `A crude rate depends on who lives in a place, such as how many are old. Age adjustment applies each place's age-specific rates to one standard population, so the places can be compared on equal footing.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time you read two-by-two tables on your own, and learn the traps people really fall into.` },
    ],
    recap: [
      `A crude rate reflects who lives in a place. Age-adjusted rates apply the same standard population to every place so they can be compared.`,
      `A risk ratio says how many times; a risk difference says how many more. Quote both, with the baseline risk.`,
      `Attributable fraction = risk difference ÷ risk in the exposed. Number needed to treat = 1 ÷ risk difference.`,
      `Never compare an adjusted rate with a crude one, and never mix time periods in one ratio.`,
    ],
    words: [
      { term: 'crude rate', means: 'a rate for a whole population, with no adjustment for who is in it' },
      { term: 'age-adjusted rate', means: 'a rate made by applying a place’s age-specific rates to a standard population' },
      { term: 'standard population', means: 'a fixed age mix used to compare places or years fairly' },
      { term: 'risk difference', means: 'the risk in the exposed minus the risk in the unexposed' },
      { term: 'attributable fraction', means: 'the share of disease in the exposed that is due to the exposure' },
      { term: 'number needed to treat', means: 'how many people must be treated for one to benefit: 1 ÷ risk difference' },
    ],
    homework: {
      deed: `Compare two places on a health measure, crude and age-adjusted`,
      how: `1. Open CDC PLACES and pick one measure, such as diagnosed diabetes. 2. Choose two counties: yours and one that looks different in age or size. 3. Write down each county's crude value and its age-adjusted value. 4. Write three sentences: which gap shrank after adjusting, why that might be, and which number you would use to compare. Label the adjusted ones "age-adjusted".`,
      link: 'https://www.cdc.gov/places/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ph301-6',
    title: 'Two-by-two tables on your own',
    minutes: 13,
    goals: [
      `Compute a risk ratio, vaccine effectiveness and an odds ratio from a table`,
      `Say why an odds ratio overstates a risk ratio when the outcome is common`,
      `Read a confidence interval and check your own work`,
    ],
    steps: [
      {
        say: `Today you read two-by-two tables on your own. It is the most common calculation in this job, so I want your hands sure of it.`,
        board: {
          title: 'PH 301 · Lesson 6: The two-by-two table',
          lines: [
            'Rows: exposed or not. Columns: ill or not',
            'Cohort: compare risks, get a risk ratio',
            'Case-control: compare odds, get an odds ratio',
            'Always check which way the table is turned',
          ],
        },
      },
      { say: `Mistake number one is turning the table the wrong way. So before any arithmetic, say in words what each box means.` },
      {
        say: `Worked cohort case. Of 2,000 office workers, 1,000 got a flu shot and 1,000 did not. Flu struck 80 of the vaccinated and 160 of the others.`,
        board: {
          title: 'Worked: the flu shot cohort',
          lines: [
            'Risk, vaccinated: 80 ÷ 1,000 = 0.08',
            'Risk, unvaccinated: 160 ÷ 1,000 = 0.16',
            'Risk ratio = 0.08 ÷ 0.16 = 0.5',
            'Vaccine effectiveness = 1 − 0.5 = 50%',
          ],
        },
      },
      { say: `Vaccine effectiveness is one minus the risk ratio, as a percent. Real flu seasons vary from year to year, so treat 50% as an example, not a rule.` },
      {
        check: {
          ask: `A cohort study finds that vaccinated people had a risk ratio of 0.25 for the illness. What is the vaccine effectiveness?`,
          replies: ['25%', '75%', '4%'],
          right: 1,
          why: `Effectiveness = 1 − risk ratio = 1 − 0.25 = 0.75, or 75%. A risk ratio below 1 means protection; the smaller it is, the stronger.`,
        },
      },
      {
        solve: {
          title: 'Vaccine effectiveness',
          prompt: `In a cohort, 500 vaccinated people and 500 unvaccinated people are followed. 20 vaccinated and 50 unvaccinated people get the illness. What is the vaccine effectiveness?`,
          answer: 60,
          tolerance: 0.5,
          unit: '%',
          hints: [
            `Find each group's risk first: 20 ÷ 500 and 50 ÷ 500.`,
            `Risks are 0.04 and 0.10. The risk ratio is 0.04 ÷ 0.10 = 0.4. Effectiveness is one minus that.`,
          ],
          solution: `Risk vaccinated = 20 ÷ 500 = 0.04. Risk unvaccinated = 50 ÷ 500 = 0.10. Risk ratio = 0.4. Effectiveness = 1 − 0.4 = 0.6, or 60%.`,
        },
      },
      {
        say: `Now a trap. When the outcome is common, the odds ratio and the risk ratio drift apart. Watch the same data told both ways.`,
        board: {
          title: 'Common outcome: 60 of 100 vs 40 of 100 ill',
          lines: [
            'Risk ratio = 0.60 ÷ 0.40 = 1.5',
            'Odds, exposed: 60 ÷ 40 = 1.5',
            'Odds, unexposed: 40 ÷ 60 = 0.67',
            'Odds ratio = 1.5 ÷ 0.67 = 2.25',
          ],
        },
      },
      { say: `Same data, 1.5 or 2.25. When the outcome is rare, the two nearly agree. When it is common, the odds ratio runs farther from 1.` },
      { say: `So do not write "twice as likely" for an odds ratio of 2 unless the outcome is rare. Say "twice the odds", or work out the risk ratio instead.` },
      {
        check: {
          ask: `A cohort study of a common illness reports an odds ratio of 3. A news story says "three times as likely". What is wrong?`,
          replies: [
            'Nothing; an odds ratio equals a risk ratio',
            'With a common outcome the risk ratio is smaller, so "three times as likely" overstates',
            'It should say three times less likely',
          ],
          right: 1,
          why: `Odds are not risks. For a common outcome the odds ratio sits farther from 1 than the risk ratio, so reading it as "times as likely" exaggerates.`,
        },
      },
      {
        solve: {
          title: 'An odds ratio from a case-control study',
          prompt: `A case-control study has 40 cases and 60 controls. 24 cases and 12 controls were exposed. What is the odds ratio?`,
          answer: 6,
          tolerance: 0.05,
          hints: [
            `Fill the four boxes first. Exposed cases 24, unexposed cases 16. Exposed controls 12, unexposed controls 48.`,
            `OR = (a × d) ÷ (b × c) = (24 × 48) ÷ (12 × 16).`,
          ],
          solution: `Exposed cases a = 24, unexposed cases c = 40 − 24 = 16, exposed controls b = 12, unexposed controls d = 60 − 12 = 48. OR = (24 × 48) ÷ (12 × 16) = 1,152 ÷ 192 = 6.`,
          after: `Did you remember to subtract to get the unexposed? Forgetting that is the second most common slip.`,
        },
      },
      { say: `Sanity check that answer. The cases lean toward exposure, 60% against 20% in the controls, so an odds ratio well above 1 is plausible.` },
      {
        say: `Now confidence intervals. A study never shows the true ratio, only an estimate. The interval shows how far off it could be.`,
        board: {
          title: 'Reading a 95% confidence interval',
          lines: [
            'Example: risk ratio 1.8, 95% CI 0.9 to 3.6',
            'If the interval includes 1, no effect is still possible',
            'A narrow interval: a precise estimate',
            'A wide interval often means a small study',
          ],
        },
      },
      { say: `Do not worry about computing intervals; software does that. Your job is to read them. Ask two things: does it include 1, and how wide is it?` },
      {
        check: {
          ask: `A study reports a risk ratio of 1.8 with a 95% confidence interval of 0.9 to 3.6. What can you fairly say?`,
          replies: [
            'It proves the exposure is harmful',
            'The data fit no effect as well as a harmful one, since the interval includes 1',
            'The exposure is protective',
          ],
          right: 1,
          why: `The interval runs from 0.9 (slightly protective) to 3.6 (harmful), and it includes 1. The study is too imprecise to settle the question.`,
        },
      },
      { say: `Case-control reminder: you chose how many cases and controls to enroll, so you can never get a risk from that table. Only the odds ratio.` },
      {
        say: `Here is a checklist you can run on any table before you tell anyone the result.`,
        board: {
          title: 'Check your own work',
          lines: [
            '1. Do the four boxes add up to the study total?',
            '2. Does a ratio above 1 mean more disease in the exposed?',
            '3. Cohort: risk ratio. Case-control: odds ratio only',
            '4. Is the answer plausible? Make a rough guess first',
          ],
        },
      },
      {
        note: {
          prompt: `Write your own three-line checklist for reading a two-by-two table, in your own words.`,
          example: `1. Label the boxes in words. 2. Pick risk or odds from the design. 3. Check the totals, and whether the answer is plausible.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time we look at how well a test works, and why a positive result is not always what it seems.` },
    ],
    recap: [
      `Label the four boxes in words before any arithmetic. A cohort gives risks and a risk ratio; a case-control study gives only an odds ratio.`,
      `Vaccine effectiveness = 1 − risk ratio, as a percent.`,
      `For a common outcome the odds ratio overstates the risk ratio, so do not call an odds ratio "times as likely".`,
      `Read a confidence interval by asking whether it includes 1 and how wide it is. Then check your table's totals and plausibility.`,
    ],
    words: [
      { term: 'two-by-two table', means: 'four boxes that cross exposed or not with ill or not' },
      { term: 'vaccine effectiveness', means: 'how much a vaccine lowers risk in real use: 1 minus the risk ratio' },
      { term: 'odds', means: 'the number with the outcome divided by the number without it' },
      { term: 'confidence interval', means: 'a range of values that the true ratio plausibly lies within' },
      { term: 'common outcome', means: 'an outcome that happens to a large share of people, where odds and risks differ' },
    ],
    homework: {
      deed: `Rebuild a two-by-two table from a real published study`,
      how: `1. Search PubMed for a free full-text cohort or case-control study on a topic you like. 2. Find the counts in its tables and write the four boxes on paper. 3. Compute the risk ratio (cohort) or odds ratio (case-control) by hand. 4. Compare with the paper's number and note the confidence interval and whether it includes 1.`,
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ph301-7',
    title: 'Screening and tests: sensitivity and predictive value',
    minutes: 13,
    goals: [
      `Calculate sensitivity, specificity and positive predictive value`,
      `Explain why the same test gives different predictive values in different groups`,
      `Spot lead-time bias in a screening claim`,
    ],
    steps: [
      {
        say: `Today: how good is a test? Every screening program, from mammograms to rapid tests, rests on a four-box table you can already read.`,
        board: {
          title: 'PH 301 · Lesson 7: Tests and screening',
          lines: [
            'Sensitivity: ill people the test catches',
            'Specificity: well people the test clears',
            'Positive predictive value: positives who are truly ill',
            'Screening: testing people who have no symptoms',
          ],
        },
      },
      { say: `Down the side go who truly has the disease, found by a gold-standard test. Across the top goes what your test said.` },
      {
        say: `Worked case. Screen 1,000 people. 50 truly have the disease. The test finds 45 of them and wrongly flags 95 of the 950 healthy people.`,
        board: {
          title: 'Worked table: 1,000 people screened',
          lines: [
            'Ill: 45 test positive (TP), 5 test negative (FN)',
            'Well: 95 test positive (FP), 855 test negative (TN)',
            'Sensitivity = TP ÷ (TP + FN) = 45 ÷ 50 = 90%',
            'Specificity = TN ÷ (TN + FP) = 855 ÷ 950 = 90%',
            'PPV = TP ÷ (TP + FP) = 45 ÷ 140 = 32%',
          ],
        },
      },
      { say: `Look at the PPV. Only about 32 of 100 positives are truly ill, though the test is 90% on both counts. That surprises people. Why does it happen?` },
      {
        say: `Because the disease is rare here, 5%. The many healthy people produce many false positives. Prevalence changes the answer.`,
        board: {
          title: 'Same test, two populations',
          lines: [
            'Test: 90% sensitive, 95% specific. Screen 10,000.',
            'Prevalence 1%: 90 true +, 495 false + → PPV 15%',
            'Prevalence 20%: 1,800 true +, 400 false + → PPV 82%',
            'The test did not change. The population did.',
          ],
        },
      },
      { say: `That is why a positive screening result is rarely a diagnosis. It is a reason for a second, more specific test.` },
      {
        check: {
          ask: `A rare disease is screened with a good test, yet most positives turn out to be false. Why?`,
          replies: [
            'The test is secretly inaccurate',
            'Healthy people far outnumber the ill, so even few false alarms add up',
            'Sensitivity falls when prevalence is low',
          ],
          right: 1,
          why: `Even a 5% false-positive rate applied to thousands of healthy people produces more false positives than the few true cases the test finds.`,
        },
      },
      {
        solve: {
          title: 'Specificity from counts',
          prompt: `A test is run on 200 people who truly have a disease and 800 who do not. It is positive for 170 of the ill and 40 of the well. What is its specificity?`,
          answer: 95,
          tolerance: 0.5,
          unit: '%',
          hints: [
            `Specificity looks only at the well people. How many of the 800 did the test correctly clear?`,
            `800 − 40 = 760 true negatives. Divide by 800.`,
          ],
          solution: `True negatives = 800 − 40 = 760. Specificity = 760 ÷ 800 = 0.95, or 95%. (Sensitivity would be 170 ÷ 200 = 85%.)`,
        },
      },
      {
        say: `A second trap is lead-time bias. Finding a disease earlier can make survival look longer, even when no one lives a day longer.`,
        board: {
          title: 'Lead-time bias',
          lines: [
            'No screening: found at 62, dies at 65 → 3 years',
            'Screened: found at 60, dies at 65 → 5 years',
            'Survival from diagnosis rose; life did not lengthen',
            'Fair test: compare death rates, screened vs unscreened',
          ],
        },
      },
      { say: `So proof that a screening program works is not "survival after diagnosis". It is fewer deaths from the disease, in a trial or a careful study.` },
      {
        check: {
          ask: `After screening starts, survival after diagnosis improves, but the population's deaths from the disease do not change. Why?`,
          replies: [
            'Recall bias, since patients remember better',
            'The test lost sensitivity',
            'Lead-time bias: diagnosis comes earlier, so the clock starts sooner',
          ],
          right: 2,
          why: `If people die at the same age but are diagnosed earlier, their survival from diagnosis looks longer. Population death rates are the honest measure.`,
        },
      },
      {
        solve: {
          title: 'Predictive value of a positive',
          prompt: `A test is 80% sensitive and 90% specific. It is used on 1,000 people, 10% of whom truly have the disease. What percent of positive results are true positives?`,
          answer: 47.1,
          tolerance: 0.3,
          unit: '%',
          hints: [
            `Build the table: 100 people are ill, 900 are well. How many of each test positive?`,
            `True positives: 80% of 100 = 80. False positives: 10% of 900 = 90. PPV = 80 ÷ (80 + 90).`,
          ],
          solution: `Ill: 100, so 80 true positives. Well: 900, so 10% × 900 = 90 false positives. PPV = 80 ÷ 170 = 0.471, or 47.1%.`,
          after: `Under half of the positives are real, even for a decent test. Try it again with 1% prevalence, if you dare.`,
        },
      },
      {
        say: `Which kind of error costs more depends on the disease, so choose the test to fit the job.`,
        board: {
          title: 'Choosing a test for the job',
          lines: [
            'Deadly but treatable, cheap follow-up: favor sensitivity',
            'Treatment is risky or costly: favor specificity',
            'Screen first with a sensitive test',
            'Confirm positives with a specific one',
          ],
        },
      },
      { say: `A negative on a very sensitive test helps rule disease out. A positive on a very specific test helps rule it in.` },
      { say: `In the U.S., groups such as the U.S. Preventive Services Task Force weigh the benefits of screening against its harms, including false alarms.` },
      { say: `Check your own work: the four boxes should add to your total, and sensitivity and specificity each use a different column of the table.` },
      {
        note: {
          prompt: `Explain to a friend, in two sentences, why a positive screening test does not always mean disease.`,
          example: `If few people have the disease, most positives come from the healthy majority. A positive is a reason to test again.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time we leave the classroom and work a case the way a health department does.` },
    ],
    recap: [
      `Sensitivity = true positives ÷ all ill. Specificity = true negatives ÷ all well. Positive predictive value = true positives ÷ all positives.`,
      `Predictive value depends on prevalence: the same test gives mostly false positives in a low-prevalence group.`,
      `A positive screen calls for a more specific confirming test, not a diagnosis.`,
      `Lead-time bias makes survival after diagnosis look longer. Judge screening by deaths from the disease.`,
    ],
    words: [
      { term: 'sensitivity', means: 'the share of people who truly have the disease whom the test catches' },
      { term: 'specificity', means: 'the share of people without the disease whom the test correctly clears' },
      { term: 'positive predictive value', means: 'the share of positive tests that are true positives' },
      { term: 'false positive', means: 'a positive test in someone who does not have the disease' },
      { term: 'screening', means: 'testing people with no symptoms to find disease early' },
      { term: 'lead-time bias', means: 'survival that looks longer only because the disease was found earlier' },
      { term: 'gold standard', means: 'the best available test, used to decide who truly has the disease' },
    ],
    homework: {
      deed: `Fill in a predictive-value table for three populations`,
      how: `1. Pretend a test is 90% sensitive and 95% specific. 2. For prevalence 1%, 10% and 30%, imagine 10,000 people and work out the true positives, false positives and PPV. 3. Put the three results in a small table. 4. Write three sentences to a friend explaining what a positive result means in each case.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ph301-8',
    title: 'A full practice case: from line list to hypothesis',
    minutes: 14,
    goals: [
      `Use onset times and the incubation period to narrow the likely cause`,
      `Compare attack rates by food to find the likely source`,
      `Handle a case that does not fit the pattern`,
    ],
    steps: [
      {
        say: `Today is a full case, start to finish, with nothing new to learn. You have all the pieces. Let me hand you a summer camp.`,
        board: {
          title: 'PH 301 · Lesson 8: A case, start to finish',
          lines: [
            'Camp: 60 people ate dinner on Wednesday',
            '18 became ill: cramps and watery diarrhea',
            'Case definition: ill within 24 hours of the dinner',
            'Task: find the most likely source',
          ],
        },
      },
      { say: `Why 24 hours and not three days? A definition too wide lets in ordinary background illness. One too narrow misses real cases.` },
      {
        say: `Now time. Onsets run from 6 to 14 hours after dinner, most near 10. The incubation period is the time from exposure to illness.`,
        board: {
          title: 'Reading the onset times',
          lines: [
            'One rise and fall: a shared meal (point source)',
            'Shortest 6 h, longest 14 h, median about 10 h',
            'A short incubation points to toxins or fast germs',
            'Incubations of days point to other germs',
          ],
        },
      },
      { say: `Rough guide: a few hours suggests a toxin already in the food, like Staph aureus. Half a day fits Clostridium perfringens. A day or two, norovirus.` },
      { say: `Notice how the case definition is fixed before we count. Otherwise we could keep adjusting it until the story we wanted appeared.` },
      { say: `That list narrows the search. It does not settle it: the lab confirms the germ. Still, the clock tells you which questions to ask first.` },
      {
        solve: {
          title: 'Median incubation period',
          prompt: `Seven ill campers fell ill this many hours after dinner: 6, 8, 9, 10, 10, 12, 14. What is the median incubation period?`,
          answer: 10,
          unit: 'hours',
          hints: [
            `The median is the middle value when the numbers are in order.`,
            `There are seven values, so the middle one is the fourth: 6, 8, 9, then the next.`,
          ],
          solution: `The values are already in order. With seven values the median is the fourth: 6, 8, 9, 10, 10, 12, 14. The median is 10 hours.`,
          after: `Epidemiologists prefer the median to the average here, since one slow case can drag an average off.`,
        },
      },
      {
        lab: {
          title: 'The camp outbreak at the outbreak map',
          at: 1,
          intro: `Come to the outbreak map. Lupe has pinned the camp, the cabins and every ill camper. Let's read what the pins say.`,
          steps: [
            {
              do: 'Plot each onset time on the curve',
              see: `The bars rise sharply from hour 6, peak near hour 10, and are gone by hour 14. One tall hump: everyone met the cause at the same meal.`,
            },
            {
              do: 'Read the incubation period',
              ask: `Onsets run 6 to 14 hours after dinner. What does that tell you?`,
              replies: [
                'A germ that takes about a week is likely',
                'A toxin or a fast germ fits; a week-long germ does not',
                'Nothing can be read from onset times',
              ],
              right: 1,
              why: `A short incubation narrows the list. A germ that needs days to grow in the gut cannot fit a 6 to 14 hour window.`,
            },
            {
              do: 'Mark where the campers live',
              see: `The pins scatter across four counties and two states. Homes explain nothing. The shared place, the camp, does.`,
            },
            {
              do: 'Compare stew and coleslaw',
              ask: `Which food shows the bigger gap between people who ate it and people who did not?`,
              replies: ['Coleslaw', 'Beef stew', 'They are the same'],
              right: 1,
              why: `Stew: 38% ill among eaters against 7% among non-eaters. Coleslaw: 33% against 27%. A big gap points at the stew.`,
            },
            {
              do: 'Re-check the one ill camper who skipped the stew',
              ask: `Her form says she did not eat the stew, yet she is ill. What do you do?`,
              replies: [
                'Drop her from the study',
                'Re-interview her; she may have tasted it or had another illness',
                'Count her as having eaten stew without asking',
              ],
              right: 1,
              why: `Never change a record without asking. A second interview may show she tasted the stew while serving, or that her illness is something else.`,
            },
          ],
          record: `In your own words: why do investigators compare the ill with the well instead of studying only the ill?`,
          after: `That is the whole method: a case definition, a curve, a map, and attack rates. Now let's put numbers on the foods.`,
        },
      },
      {
        say: `Back at the desk, the attack rates. Each is ill people divided by everyone who ate that food. Both foods are on the board.`,
        board: {
          title: 'Attack rates at the camp dinner',
          lines: [
            'Stew: 17 of 45 who ate were ill (38%)',
            'No stew: 1 of 15 was ill (7%)',
            'Coleslaw: 10 of 30 who ate were ill (33%)',
            'No coleslaw: 8 of 30 were ill (27%)',
          ],
        },
      },
      { say: `Stew shows a wide gap and coleslaw a narrow one. Check your work first: for each food, do the eaters and non-eaters add up to 60, and the ill to 18?` },
      {
        solve: {
          title: 'Rate ratio for the stew',
          prompt: `At the camp dinner, 17 of 45 people who ate the stew were ill, and 1 of 15 who did not eat it was ill. How many times higher is the attack rate in those who ate it?`,
          answer: 5.7,
          tolerance: 0.1,
          unit: 'times',
          hints: [
            `Attack rate among stew eaters: 17 ÷ 45. Among non-eaters: 1 ÷ 15.`,
            `17 ÷ 45 = 0.378 and 1 ÷ 15 = 0.067. Divide the first by the second.`,
          ],
          solution: `Ate: 17 ÷ 45 = 37.8%. Did not eat: 1 ÷ 15 = 6.7%. Rate ratio = 37.8 ÷ 6.7 = 5.7. For coleslaw the same working gives about 1.25.`,
        },
      },
      {
        check: {
          ask: `Investigators interview only the ill campers and find 17 of the 18 ate stew. Why can they not yet blame the stew?`,
          replies: [
            'They can; 17 of 18 is conclusive',
            'Most of the camp may have eaten stew; they need the rates among the well campers too',
            'Ill people cannot be trusted to remember',
          ],
          right: 1,
          why: `Three in four campers ate the stew, so a high share of the ill having eaten it is not surprising. The comparison with those who did not eat it is what matters.`,
        },
      },
      { say: `Two sources of error to remember: people forget what they ate, and some report a food they did not eat. Ask everyone the same questions.` },
      {
        say: `Then comes action. You do not wait for the lab to start protecting people. Here is what happens next, in roughly this order.`,
        board: {
          title: 'What happens next',
          lines: [
            'Hold or discard remaining stew, pending the lab',
            'Collect stool samples from several ill campers',
            'Review how the stew was cooled and held',
            'Tell families what to watch for and whom to call',
          ],
        },
      },
      { say: `Big batches of meat dishes cooled slowly are the classic setup for Clostridium perfringens. Cool food fast and reheat it hot.` },
      {
        check: {
          ask: `Which kitchen change would best prevent a repeat?`,
          replies: [
            'Serve every dish cold',
            'Cool big pots quickly in shallow containers and reheat until steaming hot',
            'Wash the stew pot with cold water only',
            'Add more salt to the stew',
          ],
          right: 1,
          why: `Bacteria multiply while a big pot sits warm. Fast cooling in shallow containers and thorough reheating cut that window.`,
        },
      },
      {
        explain: {
          ask: `In your own words: how do you get from a list of ill people to a hypothesis about the source?`,
          look: ['onset', 'incubation', 'attack rate', 'compare', 'well'],
          model: `Define a case, plot onsets, use the incubation period to narrow the agent, then compare attack rates between people who ate each food and people who did not. The food with the biggest gap is the lead; the lab confirms it.`,
        },
      },
      { pause: PAUSE },
      { say: `That was unit two. In unit three we go to work: real calls, real forms, and real reports to write.` },
    ],
    recap: [
      `A case definition fixed in advance, plus onset times, shapes the first hypotheses. A single hump on the curve points to one shared exposure.`,
      `The incubation period narrows the likely agents; the lab confirms. The median is the usual summary.`,
      `Compare attack rates in people who ate each food with those who did not. The biggest gap is the lead.`,
      `A case that does not fit gets a second interview, not a deleted row. Control measures begin before the lab reports.`,
    ],
    words: [
      { term: 'incubation period', means: 'the time from exposure to the first symptoms' },
      { term: 'median', means: 'the middle value of a list put in order' },
      { term: 'toxin', means: 'a poison made by a germ, which can be in food before anyone eats it' },
      { term: 'rate ratio', means: 'the attack rate in the exposed divided by the rate in the unexposed' },
      { term: 'hypothesis', means: 'a testable guess about the source or cause' },
    ],
    homework: {
      deed: `Build a line list and epidemic curve for a made-up outbreak`,
      how: `1. In Google Sheets or Excel, invent 15 fictional cases at a school event. Use case IDs, never real people. 2. Columns: ID, age, onset date and hour, symptoms, food eaten. 3. Make a column chart of cases by onset hour or day. 4. Write a short paragraph: what the curve shows, what the incubation period suggests, and what you would ask next.`,
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ph301-9',
    title: 'The first call: a case report and its interview',
    minutes: 14,
    goals: [
      `Explain what a reportable disease is and how a case reaches a health department`,
      `Run a case interview that starts open and then prompts`,
      `Write a short supervisor note that keeps the patient private`,
    ],
    steps: [
      {
        say: `Welcome to unit three. Now we work the way people paid to do this work. It is Monday, 9:10 a.m., and your phone rings.`,
        board: {
          title: 'PH 301 · Lesson 9: The first call',
          lines: [
            'A clinic reports a lab-confirmed Salmonella case',
            'A reportable disease goes to the health department',
            'You interview the patient',
            'You write up what you know, privately',
          ],
        },
      },
      { say: `In the U.S., each state decides which diseases must be reported. Doctors and labs send reports to the health department. Check your state's list.` },
      { say: `CDC also keeps a national list of notifiable conditions, so counts can be shared across states. Salmonella infection is on that list.` },
      { say: `HIPAA, the U.S. privacy law, lets clinics send these reports to public health without the patient's permission. In return, we guard what we receive.` },
      {
        say: `Your job on the call is a short interview, soon, while the patient can still remember. Here is the shape of it.`,
        board: {
          title: 'A case interview',
          lines: [
            'Say who you are and why you are calling',
            'Confirm age, onset date and symptoms',
            'Ask open: "What did you eat in the past week?"',
            'Then prompt: restaurants, events, travel, animals',
            'Ask who else is ill, and thank them',
          ],
        },
      },
      { say: `Salmonella symptoms usually start from 6 hours to 6 days after exposure. So you ask about the past week, and you go day by day.` },
      { say: `Open questions first, then prompts. People forget what they cannot picture. Asking about Saturday's farmers market can bring back the peaches.` },
      {
        lab: {
          title: 'A practice interview at the survey desk',
          at: 2,
          intro: `Come to the survey desk. Amir has a mock interview set up. You are the investigator and he plays the patient.`,
          steps: [
            {
              do: 'Introduce yourself and say why you call',
              see: `The patient relaxes. You said you are from the health department, that the call is confidential and that it may help protect others.`,
            },
            {
              do: 'Ask the open question',
              see: `"Mostly home cooking. Oh wait, we did get takeout on Thursday." The open question gave you your first lead without steering anyone.`,
            },
            {
              do: 'Prompt about eggs, poultry, produce and pets',
              ask: `The patient mentions baby chicks the family bought last week. Why do you note it?`,
              replies: [
                'It is irrelevant to a stomach illness',
                'Live poultry can carry Salmonella, so contact is an exposure',
                'Chicks only matter to farmers',
              ],
              right: 1,
              why: `Backyard poultry and their chicks are a known source of Salmonella infections. A small detail on a prompt list can be the answer.`,
            },
            {
              do: 'Ask whether anyone else is ill',
              see: `"My son has had cramps since Sunday." You write him down as a possible second case and ask for his age and when he got sick.`,
            },
          ],
          record: `In your own words: why do you ask the open question before the prompts?`,
          after: `Good. Open first, prompts second. Now let's see where all those answers go.`,
        },
      },
      {
        say: `Everything goes in the line list, one row per case, the same columns every time. Spreadsheets like Excel or Google Sheets work.`,
        board: {
          title: 'A line list in a spreadsheet',
          lines: [
            'Case ID (not the name), age, sex, county',
            'Onset date, symptoms, hospitalized: yes or no',
            'Lab result, interview date, interviewer',
            'Foods, places, events, animals in the past week',
            'Names live in a separate, locked file',
          ],
        },
      },
      { say: `Keep names out of the main sheet and use a case ID. Protect the file with a password, and share it only with people who need it to do the work.` },
      {
        check: {
          ask: `You email a line list to a colleague at another agency. What should be in the file?`,
          replies: [
            'Names, home addresses and onset dates',
            'Case IDs, ages, counties and onset dates, but no names',
            'Only the names, to keep it short',
          ],
          right: 1,
          why: `Share the minimum needed to do the work. IDs, ages, counties and dates are enough to analyze; names and addresses stay in the locked file.`,
        },
      },
      {
        say: `One more tool. CDC's PulseNet network matches the DNA of bacteria from patients around the country, so that scattered cases can be linked.`,
        board: {
          title: 'How cases get linked',
          lines: [
            'A lab sequences the germ from each patient',
            'Matching DNA means probably the same source',
            'Interviews then look for what the cases shared',
            'A small local cluster can be a national outbreak',
          ],
        },
      },
      { say: `Your interview still matters. The DNA says these people are linked. Only the interview can say why.` },
      {
        check: {
          ask: `Why does the interviewer ask about the past week and not just yesterday?`,
          replies: [
            'The incubation period can be days, so yesterday alone may be too late',
            'Patients enjoy long interviews',
            'The law requires a seven-day question',
          ],
          right: 0,
          why: `Exposure came before the illness, by hours to days. Asking over the whole possible window finds the meal or contact that actually mattered.`,
        },
      },
      {
        say: `Last, tell your supervisor. A good note is short and gives what you know, what you have done, what you do not know and what you need.`,
        board: {
          title: 'The supervisor note',
          lines: [
            'What we know: case, dates, lab result',
            'What we have done: interview, review, calls',
            'What we do not know yet',
            'Next steps, and one clear request',
          ],
        },
      },
      {
        code: {
          title: 'Write the supervisor email',
          kind: 'write',
          prompt: `Your supervisor, Marcus, wants a quick email about the Salmonella case. The patient is a 34-year-old woman named Dana Reyes in Marlow County, ill since Friday, lab-confirmed, interviewed today. She bought baby chicks last week and ate takeout Thursday; her son has been sick since Sunday. Write 70 to 150 words and leave out her name.`,
          starter: `Hi, Dana Reyes has Salmonella. Call me.`,
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'At least four sentences', sentences: [4, 10] },
            { name: 'Names the disease', uses: 'Salmonella' },
            { name: 'Says an interview was done', uses: 'interview', flags: 'i' },
            { name: 'Leaves the patient’s name out', lacks: 'Dana|Reyes', flags: 'i' },
            { name: 'Says what happens next', uses: 'next|tomorrow', flags: 'i' },
            { name: 'Makes one clear request', uses: 'please|could you|can you|I need|request', flags: 'i' },
          ],
          hints: [
            `Open with the news, then say what you did, what you do not know yet, what comes next, and one request.`,
            `Say "a 34-year-old woman", not her name. Mention the baby chicks and her son, but say you do not yet know whether they share a source.`,
          ],
          solution: `Hi Marcus, a quick update on the Salmonella case from Marlow County. A 34-year-old woman became ill on Friday, and the lab confirmed Salmonella this morning. I interviewed her today and went through her food history for the past week. She bought baby chicks last week and ate takeout on Thursday, and her son has been sick since Sunday. I do not know yet whether the two cases share a source. Next, I will ask her permission to speak with her son's doctor and check for a DNA match. Could you approve a rush request to the state lab?`,
          review: `Look for: the news first, what was done, what is unknown, the next step and one specific request, with the patient's name kept out.`,
          after: `That is a note a supervisor can act on in thirty seconds, and it exposes no one.`,
        },
      },
      {
        note: {
          prompt: `List three details you would never put in an email about a patient, and say why.`,
          example: `Full name, home address and employer: any of them could identify the person to someone who should not know.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time the question is not one case but a trend. Can you tell your manager whether something is rising?` },
    ],
    recap: [
      `Doctors and labs report certain diseases to the health department; each U.S. state keeps its own list. HIPAA allows these reports.`,
      `A case interview starts with open questions, then prompts, and covers the whole possible exposure window.`,
      `A line list has one row per case, case IDs instead of names, and names kept in a separate locked file.`,
      `A supervisor note says what you know, what you did, what you do not know, and what you need. It keeps the patient private.`,
    ],
    words: [
      { term: 'reportable disease', means: 'a disease that clinicians and labs must report to the health department by law' },
      { term: 'case interview', means: 'a structured talk with a patient about symptoms, timing and exposures' },
      { term: 'line list', means: 'a table with one row per case and the same columns for every case' },
      { term: 'PulseNet', means: 'CDC’s network that matches the DNA of bacteria to link cases' },
      { term: 'confidentiality', means: 'keeping a person’s health information from anyone who does not need it' },
    ],
    homework: {
      deed: `Draft a case-interview form and practice it on a volunteer`,
      how: `1. Write a one-page interview form: an opening line, 3 open questions and 8 prompts about foods, places and events. 2. Ask a friend or relative to help. Do not diagnose anything. Ask only what they ate over the last 7 days. 3. Note where their memory failed and which prompts helped. 4. In a spreadsheet, make a six-row practice line list with made-up case IDs and the columns from today's board.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ph301-10',
    title: 'Surveillance: reading the weekly numbers',
    minutes: 13,
    goals: [
      `Describe how health departments watch disease through surveillance`,
      `Calculate a baseline and a moving average and spot a rise`,
      `Report a trend honestly, including the limits of the newest data`,
    ],
    steps: [
      {
        say: `Your manager stops by: "Are flu-like visits going up?" Surveillance is the steady watching that lets a health department answer that.`,
        board: {
          title: 'PH 301 · Lesson 10: Surveillance',
          lines: [
            'Surveillance: watch health data steadily, to act',
            'Sources: lab reports, ER visits, deaths, surveys',
            'Count by week, compare with a baseline',
            'Flag a rise, then investigate',
          ],
        },
      },
      { say: `Some surveillance is passive: clinics and labs send reports when they can. Some is active: staff call or visit to hunt for cases. Active costs more.` },
      { say: `Another kind is syndromic: counting emergency room visits for symptoms like fever and cough before any test result is back. It is fast but noisy.` },
      { say: `Health departments count by epidemiologic week, or MMWR week. A week runs Sunday through Saturday, so every agency's weeks line up.` },
      {
        say: `Here are eight weeks of flu-like illness visits at three hospitals in your county. The manager's answer is in these numbers.`,
        board: {
          title: 'Weekly flu-like visits, weeks 1 to 8',
          lines: [
            'Weeks 1–4: 40, 44, 38, 42',
            'Weeks 5–8: 61, 75, 90, 96',
            'Baseline = average of weeks 1–4 = 41',
            'Week 8 is 96 ÷ 41 = 2.3 times baseline',
          ],
        },
      },
      { say: `A moving average smooths weekly noise. Average this week and the two before it, then slide forward one week. One odd week then matters less.` },
      {
        say: `Here is the slide, step by step, for weeks 5 to 7. The average is climbing steadily, not just bouncing.`,
        board: {
          title: 'A 3-week moving average',
          lines: [
            'Week 5: (38 + 42 + 61) ÷ 3 = 47.0',
            'Week 6: (42 + 61 + 75) ÷ 3 = 59.3',
            'Week 7: (61 + 75 + 90) ÷ 3 = 75.3',
            'Same width every time; slide one week',
          ],
        },
      },
      {
        solve: {
          title: 'A moving average',
          prompt: `Weekly gastroenteritis visits in weeks 1 to 4 were 18, 21, 30 and 33. What is the 3-week moving average for week 4?`,
          answer: 28,
          unit: 'visits',
          hints: [
            `A 3-week average for week 4 uses weeks 2, 3 and 4.`,
            `Add 21 + 30 + 33, then divide by 3.`,
          ],
          solution: `Weeks 2, 3 and 4: 21 + 30 + 33 = 84. 84 ÷ 3 = 28 visits.`,
        },
      },
      {
        check: {
          ask: `Weekly visits read 80, 85, 90, then 40 for the newest week. Hospitals still report late. What is the best reading?`,
          replies: [
            'The outbreak ended suddenly',
            'The newest week is probably incomplete, so wait before concluding',
            'The baseline was wrong',
          ],
          right: 1,
          why: `Labs and hospitals report late, so the newest week is usually undercounted. A sharp drop in the latest bar alone is a warning about reporting, not about disease.`,
        },
      },
      {
        say: `Mistakes to catch in weekly data. Experienced analysts check for each of these before they say a word to a manager.`,
        board: {
          title: 'Four traps in weekly data',
          lines: [
            'Reporting delay: the newest week is incomplete',
            'Counts, not rates: population or testing may have changed',
            'A holiday week has fewer visits and fewer reports',
            'A new definition or lab can make a fake jump',
          ],
        },
      },
      {
        solve: {
          title: 'How far above baseline?',
          prompt: `A county's baseline is 50 visits a week. This week it counts 125. By what factor is this week above baseline?`,
          answer: 2.5,
          tolerance: 0.05,
          unit: 'times',
          hints: [
            `Divide this week's count by the baseline.`,
            `125 ÷ 50.`,
          ],
          solution: `125 ÷ 50 = 2.5. This week is two and a half times the baseline.`,
          after: `Many programs flag a week at double the baseline, or past a statistical limit. A flag is a reason to look, not a conclusion.`,
        },
      },
      { say: `Always ask whether the count could be a rate. If the population or the number of hospitals reporting changed, the count alone can fool you.` },
      {
        say: `Back to your manager. Your answer should reply to the question, give a number, say how sure you are, and say what you will do.`,
        board: {
          title: 'Answering the manager',
          lines: [
            'Yes: flu-like visits have risen four weeks running',
            'The 3-week average through week 7 is 75, 1.8 times baseline',
            'The newest week may be incomplete',
            'Next: check lab positivity and alert clinics',
          ],
        },
      },
      {
        check: {
          ask: `Which sentence would a careful surveillance epidemiologist most want to avoid?`,
          replies: [
            'Visits rose, but the last week may be incomplete',
            'Cases fell sharply last week, so the outbreak is over',
            'The baseline is the average of the earlier weeks',
          ],
          right: 1,
          why: `One fresh week, probably incomplete, cannot end an outbreak. Say what the steadier trend shows and flag the newest week as provisional.`,
        },
      },
      { say: `Check your own work before you send it: recompute one average by hand, and confirm the weeks you used are the weeks you said you used.` },
      {
        explain: {
          ask: `In your own words: what would you tell a manager about a rising count that might include a reporting delay?`,
          look: ['rising', 'baseline', 'newest week', 'incomplete', 'trend'],
          model: `The trend over several weeks is up and well above baseline, so it is worth acting on. The newest week may be incomplete, so I would not read much into its size, and I will update when more reports arrive.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time the question is what to do about the people near a case, and how to do it fairly.` },
    ],
    recap: [
      `Surveillance watches health data steadily. It can be passive or active, and syndromic counts of symptoms are fast but noisy.`,
      `Compare each week with a baseline, and use a moving average to see the trend through the weekly noise.`,
      `The newest week is usually incomplete. Holidays, population changes and new definitions can fake a rise or a fall.`,
      `A good answer to a manager gives the answer, a number, how sure you are, and the next step.`,
    ],
    words: [
      { term: 'surveillance', means: 'the steady collecting and watching of health data so that a health department can act' },
      { term: 'baseline', means: 'the usual level of cases, found from earlier weeks, used for comparison' },
      { term: 'moving average', means: 'an average of the latest few weeks, slid forward each week to smooth noise' },
      { term: 'syndromic surveillance', means: 'counting visits for symptoms, before any test result' },
      { term: 'reporting delay', means: 'the lag between an event and its arrival in the data' },
      { term: 'MMWR week', means: 'a Sunday-to-Saturday week used by U.S. health agencies' },
    ],
    homework: {
      deed: `Compute a baseline and moving average from a real weekly report`,
      how: `1. Open CDC's weekly flu report or your state health department's weekly respiratory or disease dashboard. 2. Copy eight weeks of one number into a spreadsheet. 3. Compute a baseline from the first four weeks and a 3-week moving average. 4. Write four lines as if to a manager: the answer, a number, how sure you are, what next. Note any reporting-delay warning on the page.`,
      link: 'https://www.cdc.gov/flu/weekly/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ph301-11',
    title: 'Contacts, isolation and quarantine',
    minutes: 14,
    goals: [
      `Tell isolation from quarantine and say who each applies to`,
      `Build a contact list and work out infectious and monitoring dates`,
      `Explain the ethics of tracing: privacy, least restriction and support`,
    ],
    steps: [
      {
        say: `Case: a child with a measles rash was at a child care center on Tuesday. Your job is to find who was exposed and stop the spread.`,
        board: {
          title: 'PH 301 · Lesson 11: Contacts',
          lines: [
            'Isolation: keeps SICK people away from others',
            'Quarantine: keeps EXPOSED people away, in case',
            'Contact tracing: find, tell and watch the exposed',
            'Done with privacy, kindness and speed',
          ],
        },
      },
      { say: `Measles is one of the most contagious diseases known. The virus can linger in the air of a room for up to two hours after an infected person leaves.` },
      {
        say: `Two clocks run this work. One says when the exposed might fall ill. The other says when the case could pass it on.`,
        board: {
          title: 'Measles clocks (typical)',
          lines: [
            'Rash appears about 14 days after exposure (7–21)',
            'Infectious from 4 days before the rash to 4 days after',
            'Rash day is day 0: infectious days −4 to +4',
            'Your health department sets the exact rules',
          ],
        },
      },
      { say: `So you do not ask only about the days the child was sick. Count back four days from the rash: that is when others began to be exposed.` },
      {
        solve: {
          title: 'The first infectious day',
          prompt: `A child's measles rash starts on the 10th of the month. Counting 4 days before the rash, what is the first date of the month when the child could spread measles?`,
          answer: 6,
          unit: 'th',
          hints: [
            `The infectious period starts 4 days before the rash begins.`,
            `Count back from the 10th: 9, 8, 7, then the next.`,
          ],
          solution: `Rash day is the 10th. Four days before is the 6th. The child could spread measles from the 6th through the 14th.`,
        },
      },
      {
        say: `Next, list contacts: who shared the room, for how long and when. A spreadsheet works. The sharper the list, the fewer people you chase.`,
        board: {
          title: 'A contact list',
          lines: [
            'Contact ID, age, how exposed (room, bus, home)',
            'Dates and minutes of exposure',
            'Evidence of immunity: vaccine record, lab, birth year',
            'Last exposure date and monitor-until date',
            'Phone, language and best time to call',
          ],
        },
      },
      { say: `Immunity matters. Vaccine records, lab proof or birth before 1957 count in most U.S. settings; health care workers face a stricter rule.` },
      { say: `Two doses of MMR vaccine are about 97% effective against measles. That is why high vaccination coverage in a school keeps its outbreaks small.` },
      { say: `For an exposed person who is not immune, MMR vaccine within 72 hours of exposure, or immune globulin within six days, can help. A clinician decides.` },
      {
        check: {
          ask: `A child exposed on March 3 is not immune. Rash can appear up to 21 days after exposure. Until which date do you monitor her?`,
          replies: ['March 10', 'March 17', 'March 24'],
          right: 2,
          why: `March 3 plus 21 days is March 24. Anyone not immune who has not fallen ill by the end of the longest incubation period is clear.`,
        },
      },
      {
        say: `Now the words people mix up. Isolation is for people who are sick. Quarantine is for people who are exposed and might become sick.`,
        board: {
          title: 'Isolation or quarantine?',
          lines: [
            'Sick child with measles → isolation at home',
            'Classmate, not immune, exposed → quarantine',
            'Classmate, immune, exposed → watch for symptoms',
            'Both limit movement, and both need support',
          ],
        },
      },
      { say: `Secondary attack rate is new cases among contacts divided by the susceptible contacts. It shows how contagious a disease is in a real setting.` },
      {
        solve: {
          title: 'Secondary attack rate',
          prompt: `Among 40 susceptible contacts of a measles case, 6 become ill with measles. What is the secondary attack rate?`,
          answer: 15,
          tolerance: 0.5,
          unit: '%',
          hints: [
            `Divide new cases among the contacts by the number of susceptible contacts.`,
            `6 ÷ 40, then multiply by 100.`,
          ],
          solution: `6 ÷ 40 = 0.15, or 15%. Only susceptible contacts are in the denominator; immune contacts could not become cases.`,
        },
      },
      {
        say: `Ethics sit inside every call. You protect the case's identity, you explain why, and you remember that people can lose pay or child care.`,
        board: {
          title: 'The ethics of tracing',
          lines: [
            'Never tell a contact who the case is',
            'Use the least restrictive step that works',
            'Offer help: work letters, food, interpreters',
            'Legal orders are a last resort, set by law',
          ],
        },
      },
      {
        check: {
          ask: `A contact says she cannot quarantine because she would lose her pay. What is the best next step?`,
          replies: [
            'Tell her it is the law and end the call',
            'Ask what would help, such as a work letter or services, and note it',
            'Stop following up with her',
          ],
          right: 1,
          why: `People follow guidance more when it is possible to follow. Offering help is both kinder and more effective than a threat.`,
        },
      },
      { say: `Check your own work: re-count your dates on a calendar, and confirm that each person on your list has an exposure and an immunity note.` },
      {
        explain: {
          ask: `In your own words: what is the difference between isolation and quarantine, and who is each for?`,
          look: ['sick', 'exposed', 'isolation', 'quarantine', 'symptoms'],
          model: `Isolation keeps people who are sick away from others. Quarantine keeps away people who were exposed and might become sick, until the incubation period passes without symptoms.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time we finish the job: turning all of this into something a manager, a family and the public can read.` },
    ],
    recap: [
      `Isolation keeps the sick apart. Quarantine keeps the exposed apart until the incubation period passes.`,
      `Two clocks matter: the incubation period for the exposed and the infectious period for the case. Measles: 4 days before to 4 days after the rash.`,
      `A contact list records how and when each person was exposed, their immunity evidence and the date to monitor until.`,
      `Tracing is done in confidence, with the least restrictive step that works, and with help for the people it affects.`,
    ],
    words: [
      { term: 'isolation', means: 'keeping people who are sick away from others' },
      { term: 'quarantine', means: 'keeping people who were exposed away from others, in case they become ill' },
      { term: 'contact tracing', means: 'finding, informing and monitoring the people exposed to a case' },
      { term: 'infectious period', means: 'the time during which a case can pass the disease on' },
      { term: 'secondary attack rate', means: 'new cases among susceptible contacts of a case, as a share of those contacts' },
    ],
    homework: {
      deed: `Build a contact-tracing practice sheet for a made-up exposure`,
      how: `1. Invent a measles exposure: a made-up child whose rash starts on a date you choose, with eight fictional contacts. 2. In a spreadsheet, compute the first and last infectious dates and each contact's monitor-until date (21 days after exposure). 3. Mark two contacts as immune and explain why. 4. Write a five-line phone script that is kind and clear. Use no real people.`,
      link: 'https://www.cdc.gov/measles/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ph301-12',
    title: 'Writing it up: the brief, the notice, the report',
    minutes: 14,
    goals: [
      `Write a one-page brief that puts the answer first`,
      `Write a public notice with honest numbers, uncertainty and advice`,
      `Describe how published reports are organized and checked`,
    ],
    steps: [
      {
        say: `The camp outbreak is over; the lab found Clostridium perfringens in the stew. Three readers want a write-up: your manager, families and the public.`,
        board: {
          title: 'PH 301 · Lesson 12: Writing it up',
          lines: [
            'Manager: a one-page brief',
            'Families: a plain notice',
            'Colleagues: a report in the standard order',
            'Each reader gets what they need, in their words',
          ],
        },
      },
      { say: `A health department's work is not done until someone has read the result and can act on it. Writing is part of the job, not an extra.` },
      {
        say: `The one-page brief puts the answer first. A busy director reads the top three lines and decides whether to read on.`,
        board: {
          title: 'The one-page brief',
          lines: [
            'Bottom line first: what happened, what to do',
            'Numbers: cases, population, dates, attack rates',
            'What we did and what we found',
            'What we still do not know',
            'Recommendations, and who does what',
          ],
        },
      },
      { say: `For the camp: 18 of 60 ill, 17 of them stew eaters, the lab found the germ, and one clear recommendation about how big pots are cooled.` },
      {
        say: `Numbers need care. A count without a denominator misleads, and so does a percent change from tiny numbers. Give the base every time.`,
        board: {
          title: 'Honest numbers',
          lines: [
            '"18 of 60 campers ill (30%)", not "18 sick"',
            'Cases rose from 4 to 12: give 4 and 12, not just "tripled"',
            'Rates per 100,000 compare towns; counts do not',
            'Bar charts start at zero; label units and dates',
          ],
        },
      },
      {
        solve: {
          title: 'Percent increase',
          prompt: `A county reports 4 cases one week and 12 cases the next. What is the percent increase?`,
          answer: 200,
          tolerance: 1,
          unit: '%',
          hints: [
            `Percent increase = (new − old) ÷ old × 100.`,
            `12 − 4 = 8. Divide 8 by 4, then multiply by 100.`,
          ],
          solution: `(12 − 4) ÷ 4 = 2, which is a 200% increase. Cases tripled, but only from 4 to 12, so the report should give both numbers.`,
        },
      },
      {
        check: {
          ask: `Which is the better way to handle what you do not know in a public notice?`,
          replies: [
            'Say nothing about it, so no one worries',
            'State what is known, what is not yet known, and when you will update',
            'Guess the cause and correct it later',
          ],
          right: 1,
          why: `People trust a notice that admits its gaps and promises an update. A confident guess that proves wrong costs far more trust.`,
        },
      },
      {
        say: `The public notice has a different job. It says what happened, what people should do and what we do not yet know, in plain words.`,
        board: {
          title: 'A public notice',
          lines: [
            'What happened, in one or two plain sentences',
            'Who is at risk and what to do',
            'What we do not yet know, and when we will update',
            'A number to call. No jargon, no blame',
            'Never name patients or hint at who they are',
          ],
        },
      },
      { say: `Name a business only when the public needs to act, such as when a product is still on shelves. Naming it for its own sake is blame.` },
      { say: `Small numbers can identify people. If a table cell holds one or two cases in a small place, many agencies hide it. Check your own agency's rule.` },
      {
        code: {
          title: 'Write the notice to camp families',
          kind: 'write',
          prompt: `Write the first notice, sent before the lab reports back, of 90 to 170 words to camp families. Facts: 18 of 60 campers had stomach illness after Wednesday's dinner; most were ill about a day; the beef stew is the likely cause and the lab is checking; you will update families on Friday. Name no child, place no blame, and say what to do.`,
          starter: `Some kids got sick at camp. The kitchen was careless.`,
          tests: [
            { name: '90 to 170 words', words: [90, 170] },
            { name: 'Gives the number: 18', uses: '\\b18\\b' },
            { name: 'Says what is not yet known', uses: 'not yet|do not know|don.t know|still', flags: 'i' },
            { name: 'Tells families what to do', uses: 'fluids|water|doctor|call', flags: 'i' },
            { name: 'Gives an update date', uses: 'Friday' },
            { name: 'Places no blame', lacks: 'blame|careless|negligen|fault', flags: 'i' },
          ],
          hints: [
            `Start with what happened and the numbers (18 of 60). Then what you think so far, what you do not know yet, what families should do, and when you will update.`,
            `For advice, think of fluids, and when to call a doctor. For blame, describe what was found, not who was at fault.`,
          ],
          solution: `Dear families, 18 of the 60 people at camp became ill with stomach cramps and diarrhea after Wednesday's dinner. Most were sick for about a day. The lab is still checking, but the beef stew is the most likely cause, and it has been taken out of use. We do not yet know how it was prepared or cooled, and we will share more when we do. If your child is ill, give plenty of fluids, and call your doctor if there is blood in the stool, a high fever or signs of dehydration, such as very little urine. Please call our office with any questions. We will update you on Friday.`,
          review: `Look for: what happened with its numbers, a plain statement of the unknowns, clear advice for families, an update date, no names and no blame.`,
          after: `Plain, honest and kind. That is a notice a worried parent can use.`,
        },
      },
      {
        say: `For colleagues, outbreaks are written up in a common order, like journal articles. Each part answers one question.`,
        board: {
          title: 'A published report',
          lines: [
            'Introduction: why anyone should care',
            'Methods: the case definition and how cases were found',
            'Results: numbers, tables, an epidemic curve',
            'Discussion: what it means, and its limits',
            'Public health action: what was done',
          ],
        },
      },
      { say: `Reporting guidelines list what a report should include: STROBE for observational studies, CONSORT for trials. Authors, reviewers and readers use them.` },
      {
        check: {
          ask: `Which belongs in the Methods section of an outbreak report?`,
          replies: [
            'The attack rates by food',
            'Recommendations to the camp',
            'The case definition and how cases were found',
            'A paragraph on what the findings mean',
          ],
          right: 2,
          why: `Methods say how you looked: the case definition and the way cases were found. Attack rates are results, and meaning and recommendations come after.`,
        },
      },
      {
        solve: {
          title: 'A rate per 100,000',
          prompt: `A town of 20,000 people has 12 cases of an illness. What is the rate per 100,000 people?`,
          answer: 60,
          tolerance: 0.5,
          unit: 'per 100,000',
          hints: [
            `Divide cases by population, then scale to 100,000.`,
            `12 ÷ 20,000 = 0.0006. Multiply by 100,000.`,
          ],
          solution: `12 ÷ 20,000 = 0.0006. Times 100,000 is 60 cases per 100,000 people.`,
        },
      },
      { say: `Before you send anything, read it as the busiest, angriest reader you can imagine. Could they still understand your point in thirty seconds?` },
      {
        note: {
          prompt: `Write the first sentence of your brief on the camp outbreak: the bottom line, first.`,
          example: `Eighteen of 60 campers fell ill after Wednesday's dinner; the beef stew is the likely source, and big pots need faster cooling.`,
        },
      },
      { pause: PAUSE },
      { say: `That finishes unit three. In unit four you turn all of this into one real project of your own, to keep.` },
    ],
    recap: [
      `A one-page brief puts the bottom line first, then the numbers with their denominators, what was done, what is unknown and who does what.`,
      `A public notice says what happened, what to do and what is not yet known, with no jargon, no blame and no one identifiable.`,
      `Give counts with their base, use rates to compare places, and never report a percent change from tiny numbers alone.`,
      `Published reports follow a common order, and STROBE and CONSORT list what to include. Reread your draft as a busy reader would.`,
    ],
    words: [
      { term: 'bottom line up front', means: 'putting the main finding in the first lines of a brief' },
      { term: 'public notice', means: 'a plain message to the public about what happened and what to do' },
      { term: 'percent increase', means: '(new − old) ÷ old, shown as a percent' },
      { term: 'STROBE', means: 'a checklist of what a report on an observational study should include' },
      { term: 'CONSORT', means: 'a checklist of what a report on a randomized trial should include' },
    ],
    homework: {
      deed: `Write a one-page brief and a plain notice for a made-up outbreak`,
      how: `1. Use the fictional line list you built in lesson 8, or invent a new one. 2. Write a one-page brief: bottom line first, numbers with denominators, what was done, what is unknown, recommendations. 3. Write a 100-word notice for the public. 4. Ask someone to read both and tell you the main point after thirty seconds. Note where they stumbled.`,
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ph301-13',
    title: 'Plan your project: a county health snapshot',
    minutes: 13,
    goals: [
      `Turn a health topic into one question you can answer with public data`,
      `Choose a measure, a denominator and a comparison`,
      `Write a one-page plan before touching any numbers`,
    ],
    steps: [
      {
        say: `Welcome to your project. Over four lessons you will make a one-page health snapshot of your own county. It is real, public and yours to keep.`,
        board: {
          title: 'PH 301 · Lesson 13: Plan the snapshot',
          lines: [
            'The project: a one-page snapshot of one health topic',
            'Your county, compared with your state and the U.S.',
            'Public data only, no real patients',
            'Four steps: plan, do, check, show',
          ],
        },
      },
      { say: `Why a snapshot? Because it is what a health department analyst really makes: a few numbers, a comparison and a plain page that someone can use.` },
      {
        say: `Step one is a question, not a topic. "Diabetes" is a topic. "How does adult diabetes prevalence in my county compare with my state?" is a question.`,
        board: {
          title: 'From topic to question',
          lines: [
            'Topic: too broad ("heart health")',
            'Question: one measure, one place, one comparison',
            'Measure: prevalence, incidence or a death rate?',
            'Denominator: who counts, and in which year?',
          ],
        },
      },
      { say: `Pick a topic you care about that also has good data. Adult smoking, diabetes, obesity, flu shots and premature death are well covered for counties.` },
      { say: `Public sources: County Health Rankings, CDC PLACES, your state's health dashboards, Census QuickFacts for population, and CDC WONDER for deaths.` },
      {
        say: `Know what kind of number you are holding. A survey estimate has uncertainty. A model-based estimate is not a count. A small death count may be hidden.`,
        board: {
          title: 'What kind of number is it?',
          lines: [
            'Survey estimate: comes with a margin of error',
            'Model-based estimate (PLACES): a guide, not a count',
            'Death counts: small ones are hidden or marked unreliable',
            'Always note the data year and the source',
          ],
        },
      },
      {
        check: {
          ask: `Which of these is a good project question?`,
          replies: [
            'Heart disease',
            'Is my county’s adult smoking prevalence higher than my state’s in the latest year?',
            'Public health',
          ],
          right: 1,
          why: `It names one measure, one place, one comparison and a year. The others are topics; you could not tell when you had answered them.`,
        },
      },
      {
        say: `Plan the comparison too. One number means little. Your county against the state and the U.S. gives it context, and an earlier year shows direction.`,
        board: {
          title: 'A plan on one page',
          lines: [
            '1. The question, in one sentence',
            '2. The measure and denominator, with the data year',
            '3. Sources, and where you found each',
            '4. Comparisons: state, U.S., an earlier year',
            '5. Who will read it, and what they might do',
          ],
        },
      },
      {
        check: {
          ask: `You plan to compare your county's death rate with the state's. What else must you decide?`,
          replies: [
            'Nothing; the raw numbers are enough',
            'Whether to use age-adjusted rates so age does not distort the comparison',
            'Whether to include only men',
          ],
          right: 1,
          why: `From lesson 5: counties differ in age, and age drives death rates. An age-adjusted comparison is the fair one.`,
        },
      },
      { say: `Think about your reader: a parent, a county supervisor, a school nurse, a local reporter. The reader decides what you keep and what you cut.` },
      {
        solve: {
          title: 'Turn a percent into people',
          prompt: `Your county has 120,000 adults. A dashboard says 10.5% of them have diagnosed diabetes. About how many adults is that?`,
          answer: 12600,
          tolerance: 20,
          unit: 'adults',
          hints: [
            `Percent means per hundred. Multiply the adults by the share.`,
            `120,000 × 0.105.`,
          ],
          solution: `120,000 × 0.105 = 12,600 adults. Since PLACES gives estimates, call it about 12,600.`,
          after: `A reader can picture 12,600 people more easily than 10.5%. Giving both is often best.`,
        },
      },
      { say: `Always ask "of how many?" And say which kind of number it is: a count, a rate or a percent.` },
      { say: `Write the plan before you collect any numbers. It stops you from digging through the data until something looks exciting.` },
      { say: `That temptation is real. Look at enough numbers and some will look striking by chance alone. A written plan keeps you honest.` },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: `Write your project plan in 70 to 170 words: your question, the measure and its denominator, your sources, your comparisons with a data year, and your reader. Use any health topic you like.`,
          starter: `I will look at health.`,
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Names a measure', uses: 'prevalence|incidence|rate|percent|%|per 100,000', flags: 'i' },
            { name: 'Is about a county', uses: 'county', flags: 'i' },
            { name: 'Compares with a state or the U.S.', uses: 'state|U\\.S\\.|national', flags: 'i' },
            { name: 'Gives a data year', uses: '20\\d\\d' },
            { name: 'Names a reader', uses: 'reader|supervisor|nurse|parent|reporter|audience', flags: 'i' },
          ],
          hints: [
            `Start with the question. Then the measure, the denominator, the source, the comparisons and the reader.`,
            `Include a year like 2021 so your reader knows how fresh the data are, and name who you are writing for.`,
          ],
          solution: `My question: is adult diabetes prevalence in my county higher than in my state, and has it changed since 2019? The measure is the percent of adults with diagnosed diabetes, so the denominator is all adults in the county. I will use CDC PLACES for the county and state estimates and County Health Rankings to check the trend. I will compare my county with the state and the U.S. and note the data year of every number. Because PLACES gives model-based estimates, I will report them as estimates, not counts. My reader is the county health supervisor, who could use the page to plan a screening day.`,
          review: `Look for: one clear question, a measure with its denominator, named sources, comparisons, a data year and a named reader.`,
          after: `A plan like that is half the project. Now you only have to follow it.`,
        },
      },
      {
        note: {
          prompt: `Write down three topics you could study for this project, and the data source for each.`,
          example: `Adult smoking, from County Health Rankings. Flu shots, from my state's dashboard. Premature death, from CDC WONDER.`,
        },
      },
      { pause: PAUSE },
      { say: `Your homework is this plan, done in real life. Next time we collect the numbers and make the page take shape.` },
    ],
    recap: [
      `A project begins with a question: one measure, one place, one comparison and a year. A topic is not a question.`,
      `Know what kind of number you hold: a survey estimate, a model-based estimate, a count or a rate, and note its source and year.`,
      `Plan the comparisons (state, U.S., an earlier year), decide on age adjustment, and think about the reader.`,
      `Write the plan before you collect numbers, so you do not go fishing in the data.`,
    ],
    words: [
      { term: 'snapshot', means: 'a short report of a few numbers on one topic, with a comparison' },
      { term: 'measure', means: 'the exact quantity you report, such as prevalence of adult smoking' },
      { term: 'model-based estimate', means: 'a figure produced by a statistical model from survey data, not a direct count' },
      { term: 'data year', means: 'the year the numbers describe, which may be older than the year you read them' },
      { term: 'comparison group', means: 'the state, the nation or an earlier year that gives your number context' },
    ],
    homework: {
      deed: `Write a one-page plan for your county health snapshot`,
      how: `1. Pick a health topic and open County Health Rankings and CDC PLACES to see that your county has numbers for it. 2. Write your question in one sentence. 3. Write the measure, the denominator, the data year, your sources and the comparisons (state, U.S., earlier year). 4. Name your reader and one thing they could do with the page. Keep it to one page.`,
      link: 'https://www.countyhealthrankings.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ph301-14',
    title: 'Do it: collect, compute and chart',
    minutes: 13,
    goals: [
      `Collect numbers into a spreadsheet with their sources and years`,
      `Compute a difference, a ratio and a percent change correctly`,
      `Make an honest chart and write three findings`,
    ],
    steps: [
      {
        say: `Today you do the work. Your plan is your map. Open the data, copy numbers into a sheet and note where every number came from.`,
        board: {
          title: 'PH 301 · Lesson 14: Do the snapshot',
          lines: [
            'Copy numbers into a spreadsheet, one row each',
            'Write source, year and link beside each number',
            'Compute comparisons with formulas, not by eye',
            'Chart it plainly, then write three findings',
          ],
        },
      },
      { say: `A good sheet has columns for place, measure, value, year, source and notes. A teammate should be able to retrace every number in five minutes.` },
      { say: `Copy the number you see, not a rounded one. Round only on the final page. And write the units: percent of adults, or per 100,000 people.` },
      {
        say: `Here is a worked snapshot. These are practice numbers, not real data: adult smoking in a county, its state and the U.S.`,
        board: {
          title: 'Worked: smoking, one year',
          lines: [
            'County 18%, State 14%, U.S. 12%',
            'Difference vs state: 18 − 14 = 4 percentage points',
            'Ratio vs state: 18 ÷ 14 = 1.29, about 29% higher',
            'Earlier year: County 21% → 18%, down 3 points',
          ],
        },
      },
      { say: `Watch the words. 18 minus 14 is four percentage points. 18 over 14 is 29 percent higher. Mixing the two up is a classic error.` },
      {
        check: {
          ask: `A county's smoking rate falls from 20% to 15%. Which statement is correct?`,
          replies: [
            'It fell 5 percentage points, which is a 25% relative drop',
            'It fell 5 percent',
            'It fell 25 percentage points',
          ],
          right: 0,
          why: `20 − 15 = 5 percentage points. Relative to the starting 20%, that is 5 ÷ 20 = 25%. Saying "5 percent" blurs the two.`,
        },
      },
      {
        solve: {
          title: 'Percent change over time',
          prompt: `Adult obesity in a county was 30% in 2018 and 33% in 2022. By what percent did the rate rise, relative to 2018?`,
          answer: 10,
          tolerance: 0.1,
          unit: '%',
          hints: [
            `Relative change = (new − old) ÷ old.`,
            `(33 − 30) ÷ 30 = 3 ÷ 30.`,
          ],
          solution: `The rise is 3 percentage points. Relative to 30%, that is 3 ÷ 30 = 0.10, or a 10% increase.`,
        },
      },
      {
        solve: {
          title: 'County against the state',
          prompt: `A county's death rate is 450 per 100,000 and the state's is 380 per 100,000 (both age-adjusted). By what percent is the county's rate above the state's?`,
          answer: 18.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            `Find the difference first, then compare it with the state's rate.`,
            `450 − 380 = 70. Divide 70 by 380.`,
          ],
          solution: `Difference = 450 − 380 = 70 per 100,000. 70 ÷ 380 = 0.184, so the county rate is 18.4% above the state's.`,
        },
      },
      { say: `Keep a log of the choices you make along the way, like which year you used and why. It helps you check, and it helps others trust you.` },
      {
        say: `Rates for comparing places of different sizes, counts for plain statements. Then chart simply: one message, honest axes.`,
        board: {
          title: 'A chart that tells the truth',
          lines: [
            'Bars for comparisons, lines for change over time',
            'Bars start at zero',
            'Label units, years and source on the chart',
            'One message per chart; no 3-D, no clutter',
          ],
        },
      },
      { say: `In Sheets or Excel, select your table and choose Insert, then Chart. Give it a title that states the finding: "County smoking is above the state's."` },
      {
        check: {
          ask: `Which chart choice would mislead a reader?`,
          replies: [
            'A bar chart whose axis starts at 12% so 14% against 18% looks huge',
            'A line chart of five years of data',
            'A bar chart with a zero baseline and labeled units',
          ],
          right: 0,
          why: `A bar's length stands for its value, so cutting off the bottom exaggerates differences. Start bars at zero.`,
        },
      },
      {
        say: `Then write three findings in plain words, each with a number and a comparison, and one limit. That is the heart of your page.`,
        board: {
          title: 'Three findings and a limit',
          lines: [
            '1. County is 4 points above the state (18% vs 14%)',
            '2. It has fallen 3 points since the earlier year',
            '3. It is still 6 points above the U.S. figure',
            'Limit: self-reported survey; small gaps may not be real',
          ],
        },
      },
      { say: `Hold back the "why". Your numbers show a gap exists, not what causes it. You learned that in unit one. Say "is higher", never "because".` },
      { say: `Check your work as you go: recompute one number by hand each time, and compare it with the sheet. A single copying slip can sink a page.` },
      {
        note: {
          prompt: `Write your three findings, each with a number and a comparison, and one limit, in your own words.`,
          example: `Our county is 4 points above the state. It fell 3 points since 2018. This is a survey estimate, so small gaps may be chance.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time you become your own toughest reviewer. We check the page the way a skeptical colleague would.` },
    ],
    recap: [
      `Keep a sheet with place, measure, value, year, source and notes, so every number can be retraced.`,
      `A difference of percents is percentage points; a relative change divides the difference by the starting value. Say which one you mean.`,
      `Compare places with rates, start bars at zero, label units, years and sources, and give each chart one message.`,
      `Write three findings with numbers and comparisons, plus one limit. Do not claim a cause.`,
    ],
    words: [
      { term: 'percentage points', means: 'the plain difference between two percents' },
      { term: 'relative change', means: 'a change divided by the starting value, shown as a percent' },
      { term: 'spreadsheet formula', means: 'a rule in a cell that computes a result, so the math can be checked' },
      { term: 'baseline (chart)', means: 'the zero line from which bars should start' },
      { term: 'finding', means: 'one plain-language result, with a number and a comparison' },
    ],
    homework: {
      deed: `Collect your numbers, compute comparisons and chart one of them`,
      how: `1. Using your plan, copy your county, state and U.S. numbers into a spreadsheet with year, source and link beside each. 2. Compute the difference in percentage points and the percent change with formulas. 3. Make one bar or line chart with a zero baseline, labeled units and a title that states the finding. 4. Write three findings and one limit.`,
      link: 'https://www.cdc.gov/places/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ph301-15',
    title: 'Check and improve: errors, small numbers, readers',
    minutes: 14,
    goals: [
      `Find unfair comparisons, copying errors and small-number problems`,
      `Name a likely bias and a confounder, and write limits plainly`,
      `Get feedback from a reader and revise in the right order`,
    ],
    steps: [
      {
        say: `Good analysts check their own work harder than anyone else will. Today you test your snapshot the way a skeptical colleague would.`,
        board: {
          title: 'PH 301 · Lesson 15: Check and improve',
          lines: [
            'Re-check the numbers: sources, units, years',
            'Re-check the denominator and the comparison',
            'Look for small numbers, bias and confounding',
            'Ask a reader, then revise',
          ],
        },
      },
      { say: `First pass: arithmetic and sources. Recompute two numbers by hand. Open each source again. Do the year and the units match what you wrote?` },
      {
        say: `Second pass: apples to apples. A county number that is crude beside a state number that is age-adjusted is an unfair comparison.`,
        board: {
          title: 'Apples to apples',
          lines: [
            'Both numbers crude, or both age-adjusted',
            'Same year, same age group, same definition',
            'Same source, if you can',
            'If not, say so on the page',
          ],
        },
      },
      {
        lab: {
          title: 'Why age can fake a gap',
          at: 0,
          intro: `Come to the demonstration table. I have laid out a county and a state, and a snapshot that looks alarming. Let's check it.`,
          steps: [
            {
              do: 'Read the two crude numbers',
              see: `County: 12.1% of adults have diabetes. State: about 10.6%. On the page, the county looks 1.5 points worse.`,
            },
            {
              do: 'Split both places by age group',
              see: `Ages 18–44: 3% in both. Ages 45–64: 12% in both. Ages 65 and over: 25% in both. In every age group the rates are identical.`,
            },
            {
              do: 'Look at who lives where',
              ask: `The rates match at each age, yet the county's crude number is higher. What explains it?`,
              replies: [
                'The county’s health system is worse',
                'The county has a larger share of older adults',
                'The survey was biased',
              ],
              right: 1,
              why: `Older adults have higher diabetes rates, and the county has more of them. The age mix, not the health of anyone, makes the gap.`,
            },
            {
              do: 'Apply the state’s age mix to the county',
              see: `With the state's age shares, the county's rates give 10.6%, exactly the state's. The adjusted gap is zero.`,
            },
            {
              do: 'Choose what the page should say',
              ask: `Which sentence belongs on your snapshot?`,
              replies: [
                'The county is unhealthier than the state',
                'After adjusting for age, the county and state rates are the same',
                'Leave the comparison out',
              ],
              right: 1,
              why: `Adjusted rates compare like with like. The honest finding is that age explains the crude gap, and a page should say so.`,
            },
          ],
          record: `In your own words: how could a crude comparison on your own snapshot mislead a reader?`,
          after: `That is confounding by age, the same lesson as lesson 4. Check for it on every page you make.`,
        },
      },
      {
        say: `Third pass: small numbers. A rate built on a few cases swings wildly. One more case can look like a trend.`,
        board: {
          title: 'Small numbers',
          lines: [
            '3 cases → 5 cases is a 67% rise, but may be chance',
            'Pool several years to steady the rate',
            'Show counts beside rates',
            'Do not claim anything where data are suppressed',
          ],
        },
      },
      {
        check: {
          ask: `A small county's count goes from 3 cases to 6. How should you report it?`,
          replies: [
            'Cases doubled; call it an emergency',
            'Cases rose from 3 to 6, a small number; pool years for a steadier picture',
            'Ignore it entirely',
          ],
          right: 1,
          why: `With counts this small, chance alone can double them. Give the real counts, say they are small, and pool several years if you can.`,
        },
      },
      { say: `Fourth pass: bias and confounding, from lesson 4. Who is missing from this survey? Who answered? What else could explain the gap?` },
      {
        say: `Write your limits plainly, so a reader knows how far to trust the numbers. Limits do not weaken a page. They make it believable.`,
        board: {
          title: 'Writing limits',
          lines: [
            'Self-reported: people may under- or over-report',
            'Estimates, not counts, with a margin of error',
            'County and state differ in age and income',
            'Shows a gap, not a cause',
          ],
        },
      },
      {
        check: {
          ask: `Which line is a good limits statement for a snapshot?`,
          replies: [
            'These data are perfect',
            'These are model-based estimates from a survey, so small differences may not be real',
            'Our county has a problem and nobody cares',
          ],
          right: 1,
          why: `It says what kind of number this is and what that means for reading small gaps. That is what a limit is for.`,
        },
      },
      {
        solve: {
          title: 'The crude rate',
          prompt: `A county has 40,000 adults under 45 with 2% diabetes, and 20,000 adults aged 45 and over with 15% diabetes. What is the county's crude prevalence?`,
          answer: 6.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            `Count the people with diabetes in each age group, then add them.`,
            `40,000 × 0.02 = 800 and 20,000 × 0.15 = 3,000. Divide the total by 60,000.`,
          ],
          solution: `800 + 3,000 = 3,800 adults with diabetes. 3,800 ÷ 60,000 = 0.0633, or 6.3%.`,
        },
      },
      {
        solve: {
          title: 'The adjusted rate',
          prompt: `Using the same age-group rates (2% and 15%), adjust to a standard population that is half under 45 and half 45 and over. What is the age-adjusted prevalence?`,
          answer: 8.5,
          tolerance: 0.05,
          unit: '%',
          hints: [
            `Weight each age group's rate by its share of the standard: half each.`,
            `0.5 × 2% + 0.5 × 15%.`,
          ],
          solution: `0.5 × 2% = 1.0% and 0.5 × 15% = 7.5%. The sum is 8.5%. The crude 6.3% was lower because this county is younger than the standard.`,
          after: `Same county, two honest numbers. The one you quote depends on the comparison you make.`,
        },
      },
      { say: `Fifth pass: a reader. Hand the draft to a friend or relative and ask three questions: what is the main message, what is unclear, what would you do?` },
      { say: `Do not explain while they read. If they misread it, your page has a problem, not them. Note exactly where they hesitated.` },
      { say: `Revise in order: fix errors, fix unfair comparisons, add missing limits, then cut anything that did not help the reader. A shorter page often wins.` },
      { say: `Be kind to yourself here. Every analyst's first draft has mistakes in it. Finding them yourself is the sign of good work, not bad work.` },
      { say: `Keep your first draft. When feedback changes the page, you can see what improved, and you can undo what did not.` },
      {
        explain: {
          ask: `In your own words: describe the passes you will make over your snapshot before you show it to anyone.`,
          look: ['numbers', 'denominator', 'small', 'limits', 'reader'],
          model: `I will recheck the numbers and sources, make sure the comparison is fair, watch for small counts, write the limits plainly, and then ask a reader what they understood and revise.`,
        },
      },
      { pause: PAUSE },
      { say: `Next time we finish: the page, a résumé line, and the story you tell about it.` },
    ],
    recap: [
      `Check in passes: numbers and sources, then fair comparisons, then small numbers, then bias and limits, then a reader.`,
      `Compare crude with crude or adjusted with adjusted. Age alone can create a gap between places.`,
      `With small counts, give the real counts, say they are small, and pool years. Do not call a doubling of 3 to 6 an emergency.`,
      `State your limits plainly; revise in the order of errors, unfairness, limits, and cuts. Keep your first draft.`,
    ],
    words: [
      { term: 'unfair comparison', means: 'comparing two numbers that were measured or adjusted differently' },
      { term: 'small numbers', means: 'counts so low that chance alone can move a rate a lot' },
      { term: 'pooling', means: 'combining several years or places so a rate rests on more cases' },
      { term: 'limits', means: 'the plain statement of what the data cannot show' },
      { term: 'peer review', means: 'having someone else check your work before it is shared' },
    ],
    homework: {
      deed: `Check your snapshot in five passes and have a reader review it`,
      how: `1. Recompute two numbers by hand and reopen each source. 2. Confirm county and state values are both crude or both age-adjusted, and the same year. 3. Write two or three limits in plain words. 4. Give your draft to someone and ask: main message, what is unclear, what would you do? 5. Revise and keep both drafts.`,
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ph301-16',
    title: 'Finish and show it: your page, résumé and story',
    minutes: 13,
    goals: [
      `Finish a one-page snapshot with a headline, a chart, findings and limits`,
      `Write a résumé line that honestly says what you did`,
      `Tell the project in sixty seconds and name your next steps`,
    ],
    steps: [
      {
        say: `Today you finish. A project nobody sees is half done. We make the page, then turn it into a résumé line and a short story you can tell.`,
        board: {
          title: 'PH 301 · Lesson 16: Finish and show',
          lines: [
            'The page: headline, chart, findings, limits',
            'The résumé line: action, tool, result',
            'The 60-second story: situation, task, action, result',
            'Next steps in public health',
          ],
        },
      },
      {
        say: `A one-page snapshot follows a fixed order. The reader meets the headline first and can stop there and still get the point.`,
        board: {
          title: 'The one-page snapshot',
          lines: [
            'A headline that states the finding',
            'One chart, labeled with years and sources',
            'Three findings with numbers, and one limit',
            'What this could mean, and who to ask',
            'Sources, data years, your name and the date',
          ],
        },
      },
      { say: `Write the headline last, as a sentence with a verb: "Adult smoking in our county is 4 points above the state." "Smoking Data" says nothing.` },
      { say: `Check the page against your plan from lesson 13. Does it answer the question you wrote? If it drifted, fix the page, or change the question honestly.` },
      { say: `Save it as a PDF and keep the spreadsheet beside it, so a reviewer can see your numbers. Yours holds no personal data, so it is safe to share.` },
      {
        check: {
          ask: `Which is the best headline for the page?`,
          replies: [
            'Smoking Statistics',
            'Adult smoking in our county is 4 percentage points above the state average',
            'A report on health',
          ],
          right: 1,
          why: `It states the finding with a number and a comparison. A reader who sees only the headline still learns the result.`,
        },
      },
      {
        say: `Now the résumé. A good line says what you did, with what tools, and what came of it. Honesty matters: describe only what you really did.`,
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: compared, analyzed, wrote',
            'Name the tools: Google Sheets, CDC PLACES',
            'Give the scale or result: one page, three comparisons',
            'Call it a personal project, not a job',
          ],
        },
      },
      { say: `Example: "Compared county adult smoking with state and U.S. rates using CDC PLACES and Google Sheets; wrote a one-page brief with a chart and limits."` },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: `Write one résumé bullet of 20 to 70 words about your snapshot. Start with a verb, name your spreadsheet tool and at least one data source, and say what you produced. Do not call yourself an expert.`,
          starter: `Passionate expert in public health data.`,
          tests: [
            { name: '20 to 70 words', words: [20, 70] },
            { name: 'Uses an action verb', uses: 'compared|analyzed|calculated|wrote|built|created', flags: 'i' },
            { name: 'Names a spreadsheet tool', uses: 'Sheets|Excel|spreadsheet', flags: 'i' },
            { name: 'Names a data source', uses: 'CDC|County Health Rankings|Census|state health', flags: 'i' },
            { name: 'Says what was produced', uses: 'one-page|brief|chart|report|snapshot', flags: 'i' },
            { name: 'Makes no inflated claim', lacks: 'expert|guru|world-class|passionate', flags: 'i' },
          ],
          hints: [
            `Open with a verb such as "Compared" or "Analyzed", then what, with which tools, and what you produced.`,
            `Name a spreadsheet (Google Sheets or Excel), a real source like CDC PLACES, and the product, like a one-page brief with a chart.`,
          ],
          solution: `Compared county adult diabetes prevalence with state and U.S. rates using CDC PLACES and County Health Rankings data in Google Sheets; checked age-adjusted figures and wrote a one-page brief with a chart and stated limits.`,
          review: `Look for: an action verb, the tools and sources named, a clear product and honest wording with no inflated claims.`,
          after: `Specific, modest and true. An employer reads that line and knows exactly what you can do.`,
        },
      },
      {
        say: `In an interview, tell the project as a story: the situation, your task, what you did and the result. Sixty seconds, no more.`,
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: I wanted to know how my county compares',
            'Task: one measure, three comparisons',
            'Action: pulled data, checked age, wrote limits',
            'Result: a one-page brief a reader could use',
          ],
        },
      },
      { say: `End with what you learned. "I learned that crude rates can mislead" shows more insight than a technical term. Interviewers remember lessons.` },
      {
        check: {
          ask: `An interviewer asks about a limitation of your snapshot. What is the best answer?`,
          replies: [
            'There are none',
            'I would rather not say',
            'The data were model-based estimates, so I said so and did not read much into small gaps',
          ],
          right: 2,
          why: `Naming a real limit and how you handled it shows judgment. Claiming perfection, or dodging, suggests you did not check.`,
        },
      },
      {
        say: `Where next? Epidemiology has many roads. Here are a few, each with a real, mostly free place to begin.`,
        board: {
          title: 'What to learn next',
          lines: [
            'TRAIN: a free catalog of public health courses',
            'Free tools: R, and CDC’s Epi Info',
            'Entry roles: health department or hospital data work',
            'Graduate: an MPH from a CEPH-accredited school',
            'Groups: CSTE and APHA, public health associations',
          ],
        },
      },
      { say: `Many epidemiologists hold a master's degree, often an MPH. Some roles begin with a bachelor's and strong data skills. Read real job postings to see.` },
      { say: `Keep the snapshot in a portfolio folder with the PDF, the spreadsheet and a short description. Show it to a mentor, a teacher or a recruiter.` },
      {
        note: {
          prompt: `Write the 60-second story of your project in four sentences, in your own words.`,
          example: `I wanted to see how my county compares. I chose adult smoking and pulled three comparisons. I checked age and wrote limits. The result was a one-page brief.`,
        },
      },
      { pause: PAUSE },
      { say: `You began this class counting cases. You finish able to find, compare, check and tell. That is epidemiology, and now you have shown it.` },
    ],
    recap: [
      `A snapshot page has a headline that states the finding, one labeled chart, three findings with numbers, one limit, and sources with data years.`,
      `A résumé line starts with a verb, names the tools and sources, says what was produced and claims nothing you did not do.`,
      `Tell the project in sixty seconds: situation, task, action, result, and what you learned. Name a real limitation honestly.`,
      `Keep the PDF, the spreadsheet and a short description in a portfolio. Next steps include free courses, free tools and an MPH.`,
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your finished work that you can show to others' },
      { term: 'headline', means: 'the title that states the finding in a sentence' },
      { term: 'STAR story', means: 'a short account: situation, task, action, result' },
      { term: 'MPH', means: 'Master of Public Health, a common graduate degree for epidemiologists' },
      { term: 'Epi Info', means: 'free CDC software for entering and analyzing public health data' },
    ],
    homework: {
      deed: `Finish the snapshot as a PDF, write your résumé line and share it`,
      how: `1. Revise your page: a headline sentence, one labeled chart, three findings, one limit, sources and data years. 2. Save it as a PDF and keep the spreadsheet. 3. Write one résumé line and a four-sentence 60-second story. 4. Send the PDF to one real person (a teacher, mentor or friend) with two sentences about what you did. Keep it in a portfolio folder.`,
    },
  },
];

export const EXAM = [
  {
    ask: 'A town of 2,000 people has 100 people with diabetes on January 1. During the year 38 more develop it. What is the incidence proportion?',
    replies: ['38 ÷ 2,000 = 1.9%', '38 ÷ 1,900 = 2%', '138 ÷ 2,000 = 6.9%', '100 ÷ 2,000 = 5%'],
    right: 1,
    why: 'The 100 already ill are not at risk, so the denominator is 1,900. 38 ÷ 1,900 = 2%. 138 ÷ 2,000 would be prevalence at year end, and 100 ÷ 2,000 prevalence at the start.',
  },
  {
    ask: 'A new drug lets people with a chronic illness live much longer, but does not cure them. What happens to the illness’s prevalence, if new cases stay the same?',
    replies: ['It falls', 'It stays the same', 'It cannot be known', 'It rises'],
    right: 3,
    why: 'Prevalence is roughly incidence times duration. Same inflow, longer duration: the tub fills higher.',
  },
  {
    ask: 'In a cohort study, 40 of 400 exposed people and 10 of 500 unexposed people develop a disease. What is the relative risk?',
    replies: ['5', '10', '4', '2'],
    right: 0,
    why: 'Exposed risk: 40 ÷ 400 = 0.10. Unexposed risk: 10 ÷ 500 = 0.02. RR = 0.10 ÷ 0.02 = 5.',
  },
  {
    ask: 'A case-control study has 50 exposed cases, 50 unexposed cases, 20 exposed controls and 80 unexposed controls. What is the odds ratio?',
    replies: ['2.5', '5', '1', '4'],
    right: 3,
    why: 'OR = (a × d) ÷ (b × c) = (50 × 80) ÷ (20 × 50) = 4,000 ÷ 1,000 = 4. Here a = exposed cases, b = exposed controls, c = unexposed cases, d = unexposed controls.',
  },
  {
    ask: 'Which design is best for testing a new treatment when it is ethical to assign it?',
    replies: ['A randomized controlled trial', 'A case-control study', 'A cross-sectional survey', 'A line list'],
    right: 0,
    why: 'Randomization tends to balance the groups on everything, measured or not. That is why a trial is the strongest design for a treatment.',
  },
  {
    ask: 'Twelve people become sick after a banquet. Which comes first in an investigation?',
    replies: [
      'Close every restaurant in town',
      'Test every dish in the kitchen',
      'Verify the diagnosis and write a case definition',
      'Announce the cause to the press',
    ],
    right: 2,
    why: 'Confirm that the illness is real and what it is, and define who counts as a case. Then you find cases and describe them. Control is quick, but not blind.',
  },
  {
    ask: 'An epidemic curve shows three waves of cases, each larger than the last, about a week apart. What does this suggest?',
    replies: [
      'A single meal',
      'Spread from person to person',
      'A reporting error',
      'Nothing; curves do not show spread',
    ],
    right: 1,
    why: 'Repeating waves one incubation period apart mean each wave of cases infects the next. A single meal gives one peak.',
  },
  {
    ask: 'Of 50 guests who ate the casserole, 20 became ill. Of 30 who did not, 3 became ill. What are the attack rates?',
    replies: ['40% and 10%', '20% and 3%', '40% and 6%', '67% and 10%'],
    right: 0,
    why: 'Attack rate = ill ÷ exposed. Ate: 20 ÷ 50 = 40%. Did not eat: 3 ÷ 30 = 10%. The ratio of 4 points at the casserole.',
  },
  {
    ask: 'A study of nurses finds they have less heart disease than the general public. Why might this be biased?',
    replies: [
      'Nurses are paid too much',
      'The sample is too big',
      'People healthy enough to work are healthier than the general public',
      'Heart disease cannot be studied in workers',
    ],
    right: 2,
    why: 'That is the healthy worker effect, a selection bias. The sick often leave work, so the working are healthier than everyone.',
  },
  {
    ask: 'Drinkers of green tea seem to live longer. Wealth is tied to both tea drinking and long life. What is wealth here?',
    replies: ['A mediator', 'A confounder', 'The outcome', 'A placebo'],
    right: 1,
    why: 'It is tied to the exposure and the outcome, and the tea does not cause wealth. Stratifying by wealth, or adjusting for it, would help.',
  },
  {
    ask: `Town A has a crude death rate of 10 per 1,000 and Town B has 7 per 1,000. A has far more older residents. Which comparison is fairest?`,
    replies: ['Compare the total deaths', 'Compare the crude rates', 'Compare age-adjusted rates', 'Compare the number of hospitals'],
    right: 2,
    why: `Age differs, and age drives death rates. Age-adjusted rates put both towns on the same age footing, so the comparison is fair.`,
  },
  {
    ask: `A treatment lowers the risk of an event from 6 in 100 to 4 in 100. What is the number needed to treat?`,
    replies: ['2', '50', '33', '20'],
    right: 1,
    why: `The risk difference is 2 in 100, or 0.02. NNT = 1 ÷ 0.02 = 50. About 50 people must be treated for one to benefit.`,
  },
  {
    ask: `In a cohort, 70% of exposed people and 50% of unexposed people become ill. How do the risk ratio and the odds ratio compare?`,
    replies: [
      'They are equal, both 1.4',
      'The odds ratio is smaller than the risk ratio',
      'The odds ratio equals the risk difference',
      'The odds ratio is about 2.3, farther from 1 than the risk ratio of 1.4',
    ],
    right: 3,
    why: `Risk ratio = 0.7 ÷ 0.5 = 1.4. Odds ratio = (0.7 ÷ 0.3) ÷ (0.5 ÷ 0.5) ≈ 2.3. With a common outcome the odds ratio overstates the risk ratio.`,
  },
  {
    ask: `A test is 95% sensitive and 95% specific and is used to screen people among whom 1% have the disease. About what share of positives are truly ill?`,
    replies: ['About 16%', 'About 50%', 'About 95%', 'About 5%'],
    right: 0,
    why: `Per 10,000 people: 95 true positives and about 495 false positives. 95 ÷ 590 is roughly 16%. Rare disease means many false alarms.`,
  },
  {
    ask: `In an outbreak from one shared meal, illness began between 4 and 10 hours afterward. What does that most suggest?`,
    replies: [
      'A germ with an incubation of about a week',
      'A virus spreading person to person over weeks',
      'A toxin or other fast-acting agent in the meal',
      'Water contaminated months ago',
    ],
    right: 2,
    why: `A short incubation points to a toxin already in the food or a fast-acting germ. A week-long incubation cannot fit a window of hours.`,
  },
  {
    ask: `You are emailing a line list to a colleague at another health department. Which version is appropriate?`,
    replies: [
      'Case IDs, ages, counties and onset dates, with no names',
      'Full names and home addresses of every case',
      'Only the names of the cases',
      'Photos of the interview forms',
    ],
    right: 0,
    why: `Share the minimum needed to do the work. IDs, ages, counties and dates are enough; names and addresses stay in a locked file.`,
  },
  {
    ask: `Weekly flu-like visits read 80, 85, 90 and then 40 for the newest week, which is still being reported. What is the best reading?`,
    replies: [
      'The outbreak ended abruptly',
      'Visits halved because of a new vaccine',
      'The baseline must be wrong',
      'The newest week is probably incomplete, so wait before concluding',
    ],
    right: 3,
    why: `Reports arrive late, so the newest week is usually undercounted. Judge the trend from complete weeks and flag the latest as provisional.`,
  },
  {
    ask: `A classmate was exposed to measles, is not immune and has no symptoms. What is the correct word for keeping her home?`,
    replies: ['Isolation', 'Quarantine', 'Screening', 'Surveillance'],
    right: 1,
    why: `Quarantine keeps away people who were exposed and might become ill. Isolation is for people who are already sick.`,
  },
  {
    ask: `Which line belongs in a public notice about an outbreak?`,
    replies: [
      'The restaurant was careless and should be punished',
      'The names of the ill children so people can send cards',
      'A plain statement of what is not yet known and when you will update',
      'Only the number of cases, with no population',
    ],
    right: 2,
    why: `A good notice admits what is unknown and promises an update. It never blames, names patients or gives a count without its base.`,
  },
  {
    ask: `Your snapshot shows a county count that went from 2 cases to 3, a 50% jump. How should you report it?`,
    replies: [
      'Cases jumped 50%; call it a crisis',
      'Give the counts, say they are small, and consider pooling years',
      'Delete the measure and hide the data',
      'Compare it with another county that has 300 cases',
    ],
    right: 1,
    why: `With counts this small, chance alone can produce a 50% change. Report the real numbers, say they are small, and pool years for steadier rates.`,
  },
];
