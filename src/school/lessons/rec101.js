// REC 101 — Foundations of Recreation & Leisure. Professor Beau Landreneau, the
// Gym Floor (the Fieldhouse, Laurelcrest). Why people play and what leisure does
// for health, the kinds of organizations that run recreation, how to include
// everyone, and the careers in the field. Its stations: 0 the demonstration table
// (is it leisure?), 1 the gym floor (Noor's game of tag, made fair), 2 the
// climbing wall (the partner check a wall attendant does). The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rec101-1',
    title: 'Why people play: leisure and wellbeing',
    minutes: 12,
    goals: [
      'Tell leisure from work and obligation using three tests',
      'Name the physical, mental and social benefits of recreation',
      'Turn a weekly activity guideline into a daily plan',
    ],
    steps: [
      {
        say: "Welcome to the Gym Floor. I'm Professor Landreneau. Before we run anything, we answer a question: why do people play at all?",
        board: {
          title: 'REC 101 · Lesson 1: Why people play',
          lines: [
            'What leisure is, and what it is not',
            'What recreation does for body, mind and friendships',
            'How much activity the U.S. guidelines ask for',
            "Today: from a hobby to a person's wellbeing",
          ],
        },
      },
      { say: 'I taught gym to eight-year-olds for ten years. The kid who was picked last never forgot it. That is why I teach this class.' },
      {
        say: 'Start with the word leisure. People use it three ways: as free time, as an activity, and as a state of mind. Real leisure has all three.',
        board: {
          title: 'Three tests for leisure',
          lines: [
            '1. Time: it happens when you are free of duties',
            '2. Choice: you picked it, nobody made you',
            '3. Enjoyment: you do it for its own sake, not for pay',
            'Fail a test and it starts to feel like work',
          ],
        },
      },
      { say: 'Recreation comes from the Latin recreare: to refresh or restore. It is what we do in leisure time that renews us.' },
      { say: 'Notice that the activity itself does not decide it. Cooking dinner is a chore for one person and a joy for another.' },
      {
        check: {
          ask: 'Marcus plays pickup basketball because he loves it. Jake plays because his coach requires it and grades him. Who is in leisure?',
          replies: ['Both, since it is the same game', 'Marcus, because he chose it and enjoys it', 'Jake, since he gets exercise'],
          right: 1,
          why: 'The tests are about choice and enjoyment, not the game. Jake is under an obligation, so for him it is closer to work. The same court can hold both.',
        },
      },
      {
        say: 'Now, why does it matter? The World Health Organization defines health as physical, mental and social wellbeing, not just the absence of disease.',
        board: {
          title: 'Wellbeing has three sides',
          lines: [
            'Body: strength, heart health, sleep, energy',
            'Mind: less stress, better mood, a sense of mastery',
            'Social: friends, teams, belonging',
            'Recreation can feed all three at once',
          ],
        },
      },
      { say: 'Body first. The U.S. Physical Activity Guidelines say adults need at least 150 minutes a week of moderate activity, plus muscle work on two days.' },
      { say: 'Children and teens, ages 6 to 17, need about 60 minutes of activity every day. Most of it should be fun, because fun is what keeps them coming back.' },
      { say: 'Now the mind. Regular activity lowers the risk of depression and eases stress. Doing something absorbing gives your worries a rest.' },
      {
        say: 'A psychologist named Mihaly Csikszentmihalyi called that absorption flow. It shows up when the challenge matches your skill.',
        board: {
          title: 'Flow: challenge meets skill',
          lines: [
            'Challenge far below skill: boredom',
            'Challenge far above skill: anxiety',
            'Challenge matched to skill: flow',
            'A good program adjusts the challenge for each person',
          ],
        },
      },
      { say: 'The social side is the one people forget. A team, a class or a campsite gives a person belonging, and loneliness is a health risk too.' },
      {
        check: {
          ask: 'A rec center offers a climbing wall where every route is very hard. Many first-timers quit within minutes. What is the likely problem?',
          replies: ['Climbing is bad for wellbeing', 'The challenge is far above their skill', 'The routes are too easy', 'People dislike being with others'],
          right: 1,
          why: 'Challenge far above skill produces anxiety, not flow. Adding easy routes and grading them all brings beginners back. Matching challenge to skill is a program planner’s job.',
        },
      },
      {
        solve: {
          title: 'Turning a weekly guideline into a plan',
          prompt: 'Rosa wants to hit the adult guideline of 150 minutes a week by taking the same brisk walk on five days. How long is each walk?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Divide the weekly total by the number of days she walks.',
            '150 ÷ 5 = ?',
          ],
          solution: '150 minutes a week ÷ 5 days = 30 minutes a walk. A plan that fits a person’s real week is a plan she can keep.',
          after: 'Thirty minutes. Big goals become small, repeatable habits. That is the heart of recreation planning.',
        },
      },
      {
        lab: {
          title: 'Is it leisure? Four cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have four cards, each one a real person. Apply our three tests to each.',
          steps: [
            {
              do: 'Turn over card one: the lifeguard',
              ask: 'A lifeguard sits in her chair for a six-hour paid shift at the pool. Is this leisure for her?',
              replies: ['Yes, she is at a pool', 'No, it is paid work with duties', 'Yes, she can see people having fun'],
              right: 1,
              why: 'It is a paid duty, so the time and choice tests fail. For the swimmers it is leisure. Recreation staff work so that other people can play.',
            },
            {
              do: 'Turn over card two: the long bike ride',
              see: 'Sam has a free Saturday and no plans. He picks a long bike ride because he wants to, and he comes home tired and happy. All three tests pass: free time, free choice, enjoyment.',
            },
            {
              do: 'Turn over card three: the league he dreads',
              ask: 'Tom dreads his rec league game but keeps going so his friends will not be upset. Which test fails most clearly?',
              replies: ['Time', 'Choice', 'Pay'],
              right: 1,
              why: 'He is not free to stop without guilt, so it is no longer his choice. A good program makes it easy to say no without shame.',
            },
            {
              do: 'Turn over card four: painting with Grandpa',
              see: 'Lena paints with her grandfather after dinner. Neither is good at it, neither cares. It passes all three tests, and it feeds the social side of wellbeing too.',
            },
          ],
          record: 'In your own words: think of one thing you do that is true leisure. How do you know it passes all three tests?',
          after: 'Good. Notice that a program you design cannot force leisure. You can only set up the conditions for it.',
        },
      },
      {
        note: {
          prompt: 'Write a paragraph: name one recreation activity from your own life and say how it helps your body, your mind and your friendships.',
          example: 'Pickup soccer on Sundays: it gets my heart rate up, clears my head after a week of classes, and it is how I know most of my neighbors.',
        },
      },
      { pause: PAUSE },
      { say: 'So when someone asks what recreation is for, the honest answer is: for being a whole person. You will build that into everything you plan.' },
    ],
    recap: [
      'Leisure passes three tests: free time, free choice and enjoyment for its own sake.',
      'Recreation supports wellbeing in three ways: body, mind and social connection.',
      'U.S. guidelines: adults 150 minutes a week of moderate activity, children and teens 60 minutes a day.',
      'Flow appears when challenge matches skill, so good programs adjust challenge for each person.',
    ],
    words: [
      { term: 'leisure', means: 'free time spent on something you choose and enjoy for its own sake' },
      { term: 'recreation', means: 'an activity done in leisure time that refreshes or restores you' },
      { term: 'wellbeing', means: 'good physical, mental and social health, not just the lack of illness' },
      { term: 'flow', means: 'deep absorption when an activity’s challenge matches your skill' },
      { term: 'intrinsic motivation', means: 'doing something because you enjoy it, not for a reward or order' },
    ],
    homework: {
      deed: 'Run the three leisure tests on your own week',
      how: 'List five things you did this week outside class and work. For each, mark whether it passed the tests of free time, free choice and enjoyment. Circle the one that felt most like true leisure and write one sentence on why. If none passed, plan one thing for tomorrow that would.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rec101-2',
    title: 'Public parks, camps, resorts and nonprofits',
    minutes: 12,
    goals: [
      'Tell public, nonprofit and commercial recreation providers apart',
      'Explain how each kind pays for what it does',
      'Match a community need to the kind of organization that fits it',
    ],
    steps: [
      {
        say: 'Today we look at who actually runs recreation. Almost every program you have ever joined came from one of four kinds of organization.',
        board: {
          title: 'REC 101 · Lesson 2: Who provides recreation',
          lines: [
            'Public: parks and recreation departments',
            'Nonprofit: YMCA, clubs, community groups',
            'Commercial: resorts, gyms, cruise lines',
            'Therapeutic: hospitals and care settings',
          ],
        },
      },
      { say: 'The difference is mostly about two questions. Who owns it, and who pays for it? The answers shape everything else.' },
      {
        say: 'Public recreation is run by government. A city runs ball fields and pools. A state runs parks. The federal government runs the national parks.',
        board: {
          title: 'Public recreation',
          lines: [
            'City or county: pools, fields, rec centers, playgrounds',
            'State: state parks and beaches, forests',
            'Federal: National Park Service, national forests',
            'Paid mainly by taxes, plus fees and grants',
          ],
        },
      },
      { say: 'The first national park, Yellowstone, was set aside in 1872. The National Park Service was created in 1916 to look after them.' },
      { say: 'Public programs aim to serve everyone who lives there. That makes affordability and access the center of the job.' },
      {
        say: 'Camps come in two shapes. Day camps send children home each evening. Resident camps, or overnight camps, keep them for a week or more.',
        board: {
          title: 'Camps',
          lines: [
            'Day camp: home each night, often run by a city or the Y',
            'Resident camp: sleep over, a whole community for a week or more',
            'Staff are often students working a summer',
            'The American Camp Association accredits camps',
          ],
        },
      },
      {
        say: 'Nonprofits are organizations whose surplus goes back into the mission instead of to owners. The YMCA and Boys and Girls Clubs are examples.',
        board: {
          title: 'Nonprofit does not mean no money',
          lines: [
            'In the U.S. many are 501(c)(3) tax-exempt charities',
            'They may earn more than they spend',
            'Any surplus goes back into the mission',
            'Funding: fees, donations, grants, volunteers',
          ],
        },
      },
      {
        check: {
          ask: 'A youth sports league charges small fees, takes donations and pays its director a salary. At year end it has $2,000 left over. What happens?',
          replies: ['It stays with the league for its mission, since no owner can take it', 'The director may keep it', 'It must be returned to donors', 'The league loses its nonprofit status'],
          right: 0,
          why: 'A nonprofit can earn a surplus. The rule is that it cannot be paid out to owners or insiders. It goes into programs, equipment or reserves.',
        },
      },
      {
        say: 'Commercial recreation is a business. A resort, a ski area, a bowling alley or a cruise line sells experiences, and guests pay.',
        board: {
          title: 'Commercial recreation',
          lines: [
            'Owned by a business; guests pay the full price',
            'Resorts and cruise lines hire activity staff and directors',
            'Quality and reviews decide whether people come back',
            'Profit is the goal, but good service earns it',
          ],
        },
      },
      { say: 'Cruise lines and resorts hire activity directors who plan the days: games, classes, shows, kids clubs. It is a real recreation job.' },
      { say: 'The fourth is therapeutic recreation, in hospitals and care homes. It is set apart by purpose: using activity to help someone recover or cope.' },
      {
        check: {
          ask: 'A town has a park with no funding for a summer program for teens from low-income families. Which provider is the most natural fit?',
          replies: ['A luxury resort', 'The city parks department, with grants and low fees', 'A commercial cruise line'],
          right: 1,
          why: 'Public departments exist to serve all residents and can use taxes and grants to keep fees low. A resort or cruise line has to charge the full price.',
        },
      },
      { say: 'Real communities mix all of these. A nonprofit may rent a city field. A resort may partner with a camp. Know whom to call.' },
      {
        code: {
          title: 'Match a program to a provider',
          kind: 'write',
          prompt: 'A neighborhood wants a free after-school program for ten-year-olds. In a short paragraph, name which kind of organization should run it and how it would be paid for.',
          starter: '',
          tests: [
            { name: 'Between 35 and 120 words', words: [35, 120] },
            { name: 'Names a kind of provider', uses: '\\b(public|parks? department|city|nonprofit|non-profit|YMCA|commercial)\\b', flags: 'i' },
            { name: 'Says how it is paid for', uses: '\\b(tax|taxes|grant|grants|donation|donations|fees?|sponsor)\\w*', flags: 'i' },
            { name: 'At least two sentences', sentences: [2, null] },
          ],
          hints: [
            'Start with the provider: public, nonprofit or commercial. Pick the one whose purpose fits a free program.',
            'Then say where the money comes from: taxes, grants, donations or small fees.',
          ],
          solution: 'A nonprofit such as the local Boys and Girls Club, or the city parks department, should run it, because both exist to serve the community rather than earn a profit. It could be paid for by grants, donations from local businesses and, for a public provider, tax money. Any small fees could use a sliding scale so that no child is turned away.',
          review: 'The answer should pick public or nonprofit (a commercial provider would have to charge), and name at least one real funding source. Praise a mention of access or sliding fees.',
          after: 'Good match. Whoever runs it, the question was who owns it and who pays.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a nonprofit recreation group and a commercial one?',
          look: ['owner', 'profit', 'mission', 'surplus'],
          model: 'A nonprofit puts any surplus back into its mission and cannot pay it to owners, while a commercial business can pay profit to its owners. Both can charge fees and both can have paid staff.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you walk past a pool or a park sign, read who runs it. You will start to see the whole map.' },
    ],
    recap: [
      'Four kinds of providers: public, nonprofit, commercial and therapeutic.',
      'Public recreation is funded mainly by taxes and run to serve the whole community.',
      'A nonprofit can earn a surplus, but it goes back into the mission, not to owners.',
      'Commercial recreation sells experiences and must cover costs and earn a profit.',
    ],
    words: [
      { term: 'public recreation', means: 'recreation run by city, county, state or federal government and paid for mostly by taxes' },
      { term: 'nonprofit', means: 'an organization whose surplus goes back into its mission, not to owners' },
      { term: 'commercial recreation', means: 'recreation sold by a business for a profit' },
      { term: 'resident camp', means: 'a camp where children sleep over for a week or more' },
      { term: 'therapeutic recreation', means: 'using activity to help people recover or cope with illness or disability' },
      { term: 'accreditation', means: 'an outside group checking that a program meets set standards' },
    ],
    homework: {
      deed: 'Map the recreation providers in your town',
      how: 'Find five places or programs near you that offer recreation, for example a park, a gym, a church league, a camp and a resort or arcade. For each, find out who runs it (public, nonprofit or commercial) and how it pays for itself. Write one line each. A website’s “about” or “fees” page usually tells you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rec101-3',
    title: 'Inclusion and access',
    minutes: 13,
    goals: [
      'Name the barriers that keep people out of recreation',
      'Explain how the ADA and universal design shape a program',
      'Change a game so that nobody is left out',
    ],
    steps: [
      {
        say: "I told you the kid picked last stays with you. Today is how we make sure there's no last. It's called inclusion.",
        board: {
          title: 'REC 101 · Lesson 3: Inclusion and access',
          lines: [
            'Who gets left out, and why',
            'The ADA and universal design',
            'Five kinds of barriers',
            'Fixing a game on the gym floor',
          ],
        },
      },
      { say: 'Access means a person can reach and take part. Inclusion goes further: they belong, and the program is built with them in mind.' },
      {
        say: 'Barriers come in different kinds. Most programs fail at one of five places, and it is often not the one you expect.',
        board: {
          title: 'Five barriers',
          lines: [
            'Physical: stairs, narrow doors, uneven ground',
            'Communication: small print, no sign language, one language',
            'Cost: fees, gear, travel that a family cannot pay',
            'Transportation: no bus, no ride, a far location',
            'Attitude: assumptions, teasing, "that is not for you"',
          ],
        },
      },
      { say: 'Cost is a big one. If a swim class costs $120 and a family has a tight month, that family is shut out as surely as a wall would do it.' },
      {
        say: 'In the U.S., the Americans with Disabilities Act of 1990 requires state and local government programs and public businesses to include everyone.',
        board: {
          title: 'The ADA, in short',
          lines: [
            'Signed in 1990; covers state and local government programs',
            'It also covers businesses open to the public',
            'Programs must make reasonable modifications',
            'Buildings and facilities must meet access standards',
          ],
        },
      },
      { say: 'A reasonable modification is a rule change that lets someone join in without changing the heart of the program. A service dog, a rest break.' },
      {
        say: 'There is a smarter way than fixing things one person at a time. It is called universal design: build it so the most people can use it from the start.',
        board: {
          title: 'Universal design',
          lines: [
            'A ramp helps wheelchairs, strollers and tired legs',
            'A picture schedule helps new readers and visitors from abroad',
            'A quiet corner helps anyone who gets overwhelmed',
            'Design for the edge and the middle is easier too',
          ],
        },
      },
      {
        check: {
          ask: 'A park builds a smooth, wide path to the playground. Strollers, canes and wheelchairs all use it easily. This is an example of:',
          replies: ['A special program for one group', 'A reasonable modification made on request', 'Universal design', 'A barrier'],
          right: 2,
          why: 'It was built for many users from the start, not added for one person after a request. That is universal design, and it usually costs less than retrofitting.',
        },
      },
      { say: 'The point of all this is simple. A program is only public in name if some of the public cannot get through the door.' },
      { say: 'Words matter too. Some people prefer “person with a disability”, others “disabled person”. The honest method is to ask and then use theirs.' },
      { say: 'Disabilities are also not only visible ones. Anxiety, autism, hearing loss and chronic pain all shape how a person experiences a program.' },
      { say: 'And one more thing. Never assume what someone cannot do. Ask what would help them take part, then listen to the answer.' },
      {
        lab: {
          title: 'Fix the game of tag',
          at: 1,
          intro: 'Step onto the gym floor. Noor has twelve kids ready for a game of tag. Watch what the rules do to them.',
          steps: [
            {
              do: 'Play tag with the usual rule',
              see: 'When tagged, a child sits out at the wall. After two minutes five children are sitting down. The fastest kids are still running and the slowest are sitting, bored.',
            },
            {
              do: 'Count who is sitting longest',
              ask: 'Under the sit-out rule, who spends the most time out of the game?',
              replies: ['The fastest players', 'The slowest and least confident players', 'Everybody equally'],
              right: 1,
              why: 'Elimination takes the most away from the children who most need practice. The rule quietly includes the strong and excludes the rest.',
            },
            {
              do: 'Try Noor’s rule: nobody is ever out',
              see: 'A tagged child does five jumping jacks and rejoins. Everyone stays moving, there is laughing, and the game lasts twice as long.',
            },
            {
              do: 'A child using a wheelchair joins',
              ask: 'Mia uses a wheelchair and wants to play. What is the best step?',
              replies: ['Let her watch from the side', 'Ask her and the group what would work, then adjust a rule for everyone', 'Give her an easier game on her own'],
              right: 1,
              why: 'Ask the person, then change the rule for all, for example tag with a soft foam ball on the arm. Everyone plays the same game, and Mia is not set apart.',
            },
          ],
          record: 'In your own words: write one game or activity you know and change one rule so that more people could join.',
          after: 'That is the job: notice who is out, then change the design, not the person.',
        },
      },
      {
        check: {
          ask: 'A camp’s only way to the lake dock is 40 steps. A camper with a mobility need signs up. What is the first thing to do?',
          replies: ['Tell the family the camp is not suitable', 'Ask the camper and family what they need, then work out an access plan', 'Have staff carry the camper every time without asking', 'Cancel the lake program'],
          right: 1,
          why: 'Start by asking. The camper knows best what works, and the law asks for reasonable modifications. A path, a ramp or a different spot may work without carrying anyone.',
        },
      },
      {
        note: {
          prompt: 'Think of a place you go for recreation. Name one barrier that could keep someone out, and one change that would remove it.',
          example: 'The campus gym has a heavy door and no sign at night. A button-opened door and a lit sign would help people who use wheelchairs or are new.',
        },
      },
      { pause: PAUSE },
      { say: 'Whenever you plan a program, ask one question first: who might not be able to come? Then fix that before you open the doors.' },
    ],
    recap: [
      'Barriers are physical, communication, cost, transportation and attitude.',
      'The ADA (1990) requires state and local government programs and businesses open to the public to be accessible, with reasonable modifications.',
      'Universal design builds a program for the widest range of people from the start.',
      'Ask the person what they need. Change the rule for everyone, not just for one person.',
    ],
    words: [
      { term: 'inclusion', means: 'making sure everyone can take part and belongs, not just attends' },
      { term: 'access', means: 'whether a person can reach a place or program and take part in it' },
      { term: 'ADA', means: 'Americans with Disabilities Act of 1990, a U.S. civil rights law' },
      { term: 'reasonable modification', means: 'a change that lets someone take part without altering the heart of the program' },
      { term: 'universal design', means: 'designing things so the widest range of people can use them from the start' },
      { term: 'barrier', means: 'anything that keeps a person from reaching or taking part in a program' },
    ],
    homework: {
      deed: 'Do a 15-minute access walk of a place you use',
      how: 'Pick a gym, park or rec center. Walk it as if you had a stroller or a wheelchair, or could not hear announcements. Note five things that help and five that block. Check cost, the route in, signs and any quiet space. Write one change you would make first.',
      link: 'https://www.ada.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rec101-4',
    title: 'Careers in recreation',
    minutes: 12,
    goals: [
      'Name at least six recreation careers and what each asks of you',
      'Say which certifications and skills employers look for',
      'Run a basic partner safety check the way a wall attendant does',
    ],
    steps: [
      {
        say: 'Last lesson of the first class. You have seen what recreation is and who runs it. Now: what could you do for a living?',
        board: {
          title: 'REC 101 · Lesson 4: Careers in recreation',
          lines: [
            'Parks, camps, resorts, nonprofits, hospitals',
            'Skills every employer wants',
            'Certifications that open doors',
            'A real safety check at the climbing wall',
          ],
        },
      },
      { say: 'The field is wide. Some jobs are outdoors, some in a gym, some in an office and some at a hospital bedside.' },
      {
        say: 'Here are the main families of jobs. Most people start in the first one and move up or sideways.',
        board: {
          title: 'Kinds of recreation jobs',
          lines: [
            'Front line: camp counselor, lifeguard, activity leader',
            'Parks: ranger, program supervisor, aquatics director',
            'Hospitality: activity or cruise director at a resort',
            'Therapeutic: recreation specialist in healthcare',
            'Management: camp director, parks and recreation director',
          ],
        },
      },
      { say: 'A camp counselor is usually the first rung. You learn to run a group, solve problems on the spot and keep children safe and happy.' },
      { say: 'An activity or cruise director plans the day for hundreds of guests, from trivia to excursions. It takes energy and good organization.' },
      {
        say: 'A therapeutic recreation specialist works with patients in hospitals and rehab. Many hold the CTRS credential: a degree, field work and an exam.',
        board: {
          title: 'Certifications to know',
          lines: [
            'CPR and first aid: almost every job asks for them',
            'Lifeguard: American Red Cross and others',
            'CPRP: Certified Park and Recreation Professional (NRPA)',
            'CTRS: Certified Therapeutic Recreation Specialist (NCTRC)',
            'Check each employer: requirements differ',
          ],
        },
      },
      {
        check: {
          ask: 'A student wants to work with patients recovering from strokes, using games and activities in a rehab hospital. Which credential fits best?',
          replies: ['Lifeguard certificate only', 'CTRS, Certified Therapeutic Recreation Specialist', 'A cruise line ship license', 'No credential is ever needed'],
          right: 1,
          why: 'CTRS is the standard credential for therapeutic recreation in healthcare, and many hospitals ask for it. Always read the actual job posting.',
        },
      },
      { say: 'Most of these jobs are seasonal or part-time to start. That is how many professionals begin, and it is how you find out what you like.' },
      { say: 'Employers ask for the same skills again and again. Think of them as your real résumé, whatever the job title.' },
      {
        say: 'Look at the skills. Not one of them is a sport. They are skills with people.',
        board: {
          title: 'Skills every employer wants',
          lines: [
            'Communication: clear, kind, in front of a group',
            'Safety sense: you notice hazards before they hurt anyone',
            'Leadership: you can start a game and calm a conflict',
            'Reliability: you show up and you finish',
            'Inclusion: you make room for every person',
          ],
        },
      },
      { say: 'For pay, hours and job growth, do not trust a rumor. The U.S. Bureau of Labor Statistics keeps a free Occupational Outlook Handbook. Look it up.' },
      {
        check: {
          ask: 'Two camp applicants: one is a great athlete, often late. One is average at sports but warm, early and alert to hazards. Who is likely hired?',
          replies: ['The athlete, since camps need sports', 'The reliable, safety-minded one', 'Neither', 'Whoever is older'],
          right: 1,
          why: 'Camps can teach a skill. They cannot easily teach reliability and judgment around children. Safety and people skills usually win.',
        },
      },
      {
        say: 'Let me show you one real job task. At the climbing wall, a wall attendant runs a partner check before any climber leaves the ground.',
        board: {
          title: 'The partner check',
          lines: [
            'Harness snug above the hips, buckle doubled back if required',
            'Knot tied correctly and checked by the partner',
            'Belay device threaded the right way, locking carabiner locked',
            'Say the calls: "On belay?" "Belay on." "Climbing." "Climb on."',
          ],
        },
      },
      {
        lab: {
          title: 'A partner check at the climbing wall',
          at: 2,
          intro: 'Come to the climbing wall. A good belay partner is the whole safety system, so before anyone climbs, we check.',
          steps: [
            {
              do: 'Look at the harness',
              see: 'The waist belt sits above the hips. The buckle is doubled back through itself. The leg loops are snug, with room for a flat hand.',
            },
            {
              do: 'Check the rope knot',
              ask: 'The climber’s figure-eight knot is sloppy, with crossed strands. What do you do?',
              replies: ['Let it go, it looks fine', 'Stop the climb and have it retied and checked', 'Tell the climber to climb carefully'],
              right: 1,
              why: 'A bad knot is a fall waiting to happen. You stop and fix it before the climber leaves the ground. Nobody is ever too busy for the check.',
            },
            {
              do: 'Check the belay device and carabiner',
              see: 'The rope runs through the device the right way for this brand, and the locking carabiner is closed and locked. You pull on the rope to test that it holds.',
            },
            {
              do: 'Say the calls',
              ask: 'The belayer is ready, the climber has been checked. What does the climber say first?',
              replies: ['"Climbing."', '"On belay?"', '"Falling!"'],
              right: 1,
              why: 'The climber asks "On belay?", the belayer answers "Belay on.", then the climber says "Climbing." and the belayer says "Climb on." Clear words prevent accidents.',
            },
          ],
          record: 'In your own words: why do we check even when both people are experienced?',
          after: 'Sticking to the same checks every time is what keeps people safe, and it is a skill employers value.',
        },
      },
      {
        explain: {
          ask: 'In your own words: which two recreation careers appeal most to you, and what would you need to learn for each?',
          look: ['skills', 'certification', 'experience', 'people'],
          model: 'I would like to be a camp director or a therapeutic recreation specialist. For the first I need leadership and a camp counselor background. For the second a degree, field work and the CTRS credential.',
        },
      },
      { pause: PAUSE },
      { say: 'That is REC 101. Next in this room is outdoor leadership, where we take these skills out on the trail.' },
    ],
    recap: [
      'Recreation careers run from front-line staff to therapeutic specialists and directors of whole departments.',
      'Common credentials: CPR and first aid, lifeguard, CPRP and CTRS. Always check each employer.',
      'Employers look for communication, safety sense, leadership, reliability and inclusion.',
      'A routine safety check, done every time, is part of the job.',
    ],
    words: [
      { term: 'activity director', means: 'a person who plans and runs the daily activities at a resort, ship or care home' },
      { term: 'CTRS', means: 'Certified Therapeutic Recreation Specialist, a credential for recreation in healthcare' },
      { term: 'CPRP', means: 'Certified Park and Recreation Professional, a credential from the National Recreation and Park Association' },
      { term: 'belay', means: 'to manage the rope for a climber so a fall is caught' },
      { term: 'credential', means: 'an official proof, such as a certificate, that you can do a job' },
    ],
    homework: {
      deed: 'Look up one recreation job and write what it takes',
      how: 'Open the U.S. Bureau of Labor Statistics Occupational Outlook Handbook and search “recreation workers”, or pick a real job posting from a camp, park or resort. Write down what the job does, what training or certification it asks for, and one thing you would need to do to qualify.',
      link: 'https://www.bls.gov/ooh/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rec101-5',
    title: 'Practice: messy leisure cases and tuning the challenge',
    minutes: 13,
    goals: [
      'Judge a messy real activity with three dials instead of three switches',
      'Fix a boredom or anxiety problem by changing one thing at a time',
      'Count real minutes of activity, with vigorous minutes counted double',
    ],
    steps: [
      {
        say: 'Welcome back to the Gym Floor. In unit one you learned the tests. Now we use them on messy, real cases until you are quick and fair.',
        board: {
          title: 'REC 101 · Lesson 5: Practice',
          lines: [
            'Judging a messy case with three dials',
            'Tuning challenge to skill, one change at a time',
            'Counting minutes of activity for a real week',
            'Checking your own answer before you give it',
          ],
        },
      },
      {
        say: 'Real life is messy. Few activities are pure leisure or pure work. So treat each test as a dial from low to full, not a switch.',
        board: {
          title: 'Three dials, not three switches',
          lines: [
            'Time: free of duties ... crowded with them',
            'Choice: you picked it ... you were pushed',
            'Enjoyment: for its own sake ... only for a payoff',
            'The more dials turned up, the more it is leisure',
          ],
        },
      },
      { say: 'A worked case. Priya is a nurse who gardens on her days off. She chose it and the time is free. But she keeps a strict chart and feels guilty.' },
      { say: 'Time is full. Choice is mostly full. Enjoyment is mixed, because guilt pulls it down. So it is leisure with one dial turned low.' },
      {
        say: 'I used three questions: who chose it, when does it happen, and why does she do it. Ask them in that order and write down each answer.',
        board: {
          title: 'Three questions for any activity',
          lines: [
            'Who chose it? (choice)',
            'When does it happen, and is it free of duties? (time)',
            'Why do they do it: for itself or for a payoff? (enjoyment)',
            'Write one line for each before you decide',
          ],
        },
      },
      {
        check: {
          ask: 'Carla likes skiing. She joined a ski weekend because her boss said it would look good at work. Which dial is lowest for her?',
          replies: ['Enjoyment', 'Choice', 'Time'],
          right: 1,
          why: 'She likes the activity, but she was pushed into this trip. Pressure lowers choice. The activity can be the same one a person freely loves.',
        },
      },
      { say: 'The common mistake here is to decide by the activity alone. Never say "skiing is leisure." Say who chose it, when, and why.' },
      { say: 'Second skill: tuning. Flow is when challenge matches skill. A program fixes a mismatch by changing the challenge, never by blaming the person.' },
      {
        say: 'Here is the toolkit. Change only one thing at a time, or you will never know which change helped.',
        board: {
          title: 'Turn the challenge dial',
          lines: [
            'Too hard: shorten it, add helpers, lower the target',
            'Too easy: add a rule, a time limit or a harder level',
            'Change one thing, then watch faces',
            'Ask the group how it felt before you change again',
          ],
        },
      },
      {
        lab: {
          title: 'Tune the beanbag toss',
          at: 1,
          intro: 'Step onto the gym floor. Noor has eight children tossing beanbags at a hoop. Watch the first round, then tune it.',
          steps: [
            {
              do: 'Watch round one from one line',
              see: 'Everyone throws from the same line, two big steps back. Four children hit every time and start to look bored. Three miss every time and stop trying. One is concentrating hard.',
            },
            {
              do: 'Name the problem',
              ask: 'One distance is easy for some children and too hard for others. What does that show?',
              replies: ['The children are lazy', 'One challenge cannot fit every skill', 'The game needs fewer rules'],
              right: 1,
              why: 'The same challenge lands as boredom for some and anxiety for others. The fix is in the design of the game, not in the children.',
            },
            {
              do: 'Put down three lines: near, middle, far',
              see: 'Each child picks a line. The bored four step back to the far line. The three who missed move up and start landing. Nearly everyone is leaning in.',
            },
            {
              do: 'Add a scoring rule',
              ask: 'Which scoring rule keeps each child’s challenge personal but still rewards the group?',
              replies: ['Only the far line scores', 'A team total, with points from whichever line each child chose', 'Only the best thrower scores'],
              right: 1,
              why: 'A shared total with free choice of line keeps every child at a fitting challenge and makes everyone’s throws count for the team.',
            },
          ],
          record: 'In your own words: describe a game you know and say which one thing you would change to fit a mixed group.',
          after: 'You changed the lines first, then the scoring. One thing at a time. That is how you can tell what worked.',
        },
      },
      {
        check: {
          ask: 'A walking club’s route has a steep hill. Three of nine members skip it each week. What is the best first change?',
          replies: ['Tell the three to try harder', 'Make the hill longer', 'Cancel the walk', 'Add a flat loop beside the hill, meeting at the top'],
          right: 3,
          why: 'A second path lowers the challenge for some without removing the hill for the others, and everyone still meets. Ask the three afterward whether it worked.',
        },
      },
      { say: 'Third skill: counting minutes. A plan is only real if the minutes add up. The guideline counts harder activity double.' },
      { say: 'Moderate means you can talk but not sing, like a brisk walk. Vigorous means you can only say a few words, like running.' },
      {
        say: 'Under the U.S. guidelines, one vigorous minute counts about like two moderate ones. So 75 vigorous minutes equals 150 moderate.',
        board: {
          title: 'Counting minutes for an adult',
          lines: [
            'Moderate: brisk walk, easy bike ride, doubles tennis',
            'Vigorous: running, fast laps, singles tennis',
            'Goal: 150 moderate minutes, or 75 vigorous, or a mix',
            '1 vigorous minute = 2 moderate minutes',
            'Plus muscle work on two or more days',
          ],
        },
      },
      {
        solve: {
          title: 'Commute plus a weekend',
          prompt: 'Marcus bikes to work at an easy pace, 20 minutes on each of 5 weekdays. How many more moderate minutes does he need to reach 150 for the week?',
          answer: 50,
          unit: 'minutes',
          hints: [
            'First find his weekday total: 20 minutes times 5 days.',
            '20 × 5 = 100. Now take that from 150.',
          ],
          solution: '20 min × 5 days = 100 minutes. 150 − 100 = 50 minutes still needed, for example two 25-minute walks on the weekend.',
          after: 'Fifty. A small gap is easy to close once you can see it.',
        },
      },
      {
        solve: {
          title: 'Vigorous minutes count double',
          prompt: 'Tomás runs hard for 30 minutes on 2 days a week. Each vigorous minute counts as 2 moderate ones. How many moderate minutes does he still need to reach 150?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Total vigorous minutes first: 30 × 2 days.',
            '60 vigorous minutes count as 120 moderate. Then 150 − 120.',
          ],
          solution: '30 × 2 = 60 vigorous minutes. 60 × 2 = 120 moderate-equivalent minutes. 150 − 120 = 30 more moderate minutes, one brisk walk.',
          after: 'Thirty. Check your answer by adding it back: 120 plus 30 is 150.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether to turn a game’s challenge up or down, and why only one change at a time?',
          look: ['challenge', 'skill', 'one', 'watch'],
          model: 'I watch faces. If some people look bored the challenge is too low, and if some look anxious it is too high. I change one thing so I can tell what helped, then ask the group.',
        },
      },
      { pause: PAUSE },
      { say: 'Before you give any answer, run a quick check: did I name who chose it, did the numbers add back, and did I change only one thing?' },
    ],
    recap: [
      'Treat time, choice and enjoyment as dials. Ask who chose it, when it happens and why.',
      'Fix a mismatch of challenge and skill by changing one thing at a time, then watch and ask.',
      'One vigorous minute counts about as two moderate minutes toward the 150-minute adult guideline.',
      'Check your own answer by adding it back before you say it.',
    ],
    words: [
      { term: 'dial', means: 'a test used as a scale from low to full, not an on-off switch' },
      { term: 'tuning', means: 'adjusting a game’s difficulty so it fits the skill of the people playing' },
      { term: 'moderate activity', means: 'effort that raises breathing but still lets you talk, like a brisk walk' },
      { term: 'vigorous activity', means: 'hard effort that makes talking difficult, like running' },
      { term: 'moderate-equivalent', means: 'vigorous minutes doubled so they can be added to moderate minutes' },
    ],
    homework: {
      deed: 'Log one real week of activity minutes and close the gap',
      how: '1. For seven days write down each walk, ride, game or workout with its minutes.\n2. Mark each one moderate or vigorous. Double the vigorous minutes.\n3. Add them up and compare to 150.\n4. If you are short, write a plan that closes the gap using days you really have free.\n5. Save the page. It is your proof.',
      link: 'https://health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rec101-6',
    title: 'Practice: matching a need to a provider and a price',
    minutes: 12,
    goals: [
      'Match a community need to a provider with a four-step method',
      'Work out cost per person and how much of a cost the fees cover',
      'Write a short, reasoned recommendation',
    ],
    steps: [
      {
        say: 'Today we practice the question from lesson two: who should run this, and who pays? We add numbers, because every program has a price.',
        board: {
          title: 'REC 101 · Lesson 6: Provider and price',
          lines: [
            'A four-step match from need to provider',
            'Cost per person and the share fees cover',
            'Mistakes in picking a provider',
            'A one-paragraph recommendation',
          ],
        },
      },
      {
        say: 'Here is a method you can reuse. Start with the need, not the provider. Then ask who can serve it and who can pay for it.',
        board: {
          title: 'Four steps: need to provider',
          lines: [
            '1. Need: who wants what, and how many people?',
            '2. Who: which provider’s purpose fits?',
            '3. Pay: fees, taxes, grants, donations, sponsors?',
            '4. Check: space, insurance, staff, access',
          ],
        },
      },
      { say: 'A worked case. About forty older adults in one neighborhood want a gentle weekly walk and game morning. Most live on fixed incomes.' },
      { say: 'Step two. A resort will not fit. It has to charge full price. A city parks department or a nonprofit senior center fits their purpose.' },
      { say: 'Step three. Small fees plus a grant or tax money. Step four. Is there a free room, a shaded path and a restroom, and does the group need insurance?' },
      {
        check: {
          ask: 'A town wants a free summer swim program for children who cannot afford lessons. Which pairing of provider and funding fits best?',
          replies: ['A resort, funded by guest fees', 'The parks department, funded by tax money and a grant', 'A cruise line, funded by tickets', 'A gym, funded by premium members only'],
          right: 1,
          why: 'Public departments exist to serve all residents, and taxes plus grants can pay for a free program. The other options must earn a profit from paying customers.',
        },
      },
      {
        say: 'Here are the mistakes I see most. People pick the provider they know. They forget who can really pay. And they forget the boring step four.',
        board: {
          title: 'Common mistakes in matching',
          lines: [
            'Picking the provider you already know',
            'Ignoring who can really pay',
            'Skipping the check: space, permit, insurance',
            'Promising a date before you have asked',
          ],
        },
      },
      { say: 'Always keep the person in the middle of the match. If a family cannot pay, a program they cannot join has not met the need.' },
      { say: 'Step four matters. Many cities require a permit and proof of insurance to use a field or a hall. Ask early, before you promise a date.' },
      {
        say: 'Now the price. Every program has a total cost. Divide by the number of people and you get the cost per person.',
        board: {
          title: 'Cost per person',
          lines: [
            'Add all costs: staff, equipment, supplies, printing',
            'Divide by the number of participants',
            'Cost per person = total cost ÷ participants',
            'The fee may be lower: someone else covers the gap',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per child',
          prompt: 'A spring soccer clinic costs $600 for a coach, $150 for balls and cones, and $50 for flyers. Twenty children join. What is the total cost per child?',
          answer: 40,
          unit: 'dollars',
          hints: [
            'First add the three costs to get the total.',
            '600 + 150 + 50 = 800. Now divide 800 by 20.',
          ],
          solution: '$600 + $150 + $50 = $800 total. $800 ÷ 20 children = $40 per child.',
          after: 'Forty dollars each is what it really costs, whatever fee you charge.',
        },
      },
      { say: 'If you charge a fee, the share of the cost it covers is a useful number. Fee income divided by total cost, times one hundred.' },
      { say: 'Funders ask for that number. A manager who can say "fees cover 62 percent" sounds like someone who has done the work.' },
      {
        solve: {
          title: 'The share the fees cover',
          prompt: 'The same clinic costs $800 in all. Each of the 20 children pays a $25 fee. What percent of the total cost do the fees cover?',
          answer: 62.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Fee income first: $25 times 20 children.',
            '25 × 20 = 500. Now 500 ÷ 800, then multiply by 100.',
          ],
          solution: '$25 × 20 = $500 in fees. $500 ÷ $800 = 0.625, which is 62.5%. The other $300 must come from a grant, a donation or taxes.',
          after: 'Sixty-two and a half percent. The gap is $300, and that is what a grant request would ask for.',
        },
      },
      {
        check: {
          ask: 'Fees cover 62.5% of a program that costs $800. What is the smallest honest statement about the rest?',
          replies: ['The program makes a profit', 'The program is free', '$300 must come from somewhere else, such as a grant', 'The fees were set too low to matter'],
          right: 2,
          why: 'If fees cover $500 of $800, a gap of $300 remains. Naming the gap lets a manager look for a grant, donation or tax support instead of hiding it.',
        },
      },
      {
        code: {
          title: 'Write a recommendation',
          kind: 'write',
          prompt: 'Forty older adults want a weekly walking and games morning and most live on fixed incomes. In a short paragraph, recommend a provider, say how it is paid for, and name one thing you would check first.',
          starter: '',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'Names a provider', uses: '\\b(parks? department|parks and recreation|city|county|nonprofit|non-profit|senior center|YMCA|public)\\b', flags: 'i' },
            { name: 'Says how it is paid for', uses: '\\b(tax|taxes|grant|grants|donation|donations|fees?|sponsor)\\w*', flags: 'i' },
            { name: 'Names something to check', uses: '\\b(insurance|permit|space|room|restroom|shade|parking|bus|transport\\w*|staff)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Open with the provider whose purpose fits: public or nonprofit, not commercial.',
            'Say how it pays: small fees plus a grant or tax money. Then name one check from step four, such as insurance or a room.',
          ],
          solution: 'I would ask the city parks department or a nonprofit senior center to run it, because both exist to serve residents who cannot pay full price. It could be paid for with very small fees, a grant and tax support, so no one is turned away. The first thing I would check is whether there is a free room with a restroom and a step-free path, and whether the group needs insurance to use it.',
          review: 'The answer should pick a public or nonprofit provider (a commercial one must charge full price), name a realistic funding source and a step-four check. Praise a mention of access or fixed incomes.',
          after: 'That is a recommendation a manager could act on. Need, who, pay, check.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps of the match in your own words, then name one provider near you and which step you would check first.',
          example: 'Need, who, pay, check. The county library could run a teen game night. I would check the room and insurance first.',
        },
      },
      { pause: PAUSE },
      { say: 'Whenever you recommend something, finish by saying what you would check first. It shows you have thought about what could go wrong.' },
    ],
    recap: [
      'Start with the need, then ask who can serve it, who can pay, and what must be checked.',
      'Cost per person is total cost divided by participants. Fees cover only a share of it.',
      'Name the gap between cost and fees so a grant, donation or tax support can be sought.',
      'Check space, permits, insurance, staff and access before promising a date.',
    ],
    words: [
      { term: 'cost per person', means: 'the total cost of a program divided by the number of participants' },
      { term: 'fee', means: 'the price a participant pays to join a program' },
      { term: 'grant', means: 'money given by a government or foundation for a stated purpose' },
      { term: 'subsidy', means: 'money from another source that covers part of a program’s cost' },
      { term: 'permit', means: 'official permission to use a public space or hold an event' },
    ],
    homework: {
      deed: 'Price a small program and write a recommendation',
      how: '1. Pick a real need you know of, such as a weekend game night for teenagers at your library.\n2. List every cost: space, staff or helpers, supplies, printing.\n3. Add them up and divide by the number you expect.\n4. Choose a fee and work out the share it covers and the gap.\n5. Write a four-sentence recommendation naming the provider, the funding and one thing to check first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rec101-7',
    title: 'Practice: auditing a program for barriers',
    minutes: 13,
    goals: [
      'Walk a program from first notice to ride home and find each barrier',
      'Tell a universal fix from a modification made for one person',
      'Write an access note a manager could act on',
    ],
    steps: [
      {
        say: 'You know the five barriers. Today you use them. An access audit is a walk through a program as if you were the person trying to join it.',
        board: {
          title: 'REC 101 · Lesson 7: The access audit',
          lines: [
            'Walking the journey, step by step',
            'Universal fix or modification?',
            'Mistakes auditors make',
            'Writing a note a manager can act on',
          ],
        },
      },
      {
        say: 'A person meets a program in five steps. A barrier can hide at any step, so check each one in turn.',
        board: {
          title: 'The journey: five stops',
          lines: [
            '1. Find out: flyer, website, word of mouth',
            '2. Get there: route, bus, parking, cost of travel',
            '3. Get in: door, desk, forms, fee',
            '4. Take part: rules, noise, equipment, pace',
            '5. Get home: end time, last bus, safe route',
          ],
        },
      },
      { say: 'A worked case. A rec center runs a Friday open gym. The flyer is a paragraph of small print in one language. It costs five dollars, cash only.' },
      { say: 'Stop one has a communication barrier. Stop three has a cost barrier. Notice the cash-only rule hits people who use cards, and families with no change.' },
      { say: 'The gym is loud with an echo. Stop four has a sensory barrier for someone who is easily overwhelmed. A quiet corner helps many people.' },
      {
        check: {
          ask: 'Open gym ends at 9:00 p.m. The last bus on that route leaves at 8:40. Which stop of the journey is the problem?',
          replies: ['Find out', 'Get in', 'Take part', 'Get home'],
          right: 3,
          why: 'Getting home is stop five. A program that ends after the last bus shuts out anyone who cannot drive. Moving the end time or adding a ride fixes it.',
        },
      },
      { say: 'Now sort the fixes. Some help everyone from the start. These are universal. Others are made for one person who asks. These are modifications.' },
      {
        say: 'The ADA asks for reasonable modifications. If one would fundamentally alter the program, look for another way, and ask your agency’s ADA coordinator.',
        board: {
          title: 'Universal fix or modification?',
          lines: [
            'Universal: built in for everyone, no one has to ask',
            'Example: card and cash both accepted',
            'Modification: a change for one person who asks',
            'Example: a rest break or a helper for one child',
            'Prefer universal, and still honor a request',
          ],
        },
      },
      {
        say: 'The mistakes I see most. Fixing only what you can see, like a ramp, and missing cost or language. And deciding for the person instead of asking.',
        board: {
          title: 'Mistakes auditors make',
          lines: [
            'Fixing only the visible barrier, like stairs',
            'Forgetting cost, language and noise',
            'Deciding for the person instead of asking',
            'Making a separate program instead of fixing this one',
          ],
        },
      },
      { say: 'That last mistake matters. A separate easier program can feel like being put in the corner. Fix the main program first.' },
      {
        lab: {
          title: 'Audit the Saturday family game day',
          at: 1,
          intro: 'Come onto the gym floor. A city runs a Saturday family game day. Walk the journey and find the barriers.',
          steps: [
            {
              do: 'Stop one: read the flyer',
              ask: 'The flyer is posted only on the center’s front door, in English. Which families may never learn of the day?',
              replies: ['Families who pass the door every week', 'Families who do not read English or never visit the center', 'Families with young children only'],
              right: 1,
              why: 'A flyer on one door reaches only people who already come. Posting at schools, online and in other languages reaches the rest.',
            },
            {
              do: 'Stop three: the front desk',
              see: 'Registration needs a printed form, a photo ID and a $12 fee. A father asks if he can pay later. The desk says no. He leaves.',
            },
            {
              do: 'Name that barrier',
              ask: 'The father leaves because of the fee, with no way to pay later. What kind of barrier is it?',
              replies: ['Cost', 'Physical', 'Attitude'],
              right: 0,
              why: 'The money is the wall. A sliding fee or a pay-later option is a universal fix that helps anyone short of cash that week.',
            },
            {
              do: 'Stop four: a child covers her ears',
              see: 'A girl with sensory sensitivity covers her ears in the loud gym. Her mother says she would join if there were a place to take a break.',
            },
            {
              do: 'Choose a fix',
              ask: 'What is the best fix for the noise?',
              replies: ['Ask the family to leave for a quieter day', 'Set up a quiet corner and announce it to everyone', 'Turn the music off for the whole day without asking anyone'],
              right: 1,
              why: 'A quiet corner is universal: anyone who gets tired or overwhelmed can use it. It keeps the girl in the game and does not set her apart.',
            },
          ],
          record: 'In your own words: choose one stop of the journey and name a barrier you could miss there.',
          after: 'Notice you found barriers at four different stops. The ones that are not visible are the ones people miss.',
        },
      },
      {
        check: {
          ask: 'A pool lets one child with autism wear a swim shirt and take quiet breaks after her mother asks. This is best called:',
          replies: ['Universal design', 'A reasonable modification', 'A barrier', 'A fee waiver'],
          right: 1,
          why: 'It is a change made for one person after a request. It is a good one. A quiet area open to everyone would be the universal version.',
        },
      },
      { say: 'Now write it up. A good access note names the barrier, the stop, and a fix. Short and specific. A manager should be able to say yes in a minute.' },
      { say: 'Say who the fix helps. "Helps families who pay late" is stronger than "fix the fee." It shows the barrier is real.' },
      {
        code: {
          title: 'Write an access note',
          kind: 'write',
          prompt: 'Write a short note to a rec center manager about one barrier you found in the Saturday game day. Name the barrier, the stop where it happens, and one fix.',
          starter: '',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Names a barrier kind', uses: '\\b(cost|fee|physical|communication|language|transportation|bus|attitude|noise|sensory|flyer|form)\\b', flags: 'i' },
            { name: 'Names a stop of the journey', uses: '\\b(find out|flyer|get there|get in|front desk|registration|take part|get home|gym)\\b', flags: 'i' },
            { name: 'Proposes a fix', uses: '\\b(suggest|recommend|propose|add|offer|set up|move|change|post|accept)\\w*', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Open with the barrier and where it happens, for example the fee at the front desk.',
            'Then give one fix that helps everyone, such as a pay-later option, and say who it helps.',
          ],
          solution: 'The $12 fee at the front desk kept one father from joining the Saturday game day. He asked to pay later and was told no. I recommend that we offer a pay-later or sliding-scale option and post it on the flyer. That way no family has to choose between the fee and the day, and staff do not have to decide who deserves help.',
          review: 'The note should name one barrier, say where in the journey it happens and give a clear, specific fix. Praise a universal fix over a one-off favor.',
          after: 'That is something a manager can say yes to in one minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is asking the people who use a place the best part of an access audit?',
          look: ['ask', 'see', 'barrier', 'person'],
          model: 'People who use a place meet barriers I cannot see from outside, like noise, cost or a missed bus. Asking finds them and keeps me from deciding for someone else.',
        },
      },
      { pause: PAUSE },
      { say: 'When you audit, always ask the people who use the place. They have found barriers you will never see from the outside.' },
    ],
    recap: [
      'Walk the journey in five stops: find out, get there, get in, take part, get home.',
      'A universal fix is built in for everyone. A modification is a change for one person who asks.',
      'Do not fix only what is visible, and ask the person instead of deciding for them.',
      'A good access note names the barrier, the stop and one clear fix.',
    ],
    words: [
      { term: 'access audit', means: 'a walk through a program from first notice to the ride home to find barriers' },
      { term: 'sensory barrier', means: 'noise, light or crowding that makes a program hard for some people to join' },
      { term: 'sliding scale', means: 'a fee that changes with what a family can afford' },
      { term: 'ADA coordinator', means: 'a person at many public agencies who handles accessibility questions' },
      { term: 'fundamental alteration', means: 'a change so large that it would change the basic nature of a program' },
    ],
    homework: {
      deed: 'Audit one real program along the five-stop journey',
      how: '1. Pick a program near you, such as a library event, a rec league or a community class.\n2. Find out how a stranger would learn of it, and write what you see.\n3. Check each stop: getting there, getting in, taking part, getting home.\n4. Write the barriers you find, naming the kind of each.\n5. Write a 100-word access note with your top three fixes. If you can, send it to the organizer.',
      link: 'https://www.ada.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rec101-8',
    title: 'Practice: reading a job posting and checking your work',
    minutes: 12,
    goals: [
      'Split a job posting into duties, required skills and preferred skills',
      'Compare a posting to your own record and plan the gaps',
      'Check work with a checklist and a second pair of eyes',
    ],
    steps: [
      {
        say: 'You can name careers. Today you read a job posting as a hiring manager writes it. Then you practice the habit that keeps people safe: checking.',
        board: {
          title: 'REC 101 · Lesson 8: Postings and checking',
          lines: [
            'Reading a posting: duties, required, preferred',
            'Matching it to your own record',
            'Working out real pay',
            'Checklists and a second pair of eyes',
          ],
        },
      },
      {
        say: 'Almost every posting has the same parts. Learn to find them and you can read any job in two minutes.',
        board: {
          title: 'Parts of a job posting',
          lines: [
            'Title and employer, season and hours',
            'Duties: what you do all day',
            'Required: you must have these to be considered',
            'Preferred: nice to have, not a deal breaker',
            'Pay, how to apply, and the deadline',
          ],
        },
      },
      {
        say: 'A worked posting: "Summer Day Camp Counselor. Age 18 or older. CPR and first aid required. Lifeguard preferred. $15.50 an hour, 40 hours, 8 weeks."',
      },
      { say: 'Required: age 18, CPR and first aid. Preferred: lifeguard. Notice the preferred item is not a wall. Many people apply without it and get hired.' },
      {
        check: {
          ask: 'A posting says "Required: CPR. Preferred: a first-aid course." You have CPR only. What is the right move?',
          replies: ['Apply, and say you will take a first-aid course', 'Do not apply, since you lack something', 'Apply and say you already have first aid', 'Wait a year'],
          right: 0,
          why: 'Preferred is not required. You meet every requirement, so you apply, and you can add that you plan to get the first-aid course. Never claim a credential you do not have.',
        },
      },
      {
        say: 'Next, match yourself. Draw two columns: what the posting wants and what you can show. Be honest. Gaps are not failure. They are your plan.',
        board: {
          title: 'Match yourself to a posting',
          lines: [
            'Left column: what the posting asks for',
            'Right column: what you can show today',
            'Gap: something to learn or earn',
            'Never claim a skill or credential you lack',
          ],
        },
      },
      { say: 'Your right column holds more than you think: a summer helping at a camp, coaching a cousin’s team, a first-aid class, a clean record of showing up.' },
      { say: 'Hiring managers read many postings and many applications. Show them you matched your own record to their list, line by line.' },
      {
        solve: {
          title: 'What does the summer pay?',
          prompt: 'The counselor job pays $15.50 an hour for 40 hours a week for 8 weeks. What is the total pay before taxes?',
          answer: 4960,
          unit: 'dollars',
          hints: [
            'Hours first: 40 hours a week times 8 weeks.',
            '40 × 8 = 320 hours. Now 320 × 15.50.',
          ],
          solution: '40 × 8 = 320 hours. 320 × $15.50 = $4,960 before taxes. Pay after taxes is lower.',
          after: 'That is the gross pay. Remember what you actually take home is less.',
        },
      },
      { say: 'Now the second skill, and it matters more in this field than in most. When people can get hurt, you check. Every time. Even when you are sure.' },
      { say: 'Pay is a real part of a posting too. Work out the season’s total before you decide, and ask what is withheld from it.' },
      {
        say: 'Two kinds of checks work together. A checklist keeps you from forgetting. A second person catches what you cannot see.',
        board: {
          title: 'Two checks',
          lines: [
            'Checklist: read each item, touch it, then tick it',
            'Never check from memory',
            'Second person: a partner reads it back to you',
            'Mistakes hide in a rush and in routine',
            'When unsure, stop and ask a supervisor',
          ],
        },
      },
      {
        lab: {
          title: 'The wall attendant’s morning gear check',
          at: 2,
          intro: 'Come to the climbing wall. Before opening, the attendant checks the gear with a checklist. Do it with her. Real training comes from your facility.',
          steps: [
            {
              do: 'Read the first checklist line: ropes',
              see: 'The checklist says: look and feel along the full length of each rope for cuts, flat spots or a core showing through the outer sheath. A stiff or lumpy section means a problem.',
            },
            {
              do: 'Find the problem rope',
              ask: 'One rope has a frayed patch where the white inner core shows through. What do you do?',
              replies: ['Use it, but only for easy routes', 'Take it out of use and tell your supervisor', 'Tape the frayed patch and use it'],
              right: 1,
              why: 'Damaged gear comes out of use. When in doubt, take it out. Your facility and the maker’s guide say when a rope is retired.',
            },
            {
              do: 'Check a harness',
              see: 'A harness has a worn, fuzzy belay loop. The checklist says to inspect every sewn point and any loop that holds weight.',
            },
            {
              do: 'Decide who signs off',
              ask: 'The attendant is sure the gear is fine and is running late. What does the checklist still require?',
              replies: ['Skipping the second look', 'A second person reads the checklist back before opening', 'Checking from memory to save time'],
              right: 1,
              why: 'Being sure is not a check. A second person catches the thing you stopped seeing. Routine is when mistakes slip in.',
            },
          ],
          record: 'In your own words: describe one job or chore where a checklist and a second person would catch a mistake.',
          after: 'You checked with a checklist, a second person, and a rule to stop when unsure. That habit is a skill employers value.',
        },
      },
      {
        check: {
          ask: 'A friend says "I have done this check a hundred times, I do not need the list." What is the best reply?',
          replies: ['You are right, experts skip it', 'Routine is when we miss things, so we use the list every time', 'Use the list only on busy days'],
          right: 1,
          why: 'Experts use checklists because routine makes the mind skip. Surgeons and pilots use them for the same reason.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you read a job posting, and how do you decide whether to apply?',
          look: ['required', 'preferred', 'duties', 'gap'],
          model: 'I find the duties, then the required items. If I meet every required one I apply, even if I lack some preferred ones. I list my gaps as a plan and never claim something I do not have.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice both habits on small things first: read a posting you will never apply to, and use a checklist for packing a bag.' },
      { say: 'That is unit two. You can judge, tune, price, audit and check. Unit three is how real jobs use all of it.' },
    ],
    recap: [
      'A posting has duties, required skills, preferred skills, pay and a deadline. Preferred is not a wall.',
      'Compare a posting to your own record honestly, and treat gaps as a plan.',
      'Check with a checklist and a second person. Never check from memory.',
      'Damaged gear comes out of use, and when you are unsure you stop and ask.',
    ],
    words: [
      { term: 'required qualification', means: 'something a job posting says you must have to be considered' },
      { term: 'preferred qualification', means: 'something nice to have that is not a deal breaker' },
      { term: 'gross pay', means: 'pay before taxes are taken out' },
      { term: 'checklist', means: 'a written list of steps you tick off one by one to avoid forgetting' },
      { term: 'sign-off', means: 'a second person confirming that a check was done' },
    ],
    homework: {
      deed: 'Match yourself to a real recreation job posting',
      how: '1. Find a real posting for a camp, parks department or resort, for example on a city website or a camp association job board.\n2. Copy the duties, required items and preferred items into a page.\n3. Next to each, write what you can show now.\n4. List your gaps and one step for each, such as a CPR course.\n5. Work out the gross pay for the whole season.',
      link: 'https://www.bls.gov/ooh/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rec101-9',
    title: 'On the job: a day as a camp counselor',
    minutes: 13,
    goals: [
      'Name the paperwork and checks that keep a camp day safe',
      'Handle a pickup mix-up and a homesick camper the way staff are trained to',
      'Write a short, factual note to a parent',
    ],
    steps: [
      {
        say: 'Unit three is the real thing: how people paid to do this work do it today. First case: a day at a day camp. You are the counselor.',
        board: {
          title: 'REC 101 · Lesson 9: A day as a counselor',
          lines: [
            'The day, hour by hour',
            'Sign-in, head counts and sign-out',
            'Rules that protect children and staff',
            'A note to a parent',
          ],
        },
      },
      { say: 'Camp Maple is a day camp run by a city parks department. You have twelve children, ages eight and nine, from 8:30 to 3:30.' },
      {
        say: 'Here is the shape of the day. Every block has a purpose, and between blocks is where things go wrong, so you plan the moves too.',
        board: {
          title: 'A day at Camp Maple',
          lines: [
            '8:30 sign-in, 9:00 circle: rules and the plan',
            '9:30 games, 11:00 craft, 12:00 lunch and rest',
            '1:00 swim or field time, 2:30 snack and cleanup',
            '3:00 pickup and sign-out',
            'Water and shade breaks, and a head count at every move',
          ],
        },
      },
      { say: 'Sign-in is your first safety tool. A child who is not signed in is a child nobody knows is here. You mark each child present on the roster.' },
      {
        say: 'Camps work from a few documents. Know where each one is before the first child arrives.',
        board: {
          title: 'Documents at a camp',
          lines: [
            'Roster and daily attendance sheet',
            'Sign-out sheet with the authorized pickup list',
            'Health and allergy list, and any medicines on file',
            'Emergency action plan: who calls, where to go',
            'Incident report form for anything that happens',
          ],
        },
      },
      {
        check: {
          ask: 'At 3:00 a man you do not know asks to take Leo home and says his mom sent him. He is not on the authorized list. What do you do?',
          replies: ['Release Leo, since the man says his mom sent him', 'Keep Leo with staff and have the director call his parent', 'Ask Leo whether he knows the man', 'Tell the man to come back tomorrow'],
          right: 1,
          why: 'Only people on the authorized list may take a child. The director verifies with the parent, and nobody is released on a stranger’s word. A child’s answer is not a check.',
        },
      },
      { say: 'Head counts. Count before you leave a place, count when you arrive in the next, and count again when you come back. Count by name, not by guess.' },
      {
        say: 'Now the rules that protect everyone, children and staff. Your state’s camp license and your camp set the details. These are the common ones.',
        board: {
          title: 'Rules that protect everyone',
          lines: [
            'Staff-to-child ratios set by your state license and camp',
            'No adult alone out of sight with a single child',
            'Keep every child within sight and within a head count',
            'Report a concern to your director the same day',
          ],
        },
      },
      { say: 'In many states camp staff are mandated reporters. If a child tells you of a worry, listen, promise no secrecy, and tell the director that day.' },
      { say: 'Your camp will train you on its own rules before day one. Ask what they are. Never guess about a rule that protects a child.' },
      {
        check: {
          ask: 'A child wants to show you a drawing in the empty craft room, away from the group. What is the best response?',
          replies: ['Go in alone, it is only a drawing', 'Look at it together in the open with the group nearby', 'Ignore the child', 'Send the child back alone'],
          right: 1,
          why: 'Never be out of sight alone with one child. Looking in the open keeps the child happy and keeps you and the child safe.',
        },
      },
      {
        lab: {
          title: 'A homesick camper and a late pickup',
          at: 1,
          intro: 'Step onto the gym floor. It is 10:15 on day one and a child is crying. Then at 3:00 a pickup does not match the sheet.',
          steps: [
            {
              do: 'Kneel and listen to Jada',
              see: 'Jada, age eight, says she wants her mom and does not like the games. She is holding her backpack tightly and has not eaten her snack.',
            },
            {
              do: 'Choose your first words',
              ask: 'What is the best first thing to say to a homesick child?',
              replies: ['"Stop crying, you are fine."', '"It is okay to miss your mom. Want to sit with me for a minute?"', '"We cannot call her."'],
              right: 1,
              why: 'Name the feeling, stay near, and offer a small step. Telling a child to stop does not help. Many camps have a rule for calling parents, so check yours.',
            },
            {
              do: 'Offer a small job',
              see: 'You ask Jada to help carry the cones to the field. After five minutes she is chatting. By lunch she is laughing with a new friend.',
            },
            {
              do: 'Check the 3:00 sign-out sheet',
              ask: 'A woman asks for Mateo. She is on the authorized list, and she shows photo ID that matches the name. What do you do?',
              replies: ['Ask her to wait while you call the director', 'Release Mateo and have her sign the sheet with the time', 'Release him with no sign-out'],
              right: 1,
              why: 'She is on the list, her ID matches, and she signs with the time. That is the sign-out. Without the signature you have no record that he left safely.',
            },
          ],
          record: 'In your own words: what would you say to a homesick child, and what small job could you give?',
          after: 'Notice you did not fix the feeling. You stayed near and gave the child something to do. That works more often than reasoning.',
        },
      },
      { say: 'At the end of the day you tell the parent. A good note is short, factual and kind: what happened, what you did and what comes next.' },
      {
        say: 'Never diagnose and never blame. "Jada missed home this morning and was happy by lunch" is a fact. "Jada is too clingy" is a judgment.',
        board: {
          title: 'A note to a parent',
          lines: [
            'What happened, in plain facts',
            'What you did about it',
            'How it ended or what comes next',
            'A warm closing, and your name',
          ],
        },
      },
      {
        code: {
          title: 'Write a note to Jada’s parent',
          kind: 'write',
          prompt: 'Write a short note to Jada’s parent. Say what happened this morning, what you did, and how she was at the end of the day.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says what happened', uses: '\\b(missed|homesick|upset|cried|sad)\\b', flags: 'i' },
            { name: 'Says what you did', uses: '\\b(sat|stayed|asked|helped|talked|listened|gave)\\w*', flags: 'i' },
            { name: 'Says how the day ended', uses: '\\b(lunch|afternoon|end of the day|later|by 3|happy|laughing|smiling|better)\\b', flags: 'i' },
            { name: 'Does not blame the child', lacks: '\\b(clingy|spoiled|babyish|difficult|dramatic)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Begin with the fact: Jada missed home this morning and was upset.',
            'Then what you did, such as sitting with her and giving her a job, and how she was by lunch.',
          ],
          solution: 'Hello, this is Maya, Jada’s counselor. Jada missed home this morning and was upset for a few minutes. I sat with her, listened, and asked her to help me carry the cones. By lunch she was laughing with a new friend and eating her snack. She had a good afternoon. Please call me at the camp office if you would like to talk about tomorrow.',
          review: 'The note should state facts in order, say what the counselor did, and end warmly. No labels like clingy or difficult.',
          after: 'That note tells a parent what happened without alarm or blame. Parents notice.',
        },
      },
      {
        note: {
          prompt: 'List the five documents a camp keeps, and name the one you would check first on arriving at work.',
          example: 'Roster, sign-out list, allergy list, emergency plan, incident forms. I would check the allergy list first so I know any child who needs special care.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a counselor’s day: paperwork, counts and kindness. Employers read the note you write as much as the games you run.' },
    ],
    recap: [
      'A camp day runs on documents: roster, sign-out list, allergy list, emergency plan and incident forms.',
      'Count children by name at every move, and release a child only to someone on the authorized list who signs.',
      'No adult is alone out of sight with one child. Report a concern to the director the same day.',
      'A note to a parent states facts, what you did and what comes next, without blame.',
    ],
    words: [
      { term: 'roster', means: 'the list of every child enrolled in a group' },
      { term: 'authorized pickup list', means: 'the people a parent has approved to take a child home' },
      { term: 'ratio', means: 'the number of staff for a set number of children, set by license and camp rules' },
      { term: 'mandated reporter', means: 'a person the law requires to report signs of child abuse or neglect' },
      { term: 'incident report', means: 'a written record of anything that happened, such as an injury' },
    ],
    homework: {
      deed: 'Plan a camp day on paper with counts, sign-out and a parent note',
      how: '1. Write an hour-by-hour day for twelve children ages 8 and 9, 8:30 to 3:30, with water and shade breaks.\n2. Mark every point where you would do a head count.\n3. Write your sign-out steps in five lines.\n4. Write a 60-word parent note about a pretend homesick child.\n5. Save the page. This is paper only. Real camp work needs training from the camp.',
      link: 'https://www.acacamps.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rec101-10',
    title: 'On the job: the parks desk, rosters and fee help',
    minutes: 13,
    goals: [
      'Read a registration roster in a spreadsheet and use three basic formulas',
      'Protect families’ private information at the desk',
      'Answer a fee-assistance request in a clear, kind email',
    ],
    steps: [
      {
        say: 'Second case: the parks desk. Behind every class and camp is a person who runs registration. Today it is you, with a spreadsheet and a line of parents.',
        board: {
          title: 'REC 101 · Lesson 10: The parks desk',
          lines: [
            'A registration roster in a spreadsheet',
            'Three formulas a desk uses every day',
            'Privacy and written policies',
            'A reply to a family asking for help',
          ],
        },
      },
      { say: 'Riverbend Parks and Recreation runs Saturday swim lessons. Thirty children are signed up for the spring session. You open the roster.' },
      {
        say: 'A roster is a table. Each row is one child, and each column is one fact. Keep it clean and every question gets easy.',
        board: {
          title: 'The roster sheet',
          lines: [
            'A: Child’s name    B: Age    C: Session time',
            'D: Fee    E: Paid (Yes or No)    F: Aid (Yes or No)',
            'Row 1 holds the column names; rows 2 to 31 are children',
            'One fact per cell, one child per row',
          ],
        },
      },
      { say: 'Excel and Google Sheets work the same way. A formula starts with an equals sign. You type it in a cell and the sheet works out the answer.' },
      {
        say: 'Three formulas do most of a desk’s work. You will use them again and again, in any office.',
        board: {
          title: 'Three formulas for a desk',
          lines: [
            '=SUM(D2:D31) adds up every fee in the column',
            '=COUNTA(A2:A31) counts how many names are filled in',
            '=COUNTIF(F2:F31,"Yes") counts the rows marked Yes',
            'The colon means "from this cell to that cell"',
          ],
        },
      },
      {
        check: {
          ask: 'The Aid column holds Yes or No. What does =COUNTIF(F2:F31,"Yes") tell you?',
          replies: ['The total fees paid', 'How many children are getting fee aid', 'The average age', 'The number of empty rows'],
          right: 1,
          why: 'COUNTIF counts how many cells in the range match the word. Here that is how many rows say Yes in the Aid column.',
        },
      },
      { say: 'Always sanity check a formula. If 30 children are listed and the count says 3,000, a range is wrong. Look before you report a number.' },
      {
        solve: {
          title: 'Income from the session',
          prompt: 'Thirty children are registered at a $48 fee each. Six are on full fee aid and pay $0. How much fee income does the session bring in?',
          answer: 1152,
          unit: 'dollars',
          hints: [
            'First find the number of children who pay: 30 − 6.',
            '24 children pay. Now 24 × 48.',
          ],
          solution: '30 − 6 = 24 children pay. 24 × $48 = $1,152 in fee income. In a sheet, the SUM of the Fee column gives the same number if each aided child’s fee is entered as $0.',
          after: 'That is the number the manager will ask you for first. Always say how you got it.',
        },
      },
      { say: 'Now the people side. A roster holds private information: names of minors, medical notes, and who gets aid. Treat it like it is gold.' },
      {
        say: 'Keep it private. Say only what the person needs to hear and only to the person who needs it.',
        board: {
          title: 'Privacy at the desk',
          lines: [
            'Never say a family’s aid status where others can hear',
            'Do not email a whole roster; send only what is needed',
            'Lock your screen when you step away',
            'Share health notes only with staff who need them',
          ],
        },
      },
      {
        check: {
          ask: 'In a busy line, a parent loudly asks if there is help with the fee. What is the best response?',
          replies: ['Say loudly that aid exists and ask her to fill a form here', 'Offer the form quietly and offer to talk privately or by email', 'Tell her to ask next week', 'Ask why she cannot pay'],
          right: 1,
          why: 'Offer help without making her explain in front of others. A private form or email protects her dignity and still gets the aid started.',
        },
      },
      {
        say: 'Fee help follows a written policy. You do not decide who gets it. You show the form, say what proof it asks for and when the answer comes.',
      },
      { say: 'Policies vary by place. Common pieces are a refund rule, a waiver of liability, a waiting list and a fee-assistance form. Know where each one lives.' },
      {
        say: 'Now the email. Ms. Ortiz writes that her family is short this month and asks about the swim class. Answer first, then the steps, then thanks.',
        board: {
          title: 'An email that helps',
          lines: [
            'First line: the answer ("Yes, help is available.")',
            'The steps: form, proof, deadline, who decides',
            'A kind closing and who to contact',
            'No private details in the subject line',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Ms. Ortiz',
          kind: 'write',
          prompt: 'Write a reply to Ms. Ortiz, who asks about help with the $48 swim fee. Say that help exists, what she needs to do next and by when.',
          starter: '',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Gives the answer', uses: '\\b(yes|help is available|assistance|aid)\\b', flags: 'i' },
            { name: 'Names the form or proof', uses: '\\b(form|application|proof|document)\\w*', flags: 'i' },
            { name: 'Gives a deadline or time', uses: '\\b(by|before|deadline|within|until|on)\\b[^.]*\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|day|days|march|april|may|june)\\b', flags: 'i' },
            { name: 'Thanks her', uses: '\\b(thank|thanks|glad|happy to help)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Open with the answer: yes, fee help is available.',
            'Then the steps: fill out the form, bring the proof the form asks for, and the date by which you need it.',
          ],
          solution: 'Hello Ms. Ortiz, thank you for asking. Yes, fee assistance is available for the swim lessons. Please fill out the one-page assistance form, which I have attached, and bring the proof it lists to the front desk by Friday. Our program manager reviews each form within two days, and your information stays private. Please call me with any questions, and we hope to see your child at the pool.',
          review: 'The reply should open with the answer, give steps and a date, thank her and respect privacy. Praise a warm, clear tone and no questions about why she needs help.',
          after: 'Answer, steps, thanks. A parent can act on that email in a minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you protect families’ privacy while still helping them at a registration desk?',
          look: ['private', 'form', 'roster', 'quietly'],
          model: 'I never say a family’s aid status out loud, I offer forms quietly, I share only what staff need, and I lock my screen. Helping and privacy go together.',
        },
      },
      { pause: PAUSE },
      { say: 'A desk looks small, but it is where a program meets its public. Do it with care and families trust the whole department.' },
    ],
    recap: [
      'A roster is a table: one child a row, one fact a column. Formulas start with an equals sign.',
      'SUM adds a column, COUNTA counts names and COUNTIF counts matches. Sanity check every answer.',
      'Protect private information: aid status, health notes and rosters stay with those who need them.',
      'Answer a family first, then give the steps and the deadline, and treat help as normal.',
    ],
    words: [
      { term: 'spreadsheet', means: 'a table program such as Excel or Google Sheets that does math on rows and columns' },
      { term: 'formula', means: 'a typed instruction that starts with = and has the sheet work out an answer' },
      { term: 'fee assistance', means: 'a program that lowers or waives a fee for families who need help' },
      { term: 'waiver', means: 'a form in which a participant accepts the risks of an activity, or a fee is excused' },
      { term: 'range', means: 'a block of cells, such as D2:D31' },
    ],
    homework: {
      deed: 'Build a practice roster with three formulas and a reply email',
      how: '1. Open Google Sheets or Excel. Make columns for name, age, session, fee, paid and aid.\n2. Enter twelve pretend children. Use made-up names only.\n3. Use SUM, COUNTA and COUNTIF to answer: total fees, how many children, how many on aid.\n4. Write a 70-word email replying to a pretend parent who asks for fee help.\n5. Save the sheet and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rec101-11',
    title: 'On the job: the resort activity director’s calendar',
    minutes: 13,
    goals: [
      'Build a balanced daily activity calendar with the details guests need',
      'Plan for capacity limits and bad weather',
      'Write a clear guest bulletin entry with a rain plan',
    ],
    steps: [
      {
        say: 'Third case: the resort. As activity director you plan a day for people who came to relax. Your tools: a calendar, a sign-up sheet and a plan B.',
        board: {
          title: 'REC 101 · Lesson 11: The activity director',
          lines: [
            'A balanced daily calendar',
            'What every listing must say',
            'Capacity and a rain plan',
            'A guest bulletin entry',
          ],
        },
      },
      { say: 'Harbor Pines Resort has families with young children, two couples’ groups, a guest who uses a wheelchair, and a forecast of rain by mid-afternoon.' },
      {
        say: 'A good calendar has a rhythm. Active in the morning, quiet at midday, family time in the afternoon, social in the evening.',
        board: {
          title: 'The shape of a resort day',
          lines: [
            'Morning: something active, such as a walk or a pool game',
            'Midday: quiet choices, such as crafts or a reading nook',
            'Afternoon: family events and the kids’ club',
            'Evening: social, such as trivia or live music',
          ],
        },
      },
      { say: 'Balance matters. Some guests want to be busy and others want to be left alone. Your calendar should offer something for each, and never push anyone.' },
      {
        say: 'Every listing answers the same six questions. If one is missing, guests will call the front desk and you will answer it forty times.',
        board: {
          title: 'What every listing says',
          lines: [
            'What it is, in a few plain words',
            'When it starts and how long it lasts',
            'Where to meet, and how to find it',
            'Who it is for: ages, skill, accessible or not',
            'Cost, and whether sign-up is needed',
          ],
        },
      },
      {
        check: {
          ask: 'A listing reads "Pool games, 2:00 p.m., free, all ages." What is missing that guests will most likely ask?',
          replies: ['The weather', 'Where to meet', 'The staff’s names', 'The age of the pool'],
          right: 1,
          why: 'Guests need to know where to go. Time, cost and ages are there, but with no meeting place the first question at the desk is "Where is that?"',
        },
      },
      { say: 'Capacity is the next limit. Many events hold only so many people. A sign-up sheet tells you how many are coming, and a waiting list catches the rest.' },
      {
        solve: {
          title: 'The nature walk sign-ups',
          prompt: 'A guided nature walk takes 15 guests. The resort runs 2 walks. 34 guests sign up. How many cannot get a place?',
          answer: 4,
          unit: 'guests',
          hints: [
            'Capacity first: 15 guests a walk times 2 walks.',
            '15 × 2 = 30 places. Then 34 − 30.',
          ],
          solution: '15 × 2 = 30 places. 34 − 30 = 4 guests without a place. You could add a third walk, or offer the four a spot on a waiting list.',
          after: 'Four. Notice the number gives you a choice: add a walk or keep a list. Always bring a choice to your boss.',
        },
      },
      { say: 'Now the weather. In recreation, rain is not a surprise, it is a Tuesday. Every outdoor event needs an indoor twin written down before the day.' },
      {
        say: 'Decide by a set time who calls it, tell guests early and keep the swap simple. Do not make guests ask what is happening.',
        board: {
          title: 'The rain plan',
          lines: [
            'Each outdoor event has an indoor plan B',
            'Name who decides, and by what time',
            'Tell guests: the bulletin, the board and a staff call',
            'Keep supplies for plan B in one box',
          ],
        },
      },
      {
        check: {
          ask: 'A 2:00 p.m. lawn game has rain forecast. When should the activity director decide on the indoor plan?',
          replies: ['At 2:00, when the first drops fall', 'By a set time such as 12:30, and tell guests then', 'Never; cancel it silently', 'After guests complain'],
          right: 1,
          why: 'Deciding early lets you post the change and move supplies. Guests who find out at the lawn are annoyed, and the staff scramble.',
        },
      },
      {
        say: 'Safety shapes every listing. A pool event needs a trained lifeguard. A tour may need a waiver. An active event should ask about health limits.',
      },
      {
        say: 'In the U.S. the ADA covers businesses open to the public. A guest using a wheelchair should be able to join most of the day, and be told how.',
      },
      {
        check: {
          ask: 'A guest who uses a wheelchair asks about the nature walk. What is the best answer?',
          replies: ['Say the walk is not suitable', 'Describe the trail, offer a step-free route or alternative, and ask what would help', 'Give a refund and no more help', 'Ask the guest to bring a helper'],
          right: 1,
          why: 'Tell the facts about the trail, offer what you can, and ask the guest. Never decide for the guest what the guest can do.',
        },
      },
      {
        code: {
          title: 'Write a bulletin entry with a rain plan',
          kind: 'write',
          prompt: 'Write the bulletin entry for a 2:00 p.m. lawn game for families, with a rain plan. Give the time, where to meet, who it is for and what happens if it rains.',
          starter: '',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Gives a time', uses: '\\b\\d{1,2}(:\\d\\d)?\\s?(a\\.?m\\.?|p\\.?m\\.?)', flags: 'i' },
            { name: 'Says where to meet', uses: '\\b(meet|lawn|terrace|lobby|front|near|at the)\\b', flags: 'i' },
            { name: 'Says who it is for', uses: '\\b(families|children|kids|all ages|everyone|adults|ages)\\b', flags: 'i' },
            { name: 'Gives the rain plan', uses: '\\b(rain|rainy|wet|indoor|indoors|ballroom|inside)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with the name, the time and the place, such as 2:00 p.m. on the south lawn.',
            'Then say who it is for, and the rain plan: where it moves, and where guests should look for news.',
          ],
          solution: 'Family Lawn Games, 2:00 p.m. Meet at the south lawn beside the pool. Everyone is welcome, and the games are fun for ages 4 and up. If it rains, we will move inside to the ballroom at the same time. Staff will post any change at the front desk by 12:30.',
          review: 'The entry should give the time, place, who it is for and a specific rain plan with a place. Praise clear short sentences.',
          after: 'Time, place, who, plan B. A guest can read that and show up.',
        },
      },
      {
        note: {
          prompt: 'Pick one outdoor event you know and write its indoor plan B, who decides, and by what time.',
          example: 'A field day on the lawn: move to the gym with the same stations. The coordinator decides by noon and texts families.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep a log of guest comments too. A comment card is free advice, and three guests asking for the same thing is a new event.' },
      { say: 'A good calendar looks effortless to guests. That ease is a lot of planning done before breakfast.' },
    ],
    recap: [
      'A day has a rhythm: active mornings, quiet midday, family afternoons and social evenings.',
      'Every listing says what, when, where, who it is for, the cost and whether sign-up is needed.',
      'Know each event’s capacity, keep a waiting list and bring your boss a choice, not just a problem.',
      'Every outdoor event has an indoor plan B, a person who decides and a time to decide by.',
    ],
    words: [
      { term: 'activity calendar', means: 'a schedule of events for a resort day that guests can read' },
      { term: 'capacity', means: 'the most people an event or space can take at once' },
      { term: 'waiting list', means: 'a list of people who will get a place if one opens' },
      { term: 'plan B', means: 'a ready alternative, such as an indoor version of an outdoor event' },
      { term: 'guest bulletin', means: 'the daily notice that tells guests what is on and where' },
    ],
    homework: {
      deed: 'Write a one-day activity calendar with a rain plan',
      how: '1. Choose a real or pretend place, such as your dorm, a small hotel or a family gathering.\n2. Write a day with at least five events across morning, midday, afternoon and evening.\n3. Give each listing what, when, where, who and cost.\n4. Write a rain plan for each outdoor event.\n5. Write one bulletin entry in 60 words. Ask one person to read it and tell you what is unclear.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rec101-12',
    title: 'On the job: therapeutic recreation, a plan and a note',
    minutes: 14,
    goals: [
      'Follow the assess, plan, implement, evaluate process on a care case',
      'Write a measurable goal and a factual progress note',
      'Say what a recreation therapist does and does not do',
    ],
    steps: [
      {
        say: 'Fourth case: the hospital. Therapeutic recreation uses activity to help a person recover. You are shadowing a certified specialist on a rehab unit.',
        board: {
          title: 'REC 101 · Lesson 12: Therapeutic recreation',
          lines: [
            'The process: assess, plan, implement, evaluate',
            'A goal you can measure',
            'A progress note of facts',
            'Privacy and the limits of the role',
          ],
        },
      },
      { say: 'The patient in our case is invented. Mr. Alvarez is 68, ten days after a stroke. His left hand is weak. He has gardened for forty years.' },
      {
        say: 'The field uses a four-step process, usually called APIE. It keeps the work organized, and it is the same for every patient.',
        board: {
          title: 'The process: APIE',
          lines: [
            'Assess: learn about the person, their interests and goals',
            'Plan: write goals and choose activities',
            'Implement: run the activity, safely',
            'Evaluate: did it work? Change the plan',
          ],
        },
      },
      { say: 'Assessment starts with a conversation. You read the team’s chart, then ask what he loves, what he misses and what he wants to do again.' },
      { say: 'Why activity? People work harder at what they care about. A man who will not squeeze a ball will often squeeze a trowel.' },
      { say: 'Use his words. "I want to plant tomatoes again" is a better goal than anything the staff could invent for him.' },
      {
        say: 'You work on a team. The doctor diagnoses and orders treatment. A physical therapist works on walking, an occupational therapist on daily tasks.',
        board: {
          title: 'Who does what',
          lines: [
            'Doctor: diagnosis and medical orders',
            'Physical therapist: movement and walking',
            'Occupational therapist: daily tasks, hand use',
            'Recreation therapist: purposeful leisure activity',
            'Nurse: daily care. All share what they learn',
          ],
        },
      },
      {
        check: {
          ask: 'A recreation therapist sees that a patient seems sad. Which is the right step?',
          replies: ['Diagnose depression and note it', 'Tell the team what was seen, so the doctor can follow up', 'Change the medicines', 'Say nothing, it is not her job'],
          right: 1,
          why: 'Recreation therapists do not diagnose or change medicine. They report what they saw and heard to the team. That is why facts matter.',
        },
      },
      {
        say: 'A good goal can be measured. It says who, does what, how much and by when. Without a measure, nobody can tell whether it worked.',
        board: {
          title: 'A measurable goal',
          lines: [
            'Who: Mr. Alvarez',
            'Does what: pots seedlings using both hands',
            'How much: three seedlings',
            'By when: within two weeks',
          ],
        },
      },
      {
        lab: {
          title: 'Chart, goal and session',
          at: 0,
          intro: 'Come to the demonstration table. Here is Mr. Alvarez’s chart note and a tray of seedlings. Work through the process with me.',
          steps: [
            {
              do: 'Read the assessment note',
              see: 'The note says: "Left hand weak, can grip a cup. Talks about his garden often. Says he wants to plant tomatoes again by spring. Tires after fifteen minutes."',
            },
            {
              do: 'Pick the better goal',
              ask: 'Which goal is measurable and in his own terms?',
              replies: ['Improve his mood', 'Pot three seedlings with both hands within two weeks', 'Make him exercise more'],
              right: 1,
              why: 'It names the person, the action, the amount and the time, and it comes from what he said. "Improve his mood" cannot be measured.',
            },
            {
              do: 'Run the first session, ten minutes',
              see: 'He pots one seedling with his right hand. He then holds the pot steady with his left hand for about a minute while he fills it. He says, "That felt good." He rests at minute ten.',
            },
            {
              do: 'Choose the note line',
              ask: 'Which sentence belongs in the progress note?',
              replies: ['He was lazy at the start', 'He held the pot with his left hand for about a minute and said "That felt good"', 'He seemed depressed'],
              right: 1,
              why: 'A note states what was done and said. "Lazy" and "depressed" are judgments, and a diagnosis is not the role of this note.',
            },
          ],
          record: 'In your own words: write the difference between a fact and a judgment, with one example of each.',
          after: 'Facts first. The team can build a decision on facts, and a patient can read his own chart without being hurt by it.',
        },
      },
      {
        say: 'A progress note is short. It says what he did, what he said and how he responded, and what the plan is for next time.',
        board: {
          title: 'A progress note',
          lines: [
            'What he did, with amounts and times',
            'What he said, in his own words',
            'How he responded: tired, engaged, needed help',
            'Plan for the next session',
          ],
        },
      },
      { say: 'Safety comes first in every session. Check the room, watch his energy, and stop when he tires, whatever the plan says.' },
      { say: 'Privacy is the law. In the U.S. HIPAA protects a patient’s health information. You share it only with the team who needs it, and never outside work.' },
      {
        check: {
          ask: 'A friend asks about a patient you met during your internship. You do not give a name, but you describe the case. What is the right move?',
          replies: ['Share, since no name was used', 'Decline politely: patient information stays with the care team', 'Share it only if the friend promises not to tell', 'Post it online without a name'],
          right: 1,
          why: 'Details can identify a person even with no name. Patient information stays with the team. You can talk about what you learned in general terms.',
        },
      },
      {
        code: {
          title: 'Write a progress note',
          kind: 'write',
          prompt: 'Write a progress note for the session you just saw. Use only what he did and said, how he responded, and a plan for next time. Judgments are not allowed.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says what he did', uses: '\\b(potted|planted|filled|held|used)\\b', flags: 'i' },
            { name: 'Quotes or reports what he said', uses: '\\b(said|says|stated|told)\\b', flags: 'i' },
            { name: 'Has a plan for next time', uses: '\\b(next session|next time|plan|will|goal)\\b', flags: 'i' },
            { name: 'Has no judgments', lacks: '\\b(lazy|depressed|bad attitude|difficult|uncooperative|unmotivated)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with what he did: potted one seedling with his right hand, then held the pot with his left for about a minute.',
            'Then what he said, how he responded, and the plan: two seedlings next session, with both hands.',
          ],
          solution: 'Mr. Alvarez potted one seedling in a ten-minute session. He used his right hand to fill the pot and held it steady with his left hand for about one minute. He said, "That felt good." He rested at the ten-minute mark and was alert and engaged throughout. The plan for next session is to pot two seedlings and to increase left hand use toward the goal of three seedlings in two weeks.',
          review: 'The note should give amounts and times, what he said, how he responded and a plan. No judgments or diagnosis. Praise specific numbers.',
          after: 'That note is something a doctor, a therapist and Mr. Alvarez himself could all read.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a recreation therapist do, and what does she leave to the rest of the team?',
          look: ['activity', 'goal', 'diagnose', 'team'],
          model: 'She plans and runs activities a patient cares about to meet measurable goals, and she records facts. She does not diagnose or change treatment. Those belong to the doctor and the team.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the profession in one case: listen, set a goal he owns, measure it, and write down only what is true.' },
    ],
    recap: [
      'The process is assess, plan, implement and evaluate, and it starts with the person’s own words.',
      'A goal names who, what, how much and by when, so success can be measured.',
      'A progress note states facts and the plan, with no judgments or diagnoses.',
      'Patient information is private under HIPAA, and diagnosis belongs to the doctor, not the recreation therapist.',
    ],
    words: [
      { term: 'APIE', means: 'assess, plan, implement, evaluate: the four steps of therapeutic recreation' },
      { term: 'measurable goal', means: 'a goal with a person, an action, an amount and a deadline' },
      { term: 'progress note', means: 'a short factual record of what happened in a session and what comes next' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of patient health information' },
      { term: 'care team', means: 'the doctors, therapists and nurses who share a patient’s care' },
    ],
    homework: {
      deed: 'Write a goal and a progress note for a made-up person',
      how: '1. Invent a person with a limit, such as a 70-year-old recovering from a hip repair who loves cards or music.\n2. Write what you would ask in an assessment.\n3. Write one measurable goal: who, does what, how much, by when.\n4. Write a short progress note for an imagined first session, facts only.\n5. Do not use a real person. This is practice only. To learn the real field, ask a recreation staff member at a local hospital or senior center for a short chat.',
      link: 'https://www.nctrc.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rec101-13',
    title: 'Your project: plan an inclusive session',
    minutes: 13,
    goals: [
      'Choose a safe group, activity and goal for a 30-minute session',
      'Write a one-page plan with an access plan and a safety plan',
      'Budget the thirty minutes so the main activity gets enough time',
    ],
    steps: [
      {
        say: 'Unit four is yours. For four lessons you carry one real project from idea to finished work: a short, inclusive session that you plan, run and report.',
        board: {
          title: 'REC 101 · Lesson 13: Plan your project',
          lines: [
            'The project in four steps',
            'A safe group and a safe activity',
            'A goal you can measure',
            'A one-page plan, and thirty minutes budgeted',
          ],
        },
      },
      {
        say: 'The project is a thirty-minute session for four to eight people. You plan it this week, run it, check how it went and improve it, then show it.',
        board: {
          title: 'The project at a glance',
          lines: [
            'Lesson 13: plan it on one page',
            'Lesson 14: set up and run it',
            'Lesson 15: ask, measure, improve',
            'Lesson 16: show it on a page, a résumé and an answer',
          ],
        },
      },
      { say: 'Pick a group you already know: friends, roommates, family, neighbors or a club. Adults and teens are easiest. If children come, a parent stays.' },
      {
        say: 'Pick a low-risk activity. Your job is to practice planning and inclusion, not to take chances. This list keeps everyone safe.',
        board: {
          title: 'Choose a safe activity',
          lines: [
            'Good: a cooperative game, a card or board-game round',
            'Good: a walking game, a scavenger hunt, trivia',
            'Not for this project: climbing, water or driving',
            'Not for this project: contact sport or heavy lifting',
            'Anything needing a license or training is out',
          ],
        },
      },
      {
        check: {
          ask: 'Which activity is the best fit for this project?',
          replies: ['A pickup tackle football game', 'A scavenger hunt around a park, in pairs', 'A swim race at a lake', 'A rock-climbing outing'],
          right: 1,
          why: 'A scavenger hunt is low risk, easy to adjust and easy to include everyone in. The others carry risks that need training, supervision or a licensed professional.',
        },
      },
      { say: 'Ask before you finalize. Message each person: is there anything that would make it harder for you to join? Then change the plan to fit the answers.' },
      { say: 'Keep the group small on purpose. Four to eight people lets you notice each one, and noticing is the skill you are practicing.' },
      { say: 'Next, a goal. Choose one side of wellbeing to aim at: body, mind or friendship. One main goal is plenty for thirty minutes.' },
      {
        check: {
          ask: 'Which goal can you actually check at the end?',
          replies: ['Everyone has a great time', 'Everyone feels included', 'At least 5 of 6 people rate it 4 or 5 out of 5', 'The game goes well'],
          right: 2,
          why: 'It names a number you can count. "Great time" and "goes well" cannot be measured, so you could never say whether you reached them.',
        },
      },
      {
        say: 'Now put it on one page. A plan this short forces you to decide, and it is the page you will show an employer later.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Who and why: the group, the main goal, how you will measure it',
            'What: three phases and the activity',
            'Where and when, and who brings what',
            'Access plan: barriers you asked about, and fixes',
            'Safety: hazards, first-aid kit, phone, who to call',
          ],
        },
      },
      { say: 'The access plan is where unit two pays off. List the barriers from the journey: finding out, getting there, getting in, taking part, getting home.' },
      { say: 'The safety plan is short but real. Clear hazards, have water and a first-aid kit, keep a phone, know the address, and stop if anyone is hurt.' },
      {
        say: 'Thirty minutes goes fast. A budget keeps the main activity from getting squeezed, and it gives you a cut line if you run late.',
        board: {
          title: 'Budget your thirty minutes',
          lines: [
            'Welcome and rules: about 4 minutes',
            'Warm-up: about 6 minutes',
            'Main activity: the biggest block',
            'Cool-down and thanks: about 5 minutes',
          ],
        },
      },
      {
        solve: {
          title: 'How long is the main activity?',
          prompt: 'Your session is 30 minutes. Welcome and rules take 4, the warm-up takes 6, and the cool-down and thanks take 5. How many minutes does the main activity get?',
          answer: 15,
          unit: 'minutes',
          hints: [
            'Add the three fixed blocks first.',
            '4 + 6 + 5 = 15. Now take that from 30.',
          ],
          solution: '4 + 6 + 5 = 15 minutes of fixed time. 30 − 15 = 15 minutes for the main activity. Add the blocks back to check: 15 + 15 = 30.',
          after: 'Fifteen. If you run late, you shorten the warm-up or the main game, never the thanks.',
        },
      },
      {
        code: {
          title: 'Write your plan summary',
          kind: 'write',
          prompt: 'Write a short summary of your project plan. Name the group and activity, the goal you will measure, one access step and one safety step.',
          starter: '',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names a group', uses: '\\b(friends|roommates|family|neighbors|club|team|group|classmates)\\b', flags: 'i' },
            { name: 'Names a measurable goal', uses: '\\b\\d+\\s*(of|out of)\\s*\\d+\\b|\\b\\d+%|\\b(rate|rating|rated)\\b', flags: 'i' },
            { name: 'Has an access step', uses: '\\b(ask|asked|access|include|inclusive|quiet|seat|seating|rest|adjust\\w*|barrier)\\b', flags: 'i' },
            { name: 'Has a safety step', uses: '\\b(first-aid|first aid|water|phone|clear|hazard|stop|911|safe\\w*)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with who and what: for example, six roommates in a 30-minute scavenger hunt on the quad.',
            'Then your goal as a number, one access step such as asking about needs, and one safety step such as a first-aid kit and a phone.',
          ],
          solution: 'I will lead six roommates in a thirty-minute scavenger hunt on the quad in the late afternoon. My goal is that at least five of the six rate it four or five out of five. I will ask everyone beforehand if anything would make it hard to join, and I will give every pair a clue they can do at their own pace. For safety I will keep a first-aid kit and a phone, bring water, and stop the game if anyone is hurt.',
          review: 'The summary should name a safe group and activity, a measurable goal, one access step and one safety step. Praise a goal with a real number.',
          after: 'That paragraph is the core of your plan. The rest of the page fills in the details.',
        },
      },
      {
        note: {
          prompt: 'Write your goal in one measurable sentence, and name the one thing you will ask each person before the session.',
          example: 'At least 5 of 6 roommates rate the scavenger hunt a 4 or 5 out of 5. I will ask each one if anything would make it hard to join.',
        },
      },
      { pause: PAUSE },
      { say: 'This week your homework is the plan itself. Finish the page, ask your group the access question, and fix anything their answers change.' },
    ],
    recap: [
      'The project is a thirty-minute, low-risk session for four to eight people: plan, run, check, show.',
      'Ask each person what would make joining hard, then change the plan to fit.',
      'State a goal you can measure, such as 5 of 6 people rating it 4 or 5.',
      'A one-page plan holds the group, goal, phases, access plan, safety plan and a time budget.',
    ],
    words: [
      { term: 'session plan', means: 'a short written plan for one activity: who, what, where, access, safety and a goal' },
      { term: 'run of show', means: 'the order and timing of each part of a session' },
      { term: 'access plan', means: 'the barriers you expect and the fixes you will make for them' },
      { term: 'time budget', means: 'a split of the total time among the parts of a session' },
      { term: 'measurable goal', means: 'a goal that names a number you can count at the end' },
    ],
    homework: {
      deed: 'Write the one-page plan for your session and ask the group',
      how: '1. Choose a group of 4 to 8 people you know and a low-risk activity from today’s list.\n2. Message each person: is there anything that would make it harder for you to join?\n3. Write the one-page plan: who and why, a measurable goal, three phases with minutes, where and when, access plan, safety plan and supplies.\n4. Change the plan to fit their answers.\n5. Save the page. You will run it next.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rec101-14',
    title: 'Your project: set up, brief and run it',
    minutes: 13,
    goals: [
      'Set up a space with a checklist and give a short briefing',
      'Adjust on the spot so nobody is left out',
      'Handle a small injury and know when to call for help',
    ],
    steps: [
      {
        say: 'Today you run the session. A good session is mostly set up and calm leadership. Let us make sure you walk in ready.',
        board: {
          title: 'REC 101 · Lesson 14: Run it',
          lines: [
            'The run of show and a setup checklist',
            'A welcome and safety briefing',
            'Adjusting on the spot, and an injury',
            'Notes right after',
          ],
        },
      },
      {
        say: 'Write the run of show on a card you can hold. If you go blank, you read the card. It is your plan in your pocket.',
        board: {
          title: 'Run of show',
          lines: [
            '15 minutes before: set up and check',
            'Minutes 0 to 4: welcome, rules and safety',
            'Minutes 4 to 10: warm-up. Minutes 10 to 25: main activity',
            'Minutes 25 to 30: cool-down, thanks and feedback',
            'Afterward: pack up, then notes',
          ],
        },
      },
      {
        say: 'Set up early. The best leaders arrive before everyone else, and they use a checklist, because nerves make people forget.',
        board: {
          title: 'Setup checklist',
          lines: [
            'Space clear of hazards: cords, wet spots, loose items',
            'Supplies counted and in one place',
            'Water, a first-aid kit and a charged phone',
            'A quiet spot for anyone who needs a break',
          ],
        },
      },
      { say: 'The briefing comes next, and it is short. Three things only: what we will do, the one rule, and how to say if something is wrong.' },
      {
        say: 'The one rule in my gym is that nobody is ever out. Say yours out loud. People relax when they know what to expect.',
        board: {
          title: 'The three-part briefing',
          lines: [
            'What: "We will play a game for about 15 minutes."',
            'Rule: "Nobody is ever out. If you are tagged, rejoin."',
            'Safety: "If you are hurt or tired, tell me. Water is here."',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening makes a briefing work best?',
          replies: ['A five-minute talk on every rule', 'Three short parts: what we will do, the one rule, and how to say if something is wrong', 'Silence and watch what happens', 'Tell people the rules as they break them'],
          right: 1,
          why: 'People remember three things, not twelve. A short briefing sets the plan and the safety line before play starts.',
        },
      },
      { say: 'Expect to be nervous. That is normal. Breathe, smile, and remember that people came to enjoy themselves, not to grade you.' },
      { say: 'During play, watch faces, not just the game. You learned to tune the challenge. Now you do it live, one change at a time.' },
      {
        lab: {
          title: 'A dry run in the gym',
          at: 1,
          intro: 'Step onto the gym floor. I will play the group. You lead, and I will throw in the surprises that happen in real sessions.',
          steps: [
            {
              do: 'Set up the space',
              see: 'You find a coil of cord across the floor, a puddle by the water bottle and cones in a pile. You move the cord, wipe the floor and count the cones.',
            },
            {
              do: 'Give the briefing',
              see: 'You say: "We will play a team scavenger hunt for 15 minutes. Nobody is ever out. If you are hurt or tired, tell me." Six people nod. Someone relaxes visibly.',
            },
            {
              do: 'Notice Sam standing aside',
              ask: 'Sam has stood at the edge for three minutes and is not joining. What is the best step?',
              replies: ['Call him out in front of the group', 'Walk over quietly, ask what would help, and offer a role', 'Ignore him'],
              right: 1,
              why: 'Ask privately and offer a role. He may be tired, shy, or finding the rules unclear. Forcing him to join, or ignoring him, helps nobody.',
            },
            {
              do: 'A player holds her ankle',
              ask: 'Lena stops and says her ankle hurts. What do you do first?',
              replies: ['Tell her to walk it off', 'Stop the activity, sit her down and check her, then use the first-aid kit if needed', 'Keep the game going and handle it later'],
              right: 1,
              why: 'Stop, sit her down, look and ask. A minor injury gets first aid. A badly swollen ankle needs a medical visit. For a head injury, trouble breathing or heavy bleeding, call 911 in the U.S.',
            },
          ],
          record: 'In your own words: what would you say in the first minute of your session, and what is your one rule?',
          after: 'You set up, briefed, noticed one person and stopped for an injury. That is a leader doing the job.',
        },
      },
      {
        say: 'Know your emergency line before you start. In the U.S. that is 911. Know the address where you are, so you can say it without thinking.',
      },
      {
        check: {
          ask: 'During your session someone faints and does not respond right away. What is the first action?',
          replies: ['Call 911, then follow the dispatcher’s directions', 'Wait to see if they wake up', 'Move them to their car', 'Give them food and water'],
          right: 0,
          why: 'An unresponsive person is an emergency. Call 911 first and follow the dispatcher. Your plan should already name who makes that call.',
        },
      },
      { say: 'Photos are optional. If you take any, ask first, and never post a picture of a person who has not said yes.' },
      { say: 'If you cannot gather a group, run the session with one friend. The skill you are practicing is the same. Keep it thirty minutes and keep it safe.' },
      {
        say: 'Right after, within an hour, take notes. Memory fades fast and you will want these numbers next lesson.',
        board: {
          title: 'Notes within the hour',
          lines: [
            'Head count and start and end times',
            'What went as planned, and what did not',
            'What you changed on the spot, and why',
            'Two things people said, in their own words',
          ],
        },
      },
      {
        code: {
          title: 'Write your opening briefing',
          kind: 'write',
          prompt: 'Write the words you will say at the start of your session: what you will do, your one rule and how people can tell you something is wrong.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says what you will do', uses: '\\b(we will|we are going to|today we|we\\u2019ll|we\'ll)\\b', flags: 'i' },
            { name: 'Gives a rule', uses: '\\b(rule|nobody|everyone|no one|always|never)\\b', flags: 'i' },
            { name: 'Says how to speak up', uses: '\\b(tell me|let me know|if you are hurt|if you feel|speak up|raise your hand|tired)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with the plan: "Today we will play a scavenger hunt for about 15 minutes."',
            'Then the rule, such as "Nobody is ever out," and "If you are hurt or tired, tell me."',
          ],
          solution: 'Welcome, everyone. Today we will play a team scavenger hunt for about fifteen minutes. The one rule is that nobody is ever out, and everyone has a job on every team. Go at your own pace, and the quiet corner by the door is open if you need a break. If you are hurt or tired, tell me right away. Water is on the table. Ready? Let us begin.',
          review: 'The briefing should say what the group will do, state one clear rule and tell people how to speak up about pain or tiredness. Praise warm and short.',
          after: 'Short, warm and clear. People will remember it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you know during the session that someone is being left out, and what will you do?',
          look: ['watch', 'ask', 'role', 'quietly'],
          model: 'I will watch faces and who is standing aside. I will walk over quietly, ask what would help, and offer a role or change a rule for everyone, not single the person out.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the session itself. Run it for thirty minutes, with a safe group and a first-aid kit, then write your notes within the hour.' },
    ],
    recap: [
      'Set up early with a checklist: clear space, supplies counted, water, first-aid kit, charged phone, a quiet spot.',
      'A briefing has three short parts: what we will do, the one rule and how to say something is wrong.',
      'Watch faces, ask privately and change one thing at a time so nobody is left out.',
      'Know your emergency number and address. For anything serious in the U.S., call 911. Take notes within an hour.',
    ],
    words: [
      { term: 'briefing', means: 'the short talk at the start that sets the plan, the rule and the safety line' },
      { term: 'setup checklist', means: 'a list of things to check and place before people arrive' },
      { term: 'first-aid kit', means: 'a box of basic supplies for small injuries such as scrapes and sprains' },
      { term: 'emergency action plan', means: 'a short plan that says who calls for help, and where you are' },
      { term: 'debrief notes', means: 'notes written soon after a session about what happened and what to change' },
    ],
    homework: {
      deed: 'Run your 30-minute session and write notes within the hour',
      how: '1. Set up 15 minutes early with your checklist: clear space, supplies, water, first-aid kit, charged phone.\n2. Give your three-part briefing.\n3. Run the session for about 30 minutes. If you cannot gather a group, run it with one friend.\n4. Watch for anyone standing aside and change one thing if needed.\n5. Within the hour write notes: head count, times, what you changed and two things people said. If anyone is hurt or unwell, stop and get real help.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rec101-15',
    title: 'Your project: ask, measure and improve',
    minutes: 13,
    goals: [
      'Collect numbers and words from the people who joined',
      'Work out an average and a percent from real ratings',
      'Turn feedback into one change with a keep, change, try note',
    ],
    steps: [
      {
        say: 'You ran it. Now comes the part that separates a leader from someone who just organizes: finding out how it really went, and doing better next time.',
        board: {
          title: 'REC 101 · Lesson 15: Ask and improve',
          lines: [
            'Numbers and words',
            'Asking so people answer honestly',
            'Working out an average and a percent',
            'Keep, change, try',
          ],
        },
      },
      {
        say: 'Evaluation means comparing what happened with what you planned. Collect numbers and words, because each shows what the other cannot.',
        board: {
          title: 'Two kinds of evidence',
          lines: [
            'Numbers: head count, how many joined every round',
            'Numbers: a rating from 1 to 5',
            'Words: what people enjoyed, what was hard',
            'Compare it to the goal you wrote in lesson 13',
          ],
        },
      },
      { say: 'Ask within a day or two, while the session is fresh. A week later people remember only that it was fine.' },
      { say: 'People are polite. If you ask "Was that fun?" in front of the group, nearly everyone says yes. So make honest answers easy.' },
      {
        say: 'Use short, private slips. A phone form works too. Keep the questions neutral and the same for everyone.',
        board: {
          title: 'Three neutral questions',
          lines: [
            'How would you rate the session, 1 to 5?',
            'What did you enjoy most?',
            'What was hard or confusing?',
            'What one thing would you change?',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is the most likely to get an honest answer?',
          replies: ['"Wasn\'t that great?"', '"You liked it, right?"', '"What was hard or confusing, if anything?"', '"Tell me why you were bored."'],
          right: 2,
          why: 'It asks a neutral question and makes room for a real problem. The first two lead people to say yes, and the last assumes a bad answer.',
        },
      },
      { say: 'Say it is anonymous if it is. Let people drop a slip in a bag. And never argue with an answer. You are collecting, not defending.' },
      {
        say: 'Now the numbers. Six people rated the session. You add the ratings and divide by six to get the average.',
        board: {
          title: 'Reading ratings',
          lines: [
            'Average = sum of ratings ÷ number of ratings',
            'Percent = part ÷ whole × 100',
            'Look at the lowest rating, not only the average',
            'Small groups: say "my group of six," not "everyone"',
          ],
        },
      },
      {
        solve: {
          title: 'The average rating',
          prompt: 'Six people rated your session 5, 4, 5, 3, 4 and 5. What is the average rating, to two decimal places?',
          answer: 4.33,
          tolerance: 0.05,
          hints: [
            'Add the six ratings first.',
            '5 + 4 + 5 + 3 + 4 + 5 = 26. Now 26 ÷ 6.',
          ],
          solution: '5 + 4 + 5 + 3 + 4 + 5 = 26. 26 ÷ 6 = 4.33 (to two decimal places).',
          after: 'An average of about 4.3 out of 5. That is a good number, but we are not done.',
        },
      },
      { say: 'Do the arithmetic twice. A slip in a division can turn a good result into a wrong claim, and you will put these numbers on a résumé.' },
      { say: 'Your goal from lesson 13 was a count, like "5 of 6 rate it a 4 or 5." So check the goal itself: count the 4s and 5s.' },
      {
        solve: {
          title: 'Did you meet the goal?',
          prompt: 'In the same six ratings (5, 4, 5, 3, 4, 5), five gave a 4 or 5. What percent of the group gave a 4 or 5, to one decimal place?',
          answer: 83.3,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'The part is 5 people, and the whole is 6 people.',
            '5 ÷ 6 = 0.8333. Multiply by 100.',
          ],
          solution: '5 ÷ 6 = 0.8333, and 0.8333 × 100 = 83.3%. A goal of "at least 5 of 6" was met.',
          after: 'Goal met. Now look at the one person who said 3. That is where the learning is.',
        },
      },
      {
        check: {
          ask: 'One participant rated the session 3 and wrote "too loud, I could not hear the rules." What do you do with it?',
          replies: ['Ignore it, since five others liked it', 'Treat it as the most useful answer and plan a fix', 'Ask the person to explain in front of the group', 'Delete it so the average looks better'],
          right: 1,
          why: 'The lowest score and the hardest comment tell you what to fix. Cutting it would hide the problem, and a public question embarrasses the person.',
        },
      },
      {
        say: 'Turn it into action with three words: keep, change, try. What worked and stays, what to fix, and one new thing you will test.',
        board: {
          title: 'Keep, change, try',
          lines: [
            'Keep: what worked, so you do not break it',
            'Change: one problem, with a specific fix',
            'Try: one new idea to test next time',
            'One change at a time, so you learn which helped',
          ],
        },
      },
      { say: 'Be honest in your report. "The rules were hard to hear, so I moved the briefing indoors" sounds better than "everything was perfect."' },
      {
        code: {
          title: 'Write your keep, change, try note',
          kind: 'write',
          prompt: 'Write a short note on what you learned from your feedback. Say one thing to keep, one specific thing to change and one thing to try next time.',
          starter: '',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says what to keep', uses: '\\b(keep|kept|worked|will continue|stay)\\b', flags: 'i' },
            { name: 'Says what to change', uses: '\\b(change|fix|move|moved|shorten|shorter|louder|quieter|clearer|add|switch)\\w*', flags: 'i' },
            { name: 'Says what to try', uses: '\\b(try|test|experiment|next time)\\b', flags: 'i' },
            { name: 'Uses a number from feedback', uses: '\\b\\d+(\\.\\d+)?\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Begin with the number: the average or how many gave a 4 or 5.',
            'Then name something to keep, one fix drawn from a comment, and one new thing to try.',
          ],
          solution: 'Five of six people rated the session a 4 or 5, and the average was 4.3. I will keep the three-part briefing and the rule that nobody is out, because people said it felt fair. I will change the briefing spot, since one person could not hear the rules over the noise. I would like to try giving each team a quieter clue so nobody feels rushed on the next game.',
          review: 'The note should use a real number from the feedback and give a keep, one specific change drawn from a comment, and one thing to try. Praise honesty about the one low score.',
          after: 'Keep, change, try. That is how a plan gets better each time.',
        },
      },
      {
        note: {
          prompt: 'Write the one comment that surprised you most from your group and what you will do about it.',
          example: 'One friend said the clues were hard to read in the sun. I will print them bigger and in a darker color.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework: ask your group the neutral questions, work out the average and the percent, and write your keep, change, try note.' },
    ],
    recap: [
      'Collect both numbers and words, and compare them with the goal you wrote before the session.',
      'Ask neutral questions in private, and never argue with an answer.',
      'Average is the sum divided by the count. Percent is part divided by whole times 100.',
      'Treat the lowest score as the most useful. Write a keep, change, try note and change one thing at a time.',
    ],
    words: [
      { term: 'evaluation', means: 'comparing what happened in a program with what you planned' },
      { term: 'average', means: 'the sum of the ratings divided by how many there are' },
      { term: 'neutral question', means: 'a question worded so it does not push people toward one answer' },
      { term: 'feedback', means: 'what participants tell you about how a program went' },
      { term: 'keep, change, try', means: 'a three-part review: what to keep, what to fix and what to test next' },
    ],
    homework: {
      deed: 'Collect feedback, work out the numbers and write keep, change, try',
      how: '1. Ask each person who joined the same questions: a rating from 1 to 5, what they enjoyed, what was hard, and one change. Use paper slips or a phone form.\n2. Work out the average rating and the percent who gave a 4 or 5.\n3. Compare with the goal you wrote in lesson 13.\n4. Write a keep, change, try note of about 80 words that uses one real number.\n5. Save the slips with the note. Never share anyone’s answers with their name without asking.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rec101-16',
    title: 'Your project: show it, name it and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page portfolio piece with real numbers',
      'Turn the project into a résumé bullet and a 60-second interview answer',
      'Choose three next steps toward a recreation career',
    ],
    steps: [
      {
        say: 'You planned it, ran it and measured it. The last step is to show it, because work nobody sees cannot help you get a job. We will do that three ways.',
        board: {
          title: 'REC 101 · Lesson 16: Show it',
          lines: [
            'A one-page portfolio piece',
            'A résumé bullet',
            'A 60-second interview answer',
            'Next steps toward the field',
          ],
        },
      },
      {
        say: 'A portfolio piece is one page that shows what you did. Hiring managers skim it. Make the numbers easy to find.',
        board: {
          title: 'One-page portfolio piece',
          lines: [
            'Title, date and your role',
            'The goal, the group and the activity',
            'What you did: plan, run, ask, change',
            'Results with numbers, and what you changed',
            'What you learned, in two sentences',
          ],
        },
      },
      { say: 'Protect people. Use first names or none. Ask before sharing a photo or anyone’s comment, and leave out any health details about anyone.' },
      {
        say: 'A résumé bullet is one line that starts with a strong action verb, says what you did, and ends with a result. Numbers are what make it stick.',
        board: {
          title: 'The résumé bullet formula',
          lines: [
            'Action verb + what you did + the result',
            'Weak: "Helped with a game for friends."',
            'Strong: "Planned and led a 30-minute inclusive game for 6;',
            '5 of 6 rated it 4 or 5 out of 5."',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is the strongest?',
          replies: ['Was in charge of a fun game night', 'Led a 30-minute hunt for 7; added a quiet corner after feedback; 6 of 7 rated it 4 or 5', 'Responsible for games and similar things', 'Did a project for a class'],
          right: 1,
          why: 'It starts with a verb, gives size, time, a change you made and a result. The others say nothing a reader can picture or count.',
        },
      },
      { say: 'Say "I" for what you did and "we" for what the group did. Employers like a person who can tell the two apart and share credit.' },
      { say: 'Be honest. Say what you really did, the real size of the group and the real numbers. A small honest result beats a big invented one every time.' },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet about your project. Start with an action verb, say what you did and for how many people, and end with a result that has a number.',
          starter: '',
          tests: [
            { name: 'Between 14 and 40 words', words: [14, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(Planned|Led|Organized|Designed|Ran|Created|Coordinated|Hosted|Built|Developed|Managed)\\b', flags: 'i' },
            { name: 'Gives a number of people', uses: '\\b(for|with)\\s+\\d+\\b|\\b\\d+\\s+(people|friends|roommates|participants|guests|neighbors|teens|adults)\\b', flags: 'i' },
            { name: 'Ends on a result with a number', uses: '\\b\\d+(\\.\\d+)?\\s*(of|out of|%|percent)|\\b\\d+(\\.\\d+)?\\b[^.]*\\b(rated|rating|rate|satisfaction|average)\\b', flags: 'i' },
            { name: 'Is one sentence', sentences: [1, 1] },
          ],
          hints: [
            'Start with a verb such as Planned and led, then the activity, the time and the group size.',
            'End with a result using your real number, such as "5 of 6 rated it 4 or 5 out of 5."',
          ],
          solution: 'Planned and led a 30-minute inclusive scavenger hunt for 6 roommates, adding a quiet corner after feedback; 5 of 6 rated it 4 or 5 out of 5.',
          review: 'The bullet should be one line with an action verb, the size of the group, what changed and a result with a real number. Praise a bullet that shows a change made from feedback.',
          after: 'One line, a verb, a number. That is what an employer scans for.',
        },
      },
      {
        say: 'In an interview someone will say "Tell me about a project." Use four parts: situation, task, action, result. Keep it to about a minute.',
        board: {
          title: 'The 60-second answer: STAR',
          lines: [
            'Situation: the group and the setting',
            'Task: what you set out to do, and your goal',
            'Action: what you did, and what you changed',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the Result part of a STAR answer?',
          replies: ['"I wanted to make a game that included everyone."', '"I asked each person what would make joining hard."', '"Five of six rated it 4 or 5, and the quiet corner got used."', '"Six roommates in my dorm were bored on Fridays."'],
          right: 2,
          why: 'Results are the outcome and the numbers. The second is an action, the first a task and the last a situation.',
        },
      },
      { say: 'Practice it out loud. Record it on your phone and listen once. You will hear the "ums" and the parts that run long. Twice, and it sounds natural.' },
      {
        say: 'Where does it go? On your résumé under Projects or Experience, in a one-page file you can send, and as one sentence in a cover note.',
      },
      {
        say: 'Now, what next? Choose three steps. A certification, a class and an experience will move you further than any one alone.',
        board: {
          title: 'Next steps toward the field',
          lines: [
            'A CPR and first-aid course (the Red Cross or the AHA)',
            'REC 201 for the outdoors, REC 301 for programs and risk',
            'PE 301 for adapting games for every student',
            'A seasonal job or volunteer shift at a camp or parks office',
          ],
        },
      },
      { say: 'CPR and first aid are hands-on courses with a real instructor. Prices vary, so check a local class. Almost every recreation employer asks for them.' },
      {
        check: {
          ask: 'Which next step will teach you the most about whether this field fits you?',
          replies: ['Read more job posts for a year', 'Work or volunteer a season at a camp or parks program', 'Wait until you finish all classes', 'Take no step until you are sure'],
          right: 1,
          why: 'Real experience shows what the work feels like, builds references and gives you more to put on a résumé. It also tells you quickly what you like.',
        },
      },
      {
        note: {
          prompt: 'Write your 60-second answer in four lines: situation, task, action and result.',
          example: 'Situation: six roommates, bored Fridays. Task: a 30-minute inclusive game, goal 5 of 6 rating 4 or 5. Action: asked needs, added a quiet corner. Result: 5 of 6, and I learned to ask first.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of REC 101. You can judge leisure, match providers, audit access, work the desk, run a session and show it. Now go and do it for real.' },
    ],
    recap: [
      'A one-page portfolio piece shows the goal, what you did, the results with numbers and what you learned.',
      'A résumé bullet is one line: an action verb, what you did, and a result with a number.',
      'A 60-second interview answer follows STAR: situation, task, action, result.',
      'Next steps: a CPR and first-aid course, the next REC classes, and a real season of work or volunteering.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work that you can show to an employer' },
      { term: 'action verb', means: 'a strong verb such as planned, led or organized that starts a résumé bullet' },
      { term: 'STAR', means: 'situation, task, action, result: a four-part way to answer an interview question' },
      { term: 'reference', means: 'a person who can tell an employer about your work' },
      { term: 'certification', means: 'an official proof, from a course or exam, that you can do a skill' },
    ],
    homework: {
      deed: 'Finish your portfolio page, résumé bullet and 60-second answer',
      how: '1. Write a one-page portfolio piece: title, goal, group, what you did, results with numbers, what you changed and what you learned.\n2. Write one résumé bullet that starts with an action verb and ends with a result.\n3. Write your STAR answer in four lines, then say it aloud and record it on your phone.\n4. Look up a local CPR and first-aid class and write down its date and price.\n5. Save all three pieces in one folder. Use first names only and ask before including anyone’s photo.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
];

export const EXAM = [
  {
    ask: 'Dana plays tennis only because her parents insist she keep up her ranking. Which test of leisure does this fail most clearly?',
    replies: ['Free choice', 'Free time', 'The weather', 'The cost'],
    right: 0,
    why: 'Leisure means the person chose it. An activity done to meet someone else’s demand is an obligation, even if it is fun sometimes.',
  },
  {
    ask: 'An adult wants to meet the U.S. guideline of 150 minutes of moderate activity a week by exercising on 3 equal days. How long is each session?',
    replies: ['30 minutes', '75 minutes', '60 minutes', '50 minutes'],
    right: 3,
    why: '150 ÷ 3 = 50 minutes a session. Spreading the same total over more days gives shorter sessions, which is easier for many people to keep.',
  },
  {
    ask: 'A new climbing gym has only expert-level routes. Beginners feel anxious and leave. Which idea explains this?',
    replies: ['Flow depends on challenge matching skill', 'Beginners dislike exercise', 'Climbing has no social benefit', 'Gyms must be free'],
    right: 0,
    why: 'When the challenge is far above skill, people feel anxiety rather than flow. Adding graded routes lets everyone find a match.',
  },
  {
    ask: 'A city pays for a pool mainly with tax money and charges small fees. What kind of provider is it?',
    replies: ['Commercial', 'Therapeutic only', 'Public', 'A resident camp'],
    right: 2,
    why: 'A government that funds recreation mostly from taxes and serves all residents is a public provider.',
  },
  {
    ask: 'A nonprofit youth club ends the year with $5,000 more than it spent. What is true?',
    replies: ['It broke its charity status', 'The surplus goes back to the mission, not to owners', 'It must be given to the staff as a bonus', 'Nonprofits cannot earn a surplus'],
    right: 1,
    why: 'A nonprofit may earn a surplus. What it may not do is pay it out to owners. It supports programs, equipment or reserves.',
  },
  {
    ask: 'A resort hires someone to plan trivia, pool games and kids clubs for hundreds of guests. Which job is this?',
    replies: ['Therapeutic recreation specialist', 'Park ranger', 'Activity director', 'Lifeguard'],
    right: 2,
    why: 'Activity or cruise directors plan the daily program for guests at resorts and on ships. It is a commercial recreation job.',
  },
  {
    ask: 'A family cannot afford a $150 camp fee and no bus runs to the camp. Which two kinds of barrier are these?',
    replies: ['Physical and attitude', 'Communication and physical', 'Attitude and communication', 'Cost and transportation'],
    right: 3,
    why: 'The fee is a cost barrier and the missing bus is a transportation barrier. A sliding fee scale and a shuttle could address both.',
  },
  {
    ask: 'A park installs a wide, smooth path that strollers, wheelchairs and joggers all use easily. What is this an example of?',
    replies: ['A reasonable modification', 'Universal design', 'A fee waiver', 'Elimination of a rule'],
    right: 1,
    why: 'Built from the start for the widest range of users, the path is universal design. A modification is a change made for a person who asks.',
  },
  {
    ask: 'In a tag game, tagged children sit out. The slowest children sit the longest. What is the best fix?',
    replies: ['Remove the slow players', 'Make the game last longer', 'Let a tagged child do a quick skill and rejoin', 'Give the fast players a penalty'],
    right: 2,
    why: 'A rule where nobody is out keeps everyone active and practicing. Change the design of the game, not the children.',
  },
  {
    ask: 'A rehab hospital wants an activity specialist to use games and crafts to help patients recover. Which credential do they most likely ask for?',
    replies: ['CTRS', 'Lifeguard only', 'CPRP only', 'A pilot’s license'],
    right: 0,
    why: 'CTRS is the credential for therapeutic recreation in healthcare. CPRP is aimed at parks and recreation professionals more broadly.',
  },
  {
    ask: 'In a relay, the youngest children always finish last and begin to stop trying. You may change only one thing. Which change is most likely to help?',
    replies: ['Make the relay longer', 'Remove the youngest children from the game', 'Give each team a handicap, such as a head start for younger runners', 'Tell the youngest to run faster'],
    right: 2,
    why: 'A head start changes the challenge to fit the skill, which is how you tune a game. Removing or scolding children treats the person as the problem.',
  },
  {
    ask: 'Nia swims hard for 25 minutes on 2 days a week. Each vigorous minute counts as two moderate ones. How many moderate minutes does she still need to reach 150?',
    replies: ['50 minutes', '100 minutes', '25 minutes', '75 minutes'],
    right: 0,
    why: '25 × 2 = 50 vigorous minutes, which count as 100 moderate ones. 150 − 100 = 50 more moderate minutes. Add back to check: 100 + 50 = 150.',
  },
  {
    ask: 'A program costs $900 for 30 participants. Each pays a $20 fee. What share of the cost do the fees cover?',
    replies: ['20%', '33.3%', '60%', '66.7%'],
    right: 3,
    why: '30 × $20 = $600 in fees. $600 ÷ $900 = 0.667, or 66.7%. The other $300 must come from a grant, donation or tax support.',
  },
  {
    ask: 'A rec center lets families sign up only on a website. A family with no home internet cannot register. Which fix helps the most families from the start?',
    replies: ['Tell that family to use a library computer', 'Add a paper form and a phone sign-up for everyone', 'Remove the website', 'Make a separate program for that family'],
    right: 1,
    why: 'Adding paper and phone options is a universal fix: anyone who prefers or needs them can use them. A one-off favor or a separate program leaves the barrier in place.',
  },
  {
    ask: 'A posting says "Required: CPR and weekend availability. Preferred: Spanish." You have CPR and are free on weekends, but speak no Spanish. What is the best choice?',
    replies: ['Do not apply, because you lack the preferred skill', 'Wait until you learn Spanish', 'Apply, since you meet every requirement, and say you are willing to learn', 'Say you speak Spanish to improve your chances'],
    right: 2,
    why: 'Preferred is not required. You meet every requirement, so you apply and stay honest. Claiming a skill you lack could end your job quickly.',
  },
  {
    ask: 'During camp, a child tells you something worrying about home and asks you to promise to keep it a secret. What should you do?',
    replies: ['Listen kindly, do not promise secrecy, and tell your director that day', 'Promise to keep it secret, then forget it', 'Question the child until you get details', 'Wait a week to see if it happens again'],
    right: 0,
    why: 'You cannot promise secrecy about child safety. Listen, stay calm and tell the director the same day. In many states camp staff are mandated reporters.',
  },
  {
    ask: 'Column G of a roster says Paid or Late for each of 39 children in rows 2 to 40. Which formula counts the children marked Late?',
    replies: ['=SUM(G2:G40)', '=COUNTA(Late)', '=COUNTIF(G2:G40,Paid)', '=COUNTIF(G2:G40,"Late")'],
    right: 3,
    why: 'COUNTIF counts the cells in the range that match the word in quotes. SUM adds numbers, and the other two are not written correctly.',
  },
  {
    ask: 'Which line belongs in a therapeutic recreation progress note?',
    replies: ['The patient has a poor attitude', 'The patient played a card game for 12 minutes, held the cards with both hands and said he enjoyed it', 'The patient is depressed', 'The patient is lazy about his hand exercises'],
    right: 1,
    why: 'A progress note states what was done and said, with amounts and times. Attitude, depression and laziness are judgments, and a diagnosis is not the recreation therapist’s role.',
  },
  {
    ask: 'After your session you want honest feedback from six friends. Which approach is most likely to get it?',
    replies: ['Ask "Wasn’t that fun?" out loud in front of the group', 'Ask each person face to face while others listen', 'Hand out short private slips with neutral questions', 'Ask only the friend who talked the most'],
    right: 2,
    why: 'Private slips and neutral questions make honest answers easy. Public yes-or-no questions invite polite answers, and asking one person gives one view.',
  },
  {
    ask: 'You ran a 30-minute game for 6 roommates, added a quiet corner after feedback, and 5 of 6 rated it 4 or 5 out of 5. Which résumé bullet is the best?',
    replies: ['Planned and led a 30-minute game for 6 roommates; added a quiet corner after feedback; 5 of 6 rated it 4 or 5', 'Helped with games for my roommates', 'Responsible for fun events and similar things', 'Led many successful events with great results'],
    right: 0,
    why: 'It begins with a verb and gives the size, time, a change you made and a real result. The others are vague or inflated, and they give a reader nothing to check.',
  },
];
