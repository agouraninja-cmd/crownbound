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
];
