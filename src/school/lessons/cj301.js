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
];
