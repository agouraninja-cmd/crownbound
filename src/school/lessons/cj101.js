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
  {
    "id": "cj101-5",
    "title": "Placing a case on the map",
    "minutes": 12,
    "goals": [
      "Place a fact pattern at the right stage of a case",
      "Pick the standard of proof that stage needs",
      "Name who acts at each stage: officer, prosecutor or judge"
    ],
    "steps": [
      {
        "say": "Unit two is practice. In unit one I gave you the map. Now I hand you fresh cases and you place each one on it, the way a new officer or clerk must.",
        "board": {
          "title": "CJ 101 · Lesson 5: Placing a case",
          "lines": [
            "Unit 2: you do the work now",
            "Three questions for every fact pattern",
            "Then check your answer against the ladder"
          ]
        }
      },
      {
        "say": "Every case you will ever read can be sorted with three questions. Ask them in this order and write the answers down. Do not skip to guilt.",
        "board": {
          "title": "The three questions",
          "lines": [
            "1. What stage is this?",
            "2. Who is acting: officer, prosecutor, judge, jury, jailer?",
            "3. What must they show, and how sure must they be?"
          ]
        }
      },
      {
        "say": "Here is worked case one. A night patrol officer sees Marcus walk down a street and try the door handles of three parked cars. He keeps walking.",
        "board": {
          "title": "Worked case 1",
          "lines": [
            "Marcus tries three car doors at night",
            "Stage: a stop, before any arrest",
            "Who acts: the officer",
            "Needed: reasonable suspicion"
          ]
        }
      },
      {
        "say": "She has no theft yet, only odd behavior with a pattern. That is reasonable suspicion: enough to stop him and ask questions, not enough to arrest."
      },
      {
        "say": "Now say she asks him what he is doing, and a wallet that matches a theft report falls from his jacket. The facts just climbed a step."
      },
      {
        "say": "Now she has probable cause to arrest him: facts that lead a reasonable person to believe he committed a crime. Higher standard, bigger power."
      },
      {
        "check": {
          "ask": "A caller says a man in a red coat just smashed a shop window. An officer sees such a man, out of breath, two blocks away. What may she do?",
          "replies": [
            "Stop him briefly and ask questions",
            "Nothing, because no one saw him do it",
            "Charge him, since she is the prosecutor",
            "Hold him in prison until trial"
          ],
          "right": 0,
          "why": "A close match to a fresh report is reasonable suspicion, enough for a brief stop. Charging is the prosecutor's job, and prison is for sentences, not for stops."
        }
      },
      {
        "say": "Next question: who acts? Keep this table in your head, because mixing up the actors is the most common beginner mistake in this class.",
        "board": {
          "title": "Who acts when",
          "lines": [
            "Stop and arrest: the officer",
            "Charge: the prosecutor",
            "First appearance and bail: the judge",
            "Trial verdict: a jury, or the judge alone"
          ]
        }
      },
      {
        "say": "The officer never charges and the prosecutor never arrests. Each stage has one owner. If your answer names the wrong owner, it is wrong."
      },
      {
        "say": "Before you try one, a word on why this matters. A wrong stage means a wrong standard, and a wrong standard is how real cases get thrown out."
      },
      {
        "say": "Now you try. Come to the demonstration table. I have laid out four case cards, and each one needs a stage, an actor and a standard."
      },
      {
        "lab": {
          "title": "Sorting four case cards",
          "at": 0,
          "intro": "Come over to the demonstration table. Four cards, four fact patterns. Place each one before you flip it over.",
          "steps": [
            {
              "do": "Read card 1",
              "ask": "Card 1: a deputy watches a car roll through a stop sign. What may he do?",
              "replies": [
                "Stop the driver: he saw a violation",
                "Wait for a judge's warrant first",
                "Arrest the driver for burglary",
                "Ask the prosecutor for permission"
              ],
              "right": 0,
              "why": "Seeing a traffic violation is enough reason to stop the car. No warrant and no prosecutor are needed for that."
            },
            {
              "do": "Read card 2",
              "ask": "Card 2: a judge reads a sworn statement asking to search an address. What must it show her?",
              "replies": [
                "Proof beyond a reasonable doubt",
                "Probable cause that evidence is there",
                "Only a hunch from the officer",
                "That the owner has a record"
              ],
              "right": 1,
              "why": "A search warrant rests on probable cause, sworn and written. Beyond a reasonable doubt is the trial standard, far higher."
            },
            {
              "do": "Read card 3",
              "see": "Card 3: \"Arrested Friday 11 PM, booked, held overnight. Saturday 10 AM he stands before a judge who reads the charge, tells him his rights and sets bail.\" You mark it: first appearance, the judge acting."
            },
            {
              "do": "Read card 4",
              "ask": "Card 4: in court he says \"guilty\" to a lesser charge his lawyer negotiated. Which step is this?",
              "replies": [
                "Booking",
                "A grand jury hearing",
                "The entering of a plea",
                "Parole"
              ],
              "right": 2,
              "why": "A guilty plea, often to a lesser charge after a deal, is entered in court. Most cases end this way, and the judge then moves to sentencing."
            }
          ],
          "record": "In your own words: which of the three questions do you find hardest, and why?",
          "after": "Four cards, four placements. Notice each one told you the stage before it told you the verdict."
        }
      },
      {
        "say": "One more habit. Words matter. \"Arrested\" is not \"guilty\". \"Charged\" is not \"convicted\". A careful reader keeps those apart in every sentence.",
        "board": {
          "title": "Mistakes to catch",
          "lines": [
            "Arrested is not guilty",
            "Charged is not convicted",
            "A stop is not an arrest",
            "Match the standard to the stage"
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence is accurate?",
          "replies": [
            "He was arrested, so he committed the crime",
            "He was arrested on probable cause, and guilt is for the court to decide",
            "He was charged, so a jury found him guilty",
            "He was stopped, so he was arrested"
          ],
          "right": 1,
          "why": "An arrest needs only probable cause. Guilt needs proof beyond a reasonable doubt in court. Mixing these up is how headlines mislead."
        }
      },
      {
        "solve": {
          "title": "How many cases end in a plea",
          "prompt": "A county closed 500 felony cases last year, and 440 ended with a guilty plea. What percent ended in a plea?",
          "answer": 88,
          "tolerance": 0.5,
          "unit": "%",
          "hints": [
            "Divide the pleas by all the cases: 440 ÷ 500.",
            "440 ÷ 500 = 0.88. Multiply by 100."
          ],
          "solution": "440 ÷ 500 = 0.88, and 0.88 × 100 = 88 percent ended in a guilty plea.",
          "after": "That is why the plea bargain, not the jury trial, is the center of the real system."
        }
      },
      {
        "note": {
          "prompt": "Write one short fact pattern of your own, then place it: stage, actor and standard.",
          "example": "An officer sees smoke from a house and hears screams. Stage: investigation. Actor: officer. Standard: enough to enter in an emergency."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Next time we take the numbers apart again, on harder material. Bring your three questions. They work on any case."
      }
    ],
    "recap": [
      "Ask three questions of any case: what stage, who acts, and what standard of proof.",
      "Reasonable suspicion allows a stop, probable cause an arrest or warrant, and proof beyond a reasonable doubt a conviction.",
      "The officer arrests, the prosecutor charges, the judge sets bail, and a jury or judge decides guilt.",
      "Arrested is not guilty and charged is not convicted. Keep the words apart."
    ],
    "words": [
      {
        "term": "reasonable suspicion",
        "means": "facts enough for an officer to stop someone briefly and ask questions"
      },
      {
        "term": "probable cause",
        "means": "facts that would lead a reasonable person to believe a crime was committed"
      },
      {
        "term": "search warrant",
        "means": "a judge's written order, based on probable cause, to search a place"
      },
      {
        "term": "first appearance",
        "means": "the first court hearing after an arrest, where charges and bail are set"
      },
      {
        "term": "plea",
        "means": "the defendant's formal answer to a charge: guilty, not guilty or no contest"
      }
    ],
    "homework": {
      "deed": "Place three news stories on the map of a case",
      "how": "1. Pick three recent local crime stories from a news site.\n2. For each, write: the stage it has reached, who acted, and what standard applies.\n3. Underline any sentence that treats an arrest or charge as if it were a verdict.\n4. Keep the page."
    }
  },
  {
    "id": "cj101-6",
    "title": "Rates, trends and traps",
    "minutes": 13,
    "goals": [
      "Compute rates, clearance and percent change on fresh numbers",
      "Tell a change in the count from a change in the rate",
      "Catch the traps hidden in a quoted crime statistic"
    ],
    "steps": [
      {
        "say": "You met the crime rate in unit one. Today you use it on messier numbers, the kind a reporter or analyst really gets. Slow beats quick.",
        "board": {
          "title": "CJ 101 · Lesson 6: Rates and traps",
          "lines": [
            "Rate, clearance, percent change",
            "Count change is not rate change",
            "Four traps to catch every time"
          ]
        }
      },
      {
        "say": "Here is the routine. Write the formula, write the numbers under it, then compute. Most wrong answers come from skipping the first two steps.",
        "board": {
          "title": "The routine",
          "lines": [
            "rate = crimes ÷ population × 100,000",
            "clearance = cleared ÷ reported × 100%",
            "% change = (new − old) ÷ old × 100%",
            "Write it out. Then compute."
          ]
        }
      },
      {
        "say": "Worked example. A city of 80,000 people records 120 aggravated assaults. Divide 120 by 80,000 to get 0.0015. Times 100,000 is a rate of 150."
      },
      {
        "solve": {
          "title": "Your turn: an assault rate",
          "prompt": "A city of 200,000 people records 300 aggravated assaults in a year. What is its rate per 100,000 people?",
          "answer": 150,
          "tolerance": 0.5,
          "unit": "per 100,000",
          "hints": [
            "Divide the crimes by the population: 300 ÷ 200,000.",
            "300 ÷ 200,000 = 0.0015. Now multiply by 100,000."
          ],
          "solution": "300 ÷ 200,000 = 0.0015, and 0.0015 × 100,000 = 150 per 100,000 people.",
          "after": "Same rate as the worked example from a city two and a half times bigger. That is what a rate shows."
        }
      },
      {
        "say": "Clearance next. Police recorded 250 burglaries and closed 40, usually by arrest. That is 40 over 250, or 16 percent: a measure of results."
      },
      {
        "solve": {
          "title": "Clearance of robberies",
          "prompt": "Police recorded 160 robberies and cleared 48 of them. What is the clearance rate?",
          "answer": 30,
          "tolerance": 0.5,
          "unit": "%",
          "hints": [
            "Divide the cleared cases by the reported cases: 48 ÷ 160.",
            "48 ÷ 160 = 0.3. Multiply by 100."
          ],
          "solution": "48 ÷ 160 = 0.30, so the clearance rate is 30 percent.",
          "after": "Notice that a high clearance rate says nothing about how much crime there is."
        }
      },
      {
        "say": "Now the trap that fools almost everyone. A count can rise while the rate stands still, or the other way round. The population is the hidden number.",
        "board": {
          "title": "Count versus rate",
          "lines": [
            "Counts rise when a town grows",
            "A rate divides out the size",
            "Always ask: what happened to population?",
            "Compare rates, not counts"
          ]
        }
      },
      {
        "solve": {
          "title": "The rate changes less than the count",
          "prompt": "Town R had 60 robberies and 40,000 people last year. This year it had 90 robberies and 48,000 people. By what percent did the robbery RATE rise? (Last year's rate is 150.)",
          "answer": 25,
          "tolerance": 0.5,
          "unit": "%",
          "hints": [
            "Find this year's rate: 90 ÷ 48,000 × 100,000.",
            "This year's rate is 187.5. Now (187.5 − 150) ÷ 150 × 100."
          ],
          "solution": "This year: 90 ÷ 48,000 = 0.001875, so 187.5 per 100,000. Change: (187.5 − 150) ÷ 150 = 0.25, so the rate rose 25 percent. The count rose 50 percent.",
          "after": "A headline saying robberies were up 50 percent would be true and still overstate the risk."
        }
      },
      {
        "check": {
          "ask": "A town recorded 3 homicides last year and 6 this year. A headline says \"Homicides double.\" What is the best first response?",
          "replies": [
            "Panic, since doubling is huge",
            "Ask how many years of data there are, since small counts swing wildly",
            "Say the headline must be false",
            "Subtract the two numbers and stop"
          ],
          "right": 1,
          "why": "The headline is arithmetically true, but three deaths either way is a tiny count that can move by chance. Look at several years before calling it a trend."
        }
      },
      {
        "say": "Here are the four traps. I want you to check them every time a number is quoted. A good analyst runs this list the way a pilot runs a checklist.",
        "board": {
          "title": "Four traps checklist",
          "lines": [
            "Size: raw counts, not rates",
            "Tiny numbers: big swings by chance",
            "Reporting: more reports are not always more crime",
            "Definitions: same crime, same years, same area"
          ]
        }
      },
      {
        "check": {
          "ask": "A city says burglary fell 10 percent. Last year it counted \"burglary\" as break-ins to homes and shops. This year it counts only homes. What is wrong?",
          "replies": [
            "Nothing, ten percent is ten percent",
            "The definition changed, so the two years are not comparable",
            "The population must have fallen",
            "Burglary cannot be counted"
          ],
          "right": 1,
          "why": "If the definition changed, the numbers measure different things. A drop could come from the new counting rule alone. Always ask if the definition stayed the same."
        }
      },
      {
        "say": "One more caution. A rate hides the people behind it. A rate of 150 is still 150 people in a city of 100,000, and each one is a person."
      },
      {
        "say": "So when you present a rate, say the count beside it. Both numbers together are more honest than either one alone."
      },
      {
        "check": {
          "ask": "Two cities each report a clearance rate of 20 percent for burglary. What can you conclude?",
          "replies": [
            "They have the same crime rate",
            "Each closed one in five reported burglaries, and nothing about how many there were",
            "Both police forces are equally good",
            "Both have low crime"
          ],
          "right": 1,
          "why": "Clearance is only the share closed. It tells you nothing about the amount of crime, and quality depends on more than one number."
        }
      },
      {
        "say": "Let me show you how an analyst thinks about the first one. Before any arithmetic, they ask what the number is counting, and who counted it."
      },
      {
        "say": "Then comes the second habit: look at the same measure over three to five years, so one odd year cannot fool you or your reader."
      },
      {
        "say": "Third habit: say what the number cannot tell you. Every honest crime statistic comes with a sentence about what it leaves out."
      },
      {
        "say": "Notice that the checks all ask the same thing: what is this number really counting? That is how you read statistics for the rest of your life."
      },
      {
        "explain": {
          "ask": "In your own words: how can robberies rise 50 percent while the robbery rate rises only 25 percent?",
          "look": [
            "population",
            "grew",
            "rate",
            "count"
          ],
          "model": "The town got bigger. A rate divides the crimes by the population, so when the population grows the rate rises less than the count does."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Good. Next we turn from numbers to rights, and you will apply the Fourth, Fifth and Sixth Amendments to cases the way a trainee does."
      }
    ],
    "recap": [
      "Write the formula, write the numbers, then compute: rate, clearance and percent change.",
      "A count can rise much faster than a rate when a place grows. Compare rates.",
      "Tiny counts swing by chance, so look at several years before calling a trend.",
      "Check size, small numbers, reporting and definitions every time a statistic is quoted."
    ],
    "words": [
      {
        "term": "aggravated assault",
        "means": "an attack that is especially serious, for example with a weapon or causing serious injury"
      },
      {
        "term": "robbery",
        "means": "taking something from a person by force or the threat of it"
      },
      {
        "term": "trend",
        "means": "a change that keeps going over several years, not a one-year blip"
      },
      {
        "term": "comparable",
        "means": "measured the same way, so two numbers can fairly be set side by side"
      }
    ],
    "homework": {
      "deed": "Recompute a crime rate and test it with the four traps",
      "how": "1. Find one crime statistic quoted in a news story or a police report for your area.\n2. Find the crime count and the population yourself and recompute the rate per 100,000 on paper.\n3. Run the four traps checklist and write one line for each.\n4. Keep the page.",
      "link": "https://cde.ucr.cjis.gov/"
    }
  },
  {
    "id": "cj101-7",
    "title": "Applying the Fourth, Fifth and Sixth",
    "minutes": 13,
    "goals": [
      "Decide whether a search needs a warrant or fits a common exception",
      "Tell when Miranda warnings are required and when they are not",
      "Explain why the right to a lawyer starts when it does"
    ],
    "steps": [
      {
        "say": "You met the Bill of Rights as sentences. Today you apply it to cases. These are teaching examples; real cases turn on details a court weighs.",
        "board": {
          "title": "CJ 101 · Lesson 7: Applying the rights",
          "lines": [
            "4th: searches and seizures",
            "5th: no forced self-incrimination",
            "6th: a lawyer and a fair trial",
            "Teaching examples, not legal advice"
          ]
        }
      },
      {
        "say": "The Fourth Amendment first. The general rule: a search needs a warrant from a judge, based on probable cause. But courts allow some common exceptions.",
        "board": {
          "title": "Searches: the rule and its exceptions",
          "lines": [
            "Rule: warrant based on probable cause",
            "Consent: the person agrees freely",
            "Plain view: officer lawfully sees evidence",
            "Emergency: someone is in danger or evidence is vanishing"
          ]
        }
      },
      {
        "say": "Worked case. Officer Ruiz knocks about a noise complaint. A man opens the door, and Ruiz sees a stack of bikes with cut cable locks."
      },
      {
        "say": "Ruiz was lawfully at the door, and the bikes were in plain view. No warrant was needed to see them. She may now seek a warrant to take them."
      },
      {
        "check": {
          "ask": "An officer, with no warrant and no emergency, asks \"Mind if I look in your bag?\" and the driver says \"Go ahead.\" What is the best description?",
          "replies": [
            "An illegal search, since there is no warrant",
            "A consent search, lawful if the consent was freely given",
            "A search that needs a grand jury",
            "A search the driver cannot later challenge in any case"
          ],
          "right": 1,
          "why": "Voluntary consent is a recognized exception. The question later is whether the consent was truly free. A person may also say no."
        }
      },
      {
        "say": "The Fifth Amendment next. No one can be forced to be a witness against himself. Miranda warnings put that into practice, but only in one situation.",
        "board": {
          "title": "When Miranda is required",
          "lines": [
            "Custody: not free to leave, as in an arrest",
            "AND interrogation: police questioning to get answers",
            "Both needed, in the same moment",
            "Volunteered words need no warning"
          ]
        }
      },
      {
        "say": "Worked case. Officer Lee pulls Sam over for speeding. Writing the ticket, she asks if he knows why, and Sam says he was doing eighty."
      },
      {
        "say": "An ordinary traffic stop is generally not custody, so no warning was needed. Now say Sam is handcuffed after a drunk-driving arrest."
      },
      {
        "check": {
          "ask": "In the back of the squad car, handcuffed and under arrest, Sam is asked \"How many drinks did you have?\" with no warning. What is the issue?",
          "replies": [
            "None, since he already admitted speeding",
            "Custody plus questioning means Miranda warnings were required first",
            "The question was not about a crime",
            "He must be released at once"
          ],
          "right": 1,
          "why": "He is in custody and being interrogated, so the warning must come first. Without it, his answers can generally not be used in the main case against him."
        }
      },
      {
        "code": {
          "title": "Which of Sam's answers needs a warning?",
          "kind": "write",
          "prompt": "Sam answered Officer Lee at the roadside during a ticket stop, and again in the squad car after arrest. In 45 to 110 words, say which answers needed Miranda warnings and why.",
          "starter": "Both of Sam's answers were the same.",
          "tests": [
            {
              "name": "45 to 110 words",
              "words": [
                45,
                110
              ]
            },
            {
              "name": "At least three sentences",
              "sentences": [
                3,
                null
              ]
            },
            {
              "name": "Mentions custody or arrest",
              "uses": "custody|arrest|handcuff"
            },
            {
              "name": "Mentions the traffic stop or roadside",
              "uses": "traffic stop|roadside|ticket|pulled over"
            },
            {
              "name": "Says a warning was needed or not needed",
              "uses": "warning|Miranda"
            }
          ],
          "hints": [
            "The roadside talk comes first: was he in custody during an ordinary ticket stop?",
            "Then the squad car: handcuffed, under arrest, and asked a question. Say what that adds."
          ],
          "solution": "The roadside answer did not need a Miranda warning. An ordinary traffic stop for a ticket is usually not custody, so Officer Lee could ask why he was pulled over. The squad car answer is different. Sam was handcuffed and under arrest, and the officer was questioning him, so a Miranda warning was required before she asked about drinks. Without it, that answer is likely to be kept out.",
          "review": "Look for the two situations kept apart: roadside (not custody) and squad car (custody plus questioning). It should name the warning and the trigger.",
          "after": "You kept the two moments apart. That is exactly the skill: custody plus questioning, in the same moment."
        }
      },
      {
        "say": "Say it back in one line each: the Fourth guards places and things, the Fifth guards your words, and the Sixth guards your trial.",
        "board": {
          "title": "The three, one line each",
          "lines": [
            "4th: no unreasonable searches, no seizures",
            "5th: no forced self-incrimination, due process",
            "6th: a lawyer, a jury, a speedy public trial"
          ]
        }
      },
      {
        "say": "The Sixth Amendment last. The right to a lawyer starts once the government formally charges you. Gideon made it free for those who cannot pay."
      },
      {
        "say": "Why then? A charge turns a person being looked at into a person being prosecuted. Now he faces the whole government and needs help."
      },
      {
        "say": "A common mistake: thinking Miranda means a case dies if the warning is missed. Usually only the unwarned statement is kept out; other evidence stays."
      },
      {
        "check": {
          "ask": "Rosa is charged with a felony in state court and cannot pay a lawyer. What does she have a right to?",
          "replies": [
            "To handle her own case alone",
            "A lawyer appointed for her at no cost",
            "A lawyer only if she is found guilty",
            "To have the charge dropped"
          ],
          "right": 1,
          "why": "Under Gideon, a poor person charged with a felony in state court must be given a lawyer. Often this is a public defender."
        }
      },
      {
        "note": {
          "prompt": "Write your own example: a police action, and which amendment it tests.",
          "example": "An officer opens a locked drawer with no warrant: the Fourth Amendment."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Next unit we leave the classroom exercises and go on the job. The first stop is the incident report, the paper every case starts with."
      }
    ],
    "recap": [
      "A search generally needs a warrant based on probable cause, with exceptions such as consent, plain view and emergencies.",
      "Miranda warnings are required when a person is in custody and being interrogated at the same moment.",
      "An ordinary traffic stop is generally not custody. A handcuffed arrest is.",
      "The right to a lawyer starts at charging, and a poor defendant gets one free."
    ],
    "words": [
      {
        "term": "consent search",
        "means": "a search the person freely agrees to, with no warrant"
      },
      {
        "term": "plain view",
        "means": "evidence an officer sees while lawfully standing where she is"
      },
      {
        "term": "custody",
        "means": "being held so you are not free to leave, as in an arrest"
      },
      {
        "term": "interrogation",
        "means": "police questioning meant to get answers"
      },
      {
        "term": "self-incrimination",
        "means": "being made to give evidence that helps convict yourself"
      }
    ],
    "homework": {
      "deed": "Write three cases and decide each with the rules",
      "how": "1. Write three short made-up police situations: a search, a questioning, a charge.\n2. For each, write which amendment applies and your reasoning, in two sentences.\n3. Read the amendments again at the link and fix anything you got wrong.\n4. Keep the page. This is practice, not legal advice.",
      "link": "https://constitution.congress.gov/constitution/"
    }
  },
  {
    "id": "cj101-8",
    "title": "Evidence, custody and the paper trail",
    "minutes": 13,
    "goals": [
      "Package and log evidence the way a clerk does",
      "Find a gap in a chain of custody and say what it risks",
      "Explain why a scene is photographed before anything moves"
    ],
    "steps": [
      {
        "say": "Welcome back to the evidence bench. Unit one told you why a gap in the log matters. Today you do the work of keeping one, with your own hands.",
        "board": {
          "title": "CJ 101 · Lesson 8: The paper trail",
          "lines": [
            "Photograph first, then collect",
            "Package right, sign across the seal",
            "Every handoff goes in the log"
          ]
        }
      },
      {
        "say": "Evidence only helps if a court can trust it. That trust rests on three habits: record the scene, package correctly, log every handoff.",
        "board": {
          "title": "Three habits",
          "lines": [
            "1. Photograph and sketch before touching",
            "2. Package to protect the item",
            "3. Log who, when, and where, at every handoff"
          ]
        }
      },
      {
        "say": "Habit one. Dale photographs the whole room, then each item with a number beside it, then sketches the layout. Only then does anything move."
      },
      {
        "say": "Why in that order? Once something moves, the record of where it was is gone for good. Photos taken first let a stranger rebuild the room years later."
      },
      {
        "check": {
          "ask": "At a scene, a technician notices a shell casing on the floor. What does she do first?",
          "replies": [
            "Pick it up so it is not stepped on",
            "Photograph it in place with a number marker",
            "Ask the suspect about it",
            "Move it to the table for a better light"
          ],
          "right": 1,
          "why": "The item is photographed where it lies, with a marker, before it is touched. The position is evidence too."
        }
      },
      {
        "say": "Habit two. Packaging protects the item. Damp items go in paper, never plastic: plastic traps moisture, so mold grows and DNA breaks down.",
        "board": {
          "title": "Packaging rules",
          "lines": [
            "Damp items: paper bag, then dry",
            "Dry small items: paper or a box",
            "Seal it, then sign and date across the seal",
            "One item to a bag"
          ]
        }
      },
      {
        "say": "The signature across the seal matters. If anyone opens the bag, the signature breaks, and the next person can see the tampering."
      },
      {
        "say": "An item can be perfectly real and still be given less weight, or kept out, if its paper trail has holes. In court, paper decides."
      },
      {
        "say": "Habit three. The chain of custody lists everyone who held the item, with the date and time each took it and gave it up. No holes.",
        "board": {
          "title": "A chain of custody log",
          "lines": [
            "Seized: Mon 9:15 PM, Ofc. Reyes",
            "To locker 12: Mon 10:00 PM, Ofc. Reyes",
            "To lab: Wed 8:00 AM, N. Okafor",
            "Who held it between 10:00 PM Monday and Wed 8:00 AM?"
          ]
        }
      },
      {
        "lab": {
          "title": "Package and log a damp shirt",
          "at": 2,
          "intro": "Come to the evidence bench with Imani. A damp shirt is on the table, and you are the one who has to log it.",
          "steps": [
            {
              "do": "Choose the bag for the damp shirt",
              "ask": "Which package is right for a damp shirt taken from a scene?",
              "replies": [
                "A sealed plastic bag",
                "A paper bag, left to dry",
                "Wrapped in a newspaper",
                "No bag, just the table"
              ],
              "right": 1,
              "why": "Paper lets the shirt dry. Plastic would trap moisture and let mold ruin the evidence, including any DNA on it."
            },
            {
              "do": "Seal and sign across the seal",
              "see": "You close the bag, write your name, the date and the time across the seal, and Imani writes the item number: 4, \"gray shirt, damp\". She says, \"Now if anyone opens this, it shows.\""
            },
            {
              "do": "Fill in the first log line",
              "ask": "What must the first line of the log include?",
              "replies": [
                "Only the item number",
                "What the item is, who took it, and the date and time",
                "The suspect's name only",
                "Nothing until it reaches the lab"
              ],
              "right": 1,
              "why": "Each line names what the item is, who took it, and when, so anyone can follow the item from the scene on."
            },
            {
              "do": "Read the log on a returned bag",
              "see": "A knife in a paper bag. The log: \"Mon 9:15 PM seized Ofc. Reyes. Mon 10:00 PM locker 12. [blank] Wed 8:00 AM lab intake N. Okafor.\" Imani frowns. \"There is a hole in this one,\" she says."
            },
            {
              "do": "Name the risk of the hole",
              "ask": "What may a defense lawyer say about the blank?",
              "replies": [
                "Nothing, since the knife looks the same",
                "The knife may have been changed or swapped while no one signed",
                "The knife proves innocence",
                "The prosecutor must drop the whole case"
              ],
              "right": 1,
              "why": "A gap lets the defense argue the item may have been altered or swapped. A judge may then admit it with less weight, or keep it out."
            }
          ],
          "record": "In your own words: what is the single most important rule of a chain of custody?",
          "after": "You did what Imani does every day. A paper trail with no holes is what lets the court trust a thing it never saw taken."
        }
      },
      {
        "say": "You also owe the record a chance to be read by a stranger. Write it plain: time, place, what you did, who you gave it to. No guesses."
      },
      {
        "solve": {
          "title": "How long is the gap",
          "prompt": "The knife was put in locker 12 on Monday at 10:00 PM. The next entry is lab intake on Wednesday at 8:00 AM. How many hours is the gap with no signature?",
          "answer": 34,
          "tolerance": 0.5,
          "unit": "hours",
          "hints": [
            "From Monday 10 PM to Tuesday 10 PM is 24 hours.",
            "Then add the hours from Tuesday 10 PM to Wednesday 8 AM: 10 more."
          ],
          "solution": "Monday 10 PM to Tuesday 10 PM is 24 hours. Tuesday 10 PM to Wednesday 8 AM is 10 hours. 24 + 10 = 34 hours.",
          "after": "Thirty-four hours is a long time for a defense lawyer to ask where the knife was."
        }
      },
      {
        "say": "How is a gap fixed? It cannot be erased. The honest fix is a written note from whoever had the item. Never make up a signature."
      },
      {
        "check": {
          "ask": "A clerk finds a missing signature in the log and wants the case to look clean. What is the right thing to do?",
          "replies": [
            "Sign it in the name of the officer who probably had it",
            "Report the gap and get a truthful written note from whoever handled it",
            "Throw the log away and start over",
            "Say nothing and hope no one checks"
          ],
          "right": 1,
          "why": "Faking a signature is falsifying a record, which is serious misconduct. The honest course is to report the gap and record what really happened."
        }
      },
      {
        "say": "Dale puts it this way: nothing is trivial. The smallest log gap has ended the biggest case."
      },
      {
        "explain": {
          "ask": "In your own words: why do you photograph a scene before anything is moved?",
          "look": [
            "record",
            "position",
            "moved",
            "stranger"
          ],
          "model": "Once an item moves, where it lay is lost. Photographing first records the scene exactly, so a stranger, a jury or a lawyer can rebuild it years later."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "That is practice done. From the next lesson you work like the people who are paid to do this, starting with the incident report."
      }
    ],
    "recap": [
      "Photograph and sketch the scene before anything moves, because position is evidence.",
      "Package to protect: damp items in paper, then seal and sign across the seal.",
      "The chain of custody logs every handoff with who, what, when, and no holes.",
      "A gap is fixed only by honest report and a truthful note, never by a made-up signature."
    ],
    "words": [
      {
        "term": "chain of custody",
        "means": "the written record of everyone who held an item of evidence, and when"
      },
      {
        "term": "seal",
        "means": "the closed edge of an evidence bag, signed so tampering shows"
      },
      {
        "term": "evidence marker",
        "means": "a numbered tent or card set beside an item before it is photographed"
      },
      {
        "term": "falsifying a record",
        "means": "writing something untrue in an official record, which is misconduct"
      }
    ],
    "homework": {
      "deed": "Keep a chain-of-custody log for a household item",
      "how": "1. Pick a harmless item and a paper bag, and seal it, signing across the seal.\n2. Make a log table on paper with columns: item, who, date and time, from, to.\n3. Have two family members or friends sign it in and out over a day, with times.\n4. Find any gaps or missing times, and write one line on what could go wrong with each."
    }
  },
  {
    "id": "cj101-9",
    "title": "The incident report",
    "minutes": 13,
    "goals": [
      "Write a factual incident report from an officer's notes",
      "Tell an observed fact from an opinion or a guess",
      "Explain why a report is read by people who were never there"
    ],
    "steps": [
      {
        "say": "Unit three is the job itself. We start where nearly every case starts: a report. Most officers write more reports than they make arrests.",
        "board": {
          "title": "CJ 101 · Lesson 9: The incident report",
          "lines": [
            "Unit 3: how the work is done today",
            "Today: the report an officer files",
            "Facts first, opinions never"
          ]
        }
      },
      {
        "say": "Here is our case. A woman calls at 9:40 PM: her car window was smashed and her bag taken from the seat. Officer Reyes takes the call."
      },
      {
        "say": "Reyes jots notes at the scene, then types a report into the department's records system, an RMS. It becomes the case's first page.",
        "board": {
          "title": "What a report holds",
          "lines": [
            "Date, time, place, type of incident",
            "Who: caller, victim, witnesses, by name",
            "What the officer saw, heard and did",
            "What evidence was taken, and where it went"
          ]
        }
      },
      {
        "say": "Who reads it? The detective, the prosecutor, the defense lawyer, a judge, and years later someone who was never there. Write for that stranger."
      },
      {
        "say": "The central rule: write what you observed, not what you decided. \"Glass covered the seat\" is a fact. \"A junkie did this\" is an unfair opinion.",
        "board": {
          "title": "Fact versus opinion",
          "lines": [
            "Fact: \"The rear window was broken\"",
            "Fact: \"She said she parked at 6 PM\"",
            "Opinion: \"She is probably lying\"",
            "Opinion: \"Obviously a local kid did it\""
          ]
        }
      },
      {
        "check": {
          "ask": "Which line belongs in an incident report?",
          "replies": [
            "The thief was clearly a drug addict",
            "At 9:40 PM I saw broken glass on the driver seat",
            "It seemed like she did not care much",
            "This neighborhood is always bad"
          ],
          "right": 1,
          "why": "The report records what the officer saw and did, with a time. Guesses about the person, or the area, are opinion and can hurt the case."
        }
      },
      {
        "say": "Quotes help. When a witness says something important, write his exact words in quotation marks and say who said them. Do not tidy up the grammar."
      },
      {
        "say": "Order helps too. Write in the order things happened, in the first person: \"I arrived at 9:52 PM.\" Plain words, short sentences, real times."
      },
      {
        "say": "Careful with certainty. If you did not see it, say who told you. \"Ms. Chen said a man ran north\" is honest. \"A man ran north\" is not."
      },
      {
        "say": "Ethics, too. A report is a legal document. Leaving out a fact that hurts the case, or adding one that helps it, is false reporting."
      },
      {
        "lab": {
          "title": "Facts or opinions at the scene",
          "at": 1,
          "intro": "Come to the staged scene. Dale has laid out the notes an officer took, and you decide which belong in the report.",
          "steps": [
            {
              "do": "Read the first note",
              "ask": "\"Window smashed, glass on seat, bag missing.\" Fact or opinion?",
              "replies": [
                "Fact: it describes what was seen",
                "Opinion: it names no suspect",
                "Opinion: it has no feelings",
                "Neither; leave it out"
              ],
              "right": 0,
              "why": "It states what was observed. A fact does not need a suspect to be a fact."
            },
            {
              "do": "Read the second note",
              "ask": "\"Neighbor looked nervous, probably hiding something.\" Fact or opinion?",
              "replies": [
                "Fact: nervous people hide things",
                "Opinion: it guesses at motive; write what he did, not what you think",
                "A fact about the neighbor",
                "A fact, since she wrote it down"
              ],
              "right": 1,
              "why": "Nervous is a guess. Write what you saw: \"He kept looking at the door and did not meet my eye.\" The reader can decide what it means."
            },
            {
              "do": "Read the third note",
              "see": "Dale reads: \"Ms. Chen: 'I heard glass break around 9:30 and saw a tall man in a gray hoodie go north on Elm.'\" He says, \"Her exact words, her name, and who she is. That is the way.\""
            },
            {
              "do": "Fix the last note",
              "ask": "Which rewrite of \"suspect was high\" is correct?",
              "replies": [
                "\"The man was a drug user\"",
                "\"The man slurred his words and could not stand still\"",
                "\"The man was obviously on something\"",
                "\"I think he was impaired\""
              ],
              "right": 1,
              "why": "The right line gives what the officer saw and heard. Words like high and impaired are conclusions that a lawyer will challenge."
            }
          ],
          "record": "In your own words: how would you fix a note that says \"he looked guilty\"?",
          "after": "Facts you can point to, opinions you cannot. A good report is made of the first kind only."
        }
      },
      {
        "check": {
          "ask": "Ms. Chen tells you a man in a gray hoodie ran north. You did not see him. How should the report put it?",
          "replies": [
            "A man in a gray hoodie ran north",
            "Ms. Chen said she saw a man in a gray hoodie run north",
            "The suspect, a man in a hoodie, fled north",
            "A hoodie-wearing man was seen fleeing"
          ],
          "right": 1,
          "why": "Say who told you. The report can pass on her words, but it cannot claim the officer saw what only she saw."
        }
      },
      {
        "say": "Last, the style of a good narrative.",
        "board": {
          "title": "A good narrative",
          "lines": [
            "Short paragraphs, in time order",
            "Names, times and places you know",
            "Quotes marked, sources named",
            "End with what you did and what happens next"
          ]
        }
      },
      {
        "say": "Think of the narrative as a map with no opinions on it, so that the reader may find the road for himself."
      },
      {
        "say": "Before you write: read your notes aloud. Anything you cannot point to in them, a time, a name or a thing seen, comes out."
      },
      {
        "code": {
          "title": "Write the narrative",
          "kind": "write",
          "prompt": "Officer Reyes's notes: arrived 9:52 PM, 14 Elm Street. Rear passenger window broken, glass on seat. Ms. Chen says bag stolen, parked 6 PM. Write the narrative in 50 to 110 words, first person, facts only.",
          "starter": "I think a local kid obviously smashed the window and probably took her bag.",
          "tests": [
            {
              "name": "50 to 110 words",
              "words": [
                50,
                110
              ]
            },
            {
              "name": "First person: uses \"I\"",
              "uses": "\\bI\\b"
            },
            {
              "name": "Gives a time",
              "uses": "\\d{1,2}:\\d{2}"
            },
            {
              "name": "Names Ms. Chen",
              "uses": "Chen"
            },
            {
              "name": "No guesses or loaded words",
              "lacks": "obviously|clearly|probably|seemed|junkie|looked guilty|kid"
            }
          ],
          "hints": [
            "Start with when and where you arrived, in the first person.",
            "Then what you saw, then what Ms. Chen told you, with her name and the time she parked."
          ],
          "solution": "At 9:52 PM I arrived at 14 Elm Street. I saw the rear passenger window of a parked sedan broken, with glass on the rear seat. Ms. Chen, the owner, told me she parked there at 6 PM and found her bag missing. I photographed the window and the seat. I took a statement from Ms. Chen and gave her a case number.",
          "review": "It should be factual, first person and in order, with times and her name, and with no guesses about who did it.",
          "after": "Plain, dated, factual. A detective can pick that up and start working."
        }
      },
      {
        "note": {
          "prompt": "In your own words: what is the difference between what you saw and what you decided?",
          "example": "Seen: a man slurring words. Decided: that he is drunk."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "That is the report. Next stop is the courthouse, where the paper that you write meets the clerk who files it."
      }
    ],
    "recap": [
      "A report is read by people who were never there, so write for the stranger.",
      "Record what you saw, heard and did, in order and in the first person, with times.",
      "An opinion or a guess does not belong. Quote witnesses and name who said it.",
      "Leaving out or adding facts is false reporting."
    ],
    "words": [
      {
        "term": "incident report",
        "means": "the first written record of what happened and what the officer did"
      },
      {
        "term": "narrative",
        "means": "the story part of a report, in the order things happened"
      },
      {
        "term": "RMS",
        "means": "records management system, the software where reports are kept"
      },
      {
        "term": "witness statement",
        "means": "what a witness says happened, taken down in his or her own words"
      },
      {
        "term": "false reporting",
        "means": "putting untrue facts in an official report, or leaving out true ones"
      }
    ],
    "homework": {
      "deed": "Write a 100-word factual report of something you saw",
      "how": "1. Pick a small real event from today: a delivery, a spill, a visitor.\n2. Write about 100 words in the first person with the time, the place and what you saw and did.\n3. Underline any opinion word, and rewrite each one as something you saw.\n4. Keep both versions."
    }
  },
  {
    "id": "cj101-10",
    "title": "The courthouse: clerk, docket, deadlines",
    "minutes": 13,
    "goals": [
      "Read a docket and a hearing notice and say what happens when",
      "Tell helping with procedure from giving legal advice",
      "Write a clear, kind reply to a person with a court date"
    ],
    "steps": [
      {
        "say": "Welcome to the courthouse. Today you work the clerk's counter. Clerks keep the court running, and almost no one thanks them.",
        "board": {
          "title": "CJ 101 · Lesson 10: The clerk's counter",
          "lines": [
            "The docket: the list of what is happening",
            "Notices, dates and deadlines",
            "Help with procedure, never legal advice"
          ]
        }
      },
      {
        "say": "Here is our case. Mr. Alvarez has a misdemeanor charge and a hearing date. He calls the clerk's office, worried, and asks what he is supposed to do."
      },
      {
        "say": "The clerk keeps the docket: the court's record of each case, by number, with every filing and hearing. A case management system holds it.",
        "board": {
          "title": "A docket entry",
          "lines": [
            "Case number: 24-CM-1187 (an example)",
            "Charge: a misdemeanor, such as petty theft",
            "Next hearing: Thursday 9:00 AM, Courtroom 3",
            "Filings listed by date: charge, notice, motions"
          ]
        }
      },
      {
        "say": "Dates matter most. A missed hearing can mean a warrant for the person's arrest, so a notice must be clear on day, time and room."
      },
      {
        "say": "So a good hearing notice states four things plainly. A clerk should be able to read it once and say it to a nervous caller.",
        "board": {
          "title": "A good hearing notice says",
          "lines": [
            "What: the type of hearing",
            "When: date and time, with the weekday",
            "Where: the courthouse address and room",
            "Who to contact with questions"
          ]
        }
      },
      {
        "check": {
          "ask": "Mr. Alvarez is told \"Be there at nine on the twelfth.\" What is wrong with the notice?",
          "replies": [
            "Nothing, it is short and clear",
            "It gives no month, weekday, courthouse or room",
            "It should use legal words",
            "It should list the charge in full"
          ],
          "right": 1,
          "why": "A time with no month, place or room is how people go to the wrong building or the wrong day. A good notice states what, when, where and whom to call."
        }
      },
      {
        "check": {
          "ask": "A clerk finds that a hearing was moved from Thursday to the following Tuesday. What should she do before telling the caller?",
          "replies": [
            "Tell him Thursday, from memory",
            "Check the docket for the current date and send a new notice",
            "Tell him to guess",
            "Ask the judge to call him"
          ],
          "right": 1,
          "why": "The docket is the court's source of truth. Telling someone an old date can lead to a missed hearing and a warrant."
        }
      },
      {
        "say": "Now the hard part. Mr. Alvarez asks: \"Should I plead guilty?\" A clerk must not answer. Legal advice is practicing law, and clerks are not lawyers."
      },
      {
        "say": "The rule is simple. A clerk may explain procedure: forms, fees, deadlines, where to go. A clerk may not advise what to do about the case itself.",
        "board": {
          "title": "Procedure versus advice",
          "lines": [
            "OK: \"Your hearing is Thursday at 9 in Courtroom 3\"",
            "OK: \"Here is the form for a fee waiver\"",
            "Not OK: \"I think you should plead guilty\"",
            "Not OK: \"That charge will probably be dropped\""
          ]
        }
      },
      {
        "check": {
          "ask": "A caller asks a clerk, \"Do you think the judge will go easy on me?\" What is the best reply?",
          "replies": [
            "\"Judges are usually lenient, don't worry.\"",
            "\"I can't predict that. A lawyer can advise you; here is how to reach a public defender.\"",
            "\"No, the judge is strict.\"",
            "\"Just plead guilty and see.\""
          ],
          "right": 1,
          "why": "A clerk may not predict outcomes or give advice. The honest reply points the person to someone who can, such as a public defender or legal aid."
        }
      },
      {
        "say": "Do not leave him stranded. Say what you cannot do, then what you can: the court's self-help page, the public defender, legal aid."
      },
      {
        "say": "A note on the docket. Hearings get moved, which the court calls a continuance, and the new date goes on the docket and on a new notice at once."
      },
      {
        "say": "So the clerk's rule is to check the docket again before telling anyone a date. An old date said with confidence does real harm."
      },
      {
        "say": "Tone matters. Most people at the counter are scared, embarrassed or in trouble for the first time. Kindness costs nothing and keeps the day calmer."
      },
      {
        "solve": {
          "title": "How long is the morning docket",
          "prompt": "Judge Park's morning calendar has 36 cases, and each takes about 5 minutes on average. How many hours will the calendar take if it starts at 9:00 and nothing runs over?",
          "answer": 3,
          "tolerance": 0.05,
          "unit": "hours",
          "hints": [
            "Multiply cases by minutes: 36 × 5.",
            "36 × 5 = 180 minutes. Divide by 60 to get hours."
          ],
          "solution": "36 cases × 5 minutes = 180 minutes. 180 ÷ 60 = 3 hours, so it would end near 12:00 if nothing ran over.",
          "after": "In real courts a calendar runs long, which is why notices say to arrive early and plan to wait."
        }
      },
      {
        "code": {
          "title": "Reply to Mr. Alvarez",
          "kind": "write",
          "prompt": "Write the clerk's reply, 55 to 110 words. His hearing is Thursday, March 12, at 9:00 AM, Courtroom 3, case 24-CM-1187. He asks if he should plead guilty. Give the details and do not advise him.",
          "starter": "I think you should plead guilty and get it over with.",
          "tests": [
            {
              "name": "55 to 110 words",
              "words": [
                55,
                110
              ]
            },
            {
              "name": "Gives the date",
              "uses": "March 12|Mar\\.? 12"
            },
            {
              "name": "Gives the room",
              "uses": "Courtroom 3"
            },
            {
              "name": "Points to a lawyer, public defender or legal aid",
              "uses": "lawyer|attorney|public defender|legal aid"
            },
            {
              "name": "Gives no advice about the plea",
              "lacks": "I recommend|I advise|I suggest you|you should plead|I think you should"
            }
          ],
          "hints": [
            "Start with the plain facts: the date, the time, the room and the case number.",
            "Then say kindly that you cannot advise on the plea, and tell him where to get a lawyer."
          ],
          "solution": "Mr. Alvarez, your hearing is Thursday, March 12, at 9:00 AM in Courtroom 3, case number 24-CM-1187. Please arrive a little early and bring photo ID. I am not able to advise you on how to plead, because that is legal advice and I am not a lawyer. You can ask the public defender's office whether you qualify for a free lawyer, or contact legal aid. The court's self-help page also lists forms and answers.",
          "review": "It should have the full hearing details, a kind tone, a clear statement that the clerk cannot advise, and a place to get a lawyer.",
          "after": "Clear, kind and inside the line. That is what a good clerk's reply looks like."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why may a clerk explain a form but not tell someone how to plead?",
          "look": [
            "legal advice",
            "lawyer",
            "procedure",
            "practice"
          ],
          "model": "Explaining forms and dates is procedure. Telling someone how to plead is legal advice, which only a lawyer may give, so the clerk points to a lawyer instead."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Good. Next you meet the person the whole system is meant to serve first: the victim, and the advocate who takes the first call."
      }
    ],
    "recap": [
      "The docket is the court's record of every case, filing and hearing, kept by case number.",
      "A good notice states what, when, where and whom to call.",
      "A clerk explains procedure and never gives legal advice or predicts outcomes.",
      "Say what you cannot do, then point to who can: a public defender or legal aid."
    ],
    "words": [
      {
        "term": "docket",
        "means": "the court's list and record of each case and its hearings"
      },
      {
        "term": "case number",
        "means": "the court's ID for a case, used on every filing and notice"
      },
      {
        "term": "continuance",
        "means": "a delay of a hearing to a later date, granted by the judge"
      },
      {
        "term": "legal aid",
        "means": "free or low-cost legal help for people who cannot afford a lawyer"
      },
      {
        "term": "unauthorized practice of law",
        "means": "giving legal advice without being a licensed lawyer"
      }
    ],
    "homework": {
      "deed": "Write \"what to expect at a first court date\" from court pages",
      "how": "1. Find your county's criminal or traffic court website.\n2. Using only its own pages, write one page for a friend: where to go, what to bring, how to find the hearing date.\n3. Add one question the clerk cannot answer, and who can.\n4. Keep the page, with the web address you used.",
      "link": "https://www.uscourts.gov/"
    }
  },
  {
    "id": "cj101-11",
    "title": "The victim advocate: the first call",
    "minutes": 13,
    "goals": [
      "Say what an advocate can and cannot do on a first call",
      "Name the common kinds of help for a crime victim",
      "Write the opening of a calm, supportive call"
    ],
    "steps": [
      {
        "say": "Today you do a different job in the system, one that grew up to help the people crimes happen to. The victim advocate takes the first call.",
        "board": {
          "title": "CJ 101 · Lesson 11: The first call",
          "lines": [
            "The job: support and information",
            "The help victims can use",
            "What an advocate must never do"
          ]
        }
      },
      {
        "say": "Our case. Ms. Chen, from Lesson 9, calls victim services two days after her car was broken into. She is angry and a little ashamed."
      },
      {
        "say": "An advocate works for a prosecutor, a police department or a nonprofit. The job: inform, support and connect, not investigate or act as a lawyer.",
        "board": {
          "title": "The advocate's job",
          "lines": [
            "Explain what happens next in the case",
            "Connect to services and counseling",
            "Help with forms for payments",
            "Never promise an outcome"
          ]
        }
      },
      {
        "say": "Start with a human sentence, not a form. \"I'm sorry this happened to you\" is true, kind and costs nothing. Then ask what she needs most right now."
      },
      {
        "say": "Avoid blame. \"Why did you\" can sound like fault, even when kindly meant. The offender chose to commit the crime. She did not.",
        "board": {
          "title": "Say this, not that",
          "lines": [
            "Say: \"I'm sorry this happened\"",
            "Say: \"What would help most right now?\"",
            "Not: \"Why did you leave a bag out?\"",
            "Not: \"You should have locked it\""
          ]
        }
      },
      {
        "check": {
          "ask": "A victim says, \"It was my fault, I left my bag on the seat.\" What is the best advocate reply?",
          "replies": [
            "\"Yes, that was a risk.\"",
            "\"The break-in was the thief's choice, not your fault. Let's go over what can help.\"",
            "\"Don't worry, they will be caught.\"",
            "\"Let's not talk about that.\""
          ],
          "right": 1,
          "why": "Blame belongs to the offender. Say so gently, and move to help. Never promise the person will be caught, which no one can guarantee."
        }
      },
      {
        "say": "Next, the help. Most states run a victim compensation fund that can pay some costs, like medical bills or counseling. Rules vary by state.",
        "board": {
          "title": "Common kinds of help",
          "lines": [
            "Victim compensation fund (check your state)",
            "Notice of hearings and releases",
            "Protective orders from a court",
            "Counseling and referrals"
          ]
        }
      },
      {
        "say": "Many funds want the crime reported to police and have deadlines, so the advocate says so early. That is information, not pressure."
      },
      {
        "say": "Another tool is the victim impact statement. Before sentencing, a victim may tell the court how the crime affected her. A judge may weigh it."
      },
      {
        "say": "Be careful with the word \"closure\". Some victims never feel it, and an advocate should not promise that a verdict will bring it."
      },
      {
        "check": {
          "ask": "Which statement is true of what an advocate can honestly say to a victim?",
          "replies": [
            "\"The thief will go to prison.\"",
            "\"I can't promise the outcome, but I will tell you about each hearing.\"",
            "\"The judge will hear your side and agree.\"",
            "\"You will get all your money back.\""
          ],
          "right": 1,
          "why": "Advocates promise only what they control: information and support. Outcomes belong to the prosecutor, the judge and the offender's choices."
        }
      },
      {
        "say": "Confidentiality has limits. Some advocates keep talks private. Those in a prosecutor's office may have to share them. Say which kind you are."
      },
      {
        "say": "If a victim is in danger now, or may harm herself, the advocate does not just listen. He gets her to emergency help at once and says so plainly."
      },
      {
        "solve": {
          "title": "Total a restitution request",
          "prompt": "Ms. Chen's listed losses: bag and laptop $850, window repair $210, replacement lock and key $65. What total does she list on a restitution request?",
          "answer": 1125,
          "tolerance": 0.5,
          "unit": "dollars",
          "hints": [
            "Add the three amounts.",
            "850 + 210 = 1,060. Then add 65."
          ],
          "solution": "$850 + $210 = $1,060. $1,060 + $65 = $1,125.",
          "after": "A judge decides what is ordered, so the advocate says \"list it with receipts,\" not \"you will get it.\""
        }
      },
      {
        "code": {
          "title": "Open the call",
          "kind": "write",
          "prompt": "Write what you would say first to Ms. Chen, 40 to 90 words. Be warm, avoid blame, say what you can offer, and promise no outcome.",
          "starter": "Why did you leave your bag out? That is risky.",
          "tests": [
            {
              "name": "40 to 90 words",
              "words": [
                40,
                90
              ]
            },
            {
              "name": "Says sorry or acknowledges it happened",
              "uses": "sorry"
            },
            {
              "name": "Offers help, support or resources",
              "uses": "support|help|resources|services|compensation"
            },
            {
              "name": "No blame",
              "lacks": "why did you|you should have|your fault|you left"
            },
            {
              "name": "No promise of outcome",
              "lacks": "will be caught|will go to prison|guarantee|I promise"
            }
          ],
          "hints": [
            "Begin with a human sentence: say you are sorry this happened.",
            "Then say what you can do, such as explain the next steps and the compensation program."
          ],
          "solution": "Ms. Chen, I'm sorry this happened to you. Thank you for calling. My job is to explain what happens next in your case, tell you about hearings, and help you with services, including a state fund that can cover some costs. I can't promise how the case will turn out, but I will keep you informed. What would help most right now?",
          "review": "It should be warm and free of blame, offer concrete help, and promise nothing about the outcome.",
          "after": "Warm, honest, no promises. That is the opening that keeps a caller on the line."
        }
      },
      {
        "note": {
          "prompt": "In your own words: why should an advocate never promise an outcome?",
          "example": "The judge and the prosecutor decide outcomes, and a broken promise hurts a victim twice."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Next lesson you work with the numbers as an analyst does, in a spreadsheet, and write the short memo that goes up to the chief."
      }
    ],
    "recap": [
      "An advocate informs, supports and connects. He does not investigate and is not a lawyer.",
      "Open with a human line, avoid blame, and ask what the person needs most.",
      "Victims may use compensation funds, notices, protective orders and impact statements. Rules vary by state.",
      "Promise only what you control: information and support, never an outcome."
    ],
    "words": [
      {
        "term": "victim advocate",
        "means": "a trained helper who informs and supports crime victims"
      },
      {
        "term": "victim compensation",
        "means": "a state fund that pays some costs of a crime, such as medical bills"
      },
      {
        "term": "impact statement",
        "means": "a victim's words to the court about how the crime affected her"
      },
      {
        "term": "protective order",
        "means": "a court order that tells a person to stay away from another"
      },
      {
        "term": "restitution",
        "means": "money a court orders an offender to pay for the victim's losses"
      }
    ],
    "homework": {
      "deed": "Find your state's victim compensation page and summarize it",
      "how": "1. Search for \"victim compensation\" with your state's name.\n2. From the official state page, write down what it covers, who may apply and the deadline.\n3. Write three sentences you would tell a caller, and one thing you would not promise.\n4. Keep the page and the address.",
      "link": "https://ovc.ojp.gov/"
    }
  },
  {
    "id": "cj101-12",
    "title": "The crime analyst: a spreadsheet and a memo",
    "minutes": 14,
    "goals": [
      "Count and compare crime reports in a simple spreadsheet",
      "Say what a spreadsheet of reports cannot tell you",
      "Write a short memo with a finding, a caveat and a suggestion"
    ],
    "steps": [
      {
        "say": "Today you are a crime analyst. The chief calls with a question, and your tools are a spreadsheet, a calendar and careful judgment.",
        "board": {
          "title": "CJ 101 · Lesson 12: The analyst",
          "lines": [
            "The question: are break-ins up?",
            "A spreadsheet of reports",
            "A memo with a finding and a caveat"
          ]
        }
      },
      {
        "say": "The chief asks: \"Are car break-ins up, and is there a pattern?\" Your job is not to guess. It is to count what was reported and say what it shows."
      },
      {
        "say": "You pull the reports into a spreadsheet such as Excel or Google Sheets. Each row is one report; the columns are the facts that matter.",
        "board": {
          "title": "The spreadsheet",
          "lines": [
            "Column A: report date",
            "Column B: time of day",
            "Column C: location, such as \"Lot B\"",
            "Column D: type, such as \"vehicle break-in\""
          ]
        }
      },
      {
        "say": "Counting is the first skill. A spreadsheet has a formula to count rows that match: COUNTIF. It is the workhorse of most beginner analysis.",
        "board": {
          "title": "Three formulas",
          "lines": [
            "=COUNTIF(C:C,\"Lot B\")  counts reports in Lot B",
            "=B3-B2  the change between two months",
            "=(B3-B2)/B2  the percent change, format as %",
            "Pivot table: counts by group, no typing"
          ]
        }
      },
      {
        "check": {
          "ask": "Which spreadsheet formula counts the rows in column C that say \"Lot B\"?",
          "replies": [
            "=SUM(C:C)",
            "=COUNTIF(C:C,\"Lot B\")",
            "=IF(C:C,\"Lot B\")",
            "=AVERAGE(C:C)"
          ],
          "right": 1,
          "why": "COUNTIF counts the cells that match a value. SUM adds numbers, AVERAGE takes the mean, and a bare IF tests one cell, not a range."
        }
      },
      {
        "say": "Now the case. Your monthly counts of reported vehicle break-ins: January 18, February 22, March 30, April 20. March looks like a spike."
      },
      {
        "solve": {
          "title": "The March jump",
          "prompt": "Break-ins were 22 in February and 30 in March. By what percent did they rise from February to March? Round to one decimal.",
          "answer": 36.4,
          "tolerance": 0.5,
          "unit": "%",
          "hints": [
            "Find the change: 30 − 22.",
            "The change is 8. Divide by February's 22, then multiply by 100."
          ],
          "solution": "(30 − 22) ÷ 22 = 0.3636, so the increase is about 36.4 percent.",
          "after": "A big percentage on a small count. April fell back to 20, so March may be a blip, not a trend."
        }
      },
      {
        "say": "Remember Lesson 6: small counts swing. So show all four months, not just the biggest jump, and say that it is a short record."
      },
      {
        "say": "Now the pattern. Sorting by location, 27 of the 90 reports in the past year were in one lot. COUNTIF or a pivot table gives that in seconds."
      },
      {
        "solve": {
          "title": "One lot's share",
          "prompt": "Of 90 vehicle break-ins in a year, 27 were in Lot B. What percent were in Lot B?",
          "answer": 30,
          "tolerance": 0.5,
          "unit": "%",
          "hints": [
            "Divide the Lot B reports by all reports: 27 ÷ 90.",
            "27 ÷ 90 = 0.3. Multiply by 100."
          ],
          "solution": "27 ÷ 90 = 0.30, so 30 percent were in Lot B.",
          "after": "One lot with 30 percent of the reports is something a chief can act on, such as lighting or patrols."
        }
      },
      {
        "say": "A word on privacy. Reports hold real names and addresses. An analyst removes them, or keeps only what the question needs, before sharing a sheet.",
        "board": {
          "title": "Handling the data",
          "lines": [
            "Keep only the columns the question needs",
            "Remove names and exact home addresses",
            "Share the finding, not the raw file",
            "Save the original untouched"
          ]
        }
      },
      {
        "say": "Now ethics. A map of reports is not a map of criminals. Never write \"a bad area\" or blame a neighborhood's people. Cite times, places, conditions."
      },
      {
        "check": {
          "ask": "You must email a spreadsheet of reports to a city council member. What is the right step first?",
          "replies": [
            "Send it as is, including victims' names",
            "Remove names and exact addresses, and send only what the question needs",
            "Delete the original file",
            "Post it online"
          ],
          "right": 1,
          "why": "Reports hold private details about real people. Strip them and share only what the question needs. Keep the untouched original for your records."
        }
      },
      {
        "say": "The caveat is part of the job. This sheet holds reported crime only, so it misses what was never called in. The dark figure is still out there."
      },
      {
        "check": {
          "ask": "A report says \"Lot B is where criminals live nearby.\" What is wrong with it?",
          "replies": [
            "Nothing, it is a plain fact",
            "It blames people with no evidence; the data show only where reports were made",
            "It is too short",
            "It should name the people"
          ],
          "right": 1,
          "why": "The data show where crimes were reported, not who commits them. Blaming a neighborhood's people is a guess and it is unfair. Describe places and conditions."
        }
      },
      {
        "say": "A memo for a busy chief puts the finding first, in the first two sentences. Details and the caveat follow. If he reads only that much, he has it."
      },
      {
        "code": {
          "title": "Write the memo to the chief",
          "kind": "write",
          "prompt": "Write the memo in 60 to 120 words. Facts: 90 reported break-ins this year, 27 (30 percent) in Lot B, March peaked at 30 and April fell to 20. Give a finding, a caveat and a suggestion.",
          "starter": "Lot B is a bad area and dangerous people live nearby, so we need more cops.",
          "tests": [
            {
              "name": "60 to 120 words",
              "words": [
                60,
                120
              ]
            },
            {
              "name": "Uses the numbers",
              "uses": "90|27|30 percent|30%"
            },
            {
              "name": "Says these are reported crimes",
              "uses": "reported"
            },
            {
              "name": "Offers a suggestion",
              "uses": "recommend|suggest|consider|propose"
            },
            {
              "name": "No blaming of people or places",
              "lacks": "bad area|dangerous|criminals live|bad neighborhood"
            }
          ],
          "hints": [
            "Start with the finding: how many break-ins and how many were in Lot B.",
            "Then a caveat that these are reported crimes only, then one practical suggestion."
          ],
          "solution": "Chief, we had 90 reported vehicle break-ins this year. Of these, 27 (30 percent) were in Lot B. March was the high month at 30, but April fell back to 20, so the rise may not be a trend. These are reported crimes only, so the real total may be higher. I suggest we look at lighting and patrol times in Lot B and check the numbers again in three months.",
          "review": "It should give a finding with numbers, say that the data are reported crimes only, and make one practical suggestion without blaming people.",
          "after": "A finding, a caveat and a suggestion, in under half a page. That is a memo a chief will read."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why do you give the chief a caveat along with the number?",
          "look": [
            "reported",
            "limit",
            "honest",
            "missing"
          ],
          "model": "The numbers show only crimes that were reported, so they can miss part of the picture. Naming that limit keeps the memo honest and keeps the chief from over-trusting one figure."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "That is unit three. Next unit you build a project of your own, a briefing on your local justice system, step by step."
      }
    ],
    "recap": [
      "An analyst counts reports in a spreadsheet, using COUNTIF, percent change and pivot tables.",
      "Show the whole record, not only the biggest jump, because small counts swing.",
      "Describe places, times and conditions, never the people of a neighborhood.",
      "A good memo has a finding, a caveat about what the data miss, and a suggestion."
    ],
    "words": [
      {
        "term": "spreadsheet",
        "means": "a program of rows and columns, such as Excel or Google Sheets"
      },
      {
        "term": "COUNTIF",
        "means": "a spreadsheet formula that counts the cells that match a value"
      },
      {
        "term": "pivot table",
        "means": "a spreadsheet tool that counts and groups data without typing formulas"
      },
      {
        "term": "caveat",
        "means": "a plain warning about what a number cannot tell you"
      },
      {
        "term": "hot spot",
        "means": "a place where reports of a crime cluster"
      }
    ],
    "homework": {
      "deed": "Count and compare in a spreadsheet, then write a memo",
      "how": "1. Open Google Sheets or Excel and make a column for 12 months with made-up or public monthly crime counts.\n2. Use a formula to get the percent change between two months and the share of one month.\n3. Write a 60-word memo with a finding, a caveat and a suggestion.\n4. Save the sheet and the memo.",
      "link": "https://cde.ucr.cjis.gov/"
    }
  },
  {
    "id": "cj101-13",
    "title": "Project: plan your local justice briefing",
    "minutes": 13,
    "goals": [
      "Choose a question and a reader for a two-page briefing",
      "List the parts of the briefing and where each fact will come from",
      "Rank sources by how far they can be trusted"
    ],
    "steps": [
      {
        "say": "Unit four is yours. You will build one real thing: a two-page briefing on how the justice system works where you live. Four lessons, four sittings.",
        "board": {
          "title": "CJ 101 · Lesson 13: Plan the briefing",
          "lines": [
            "The project: a two-page local briefing",
            "Plan it, do it, check it, show it",
            "Today: the question, the reader, the sources"
          ]
        }
      },
      {
        "say": "The goal: a neighbor who knows nothing about this reads your two pages and learns who polices, who judges and who jails in your county."
      },
      {
        "say": "Start with a reader, not a topic. Pick one real person: a parent, a friend, a roommate. Writing for a real person keeps the page clear and honest."
      },
      {
        "say": "Then a question: small enough for two pages and about your own place. \"How does a minor crime case move through my county?\"",
        "board": {
          "title": "A good project question",
          "lines": [
            "About your own city or county",
            "Small enough for two pages",
            "Answerable from public sources",
            "Example: how does a case move here?"
          ]
        }
      },
      {
        "say": "The briefing has four parts. Each part uses something you learned. Nothing is new; the work is gathering and saying it plainly.",
        "board": {
          "title": "The four parts",
          "lines": [
            "1. Who: police, court, jail, by name",
            "2. Numbers: one crime rate for your place, with a comparison",
            "3. Rights: the four amendments, one line each",
            "4. A debate: one local issue, both sides"
          ]
        }
      },
      {
        "check": {
          "ask": "Which is the best project question for a two-page briefing?",
          "replies": [
            "What is wrong with the justice system?",
            "How does a minor crime case move through my county, and who runs each step?",
            "Why do people commit crimes?",
            "Should all prisons be closed?"
          ],
          "right": 1,
          "why": "A good question is local, small and answerable from public facts. The others are too big or are opinions that cannot be settled by two pages of sources."
        }
      },
      {
        "say": "Next, sources. Where a fact comes from decides whether it can be trusted. You want primary sources: the agencies that hold the records themselves.",
        "board": {
          "title": "Better sources, worse sources",
          "lines": [
            "Best: the agency's own site or report",
            "Good: Census, FBI Crime Data Explorer, BJS",
            "Careful: news, with the primary source checked",
            "Weak: social posts, anonymous blogs"
          ]
        }
      },
      {
        "say": "Why start with sources? Because a briefing is only as good as its weakest fact, and facts without sources cannot be checked by anyone."
      },
      {
        "check": {
          "ask": "You need your county's population. Which source is best?",
          "replies": [
            "A friend's guess",
            "The Census Bureau's county page, noting the year",
            "A post saying \"about a million\"",
            "A news story from ten years ago"
          ],
          "right": 1,
          "why": "The Census Bureau is the primary source for population. Note the year of the estimate, since population changes."
        }
      },
      {
        "say": "For your county: the police site, the county court site, the sheriff's jail page, census.gov for population, the FBI data explorer for crime."
      },
      {
        "say": "You will keep a source log: one row for each fact, with the fact, where you got it, the web address and the date you looked. Websites change."
      },
      {
        "lab": {
          "title": "Rank four sources",
          "at": 0,
          "intro": "Come to the demonstration table. Four sources are laid out for one question. Rank them as an analyst would.",
          "steps": [
            {
              "do": "Look at the police annual report",
              "ask": "Your police department's own annual report gives last year's burglary count. How far do you trust it?",
              "replies": [
                "Primary: it comes from the agency that recorded the crimes",
                "Not at all, police always lie",
                "Only if a newspaper repeats it",
                "It is only an opinion"
              ],
              "right": 0,
              "why": "The agency's own report is a primary source. It still counts only what was reported, so you say so, but it is the place to start."
            },
            {
              "do": "Look at a social media post",
              "ask": "A post says \"Crime here is out of control\" and gives no source. What do you do?",
              "replies": [
                "Use it, since many people shared it",
                "Treat it as a lead and look for the real numbers",
                "Quote it as a fact",
                "Copy it into your briefing"
              ],
              "right": 1,
              "why": "A post with no source is at most a hint of what to look up. A briefing runs on facts you can trace."
            },
            {
              "do": "Look at the Census page",
              "see": "The Census Bureau page gives your county's population, with the year of the estimate. You note both on the source log: the number, the web address and today's date."
            },
            {
              "do": "Look at a newspaper story",
              "ask": "A newspaper says arrests rose 15 percent. How should you use it?",
              "replies": [
                "As a final fact, with no check",
                "Find the agency's own figures behind it and cite those",
                "Ignore all newspapers",
                "Rewrite it in your own words and skip the source"
              ],
              "right": 1,
              "why": "News can be a good pointer, but a briefing cites the primary figures where it can. Check the numbers behind the story."
            }
          ],
          "record": "In your own words: how will you tell a strong source from a weak one?",
          "after": "You ranked them the way an analyst does: primary first, leads second, and nothing without a source."
        }
      },
      {
        "say": "One boundary: use only public information about agencies and statistics. Never write about a private person or contact a victim or suspect."
      },
      {
        "say": "Now schedule it: sitting one, plan; two, gather and draft; three, check and fix; four, finish and show. Thirty minutes each is enough."
      },
      {
        "code": {
          "title": "Write your project plan",
          "kind": "write",
          "prompt": "Write your plan in 55 to 110 words: your reader, your question, the four parts, and at least two sources you will use.",
          "starter": "I will write about crime.",
          "tests": [
            {
              "name": "55 to 110 words",
              "words": [
                55,
                110
              ]
            },
            {
              "name": "Names a reader",
              "uses": "reader|friend|mother|father|parent|roommate|neighbor|brother|sister|cousin|aunt|uncle"
            },
            {
              "name": "States a question",
              "uses": "\\?"
            },
            {
              "name": "Names at least two sources",
              "uses": "Census|FBI|police|court|sheriff|BJS"
            },
            {
              "name": "Mentions the rate or numbers",
              "uses": "rate|number|count"
            }
          ],
          "hints": [
            "Say who will read it, then write the question as a real question with a question mark.",
            "Name the parts: who, numbers, rights, a debate. Then two sources, such as the county court site and Census."
          ],
          "solution": "My reader is my roommate, who has never been to court. My question is: how does a minor crime case move through our county, and who runs each step? The briefing will name our police department, court and jail, give one crime rate with a comparison, list four rights in one line each, and explain one local debate. My sources are the county court website, the police annual report, Census population and the FBI Crime Data Explorer.",
          "review": "It should name a real reader, a clear question, the four parts and at least two primary sources.",
          "after": "That is a plan someone could really carry out in four sittings."
        }
      },
      {
        "note": {
          "prompt": "In your own words: who is your reader, and what should they understand after two pages?",
          "example": "My roommate should know who to call and what a first hearing is."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Homework is the planning for real. Next lesson you gather the facts and draft the first page."
      }
    ],
    "recap": [
      "Start with a real reader and a small, local, answerable question.",
      "The briefing has four parts: who, numbers, rights and one debate.",
      "Prefer primary sources and keep a source log: fact, source, address, date.",
      "Use only public information. Never contact or write about private people."
    ],
    "words": [
      {
        "term": "briefing",
        "means": "a short document that tells a busy reader what he needs to know"
      },
      {
        "term": "primary source",
        "means": "the agency or record that produced a fact first-hand"
      },
      {
        "term": "source log",
        "means": "a list of each fact, where it came from and when you looked"
      },
      {
        "term": "scope",
        "means": "how much a project tries to cover, kept small enough to finish"
      }
    ],
    "homework": {
      "deed": "Plan the briefing: reader, question, parts and source log",
      "how": "1. Choose a real person as your reader and write your question.\n2. List the four parts and what goes in each.\n3. Open a spreadsheet or paper table for a source log with columns: fact, source, web address, date.\n4. Find and note the web address of your county's court, police department and census page.\n5. Keep it all for the next lesson.",
      "link": "https://www.census.gov/"
    }
  },
  {
    "id": "cj101-14",
    "title": "Project: gather the facts and draft",
    "minutes": 14,
    "goals": [
      "Gather facts with their sources and dates into a log",
      "Compute one crime rate from public numbers and compare it",
      "Draft the plain-language text of the first parts"
    ],
    "steps": [
      {
        "say": "Sitting two. You have a reader, a question and a source log. Today you fill the log with real facts and turn them into a rough draft.",
        "board": {
          "title": "CJ 101 · Lesson 14: Gather and draft",
          "lines": [
            "Fill the log: fact, source, date",
            "Compute one rate and compare it",
            "Draft in plain words"
          ]
        }
      },
      {
        "say": "Part one is the easy one. Write down by name: your police department, your county court, your county jail, and whether each is city, county or state."
      },
      {
        "say": "For each, note the web address and one useful thing, like a phone number or a self-help page. Your reader may really use these.",
        "board": {
          "title": "Part 1: who",
          "lines": [
            "Police: name, type, website",
            "Court: courthouse address, criminal clerk's page",
            "Jail: who runs it, where, how to find an inmate",
            "Add each web address to the log"
          ]
        }
      },
      {
        "say": "Part two, the numbers. Pick one crime, like burglary, for the latest full year. Take the count from a police report or the FBI data explorer."
      },
      {
        "say": "Then the population from census.gov. Use the same year or the closest. Mismatched years are one of the traps from Lesson 6."
      },
      {
        "check": {
          "ask": "You have burglary counts for 2023 and population for 2010. What should you do?",
          "replies": [
            "Use them together, since they are close enough",
            "Find a population estimate for 2023 or the nearest year, and note the year",
            "Skip the population",
            "Use the count alone"
          ],
          "right": 1,
          "why": "A rate needs a population from about the same year. A fourteen-year-old population will give a false rate. Note which year each number is from."
        }
      },
      {
        "solve": {
          "title": "Compute your rate",
          "prompt": "Your county recorded 420 burglaries in the year, and its population is 280,000. What is the burglary rate per 100,000?",
          "answer": 150,
          "tolerance": 0.5,
          "unit": "per 100,000",
          "hints": [
            "Divide the burglaries by the population: 420 ÷ 280,000.",
            "420 ÷ 280,000 = 0.0015. Now multiply by 100,000."
          ],
          "solution": "420 ÷ 280,000 = 0.0015, and 0.0015 × 100,000 = 150 burglaries per 100,000 people.",
          "after": "This is the step you will repeat for your own place. Put the working in your log."
        }
      },
      {
        "say": "A rate alone says little. Compare it: your county last year, a neighboring county, or the state. Say which place and year you chose."
      },
      {
        "solve": {
          "title": "Compare two places",
          "prompt": "Your county's burglary rate is 150 per 100,000. A neighboring county's is 120 per 100,000. By what percent is your county's rate higher than its neighbor's?",
          "answer": 25,
          "tolerance": 0.5,
          "unit": "%",
          "hints": [
            "Find the difference first: 150 − 120.",
            "The difference is 30. Divide by the neighbor's 120, then multiply by 100."
          ],
          "solution": "(150 − 120) ÷ 120 = 0.25, so the rate is 25 percent higher than the neighbor's.",
          "after": "Say it exactly: the rate is 25 percent higher, not that burglars are more common."
        }
      },
      {
        "say": "Where several agencies cover your address, pick the one that answers your reader's likely question and say why you chose it."
      },
      {
        "check": {
          "ask": "A crime data site lists your county's count for 2022 and 2023. Which do you use for \"last year\" in a 2024 briefing?",
          "replies": [
            "Whichever is bigger",
            "2023, the most recent full year, and say so",
            "The average of both",
            "Neither"
          ],
          "right": 1,
          "why": "Use the latest full year and name it. Picking the bigger number is cherry-picking and would mislead your reader."
        }
      },
      {
        "say": "Part three, the rights. Write the 4th, 5th, 6th and 8th Amendments, one line each, in your own words. Check them against the Constitution.",
        "board": {
          "title": "Part 3: rights in one line each",
          "lines": [
            "4th: no unreasonable searches or seizures",
            "5th: no forced self-incrimination, due process",
            "6th: a lawyer, a jury, a speedy public trial",
            "8th: no cruel and unusual punishment"
          ]
        }
      },
      {
        "say": "Part four, the debate. Choose one real issue, such as cash bail. State each side as its supporters would, in one fair sentence each.",
        "board": {
          "title": "Part 4: one debate, both sides",
          "lines": [
            "Name the issue in a few words",
            "Side A in its supporters' words",
            "Side B in its supporters' words",
            "One fact each side would agree on"
          ]
        }
      },
      {
        "say": "Now the writing. Short sentences, plain words, each figure explained so a stranger can follow. Cut jargon unless you define it."
      },
      {
        "code": {
          "title": "Explain your rate in a paragraph",
          "kind": "write",
          "prompt": "Write the \"what the numbers say\" paragraph, 50 to 110 words. County burglary: 420 reports in 2023, population 280,000, rate 150 per 100,000, neighbor 120. Say what the rate means and what it misses.",
          "starter": "Burglary is higher here and that is bad.",
          "tests": [
            {
              "name": "50 to 110 words",
              "words": [
                50,
                110
              ]
            },
            {
              "name": "Gives the rate",
              "uses": "150"
            },
            {
              "name": "Gives the comparison",
              "uses": "120"
            },
            {
              "name": "Says these are reported crimes",
              "uses": "reported|reports"
            },
            {
              "name": "Says what the numbers cannot show",
              "uses": "not|cannot|miss|may"
            }
          ],
          "hints": [
            "Start with the plain fact: 420 reports, a rate of 150 per 100,000 people.",
            "Then the comparison of 120, and a sentence on what reported crime misses."
          ],
          "solution": "In 2023 our county had 420 reported burglaries. With 280,000 people, that is a rate of 150 per 100,000 people. A neighboring county had a rate of 120, so ours is 25 percent higher. These numbers count only burglaries that were reported to police, so the true number may be higher. They also do not say why the rates differ, and one year is a short record.",
          "review": "Look for the rate and the comparison with their numbers, a statement that these are reported crimes, and a limit on what they show.",
          "after": "You stated the figure, the comparison and the limit. That is the paragraph the whole briefing needs."
        }
      },
      {
        "say": "Save every draft, and do not polish yet. The next lesson is about hunting for your own mistakes, and that goes best on a rough draft."
      },
      {
        "explain": {
          "ask": "In your own words: why record the year and source beside every number in your log?",
          "look": [
            "source",
            "year",
            "check",
            "trace"
          ],
          "model": "So anyone, including me later, can trace each number to where it came from, check it, and see whether the years match. A number with no source cannot be trusted."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Good work. Next sitting you check the draft the way an editor and an analyst would, and then improve it."
      }
    ],
    "recap": [
      "Name your police, court and jail with web addresses and one useful fact each.",
      "Compute a rate from a count and a population of about the same year.",
      "A rate needs a comparison and a note on what reported crime misses.",
      "Write plain sentences, define jargon, and log every number with source and date."
    ],
    "words": [
      {
        "term": "draft",
        "means": "a rough first version, meant to be checked and improved"
      },
      {
        "term": "comparison",
        "means": "setting one number beside another so it means something"
      },
      {
        "term": "jargon",
        "means": "specialist words a stranger would not know"
      },
      {
        "term": "fair statement",
        "means": "a description of a side as its own supporters would put it"
      }
    ],
    "homework": {
      "deed": "Gather your facts and write a rough draft of the briefing",
      "how": "1. Fill your source log with: police, court, jail, one crime count, the population and the year of each.\n2. Compute the crime rate per 100,000 on paper, and one comparison.\n3. Write a draft of the four parts, about one page, in plain words.\n4. Do not polish. Save the log and the draft.",
      "link": "https://cde.ucr.cjis.gov/"
    }
  },
  {
    "id": "cj101-15",
    "title": "Project: check and improve your briefing",
    "minutes": 13,
    "goals": [
      "Recompute every figure and match each to its source",
      "Test the draft for fairness, jargon and missing limits",
      "Revise from a real reader's questions"
    ],
    "steps": [
      {
        "say": "Sitting three. You have a draft. Now do what a detective does with a first story: test it hard before anyone else does.",
        "board": {
          "title": "CJ 101 · Lesson 15: Check and improve",
          "lines": [
            "Check the numbers",
            "Check fairness and limits",
            "Test it on a real reader"
          ]
        }
      },
      {
        "say": "Start with the numbers. Recompute every figure from the raw counts in your log. Do not trust your first arithmetic, even if it felt right."
      },
      {
        "say": "Then match each number to a source row with a web address and a date. A number with no row either gets a row or gets cut.",
        "board": {
          "title": "Number check",
          "lines": [
            "Recompute rates from counts",
            "Each figure has a log row with source",
            "Years and places match across numbers",
            "Percent says \"of what\" in the sentence"
          ]
        }
      },
      {
        "check": {
          "ask": "Your draft says \"burglary rose 40 percent.\" Your log shows 50 reports last year and 70 this year. What is the check?",
          "replies": [
            "Fine, it looks big",
            "Recompute: (70 − 50) ÷ 50 = 40 percent, so it is right",
            "It should be 20 percent",
            "It should be 70 percent"
          ],
          "right": 1,
          "why": "Always recompute. (70 − 50) ÷ 50 × 100 is 40 percent, so the figure is right. Then ask whether 50 reports is a small count that swings by chance."
        }
      },
      {
        "say": "Second check: limits. Does the draft say these are reported crimes? That one year is a short record? That a rate does not tell you why places differ?",
        "board": {
          "title": "Limits check",
          "lines": [
            "Says these are reported crimes only",
            "Says how many years the data cover",
            "Says what the rate cannot explain",
            "Names the dark figure in one sentence"
          ]
        }
      },
      {
        "say": "Third, fairness. On your debate, would a supporter of each side say \"yes, that is my view\" about your sentence? If not, rewrite.",
        "board": {
          "title": "Fairness check",
          "lines": [
            "Each side stated as its own supporters would",
            "No loaded words: \"so-called\", \"obviously\"",
            "No guesses about why people commit crimes",
            "No names of private people"
          ]
        }
      },
      {
        "check": {
          "ask": "Your draft says \"most burglars are teenagers.\" Your log has no source for it. What is the check?",
          "replies": [
            "Keep it, since it is well known",
            "Find a primary source, or cut the claim",
            "Say \"experts agree\"",
            "Make it a question"
          ],
          "right": 1,
          "why": "A claim without a source is only a guess. Trace it to a source row or cut it. \"Well known\" is not a source."
        }
      },
      {
        "say": "Fourth, privacy. Public agencies and numbers only. A private person named in a news story stays out, unless a public court record you cite names him."
      },
      {
        "say": "Two checks, not one. The first catches arithmetic slips. The second, done a day later, catches the things your tired eyes skipped the first time."
      },
      {
        "say": "Mark what you check with a tick in your log so you do not check the same row twice and miss another."
      },
      {
        "say": "Now you will practice on someone else's draft. Come to the evidence bench. Imani has a sample briefing page with mistakes in it. Find them."
      },
      {
        "lab": {
          "title": "Red-pen a draft briefing",
          "at": 2,
          "intro": "Come to the evidence bench. Imani has pinned a draft briefing, with a red pen beside it. Find what is wrong with it.",
          "steps": [
            {
              "do": "Check the rate line",
              "see": "The draft says: \"Our town had 90 robberies and 60,000 people, a rate of 15 per 100,000.\" You recompute: 90 ÷ 60,000 × 100,000 = 150. The draft is off by a factor of ten."
            },
            {
              "do": "Choose the fix",
              "ask": "What is the right correction to that rate line?",
              "replies": [
                "Leave it, since the figure sounds small",
                "Change it to 150 per 100,000 and fix the working in the log",
                "Delete the sentence",
                "Change it to 1.5 per 100,000"
              ],
              "right": 1,
              "why": "The corrected rate is 150 per 100,000. Fix the figure, and also the working in the log, so the error cannot return."
            },
            {
              "do": "Check the source line",
              "ask": "A sentence says \"Crime has doubled.\" The log has no source for it. What now?",
              "replies": [
                "Keep it, it is probably true",
                "Find the numbers and cite them, or cut the sentence",
                "Move it to the end",
                "Add \"experts say\""
              ],
              "right": 1,
              "why": "Every claim needs a log row. If you cannot trace it to a source, you cut it or find the source."
            },
            {
              "do": "Check the debate line",
              "ask": "The draft says \"Cash bail is a cruel scam that only helps bondsmen.\" What is wrong?",
              "replies": [
                "It is perfectly fair",
                "It is loaded and one-sided; state each side the way its supporters would",
                "It is too short",
                "It needs more adjectives"
              ],
              "right": 1,
              "why": "The loaded words show a side was chosen. A fair briefing states each side so its own supporters would agree with the sentence."
            }
          ],
          "record": "In your own words: which of these mistakes could be in your own draft?",
          "after": "Four mistakes found: a wrong figure, a missing source, a loaded line and a stated claim with no basis. Look for the same four in yours."
        }
      },
      {
        "say": "Now the best test of all: a real reader. Hand your draft to the person you wrote it for. Do not explain. Ask: \"Tell me back what this says.\""
      },
      {
        "say": "Where they stumble, the draft is at fault, not the reader. Mark every spot where they frowned, paused or asked what a word meant, and fix those spots."
      },
      {
        "solve": {
          "title": "Recheck a percent",
          "prompt": "Your draft says a neighbor county's rate is 120 and yours is 150, \"25 percent higher.\" Recheck: by what percent is 150 higher than 120?",
          "answer": 25,
          "tolerance": 0.5,
          "unit": "%",
          "hints": [
            "The difference is 150 − 120.",
            "30 ÷ 120 = 0.25. Multiply by 100."
          ],
          "solution": "(150 − 120) ÷ 120 = 0.25, so 25 percent. The draft is right, and the working is now double-checked.",
          "after": "Note that you divided by the neighbor, the thing you compare to, not by your own rate."
        }
      },
      {
        "note": {
          "prompt": "List the three things in your draft most likely to be wrong, and how you will check each.",
          "example": "My rate, because I did it fast; my debate lines; the year of the population."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Revise from what you find. One more sitting and you will finish it, show it, and learn how to describe it on a résumé."
      }
    ],
    "recap": [
      "Recompute every figure from raw counts and give each a source row.",
      "Check limits, fairness and privacy: reported crime, short records, fair sides, public sources.",
      "Test the draft on its real reader and fix the spots where they stumble.",
      "A claim without a traceable source is cut or sourced."
    ],
    "words": [
      {
        "term": "verify",
        "means": "to check that something is true by going back to the source"
      },
      {
        "term": "loaded language",
        "means": "words chosen to push a reader toward one side"
      },
      {
        "term": "one-sided",
        "means": "telling only one view of a question"
      },
      {
        "term": "revise",
        "means": "to change a draft to make it clearer and more accurate"
      }
    ],
    "homework": {
      "deed": "Check your draft, test it on a reader and revise it",
      "how": "1. Recompute each figure from your log and match every claim to a source row.\n2. Read your debate part and rewrite any loaded or one-sided line.\n3. Give the draft to your reader, say nothing, and ask them to tell you back what it says. Mark the spots they stumbled on.\n4. Revise and keep both versions."
    }
  },
  {
    "id": "cj101-16",
    "title": "Project: finish it, show it, name it",
    "minutes": 13,
    "goals": [
      "Finish a two-page briefing and share it with its reader",
      "Describe the project honestly on a résumé or in an interview",
      "Choose what to learn next in criminal justice"
    ],
    "steps": [
      {
        "say": "Last sitting. You have a checked draft. Today you finish it, hand it over, and learn how to say what you did so that an employer understands it.",
        "board": {
          "title": "CJ 101 · Lesson 16: Finish and show it",
          "lines": [
            "Finish the two pages",
            "Give it to its reader",
            "Name it on a résumé, say it in an interview"
          ]
        }
      },
      {
        "say": "First, finish. Two pages, a clear title, your name, the date and a sources list with web addresses. Cut what does not serve your reader.",
        "board": {
          "title": "Finished means",
          "lines": [
            "A clear title and the date",
            "Four parts, two pages",
            "A sources list with web addresses",
            "Saved as a PDF so it looks the same everywhere"
          ]
        }
      },
      {
        "say": "Read it aloud once, slowly. Your ear will catch clumsy sentences and missing words that your eye slides past. Fix them, then stop. Done beats perfect."
      },
      {
        "say": "Then give it to your reader, in person or by email. A project nobody reads is a draft. A short note helps: why you made it, what to read first."
      },
      {
        "check": {
          "ask": "Which note is best to send with your briefing?",
          "replies": [
            "Here, I did a thing for school.",
            "I wrote a briefing on how our county's justice system works. Start with page one.",
            "Please do not read the second page.",
            "Read all of this carefully, it is very important."
          ],
          "right": 1,
          "why": "A good note says what it is, who made it and where to start. It respects the reader's time and tells them how to use it."
        }
      },
      {
        "say": "Now name it. A project is worth most when you can describe it in a line. A résumé line has a verb, what you made, and a fact that proves it was real.",
        "board": {
          "title": "A résumé line",
          "lines": [
            "Start with a verb: researched, wrote, analyzed",
            "Say what you made",
            "Add one real fact: a figure, a source, a reader",
            "Only claim what you did"
          ]
        }
      },
      {
        "say": "For example: \"Wrote a two-page briefing on my county's criminal justice system from police, court and census data.\" Short, specific, true."
      },
      {
        "say": "Honesty is the rule. Never claim you worked for an agency, or were an analyst, if you did a student project. Call it a project and be proud of it."
      },
      {
        "say": "Interviews ask: \"Tell me about something you built.\" A good answer takes thirty seconds: the problem, what you did, one number, and what you learned.",
        "board": {
          "title": "A 30-second answer",
          "lines": [
            "Problem: wanted a stranger to understand local justice",
            "Action: gathered public data, computed a rate, checked it",
            "Result: my reader could explain it back",
            "Learned: always cite and recheck numbers"
          ]
        }
      },
      {
        "check": {
          "ask": "Which résumé line is the most honest and specific?",
          "replies": [
            "Expert in criminal justice",
            "Wrote a two-page briefing on local police, courts and jail, using census and FBI data",
            "Worked as a crime analyst for the county",
            "Highly motivated and hard-working team player"
          ],
          "right": 1,
          "why": "It says what he did and what it used, and nothing more. Titles you did not hold, and empty adjectives, hurt more than they help."
        }
      },
      {
        "code": {
          "title": "Write your résumé line and your answer",
          "kind": "write",
          "prompt": "Write two things in 55 to 110 words: one résumé line for the briefing, then a short interview answer. Use the real facts: a two-page briefing, county police, court and jail, and census and FBI data.",
          "starter": "I am a passionate and hard-working team player who loves criminal justice.",
          "tests": [
            {
              "name": "55 to 110 words",
              "words": [
                55,
                110
              ]
            },
            {
              "name": "Says briefing",
              "uses": "briefing"
            },
            {
              "name": "Names data or sources",
              "uses": "Census|FBI|county|police|court"
            },
            {
              "name": "Includes a number",
              "uses": "\\d"
            },
            {
              "name": "No empty adjectives",
              "lacks": "passionate|hard-working|team player|results-driven|expert"
            }
          ],
          "hints": [
            "Start the résumé line with a verb, such as Wrote or Researched, and say what you made.",
            "Then the answer: the problem, what you did, one number such as a rate, and what you learned."
          ],
          "solution": "Wrote a two-page briefing on my county's police, courts and jail, using Census and FBI data. In an interview I would say: I wanted my roommate to understand how a case moves here. I gathered public data, computed a burglary rate of 150 per 100,000, and checked every figure against its source. My roommate could explain it back to me. I learned to cite my sources and recheck every number.",
          "review": "It should give a résumé line with a verb, what he made and the data used, then a short interview answer with a real number, an action and a lesson. No empty claims.",
          "after": "Specific, honest and short. That reads like someone who did the work."
        }
      },
      {
        "say": "Finally, send a thank-you. If anyone helped, a librarian or a clerk who answered a question, say so in a short message. People remember it."
      },
      {
        "say": "And your portfolio. Keep the PDF, the source log and the draft in one folder. Anyone who asks \"show me\" gets a tidy, real thing."
      },
      {
        "say": "What next? CJ 201, 202 and 203 take policing, courts and corrections one at a time. CJ 301 asks why crime happens. POLS 101 covers government."
      },
      {
        "explain": {
          "ask": "In your own words: why is it important that a résumé line states only what you really did?",
          "look": [
            "honest",
            "trust",
            "claim",
            "prove"
          ],
          "model": "Employers check claims and trust honest ones. A line that says exactly what I made and used can be proven, while an inflated one can end the interview and my credibility."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "You did the whole thing: a question, facts, checks and a finished piece. That is the work of this field, and you can keep doing it."
      }
    ],
    "recap": [
      "Finish by cutting, reading aloud, listing sources and saving a PDF; then give it to its reader.",
      "A résumé line has a verb, what you made and one real fact; claim only what you did.",
      "An interview answer takes thirty seconds: problem, action, a number, a lesson.",
      "Keep the PDF, log and draft together as a portfolio; the next classes are CJ 201, 202, 203 and 301."
    ],
    "words": [
      {
        "term": "portfolio",
        "means": "a folder of real work you can show to someone"
      },
      {
        "term": "résumé line",
        "means": "one short bullet that says what you did and proves it"
      },
      {
        "term": "sources list",
        "means": "the list at the end of a document that tells where facts came from"
      },
      {
        "term": "cut",
        "means": "to remove words so what remains is clearer"
      }
    ],
    "homework": {
      "deed": "Finish the briefing, share it and write your résumé line",
      "how": "1. Make the final two pages: title, date, four parts, sources list. Save as a PDF.\n2. Send or hand it to your reader with a two-sentence note.\n3. Write one résumé line and a 30-second interview answer that claim only what you did.\n4. Put the PDF, the source log and the line in one folder."
    }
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
  {
    "ask": "A judge is asked to sign a search warrant for an address. What must the sworn statement show?",
    "replies": [
      "That the owner has a criminal record",
      "Proof beyond a reasonable doubt",
      "Probable cause that evidence will be found there",
      "Only that an officer has a hunch"
    ],
    "right": 2,
    "why": "A warrant rests on probable cause. Beyond a reasonable doubt is the trial standard, and a hunch is not enough."
  },
  {
    "ask": "Town M had 45 reported thefts and 30,000 people. What is its theft rate per 100,000?",
    "replies": [
      "150",
      "1.5",
      "45",
      "1,500"
    ],
    "right": 0,
    "why": "45 ÷ 30,000 = 0.0015, and 0.0015 × 100,000 = 150. Writing the formula first stops a slip of a factor of ten."
  },
  {
    "ask": "Robberies rise from 40 to 50 in a city whose population has not changed. By what percent did they rise?",
    "replies": [
      "10 percent",
      "20 percent",
      "80 percent",
      "25 percent"
    ],
    "right": 3,
    "why": "(50 − 40) ÷ 40 = 0.25, so 25 percent. Divide by the old number, not the new one."
  },
  {
    "ask": "During a traffic stop an officer asks, \"Know why I stopped you?\" Later the driver is handcuffed and asked about drugs in the trunk. Which answer needs a Miranda warning?",
    "replies": [
      "Both answers",
      "The later answer, given in custody under questioning",
      "Neither answer",
      "The first answer only"
    ],
    "right": 1,
    "why": "An ordinary traffic stop is generally not custody. Handcuffed and questioned, he is in custody and under interrogation, so a warning comes first."
  },
  {
    "ask": "A technician collects a damp shirt at a scene. What is the right packaging?",
    "replies": [
      "A sealed plastic bag",
      "No bag, just a shelf",
      "A rubber-banded stack with other shirts",
      "A paper bag, sealed and signed across the seal"
    ],
    "right": 3,
    "why": "Paper lets it dry, since plastic traps moisture and can ruin DNA. The seal is signed so tampering shows."
  },
  {
    "ask": "Which sentence belongs in an incident report?",
    "replies": [
      "At 9:52 PM I saw broken glass on the driver seat",
      "The thief was probably a local addict",
      "It seemed obvious she did not care",
      "The area is always rough"
    ],
    "right": 0,
    "why": "A report records what the officer saw and did, with a time. Guesses about people or areas are opinion and can wreck a case."
  },
  {
    "ask": "A caller asks a court clerk, \"Should I plead guilty?\" What is the best reply?",
    "replies": [
      "\"Yes, it is the easiest way.\"",
      "\"No, always fight it.\"",
      "\"I can't advise you on that. A public defender or legal aid can; here is how to reach them.\"",
      "\"Ask the judge on the day.\""
    ],
    "right": 2,
    "why": "A clerk explains procedure and may not give legal advice. Say so kindly and point to someone who can advise."
  },
  {
    "ask": "A burglary victim tells an advocate, \"It was my fault for leaving a window open.\" What is the best reply?",
    "replies": [
      "\"You're right, that was risky.\"",
      "\"The burglary was the offender's choice, not your fault. Let's talk about what can help.\"",
      "\"Don't worry, he will be caught.\"",
      "\"Let's not talk about that.\""
    ],
    "right": 1,
    "why": "Blame belongs to the offender. Say so gently and turn to help, without promising an outcome no one can guarantee."
  },
  {
    "ask": "Which spreadsheet formula counts the rows in column C that say \"Lot B\"?",
    "replies": [
      "=SUM(C:C)",
      "=AVERAGE(C:C)",
      "=IF(C:C)",
      "=COUNTIF(C:C,\"Lot B\")"
    ],
    "right": 3,
    "why": "COUNTIF counts cells matching a value. SUM adds numbers and AVERAGE takes a mean."
  },
  {
    "ask": "Before showing a briefing's crime rate to a reader, what is the best check?",
    "replies": [
      "Make the number bigger so people notice",
      "Recompute it from the raw counts and note the source and year",
      "Ask a friend if it sounds right",
      "Delete the source to save space"
    ],
    "right": 1,
    "why": "Recompute from the counts and keep a source and year beside every number, so anyone can trace and check it."
  },
];
