// CM 202 — Construction Scheduling. Professor Remy Thibodeaux, the Site, in the
// Builders’ Yard at Keystone. Four lessons and the final test; the shape is
// written at the top of ./index.js.
//
// Time convention used in the network lessons: elapsed days from the start of
// the project. An activity with early start ES and duration D has early
// finish EF = ES + D, and its successor can start at that EF.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'cm202-1',
    title: 'Activities, durations and the work breakdown',
    minutes: 13,
    goals: [
      'Break a project into a work breakdown structure and then into activities',
      'Tell an activity from a milestone',
      'Work out a duration from a quantity, a production rate and a crew count',
    ],
    steps: [
      {
        say: 'Welcome to Scheduling. A schedule answers three questions: what is the work, how long does each piece take, and in what order.',
        board: {
          title: 'Activities, Durations, WBS',
          lines: [
            'WBS: break the job into pieces',
            'Activity: a piece with a duration',
            'Milestone: a point in time, zero duration',
            'Duration = quantity ÷ production',
          ],
        },
      },
      { say: 'A late day costs real money. The builder carries the super and trailer another day, and the contract may charge damages. A schedule is a promise.' },
      { say: 'Nobody plans a whole house in their head. You cut it into pieces until each one is something a single crew can do and you can size.' },
      {
        say: 'That cutting-up is the work breakdown structure, the WBS. It is a tree. Each level splits the level above it.',
        board: {
          title: 'Work breakdown structure',
          lines: [
            'House',
            '  Foundation: excavate, footings, walls, backfill',
            '  Framing: floor, walls, roof',
            '  Dry-in: roofing, windows',
            '  Interior: rough-ins, drywall, paint',
          ],
        },
      },
      { say: 'One rule keeps a WBS honest: the pieces under a branch add up to all of it. Nothing missing, nothing doubled. Skip the walls and the house never ends.' },
      {
        say: 'The bottom pieces are activities. Name each with a verb, so you can see it happen.',
        board: {
          title: 'Activity or milestone',
          lines: [
            'Activity: takes time, usually done by a crew',
            '  Example: Frame first-floor walls, 5 days',
            'Milestone: zero duration, a point in time',
            '  Example: Building dried in',
            'Start an activity name with a verb: Pour footings',
          ],
        },
      },
      { say: 'Milestones mark moments that matter: permit issued, dry-in, final inspection. Owners and lenders watch them, because a milestone has no excuses.' },
      {
        say: 'Now durations. They use the same production rates you used in estimating. Quantity over rate gives time, and crews divide it.',
        board: {
          title: 'Duration',
          lines: [
            'Duration = quantity ÷ (rate per crew per day x crews)',
            'Drywall 9,600 SF; one crew hangs 800 SF a day',
            '9,600 ÷ 800 = 12 working days',
            'Two crews: 9,600 ÷ 1,600 = 6 working days',
            'Round up to whole working days',
          ],
        },
      },
      {
        check: {
          ask: 'A block wall is 3,000 SF. One crew lays 250 SF a day, and you put two crews on. How many working days?',
          replies: ['12', '6', '3', '1,500'],
          right: 1,
          why: 'Two crews lay 500 SF a day together. 3,000 ÷ 500 = 6 days. Twelve is the answer for one crew, and the more crews, the fewer days.',
        },
      },
      { say: 'The estimate and the schedule share the same quantities and the same production rates. Change one without the other and they will disagree on site.' },
      { say: 'Durations are in working days. A calendar that knows weekends and holidays makes dates. Twelve working days from a Monday ends Tuesday of week three.' },
      {
        check: {
          ask: 'A 7-working-day activity starts Wednesday morning, on a five-day work week with no holidays. On what day does it finish?',
          replies: ['Tuesday of next week', 'Wednesday of next week', 'Thursday of next week', 'The Monday after that'],
          right: 2,
          why: 'Count: Wed 1, Thu 2, Fri 3, Mon 4, Tue 5, Wed 6, Thu 7. It finishes at the end of Thursday of the next week.',
        },
      },
      { say: 'How fine to slice? Many schedulers keep most activities between a day and two work weeks. Too coarse hides problems; too fine buries you in paper.' },
      { pause: 'Questions so far? The WBS and the working-day arithmetic are the base for everything next, so ask now.' },
      { say: 'One trap: do not pad every duration. If each activity hides a little extra, nobody can see where the real risk is, and the padding gets used anyway.' },
      {
        lab: {
          title: 'Breaking the frame into activities',
          at: 1,
          intro: 'Come to the house frame. Renata wants a schedule for the framing. First, we cut it into activities, then we size them.',
          steps: [
            {
              do: 'Walk the frame with Renata',
              see: 'She points: floor deck, ten wall sections, the roof, the windows. “Write each as a verb,” she says. “Frame floor. Frame walls. Frame roof. Set windows.”',
            },
            {
              do: 'Pick out the milestone',
              ask: 'Which one is a milestone, not an activity?',
              replies: ['Frame roof', 'Roof sheathed and building dried in', 'Set windows'],
              right: 1,
              why: 'A milestone is a moment with zero duration: the building is dried in. Framing the roof and setting windows are work that takes time.',
            },
            {
              do: 'Size the wall framing',
              ask: 'Ten wall sections. Renata’s crew finishes two a day. How many working days for one crew?',
              replies: ['5', '10', '2'],
              right: 0,
              why: '10 sections ÷ 2 a day = 5 working days. Same arithmetic as production rates in estimating.',
            },
            {
              do: 'Add a second crew',
              ask: 'Two crews now. How many whole working days?',
              replies: ['2', '3', '4'],
              right: 1,
              why: '10 ÷ (2 x 2) = 2.5, rounded up to 3 whole days. Renata warns that two crews also get in each other’s way, so the real saving is less than half.',
            },
          ],
          record: 'In your own words: the difference between an activity and a milestone, with one example of each.',
          after: 'Verb, duration, crew. That is every line on a schedule. A milestone is only a flag in the ground.',
        },
      },
      {
        solve: {
          title: 'Siding duration',
          prompt: 'A house needs 5,400 SF of siding. One crew installs 400 SF a day, and you assign two crews. How many whole working days will it take?',
          answer: 7,
          unit: 'working days',
          hints: [
            'Two crews do 2 x 400 = 800 SF a day together.',
            '5,400 ÷ 800 = 6.75. Durations are whole working days.',
          ],
          solution: 'Two crews: 2 x 400 = 800 SF a day. 5,400 ÷ 800 = 6.75, rounded up to 7 working days. The last day is only partly used, but the crew is committed to the whole day.',
          after: 'Seven. The extra three quarters of a day is real, because the crew cannot show up for 6.75 days.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why we break a job into a WBS, and what rule keeps the breakdown honest.',
          example: 'A WBS cuts a big job into pieces a crew can do and I can size. The pieces under a branch must add up to the whole, with nothing missing or doubled.',
        },
      },
    ],
    recap: [
      'A work breakdown structure cuts the job into a tree of smaller pieces. The pieces under each branch must add up to all of it.',
      'An activity takes time, usually done by a crew, and its name starts with a verb. A milestone is a point in time with zero duration.',
      'Duration = quantity ÷ (production rate per crew per day x number of crews), rounded up to whole working days.',
      'Durations count working days; the calendar turns them into dates. Do not hide padding in every duration.',
    ],
    words: [
      { term: 'work breakdown structure (WBS)', means: 'a tree that splits a project into smaller and smaller pieces of work' },
      { term: 'activity', means: 'a piece of work with a duration, usually done by a crew' },
      { term: 'milestone', means: 'an event with zero duration that marks progress, like dry-in' },
      { term: 'duration', means: 'the working days an activity takes' },
      { term: 'production rate', means: 'the amount of work a crew finishes in a day' },
      { term: 'working day', means: 'a day the crew can work, as the calendar defines it' },
    ],
    homework: {
      deed: 'Break a real project of yours into a WBS and size five activities',
      how: 'Choose a project you will really do, such as a move, a paper, or painting a room. Draw its WBS two levels deep on paper. Then pick five activities at the bottom, name each starting with a verb, and write how many working days each will take. Check that the pieces under each branch add up to the whole.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'cm202-2',
    title: 'Logic and the network: what must come first',
    minutes: 14,
    goals: [
      'Find the predecessors of an activity and draw the logic',
      'Use the four relationships and a lag',
      'Tell hard logic from soft logic',
    ],
    steps: [
      {
        say: 'Durations tell you how long. Logic tells you in what order. Without logic you do not have a schedule, only a list of tasks.',
        board: {
          title: 'Logic and the Network',
          lines: [
            'Predecessors and successors',
            'Four relationships: FS, SS, FF, SF',
            'Lags and leads',
            'Hard logic and soft logic',
          ],
        },
      },
      { say: 'Every activity has predecessors, which must happen first, and successors, which wait for it. Find them by asking one question over and over.' },
      {
        say: 'Ask it of each activity, in both directions. This is the method, and it is all there is to logic.',
        board: {
          title: 'Finding predecessors',
          lines: [
            'Ask: what must be done before this can start?',
            'Pour footings needs: excavate, forms, rebar',
            'Then ask the other way:',
            'what can not start until this one finishes?',
          ],
        },
      },
      { say: 'The usual connection is finish-to-start. B cannot start until A finishes. The others are rarer, but real. Copy all four.' },
      {
        say: 'There are four relationships, named for which ends of the two activities are tied.',
        board: {
          title: 'Four relationships',
          lines: [
            'FS: B starts after A finishes. The usual one.',
            'SS: B starts after A starts, often with a lag.',
            'FF: B finishes after A finishes.',
            'SF: B finishes after A starts. Rare.',
          ],
        },
      },
      { say: 'A lag adds waiting time between two activities. Fresh concrete needs days to cure before it carries a wall. A lead, or negative lag, overlaps them.' },
      {
        say: 'Here are lags worked in elapsed days. Notice how a lag moves the start time.',
        board: {
          title: 'Lags',
          lines: [
            'A: Pour slab, 1 day. Starts at day 0, finishes at 1.',
            'B: Frame walls. FS with a 3-day lag (curing).',
            'B starts at 1 + 3 = day 4',
            'SS + 2: B starts 2 days after A starts',
            'A negative lag (a lead) lets B start before A ends',
          ],
        },
      },
      { say: 'Start-to-start is how real crews overlap. Roof sheathing can start two days after roof framing starts: a second crew follows the first.' },
      { say: 'To draw it, put each activity in a box with its name and duration, and join boxes with arrows. Arrows are the logic: an activity-on-node diagram.' },
      {
        say: 'A small foundation as a network. Each line shows an activity, its duration and what it follows.',
        board: {
          title: 'A foundation network',
          lines: [
            'A Excavate (3)',
            'B Footings (4), after A',
            'C Foundation walls (5), after B',
            'D Under-slab plumbing (2), after B',
            'E Pour slab (1), after C and D',
          ],
        },
      },
      { say: 'Count days from the start. A runs 0 to 3, B 3 to 7, C 7 to 12, D 7 to 9. Slab pour E has two predecessors. When can it start?' },
      {
        check: {
          ask: 'The slab pour E needs both the walls C and the under-slab plumbing D. Which one decides when E can start?',
          replies: ['The plumbing, since it comes last in the list', 'The walls: they finish at day 12, the plumbing at day 9', 'Neither: E starts when the excavation ends', 'Whichever crew is faster'],
          right: 1,
          why: 'An activity with several predecessors starts only when all of them are done. The later finish decides: walls at 12 beat plumbing at 9, so E starts at day 12.',
        },
      },
      { say: 'Hard logic is physical: no drywall before the walls are framed. Soft logic is a choice: you like painting upstairs first, but either way works.' },
      { say: 'Why care which is which? When a job falls behind, soft logic is where you can recover time. Hard logic you cannot break without breaking the building.' },
      {
        check: {
          ask: 'Which of these is hard logic?',
          replies: ['Paint the upstairs rooms before the downstairs', 'Pour the footings before building the foundation walls', 'Finish the garage drywall before the kitchen', 'Have the east crew start before the west crew'],
          right: 1,
          why: 'Walls cannot stand on a footing that is not there. The other three are choices about who or what goes first, and they can be reversed without harm.',
        },
      },
      { pause: 'Questions on the four relationships or the lag? Next lesson we calculate with this logic, so it needs to be solid.' },
      {
        lab: {
          title: 'Sequencing the frame',
          at: 1,
          intro: 'Come to the house frame. Renata has taped five cards to the studs: frame walls, frame roof, sheathe roof, set windows, side the walls.',
          steps: [
            {
              do: 'Ask what comes before the roof',
              ask: 'What must be done before Frame roof can start?',
              replies: ['Frame walls', 'Side the walls', 'Paint the rooms'],
              right: 0,
              why: 'Trusses and rafters sit on the top plates of finished walls. Frame walls is the hard predecessor of the roof framing.',
            },
            {
              do: 'Overlap the roof work',
              ask: 'The sheathing crew can start two days after the roof framers start. Which relationship is that?',
              replies: ['FS', 'SS with a 2-day lag', 'FF'],
              right: 1,
              why: 'Sheathing starts after framing starts, not after it finishes: start-to-start. The two days of lag give the framers a head start.',
            },
            {
              do: 'Check the siding',
              ask: 'Siding goes on after the windows are set and the wall wrap is on. What are its predecessors?',
              replies: ['Windows and wall wrap', 'Windows only', 'Roof framing'],
              right: 0,
              why: 'Siding needs every piece that it overlaps, windows and the wrap, in place first. Asking “what must be done before this can start?” finds both.',
            },
          ],
          record: 'In your own words: how asking “what must come before this?” helps you draw the logic.',
          after: 'That question is the whole method. Ask it about each card and the network draws itself.',
        },
      },
      {
        solve: {
          title: 'A start-to-start lag',
          prompt: 'In elapsed days from the start: A takes 4 days. B starts 2 days after A starts (SS plus 2) and takes 5 days. C follows B finish-to-start and takes 3 days. When does C finish?',
          answer: 10,
          unit: 'days',
          hints: [
            'A starts at 0. B starts at 0 + 2 = 2, so B finishes at 2 + 5 = 7.',
            'C starts when B finishes, at 7, and runs 3 days.',
          ],
          solution: 'B starts at 0 + 2 = day 2 and runs 5 days, finishing at day 7. C follows B finish-to-start: it starts at day 7 and finishes at 7 + 3 = day 10. A, which ends at day 4, is not on the path that decides it.',
          after: 'Day 10. The overlap saved time: if B had waited for A to finish, C would end at day 12.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four relationships, and when you would use a lag.',
          example: 'FS is the usual one, SS lets crews overlap, FF ties finishes, SF is rare. I use a lag for waiting, like curing concrete, and a lead to overlap.',
        },
      },
    ],
    recap: [
      'Find logic by asking, of each activity: what must be done before this can start, and what waits for it?',
      'Four relationships: FS (the usual one), SS, FF and SF. A lag adds waiting time and a lead overlaps activities.',
      'An activity with several predecessors starts only when all are done: the latest finish decides.',
      'Hard logic is physical and cannot be broken. Soft logic is preference, and it is where recovery time can be found.',
    ],
    words: [
      { term: 'predecessor', means: 'an activity that must happen before another can start or finish' },
      { term: 'successor', means: 'an activity that waits for another' },
      { term: 'finish-to-start (FS)', means: 'the successor starts when the predecessor finishes' },
      { term: 'start-to-start (SS)', means: 'the successor starts when the predecessor starts, often after a lag' },
      { term: 'lag', means: 'waiting time added between two linked activities' },
      { term: 'lead', means: 'a negative lag: the successor starts before the predecessor ends' },
      { term: 'hard logic', means: 'an order forced by the physical work' },
      { term: 'soft logic', means: 'an order chosen by preference, which could be changed' },
    ],
    homework: {
      deed: 'Draw the logic of a real project as a network on paper',
      how: 'Take a project with 7 to 10 steps, such as moving apartments, cooking a big dinner, or building a deck. Put each step in a box with a duration. For each box ask what must be done before it can start, and draw arrows. Mark one arrow that is hard logic and one that is soft, and say what you would do if you had to save a day.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'cm202-3',
    title: 'The critical path: forward pass, backward pass, float',
    minutes: 14,
    goals: [
      'Run a forward pass and a backward pass on a small network',
      'Find the critical path and each activity’s total float',
      'Say what happens to the finish date when an activity slips',
    ],
    steps: [
      {
        say: 'Which activities decide the finish date? A method that answers that, the critical path method, has run big projects since the late 1950s.',
        board: {
          title: 'The Critical Path',
          lines: [
            'Forward pass: earliest start and finish',
            'Backward pass: latest start and finish',
            'Float = latest − earliest',
            'Zero float: the critical path',
          ],
        },
      },
      { say: 'Here is a network of six activities. Copy it down. We will run it three times, forward, backward and for float.' },
      {
        say: 'Each line is an activity, its duration in days, and what it follows.',
        board: {
          title: 'The network',
          lines: [
            'A (3): the start',
            'B (4): after A         C (2): after A',
            'D (5): after B',
            'E (3): after B and C',
            'F (2): after D and E, the finish',
          ],
        },
      },
      { say: 'Forward pass, start to finish. The first activity starts at 0. Early finish = start + duration. A successor starts at its predecessors’ latest finish.' },
      {
        say: 'Run it. Early start, then early finish. At E and F, take the later of the two predecessors.',
        board: {
          title: 'Forward pass',
          lines: [
            'A: ES 0, EF 3',
            'B: 3 to 7        C: 3 to 5',
            'D: 7 to 12       E: ES = max(7, 5) = 7, EF 10',
            'F: ES = max(12, 10) = 12, EF 14',
            'The project takes 14 days',
          ],
        },
      },
      { say: 'Backward pass, finish to start. The last late finish is the project finish. Late start = late finish − duration.' },
      { say: 'A predecessor must finish by the earliest late start among its successors. Whoever needs it soonest sets its deadline.' },
      {
        say: 'Now backward, starting at 14, the finish date. At B and A, take the earlier of the successors.',
        board: {
          title: 'Backward pass',
          lines: [
            'F: LF 14, LS 12',
            'D: LF 12, LS 7        E: LF 12, LS 9',
            'B: LF = min(7, 9) = 7, LS 3',
            'C: LF = LS of E = 9, LS 7',
            'A: LF = min(3, 7) = 3, LS 0',
          ],
        },
      },
      { say: 'Float is the room an activity has. Total float is late start minus early start: how many days it can slip without moving the project finish.' },
      {
        say: 'Compare the two passes for each activity. The ones with no room are the critical ones.',
        board: {
          title: 'Float',
          lines: [
            'Float = LS − ES.  A 0, B 0, C 4, D 0, E 2, F 0',
            'C: 7 − 3 = 4 days.   E: 9 − 7 = 2 days',
            'Zero float means critical',
            'Critical path: A, B, D, F  (3 + 4 + 5 + 2 = 14)',
            'It is the longest path through the network',
          ],
        },
      },
      {
        check: {
          ask: 'On the network on the board, E takes 3 days longer than planned. What happens to the finish date?',
          replies: ['Nothing changes', 'It moves 1 day later', 'It moves 3 days later', 'It moves 2 days later'],
          right: 1,
          why: 'E has 2 days of float. A 3-day slip uses the 2 days and eats 1 more, so F starts 1 day late and the project finishes at day 15.',
        },
      },
      { say: 'The critical path is the longest chain. A slip on it moves the finish day for day. To finish sooner, shorten something on it, not C.' },
      { say: 'Floats change. If C slips four days, E loses its float and C turns critical. A schedule can have two critical paths at once. Keep watching floats.' },
      { say: 'Free float is how long an activity can slip without delaying even its successor’s early start. Total float is shared along a chain, so use it once.' },
      {
        check: {
          ask: 'Activity C finishes early at day 5. Its successor E starts early at day 7, and C’s total float is 4. What is C’s free float?',
          replies: ['4 days', '2 days', '0 days', '7 days'],
          right: 1,
          why: 'C can slip from day 5 to day 7 before E’s early start is pushed: 2 days. The other 2 of its 4 days of total float are shared with E.',
        },
      },
      { pause: 'Questions on the passes or float? Run through them on the board at your own pace. I will wait.' },
      {
        lab: {
          title: 'Float on the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Renata has six cards for a little house: walls 5 days, roof 4, sheathing 2, shingles 3, windows 2, rough-ins 4.',
          steps: [
            {
              do: 'Lay the cards in logic order',
              see: 'Roof follows walls. Sheathing follows roof. Shingles follow sheathing. Windows follow walls. Rough-ins follow both windows and sheathing. Nothing depends on the shingles.',
            },
            {
              do: 'Run the forward pass',
              ask: 'Windows finish at day 7 and sheathing at day 11. When can rough-ins start?',
              replies: ['Day 7', 'Day 11', 'Day 9'],
              right: 1,
              why: 'Rough-ins need both. The later finish decides: day 11. The early windows cannot make them start sooner.',
            },
            {
              do: 'Find the critical path',
              ask: 'Rough-ins finish at day 15. Which chain is critical?',
              replies: ['Walls, roof, sheathing, rough-ins', 'Walls, windows, rough-ins', 'Walls, roof, sheathing, shingles'],
              right: 0,
              why: '5 + 4 + 2 + 4 = 15, the whole project. The window chain is only 5 + 2 + 4 = 11, so it has room to spare.',
            },
            {
              do: 'Run the backward pass for windows',
              ask: 'Rough-ins must start by day 11. Windows start at day 5 and take 2. What is windows’ total float?',
              replies: ['0 days', '4 days', '2 days'],
              right: 1,
              why: 'Windows must finish by day 11, so they must start by 9. Starting at 5, they have 9 − 5 = 4 days of float.',
            },
            {
              do: 'Check the shingles',
              ask: 'Shingles finish at day 14, and the project ends at day 15. What is their float?',
              replies: ['1 day', '0 days', '4 days'],
              right: 0,
              why: 'Nothing waits for the shingles, so they can slip until the project finish: 15 − 14 = 1 day.',
            },
          ],
          record: 'In your own words: how you found which cards were critical, and what float tells a super.',
          after: 'Forward, backward, compare. That is a critical path calculation, and every scheduling program does the same thing.',
        },
      },
      {
        solve: {
          title: 'What a slip costs',
          prompt: 'On the six-activity network on the board (A to F), activity C takes 7 days instead of 2, a 5-day slip. What is the new project duration in days?',
          answer: 15,
          unit: 'days',
          hints: [
            'C now starts at 3 and finishes at 3 + 7 = day 10.',
            'E starts at max(7, 10) = 10, finishes at 13. F starts at max(12, 13).',
          ],
          solution: 'C: 3 to 10. E starts at the later of B (7) and C (10): day 10, and finishes at 13. F starts at the later of D (12) and E (13): day 13, and finishes at day 15. A 5-day slip on a path with 4 days of float delays the finish by 1 day.',
          after: 'Fifteen: the slip was five days, but only the part past the float counts.',
        },
      },
      {
        solve: {
          title: 'Float of S',
          prompt: 'Q takes 4 days. R takes 6 days after Q. S takes 3 days after Q. T takes 2 days after R and S. What is the total float of S, in days?',
          answer: 3,
          unit: 'days',
          hints: [
            'Forward: Q 0 to 4, R 4 to 10, S 4 to 7, T starts at max(10, 7) = 10 and ends at 12.',
            'Backward: S must finish by T’s late start, which is 10, so it must start by 7. Float = 7 − 4.',
          ],
          solution: 'Forward: Q 0–4, R 4–10, S 4–7. T starts at the later of R (10) and S (7): day 10, finishing at 12. Backward: T LS = 10, so S LF = 10 and S LS = 7. Float = LS − ES = 7 − 4 = 3 days. The critical path is Q, R, T.',
          after: 'Three days. R carries the project. S has room to be late.',
        },
      },
      {
        explain: {
          ask: 'Explain what float is, and what it means that an activity is on the critical path.',
          look: ['float', 'slip', 'delay', 'zero', 'longest'],
          model: 'Float is how many days an activity can slip without delaying the project finish. A critical activity has zero float: it is on the longest path, so any delay to it delays the whole project day for day.',
        },
      },
    ],
    recap: [
      'Forward pass: ES of a successor is the latest EF of its predecessors, and EF = ES + duration. The last EF is the project length.',
      'Backward pass: LF of a predecessor is the earliest LS of its successors, and LS = LF − duration.',
      'Total float = LS − ES. Zero float means critical; the critical path is the longest path through the network.',
      'A slip on the critical path moves the finish day for day. Free float is room that does not delay even the next activity.',
    ],
    words: [
      { term: 'critical path', means: 'the longest chain of linked activities; it sets the project’s finish' },
      { term: 'forward pass', means: 'working from the start to find each activity’s earliest start and finish' },
      { term: 'backward pass', means: 'working from the finish to find each activity’s latest start and finish' },
      { term: 'early start (ES)', means: 'the earliest an activity can begin' },
      { term: 'late finish (LF)', means: 'the latest an activity can end without delaying the project' },
      { term: 'total float', means: 'days an activity can slip without delaying the project: LS − ES' },
      { term: 'free float', means: 'days an activity can slip without delaying even its successor’s early start' },
    ],
    homework: {
      deed: 'Run a critical path on a project from your own life',
      how: 'Use the network from last lesson’s homework, or a new one with six to eight steps. Write each step’s duration. Do the forward pass, then the backward pass, and write ES, EF, LS, LF and float for each. Mark the critical path, and answer: which step, if it slipped, would delay you, and which would not?',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'cm202-4',
    title: 'Bar charts, look-aheads and updating the schedule',
    minutes: 14,
    goals: [
      'Read a bar chart and say what it hides',
      'Update a schedule with actual progress and compare it to the baseline',
      'Build a three-week look-ahead and clear its constraints',
    ],
    steps: [
      {
        say: 'The network is the engine of a schedule, but few people on site read it. They read a bar chart, and they read the weekly look-ahead.',
        board: {
          title: 'Bar Charts and Look-Aheads',
          lines: [
            'The bar chart: what it shows and hides',
            'Updating: a schedule is a forecast',
            'The three-week look-ahead',
            'Constraints and percent plan complete',
          ],
        },
      },
      { say: 'A bar chart, or Gantt chart, after Henry Gantt, who popularized it around 1910, has time across the top, activities down the side, and a bar each.' },
      {
        say: 'Learn to read one. Every part of it tells you something.',
        board: {
          title: 'Reading a bar chart',
          lines: [
            'A bar runs from an activity’s start to its finish',
            'Bar length = duration',
            'A thin tail after a bar can show its float',
            'Critical bars are often drawn in red',
            'A vertical today line marks the status date',
          ],
        },
      },
      { say: 'Bar charts are simple, so they are everywhere. What they hide is the logic. A bar sits where it sits for a reason, but the chart will not say why.' },
      { say: 'A schedule is a forecast, not a photograph. Work never goes exactly as planned, so you update it every week or month to keep it near what is real.' },
      {
        say: 'Updating is a short routine. Do it the same way every time, and keep the original to compare against.',
        board: {
          title: 'Updating the schedule',
          lines: [
            'Record actual starts and finishes',
            'Record percent complete or remaining duration',
            'Recalculate from the status date',
            'Compare with the baseline (the saved original)',
            'Ask: did the critical path change?',
          ],
        },
      },
      { say: 'The baseline is the original plan, saved and never overwritten. Without it you cannot say how late you are.' },
      { say: 'Scheduling software asks how to treat work done out of order. Retained logic keeps your original logic, the safer choice. Check your contract.' },
      {
        check: {
          ask: 'An activity planned for 10 days has run for 4 working days and is 40% complete. Is it on pace?',
          replies: ['Yes: 40% in 4 of 10 days is exactly on pace', 'No: it should be 50% by now', 'No: it should be done by now', 'Yes, but only if the weather holds'],
          right: 0,
          why: 'A 10-day activity should finish 10% a day, so 4 days means 40%. Compare actual progress with the pace of the plan, not with a feeling.',
        },
      },
      { say: 'The look-ahead is the schedule for foremen: the next three weeks from the master schedule, redone weekly. Some jobs use four or six; three is common.' },
      {
        say: 'A good look-ahead lists the work. Better, it shows what stands in the way of each piece.',
        board: {
          title: 'Three-week look-ahead',
          lines: [
            'Pull the next 3 weeks from the master schedule',
            'List each activity, its crew and its days',
            'Ask of each: what could stop it starting?',
            'Constraints: drawings, permits, materials, crew, inspections',
            'Review with the foremen every week; they commit',
          ],
        },
      },
      { say: 'Ask: what stops this from starting Monday? If nobody can say, the work is not ready. Making work ready is the heart of the Last Planner System.' },
      { say: 'Last Planner, by Glenn Ballard and Greg Howell, also keeps score. Percent plan complete is the share of promised activities finished that week.' },
      { say: 'Low scores point at real problems: late material, a short crew, a missing inspection. Count the reasons for each miss and fix the most common first.' },
      {
        check: {
          ask: 'The look-ahead has drywall starting Monday, but the drywall is not due until Wednesday. What should the super do?',
          replies: ['Leave it; boards usually arrive early', 'Move drywall to Thursday and tell the crew, or rush the delivery', 'Delete the activity from the look-ahead', 'Have the crew start with whatever is on site'],
          right: 1,
          why: 'An open constraint means the work is not ready. Fix it by moving the work or the delivery before the crew shows up. Crews standing around with no material is the most expensive way to find out.',
        },
      },
      { pause: 'Questions on updating or the look-ahead? These are the habits that keep a schedule honest, so ask until they feel natural.' },
      {
        lab: {
          title: 'Reading the look-ahead board',
          at: 1,
          intro: 'Come to the house frame. Renata keeps her three-week look-ahead on a whiteboard by the ladder. Let’s read it together.',
          steps: [
            {
              do: 'Read the second week',
              see: 'Week 2: set windows, Tuesday; roof sheathing, Wednesday to Friday. Beside windows, in red: “order ships in 2 weeks.”',
            },
            {
              do: 'Decide what to do about the windows',
              ask: 'The window crew is due Tuesday, but the windows will not arrive for two weeks. What do you do first?',
              replies: ['Call the supplier and the foreman; the work is not ready', 'Tell the crew to show up anyway', 'Remove windows from the schedule'],
              right: 0,
              why: 'An uncleared constraint. Find out the real delivery, tell the foreman now, and re-sequence what can go ahead, such as sheathing. Deleting it hides the problem.',
            },
            {
              do: 'Count last week’s promises',
              ask: 'Renata promised 12 activities last week and 9 were finished. What was the percent plan complete?',
              replies: ['75%', '25%', '33%'],
              right: 0,
              why: '9 ÷ 12 = 75%. It is promises kept, out of promises made.',
            },
            {
              do: 'Read the reasons for the three that missed',
              see: 'Renata has written one reason beside each: material late, inspection not scheduled, crew short. “Counting the reasons is how next week gets better,” she says.',
            },
          ],
          record: 'In your own words: why a look-ahead lists constraints and not only the work.',
          after: 'Constraints, then promises, then the reasons. That loop is how a schedule stays tied to the real site.',
        },
      },
      {
        solve: {
          title: 'Remaining time at the current pace',
          prompt: 'An activity was planned for 10 working days. After 4 days it is only 30% complete. If it keeps the same pace, how many more working days will it need? Give one decimal place.',
          answer: 9.3,
          tolerance: 0.1,
          unit: 'working days',
          hints: [
            'Pace so far = 30% in 4 days = 7.5% a day.',
            'Remaining work = 70%. Divide 70 by 7.5.',
          ],
          solution: 'Pace = 30% ÷ 4 days = 7.5% a day. Remaining = 100% − 30% = 70%. 70 ÷ 7.5 = 9.3 days. The whole activity would take about 13.3 days, not 10, so it is running behind.',
          after: 'About 9.3 more days. The plan said 6 were left. Updating the schedule is how you see this in time.',
        },
      },
      {
        solve: {
          title: 'Percent plan complete',
          prompt: 'A foreman promised 20 activities for the week and completed 17. What is the percent plan complete, as a percent?',
          answer: 85,
          unit: 'percent',
          hints: [
            'PPC = completed ÷ promised.',
            '17 ÷ 20 = 0.85.',
          ],
          solution: 'PPC = 17 ÷ 20 = 0.85, or 85%. The three misses are the useful part: each has a reason, and fixing the reasons raises next week’s score.',
          after: '85 percent. A score alone tells you little. The reasons for the missed ones tell you what to change.',
        },
      },
      {
        explain: {
          ask: 'Explain why a schedule has to be updated, and why the original baseline is kept.',
          look: ['forecast', 'actual', 'baseline', 'compare', 'late'],
          model: 'A schedule is a forecast, and real work drifts from it, so it is updated with actual progress. The baseline is the saved original plan, kept so that I can compare and say how far behind or ahead I really am.',
        },
      },
    ],
    recap: [
      'A bar chart shows each activity’s start and finish and is easy to read, but it hides the logic that put the bar there.',
      'Update on a routine: record actuals, recalculate from the status date, compare with the saved baseline, and check whether the critical path changed.',
      'A three-week look-ahead pulls the next weeks from the master schedule and clears each activity’s constraints before the crew arrives.',
      'Percent plan complete is promises kept divided by promises made. The reasons for misses are what lead to improvement.',
    ],
    words: [
      { term: 'bar chart (Gantt chart)', means: 'a chart with a bar for each activity across a calendar' },
      { term: 'baseline', means: 'the original schedule, saved to compare progress against' },
      { term: 'status date', means: 'the date a schedule update is measured from' },
      { term: 'percent complete', means: 'how much of an activity’s work is done' },
      { term: 'look-ahead', means: 'a short-range schedule, often three weeks, built from the master schedule' },
      { term: 'constraint', means: 'something that stops an activity from starting, such as a late delivery' },
      { term: 'percent plan complete (PPC)', means: 'the share of the week’s promised activities that were finished' },
    ],
    homework: {
      deed: 'Write a three-week look-ahead for something real and clear its constraints',
      how: 'Pick a real project for the next three weeks: a move, a paper, a repair. List the activities by week and the day each starts. Beside each, write what could stop it starting, such as a delivery, a person or a permit. Fix at least one of those now, with a call or an email. At the end of week one, count how many things you finished out of the number you promised.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A WBS lists House → Foundation → (Excavate, Footings), but never includes the foundation walls. Which rule is broken?',
    replies: ['Activity names must start with a verb', 'The pieces under a branch must add up to all of it', 'Every activity needs a milestone', 'Durations must be in whole days'],
    right: 1,
    why: 'The pieces beneath a branch must make up the whole of its scope. Leaving out the walls means the work is missing from the schedule and the cost.',
  },
  {
    ask: 'A job has 2,400 SF of roofing. A crew lays 300 SF a day, and two crews are assigned. How many working days?',
    replies: ['8', '2', '6', '4'],
    right: 3,
    why: 'Two crews do 600 SF a day together. 2,400 ÷ 600 = 4 days. Eight days is the answer for one crew.',
  },
  {
    ask: 'A 3-working-day activity starts Thursday morning. The crew works Monday to Friday only. On what day does it finish?',
    replies: ['Monday', 'Saturday', 'Friday', 'Tuesday'],
    right: 0,
    why: 'Thursday is day 1, Friday day 2, and the weekend does not count, so Monday is day 3. The calendar, not the duration, gives the date.',
  },
  {
    ask: 'Insulation cannot start until the rough-in inspection has passed, and the inspection is a separate activity. Which relationship ties them?',
    replies: ['Start-to-start', 'Finish-to-finish', 'Finish-to-start', 'Start-to-finish'],
    right: 2,
    why: 'The insulation starts only after the inspection finishes: finish-to-start, the most common relationship.',
  },
  {
    ask: 'In elapsed days: A takes 1 day. B follows A finish-to-start with a 2-day lag, and takes 5 days. What is B’s early finish?',
    replies: ['6', '7', '8', '10'],
    right: 2,
    why: 'A finishes at day 1. The lag adds 2, so B starts at day 3 and, at 5 days, finishes at day 8. Forgetting the lag gives 6.',
  },
  {
    ask: 'P takes 4 days, Q takes 6, R takes 3 after P, and S takes 2 after both Q and R. P and Q start at day 0. What is S’s early start?',
    replies: ['6', '7', '9', '4'],
    right: 1,
    why: 'R finishes at 4 + 3 = 7, and Q at 6. S needs both, so it starts at the later: day 7.',
  },
  {
    ask: 'In the same network, S finishes at day 9. What is Q’s total float?',
    replies: ['1 day', '0 days', '2 days', '3 days'],
    right: 0,
    why: 'S must start by day 7, so Q must finish by 7. Q finishes at 6 at the earliest, so it has 7 − 6 = 1 day. P, R and S have none.',
  },
  {
    ask: 'A takes 3 days. B takes 2 days after A. C takes 6 days after A. D takes 1 day after B and C. Which chain is the critical path?',
    replies: ['A, B, D', 'B, C', 'A, D', 'A, C, D'],
    right: 3,
    why: 'A, B, D totals 3 + 2 + 1 = 6 days. A, C, D totals 3 + 6 + 1 = 10 days, the longest, so it is critical.',
  },
  {
    ask: 'A foreman’s three-week look-ahead shows tile starting Monday, but the tile is on back-order for two weeks. What is this?',
    replies: ['A normal delay that needs no action', 'An open constraint: move the work or fix the delivery now', 'A reason to add a lag to the framing', 'A sign the baseline was wrong'],
    right: 1,
    why: 'Anything that stops work from starting is a constraint. A look-ahead exists to find these early and fix them before the crew arrives.',
  },
  {
    ask: 'A foreman promised 15 activities for the week and finished 12. What is the percent plan complete?',
    replies: ['20%', '125%', '80%', '12%'],
    right: 2,
    why: 'PPC = finished ÷ promised = 12 ÷ 15 = 80%. The reasons for the three that missed are the useful information.',
  },
];
