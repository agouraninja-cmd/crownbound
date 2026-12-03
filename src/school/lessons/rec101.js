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
];
