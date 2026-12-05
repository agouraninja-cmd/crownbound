// CJ 301 — Criminology. Professor Renata Ostrowski, the Crime Scene Room (the
// Agora, Highstrand Commons). Measuring crime, the theories of why it happens,
// its patterns by place, age and opportunity, and prevention judged by evidence.
// Stations: 0 the demonstration table (the two ledgers, the case card, the
// results table), 1 the staged scene (Dale; read as a ground-floor apartment),
// 2 the evidence bench (Imani: three program reports). The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cj301-1',
    title: 'Measuring crime: reports and surveys',
    minutes: 13,
    goals: [
      'Explain why every crime statistic undercounts and what the dark figure is',
      'Compare what police reports and victim surveys each can and cannot see',
      'Work out what share of a crime reached the police',
    ],
    steps: [
      {
        say: 'Welcome to Criminology, the science of crime. Science starts with measurement, so we start there. In CJ 101 you met two sources. Today we test them.',
        board: {
          title: 'CJ 301 · Lesson 1: Measuring crime',
          lines: [
            'Crime is counted only after it is noticed and reported',
            'Police data: the FBI and NIBRS',
            'Victim surveys: the NCVS',
            'The dark figure of crime',
          ],
        },
      },
      { say: 'Crime is not like temperature. Nobody can read it off a dial. Every number is a count of what someone noticed, reported and wrote down.' },
      {
        say: 'Think of a funnel. Crimes happen. Some are noticed. Some of those are reported. Some of those are recorded. Only the end of the funnel is counted.',
        board: {
          title: 'The funnel',
          lines: [
            'Crime happens',
            '  → someone notices it',
            '  → someone reports it to the police',
            '  → police record it as a crime',
            '  → it is counted in the statistics',
          ],
        },
      },
      { say: 'Why do victims not report? The loss seemed small, they feared the offender, they thought police could not help, or the offender was someone they knew.' },
      { say: 'Police data comes from the FBI, which gathers it from agencies that choose to send it. Since 2021 the FBI collects it only in the newer NIBRS format.' },
      {
        say: 'The old system had a hierarchy rule: if an incident held several crimes, only the most serious counted. NIBRS records every offense, with details.',
        board: {
          title: 'Old summary system vs NIBRS',
          lines: [
            'Old: one incident counted once, by its most serious crime',
            'NIBRS: up to 10 offenses an incident',
            'NIBRS adds: victim, offender, weapon, place, time',
            'The switch left gaps in coverage; compare years with care',
          ],
        },
      },
      {
        check: {
          ask: 'A man is beaten and robbed in one incident. Under the old hierarchy rule, what was counted?',
          replies: [
            'Both the assault and the robbery',
            'Only the robbery, the more serious',
            'Only the assault',
            'Neither, until there was a conviction',
          ],
          right: 1,
          why: 'The hierarchy rule counted only the most serious offense in an incident, so robbery counted and the assault did not. NIBRS counts both.',
        },
      },
      { say: 'The second source goes around the police. The NCVS asks a national sample of households, ages 12 and up, what happened and whether police were told.' },
      { say: 'The Census Bureau does the interviews for the Justice Department. It can tell us about crimes the police never heard of. That is its great strength.' },
      {
        say: 'Neither source sees everything. Each has blind spots.',
        board: {
          title: 'What each can and cannot see',
          lines: [
            'POLICE DATA sees: crimes reported or found; arrests',
            '  misses: crimes no one reports',
            'NCVS sees: unreported crime, reasons, victim traits',
            '  misses: murder, children under 12, businesses, drug use',
            'Neither sees: people not in a household sample (homeless)',
          ],
        },
      },
      { say: 'When they disagree on a level, the survey usually finds more crime. A better check is the trend: over long periods the two often move together.' },
      { say: 'Murder is the best counted, because a body is hard to hide and death records back up the police. It is the gold-standard measure of violence.' },
      { say: 'Self-report surveys ask people what they have done. Every source has its own bias, so researchers triangulate: they use several and compare.' },
      {
        check: {
          ask: 'A county wants to know how often residents are victimized and never call the police. Which source fits best?',
          replies: [
            'Arrest records',
            'The sheriff\'s count of calls',
            'A local victim survey',
            'Court dockets',
          ],
          right: 2,
          why: 'Only a survey of residents can reach crimes that never came to the police. The other three begin with police or court contact.',
        },
      },
      { say: 'Crime that is never counted has a name: the dark figure. Come to the table and compare the two ledgers.' },
      {
        lab: {
          title: 'The police ledger and the survey cards',
          at: 0,
          intro: 'Come over to the demonstration table. On the left, a police ledger. On the right, a stack of survey cards. Decide where each event appears.',
          steps: [
            {
              do: 'Look at the two records',
              see: 'The ledger lists reports with an offense and a date. The survey cards each hold one person\'s answers: what happened to you in the last six months, and did you tell the police?',
            },
            {
              do: 'Check a stolen bike',
              ask: 'A teenager has a bike stolen from her yard. She tells her parents but never calls the police. Where does it appear?',
              replies: [
                'Both the ledger and the survey',
                'Only the ledger',
                'Only the survey, if her household is sampled and tells the interviewer',
                'Neither: a bike is too small to count',
              ],
              right: 2,
              why: 'It never reached the police, so it is not in the ledger. If her household is in the survey sample, a card can record it. This is exactly the dark figure.',
            },
            {
              do: 'Check a store theft',
              ask: 'A clerk calls police about a shoplifter, who is arrested. Where does it appear?',
              replies: [
                'Only the survey, because the victim is a person',
                'Only the ledger, since the survey asks about people and households, not businesses',
                'Both',
              ],
              right: 1,
              why: 'The police recorded it. The household survey does not cover crimes against businesses, so it is in the ledger only.',
            },
            {
              do: 'Check a homicide',
              ask: 'A person is killed. Where does it appear?',
              replies: [
                'The police ledger. The survey cannot interview the victim.',
                'Both',
                'The survey only',
              ],
              right: 0,
              why: 'The victim cannot answer a survey. Homicide comes from police and death records, which is one reason it is the best-counted violent crime.',
            },
          ],
          record: 'In your own words: why do researchers use both sources instead of choosing one?',
          after: 'Good. Two imperfect instruments that miss different things beat one instrument trusted blindly.',
        },
      },
      {
        solve: {
          title: 'How much reaches the police?',
          prompt: 'In a city, police recorded 360 burglaries last year. A victim survey estimated that 960 burglaries actually happened. What percent of burglaries were recorded by police?',
          answer: 37.5,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide what police recorded by what happened.',
            '360 ÷ 960 = 0.375. Turn it into a percent.',
          ],
          solution: '360 ÷ 960 = 0.375, so 37.5 percent. The other 600 burglaries, 62.5 percent, are the dark figure for this crime.',
          after: 'Under two in five reached police. The dark figure is larger than the number we can see.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the crime rate in police data not simply the amount of crime?',
          look: ['report', 'record', 'unreported', 'police', 'count', 'dark figure'],
          model: 'Police data counts only crime that is noticed, reported and recorded. Many crimes are never reported, so the number reflects crime plus how much of it comes to police. A survey can reach some unreported crime.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: not how much crime there is, but why. The theories of why people offend.' },
    ],
    recap: [
      'Every crime statistic is a count of what was noticed, reported and recorded, so it undercounts. The gap is the dark figure.',
      'Police data now comes in NIBRS, which records each offense and its details. The old summary system counted only the most serious.',
      'The NCVS reaches unreported crime but misses murder, businesses, children under 12 and people outside households.',
      'Researchers use several sources and compare trends, since each one has blind spots.',
    ],
    words: [
      { term: 'dark figure of crime', means: 'crime that happens but is not reported or recorded' },
      { term: 'NIBRS', means: 'the FBI\'s detailed incident-based reporting system, in use since 2021' },
      { term: 'NCVS', means: 'the National Crime Victimization Survey, a national survey of victims' },
      { term: 'hierarchy rule', means: 'the old rule of counting only the most serious crime in an incident' },
      { term: 'self-report survey', means: 'a survey asking people about crimes they have committed' },
      { term: 'triangulation', means: 'using several sources to check one another' },
    ],
    homework: {
      deed: 'Compare your city\'s police data with national survey results',
      how: 'Look for your local police department\'s crime dashboard or annual report, and the Bureau of Justice Statistics\' NCVS summary. Write down one number from each, what each counts, and one thing each cannot tell you. Do the two sources agree on direction?',
      link: 'https://bjs.ojp.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cj301-2',
    title: 'Theories of why crime happens',
    minutes: 14,
    goals: [
      'Say what a theory is for and how it is tested',
      'Explain strain, control and learning theories in plain words',
      'Apply each theory to a case and suggest what it would try',
    ],
    steps: [
      {
        say: 'Why does someone break the law? People have asked for centuries. A theory is a tested explanation, and criminology has several, each with evidence.',
        board: {
          title: 'CJ 301 · Lesson 2: Why crime happens',
          lines: [
            'A theory explains and predicts, and can be wrong',
            'Strain: blocked goals',
            'Control: weak bonds',
            'Learning: taught by others',
          ],
        },
      },
      { say: 'A good theory does two things. It explains what we see, and it predicts something we can check. If it never could be wrong, it is not science.' },
      { say: 'The oldest idea is choice. In the 1700s Cesare Beccaria argued people weigh costs and rewards, so punishment should be certain, swift and fair.' },
      { say: 'That idea still matters, but it leaves a question: why do people who face the same penalties act so differently?' },
      {
        say: 'Now the sociological theories. Strain theory begins with Robert Merton in 1938. Society sets goals for all, like success, but gives unequal means.',
        board: {
          title: 'Strain theory',
          lines: [
            'Goals: success, money, status. Means: school, jobs',
            'When the means are blocked, strain builds',
            'One response: reach the goal by illegal means',
            'Agnew: strain also from abuse, loss, bullying',
          ],
        },
      },
      { say: 'Robert Agnew widened it in 1992. Strain is also losing something you value, or being hit with something painful, like abuse.' },
      {
        check: {
          ask: 'A young man cannot find any legal job that pays enough, and starts selling stolen goods to afford what others have. Which theory fits?',
          replies: [
            'Control theory',
            'Strain theory',
            'Differential association',
            'Labeling theory',
          ],
          right: 1,
          why: 'He wants the goal, has no legal means, and turns to illegal ones. That blocked path from goal to means is the core of strain theory.',
        },
      },
      {
        say: 'Control theory turns the question around. Travis Hirschi asked in 1969 not why do some break the law, but why do most people not.',
        board: {
          title: 'Control theory (Hirschi)',
          lines: [
            'Everyone is tempted; bonds hold most of us back',
            'Attachment: caring about others',
            'Commitment: what you would lose',
            'Involvement: busy with conventional things',
            'Belief: that the rules are right',
          ],
        },
      },
      { say: 'So in control theory, crime needs no special motive. It happens when the bonds are weak. That is why mentoring and after-school programs fit it.' },
      {
        say: 'Learning theory says crime is learned. Edwin Sutherland argued in the 1930s and 40s that people learn it in close groups: methods and attitudes.',
        board: {
          title: 'Learning theory',
          lines: [
            'Sutherland: differential association',
            '  learned in close groups: methods and attitudes',
            'Akers: social learning',
            '  imitation, rewards, and what you see as acceptable',
          ],
        },
      },
      {
        check: {
          ask: 'A boy joins friends who shoplift. They show him how, praise him, and tell him stores can afford it. Which theory fits?',
          replies: [
            'Learning theory',
            'Strain theory',
            'Control theory',
            'None; nothing explains this',
          ],
          right: 0,
          why: 'He learned the method, was rewarded for it, and picked up excusing attitudes from his group. That is differential association and social learning.',
        },
      },
      { say: 'One more, briefly. Labeling theory, from Howard Becker in 1963: being called a criminal can change how others treat you, and how you see yourself.' },
      { say: 'These theories are not rival teams. Each explains some of the picture, for some people. The evidence supports parts of each and disproves others.' },
      {
        lab: {
          title: 'One teenager, three theories',
          at: 0,
          intro: 'Come over to the demonstration table. There is a case card about a 16-year-old and three theory cards. Read each clue and decide which card it fits.',
          steps: [
            {
              do: 'Read the case card',
              see: 'Marcus, 16, was caught shoplifting sneakers. His father lost his job this year. He has quit the basketball team. He says everyone he spends time with has done it, and his mother works nights.',
            },
            {
              do: 'Read the first clue',
              ask: '"Everyone I hang around with does it." Which theory does this clue support?',
              replies: ['Strain', 'Learning', 'Control'],
              right: 1,
              why: 'Peers who offend and teach the behavior point to learning theory: differential association and social learning.',
            },
            {
              do: 'Read the second clue',
              ask: 'His father lost his job, so his family cannot afford the sneakers. Which theory does this clue support?',
              replies: ['Strain', 'Learning', 'Control'],
              right: 0,
              why: 'Wanting what others have and lacking legal means to get it is the heart of strain theory.',
            },
            {
              do: 'Read the third clue',
              ask: 'He quit the team, and his mother works nights, so few adults know where he is. Which theory?',
              replies: ['Strain', 'Learning', 'Control'],
              right: 2,
              why: 'Fewer ties to a conventional activity and little supervision mean weaker bonds: attachment and involvement in Hirschi\'s theory.',
            },
            {
              do: 'Match a response',
              ask: 'Which action matches control theory best?',
              replies: [
                'A mentor and a way back onto a team',
                'A longer sentence for the shoplifting',
                'A ban on being near the other boys',
              ],
              right: 0,
              why: 'Control theory aims to rebuild bonds: attachment, involvement and commitment. A mentor and a team do that. A ban on peers matches learning theory instead.',
            },
          ],
          record: 'In your own words: could more than one theory be true of Marcus at once? Explain.',
          after: 'Yes, and they often are. Real people are not one theory. Good analysts ask which factor, in which case, and test it.',
        },
      },
      {
        code: {
          title: 'Explain one case with two theories',
          kind: 'write',
          prompt: 'A 15-year-old with no history starts skipping school and vandalizing property. Write 3 to 5 sentences, 40 to 110 words, explaining it with two different theories. Name each one.',
          starter: '',
          tests: [
            { name: '40 to 110 words', words: [40, 110] },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Names strain, control or learning theory', uses: 'strain|control|learning|differential association', flags: 'i' },
            { name: 'Names two different theories', uses: 'strain[\\s\\S]*(control|learning|differential association|labeling)|control[\\s\\S]*(strain|learning|differential association|labeling)|(learning|differential association)[\\s\\S]*(strain|control|labeling)|labeling[\\s\\S]*(strain|control|learning|differential association)', flags: 'i' },
            { name: 'Uses "because" to give a reason', uses: 'because', flags: 'i' },
          ],
          hints: [
            'Pick two, such as control (weak bonds) and learning (copied friends).',
            'Write one sentence for each theory using "because".',
          ],
          solution: 'Control theory would say he offends because his bonds are weak: he is skipping school, so he has little attachment or commitment to hold him back. Learning theory would say he picks up vandalism because new friends do it and praise him. Both predict different fixes: rebuilding ties for the first, changing his group for the second.',
          review: 'The professor looks for two named theories, each tied to the case with a reason, and a note that the theories lead to different responses.',
          after: 'Two theories, one boy. Notice that each one points to a different fix. That is why theory is practical.',
        },
      },
      {
        note: {
          prompt: 'Which of the three theories matches the people you know best, and what would it miss?',
          example: 'Control theory fits kids with no one watching, but it misses kids from loving homes who join a bad crowd.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: where, when and among whom crime concentrates. The patterns.' },
    ],
    recap: [
      'A theory explains and predicts, and it can be wrong. The evidence decides which parts hold.',
      'Strain: blocked goals push people to illegal means. Control: weak bonds fail to hold people back. Learning: people learn crime from close groups.',
      'Different theories point to different remedies: opportunity, bonds, or a person\'s peers.',
      'Real cases often fit more than one theory, so good analysts test each.',
    ],
    words: [
      { term: 'theory', means: 'a tested explanation that predicts what we should see' },
      { term: 'strain theory', means: 'crime as a response to blocked goals or painful pressure' },
      { term: 'social control theory', means: 'crime when bonds to others and to society are weak' },
      { term: 'differential association', means: 'crime learned through close contact with others who offend' },
      { term: 'labeling theory', means: 'the idea that being labeled criminal can raise the odds of offending' },
    ],
    homework: {
      deed: 'Apply two theories to a real news story about a crime',
      how: 'Pick a recent news story about a person charged with a crime. Write one paragraph on how strain, control or learning theory might explain it, and one on what the story does not tell you that you would need to know to test it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cj301-3',
    title: 'Patterns by place, age and opportunity',
    minutes: 14,
    goals: [
      'Describe how crime concentrates in a few places and times',
      'Explain the age-crime curve and routine activity theory',
      'Read a place for its opportunities and name a change that cuts them',
    ],
    steps: [
      {
        say: 'Crime is not spread evenly. It clusters in certain places, at certain times, among certain ages. Patterns like that are what make prevention possible.',
        board: {
          title: 'CJ 301 · Lesson 3: Patterns',
          lines: [
            'Place: a few spots hold much of the crime',
            'Age: the age-crime curve',
            'Opportunity: routine activity theory',
            'Reading a place',
          ],
        },
      },
      { say: 'Start with place. In the 1980s Lawrence Sherman and colleagues studied Minneapolis 911 calls. About 3 percent of addresses made about half the calls.' },
      { say: 'Later studies in other cities found the same shape: a small share of street segments holds a large share of crime. This is concentration.' },
      {
        say: 'A neighborhood is a deeper kind of place. Shaw and McKay mapped Chicago: crime stayed high in the same areas for decades, as the people changed.',
        board: {
          title: 'Place',
          lines: [
            'Hot spots: a few addresses or blocks hold much crime',
            'Social disorganization (Shaw & McKay): poverty, turnover,',
            '  weak local ties',
            'Collective efficacy: neighbors who trust and intervene',
          ],
        },
      },
      { say: 'Sampson and others found in 1997 that where neighbors trusted each other and would step in, violence was lower. They called it collective efficacy.' },
      {
        check: {
          ask: 'A city finds 50 percent of its street crime on 5 percent of its blocks. What does this suggest?',
          replies: [
            'Crime is spread evenly, so citywide programs fit best',
            'Focused action on those blocks could reach much of the problem',
            'The data must be wrong',
            'Only the other 95 percent need attention',
          ],
          right: 1,
          why: 'When crime is concentrated, a small, well-aimed effort can reach a large share of it. That is the logic of hot spot approaches.',
        },
      },
      { say: 'Now age. Plot offending by age and you get a curve: it rises in the teens, peaks in the late teens or early twenties, then falls. A robust finding.' },
      {
        say: 'Terrie Moffitt explained part of it in 1993. Most people offend only in adolescence. A small group starts early and persists for life.',
        board: {
          title: 'The age-crime curve',
          lines: [
            'Offending rises in the teens',
            'Peak: late teens to early twenties',
            'Then it falls, even without any intervention',
            'Moffitt: adolescence-limited vs life-course-persistent',
          ],
        },
      },
      { say: 'The curve matters for policy. Long sentences late in a life buy the least. And the young are both the likeliest to offend and to be victims.' },
      {
        say: 'Third, opportunity. Cohen and Felson proposed routine activity theory in 1979. A crime needs three things to come together in time and place.',
        board: {
          title: 'Routine activity theory',
          lines: [
            'A motivated offender',
            'A suitable target',
            'The absence of a capable guardian',
            'Remove any one, and the crime is less likely',
          ],
        },
      },
      { say: 'Cohen and Felson noticed that as homes filled with goods and emptied by day, burglary rose. The offenders had not changed. Opportunity had.' },
      {
        check: {
          ask: 'A parked car has a laptop on the seat, on a dark street, and nobody is around. Which part of routine activity theory is the car?',
          replies: [
            'The motivated offender',
            'The suitable target',
            'The capable guardian',
            'The weapon',
          ],
          right: 1,
          why: 'The car with the visible laptop is the suitable target. The dark, empty street means no guardian is present, and the offender is the third piece.',
        },
      },
      { say: 'Time shows patterns too. Many crimes rise in summer. Juvenile violence peaks right after school. Burglary follows empty hours at home.' },
      { say: 'Come to the staged scene. Dale has set it up as a ground-floor apartment. Read it as an analyst would: where is the opportunity?' },
      {
        lab: {
          title: 'Reading a place for opportunity',
          at: 1,
          intro: 'Come over to the staged scene. Dale has set this room up as a ground-floor apartment. Read it for opportunity, and choose what to change.',
          steps: [
            {
              do: 'Look the place over',
              see: 'A back window opens onto a dark alley, hidden by a thick hedge. A laptop sits in plain view on a desk by that window. The apartment is empty from nine to five on weekdays. No neighbor can see the alley.',
            },
            {
              do: 'Find the missing piece',
              ask: 'In routine activity terms, what is missing that makes a burglary likely here?',
              replies: [
                'A suitable target',
                'A motivated offender',
                'A capable guardian: no one can see or watch the window',
              ],
              right: 2,
              why: 'The target is visible and the offender is out there somewhere. The thing missing is someone able to see and intervene.',
            },
            {
              do: 'Pick the best change',
              ask: 'Which change would cut the most opportunity?',
              replies: [
                'A longer prison sentence for burglars',
                'Trim the hedge, add a light and a lock, and move the laptop out of view',
                'Tell the tenant to stay home',
              ],
              right: 1,
              why: 'Visibility, locks and hidden goods work on the place and target, not the offender. This design approach is CPTED: prevention through environmental design.',
            },
            {
              do: 'Ask about displacement',
              ask: 'Will the burglar just go next door? What do reviews of such projects usually find?',
              replies: [
                'Always, crime just moves with no net gain',
                'Some displacement, but usually much less than the crime prevented',
                'Never',
              ],
              right: 1,
              why: 'Reviews of place-based projects find displacement is less common than expected, and sometimes nearby areas benefit as well.',
            },
          ],
          record: 'In your own words: how does reading a place differ from asking why a person offends?',
          after: 'That is the shift. Place analysis asks where and when, because the where and when are easier to change than a person.',
        },
      },
      {
        solve: {
          title: 'How concentrated is it?',
          prompt: 'A city has 400 street segments and 3,000 reported incidents. The 20 worst segments hold half of all incidents. How many incidents, on average, per segment among those 20?',
          answer: 75,
          tolerance: 0.5,
          unit: 'incidents',
          hints: [
            'Half of 3,000 incidents sit on the 20 segments.',
            '1,500 ÷ 20 = ?',
          ],
          solution: 'Half of 3,000 is 1,500. Divide by 20 segments: 1,500 ÷ 20 = 75 incidents per hot segment. The other 380 segments share the other 1,500, about 4 each.',
          after: 'Seventy-five against about four, nearly twenty times more. That is concentration.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the three parts of routine activity theory, and how does the theory suggest cutting crime?',
          look: ['offender', 'target', 'guardian', 'remove', 'opportunity', 'place'],
          model: 'A crime needs a motivated offender, a suitable target and no capable guardian together. Take away any one, for example by adding a guardian or hiding the target, and the crime is less likely.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the last piece: given all this, what prevents crime, and how do we know?' },
    ],
    recap: [
      'Crime concentrates: a small share of addresses and street segments hold a large share of incidents.',
      'The age-crime curve peaks in the late teens to early twenties and then falls; most offending is short-lived.',
      'Routine activity theory: an offender, a target and no capable guardian meeting in time and place.',
      'Reading a place for opportunity points to changes that are easier than changing people, such as light, visibility and locks.',
    ],
    words: [
      { term: 'hot spot', means: 'a small place where much crime is concentrated' },
      { term: 'collective efficacy', means: 'neighbors\' shared trust and willingness to step in' },
      { term: 'age-crime curve', means: 'the rise and fall of offending across ages, peaking in youth' },
      { term: 'routine activity theory', means: 'crime needs an offender, a target and no capable guardian' },
      { term: 'CPTED', means: 'crime prevention through environmental design' },
      { term: 'displacement', means: 'crime moving elsewhere after one place is made harder' },
    ],
    homework: {
      deed: 'Walk one block and write a short opportunity report',
      how: 'Walk a block near your home in daylight. Note what makes a crime easier: dark spots, blocked sight lines, unlocked bikes, goods on view. Write down three things you saw, which part of routine activity theory each touches, and one cheap fix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cj301-4',
    title: 'Prevention that works',
    minutes: 14,
    goals: [
      'Name kinds of prevention and an example of each with evidence',
      'Say why a claim like "crime fell after the program" is not enough',
      'Judge a program by the strength of its evidence',
    ],
    steps: [
      {
        say: 'This is the lesson the others were building toward. Cities spend real money on crime programs, so which ones work, and how would we know?',
        board: {
          title: 'CJ 301 · Lesson 4: Prevention that works',
          lines: [
            'Kinds of prevention',
            'Programs with evidence',
            'Programs without it',
            'Judging a claim by its evidence',
          ],
        },
      },
      {
        say: 'Prevention comes in levels. Borrowing from public health: stop it before it starts, help those at risk, or deal with those already involved.',
        board: {
          title: 'Levels of prevention',
          lines: [
            'Primary: everyone, before any problem shows',
            'Secondary: people or places at high risk',
            'Tertiary: those already offending (so they stop)',
          ],
        },
      },
      { say: 'Early childhood has evidence. Michigan\'s Perry Preschool gave a small group of children a good preschool in the 1960s, then followed them for decades.' },
      { say: 'As adults, they had fewer arrests than a comparison group. Home visits to new mothers, the Nurse-Family Partnership, also show benefits in trials.' },
      {
        say: 'Situational prevention targets the place and the opportunity. Ronald Clarke grouped the tricks: harder, riskier, less rewarding, no excuses.',
        board: {
          title: 'Situational prevention',
          lines: [
            'Increase the effort: locks, barriers',
            'Increase the risk: lighting, guardians, cameras',
            'Reduce the rewards: remove or mark goods',
            'Remove excuses: clear signs and rules',
            '(Clarke later added a fifth: reduce provocations)',
          ],
        },
      },
      { say: 'Place-based programs have strong evidence. A randomized trial in Philadelphia found fixing vacant lots cut nearby gun violence.' },
      { say: 'Hot spots policing, extra attention where crime clusters, shows repeated reductions. Focused deterrence targets the few driving violence.' },
      {
        check: {
          ask: 'A city puts new lights on its 20 darkest blocks. Which kind of prevention is this?',
          replies: [
            'Tertiary, aimed at people already sentenced',
            'Situational, changing the place to cut opportunity',
            'Primary prevention, like school lessons for everyone',
            'Labeling',
          ],
          right: 1,
          why: 'Lighting changes the place and raises the risk of being seen. It is situational prevention, the same idea as lesson 3\'s guardian.',
        },
      },
      { say: 'Now the hard part. Some popular programs fail. The classic D.A.R.E. school program was evaluated many times and showed no lasting drop in drug use.' },
      { say: 'That is why we need evidence rules. A program\'s fans, a mayor\'s speech or a good story are not evidence. We need a fair comparison.' },
      {
        say: 'Climb the ladder of evidence. A story is weakest. Before and after can fool you. A comparison group is better. Random assignment is best.',
        board: {
          title: 'The ladder of evidence',
          lines: [
            '1. Testimonial or a story',
            '2. Before and after, no comparison',
            '3. A comparison group, not randomly chosen',
            '4. Random assignment to program or control',
            '5. Repeated in several places',
          ],
        },
      },
      { say: 'Why not just before and after? Crime may have been falling anyway, or spiked that year and drifted down. A comparison shows what would have happened.' },
      {
        check: {
          ask: 'A mayor says: "We started a youth program and robberies dropped 15 percent." What is the main weakness?',
          replies: [
            'No comparison: robberies may have been falling anyway',
            'Programs cannot lower crime',
            'Robberies cannot be counted',
            'The mayor is too powerful',
          ],
          right: 0,
          why: 'A drop after a program does not prove the program caused it. Without a comparison group, we cannot tell what would have happened anyway.',
        },
      },
      { say: 'Imani has three program reports on the evidence bench. Your job is to rank them, the way a funder or a chief ought to.' },
      {
        lab: {
          title: 'Three reports, ranked by evidence',
          at: 2,
          intro: 'Come to the evidence bench. Imani has three program reports. Each claims success. Judge how much each one has really shown.',
          steps: [
            {
              do: 'Open the three reports',
              see: 'Report A: a mayor\'s speech praising a mentoring program. Report B: robberies in one city fell after a program began; no other city studied. Report C: blocks randomly got new lights or none; crime compared after a year.',
            },
            {
              do: 'Rank the strongest',
              ask: 'Which report gives the strongest evidence that the program caused the drop?',
              replies: [
                'Report A, because the mayor is confident',
                'Report B, because a real city is involved',
                'Report C, because blocks were randomly assigned and compared',
              ],
              right: 2,
              why: 'Random assignment makes the two groups alike apart from the program, so a difference is likely the program\'s doing.',
            },
            {
              do: 'Find the flaw in B',
              ask: 'What is the main problem with Report B?',
              replies: [
                'It has no comparison, so crime may have fallen anyway',
                'It involves too many robberies',
                'It was reported in a newspaper',
              ],
              right: 0,
              why: 'Before-and-after with no comparison group cannot separate the program from other changes, such as a falling trend.',
            },
            {
              do: 'Ask the next question',
              ask: 'Report C shows a reduction. What should a careful reader ask next?',
              replies: [
                'Does it cost less than the harm it prevents, and does it repeat elsewhere?',
                'Whether the results are exciting',
                'Nothing; one study is enough to end the debate',
              ],
              right: 0,
              why: 'Size, cost and replication matter. One trial is a strong start, but repeated results in several places make a finding trustworthy.',
            },
          ],
          record: 'In your own words: what would you ask a mayor who says a program "worked"?',
          after: 'Good. "Compared with what?" is the best question in the field. Ask it of every claim you read.',
        },
      },
      {
        solve: {
          title: 'How big was the effect?',
          prompt: 'In a trial, 30 of 100 youths in the control group were arrested within a year, and 18 of 100 in the program group. By what percent did the program cut the arrest rate?',
          answer: 40,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'First find the drop in arrests: 30 minus 18.',
            'The drop is 12 out of the original 30. 12 ÷ 30 = ?',
          ],
          solution: 'The drop is 30 − 18 = 12 arrests per 100. Relative to the control rate, 12 ÷ 30 = 0.40, so a 40 percent reduction. In percentage points, it was 12.',
          after: 'Forty percent relative, twelve points absolute. Always ask which one a report is giving you.',
        },
      },
      {
        code: {
          title: 'A memo to the mayor',
          kind: 'write',
          prompt: 'A mayor wants to fund a program because a few parents praised it. Write 3 to 6 sentences, 50 to 120 words, saying what evidence you would want first and why.',
          starter: '',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Names the evidence you would want', uses: 'evidence|study|trial|data' },
            { name: 'Mentions a comparison, control or random group', uses: 'compar|control|random' },
            { name: 'Avoids absolute claims like "proves" or "guarantee"', lacks: 'proves|guarantee|always works' },
          ],
          hints: [
            'Say that praise from parents is a story, not a comparison.',
            'Ask for a study with a comparison or control group, and cost.',
          ],
          solution: 'Parents\' praise is a good start, but it is a story, not evidence of effect. Before we fund this, I would want a study that compares young people in the program with similar young people who did not take part, ideally assigned at random. I would also ask what it costs per person and whether it has worked in other cities. If those results are strong, I would support a small pilot.',
          review: 'The professor looks for a request for comparison evidence, a clear reason, mention of cost or replication, and careful language.',
          after: 'Clear, polite and firm. That memo could go on a real mayor\'s desk.',
        },
      },
      {
        note: {
          prompt: 'Think of a program you have heard praised. What would you need to see before you trusted it?',
          example: 'A comparison group and results from more than one place.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Criminology. Count carefully, explain with theory, look for patterns, and let evidence decide. Those habits are worth taking into any job.' },
    ],
    recap: [
      'Prevention comes at three levels: before any problem, for those at high risk, and for those already involved.',
      'Programs with evidence include high-quality early childhood programs, place-based changes like lighting, hot spots policing and focused deterrence.',
      'A drop after a program is not proof. The key question is: compared with what?',
      'Strong evidence climbs from stories to comparisons to random assignment to repeated results, and cost matters too.',
    ],
    words: [
      { term: 'primary prevention', means: 'action aimed at everyone, before a problem appears' },
      { term: 'situational prevention', means: 'changing a place or situation to cut the opportunity for crime' },
      { term: 'hot spots policing', means: 'focusing police attention on the few places where crime clusters' },
      { term: 'randomized trial', means: 'a study that assigns people or places to program or control by chance' },
      { term: 'comparison group', means: 'a similar group that does not get the program, for contrast' },
      { term: 'replication', means: 'getting similar results again in a new study or place' },
    ],
    homework: {
      deed: 'Rate one crime prevention program\'s evidence for yourself',
      how: 'Go to the National Institute of Justice\'s CrimeSolutions site and choose a program. Read how it was rated and what kind of study was behind it. Write three lines: what it claims, how strong the evidence is on the ladder, and what you would still ask.',
      link: 'https://crimesolutions.ojp.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cj301-5',
    title: 'Counts, rates and percent change',
    minutes: 12,
    goals: [
      'Turn a count of crimes into a rate per 100,000 people',
      'Work out a percent change and say what it does and does not show',
      'Spot the traps in a number before you repeat it',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, practice. In Unit 1 you learned where crime numbers come from. Now you will work with them until the math is automatic.',
        board: {
          title: 'CJ 301 · Lesson 5: Counts, rates, change',
          lines: [
            'A count says how many',
            'A rate says how many for the people at risk',
            'A percent change says how fast it moved',
            'Every number has traps',
          ],
        },
      },
      { say: 'Start with a trap. City A had 600 robberies. City B had 300. Which city is more dangerous?' },
      { say: 'You cannot say yet. You do not know how many people live in each.' },
      {
        say: 'That is why analysts use a rate: crimes divided by population, times 100,000. It lets a big city and a small town stand on the same scale.',
        board: {
          title: 'The rate formula',
          lines: [
            'rate = crimes ÷ population × 100,000',
            'City A: 600 ÷ 400,000 × 100,000 = 150',
            'City B: 300 ÷ 100,000 × 100,000 = 300',
            'B has half the robberies and twice the rate',
          ],
        },
      },
      { say: 'Why 100,000? It keeps the answers readable. Some reports use per 1,000 for common crimes, so always read the unit.' },
      {
        check: {
          ask: 'Town X: 90 burglaries, 30,000 people. Town Y: 400 burglaries, 200,000 people. Which has the higher burglary rate?',
          replies: [
            'Town Y, because it has more burglaries',
            'Town X: 300 per 100,000, against 200 for Y',
            'They are the same',
            'You cannot tell without a map',
          ],
          right: 1,
          why: 'X is 90 ÷ 30,000 × 100,000 = 300. Y is 400 ÷ 200,000 × 100,000 = 200. The smaller town has fewer burglaries but a higher rate.',
        },
      },
      {
        say: 'Next, change over time. Percent change is the new number minus the old, divided by the old, times 100. The old number is always the base.',
        board: {
          title: 'Percent change',
          lines: [
            '% change = (new − old) ÷ old × 100',
            '80 → 100:  +20 ÷ 80 = +25 percent',
            '100 → 80:  −20 ÷ 100 = −20 percent',
            'Up 25 and down 20 are not mirror images',
          ],
        },
      },
      { say: 'A common slip is mixing up percent and percentage points.' },
      { say: 'A rate going from 4 percent to 5 percent rose one percentage point. That is a 25 percent increase.' },
      {
        say: 'Now the small-number trap. A village of 2,000 has one homicide, a rate of 50 per 100,000. Next year it has none, and the rate is 0.',
        board: {
          title: 'Small numbers swing wildly',
          lines: [
            '1 homicide in 2,000 people = 50 per 100,000',
            '0 homicides the next year = 0 per 100,000',
            'One event moved the rate from 50 to 0',
            'Fix: add up several years, or report the count too',
          ],
        },
      },
      { say: 'There is also a denominator trap. A downtown has few residents but thousands of workers and visitors.' },
      { say: 'Its resident rate looks huge. The count is real; the rate misleads.' },
      {
        check: {
          ask: 'A village of 1,500 people had 0 robberies last year and 2 this year. A headline says robbery is "up infinitely." What is the best response?',
          replies: [
            'Agree: any rise from zero is a crisis',
            'Say the count is tiny, so one year says little; look at several years',
            'Say the village has no crime problem at all',
            'Say rates cannot be used for villages and counts cannot either',
          ],
          right: 1,
          why: 'Two events in a tiny population swing the rate a lot. One year is noise. Several years, or the plain count, tell a fairer story.',
        },
      },
      {
        say: 'Before you trust any number, run a short checklist. It takes a minute and it will save you from most embarrassing mistakes.',
        board: {
          title: 'Before you repeat a number',
          lines: [
            'What exactly was counted? (the definition)',
            'Which years and which place?',
            'Out of how many people? (the denominator)',
            'Is the count big enough to trust?',
            'Is the unit a count, a rate or a percent?',
          ],
        },
      },
      { say: 'Come to the demonstration table. The results table there shows counts for three towns. You will turn them into rates and changes, as an analyst would.' },
      {
        lab: {
          title: 'Three towns on the results table',
          at: 0,
          intro: 'Come to the demonstration table. The results table has assault counts and populations for two towns. Turn them into rates.',
          steps: [
            {
              do: 'Read the results table',
              see: 'Rivermouth: 45 assaults this year, 36 last year, 30,000 people. Dunmore: 120 assaults this year, 120 last year, 80,000 people.',
            },
            {
              do: 'Find Rivermouth\'s rate',
              ask: 'Rivermouth: 45 assaults, 30,000 people. What is its rate per 100,000?',
              replies: ['45', '150', '1,500'],
              right: 1,
              why: '45 ÷ 30,000 = 0.0015. Times 100,000 is 150 per 100,000.',
            },
            {
              do: 'Compare the two towns',
              ask: 'Dunmore: 120 assaults, 80,000 people, which is also 150 per 100,000. What is the fair statement?',
              replies: [
                'Dunmore is worse because it has more assaults',
                'The two towns have the same assault rate',
                'Rivermouth is safer because it is smaller',
              ],
              right: 1,
              why: 'Both are 150 per 100,000. Dunmore has more assaults only because it has more people.',
            },
            {
              do: 'Check Rivermouth\'s change',
              ask: 'Rivermouth went from 36 assaults to 45. What is the percent change?',
              replies: ['9 percent', '25 percent', '20 percent'],
              right: 1,
              why: 'The change is 9. Divide by the old number, 36: 9 ÷ 36 = 0.25, an increase of 25 percent.',
            },
          ],
          record: 'In your own words: why is a rate fairer than a count when comparing two places?',
          after: 'That is the first habit of a crime analyst. Never compare raw counts of places of different size.',
        },
      },
      {
        solve: {
          title: 'A robbery rate',
          prompt: 'A city of 420,000 people recorded 1,260 robberies last year. What was its robbery rate per 100,000 people?',
          answer: 300,
          tolerance: 1,
          unit: 'per 100,000',
          hints: [
            'Divide the robberies by the population: 1,260 ÷ 420,000.',
            '1,260 ÷ 420,000 = 0.003. Multiply by 100,000.',
          ],
          solution: '1,260 ÷ 420,000 = 0.003. Times 100,000 is 300 robberies per 100,000 people.',
          after: 'Three hundred per 100,000. Now you can compare it with any city in the country.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist: three questions you will ask before you trust a crime number.',
          example: 'What was counted? Out of how many people? Is the count big enough?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we turn from numbers to ideas: how to take a theory and make it predict something you can check.' },
    ],
    recap: [
      'A rate is crimes divided by population times 100,000. Use rates, not counts, to compare places of different size.',
      'Percent change is (new minus old) divided by old, times 100. Percent and percentage points are different things.',
      'Small counts swing rates wildly, and a downtown\'s resident rate can mislead. Add up years or show the count.',
      'Before repeating a number, ask what was counted, out of how many, and whether the count is big enough.',
    ],
    words: [
      { term: 'rate', means: 'crimes per 100,000 people, so places of different size can be compared' },
      { term: 'percent change', means: 'the change divided by the old number, times 100' },
      { term: 'percentage point', means: 'the plain difference between two percents, such as 4 to 5 percent' },
      { term: 'denominator', means: 'the number you divide by, here the people at risk' },
      { term: 'base', means: 'the starting number a percent change is measured from' },
    ],
    homework: {
      deed: 'Turn three crime counts into rates and compare them',
      how: '1. Pick three U.S. cities you know. 2. Find each one\'s population and its reported violent crimes for one recent year, from the FBI Crime Data Explorer or each police department. 3. Compute each rate per 100,000 by hand or in a spreadsheet. 4. Write two sentences: which city has the highest rate, and what the count alone would have told you instead. Save the page.',
      link: 'https://cde.ucr.cjis.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cj301-6',
    title: 'From a theory to a prediction you can test',
    minutes: 13,
    goals: [
      'Turn a theory into a prediction that could be wrong',
      'Say what evidence would count against a theory',
      'Avoid explaining a case after the fact and calling it proof',
    ],
    steps: [
      {
        say: 'In Lesson 2 you used theories to explain a case. That is the easy part.',
        board: {
          title: 'CJ 301 · Lesson 6: Theory to prediction',
          lines: [
            'A theory worth having can be wrong',
            'Step 1: pick the theory',
            'Step 2: say what it predicts',
            'Step 3: say what would count against it',
          ],
        },
      },
      { say: 'A real test asks what the theory predicts, and what result would show it wrong.' },
      { say: 'Here is the trap. After a crime, you can always tell a story that fits it. Strain, control, learning, take your pick.' },
      { say: 'That is explaining after the fact, and it feels convincing.' },
      { say: 'A story that fits everything proves nothing. If no result could ever count against your theory, then it is not telling you anything about the world.' },
      {
        say: 'So each theory has to commit to something. Here are three predictions, one for each theory you know.',
        board: {
          title: 'Each theory commits to something',
          lines: [
            'Strain: blocked goals and money stress raise offending',
            'Control: weak bonds to school and family raise offending',
            'Learning: friends who offend raise your own offending',
            'Each says WHO should offend more, and a test can check it',
          ],
        },
      },
      {
        check: {
          ask: 'Control theory is right. Which finding would it predict?',
          replies: [
            'Teens strongly attached to school offend less than weakly attached teens',
            'Teens with more money always offend more',
            'Teens offend the same no matter who their friends are',
            'Crime rises whenever police are visible',
          ],
          right: 0,
          why: 'Control theory says bonds hold people back. Strong attachment to school should go with less offending. The others do not follow from the theory.',
        },
      },
      { say: 'Now the test. You compare two groups. If the theory is right, the weakly attached group should offend more.' },
      { say: 'If both groups offend at the same rate, the theory takes a hit.' },
      {
        say: 'Suppose we survey 200 students, sort them by attachment to school, and count who reports offending.',
        board: {
          title: 'A test of control theory',
          lines: [
            '200 students surveyed',
            'Weakly attached: 40 students, 16 offended (40%)',
            'Strongly attached: 160 students, 16 offended (10%)',
            'Prediction held: weak bonds, higher rate',
          ],
        },
      },
      { say: 'Notice we used rates, not counts. Sixteen offenders in each group looks like a tie. But 16 out of 40 and 16 out of 160 are very different.' },
      {
        say: 'One result does not settle it. Offenders may drop out of school, so offending could weaken the bond, not the other way round.',
        board: {
          title: 'Three cautions',
          lines: [
            'One study is a start, not the answer',
            'Which came first? Bond or behavior?',
            'A third thing may drive both (a chaotic home)',
            'Look for the same result in several studies',
          ],
        },
      },
      {
        check: {
          ask: 'Teens with delinquent friends offend more. A researcher says this proves friends teach crime. What is the best caution?',
          replies: [
            'Nothing, learning theory is proven',
            'Teens who already offend may pick friends who offend, so cause could run the other way',
            'Friends never matter',
            'Surveys cannot be used',
          ],
          right: 1,
          why: 'Teens often choose friends like themselves. The pattern fits learning theory but does not prove it. Studies that follow teens over time help sort the direction out.',
        },
      },
      { say: 'Now you try. A school ended its after-school clubs, and fights rose. Pick a theory, say what it predicts, and what would count against it.' },
      {
        code: {
          title: 'Make a theory commit',
          kind: 'write',
          prompt: 'A school\'s fights rose after it ended its after-school clubs. Write 3 to 5 sentences, 50 to 110 words: name one theory, say what it predicts, and say what evidence would count against it.',
          starter: '',
          tests: [
            { name: '50 to 110 words', words: [50, 110] },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Names a theory', uses: 'control|strain|learning|labeling|bond' },
            { name: 'Says what it predicts or expects', uses: 'predict|expect' },
            { name: 'Says what would count against it', uses: 'against|contradict|disprove|weaken|would not' },
          ],
          hints: [
            'Control theory fits: the clubs gave students an involvement bond.',
            'Predict who should be affected most, then name a result that would not fit.',
          ],
          solution: 'Control theory fits this case. It says people stay out of trouble because of bonds such as attachment, involvement and commitment, and the clubs gave students a place to be involved. So it predicts that fights should rise most among students who lost the clubs and had few other ties to school. I would expect fights to fall again if the clubs return. Evidence against it would be fights rising just as much among students who were never in a club, or no change when the clubs return.',
          review: 'The professor looks for a named theory, a prediction that could fail, and a clear statement of what result would count against it.',
          after: 'That is a theory with a spine. It says what it expects and what would embarrass it.',
        },
      },
      {
        solve: {
          title: 'How much higher is the rate?',
          prompt: 'In a survey, 16 of 40 weakly attached students offended and 16 of 160 strongly attached students offended. How many times higher is the offending rate of the weakly attached group?',
          answer: 4,
          tolerance: 0.05,
          unit: 'times',
          hints: [
            'Find each rate: 16 ÷ 40 and 16 ÷ 160.',
            'The rates are 0.40 and 0.10. Divide the first by the second.',
          ],
          solution: 'Weakly attached: 16 ÷ 40 = 0.40. Strongly attached: 16 ÷ 160 = 0.10. 0.40 ÷ 0.10 = 4. The weakly attached group offended four times as often.',
          after: 'Four times. A prediction that held, though one survey is still only a start.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a theory that can explain every case a weak theory?',
          look: ['predict', 'wrong', 'test', 'every', 'evidence', 'fit'],
          model: 'A theory that fits every result can never be shown wrong, so it tells us nothing. A good theory predicts something specific, such as who should offend more, so a result can count against it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we move from people to places: how to read concentration, and why a hot spot can fool you.' },
    ],
    recap: [
      'A good theory predicts something specific, so a result could count against it. A story that fits everything proves nothing.',
      'To test a theory, compare groups using rates and ask which came first, the cause or the behavior.',
      'A third thing, such as a chaotic home, may drive both what you measured and what you blame.',
      'One study is a start. A finding means more when several studies find it.',
    ],
    words: [
      { term: 'prediction', means: 'a specific result a theory says should happen if it is right' },
      { term: 'falsifiable', means: 'able to be shown wrong by some possible evidence' },
      { term: 'after-the-fact story', means: 'an explanation made up once the result is known' },
      { term: 'direction of cause', means: 'which of two linked things came first and drives the other' },
      { term: 'confounder', means: 'a third factor that drives both things being compared' },
    ],
    homework: {
      deed: 'Write a testable prediction for one crime theory',
      how: '1. Pick one theory from Lesson 2: strain, control or learning. 2. Choose a real teen or adult behavior you can name, such as skipping class. 3. Write one prediction the theory makes about who does it more. 4. Write one result that would count against the theory. 5. Add a sentence on which came first, the cause or the behavior. Keep it on one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cj301-7',
    title: 'Hot spots, concentration and displacement',
    minutes: 12,
    goals: [
      'Work out what share of crime sits on the busiest places',
      'Read a hot spot table without fooling yourself',
      'Explain displacement and why it is usually partial',
    ],
    steps: [
      {
        say: 'In Lesson 3 you learned that crime clusters. Today you measure it. That is what a crime analyst does on a Monday morning.',
        board: {
          title: 'CJ 301 · Lesson 7: Hot spots at work',
          lines: [
            'Rank places by crime count',
            'Add up the share they hold',
            'Check the trap: more people, more reports',
            'Ask where crime goes when you push it',
          ],
        },
      },
      { say: 'The method is simple. List the places, such as street segments. Sort them from most incidents to fewest. Then add up as you go down the list.' },
      {
        say: 'Here is a tiny example: ten blocks and their incidents for the year. The top two blocks hold 65 of the 100 incidents.',
        board: {
          title: 'Ten blocks, 100 incidents',
          lines: [
            'Block 1: 40    Block 6: 4',
            'Block 2: 25    Block 7: 3',
            'Block 3: 10    Block 8: 2',
            'Block 4: 8     Block 9: 1',
            'Block 5: 6     Block 10: 1',
          ],
        },
      },
      { say: 'Two blocks out of ten is 20 percent of the places holding 65 percent of the crime.' },
      { say: 'That ratio is concentration, and it is the number a chief wants to hear.' },
      {
        check: {
          ask: 'In the example, what share of incidents do the top three blocks hold (40, 25 and 10)?',
          replies: ['50 percent', '65 percent', '75 percent', '90 percent'],
          right: 2,
          why: '40 + 25 + 10 = 75 of 100 incidents. Three of ten blocks hold 75 percent of the crime.',
        },
      },
      { say: 'Now the traps. A hot spot table counts incidents. It does not say why.' },
      { say: 'A busy shopping block has more thefts partly because more people and goods are there.' },
      {
        say: 'Two big traps follow. First, recorded crime depends on police presence. Second, small counts jump around. Treat one bad month on one block with care.',
        board: {
          title: 'Hot spot traps',
          lines: [
            'More people and goods means more chances, not more risk',
            'Patrolled places record more of what they find',
            'One month on one block is mostly noise',
            'Use a year or more and check it again',
          ],
        },
      },
      { say: 'When police move in on a hot spot, a worry follows: does the crime just move down the street? That is displacement.' },
      {
        say: 'Reviews of hot spots policing find displacement is usually smaller than the drop. Sometimes nearby blocks even improve.',
        board: {
          title: 'Displacement and diffusion',
          lines: [
            'Displacement: crime moves to nearby places',
            'Diffusion of benefits: nearby places improve too',
            'Reviews find displacement is usually partial',
            'Always count the nearby blocks, not just the target',
          ],
        },
      },
      {
        check: {
          ask: 'After new patrols, a hot spot fell from 60 to 36 incidents. The blocks next door rose from 40 to 46. What is the fair summary?',
          replies: [
            'Displacement erased the gain',
            'The program failed because neighbors rose',
            'Some crime may have moved, but the total fell from 100 to 82',
            'Nothing can be said without a map',
          ],
          right: 2,
          why: 'Before: 60 + 40 = 100. After: 36 + 46 = 82. The total fell by 18, so the gain was partly offset, not erased.',
        },
      },
      { say: 'Always add the nearby blocks back in. If you only look at the target, you may overstate the win.' },
      { say: 'If you only look next door, you may miss it.' },
      {
        solve: {
          title: 'Concentration on eight blocks',
          prompt: 'Eight street segments had 52, 30, 18, 10, 6, 4, 3 and 2 incidents in a year. What percent of all incidents were on the top three segments?',
          answer: 80,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'First add all eight: that is the total.',
            'The total is 125. The top three are 52 + 30 + 18 = 100. Divide.',
          ],
          solution: 'Total: 52 + 30 + 18 + 10 + 6 + 4 + 3 + 2 = 125. Top three: 52 + 30 + 18 = 100. 100 ÷ 125 = 0.80, so 80 percent.',
          after: 'Three of eight segments hold 80 percent. That is a strong hot spot pattern.',
        },
      },
      {
        solve: {
          title: 'The net effect',
          prompt: 'A patrol trial cut a target block from 60 to 36 incidents. The blocks around it went from 40 to 46. How many fewer incidents were there in total after the trial?',
          answer: 18,
          tolerance: 0.5,
          unit: 'incidents',
          hints: [
            'Add the target and the nearby blocks, before and after.',
            'Before: 100. After: 36 + 46. Subtract.',
          ],
          solution: 'Before: 60 + 40 = 100. After: 36 + 46 = 82. 100 − 82 = 18 fewer incidents.',
          after: 'Eighteen fewer. A modest, honest win, and you counted the neighbors.',
        },
      },
      {
        code: {
          title: 'Read the hot spot table',
          kind: 'write',
          prompt: 'In 3 to 5 sentences (45 to 100 words), tell a police captain what the 8-block table shows and one caution before she moves officers.',
          starter: '',
          tests: [
            { name: '45 to 100 words', words: [45, 100] },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Gives the 80 percent finding', uses: '80' },
            { name: 'Names a caution', uses: 'caution|however|but|small|noise|displace|patrol', flags: 'i' },
            { name: 'No overclaiming', lacks: 'proves|guarantee|certain' },
          ],
          hints: [
            'Say that three of eight segments held 80 percent of incidents.',
            'Add one honest caution, such as small counts or displacement.',
          ],
          solution: 'Three of the eight street segments hold 80 percent of this year\'s incidents, so crime here is strongly concentrated. I would start extra attention on those three. However, one year of counts can be noisy, so I suggest checking the pattern again next month. Please also count the nearby segments, so we can see whether any crime moves rather than stops.',
          review: 'The professor looks for the 80 percent finding in plain words, a recommendation and an honest caution.',
          after: 'Short, plain and honest. A captain can act on that.',
        },
      },
      {
        note: {
          prompt: 'Write one reason a busy place might look like a hot spot even if it is not riskier per person.',
          example: 'A busy mall has more people and goods, so it has more thefts and the same risk per shopper.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: how to read a study itself, and tell cause from coincidence.' },
    ],
    recap: [
      'To measure concentration, rank places by incidents and add up the share held by the busiest few.',
      'A hot spot table counts incidents, not risk. Busy places have more chances, and patrolled places record more.',
      'Displacement is usually partial, and nearby places sometimes improve. Always count the nearby blocks too.',
      'Use a year or more of data. One bad month on one block is mostly noise.',
    ],
    words: [
      { term: 'concentration', means: 'a large share of crime in a small share of places' },
      { term: 'street segment', means: 'both sides of one block of a street, a common unit for hot spots' },
      { term: 'displacement', means: 'crime moving to nearby places when one place is targeted' },
      { term: 'diffusion of benefits', means: 'nearby places improving too when one place is targeted' },
      { term: 'hot spots policing', means: 'extra police attention at the few places where crime clusters' },
    ],
    homework: {
      deed: 'Rank the busiest places in a small crime table',
      how: '1. Find a public crime map or incident list for your city or campus, such as a police department\'s open data page. 2. Copy 30 to 100 incidents into a spreadsheet. 3. Count incidents by street, block or building and sort from most to fewest. 4. Work out what share of incidents the top three places hold. 5. Write two sentences on what you found and one caution. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cj301-8',
    title: 'Reading a study: cause, chance and comparison',
    minutes: 13,
    goals: [
      'Tell a correlation from a cause in a short study summary',
      'Name selection and regression to the mean when they fool a result',
      'Read a margin of error without overreading a small change',
    ],
    steps: [
      {
        say: 'This lesson is a toolkit for reading any crime study, a news story or a mayor\'s claim. Four ideas carry most of the weight.',
        board: {
          title: 'CJ 301 · Lesson 8: Reading a study',
          lines: [
            'Correlation is not cause',
            'Selection: who got into the program?',
            'Regression to the mean',
            'Margin of error',
          ],
        },
      },
      { say: 'First, correlation. Two things that move together may have no cause-and-effect link.' },
      { say: 'Ice cream sales and burglaries both rise in summer. Ice cream does not cause burglary.' },
      {
        say: 'A third factor, here the warm weather, drives both. That hidden driver is a confounder. Before you believe a link, ask what else might be behind it.',
        board: {
          title: 'Correlation and cause',
          lines: [
            'A and B rise together: a correlation',
            'A may cause B, B may cause A',
            'Or a third thing, C, may drive both',
            'Ask: what else could explain it?',
          ],
        },
      },
      { say: 'Cause can even run backward. Cities with more police tend to have more crime, because high-crime cities hire more officers.' },
      {
        check: {
          ask: 'Neighborhoods with more streetlights have more recorded crime. Which is the best first thought?',
          replies: [
            'Streetlights cause crime',
            'Crime causes streetlights',
            'Busier, higher-crime areas may get more lights, so cause may run the other way',
            'The data must be wrong',
          ],
          right: 2,
          why: 'Cities often put lights where crime or activity is high. A link between lights and crime does not show lights cause crime.',
        },
      },
      { say: 'Second, selection. If volunteers join a mentoring program, they may be the more motivated kids. If they do better, it may be them, not the program.' },
      {
        say: 'That is why the best studies use a randomized trial. Chance spreads motivation and luck evenly between the two groups.',
        board: {
          title: 'Why random assignment helps',
          lines: [
            'Volunteers differ from non-volunteers',
            'A coin toss gives two groups that are alike on average',
            'Then a difference is likely the program',
            'No random trial? Look for a very similar comparison',
          ],
        },
      },
      { say: 'Third, regression to the mean. A place with an unusually bad year will usually look better the next year, program or not. Extremes tend to drift back.' },
      {
        check: {
          ask: 'A city starts a program on the five blocks with the most robberies last year. This year those blocks have fewer. What should you suspect?',
          replies: [
            'The program surely worked',
            'Regression to the mean: unusually bad blocks often improve alone',
            'The data was faked',
            'Robberies always fall in winter',
          ],
          right: 1,
          why: 'Picking the worst places guarantees some of the drop is just drifting back to normal. Compare with similar blocks that got no program.',
        },
      },
      {
        say: 'Fourth, margin of error. A survey asks a sample, not everyone, so its number is an estimate with a range. Small changes inside the range may be noise.',
        board: {
          title: 'Margin of error',
          lines: [
            'Survey says 3.0 percent victimized, margin ±0.8',
            'The likely range is 2.2 to 3.8 percent',
            'Last year was 2.6 percent: inside that range',
            'So "it went up" is not safe to say',
          ],
        },
      },
      { say: 'A word on "statistically significant": it means unlikely to be luck alone. It does not mean large or important. Ask how big, too.' },
      { say: 'Go to the evidence bench. Imani has three short study summaries. Each has a flaw from this lesson. Find the flaw.' },
      {
        lab: {
          title: 'Three flawed studies',
          at: 2,
          intro: 'Come to the evidence bench. Imani has three study summaries. Each hides one of the four problems. Name it.',
          steps: [
            {
              do: 'Read study A',
              see: 'Study A: cities with more officers per person have higher murder rates. The author concludes officers cause murders.',
            },
            {
              do: 'Name the flaw in A',
              ask: 'What is the most likely flaw in study A?',
              replies: [
                'Cause may run backward: dangerous cities hire more officers',
                'The sample is too random',
                'Murder cannot be counted',
              ],
              right: 0,
              why: 'High-crime cities tend to hire more police. The link may reflect that, not officers causing murder.',
            },
            {
              do: 'Read study B',
              see: 'Study B: 50 teens chose to join a mentoring program. A year later they had fewer school suspensions than 50 teens who did not join.',
            },
            {
              do: 'Name the flaw in B',
              ask: 'What is the most likely flaw in study B?',
              replies: [
                'Regression to the mean',
                'Selection: teens who chose to join may already be more motivated',
                'A margin of error',
              ],
              right: 1,
              why: 'The teens picked themselves. Motivated teens may have done better without the program. Random assignment would fix this.',
            },
            {
              do: 'Read study C',
              see: 'Study C: a town picked the three worst blocks of last year for extra patrol. The next year, crime on those blocks fell by a third.',
            },
            {
              do: 'Name the flaw in C',
              ask: 'What is the most likely flaw in study C?',
              replies: [
                'Selection by volunteering',
                'Regression to the mean: the worst blocks tend to improve anyway',
                'Too many blocks were studied',
              ],
              right: 1,
              why: 'The blocks were chosen because last year was extreme. Some of the drop would have happened anyway. A comparison group of similar blocks would show how much.',
            },
          ],
          record: 'In your own words: which of the four problems do you think fools people most, and why?',
          after: 'Good eyes. Notice that each flaw has a fix: a comparison group, randomness or a longer record.',
        },
      },
      {
        solve: {
          title: 'The range of a survey estimate',
          prompt: 'A survey estimates that 3.0 percent of households were burgled, with a margin of error of plus or minus 0.8 points. What is the low end of the likely range, in percent?',
          answer: 2.2,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'The range runs from the estimate minus the margin to the estimate plus the margin.',
            'Subtract 0.8 from 3.0.',
          ],
          solution: '3.0 − 0.8 = 2.2 percent at the low end, and 3.0 + 0.8 = 3.8 percent at the high end. Last year\'s value of 2.6 sits inside that range.',
          after: 'Two point two. A change from 2.6 to 3.0 is inside the range, so be careful before calling it a rise.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a before-and-after drop in a program\'s blocks not enough to say the program worked?',
          look: ['comparison', 'regression', 'anyway', 'selection', 'cause', 'chance'],
          model: 'Crime might have fallen anyway, especially if the worst blocks were picked, so we need a comparison group. Without one we cannot separate the program from regression to the mean or other changes.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You now have the toolkit. In Unit 3 you will use it on the job, starting with the weekly bulletin of a crime analyst.' },
    ],
    recap: [
      'Correlation is not cause: a third factor may drive both, or cause may run backward.',
      'Selection fools a result when people choose a program. Random assignment makes the two groups alike on average.',
      'Regression to the mean: places picked for an extreme year tend to improve anyway. Compare with similar places.',
      'A survey estimate has a margin of error. A small change inside it may be noise.',
    ],
    words: [
      { term: 'confounder', means: 'a hidden third factor that drives both things being compared' },
      { term: 'selection', means: 'a group that is different from the rest because of how it was chosen' },
      { term: 'randomized trial', means: 'a study where chance decides who gets the program' },
      { term: 'regression to the mean', means: 'the tendency of extreme results to drift back toward normal' },
      { term: 'margin of error', means: 'the plus-or-minus range around a survey estimate' },
      { term: 'statistical significance', means: 'a result unlikely to be luck alone, which is not the same as important' },
    ],
    homework: {
      deed: 'Find the flaw in a real news claim about crime',
      how: '1. Find a recent news story or press release that claims a program, law or police tactic changed crime. 2. Write down the exact claim and the numbers behind it. 3. Check it against the four ideas: correlation, selection, regression to the mean and margin of error. 4. Write three sentences: what the claim shows, what it cannot show, and what comparison you would ask for. Save the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cj301-9',
    title: 'The crime analyst\'s weekly bulletin',
    minutes: 13,
    goals: [
      'Turn an incident list into counts by day, hour and place',
      'Write a short bulletin with the bottom line first',
      'Say what the data cannot tell the reader',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, the job. Today you are a crime analyst. A patrol sergeant asks: are car break-ins really up, and what should we do?',
        board: {
          title: 'CJ 301 · Lesson 9: The analyst\'s bulletin',
          lines: [
            'The request: are car break-ins really up?',
            'Pull the data, clean it, count it',
            'Compare with a fair baseline',
            'Write it for a busy reader',
          ],
        },
      },
      { say: 'Most agencies keep incidents in a records system. An analyst exports the rows, usually as a CSV, and opens them in Excel or Google Sheets.' },
      {
        say: 'Each row is one incident: a date and time, an offense type, an address. That is all you need for the first look.',
        board: {
          title: 'What an incident row holds',
          lines: [
            'Report number',
            'Date and time (or a time range)',
            'Offense type',
            'Address or block',
            'Often a status: open or cleared',
          ],
        },
      },
      { say: 'Always clean before counting. Look for duplicates, missing dates, and addresses spelled three ways.' },
      { say: 'Keep the raw export untouched and work in a copy.' },
      { say: 'Many break-ins are found in the morning, so the time is a range.' },
      { say: 'The car was fine at 10 PM and broken into by 6 AM. Use the start of the range, or say you did not.' },
      {
        check: {
          ask: 'You open an export and find two rows with the same report number. What do you do first?',
          replies: [
            'Check whether it is a duplicate, then remove one from your working copy',
            'Delete the raw file and start again',
            'Count both, since more is safer',
            'Ignore it, because small errors do not matter',
          ],
          right: 0,
          why: 'Check first, because two offenses can share a case number. Fix your working copy, never the raw export, so you can always show what you did.',
        },
      },
      {
        say: 'Now count. A pivot table does it in a few clicks: offense in the rows, week in the columns. The day-by-hour table is the favorite.',
        board: {
          title: 'Counts the sergeant will ask for',
          lines: [
            'By week: is it up, compared with a fair baseline?',
            'By hour and day of week: when does it happen?',
            'By street or block: where is it concentrated?',
            'By detail: unlocked cars? valuables in view?',
          ],
        },
      },
      { say: 'A fair baseline matters. Compare four weeks with the four before, and with the same weeks last year, since seasons change crime.' },
      { say: 'Then read the pattern as Unit 1 taught you: who is there, what is the target, who is not watching? That gives you a recommendation.' },
      {
        say: 'Now the writing. The bulletin goes to a busy reader. Put the bottom line first, then two or three facts, then one recommendation, then the limits.',
        board: {
          title: 'The bulletin, in order',
          lines: [
            '1. Bottom line: what changed, by how much',
            '2. Two or three facts: when, where, how',
            '3. One recommendation',
            '4. Limits: counts are preliminary, no suspects named',
          ],
        },
      },
      { say: 'Two rules of the trade. Counts are preliminary until late reports arrive. A pattern bulletin describes crime and never accuses a person.' },
      {
        check: {
          ask: 'Which is the best opening line of a bulletin to a patrol commander?',
          replies: [
            'Car break-ins rose 67 percent in four weeks, mostly overnight on three streets.',
            'I pulled the records management export and opened it in a spreadsheet.',
            'Many people feel unsafe, and there are many theories.',
            'The suspect is probably a local teenager.',
          ],
          right: 0,
          why: 'Lead with the finding: what changed and by how much. A reader should get the point in one sentence. The last choice accuses someone the data does not name.',
        },
      },
      {
        solve: {
          title: 'The overnight share',
          prompt: 'In the last four weeks there were 30 car break-ins. 24 happened between 10 PM and 6 AM. What percent happened overnight?',
          answer: 80,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the overnight break-ins by all break-ins.',
            '24 ÷ 30 = 0.8. Turn that into a percent.',
          ],
          solution: '24 ÷ 30 = 0.80, so 80 percent of the break-ins happened overnight. That tells the sergeant when to put attention.',
          after: 'Four out of five overnight. A line a commander can act on.',
        },
      },
      {
        code: {
          title: 'Write the bulletin',
          kind: 'write',
          prompt: 'Write a bulletin of 4 to 6 sentences (60 to 110 words) to the patrol commander. Car break-ins rose from 18 to 30 over four weeks. 24 of the 30 were between 10 PM and 6 AM. 21 cars were unlocked. Most were on three streets.',
          starter: '',
          tests: [
            { name: '60 to 110 words', words: [60, 110] },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Uses the numbers', uses: '\\d' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest', flags: 'i' },
            { name: 'Names a limit', uses: 'prelimin|may change|limit|cannot|not yet', flags: 'i' },
            { name: 'No overclaiming', lacks: 'prove|guarantee', flags: 'i' },
          ],
          hints: [
            'Open with the rise: 18 to 30 is a 67 percent increase.',
            'Give when and where, one recommendation, and say the counts are preliminary.',
          ],
          solution: 'Car break-ins rose from 18 to 30 in the last four weeks, an increase of 67 percent. Twenty-four of the 30 happened between 10 PM and 6 AM, and 21 of the cars were unlocked. Most were on three streets, Oak, Mill and Pine. I recommend extra overnight patrol on those streets and a flyer telling residents to lock their cars and remove valuables. These counts are preliminary and may change as late reports arrive, and they say nothing yet about who is responsible.',
          review: 'The professor looks for the finding first, the key numbers, one clear recommendation and an honest limit. No suspects named.',
          after: 'That bulletin could go on a commander\'s desk this morning.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the four parts of a bulletin, and which part do busy readers need first?',
          example: 'Bottom line, a few facts, one recommendation, limits. The bottom line comes first.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we leave the desk and walk a site, the way a crime prevention specialist does.' },
    ],
    recap: [
      'An analyst exports incident rows, cleans a working copy, and counts by week, hour, place and detail, using a fair baseline.',
      'A pivot table in Excel or Google Sheets gives the counts. Keep the raw export untouched.',
      'A bulletin goes in order: bottom line, two or three facts, one recommendation, and the limits.',
      'Counts are preliminary, and a pattern bulletin never names or accuses a person.',
    ],
    words: [
      { term: 'records management system', means: 'the police database where incident reports are kept' },
      { term: 'CSV', means: 'a plain file of rows and columns that spreadsheets open' },
      { term: 'pivot table', means: 'a spreadsheet tool that counts rows by chosen groups' },
      { term: 'baseline', means: 'the fair comparison period, such as the weeks before or the same weeks last year' },
      { term: 'preliminary', means: 'not final yet, because late reports may still arrive' },
      { term: 'bulletin', means: 'a short written alert of a crime pattern for officers or leaders' },
    ],
    homework: {
      deed: 'Build a pivot table from a public crime list and write a bulletin',
      how: '1. Download a public incident list from your city or campus, or copy 60 to 200 rows into a spreadsheet. 2. Make a copy and clean it: remove duplicates. 3. Insert a pivot table counting one offense type by day of week. 4. Write a 4-sentence bulletin in the order you learned: bottom line, facts, one recommendation, limits. 5. Save the sheet and the bulletin.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cj301-10',
    title: 'Walking a site: a prevention assessment',
    minutes: 13,
    goals: [
      'Name the four ideas of crime prevention through environmental design',
      'Walk a site and record findings with a reason and a fix',
      'Write a short report a property manager can act on',
    ],
    steps: [
      {
        say: 'A property manager calls. Her apartment complex has had thefts from cars and a burglary. She wants you to walk the site and tell her what to change.',
        board: {
          title: 'CJ 301 · Lesson 10: Walking a site',
          lines: [
            'The client: an apartment complex manager',
            'The tool: a walk-through with a checklist',
            'The method: CPTED',
            'The result: a short report with fixes',
          ],
        },
      },
      { say: 'The method is called CPTED, crime prevention through environmental design.' },
      { say: 'The idea: how a place is built and kept changes who can offend there, and how easily.' },
      {
        say: 'It grew from the work of C. Ray Jeffery and architect Oscar Newman in the early 1970s. Today it has four ideas.',
        board: {
          title: 'The four CPTED ideas',
          lines: [
            'Natural surveillance: people can see and be seen',
            'Access control: clear, limited ways in and out',
            'Territorial reinforcement: the place looks owned and cared for',
            'Maintenance: broken things get fixed fast',
          ],
        },
      },
      { say: 'This is routine activity theory as a checklist. Offenders need a target and no guardian; CPTED adds guardians and removes chances.' },
      {
        say: 'Prepare first. Ask for a site plan and a year of incident reports. Plan one walk by day and one at night.',
        board: {
          title: 'Before the walk',
          lines: [
            'Site plan and a year of incident reports',
            'One daytime walk, one after dark',
            'A checklist of the four ideas',
            'A notes app and a phone for photos of places',
          ],
        },
      },
      {
        check: {
          ask: 'A hedge hides a building\'s front door from the street. Which CPTED idea is weak?',
          replies: [
            'Maintenance, only',
            'Access control, only',
            'Natural surveillance, because no one can see who is at the door',
            'Territorial reinforcement, because hedges are public',
          ],
          right: 2,
          why: 'If neighbors and passersby cannot see the door, they cannot act as guardians. Trimming the hedge brings back natural surveillance.',
        },
      },
      { say: 'On the walk, move slowly and take notes. For each problem write what you see, why it matters and the fix. Photograph places, not people.' },
      {
        say: 'Stay safe on the walk. Go in daylight or with the manager or a colleague, stay on property you were invited onto, and never confront anyone you find.',
        board: {
          title: 'A finding, written well',
          lines: [
            'What: back-lot light is out',
            'Why it matters: no one can see the parked cars at night',
            'Fix: replace the bulb',
            'Cost and priority: low cost, do this week',
          ],
        },
      },
      {
        check: {
          ask: 'A report lists three fixes: a new bulb ($5), a trimmed hedge ($40) and a rebuilt fence ($6,000). What order is sensible?',
          replies: [
            'Bulb and hedge first, then weigh the fence',
            'The fence first, since it costs the most',
            'Skip the bulb because it is too small to matter',
            'Do nothing for a year to see what happens',
          ],
          right: 0,
          why: 'Cheap, fast fixes that remove a real chance come first. The costly fence needs more thought, and a few dollars on a light is never too small.',
        },
      },
      { say: 'Come to the staged scene. Dale has set it up as a ground-floor apartment. Walk it as an assessor and find what a prevention walk would flag.' },
      {
        lab: {
          title: 'A ground-floor prevention walk',
          at: 1,
          intro: 'Come to the staged scene. Walk the apartment the way a prevention assessor would, and flag what makes a break-in easy.',
          steps: [
            {
              do: 'Check the back window',
              see: 'The window opens onto an alley. A tall fence on one side and a shed on the other mean the window cannot be seen from the street or neighbors.',
            },
            {
              do: 'Name the weak idea',
              ask: 'The window cannot be seen by anyone. Which CPTED idea is weakest here?',
              replies: [
                'Natural surveillance',
                'Maintenance',
                'Territorial reinforcement',
              ],
              right: 0,
              why: 'Fence and shed block every line of sight, so there is no one to notice a person at the window. That is a gap in natural surveillance.',
            },
            {
              do: 'Check the lock and light',
              see: 'The window latch is loose. The bulb over the back door is burned out. A pile of old boxes sits under the window.',
            },
            {
              do: 'Pick the quickest fix',
              ask: 'Which one change is cheapest and quickest for the manager?',
              replies: [
                'Rebuild the fence',
                'Replace the bulb and fix the latch',
                'Buy a camera system',
              ],
              right: 1,
              why: 'A bulb and a latch cost a few dollars and a few minutes. Cheap, fast fixes go first. Maintenance is a CPTED idea, not an afterthought.',
            },
          ],
          record: 'In your own words: which finding in this apartment would you put first in a report, and why?',
          after: 'Good. Notice that you listed what you saw before you listed fixes. That keeps a report honest.',
        },
      },
      { say: 'Be honest about the limits. CPTED studies are mixed, and design alone does not stop a determined offender.' },
      {
        say: 'Lighting has good support. A randomized trial in New York public housing found fewer outdoor night crimes near added lights.',
        board: {
          title: 'What the evidence supports',
          lines: [
            'Lighting: good support',
            'Active guardians and busy places: good support',
            'Design alone: mixed evidence',
            'Say what it supports, and no more',
          ],
        },
      },
      {
        code: {
          title: 'Write the report email',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences (60 to 120 words) to the property manager. Findings: the back-lot light is out, a hedge hides the door of Building B, and the side gate will not latch.',
          starter: '',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Mentions the light', uses: 'light|bulb|lamp', flags: 'i' },
            { name: 'Mentions the hedge', uses: 'hedge|trim|shrub', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest', flags: 'i' },
            { name: 'No overclaiming', lacks: 'guarantee|stop all|prevent all|eliminate', flags: 'i' },
          ],
          hints: [
            'State each finding with its reason: dark lot, hidden door, open gate.',
            'End with what you recommend, in order, and keep the tone helpful.',
          ],
          solution: 'Thank you for walking the property with me. I found three problems. The back-lot light is burned out, so the parking area is dark at night. The hedge by Building B hides the door from the street, so no one can see who is there. The side gate does not latch, so anyone can walk in. I recommend replacing the bulb this week, trimming the hedge below three feet, and repairing the latch, which together cost little and make the property harder to misuse.',
          review: 'The professor looks for each finding with a reason, a clear recommendation, and a helpful tone that does not overpromise.',
          after: 'Clear, kind and specific. A manager can forward that to a maintenance crew.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write the finding, then the reason, then the fix?',
          look: ['finding', 'reason', 'fix', 'why', 'priority', 'cost'],
          model: 'The finding says what you saw, the reason shows why it matters for crime, and the fix tells the manager what to do. Together they let her decide and act without guessing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time: a funder asks whether a program is worth its money. You will judge it the way an evaluator does.' },
    ],
    recap: [
      'CPTED has four ideas: natural surveillance, access control, territorial reinforcement and maintenance.',
      'On a site walk, go by day and by night, stay safe, and write each finding with what, why and a fix.',
      'Cheap, fast fixes such as bulbs and latches come first. Report in plain words with cost and priority.',
      'Say honestly what the evidence supports. Lighting and guardians have strong support, but nothing is a guarantee.',
    ],
    words: [
      { term: 'CPTED', means: 'crime prevention through environmental design' },
      { term: 'natural surveillance', means: 'design that lets people see and be seen' },
      { term: 'access control', means: 'clear, limited ways in and out of a place' },
      { term: 'territorial reinforcement', means: 'signs that a place is owned and cared for' },
      { term: 'site assessment', means: 'a walk-through that records what makes crime easier or harder' },
    ],
    homework: {
      deed: 'Do a daytime prevention walk of a public block and write it up',
      how: '1. Choose a public place you use often, such as your street, a campus lot or a park edge. Go in daylight, with a friend if you like. 2. Walk it slowly with a note app. 3. Write at least four findings, each with what you saw, why it matters and a fix. 4. Take photos only of places, not people, and do not enter private property. 5. Put the findings in one table and save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cj301-11',
    title: 'Evaluating a program for a funder',
    minutes: 13,
    goals: [
      'Describe a program with a logic model',
      'Tell outputs from outcomes and pick a fair comparison',
      'Work out a cost per result and write a short memo',
    ],
    steps: [
      {
        say: 'A city council has $300,000 for a youth program. The city manager asks: is this proposal worth funding? You are the evaluator.',
        board: {
          title: 'CJ 301 · Lesson 11: Evaluating a program',
          lines: [
            'Describe it: the logic model',
            'Measure it: outputs and outcomes',
            'Compare it: compared with what?',
            'Cost it: cost per result',
          ],
        },
      },
      { say: 'First, describe the program in one page. A logic model lists what goes in, what is done, what that produces and what changes in the end.' },
      {
        say: 'Every link in the chain is a claim that can be wrong. Writing it down shows the funder what the program is betting on.',
        board: {
          title: 'A logic model',
          lines: [
            'Inputs: money, staff, space',
            'Activities: what the program does',
            'Outputs: how much was done (counts)',
            'Outcomes: what changed for people',
          ],
        },
      },
      {
        say: 'Avoid mixing outputs with outcomes. 120 youths enrolled is an output. Fewer arrests than among similar youths is an outcome.',
        board: {
          title: 'Output or outcome?',
          lines: [
            'Output: 120 youths enrolled',
            'Output: 40 workshops held',
            'Outcome: fewer arrests than a comparison group',
            'Outcome: better attendance than a comparison group',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is an outcome, not an output?',
          replies: [
            '40 workshops were held',
            'Participants had fewer school suspensions than a comparison group',
            '120 youths enrolled',
            '$300,000 was spent',
          ],
          right: 1,
          why: 'An outcome is a change in people\'s lives. Workshops held, youths enrolled and dollars spent are outputs and inputs. Funders pay for outcomes.',
        },
      },
      { say: 'Next, the comparison. You know the question: compared with what?' },
      { say: 'A fair answer needs similar youths who did not get the program, ideally chosen by chance.' },
      { say: 'Ask for the measure up front: which outcome, measured how, by whom, and when?' },
      { say: 'Picking it after the results can make any story look good.' },
      {
        say: 'Then the money. Divide cost by result to get cost per result. The benefit-cost ratio is the value of the benefits over the cost.',
        board: {
          title: 'Putting a price on results',
          lines: [
            'Cost per participant = total cost ÷ participants',
            'Cost per result = total cost ÷ results gained',
            'Benefit-cost ratio = benefits ÷ costs',
            'Above 1.0: benefits exceed costs (if estimates hold)',
          ],
        },
      },
      {
        check: {
          ask: 'A program cost $60,000 and served 100 youths. What is the cost per participant?',
          replies: ['$60', '$6,000', '$600', '$100'],
          right: 2,
          why: 'Cost per participant is total cost divided by participants: $60,000 ÷ 100 = $600. Always divide by the number served.',
        },
      },
      { say: 'Look at what others found. The Justice Department\'s CrimeSolutions site rates programs, and Washington State publishes benefit-cost results.' },
      { say: 'Come to the evidence bench. Imani has two proposals for the city manager. Use what you know to rank them.' },
      {
        lab: {
          title: 'Two proposals for the city manager',
          at: 2,
          intro: 'Come to the evidence bench. Imani has two program proposals. Both ask for money. Judge which one the evidence supports.',
          steps: [
            {
              do: 'Read proposal A',
              see: 'Proposal A: a mentoring program for 150 youths, $300,000. Evidence: a letter from parents and a speech from the director. No comparison group planned.',
            },
            {
              do: 'Read proposal B',
              see: 'Proposal B: a similar program for 150 youths, $300,000. Plan: youths are chosen by lottery, with outcomes compared at one year using school and court records.',
            },
            {
              do: 'Judge the plans',
              ask: 'Which proposal lets the city learn whether the program works?',
              replies: [
                'Proposal A, because the parents are happy',
                'Proposal B, because the lottery creates a fair comparison group',
                'Neither: no program can be evaluated',
              ],
              right: 1,
              why: 'A lottery makes two groups alike on average, so a difference is likely the program\'s doing. A has praise but no way to learn what would have happened anyway.',
            },
            {
              do: 'Ask the next question',
              ask: 'What should the manager ask next about proposal B?',
              replies: [
                'Who will do the evaluation, and what outcome will count?',
                'Can the director give a nicer speech?',
                'Can it be bigger?',
              ],
              right: 0,
              why: 'An independent evaluator and an outcome chosen in advance keep the result honest. Those two questions protect the city from a rosy report.',
            },
          ],
          record: 'In your own words: what makes proposal B more worth funding than proposal A?',
          after: 'Right. Funding B is also a way to learn, which is worth something even if the program turns out not to work.',
        },
      },
      {
        solve: {
          title: 'Cost per arrest prevented',
          prompt: 'A $300,000 program served 150 youths. In the year after, 30 of them were arrested, against 45 of 150 similar youths in a comparison group. What was the cost per arrest prevented, in dollars?',
          answer: 20000,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$20,000', '20000'],
          hints: [
            'First find how many fewer arrests: 45 minus 30.',
            'The program prevented 15 arrests. Divide $300,000 by 15.',
          ],
          solution: 'Arrests prevented = 45 − 30 = 15. Cost per arrest prevented = $300,000 ÷ 15 = $20,000. A funder can compare that with the cost of an arrest and its harms.',
          after: 'Twenty thousand per arrest prevented. A number a council can put beside other choices.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between an output and an outcome, and why do funders care?',
          look: ['output', 'outcome', 'change', 'count', 'people', 'result'],
          model: 'An output counts what the program did, such as youths enrolled. An outcome is the change for people, such as fewer arrests than a comparison group. Funders care because they pay for results, not activity.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'In the memo to the manager, be plain: what it costs, what the evidence shows, what is still unknown, and your advice. Short, fair and honest.' },
      { say: 'Next time we look at the data itself: bias, privacy and how to speak to a worried public.' },
    ],
    recap: [
      'A logic model lists inputs, activities, outputs and outcomes. Each link is a claim that can be wrong.',
      'Outputs count what was done. Outcomes are what changed for people. Funders pay for outcomes.',
      'Fair evaluation needs a comparison group, an outcome chosen in advance and, ideally, an independent evaluator.',
      'Cost per result and the benefit-cost ratio let a council compare programs, if the estimates hold.',
    ],
    words: [
      { term: 'logic model', means: 'a one-page chain from inputs and activities to outputs and outcomes' },
      { term: 'output', means: 'a count of what a program did, such as people enrolled' },
      { term: 'outcome', means: 'a real change for people, such as fewer arrests' },
      { term: 'benefit-cost ratio', means: 'the value of the benefits divided by the cost' },
      { term: 'evaluator', means: 'a person who judges whether a program works, ideally independent' },
    ],
    homework: {
      deed: 'Write a logic model and a funder question for a real program',
      how: '1. Find a local program that claims to reduce crime or help at-risk youth, from a city website or a nonprofit. 2. Write its logic model in four short lines: inputs, activities, outputs, outcomes. 3. Write the three questions you would ask the director before funding it. 4. Look up one similar program on CrimeSolutions and note its rating. 5. Save the page.',
      link: 'https://crimesolutions.ojp.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cj301-12',
    title: 'Bias, privacy and honest communication',
    minutes: 12,
    goals: [
      'Explain how recorded crime reflects where police look',
      'Name the risks of using data to predict where crime will happen',
      'Tell a worried public what the numbers show and do not show',
    ],
    steps: [
      {
        say: 'A department wants software that predicts where crime will happen next. A resident asks at a meeting whether it is fair. How do you answer?',
        board: {
          title: 'CJ 301 · Lesson 12: Bias, privacy, honesty',
          lines: [
            'Recorded crime is not the same as crime',
            'Prediction can feed on itself',
            'Privacy and the duty to the public',
            'Speaking plainly about uncertainty',
          ],
        },
      },
      { say: 'Start with what the data is. Police records show what officers recorded.' },
      { say: 'That depends on who called and where officers were looking, so it is a picture of police activity too.' },
      {
        say: 'Some crimes, such as drug possession, are found mostly when officers look. More patrols in an area means more of them recorded there.',
        board: {
          title: 'A feedback loop',
          lines: [
            'Data shows more recorded crime in area X',
            '  → software sends more patrols to X',
            '  → more patrols record more crime in X',
            '  → the data now shows even more in X',
          ],
        },
      },
      { say: 'The loop can be broken. Use crimes people report themselves, such as burglary and robbery, check with victim surveys, and review who is being stopped.' },
      {
        check: {
          ask: 'Why is arrest data a risky input for a program that predicts where crime will be?',
          replies: [
            'Arrests are always accurate',
            'Arrests depend on where police patrol, so patrols may return to the same places',
            'Arrests are never recorded',
            'Arrests only count murders',
          ],
          right: 1,
          why: 'Where officers go shapes what is recorded. A model trained on that record can aim officers at the same places again and again, even if other places have as much crime.',
        },
      },
      { say: 'Next, privacy. Crime data holds names, addresses and sometimes victims in their worst moments.' },
      { say: 'Analysts share patterns, not people. Public maps round addresses to the block.' },
      {
        say: 'Public records are a tool too. Every U.S. state has a public records law, and the federal government has the Freedom of Information Act.',
        board: {
          title: 'Public records, in practice',
          lines: [
            'Ask in writing: what records, what dates',
            'Agencies may redact names and victim details',
            'Many agencies also post open data online',
            'Report what you got and what you did not',
            'Rules differ by state: check yours before you ask',
          ],
        },
      },
      { say: 'Now communication. At a meeting, speak slowly in plain words. Say "about 1 in 5" rather than 20.4 percent, and say what it is out of.' },
      {
        say: 'Be honest about uncertainty: what the data shows, what it cannot show, and what you will check next. People trust an honest expert.',
        board: {
          title: 'Saying it plainly',
          lines: [
            '"About 1 in 5," and what it is out of',
            'What the data shows',
            'What it cannot show',
            'What you will check next',
          ],
        },
      },
      {
        check: {
          ask: 'Crime reports rose in a neighborhood after the department added patrols. Which is the most honest statement to residents?',
          replies: [
            'Patrols caused the crime wave',
            'Patrols have failed and should end',
            'Reports rose. That may mean more crime or more officers finding it. We will check.',
            'The numbers are meaningless',
          ],
          right: 2,
          why: 'Recorded crime depends on patrol and reporting as well as on crime itself. An honest answer names the possibilities and what will be checked, without panic or dismissal.',
        },
      },
      { say: 'Fairness has a human side. Counts about places should not become labels about people.' },
      { say: 'A hot spot is a place, not a neighborhood of suspects.' },
      {
        code: {
          title: 'Speak to the residents',
          kind: 'write',
          prompt: 'Recorded crime rose after new patrols began. Write 4 to 6 sentences (60 to 120 words) for a community meeting: what the numbers show, what they cannot show, and what you will check next.',
          starter: '',
          tests: [
            { name: '60 to 120 words', words: [60, 120] },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'Mentions patrols', uses: 'patrol|officer', flags: 'i' },
            { name: 'Admits uncertainty', uses: 'may|might|could|not sure|cannot', flags: 'i' },
            { name: 'Says what you will check', uses: 'check|compare|survey|review|look at', flags: 'i' },
            { name: 'No overclaiming', lacks: 'proves|definitely|obviously|guarantee', flags: 'i' },
          ],
          hints: [
            'Say plainly that reports went up after the patrols began.',
            'Name more than one possible reason, then say what you will check.',
          ],
          solution: 'Thank you for coming. Recorded crime in this neighborhood rose after the new patrols began. That could mean there is more crime, or it could mean officers are finding and recording offenses that used to go unnoticed. The numbers alone cannot tell us which. Over the next three months we will compare these reports with a resident survey and with nearby areas, and we will share the results here. I will tell you what we learn, including what we still do not know.',
          review: 'The professor looks for plain words, an honest statement of what the numbers cannot show, and a clear next step.',
          after: 'Calm, plain and honest. People trust that kind of answer.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you could say at a public meeting that is honest about what the data cannot show.',
          example: 'These numbers show what was reported, which is not the same as all the crime that happened.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, Unit 4. You will carry one real project through four lessons: a safety brief for a place you know.' },
    ],
    recap: [
      'Recorded crime reflects police activity and reporting as well as crime. More patrols can mean more recorded offenses.',
      'Prediction software trained on police records can feed on itself. Use self-reported crimes and check surveys.',
      'Share patterns, not people. Public maps round addresses, and public records laws let anyone ask for data.',
      'Speak in plain words, say what the numbers are out of, and say what they cannot show.',
    ],
    words: [
      { term: 'feedback loop', means: 'when a model\'s output changes the data it learns from' },
      { term: 'predictive policing', means: 'using data to guess where or when crime will happen' },
      { term: 'redact', means: 'to black out private details in a record before sharing it' },
      { term: 'public records law', means: 'a law that lets anyone ask a public agency for its records' },
      { term: 'open data', means: 'records an agency posts online for anyone to download' },
    ],
    homework: {
      deed: 'Write a plain-language answer about a crime statistic',
      how: '1. Find one crime statistic from a recent news story or your city\'s crime page. 2. Write what it counts, what it is out of, and one thing it cannot show. 3. Rewrite it in three sentences a neighbor with no statistics background could follow, using "about 1 in" instead of long decimals where you can. 4. Read it aloud to a friend or family member and ask what was unclear. Save the final version.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cj301-13',
    title: 'Project: plan a safety brief for your block',
    minutes: 12,
    goals: [
      'Choose a small place and one clear question about its safety',
      'List the public sources you will use and what each can tell you',
      'Set the boundaries and a schedule for four sittings',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, your project. Over four lessons you will write a real safety brief for a place you know, and you will keep it.',
        board: {
          title: 'CJ 301 · Lesson 13: Plan the project',
          lines: [
            'The project: a two-page safety brief for your block',
            'Lesson 13: plan it',
            'Lesson 14: do it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish and show it',
          ],
        },
      },
      { say: 'A safety brief is what an analyst or campus safety office might write: crime in a small area, why, and three changes the evidence supports.' },
      { say: 'Start by choosing the place. Pick somewhere small that you know: the blocks around your home, your campus, a park, a bus stop or a work lot.' },
      {
        say: 'Small is the secret. Twelve blocks you can walk in half an hour is a better project than a whole city you cannot see.',
        board: {
          title: 'Choosing your place',
          lines: [
            'Small enough to walk in 30 minutes',
            'A place you already use, so you notice change',
            'Public streets and spaces only',
            'Not a place that would put you at risk',
          ],
        },
      },
      { say: 'Next, a question. A vague wish like "make it safer" gives you nothing to work on.' },
      { say: 'A good question names the place, the kind of problem and what you want to learn.' },
      {
        check: {
          ask: 'Which is the best project question?',
          replies: [
            'When do car break-ins happen near my campus lot, and what could reduce them?',
            'Is my city safe?',
            'Why is crime bad?',
            'How can I catch criminals?',
          ],
          right: 0,
          why: 'It names the place, the problem and the goal, and it can be answered with data and a walk. The others are too big, too vague or not your job.',
        },
      },
      {
        say: 'Now line up your sources. Each one tells you something different, and each has the blind spots you learned in Unit 1.',
        board: {
          title: 'Sources for a block-level brief',
          lines: [
            'Local incident data: a police open data page or crime map',
            'A campus? The annual security report (Clery Act)',
            'The NCVS and FBI data for national context',
            'Your own daytime walk and notes',
            'CrimeSolutions for fixes that have evidence',
          ],
        },
      },
      { say: 'Many cities post incident data. If yours does not, try your county or state, or the FBI Crime Data Explorer.' },
      { say: 'Colleges that get federal aid publish a yearly campus security report.' },
      { say: 'Write down what you cannot get, too. If no block-level data exists, say so in your plan. Honest limits are part of the brief, not a failure.' },
      {
        check: {
          ask: 'Your city has no public incident map. What is the best move?',
          replies: [
            'Give up on the project',
            'Make up numbers that seem right',
            'Use county or state reports, ask the police, and note the limit in your brief',
            'Only write about your feelings',
          ],
          right: 2,
          why: 'Use the best real sources you can reach, ask politely, and say what is missing. Invented numbers would ruin the brief.',
        },
      },
      {
        say: 'Set the boundaries now. Stay on public streets in daylight, never enter private property, and never follow or photograph people.',
        board: {
          title: 'The ground rules',
          lines: [
            'Daylight walks, on public streets only',
            'Photograph places, never people',
            'No names, no victims\' details, no accusations',
            'Never confront anyone; leave if you feel unsafe',
          ],
        },
      },
      { say: 'Schedule four sittings of 15 to 45 minutes: this plan, then the data and the walk, then checking, then writing it up. Put them on a calendar today.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan in 4 to 7 sentences (50 to 120 words): the place, your question, your data sources, and your first step.',
          starter: '',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Names a question', uses: 'question|want to find|want to learn|ask', flags: 'i' },
            { name: 'Names a data source', uses: 'data|report|dashboard|police|map', flags: 'i' },
            { name: 'Says what comes first', uses: 'first|then|next', flags: 'i' },
          ],
          hints: [
            'Name the place and the question in your first two sentences.',
            'Then say which data you will use and what you will do first.',
          ],
          solution: 'My project covers the twelve blocks around my apartment. My question is when car break-ins happen there and what could reduce them. I will use my city police department\'s public incident data for the last eighteen months, plus a daytime walk of the streets. First I will download the data and save an untouched copy. Then I will count incidents by type, month and hour. Last, I will write a two-page brief with three recommendations.',
          review: 'The professor looks for a small place, a clear question, real sources, and a first step he can take this week.',
          after: 'A plan like that can be done in four sittings. That is the whole trick.',
        },
      },
      {
        note: {
          prompt: 'Write your own project question in one sentence, naming the place and the kind of problem.',
          example: 'When do bike thefts happen at my campus library, and what could reduce them?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you collect the numbers and walk the block. Bring your plan.' },
    ],
    recap: [
      'Choose a small place you know and a clear question that names the place, the problem and the goal.',
      'Line up real sources: local incident data, a campus security report, national data, your own walk and CrimeSolutions.',
      'Say what data you cannot get. Honest limits belong in the brief.',
      'Set ground rules: daylight, public streets, places and not people, no accusations. Then schedule four sittings.',
    ],
    words: [
      { term: 'safety brief', means: 'a short report on crime in a small area and what to change' },
      { term: 'open data', means: 'records an agency posts online for anyone to download' },
      { term: 'Clery Act', means: 'a U.S. law requiring colleges that get federal aid to publish campus crime reports' },
      { term: 'scope', means: 'how big the project is: its place, time period and question' },
    ],
    homework: {
      deed: 'Step 1 of your project: choose your place and write your plan',
      how: '1. Choose a small public place you know well. 2. Write your one-sentence question. 3. Find where its incident data lives: a police open data page, a crime map, a county report, or your campus\'s annual security report. If you cannot find any, write down who you would ask. 4. Write the plan paragraph from the lesson, and put four sittings on your calendar. 5. Save the plan; you will use it all unit.',
      link: 'https://cde.ucr.cjis.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cj301-14',
    title: 'Project: collect the numbers and walk the block',
    minutes: 13,
    goals: [
      'Download and keep incident data safely, and clean a working copy',
      'Count incidents by type, month and hour in a spreadsheet',
      'Walk your place by daylight and record what you see',
    ],
    steps: [
      {
        say: 'Today you do the work. You will collect the numbers, count them, and walk the place. Two kinds of evidence beat one, as Unit 1 taught.',
        board: {
          title: 'CJ 301 · Lesson 14: Do the project',
          lines: [
            'Get the data and save an untouched copy',
            'Clean a working copy',
            'Count by type, month and hour',
            'Walk the place by day and take notes',
          ],
        },
      },
      { say: 'First, download the last 12 to 24 months of data for your area. Save the file exactly as it came, with the date and where you got it.' },
      { say: 'Never edit that first file. Make a copy and work there.' },
      { say: 'If something goes wrong you can start over, and you can show anyone what you started with.' },
      {
        say: 'Cleaning comes next. Check dates are real dates, remove true duplicates, and make place names match. Log each change so you can repeat it.',
        board: {
          title: 'Cleaning checklist',
          lines: [
            'Dates are dates, not text',
            'Duplicates checked, not blindly deleted',
            'Addresses and street names made consistent',
            'Rows outside your area removed (and counted)',
            'A log of every change you made',
          ],
        },
      },
      {
        check: {
          ask: 'Your data has a few rows with no date. What is the best way to handle them?',
          replies: [
            'Delete them quietly',
            'Count how many there are, leave them out of date counts, and note it in your brief',
            'Give them today\'s date',
            'Throw out the whole dataset',
          ],
          right: 1,
          why: 'Do not hide them or invent dates. Count them, leave them out of date counts, and say so. The reader can then judge how much it matters.',
        },
      },
      { say: 'Now count. In a pivot table, put the offense type in the rows and the month in the columns.' },
      { say: 'Then make a second table: hour of day by day of week.' },
      {
        say: 'Look for what stands out: the top offense, the busiest hours, any month that jumps. Write each finding as a sentence with its number.',
        board: {
          title: 'Findings, written as sentences',
          lines: [
            'Weak: "Lots of thefts at night."',
            'Strong: "31 of 48 thefts (65%) were 10 PM to 6 AM."',
            'Always give the number and what it is out of',
            'Say the period: "from June to May"',
          ],
        },
      },
      {
        say: 'Use what you learned about small numbers. If a street has only three incidents, do not build a theory on it. Say the count is small.',
        board: {
          title: 'Small counts',
          lines: [
            '3 incidents on a street: say the count is small',
            'Prefer a year or more of data',
            'Add up nearby blocks if one is too thin',
            'Never build a theory on one month',
          ],
        },
      },
      { say: 'Then walk. Go by daylight on public streets for 20 to 30 minutes, with notes.' },
      { say: 'Look at lines of sight, lighting, entrances, upkeep and where people gather.' },
      {
        check: {
          ask: 'On your walk you see a parked car with bags on the seat. What do you do?',
          replies: [
            'Note it as an opportunity finding, such as valuables in view, and keep walking',
            'Open the door to check',
            'Photograph the license plate and post it online',
            'Wait nearby for a thief',
          ],
          right: 0,
          why: 'Valuables in view is a finding about opportunity. You are studying the place, so you record it and move on. Never touch property or watch for offenders.',
        },
      },
      { say: 'Come to the staged scene. Dale has set it up as a ground-floor apartment. Practice writing down what you see before you decide what it means.' },
      {
        lab: {
          title: 'Practice taking walk notes',
          at: 1,
          intro: 'Come to the staged scene. Practice a site walk with a notebook: record the facts first, in order, then the meaning.',
          steps: [
            {
              do: 'Look at the apartment door',
              see: 'The door has a deadbolt and a peephole. A pile of unopened mail lies on the floor, and a package sits outside.',
            },
            {
              do: 'Write the fact, not the guess',
              ask: 'Which is a good note?',
              replies: [
                'The tenant is careless and probably away',
                'Mail on the floor and a package outside the door',
                'A burglar has been here',
              ],
              right: 1,
              why: 'A good note says what you can see. "Careless" and "burglar" are guesses. Facts first, interpretation later.',
            },
            {
              do: 'Look at the windows',
              see: 'The front window faces a courtyard with a bench. Neighbors pass by often. The curtains are open.',
            },
            {
              do: 'Decide what it means',
              ask: 'What does the courtyard window give this apartment?',
              replies: [
                'Natural surveillance: people can see the front, and passersby can see it',
                'Weaker access control',
                'Nothing worth noting',
              ],
              right: 0,
              why: 'A front window watched by a courtyard is natural surveillance. Record it as a strength, not only as problems.',
            },
          ],
          record: 'In your own words: why do you write the facts first and your guesses afterward?',
          after: 'Good. In your real walk, list strengths and problems, with the fact for each.',
        },
      },
      {
        solve: {
          title: 'The evening share',
          prompt: 'Your cleaned data has 200 incidents in the last year. 50 of them happened between 6 PM and midnight. What percent happened in the evening?',
          answer: 25,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide the evening incidents by all incidents.',
            '50 ÷ 200 = 0.25.',
          ],
          solution: '50 ÷ 200 = 0.25, so 25 percent of incidents happened in the evening. Write it as a sentence: 50 of 200 incidents (25 percent) happened from 6 PM to midnight.',
          after: 'One in four in six hours. That is a finding with a number and a denominator.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you save the raw data untouched and keep a log of your changes?',
          look: ['raw', 'copy', 'log', 'repeat', 'check', 'original'],
          model: 'The untouched file lets you start over and prove what you began with. The log lets someone repeat or check every change, so people can trust the numbers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you check your work and improve it. Bring your counts and your notes.' },
    ],
    recap: [
      'Download the data, save an untouched copy with its date and source, and work on a cleaned copy with a log of changes.',
      'Count by offense type, month, and hour by day of week in a pivot table. Write each finding as a sentence with its number and what it is out of.',
      'Do not build a theory on small counts. Say the count is small.',
      'Walk by daylight on public streets. Record facts first, strengths and problems both, and never touch property or watch for offenders.',
    ],
    words: [
      { term: 'raw data', means: 'the file exactly as you downloaded it, kept untouched' },
      { term: 'working copy', means: 'the copy you clean and count, so the raw file stays safe' },
      { term: 'change log', means: 'a list of every change made to the data, so it can be repeated' },
      { term: 'walk notes', means: 'facts you record on a site walk before you decide what they mean' },
    ],
    homework: {
      deed: 'Step 2 of your project: get the data, count it, and walk your place',
      how: '1. Download your area\'s incident data for the last 12 to 24 months (or the nearest real source). Save it untouched and note the date and source. 2. Make a copy, clean it, and keep a change log. 3. Make two pivot tables: offense by month, and hour by day of week. 4. Write five findings as sentences with numbers. 5. Take a 20 to 30 minute daylight walk of your place and write at least six notes: facts first, strengths as well as problems.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cj301-15',
    title: 'Project: check your work and improve it',
    minutes: 13,
    goals: [
      'Check your numbers by redoing them a second way',
      'Find the weak spots in your own claims and soften or support them',
      'Get a fair reader\'s feedback and revise',
    ],
    steps: [
      {
        say: 'Today you turn into your own skeptic. A brief is only as good as its weakest number. You will check each one and tighten each claim.',
        board: {
          title: 'CJ 301 · Lesson 15: Check and improve',
          lines: [
            'Re-add and re-count your numbers',
            'Sample rows by hand',
            'Test each claim: compared with what?',
            'Ask a reader to try to confuse it',
          ],
        },
      },
      { say: 'Start with arithmetic. Re-add your totals a second way.' },
      { say: 'If your monthly counts do not sum to the yearly total, something is off. Find it before anyone else does.' },
      { say: 'Then sample by hand. Pick ten rows at random from your cleaned data and check each against the original file. If one is wrong, look for more like it.' },
      {
        say: 'Next, your categories. If you counted "theft from vehicle" and "burglary" together, did the data use those words the same way every month?',
        board: {
          title: 'Check the definitions',
          lines: [
            'Did the offense names stay the same all year?',
            'Is your area line the same for every row?',
            'Is each month complete, or only part of a month?',
            'Did the agency change how it records anything?',
          ],
        },
      },
      {
        check: {
          ask: 'Your monthly counts total 212, but your yearly total says 220. What do you do?',
          replies: [
            'Use 220, since it is higher',
            'Find the 8 missing incidents by checking each month and the cleaning log',
            'Round them both to 200',
            'Ignore it, because it is small',
          ],
          right: 1,
          why: 'Two totals that disagree mean an error somewhere, such as rows lost in cleaning or a month left out. Find it. Eight incidents can change a finding.',
        },
      },
      { say: 'Now test each claim with Unit 2. Is the count big enough to say anything?' },
      { say: 'Are you comparing with something? Did you use a rate or a count?' },
      {
        check: {
          ask: 'You write that crime on your block is "high." What is missing?',
          replies: [
            'Nothing; "high" is clear enough',
            'Your feelings about the block',
            'The year the block was built',
            'A comparison: a similar area, the city, or earlier months',
          ],
          right: 3,
          why: 'High compared with what? A claim needs a named comparison, ideally as a rate. Without one, "high" is only an impression.',
        },
      },
      { say: 'If you say crime is high, high compared with what? Compare with a nearby area, the whole city, or its own earlier months. Name the comparison.' },
      {
        say: 'Soften what the data cannot prove. "The bar caused the assaults" becomes "assaults rose after the bar opened, which may point to a link."',
        board: {
          title: 'Strong claim to honest claim',
          lines: [
            'Overclaim: "Crime here proves the lot is unsafe."',
            'Honest: "Most car break-ins here were overnight."',
            'Words that help: suggests, appears, may, in this data',
            'Words to avoid: proves, always, guarantees',
          ],
        },
      },
      { say: 'Watch for a story you like too much. If your favorite point has the smallest count, be suspicious. Analysts fool themselves this way.' },
      {
        say: 'Finally, ask someone to read your findings. A friend, classmate or neighbor is fine. Ask what they think you found.',
        board: {
          title: 'Ask your reader',
          lines: [
            'What do you think I found?',
            'Which number or word confused you?',
            'What is missing?',
            'What would you do with this?',
          ],
        },
      },
      { say: 'Come to the demonstration table. A draft is laid out on the results table. Check its numbers the way you will check your own.' },
      {
        lab: {
          title: 'Check a draft\'s numbers',
          at: 0,
          intro: 'Come to the demonstration table. A draft table of break-ins is on the results table. Check it as a skeptical reviewer.',
          steps: [
            {
              do: 'Read the draft table',
              see: 'The draft says: January 12 break-ins, February 9, March 15. Total for the quarter: 40. It also says: "Break-ins are exploding."',
            },
            {
              do: 'Re-add the total',
              ask: 'What is 12 + 9 + 15?',
              replies: ['36', '40', '38'],
              right: 0,
              why: '12 + 9 = 21, and 21 + 15 = 36. The draft says 40, so its total is wrong by 4.',
            },
            {
              do: 'Test the claim',
              ask: 'Is "break-ins are exploding" supported by 12, 9, 15?',
              replies: [
                'Yes, 15 is higher than 12',
                'No: the counts are small and one month only, so it is too strong',
                'Yes, because the quarter had many break-ins',
              ],
              right: 1,
              why: 'Three small monthly counts that go down and then up are not an explosion. Honest wording would say counts varied between 9 and 15.',
            },
            {
              do: 'Fix the line',
              ask: 'Which is the best replacement for the draft\'s last line?',
              replies: [
                'Break-ins are skyrocketing and getting worse',
                'There were 36 break-ins over three months, between 9 and 15 a month',
                'There were more break-ins than anywhere else',
              ],
              right: 1,
              why: 'It states the real total, the range and the period, with no unsupported claim. The others overreach or compare with nothing.',
            },
          ],
          record: 'In your own words: what is the first thing you will re-check in your own numbers?',
          after: 'That is the reviewer\'s habit. Catch your own errors before a reader does.',
        },
      },
      {
        code: {
          title: 'Fix an overclaim',
          kind: 'write',
          prompt: 'Rewrite this overclaim so it fits a year of data from one street: "Crime on Oak Street proves the new bar caused violence." Use 1 to 3 sentences, 30 to 70 words.',
          starter: 'Crime on Oak Street proves the new bar caused violence.',
          tests: [
            { name: '30 to 70 words', words: [30, 70] },
            { name: '1 to 3 sentences', sentences: [1, 3] },
            { name: 'Uses careful wording', uses: 'suggest|may|appear|could|might', flags: 'i' },
            { name: 'Offers a comparison', uses: 'compar|other|before|similar', flags: 'i' },
            { name: 'Avoids "prove" and "caused"', lacks: 'prove|caused', flags: 'i' },
          ],
          hints: [
            'Say what the data shows: assaults rose after the bar opened.',
            'Say what it cannot show, and what comparison you would add.',
          ],
          solution: 'Assaults on Oak Street rose after the bar opened, which may point to a link. A year of data from one street cannot show that the bar is the reason, because other things changed too. To test it, I would compare Oak Street with similar streets and look at the months before the bar opened.',
          review: 'The professor looks for careful wording, what the data can and cannot show, and a comparison that would test the idea.',
          after: 'Honest and still useful. That is a claim you can defend.',
        },
      },
      {
        note: {
          prompt: 'List three questions you will ask the friend who reads your findings.',
          example: 'What do you think I found? Which number confused you? What would you want to know next?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you finish the brief, show it to someone, and learn how to put it on a résumé.' },
    ],
    recap: [
      'Check numbers a second way: re-add the totals, sample ten rows by hand against the original, and find any mismatch.',
      'Check definitions: the same offense names, the same area line, complete months and no change in how the agency records.',
      'Test each claim with Unit 2: big enough, compared with what, rate or count. Soften what the data cannot prove.',
      'Ask a fair reader what they think you found. Revise where they were confused.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick second look to see whether a number makes sense' },
      { term: 'overclaim', means: 'a statement stronger than the evidence allows' },
      { term: 'peer review', means: 'having another person check your work before it is shared' },
      { term: 'comparison area', means: 'a similar place you set beside your own to judge it fairly' },
    ],
    homework: {
      deed: 'Step 3 of your project: check your numbers and revise your claims',
      how: '1. Re-add every total a second way and fix any mismatch. 2. Pick ten rows from your cleaned data and check each against the raw file. 3. Write each finding with the comparison it needs: a nearby area, the city or earlier months. 4. Rewrite any claim with "proves" or "caused" in it. 5. Ask one person to read your findings and tell you what they think you found. Note what confused them and change it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cj301-16',
    title: 'Project: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Finish a two-page safety brief with ranked recommendations',
      'Share it with someone who can use it',
      'Describe the project on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'This is the last step. You have a plan, data, notes and a checked set of findings. Now you finish the brief, show it, and make it count.',
        board: {
          title: 'CJ 301 · Lesson 16: Finish and show it',
          lines: [
            'Assemble the two-page brief',
            'Rank three recommendations by evidence',
            'Share it with someone who can use it',
            'Name it on a résumé and in an interview',
          ],
        },
      },
      {
        say: 'Here is the shape of the brief. Page one is the answer. Page two is the support. A busy reader should get the point from page one alone.',
        board: {
          title: 'The two-page brief',
          lines: [
            'Page 1: question, three findings with numbers',
            'Page 1: three recommendations, strongest first',
            'Page 2: what you saw on the walk',
            'Page 2: sources, dates, limits and what you would check next',
          ],
        },
      },
      { say: 'Each finding gets a number and what it is out of, in a sentence a neighbor could follow. Use one small table or chart, not five.' },
      { say: 'Make your three recommendations changes someone can really do: lighting, locked cars, a trimmed hedge, a patrol at certain hours, a sign.' },
      {
        say: 'Rank them by strength of evidence, as Lesson 4 taught, and say where each idea comes from: a CrimeSolutions rating, a trial or CPTED.',
        board: {
          title: 'Rank by evidence and cost',
          lines: [
            'Strong evidence, low cost: do first',
            'Some evidence, low cost: try it',
            'Mixed evidence, high cost: study before buying',
            'Say honestly which tier each belongs to',
          ],
        },
      },
      {
        check: {
          ask: 'You can recommend a $5 bulb or a $6,000 camera system. Your sources show good support for lighting and mixed results for cameras. What do you do?',
          replies: [
            'Recommend only the cameras',
            'Recommend lighting first, mention cameras as something to study, and say why',
            'Recommend both equally',
            'Recommend neither',
          ],
          right: 1,
          why: 'Rank by evidence and cost. Lighting is cheap and well supported, so it goes first. Cameras get a careful mention with the reason you rank them lower.',
        },
      },
      { say: 'End page two with limits: what you could not get, which counts were small, and what you would check next.' },
      { say: 'A reader trusts a brief that says what it does not know.' },
      { say: 'Then show it. Send it to someone who can use it: a campus safety office, a neighborhood association, a landlord or a professor.' },
      { say: 'Write a short note with it. Say who you are, what the brief is, and the one finding or request that matters most. Keep it polite and brief.' },
      {
        check: {
          ask: 'You are sending the brief to your neighborhood association. What should the cover note do?',
          replies: [
            'Say who you are, what the brief is, and the one request that matters, in a few sentences',
            'Repeat the whole brief',
            'Blame a named neighbor',
            'Say nothing about what you want',
          ],
          right: 0,
          why: 'A short note that says who you are, what is attached and what you ask for gets read. The others waste time or name people, which the brief never does.',
        },
      },
      {
        say: 'Now make it count for your future. On a résumé, start with a strong verb, name the tool, give the numbers and say what you produced.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: "Responsible for a crime project."',
            'Strong: "Analyzed 18 months of police incident data for a',
            '  12-block area in Google Sheets and wrote a two-page',
            '  brief with three evidence-based recommendations."',
          ],
        },
      },
      { say: 'In an interview, tell it in thirty seconds: the question, what you did, what you found and what you would do next. Practice it aloud twice.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet of 1 to 2 sentences (25 to 55 words) for your project. Start with a strong verb, name the tool, and include a number.',
          starter: 'Responsible for helping with a crime project.',
          tests: [
            { name: '25 to 55 words', words: [25, 55] },
            { name: '1 to 2 sentences', sentences: [1, 2] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a tool or data', uses: 'Sheets|Excel|spreadsheet|data|map', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|helping with', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Analyzed, Mapped or Wrote.',
            'Name the tool, one number, and what you produced.',
          ],
          solution: 'Analyzed 18 months of police incident data for a 12-block area in Google Sheets, found that 70 percent of car break-ins happened overnight, and wrote a two-page brief with three evidence-based recommendations.',
          review: 'The professor looks for a strong verb, a named tool, a real number and what the project produced.',
          after: 'That line is true, specific and easy to ask about. Use your own numbers.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a strong résumé line and a strong 30-second interview answer for this project?',
          look: ['verb', 'tool', 'number', 'question', 'found', 'result'],
          model: 'Both are specific: the question, what you did with which tool, a real number from your findings and what you produced or would do next. Vague words like "helped with" say nothing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'What next? Take CJ 302 on investigation and a statistics class, and learn a free mapping tool such as QGIS.' },
      { say: 'Crime analysts also have a professional group, the International Association of Crime Analysts.' },
    ],
    recap: [
      'A brief puts the answer on page one: the question, three numbered findings and three recommendations, strongest evidence first.',
      'Page two holds the walk, sources, dates, limits and what you would check next. Say what you do not know.',
      'Share it with someone who can use it, with a short cover note: who you are, what it is and what you ask.',
      'On a résumé, use a strong verb, the tool, a real number and what you produced. In an interview, tell it in thirty seconds.',
    ],
    words: [
      { term: 'recommendation', means: 'a specific change you advise, with the evidence for it' },
      { term: 'portfolio', means: 'a collection of your work to show an employer or school' },
      { term: 'cover note', means: 'a short message that introduces what you are sending' },
      { term: 'GIS', means: 'geographic information systems: software for mapping data such as crime' },
      { term: 'IACA', means: 'the International Association of Crime Analysts, a professional group' },
    ],
    homework: {
      deed: 'Step 4 of your project: finish the brief, send it, and write your résumé line',
      how: '1. Assemble the two-page brief: page one with your question, three numbered findings and three recommendations ranked by evidence; page two with your walk notes, sources, dates and limits. 2. Save it as a PDF. 3. Send it with a short cover note to one real person or office that could use it, or to a friend or professor if no one fits. 4. Write your résumé line and a 30-second spoken version, and say it aloud twice. 5. Keep the brief, the data and the notes in one folder.',
      link: 'https://iaca.net',
    },
  },
];

export const EXAM = [
  {
    ask: 'A survey finds 960 burglaries happened in a city while police recorded 240. What is the best description of the gap?',
    replies: [
      'It is the dark figure: crime not reported or recorded',
      'It shows the survey is useless',
      'It proves police are hiding crime',
      'It is due to the old hierarchy rule only',
    ],
    right: 0,
    why: 'The gap between what happens and what is recorded is the dark figure. Many crimes never come to police, which is why surveys are a useful second source.',
  },
  {
    ask: 'A girl starts using drugs after older cousins show her how, hand her the first dose and treat it as normal. Which theory explains it best?',
    replies: [
      'Strain theory',
      'Differential association and social learning',
      'Social control theory',
      'Routine activity theory',
    ],
    right: 1,
    why: 'She learned the method and the attitudes in a close group that rewarded it. That is differential association and social learning.',
  },
  {
    ask: 'A man is beaten and robbed in one incident. Which system counts both offenses?',
    replies: [
      'The old summary system, using the hierarchy rule',
      'No system counts both',
      'NIBRS, which records each offense in an incident',
      'Only the NCVS, never the police',
    ],
    right: 2,
    why: 'The old hierarchy rule counted only the most serious offense. NIBRS records each offense, up to ten an incident, with details.',
  },
  {
    ask: 'A teen with no legal route to the things his peers have starts selling stolen goods to get them. Which theory best fits?',
    replies: ['Routine activity', 'Social control', 'Learning theory', 'Strain'],
    right: 3,
    why: 'A goal with blocked legal means, answered by illegal ones, is strain theory in Merton\'s sense.',
  },
  {
    ask: 'According to Hirschi\'s control theory, which of these is a social bond that holds people back from crime?',
    replies: [
      'Commitment: having something to lose',
      'Strain from blocked goals',
      'Differential association with offenders',
      'Rationalizing the offense',
    ],
    right: 0,
    why: 'Attachment, commitment, involvement and belief are Hirschi\'s four bonds. Commitment is what a person would lose by offending.',
  },
  {
    ask: 'Which finding is called the age-crime curve?',
    replies: [
      'Offending is highest in old age',
      'Offending is constant across the life course',
      'Offending peaks in the late teens to early twenties, then falls',
      'Offending falls through the teens and then rises',
    ],
    right: 2,
    why: 'Offending rises in the teens, peaks in the late teens or early twenties and declines through adulthood, even without intervention.',
  },
  {
    ask: 'A city finds half its robberies occur on a few percent of its street segments. What is the best response?',
    replies: [
      'Spread effort evenly across the whole city',
      'Aim focused, evidence-based efforts at those places',
      'Ignore the pattern, since crime is random',
      'Change the definition of robbery',
    ],
    right: 1,
    why: 'Concentration means a small, well-aimed effort can reach a large share of the problem, the logic behind hot spots approaches.',
  },
  {
    ask: 'A burglar finds an empty house with a laptop in view and a dark yard. In routine activity terms, which element is missing?',
    replies: [
      'A capable guardian',
      'A suitable target',
      'A motivated offender',
      'A weapon',
    ],
    right: 0,
    why: 'The target is visible and the offender is present. The element missing is someone able to see and intervene, a capable guardian.',
  },
  {
    ask: 'A mayor says robberies fell 12 percent after a youth program began. What is the strongest reason to doubt it caused the drop?',
    replies: [
      'Youth programs are always useless',
      'Robbery cannot be measured',
      'Mayors are never right',
      'No comparison: robberies may have been falling anyway',
    ],
    right: 3,
    why: 'A before-and-after change has no comparison group, so it cannot separate the program from other causes such as a falling trend.',
  },
  {
    ask: 'In a trial, 40 of 100 in the control group and 30 of 100 in the program group were arrested. By what percent did the program cut the arrest rate?',
    replies: ['10 percent', '25 percent', '30 percent', '40 percent'],
    right: 1,
    why: 'The drop is 10 per 100, out of a control rate of 40. 10 ÷ 40 = 0.25, a 25 percent reduction, which is 10 percentage points.',
  },
  {
    ask: 'A town of 60,000 recorded 90 assaults in a year. What is its assault rate per 100,000 people?',
    replies: ['90', '54', '150', '1,500'],
    right: 2,
    why: '90 ÷ 60,000 = 0.0015, and times 100,000 is 150 per 100,000. A rate lets you compare it with any other place.',
  },
  {
    ask: 'A village of 4,000 had no homicides last year and one this year. A headline calls it a surge. What is the best reading?',
    replies: [
      'One event in a tiny population swings the rate, so look at several years before saying much',
      'It proves the village has become dangerous',
      'Rates cannot be used for villages at all',
      'The count last year must have been wrong',
    ],
    right: 0,
    why: 'Small counts make rates jump from one event. Several years of data, or the plain count, give a fairer picture than one year.',
  },
  {
    ask: 'A city starts a program on the five blocks with the most robberies last year. This year those blocks have fewer. What should you suspect?',
    replies: [
      'That the program surely cut robberies by that amount',
      'That the data was falsified',
      'That robberies always fall in winter',
      'Regression to the mean: unusually bad blocks often improve on their own',
    ],
    right: 3,
    why: 'Blocks picked for an extreme year tend to drift back toward normal. A comparison with similar blocks that got no program shows how much is real.',
  },
  {
    ask: 'Patrols cut a hot spot from 60 to 36 incidents, while blocks next door rose from 40 to 46. What is the fair summary?',
    replies: [
      'The program failed because the neighbors rose',
      'Some crime may have moved, but the total fell from 100 to 82',
      'Displacement erased the gain completely',
      'Nothing can be said about it',
    ],
    right: 1,
    why: 'Add the nearby blocks back in: 100 before, 82 after. The total fell by 18, so any displacement offset only part of the gain.',
  },
  {
    ask: 'A hedge hides a building\'s front door from the street. What is the best low-cost fix, and which CPTED idea does it help?',
    replies: [
      'Add a fence, for territorial reinforcement',
      'Buy a camera, for maintenance',
      'Trim the hedge, for natural surveillance',
      'Paint the door, for access control',
    ],
    right: 2,
    why: 'Trimming the hedge lets neighbors and passersby see the door, which is natural surveillance. It is cheap and quick, so it goes high on a list.',
  },
  {
    ask: 'You write a bulletin to a patrol commander about a rise in car break-ins. What should the first sentence do?',
    replies: [
      'State what changed and by how much, such as the rise and its timing',
      'Describe how you built your spreadsheet',
      'Name a likely suspect',
      'Explain several theories of crime',
    ],
    right: 0,
    why: 'Bottom line first: a busy reader should get the finding in one sentence. Method comes later, and a pattern bulletin never names a suspect.',
  },
  {
    ask: 'Which is an outcome rather than an output of a youth program?',
    replies: [
      '120 youths enrolled',
      '40 workshops were held',
      '$300,000 was spent',
      'Participants had fewer arrests than a similar comparison group',
    ],
    right: 3,
    why: 'Outcomes are real changes for people, compared with a fair group. Enrollment, workshops and dollars are inputs and outputs, not results.',
  },
  {
    ask: 'A department wants software that predicts crime locations from past arrests. What is the main risk to raise?',
    replies: [
      'Arrests are always too few to use',
      'Arrests reflect where police patrol, so the software can send patrols back to the same places',
      'Software cannot read dates',
      'Arrests are collected by victims',
    ],
    right: 1,
    why: 'Where officers go shapes what is recorded. A model trained on that record can feed on itself, so use self-reported crimes and check against other data.',
  },
  {
    ask: 'For your block brief you find only 12 incidents in a year. What is the best way to write it up?',
    replies: [
      'Say that crime there is exploding',
      'Throw out the project',
      'Report the count honestly, say it is small, and widen the area or period if you can',
      'Compare it with a city of one million using raw counts',
    ],
    right: 2,
    why: 'Small counts support few claims. State the real number, say it is small, and widen the place or time to see a clearer pattern.',
  },
  {
    ask: 'Why do you save the downloaded data file untouched and work in a copy with a log of changes?',
    replies: [
      'So you or a reader can redo and check every step from the original',
      'Because copies are always more accurate',
      'To hide mistakes from readers',
      'Because agencies require it by law',
    ],
    right: 0,
    why: 'The untouched file and the change log let anyone repeat your work from the start, which is what makes the numbers trustworthy.',
  },
];
