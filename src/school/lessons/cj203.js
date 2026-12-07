// CJ 203 — Corrections & Rehabilitation. Professor Renata Ostrowski, the Crime
// Scene Room (the Agora, Highstrand Commons). Why we punish, jails and prisons
// and daily life inside, probation, parole and release, and what the research
// says reduces reoffending. Stations: 0 the demonstration table (sentencing
// sheets, the intake and classification desk, the probation file, in this class),
// 1 the staged scene (Dale), 2 the evidence bench (Imani: the case files of
// three clients). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cj203-1',
    title: 'Why we punish: four purposes',
    minutes: 12,
    goals: [
      'Name the four classic purposes of punishment and what each looks at',
      'Match a real sentencing reason to its purpose',
      'Say what each purpose can and cannot do',
    ],
    steps: [
      {
        say: 'Welcome to Corrections. In CJ 101 you met it as the third part of the system. This class is about what happens after the sentence is read.',
        board: {
          title: 'CJ 203 · Lesson 1: Why we punish',
          lines: [
            'Retribution: the person deserves it',
            'Deterrence: scare off this person, and everyone else',
            'Incapacitation: he cannot offend while held',
            'Rehabilitation: change the person',
          ],
        },
      },
      { say: 'I made arrests for twenty years. Some of the same names came back. That made me ask what the back end of the system is actually for.' },
      { say: 'Start with a plain question. What is a sentence for? There are four classic answers, and they pull in different directions.' },
      {
        say: 'First, retribution. The person did wrong, so he deserves a penalty that fits it. It looks backward at the deed, not forward.',
        board: {
          title: 'Retribution',
          lines: [
            'Looks backward: what did he do?',
            'The penalty should fit the crime: proportionality',
            'Not revenge: it is limited to what is deserved',
            'Cannot do: make anyone safer or any better',
          ],
        },
      },
      {
        say: 'Second, deterrence. It looks forward. Specific deterrence aims at this person: do not do it again. General deterrence aims at everyone watching.',
        board: {
          title: 'Deterrence',
          lines: [
            'Specific: this person, after the sentence',
            'General: the public, who see the penalty',
            'Works through fear of the cost of getting caught',
            'Assumes a person weighs costs before acting',
          ],
        },
      },
      { say: 'Here is what decades of research keep finding. The odds of being caught deter far more than the length of the sentence. Certainty beats severity.' },
      {
        check: {
          ask: 'A town adds ten years to the penalty for shoplifting but hires no more officers. Few thieves are caught. What does the research predict?',
          replies: [
            'Large drop in shoplifting, since the penalty is now so severe',
            'Shoplifters will switch to a violent crime',
            'Little change, because most thieves do not expect to be caught',
            'Fewer arrests, since officers will let the thieves go',
          ],
          right: 2,
          why: 'A heavy penalty only deters if a person expects to face it. When the odds of being caught stay low, a longer sentence adds very little deterrence.',
        },
      },
      {
        say: 'Third, incapacitation. A person in custody cannot burgle your house. It works while he is held, and it needs no theory of why he offended.',
        board: {
          title: 'Incapacitation',
          lines: [
            'Works only while he is held',
            'Best for a few people who offend very often',
            'Limits: others may take his place in a drug market',
            'Limits: most people age out of crime, so late years buy little',
          ],
        },
      },
      { say: 'Fourth, rehabilitation: treatment, schooling, job skills. Change the person so he does not return. It is a bet on change.' },
      { say: 'Rehabilitation had a rough history. A 1974 review was read as "nothing works," and the idea fell from favor. Later research found some things do.' },
      { say: 'There is also a fifth voice. Restoration repairs the harm to the victim and community: restitution, or meeting the person who was hurt.' },
      {
        check: {
          ask: 'A judge orders a man who stole $8,000 from his employer to repay it and to meet the owner. Which purpose is most in view?',
          replies: [
            'Retribution',
            'General deterrence',
            'Incapacitation',
            'Restoration',
          ],
          right: 3,
          why: 'Repaying the victim and facing him is about repairing harm. Other purposes may be in the sentence too, but this part of it is restoration.',
        },
      },
      { say: 'Real sentences mix them. Federal law lists several side by side: just punishment, deterrence, public safety, treatment. Judges set the weights.' },
      { say: 'Why does it matter? Because the purpose decides the policy. If it is retribution, you count years. If it is rehabilitation, you count change.' },
      { say: 'Come to the demonstration table. Three sentencing sheets are laid out, with the judge\'s reasons. Hear the purpose behind the words.' },
      {
        lab: {
          title: 'Reading the judge\'s reasons',
          at: 0,
          intro: 'Come over to the demonstration table. Sentencing sheets, each with the judge\'s reasons written out. Tell me which purpose each one shows.',
          steps: [
            {
              do: 'Read the three sheets',
              see: 'Sheet A is for a seller of fentanyl pills. Sheet B is for a 58-year-old who robbed four banks. Sheet C is for a young man who stole a car, with drug treatment ordered. Each has a short paragraph of the judge\'s reasons.',
            },
            {
              do: 'Read Sheet A\'s reasons',
              ask: 'The judge writes: "The public must know that selling these pills carries a heavy price." Which purpose?',
              replies: ['General deterrence', 'Rehabilitation', 'Restoration', 'Specific deterrence'],
              right: 0,
              why: 'The message is aimed at the public, at others who might sell. That is general deterrence. Specific deterrence would be about this one seller.',
            },
            {
              do: 'Read Sheet B\'s reasons',
              ask: 'The judge writes: "Four robberies in a year. He will be held until he is 66." Which purpose leads here?',
              replies: ['Rehabilitation', 'Incapacitation', 'Restoration'],
              right: 1,
              why: 'Holding a repeat offender off the street for years is incapacitation. A fair question to ask is what his risk will be at 66, since most people slow down by then.',
            },
            {
              do: 'Read Sheet C\'s reasons',
              ask: 'The judge writes: "Eighteen months of treatment and job training in place of prison." Which purpose?',
              replies: ['Retribution', 'General deterrence', 'Incapacitation', 'Rehabilitation'],
              right: 3,
              why: 'Treatment and training aim to change the person so he does not return. That is rehabilitation, a bet on forward-looking change.',
            },
            {
              do: 'Weigh the sheets',
              ask: 'A judge says, "The penalty must match how serious the harm was." Which purpose?',
              replies: ['Retribution', 'Rehabilitation', 'Incapacitation'],
              right: 0,
              why: 'Matching the penalty to the seriousness of the wrong is proportionality, the heart of retribution. It looks at the past act, not the future.',
            },
          ],
          record: 'In your own words: which purpose would you weight most for a first-time shoplifter, and why?',
          after: 'Good ear. You will hear these four in every sentencing hearing you ever sit in on.',
        },
      },
      {
        explain: {
          ask: 'Pick one of the four purposes. In your own words, say what it aims at and one thing it cannot do.',
          look: ['aims', 'cannot', 'limit', 'deserve', 'deter', 'change', 'held'],
          model: 'Incapacitation aims to stop crime by holding the person, but it only works while he is held and does nothing to change him. Deterrence needs people to expect to be caught. Rehabilitation needs real programs. Retribution makes no one safer by itself.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we go inside: jails, prisons, and what a day looks like behind the walls.' },
    ],
    recap: [
      'The four classic purposes are retribution, deterrence, incapacitation and rehabilitation. Restoration is a fifth, about repairing harm.',
      'Retribution looks backward at the deed. The others look forward at what will happen next.',
      'Research finds the certainty of being caught deters more than the length of a sentence.',
      'Real sentences mix purposes, and which one is weighted most changes the policy.',
    ],
    words: [
      { term: 'retribution', means: 'punishment because the person deserves it' },
      { term: 'deterrence', means: 'punishment meant to discourage crime, by this person or by others' },
      { term: 'incapacitation', means: 'preventing crime by holding the person where he cannot commit it' },
      { term: 'rehabilitation', means: 'helping the person change so he does not offend again' },
      { term: 'proportionality', means: 'the idea that a penalty should fit the seriousness of the crime' },
      { term: 'restitution', means: 'payment from an offender to repair a victim\'s loss' },
    ],
    homework: {
      deed: 'Find a real sentencing story and label its purposes',
      how: 'Search local news for a recent sentencing and find what the judge or prosecutor said about why. Copy two quotes. Next to each, write which purpose it shows: retribution, deterrence, incapacitation, rehabilitation or restoration. Note any purpose the judge did not mention.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cj203-2',
    title: 'Jails, prisons and daily life inside',
    minutes: 13,
    goals: [
      'Tell a jail from a prison by who runs it and who is held there',
      'Explain classification and the security levels',
      'Describe a typical day inside and the rights a person keeps',
    ],
    steps: [
      {
        say: 'Today we go inside. Most people never see the inside of a jail or prison. I have, and the first lesson is that they are different places.',
        board: {
          title: 'CJ 203 · Lesson 2: Jails and prisons',
          lines: [
            'Jail or prison: who runs it, who is held',
            'Intake and classification',
            'Security levels',
            'A day inside, and the rights kept',
          ],
        },
      },
      {
        say: 'A jail is local, run by a county sheriff or a city. A prison is run by a state or the federal government, for sentences over about a year.',
        board: {
          title: 'Jail and prison',
          lines: [
            'JAIL: county or city; arrested, waiting, or short sentences',
            '  (usually under a year)',
            'PRISON: state or federal; sentences over a year',
            'Federal prisons: Bureau of Prisons',
          ],
        },
      },
      { say: 'Here is the surprise. Most people in a jail on a given day have not been convicted. They are waiting for trial, often unable to make bail.' },
      { say: 'And jails turn over fast. People come in and out all week. A jail can hold a few hundred people on one day and process many thousands in a year.' },
      {
        check: {
          ask: 'A man is arrested Friday and cannot make bail. Where does he wait for trial?',
          replies: [
            'A state prison',
            'The county jail',
            'A federal penitentiary',
            'The police station, until trial',
          ],
          right: 1,
          why: 'Pretrial detainees are held in the local jail. A prison is for people already convicted and sentenced to more than about a year.',
        },
      },
      { say: 'Here is a formula for the churn. People held on an average day = admissions per year × average stay in days ÷ 365.' },
      {
        solve: {
          title: 'How full is the jail on an average day?',
          prompt: 'A county jail books 7,300 people a year. The average stay is 18 days. About how many people are in the jail on an average day?',
          answer: 360,
          tolerance: 2,
          unit: 'people',
          hints: [
            'Average daily population = admissions × average stay ÷ 365.',
            '7,300 × 18 = 131,400. Now divide by 365.',
          ],
          solution: 'Admissions × stay = 7,300 × 18 = 131,400 person-days a year. Divide by 365 days: 131,400 ÷ 365 = 360 people on an average day.',
          after: 'Three hundred sixty beds filled on a given day, though seven thousand people passed through. Short stays shape everything about a jail.',
        },
      },
      {
        say: 'On arrival a person is booked, searched and screened for health. Then comes classification: a decision about where he can be housed safely.',
        board: {
          title: 'Intake and classification',
          lines: [
            'Booking: identity, fingerprints, photo, property inventory',
            'Search and medical and mental health screening',
            'Classification: risk to others, risk to himself',
            'Separation: keep enemies and co-defendants apart',
            'Vulnerable people may need protection',
          ],
        },
      },
      {
        say: 'Prisons sort people by security level. The labels vary by state, but the idea is the same: more risk, more controls.',
        board: {
          title: 'Security levels',
          lines: [
            'Minimum: dorms, little fence, low escape risk',
            'Medium: fenced, cells, more control',
            'Maximum or high: cells, tight movement, towers',
            'Federal: minimum, low, medium, high, plus special units',
          ],
        },
      },
      {
        check: {
          ask: 'What most decides a person\'s security level in a prison system?',
          replies: [
            'The length of his name on the list',
            'The risk he poses: violence, escape, record, remaining sentence',
            'How much his family can pay',
            'How famous his crime was',
          ],
          right: 1,
          why: 'Classification weighs risk: past violence, escape history, the sentence left to serve, and behavior inside. The aim is safety, for him and for others.',
        },
      },
      { say: 'Now the day. It is built around counts. Staff count everyone several times a day. Every other routine bends around making the counts come out right.' },
      {
        say: 'A day varies by place, but it looks something like this.',
        board: {
          title: 'A day inside (typical, varies)',
          lines: [
            'Early count, then breakfast',
            'Work, school or programs in the morning',
            'Midday count and meal',
            'Afternoon work or programs, then recreation',
            'Evening count, then locked down for the night',
          ],
        },
      },
      { say: 'The Constitution does not stop at the gate, though it is narrower inside. The Eighth Amendment bans cruel and unusual punishment, conditions included.' },
      { say: 'In Estelle v. Gamble (1976) the Supreme Court held that deliberate indifference to a prisoner\'s serious medical needs is unconstitutional.' },
      { say: 'Congress passed the Prison Rape Elimination Act in 2003. It sets national standards to prevent, detect and respond to sexual abuse in custody.' },
      { say: 'One more practice: restrictive housing, or solitary. Long isolation is tied to serious mental harm, and many systems now limit it.' },
      {
        lab: {
          title: 'The intake desk',
          at: 0,
          intro: 'Come over to the demonstration table. This is a model intake desk with screening forms. Each new arrival needs a decision, and you will make it.',
          steps: [
            {
              do: 'Look at the intake forms',
              see: 'A booking sheet, a medical screening form with boxes for medications and withdrawal, a classification worksheet with rows for charge, record, and risk to self, and a tray of wristbands.',
            },
            {
              do: 'Screen a first-timer',
              ask: 'A 22-year-old, no record, arrested for trespass, scared and quiet. Where should classification start him?',
              replies: [
                'Maximum security, to teach him a lesson',
                'Lowest custody level that fits, with a check for vulnerability',
                'Isolation, so no one can reach him',
              ],
              right: 1,
              why: 'Classification follows risk, not punishment. Low record and low charge mean a low custody level, with a check for whether he needs protection.',
            },
            {
              do: 'Screen for medical risk',
              ask: 'A new arrival is shaking and sweating and says he drinks a fifth of liquor a day. What is the priority?',
              replies: [
                'Medical evaluation now: alcohol withdrawal can be deadly',
                'Process him last, since he is not a danger',
                'Book him in a regular cell and check at count',
              ],
              right: 0,
              why: 'Severe alcohol withdrawal can cause seizures and death. Because of the duty set out in Estelle, serious medical needs must be met, and screening at intake exists to find them.',
            },
            {
              do: 'Separate two arrivals',
              ask: 'Two co-defendants in one case arrive together. What does classification do?',
              replies: [
                'Cell them together, since they know each other',
                'Release one, to keep the numbers down',
                'Keep them apart so they cannot coordinate or hurt each other',
              ],
              right: 2,
              why: 'Co-defendants are separated to protect the case and prevent pressure or violence between them. Keeping people apart is a routine classification decision.',
            },
          ],
          record: 'In your own words: why is intake the most important hour of a person\'s time in custody?',
          after: 'Good. A few forms and a nurse\'s eye at intake can prevent a death. Every system depends on this hour.',
        },
      },
      {
        note: {
          prompt: 'If you ran a jail\'s intake desk, what are the first three things you would want to know about each new arrival?',
          example: 'Is he hurt or sick? Is he a danger to himself? Who must be kept away from him?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what happens when a sentence is served in the community, and how people come home.' },
    ],
    recap: [
      'Jails are local and hold people awaiting trial or serving short terms. Prisons are state or federal and hold people serving longer sentences.',
      'Classification sorts people by risk, and prisons use security levels from minimum to maximum.',
      'A day inside is organized around counts, work, programs, meals and lockdown.',
      'Prisoners keep some constitutional rights, such as protection from cruel and unusual punishment and a right to care for serious medical needs.',
    ],
    words: [
      { term: 'jail', means: 'a local facility for people awaiting trial or serving short sentences' },
      { term: 'prison', means: 'a state or federal facility for sentences of more than about a year' },
      { term: 'classification', means: 'deciding a person\'s custody level and housing by his risk' },
      { term: 'count', means: 'the regular head count of everyone in custody' },
      { term: 'restrictive housing', means: 'keeping a person alone in a cell most of the day; solitary' },
      { term: 'deliberate indifference', means: 'knowing of a serious need and ignoring it; the Eighth Amendment test' },
    ],
    homework: {
      deed: 'Read your county jail\'s public handbook and population',
      how: 'Find your county sheriff\'s website. Look for the jail\'s inmate handbook and any posted daily population. Write down the visiting rules, the cost of a phone call if listed, and the number held. Compare it to the jail\'s listed capacity if you can find it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cj203-3',
    title: 'Probation, parole and release',
    minutes: 13,
    goals: [
      'Tell probation from parole',
      'Explain conditions, technical violations and revocation',
      'Calculate a release date from a sentence and the rules of release',
    ],
    steps: [
      {
        say: 'Most people under correctional control are not behind walls. They are at home or at work, and they check in. That is today.',
        board: {
          title: 'CJ 203 · Lesson 3: In the community',
          lines: [
            'Probation: a sentence served in the community',
            'Parole: early release from prison, supervised',
            'Conditions, violations and revocation',
            'Release dates and the first weeks home',
          ],
        },
      },
      { say: 'In round numbers, about twice as many people are on probation or parole as are locked up. Community supervision is the largest part of corrections.' },
      {
        say: 'Probation is a sentence. A judge says: serve it in the community, under supervision, with rules. Break them, and the original sentence can come back.',
        board: {
          title: 'Probation',
          lines: [
            'A sentence, ordered by the judge, often in place of prison',
            'Supervised by a probation officer (PO)',
            'Rules: general for everyone, special for the person',
            'Break the rules: warning, more conditions, or revocation',
          ],
        },
      },
      {
        say: 'Parole is different. A person serves part of a prison term, then is released early under supervision. It is release from prison, not a substitute.',
        board: {
          title: 'Parole',
          lines: [
            'Early release from prison, supervised in the community',
            'Discretionary: a parole board decides',
            'Mandatory: release at a fixed point after credits',
            'Federal: parole ended; "supervised release" follows prison',
          ],
        },
      },
      {
        check: {
          ask: 'A judge sentences a first offender to three years of supervision at home, with no prison time. Is this probation or parole?',
          replies: [
            'Parole, since he is supervised',
            'Probation, since it is the sentence itself',
            'Neither: only prison counts as a sentence',
            'Parole, since a judge ordered it',
          ],
          right: 1,
          why: 'Probation is a sentence served in the community instead of confinement. Parole is release from a prison term that has already begun.',
        },
      },
      { say: 'Conditions are of two kinds. General ones apply to all: report as told, commit no new crime, keep your officer informed of home and job.' },
      { say: 'Special conditions fit the person: drug tests, treatment, curfew, restitution, no contact with the victim. Good ones tie to the cause of the crime.' },
      {
        say: 'A violation is breaking a condition. The key split is technical or new crime.',
        board: {
          title: 'Violations',
          lines: [
            'Technical: breaking a rule (missed meeting, dirty test)',
            'New crime: a new arrest or charge',
            'Responses: warning, more testing, treatment,',
            '  a short jail stay, or revocation',
            'Revocation hearing: a lower standard than a trial',
          ],
        },
      },
      { say: 'Revocation ends probation or parole; he may serve the rest inside. A hearing comes first: Morrissey (parole) and Gagnon (probation).' },
      { say: 'Notice the standard is lower than at trial. Often it is only that a violation was more likely than not.' },
      {
        lab: {
          title: 'The probation file',
          at: 0,
          intro: 'Come over to the demonstration table. A probation file is laid out, with the conditions the judge set. You are the probation officer.',
          steps: [
            {
              do: 'Read the conditions',
              see: 'Theft conviction, two years of probation. Report weekly. Stay employed. No travel out of the county without permission. Random drug testing. Treatment program. Restitution of $50 a month.',
            },
            {
              do: 'A positive drug test',
              ask: 'The client tests positive for an opioid. What is this, and a sound first response?',
              replies: [
                'A technical violation; a graduated response such as more testing and treatment',
                'A new crime; arrest and revoke at once',
                'Nothing, since drug testing is only advisory',
              ],
              right: 0,
              why: 'Drug use breaks a condition and is usually handled as a technical violation, not a new charge. Many systems use graduated responses, matching the reaction to the violation and the person\'s needs.',
            },
            {
              do: 'Two missed meetings',
              ask: 'He missed two weekly meetings. He says the bus route changed. What does a good officer do first?',
              replies: [
                'File for revocation immediately',
                'Ask why, look for the barrier, and document it',
                'Ignore it, since a missed meeting is unimportant',
              ],
              right: 1,
              why: 'Missing meetings is a violation, but a first step is to find the cause. If it is transportation, fixing that may stop the violation and keeps the person employed.',
            },
            {
              do: 'The hearing',
              ask: 'The officer asks the judge to revoke. How strong must the proof of a violation usually be?',
              replies: [
                'Beyond a reasonable doubt',
                'Proof to a moral certainty',
                'More likely than not',
                'Unanimous agreement by a jury of twelve',
              ],
              right: 2,
              why: 'Revocation hearings are not new trials. The usual standard is a preponderance, meaning more likely than not. Check your state, since rules vary.',
            },
          ],
          record: 'In your own words: what does a graduated response give a probation officer that revoking at once does not?',
          after: 'Right. A system that answers every slip the same way fills prisons without making anyone safer.',
        },
      },
      { say: 'Now the dates. Parole eligibility is the earliest the board may consider release, often a share of the sentence.' },
      {
        solve: {
          title: 'When is he eligible for parole?',
          prompt: 'A man is sentenced to 12 years. In this state he is eligible for parole after serving one-third of the sentence. After how many months may the board first consider him?',
          answer: 48,
          tolerance: 0.5,
          unit: 'months',
          hints: [
            'One-third of 12 years is how many years?',
            '12 ÷ 3 = 4 years. Convert to months: 4 × 12.',
          ],
          solution: 'One-third of 12 years is 4 years. 4 years × 12 months = 48 months. Eligibility is not release: the board may say no.',
          after: 'Forty-eight months. Eligible means the board can look. It does not mean the door opens.',
        },
      },
      { say: 'Some states instead require a fixed share, like 85 percent, before release. Credits for good behavior may shorten what remains.' },
      {
        solve: {
          title: 'The 85 percent rule',
          prompt: 'In a state with an 85 percent rule, a woman is sentenced to 10 years. What is the least time she must serve, in years?',
          answer: 8.5,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            '85 percent is 0.85.',
            '0.85 × 10 years.',
          ],
          solution: '85 percent of 10 years is 0.85 × 10 = 8.5 years. The remaining 1.5 years may be served on supervision.',
        },
      },
      { say: 'Release begins the hardest part. He needs ID, a bed, work, medicine and a ride. The first days and weeks carry the most risk.' },
      {
        check: {
          ask: 'A man leaves prison with no ID, no job and nowhere to sleep. Which is most likely to help him succeed?',
          replies: [
            'A rule that he must find work by the end of the month, with no help',
            'A curfew alone',
            'A plan before release: ID, housing, work leads, medical and treatment connections',
            'Fines and fees due immediately',
          ],
          right: 2,
          why: 'Reentry planning starts before release and covers the basics a person needs to stay out. Heavy fees and rules with no support set people up to fail.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why might a missed meeting and a new arrest deserve different responses from a probation officer?',
          example: 'A missed meeting may be a bus problem. A new arrest means a new risk to others.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we ask the big question: which programs actually lower the odds that a person offends again?' },
    ],
    recap: [
      'Probation is a sentence served in the community. Parole is supervised early release from a prison term.',
      'Conditions can be general or special, and a technical violation is a rule broken, not a new crime.',
      'A revocation hearing uses a lower standard than a trial, and graduated responses fit the response to the violation.',
      'Release dates depend on eligibility rules, credits and, in some states, a required share of the sentence.',
    ],
    words: [
      { term: 'probation', means: 'a sentence served in the community under supervision' },
      { term: 'parole', means: 'supervised early release from a prison term' },
      { term: 'technical violation', means: 'breaking a supervision rule without committing a new crime' },
      { term: 'revocation', means: 'ending probation or parole and sending the person to serve time' },
      { term: 'parole eligibility', means: 'the earliest point at which a parole board may consider release' },
      { term: 'reentry', means: 'a person\'s return to the community after custody' },
    ],
    homework: {
      deed: 'Read your state\'s rules for probation and parole',
      how: 'Find your state department of corrections or probation agency website. Look up the general conditions of probation or parole and the rules for early release. Write down three conditions, how a violation is handled, and whether your state still has a discretionary parole board.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cj203-4',
    title: 'What works to reduce reoffending',
    minutes: 14,
    goals: [
      'Define recidivism and say why its definition matters',
      'Explain risk, need and responsivity and apply them to a case',
      'Weigh the cost and benefit of a corrections program',
    ],
    steps: [
      {
        say: 'The last lesson of this class asks the hardest question. After all of it, what actually lowers the odds that a person offends again?',
        board: {
          title: 'CJ 203 · Lesson 4: What works',
          lines: [
            'Recidivism: what is being counted',
            'Risk, need, responsivity',
            'Programs with evidence, and ones without',
            'Costs and benefits',
          ],
        },
      },
      { say: 'Start with the word. Recidivism means going back to offending. But a number for it depends on what you count, and how long you watch.' },
      {
        say: 'Rearrest is the loosest measure. Reconviction is tighter. Reincarceration is tighter still. The same group looks very different under each.',
        board: {
          title: 'Three ways to count',
          lines: [
            'Rearrest: arrested again (not proof of guilt)',
            'Reconviction: convicted of a new crime',
            'Reincarceration: sent back to prison or jail',
            'Always ask: counted how, and over how many years?',
          ],
        },
      },
      { say: 'A national study followed state prisoners released in 2005. About two in three were rearrested within three years, and over eight in ten within nine.' },
      { say: 'Do not read that as career criminals. Many arrests were for lesser offenses, and a small group accounts for a large share of them.' },
      {
        check: {
          ask: 'A report says 60 percent of released prisoners "recidivate." What should you ask first?',
          replies: [
            'How the study was funded',
            'What was counted, rearrest or return to prison, and over how many years',
            'Whether the prison had a library',
            'How many prisoners were women',
          ],
          right: 1,
          why: 'The word covers very different measures. Rearrest, reconviction and reincarceration give different numbers, and a longer follow-up gives a higher one.',
        },
      },
      { say: 'Many once said nothing works. Researchers have since combined hundreds of studies. Some things work, some do not, and targeting matters.' },
      {
        say: 'The best-supported framework has three parts: risk, need and responsivity.',
        board: {
          title: 'Risk · Need · Responsivity',
          lines: [
            'RISK: most help for those most likely to reoffend',
            'NEED: target the things that drive this person\'s offending',
            'RESPONSIVITY: deliver it in a way he can take in',
          ],
        },
      },
      { say: 'Risk first. A low-risk person mostly stays out of trouble. Mixing him into intensive programs with high-risk peers can make outcomes worse.' },
      {
        say: 'Needs second. The ones tied to reoffending are called criminogenic needs. Others matter too, but change here pays off most.',
        board: {
          title: 'Needs that drive reoffending',
          lines: [
            'Attitudes that excuse crime',
            'Friends who offend',
            'Substance use',
            'No steady work or schooling',
            'Unstable home or family',
          ],
        },
      },
      { say: 'Responsivity third. A program must fit the person: reading level, language, mental health, motivation. The wrong delivery wastes a good program.' },
      {
        check: {
          ask: 'A man has no substance problem, but is placed in a drug class because the class has an open seat. Which principle is broken?',
          replies: [
            'Risk',
            'Need: the program does not target what drives his offending',
            'Responsivity',
            'Retribution',
          ],
          right: 1,
          why: 'Programs should target the person\'s own drivers. A drug class helps people with drug problems and does little for someone without one.',
        },
      },
      { say: 'Now Imani\'s bench. She has three client files laid out. You will decide what each person most needs.' },
      {
        lab: {
          title: 'Matching three clients to services',
          at: 2,
          intro: 'Come to the evidence bench. Imani has three client files, each with a risk score and notes. Match the services to the person.',
          steps: [
            {
              do: 'Open the three files',
              see: 'File 1: 19, first offense, low risk, in school. File 2: 30, six prior arrests, high risk, uses meth, jobless, offending friends. File 3: 41, moderate risk, reads at fourth grade, anxious in groups.',
            },
            {
              do: 'Plan for File 1',
              ask: 'What is best for the 19-year-old, low-risk student?',
              replies: [
                'Brief, light supervision, kept apart from high-risk clients',
                'Intensive daily supervision for a year',
                'Residential treatment with the high-risk group',
              ],
              right: 0,
              why: 'The risk principle: low-risk people do best with little intervention. Heavy supervision and mixing with high-risk peers can raise the odds he offends again.',
            },
            {
              do: 'Plan for File 2',
              ask: 'File 2 is high risk with drug use, no job and offending friends. Which plan fits?',
              replies: [
                'Fines and a monthly phone check',
                'Intensive services: substance treatment, cognitive skills, job help, new peers',
                'A single lecture on the law',
              ],
              right: 1,
              why: 'High risk calls for high dose, aimed at his needs: drugs, attitudes and thinking, work, and peers. That is the risk and need principles together.',
            },
            {
              do: 'Plan for File 3',
              ask: 'File 3 reads at a fourth-grade level and freezes in groups. What does responsivity ask?',
              replies: [
                'Give him the same written workbook as everyone',
                'Skip the program, since he will not cope',
                'Adapt: plain materials, spoken lessons, one-on-one or small-group start',
              ],
              right: 2,
              why: 'Responsivity means fitting delivery to the person. Plain materials and a gentler start let him take in the same skills as others.',
            },
          ],
          record: 'In your own words: why is giving everyone the same program a mistake?',
          after: 'Exactly. Same program for everyone is cheap to run, but it spends money where it helps least.',
        },
      },
      {
        say: 'Programs with good evidence: cognitive behavioral courses, substance use treatment, education and job training, and help with reentry.',
        board: {
          title: 'Programs with evidence',
          lines: [
            'Cognitive behavioral programs (thinking, anger, choices)',
            'Substance use treatment, including medication for opioids',
            'Education and job training in custody',
            'Reentry help: housing, work, healthcare',
          ],
        },
      },
      { say: 'Some popular ideas have not held up. Reviews found that boot camps do not reduce reoffending, and "scared straight" visits can make it worse.' },
      { say: 'Longer sentences buy little deterrence, and supervision that only watches does little. Help plus accountability beats either alone.' },
      { say: 'Last, the money. A prison bed costs tens of thousands of dollars a year, over a hundred thousand in some states. Fewer returns can pay for a program.' },
      {
        solve: {
          title: 'Does the program pay for itself?',
          prompt: 'A program costs $2,500 per person. Of 100 participants, 32 return to prison; of 100 similar non-participants, 40 do. Each avoided return saves $40,000. What is the net savings per 100 participants, in dollars?',
          answer: 70000,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            'How many returns were avoided per 100? 40 minus 32.',
            'Savings = 8 × $40,000 = $320,000. Cost = 100 × $2,500 = $250,000. Subtract.',
          ],
          solution: 'Avoided returns: 40 − 32 = 8. Savings: 8 × $40,000 = $320,000. Cost: 100 × $2,500 = $250,000. Net: $320,000 − $250,000 = $70,000 per 100 participants.',
          after: 'A net gain, counting only prison costs. Add lower crime and earned wages and the benefit grows, though that math is harder.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do risk, need and responsivity ask of a corrections program?',
          look: ['risk', 'need', 'responsivity', 'fit', 'target', 'high', 'dose'],
          model: 'Risk: put the most effort on those most likely to reoffend. Need: aim the program at what drives that person\'s offending. Responsivity: deliver it so the person can take it in, matching his learning style and situation.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class: why we punish, the inside, the road home, what works. Remember that most people in custody come home to your town.' },
    ],
    recap: [
      'Recidivism can mean rearrest, reconviction or reincarceration, so always ask what was counted and for how long.',
      'Risk, need and responsivity: most help for those most likely to reoffend, aimed at their own drivers, delivered in a way they can use.',
      'Cognitive programs, substance treatment, education and reentry help have evidence. Boot camps and scared-straight visits do not.',
      'A program should be weighed by its cost and by the returns to custody it prevents.',
    ],
    words: [
      { term: 'recidivism', means: 'a return to offending, counted by rearrest, reconviction or reincarceration' },
      { term: 'criminogenic need', means: 'a factor, like substance use or offending peers, that drives reoffending' },
      { term: 'risk principle', means: 'match the intensity of services to a person\'s risk of reoffending' },
      { term: 'responsivity', means: 'delivering a program in a way that fits the person' },
      { term: 'cognitive behavioral', means: 'treatment that changes thinking and habits to change behavior' },
      { term: 'reincarceration', means: 'being sent back to prison or jail after release' },
    ],
    homework: {
      deed: 'Look up one corrections program on CrimeSolutions.gov',
      how: 'Go to the National Institute of Justice\'s CrimeSolutions site and search for a corrections or reentry program. Read its rating, such as Effective, Promising or No Effects, and what evidence the rating rests on. Write three sentences: what the program does, who it helps, and what you would ask next.',
      link: 'https://crimesolutions.ojp.gov',
    },
  },
  {
    id: "cj203-5",
    title: "Practice: counting time on a sentence",
    minutes: 12,
    goals: [
      "Work out a release or parole date from a sentence, credit and a percentage",
      "Tell concurrent from consecutive sentences and add them correctly",
      "Catch the common slips in sentence math before they reach a record",
    ],
    steps: [
      {
        say: "In Unit 1 you learned the vocabulary. Now we use it. Records clerks do this every day: turn a sentence into a date a person can count on.",
        board: {
          title: "CJ 203 · Lesson 5: Counting time",
          lines: [
            "Sentence imposed: the number the judge says",
            "Credit: time already served, often in jail before trial",
            "Percentage: what must be served before release",
            "Remaining time = required time minus credit",
          ],
        },
      },
      { say: "The rules differ by state and by the federal system. So the clerk never guesses. She reads the statute, the judgment and the credit sheet." },
      { say: "In our practice state, a person must serve 85 percent of a fixed sentence. Remember the 85 percent rule from Lesson 3. Here is one worked case." },
      {
        say: "A man gets 10 years. Convert to months: 120. Required time is 85 percent: 102 months. He sat 14 months in jail before sentencing, and that counts.",
        board: {
          title: "Worked case: 10 years, 85 percent, 14 months credit",
          lines: [
            "10 years = 120 months",
            "120 × 0.85 = 102 months required",
            "102 − 14 credit = 88 months to go",
            "88 months = 7 years and 4 months",
          ],
        },
      },
      { say: "Under our practice rule, take the percentage of the whole sentence first, then subtract credit. Your state may differ, so read its statute." },
      {
        check: {
          ask: "A woman gets 4 years (48 months), must serve 85 percent, and has 6 months credit. Which line is the correct order of steps?",
          replies: [
            "48 − 6 = 42, then 42 × 0.85",
            "48 × 0.85 = 40.8, then subtract 6 months of credit",
            "48 × 0.85 × 6",
            "48 ÷ 0.85, then subtract 6",
          ],
          right: 1,
          why: "The percentage applies to the full sentence the judge imposed. Credit is then taken off the required time. Taking credit first shrinks the base and gives the wrong date.",
        },
      },
      { say: "That is the whole method, and clerks repeat it hundreds of times a year. Accuracy matters because a day wrong can mean a person held too long." },
      { say: "Now your turn at the board. Work this one on paper. Give the answer in months." },
      {
        solve: {
          title: "Months to go on a 5-year sentence",
          prompt: "A man is sentenced to 5 years and must serve 85 percent. He has 6 months of jail credit. How many months does he still have to serve?",
          answer: 45,
          unit: "months",
          hints: [
            "5 years is 60 months. Take 85 percent of 60.",
            "60 × 0.85 = 51 months required. Now subtract the 6 months of credit.",
          ],
          solution: "5 years = 60 months. 60 × 0.85 = 51 months required. 51 − 6 = 45 months still to serve.",
          after: "Good. That is a calculation a clerk signs her name to, so it has to be right every time.",
        },
      },
      {
        say: "Some sentences are a range, like three to nine years. The minimum is when parole becomes possible, not when release happens.",
        board: {
          title: "A range sentence: 3 to 9 years",
          lines: [
            "Minimum 3 years: first parole review",
            "Maximum 9 years: the longest he can serve",
            "The board decides anywhere between",
            "Credit still comes off the minimum",
          ],
        },
      },
      { say: "A common slip is to treat the minimum as a release date. The parole board decides. A person can serve more than the minimum, up to the maximum." },
      {
        say: "Another slip: stacking. Concurrent sentences run at the same time. Consecutive sentences run one after another. Same counts, very different totals.",
        board: {
          title: "Concurrent or consecutive?",
          lines: [
            "Concurrent: served together, so the longest one controls",
            "Consecutive: served in order, so the times add",
            "The judge decides which, and the judgment says so",
            "Always check before you add anything",
          ],
        },
      },
      {
        check: {
          ask: "A judgment gives 4 years on one count and 3 years on another, \"to run concurrently.\" How long is the total sentence?",
          replies: ["7 years", "4 years", "3 years", "3.5 years"],
          right: 1,
          why: "Concurrent means at the same time, so the longest term controls: 4 years. If the judge had said consecutive, the total would be 7 years.",
        },
      },
      { say: "Walk over to the demonstration table. Three sentencing sheets are there, each with a small mistake in the clerk's notes. Find the mistake." },
      {
        lab: {
          title: "Check the clerk's math",
          at: 0,
          intro: "Come to the demonstration table. Three sentencing sheets with a clerk's release note on each. One slip on every sheet. Find it.",
          steps: [
            {
              do: "Read the three sheets",
              see: "Sheet A: 3 years and 2 years, consecutive, clerk wrote 3 years total. Sheet B: 3-to-9 years, clerk wrote release date after 3 years. Sheet C: 60-month sentence, 85 percent, 8 months credit, clerk wrote 43 months to go.",
            },
            {
              do: "Check Sheet A",
              ask: "Sheet A shows 3 years and 2 years, consecutive. What should the total be?",
              replies: ["5 years", "3 years", "2 years"],
              right: 0,
              why: "Consecutive terms add: 3 + 2 = 5 years. The clerk treated them as concurrent.",
            },
            {
              do: "Check Sheet B",
              ask: "Sheet B is 3-to-9 years. What is wrong with writing a release date after 3 years?",
              replies: [
                "Three years is the maximum, not the minimum",
                "The board has not decided; 3 years is only when parole becomes possible",
                "Nothing is wrong with it",
              ],
              right: 1,
              why: "The minimum is when parole can be considered. Release depends on the board's decision, and he could serve up to the 9-year maximum.",
            },
            {
              do: "Check Sheet C",
              ask: "Sheet C: 60 months, 85 percent, 8 months credit. How many months to go?",
              replies: ["43 months", "52 months", "51 months"],
              right: 0,
              why: "60 × 0.85 = 51 months required. 51 − 8 = 43. The clerk was right on this sheet. One sheet in three checks out, which is normal.",
            },
          ],
          record: "In your own words: what two habits would catch most sentence-math errors?",
          after: "Good eye. Read the judgment word for word, and redo the math by hand a second time.",
        },
      },
      {
        solve: {
          title: "Months before parole is possible",
          prompt: "A man is sentenced to 3-to-9 years. He becomes parole-eligible after the minimum. He has 4 months of jail credit. How many months until he can first be considered for parole?",
          answer: 32,
          unit: "months",
          hints: [
            "Use the minimum, 3 years. How many months is that?",
            "36 months minus 4 months of credit.",
          ],
          solution: "The minimum is 3 years = 36 months. 36 − 4 = 32 months until the first parole review. Release is not guaranteed even then.",
        },
      },
      {
        note: {
          prompt: "Write the three-step routine you will use to check any release date, in your own words.",
          example: "1. Read the judgment for type and counts. 2. Apply the percentage to the full sentence. 3. Subtract credit, then redo it by hand.",
        },
      },
      { pause: PAUSE },
      { say: "Clerks get calls from families who ask for a date. Give the number and explain that rules can change it. That honesty matters as much as the math." },
    ],
    recap: [
      "Apply the required percentage to the whole sentence first, then subtract jail credit.",
      "Concurrent terms run together, so the longest controls. Consecutive terms add.",
      "A minimum sentence says when parole can be considered, not when release happens.",
      "Check the judgment word for word and redo the math a second time by hand.",
    ],
    words: [
      { term: "jail credit", means: "time served before sentencing that counts toward the sentence" },
      { term: "concurrent", means: "sentences served at the same time" },
      { term: "consecutive", means: "sentences served one after another" },
      { term: "indeterminate sentence", means: "a range, like 3 to 9 years, with release decided later" },
      { term: "parole eligibility", means: "the point when a person can first be considered for parole" },
    ],
    homework: {
      deed: "Calculate release dates for three made-up sentences",
      how: "1. On paper, invent three sentences: one fixed term with a percentage rule, one concurrent pair and one 3-to-9 style range. 2. For each, add jail credit of your choice. 3. Work out months to go, then redo each by hand a second time and see if you match. 4. Keep the page as a one-sheet answer key with the steps shown.",
    },
  },
  {
    id: "cj203-6",
    title: "Practice: scoring risk and matching services",
    minutes: 13,
    goals: [
      "Score a simple risk sheet and say what band the person falls in",
      "Sort factors into fixed ones and ones that can change",
      "Match services to a client using risk, need and responsivity",
    ],
    steps: [
      {
        say: "Lesson 4 gave you risk, need and responsivity. Today you use them the way a case worker does: with a score sheet and a client file.",
        board: {
          title: "CJ 203 · Lesson 6: Scoring and matching",
          lines: [
            "Static factors: past facts that cannot change",
            "Dynamic factors: things that can change with work",
            "Add points, find the band, plan the services",
            "A score guides a person. It does not decide for him.",
          ],
        },
      },
      { say: "Real tools exist, such as the LSI-R. Agencies score a person from an interview and records. Ours is a simplified sheet for practice." },
      {
        say: "Static factors are facts that stay put: number of prior arrests, age at first arrest. Dynamic factors can move: drug use, work, friends, attitudes.",
        board: {
          title: "Our practice sheet (simplified)",
          lines: [
            "3 or more prior arrests: 2 points",
            "First arrest before age 18: 2 points",
            "Using drugs now: 1 · Unemployed: 1 · Friends who offend: 1",
            "0–2 low · 3–5 moderate · 6 or more high",
          ],
        },
      },
      { say: "Worked case. A man has four prior arrests, first at 16, uses no drugs, is unemployed, and his friends offend. Let us add it up." },
      { say: "Go factor by factor, top to bottom, and write each number down. Adding in your head is how points get lost." },
      {
        say: "Priors: 2. First arrest before 18: 2. Drug use: 0. Unemployed: 1. Friends: 1. The total is 6, which falls in the high band.",
        board: {
          title: "Worked case: the total",
          lines: [
            "Priors 2 + early arrest 2 + drugs 0",
            "+ unemployed 1 + friends 1 = 6",
            "6 or more means HIGH",
            "Needs to target: work and friends",
          ],
        },
      },
      {
        check: {
          ask: "On our sheet, which of these factors can this man change through his own work with a counselor?",
          replies: [
            "Age at first arrest",
            "Number of prior arrests",
            "His job status and his friends",
            "The year he was born",
          ],
          right: 2,
          why: "Work and friends are dynamic. Age at first arrest and past arrests are static, fixed facts. Services go where change is possible.",
        },
      },
      { say: "Your turn. Same sheet, a different client. Six months into supervision he has changed some things." },
      {
        solve: {
          title: "Re-score after six months",
          prompt: "Client has 3 or more priors (2) and a first arrest at 16 (2). Six months later he works full time, has stopped using drugs and has cut off offending friends. Using our sheet, what is his new score?",
          answer: 4,
          unit: "points",
          hints: [
            "Which factors are static? They do not change.",
            "Drug use, unemployed and friends are now 0 each. Add only the static points.",
          ],
          solution: "Static points stay: 2 + 2 = 4. The three dynamic factors are now 0. Score 4 is in the moderate band, down from 6 or more.",
          after: "That drop is the point of supervision. Dynamic factors are where the person's work shows up.",
        },
      },
      { say: "Notice what the score did not do. It cannot erase his past. A sound officer lowers supervision as the score falls, and does not treat him as a number." },
      {
        say: "Two honest cautions about scores. They are only as good as the records behind them, and an interview can be wrong or rushed.",
        board: {
          title: "Cautions about any risk score",
          lines: [
            "Built on past records, which can reflect uneven policing",
            "An interview can be rushed or mistaken",
            "A score predicts groups better than single people",
            "Re-score on a schedule, and when life changes",
          ],
        },
      },
      { say: "The fix is not to throw scores away. It is to use them as one input, check them against the person and write down why you chose a plan." },
      {
        check: {
          ask: "The score drops from high to moderate. What should a sound officer do with his supervision level?",
          replies: [
            "Keep it exactly the same to be safe",
            "Raise it, since he knows the system now",
            "Review it and reduce intensity to match the lower risk",
            "End supervision at once, no matter the rules",
          ],
          right: 2,
          why: "The risk principle matches intensity to risk. Keeping a lower-risk person under heavy supervision wastes resources and can harm his job and housing.",
        },
      },
      { say: "Come to the evidence bench. Imani has two client files, and each needs a plan that fits what the score cannot see." },
      {
        lab: {
          title: "Plan from a score and a file",
          at: 2,
          intro: "Come to the evidence bench. Imani has two files with a score and some notes. Use risk, need and responsivity to plan.",
          steps: [
            {
              do: "Read the two files",
              see: "File A: score 7, meth use, jobless, friends who offend, speaks little English. File B: score 2, first offense, college student, anxious about meetings.",
            },
            {
              do: "Plan File A's services",
              ask: "Which plan best fits File A?",
              replies: [
                "A short monthly check-in only",
                "Intensive: drug treatment, work help, new peers, with an interpreter",
                "The same plan as File B",
              ],
              right: 1,
              why: "High risk needs high intensity aimed at the needs that drive offending. An interpreter is responsivity, so the services can be taken in.",
            },
            {
              do: "Plan File B's supervision",
              ask: "What fits File B, low risk and anxious about meetings?",
              replies: [
                "Weekly office visits and group classes",
                "Light supervision, with phone or short check-ins in place of crowded sessions",
                "A residential program",
              ],
              right: 1,
              why: "Low risk means light touch, and mixing him with high-risk peers could hurt. Short or phone check-ins also answer his anxiety.",
            },
            {
              do: "Spot the limit of the score",
              ask: "Why must an officer look beyond the score for File A?",
              replies: [
                "The score always overstates risk",
                "The score ignores language, health and what the person himself wants",
                "Scores are secret",
              ],
              right: 1,
              why: "A score is one input. Language, health, safety at home and the person's own goals shape what will work.",
            },
          ],
          record: "In your own words: what can a score tell you, and what can it not?",
          after: "A score is a starting point. The conversation that follows is where good officers earn their pay.",
        },
      },
      {
        explain: {
          ask: "In your own words: why should a risk score guide an officer's choices but never make them alone?",
          look: ["guide", "judgment", "static", "dynamic", "change", "person", "bias"],
          model: "A score summarizes some facts and misses others, such as health, language or goals. Its data can also carry bias from uneven policing. So an officer uses it to plan, checks it against the person and re-scores as dynamic factors change.",
        },
      },
      { pause: PAUSE },
      { say: "Keep your practice sheet. In Unit 3 you will see real tools used in a real office, and the humility an officer needs when using them." },
    ],
    recap: [
      "Static factors are fixed facts. Dynamic factors can change, so services aim at them.",
      "Add the points, find the band, and plan the intensity to match the risk.",
      "Re-score as dynamic factors change, and lower supervision as the risk falls.",
      "A score guides an officer but cannot decide alone, since it misses language, health and goals.",
    ],
    words: [
      { term: "static factor", means: "a fixed fact, such as prior arrests or age at first arrest" },
      { term: "dynamic factor", means: "a factor that can change, such as work or substance use" },
      { term: "risk band", means: "the low, moderate or high group a score falls in" },
      { term: "risk assessment", means: "a structured tool that estimates the chance of reoffending" },
      { term: "case plan", means: "a written plan of services and goals for one person" },
    ],
    homework: {
      deed: "Make and test a one-page risk score sheet on made-up people",
      how: "1. On one page, write five factors, two static and three dynamic, each with points, and three score bands. 2. Invent two clients. Score both and name the band. 3. Change two dynamic factors for one client and re-score. 4. Write two sentences on what the sheet cannot tell you. Keep the page.",
    },
  },
  {
    id: "cj203-7",
    title: "Practice: violations and the right response",
    minutes: 13,
    goals: [
      "Tell a technical violation from a new crime and say how each is handled",
      "Choose a response that is swift, certain and in proportion",
      "Compare what a response costs against what it is meant to prevent",
    ],
    steps: [
      {
        say: "Probation and parole both run on rules. Every week some client breaks one. What the officer does next is where this class meets real life.",
        board: {
          title: "CJ 203 · Lesson 7: Violations",
          lines: [
            "Technical violation: a broken rule, not a new crime",
            "New offense: a fresh arrest or charge",
            "Response should be swift, certain and proportionate",
            "Match the response to the risk and the cause",
          ],
        },
      },
      { say: "Unit 1 introduced violations. Now we practice deciding. A technical violation might be a missed appointment, a late curfew or a positive drug test." },
      {
        say: "Many people go back to custody for technical violations alone. That is expensive, and it can cost them a job and a home.",
        board: {
          title: "Why the response matters",
          lines: [
            "Jail for a rule break costs the public every day",
            "A lost job or home raises the odds of reoffending",
            "A response that teaches is better than one that only hurts",
            "But safety comes first when a threat is real",
          ],
        },
      },
      {
        say: "Research on deterrence says speed and certainty matter more than size. A small, prompt response beats a large, late one.",
        board: {
          title: "The three tests for a response",
          lines: [
            "Swift: soon after the behavior",
            "Certain: it happens every time",
            "Proportionate: fits the seriousness of the act",
            "Graduated: steps up with repeat violations",
          ],
        },
      },
      {
        say: "Many agencies use a ladder: a warning, extra check-ins, a curfew, a treatment referral, a short jail stay, and last of all revocation.",
        board: {
          title: "A response ladder",
          lines: [
            "1 Warning and a talk",
            "2 More check-ins or testing",
            "3 Curfew or a treatment referral",
            "4 Short jail stay · 5 Revocation, the last resort",
          ],
        },
      },
      { say: "Each step up needs a reason in writing, and the officer's supervisor often has to approve the higher ones." },
      { say: "Good ladders also have rewards. Fewer meetings for steady progress, praise, and ending supervision early where the law allows it." },
      {
        check: {
          ask: "A client misses one appointment and calls the next morning. Which response fits the three tests best?",
          replies: [
            "Immediate arrest and a petition to revoke",
            "Nothing, since no one noticed",
            "A prompt warning, a reminder and a rescheduled meeting that same week",
            "A 30-day jail stay",
          ],
          right: 2,
          why: "A prompt, low-level response is proportionate to one missed meeting and keeps the person engaged. Jail for a first small slip is out of proportion and costly.",
        },
      },
      { say: "Now a harder question: what caused it? A positive test from a person in treatment is not the same as someone who never tried." },
      {
        check: {
          ask: "A client with a drug problem fails a test but has attended every treatment session. What does the need principle suggest?",
          replies: [
            "Revoke at once to teach a lesson",
            "Treat it as a sign to adjust treatment, with a measured response",
            "Ignore it entirely",
            "Cut off all services",
          ],
          right: 1,
          why: "Substance use is a need that drives offending. A relapse during treatment usually calls for adjusting the treatment, with accountability, not for dropping services.",
        },
      },
      { say: "Come to the demonstration table. A probation file has three events logged. Pick the best response to each." },
      {
        lab: {
          title: "Three events, three responses",
          at: 0,
          intro: "Come to the demonstration table. A probation file with three events. You choose each response and say why.",
          steps: [
            {
              do: "Read the file",
              see: "Event 1: late to a meeting by 20 minutes, bus broke down. Event 2: positive drug test, in treatment for 8 weeks. Event 3: new arrest for assault, a charge only so far.",
            },
            {
              do: "Decide on Event 1",
              ask: "What is the best response to the late arrival?",
              replies: ["Revocation hearing", "Note it, confirm the reason and move on", "Two days in jail"],
              right: 1,
              why: "A verified, minor cause with no pattern needs a brief note. Heavier steps would be out of proportion and teach nothing.",
            },
            {
              do: "Decide on Event 2",
              ask: "What is the best response to the positive test during treatment?",
              replies: [
                "Do nothing",
                "A graduated step, such as added testing, plus talking to the treatment provider",
                "Immediate revocation",
              ],
              right: 1,
              why: "A swift, measured step with a call to treatment keeps accountability and tunes the plan. Doing nothing breaks certainty, and revocation is too steep.",
            },
            {
              do: "Decide on Event 3",
              ask: "What is the right way to handle the new arrest charge?",
              replies: [
                "Ignore it until a conviction",
                "Report it to the court and supervisor now, and follow their direction on a hearing",
                "Decide guilt yourself",
              ],
              right: 1,
              why: "A new offense is serious and must go up the chain. The officer reports and the court decides. He never judges guilt himself.",
            },
          ],
          record: "In your own words: what is the difference between a response and a punishment?",
          after: "A response aims at changing behavior while keeping the person engaged. That distinction is the core of good supervision.",
        },
      },
      { say: "Now the cost side. An agency has to count what each response uses up, because a jail bed for a rule break is a bed that cannot hold someone else." },
      { say: "Costs differ a lot by place, so we will use an assumed figure for practice. In a real memo you would use your own county's number." },
      {
        solve: {
          title: "A jail stay or extra check-ins?",
          prompt: "Assume jail costs $90 a day. A client would serve 45 days for a technical violation. The alternative is one added week of check-ins costing the agency $120. How much does the alternative save?",
          answer: 3930,
          unit: "dollars",
          hints: [
            "Jail cost = 45 days × $90.",
            "45 × 90 = 4,050. Subtract the $120 for check-ins.",
          ],
          solution: "45 × $90 = $4,050 for jail. Alternative costs $120. Savings = $4,050 − $120 = $3,930. The $90 a day is an assumption for practice.",
          after: "Money is not the only test, but it is a real one. Public agencies are accountable for it.",
        },
      },
      {
        note: {
          prompt: "Write your own ladder of three to five steps, from the smallest response up to revocation.",
          example: "Warning, then added check-ins, then curfew, then treatment referral, then short jail stay, then revocation as a last resort.",
        },
      },
      { pause: PAUSE },
      { say: "Most violations are small, and most of the officer's skill is in telling small from serious. Next lesson we read the studies that test these ideas." },
    ],
    recap: [
      "A technical violation breaks a rule. A new offense is a fresh charge. Each is handled differently.",
      "Responses work best when swift, certain and in proportion, and when they step up gradually.",
      "Ask why a rule was broken. The cause shapes the best response.",
      "Compare the cost of a response with the harm it prevents. Revocation should be a last resort.",
    ],
    words: [
      { term: "technical violation", means: "breaking a supervision rule without committing a new crime" },
      { term: "graduated sanctions", means: "responses that step up with repeat violations" },
      { term: "revocation", means: "ending probation or parole and sending the person to custody" },
      { term: "proportionate", means: "matched in size to the seriousness of the act" },
      { term: "incentive", means: "a reward for meeting the rules, such as fewer meetings" },
    ],
    homework: {
      deed: "Build a response ladder for five made-up violations",
      how: "1. Invent five violations of increasing seriousness. 2. For each, write a response that is swift, certain and proportionate. 3. Add two rewards for steady compliance. 4. Check each step against the three tests and write one sentence on the hardest case. Keep the page.",
    },
  },
  {
    id: "cj203-8",
    title: "Practice: reading a corrections study",
    minutes: 13,
    goals: [
      "Compute a change in reoffending as points and as a percent",
      "Spot why two groups may not be fairly compared",
      "Rate which of two studies deserves more trust, and say why",
    ],
    steps: [
      {
        say: "Every program says it works. Your job is to read the study behind the claim. A headline can sound strong and still mean very little.",
        board: {
          title: "CJ 203 · Lesson 8: Reading a study",
          lines: [
            "What was counted, and for how long?",
            "Compared with whom?",
            "How big is the change: points and percent?",
            "How sure can we be it was the program?",
          ],
        },
      },
      { say: "Lesson 4 taught you to ask how recidivism was counted. Today we add comparison groups and the arithmetic of change." },
      {
        say: "Take a claim: \"Participants reoffend 25 percent less.\" Less than whom? And 25 percent of what? Those two answers decide everything.",
        board: {
          title: "Points versus percent",
          lines: [
            "Group without program: 40 of 100 returned",
            "Group with program: 30 of 100 returned",
            "Difference: 10 percentage points",
            "Relative change: 10 ÷ 40 = 25 percent lower",
          ],
        },
      },
      { say: "Both numbers are true. The percent sounds larger, and a press release tends to choose it. Always ask for the points too." },
      { say: "Also ask how many people were studied. Ten percent of 20 people is two people. That is far weaker than ten percent of 2,000." },
      {
        check: {
          ask: "A group's return rate falls from 20 percent to 15 percent. Which statement is correct?",
          replies: [
            "It fell 5 percent, and no more is needed",
            "It fell 5 percentage points, which is a 25 percent relative drop",
            "It fell 75 percent",
            "It fell 15 percentage points",
          ],
          right: 1,
          why: "20 to 15 is 5 points. Divide 5 by the starting 20 and you get 25 percent relative. Saying \"5 percent\" blurs the two.",
        },
      },
      { say: "Your turn. A study reports 40 percent without the program and 30 percent with it. State the relative reduction." },
      {
        solve: {
          title: "Relative reduction",
          prompt: "Without the program 40 percent returned to prison. With it, 30 percent did. By what percent did the return rate fall, relative to the 40 percent?",
          answer: 25,
          unit: "percent",
          hints: [
            "First the difference in points: 40 − 30.",
            "Divide that difference by the starting rate, 40.",
          ],
          solution: "40 − 30 = 10 points. 10 ÷ 40 = 0.25, so a 25 percent relative reduction.",
        },
      },
      { say: "Now the bigger problem: was it the program? If volunteers did better, maybe motivated people were always going to do better." },
      {
        say: "That is selection bias. The strongest design assigns people by chance, a randomized trial. Weaker designs compare volunteers with non-volunteers.",
        board: {
          title: "From stronger to weaker designs",
          lines: [
            "Random assignment: chance splits the groups",
            "Matched comparison: similar people, not chosen by chance",
            "Volunteers versus others: biased in favor",
            "Before and after, with no comparison group: weakest",
          ],
        },
      },
      {
        check: {
          ask: "A program lets prisoners apply, and only 12 of 40 applicants are accepted. Accepted men reoffend less than everyone else. What is the main worry?",
          replies: [
            "Accepted men may have been the most motivated to begin with",
            "The program was too long",
            "Prisons never keep records",
            "Applicants are always lower risk",
          ],
          right: 0,
          why: "If staff pick the most motivated, the difference may come from who was chosen. Without random assignment or a matched group, you cannot tell.",
        },
      },
      {
        say: "Three study summaries are on Imani's bench. Rank them by trust, using this short list.",
        board: {
          title: "What makes a study trustworthy",
          lines: [
            "A fair comparison group",
            "Many people, not a handful",
            "Followed long enough: a year is short, three is better",
            "Checked by someone outside the program",
          ],
        },
      },
      {
        lab: {
          title: "Rank three study summaries",
          at: 2,
          intro: "Come to the evidence bench. Three one-page study summaries on a cognitive program. Rank them by how much you trust each.",
          steps: [
            {
              do: "Read the summaries",
              see: "Study A: 400 people assigned by lottery, followed three years. Study B: volunteers compared with non-volunteers, followed one year. Study C: one prison's own before-and-after numbers for 30 men.",
            },
            {
              do: "Find the strongest",
              ask: "Which study deserves the most trust?",
              replies: ["Study C, the prison's own", "Study B, volunteers", "Study A, assigned by lottery"],
              right: 2,
              why: "Random assignment makes the groups alike at the start, so a difference is far more likely from the program. It also has a larger group and a longer follow-up.",
            },
            {
              do: "Find the weakest",
              ask: "Which is the weakest, and why?",
              replies: [
                "Study A, because it is long",
                "Study C: tiny, no comparison group and run by the program itself",
                "Study B, because it is short",
              ],
              right: 1,
              why: "Thirty men with no comparison group cannot show cause. The source has a stake in the result too, so look for independent checks.",
            },
            {
              do: "Decide what to say",
              ask: "A manager asks if the program works. The most honest answer is:",
              replies: [
                "Yes, it cuts reoffending in half",
                "No, nothing works",
                "Our best study, a lottery trial, suggests it helps; the weaker ones are less certain",
              ],
              right: 2,
              why: "Honest reporting names the strongest evidence and states its limits. Overselling harms trust in the next, better program.",
            },
          ],
          record: "In your own words: why does random assignment make a study stronger?",
          after: "That habit will serve you in any field. Ask who was compared, and how they got into each group.",
        },
      },
      { say: "One more skill. Turn a rate into a count, because budgets are written in people, not percentages." },
      { say: "Officials ask, \"How many people is that?\" Have the answer ready before the meeting begins." },
      {
        solve: {
          title: "Avoided returns",
          prompt: "A program lowers the return rate by 10 percentage points. If 200 people take part, how many fewer returns to prison does that mean?",
          answer: 20,
          unit: "people",
          hints: [
            "10 percentage points is 10 in every 100.",
            "For 200 people, that is 2 groups of 100.",
          ],
          solution: "10 points = 10 per 100. For 200 people: 200 × 0.10 = 20 fewer returns.",
        },
      },
      {
        note: {
          prompt: "Write your own four-question checklist for reading any study of a program, in your own words.",
          example: "What was counted? Compared with whom? How big is the change in points and percent? Who chose the groups?",
        },
      },
      { pause: PAUSE },
      { say: "Unit 2 is done. You can count a sentence, score a risk, choose a response and read a study. Now we watch people do this for pay." },
    ],
    recap: [
      "Report change both ways: percentage points and relative percent. Ask for both.",
      "Random assignment gives the fairest comparison. Volunteers versus others is biased in favor of the program.",
      "Judge a study by its design, size, follow-up and who ran it.",
      "Turn rates into numbers of people to see what a program is worth.",
    ],
    words: [
      { term: "percentage points", means: "the plain difference between two rates" },
      { term: "relative reduction", means: "the change as a share of the starting rate" },
      { term: "selection bias", means: "groups that differ before the program starts" },
      { term: "randomized trial", means: "a study that assigns people to groups by chance" },
      { term: "comparison group", means: "people who did not get the program, used for comparison" },
    ],
    homework: {
      deed: "Read one study summary and grade it with a checklist",
      how: "1. Go to CrimeSolutions and open a program's page. 2. Find how many people were studied, how they were assigned and how long they were followed. 3. Compute the change in points and percent if numbers are given. 4. Write four sentences: what was found, what makes you trust it, what worries you and what you would ask.",
      link: "https://crimesolutions.ojp.gov",
    },
  },
  {
    id: "cj203-9",
    title: "On the job: the first meeting with a client",
    minutes: 13,
    goals: [
      "Plan the first meeting between a probation officer and a new client",
      "Use open questions and reflections to draw out a client's own reasons",
      "State the limits of confidentiality and the officer's dual role plainly",
    ],
    steps: [
      {
        say: "Meet Dana, 27, on 18 months of probation for theft. Tomorrow at ten she walks into an officer's office for the first time. What happens that hour?",
        board: {
          title: "CJ 203 · Lesson 9: The first meeting",
          lines: [
            "Client: Dana, 27, 18 months of probation for theft",
            "Conditions: report every two weeks, pay $50 a month",
            "Also ordered: a counseling assessment",
            "The officer has one hour and one goal: a working start",
          ],
        },
      },
      { say: "Before she arrives the officer reads the file: the judgment, the conditions, the risk score and any notes. Walking in blind wastes the hour." },
      { say: "The officer has two jobs at once. She enforces the court's conditions, and she helps the client succeed. Good officers say this out loud on day one." },
      {
        say: "Here is a plain agenda. Welcome her, explain the conditions in everyday words, learn her situation, and set the next date before she leaves.",
        board: {
          title: "Agenda for a first meeting",
          lines: [
            "1 Welcome and explain the officer's two roles",
            "2 Go through each condition in plain words",
            "3 Ask about housing, work, family and transport",
            "4 Agree on a first small goal and the next date",
          ],
        },
      },
      {
        say: "Honesty about limits comes early. Probation is not therapy. What she tells the officer can go to the court if it bears on her conditions.",
        board: {
          title: "What the officer says about privacy",
          lines: [
            "I will keep most of what you tell me to myself",
            "I must report anything that bears on your conditions",
            "I must report any risk of harm to you or others",
            "Better to say this on day one than to break a promise",
          ],
        },
      },
      {
        check: {
          ask: "Dana asks, \"Whatever I say stays between us, right?\" What is the honest answer?",
          replies: [
            "Yes, everything is private",
            "Not all. I must report what bears on your conditions or on safety",
            "I never write anything down",
            "Only the court sees the file, so do not worry",
          ],
          right: 1,
          why: "An officer cannot promise secrecy. Being clear at the start protects trust, since a promise broken later does more harm than a limit stated now.",
        },
      },
      {
        say: "Now the skill that research supports most: motivational interviewing. It rests on four moves, summed up as OARS, from Miller and Rollnick's work.",
        board: {
          title: "OARS",
          lines: [
            "Open questions: how, what, tell me about",
            "Affirmations: name a real strength",
            "Reflections: say back what you heard",
            "Summaries: pull the threads together",
          ],
        },
      },
      { say: "Why not just tell her what to do? People argue against advice they did not choose. When they hear their own reasons for change, they believe them." },
      { say: "An open question cannot be answered yes or no. \"Do you have a job?\" closes. \"What does a normal workday look like for you?\" opens." },
      {
        check: {
          ask: "Which question is the best OPEN question for a first meeting?",
          replies: [
            "Are you going to pay your restitution?",
            "Did you read your conditions?",
            "What would make the next 18 months go well for you?",
            "You have a job, right?",
          ],
          right: 2,
          why: "It cannot be answered yes or no, and it asks for her goals. The others are closed or carry a hint of accusation.",
        },
      },
      { say: "A reflection comes next. If Dana says, \"I just want this over with,\" the officer might say, \"You are tired of being watched and want your life back.\"" },
      { say: "Come to the demonstration table. An intake sheet and a script are laid out. You will plan the questions and the reflections." },
      {
        lab: {
          title: "Plan the first meeting",
          at: 0,
          intro: "Come to the demonstration table. Dana's intake sheet and a blank script. Help the officer plan her first meeting.",
          steps: [
            {
              do: "Read the intake sheet",
              see: "Dana: lives with her sister, works part time at a bakery, no car, owes $50 a month in restitution. Her note says, \"I messed up. I want to move on, but the bus to the office takes an hour.\"",
            },
            {
              do: "Choose an opening question",
              ask: "Which opening best builds trust?",
              replies: [
                "Why did you steal?",
                "Tell me how things are going at home and at work right now.",
                "Do you understand that I can send you to jail?",
              ],
              right: 1,
              why: "An open, neutral question invites her story. Leading with blame or a threat makes people guard themselves, and the officer learns little.",
            },
            {
              do: "Give a reflection",
              ask: "Dana says the bus takes an hour. Which reply is a good reflection?",
              replies: [
                "That is not an excuse.",
                "Getting here is a real effort for you, and you still want to meet your conditions.",
                "Everyone has a long bus ride.",
              ],
              right: 1,
              why: "It repeats her meaning and affirms her effort. It also opens the door to solving the problem, such as phone check-ins or a closer office.",
            },
            {
              do: "Explain a condition",
              ask: "Which sounds best for \"restitution\"?",
              replies: [
                "Pursuant to the order, remit $50 monthly.",
                "The court asked you to pay back $50 each month to the person you took from.",
                "Pay it or else.",
              ],
              right: 1,
              why: "Plain words, with the reason, are understood and remembered. Legal phrasing and threats are neither.",
            },
          ],
          record: "In your own words: what do you want Dana to feel at the end of the hour?",
          after: "Good. Respected, clear about the rules and a little hopeful. The rest of supervision is built on that hour.",
        },
      },
      { say: "Boundaries matter too. An officer takes no gifts, does no private favors and never mixes in a personal relationship. Keep it professional and kind." },
      { say: "The officer ends by writing a short supervision plan: two goals, the dates and who does what. The client gets a copy." },
      {
        note: {
          prompt: "Write two goals for Dana's first six weeks, each small and measurable, as the officer would put in her plan.",
          example: "Keep every appointment for six weeks. Make the first two $50 payments by their due dates.",
        },
      },
      { pause: PAUSE },
      { say: "That plan is what an employer, a judge or a supervisor will see. Write it so a stranger could follow it without asking you anything." },
    ],
    recap: [
      "Read the file before the first meeting, and explain the officer's two roles out loud.",
      "Never promise full secrecy. State the limits of confidentiality at the start.",
      "OARS: open questions, affirmations, reflections and summaries draw out a client's own reasons.",
      "Explain conditions in plain words and end with a written plan of small, measurable goals.",
    ],
    words: [
      { term: "supervision plan", means: "a written plan of goals, dates and duties for a client" },
      { term: "motivational interviewing", means: "a way of talking that draws out a person's own reasons to change" },
      { term: "open question", means: "a question that cannot be answered with yes or no" },
      { term: "reflection", means: "saying back what you heard, in your own words" },
      { term: "confidentiality", means: "keeping what a person says private, within stated limits" },
    ],
    homework: {
      deed: "Practice open questions and reflections with a friend",
      how: "1. Pick a friend or family member and ask permission to practice a listening skill for ten minutes. 2. Ask about their week using only open questions, no yes-or-no ones. 3. After each answer, say a reflection back before asking another question. 4. Afterward write down three open questions and three reflections you used, and one that felt awkward.",
    },
  },
  {
    id: "cj203-10",
    title: "On the job: the incident report and keeping people safe",
    minutes: 13,
    goals: [
      "Write an incident report that states observed facts and no opinions",
      "Describe the duty to report and the purpose of PREA",
      "Choose calm steps that lower the temperature of a tense moment",
    ],
    steps: [
      {
        say: "Meet Officer Reyes on the evening shift in a county jail. At 2:10 she sees a shove in the dayroom. By the end of her shift she must write it up.",
        board: {
          title: "CJ 203 · Lesson 10: The incident report",
          lines: [
            "Who, what, when, where: facts she saw and heard",
            "What she did, and when",
            "Who else was told or came",
            "No opinions, no guesses, no labels",
          ],
        },
      },
      { say: "A facility officer's day is counts, rounds, searches, key control and paperwork. Most of the paper is routine. The incident report is where it counts." },
      { say: "Supervisors, lawyers and sometimes juries read reports, sometimes years later. A clear report protects everyone involved, including her." },
      {
        say: "Write what you saw and heard, not what you think it meant. \"He was angry\" is a guess. \"His voice was raised and his fists were clenched\" is a fact.",
        board: {
          title: "Fact or opinion?",
          lines: [
            "Fact: \"He pushed him with both hands at 14:10\"",
            "Opinion: \"He obviously wanted a fight\"",
            "Fact: \"She said, 'Keep your hands off me'\"",
            "Opinion: \"She had a bad attitude\"",
          ],
        },
      },
      {
        check: {
          ask: "Which sentence belongs in an incident report?",
          replies: [
            "He is a troublemaker who started it",
            "I saw him push the other man with both hands",
            "He seemed to be looking for trouble",
            "Everyone knows she hates him",
          ],
          right: 1,
          why: "It states what the officer saw. The others are character labels or guesses, which can mislead a reader and be used against the officer.",
        },
      },
      { say: "Use exact times, exact places and the words people said, in quotes. Name who came and when. If you did not see it, say who told you." },
      { say: "Never alter a report after it is filed. If you made a mistake, add a dated correction. A changed report looks like a cover-up." },
      {
        say: "Another duty runs through every facility. The Prison Rape Elimination Act of 2003 set national standards: zero tolerance for sexual abuse.",
        board: {
          title: "PREA in plain words",
          lines: [
            "Passed by Congress in 2003, standards issued in 2012",
            "Covers prisons, jails, lockups and juvenile facilities",
            "Zero tolerance for sexual abuse and harassment",
            "Staff must report any knowledge or suspicion at once",
          ],
        },
      },
      { say: "People held can report too: to staff, to a hotline or to an outside agency. Staff may never retaliate against someone who reports." },
      {
        check: {
          ask: "An officer hears a rumor that a staff member is pressuring a person in custody. What should she do?",
          replies: [
            "Wait to see whether it is true",
            "Ask the staff member herself and handle it quietly",
            "Report it at once through the chain of command, as the rules require",
            "Tell the other officers to watch him",
          ],
          right: 2,
          why: "PREA standards require staff to report any knowledge or suspicion immediately. Investigating or keeping it quiet is not her role and can leave a person unprotected.",
        },
      },
      { say: "Most trouble is stopped before it becomes a report. Good officers lower the temperature with plain, calm steps." },
      {
        say: "Keep a safe distance. Use a calm, low voice. Give one clear direction at a time. Offer a choice when you can, and call for help early.",
        board: {
          title: "Calming a tense moment",
          lines: [
            "Space: stay out of arm's reach, stand at an angle",
            "Voice: low, slow, no sarcasm",
            "Clear directions: one at a time",
            "Call for help early, not late",
          ],
        },
      },
      { say: "Time to write. Here is a draft by a new officer who filed a report on the shove. Fix it to the standard we just set." },
      {
        code: {
          title: "Fix the incident report",
          kind: "write",
          prompt: "Rewrite this report so it states only what the officer saw, heard and did. Include times. Keep it to about 70 to 170 words.",
          starter: "Inmate Reed obviously wanted a fight and had a bad attitude. He seemed angry and I think he started it. I stopped it.",
          tests: [
            { name: "70 to 170 words", words: [70, 170] },
            { name: "Gives at least two clock times, like 14:10", count: "\\b\\d{1,2}:\\d{2}\\b", min: 2 },
            { name: "Says what the officer saw or heard", uses: "\\bI (saw|heard|observed)\\b" },
            { name: "Quotes what was said", uses: "\"[^\"]+\"" },
            { name: "No opinions or labels", lacks: "\\b(obviously|clearly|seemed|probably|attitude|troublemaker|thug|I think)\\b", flags: "i" },
          ],
          hints: [
            "Start with the time and place: \"At 14:10 in the dayroom...\"",
            "Use \"I saw\" and \"I heard\", and quote the words people said.",
            "Give a second time for when you called for help, and list who arrived.",
          ],
          solution: "At 14:10 on March 3, in the dayroom of Housing Unit B, I heard raised voices and saw two men, Lopez and Reed, standing about two feet apart. I saw Reed push Lopez in the chest with both hands. Lopez stepped back and said, \"Keep your hands off me.\" I ordered both men to separate and face the wall, and they complied. At 14:12 I called the control room and requested a supervisor and medical staff. Lopez had a red mark on his chest. Neither man reported pain. Sergeant Moore arrived at 14:15.",
          review: "The professor looks for times, observed facts, quoted words and no opinions or labels.",
          after: "That is a report a supervisor can rely on. Notice how much easier it is to write facts than to defend a guess.",
        },
      },
      { say: "Agencies differ on names. Many now say incarcerated person in place of inmate. Use whatever your agency's policy says, and use it consistently." },
      {
        explain: {
          ask: "In your own words: why does an incident report state only facts, and what could go wrong if it does not?",
          look: ["fact", "opinion", "observed", "lawyer", "court", "bias", "trust"],
          model: "A report may be read by supervisors, lawyers and judges. Opinions can be wrong, unfair or hard to defend, and they can hide what really happened. Facts, with times and quotes, let readers decide for themselves.",
        },
      },
      { pause: PAUSE },
      { say: "Safe facilities depend on routine, honest paperwork, and officers who speak up. Next we follow a person to the day he goes home." },
    ],
    recap: [
      "An incident report states what you saw, heard and did, with times and quoted words. No guesses or labels.",
      "Never change a filed report. Add a dated correction instead.",
      "PREA sets zero tolerance for sexual abuse, and staff must report any knowledge at once.",
      "Calm distance, a low voice, one direction at a time and early help prevent most incidents.",
    ],
    words: [
      { term: "incident report", means: "a written account of an event, filed by the staff who saw it" },
      { term: "chain of command", means: "the order of supervisors a report goes through" },
      { term: "PREA", means: "Prison Rape Elimination Act: national standards against sexual abuse in custody" },
      { term: "de-escalation", means: "calm steps that lower tension and prevent force" },
      { term: "retaliation", means: "punishing someone for making a report" },
    ],
    homework: {
      deed: "Write a fact-only report of something you saw",
      how: "1. Think of a small, ordinary event from this week, such as a minor car bump, a dropped tray or a fast-moving dog. 2. Write a report of 80 to 150 words with the time, place, what you saw and heard, and what you did. 3. Read it back and cross out every opinion, label or guess. 4. Keep the clean copy and the marked-up draft.",
    },
  },
  {
    id: "cj203-11",
    title: "On the job: a release plan and the reentry caseworker",
    minutes: 14,
    goals: [
      "Build a release checklist covering documents, housing, work and health",
      "Explain why identification comes first for everything else",
      "Write a respectful email introducing a client to a possible employer",
    ],
    steps: [
      {
        say: "Meet Marcus, 34, released Friday after four years in prison. He leaves with a bus voucher and a bag of belongings. He needs a plan before he leaves.",
        board: {
          title: "CJ 203 · Lesson 11: The release plan",
          lines: [
            "Client: Marcus, 34, four years served, release Friday",
            "Caseworker starts the plan months before the day",
            "Goals: a place to sleep, a way to earn, health care",
            "And a first report date to his supervision officer",
          ],
        },
      },
      { say: "A reentry caseworker works inside or outside the walls. She helps a person line up what he will need in the first days, the riskiest of all." },
      { say: "The first weeks and months after release carry the greatest risk of reoffending, relapse and homelessness. So the plan has to be ready on day one." },
      {
        say: "Start with identification. Almost nothing else works without it, because employers and agencies must see it.",
        board: {
          title: "Documents first",
          lines: [
            "Photo ID: a state ID or driver's license",
            "Social Security card",
            "Birth certificate, from the birth state's records office",
            "These open the way to work, housing and benefits",
          ],
        },
      },
      { say: "Here is why. For a new hire, the worker fills in Form I-9 and the employer checks his papers, such as a license and a Social Security card." },
      {
        check: {
          ask: "Why should the caseworker start on identification months before release?",
          replies: [
            "Because ID is a privilege he earns later",
            "Employers and agencies need it, and a birth certificate can take weeks",
            "Because judges require it",
            "Because it is optional",
          ],
          right: 1,
          why: "A birth certificate by mail can take weeks, and the ID chain depends on it. Without ID a man cannot start a job, rent a room or open an account.",
        },
      },
      {
        say: "Housing is next. Where he sleeps on night one must be settled before the door opens. Options run from family to a shelter.",
        board: {
          title: "Housing options, best fit first",
          lines: [
            "Family or a friend, if safe and willing",
            "Transitional housing: a bed for weeks or months",
            "Supportive or treatment housing, where needed",
            "Shelter: the last backstop, never a plan alone",
          ],
        },
      },
      { say: "Health matters too. Medicaid handling during custody varies by state, and many states suspend rather than end it. Ask. Plan a supply of any medicine." },
      { say: "Work comes last in line only because the rest makes it possible. Jobs need ID, a phone, transport and a plain, honest story about the past." },
      {
        check: {
          ask: "Marcus has a job offer for Monday but no bed for Friday night. What is the right order of work for the caseworker?",
          replies: [
            "Celebrate the job offer and plan housing later",
            "Secure housing for Friday first, since a stable place makes the job possible",
            "Cancel the job until he finds a home",
            "Leave both to Marcus alone",
          ],
          right: 1,
          why: "A safe place to sleep on night one supports everything else. A man with no bed often loses the job within days, so housing comes first.",
        },
      },
      {
        say: "The law has some help. Many states and cities delay the record question on job applications, often called ban the box. Check your state's rules.",
        board: {
          title: "Work and the record",
          lines: [
            "Many places delay the record question until later",
            "Employers must follow federal background check rules",
            "A tax credit and a bonding program may help employers",
            "The client decides what to say, and never lies on a form",
          ],
        },
      },
      { say: "Come to the demonstration table. Marcus's release checklist has some blanks. Find the ones that cannot wait." },
      {
        lab: {
          title: "Check Marcus's release packet",
          at: 0,
          intro: "Come to the demonstration table. Marcus's packet, with blanks and a few things done. Tell me what cannot wait.",
          steps: [
            {
              do: "Read the packet",
              see: "Done: state ID application filed, bed at a transitional house for 30 days. Blank: birth certificate, Social Security card, medicine supply, first report date, phone, job lead.",
            },
            {
              do: "Choose the first blank",
              ask: "Which blank should the caseworker fill first?",
              replies: ["The job lead", "The birth certificate, since the ID and card need it", "The phone"],
              right: 1,
              why: "In many states a birth certificate is needed for the ID and the card, which employers need. It can also take weeks, so it goes first.",
            },
            {
              do: "Check the report date",
              ask: "Marcus does not know when to report to his parole officer. Why is this urgent?",
              replies: [
                "It is not urgent",
                "Missing the first report is a violation that can send him back",
                "Only the officer cares",
              ],
              right: 1,
              why: "The first report date is a condition of release. Missing it because no one told him sets him up to fail for nothing.",
            },
            {
              do: "Check the medicine",
              ask: "Marcus takes a daily medication. What does the caseworker ask?",
              replies: [
                "Nothing, it is his business",
                "How many days of medicine he leaves with, and where he sees a doctor next",
                "Whether he can do without it",
              ],
              right: 1,
              why: "A gap in medicine in the first week is a health risk and a barrier to work. A supply and an appointment prevent it.",
            },
          ],
          record: "In your own words: which item would you do first for Marcus, and why?",
          after: "Good. Identification, a place to sleep, medicine and the first report date carry everything after them.",
        },
      },
      { say: "Now the result told to someone. With Marcus's written permission, the caseworker writes to an employer who hires people with records. Fix this draft." },
      {
        code: {
          title: "Write the introduction email",
          kind: "write",
          prompt: "Rewrite this note into a short, respectful email to an employer. Mention his written permission, his skills, and ask for a 15 to 30 minute meeting. About 70 to 150 words.",
          starter: "Hi, I have a guy who just got out and needs a job. Can you take him? He did time for burglary. Call me.",
          tests: [
            { name: "70 to 150 words", words: [70, 150] },
            { name: "Says the client gave permission", uses: "\\b(permission|consent|agreed)\\b", flags: "i" },
            { name: "Asks for a short meeting", uses: "(15|20|30)[- ]minute", flags: "i" },
            { name: "Thanks the reader", uses: "thank", flags: "i" },
            { name: "Uses no labels like felon or ex-con", lacks: "\\b(felon|ex-?con|criminal|convict)\\b", flags: "i" },
          ],
          hints: [
            "Open with who you are and why you are writing.",
            "Say what skill he has, such as a forklift certificate, and that he has given permission.",
            "Close with a clear ask: a 20 minute meeting this week, and thank them.",
          ],
          solution: "Dear Ms. Alvarez, I am a reentry caseworker with the county community services office. With his written permission, I am writing about Marcus Hill, who completed a forklift certificate this spring and is looking for warehouse work. He is reliable, on time and ready to start. Could we meet for 20 minutes this week to talk about your openings? I can also explain a federal tax credit and a bonding program that may be available to employers. Thank you for your time. Sincerely, Jordan Lee, Reentry Caseworker, 555-0100.",
          review: "The professor looks for permission, a concrete skill, a specific ask and a respectful tone with no labels.",
          after: "That email opens a door without begging or labels. Marcus decides when and how to tell his own story.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does the caseworker get the client's permission before sharing anything about him?",
          look: ["permission", "privacy", "trust", "choice", "record", "control", "law"],
          model: "A client's records and history are private. He decides what to share and with whom. Permission respects that, keeps trust and avoids breaking privacy rules, and a person who controls his own story is more likely to keep working with you.",
        },
      },
      { pause: PAUSE },
      { say: "A good plan does not guarantee success. It removes the avoidable reasons for failure. Next lesson we look at the same field from the policy desk." },
    ],
    recap: [
      "Start months ahead. Identification opens work, housing and benefits, and a birth certificate can take weeks.",
      "Cover a place to sleep, medicine, a phone and the first report date before release day.",
      "Many places delay the record question on applications. The client decides what to say, and never lies on a form.",
      "Get written permission before sharing a client's information, and write to employers in plain, respectful words.",
    ],
    words: [
      { term: "reentry", means: "the return of a person from prison or jail to the community" },
      { term: "release plan", means: "a written plan for housing, documents, work and health at release" },
      { term: "Form I-9", means: "the form employers use to confirm identity and the right to work" },
      { term: "ban the box", means: "a rule that delays the record question on job applications" },
      { term: "transitional housing", means: "temporary housing that bridges release and a stable home" },
    ],
    homework: {
      deed: "Make a release-day checklist from official sources",
      how: "1. Look up your state's rules for a first state ID or replacement birth certificate and note the fees and papers needed. 2. Look up how to replace a Social Security card. 3. Make a one-page checklist of documents, housing, health, phone and work with the steps in order. 4. Keep the page.",
      link: "https://www.ssa.gov",
    },
  },
  {
    id: "cj203-12",
    title: "On the job: the policy memo and the budget",
    minutes: 14,
    goals: [
      "Write a short memo that puts the recommendation first",
      "Use a spreadsheet to compare the cost of a program with its savings",
      "Report honestly the limits of the evidence behind a recommendation",
    ],
    steps: [
      {
        say: "Meet Priya, a county budget analyst. The commissioners ask: should the county fund a job-training pilot for people leaving the jail? She has a week.",
        board: {
          title: "CJ 203 · Lesson 12: The policy memo",
          lines: [
            "Question: fund a job-training pilot for 100 people?",
            "Her tools: a spreadsheet, data and a short memo",
            "Readers: busy commissioners who read the top first",
            "Her duty: an honest number with its limits",
          ],
        },
      },
      { say: "Policy staff work in county offices, state departments of corrections, courts, legislatures and research groups. The main product is a memo." },
      { say: "Her sources are public. The Bureau of Justice Statistics publishes national numbers. States report their own. CrimeSolutions rates programs." },
      {
        say: "A good memo puts the answer first. Commissioners may read only the opening lines, so those lines must carry the whole recommendation.",
        board: {
          title: "Shape of a policy memo",
          lines: [
            "Top: the recommendation in one or two sentences",
            "Middle: the cost, the benefit and the evidence",
            "Then: risks and what we do not know",
            "End: the next step and when you will report back",
          ],
        },
      },
      {
        check: {
          ask: "Priya's first draft starts with three paragraphs of history. What should she change?",
          replies: [
            "Nothing, history comes first",
            "Move the recommendation to the top and shorten the history",
            "Delete the numbers",
            "Add more history",
          ],
          right: 1,
          why: "Readers decide fast. The recommendation goes first, with the cost and the evidence after it for anyone who wants to check.",
        },
      },
      { say: "Now the spreadsheet. She opens Excel or Google Sheets and lists the program's cost and the savings if a few people avoid returning to custody." },
      {
        say: "Each row is one assumption, kept visible. A formula does the math. If a commissioner challenges a figure, she changes one cell and the totals update.",
        board: {
          title: "A simple budget sheet",
          lines: [
            "A: Item · B: Amount",
            "Cost per person $2,500 × 100 people = $250,000",
            "Savings per avoided return $40,000 (an assumption)",
            "Break-even = cost ÷ savings, rounded up to whole people",
          ],
        },
      },
      { say: "Break-even answers a fair question. How much has the program to work before it pays for itself?" },
      {
        solve: {
          title: "Break-even point",
          prompt: "A pilot costs $250,000. Each avoided return to prison saves $40,000. What is the smallest whole number of avoided returns that makes the pilot pay for itself?",
          answer: 7,
          unit: "people",
          hints: [
            "Divide the cost by the savings per person: 250,000 ÷ 40,000.",
            "That is 6.25. You cannot avoid a quarter of a person, so round up.",
          ],
          solution: "250,000 ÷ 40,000 = 6.25. Six avoided returns saves $240,000, which is not enough. Seven saves $280,000, so the answer is 7.",
          after: "Seven of 100 is a fair target. Compare it with the study's result and the memo almost writes itself.",
        },
      },
      { say: "Ethics now. An analyst is paid to inform, not to please. Hiding a weak study or picking only good numbers misleads people who decide on others' lives." },
      {
        say: "Her rules: show the range, name the weak spots, protect privacy, and disclose any link between the writer and the program.",
        board: {
          title: "An analyst's honesty rules",
          lines: [
            "Give a range, not one hopeful number",
            "Say what the evidence cannot show",
            "Use counts and averages, never names of clients",
            "State any conflict of interest",
          ],
        },
      },
      {
        check: {
          ask: "The best study found a drop of 5 to 10 points. Which line best serves the commissioners?",
          replies: [
            "The program cuts reoffending by 10 points",
            "The program works, so fund it",
            "One strong study found 5 to 10 points. We may differ, so pilot and recount",
            "The program has not been studied",
          ],
          right: 2,
          why: "It gives the range, names the evidence and admits uncertainty, then recommends a step that tests the claim locally. Picking the best number would overstate it.",
        },
      },
      {
        note: {
          prompt: "Write two sentences that tell a commissioner what a study shows and what it cannot show, honestly and plainly.",
          example: "One lottery study found a drop of 5 to 10 points. It was run elsewhere, so our county may see different results.",
        },
      },
      { say: "Records need care. Substance use treatment records carry extra federal privacy rules, and health records fall under HIPAA. Analysts use totals." },
      { say: "Here is Priya's weak draft. Rewrite it into a short memo with the recommendation first, the money, the evidence, and the limits." },
      {
        code: {
          title: "Write the policy memo",
          kind: "write",
          prompt: "Write a three-paragraph memo of 90 to 200 words: recommendation first, then cost and benefit with a dollar figure, then the evidence and its limits.",
          starter: "Everyone knows this program works. We should obviously fund it.",
          tests: [
            { name: "90 to 200 words", words: [90, 200] },
            { name: "Three or four paragraphs", paragraphs: [3, 4] },
            { name: "States a recommendation", uses: "\\brecommend", flags: "i" },
            { name: "Gives a dollar figure", uses: "\\$\\s?\\d" },
            { name: "Names the evidence or an estimate", uses: "\\b(evidence|study|trial|estimate)\\b", flags: "i" },
            { name: "No overclaiming", lacks: "\\b(obviously|everyone knows|guarantee|always works)\\b", flags: "i" },
          ],
          hints: [
            "Open with \"I recommend...\" and the one-year, 100-person pilot.",
            "Next paragraph: $250,000 cost, and the savings if people avoid returning, labeled an estimate.",
            "Last paragraph: the study is one study, our county may differ, and we will recount after a year.",
          ],
          solution: "I recommend that the county fund a one-year job-training pilot for 100 people leaving the jail, at a cost of $250,000.\n\nThe cost is $2,500 per person. If the program avoids 8 returns to custody at $40,000 each, savings would be $320,000, so the pilot pays for itself if at least 7 returns are avoided. These figures are an estimate built on assumptions listed in the attached sheet.\n\nThe best evidence is one randomized study that found a drop of 5 to 10 points in returns. Our county may differ, and the weaker studies are less certain. I recommend we count results after one year and report them to the board whether they are good or bad.",
          review: "The professor looks for a recommendation up top, a dollar figure, honest limits and no overclaiming.",
          after: "That memo can be read in thirty seconds and defended for an hour. That is the standard.",
        },
      },
      { pause: PAUSE },
      { say: "Unit 3 is done. You have been the officer, the caseworker and the analyst. In Unit 4 you build something real that you can keep and show." },
    ],
    recap: [
      "A policy memo puts the recommendation first, then cost, evidence, risks and the next step.",
      "A spreadsheet with one assumption a row and formulas lets anyone check or change the numbers.",
      "Break-even asks how much a program must work to pay for itself. Round up to whole people.",
      "Report ranges and limits, protect privacy and disclose conflicts. Honesty is the analyst's real product.",
    ],
    words: [
      { term: "policy memo", means: "a short document that recommends a decision to leaders" },
      { term: "break-even", means: "the point where savings equal cost" },
      { term: "assumption", means: "a figure used because the real one is not known" },
      { term: "conflict of interest", means: "a tie that could bias a person's advice" },
      { term: "aggregate data", means: "totals and averages that do not name individuals" },
    ],
    homework: {
      deed: "Write a one-page memo on a real local or state corrections question",
      how: "1. Pick a question, such as whether your county should fund a reentry program. 2. Find one number from the Bureau of Justice Statistics or your state's department of corrections, and note its source. 3. Build a small sheet in Excel or Google Sheets with cost, savings and break-even. 4. Write a 150 to 250 word memo, recommendation first, with limits stated. Keep both files.",
      link: "https://bjs.ojp.gov",
    },
  },
  {
    id: "cj203-13",
    title: "Project: plan a reentry guide for your county",
    minutes: 13,
    goals: [
      "Choose the reader and the scope of a two-page reentry guide",
      "List the questions a returning person has and where each answer lives",
      "Write a purpose statement that says what the guide is and is not",
    ],
    steps: [
      {
        say: "Your project for Unit 4 is one thing you can really make and keep: a two-page reentry guide for your own county, for a person coming home.",
        board: {
          title: "CJ 203 · Lesson 13: Plan the guide",
          lines: [
            "The project: a two-page reentry guide for your county",
            "Lesson 13 plan it · 14 build it · 15 check it",
            "Lesson 16 finish it and show it",
            "Each lesson's homework is that step, done in real life",
          ],
        },
      },
      { say: "Why this project? Lesson 11 showed that people come home to a maze. A clear local guide is a real tool that libraries and reentry groups use." },
      {
        say: "You need no prison, no client and no special access. Everything you will use is public: websites, public offices and a phone call.",
        board: {
          title: "What you need, and what you do not",
          lines: [
            "Need: a computer or phone, paper, a few free hours",
            "Need: public websites, a county office, the library",
            "Do not need: any client, any private file, any access",
            "Never: give advice on a person's own case",
          ],
        },
      },
      { say: "You will not give advice to any person about his own case. You are collecting plain, checked, public information, and saying where it comes from." },
      {
        say: "Plan starts with the reader. Picture one person, say a man home after three years with no car, no ID and a sister's couch to sleep on.",
        board: {
          title: "Know your reader",
          lines: [
            "Who: a person home from jail or prison, or a family member",
            "Situation: first weeks, short on money, maybe no phone",
            "Reading: plain words, short lines, no legal jargon",
            "Medium: a printed page that can be handed over",
          ],
        },
      },
      {
        check: {
          ask: "Which choice best serves a reader with no car and a tight budget?",
          replies: [
            "A long website that needs a laptop and a login",
            "Two printed pages with phone numbers, hours, bus-reachable offices and costs",
            "A list of national organizations only",
            "A guide in legal language",
          ],
          right: 1,
          why: "Plain, printable pages with phone, hours, costs and getting-there details fit a person with few resources. Long or distant lists leave him stuck.",
        },
      },
      {
        say: "Now scope. Two pages hold perhaps eight to twelve topics. Pick the ones that decide the first weeks, and leave the rest for later.",
        board: {
          title: "Scope: first-weeks topics",
          lines: [
            "ID, birth certificate and Social Security card",
            "A place to sleep, and a meal",
            "Work help, such as an American Job Center",
            "Health care, medicine and mental health",
            "Supervision rules and who to call; free legal help",
          ],
        },
      },
      { say: "For each topic, list the plain questions. Where do I get an ID? What does it cost? Which office? What do I bring? Questions first, answers second." },
      { say: "Next, where answers live. Government sites ending in dot gov, your county clerk, the public library, and local nonprofits. Prefer official ones." },
      {
        check: {
          ask: "You find a phone number for a shelter on a random website. What is the best next step?",
          replies: [
            "Print it, since it is online",
            "Confirm it on the shelter's own or an official page, or by calling, then note the date",
            "Ask a friend if he has heard of it",
            "Skip checking, because most are right",
          ],
          right: 1,
          why: "Numbers and hours go stale quickly. A guide with a wrong number can leave someone without a bed, so each entry is confirmed at its source.",
        },
      },
      { say: "Plan your time. The project is four sittings. Plan now, build in lesson 14, check in 15, finish in 16. Put them on your calendar today." },
      { say: "Also decide the limits in writing. Information, not advice. For legal problems, point to a free legal aid office or a bar referral service." },
      { say: "Next the purpose statement. It is the top of your plan and the top of your guide, and it keeps you from trying to cover everything." },
      {
        code: {
          title: "Write the purpose statement",
          kind: "write",
          prompt: "Write a purpose statement of 30 to 90 words: who the guide is for, what it covers, and that it is information, not legal advice.",
          starter: "A guide for criminals.",
          tests: [
            { name: "30 to 90 words", words: [30, 90] },
            { name: "Names the county or place", uses: "\\b(county|city|town)\\b", flags: "i" },
            { name: "Names what it covers", uses: "\\b(ID|housing|work|documents?|health)\\b", flags: "i" },
            { name: "Says it is not legal advice", uses: "not (a form of )?legal advice", flags: "i" },
            { name: "Uses no labels like criminals or felons", lacks: "\\b(criminals?|felons?|ex-?cons?)\\b", flags: "i" },
          ],
          hints: [
            "Start with the reader: people coming home to your county after jail or prison.",
            "Name three or four topics, such as ID, housing, work and health care.",
            "End with one plain line: this is information, not legal advice.",
          ],
          solution: "This guide is for people coming home to Maple County after time in jail or prison, and for the family members helping them. It covers the first weeks: getting ID, finding a place to sleep, looking for work, health care and meeting supervision rules. It is information, not legal advice. Every entry shows the date it was last checked.",
          review: "The professor looks for a clear reader, a stated scope, respectful words and the not-legal-advice line.",
          after: "That statement is your compass. When you wonder whether to add something, ask if it serves that reader in the first weeks.",
        },
      },
      {
        note: {
          prompt: "List the ten questions your reader will have, in his words, and next to each one the place you will look for the answer.",
          example: "Where do I get a state ID? State motor vehicle office website. Where can I sleep tonight? County human services line.",
        },
      },
      { pause: PAUSE },
      { say: "Keep that list. It is your project plan, and lesson 14 turns each question into a checked entry." },
    ],
    recap: [
      "Picture one reader, then write plain, printable pages that fit his situation.",
      "Scope to the first weeks: documents, a place to sleep, work, health, and supervision rules.",
      "List the reader's questions first and note where each answer lives, preferring official sources.",
      "State the limits in writing: information, not legal advice, with a pointer to free legal aid.",
    ],
    words: [
      { term: "scope", means: "what a project covers and what it leaves out" },
      { term: "primary source", means: "the office or agency that itself provides the service" },
      { term: "purpose statement", means: "a few lines that say who a document is for and what it covers" },
      { term: "legal aid", means: "free or low-cost legal help for people who qualify" },
      { term: "resource guide", means: "a short list of services with how to reach each" },
    ],
    homework: {
      deed: "Plan your reentry guide: reader, scope, questions, sources",
      how: "1. Choose your county and write the purpose statement from class. 2. List eight to twelve topics, and under each the plain questions a returning person would ask. 3. Next to each topic, note two likely official sources, such as a dot-gov page or a county office. 4. Put four work sessions on your calendar for the next lessons. Keep the plan page.",
      link: "https://www.careeronestop.org",
    },
  },
  {
    id: "cj203-14",
    title: "Project: gather and write the entries",
    minutes: 14,
    goals: [
      "Gather facts for a resource entry from official sources",
      "Write entries that show who qualifies, the cost, how to reach it and a checked date",
      "Keep a source log so every fact can be traced",
    ],
    steps: [
      {
        say: "Lesson 14 is the build. You turn your list of questions into real entries, each one checked at its source and dated.",
        board: {
          title: "CJ 203 · Lesson 14: Build the entries",
          lines: [
            "One entry per service, in one fixed format",
            "Every fact traced to a source",
            "Call or visit official pages to confirm",
            "Write in plain words a stranger can follow",
          ],
        },
      },
      { say: "Call it a source log. For every fact you note where it came from and when you looked. It takes seconds and saves your guide's reputation." },
      {
        say: "Use a spreadsheet or a plain table with fixed columns. Excel or Google Sheets works, and each row is one service.",
        board: {
          title: "A source log, one row per service",
          lines: [
            "Service · Phone · Website · Address and hours",
            "Who can use it · Cost · What to bring",
            "Source link · Date checked · Checked by",
            "Notes: anything unclear to ask on the phone",
          ],
        },
      },
      { say: "Start with the website. Read what the office says about who is eligible and what to bring. Note the page address and today's date." },
      { say: "Then confirm by phone when something is unclear. Asking a public office a general question, like what papers an ID needs, is ordinary and welcome." },
      {
        check: {
          ask: "On a call to a public office, which is the right kind of question for your guide?",
          replies: [
            "Can you tell me what my friend should do about his case?",
            "What documents does a person need to bring to get a state ID, and what does it cost?",
            "Can I see someone's file?",
            "Will you promise a result for a client?",
          ],
          right: 1,
          why: "A general question about the public process gets you facts for the guide. Asking about a person's file or for a promise is not your role and staff cannot answer it.",
        },
      },
      {
        say: "On the call, say you are a student building a public guide. Be brief, write the answer down and thank them. Give no one's private details.",
        board: {
          title: "A short call script",
          lines: [
            "Hello, I am a student building a public resource guide",
            "What papers does a person need to get a state ID?",
            "What does it cost, and what are your hours?",
            "Thank you. May I note today's date as the check?",
          ],
        },
      },
      { say: "If no one answers, try again another hour, or use the office's own website. Record the attempt in your log so you remember what is still open." },
      {
        say: "Each entry has the same parts, so a reader can scan. Name, what it does, who can use it, cost, how to reach it, hours, and the date checked.",
        board: {
          title: "Parts of an entry",
          lines: [
            "Name and what it does, in one plain line",
            "Who can use it: any limits on age, place or income",
            "Cost: free, or the fee, with a note to confirm",
            "How to reach it: phone, address, bus if you know",
            "Hours and the date you last checked",
          ],
        },
      },
      { say: "Where costs vary by state or change often, say so. A hedge like fees vary, so check, is honest and keeps a reader from being surprised at the counter." },
      {
        check: {
          ask: "The ID office's site lists a fee, but the page is dated two years ago. What do you write?",
          replies: [
            "Copy the fee as printed",
            "Confirm the fee by phone or a newer page, and write it with today's date",
            "Leave out the cost",
            "Guess a round number",
          ],
          right: 1,
          why: "Old pages mislead. A confirmed figure with a checked date is something a reader can rely on, and an honest 'confirm before you go' covers future change.",
        },
      },
      { say: "Write in short sentences and active verbs, at a plain reading level. Say bring your birth certificate in place of documentation is required." },
      { say: "Now write one entry yourself. The starter is far too thin. Make it a full entry in the fixed format." },
      {
        code: {
          title: "Write one resource entry",
          kind: "write",
          prompt: "Write a state ID entry of 40 to 110 words: what it is, who can use it, the cost (or that fees vary), how to reach the office and the date checked.",
          starter: "Go to the DMV.",
          tests: [
            { name: "40 to 110 words", words: [40, 110] },
            { name: "Says who can use it", uses: "\\b(open to|eligible|anyone|any resident|must)\\b", flags: "i" },
            { name: "Gives the cost or that fees vary", uses: "\\b(fee|free|cost|\\$\\d+)", flags: "i" },
            { name: "Gives a phone number or a web address", uses: "(\\d{3}[-. ]\\d{4}|\\.gov|\\.org)" },
            { name: "Shows the date checked", uses: "\\b(last checked|checked on|verified|as of)\\b", flags: "i" },
          ],
          hints: [
            "Start with the name and what it does: a state ID from the motor vehicle office.",
            "Say who can apply, what to bring, and that fees vary by state.",
            "End with phone or website, hours and a line like Last checked: and the date.",
          ],
          solution: "State ID card, from the Department of Motor Vehicles. Open to any resident with proof of identity; bring a birth certificate and Social Security card, plus proof of address. Fee: varies by state, so check the office's site, and some states lower it after release. Apply in person at a local office or call 555-0140. Hours: weekdays, 8 to 5. Last checked: May 2.",
          review: "The professor looks for who qualifies, cost, contact details and a checked date, in plain words.",
          after: "A reader can use that entry at the counter with no further questions. Repeat that quality for each topic.",
        },
      },
      {
        explain: {
          ask: "In your own words: why do you keep a source log and a checked date for every entry?",
          look: ["trace", "source", "stale", "wrong", "trust", "update", "date"],
          model: "Phone numbers, hours and fees change. A source log lets me trace each fact and fix it fast. A checked date tells the reader how fresh the entry is. Together they keep the guide honest and trusted.",
        },
      },
      { pause: PAUSE },
      { say: "Aim to finish at least half of your entries before the next lesson. Lesson 15 is about finding what is wrong with them before a reader does." },
    ],
    recap: [
      "Keep a source log: one row per service with its source link and the date you checked it.",
      "Confirm unclear facts by phone with a general question about the public process, never about a person's case.",
      "Every entry has the same parts: what it does, who can use it, cost, how to reach it, hours and a checked date.",
      "Where costs or rules vary, say so plainly and tell the reader to confirm before going.",
    ],
    words: [
      { term: "source log", means: "a record of where each fact came from and when it was checked" },
      { term: "eligibility", means: "the rules for who can use a service" },
      { term: "verify", means: "to confirm a fact at its source" },
      { term: "stale", means: "out of date, no longer reliable" },
      { term: "hedge", means: "an honest note that a fact may vary or change" },
    ],
    homework: {
      deed: "Write at least six checked entries for your guide",
      how: "1. Open your plan from Lesson 13. 2. For six topics, read the official page, call one office with a general question if something is unclear, and fill a row of your source log. 3. Write each entry in the fixed format with a checked date. 4. Keep the source log and the entries in one file. Use only public information and no one's private details.",
    },
  },
  {
    id: "cj203-15",
    title: "Project: check it, test it, improve it",
    minutes: 13,
    goals: [
      "Re-check every number and fact in your guide against its source",
      "Test the guide with a real reader and fix what confuses him",
      "Cut jargon, hedge what may change and remove anything that could harm",
    ],
    steps: [
      {
        say: "A draft is not a finished guide. Today you do what a good editor does: check every fact, test it on a reader and fix what trips him.",
        board: {
          title: "CJ 203 · Lesson 15: Check and improve",
          lines: [
            "Check: every phone, address, fee and hour",
            "Test: a real reader tries to use it",
            "Improve: plain words, shorter lines, clear order",
            "Protect: nothing that could mislead or harm",
          ],
        },
      },
      { say: "First, the fact check. Go down the source log, open each source again or call, and match it to what you wrote. One wrong digit costs someone a day." },
      { say: "Keep score of your own work. It tells you how much is still unproven, and it is the same habit analysts use on a budget." },
      {
        solve: {
          title: "How much is verified?",
          prompt: "Your guide has 25 entries. You have re-checked 21 against their sources. What percent of the entries are verified?",
          answer: 84,
          unit: "percent",
          hints: [
            "Divide the checked entries by all entries: 21 ÷ 25.",
            "21 ÷ 25 = 0.84. Turn it into a percent.",
          ],
          solution: "21 ÷ 25 = 0.84, which is 84 percent. The other 4 entries still need a check before the guide goes out.",
          after: "Eighty-four is not done. The last four are the ones to call today.",
        },
      },
      {
        say: "Next, test it on a real reader. Hand it to a friend or relative and ask him to find three things. Watch, and do not explain.",
        board: {
          title: "A simple reader test",
          lines: [
            "Pick a reader who has not seen the guide",
            "Ask: find where to get an ID, and what to bring",
            "Time it, and note where he hesitates",
            "Do not explain, since a real reader cannot ask you",
          ],
        },
      },
      {
        check: {
          ask: "Your reader takes three minutes to find the ID entry. What is the most useful fix?",
          replies: [
            "Tell him to read more carefully",
            "Reorder the page and add bold topic headings so it can be scanned",
            "Make the text smaller to fit more",
            "Remove the entry",
          ],
          right: 1,
          why: "Hesitation shows a design problem, not a reader problem. Clear headings and an order that follows his first weeks let him find things fast.",
        },
      },
      {
        say: "Look for jargon. Words like eligibility, remit or documentation lose people. Swap them for who can apply, pay and what to bring.",
        board: {
          title: "Plain-word swaps",
          lines: [
            "eligibility → who can use it",
            "remit payment → pay",
            "documentation → papers to bring",
            "per diem or per annum → say the real amounts",
          ],
        },
      },
      {
        check: {
          ask: "Which rewrite of \"Eligibility determined per applicable criteria\" is best?",
          replies: [
            "Eligibility is subject to criteria",
            "Anyone age 18 or older who lives in the county can apply",
            "Ask the office",
            "Eligibility varies",
          ],
          right: 1,
          why: "It says who can use the service in plain words a reader can act on. The others repeat the vagueness or give nothing to act on, unless you truly cannot find the rule.",
        },
      },
      { say: "Look for what could harm. A wrong address, a promise of help that no office makes, or a label that shames a reader are all failures." },
      { say: "Come to the evidence bench. Imani has a sample guide page with problems planted in it. Find them as an editor would." },
      {
        lab: {
          title: "Edit a draft entry",
          at: 2,
          intro: "Come to the evidence bench. A sample guide entry with problems planted in it. Find them the way an editor would.",
          steps: [
            {
              do: "Read the sample entry",
              see: "Entry: Job Center. Offers employment assistance. Eligibility per federal guidelines. Fee: $20. Call 555-01. No date. Source: a blog post.",
            },
            {
              do: "Spot the contact problem",
              ask: "What is wrong with the contact line, Call 555-01?",
              replies: ["Nothing", "The number is incomplete, so it cannot be used", "Phones are old-fashioned"],
              right: 1,
              why: "A number with missing digits is useless and shows no one checked it. Confirm the full number and the hours at the source.",
            },
            {
              do: "Spot the wording problem",
              ask: "Which phrase should be rewritten in plain words?",
              replies: [
                "Offers employment assistance",
                "Eligibility per federal guidelines",
                "Job Center",
              ],
              right: 1,
              why: "A reader cannot act on eligibility per federal guidelines. Say who can use it, such as any adult looking for work, once the office confirms.",
            },
            {
              do: "Spot the source problem",
              ask: "What should replace the blog post as the source?",
              replies: [
                "Another blog",
                "The center's official page or a confirming call, with the date added",
                "A guess from memory",
              ],
              right: 1,
              why: "An official page or a direct call is a primary source. The date added shows the reader how fresh the information is.",
            },
          ],
          record: "In your own words: what are the three things you will look for first when you edit your own entries?",
          after: "Missing contact details, jargon, weak sources, no date, and an unverified cost. Run that list on your own pages.",
        },
      },
      { say: "Fix in order of harm: wrong facts first, then confusing words, then layout. A beautiful page with a wrong phone number still fails its reader." },
      { say: "Then one last test. Ask whether you would hand this page to a stranger who needs it tomorrow. If any doubt remains, check it again." },
      { say: "Keep a short list of what you changed and why. It shows the care you took, and it helps you update the guide later." },
      {
        say: "Plan updates too. A guide goes stale. Set a date, say every three months, to re-check the numbers and send the new copy to wherever you shared it.",
        board: {
          title: "Keeping the guide alive",
          lines: [
            "Set a re-check date on your calendar",
            "Fix any change and update the checked date",
            "Send the new copy to those who hold the old one",
            "Welcome corrections from readers",
          ],
        },
      },
      {
        note: {
          prompt: "Write down the three biggest fixes you will make to your guide after this check and the reader test.",
          example: "Add a bold heading per topic. Replace two stale phone numbers. Swap eligibility wording for plain words.",
        },
      },
      { pause: PAUSE },
      { say: "Make the changes this week. In the next lesson you finish the guide and learn to show it, which is where a project becomes part of your story." },
    ],
    recap: [
      "Re-check every phone, address, fee and hour against its source, and track how much is verified.",
      "Test the guide on a real reader without explaining, and fix what slows him down.",
      "Cut jargon and hedge anything that may change.",
      "Remove anything that could mislead or shame a reader, and keep a short change list.",
    ],
    words: [
      { term: "fact check", means: "comparing every claim to its source" },
      { term: "usability test", means: "watching a real person try to use something" },
      { term: "jargon", means: "technical words a reader may not know" },
      { term: "primary source", means: "the office or agency that provides the service itself" },
      { term: "change log", means: "a short list of what was changed and why" },
    ],
    homework: {
      deed: "Fact-check your guide and test it on one real reader",
      how: "1. Re-check every entry against its source and mark each verified with today's date. 2. Count your verified entries and write the percent. 3. Give the guide to one friend or relative and ask him to find where to get an ID and what to bring, timing it. 4. Fix what slowed him and list your changes. Keep the notes.",
    },
  },
  {
    id: "cj203-16",
    title: "Project: finish it, show it, and what comes next",
    minutes: 13,
    goals: [
      "Finish the guide as a clean, shareable two-page document",
      "Write a résumé line and a short interview answer about the project",
      "Name real next steps in studying or working in corrections",
    ],
    steps: [
      {
        say: "This is the last lesson of the class. You will finish the guide, put it where it can help someone and learn to talk about it.",
        board: {
          title: "CJ 203 · Lesson 16: Finish and show",
          lines: [
            "Finish: clean layout, contact list, date, credits",
            "Share: a library, a nonprofit, or family and friends",
            "Show: one résumé line and one short story",
            "Next: what to study and where to work",
          ],
        },
      },
      { say: "Finishing is a skill. Put in a title, your purpose statement at the top, topic headings, and the date of the last check on every page." },
      {
        say: "Keep the layout calm. Short lines, big headings, white space, phone numbers easy to spot. A page that looks easy to read gets read.",
        board: {
          title: "Layout for a printed page",
          lines: [
            "Title and purpose at the top",
            "One heading per topic, in the same order every time",
            "Phone numbers in bold, and the date checked",
            "Footer: not legal advice, and how to report an error",
          ],
        },
      },
      { say: "Add a line inviting corrections, with your email or the library's. A guide that welcomes fixes stays current and shows you take it seriously." },
      {
        check: {
          ask: "Which footer is best for the finished guide?",
          replies: [
            "All information guaranteed correct",
            "Information, not legal advice. Last checked May 2. Send corrections to the address below.",
            "Use at your own risk",
            "No footer, to keep the page clean",
          ],
          right: 1,
          why: "It states the limit, the date and a way to correct errors. A guarantee cannot be kept, and a blank footer gives readers no way to trust or fix the guide.",
        },
      },
      { say: "Now share it. Ask a public library, a community center or a reentry nonprofit whether they would like a copy. Offer it freely, and let them decide." },
      {
        check: {
          ask: "A library asks whether your guide comes from the county. What is the honest answer?",
          replies: [
            "Yes, it is the official county guide",
            "It is a student project of checked public information, not an official county document",
            "It is a state agency's guide",
            "Say nothing about who made it",
          ],
          right: 1,
          why: "Claiming an authority you lack could mislead readers and harm trust. Saying it is a checked student project is honest and still useful.",
        },
      },
      { say: "Do not claim to be an expert or an agency. Say it is a student project with checked public information, and be glad if they improve it." },
      { say: "Keep your records too. Save the guide, the source log and the change list in a folder with a date. That is your portfolio, and it proves the work." },
      {
        say: "Next, how to say it on a résumé. One strong line beats a paragraph. Start with a verb, say what you made, and give a number.",
        board: {
          title: "A good résumé line",
          lines: [
            "Start with an action verb: researched, compiled, wrote",
            "Say what you made and for whom",
            "Add a number: entries, checks, pages",
            "Say how it was used or checked",
          ],
        },
      },
      {
        code: {
          title: "Write your résumé line",
          kind: "write",
          prompt: "Write one résumé bullet of 15 to 45 words about the guide. Start with an action verb, include a number, and avoid vague phrases.",
          starter: "Did a project about prisons.",
          tests: [
            { name: "15 to 45 words", words: [15, 45] },
            { name: "Starts with an action verb", uses: "^\\s*(Researched|Compiled|Wrote|Created|Built|Designed|Produced|Verified)", flags: "i" },
            { name: "Includes a number", uses: "\\d" },
            { name: "Names the guide or a reentry resource", uses: "\\b(guide|resource)\\b", flags: "i" },
            { name: "Avoids vague phrases", lacks: "\\b(helped|responsible for|worked on|various|stuff)\\b", flags: "i" },
          ],
          hints: [
            "Start with a verb like Researched and compiled.",
            "Say what you made: a two-page reentry resource guide, and for which county.",
            "Add a number, such as 24 verified services, and one fact about how you checked it.",
          ],
          solution: "Researched and compiled a 2-page reentry resource guide for Maple County covering 24 services, each verified by phone or official page, and tested it with a reader before sharing it with the public library.",
          review: "The professor looks for an action verb, a number, specifics and no vague phrases.",
          after: "That line is specific and checkable. An interviewer can ask about any part of it, and you can answer.",
        },
      },
      { say: "In an interview, tell it as a short story. Situation, what you did, and the result. Under a minute, in plain words." },
      {
        say: "Try it in four sentences: the problem, your task, what you did, and what came of it. Include one thing you got wrong and fixed.",
        board: {
          title: "A one-minute story",
          lines: [
            "Situation: people come home to a maze of offices",
            "Task: make a two-page guide for my county",
            "Action: gathered, called, checked, tested on a reader",
            "Result: a verified guide, shared with a library",
          ],
        },
      },
      { say: "Admitting a mistake you fixed, like a stale phone number, shows judgment. Interviewers trust people who check their work." },
      {
        explain: {
          ask: "In your own words: tell the guide project in four or five sentences, as you would in a job interview.",
          look: ["problem", "guide", "checked", "reader", "county", "result", "learned"],
          model: "People coming home face a maze of offices, so I made a two-page guide for my county. I researched each service, confirmed details by phone or official pages and dated each entry. A reader test showed my layout was slow, so I added headings. I shared it with a library, and I learned that checking beats guessing.",
        },
      },
      { say: "What next? Corrections careers differ by place. Probation and parole officers usually need a degree, a background check and training. Check yours." },
      { say: "Caseworkers, counselors, social workers and policy analysts also work here. Good next classes: CJ 301 on why crime happens and CJ 303 on ethics." },
      { pause: PAUSE },
      { say: "You have used all of it: the purposes, the system, the research and the real tools. Take the guide with you, and keep it up to date." },
    ],
    recap: [
      "Finish with a title, purpose, headings, phone numbers in bold, a checked date and a footer that welcomes corrections.",
      "Share it freely with a library or nonprofit, say it is a student project and claim no authority you lack.",
      "A strong résumé line starts with a verb, names what you made and gives a number.",
      "Tell the project as a one-minute story, include a mistake you fixed and check your state's rules for corrections jobs.",
    ],
    words: [
      { term: "portfolio", means: "a folder of finished work that proves what you can do" },
      { term: "action verb", means: "a strong verb that starts a résumé line, like compiled or wrote" },
      { term: "primary source", means: "the original office or document behind a fact" },
      { term: "caseworker", means: "a professional who helps clients get services and follow a plan" },
      { term: "update cycle", means: "a regular schedule for re-checking a guide's facts" },
    ],
    homework: {
      deed: "Finish the guide, share it, and write your résumé line",
      how: "1. Lay out the guide as two clean pages with purpose, headings, a footer and the date. 2. Save it with your source log and change list in one dated folder. 3. Ask one real place, such as a library or a community center, if they would like a copy, and send it. 4. Write your résumé line and a four-sentence interview story and add both to the folder.",
    },
  },
];

export const EXAM = [
  {
    ask: 'A judge says a sentence must "send a message to the community" so others will think twice before acting. Which purpose is that?',
    replies: ['General deterrence', 'Retribution', 'Incapacitation', 'Rehabilitation'],
    right: 0,
    why: 'A message aimed at the public, to discourage others, is general deterrence. Specific deterrence would aim at the person being sentenced.',
  },
  {
    ask: 'A city doubles the maximum penalty for burglary, but the chance of being caught stays the same. What does the research suggest?',
    replies: [
      'Burglary will fall sharply',
      'Little change in burglary, because the odds of being caught stayed low',
      'Burglars will turn themselves in',
      'Police will make more arrests automatically',
    ],
    right: 1,
    why: 'Certainty of being caught deters more than severity. A heavier penalty that few expect to face adds little.',
  },
  {
    ask: 'Under the risk principle, which people should get the most intensive services?',
    replies: [
      'Those with the shortest sentences',
      'Those least likely to reoffend, to keep them out of trouble',
      'Everyone equally, to be fair',
      'Those most likely to reoffend',
    ],
    right: 3,
    why: 'The risk principle puts the most effort on people at highest risk of reoffending. Heavy services for low-risk people waste money and can make outcomes worse.',
  },
  {
    ask: 'Which description fits a jail?',
    replies: [
      'Run by a state, holding only people with sentences over ten years',
      'Run by the federal government, holding only spies',
      'Run by a county or city, holding people awaiting trial and those with short sentences',
      'Run by a court, holding only juveniles',
    ],
    right: 2,
    why: 'Jails are local, and many of the people in them have not been convicted. Prisons are state or federal and hold people serving longer terms.',
  },
  {
    ask: 'A prisoner repeatedly asks for treatment for a serious infection and staff ignore him. Which standard did the Supreme Court set for this in Estelle v. Gamble?',
    replies: [
      'Ordinary negligence, so any mistake is a violation',
      'Deliberate indifference to serious medical needs violates the Eighth Amendment',
      'Prisoners have no right to medical care',
      'Only a judge may order a prisoner\'s care',
    ],
    right: 1,
    why: 'Knowing about a serious medical need and ignoring it is deliberate indifference, and it is cruel and unusual punishment. A simple mistake is not enough.',
  },
  {
    ask: 'A man is serving three years at home, reporting to an officer, instead of any prison term. What is this?',
    replies: ['Parole', 'Commutation', 'Pardon', 'Probation'],
    right: 3,
    why: 'Probation is a sentence served in the community in place of confinement. Parole would be release from a prison term already begun.',
  },
  {
    ask: 'A person on probation misses a meeting and tests positive for a drug, but is not charged with a new crime. What are these?',
    replies: [
      'Technical violations',
      'New crimes',
      'Pardons',
      'Parole decisions',
    ],
    right: 0,
    why: 'Breaking a supervision rule is a technical violation. The response can range from a warning to revocation, often graduated.',
  },
  {
    ask: 'A man is sentenced to 15 years and is eligible for parole after serving 40 percent. After how many years may the board first consider him?',
    replies: ['4', '5', '6', '7.5'],
    right: 2,
    why: '40 percent of 15 years = 0.40 × 15 = 6 years. Eligibility means the board may consider release. It may still say no.',
  },
  {
    ask: 'A report says 70 percent of released prisoners were "rearrested within five years." Which statement is fair?',
    replies: [
      'Seventy percent committed new crimes of equal seriousness',
      'Seventy percent were convicted and returned to prison',
      'Seventy percent were arrested again, which does not by itself show guilt or the kind of offense',
      'The finding means no program works',
    ],
    right: 2,
    why: 'Rearrest is the loosest measure. It does not prove guilt and may involve lesser offenses. Reconviction and reincarceration are narrower measures.',
  },
  {
    ask: 'A program serves 200 people. It costs $2,000 per person, and it prevents 15 returns to prison that would each cost $40,000. What is the net savings?',
    replies: ['$100,000', '$150,000', '$600,000', '$200,000'],
    right: 3,
    why: 'Savings: 15 × $40,000 = $600,000. Cost: 200 × $2,000 = $400,000. Net = $200,000.',
  },
  {
    ask: "A man is sentenced to 5 years (60 months), must serve 85 percent, and has 9 months of jail credit. How many months remain?",
    replies: ["43 months", "51 months", "42 months", "9 months"],
    right: 2,
    why: "60 × 0.85 = 51 months required. Then subtract the 9 months of credit: 42. Subtracting credit first gives 43, and forgetting credit gives 51.",
  },
  {
    ask: "A judgment gives 5 years on one count and 2 years on another, to run concurrently. What is the total time?",
    replies: ["5 years", "7 years", "2 years", "3 years"],
    right: 0,
    why: "Concurrent terms run at the same time, so the longest one controls. Consecutive terms would add to 7 years.",
  },
  {
    ask: "A pilot costs $130,000. Each avoided return to prison saves $30,000. What is the smallest whole number of avoided returns that pays for it?",
    replies: ["4 people", "4.33 people", "6 people", "5 people"],
    right: 3,
    why: "130,000 ÷ 30,000 = 4.33. You cannot avoid a third of a person, and 4 returns saves only $120,000, so round up to 5.",
  },
  {
    ask: "A client in drug treatment fails one test but has attended every session. Which response best fits the three tests of swift, certain and proportionate?",
    replies: [
      "Revoke supervision at once",
      "A prompt, measured step such as added testing, with a call to the treatment provider",
      "Do nothing, since he is trying",
      "End all services",
    ],
    right: 1,
    why: "A relapse during treatment calls for a quick, proportionate response that adjusts the plan while keeping accountability. Revoking is too steep, and doing nothing breaks certainty.",
  },
  {
    ask: "A study finds a return rate falling from 30 percent to 24 percent. How should it be described?",
    replies: [
      "It fell 24 percent",
      "It fell 6 percent and nothing more needs saying",
      "It fell 6 percentage points, a 20 percent relative reduction",
      "It fell 30 percentage points",
    ],
    right: 2,
    why: "30 to 24 is 6 points. Six divided by the starting 30 is 0.20, a 20 percent relative drop. Giving both numbers avoids confusion.",
  },
  {
    ask: "Which study deserves the most trust on whether a program works?",
    replies: [
      "400 people assigned by lottery and followed for three years, checked by outsiders",
      "A program's own before-and-after numbers for 30 men",
      "Volunteers compared with non-volunteers, followed one year",
      "A single moving success story",
    ],
    right: 0,
    why: "Random assignment makes the groups alike at the start, and a larger sample with a longer follow-up and an outside check adds confidence. The others are biased or too small.",
  },
  {
    ask: "Which sentence belongs in an incident report?",
    replies: [
      "He was clearly looking for a fight",
      "She has a bad attitude",
      "Everyone knows he is a troublemaker",
      "I saw him push the other man in the chest with both hands at 14:10",
    ],
    right: 3,
    why: "A report states what the officer saw and heard, with times. Labels, guesses and character remarks can mislead readers and cannot be defended.",
  },
  {
    ask: "An officer hears a rumor that a staff member is pressuring someone in custody. What do the PREA standards expect?",
    replies: [
      "Wait and see whether it is true",
      "Report it at once through the chain of command",
      "Ask the staff member to stop and keep it quiet",
      "Tell other prisoners to watch him",
    ],
    right: 1,
    why: "PREA standards require staff to report any knowledge or suspicion immediately. Handling it quietly can leave a person unprotected.",
  },
  {
    ask: "A man leaves prison Friday with no ID, no birth certificate and a bed for 30 days. What should the caseworker start first?",
    replies: [
      "A job search before anything else",
      "Choosing a bus route",
      "Getting a copy of his birth certificate, since the ID and Social Security card depend on it",
      "Waiting until he is out to begin",
    ],
    right: 2,
    why: "A birth certificate can take weeks, and the ID, the Social Security card and the Form I-9 papers an employer checks depend on documents. Starting before release saves days after it.",
  },
  {
    ask: "You are finishing your reentry guide. Which step best protects a reader from a wrong or stale entry?",
    replies: [
      "Confirm each phone number, fee and hour at the official source and note the date checked",
      "Copy the most popular website's list",
      "Use bigger fonts",
      "Add a promise that all entries are correct",
    ],
    right: 0,
    why: "Checking at the source and dating each entry gives readers reliable, traceable information. Copying, formatting and promises do not protect anyone from stale facts.",
  },
];
