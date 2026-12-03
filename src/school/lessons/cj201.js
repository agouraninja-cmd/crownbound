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
];
