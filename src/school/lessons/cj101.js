// CJ 101 — Intro to Criminal Justice. Professor Renata Ostrowski, the Crime Scene
// Room (the Agora, Highstrand Commons). The three parts of the American system,
// a case from arrest to trial, crime and its numbers, and fairness, rights and
// reform — the first term of criminal justice as it is taught today. Its
// stations: 0 the demonstration table, 1 the staged scene (Dale, the crime scene
// technician), 2 the evidence bench (Imani, the evidence clerk). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cj101-1',
    title: 'The three parts: police, courts, corrections',
    minutes: 12,
    goals: [
      'Name the three parts of the system and what each one does',
      'Tell a felony from a misdemeanor and a jail from a prison',
      'Say which part of the system handles a case at each point',
    ],
    steps: [
      {
        say: "Welcome to the Crime Scene Room. I'm Professor Ostrowski. I was a detective for twenty years, so I will teach this the way a case really goes.",
        board: {
          title: 'CJ 101 · Lesson 1: The three parts',
          lines: [
            'Police: find out what happened, make arrests',
            'Courts: decide guilt, decide the sentence',
            'Corrections: carry out the sentence',
            'Today: who does what, and why they are kept apart',
          ],
        },
      },
      { say: 'You live under this system whether you ever wear a badge. You may sit on a jury. You will certainly vote on who runs it.' },
      {
        say: "Here is the whole system in one picture. Three parts. Each has its own job, its own people, and its own limits.",
        board: {
          title: 'The criminal justice system',
          lines: [
            'POLICE: respond, investigate, arrest',
            'COURTS: prosecutor, defense, judge, jury',
            'CORRECTIONS: jail, prison, probation, parole',
            'A case is handed from one part to the next',
          ],
        },
      },
      { say: 'Police come first. They respond to calls, gather evidence, and arrest when they have good reason to. They do not decide guilt. That is not their job.' },
      {
        say: 'There is no single American police force. There are about 18,000 agencies, and most are small. Who has the case depends on where and what.',
        board: {
          title: 'Who polices',
          lines: [
            'City and town police: the most common, work one place',
            'County sheriff: county roads, county jail, courts',
            'State police or highway patrol: state highways',
            'Federal agencies (FBI, DEA, Secret Service...): federal law',
          ],
        },
      },
      {
        check: {
          ask: 'A man is arrested for burglary and says he did not do it. Which part of the system decides whether the evidence proves he did?',
          replies: ['The courts, through a judge or a jury', 'The police who arrested him', 'Corrections, which will hold him', 'The officer who found the evidence'],
          right: 0,
          why: 'Police gather evidence and arrest. Courts decide guilt. Keeping those jobs apart is on purpose: the people who accuse should not also be the ones who judge.',
        },
      },
      { say: 'Second, the courts. A prosecutor brings the charge for the government. A defense lawyer speaks for the accused. A judge sees the rules are followed.' },
      { say: 'If the case goes to trial, a jury usually decides the facts. If the person is found guilty, the judge usually decides the sentence.' },
      {
        say: 'Crimes come in sizes, and the size changes everything that follows. The usual dividing line is one year.',
        board: {
          title: 'How serious: three sizes',
          lines: [
            'Felony: punishable by more than a year in prison',
            'Misdemeanor: up to a year, usually in a local jail',
            'Infraction: a fine only, like most parking tickets',
            'Each state sets its own lists and limits',
          ],
        },
      },
      {
        check: {
          ask: 'Under the usual rule, a law says a certain theft can be punished by up to three years in prison. What is it?',
          replies: ['An infraction', 'A felony', 'A misdemeanor', 'A civil suit'],
          right: 1,
          why: 'More than a year in prison makes it a felony. A misdemeanor tops out at a year, normally in jail, and an infraction carries only a fine.',
        },
      },
      {
        say: 'Third, corrections. Jail and prison are not the same place. A jail is local and a prison is state or federal. Beginners mix them up all the time.',
        board: {
          title: 'Jail, prison and the community',
          lines: [
            'Jail: run by a county or city. Holds people awaiting trial',
            '  and people serving short sentences, about a year or less',
            'Prison: run by a state or the federal government',
            '  for longer sentences, usually over a year',
            'Probation or parole: serving time in the community',
          ],
        },
      },
      { say: 'Probation is a sentence served at home under supervision, in place of confinement. Parole is early release from prison, also supervised.' },
      {
        check: {
          ask: 'Someone is arrested Friday night and cannot afford bail before trial. Where is he held?',
          replies: ['In a state prison', 'In the county jail', 'On parole', 'At the police station permanently'],
          right: 1,
          why: 'People waiting for trial are held in a local jail. A prison is for someone already convicted and sentenced to a long term.',
        },
      },
      { say: 'Notice what holds it together. Each part receives a person from the one before. No one part has the whole case, so none has all the power.' },
      { say: 'That is the theory. Now I want you to see it on a real scene. Come over to the staged scene. Dale will show you where it begins.' },
      {
        lab: {
          title: 'One scene, three parts of the system',
          at: 1,
          intro: 'Come over to the staged scene. A chair is tipped over and the markers are down. Dale was here before any of us.',
          steps: [
            {
              do: 'Look at the scene before touching anything',
              see: 'A tipped chair, a broken mug, a scuffed rug and numbered yellow markers. Dale says, "We photograph it all first. Then I sketch it. Then, and only then, we move a thing."',
            },
            {
              do: 'Ask who gets here first',
              ask: 'A neighbor called about a break-in. Whose job is it to secure this room?',
              replies: ['Corrections', 'The police', 'The prosecutor', 'The judge'],
              right: 1,
              why: 'Police arrive first. They protect the scene, help anyone hurt, and start the record. The courts and corrections come into the case only later.',
            },
            {
              do: 'Watch Dale photograph and log the markers',
              see: 'Dale numbers each item: 1 the chair, 2 the mug, 3 a smudged print on the doorframe. He writes the time beside each one. "This record has to make sense to a stranger years from now," he says.',
            },
            {
              do: 'Think ahead to the trial',
              ask: "Months later, who will put Dale's photos in front of a jury?",
              replies: ['The prosecutor, as part of the government\'s case', 'The corrections officer', 'The county sheriff\'s jail staff'],
              right: 0,
              why: 'The prosecutor presents the evidence in court, and the defense may question it. Dale\'s careful record is how the courts can trust what the police found.',
            },
            {
              do: 'Think ahead to the sentence',
              ask: 'If the jury convicts and the judge sentences him to four years, which part carries it out?',
              replies: ['The police who arrested him', 'The prosecutor', 'Corrections'],
              right: 2,
              why: 'Corrections carries out the sentence. Four years is over a year, so it would be a prison term, run by the state.',
            },
          ],
          record: 'In your own words: what does each part of the system hand to the next?',
          after: 'That is the chain: the scene, the courtroom, the sentence. Everything in this class sits somewhere on it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is it good that police, courts and corrections are separate parts?',
          example: 'No one part has all the power, so mistakes in one can be caught by another.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we follow a case in order, from the arrest to the first day of trial. Bring the three parts with you.' },
    ],
    recap: [
      'Police investigate and arrest, courts decide guilt and sentence, corrections carry out the sentence.',
      'There are about 18,000 police agencies: city, county, state and federal, most of them small.',
      'A felony is punishable by more than a year in prison. A misdemeanor is up to a year, usually in jail.',
      'Jails are local and hold people awaiting trial. Prisons are state or federal and hold longer sentences.',
    ],
    words: [
      { term: 'felony', means: 'a serious crime, punishable by more than a year in prison' },
      { term: 'misdemeanor', means: 'a lesser crime, punishable by up to a year, usually in a local jail' },
      { term: 'prosecutor', means: 'the government\'s lawyer who brings the charge and argues for it' },
      { term: 'jail', means: 'a local lockup for people awaiting trial or serving short sentences' },
      { term: 'prison', means: 'a state or federal facility for long sentences' },
      { term: 'probation', means: 'a sentence served in the community under supervision' },
      { term: 'parole', means: 'supervised early release from prison' },
    ],
    homework: {
      deed: 'Find your own police, court and jail on the web',
      how: 'Look up your home address. Write down which police department covers it, which county sheriff, which courthouse handles criminal cases there, and which jail the county runs. Note whether each is city, county or state.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cj101-2',
    title: 'How a case moves from arrest to trial',
    minutes: 13,
    goals: [
      'Put the stages from arrest to trial in order',
      'Match each stage to its standard of proof',
      'Explain why most cases end in a plea instead of a trial',
    ],
    steps: [
      {
        say: 'Last time we met the three parts. Today a case walks through them, one stage at a time. Each stage answers one question.',
        board: {
          title: 'CJ 101 · Lesson 2: A case in order',
          lines: [
            'Report and investigation',
            'Arrest and booking',
            'First appearance, bail, charges',
            'Arraignment, pretrial, trial',
          ],
        },
      },
      {
        say: 'Start with the arrest. The police need probable cause: good reason, based on facts, to believe a crime happened and this person did it.',
        board: {
          title: 'Probable cause',
          lines: [
            'Facts a reasonable officer would find convincing',
            'More than a hunch. Less than proof of guilt',
            'A warrant from a judge, or an on-the-spot arrest',
            'Needed for an arrest, a search warrant and a charge',
          ],
        },
      },
      {
        check: {
          ask: 'An officer sees a man leaving a store window that was just smashed, carrying a TV, and he runs. Which is the best word for what the officer has?',
          replies: ['A hunch', 'Probable cause', 'Proof beyond a reasonable doubt', 'Nothing yet'],
          right: 1,
          why: 'A broken window, a TV and flight are facts that point to this man, so probable cause. Proof beyond a reasonable doubt is the much higher bar for a conviction.',
        },
      },
      { say: 'After the arrest comes booking at the jail: fingerprints, a photograph, a records check, and an inventory of his belongings.' },
      {
        say: 'The law uses three levels of certainty. A stop needs the least, an arrest more, and a conviction the most. Memorize this ladder.',
        board: {
          title: 'Three standards of proof',
          lines: [
            'Reasonable suspicion: enough to briefly stop someone',
            'Probable cause: enough to arrest, search or charge',
            'Beyond a reasonable doubt: enough to convict',
            'Each is higher than the one before',
          ],
        },
      },
      { say: 'Soon after arrest, usually within a day or two, he appears before a judge. He hears the charges, is told his rights, and bail is considered.' },
      { say: 'Bail is money or a promise meant to make sure he comes back to court. In many places a judge can also hold someone who seems dangerous.' },
      { say: 'Next the prosecutor decides what to charge, or whether to charge at all. This is a huge power. The police arrest, but the prosecutor chooses.' },
      {
        say: 'For a felony, a prosecutor must show the case is solid enough, either to a grand jury or at a preliminary hearing before a judge.',
        board: {
          title: 'From arrest to charge',
          lines: [
            'Arrest, booking',
            'First appearance before a judge: charges, rights, bail',
            'Prosecutor files charges (felony: grand jury or hearing)',
            'Probable cause must be shown',
          ],
        },
      },
      {
        say: 'Then the arraignment. The charges are read, and he enters a plea: guilty, not guilty, or no contest.',
      },
      {
        check: {
          ask: 'At his arraignment a defendant pleads "not guilty." What does that plea actually do?',
          replies: ['Proves he is innocent', 'Sends the case on, so the government must prove it', 'Ends the case', 'Lets him skip the trial'],
          right: 1,
          why: 'Not guilty is not a claim of innocence. It says: government, prove it. The case goes on to pretrial and, if needed, trial.',
        },
      },
      {
        say: 'Between arraignment and trial is pretrial, where most of the real work happens. The sides swap evidence, argue motions, and talk about a deal.',
        board: {
          title: 'Pretrial',
          lines: [
            'Discovery: the sides share their evidence',
            'Motions: e.g. keep illegally gathered evidence out',
            'Plea talks: a deal to plead guilty',
            'Most cases end here, by a plea',
          ],
        },
      },
      { say: 'Here is the surprise. Most criminal cases never reach a trial. The great majority end with the defendant pleading guilty, often to a lesser charge.' },
      { say: 'Why? Trials are slow and costly, and both sides face risk. A plea gives certainty. We will study the fairness of that bargain in later classes.' },
      { say: 'Evidence has to survive all of this. Come to the evidence bench. Imani keeps the log, and the log is where a case can quietly fall apart.' },
      {
        lab: {
          title: 'The evidence log and the gap',
          at: 2,
          intro: 'Come over to the evidence bench. Imani has a bag and its log. Read the log the way a defense lawyer would.',
          steps: [
            {
              do: 'Read the log on the bag',
              see: 'A kitchen knife in a paper bag. The log: "Tues 9:40 PM, seized by Ofc. Reyes. Tues 11:05 PM, locker 12, Ofc. Reyes. [blank] Thurs 8:15 AM, lab intake, N. Okafor."',
            },
            {
              do: 'Look for what is missing',
              ask: 'Between Tuesday night and Thursday morning, who is recorded as having the knife?',
              replies: ['Ofc. Reyes the whole time', 'No one: the log has a gap', 'N. Okafor, the lab tech'],
              right: 1,
              why: 'After the locker entry Tuesday night and before lab intake Thursday, no one signed for it. Someone moved it, but the log does not say who.',
            },
            {
              do: 'Play the defense lawyer',
              ask: 'What will the defense argue about that gap?',
              replies: ['That the knife could have been changed or swapped', 'That a knife is not a weapon', 'That police do not need logs'],
              right: 0,
              why: 'A gap lets the defense say the knife might not be the same one found at the scene. That doubt can weaken the whole case.',
            },
            {
              do: 'Ask Imani how to fix a gap',
              see: 'Imani: "You never guess. You write what really happened and who knows it. A judge may still let the jury hear it, and the defense argues about it. A bad enough gap can keep it out."',
            },
            {
              do: 'Pack a damp shirt as evidence',
              ask: 'A shirt is still wet with blood. How should it be packed?',
              replies: ['In a sealed plastic bag, to keep it fresh', 'In a paper bag, sealed and signed', 'Folded in a cardboard box, open'],
              right: 1,
              why: 'Plastic traps moisture, and moisture grows mold that breaks down DNA. Paper lets it breathe. Seal it, sign it, date it.',
            },
          ],
          record: 'In your own words: why does a gap in the chain of custody matter?',
          after: 'Good. A chain of custody is simply an honest record of every hand a thing passed through.',
        },
      },
      {
        check: {
          ask: 'A man is arrested Monday night. Which of these happens first?',
          replies: ['Arraignment', 'Booking', 'Trial', 'Sentencing'],
          right: 1,
          why: 'He is booked right after the arrest. Then a first appearance, charges, an arraignment, pretrial and, only if there is no plea, trial. Sentencing follows a conviction.',
        },
      },
      {
        note: {
          prompt: 'From memory, in your own words: list the stages from arrest to trial in order.',
          example: 'arrest, booking, first appearance, charges, arraignment, pretrial, trial',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the ladder: suspicion, probable cause, beyond a reasonable doubt. Next we ask what the system is trying to measure.' },
    ],
    recap: [
      'An arrest needs probable cause: facts that point to this person, more than a hunch.',
      'The stages run: arrest, booking, first appearance, charges, arraignment, pretrial, trial.',
      'Three standards of proof rise in order: reasonable suspicion, probable cause, beyond a reasonable doubt.',
      'Most cases end in a guilty plea during pretrial, and evidence needs an unbroken chain of custody.',
    ],
    words: [
      { term: 'probable cause', means: 'facts that make it reasonably likely a crime happened and this person did it' },
      { term: 'booking', means: 'the jail\'s record of an arrest: fingerprints, photo, belongings' },
      { term: 'arraignment', means: 'the hearing where charges are read and the defendant enters a plea' },
      { term: 'discovery', means: 'the sharing of evidence between prosecution and defense before trial' },
      { term: 'plea', means: 'a defendant\'s formal answer to a charge: guilty, not guilty or no contest' },
      { term: 'chain of custody', means: 'the written record of everyone who held a piece of evidence' },
    ],
    homework: {
      deed: 'Watch a real arraignment or first appearance',
      how: 'Many courts hold public hearings, and some post video of them online. Find your county court\'s calendar, or a recorded hearing, and watch ten minutes of arraignments. Write down what the judge said to each defendant and what plea they entered.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cj101-3',
    title: 'Crime, victims and the numbers',
    minutes: 13,
    goals: [
      'Name the two main sources of crime numbers and what each misses',
      'Compute a crime rate per 100,000 people',
      'Say what victims are owed by the system',
    ],
    steps: [
      {
        say: 'You will hear numbers about crime all your life. Today I teach you to read them like a detective reads a scene: slowly, and asking what is missing.',
        board: {
          title: 'CJ 101 · Lesson 3: The numbers',
          lines: [
            'Two ways to count crime',
            'What neither one sees',
            'Rates, not just counts',
            'Victims and what they are owed',
          ],
        },
      },
      { say: 'First problem: what is a crime count? Every number you see started as a choice about who counts, and when.' },
      {
        say: 'The U.S. has two main sources. One counts what the police record. The other asks people what happened to them, whether or not they called anyone.',
        board: {
          title: 'Two sources',
          lines: [
            'FBI crime data (UCR, now NIBRS): reports made by police',
            'NCVS: a national survey of households, run by the',
            '  Census Bureau for the Bureau of Justice Statistics',
            'Police data: only crimes that police learn of',
            'Survey: includes crimes never reported',
          ],
        },
      },
      { say: 'Surveys find that many crimes, in some kinds around half or more, never reach the police. People are afraid, embarrassed, or sure nothing will happen.' },
      { say: 'That hidden part is called the dark figure of crime. It is why two honest sources can tell different stories, and why neither is the whole truth.' },
      {
        check: {
          ask: 'A town\'s recorded burglaries rise 20% after a new policy that makes reporting easier. What is a fair first thought?',
          replies: ['Burglary is definitely rising', 'More burglaries may now be reported, not committed', 'The police are lying', 'Surveys must be wrong'],
          right: 1,
          why: 'If it gets easier to report, more of the dark figure shows up in police numbers. The count can rise without more crime. Check the survey data too.',
        },
      },
      { say: 'Here is a second trap: size. A big city has more crimes than a small town just because it has more people. So you never compare raw counts alone.' },
      { say: 'Count what you can, but remember a count is a story about reporting, not only about crime. Hold that thought while we turn to rates.' },
      {
        say: 'You compare rates. The usual measure is crimes per 100,000 people: divide crimes by population, then multiply by 100,000.',
        board: {
          title: 'Crime rate',
          lines: [
            'rate = (crimes ÷ population) × 100,000',
            'Example: 360 robberies, population 120,000',
            '360 ÷ 120,000 = 0.003',
            '0.003 × 100,000 = 300 per 100,000',
          ],
        },
      },
      {
        solve: {
          title: 'Burglary rate of a town',
          prompt: 'A town of 150,000 people had 270 burglaries last year. What is its burglary rate per 100,000 people?',
          answer: 180,
          tolerance: 0.5,
          unit: 'per 100,000',
          hints: [
            'Divide the crimes by the population first: 270 ÷ 150,000.',
            '270 ÷ 150,000 = 0.0018. Now multiply by 100,000.',
          ],
          solution: '270 ÷ 150,000 = 0.0018. 0.0018 × 100,000 = 180 burglaries per 100,000 people.',
          after: 'Now that rate can be compared with any other place, large or small.',
        },
      },
      {
        solve: {
          title: 'A smaller city, a higher rate',
          prompt: 'City P had 1,500 robberies and 600,000 people. City Q had 400 robberies and 100,000 people. What is City Q\'s robbery rate per 100,000?',
          answer: 400,
          tolerance: 0.5,
          unit: 'per 100,000',
          hints: [
            'For City Q: 400 ÷ 100,000 = 0.004.',
            'Multiply 0.004 by 100,000. Then compare with City P, whose rate is 250.',
          ],
          solution: 'City Q: 400 ÷ 100,000 = 0.004, times 100,000 = 400 per 100,000. City P: 1,500 ÷ 600,000 = 0.0025, so 250 per 100,000. Q has fewer robberies but the higher rate.',
          after: 'Fewer crimes, higher risk. That is exactly what counts alone hide.',
        },
      },
      {
        check: {
          ask: 'Two towns each report 50 assaults. Town A has 25,000 people and Town B has 100,000. Which is more dangerous by this measure?',
          replies: ['They are equal', 'Town B, since it is larger', 'Town A: its rate is four times higher', 'Cannot be compared'],
          right: 2,
          why: 'Town A: 50 ÷ 25,000 × 100,000 = 200. Town B: 50 ÷ 100,000 × 100,000 = 50. The same count in a small town is a higher rate.',
        },
      },
      {
        say: 'One more measure. The clearance rate is the share of reported crimes the police close, usually by an arrest. It is a measure of results, not of crime.',
        board: {
          title: 'Clearance and change',
          lines: [
            'clearance rate = cleared ÷ reported × 100%',
            'Example: 60 cleared of 400 reported = 15%',
            '% change = (new − old) ÷ old × 100%',
            'Small numbers swing wildly: be careful with tiny counts',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change in car thefts',
          prompt: 'A neighborhood had 80 car thefts last year and 100 this year. By what percent did car thefts increase?',
          answer: 25,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Find the change first: 100 − 80.',
            'The change is 20. Divide by the old number, 80, then multiply by 100.',
          ],
          solution: '(100 − 80) ÷ 80 = 0.25, and 0.25 × 100 = 25 percent increase.',
          after: 'But 20 more thefts in a year might just be chance. Ask how many years of data you are looking at.',
        },
      },
      { say: 'Now the people the numbers are about. A victim is more than a statistic. Many are hurt by someone they know, not a stranger, and many are hurt again.' },
      {
        say: 'Over the past decades, victims have gained a place in the system. The details vary by state, and in the federal system a law lists the core ones.',
        board: {
          title: 'What victims commonly get',
          lines: [
            'To be told about hearings and key decisions',
            'To be protected from the accused',
            'To be heard, e.g. at sentencing',
            'Restitution: the offender is ordered to pay for losses',
            'Check your state: rights and funds vary',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a crime rate more useful than a crime count when you compare two cities?',
          look: ['population', 'size', 'per 100,000', 'compare'],
          model: 'A bigger city has more crimes just because it has more people. A rate divides by population and scales to 100,000, so a small town and a big city are measured the same way.',
        },
      },
      { pause: PAUSE },
      { say: 'When a number is quoted, ask who counted it, what they counted, and what they missed. Then ask how big the place is.' },
    ],
    recap: [
      'Police-recorded data and victim surveys are the two main sources, and neither sees every crime.',
      'The dark figure is the crime never reported. A rise in reports is not always a rise in crime.',
      'Crime rate = crimes ÷ population × 100,000, so places of any size can be compared.',
      'Victims commonly have rights to be informed, protected and heard, and may be owed restitution.',
    ],
    words: [
      { term: 'NIBRS', means: 'the FBI\'s system for collecting detailed crime reports from police' },
      { term: 'NCVS', means: 'the National Crime Victimization Survey, which asks households about crimes' },
      { term: 'dark figure of crime', means: 'crime that is never reported or recorded' },
      { term: 'crime rate', means: 'crimes per 100,000 people, so places can be compared' },
      { term: 'clearance rate', means: 'the share of reported crimes that police close' },
      { term: 'restitution', means: 'money an offender is ordered to pay a victim for losses' },
    ],
    homework: {
      deed: 'Compute the crime rate of your own city',
      how: 'Find your city\'s or county\'s most recent annual numbers of reported burglaries (or another crime) on its police department website or the FBI\'s Crime Data Explorer, and the population from census.gov. Work out the rate per 100,000 on paper and compare with one other place.',
      link: 'https://cde.ucr.cjis.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cj101-4',
    title: 'Fairness, rights and reform',
    minutes: 13,
    goals: [
      'Name the main rights of the accused and the amendments that give them',
      'Explain when Miranda warnings are required',
      'Weigh a reform argument by its evidence, not its side',
    ],
    steps: [
      {
        say: 'We end where every honest system starts: what happens if it gets it wrong. A system with this much power has to be bound by rules.',
        board: {
          title: 'CJ 101 · Lesson 4: Fairness and rights',
          lines: [
            'Rights that bind the police and courts',
            'Miranda and the right to a lawyer',
            'Where the system is argued over',
            'How to weigh a reform argument',
          ],
        },
      },
      { say: 'The idea is old: the government may not take your liberty without a fair process. In America that process is written in the Constitution.' },
      {
        say: 'Four amendments carry most of it. You do not need to memorize wording today, just what each one protects against.',
        board: {
          title: 'The Bill of Rights, in four',
          lines: [
            '4th: no unreasonable searches or seizures; warrants need',
            '  probable cause',
            '5th: no forced self-incrimination, no double jeopardy',
            '6th: speedy public trial, jury, a lawyer, confront witnesses',
            '8th: no excessive bail, no cruel and unusual punishment',
          ],
        },
      },
      { say: 'The 14th Amendment, due process and equal protection, makes these bind the states too. That matters, because most criminal cases are in state courts.' },
      {
        check: {
          ask: 'Officers search a man\'s home with no warrant and no emergency. Which right is the issue?',
          replies: ['The 4th, against unreasonable searches', 'The 6th, the right to a jury', 'The 8th, against cruel punishment', 'The 5th, against double jeopardy'],
          right: 0,
          why: 'The 4th Amendment guards against unreasonable searches. Evidence found in one can often be kept out of trial, under what is called the exclusionary rule.',
        },
      },
      {
        say: 'Now the one from television. In Miranda v. Arizona, in 1966, the Supreme Court said police must warn a person before questioning him in custody.',
        board: {
          title: 'The Miranda warnings',
          lines: [
            'You have the right to remain silent.',
            'Anything you say can be used against you in court.',
            'You have the right to a lawyer.',
            'If you cannot afford one, one will be appointed.',
          ],
        },
      },
      { say: 'The rule has two parts, and both must be true: he is in custody, and the police are questioning him. If either is missing, no warning is required.' },
      {
        check: {
          ask: 'An officer arrests a man and, saying nothing about rights, only drives him to the station. He says nothing. Were Miranda warnings required yet?',
          replies: ['Yes, the moment of arrest', 'Not yet: custody, but no questioning', 'Never, if he is guilty', 'Yes, at the station door'],
          right: 1,
          why: 'Miranda is triggered by custody plus interrogation. Until the questions start, nothing said needs a warning. Volunteered statements can usually be used.',
        },
      },
      { say: 'The lawyer has a landmark too. In Gideon v. Wainwright, in 1963, the Court held a state must give a lawyer to a poor person charged with a felony.' },
      { say: 'Today that lawyer is a public defender or an appointed attorney. Whether they have the time and money to do the job well is one of the live debates.' },
      {
        say: 'And that is what this part of the class is really about. Reasonable people disagree about reforms. Your job is to disagree with evidence.',
        board: {
          title: 'Four debates, both sides',
          lines: [
            'Bail: cash bail vs. risk-based release',
            'Sentencing: mandatory minimums vs. judge\'s discretion',
            'Police: more funding and training vs. more oversight',
            'Wrongful convictions: how to prevent and correct them',
          ],
        },
      },
      { say: 'Take wrongful convictions. DNA testing has cleared people who spent years in prison, and it showed that eyewitnesses and confessions can be wrong.' },
      { say: 'That does not prove the system is rotten, and it does not prove it is fine. It tells us where to look: how evidence is collected, kept and tested.' },
      {
        check: {
          ask: 'A friend says, "Reform X will cut crime." What is the most useful next question?',
          replies: ['Who is your favorite politician?', 'What study or data shows that, and where was it tried?', 'Is it new?', 'Does it sound fair?'],
          right: 1,
          why: 'A claim about what works needs evidence from a real place and time. Sounding fair or new tells you little about whether it works.',
        },
      },
      {
        code: {
          title: 'Explain Miranda to a friend',
          kind: 'write',
          prompt: 'A friend asks what the Miranda warning is and when police must give it. Explain it in a short paragraph of your own, 45 to 120 words.',
          starter: 'Miranda is when the cops say you have rights.',
          tests: [
            { name: '45 to 120 words', words: [45, 120] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Says the person is in custody or arrested', uses: 'custody|arrested|in police hands' },
            { name: 'Says police are questioning or interrogating', uses: 'question|interrogat' },
            { name: 'Mentions staying silent or a lawyer', uses: 'silent|silence|lawyer|attorney' },
          ],
          hints: [
            'Say when it applies: the person is in custody and police want to question him.',
            'Then say what the warning tells the person: they may stay silent and may have a lawyer.',
          ],
          solution: 'The Miranda warning is what police must say before they question someone who is in custody. It tells the person they may remain silent, that what they say can be used in court, and that they may have a lawyer, with one appointed if they cannot pay. It comes from a 1966 Supreme Court case. If a person is not in custody, or the police are not questioning him, the warning is not required.',
          review: 'Look for both triggers (custody and interrogation) and at least two of the warnings. It should not claim the warning is needed at every arrest.',
          after: 'Good. If you can say it plainly to a friend, you understand it better than most people who quote it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the system presume a person innocent until the government proves guilt?',
          look: ['burden', 'government', 'prove', 'power'],
          model: 'The government has all the power of arrest, evidence and punishment. So it carries the burden of proof, and the accused is treated as innocent until it proves guilt beyond a reasonable doubt.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. Police, courts and corrections, a case in order, the numbers, and the rules. The rest of the series takes each part apart.' },
    ],
    recap: [
      'The 4th, 5th, 6th and 8th Amendments guard against bad searches, forced confessions, unfair trials and cruel punishment.',
      'Miranda warnings are required when a person is in custody and being interrogated.',
      'Gideon: a poor person charged with a felony in a state court must be given a lawyer.',
      'Weigh a reform by its evidence: who studied it, where it was tried and what actually changed.',
    ],
    words: [
      { term: 'due process', means: 'the rule that the government must use fair procedures before taking liberty' },
      { term: 'Miranda warning', means: 'police warning of rights before questioning someone in custody' },
      { term: 'exclusionary rule', means: 'illegally gathered evidence can often be kept out of trial' },
      { term: 'public defender', means: 'a government-paid lawyer for people who cannot afford one' },
      { term: 'double jeopardy', means: 'the bar on trying a person twice for the same offense' },
      { term: 'presumption of innocence', means: 'a person is treated as innocent until the government proves guilt' },
    ],
    homework: {
      deed: 'Read four amendments and restate each in a sentence',
      how: 'Open the Constitution on constitution.congress.gov. Read the 4th, 5th, 6th and 8th Amendments. Write one sentence for each, in your own words, naming what it protects a person from.',
      link: 'https://constitution.congress.gov/constitution/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A county operates a building that holds people who cannot make bail and people serving 90-day sentences. What is it?',
    replies: ['A state prison', 'A county jail', 'A probation office', 'A federal penitentiary'],
    right: 1,
    why: 'Jails are local and hold people awaiting trial and those on short sentences. Prisons are state or federal and hold longer sentences.',
  },
  {
    ask: 'Which part of the system decides whether the evidence proves a person committed a crime?',
    replies: ['The police', 'Corrections', 'The prosecutor alone', 'The courts, through a judge or jury'],
    right: 3,
    why: 'Police investigate and arrest, prosecutors argue the case, and the courts decide guilt. Corrections only carries out the sentence.',
  },
  {
    ask: 'A law makes a crime punishable by up to six months in county jail. How is it classed?',
    replies: ['A misdemeanor', 'A felony', 'An infraction', 'A tort'],
    right: 0,
    why: 'Up to a year, usually in a local jail, is a misdemeanor. A felony is punishable by more than a year in prison, and an infraction is a fine only.',
  },
  {
    ask: 'Which is the correct order of standards of proof, from lowest to highest?',
    replies: ['Probable cause, reasonable suspicion, beyond a reasonable doubt', 'Beyond a reasonable doubt, probable cause, reasonable suspicion', 'Reasonable suspicion, beyond a reasonable doubt, probable cause', 'Reasonable suspicion, probable cause, beyond a reasonable doubt'],
    right: 3,
    why: 'A stop needs reasonable suspicion, an arrest or charge needs probable cause, and a conviction needs proof beyond a reasonable doubt.',
  },
  {
    ask: 'A defendant pleads "not guilty" at his arraignment. What does that mean?',
    replies: ['He says the government must prove its case', 'He has proved his innocence', 'The case is over', 'He loses the right to a jury'],
    right: 0,
    why: 'A not-guilty plea is not a claim of innocence. It puts the burden on the government, and the case goes on.',
  },
  {
    ask: 'An evidence log shows a gap of two days between the locker and the lab. What is the likely effect?',
    replies: ['It makes the evidence stronger', 'It has no effect on anything', 'The defense can argue it may have been changed', 'The prosecutor wins automatically'],
    right: 2,
    why: 'A gap in the chain of custody gives the defense a basis to doubt that the item is the same one seized. It may be ruled out or given less weight.',
  },
  {
    ask: 'City A had 600 burglaries and 400,000 people. City B had 200 burglaries and 100,000 people. What is true?',
    replies: ['City A has the higher rate: 150 versus 200', 'City B has the higher rate: 200 versus 150', 'Their rates are equal', 'Rates cannot be computed'],
    right: 1,
    why: 'A: 600 ÷ 400,000 × 100,000 = 150. B: 200 ÷ 100,000 × 100,000 = 200. B has fewer burglaries and the higher rate.',
  },
  {
    ask: 'A national household survey finds more theft than police statistics show. What is the best explanation?',
    replies: ['The survey is made up', 'Police inflate their numbers', 'Many thefts are never reported to police', 'Thefts are not crimes'],
    right: 2,
    why: 'The survey asks people directly, so it catches crimes they never reported. That hidden part is the dark figure of crime.',
  },
  {
    ask: 'Police arrest a man and immediately begin questioning him in a squad car without warning him of his rights. What is the problem?',
    replies: ['No problem, since he was arrested', 'Questioning in custody requires Miranda warnings first', 'He must be released at once', 'Only a judge may question him'],
    right: 1,
    why: 'Custody plus interrogation triggers Miranda. Statements he makes before the warning can generally not be used by the prosecution in its main case.',
  },
  {
    ask: 'A poor person is charged with a felony in state court and cannot afford a lawyer. What does Gideon v. Wainwright require?',
    replies: ['He must represent himself', 'The case is dismissed', 'The state must provide a lawyer', 'He must wait until he can pay'],
    right: 2,
    why: 'Gideon held that the 6th Amendment right to a lawyer applies to the states in felony cases. Today that is usually a public defender.',
  },
];
