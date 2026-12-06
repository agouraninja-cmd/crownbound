// CJ 201 — Policing in America. Professor Renata Ostrowski, the Crime Scene
// Room (the Agora, Highstrand Commons). How American policing grew and is
// organized, patrol, discretion and community trust, the law and the checks on
// use of force, and the work and careers of an officer. Its stations: 0 the
// demonstration table (the call cards, the dispatcher's board), 1 the staged
// scene (Dale), 2 the evidence bench (Imani). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cj201-1',
    title: 'A short history of American policing',
    minutes: 13,
    goals: [
      'Describe the three eras of American policing',
      'Say how police agencies are organized: city, county, state, federal',
      'Match a kind of case to the agency most likely to handle it',
    ],
    steps: [
      {
        say: "Welcome back to the Crime Scene Room. Policing is a human job with a long history, and you cannot judge it today without knowing where it came from.",
        board: {
          title: 'CJ 201 · Lesson 1: Where police come from',
          lines: [
            'Roots: watchmen, constables and sheriffs',
            'Three eras: political, reform, community',
            'How agencies are organized today',
            'Who answers which call',
          ],
        },
      },
      { say: 'The colonists brought English habits. A sheriff (from "shire reeve") kept a county in order. Constables served papers. Watchmen walked at night.' },
      { say: 'In the South, patrols also controlled enslaved people and caught those who fled. Many historians count them as one root of Southern policing.' },
      { say: 'Cities grew fast, and night watches could not cope with crowds and riots. London formed its Metropolitan Police in 1829, and American cities followed.' },
      {
        say: 'The first big-city departments came in the 1830s to 1850s, in Boston, New York and Philadelphia. Historians group what followed into three eras.',
        board: {
          title: 'Era 1: The political era',
          lines: [
            'About the 1840s to the early 1900s',
            'Officers hired by ward bosses and political parties',
            'Close to neighborhoods, but open to favors and graft',
            'Little training, little rule-following',
          ],
        },
      },
      {
        check: {
          ask: 'A neighborhood boss gets a cousin hired as an officer, and the officer looks away from the boss\'s friends\' saloons. Which era does that sound like?',
          replies: ['The political era', 'The reform era', 'The community era', 'The modern training era'],
          right: 0,
          why: 'Jobs handed out by politicians and favors in return are the mark of the political era. Reformers wanted police to answer to rules, not bosses.',
        },
      },
      {
        say: 'Reformers wanted police to be professionals. August Vollmer, a police chief in Berkeley, California, pushed training and college-educated officers.',
        board: {
          title: 'Era 2: The reform era',
          lines: [
            'About 1900 to the 1960s: policing as a profession',
            'Civil service hiring, training, a chain of command',
            'The patrol car, the radio, and later 911',
            'Fight crime: respond fast, make arrests',
          ],
        },
      },
      { say: 'The cost of that distance showed in the 1960s. Officers in cars were farther from people. Riots, protests and court rulings forced a rethink.' },
      { say: 'In those years the Supreme Court set rules for searches and questioning, and a national commission studied the riots and the hostility behind them.' },
      {
        say: 'The third era started in the 1970s and 80s. Police went back toward neighborhoods and tried to prevent crime, not only answer it.',
        board: {
          title: 'Era 3: The community era',
          lines: [
            'From the 1970s and 80s to today',
            'Foot patrols, neighborhood meetings, problem solving',
            '"Broken windows" idea (Wilson and Kelling, 1982)',
            'Crime data and maps used to aim patrols',
          ],
        },
      },
      { say: 'After the attacks of September 11, 2001, many agencies added counterterrorism and worked more with federal partners. The eras overlap, not end.' },
      {
        check: {
          ask: 'Which change best belongs to the reform era?',
          replies: ['Foot patrols and neighborhood meetings', 'Ward bosses choosing officers', 'The patrol car, the radio and civil service hiring', 'Counterterrorism task forces'],
          right: 2,
          why: 'The reform era professionalized policing: training, a chain of command, hiring by exam, and fast response by car and radio. The others belong to other eras.',
        },
      },
      {
        say: 'Now the structure today. The United States has about 18,000 police agencies. Most are small and local, and each answers to its own government.',
        board: {
          title: 'Who polices today',
          lines: [
            'City police: chief, usually named by a mayor or manager',
            'County sheriff: usually elected; roads, jail, courts',
            'State police or highway patrol: state highways',
            'Federal: FBI, DEA, ATF, Secret Service, Marshals',
            'Inside one: officer, sergeant, lieutenant, captain, chief',
          ],
        },
      },
      { say: 'No single agency runs them all. A city cop, a deputy and a trooper can each be right there at a crash, and work out among themselves who does what.' },
      { say: 'Let me test your sense of who answers what. Come over to the demonstration table. The dispatcher\'s call cards are laid out.' },
      {
        lab: {
          title: 'Who answers the call?',
          at: 0,
          intro: 'Come over to the demonstration table. These are call cards from a dispatch center. Read each one and pick who most likely takes it.',
          steps: [
            {
              do: 'Read card 1: a stolen tractor',
              ask: 'A farmer reports his tractor stolen from a barn on a county road, miles outside town. Most likely agency?',
              replies: ['The county sheriff', 'The FBI', 'The Secret Service', 'A city police patrol'],
              right: 0,
              why: 'Outside city limits, the county sheriff\'s office is usually the main law enforcement. A city department works inside its own city.',
            },
            {
              do: 'Read card 2: a car at 90 on the interstate',
              ask: 'A driver is clocked at 90 mph on a state interstate. Who most likely stops him?',
              replies: ['A campus officer', 'The state police or highway patrol', 'The DEA'],
              right: 1,
              why: 'State police or highway patrol commonly patrol the state\'s highways. A county deputy or local officer may also respond, depending on the place.',
            },
            {
              do: 'Read card 3: a fake twenty-dollar bill',
              ask: 'A clerk finds a counterfeit $20. Which federal agency investigates counterfeit money?',
              replies: ['Only the city police', 'The state highway patrol', 'The U.S. Secret Service'],
              right: 2,
              why: 'The Secret Service, founded in 1865, was created to fight counterfeiting. It also protects the President. Local police usually take the first report.',
            },
            {
              do: 'Read card 4: a crash with three agencies',
              see: 'A crash on a county road just inside a town line: a city officer, a sheriff\'s deputy and a trooper all arrive. The sergeant who got there first decides who handles the report and who directs traffic.',
            },
          ],
          record: 'In your own words: why does the U.S. have so many separate police agencies?',
          after: 'It is messy, and it is by design: local control. That choice is behind many of the debates we will have.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did reformers want police to become more professional?',
          look: ['politics', 'training', 'corruption', 'rules'],
          model: 'In the political era, jobs went to friends of party bosses, with little training and a lot of favors. Reformers wanted officers hired by merit, trained, and bound to rules instead of politics.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we walk a beat: what patrol officers actually do, and the choices they make that no rule can fully write down.' },
    ],
    recap: [
      'American policing grew from English watchmen, constables and sheriffs, and from city departments formed in the 1800s.',
      'Historians describe three eras: political, reform and community, which overlap rather than end cleanly.',
      'There are about 18,000 agencies: city, county sheriff, state and federal, mostly small and local.',
      'Which agency answers depends on the place and the law: sheriffs outside cities, troopers on highways, federal agents for federal crimes.',
    ],
    words: [
      { term: 'sheriff', means: 'the head of a county law enforcement office, usually elected' },
      { term: 'political era', means: 'the period when party bosses controlled police hiring and conduct' },
      { term: 'reform era', means: 'the period of professional, rule-bound, fast-response policing' },
      { term: 'community era', means: 'the period that returned to neighborhood and problem-solving work' },
      { term: 'chain of command', means: 'the ranks through which orders and responsibility pass' },
      { term: 'jurisdiction', means: 'the place and kind of cases an agency may handle' },
    ],
    homework: {
      deed: 'Map every police agency that covers your home',
      how: 'List every law enforcement agency that could respond to your home address: city, county sheriff, state police, campus police and any federal presence. Find each one\'s website and write down its size or number of sworn officers if it is posted.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cj201-2',
    title: 'Patrol, discretion and community trust',
    minutes: 13,
    goals: [
      'Describe what patrol officers really spend their time on',
      'Explain discretion and the checks that limit it',
      'Compare community policing, hot spots and procedural justice',
    ],
    steps: [
      {
        say: 'Most officers you will ever see are on patrol. It looks simple. It is mostly a long series of choices, many made alone and fast.',
        board: {
          title: 'CJ 201 · Lesson 2: Patrol and trust',
          lines: [
            'What patrol is and is not',
            'Discretion: the choices no rule can make',
            'Checks on discretion',
            'Community policing and trust',
          ],
        },
      },
      { say: 'Read a call log and you will find most calls are not violent crime in progress. They are traffic, noise, disputes, alarms and people who need help.' },
      {
        say: 'Patrol does several jobs at once. It shows that police are there, it answers calls, it enforces traffic law, and it notices things that look wrong.',
        board: {
          title: 'What patrol does',
          lines: [
            'Presence: being seen, which may deter some crime',
            'Responding to calls for service',
            'Traffic stops and enforcement',
            'Noticing and solving local problems',
          ],
        },
      },
      { say: 'In 1972 and 1973, Kansas City tested random patrol. Changing how much routine patrol some beats got made little difference to crime or to fear.' },
      { say: 'The lesson was not that police do not matter. It was that aimless driving is a weak tool. Smart patrol aims at where the trouble is.' },
      { say: 'Crime is lumpy. A small number of streets and addresses produce a big share of calls. Putting patrol there is called hot spots policing.' },
      {
        check: {
          ask: 'A department puts extra patrol at the ten blocks that produce a large share of its calls, instead of spreading out evenly. What is this called?',
          replies: ['Community policing', 'Hot spots policing', 'Preventive patrol at random', 'Reactive policing'],
          right: 1,
          why: 'Aiming patrol at small high-crime places is hot spots policing. Studies have generally found it can reduce crime there without simply moving it down the road.',
        },
      },
      {
        say: 'Now the heart of the job. Discretion is the power to choose what to do. An officer may ignore, warn, cite or arrest, often for the same act.',
        board: {
          title: 'Discretion',
          lines: [
            'The officer chooses: ignore, warn, cite, arrest',
            'Laws are too many and resources too few to enforce all',
            'Good use: fit the response to the facts',
            'Bad use: unequal treatment, bias, abuse of power',
          ],
        },
      },
      {
        check: {
          ask: 'A driver is five miles over the limit, polite, and has a clean record. The officer gives a verbal warning. What is that?',
          replies: ['A violation of the law', 'A lawful use of discretion', 'Corruption', 'An arrest'],
          right: 1,
          why: 'Choosing a warning over a ticket is discretion. The law gives the choice. The question is whether such choices are made fairly, the same way for everyone.',
        },
      },
      { say: 'You cannot remove discretion. A rule that said "always arrest" would fill jails and miss the point. So the system tries to guide and check it.' },
      {
        say: 'There are many checks, from inside the department and outside it. No one is perfect. Together they form the system of accountability.',
        board: {
          title: 'Checks on discretion',
          lines: [
            'Written policies and training',
            'Supervisors who review reports and video',
            'Body cameras, and the public\'s right to complain',
            'Courts: unlawful evidence kept out; lawsuits',
            'Civilian oversight boards, and the voters',
          ],
        },
      },
      {
        say: 'Now trust. People are more likely to call police, give a statement and comply when they believe police are fair. That belief is called legitimacy.',
      },
      {
        say: 'Research on procedural justice, led by the psychologist Tom Tyler, finds that people judge police less by the outcome than by how they were treated.',
        board: {
          title: 'Procedural justice: four parts',
          lines: [
            'Voice: people get a chance to tell their side',
            'Neutrality: decisions that follow facts and rules',
            'Respect: polite, dignified treatment',
            'Trustworthiness: the officer shows care and honest motives',
          ],
        },
      },
      { say: 'Community policing builds on that. It has three parts: partnerships with neighbors, problem solving, and a department organized to support both.' },
      {
        say: 'Problem-oriented policing gives officers a method. Look for a pattern, study its causes, try a response, then check whether it worked.',
        board: {
          title: 'SARA: problem solving',
          lines: [
            'Scan: find a repeated problem',
            'Analyze: who, where, when, why',
            'Respond: try a fix, often with partners',
            'Assess: did it work? Adjust.',
          ],
        },
      },
      { say: 'Let me have you try the respect part with your own words. You are the officer, and a stop is about to begin.' },
      {
        code: {
          title: 'The first words of a traffic stop',
          kind: 'write',
          prompt: 'You stop a driver because one taillight is out. Write what you say in your first few sentences, in 40 to 100 words. Explain the reason, be polite, and ask for what you need.',
          starter: 'License and registration.',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Gives the reason: the taillight', uses: 'tail ?light|taillight|light is out|light was out' },
            { name: 'Explains why with "because" or "reason"', uses: 'because|reason|the reason' },
            { name: 'Polite: please, thank you, or appreciate', uses: 'please|thank|appreciate' },
            { name: 'Asks for the license or registration', uses: 'license|registration|insurance' },
          ],
          hints: [
            'Start by saying who you are and why you stopped them.',
            'Say it is because the taillight is out, then ask politely for the license and registration.',
          ],
          solution: 'Good afternoon. I\'m Officer Lee with the city police. I pulled you over because your left taillight is out, and I wanted you to know so you can get it fixed. May I please see your license and registration? Thank you. I\'ll check them and be right back, and you are welcome to ask me anything.',
          review: 'Look for the reason for the stop, a respectful tone, a clear request and a chance for the driver to speak. Procedural justice is voice, neutrality, respect and trust.',
          after: 'Notice how little it costs. Telling someone why takes ten seconds and changes how the whole stop feels.',
        },
      },
      {
        check: {
          ask: 'Two drivers each get a $120 ticket for the same offense. One was told the reason and heard out. Which is more likely to see the stop as fair?',
          replies: ['The one who paid less', 'The one who was told why and heard out', 'Neither', 'The one who argued most'],
          right: 1,
          why: 'Procedural justice research finds that how people are treated shapes their view of fairness more than the result does.',
        },
      },
      {
        note: {
          prompt: 'Think of a time an authority treated you fairly or unfairly. What did they do that made it feel that way?',
          example: 'The teacher listened first, explained the rule, and then decided.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the hardest topic in policing: when an officer may use force, and who checks it afterward.' },
    ],
    recap: [
      'Most patrol work is calls for help, traffic and disputes, not violent crime in progress.',
      'Hot spots policing aims patrol at the small places where crime clusters, and random driving around does little.',
      'Discretion is the officer\'s choice of response. It cannot be removed, so policies, supervisors, courts and oversight guide it.',
      'Procedural justice (voice, neutrality, respect, trustworthiness) builds the legitimacy that makes police more effective.',
    ],
    words: [
      { term: 'discretion', means: 'the power to choose how to respond, such as warn, cite or arrest' },
      { term: 'calls for service', means: 'the requests for help that dispatchers send officers to' },
      { term: 'hot spots', means: 'small places that produce a large share of crime or calls' },
      { term: 'legitimacy', means: 'public belief that police have the right to act and use fair methods' },
      { term: 'procedural justice', means: 'fair treatment in how police act: voice, neutrality, respect, trust' },
      { term: 'community policing', means: 'partnerships with neighbors plus problem solving' },
    ],
    homework: {
      deed: 'Ride-along, public meeting, or call-log review',
      how: 'Do one: look up whether your local police department offers a ride-along or citizen academy and sign up, or attend a public community meeting, or read a month of your city\'s posted call log. Write a half page on what kinds of calls you saw and what choices an officer would face.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cj201-3',
    title: 'Use of force and accountability',
    minutes: 14,
    goals: [
      'State the Supreme Court standards from Graham and Garner',
      'Describe the options an officer has between talking and deadly force',
      'Name the main ways an officer\'s use of force is reviewed',
    ],
    steps: [
      {
        say: 'This is the hardest lesson in the class. We will stay with the law and the evidence. Both officer safety and public safety matter here.',
        board: {
          title: 'CJ 201 · Lesson 3: Use of force',
          lines: [
            'Force options, from presence to deadly force',
            'The two Supreme Court cases that set the law',
            'How force is reviewed afterward',
            'Where the debates are',
          ],
        },
      },
      { say: 'The law gives police a power few others have: force against other citizens, for the state. That is why the rules and the reviews are so strict.' },
      {
        say: 'Think of force as a range of options, not one switch. Officers are trained to use the least force that works, and to step down as things change.',
        board: {
          title: 'Force options, low to high',
          lines: [
            'Presence and verbal commands',
            'Soft control: holds and guiding',
            'Less-lethal tools: pepper spray, baton, Taser',
            'Deadly force: force likely to kill',
            'Policies differ. Many stress de-escalation first',
          ],
        },
      },
      {
        say: 'Two Supreme Court cases set the Fourth Amendment limits. Tennessee v. Garner, in 1985, is about deadly force against someone who is running away.',
        board: {
          title: 'Tennessee v. Garner (1985)',
          lines: [
            'Police may not shoot a fleeing suspect just to stop him',
            'Deadly force is allowed only if there is probable cause',
            '  that he poses a serious threat of death or serious injury',
            '  to the officer or to others',
          ],
        },
      },
      {
        say: 'Graham v. Connor, in 1989, set the standard for all other force: was it objectively reasonable, given the facts the officer knew?',
        board: {
          title: 'Graham v. Connor (1989)',
          lines: [
            'Was the force "objectively reasonable"?',
            '1. How severe is the crime?',
            '2. Is there an immediate threat to anyone?',
            '3. Is he actively resisting or trying to flee?',
            'Judged by a reasonable officer at the scene, not hindsight',
          ],
        },
      },
      {
        check: {
          ask: 'A judge is deciding whether an officer\'s force was reasonable under Graham. How must she view the event?',
          replies: ['From the point of view of what turned out to be true', 'From the viewpoint of a reasonable officer at the scene, with what he knew then', 'Only from the suspect\'s side', 'Only by whether anyone was hurt'],
          right: 1,
          why: 'Graham says reasonableness is judged from the scene, not with 20/20 hindsight. Officers often must decide in seconds with incomplete facts.',
        },
      },
      { say: 'The Constitution sets a floor. Many departments set a higher bar: duties to de-escalate, use proportionate force and stop another officer\'s abuse.' },
      { say: 'De-escalation means slowing things down when it is safe to: more distance, cover, time and calm talk, so that force may not be needed at all.' },
      {
        check: {
          ask: 'An officer\'s action was lawful under Graham but broke the department\'s stricter policy. What can happen?',
          replies: ['Nothing, since it was lawful', 'The department can still discipline the officer for the policy breach', 'The case goes to the Supreme Court', 'The suspect is released'],
          right: 1,
          why: 'Lawful and within policy are different tests. A department may hold officers to more than the minimum the Constitution requires.',
        },
      },
      {
        say: 'Afterward, a use of force can be reviewed in several ways. Different questions are asked in each, which is why they can reach different answers.',
        board: {
          title: 'How force is reviewed',
          lines: [
            'Department: supervisor review, internal affairs',
            'Civilian oversight boards and body-camera video',
            'Prosecutors: criminal charges (a high bar)',
            'Civil suits: money damages under federal law (§ 1983)',
            'Federal pattern-or-practice reviews; state decertification',
          ],
        },
      },
      {
        say: 'Qualified immunity is a doctrine that often shields officers from civil damages unless they broke law that was clearly established.',
      },
      { say: 'Critics say it blocks accountability. Defenders say it protects reasonable mistakes and lets officers act. Know both arguments before you pick a side.' },
      { say: 'One honest caution. For years there was no complete national count of police force. The FBI began collecting one in 2019, and reporting is voluntary.' },
      { say: 'So be careful with any number. Ask where it came from and what it leaves out. Now let\'s apply the law. Come to the staged scene and judge a case.' },
      {
        lab: {
          title: 'Judging force: three questions',
          at: 1,
          intro: 'Come over to the staged scene. Dale has set up a training case card. We will judge it the way a court would, with Graham\'s questions.',
          steps: [
            {
              do: 'Read the case card',
              see: 'An officer responds to a store about a shoplifting complaint, a $15 item. The man is told to stop, keeps walking, and shows no weapon. He is not running and has not touched anyone.',
            },
            {
              do: 'Question 1: how severe is the crime?',
              ask: 'Under Graham, how severe is the offense alleged here?',
              replies: ['Minor: a $15 theft', 'Grave: a violent felony', 'There is no offense alleged'],
              right: 0,
              why: 'Graham\'s first factor looks at the seriousness of the crime. A small theft is minor, which points toward little or no force.',
            },
            {
              do: 'Question 2: is there an immediate threat?',
              ask: 'Is anyone under immediate threat from this man?',
              replies: ['Yes, he ignored the order', 'No sign of one: no weapon, no one in danger', 'Impossible to say'],
              right: 1,
              why: 'Walking away is not a threat. Graham\'s second factor is an immediate danger to someone, and nothing here shows it.',
            },
            {
              do: 'Question 3: is he resisting or fleeing?',
              ask: 'Is he fighting the officer or running away?',
              replies: ['No: he walks on, with no struggle and no sprint', 'Yes: he is fighting the officer', 'Yes: he is sprinting away'],
              right: 0,
              why: 'Graham\'s third factor is active resistance or flight. Walking on after an order is at most passive, and it does not outweigh a minor crime and no threat.',
            },
            {
              do: 'Choose a response',
              ask: 'Which response fits the facts best?',
              replies: ['Deadly force to stop him', 'Keep talking, follow at a distance, call for backup or cite him later', 'Ignore the theft forever'],
              right: 1,
              why: 'With a minor crime and no threat, time and talk are the best tools. Force, if any, would be low, and the case can be finished later.',
            },
            {
              do: 'Change one fact',
              see: 'Now suppose he pulls a knife and steps toward the clerk. The same three questions get different answers: the threat is immediate and others are at risk. Courts judge what the officer knew at that moment.',
            },
          ],
          record: 'In your own words: how did changing one fact change the answer?',
          after: 'That is the skill. Not a slogan, three questions, asked in order, about the facts at hand.',
        },
      },
      {
        check: {
          ask: 'Which pair of facts, by itself, most clearly points to less force being reasonable under Graham?',
          replies: ['A minor offense and no immediate threat', 'A fleeing suspect who is armed and has just shot someone', 'A violent felony and an attack on the officer', 'A suspect who is shouting'],
          right: 0,
          why: 'A minor offense with no immediate threat points to less force. The other pairs involve a serious crime or danger, which can justify more.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we judge force by what the officer knew at the time, not by what we know later?',
          look: ['time', 'knew', 'seconds', 'hindsight'],
          model: 'The officer has to decide in seconds, with incomplete facts. Judging with hindsight would hold him to knowledge he did not have, so the test is what a reasonable officer would do with what he knew then.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the career itself: how you become an officer, and what a shift looks like when no one is watching a screen.' },
    ],
    recap: [
      'Force is a range of options, and departments train officers to use the least force that works.',
      'Garner limits deadly force against a fleeing suspect to a serious threat of death or serious injury.',
      'Graham asks if force was objectively reasonable: crime severity, immediate threat, resisting or fleeing, judged from the scene.',
      'Force is reviewed by the department, civilian bodies, prosecutors, civil courts and sometimes federal and state authorities.',
    ],
    words: [
      { term: 'use of force', means: 'physical power police use to control a person or situation' },
      { term: 'de-escalation', means: 'slowing a situation down so force may not be needed' },
      { term: 'objectively reasonable', means: 'what a reasonable officer would do, judged on the facts at the scene' },
      { term: 'deadly force', means: 'force likely or intended to cause death or serious injury' },
      { term: 'internal affairs', means: 'the department unit that investigates officer misconduct' },
      { term: 'qualified immunity', means: 'a doctrine shielding officers from civil damages unless law was clearly established' },
    ],
    homework: {
      deed: 'Read your local police department\'s use-of-force policy',
      how: 'Many departments post their policies online. Find yours or a nearby city\'s. Read the section on use of force and write down three things it requires of officers that go beyond the minimum, such as de-escalation, reporting every use of force, or a duty to intervene.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cj201-4',
    title: 'Careers and the daily work of an officer',
    minutes: 13,
    goals: [
      'List the steps to becoming a police officer',
      'Describe a patrol shift and how dispatch sets priorities',
      'Name careers in and around policing',
    ],
    steps: [
      {
        say: 'If this class made you curious about the job, good. Let me show you the real path, and the real shift. Not the television version.',
        board: {
          title: 'CJ 201 · Lesson 4: The job itself',
          lines: [
            'Becoming an officer: requirements and hiring',
            'The academy and field training',
            'A shift: calls, priorities and paperwork',
            'Other careers around policing',
          ],
        },
      },
      {
        say: 'Requirements differ by agency and state. These are typical, and the only way to be sure is to read the posting of the agency you want.',
        board: {
          title: 'Typical requirements',
          lines: [
            'Age: usually 21, sometimes 18 to 20 for some jobs',
            'U.S. citizen (some allow permanent residents)',
            'High school diploma or GED; some want college credits',
            'Valid driver\'s license, vision and hearing standards',
            'No disqualifying criminal record',
          ],
        },
      },
      {
        say: 'Hiring is a long series of filters. It can take many months, and most applicants do not make it to the end.',
        board: {
          title: 'The hiring steps',
          lines: [
            'Application and written test',
            'Physical agility test',
            'Background investigation: records, work, references',
            'Interview, psychological and medical exams',
            'Some agencies add a polygraph',
          ],
        },
      },
      { say: 'The background check is the one that surprises people. Dishonesty on the application, a pattern of debts or harming others, can end it quickly.' },
      { say: 'Then the academy: law, firearms, driving, defensive tactics, first aid, report writing and crisis skills. Its length varies by state, often months.' },
      { say: 'After the academy, the new officer is not alone yet. A field training officer rides along and grades them, and the first year is usually probation.' },
      {
        check: {
          ask: 'A new officer has graduated from the academy. Who most likely rides with them during their first weeks on patrol?',
          replies: ['A field training officer', 'A prosecutor', 'The chief', 'A retired judge'],
          right: 0,
          why: 'Field training pairs a new officer with an experienced one who teaches and evaluates. Only after passing it do they patrol alone, and a probation period follows.',
        },
      },
      {
        say: 'A patrol shift often runs eight to twelve hours, including nights and holidays. It starts with roll call, where supervisors say what to watch for.',
        board: {
          title: 'A patrol shift',
          lines: [
            'Roll call: briefing and assignments',
            'Calls from dispatch, one after another',
            'Traffic, patrol of an area, community contacts',
            'Reports: often a large part of the shift',
            'Hand-off briefing to the next shift',
          ],
        },
      },
      { say: 'Dispatchers are the first responders to the first responders. They take the call, ask the key questions, and decide what is sent and how fast.' },
      {
        say: 'Calls are ranked by risk to life. A threat to life happening now goes first. A report of something that happened yesterday can wait.',
        board: {
          title: 'How dispatch ranks calls',
          lines: [
            'Highest: life in danger, in progress',
            'Next: a crime or danger happening now',
            'Lower: a report of what already happened',
            'Many agencies take some reports by phone or online',
          ],
        },
      },
      { say: 'Many calls center on mental health or addiction. Crisis Intervention Team training, which began in Memphis in 1988, teaches officers to handle them.' },
      { say: 'Some cities also send social workers or medics instead of police for certain calls. The research on what works best is still developing.' },
      { say: 'Let me try you as a dispatcher for a minute. Come over to the demonstration table where the radio board is set up.' },
      {
        lab: {
          title: 'Triage the radio board',
          at: 0,
          intro: 'Come over to the demonstration table. Three calls just came in at once. You decide who goes first, the way a dispatcher must.',
          steps: [
            {
              do: 'Read the three cards',
              see: 'Card A: a two-car crash, one driver trapped. Card B: a loud party complaint, midnight. Card C: a bicycle stolen from a yard sometime yesterday.',
            },
            {
              do: 'Pick the first call',
              ask: 'Which call goes first?',
              replies: ['Card B, the party', 'Card C, the bicycle', 'Card A, the trapped driver'],
              right: 2,
              why: 'A person trapped in a crash is a threat to life, happening now. Fire and ambulance go too, and an officer protects the scene.',
            },
            {
              do: 'Pick the second call',
              ask: 'Of B and C, which is more urgent?',
              replies: ['Card B: it is happening now and could escalate', 'Card C: it is a crime', 'They are equal'],
              right: 0,
              why: 'The party is happening now. The stolen bike is a report of something past, which many agencies take by phone or online.',
            },
            {
              do: 'Take a welfare call',
              ask: 'A new call: a man is sitting on a curb talking to himself. A neighbor is worried. He is not threatening anyone. First step?',
              replies: ['Arrest him', 'Approach calmly from a distance, talk, and ask if he needs help', 'Drive past'],
              right: 1,
              why: 'Sitting on a curb is not a crime. Calm contact, space and talk are how crisis-trained officers start, and they can connect him with help.',
            },
            {
              do: 'Check who else is coming',
              see: 'The dispatcher: "Fire and EMS are rolling to the crash. A second unit is coming to help with traffic." Officers rarely work alone. The radio is how a whole team moves.',
            },
          ],
          record: 'In your own words: why are calls ranked by risk to life and not by when they came in?',
          after: 'That ranking is a daily judgment call, and a good dispatcher is as important as any officer on the street.',
        },
      },
      {
        say: 'Patrol is one path. Many officers move on to detective work, traffic, K-9, school resource officer, training or SWAT. And not every career is sworn.',
        board: {
          title: 'Careers in and around policing',
          lines: [
            'Sworn: patrol, detective, traffic, K-9, SWAT, school officer',
            'Civilian: dispatcher, records, crime analyst',
            'Evidence and forensic technician, victim advocate',
            'Federal agents: FBI, DEA, ATF, Secret Service, Marshals',
            'Related: probation, security, emergency management',
          ],
        },
      },
      {
        check: {
          ask: 'You want to work with police but do not want to carry a weapon or make arrests. Which is a real career path?',
          replies: ['Patrol officer', 'Crime analyst', 'SWAT officer', 'Detective'],
          right: 1,
          why: 'Crime analysts study data on crime patterns and help plan patrol, and they are often civilian employees. Dispatch and evidence work are others.',
        },
      },
      {
        note: {
          prompt: 'In your own words: would you want this career, or one near it? What pulls you and what worries you?',
          example: 'I like the idea of helping people on a bad day, but I am worried about nights and stress.',
        },
      },
      { pause: PAUSE },
      { say: 'That is policing in America: the history, the choices, the limits and the work. Next, we follow a case into the courtroom.' },
    ],
    recap: [
      'Typical requirements are an age minimum, a diploma or GED, a driver\'s license and a clean background, and they differ by agency.',
      'Hiring is slow: tests, a physical, a background investigation, interviews and exams, then the academy and field training.',
      'A patrol shift is calls from dispatch, traffic and patrol, and a lot of reports, with calls ranked by risk to life.',
      'Careers range from patrol and detective work to dispatch, crime analysis, evidence work and federal agencies.',
    ],
    words: [
      { term: 'academy', means: 'the training school every new officer must pass' },
      { term: 'field training officer', means: 'an experienced officer who trains and grades a new one on patrol' },
      { term: 'roll call', means: 'the briefing at the start of a shift' },
      { term: 'dispatcher', means: 'the person who takes emergency calls and sends help' },
      { term: 'sworn officer', means: 'an officer with legal power of arrest, who has taken an oath' },
      { term: 'crisis intervention', means: 'training to handle mental-health and addiction calls with calm and care' },
    ],
    homework: {
      deed: 'Read a real police job posting and its requirements',
      how: 'Find a current job posting for a police officer at an agency near you, or one you might want to work for. Write down its age, education and fitness requirements, its pay range, the hiring steps and the academy length. Then list one question you would ask an officer.',
    },
  },
  {
    "id": "cj201-5",
    "title": "Stops and searches: practice on fresh cases",
    "minutes": 13,
    "goals": [
      "Sort a street encounter into a talk, a stop or an arrest",
      "Match a search to the rule that allows it",
      "Spot facts that raise or lower an officer's suspicion"
    ],
    "steps": [
      {
        "say": "Unit two is practice. In unit one you learned the history and the choices. Now you work fresh street cases, the way a new officer must, in seconds.",
        "board": {
          "title": "CJ 201 · Lesson 5: Stops and searches",
          "lines": [
            "Unit 2: you do the work now",
            "Three levels of contact",
            "Which facts are enough, and which are not"
          ]
        }
      },
      {
        "say": "Every contact with a person sits on a ladder. An officer climbs a rung only when the facts let her, and she should be able to name the facts.",
        "board": {
          "title": "The ladder of contact",
          "lines": [
            "1. A talk: voluntary, he may walk away",
            "2. A stop: reasonable suspicion, brief",
            "3. An arrest: probable cause, he is not free to go"
          ]
        }
      },
      {
        "say": "A talk is only a conversation. But if a reasonable person would not feel free to leave, it has already become a stop, whatever the officer calls it."
      },
      {
        "say": "Reasonable suspicion rests on specific facts you can say out loud: what you saw, heard or knew. It is more than a hunch and less than probable cause."
      },
      {
        "say": "The Supreme Court allowed brief stops on that standard in Terry v. Ohio, in 1968. If she fears he is armed, she may pat the outside of his clothes."
      },
      {
        "say": "Worked case. An officer sees a man pass a jeweler's window three times in ten minutes. Each time he peers in, then checks the street.",
        "board": {
          "title": "Worked case 1",
          "lines": [
            "Walks past a jeweler three times, peers in",
            "Checks the street each time",
            "No crime seen yet",
            "Reasonable suspicion? Probably, taken together"
          ]
        }
      },
      {
        "say": "Notice the habit: no single fact is a crime, but together they form a pattern. Courts weigh the whole picture, and people can still disagree."
      },
      {
        "check": {
          "ask": "A man in a hoodie waits at a bus stop in a neighborhood with recent burglaries. He is doing nothing else. Is that enough for a stop?",
          "replies": [
            "No: one ordinary act plus a location is too thin",
            "Yes, because burglaries happened nearby",
            "Yes, because of the hoodie",
            "No, officers may never stop anyone without a warrant"
          ],
          "right": 0,
          "why": "Courts want specific facts about this person. A place or clothing alone is thin, and many innocent people do the same thing. Stops need no warrant, but they need real facts."
        }
      },
      {
        "say": "Now searches, a different question from stops. The Fourth Amendment bars unreasonable searches, so every search needs its own legal basis.",
        "board": {
          "title": "Ways a search can be lawful",
          "lines": [
            "A warrant: probable cause, the place described",
            "Consent: freely given, can be refused or ended",
            "Plain view: lawfully there, clearly evidence",
            "A car: probable cause it holds evidence",
            "After a lawful arrest: the person, and little more"
          ]
        }
      },
      {
        "say": "Consent is the most common basis. It must be voluntary. He may say no, limit it, or take it back. She may not fake authority to get it."
      },
      {
        "say": "Plain view means she is lawfully where she stands and the item is obviously evidence. If she must move things to see it, plain view is over."
      },
      {
        "say": "Phones are special. After an arrest she may take the phone, but under Riley v. California, in 2014, she generally needs a warrant to read it."
      },
      {
        "check": {
          "ask": "An officer lawfully arrests a man and finds his phone in his pocket. May she scroll through his messages on the spot without a warrant?",
          "replies": [
            "Yes, because any arrest allows a full search",
            "No: she generally needs a warrant to search the phone",
            "Yes, if she thinks he is guilty",
            "Only if a supervisor says so"
          ],
          "right": 1,
          "why": "Riley v. California held that a phone holds so much private data that it needs a warrant, even after an arrest. She may secure the phone, not read it."
        }
      },
      {
        "say": "Cars have their own clock. A traffic violation is reason enough to stop a car. But the stop may last only as long as the traffic job takes.",
        "board": {
          "title": "The traffic stop clock",
          "lines": [
            "Reason to stop: a traffic violation",
            "The job: license, registration, ticket or warning",
            "Extra time needs new reasonable suspicion",
            "Rodriguez v. United States, 2015"
          ]
        }
      },
      {
        "say": "In Rodriguez, the Court held that an officer may not hold a driver after the ticket is written just to wait for a drug dog, without new suspicion."
      },
      {
        "say": "Come to the staged scene. I have set up four short cases. Place each one on the ladder before you read my answer."
      },
      {
        "lab": {
          "title": "Four cases at the staged scene",
          "at": 1,
          "intro": "Come over to the staged scene. Four short cases, four decisions. Say your answer to yourself before you pick.",
          "steps": [
            {
              "do": "Read case A",
              "ask": "Case A: an officer asks a driver, \"Mind if I look in your trunk?\" He says, \"Go ahead.\" Is that a lawful basis?",
              "replies": [
                "Yes, voluntary consent is a lawful basis",
                "No, only a warrant allows a trunk search",
                "No, she must first read him warnings",
                "Yes, but only if he is under arrest"
              ],
              "right": 0,
              "why": "Consent, freely given, is one of the ways a search is lawful. No warrant is needed, and no warnings are required for a consent search."
            },
            {
              "do": "Read case B",
              "ask": "Case B: an officer at a door sees a bag of pills on a table through the open door. She is standing on the porch, invited. What is that?",
              "replies": [
                "Plain view, if the pills are obviously illegal",
                "A hunch",
                "An illegal search of the home",
                "Reasonable suspicion of nothing"
              ],
              "right": 0,
              "why": "She is lawfully where she stands and the item is in sight, so it is plain view. Whether pills are clearly illegal depends on what they are."
            },
            {
              "do": "Read case C",
              "ask": "Case C: a ticket is written and handed over. The officer then says, \"Stay put, I want the dog here.\" No new facts. Lawful?",
              "replies": [
                "Yes, a dog may always be called",
                "No, a stop cannot be extended without new suspicion",
                "Yes, officers decide how long a stop lasts",
                "Yes, once the ticket is signed"
              ],
              "right": 1,
              "why": "After the traffic job is done, holding the driver needs new reasonable suspicion. A dog sniff during the stop is allowed; waiting for one after it ends is not."
            },
            {
              "do": "Read case D",
              "see": "Case D: \"A man is walking away from a closed store at 3 AM, carrying a crowbar, and a window behind him is broken.\" You mark it: reasonable suspicion at least, and likely probable cause."
            }
          ],
          "record": "In your own words: which of the four cases was hardest to place, and what fact decided it?",
          "after": "Four cases, four rungs. Notice the question was always the same: what facts do I have, and what does the rule allow?"
        }
      },
      {
        "say": "One more habit. Words matter. \"A hunch\" is not a reason. \"I saw him look in three windows\" is. If you cannot say the fact, you do not have it.",
        "board": {
          "title": "Mistakes to catch",
          "lines": [
            "Calling a stop an arrest, or the reverse",
            "Treating a hunch as reasonable suspicion",
            "Forgetting consent can be refused or ended",
            "Letting a stop run past its job"
          ]
        }
      },
      {
        "note": {
          "prompt": "Write, in your own words, the difference between reasonable suspicion and probable cause, with one example of each.",
          "example": "Reasonable suspicion: a man checking car doors. Probable cause: a stolen wallet falls out of his coat."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Fresh cases, quick calls, the facts named aloud. That is the skill, and you will use it again with Miranda in the next lesson."
      }
    ],
    "recap": [
      "A contact is a talk, a stop or an arrest; each rung needs more facts, and the officer should be able to say them aloud.",
      "Reasonable suspicion needs specific facts about the person, not a hunch or a place alone.",
      "A search needs its own basis: a warrant, consent, plain view, a car with probable cause, or a lawful arrest.",
      "A traffic stop lasts only as long as its job; a phone needs a warrant even after an arrest."
    ],
    "words": [
      {
        "term": "reasonable suspicion",
        "means": "specific facts that justify a brief stop and questions"
      },
      {
        "term": "probable cause",
        "means": "facts that would lead a reasonable person to believe a crime happened"
      },
      {
        "term": "consent search",
        "means": "a search that is allowed because the person freely agrees to it"
      },
      {
        "term": "plain view",
        "means": "seizing evidence an officer sees from a place she is lawfully in"
      },
      {
        "term": "frisk",
        "means": "a pat-down of outer clothing for weapons"
      }
    ],
    "homework": {
      "deed": "Sort 6 street scenes into talk, stop, or arrest",
      "how": "1. Write six short scenes from news stories, TV shows or your imagination, each two or three sentences, with specific facts.\n2. For each, write the rung it belongs on (talk, stop or arrest) and the one or two facts that decide it.\n3. For two of them, say what extra fact would move it up a rung.\n4. Save the page, and mark any scene where reasonable people could disagree.",
      "link": "https://www.law.cornell.edu/constitution/fourth_amendment"
    }
  },
  {
    "id": "cj201-6",
    "title": "Miranda: when the warnings are required",
    "minutes": 12,
    "goals": [
      "State the two triggers for Miranda warnings",
      "Say what the warnings are and how a suspect invokes them",
      "Sort fresh cases into warnings needed and not needed"
    ],
    "steps": [
      {
        "say": "Miranda is the most quoted rule in policing and the most misunderstood. Today you will sort real-looking cases by whether the warnings are required.",
        "board": {
          "title": "CJ 201 · Lesson 6: Miranda in practice",
          "lines": [
            "Two triggers: custody and questioning",
            "The four warnings",
            "Exceptions that surprise people",
            "Sort fresh cases"
          ]
        }
      },
      {
        "say": "In Miranda v. Arizona, in 1966, the Court said police must warn a suspect before questioning him in custody. Custody is pressure; warnings level it."
      },
      {
        "say": "Notice the word before. The warnings are about questioning in custody. They are not about arrests alone, and an arrest does not need them by itself.",
        "board": {
          "title": "The two triggers",
          "lines": [
            "Custody: not free to leave, like an arrest",
            "Interrogation: questions meant to get an admission",
            "Both must be present at once",
            "Missing one: warnings are not required"
          ]
        }
      },
      {
        "say": "Custody is judged from his side. Would a reasonable person feel free to end it and leave? A brief roadside traffic stop usually is not custody."
      },
      {
        "say": "Interrogation means direct questions, or words the officer should know will likely bring an incriminating answer. Booking questions are exempt."
      },
      {
        "say": "The warnings themselves are short. Agencies print them on a card, and officers read them word for word so nothing is left out.",
        "board": {
          "title": "The four warnings",
          "lines": [
            "You have the right to remain silent",
            "Anything you say can be used against you in court",
            "You have the right to an attorney",
            "One will be appointed if you cannot afford one"
          ]
        }
      },
      {
        "say": "He may then waive the rights and talk. A waiver must be voluntary, knowing and intelligent. Many agencies have him sign a form or record it."
      },
      {
        "check": {
          "ask": "A handcuffed man in a patrol car is asked, \"Did you rob the pharmacy?\" No danger is involved, and no warnings were given. What is the problem?",
          "replies": [
            "Custody and questioning are both present, so warnings were required",
            "None: warnings only apply at trial",
            "Questions are never allowed after arrest",
            "Warnings are needed only for felonies"
          ],
          "right": 0,
          "why": "He is in custody and is being questioned, so both triggers are met. The statement is likely to be kept out of the prosecution's main case."
        }
      },
      {
        "say": "Now the other side. A man walks into a station and blurts, \"I did it.\" No one asked. Volunteered statements need no warnings and can be used."
      },
      {
        "say": "A narrow public safety exception, from New York v. Quarles in 1984, lets an officer ask at once, \"Where is the gun?\", if a loose weapon is a danger.",
        "board": {
          "title": "Common exceptions",
          "lines": [
            "Volunteered statements, no questions asked",
            "Booking questions: name, address, birth date",
            "Routine questions at a roadside traffic stop",
            "Public safety: a loose gun nearby"
          ]
        }
      },
      {
        "say": "Invoking takes clear words. \"I want a lawyer\" stops questioning. \"Maybe I should get a lawyer\" may not. Silence alone does not invoke the right."
      },
      {
        "say": "After a clear request for a lawyer, questioning must stop until one is present. Police may not just ask again later, hoping he has changed his mind."
      },
      {
        "check": {
          "ask": "A man pulled over for speeding is asked, \"Do you know how fast you were going?\" No warnings were given. Is his answer excluded?",
          "replies": [
            "No, a routine roadside traffic stop is not custody",
            "Yes, because every question needs warnings",
            "Yes, because he was seized",
            "Only if he was driving a rental"
          ],
          "right": 0,
          "why": "An ordinary traffic stop is brief and public, so it is not custody. Warnings are not required, though an arrest during the stop would change things."
        }
      },
      {
        "say": "If police get it wrong, the statement generally cannot be used in the main case. But the case may go on, because other evidence can stand."
      },
      {
        "say": "Come to the demonstration table. I have laid out four interview cards. For each, decide whether Miranda applies."
      },
      {
        "lab": {
          "title": "Four interview cards",
          "at": 0,
          "intro": "Come to the demonstration table. Four cards, each a different moment. Decide whether warnings were required before you read the answer.",
          "steps": [
            {
              "do": "Read card 1",
              "ask": "Card 1: a suspect in the interview room, door locked, is asked by a detective about a robbery. Warnings needed?",
              "replies": [
                "Only if he is charged first",
                "Yes: custody and interrogation are both present",
                "No, the room is comfortable"
              ],
              "right": 1,
              "why": "A locked room is custody and the questions are about a crime, so both triggers are met. Warnings must come first."
            },
            {
              "do": "Read card 2",
              "ask": "Card 2: at booking, a clerk asks his name and birth date. Warnings needed?",
              "replies": [
                "No: routine booking questions are exempt",
                "Yes, every question needs them",
                "Yes, if he stays silent"
              ],
              "right": 0,
              "why": "Booking questions for identification are exempt. If the clerk starts asking about the crime, that changes."
            },
            {
              "do": "Read card 3",
              "ask": "Card 3: in the cell he says, \"Maybe I should talk to a lawyer?\" The detective keeps asking questions. Is that clearly invoking?",
              "replies": [
                "It is a close call, because the words are unclear",
                "Yes, any mention of a lawyer stops everything",
                "No, only a lawyer can invoke"
              ],
              "right": 0,
              "why": "Courts require a clear request. \"Maybe\" is hard to read, so an officer is not required to stop, though many agencies tell officers to stop and clarify."
            },
            {
              "do": "Read card 4",
              "see": "Card 4: officers chase a man into a yard, find an empty holster on him, and ask at once, \"Where is the gun?\" He points to a shed. You mark it: public safety, and the answer is usable."
            }
          ],
          "record": "In your own words: why does the rule turn on custody instead of on every question?",
          "after": "Cards sorted. The pattern: ask whether both triggers are present, and then ask whether an exception fits."
        }
      },
      {
        "say": "Practice habit: write the two triggers on the page before you decide any case, and put a check beside each one. If either is blank, stop there.",
        "board": {
          "title": "Mistakes to catch",
          "lines": [
            "Warnings are not needed for every question",
            "Handcuffs are not the only kind of custody",
            "A vague \"maybe\" is not a clear request",
            "A thrown-out statement is not a dismissed case"
          ]
        }
      },
      {
        "note": {
          "prompt": "Write the two triggers and an example of a moment with both, and a moment with only one.",
          "example": "Both: locked room, robbery questions. One: a man blurts a confession unprompted."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Two triggers, four warnings, a handful of exceptions. In the next lesson we turn to numbers, which police use and misuse about as much as words."
      }
    ],
    "recap": [
      "Warnings are required only when a suspect is both in custody and being interrogated.",
      "Volunteered statements, booking questions, routine traffic-stop questions and public safety questions need no warnings.",
      "A suspect must clearly ask for a lawyer or to stop; questioning must then end.",
      "If police break the rule the statement is usually kept out, but the case may go on with other evidence."
    ],
    "words": [
      {
        "term": "custody",
        "means": "being held so that a reasonable person would not feel free to leave"
      },
      {
        "term": "interrogation",
        "means": "questions meant to get an incriminating answer"
      },
      {
        "term": "waiver",
        "means": "a suspect giving up his rights knowingly and voluntarily"
      },
      {
        "term": "invoke",
        "means": "to clearly ask for a lawyer or to stop talking"
      },
      {
        "term": "public safety exception",
        "means": "the narrow rule letting police ask urgent questions about a danger"
      }
    ],
    "homework": {
      "deed": "Write the Miranda card and sort 5 cases with it",
      "how": "1. Write the four warnings from memory on a card. Check them against a reliable source.\n2. Write five short cases (a traffic stop, a booking, a locked interview, a blurted confession, a gun in a yard).\n3. For each, mark custody yes or no, questioning yes or no, and the result.\n4. Note which one was hardest and why. Keep the card and the page.",
      "link": "https://www.law.cornell.edu/wex/miranda_warning"
    }
  },
  {
    "id": "cj201-7",
    "title": "Reading police numbers fairly",
    "minutes": 13,
    "goals": [
      "Turn a raw count into a rate per 1,000 people",
      "Work out a clearance rate and a median response time",
      "Name what a number leaves out before you trust it"
    ],
    "steps": [
      {
        "say": "Police work generates numbers: arrests, calls, stops, response times. Today you practice using them the way an analyst or a careful citizen would.",
        "board": {
          "title": "CJ 201 · Lesson 7: Police numbers",
          "lines": [
            "Counts versus rates",
            "Clearance rate",
            "Median versus mean",
            "What a number leaves out"
          ]
        }
      },
      {
        "say": "Start with a trap. City A had 120 burglaries and City B had 300. Which city has the worse burglary problem? You cannot tell yet, because size matters."
      },
      {
        "say": "To compare places, turn counts into rates. A rate per 1,000 divides the count by the population and multiplies by one thousand.",
        "board": {
          "title": "Rate per 1,000 people",
          "lines": [
            "rate = count ÷ population × 1,000",
            "City A: 120 burglaries, 40,000 people",
            "120 ÷ 40,000 × 1,000 = 3.0 per 1,000"
          ]
        }
      },
      {
        "say": "City B has 300 burglaries and 150,000 people. That is 300 divided by 150,000, times 1,000, or 2.0 per 1,000. The smaller city has the higher rate."
      },
      {
        "check": {
          "ask": "Town X had 50 car thefts and 25,000 people. Town Y had 90 and 60,000. Which has the higher rate per 1,000?",
          "replies": [
            "Town X, at 2.0 against 1.5",
            "Town Y, because it had more thefts",
            "They are equal",
            "Town Y, because it is bigger"
          ],
          "right": 0,
          "why": "X: 50 ÷ 25,000 × 1,000 = 2.0. Y: 90 ÷ 60,000 × 1,000 = 1.5. Counts mislead when places differ in size."
        }
      },
      {
        "say": "Always state the unit. A bare 2.0 tells no one what was counted; \"2.0 thefts per 1,000 residents\" does. Now do one yourself, with your own arithmetic."
      },
      {
        "solve": {
          "title": "Your turn: a rate per 1,000",
          "prompt": "A town of 28,000 people reported 84 thefts last year. What is the theft rate per 1,000 residents?",
          "answer": 3,
          "tolerance": 0.05,
          "unit": "per 1,000",
          "hints": [
            "Divide 84 by 28,000 first.",
            "84 ÷ 28,000 = 0.003. Now multiply by 1,000."
          ],
          "solution": "84 ÷ 28,000 = 0.003. 0.003 × 1,000 = 3.0 thefts per 1,000 residents.",
          "after": "Good. Always say what the rate is per, or it means nothing."
        }
      },
      {
        "say": "Next, the clearance rate. A case is cleared by an arrest, or by what the FBI calls exceptional means, such as the suspect having died.",
        "board": {
          "title": "Clearance rate",
          "lines": [
            "rate = cases cleared ÷ cases reported × 100",
            "45 cleared of 180 reported",
            "45 ÷ 180 = 0.25, so 25 percent",
            "Cleared is not the same as convicted"
          ]
        }
      },
      {
        "say": "Clearance rates vary by crime. Murders are cleared far more often than burglaries, since they get more effort and witnesses. Compare like with like."
      },
      {
        "solve": {
          "title": "Your turn: clearance rate",
          "prompt": "A department had 240 reported burglaries. It cleared 36 of them. What was its burglary clearance rate, in percent?",
          "answer": 15,
          "tolerance": 0.1,
          "unit": "percent",
          "hints": [
            "Divide the cleared cases by the reported cases.",
            "36 ÷ 240 = 0.15. Turn that into a percent."
          ],
          "solution": "36 ÷ 240 = 0.15, which is 15 percent.",
          "after": "Right. Notice it says nothing about whether the right people were arrested."
        }
      },
      {
        "say": "Now response time. Dispatchers report the average, but an average can hide a bad tail. Look at five calls with times in minutes: 4, 5, 6, 9 and 31.",
        "board": {
          "title": "Mean versus median",
          "lines": [
            "Times: 4, 5, 6, 9, 31 minutes",
            "Mean = 55 ÷ 5 = 11 minutes",
            "Median = the middle value = 6 minutes",
            "One slow call pulls the mean up"
          ]
        }
      },
      {
        "say": "The median is the middle number once they are in order. It shows a typical call. The mean shows the pull of the worst call. A good report gives both."
      },
      {
        "solve": {
          "title": "Your turn: the median",
          "prompt": "Response times in minutes for seven calls: 3, 12, 4, 6, 5, 40, 7. What is the median?",
          "answer": 6,
          "hints": [
            "Put them in order first.",
            "Order: 3, 4, 5, 6, 7, 12, 40. Pick the middle of the seven."
          ],
          "solution": "In order: 3, 4, 5, 6, 7, 12, 40. The middle value (the 4th of 7) is 6 minutes.",
          "after": "Yes. The 40-minute call would drag a mean up to 11, but the typical call is 6."
        }
      },
      {
        "say": "Last and most important, ask what the number leaves out. A stop rate means little unless you know who could have been stopped.",
        "board": {
          "title": "Questions before you trust a number",
          "lines": [
            "Count or rate? Rate per what?",
            "Who is in the denominator?",
            "Same years, same definitions?",
            "What does it not measure?"
          ]
        }
      },
      {
        "say": "Reported crime is also not all crime. Many crimes are never reported, and police counts reflect where officers look as well as where crime happens."
      },
      {
        "check": {
          "ask": "A report says \"arrests rose 20 percent.\" What is the best first question?",
          "replies": [
            "What changed: crime, patrols or policy?",
            "Who was the chief that year?",
            "How many officers have college degrees?",
            "What is the city's motto?"
          ],
          "right": 0,
          "why": "A rise in arrests can mean more crime, more patrol, or a new policy. The number alone does not say. Always ask what changed."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why is a rate better than a count when comparing two cities?",
          "look": [
            "population",
            "size",
            "per",
            "compare"
          ],
          "model": "Cities differ in size, so a bigger city usually has bigger counts. A rate divides by population, so the two can be compared fairly."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Counts, rates, medians and honest questions. That toolkit will come back in unit three, when you build a brief for a captain."
      }
    ],
    "recap": [
      "A rate per 1,000 divides the count by the population and multiplies by 1,000, so cities of different sizes can be compared.",
      "A clearance rate is cases cleared divided by cases reported; cleared does not mean convicted.",
      "The median shows a typical call; the mean is pulled up by a few very slow ones.",
      "Always ask who is counted, what changed, and what the number leaves out."
    ],
    "words": [
      {
        "term": "rate per 1,000",
        "means": "a count divided by population, times 1,000"
      },
      {
        "term": "clearance rate",
        "means": "the share of reported crimes that police close by arrest or exceptional means"
      },
      {
        "term": "median",
        "means": "the middle value when numbers are put in order"
      },
      {
        "term": "mean",
        "means": "the average: the total divided by the count"
      },
      {
        "term": "denominator",
        "means": "the number you divide by; it sets who is counted"
      }
    ],
    "homework": {
      "deed": "Compute three rates for your own town from public data",
      "how": "1. Find the population of your town or county (the Census QuickFacts page lists it).\n2. Find the count of one crime type for one year from your police department's site or the FBI Crime Data Explorer.\n3. Compute the rate per 1,000 people, and show your arithmetic.\n4. Do it for two more years or a second place, and write two sentences on what the number leaves out.",
      "link": "https://www.census.gov/quickfacts"
    }
  },
  {
    "id": "cj201-8",
    "title": "De-escalation and crisis calls in practice",
    "minutes": 12,
    "goals": [
      "Use time, distance and cover to slow a tense call",
      "Open a conversation with a person in distress",
      "Spot a call that needs a mental-health response"
    ],
    "steps": [
      {
        "say": "Many of an officer's hardest calls are not crimes. A person is scared, drunk, grieving or ill, and an officer's first words can change the call.",
        "board": {
          "title": "CJ 201 · Lesson 8: De-escalation",
          "lines": [
            "Time, distance and cover",
            "The first words you say",
            "Crisis calls",
            "When to call for different help"
          ]
        }
      },
      {
        "say": "De-escalation means using time, space and words to lower the danger. It does not mean doing nothing. It is a skill, taught like any other."
      },
      {
        "say": "The core idea is simple: if nobody is in immediate danger, you often have time. And time is the most useful tool an officer carries.",
        "board": {
          "title": "Time, distance and cover",
          "lines": [
            "Time: slow down; there may be no rush",
            "Distance: more space gives more choices",
            "Cover: something solid between you and a threat",
            "Backup: wait for it when you can"
          ]
        }
      },
      {
        "say": "Contrast that with a fire in progress, or a person being attacked. Then speed matters. The skill is telling which kind of call you are on, quickly."
      },
      {
        "check": {
          "ask": "A man sits on a curb, upset, with no weapon in sight, and shouts at passers-by. No one is in danger. What is the best first move?",
          "replies": [
            "Keep your distance, slow down and speak calmly",
            "Grab his arm so he cannot leave",
            "Order him to calm down, loudly",
            "Drive away and ignore the call"
          ],
          "right": 0,
          "why": "With no immediate danger, time is on the officer's side. Space and a calm voice cost nothing and lower the chance that either of you gets hurt."
        }
      },
      {
        "say": "Words matter. Tell him who you are, say why you are there, show you are listening, and offer choices. People who feel respected often cooperate.",
        "board": {
          "title": "What to say first",
          "lines": [
            "Name yourself: \"Hi, I'm Officer Reyes\"",
            "Say why: \"Neighbors were worried\"",
            "Listen: \"Tell me what happened\"",
            "Offer a choice: \"Would you rather sit or stand?\""
          ]
        }
      },
      {
        "say": "Some phrases backfire. \"Calm down\" almost never calms anyone, and orders like \"you need to\" feel like a fight. Questions and names work better."
      },
      {
        "say": "Now crisis calls. Signs include talking to people who are not there, extreme fear, confusion, or a person saying they want to hurt themselves."
      },
      {
        "say": "Many departments train Crisis Intervention Team officers, a model that began in Memphis in 1988. Some cities send mental-health responders instead."
      },
      {
        "say": "If someone is thinking of suicide, the U.S. line is 988, the Suicide and Crisis Lifeline. Anyone can call or text it at any hour.",
        "board": {
          "title": "Crisis response options",
          "lines": [
            "Officer with crisis training, on scene",
            "Mental-health responders sent in place of police",
            "988: call or text, any hour, in the U.S.",
            "Hospital or crisis center for evaluation"
          ]
        }
      },
      {
        "check": {
          "ask": "A caller says her brother is hearing voices and is frightened but is not threatening anyone. Which response fits best?",
          "replies": [
            "Send help trained for mental-health calls, if available",
            "Send the most heavily armed officers",
            "Tell her to stop calling",
            "Wait until he breaks something"
          ],
          "right": 0,
          "why": "No crime and no threat means a health response may fit best. Trained responders, or crisis-trained officers, give the calmest and safest outcome."
        }
      },
      {
        "say": "Be honest about limits. Some people in crisis have a weapon or endanger others. When someone is at immediate risk, force may still be needed."
      },
      {
        "say": "De-escalation reduces the number of calls that reach that point. It is a safer choice for the public and also for the officer, who goes home unhurt."
      },
      {
        "say": "Come to the staged scene. The tipped chair and the notes on the wall are a house call that went wrong. Work through four moments with me."
      },
      {
        "lab": {
          "title": "A crisis call at the staged scene",
          "at": 1,
          "intro": "Come to the staged scene. A neighbor called about a man shouting in his kitchen. Four choices stand between the officer and a safe ending.",
          "steps": [
            {
              "do": "Study the doorway",
              "ask": "The door is open and the man stands inside, shouting, with empty hands. What is a good first step?",
              "replies": [
                "Stay back, say your name and why you are here",
                "Rush in to take control",
                "Shout that he is under arrest"
              ],
              "right": 0,
              "why": "With empty hands and no threat to others, space and a calm introduction give the officer time. Rushing in raises the chance of a fight."
            },
            {
              "do": "Study the overturned chair",
              "ask": "He shouts, \"Everybody wants to take my stuff!\" What is the better reply?",
              "replies": [
                "Show me your ID",
                "That sounds scary. Tell me what happened tonight",
                "You are paranoid; stop it"
              ],
              "right": 1,
              "why": "Acknowledge the feeling without arguing with it, and invite him to talk. Arguing with fear rarely works."
            },
            {
              "do": "Check the kitchen table",
              "ask": "You see a bottle of prescription pills and an empty glass. His neighbor says he has been low for weeks. What now?",
              "replies": [
                "Ask directly if he is thinking of hurting himself, and request crisis help",
                "Ignore it; it is not a crime",
                "Take the pills and leave"
              ],
              "right": 0,
              "why": "Asking directly about suicide does not plant the idea. It opens the door to help. Crisis responders or medical care may be what he needs."
            },
            {
              "do": "Look at the board",
              "see": "The note reads: \"Ended safely: 25 minutes, no force, man taken to a crisis center by choice.\" Dale says that kind of call is common and almost never makes the news."
            }
          ],
          "record": "In your own words: what does time buy an officer on a crisis call?",
          "after": "No arrest, no force, a safe ending. That is what skill looks like when it works."
        }
      },
      {
        "note": {
          "prompt": "Write down the three words you would most want to hear if you were frightened and a stranger in uniform walked up to you.",
          "example": "I want to hear: I am here to help, take your time, you choose."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the first words",
          "prompt": "A teenager is yelling in a store parking lot and says he will not go home. Write what you would say first, from a safe distance, in plain words.",
          "starter": "Calm down right now. You need to stop yelling and get in the car.",
          "tests": [
            {
              "name": "Three to eight sentences",
              "sentences": [
                3,
                8
              ]
            },
            {
              "name": "Between 30 and 90 words",
              "words": [
                30,
                90
              ]
            },
            {
              "name": "Says who you are",
              "uses": "(I'm|I am|my name is) +(officer|deputy)",
              "flags": "i"
            },
            {
              "name": "Asks at least one question",
              "count": "\\?",
              "min": 1
            },
            {
              "name": "Avoids \"calm down\" and \"you need to\"",
              "lacks": "calm down|you need to|you have to",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with your name and why you are here.",
            "Name what you see, as in \"I can see you're upset\", and ask a question.",
            "Offer a choice, and avoid orders such as \"calm down\"."
          ],
          "solution": "Hi, I'm Officer Reyes. I'm not here to arrest you. I can see you're upset, and I'd like to hear what happened. Can we talk for a minute? I'll stay right here, and you can tell me what you need.",
          "review": "Look for a plain introduction, a calm tone, acknowledgment of feelings, a question, a choice and no commands.",
          "after": "Good. It sounds like a person, and that is what lowers the heat."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Time, space and plain words are tools too. In unit three you go on the job: a whole call from dispatch to paperwork."
      }
    ],
    "recap": [
      "De-escalation uses time, distance, cover and words to lower danger; it is a skill, not doing nothing.",
      "If nobody is in immediate danger, an officer usually has time, and time is the best tool.",
      "Name yourself, say why you are there, listen, offer choices; avoid orders such as \"calm down\".",
      "Mental-health crises may call for crisis-trained officers, trained responders, or 988; real danger can still require force."
    ],
    "words": [
      {
        "term": "de-escalation",
        "means": "using time, space and words to lower the danger of an encounter"
      },
      {
        "term": "cover",
        "means": "something solid that protects an officer from a threat"
      },
      {
        "term": "crisis intervention",
        "means": "training to handle mental-health and addiction calls with care"
      },
      {
        "term": "988",
        "means": "the U.S. Suicide and Crisis Lifeline, by call or text"
      },
      {
        "term": "immediate threat",
        "means": "a danger that is happening now and will not wait"
      }
    ],
    "homework": {
      "deed": "Write and practice three opening lines for tense moments",
      "how": "1. Think of three tense moments from daily life: an angry customer, a roommate fight, a stranger shouting.\n2. For each, write an opening line that names yourself or the problem, shows you are listening, and offers a choice.\n3. Say each aloud twice, and rewrite any line that sounds like a command.\n4. Save the page, and note one real moment this week where you tried one.",
      "link": "https://988lifeline.org"
    }
  },
  {
    "id": "cj201-9",
    "title": "A patrol call, from dispatch to handoff",
    "minutes": 14,
    "goals": [
      "Follow one patrol call through dispatch, contact, decision and paperwork",
      "Write facts, not opinions, in an incident report",
      "Hand an open case to the next shift in a short note"
    ],
    "steps": [
      {
        "say": "Unit three is the job itself. Today you follow one ordinary call from the dispatcher's first words to the handoff note, the way it is really done.",
        "board": {
          "title": "CJ 201 · Lesson 9: One call, start to finish",
          "lines": [
            "The case: a shoplifting call",
            "Dispatch and the call record",
            "Contact, decision and paperwork",
            "The handoff to the next shift"
          ]
        }
      },
      {
        "say": "The case. At 2:40 PM a manager at Fairmont Market, on Alder Street, calls. A man in a green jacket left with unpaid groceries and walked east."
      },
      {
        "say": "The dispatcher types it as she listens. Each fact has its own box, and nothing is left to memory, because the officer will act on what she reads.",
        "board": {
          "title": "The call record",
          "lines": [
            "Time received, address, caller and phone number",
            "Nature: theft, just occurred",
            "Suspect: green jacket, walking east",
            "Priority: routine, nobody hurt"
          ]
        }
      },
      {
        "say": "Most departments log calls in a computer-aided dispatch system, or CAD. Every step is time-stamped: received, sent, on the way, on scene, cleared."
      },
      {
        "check": {
          "ask": "Which detail helps an officer on her way to a theft call the most?",
          "replies": [
            "The suspect's description and direction of travel",
            "The caller's opinion of the suspect",
            "The manager's home address",
            "The price of each item"
          ],
          "right": 0,
          "why": "Description and direction let her look for the person while she drives. The other details matter later, at the scene or in the report."
        }
      },
      {
        "say": "She tells dispatch she is on scene and checks that the place is safe. Her body-worn camera is already recording as she walks in."
      },
      {
        "say": "She asks the manager to say what happened, in order. She asks for the store video, and notes how far the camera's clock is from the real time.",
        "board": {
          "title": "At the scene: what to gather",
          "lines": [
            "Who, what, when, where and how",
            "Witness names and phone numbers",
            "Store video: a copy, with the clock noted",
            "Items taken and their value: $38"
          ]
        }
      },
      {
        "say": "Now a decision. The man is gone and the loss is small, so she takes a report. Had she found him, policy and law might let her warn, cite or arrest."
      },
      {
        "say": "That choice is discretion again, now with a form and a policy behind it. She writes down what she did, and a supervisor can review it later."
      },
      {
        "say": "Then the report. She writes it that shift, while her memory is fresh. It sticks to facts: what she saw, what she was told, and who told her.",
        "board": {
          "title": "The incident report",
          "lines": [
            "Facts in time order, no opinions",
            "Who said what, in quotes if exact",
            "Property list and value",
            "Case number on every page",
            "A supervisor reviews and approves"
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence belongs in the report?",
          "replies": [
            "The suspect is obviously a career thief.",
            "The manager said the man took two bags of groceries at 2:35 PM.",
            "I think the manager is exaggerating the loss.",
            "He looked like he had no job."
          ],
          "right": 1,
          "why": "A report records what was seen and said, and attributes it. Labels and guesses are opinions, and a defense lawyer can use them against the officer."
        }
      },
      {
        "say": "She clears the call with a disposition code, here \"report taken,\" and the CAD record closes. Another call may already be waiting for her."
      },
      {
        "say": "At shift change, the next shift needs to know what is still open. Officers pass it on in a short briefing or written note.",
        "board": {
          "title": "A handoff note",
          "lines": [
            "The case number and the place",
            "What happened, in two sentences",
            "What is done and what is still open",
            "One next step, for a named person or shift"
          ]
        }
      },
      {
        "lab": {
          "title": "Work the call card",
          "at": 0,
          "intro": "Come to the demonstration table. The dispatcher's card for the Fairmont call is laid out. Read it like an officer on the way.",
          "steps": [
            {
              "do": "Read the times",
              "ask": "The card shows: received 2:40, sent 2:42, on scene 2:51. How long from the call to her arrival?",
              "replies": [
                "9 minutes",
                "11 minutes",
                "2 minutes",
                "51 minutes"
              ],
              "right": 1,
              "why": "2:40 to 2:51 is 11 minutes. The gap of 2 minutes between received and sent is the dispatcher's time to find a free car."
            },
            {
              "do": "Compare the statements",
              "ask": "The manager said the man had black hair; the store video shows gray hair. What goes in the report?",
              "replies": [
                "Both: what he said, and what the video shows",
                "Only what the manager said",
                "Only her guess"
              ],
              "right": 0,
              "why": "Report both and label each source. The investigator, not the first officer, decides which fits. Never quietly drop the part that does not match."
            },
            {
              "do": "Check the log",
              "ask": "A second officer arrives and asks who is in charge of the report. Who is it, usually?",
              "replies": [
                "The first officer on scene",
                "Whoever has the most years",
                "The store manager"
              ],
              "right": 0,
              "why": "The first officer on scene usually owns the report unless a supervisor reassigns it. A clear owner keeps facts from being lost."
            },
            {
              "do": "Read the disposition",
              "see": "\"Disposition: RT, report taken. Case number 24-1187. Closed 3:28 PM.\" The whole call took 48 minutes from the first ring."
            }
          ],
          "record": "In your own words: which step of the call is easiest to do badly, and what does it cost?",
          "after": "Notice how much of the job is care and paperwork, not action. That is the part that holds up in court."
        }
      },
      {
        "note": {
          "prompt": "Write one thing a new officer could do wrong at the scene of this call, and how a checklist would stop it.",
          "example": "Forgetting the video's clock. A checklist line: note camera time against real time."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the handoff note",
          "prompt": "The next shift starts at 3:30 PM. Write a short handoff note for the Fairmont Market theft, case 24-1187: what happened, what is done, what is open.",
          "starter": "Went to a store. Nothing much.",
          "tests": [
            {
              "name": "Between 35 and 100 words",
              "words": [
                35,
                100
              ]
            },
            {
              "name": "Three to seven sentences",
              "sentences": [
                3,
                7
              ]
            },
            {
              "name": "Names the place",
              "uses": "Alder|Fairmont",
              "flags": "i"
            },
            {
              "name": "Gives the case number",
              "uses": "24-1187"
            },
            {
              "name": "Mentions the video",
              "uses": "video",
              "flags": "i"
            },
            {
              "name": "Says what is still open or next",
              "uses": "next|still|open|pending|follow",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with the case number and the place.",
            "Say what happened in two sentences, and what you collected.",
            "End with one next step for the next shift."
          ],
          "solution": "Case 24-1187: theft at Fairmont Market, 210 Alder Street, about 2:35 PM. A man in a green jacket left with $38 of groceries and walked east. The manager gave a statement and a copy of the store video, which is logged. Report taken, no suspect yet. Next shift: please review the video for a clear face and call the manager if the man returns.",
          "review": "Look for the case number, place, facts in order, the video, no opinions, and a clear next step.",
          "after": "That is a real handoff: short, factual, and it tells the next person what to do."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "One call, start to finish. Next, the camera that was on the whole time, and who gets to see what it recorded."
      }
    ],
    "recap": [
      "A patrol call runs from the call record to arrival, contact, decision, report and clearing the call, each step time-stamped in CAD.",
      "At the scene an officer collects who, what, when, where and how, and notes witnesses, video and the items taken.",
      "An incident report holds facts in time order and attributes them; opinions and labels do not belong in it.",
      "A handoff note gives the case number, what happened, what is done and one next step for the next shift."
    ],
    "words": [
      {
        "term": "CAD",
        "means": "computer-aided dispatch, the system that logs and time-stamps every call"
      },
      {
        "term": "disposition",
        "means": "the code that says how a call ended, such as report taken"
      },
      {
        "term": "incident report",
        "means": "the written record of what happened and what the officer did"
      },
      {
        "term": "case number",
        "means": "the number that ties every record of one incident together"
      },
      {
        "term": "handoff",
        "means": "passing an open case to the next shift with what they need to know"
      }
    ],
    "homework": {
      "deed": "Write a factual report of one ordinary event, then cut the opinions",
      "how": "1. Pick a small real event from your day (a delivery problem, a lost item, a crowded bus, a broken printer).\n2. Write a report of it: time, place, who said or did what, in order, in plain words.\n3. Underline every opinion or label (rude, obviously, lazy) and rewrite it as a fact or cut it.\n4. Add a two-line handoff note: what is done, what is still open. Keep both pages."
    }
  },
  {
    "id": "cj201-10",
    "title": "Body cameras, records and your right to know",
    "minutes": 13,
    "goals": [
      "Explain how body-camera video is made, kept and logged as evidence",
      "Describe what a public records request is and what may be withheld",
      "Write a clear records request that an agency can act on"
    ],
    "steps": [
      {
        "say": "The camera on the officer's chest ran the whole call. Today: what it records, how video is kept as evidence, and how the public may ask to see it.",
        "board": {
          "title": "CJ 201 · Lesson 10: Cameras and records",
          "lines": [
            "What body-worn cameras record",
            "Video as evidence and its log",
            "Public records requests",
            "Writing a request that works"
          ]
        }
      },
      {
        "say": "Many agencies now issue body-worn cameras. Officers clip them on and record calls and enforcement contacts. Policy and state law set the rules."
      },
      {
        "say": "Policies differ, but they share a shape. An officer turns the camera on at the start of a contact and leaves it on until the contact ends.",
        "board": {
          "title": "A typical camera policy",
          "lines": [
            "On at the start of a call or contact",
            "Stay on until the contact is over",
            "Limits: victims, medical care, restrooms",
            "Any gap is noted, with the reason",
            "Rules differ by agency and by state"
          ]
        }
      },
      {
        "say": "Does it change behavior? Research is mixed: some studies find fewer complaints or less force, others little change. Footage is evidence either way."
      },
      {
        "say": "Video is evidence, so it needs a chain of custody. Files go to secure storage, and the system logs who viewed, copied or shared each one, and when."
      },
      {
        "say": "Officers tag each file with a case number and a category. The category sets how long it is kept. Schedules vary; serious cases are kept longest."
      },
      {
        "check": {
          "ask": "Why does the storage system log who opens each video file?",
          "replies": [
            "To show the video was not altered or misused",
            "To count how many officers like video",
            "To make files load faster",
            "To let anyone download any file"
          ],
          "right": 0,
          "why": "An audit log proves who touched the evidence and when. Without it, a defense lawyer can argue the footage was changed."
        }
      },
      {
        "say": "Now the public's side. Reports and footage are often public records, but each state has its own law. The federal FOIA covers only federal agencies."
      },
      {
        "say": "Take the case. Maria was stopped for a broken taillight on March 3, about 9:15 PM, at Main and 4th Streets. She wants the video of her stop.",
        "board": {
          "title": "Making a records request",
          "lines": [
            "Name the agency, and its records office",
            "Describe the record: date, time, place",
            "Add a case number or names if you know them",
            "Ask for a digital copy",
            "Keep a copy, with the date you sent it"
          ]
        }
      },
      {
        "say": "Agencies must usually answer within a deadline set by state law. They may charge fees for copying or staff time, and large requests can take longer."
      },
      {
        "say": "An agency may also redact or deny. Common reasons: an open investigation, a juvenile, a victim's privacy or medical details. The reply should say why."
      },
      {
        "say": "Compare two requests. A vague one asks for everything. A clear one names the incident so a clerk can find it fast, and there is less to argue about.",
        "board": {
          "title": "Vague versus clear",
          "lines": [
            "Vague: \"Everything the police have on me\"",
            "Clear: \"Body-camera video of my traffic stop",
            "on March 3, about 9:15 PM, Main and 4th Streets\"",
            "Clear requests are faster and harder to deny"
          ]
        }
      },
      {
        "check": {
          "ask": "Which request is most likely to be answered quickly?",
          "replies": [
            "A demand for all records about police",
            "A request for video of a stop, naming the date, time and street",
            "A threat to sue if the video is not sent today",
            "A request with no name or contact details"
          ],
          "right": 1,
          "why": "Clerks answer what they can find. A date, time and place point straight to the file, and polite, specific requests get specific answers."
        }
      },
      {
        "say": "If a request is denied, the letter usually says how to appeal. Many states have an office or a court that reviews denials. Keep every letter."
      },
      {
        "lab": {
          "title": "Chain of custody at the evidence bench",
          "at": 2,
          "intro": "Come to the evidence bench, where Imani logs every bag. A video file is handled the same way, only the log is a computer's.",
          "steps": [
            {
              "do": "Read a bag's label",
              "ask": "A bag's seal is broken and the sign-out line is blank. What does that cost the case?",
              "replies": [
                "Its value as clean evidence",
                "Nothing, since the item is still inside",
                "Only the officer's pay"
              ],
              "right": 0,
              "why": "A gap in the chain lets the defense say the item could have changed. That is why every handoff is signed and dated."
            },
            {
              "do": "Read the file log",
              "ask": "The log shows user \"jlee\" opened a video at 3 AM with no case note. What is the fair first step?",
              "replies": [
                "Ask jlee and the supervisor why, using the log",
                "Delete the file",
                "Assume jlee did something wrong"
              ],
              "right": 0,
              "why": "The log raises a question, not a verdict. A neutral inquiry finds the reason, and the log makes the answer checkable."
            },
            {
              "do": "Read the retention tag",
              "see": "The tag reads \"Traffic stop, no arrest, keep 90 days\". Imani says a stop that ends in a complaint would be flagged to keep it longer, so an old request cannot be met if the file has aged out."
            }
          ],
          "record": "In your own words: why does it help the public, not just the police, when every access is logged?",
          "after": "Logs let anyone check that evidence was not changed. That protects the innocent as much as it helps convict the guilty."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the request",
          "prompt": "Write Maria's request for the body-camera video of her March 3 traffic stop. Be clear, polite and specific, in a short email.",
          "starter": "Give me all your videos now or I will sue.",
          "tests": [
            {
              "name": "Between 50 and 130 words",
              "words": [
                50,
                130
              ]
            },
            {
              "name": "Three to eight sentences",
              "sentences": [
                3,
                8
              ]
            },
            {
              "name": "Says it is a records request",
              "uses": "records request",
              "flags": "i"
            },
            {
              "name": "Gives the date and time",
              "uses": "March 3"
            },
            {
              "name": "Names the street or place",
              "uses": "Main|4th",
              "flags": "i"
            },
            {
              "name": "Asks for a digital copy of body-camera video",
              "uses": "(body[- ]worn|body[- ]camera)[^.]*",
              "flags": "i"
            },
            {
              "name": "No threats or demands",
              "lacks": "\\bsue\\b|\\bdemand|or else",
              "flags": "i"
            }
          ],
          "hints": [
            "Open by saying this is a public records request.",
            "Describe the stop: date, about what time, and where.",
            "Ask for a digital copy, and ask to be told about fees or withheld parts."
          ],
          "solution": "To the Records Custodian: this is a public records request under my state's law. Please send a digital copy of the body-worn camera video of my traffic stop on March 3, at about 9:15 PM, near Main Street and 4th Street. I was the driver. Please tell me about any fees before copying, and tell me if any part is withheld and why. Thank you. Maria Lopez, 555-0142.",
          "review": "Look for a clear subject line or opener, date, time, place, a digital format, a polite tone and a way to reach her.",
          "after": "That request can be filled in a day. A clerk will love you for the date and the street."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why do a camera and a strong log work better together than either one alone?",
          "look": [
            "evidence",
            "log",
            "altered",
            "trust"
          ],
          "model": "The camera records what happened. The log proves the file was not changed and shows who saw it. Together they make footage trustworthy evidence for both sides."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Cameras and records open the work to review. Next: what happens when someone is unhappy with how an officer did their job."
      }
    ],
    "recap": [
      "Body-worn cameras record calls and contacts under policies that set when they are on and off; research on their effect is mixed.",
      "Video is evidence: it needs a case number, a retention tag and a log of every view, copy and share.",
      "Public records laws vary by state; a good request names the agency, the record, the date, time and place, and asks for a digital copy.",
      "Agencies may redact or deny for stated reasons, such as an open investigation, and a denial can usually be appealed."
    ],
    "words": [
      {
        "term": "body-worn camera",
        "means": "a camera an officer wears that records calls and contacts"
      },
      {
        "term": "chain of custody",
        "means": "the log of who held evidence and when, so it can be trusted"
      },
      {
        "term": "retention schedule",
        "means": "the rule for how long a record is kept"
      },
      {
        "term": "public records request",
        "means": "a written request for a government record under state law"
      },
      {
        "term": "redact",
        "means": "to black out parts of a record that the law protects"
      }
    ],
    "homework": {
      "deed": "Draft a public records request for a public police document",
      "how": "1. Find your local police or sheriff's website and look for its records or public information page.\n2. Pick one public document you want (the annual report, the use-of-force policy, or the body-camera policy).\n3. Write a short, polite request naming the document, a digital copy, and your contact details.\n4. If the document is already online, just save the link. If not, send the request. Keep a copy and the date you sent it.",
      "link": "https://www.foia.gov"
    }
  },
  {
    "id": "cj201-11",
    "title": "Complaints, oversight and early warning",
    "minutes": 14,
    "goals": [
      "Trace a citizen complaint from intake to a finding",
      "Say what the standard findings mean",
      "Name the outside checks on a department"
    ],
    "steps": [
      {
        "say": "Every agency needs a way for the public to say, \"That was wrong.\" Today you follow one complaint through the system and see who else watches.",
        "board": {
          "title": "CJ 201 · Lesson 11: Complaints and oversight",
          "lines": [
            "How a complaint is taken",
            "Who investigates",
            "What the findings mean",
            "Checks from outside the department"
          ]
        }
      },
      {
        "say": "The case. Mr. Brooks says an officer was rude on a traffic stop and searched his car without asking. He walks into the station and asks to complain."
      },
      {
        "say": "A good agency takes any complaint, in any form, and never talks the person out of it. The complaint is information, whether it turns out true or not.",
        "board": {
          "title": "Taking the complaint",
          "lines": [
            "In person, by phone, online or by mail",
            "Anonymous and third-party complaints too",
            "Written down and given a number",
            "The person is told what happens next"
          ]
        }
      },
      {
        "say": "Then it is sorted. Minor ones, like rudeness, usually go to the officer's supervisor. Serious ones, like force or a crime, go to internal affairs."
      },
      {
        "say": "Internal affairs, or IA, is a unit that investigates its own department. For serious cases some agencies use an outside investigator instead."
      },
      {
        "check": {
          "ask": "A resident says an officer struck a handcuffed man. Who most likely investigates?",
          "replies": [
            "Internal affairs, or an outside investigator",
            "The officer's friend on the same shift",
            "The records clerk",
            "No one, until a lawsuit is filed"
          ],
          "right": 0,
          "why": "Allegations of force or crime are serious, so they go to a specialized unit or an independent investigator, not the officer's own line supervisor."
        }
      },
      {
        "say": "Investigators gather the complaint, the body-camera video, the reports, and interviews with the complainant, witnesses and the officer."
      },
      {
        "say": "The case ends in a finding. Names vary by agency, but most use four, and the differences are precise. News stories often get them wrong.",
        "board": {
          "title": "Typical findings",
          "lines": [
            "Sustained: it happened and broke policy",
            "Not sustained: not enough evidence either way",
            "Exonerated: it happened, but lawful and within policy",
            "Unfounded: it did not happen",
            "Names vary by agency"
          ]
        }
      },
      {
        "say": "A sustained finding can bring training, a reprimand, suspension or firing. Officers have due-process rights, and appeals are often allowed."
      },
      {
        "say": "Outside the department there are other checks: civilian review boards or auditors, prosecutors, civil lawsuits, and sometimes federal investigations."
      },
      {
        "say": "The U.S. Justice Department can investigate a whole department for a pattern of unconstitutional policing. It targets patterns, not single events.",
        "board": {
          "title": "Who else checks the police",
          "lines": [
            "Civilian review boards or auditors",
            "Prosecutors, for crimes by officers",
            "Courts: civil lawsuits and suppressed evidence",
            "Federal pattern-or-practice investigations",
            "The press and the public"
          ]
        }
      },
      {
        "say": "Many agencies run early intervention systems. They flag officers with several complaints or uses of force so a supervisor can coach them early."
      },
      {
        "check": {
          "ask": "An agency sustains 6 of 40 complaints. What is the fairest reading?",
          "replies": [
            "15 percent were sustained; the number alone does not say how fair the process is",
            "Most complaints are lies",
            "The process must be corrupt",
            "Nothing can be learned"
          ],
          "right": 0,
          "why": "A low sustained share fits several stories: many weak complaints, or a weak process. You need cases, timelines and outside review to know."
        }
      },
      {
        "solve": {
          "title": "Your turn: a sustained rate",
          "prompt": "A department closed 60 complaint cases last year and sustained 9 of them. What percent were sustained?",
          "answer": 15,
          "tolerance": 0.1,
          "unit": "percent",
          "hints": [
            "Divide the sustained cases by the closed cases.",
            "9 ÷ 60 = 0.15. Turn that into a percent."
          ],
          "solution": "9 ÷ 60 = 0.15, which is 15 percent.",
          "after": "Right. Now remember what that number cannot tell you."
        }
      },
      {
        "solve": {
          "title": "Your turn: complaints per 1,000 calls",
          "prompt": "The same department handled 120,000 calls for service and received 48 complaints. How many complaints per 1,000 calls?",
          "answer": 0.4,
          "tolerance": 0.01,
          "unit": "per 1,000 calls",
          "hints": [
            "Divide complaints by calls, then multiply by 1,000.",
            "48 ÷ 120,000 = 0.0004. Times 1,000 is the answer."
          ],
          "solution": "48 ÷ 120,000 = 0.0004. 0.0004 × 1,000 = 0.4 complaints per 1,000 calls.",
          "after": "Good. Rates by calls handled let you compare departments of different sizes."
        }
      },
      {
        "say": "Read the numbers as fairly as in lesson seven. Few complaints can mean good service, or that people do not trust the process enough to file.",
        "board": {
          "title": "Reading complaint numbers",
          "lines": [
            "Filed versus sustained: keep them apart",
            "Few sustained does not prove all were false",
            "Many filed may mean people trust the system",
            "Compare by calls handled, not by totals"
          ]
        }
      },
      {
        "note": {
          "prompt": "Write what you would want to know, as a resident, before deciding to file a complaint about an officer.",
          "example": "Who reads it, how long it takes, whether I will be told the result."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the reply to Mr. Brooks",
          "prompt": "Complaint IA-25-014 has just come in. Write the short letter to Mr. Brooks that thanks him, says what happens next, and promises no result.",
          "starter": "Your complaint is dumb. The officer did nothing wrong.",
          "tests": [
            {
              "name": "Between 60 and 140 words",
              "words": [
                60,
                140
              ]
            },
            {
              "name": "Four to eight sentences",
              "sentences": [
                4,
                8
              ]
            },
            {
              "name": "Gives the complaint number",
              "uses": "IA-25-014"
            },
            {
              "name": "Thanks him",
              "uses": "thank|appreciate",
              "flags": "i"
            },
            {
              "name": "Says the video and reports will be reviewed",
              "uses": "review|investigat",
              "flags": "i"
            },
            {
              "name": "Says when he will hear back",
              "uses": "days|weeks|within",
              "flags": "i"
            },
            {
              "name": "Gives a way to reach the unit",
              "uses": "call|phone|email|contact",
              "flags": "i"
            },
            {
              "name": "Does not judge the outcome in advance",
              "lacks": "guilty|innocent|did nothing wrong|will be fired|you are wrong",
              "flags": "i"
            }
          ],
          "hints": [
            "Thank him and give the complaint number.",
            "Say who will review what (video, reports, interviews).",
            "Give a time frame and a way to reach you, and do not predict the result."
          ],
          "solution": "Dear Mr. Brooks, thank you for contacting us. Your complaint, number IA-25-014, has been received. An investigator will review the body-camera video and the reports, and may call you for an interview. We will write to you with the result within 60 days, or tell you why it needs longer. I cannot say what the outcome will be before the review is done. If you have more to add, please call 555-0142 and give the complaint number.",
          "review": "Look for thanks, the number, what will be reviewed, a time frame, contact details and no promise about the result.",
          "after": "That letter is respectful, specific and fair to everyone, including the officer. That is the whole job."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Complaints, findings and outside checks keep the work honest. Next we use numbers again, this time to help a captain decide where patrols should go."
      }
    ],
    "recap": [
      "A good agency takes any complaint, writes it down with a number, and tells the person what happens next.",
      "Minor complaints go to a supervisor; serious ones go to internal affairs or an outside investigator.",
      "Findings are sustained, not sustained, exonerated or unfounded; each means something precise.",
      "Outside checks include civilian oversight, prosecutors, courts and federal pattern-or-practice reviews; compare complaint numbers by calls handled."
    ],
    "words": [
      {
        "term": "internal affairs",
        "means": "the unit that investigates complaints against its own department"
      },
      {
        "term": "sustained",
        "means": "a finding that the complaint was true and broke policy"
      },
      {
        "term": "exonerated",
        "means": "a finding that it happened but was lawful and within policy"
      },
      {
        "term": "civilian oversight",
        "means": "review of police by people outside the department"
      },
      {
        "term": "early intervention system",
        "means": "a program that flags officers for coaching before problems grow"
      }
    ],
    "homework": {
      "deed": "Find your local agency's complaint process and summarize it",
      "how": "1. Search your local police or sheriff's website for \"complaint,\" \"commendation\" or \"internal affairs.\"\n2. Write a one-page summary: how to file, who investigates, a time frame if one is given, and whether results are shared.\n3. Note whether there is a civilian review board or an auditor, and how to reach it.\n4. Do not file anything. Mark what you could not find. Keep the page."
    }
  },
  {
    "id": "cj201-12",
    "title": "Crime analysis: a one-page brief for the captain",
    "minutes": 14,
    "goals": [
      "Count incidents by place and by time and turn them into shares",
      "Write a one-page brief that states what the data can and cannot show",
      "Keep the analysis about places and patterns, not labels"
    ],
    "steps": [
      {
        "say": "Larger departments employ crime analysts, often civilians, who read reports and calls, spot patterns and write short briefs. Today you write one.",
        "board": {
          "title": "CJ 201 · Lesson 12: The captain's brief",
          "lines": [
            "Count by place and by hour",
            "Turn counts into shares",
            "One page, plain words",
            "Say what the data cannot show"
          ]
        }
      },
      {
        "say": "The case. Captain Doyle asks: \"Car break-ins are up in the east district. Where and when should I put extra patrol on Friday nights?\""
      },
      {
        "say": "Your data: thirteen weeks of reports, 150 thefts from vehicles. Each report is a row in a spreadsheet: date, time, address and type.",
        "board": {
          "title": "The data: 13 weeks, 150 thefts",
          "lines": [
            "Lot A: 54",
            "Lot B: 33",
            "Garage C: 27",
            "All other places: 36"
          ]
        }
      },
      {
        "say": "The tool is a spreadsheet, Excel or Google Sheets. A pivot table, or a COUNTIF formula, counts rows by place or by hour in seconds."
      },
      {
        "check": {
          "ask": "Which spreadsheet step shows how many thefts happened at each lot?",
          "replies": [
            "A pivot table or COUNTIF by address",
            "Sorting the sheet by the date column",
            "Averaging the time column",
            "Hiding the type column"
          ],
          "right": 0,
          "why": "Counting rows by place is a pivot table or a COUNTIF. Sorting does not count, and an average time of day tells you little."
        }
      },
      {
        "say": "Step one is place, step two is time, step three is shares. A count of 54 means little; \"36 percent of all thefts\" shows how concentrated it is."
      },
      {
        "solve": {
          "title": "Your turn: the share at three sites",
          "prompt": "Lot A had 54 thefts, Lot B had 33 and Garage C had 27, out of 150 in all. What percent of the thefts happened at those three sites?",
          "answer": 76,
          "tolerance": 0.5,
          "unit": "percent",
          "hints": [
            "Add the three counts first: 54 + 33 + 27.",
            "114 ÷ 150 = 0.76. Turn that into a percent."
          ],
          "solution": "54 + 33 + 27 = 114. 114 ÷ 150 = 0.76, which is 76 percent.",
          "after": "Three places hold about three quarters of the problem. That is what a hot spot is."
        }
      },
      {
        "say": "Now the hour. You count the same 150 reports by time block. Be ready to say which block holds the most, and by how much.",
        "board": {
          "title": "Thefts by time block",
          "lines": [
            "6 AM to noon: 12",
            "Noon to 6 PM: 30",
            "6 PM to midnight: 72",
            "Midnight to 6 AM: 36"
          ]
        }
      },
      {
        "solve": {
          "title": "Your turn: the busiest block",
          "prompt": "Using the time blocks on the board, 72 of the 150 thefts happened from 6 PM to midnight. What percent is that?",
          "answer": 48,
          "tolerance": 0.5,
          "unit": "percent",
          "hints": [
            "Divide 72 by 150.",
            "72 ÷ 150 = 0.48. Turn that into a percent."
          ],
          "solution": "72 ÷ 150 = 0.48, which is 48 percent.",
          "after": "Almost half in one evening block. That answers the captain's \"when\"."
        }
      },
      {
        "say": "Always state the period. \"150 thefts\" means little; \"150 thefts in 13 weeks\" can be compared with the next quarter or another district."
      },
      {
        "say": "Does extra patrol at hot spots work? Many studies of hot-spot policing find crime falls at the spots, and often does not simply move down the street."
      },
      {
        "say": "Be careful what the data say. Reports show where thefts were found and reported, not every theft. Counts tell you where and when, rarely why."
      },
      {
        "say": "A second trap is labeling. Analyzing places is fair. A list of \"likely offenders\" built from thin data can follow innocent people. Brief the pattern.",
        "board": {
          "title": "Fair and unfair findings",
          "lines": [
            "Fair: \"76% of thefts were at three sites\"",
            "Fair: \"48% happened from 6 PM to midnight\"",
            "Unfair: \"Lot A is run by criminals\"",
            "Unfair: a list of people with no case"
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence belongs in the brief?",
          "replies": [
            "76 percent of reported thefts happened at three sites.",
            "Lot A is run by criminals.",
            "Extra patrol will end the problem.",
            "Teenagers are doing most of it."
          ],
          "right": 0,
          "why": "The first states a counted fact. The others claim causes, offenders or results the data cannot show."
        }
      },
      {
        "say": "The brief is one page. Lead with the answer. Give two or three numbers with dates. Say what you recommend and what the data cannot tell him.",
        "board": {
          "title": "The one-page brief",
          "lines": [
            "Headline: the finding in one sentence",
            "Two or three numbers, with dates",
            "Recommendation, and why",
            "What the data cannot tell us",
            "Where the data came from"
          ]
        }
      },
      {
        "note": {
          "prompt": "Write the one sentence you would put first in the brief if the captain only read that line.",
          "example": "Three sites hold 76% of thefts, mostly from 6 PM to midnight."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the brief",
          "prompt": "Write the captain's brief in one to three short paragraphs from the numbers on the board: the finding, the recommendation and what the data cannot show.",
          "starter": "Crime is bad in the east. Send more cops.",
          "tests": [
            {
              "name": "Between 60 and 150 words",
              "words": [
                60,
                150
              ]
            },
            {
              "name": "One to three paragraphs",
              "paragraphs": [
                1,
                3
              ]
            },
            {
              "name": "States the 76 percent",
              "uses": "76"
            },
            {
              "name": "States the 48 percent",
              "uses": "48"
            },
            {
              "name": "Recommends evening patrol",
              "uses": "Friday|evening|6 PM",
              "flags": "i"
            },
            {
              "name": "Says what the data cannot show",
              "uses": "cannot|can't|does not show|do not show|only counts|limit",
              "flags": "i"
            },
            {
              "name": "No labeling or loaded words",
              "lacks": "criminals|thugs|obviously|scum",
              "flags": "i"
            }
          ],
          "hints": [
            "Lead with the finding: how many thefts, how many at three sites.",
            "Give the evening share and the recommendation.",
            "End with what the data cannot tell the captain."
          ],
          "solution": "Captain, in the last 13 weeks, 150 thefts from vehicles were reported in the east district. Three sites, Lots A and B and Garage C, account for 114 of them (76 percent). Seventy-two (48 percent) happened between 6 PM and midnight.\n\nI recommend extra visible patrol at those sites in the evenings, Fridays included, with a review in four weeks. These counts are not split by day of week, so I will check Fridays next. The data cannot show who is responsible or why these sites, and it counts only reported thefts.",
          "review": "Look for the headline finding, two or three numbers with dates, a recommendation, and a plain statement of limits.",
          "after": "That is a real brief: a captain can act on it in a minute, and nobody is wrongly labeled."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Counting, sharing and warning of limits: that is the analyst's craft. Now unit four, where you carry a project of your own from plan to finish."
      }
    ],
    "recap": [
      "Crime analysts count reports by place and by time in a spreadsheet and turn counts into shares a commander can use.",
      "Hot-spot patrol aims at the few places that hold a large share of incidents; many studies find it helps without simply moving crime.",
      "Data show where and when, rarely why, and reports are only what was found and reported.",
      "A brief leads with the finding, gives a few dated numbers, recommends an action and states what the data cannot show."
    ],
    "words": [
      {
        "term": "crime analyst",
        "means": "a person who studies reports and data to find patterns for command staff"
      },
      {
        "term": "hot spot",
        "means": "a small place that holds a large share of incidents"
      },
      {
        "term": "pivot table",
        "means": "a spreadsheet tool that counts and sums rows by a chosen column"
      },
      {
        "term": "share",
        "means": "a part as a percent of the whole"
      },
      {
        "term": "brief",
        "means": "a short written summary for a decision-maker"
      }
    ],
    "homework": {
      "deed": "Count a small public dataset and write a 3-sentence brief",
      "how": "1. Find a public dataset with dates and places: your city's open data page (police calls or incidents), or a county's. If you cannot find one, invent 40 rows of made-up incidents.\n2. Put it in Excel or Google Sheets and count rows by place and by hour of day with a pivot table or COUNTIF.\n3. Work out the share for the top place and the top time block.\n4. Write a three-sentence brief: the finding, one recommendation, one thing the data cannot show. Keep the sheet and the brief.",
      "link": "https://data.gov"
    }
  },
  {
    "id": "cj201-13",
    "title": "Project: plan a public profile of your police agency",
    "minutes": 13,
    "goals": [
      "Choose the agency that polices where you live",
      "Turn the project into eight questions with named sources",
      "Start a source log that makes every fact checkable"
    ],
    "steps": [
      {
        "say": "For four lessons you build one thing and keep it: a two-page public profile of the agency that polices your home. Every fact is from public sources.",
        "board": {
          "title": "CJ 201 · Lesson 13: Your project",
          "lines": [
            "A public profile of your police agency",
            "Four steps: plan, collect, check, show",
            "Today: choose, ask, name your sources"
          ]
        }
      },
      {
        "say": "This is real work. Analysts, reporters, council staff and engaged residents all do it, and it uses what this class taught."
      },
      {
        "say": "Eight questions give the profile its shape. The first four are about what the agency is and what it says it does.",
        "board": {
          "title": "Questions 1 to 4",
          "lines": [
            "1. Who runs it, and to whom does it answer?",
            "2. How many officers and staff, and what budget?",
            "3. What do its force and camera policies say?",
            "4. What do its crime and call numbers show?"
          ]
        }
      },
      {
        "say": "The last four are the public's side: how to complain, what programs reach the community, how to apply for a job there, and what to ask.",
        "board": {
          "title": "Questions 5 to 8",
          "lines": [
            "5. How does a resident complain or praise?",
            "6. What community programs does it run?",
            "7. How does a person apply to work there?",
            "8. What would I ask at a community meeting?"
          ]
        }
      },
      {
        "say": "First, find the right agency. A city has a police department, an unincorporated area has a sheriff, and a campus may have its own police."
      },
      {
        "say": "Next, a plan: for each question, where the answer probably lives. A plan with sources named gets finished. \"Research the police\" never does.",
        "board": {
          "title": "Where answers live",
          "lines": [
            "The agency website: about, reports, policies",
            "City or county budget documents",
            "Council and oversight board minutes",
            "The state police standards board, often POST",
            "Census QuickFacts, FBI Crime Data Explorer"
          ]
        }
      },
      {
        "say": "Prefer primary sources: the agency's own document, the budget, the data itself. A news story about one is secondary: check it against the original."
      },
      {
        "check": {
          "ask": "Which is a primary source for a department's budget?",
          "replies": [
            "The city's adopted budget document",
            "A neighbor's guess about the budget",
            "A headline about the budget",
            "A social media post about it"
          ],
          "right": 0,
          "why": "The adopted budget is the original. A headline or post may be right, but it is someone else's reading, so go to the document itself."
        }
      },
      {
        "say": "Keep a source log from the first minute. Each row gives the fact, where you found it, the address, the date you looked, and the page.",
        "board": {
          "title": "A source log row",
          "lines": [
            "Fact: 78 sworn officers",
            "Source: annual report, page 6",
            "Address: the link you used",
            "Date seen: the day you looked",
            "Exact words: \"78 sworn officers\""
          ]
        }
      },
      {
        "say": "Pages move and numbers get updated. The date you looked tells a reader which version you saw, and lets you recheck later without guessing."
      },
      {
        "check": {
          "ask": "Why does the source log record the date you looked?",
          "replies": [
            "Pages change or vanish, so the date shows which version you saw",
            "It makes the log longer and more impressive",
            "Agencies require it",
            "So the page cannot be changed later"
          ],
          "right": 0,
          "why": "Websites are edited and reports are replaced. The date and page let anyone find what you saw, or notice what changed since."
        }
      },
      {
        "say": "One more habit: save a copy of each page or PDF you rely on, named with the date. Then you can still show it if the site changes."
      },
      {
        "say": "Be honest about limits. Some answers will not be posted. \"Not found, looked here and here\" is a real result, and a fair profile includes it."
      },
      {
        "say": "Decide what the project will not do: rank individual officers, name private people, or judge guilt. It describes an agency from public sources."
      },
      {
        "lab": {
          "title": "Plan a profile for a sample agency",
          "at": 0,
          "intro": "Come to the demonstration table. A call card and a sample page from the Riverton Police Department are laid out. Plan its profile.",
          "steps": [
            {
              "do": "Read the report's cover",
              "ask": "The card is the Riverton Police Department's own annual report. Is it a primary or a secondary source for its staff size?",
              "replies": [
                "Primary: it is the agency's own document",
                "Secondary: it is a report",
                "Neither: reports are not sources"
              ],
              "right": 0,
              "why": "The agency's own report is the original for its own facts. A news summary of it would be secondary."
            },
            {
              "do": "Read the budget line",
              "ask": "Riverton's police budget appears in the city's budget, not in the department's report. Where do you go for that question?",
              "replies": [
                "The city's adopted budget",
                "The department's welcome page",
                "A friend who works in the city"
              ],
              "right": 0,
              "why": "Use the document that owns the figure. The city sets the budget, so its document is the source."
            },
            {
              "do": "Read the sticky note",
              "ask": "The note says \"complaint form not found.\" What goes in your plan?",
              "replies": [
                "Delete the question; it is not answerable",
                "Write \"none exist\" so the page is tidy",
                "Log \"not found online, date, where I looked\" and ask the PIO"
              ],
              "right": 2,
              "why": "A gap is a result. Say where you looked and on what date, and ask the public information officer before concluding anything."
            },
            {
              "do": "Read the plan",
              "see": "The finished plan reads: eight questions, a source beside each, a folder, a source log with its first row, and a finish-by day for each step."
            }
          ],
          "record": "In your own words: why does naming the source before you search make the work faster?",
          "after": "With a plan you know where to look and when to stop. Without one, you can read for hours and not be done."
        }
      },
      {
        "note": {
          "prompt": "Write the one question you most want your profile to answer, and why it matters to your neighborhood.",
          "example": "How does the department handle crisis calls? A neighbor of mine had one."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write your project plan",
          "prompt": "Write your plan in a short paragraph: the agency, the questions, your sources, how you will treat what you cannot find, and when you will finish each step.",
          "starter": "I will research the police.",
          "tests": [
            {
              "name": "Between 60 and 160 words",
              "words": [
                60,
                160
              ]
            },
            {
              "name": "Four to ten sentences",
              "sentences": [
                4,
                10
              ]
            },
            {
              "name": "Names an agency",
              "uses": "department|sheriff|agency|police",
              "flags": "i"
            },
            {
              "name": "Includes at least three questions",
              "count": "\\?",
              "min": 3
            },
            {
              "name": "Names sources",
              "uses": "website|budget|report|Census|FBI",
              "flags": "i"
            },
            {
              "name": "Says how gaps will be handled",
              "uses": "not found|not posted|cannot find|may not|ask",
              "flags": "i"
            },
            {
              "name": "Gives a schedule",
              "uses": "by (Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)|days|week|Sunday|Saturday",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with the agency and why you chose it.",
            "List three or four questions, each ending in a question mark.",
            "Name your sources, what you will do when you cannot find something, and your dates."
          ],
          "solution": "My project is a public profile of the Riverton Police Department, which polices my town. Who does it report to? How many officers does it have, and what is its budget? What do its use-of-force and camera policies say? What do its call numbers show? I will use its website, the city budget, Census QuickFacts and the FBI Crime Data Explorer. Some items may not be posted, so I will write not found and where I looked, then ask the public information officer. I will collect by Sunday and check by Wednesday.",
          "review": "Look for a named agency, several real questions, named sources, a plan for gaps and dates for each step.",
          "after": "That plan can be finished. Now go and find the first source."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "You have a plan and a log. Next lesson you collect: read the documents, pull the numbers, and ask the agency for what is not posted."
      }
    ],
    "recap": [
      "The project is a two-page public profile of your local police agency, built from eight questions and public sources only.",
      "A plan names the source for each question: the agency's site, the budget, minutes, POST, Census and FBI data.",
      "Primary sources are the original documents; secondary sources are someone's reading of them and need checking.",
      "A source log records the fact, where, the address, the date seen and the page; \"not found\" is a fair, honest result."
    ],
    "words": [
      {
        "term": "primary source",
        "means": "the original document or data, such as the agency's own report"
      },
      {
        "term": "secondary source",
        "means": "a summary or story about the original"
      },
      {
        "term": "source log",
        "means": "a record of each fact, where it came from and when you saw it"
      },
      {
        "term": "PIO",
        "means": "public information officer, who answers questions for an agency"
      },
      {
        "term": "jurisdiction",
        "means": "the area and authority an agency polices"
      }
    ],
    "homework": {
      "deed": "Choose your agency, write the 8-question plan, start a source log",
      "how": "1. Find which agency polices your address (check your city or county website).\n2. Write the eight questions from this lesson, with the likely source beside each.\n3. Make a folder and a source log (a spreadsheet works: fact, source, address, date seen, page).\n4. Log the first fact you can find, with its source. Save the plan and the log; they are your project."
    }
  },
  {
    "id": "cj201-14",
    "title": "Project: collect the public record",
    "minutes": 14,
    "goals": [
      "Read a long policy or report quickly and copy facts exactly",
      "Compute per-person figures from the numbers you find",
      "Ask an agency politely for what is not posted"
    ],
    "steps": [
      {
        "say": "Today you collect. The skill is reading a long document quickly, finding the part you need, and copying the fact exactly, with its page and date.",
        "board": {
          "title": "CJ 201 · Lesson 14: Collect",
          "lines": [
            "Read long documents fast, and accurately",
            "Pull numbers and work out rates",
            "Ask the agency politely",
            "Keep the source log honest"
          ]
        }
      },
      {
        "say": "Policy manuals are long, and agencies often post them as PDFs. Use your viewer's search for words like force, body, complaint and pursuit.",
        "board": {
          "title": "Reading a long document",
          "lines": [
            "Read the table of contents first",
            "Search key words: force, camera, complaint",
            "Read the whole section, not one line",
            "Copy the fact with its page number",
            "Note the document's date or revision"
          ]
        }
      },
      {
        "say": "Start with the table of contents, not page one. In ten minutes you can find where force, cameras and complaints live, and skip the rest."
      },
      {
        "say": "Always read the full section around a search hit. One line out of context can mean the opposite of what the section says."
      },
      {
        "say": "Policies are revised. Note the effective or revised date, so a reader knows which version you read, and not an older or newer one."
      },
      {
        "say": "For numbers, copy from the source table, not from memory. Take the label, the unit and the year. A number with no year or unit cannot be checked."
      },
      {
        "say": "Numbers come in many shapes: counts, percents and rates. Copy the one the source gives, and note which kind it is before you do any arithmetic on it."
      },
      {
        "say": "Then work out per-person figures yourself, as in lesson seven. Officers per 1,000 residents is common: sworn officers over population, times 1,000.",
        "board": {
          "title": "Two figures you can compute",
          "lines": [
            "Officers per 1,000 = officers ÷ people × 1,000",
            "Budget per resident = budget ÷ people",
            "Use the same year and the same source",
            "Show your arithmetic in the log"
          ]
        }
      },
      {
        "solve": {
          "title": "Your turn: officers per 1,000",
          "prompt": "A city of 52,000 people has 78 sworn officers. How many sworn officers per 1,000 residents?",
          "answer": 1.5,
          "tolerance": 0.01,
          "unit": "per 1,000",
          "hints": [
            "Divide 78 by 52,000.",
            "78 ÷ 52,000 = 0.0015. Times 1,000 is the answer."
          ],
          "solution": "78 ÷ 52,000 = 0.0015. 0.0015 × 1,000 = 1.5 sworn officers per 1,000 residents.",
          "after": "Good. Log the arithmetic with the year of both numbers."
        }
      },
      {
        "solve": {
          "title": "Your turn: budget per resident",
          "prompt": "The same city's police budget is $14,300,000. What is that per resident, with 52,000 residents?",
          "answer": 275,
          "tolerance": 1,
          "unit": "dollars",
          "hints": [
            "Divide the budget by the population.",
            "14,300,000 ÷ 52,000. Try dividing both by 1,000 first."
          ],
          "solution": "14,300,000 ÷ 52,000 = 275. The budget is $275 per resident.",
          "after": "Right. A per-resident figure lets a reader compare with another town of a different size."
        }
      },
      {
        "check": {
          "ask": "Which log note is best?",
          "replies": [
            "Officers per 1,000: 1.5 (78 sworn ÷ 52,000 × 1,000); annual report p. 6, Census 2020",
            "Lots of officers for a town this size",
            "About 78, I think",
            "Officers: 78 (from the news)"
          ],
          "right": 0,
          "why": "The good note gives the figure, the arithmetic, both sources, the page and the year. Anyone can check it."
        }
      },
      {
        "say": "What if a document is not posted? Ask. Most agencies have a public information officer, or PIO, or a records office. A polite email usually works.",
        "board": {
          "title": "A polite email to the PIO",
          "lines": [
            "Say who you are and why: a class project",
            "Ask one clear question",
            "Name the document you could not find",
            "Thank them, and say you will cite the answer"
          ]
        }
      },
      {
        "say": "If you phone instead, keep it short, write down the name of the person and the date, and follow up in an email so there is a record."
      },
      {
        "say": "Treat the people at the agency as you would want to be treated. They owe a class project nothing, and a courteous note makes a reply likelier."
      },
      {
        "check": {
          "ask": "The use-of-force policy is not on the website. What is the best first step?",
          "replies": [
            "Email the PIO, asking politely for the policy and where it is posted",
            "Write that the agency has no policy",
            "Guess what it probably says",
            "Post online that the agency is hiding it"
          ],
          "right": 0,
          "why": "Not found online does not mean it does not exist. Asking is fair and quick, and the answer, or a refusal, is itself something you can report."
        }
      },
      {
        "lab": {
          "title": "Fill the source log from sample pages",
          "at": 0,
          "intro": "Come to the demonstration table. Three sample pages from the Riverton report and manual are spread out. Log each fact the way an analyst would.",
          "steps": [
            {
              "do": "Read the staffing page",
              "ask": "The page reads \"Sworn officers: 78. Civilian staff: 24.\" Which number goes under officers when you compute officers per 1,000?",
              "replies": [
                "102, since they all work there",
                "24, the civilians",
                "78: sworn officers hold the arrest power"
              ],
              "right": 2,
              "why": "Sworn officers are the police with arrest power. Civilians are a separate group. If you add them, say that you are counting all staff."
            },
            {
              "do": "Read the manual's page 41",
              "ask": "The page is titled \"Body-Worn Cameras, revised 03/2023.\" What do you log?",
              "replies": [
                "The policy name, revision date, page 41, link and date seen",
                "Just \"has a camera policy\"",
                "The title only"
              ],
              "right": 0,
              "why": "A reader should be able to find the same page. Name, revision, page, link and the date you saw it do that."
            },
            {
              "do": "Read the complaints page",
              "ask": "The report says \"complaints fell 12%\" but gives no counts. What do you log?",
              "replies": [
                "Complaints fell 12 percent",
                "The claim, its page, and \"counts not given; asked PIO\"",
                "Complaints fell a lot"
              ],
              "right": 1,
              "why": "Log the claim as stated with its page, and flag what is missing. A percentage without counts could be a change of 5 or 500."
            }
          ],
          "record": "In your own words: what could go wrong later if you skip the page number and the date?",
          "after": "You would not be able to recheck a number, and a reader could not either. Small habits make work checkable."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why copy each fact exactly, with its page and date, instead of writing what you remember?",
          "look": [
            "exact",
            "page",
            "check",
            "date"
          ],
          "model": "Memory drifts, and documents change. Exact words, a page and a date let you and any reader check the fact against the original later."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "You now know how to read, copy, compute and ask. Next lesson you test what you collected, before anyone else reads it."
      }
    ],
    "recap": [
      "Read a long document by its table of contents and key-word searches, then read the whole section around each hit.",
      "Copy facts exactly with the label, unit, year, page and revision date; never rely on memory.",
      "Compute per-person figures yourself, such as officers per 1,000 and budget per resident, and log the arithmetic.",
      "If a document is not posted, ask the PIO politely; not found online is not the same as does not exist."
    ],
    "words": [
      {
        "term": "sworn officer",
        "means": "an officer with arrest power who has taken an oath"
      },
      {
        "term": "revision date",
        "means": "the date a policy was last changed"
      },
      {
        "term": "per capita",
        "means": "per person; a total divided by the population"
      },
      {
        "term": "excerpt",
        "means": "a short passage copied from a longer document"
      },
      {
        "term": "cite",
        "means": "to name where a fact came from"
      }
    ],
    "homework": {
      "deed": "Collect answers to at least six of your eight questions",
      "how": "1. Using your plan and source log, find answers to at least six of the eight questions.\n2. For each, log the exact fact, the source, the address, the date you looked and the page.\n3. Compute officers per 1,000 and budget per resident if the numbers exist, and show the arithmetic.\n4. If something is not posted, email the PIO with one polite, clear question. Keep the log and a copy of any email.",
      "link": "https://www.census.gov/quickfacts"
    }
  },
  {
    "id": "cj201-15",
    "title": "Project: check, compare and improve",
    "minutes": 13,
    "goals": [
      "Check key numbers against a second source",
      "Compare your agency fairly with similar places",
      "Replace loaded words with fair ones and say what is missing"
    ],
    "steps": [
      {
        "say": "You have a pile of facts. Now you test them, the way an editor or an analyst would before anything goes out with their name on it.",
        "board": {
          "title": "CJ 201 · Lesson 15: Check and improve",
          "lines": [
            "Two sources for the key numbers",
            "Same year, same unit, same definition",
            "Say plainly what is missing",
            "Fair words, not loaded words"
          ]
        }
      },
      {
        "say": "Check one: every key number needs two sources, or one you can trace. If the annual report and the budget disagree, find out why before choosing."
      },
      {
        "say": "Disagreements have dull causes: different years, sworn officers versus all staff, or a budget that also pays for the jail. Write down the cause.",
        "board": {
          "title": "Apples to apples",
          "lines": [
            "Same year for every figure",
            "Same unit: people, dollars, per 1,000",
            "Same definition: sworn or all staff",
            "Same place: city, county or district",
            "If they differ, say which"
          ]
        }
      },
      {
        "check": {
          "ask": "Your agency has 1.5 officers per 1,000 (2024). The only national figure you found is from 2016. What should you do?",
          "replies": [
            "Say the years differ, or find a closer year before comparing",
            "Compare them as if they matched",
            "Drop your own figure",
            "Use whichever number looks better"
          ],
          "right": 0,
          "why": "A fair comparison says what differs. The honest options are a closer year or a clear note that the years do not match."
        }
      },
      {
        "say": "National benchmarks help: the Bureau of Justice Statistics surveys agencies, and the FBI publishes crime data. Compare to similar places."
      },
      {
        "solve": {
          "title": "Your turn: compare with similar towns",
          "prompt": "Three towns of similar size have 1.2, 1.8 and 1.4 officers per 1,000 residents. What is the mean of the three, to two decimal places?",
          "answer": 1.47,
          "tolerance": 0.02,
          "unit": "per 1,000",
          "hints": [
            "Add the three figures first.",
            "1.2 + 1.8 + 1.4 = 4.4. Divide by three."
          ],
          "solution": "1.2 + 1.8 + 1.4 = 4.4. 4.4 ÷ 3 = 1.47 officers per 1,000 on average.",
          "after": "So your 1.5 is close to the middle of similar towns. That is a fair sentence for your profile."
        }
      },
      {
        "say": "Start with your two or three most important numbers. Checking everything equally takes too long; checking the ones that carry your argument pays most."
      },
      {
        "say": "Next, say plainly what is missing. A gap in the public record is a finding, as long as you say where you looked and when.",
        "board": {
          "title": "Say what is missing",
          "lines": [
            "\"Not posted online as of <date>; asked the PIO\"",
            "\"Counts not given, only a percentage\"",
            "\"Policy dated 2019; may be out of date\"",
            "Never fill a gap with a guess",
            "A gap is a finding, if you say so"
          ]
        }
      },
      {
        "say": "When one source gives a percent and another a count, convert so they match before comparing. Two correct numbers can still look like a conflict."
      },
      {
        "say": "Then the words. Describe, do not accuse. \"The policy gives no time limit for complaints\" is fair. \"The department hides complaints\" is unsupported."
      },
      {
        "check": {
          "ask": "Which sentence is fairest for the profile?",
          "replies": [
            "The force policy, revised 2023, tells officers to try de-escalation when feasible (p. 12).",
            "The police here are brutal.",
            "The chief is obviously hiding something.",
            "Everyone in town trusts the department."
          ],
          "right": 0,
          "why": "The fair sentence states a checkable fact with its source and page. The others claim feelings, motives or opinions the sources do not show."
        }
      },
      {
        "say": "Not all sources are equal. A signed agency report outranks a rumor, and a dated, traceable page outranks a screenshot with no source.",
        "board": {
          "title": "Source quality, strongest first",
          "lines": [
            "The original document, dated and traceable",
            "Official data, with its definitions",
            "A news story that cites the original",
            "A post or a screenshot with no source"
          ]
        }
      },
      {
        "say": "Read your draft aloud once. Your ear catches loaded words, vague claims and missing years that your eye slides past on the page."
      },
      {
        "say": "Ask someone else to read the draft: a friend, a parent, a classmate. If they cannot find the main point in thirty seconds, the page needs work."
      },
      {
        "lab": {
          "title": "Weigh the evidence at the bench",
          "at": 2,
          "intro": "Come to the evidence bench. Imani has sorted three claims about Riverton by how they were found. Rank each one's strength.",
          "steps": [
            {
              "do": "Read claim 1",
              "ask": "Claim 1: \"78 sworn officers,\" from the annual report, page 6, dated this year. How strong is it?",
              "replies": [
                "Weak: it is only one number",
                "Strong: an original, dated and traceable",
                "Worthless: reports are biased"
              ],
              "right": 1,
              "why": "An original document from the agency, dated and with a page, is strong. You would still check it against a second source for a key number."
            },
            {
              "do": "Read claim 2",
              "ask": "Claim 2: \"The department fired six officers last year,\" from a social post with no link. How strong is it?",
              "replies": [
                "Strong, because it is specific",
                "Strong, because many people shared it",
                "Weak: no source can be traced"
              ],
              "right": 2,
              "why": "A specific number is not the same as a sourced one. Without a traceable source it cannot go in the profile until you check it."
            },
            {
              "do": "Read claim 3",
              "ask": "Claim 3: a news story cites the budget as $14.3 million and links the budget page. What do you do?",
              "replies": [
                "Click through and use the budget page itself",
                "Copy the story's number",
                "Ignore it because it is the press"
              ],
              "right": 0,
              "why": "A story that cites its source is a good lead. Go to the original, confirm it, and cite the original."
            }
          ],
          "record": "In your own words: what makes one source stronger than another?",
          "after": "Original, dated, traceable and checkable. That is the whole ranking."
        }
      },
      {
        "note": {
          "prompt": "List the two weakest points in your draft that you will fix first, and how.",
          "example": "The complaint section has one source. I will email the PIO to confirm."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Check, compare, fix, and say what is missing. Next lesson you finish the profile and show it to someone."
      }
    ],
    "recap": [
      "A key number should rest on two sources, or on one you can trace; when sources differ, find the cause and write it down.",
      "Compare apples to apples: the same year, unit, definition and place, and similar places for benchmarks.",
      "Say plainly what is missing and where you looked; a gap is a finding, and a guess is not.",
      "Use fair, checkable sentences with a source and page; rank sources by original, dated and traceable."
    ],
    "words": [
      {
        "term": "benchmark",
        "means": "a standard figure to compare your number against"
      },
      {
        "term": "mean",
        "means": "the average: the total divided by how many numbers"
      },
      {
        "term": "loaded word",
        "means": "a word that carries a judgment the facts do not show"
      },
      {
        "term": "traceable",
        "means": "able to be followed back to the original"
      },
      {
        "term": "definition",
        "means": "exactly what a number counts, such as sworn officers only"
      }
    ],
    "homework": {
      "deed": "Verify your three key numbers and revise your draft",
      "how": "1. Pick the three most important numbers in your draft (staff, budget and one crime or call figure).\n2. Confirm each with a second source, or write why you cannot. If they differ, note the cause.\n3. Add a \"What I could not find\" box, with the date and where you looked.\n4. Swap loaded words for fair ones, ask one person to read the draft, and write a list of the changes you made.",
      "link": "https://bjs.ojp.gov"
    }
  },
  {
    "id": "cj201-16",
    "title": "Project: finish it, show it, and go further",
    "minutes": 14,
    "goals": [
      "Finish a clear two-page profile that others can check",
      "Describe the project on a résumé and in a 30-second interview story",
      "Choose a next step toward policing or public service"
    ],
    "steps": [
      {
        "say": "Today you finish. The product is a two-page profile, plain and checked, that a council member or a neighbor could read in five minutes.",
        "board": {
          "title": "CJ 201 · Lesson 16: Finish and show",
          "lines": [
            "The two-page profile",
            "Show it to a real person",
            "Name it on a résumé",
            "Tell it in thirty seconds"
          ]
        }
      },
      {
        "say": "Put a three-sentence summary at the top. Busy readers read the top. Then give the sections in the order of your eight questions.",
        "board": {
          "title": "The two-page profile",
          "lines": [
            "Top: a three-sentence summary",
            "Page 1: who runs it, its size and budget",
            "Page 1: what its policies say, with page numbers",
            "Page 2: what the numbers show, with years",
            "End: what I could not find, and my sources"
          ]
        }
      },
      {
        "say": "Add a short list of questions a resident could ask at a community meeting. Make them open and fair, never accusations."
      },
      {
        "check": {
          "ask": "Which is a good question for a community meeting?",
          "replies": [
            "How does the department decide when to send mental-health responders instead of officers?",
            "Why does the department lie to us?",
            "When will the chief finally resign?",
            "Is everyone here too scared to answer?"
          ],
          "right": 0,
          "why": "A good question is open, specific and answerable. It asks how and why, so the answer teaches both sides something."
        }
      },
      {
        "say": "Now show it. Send it to a family member, a teacher or a neighbor, and ask what was unclear. Or watch a public meeting and listen for your questions."
      },
      {
        "say": "Many agencies run free citizen academies, and many allow ride-alongs with an application and a waiver. Ask the PIO. Never turn up unannounced."
      },
      {
        "say": "Now name the work for a résumé. A good bullet starts with a verb, says what you did and with what, and gives a scale or result.",
        "board": {
          "title": "A résumé bullet",
          "lines": [
            "Researched and wrote a two-page public profile of",
            "[City] Police Department using six public sources",
            "Computed per-resident rates and checked them twice",
            "Cited every fact, and listed what was not public"
          ]
        }
      },
      {
        "check": {
          "ask": "Which bullet is strongest?",
          "replies": [
            "Wrote a two-page profile of my city's police agency from six cited public sources",
            "Passionate about policing and public safety",
            "Hard worker with strong people skills",
            "Interested in police stuff"
          ],
          "right": 0,
          "why": "The strong bullet starts with a verb and states what, how and with what. The others are claims with nothing behind them."
        }
      },
      {
        "say": "In an interview, tell the project in three beats: the question, what you did, what you learned. Keep it near thirty seconds and rehearse once.",
        "board": {
          "title": "The 30-second story",
          "lines": [
            "The question I asked",
            "What I did: sources, numbers, checks",
            "What I found, with one number",
            "What I got wrong, and how I fixed it",
            "What I would do next"
          ]
        }
      },
      {
        "say": "Mention one thing you got wrong and fixed. It shows you check your work, and in a job that ends up in court, that is exactly what an employer wants."
      },
      {
        "say": "Next steps are many: CJ 202 on courts, CJ 203 on corrections, CJ 301 on criminology, a community group, or a law-enforcement Explorer program."
      },
      {
        "say": "Or apply what you learned about hiring: reread a real job posting and note its steps. Now you know how to look at an agency before you join it."
      },
      {
        "say": "And whatever you choose, keep the profile and the source log. Update it every year or two. A document that stays checked is worth more than a new one."
      },
      {
        "code": {
          "kind": "write",
          "title": "Write your thirty-second story",
          "prompt": "Write what you would say in an interview about your profile project: the question, what you did, one number you found, one thing you got wrong and fixed, and what is next.",
          "starter": "I like cops.",
          "tests": [
            {
              "name": "Between 60 and 150 words",
              "words": [
                60,
                150
              ]
            },
            {
              "name": "Four to ten sentences",
              "sentences": [
                4,
                10
              ]
            },
            {
              "name": "Mentions public sources",
              "uses": "public|source",
              "flags": "i"
            },
            {
              "name": "Includes a number",
              "uses": "\\d"
            },
            {
              "name": "Says what you got wrong or fixed",
              "uses": "wrong|mistake|fixed|corrected",
              "flags": "i"
            },
            {
              "name": "Says what is next",
              "uses": "next|want to|plan to",
              "flags": "i"
            },
            {
              "name": "Avoids empty claims",
              "lacks": "passionate|hard worker|team player",
              "flags": "i"
            }
          ],
          "hints": [
            "Start with the question you asked and what you did.",
            "Give one real number and how you checked it.",
            "Name one mistake you fixed, and end with what you will do next."
          ],
          "solution": "I wrote a two-page public profile of my city's police department. I used the annual report, the policy manual, the city budget and public crime data, and I logged every source with a date. I found 1.5 officers per 1,000 residents and checked it against a second source. Early on I mixed up sworn officers with all staff, and I fixed it. I also wrote down what I could not find, such as how long complaints take. Next I want to ask about crisis calls at a public meeting.",
          "review": "Look for the question, the method, one real number, a real mistake fixed, and a next step, with no empty claims.",
          "after": "That story is short, specific and honest, and an interviewer will remember it."
        }
      },
      {
        "explain": {
          "ask": "In your own words: what makes a project like this credible to a stranger?",
          "look": [
            "source",
            "checked",
            "dated",
            "limits"
          ],
          "model": "A stranger trusts it when every fact has a source and a date, key numbers are checked twice, the wording is fair, and it says plainly what could not be found."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "That is the class. You studied how policing works, and then you looked at your own agency with care. Next, the courts."
      }
    ],
    "recap": [
      "The finished product is a two-page profile with a three-sentence summary, cited facts with years, fair wording, and a box of what could not be found.",
      "Show it to a real person, ask what was unclear, and prepare fair, open questions for a community meeting.",
      "A résumé bullet starts with a verb and states what you did, with what, and at what scale.",
      "Tell the project in thirty seconds: the question, what you did, what you found, one mistake fixed, and what is next."
    ],
    "words": [
      {
        "term": "summary",
        "means": "a short statement of the main finding at the top of a document"
      },
      {
        "term": "citizen academy",
        "means": "a free program that teaches residents how a police agency works"
      },
      {
        "term": "ride-along",
        "means": "a supervised program in which a resident rides with an officer"
      },
      {
        "term": "portfolio",
        "means": "a collection of your work you can show"
      },
      {
        "term": "credible",
        "means": "believable because the facts can be checked"
      }
    ],
    "homework": {
      "deed": "Finish the profile, show it to one person, and write a résumé line",
      "how": "1. Assemble the two pages: summary, the eight sections, a \"what I could not find\" box and a source list.\n2. Show it to one person (family, a teacher, a neighbor) and write down one thing they found unclear, then fix it.\n3. Write a résumé bullet and practice your thirty-second story aloud once.\n4. Optional: ask the PIO about the citizen academy or a ride-along. Keep the final profile and the log."
    }
  },
];

export const EXAM = [
  {
    ask: 'A 1840s city officer owes his job to a ward boss and ignores the boss\'s friends\' crimes. Which era is this?',
    replies: ['The community era', 'The reform era', 'The political era', 'The homeland security era'],
    right: 2,
    why: 'In the political era, party bosses controlled hiring and conduct. Reformers later pushed for training, civil service and rules.',
  },
  {
    ask: 'A department begins training officers in college-level methods, hiring by exam and fast response by radio and patrol car. Which era does this describe?',
    replies: ['The reform era', 'The political era', 'The colonial watch', 'The community era'],
    right: 0,
    why: 'Professionalism, civil service, a chain of command and fast response by car and radio are the reform era\'s marks, tied to figures like August Vollmer.',
  },
  {
    ask: 'A theft is reported at a farm on a county road, outside any city limits. Which agency most likely takes it?',
    replies: ['A city police department', 'The FBI', 'The Secret Service', 'The county sheriff'],
    right: 3,
    why: 'Outside city limits the county sheriff is the usual main law enforcement. City police have jurisdiction inside their own city.',
  },
  {
    ask: 'Kansas City\'s preventive patrol study found that changing the level of random patrol made little difference to crime. What did later work suggest?',
    replies: ['Patrol has no effect at all', 'Patrol aimed at hot spots can help more than random driving', 'More random patrol always works', 'Only arrests matter'],
    right: 1,
    why: 'Random preventive patrol was a weak tool, but studies of aiming patrol at small high-crime places generally found reductions there.',
  },
  {
    ask: 'An officer gives a courteous driver a warning instead of a ticket for the same violation he cited another driver for last week. What is the key question about this choice?',
    replies: ['Whether it is discretion applied the same way to everyone', 'Whether officers have any discretion', 'Whether warnings are illegal', 'Whether the driver was polite'],
    right: 0,
    why: 'Discretion is lawful and unavoidable. The concern is whether it is used consistently and fairly, not whether it exists.',
  },
  {
    ask: 'Which pair is two parts of procedural justice?',
    replies: ['Speed and force', 'Rank and uniform', 'Voice and respect', 'Arrests and citations'],
    right: 2,
    why: 'Procedural justice has four parts: voice, neutrality, respect and trustworthiness. People judge police by how they are treated, not only by outcomes.',
  },
  {
    ask: 'An officer shoots a fleeing, unarmed suspect who posed no threat to anyone, only to stop his escape. Which case speaks directly to this?',
    replies: ['Graham v. Connor', 'Tennessee v. Garner', 'Miranda v. Arizona', 'Gideon v. Wainwright'],
    right: 1,
    why: 'Garner limits deadly force against a fleeing suspect to cases of probable cause of a significant threat of death or serious injury.',
  },
  {
    ask: 'Under Graham v. Connor, how is a use of force judged?',
    replies: ['By how badly the suspect was hurt', 'By what the officer\'s supervisor prefers', 'By hindsight and all later facts', 'As objectively reasonable, from the officer\'s view at the scene'],
    right: 3,
    why: 'Graham asks for objective reasonableness, looking at crime severity, immediate threat and resistance or flight, as a reasonable officer would see it then.',
  },
  {
    ask: 'Three calls come in at once: a crash with a trapped driver, a noise complaint happening now, and a bike stolen yesterday. How should a dispatcher rank them?',
    replies: ['Noise, bike, crash', 'Bike, crash, noise', 'Crash, noise, bike', 'In the order they arrived'],
    right: 2,
    why: 'Calls are ranked by risk to life and whether it is happening now: the trapped driver first, then the ongoing noise, and the past theft last.',
  },
  {
    ask: 'After the academy, a new officer rides with an experienced officer who teaches and grades them. What is that program called?',
    replies: ['Roll call', 'A civilian review board', 'Probable cause', 'Field training'],
    right: 3,
    why: 'Field training, led by a field training officer, is the supervised stretch of on-the-job learning before an officer works alone.',
  },
  {
    "ask": "An officer sees a woman standing on a corner at noon, doing nothing else. The area has had thefts. Which statement is correct?",
    "replies": [
      "She may be stopped because thefts happened nearby",
      "A place alone is thin; a stop needs specific facts about her",
      "She may be stopped because she is standing still",
      "She may be searched since the area is high-crime"
    ],
    "right": 1,
    "why": "Reasonable suspicion needs specific facts about this person. A location or standing still is not enough, and a search needs its own basis."
  },
  {
    "ask": "A suspect sits in a locked interview room, and a detective starts asking about a burglary. What must come first?",
    "replies": [
      "Nothing; he is in a room, not under arrest",
      "The judge's approval",
      "A signed confession",
      "Miranda warnings"
    ],
    "right": 3,
    "why": "A locked room is custody and the questions are interrogation, so both Miranda triggers are present. Warnings must come before questioning."
  },
  {
    "ask": "An officer finishes writing a speeding ticket. With no new facts, she holds the driver eight more minutes to wait for a drug dog. What is the problem?",
    "replies": [
      "The stop was extended past its job without new suspicion",
      "Nothing: drug dogs are always allowed",
      "A ticket cannot be written at night",
      "The driver must be arrested first"
    ],
    "right": 0,
    "why": "Rodriguez v. United States held that a stop may last only as long as its traffic job unless new reasonable suspicion arises."
  },
  {
    "ask": "Town A had 60 robberies and 20,000 people. Town B had 90 robberies and 50,000 people. Which has the higher rate per 1,000?",
    "replies": [
      "Town B, because it had more robberies",
      "Town A, at 3.0 against 1.8",
      "They are equal",
      "Town B, because it is larger"
    ],
    "right": 1,
    "why": "A: 60 ÷ 20,000 × 1,000 = 3.0. B: 90 ÷ 50,000 × 1,000 = 1.8. Counts mislead when places differ in size."
  },
  {
    "ask": "A man sits on a curb, upset and talking loudly, with nothing in his hands and no one in danger. What is the best first move?",
    "replies": [
      "Take his arm so he cannot leave",
      "Tell him loudly to calm down",
      "Keep distance, slow down, introduce yourself and ask what happened",
      "Leave until he breaks something"
    ],
    "right": 2,
    "why": "With no immediate danger, time and space are tools. A calm introduction and a question lower the heat; orders and grabbing raise it."
  },
  {
    "ask": "Which records request is most likely to be answered quickly?",
    "replies": [
      "A request for body-camera video of one stop, with the date, time and street",
      "A demand for everything police have",
      "A threat to sue if no reply by tomorrow",
      "A request with no name or way to reply"
    ],
    "right": 0,
    "why": "Clerks fill what they can find. A date, time and place point to the file, and a polite, specific request gets a specific answer."
  },
  {
    "ask": "A complaint finding reads \"exonerated.\" What does that mean?",
    "replies": [
      "The officer was fired",
      "The complaint was false",
      "It happened, and it was lawful and within policy",
      "There is not enough evidence either way"
    ],
    "right": 2,
    "why": "Exonerated means the events happened but were lawful and within policy. Unfounded means it did not happen; not sustained means too little evidence."
  },
  {
    "ask": "An analyst finds 114 of 150 thefts happened at three sites. What is the share, and what does it show?",
    "replies": [
      "24 percent, a small problem",
      "76 percent, proof those sites are run by thieves",
      "114 percent, a mistake",
      "76 percent, a concentration at three places"
    ],
    "right": 3,
    "why": "114 ÷ 150 = 0.76. It shows concentration by place. It does not show who is responsible or why, and the brief should say so."
  },
  {
    "ask": "You cannot find a department's use-of-force policy online. Which entry is most honest?",
    "replies": [
      "Not found online as of today's date; asked the PIO",
      "The department has no such policy",
      "It probably says officers may use any force",
      "The department is hiding it"
    ],
    "right": 0,
    "why": "A gap in what is posted is a finding if you say where you looked and when. Do not turn it into a claim about the agency."
  },
  {
    "ask": "Which comparison of two towns' police staffing is fair?",
    "replies": [
      "Raw counts of officers in each town",
      "The number of officers per 1,000 residents, from the same year",
      "This year's figure for one and a ten-year-old figure for the other",
      "All staff in one town against sworn officers in the other"
    ],
    "right": 1,
    "why": "A fair comparison uses the same unit, year and definition. Per-1,000 rates from the same year account for the difference in size."
  },
];
