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
      { say: 'So start with the plain question. When a judge sentences someone, what is the sentence for? There are four classic answers, and they pull in different directions.' },
      {
        say: 'First, retribution. The person did wrong, so he deserves a penalty that fits the wrong. It looks backward at what he did, not forward at what he might do.',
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
        say: 'Third, incapacitation. A person in custody cannot burglarize your house. It works for as long as he is held, and it needs no theory of why he offended.',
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
      { say: 'Fourth, rehabilitation. Treatment, schooling, job skills, anything that changes the person so he does not return. It looks forward, and it makes a bet on change.' },
      { say: 'Rehabilitation had a rough history. In 1974 a famous review was read as saying nothing works, and the idea fell out of favor for years. Later research found some things do.' },
      { say: 'There is also a fifth voice. Restoration aims to repair the harm to the victim and the community: paying restitution, or meeting the person who was hurt.' },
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
      { say: 'Real sentences mix them. Federal sentencing law lists them side by side: a sentence should be just, deter, protect the public and offer treatment. Judges decide the weights.' },
      { say: 'Why does it matter which you favor? Because the purpose decides the policy. If it is retribution, you count years. If it is rehabilitation, you count change.' },
      { say: 'Come to the demonstration table. I have laid out three sentencing sheets, each with the judge\'s reasons. Your job is to hear the purpose behind the words.' },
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
              why: 'Treatment and training aim to change the person so he does not return. That is rehabilitation, bet on forward-looking change.',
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
        say: 'Today we go inside. Most people never see the inside of a jail or prison. I have walked through both, and the first thing to learn is that they are different places.',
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
        say: 'A jail is local. A county sheriff or a city runs it. A prison is run by a state or the federal government. People in a prison are almost all serving a sentence of more than a year.',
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
      { say: 'Here is the surprise. Most people in a jail on any given day have not been convicted. They are waiting for trial, often because they could not make bail.' },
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
      { say: 'Let me give you a formula that explains the churn. The number held on an average day equals admissions per year times the average stay, divided by 365.' },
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
        say: 'When a person arrives, he is booked, searched and given a medical screening. Then comes classification: a decision about where he can safely be housed.',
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
      { say: 'The Constitution does not stop at the gate, though it is narrower inside. The Eighth Amendment bans cruel and unusual punishment, and it covers conditions of confinement.' },
      { say: 'In Estelle v. Gamble in 1976, the Supreme Court held that deliberate indifference to a prisoner\'s serious medical needs is unconstitutional. Care is a duty, not a favor.' },
      { say: 'Congress passed the Prison Rape Elimination Act in 2003. It sets national standards to prevent, detect and respond to sexual abuse in custody.' },
      { say: 'One more practice to know: restrictive housing, often called solitary. A person is kept alone in a cell most of the day. Research ties long isolation to serious mental harm, and many systems now limit it.' },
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
        say: 'Parole is different. A person serves part of a prison sentence, then is released before the end, under supervision. It is a release from prison, not a sentence in place of it.',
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
      { say: 'Conditions come in two kinds. General conditions apply to everyone: report as directed, no new crime, keep the officer informed of where you live and work.' },
      { say: 'Special conditions fit the person: drug testing, treatment, a curfew, restitution, no contact with a victim. Good conditions connect to the reason for the crime.' },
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
      { say: 'Revocation means probation or parole is ended, and the person may serve the rest of the sentence in jail or prison. The Supreme Court requires a hearing first, in Morrissey v. Brewer for parole.' },
      { say: 'In Gagnon v. Scarpelli for probation. Notice the standard is lower than at trial: often just more likely than not that he broke a condition.' },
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
              why: 'Using a drug breaks a condition but is not a new offense. Many systems use graduated responses, matching the reaction to the violation and the person\'s needs.',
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
          record: 'In your own words: why might a missed meeting and a new arrest deserve different responses?',
          after: 'Right. A system that answers every slip the same way fills prisons without making anyone safer.',
        },
      },
      { say: 'Now the dates. Sentences have words like term, credit and eligibility. Parole eligibility is the earliest the board may consider release, often a share of the sentence.' },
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
      { say: 'Some states instead require serving a fixed share, like 85 percent, before release. These are often called truth-in-sentencing laws. Good-behavior credits can still shorten the rest.' },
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
      { say: 'Release is the beginning of the hardest part. A person comes out needing ID, a place to sleep, work, medicine, and a way to get around. The first days and weeks are the riskiest.' },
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
      { say: 'One large federal study followed state prisoners released in 2005. About two in three were rearrested within three years, and more than eight in ten within nine years.' },
      { say: 'Do not read that as two in three are career criminals. Many of those arrests were for lesser offenses, and a small group accounts for a large share of the arrests.' },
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
      { say: 'In the 1970s many people said nothing works. Since then, researchers have combined hundreds of studies. The finding: some things work, some do not, and how you target matters.' },
      {
        say: 'The best-supported framework has three parts: risk, need and responsivity.',
        board: {
          title: 'Risk · Need · Responsivity',
          lines: [
            'RISK: give the most help and supervision to those most likely to reoffend',
            'NEED: target the things that drive this person\'s offending',
            'RESPONSIVITY: deliver it in a way he can take in',
          ],
        },
      },
      { say: 'Risk first. A low-risk person mostly stays out of trouble without help. Mixing low-risk people into intensive programs with high-risk ones can make their outcomes worse.' },
      {
        say: 'Needs second. The ones that research ties to reoffending are called criminogenic needs. Other problems matter too, but these are where change pays off most.',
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
      { say: 'Responsivity third. A program must fit the person: his reading level, language, mental health, motivation. A good program delivered the wrong way is a wasted program.' },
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
              see: 'File 1: age 19, first offense, low risk, in school. File 2: age 30, six prior arrests, high risk, uses methamphetamine, jobless, friends who offend. File 3: age 41, moderate risk, reads at a fourth-grade level, anxious in groups.',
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
        say: 'Programs with good evidence include cognitive behavioral programs that teach thinking and self-control, substance use treatment, and education and job training. Reentry help also matters.',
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
      { say: 'Also, longer sentences do not buy much deterrence, and supervision that only watches, with no services, does little. Help plus accountability beats either alone.' },
      { say: 'Last, the money. Prison costs tens of thousands of dollars per person per year, and in some states over a hundred thousand. A program that cuts returns can pay for itself.' },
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
      { say: 'That is the class. Why we punish, the inside, the road home, and what actually works. Whatever you do later, remember: most people in custody come home to your town.' },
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
      { term: 'reentry', means: 'a person\'s return to the community after custody' },
    ],
    homework: {
      deed: 'Look up one corrections program on CrimeSolutions.gov',
      how: 'Go to the National Institute of Justice\'s CrimeSolutions site and search for a corrections or reentry program. Read its rating, such as Effective, Promising or No Effects, and what evidence the rating rests on. Write three sentences: what the program does, who it helps, and what you would ask next.',
      link: 'https://crimesolutions.ojp.gov',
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
    ask: 'A county jail books 3,650 people a year, and the average stay is 10 days. About how many are held on an average day?',
    replies: ['10', '36', '100', '365'],
    right: 2,
    why: 'Average daily population = admissions × average stay ÷ 365. 3,650 × 10 ÷ 365 = 100 people.',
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
    replies: ['$100,000', '$150,000', '$200,000', '$600,000'],
    right: 2,
    why: 'Savings: 15 × $40,000 = $600,000. Cost: 200 × $2,000 = $400,000. Net = $200,000.',
  },
];
